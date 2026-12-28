
import crypto from 'crypto';
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import axios from 'axios';
import multer from 'multer';
import { scanForLeakedKeys, scanSensitiveWebArtifacts } from './server/scanner/keyScanner.ts';
import { scanSecurityHeaders } from './server/scanner/headerScanner.ts';
import { probeDatabaseSecurity } from './server/scanner/dbProbe.ts';
import { probeRateLimiting } from './server/scanner/rateLimitProbe.ts';
import { computeSecurityScore } from './server/scanner/scoreCalculator.ts';
import { runWebDeepAudit } from './server/scanner/webDeepScanner.ts';
import { runNetworkPostureAudit } from './server/scanner/networkPostureScanner.ts';
import { auditCloudStorageBuckets } from './server/scanner/cloudStorageAuditor.ts';
import { extractNpmVersionsFromWebAssets, queryOsvCveDatabase } from './server/scanner/osvCveScanner.ts';
import {
  buildDeterministicWebSummary,
  generateAiSecuritySummary,
  generateVulnerabilityDeepFix,
  generateAiMobileAssessment,
  detectCompoundAttackChains
} from './server/scanner/aiAdvisor.ts';
import { peekApkPackageName, scanApkBuffer } from './server/scanner/apkScanner.ts';
import { getPlanPolicy, type PlanPolicy } from './src/data/planPolicy.ts';
import { BLOG_POSTS, getBlogPostBySlug } from './src/data/blogPosts.ts';
import {
  createScanJob,
  getScanJob,
  pushScanJobProgress,
  completeScanJob,
  failScanJob,
  enqueueJobTask,
  getQueueCapacity,
  subscribeScanJob
} from './server/scanner/jobQueue.ts';
import {
  AUDIT_HTTPS_AGENT,
  validateTargetSafety,
  checkClientRateLimit,
  getDomainVerificationChallenge,
  verifyDomainOwnership
} from './server/scanner/securityGuard.ts';
import {
  SESSION_COOKIE_NAME,
  registerAccount,
  authenticateAccount,
  getAccountById,
  getAccountByApiToken,
  recordUserScan,
  getSavedScanReport,
  consumeScanTargetQuota,
  releaseScanTargetQuota,
  getAccountPlanById,
  updateAccountPlan,
  updateAccountBilling,
  findAccountIdByEmail,
  findAccountIdBySubscriptionId,
  findAccountIdByPaddleSubscriptionId,
  hasProcessedWebhookEvent,
  markWebhookEventProcessed,
  rotateAccountToken,
  verifyFirebaseIdToken,
  upsertGoogleAccount,
  signSessionToken,
  verifySessionToken,
  verifySessionTokenFull,
  getSessionVersion,
  createEmailVerifyToken,
  createEmailVerifyTokenByEmail,
  verifyEmailToken,
  createPasswordResetToken,
  resetPasswordWithToken,
  parseCookieHeader,
  saveContactMessage,
  type AccountPlan
} from './server/auth/accountStore.ts';
import { dispatchContactEmail, sendAccountEmail } from './server/mail/contactMailer.ts';
import {
  BillingConfigError,
  createDodoCheckoutSession,
  getDodoBillingStatus,
  resolvePlanFromProductId,
  unwrapDodoWebhook,
  type BillingCycle,
  type PaidAccountPlan,
} from './server/billing/dodoPayments.ts';
import {
  getPaddleBillingStatus,
  resolvePlanFromPriceId,
  unwrapPaddleWebhook,
} from './server/billing/paddlePayments.ts';
import {
  ensureScanStatsHydrated,
  getDurableGuestQuotaCount,
  getLiveScanStats,
  incrementDurableGuestQuota,
  decrementDurableGuestQuota,
  recordCompletedScan,
  subscribeScanStats,
} from './server/stats/scanStatsStore.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Accept example.com, www.example.com, EXAMPLE.COM/, HTTP(S):// in any case.
function normalizeWebsiteUrl(raw: string): string | null {
  const trimmed = raw.trim().replace(/\s+/g, '');
  if (!trimmed) return null;
  const withScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(withScheme);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;
    if (!parsed.hostname.includes('.')) return null;
    return parsed.href;
  } catch {
    return null;
  }
}

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', process.env.TRUST_PROXY === '1' ? 1 : false);
const PORT = process.env.PORT || 5000;
const IS_PROD = process.env.NODE_ENV === 'production' || process.argv.includes('--prod');
const MAX_APK_SIZE_MB = Number(process.env.MAX_APK_UPLOAD_MB || 150);

const ALLOWED_CORS_ORIGINS = new Set<string>([
  'https://checkmyapk.com',
  'https://www.checkmyapk.com',
]);

if (process.env.PUBLIC_APP_URL) {
  try {
    ALLOWED_CORS_ORIGINS.add(new URL(process.env.PUBLIC_APP_URL).origin);
  } catch { }
}

if (process.env.CORS_ALLOWED_ORIGINS) {
  for (const rawOrigin of process.env.CORS_ALLOWED_ORIGINS.split(',')) {
    const trimmed = rawOrigin.trim();
    if (!trimmed) continue;
    try {
      ALLOWED_CORS_ORIGINS.add(new URL(trimmed).origin);
    } catch { }
  }
}

if (!IS_PROD) {
  ALLOWED_CORS_ORIGINS.add(`http://localhost:${PORT}`);
  ALLOWED_CORS_ORIGINS.add(`http://127.0.0.1:${PORT}`);
  ALLOWED_CORS_ORIGINS.add('http://localhost:5173');
  ALLOWED_CORS_ORIGINS.add('http://127.0.0.1:5173');
}

const CSP_DIRECTIVES = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  `script-src 'self' 'unsafe-inline'${IS_PROD ? '' : " 'unsafe-eval'"} https://www.googletagmanager.com https://apis.google.com https://accounts.google.com https://*.firebaseapp.com https://cdn.paddle.com https://public.profitwell.com`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdn.paddle.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "img-src 'self' data: blob: https:",
  `connect-src 'self'${IS_PROD ? '' : ' ws: wss:'} https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://identitytoolkit.googleapis.com https://securetoken.googleapis.com https://www.googleapis.com https://apis.google.com https://*.firebaseapp.com https://*.paddle.com https://www2.profitwell.com https://retain-api.profitwell.com https://api.profitwell-events.com`,
  "frame-src 'self' https://accounts.google.com https://*.firebaseapp.com https://*.web.app https://*.paddle.com",
].join('; ');

app.use((req, res, next) => {
  res.setHeader('Content-Security-Policy', CSP_DIRECTIVES);
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(self)');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');

  const isHttps = req.secure || String(req.headers['x-forwarded-proto'] || '').toLowerCase().includes('https');
  if (IS_PROD || isHttps) {
    res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
  }

  // Sensitive auth/account/API responses must never be stored by browsers or
  // shared caches. Anti-clickjacking (X-Frame-Options + CSP frame-ancestors)
  // is already set above for every route; re-assert it here so scanners and
  // future edits keep it on these paths. This also covers the SPA shell
  // served for /account, which otherwise gets sendFile's public, max-age=0.
  const cleanPath = req.path.replace(/\/+$/, '') || '/';
  const isSensitivePath =
    cleanPath === '/account' ||
    cleanPath.startsWith('/account/') ||
    cleanPath.startsWith('/api/');
  if (isSensitivePath) {
    res.setHeader('Cache-Control', 'private, no-store, no-cache, must-revalidate');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
    res.setHeader('X-Frame-Options', 'DENY');
  }
  next();
});

app.use(
  cors({
    origin: (origin, cb) => {
      if (!origin) return cb(null, true);
      if (ALLOWED_CORS_ORIGINS.has(origin)) return cb(null, true);
      if (!IS_PROD && /^https:\/\/[a-z0-9-]+\.trycloudflare\.com$/i.test(origin)) {
        return cb(null, true);
      }
      return cb(null, false);
    },
    credentials: true,
  })
);

app.get('/.well-known/security.txt', (_req, res) => {
  const contactEmail = process.env.CONTACT_RECEIVER_EMAIL || 'security@checkmyapk.com';
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.send(
    [
      `Contact: mailto:${contactEmail}`,
      'Preferred-Languages: en',
      'Canonical: https://checkmyapk.com/.well-known/security.txt',
      'Expires: 2028-12-31T23:59:59.000Z',
    ].join('\n') + '\n'
  );
});

app.get('/robots.txt', (_req, res) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.send('User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /account\n\nSitemap: https://checkmyapk.com/sitemap.xml\n');
});

app.get('/sitemap.xml', (_req, res) => {
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  // Honest freshness: bump this date only when static page content changes.
  const today = '2026-12-24';
  const blogEntries = BLOG_POSTS.map(
    (post) => `  <url>
    <loc>https://checkmyapk.com/blog/${post.slug}</loc>
    <lastmod>${post.publishedAt}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.85</priority>
  </url>`
  ).join('\n');

  res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://checkmyapk.com/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://checkmyapk.com/pricing</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://checkmyapk.com/about</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>https://checkmyapk.com/apps</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>https://checkmyapk.com/contact</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://checkmyapk.com/privacy-policy</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://checkmyapk.com/blog</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
${blogEntries}
</urlset>`);
});

// Dodo Payments webhook MUST read the raw JSON payload before express.json() parses it.
function extractPlanExpiry(data: any): string | null {
  const candidates = [
    data?.current_billing_period?.ends_at, data?.next_billed_at,
    data?.current_period_end, data?.next_billing_date, data?.expires_at,
    data?.subscription?.next_billing_date, data?.subscription?.expires_at,
  ];
  for (const c of candidates) {
    if (typeof c === 'string' && Number.isFinite(Date.parse(c))) return new Date(c).toISOString();
  }
  return null;
}
function appBaseUrl(req: express.Request): string {
  const configured = (process.env.PUBLIC_APP_URL || '').trim().replace(/\/$/, '');
  if (configured) return configured;
  const host = req.get('host');
  return host ? `${req.protocol}://${host}` : 'https://checkmyapk.com';
}
async function mailVerifyLink(req: express.Request, userId: string) {
  const made = createEmailVerifyToken(userId);
  if (!made) return;
  const link = `${appBaseUrl(req)}/api/auth/verify-email?token=${encodeURIComponent(made.token)}`;
  await sendAccountEmail(made.email, 'Verify your CheckMyAPK email',
    `Welcome to CheckMyAPK.\n\nVerify your email (link valid 24 hours):\n${link}\n\nIf you did not create this account, ignore this email.`);
}

app.post('/api/webhooks/dodo', express.raw({ type: 'application/json' }), (req, res) => {
  try {
    const rawBody = Buffer.isBuffer(req.body)
      ? req.body.toString('utf8')
      : typeof req.body === 'string'
        ? req.body
        : '';

    if (!rawBody) {
      return res.status(400).json({ error: 'Missing raw webhook payload.' });
    }

    const event = unwrapDodoWebhook(rawBody, req.headers);
    const headerWebhookId = String(req.header('webhook-id') || req.header('svix-id') || '').trim();
    const dataAny = event.data as unknown as Record<string, any>;
    const entityId = String(dataAny?.subscription_id || dataAny?.payment_id || '');
    const eventKey = headerWebhookId || `${event.type}:${event.timestamp}:${entityId}`;

    if (eventKey && hasProcessedWebhookEvent(eventKey)) {
      return res.json({ received: true, duplicate: true });
    }

    let updatedUserId: string | null = null;

    if (event.type.startsWith('subscription.')) {
      const subData = event.data as any;
      const meta = (subData?.metadata || {}) as Record<string, unknown>;
      const metaUserId = typeof meta.userId === 'string' ? meta.userId.trim() : '';
      const subId = typeof subData?.subscription_id === 'string' ? subData.subscription_id.trim() : '';
      const customerEmail = typeof subData?.customer?.email === 'string' ? subData.customer.email.trim() : '';
      const customerId = typeof subData?.customer?.customer_id === 'string' ? subData.customer.customer_id : null;

      updatedUserId =
        (metaUserId && getAccountById(metaUserId) ? metaUserId : null) ||
        (subId ? findAccountIdBySubscriptionId(subId) : null) ||
        (customerEmail ? findAccountIdByEmail(customerEmail) : null);

      const resolvedProduct = resolvePlanFromProductId(subData?.product_id);
      const metaPlan = meta.plan === 'pro' || meta.plan === 'agency' ? meta.plan : null;
      const metaCycle = meta.billingCycle === 'monthly' || meta.billingCycle === 'annual' ? meta.billingCycle : undefined;
      const resolvedPlan: PaidAccountPlan | undefined = resolvedProduct?.plan || metaPlan || undefined;
      const resolvedCycle: BillingCycle | undefined = resolvedProduct?.billingCycle || metaCycle;

      if (updatedUserId) {
        if (
          event.type === 'subscription.active' ||
          event.type === 'subscription.renewed' ||
          event.type === 'subscription.plan_changed' ||
          event.type === 'subscription.unpaused' ||
          (event.type === 'subscription.updated' && subData?.status === 'active')
        ) {
          if (!resolvedPlan) { /* unknown product: never guess a paid plan */ }
          else updateAccountBilling(updatedUserId, {
            plan: resolvedPlan,
            billingCycle: resolvedCycle,
            billingStatus: 'active',
            planExpiresAt: extractPlanExpiry(subData),
            dodoCustomerId: customerId,
            dodoSubscriptionId: subId || null,
          });
        } else if (event.type === 'subscription.past_due') {
          updateAccountBilling(updatedUserId, {
            billingStatus: 'past_due',
            dodoCustomerId: customerId,
            dodoSubscriptionId: subId || null,
          });
        } else if (
          event.type === 'subscription.cancelled' ||
          event.type === 'subscription.expired' ||
          event.type === 'subscription.failed' ||
          event.type === 'subscription.on_hold' ||
          event.type === 'subscription.paused'
        ) {
          const statusMap: Record<string, 'cancelled' | 'expired' | 'failed' | 'on_hold' | 'paused'> = {
            'subscription.cancelled': 'cancelled',
            'subscription.expired': 'expired',
            'subscription.failed': 'failed',
            'subscription.on_hold': 'on_hold',
            'subscription.paused': 'paused',
          };
          updateAccountBilling(updatedUserId, {
            plan: 'free',
            planExpiresAt: null,
            billingStatus: statusMap[event.type] || 'cancelled',
            dodoCustomerId: customerId,
            dodoSubscriptionId: subId || null,
          });
        }
      }
    }

    if (eventKey) {
      markWebhookEventProcessed(eventKey, { type: event.type, userId: updatedUserId });
    }

    return res.json({ received: true });
  } catch (err: any) {
    if (err instanceof BillingConfigError) {
      return res.status(err.statusCode).json({ error: err.message });
    }
    console.warn('[Dodo Webhook] Rejected invalid webhook:', err?.message || err);
    return res.status(400).json({ error: 'Invalid Dodo webhook signature or payload.' });
  }
});


// Paddle Billing webhook MUST read the raw JSON payload before express.json() parses it,
// because the Paddle-Signature HMAC is computed over the exact raw bytes.
app.post('/api/webhooks/paddle', express.raw({ type: 'application/json' }), (req, res) => {
  try {
    const rawBody = Buffer.isBuffer(req.body)
      ? req.body.toString('utf8')
      : typeof req.body === 'string'
        ? req.body
        : '';

    if (!rawBody) {
      return res.status(400).json({ error: 'Missing raw webhook payload.' });
    }

    const event = unwrapPaddleWebhook(rawBody, req.header('paddle-signature'));
    const eventKey = event.event_id ? `paddle:${event.event_id}` : '';

    if (eventKey && hasProcessedWebhookEvent(eventKey)) {
      return res.json({ received: true, duplicate: true });
    }

    const data = event.data as Record<string, any>;
    const customData = (data?.custom_data || {}) as Record<string, unknown>;
    const metaUserId = typeof customData.userId === 'string' ? customData.userId.trim() : '';
    const customerId = typeof data?.customer_id === 'string' ? data.customer_id : null;
    const subscriptionId =
      event.event_type.startsWith('subscription.') && typeof data?.id === 'string'
        ? data.id
        : typeof data?.subscription_id === 'string'
          ? data.subscription_id
          : null;

    const updatedUserId =
      (metaUserId && getAccountById(metaUserId) ? metaUserId : null) ||
      (subscriptionId ? findAccountIdByPaddleSubscriptionId(subscriptionId) : null);

    // Price ID is the source of truth for plan/cycle; customData is a fallback.
    const items = Array.isArray(data?.items) ? data.items : [];
    let resolved: { plan: PaidAccountPlan; billingCycle: BillingCycle } | null = null;
    for (const item of items) {
      const priceId = item?.price?.id || item?.price_id;
      resolved = resolvePlanFromPriceId(typeof priceId === 'string' ? priceId : null);
      if (resolved) break;
    }
    const metaPlan =
      customData.plan === 'pro' || customData.plan === 'agency' ? customData.plan : null;
    const metaCycle =
      customData.billingCycle === 'monthly' || customData.billingCycle === 'annual'
        ? customData.billingCycle
        : undefined;
    const resolvedPlan: PaidAccountPlan | undefined = resolved?.plan || metaPlan || undefined;
    const resolvedCycle: BillingCycle | undefined = resolved?.billingCycle || metaCycle;

    if (updatedUserId) {
      const ids = {
        paddleCustomerId: customerId,
        paddleSubscriptionId: subscriptionId,
      };
      const status = typeof data?.status === 'string' ? data.status : '';
      const grantActive = () => {
        if (!resolvedPlan) return; // unknown price: never guess a paid plan
        updateAccountBilling(updatedUserId, {
          plan: resolvedPlan,
          billingCycle: resolvedCycle,
          billingStatus: 'active',
          planExpiresAt: extractPlanExpiry(data),
          ...ids,
        });
      };

      if (event.event_type === 'transaction.completed') {
        // Payment collected; grant the purchased plan.
        if (resolvedPlan) grantActive();
      } else if (
        event.event_type === 'subscription.created' ||
        event.event_type === 'subscription.activated' ||
        event.event_type === 'subscription.trialing' ||
        event.event_type === 'subscription.resumed'
      ) {
        grantActive();
      } else if (event.event_type === 'subscription.updated') {
        // Covers renewals, plan changes, scheduled cancels (status stays
        // active until the change takes effect) and status changes.
        if (status === 'active' || status === 'trialing') {
          grantActive();
        } else if (status === 'past_due') {
          updateAccountBilling(updatedUserId, { billingStatus: 'past_due', ...ids });
        } else if (status === 'paused') {
          updateAccountBilling(updatedUserId, { plan: 'free', planExpiresAt: null, billingStatus: 'paused', ...ids });
        } else if (status === 'canceled') {
          updateAccountBilling(updatedUserId, { plan: 'free', planExpiresAt: null, billingStatus: 'cancelled', ...ids });
        }
      } else if (event.event_type === 'subscription.past_due') {
        // Keep access while Paddle retries payment; just flag the account.
        updateAccountBilling(updatedUserId, { billingStatus: 'past_due', ...ids });
      } else if (event.event_type === 'subscription.paused') {
        updateAccountBilling(updatedUserId, { plan: 'free', planExpiresAt: null, billingStatus: 'paused', ...ids });
      } else if (event.event_type === 'subscription.canceled') {
        updateAccountBilling(updatedUserId, { plan: 'free', planExpiresAt: null, billingStatus: 'cancelled', ...ids });
      }
    } else {
      console.warn(`[Paddle Webhook] No account matched for ${event.event_type} (${event.event_id}).`);
    }

    if (eventKey) {
      markWebhookEventProcessed(eventKey, { type: event.event_type, userId: updatedUserId });
    }

    return res.json({ received: true });
  } catch (err: any) {
    if (err instanceof BillingConfigError) {
      return res.status(err.statusCode).json({ error: err.message });
    }
    console.warn('[Paddle Webhook] Rejected invalid webhook:', err?.message || err);
    return res.status(400).json({ error: 'Invalid Paddle webhook signature or payload.' });
  }
});

app.use(express.json({ limit: '5mb' }));

const authAttemptWindow = new Map<string, { count: number; resetAt: number }>();
function checkAuthRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const entry = authAttemptWindow.get(ip);
  if (!entry || entry.resetAt <= now) {
    authAttemptWindow.set(ip, { count: 1, resetAt: now + 10 * 60 * 1000 });
    return { allowed: true, retryAfterSec: 0 };
  }
  if (entry.count >= 25) {
    return { allowed: false, retryAfterSec: Math.ceil((entry.resetAt - now) / 1000) };
  }
  entry.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

function setSessionCookie(res: express.Response, userId: string) {
  const token = signSessionToken(userId, getSessionVersion(userId) ?? 0);
  const parts = [
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}`,
    'HttpOnly',
    'Path=/',
    'SameSite=Lax',
    `Max-Age=${7 * 24 * 60 * 60}`
  ];
  if (IS_PROD) parts.push('Secure');
  res.setHeader('Set-Cookie', parts.join('; '));
}

function clearSessionCookie(res: express.Response) {
  const parts = [
    `${SESSION_COOKIE_NAME}=`,
    'HttpOnly',
    'Path=/',
    'SameSite=Lax',
    'Max-Age=0'
  ];
  if (IS_PROD) parts.push('Secure');
  res.setHeader('Set-Cookie', parts.join('; '));
}

function getAuthenticatedUserId(req: express.Request): string | null {
  // 1. Support Workspace CI/CD API Token & Bearer Session from CLI / GitHub Actions
  const authHeader = req.headers.authorization;
  if (typeof authHeader === 'string' && authHeader.startsWith('Bearer ')) {
    const bearer = authHeader.slice(7).trim();
    if (bearer.startsWith('cma_live_')) {
      const user = getAccountByApiToken(bearer);
      if (user) {
        const policy = getPlanPolicy(user.plan);
        if (policy.features.apiTokenAccess) {
          return user.id;
        }
      }
      return null;
    }
    const full = verifySessionTokenFull(bearer);
    if (full && getSessionVersion(full.uid) === full.sv) return full.uid;
    return null;
  }

  // 2. Cookie session (Web browser interactive UI)
  const rawToken = parseCookieHeader(req.headers.cookie, SESSION_COOKIE_NAME);
  const full = verifySessionTokenFull(rawToken);
  if (!full || getSessionVersion(full.uid) !== full.sv) return null;
  return full.uid;
}

// Configure Multer for in-memory APK uploads up to MAX_APK_SIZE_MB (default 75MB)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_APK_SIZE_MB * 1024 * 1024 }
});

function getClientIp(req: express.Request): string {
  // Only trust forwarded headers behind a known proxy (set TRUST_PROXY=1 on Render/Cloudflare).
  if (process.env.TRUST_PROXY !== '1') return req.ip || req.socket?.remoteAddress || 'unknown';
  const cfIp = req.headers['cf-connecting-ip'];
  if (typeof cfIp === 'string' && cfIp.trim()) {
    return cfIp.trim();
  }
  const xff = req.headers['x-forwarded-for'];
  if (typeof xff === 'string' && xff.trim()) {
    return xff.split(',')[0].trim();
  }
  return req.ip || req.socket?.remoteAddress || 'unknown';
}

// Helper to extract script URLs from HTML
function extractScriptUrls(html: string, baseUrl: string): string[] {
  const urls: string[] = [];
  const scriptRegex = /<script\b[^>]*\bsrc\s*=\s*["']([^"']+)["'][^>]*>/gi;
  let match;

  while ((match = scriptRegex.exec(html)) !== null) {
    const rawSrc = match[1];
    try {
      const resolved = new URL(rawSrc, baseUrl).href;
      urls.push(resolved);
    } catch (e) { }
  }

  // Also check for modern Vite/Webpack modulepreload links
  const preloadRegex = /<link\b[^>]*\brel\s*=\s*["']modulepreload["'][^>]*\bhref\s*=\s*["']([^"']+)["'][^>]*>/gi;
  while ((match = preloadRegex.exec(html)) !== null) {
    const rawHref = match[1];
    try {
      const resolved = new URL(rawHref, baseUrl).href;
      if (!urls.includes(resolved)) urls.push(resolved);
    } catch (e) { }
  }

  return urls;
}

// Technology signature detection
function detectTechnologies(html: string, headers: Record<string, any>): string[] {
  const tech: string[] = [];
  const lowerHtml = html.toLowerCase();

  if (lowerHtml.includes('react') || lowerHtml.includes('__react') || lowerHtml.includes('react-dom')) tech.push('React');
  if (lowerHtml.includes('__next_data__') || lowerHtml.includes('/_next/')) tech.push('Next.js');
  if (lowerHtml.includes('vite') || lowerHtml.includes('/@vite')) tech.push('Vite');
  if (lowerHtml.includes('firebaseio.com') || lowerHtml.includes('firebaseapp.com') || lowerHtml.includes('firebase')) tech.push('Firebase');
  if (lowerHtml.includes('supabase.co')) tech.push('Supabase');
  if (lowerHtml.includes('tailwind') || lowerHtml.includes('tailwindcss')) tech.push('Tailwind CSS');
  if (lowerHtml.includes('katex')) tech.push('KaTeX Math');
  if (headers['server']) tech.push(`Server: ${headers['server']}`);
  if (headers['cf-ray']) tech.push('Cloudflare Edge CDN');

  return Array.from(new Set(tech));
}

// 📊 Live Real-Time Scan Counter API + SSE Stream (100% real persisted counts)
app.get('/api/stats/scans', async (_req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const stats = await ensureScanStatsHydrated();
  return res.json(stats);
});

app.get('/api/stats/scans/stream', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'private, no-store, no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Accel-Buffering', 'no');
  res.flushHeaders?.();

  const pushSnapshot = (stats: ReturnType<typeof getLiveScanStats>) => {
    try {
      res.write(`data: ${JSON.stringify(stats)}\n\n`);
    } catch {
      // Connection closed
    }
  };

  pushSnapshot(getLiveScanStats());
  void ensureScanStatsHydrated();
  const unsubscribe = subscribeScanStats(pushSnapshot);
  const heartbeat = setInterval(() => {
    try {
      res.write(': ping\n\n');
    } catch {
      clearInterval(heartbeat);
    }
  }, 25000);

  req.on('close', () => {
    clearInterval(heartbeat);
    unsubscribe();
  });
});

// 👤 Authentication, Account & Scan History APIs
app.get('/api/auth/me', (req, res) => {
  const uid = getAuthenticatedUserId(req);
  if (!uid) return res.json({ user: null });
  const user = getAccountById(uid);
  if (!user) {
    clearSessionCookie(res);
    return res.json({ user: null });
  }
  return res.json({ user });
});

app.post('/api/auth/register', async (req, res) => {
  const ipLimit = checkAuthRateLimit(getClientIp(req));
  if (!ipLimit.allowed) {
    res.setHeader('Retry-After', String(ipLimit.retryAfterSec));
    return res.status(429).json({ error: `Too many requests. Retry in ${ipLimit.retryAfterSec}s.` });
  }
  const { name = '', email = '', password = '' } = req.body || {};
  const result = registerAccount(String(name), String(email), String(password));
  if (result.error || !result.account) {
    return res.status(result.status || 400).json({ error: result.error || 'Registration failed.' });
  }
  setSessionCookie(res, result.account.id);
  void mailVerifyLink(req, result.account.id);
  return res.status(201).json({ user: result.account, emailVerificationSent: true });
});

app.post('/api/auth/login', (req, res) => {
  const ipLimit = checkAuthRateLimit(getClientIp(req));
  if (!ipLimit.allowed) {
    res.setHeader('Retry-After', String(ipLimit.retryAfterSec));
    return res.status(429).json({ error: `Too many login attempts. Retry in ${ipLimit.retryAfterSec}s.` });
  }
  const { email = '', password = '' } = req.body || {};
  const result = authenticateAccount(String(email), String(password));
  if (result.error || !result.account) {
    return res.status(401).json({ error: result.error || 'Invalid credentials.' });
  }
  setSessionCookie(res, result.account.id);
  return res.json({ user: result.account });
});

app.post('/api/auth/firebase-google', async (req, res) => {
  const ipLimit = checkAuthRateLimit(getClientIp(req));
  if (!ipLimit.allowed) {
    res.setHeader('Retry-After', String(ipLimit.retryAfterSec));
    return res.status(429).json({ error: `Too many sign-in attempts. Retry in ${ipLimit.retryAfterSec}s.` });
  }

  const projectId = (process.env.VITE_FIREBASE_PROJECT_ID || process.env.FIREBASE_PROJECT_ID || '').trim();
  if (!projectId) {
    return res.status(503).json({
      error: 'Firebase Google Sign-In is not configured on the server (.env missing VITE_FIREBASE_PROJECT_ID).'
    });
  }

  const idToken = typeof req.body?.idToken === 'string' ? req.body.idToken.trim() : '';
  if (!idToken) {
    return res.status(400).json({ error: 'Missing Firebase ID token.' });
  }

  try {
    const profile = await verifyFirebaseIdToken(idToken, projectId);
    const user = upsertGoogleAccount({
      email: profile.email,
      name: profile.name,
      avatarUrl: profile.avatarUrl,
    });
    setSessionCookie(res, user.id);
    return res.json({ user });
  } catch (err: any) {
    return res.status(401).json({ error: err?.message || 'Google authentication failed.' });
  }
});

app.post('/api/auth/logout', (_req, res) => {
  clearSessionCookie(res);
  return res.json({ ok: true });
});

app.get('/api/auth/verify-email', (req, res) => {
  const token = typeof req.query.token === 'string' ? req.query.token : '';
  const ok = token ? verifyEmailToken(token) : false;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  return res.status(ok ? 200 : 400).send(
    `<!doctype html><title>Email verification — CheckMyAPK</title><body style="font-family:sans-serif;padding:40px;text-align:center"><h1>${ok ? 'Email verified ✅' : 'Link invalid or expired'}</h1><p>${ok ? 'Your CheckMyAPK email is verified. You can close this page.' : 'Please sign in and request a new verification email.'}</p><p><a href="/">Go to CheckMyAPK</a></p></body>`);
});

app.post('/api/auth/resend-verification', async (req, res) => {
  const ipLimit = checkAuthRateLimit(getClientIp(req));
  if (!ipLimit.allowed) return res.status(429).json({ error: 'Too many requests. Try again later.' });
  const uid = getAuthenticatedUserId(req);
  const email = String(req.body?.email || '').trim();
  const made = uid ? createEmailVerifyToken(uid) : (email ? createEmailVerifyTokenByEmail(email) : null);
  if (made) {
    const link = `${appBaseUrl(req)}/api/auth/verify-email?token=${encodeURIComponent(made.token)}`;
    await sendAccountEmail(made.email, 'Verify your CheckMyAPK email',
      `Verify your email (link valid 24 hours):\n${link}\n\nIf you did not request this, ignore this email.`);
  }
  return res.json({ ok: true, message: 'If the account needs verification, an email is on its way.' });
});

app.post('/api/auth/forgot-password', async (req, res) => {
  const ipLimit = checkAuthRateLimit(getClientIp(req));
  if (!ipLimit.allowed) return res.status(429).json({ error: 'Too many requests. Try again later.' });
  const made = createPasswordResetToken(String(req.body?.email || ''));
  if (made) {
    const link = `${appBaseUrl(req)}/?resetToken=${encodeURIComponent(made.token)}`;
    await sendAccountEmail(made.email, 'Reset your CheckMyAPK password',
      `Reset your password (link valid 1 hour):\n${link}\n\nIf you did not request this, ignore this email. Your password will not change.`);
  }
  // Same answer whether or not the email exists (no account enumeration).
  return res.json({ ok: true, message: 'If an account exists for that email, a reset link is on its way.' });
});

app.post('/api/auth/reset-password', (req, res) => {
  const ipLimit = checkAuthRateLimit(getClientIp(req));
  if (!ipLimit.allowed) return res.status(429).json({ error: 'Too many requests. Try again later.' });
  const result = resetPasswordWithToken(String(req.body?.token || ''), String(req.body?.password || ''));
  if (!result.ok) return res.status(400).json({ error: result.error });
  clearSessionCookie(res);
  return res.json({ ok: true, message: 'Password changed. Please sign in again.' });
});

app.post('/api/auth/history', (req, res) => {
  const uid = getAuthenticatedUserId(req);
  if (!uid) return res.status(401).json({ error: 'Authentication required.' });
  const { target = '', mode = 'apk', score = 0, grade = 'B', criticalCount = 0, report } = req.body || {};
  const result = recordUserScan(uid, { target, mode, score, grade, criticalCount }, report);
  if (!result) return res.status(401).json({ error: 'Account not found.' });
  return res.json({ user: result.user, scanId: result.scanId });
});

app.get('/api/auth/history/:scanId', (req, res) => {
  const uid = getAuthenticatedUserId(req);
  if (!uid) return res.status(401).json({ error: 'Authentication required.' });
  const report = getSavedScanReport(uid, req.params.scanId);
  if (!report) {
    return res.status(404).json({
      error: 'Saved report snapshot not found on server for this older history entry.',
      code: 'REPORT_NOT_FOUND',
    });
  }
  return res.json({ report });
});

app.post('/api/auth/plan', (req, res) => {
  const uid = getAuthenticatedUserId(req);
  if (!uid) return res.status(401).json({ error: 'Authentication required.' });
  const plan = req.body?.plan as AccountPlan;
  if (plan !== 'free' && plan !== 'pro' && plan !== 'agency') {
    return res.status(400).json({ error: 'Invalid plan selection.' });
  }
  const existing = getAccountById(uid);
  if (!existing) return res.status(401).json({ error: 'Account not found.' });

  if (existing.isOwner) {
    const user = updateAccountPlan(uid, plan);
    if (!user) return res.status(401).json({ error: 'Account not found.' });
    return res.json({ user });
  }

  if (plan !== 'free') {
    return res.status(402).json({
      error: 'Paid plans require Paddle checkout before activation.',
      requiresCheckout: true,
      checkoutEndpoint: '/api/billing/checkout',
    });
  }
  const user = updateAccountBilling(uid, { plan: 'free', billingStatus: 'cancelled' });
  if (!user) return res.status(401).json({ error: 'Account not found.' });
  return res.json({ user });
});

app.get('/api/billing/status', (_req, res) => {
  const paddle = getPaddleBillingStatus();
  return res.json({
    provider: 'paddle',
    configured: paddle.configured,
    checkoutConfigured: paddle.checkoutConfigured,
    paddle,
    dodo: getDodoBillingStatus(),
  });
});

app.post('/api/billing/checkout', async (req, res) => {
  try {
    const uid = getAuthenticatedUserId(req);
    if (!uid) return res.status(401).json({ error: 'Please sign in before starting checkout.' });

    const account = getAccountById(uid);
    if (!account) return res.status(401).json({ error: 'Account not found.' });

    const plan = req.body?.plan;
    if (plan !== 'pro' && plan !== 'agency') {
      return res.status(400).json({ error: 'Please select a valid paid plan (pro or agency).' });
    }

    const billingCycle: BillingCycle = req.body?.billingCycle === 'annual' ? 'annual' : 'monthly';
    const host = req.get('host');
    const originUrl = host ? `${req.protocol}://${host}` : undefined;

    const session = await createDodoCheckoutSession({
      userId: account.id,
      email: account.email,
      name: account.name,
      plan: plan as PaidAccountPlan,
      billingCycle,
      originUrl,
    });

    return res.json(session);
  } catch (err: any) {
    if (err instanceof BillingConfigError) {
      return res.status(err.statusCode).json({ error: err.message });
    }
    console.error('[Dodo Checkout] Error creating session:', err);
    return res.status(502).json({
      error: err?.message || 'Could not initialize Dodo Payments checkout session.',
    });
  }
});

app.post('/api/auth/token/rotate', (req, res) => {
  const uid = getAuthenticatedUserId(req);
  if (!uid) return res.status(401).json({ error: 'Authentication required.' });
  const policy = getPlanPolicy(getAccountPlanById(uid));
  if (!policy.features.apiTokenAccess) {
    return res.status(403).json({
      error: 'Workspace CI/CD API Token & rotation is strictly exclusive to Team & Agency ($79/mo) plans.',
    });
  }
  const user = rotateAccountToken(uid);
  if (!user) return res.status(401).json({ error: 'Account not found.' });
  return res.json({ user });
});

// ✉️ Contact Us / Support Message Endpoint (Saves locally + Auto-emails support inbox)
app.post('/api/contact', async (req, res) => {
  const rateCheck = checkClientRateLimit(getClientIp(req), 'web');
  if (!rateCheck.allowed) {
    res.setHeader('Retry-After', String(rateCheck.retryAfterSec));
    return res.status(429).json({
      error: `Too many requests. Please wait ${rateCheck.retryAfterSec}s before sending another message.`,
    });
  }
  try {
    const uid = getAuthenticatedUserId(req);
    const saved = saveContactMessage({
      name: String(req.body?.name || ''),
      email: String(req.body?.email || ''),
      topic: String(req.body?.topic || ''),
      userId: uid,
    });
    const mailResult = await dispatchContactEmail(saved);
    return res.status(201).json({
      ok: true,
      id: saved.id,
      receivedAt: saved.receivedAt,
      to: mailResult.to,
      emailDelivered: mailResult.delivered,
      deliveryMode: mailResult.mode,
    });
  } catch (err: any) {
    return res.status(400).json({ error: err?.message || 'Could not submit your message.' });
  }
});

// 🔐 Domain Ownership Challenge Generator (DNS TXT / HTML Meta / .well-known)
app.get('/api/domain-verify/challenge', (req, res) => {
  const uid = getAuthenticatedUserId(req);
  const policy = getPlanPolicy(getAccountPlanById(uid));
  if (!policy.features.burst15Req) {
    return res.status(403).json({
      error: 'Domain Ownership Verification & 15-Request Denial-of-Wallet Burst requires Pro Security ($15/mo) or Team & Agency ($79/mo).',
    });
  }
  const raw = typeof req.query.targetUrl === 'string' ? req.query.targetUrl.trim() : '';
  if (!raw) return res.status(400).json({ error: 'targetUrl query parameter is required.' });
  const normalized = normalizeWebsiteUrl(raw);
  if (!normalized) return res.status(400).json({ error: 'Invalid targetUrl format.' });
  try {
    return res.json(getDomainVerificationChallenge(normalized));
  } catch {
    return res.status(400).json({ error: 'Invalid targetUrl format.' });
  }
});

// 🛡️ Guest Web Scan Daily Quota (Upstash Redis + HttpOnly Cookie + Cloudflare IP + kill-switch env)
const GUEST_QUOTA_COOKIE = 'cma_guest_day';

function getGuestScanPolicy(): { enabled: boolean; dailyLimit: number } {
  const rawEnabled = String(process.env.ALLOW_GUEST_WEB_SCAN ?? 'true').trim().toLowerCase();
  const enabled = rawEnabled !== 'false' && rawEnabled !== '0' && rawEnabled !== 'off';
  const rawLimit = Number(process.env.GUEST_DAILY_WEB_SCAN_LIMIT ?? 1);
  const dailyLimit = Number.isFinite(rawLimit) && rawLimit >= 1 ? Math.min(20, Math.floor(rawLimit)) : 1;
  return { enabled, dailyLimit };
}

function hashQuotaId(raw: string): string {
  return crypto.createHash('sha256').update(raw).digest('hex').slice(0, 24);
}

function parseCookieValue(cookieHeader: string | undefined, name: string): string | null {
  if (!cookieHeader) return null;
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    if (part.slice(0, idx).trim() === name) {
      return decodeURIComponent(part.slice(idx + 1).trim());
    }
  }
  return null;
}

function getGuestCookieCountToday(req: express.Request, today: string): { token: string; count: number } {
  const raw = parseCookieValue(req.headers.cookie, GUEST_QUOTA_COOKIE);
  if (raw) {
    const [datePart, countPart, tokenPart] = raw.split(':');
    if (tokenPart && tokenPart.length >= 12) {
      const count = datePart === today ? Math.max(0, Math.floor(Number(countPart) || 0)) : 0;
      return { token: tokenPart, count };
    }
  }
  return { token: crypto.randomBytes(12).toString('hex'), count: 0 };
}

function setGuestQuotaCookie(res: express.Response, req: express.Request, today: string, count: number, token: string) {
  const isHttps = req.secure || String(req.headers['x-forwarded-proto'] || '').includes('https');
  const val = encodeURIComponent(`${today}:${count}:${token}`);
  res.append(
    'Set-Cookie',
    `${GUEST_QUOTA_COOKIE}=${val}; Path=/; Max-Age=172800; HttpOnly; SameSite=Lax${isHttps ? '; Secure' : ''}`
  );
}

// 🛡️ MAIN SCANNER API ENDPOINT
app.post('/api/scan', async (req, res) => {
  const clientIp = getClientIp(req);
  const rateCheck = checkClientRateLimit(clientIp, 'web');
  if (!rateCheck.allowed) {
    res.setHeader('Retry-After', String(rateCheck.retryAfterSec));
    return res.status(429).json({
      error: `Too many scan requests from this IP. Please retry in ${rateCheck.retryAfterSec}s.`
    });
  }

  const uid = getAuthenticatedUserId(req);
  const isAuthenticated = Boolean(uid && getAccountById(uid));
  const guestPolicy = getGuestScanPolicy();
  const todayUtc = new Date().toISOString().slice(0, 10);
  let guestScansRemaining: number | null = null;
  let guestIpKey: string | null = null;
  let guestCookieKey: string | null = null;
  let guestCookieToken: string | null = null;
  let guestReserved = false;
  let quotaConsumedHost: string | null = null;
  const refundWebQuota = async () => {
    if (quotaConsumedHost) {
      releaseScanTargetQuota({ userId: isAuthenticated ? uid : null, clientIp, mode: 'web', rawTarget: quotaConsumedHost });
      quotaConsumedHost = null;
    }
    if (guestReserved && guestIpKey && guestCookieKey) {
      guestReserved = false;
      const [ipNow, ckNow] = await Promise.all([
        decrementDurableGuestQuota(guestIpKey),
        decrementDurableGuestQuota(guestCookieKey),
      ]);
      if (guestCookieToken) setGuestQuotaCookie(res, req, todayUtc, Math.max(ipNow, ckNow), guestCookieToken);
    }
  };

  if (!isAuthenticated) {
    if (!guestPolicy.enabled) {
      return res.status(401).json({
        error: 'Please sign in to run a Website & API security audit.',
        code: 'AUTH_REQUIRED',
      });
    }

    const cookieState = getGuestCookieCountToday(req, todayUtc);
    guestCookieToken = cookieState.token;
    guestIpKey = `checkmyapk:guest:ip:${todayUtc}:${hashQuotaId(clientIp)}`;
    guestCookieKey = `checkmyapk:guest:ck:${todayUtc}:${hashQuotaId(cookieState.token)}`;

    const [ipUsed, cookieRedisUsed] = await Promise.all([
      getDurableGuestQuotaCount(guestIpKey),
      getDurableGuestQuotaCount(guestCookieKey),
    ]);
    const effectiveUsed = Math.max(ipUsed, cookieRedisUsed, cookieState.count);

    if (effectiveUsed >= guestPolicy.dailyLimit) {
      return res.status(429).json({
        error: `Free guest limit reached (${guestPolicy.dailyLimit}/${guestPolicy.dailyLimit} today). Sign in free to continue auditing.`,
        code: 'GUEST_LIMIT_REACHED',
      });
    }

    // Reserve quota atomically BEFORE scanning so parallel tabs / refreshes cannot bypass it
    const [newIpCount, newCkCount] = await Promise.all([
      incrementDurableGuestQuota(guestIpKey),
      incrementDurableGuestQuota(guestCookieKey),
    ]);
    const reservedCount = Math.max(newIpCount, newCkCount, effectiveUsed + 1);
    guestReserved = true;
    setGuestQuotaCookie(res, req, todayUtc, reservedCount, cookieState.token);
    guestScansRemaining = Math.max(0, guestPolicy.dailyLimit - reservedCount);
  }

  const activePlan = isAuthenticated ? getAccountPlanById(uid!) : 'free';
  const policy = getPlanPolicy(activePlan);

  const startTime = Date.now();
  const scanDeadlineMs = startTime + 28000; 
    let scanPartial = false; 
    const realTimeLogs: Array<{ time: string; msg: string }> = [];

  const log = (msg: string) => {
    const elapsed = ((Date.now() - startTime) / 1000).toFixed(2);
    realTimeLogs.push({ time: `[+${elapsed}s]`, msg });
    console.log(`[SecureAppAI +${elapsed}s] ${msg}`);
  };

  let { targetUrl, authHeader, authCookie } = req.body;

  if (!targetUrl || typeof targetUrl !== 'string') {
    await refundWebQuota();
    return res.status(400).json({ error: 'Please provide a valid target URL.' });
  }

  if ((authHeader || authCookie) && !policy.features.authenticatedWebScan) {
    await refundWebQuota();
    return res.status(403).json({
      error: 'Authenticated Bearer JWT / Cookie API auditing requires Pro Security ($15/mo) or Team & Agency ($79/mo).',
    });
  }

  const normalizedTarget = normalizeWebsiteUrl(targetUrl);
  if (!normalizedTarget) {
    await refundWebQuota();
    return res.status(400).json({ error: 'Please provide a valid target URL, e.g. example.com' });
  }
  targetUrl = normalizedTarget;

  log(`Target identified: ${targetUrl}`);

  try {
    const parsedUrl = new URL(targetUrl);

    // DNS-Rebinding + Private CIDR + Metadata SSRF Protection Guard
    const ssrfCheck = await validateTargetSafety(targetUrl, { isProd: IS_PROD });
    if (!ssrfCheck.allowed) {
      await refundWebQuota();
      return res.status(400).json({ error: ssrfCheck.reason || 'Blocked by SSRF security policy.' });
    }

    // Strict Per-Plan Monthly Unique Target & Re-scan Quota Guard
    const quota = consumeScanTargetQuota({
      userId: uid,
      clientIp,
      mode: 'web',
      rawTarget: parsedUrl.hostname,
    });
    if (!quota.allowed) {
      await refundWebQuota();
      return res.status(429).json({ error: quota.message || 'Monthly audit quota reached.' });
    }
    quotaConsumedHost = parsedUrl.hostname;
    log(
      `Plan check (${policy.name}): ${quota.isRescan ? 'Re-scan' : 'New target'} #${quota.targetScanCount} • ${quota.monthlyAppsUsed}/${quota.monthlyAppLimit} unique app/site slots used this month.`
    );

    log(`DNS verified (${ssrfCheck.resolvedIps[0] || parsedUrl.hostname}); connecting over ${parsedUrl.protocol}...`);

    // Step 1: Network Handshake & Fetch HTML + Headers
    // Tolerates expired/self-signed certs (AUDIT_HTTPS_AGENT) after SSRF check so TLS scanner flags them in report.
    const fetchStart = Date.now();
    const fetchTargetOnce = (tMs: number) =>
      axios.get(targetUrl, {
        timeout: tMs,
        httpsAgent: AUDIT_HTTPS_AGENT,
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
          'Accept-Language': 'en-US,en;q=0.9'
        },
        maxRedirects: 3,
        validateStatus: () => true
      });

    let initialRes;
    try {
      initialRes = await fetchTargetOnce(12000);
    } catch (firstErr: any) {
      try {
        log(`Initial request slow/interrupted (${firstErr.message}); retrying once...`);
        initialRes = await fetchTargetOnce(12000);
      } catch (fetchErr: any) {
        log(`Connection failed: ${fetchErr.message}`);
        await refundWebQuota();
        return res.status(400).json({
          error: `Could not connect to ${targetUrl}. Please ensure the server is online. (${fetchErr.message})`
        });
      }
    }

    // Re-check final redirect target against SSRF guard to defeat HTTP redirect-to-localhost/metadata attacks
    const finalResolvedUrl = String((initialRes.request as any)?.res?.responseUrl || targetUrl);
    if (finalResolvedUrl !== targetUrl) {
      const redirectCheck = await validateTargetSafety(finalResolvedUrl, { isProd: IS_PROD });
      if (!redirectCheck.allowed) {
        await refundWebQuota();
        return res.status(400).json({
          error: `Target redirected to blocked internal resource: ${redirectCheck.reason}`
        });
      }
    }

    const latencyMs = Date.now() - fetchStart;
    log(`HTTP handshake complete: HTTP ${initialRes.status} in ${latencyMs}ms`);

    const html = typeof initialRes.data === 'string' ? initialRes.data : '';
    const headers = initialRes.headers;

    // Check Domain Ownership Verification (DNS TXT, meta tag, or .well-known)
    const ownership = await verifyDomainOwnership(targetUrl, html);
    const verifiedOrLocal = ownership.verified || ssrfCheck.isLoopback;
    const rateBurstCount = policy.features.burst15Req && verifiedOrLocal ? 15 : 4;
    log(
      !policy.features.burst15Req
        ? `Starter plan uses safe ${rateBurstCount}-request rate check (upgrade to Pro for verified 15-request burst).`
        : ownership.verified
          ? `Domain ownership verified via ${ownership.method}; full active checks unlocked.`
          : ssrfCheck.isLoopback
            ? `Local dev target detected; running full probe suite.`
            : `Unverified external domain: running safe ${rateBurstCount}-request non-intrusive profile.`
    );

    // Step 2: Extract JavaScript bundles (filter external origins via SSRF guard)
    const rawScriptUrls = extractScriptUrls(html, targetUrl).slice(0, 25);
    const originSafetyCache = new Map<string, boolean>([[parsedUrl.origin, true]]);
    const firstUrlByOrigin = new Map<string, string>();
    for (const sUrl of rawScriptUrls) { try { const sOrigin = new URL(sUrl).origin; if (!originSafetyCache.has(sOrigin) && !firstUrlByOrigin.has(sOrigin)) firstUrlByOrigin.set(sOrigin, sUrl); } catch {} }
      await Promise.allSettled(Array.from(firstUrlByOrigin.entries()).map(async ([sOrigin, sUrl]) => { const chk = await Promise.race([validateTargetSafety(sUrl, { isProd: IS_PROD }), new Promise<null>((resolve) => setTimeout(() => resolve(null), 3000))]); originSafetyCache.set(sOrigin, Boolean(chk?.allowed)); }));
        const scriptUrls: string[] = rawScriptUrls.filter((sUrl) => { try { return originSafetyCache.get(new URL(sUrl).origin) === true; } catch { return false; } });
    log(`Discovered ${scriptUrls.length} safe JavaScript bundles & module chunks to audit`);

    // Step 3: Run key hunter, sensitive artifact checks (.env/.git/.js.map), headers & rate-limit probes
    log(`Executing Secret Hunter & Sensitive Artifact (.env/.git/.js.map) probes...`);
    log(`Probing HTTP Security Headers, Cookies & CORS policies...`);
    log(`Testing Denial-of-Wallet rate limits (${rateBurstCount}-request safe profile)...`);

    const [keyResult, artifactFindings, headerFindings, rateLimitFinding] = await Promise.all([
      scanForLeakedKeys(scriptUrls),
      scanSensitiveWebArtifacts(targetUrl, scriptUrls),
      Promise.resolve(scanSecurityHeaders(headers, { html })),
      probeRateLimiting(targetUrl, { burstCount: rateBurstCount, verifiedMode: verifiedOrLocal })
    ]);

    // Step 3a: Discover lazy-loaded SPA route chunks (Vite/Next/Webpack) referenced inside entry bundles
    const lazyChunkSet = new Set<string>();
    const lazyChunkRx = /["']((?:\/|(?:\.\.?\/))?(?:assets\/|_next\/static\/chunks\/|static\/js\/)[a-zA-Z0-9_.\-\/]+\.(?:js|mjs))["']/g;
    for (const sc of keyResult.collectedScripts) {
      for (const m of sc.content.matchAll(lazyChunkRx)) {
        try {
          const resolved = new URL(m[1], sc.url.startsWith('http') ? sc.url : parsedUrl.origin);
          if (
            resolved.origin === parsedUrl.origin &&
            !scriptUrls.includes(resolved.href) &&
            !lazyChunkSet.has(resolved.href)
          ) {
            lazyChunkSet.add(resolved.href);
            if (lazyChunkSet.size >= 6) break;
          }
        } catch { }
      }
      if (lazyChunkSet.size >= 6) break;
    }

    if (lazyChunkSet.size > 0) {
      const lazyUrls = Array.from(lazyChunkSet);
      const lazyResult = await scanForLeakedKeys(lazyUrls);
      scriptUrls.push(...lazyResult.scannedScripts);
      keyResult.totalBytesScanned += lazyResult.totalBytesScanned;
      keyResult.totalLinesInspected += lazyResult.totalLinesInspected;
      keyResult.collectedScripts.push(...lazyResult.collectedScripts);
      keyResult.collectedScriptContent = `${keyResult.collectedScriptContent}\n${lazyResult.collectedScriptContent}`.slice(0, 2 * 1024 * 1024);
      for (const f of lazyResult.findings) {
        if (!keyResult.findings.some((existing) => existing.type === f.type && existing.proof === f.proof)) {
          keyResult.findings.push(f);
        }
      }
      log(`Audited ${lazyResult.scannedScripts.length} lazy-loaded SPA chunk(s) referenced by entry bundles`);
    }

    // Step 3b: Feed extracted JS bundles + HTML into DB probe, DOM XSS / OpenAPI / GraphQL / JWT deep inspection!
    log(`Probing extracted client scripts for Firebase/Supabase DB rules & Auth tokens...`);
    if (authHeader || authCookie) {
      log(`Optional target-origin auth context attached (redacted from logs, same-origin only)...`);
    }
    log(`Scanning JS bundles for DOM XSS sinks, OpenAPI/Swagger, GraphQL introspection & JWT weaknesses...`);
    log(`Running Dynamic CORS Reflection, SSL/TLS cert, DNS SPF/DMARC & JS Supply-Chain (SRI) posture probes...`);
    log(`Querying Google OSV.dev CVE database & auditing Cloud Storage (S3/GCS/Azure) bucket ACLs...`);

    const npmPackages = extractNpmVersionsFromWebAssets(html, keyResult.collectedScripts);
    const deepProbes = Promise.all([
      probeDatabaseSecurity(html, keyResult.collectedScriptContent),
      runWebDeepAudit({
        targetUrl,
        html,
        initialStatus: initialRes.status,
        collectedScripts: keyResult.collectedScripts,
        authHeader: typeof authHeader === 'string' ? authHeader : undefined,
        authCookie: typeof authCookie === 'string' ? authCookie : undefined,
        verifiedOrLocal
      }),
      runNetworkPostureAudit({
        targetUrl,
        html,
        isLoopback: ssrfCheck.isLoopback,
        collectedScripts: keyResult.collectedScripts
      }),
      auditCloudStorageBuckets([html, keyResult.collectedScriptContent], { isProd: IS_PROD }),
      queryOsvCveDatabase(npmPackages, { isApk: false })
    ]);

    const deepResult = await Promise.race([deepProbes, new Promise<null>((resolve) => setTimeout(() => resolve(null), Math.max(0, scanDeadlineMs - Date.now())))]); 
        if (!deepResult) scanPartial = true; 
        const [dbFindings, webDeepResult, networkPostureResult, cloudResult, osvResult] = deepResult ?? [[], { findings: [], surface: { discoveredRoutes: [], apiEndpoints: [], domSinks: [], jwtAudits: [] } }, { findings: [], posture: { corsReflection: 'none', tlsProtocol: null, dmarcPolicy: null, missingSriCount: 0 } }, { findings: [], probedBuckets: [] }, { findings: [], vulnerableDependencies: [], inspectedDependenciesCount: 0 }] as any; 
        const detectedTech = detectTechnologies(`${html}\n${keyResult.collectedScriptContent.slice(0, 120000)}`, headers);
    log(`Fingerprinted technologies: ${detectedTech.join(', ') || 'Standard Web Stack'}`);
    log(
      `Deep Web Surface: ${webDeepResult.surface.discoveredRoutes.length} routes, ` +
      `${webDeepResult.surface.apiEndpoints.length} API paths, ` +
      `${webDeepResult.surface.domSinks.length} DOM sinks, ` +
      `${webDeepResult.surface.jwtAudits.length} JWT(s) · OSV=${osvResult.inspectedDependenciesCount} pkg(s) · Buckets=${cloudResult.probedBuckets.length}`
    );
    log(
      `Network & Supply-Chain Posture: CORS=${networkPostureResult.posture.corsReflection}, ` +
      `TLS=${networkPostureResult.posture.tlsProtocol || 'HTTP/Local'}, ` +
      `DMARC=${networkPostureResult.posture.dmarcPolicy || 'none'}, ` +
      `SRI Missing=${networkPostureResult.posture.missingSriCount}`
    );

    const transportFindings: any[] = [];
    if (parsedUrl.protocol === 'http:' && !ssrfCheck.isLoopback) {
      transportFindings.push({
        category: 'Transport Encryption (TLS)',
        type: 'Unencrypted HTTP Website Transport',
        severity: 'HIGH',
        proof: `Site responded directly over cleartext ${targetUrl} without HTTPS enforcement.`,
        description: 'Traffic sent over HTTP can be intercepted or altered by attackers on public Wi-Fi or local networks.',
        remediation: 'Enable SSL/TLS certificate (Let\'s Encrypt/Cloudflare) and force 301 redirects from http:// to https://.',
        owaspRef: 'OWASP-A02'
      });
    }

    log(`Inspected ${keyResult.totalLinesInspected} lines of code (${(keyResult.totalBytesScanned / 1024).toFixed(1)} KB)`);
    log(`Found ${keyResult.findings.length + artifactFindings.length} leaked secret/artifact alerts, ${headerFindings.filter(h => h.severity !== 'PASS' && h.severity !== 'INFO').length} header flags`);

    // Deduplicate outdated library checks if OSV.dev already matched the exact package name
    const osvMatchedNames = new Set(osvResult.vulnerableDependencies.map(d => d.packageName.toLowerCase()));
    const filteredNetworkFindings = networkPostureResult.findings.filter((nf) => {
      const m = nf.type.match(/^Outdated\s+([a-zA-Z0-9._-]+)\s+Library/i);
      if (m && osvMatchedNames.has(m[1].toLowerCase())) return false;
      return true;
    });

    // Aggregate Findings
    const allFindings = [
      ...transportFindings,
      ...keyResult.findings.map(f => ({ ...f, category: 'API Keys & Secrets', owaspRef: f.owaspRef || 'OWASP-A02' })),
      ...artifactFindings.map(f => ({ ...f, category: 'Exposed Source Maps & Configs', owaspRef: f.owaspRef || 'OWASP-A05' })),
      ...headerFindings.map(f => ({ ...f, category: 'Security Headers & CORS', owaspRef: f.owaspRef || 'OWASP-A05' })),
      ...dbFindings.map(f => ({ ...f, category: 'Database & Cloud Rules', owaspRef: f.owaspRef || 'OWASP-A01' })),
      ...cloudResult.findings,
      ...osvResult.findings,
      ...webDeepResult.findings.map(f => ({ ...f, owaspRef: f.owaspRef || 'OWASP-A05' })),
      ...filteredNetworkFindings.map(f => ({ ...f, owaspRef: f.owaspRef || 'OWASP-A05' })),
      { ...rateLimitFinding, category: 'Rate Limiting & Cost Protection', owaspRef: rateLimitFinding.owaspRef || 'OWASP-API04' }
    ];

    const attackChains = detectCompoundAttackChains(allFindings, false);
    if (attackChains.length > 0) {
      log(`Correlated ${attackChains.length} compound attack chain(s) across discovered findings.`);
    }

    // Step 4: Mathematical Scoring
    log(`Computing formal vulnerability deduction score...`);
    const finalReport = computeSecurityScore(targetUrl, allFindings);

    // Step 5: Summary (Skip Gemini API tokens for guest scans — zero AI cost!)
    let aiSummary: string;
    if (!isAuthenticated) {
      log(`Generating deterministic summary (guest scan — zero AI token cost)...`);
      aiSummary = buildDeterministicWebSummary(targetUrl, allFindings, {
        serverHeader: headers['server'] ? String(headers['server']) : undefined,
        scriptsCount: scriptUrls.length,
        detectedTech
      });
    } else {
      log(`Invoking Gemini Neural Engine for compound threat synthesis...`);
      aiSummary = await generateAiSecuritySummary(
        targetUrl,
        allFindings,
        {
          serverHeader: headers['server'] ? String(headers['server']) : undefined,
          scriptsCount: scriptUrls.length,
          detectedTech
        }
      );
    }
    finalReport.aiExecutiveSummary = aiSummary;

    if (!isAuthenticated) {
      console.log(
        `[GuestScan] ip=${clientIp} target=${targetUrl} remaining=${guestScansRemaining}/${guestPolicy.dailyLimit} date=${todayUtc} score=${finalReport.score}`
      );
    }

    const totalDuration = ((Date.now() - startTime) / 1000).toFixed(2);
    log(`Audit successfully concluded in ${totalDuration}s. Final Grade: ${finalReport.grade} (${finalReport.score}/100)`);

    // Attach deep telemetry
    const enrichedResponse = {
      ...finalReport,
      isGuestScan: !isAuthenticated, 
        partial: scanPartial,
      guestScansRemaining,
      attackChains,
      webDeepSurface: webDeepResult.surface,
      networkPosture: networkPostureResult.posture,
      cloudBuckets: cloudResult.probedBuckets,
      cveFindings: osvResult.vulnerableDependencies,
      domainVerification: {
        verified: ownership.verified,
        method: ownership.method || null,
        token: ownership.token,
        burstProfile: `${rateBurstCount} reqs`
      },
      telemetry: {
        latencyMs,
        totalBytesScanned: keyResult.totalBytesScanned,
        totalLinesInspected: keyResult.totalLinesInspected,
        scriptsCount: scriptUrls.length,
        detectedTech,
        durationSeconds: totalDuration,
        realTimeLogs
      }
    };

    recordCompletedScan('web');
    return res.json(enrichedResponse);

  } catch (err: any) {
    console.error('[SecureAppAI] Scan error:', err);
    await refundWebQuota();
    return res.status(500).json({ error: err.message || 'An unexpected error occurred during security audit.' });
  }
});

// 🤖 ON-DEMAND AI VULNERABILITY FIX DOCTOR (Pro & Agency Exclusive)
app.post('/api/explain-vulnerability', async (req, res) => {
  const uid = getAuthenticatedUserId(req);
  const policy = getPlanPolicy(getAccountPlanById(uid));
  if (!policy.features.aiFixDoctor) {
    return res.status(403).json({
      error: 'AI Code Fix Doctor & copy-paste code patches require Pro Security ($15/mo) or Team & Agency ($79/mo).',
    });
  }

  const aiRate = checkClientRateLimit(getClientIp(req), 'ai');
  if (!aiRate.allowed) {
    res.setHeader('Retry-After', String(aiRate.retryAfterSec));
    return res.status(429).json({ error: `AI Fix Doctor rate limit reached. Retry in ${aiRate.retryAfterSec}s.` });
  }
  try {
    const { finding, detectedTech = [], targetUrl = '', framework } = req.body;
    if (!finding || !finding.type) {
      return res.status(400).json({ error: 'Finding payload is required.' });
    }

    console.log(`[AI Fix Doctor] Generating deep remediation guide for "${finding.type}"...`);
    const deepFix = await generateVulnerabilityDeepFix(
      finding,
      Array.isArray(detectedTech) ? detectedTech : [detectedTech],
      targetUrl,
      framework
    );

    return res.json(deepFix);
  } catch (err: any) {
    console.error('[AI Fix Doctor] Error:', err);
    return res.status(500).json({ error: err.message || 'Failed to generate AI fix guide.' });
  }
});

function validateApkUpload(req: express.Request): { error?: string; buffer?: Buffer; fileName?: string } {
  if (!req.file || !req.file.buffer) {
    return { error: 'Please select an Android .apk or .aab file to upload.' };
  }
  // Verify ZIP/APK/AAB local file header magic bytes ('PK' = 0x50 0x4B) before unzipping
  if (req.file.buffer.length < 4 || req.file.buffer[0] !== 0x50 || req.file.buffer[1] !== 0x4b) {
    return { error: 'Invalid Android package: uploaded file is not a valid ZIP/APK/AAB archive.' };
  }
  return {
    buffer: req.file.buffer,
    fileName: req.file.originalname || 'application.apk'
  };
}

async function runApkAuditPipeline(
  apkBuffer: Buffer,
  fileName: string,
  onProgress?: (progress: number, stage: string, timeLabel: string) => void
) {
  const startTime = Date.now();
  const realTimeLogs: Array<{ time: string; msg: string }> = [];

  const log = (msg: string, progress = 15) => {
    const elapsed = ((Date.now() - startTime) / 1000).toFixed(2);
    const timeLabel = `[+${elapsed}s]`;
    realTimeLogs.push({ time: timeLabel, msg });
    console.log(`[ApkAudit +${elapsed}s] ${msg}`);
    onProgress?.(progress, msg, timeLabel);
  };

  const sizeMb = (apkBuffer.length / 1024 / 1024).toFixed(1);
  log(`APK received: ${fileName} (${sizeMb} MB)`, 15);
  log(`Decompressing APK zip container, AndroidBinaryXML & DEX bytecode...`, 30);

  // Yield briefly to the event loop before synchronous ZIP/DEX disassembly so concurrent SSE/API requests stay responsive
  await new Promise<void>((r) => setImmediate(r));
  let apkScanResult;
  try {
    apkScanResult = await scanApkBuffer(apkBuffer, fileName);
  } catch (zipErr: any) {
    throw new Error(`Invalid or corrupted APK container (${zipErr?.message || 'unable to unpack binary entries'}).`);
  }

  log(`Package identified: ${apkScanResult.packageName} v${apkScanResult.versionName || '1.0'} (Target SDK: ${apkScanResult.targetSdkVersion})`, 45);
  log(`Framework fingerprinted: ${apkScanResult.frameworkDetected} • Inspected ${apkScanResult.permissions.length} permissions & ${apkScanResult.exportedComponents?.totalExported || 0} exported IPC components`, 55);

  if (apkScanResult.dexBytecodeGraph) {
    const cfg = apkScanResult.dexBytecodeGraph;
    const crossHops = cfg.interproceduralPathsCount || 0;
    log(
      `Stage 2.5 Bytecode CFG: Disassembled ${cfg.methodsAnalyzed.toLocaleString()} methods (${cfg.instructionsScanned.toLocaleString()} Dalvik opcodes) in ${cfg.durationMs}ms — ${cfg.taintPaths.length} taint flow(s) (${crossHops} cross-method)`,
      68
    );
  }
  if (apkScanResult.nativeElfSummary && apkScanResult.nativeElfSummary.uniqueLibrariesCount > 0) {
    const elf = apkScanResult.nativeElfSummary;
    log(
      `Native ELF (.so) Audit: Checked ${elf.uniqueLibrariesCount} binaries (${elf.appLibrariesCount} app libs, ${elf.nativeStringsScannedKb} KB native strings; pinning=${apkScanResult.pinningStatus?.active ? 'ACTIVE' : 'NONE'})`,
      73
    );
  }

  // ── Stage 3: Auto-Extracted Backend API & BaaS Live Probing ──
  const allApkFindings: any[] = [...apkScanResult.findings];
  const baasTargets = apkScanResult.baasUrls || [];
  const baasJwtHints = apkScanResult.baasJwtHints || [];
  const customApiTargets = (apkScanResult.discoveredEndpoints || []).slice(0, 3);
  const probedApis: Array<{
    url: string;
    status: number | string;
    latencyMs: number;
    cors: string;
    hsts: boolean;
    reachable: boolean;
  }> = [];

  if (baasTargets.length > 0 || customApiTargets.length > 0) {
    log(`Stage 3 Active Probe: Auditing ${baasTargets.length} BaaS & ${customApiTargets.length} extracted backend endpoints...`, 78);

    const dbProbePromise = baasTargets.length > 0
      ? probeDatabaseSecurity('', [...baasTargets, ...baasJwtHints].join('\n')).catch(() => [])
      : Promise.resolve([]);

    const apiProbePromises = customApiTargets.map(async (apiUrl) => {
      const probeStart = Date.now();
      try {
        const apiSafety = await validateTargetSafety(apiUrl, { isProd: IS_PROD });
        if (!apiSafety.allowed) {
          probedApis.push({
            url: apiUrl,
            status: 'Blocked (Internal/Unsafe)',
            latencyMs: Date.now() - probeStart,
            cors: 'N/A',
            hsts: false,
            reachable: false
          });
          return;
        }
        const apiRes = await axios.get(apiUrl, {
          timeout: 3500,
          httpsAgent: AUDIT_HTTPS_AGENT,
          maxRedirects: 2,
          validateStatus: () => true,
          headers: { 'User-Agent': 'CheckMyAPK-Stage3-Auditor/1.0' }
        });
        const latencyMs = Date.now() - probeStart;
        const headerFindings = scanSecurityHeaders(apiRes.headers || {});
        const corsOrigin = String(apiRes.headers?.['access-control-allow-origin'] || 'Restricted');
        const hsts = Boolean(apiRes.headers?.['strict-transport-security']);

        for (const hf of headerFindings) {
          if (hf.type.includes('Critical Insecure CORS')) {
            allApkFindings.push({
              category: 'Backend API & Cloud DB (Stage 3)',
              type: `Extracted Backend API Misconfiguration: ${hf.type}`,
              severity: 'HIGH',
              proof: `Target ${apiUrl} returned ${hf.proof}`,
              description: hf.description,
              remediation: hf.remediation,
              owaspRef: hf.owaspRef || 'OWASP-API08'
            });
          }
        }

        probedApis.push({
          url: apiUrl,
          status: apiRes.status,
          latencyMs,
          cors: corsOrigin,
          hsts,
          reachable: true
        });
      } catch (probeErr: any) {
        probedApis.push({
          url: apiUrl,
          status: probeErr?.code === 'ECONNABORTED' ? 'Timeout' : 'Unreachable',
          latencyMs: Date.now() - probeStart,
          cors: 'N/A',
          hsts: false,
          reachable: false
        });
      }
    });

    const [dbResults] = await Promise.all([dbProbePromise, ...apiProbePromises]);
    for (const df of dbResults) {
      allApkFindings.push({
        category: 'Backend API & Cloud DB (Stage 3)',
        type: df.type,
        severity: df.severity === 'INFO' ? 'LOW' : df.severity,
        proof: df.proof,
        description: df.description,
        remediation: df.remediation,
        owaspRef: df.owaspRef || 'OWASP-A01'
      });
    }

    const reachableCount = probedApis.filter(p => p.reachable).length;
    if (reachableCount > 0 && !allApkFindings.some(f => f.category === 'Backend API & Cloud DB (Stage 3)' && (f.severity === 'CRITICAL' || f.severity === 'HIGH'))) {
      allApkFindings.push({
        category: 'Backend API & Cloud DB (Stage 3)',
        type: `Live Extracted Backend APIs Audited (${reachableCount} Reachable)`,
        severity: 'PASS',
        proof: `Verified ${reachableCount}/${probedApis.length} extracted backend targets (${probedApis.filter(p => p.reachable).map(p => `${p.url} -> HTTP ${p.status}`).join(', ')}) with zero open DB or CORS credential leaks.`,
        description: 'Extracted backend API endpoints responded over HTTPS without permissive credentialed CORS wildcards or open anonymous BaaS reads.',
        remediation: 'Maintain strict per-route JWT authentication and WAF throttling on all mobile backend API endpoints.',
        owaspRef: 'OWASP-API01'
      });
    }
  }

  // ── Phase 1 Stage 3+: OSV.dev Maven CVEs, Cloud Buckets & App Links assetlinks.json ──
  const httpsDeepLinkHosts = Array.from(
    new Set(
      (apkScanResult.deepLinkTargets || [])
        .filter((d) => /^https?$/i.test(d.scheme) && d.host && !d.host.includes('*') && d.host.includes('.'))
        .map((d) => d.host.toLowerCase())
        .filter((h) => !h.endsWith('.localhost') && h !== 'example.com' && h !== 'example.org')
    )
  ).slice(0, 2);

  const mavenDeps = apkScanResult.mavenDependencies || [];
  const storageTexts = apkScanResult.extractedStorageText || [];
  const appCerts = (apkScanResult.signingCertSha256s || []).map((c) => c.toUpperCase());

  if (mavenDeps.length > 0 || storageTexts.length > 0 || httpsDeepLinkHosts.length > 0) {
    log(
      `Stage 3+ Supply-Chain & Deep Link Audit: ${mavenDeps.length} Maven deps, ${storageTexts.length} storage URL(s), ${httpsDeepLinkHosts.length} App Link host(s)...`,
      83
    );
  }

  const assetLinkProbe = async (host: string) => {
    const assetUrl = `https://${host}/.well-known/assetlinks.json`;
    try {
      const safety = await validateTargetSafety(assetUrl, { isProd: IS_PROD });
      if (!safety.allowed) return;
      const res = await axios.get(assetUrl, {
        timeout: 2600,
        httpsAgent: AUDIT_HTTPS_AGENT,
        maxRedirects: 1,
        maxContentLength: 128 * 1024,
        validateStatus: () => true,
        headers: { 'User-Agent': 'CheckMyAPK-Stage3-Auditor/1.0' }
      });

      const list = Array.isArray(res.data) ? res.data : null;
      const pkgMatched = list?.find((entry: any) => entry?.target?.package_name === apkScanResult.packageName);
      const certList: string[] = Array.isArray(pkgMatched?.target?.sha256_cert_fingerprints)
        ? pkgMatched.target.sha256_cert_fingerprints.map((s: any) => String(s).toUpperCase())
        : [];
      const certMatched = appCerts.length === 0 || appCerts.some((c) => certList.includes(c));

      if (res.status === 200 && pkgMatched && certMatched) {
        allApkFindings.push({
          category: 'Manifest & IPC Surface',
          type: `Android App Links Verified (${host})`,
          severity: 'PASS',
          proof: `Verified GET ${assetUrl} returned HTTP 200 matching package "${apkScanResult.packageName}"${
            appCerts[0] ? ` and signing SHA-256 fingerprint` : ''
          }.`,
          description: 'Domain Digital Asset Links properly bind HTTPS deep links exclusively to this verified Android application.',
          remediation: 'Keep /.well-known/assetlinks.json synchronized with your release Play App Signing certificate.',
          owaspRef: 'MASVS-PLATFORM-1'
        });
      } else {
        const reason =
          res.status !== 200
            ? `returned HTTP ${res.status}`
            : !pkgMatched
              ? `omits package_name "${apkScanResult.packageName}"`
              : 'SHA-256 signing certificate fingerprint mismatch';
        allApkFindings.push({
          category: 'Manifest & IPC Surface',
          type: `Deep Link Hijacking Risk: Missing or Unmatched assetlinks.json (${host})`,
          severity: 'MEDIUM',
          proof: `Manifest declares HTTPS App Link host "${host}", but ${assetUrl} ${reason}.`,
          description:
            'Without a verified Digital Asset Links manifest binding your package and certificate SHA-256, Android falls back to disambiguation dialogs or allows rival apps to intercept deep link intents.',
          remediation: `Publish a valid /.well-known/assetlinks.json file at https://${host}/.well-known/assetlinks.json listing "${apkScanResult.packageName}" and your release SHA-256 certificate fingerprint.`,
          owaspRef: 'MASVS-PLATFORM-1'
        });
      }
    } catch {}
  };

  const [osvApkResult, cloudApkResult] = await Promise.all([
    queryOsvCveDatabase(mavenDeps, { isApk: true }),
    auditCloudStorageBuckets(storageTexts, { isProd: IS_PROD, isApk: true }),
    ...httpsDeepLinkHosts.map((host) => assetLinkProbe(host))
  ]);

  for (const ov of osvApkResult.findings) {
    allApkFindings.push(ov);
  }
  for (const cf of cloudApkResult.findings) {
    allApkFindings.push(cf);
  }

  const apkAttackChains = detectCompoundAttackChains(allApkFindings, true);
  if (apkAttackChains.length > 0) {
    log(`Correlated ${apkAttackChains.length} mobile attack chain(s) across manifest, bytecode & Stage 3 findings.`, 86);
  }

  log(`Found ${allApkFindings.filter(f => f.severity === 'CRITICAL').length} Critical, ${allApkFindings.filter(f => f.severity === 'HIGH').length} High findings — calculating OWASP MASVS score...`, 88);
  const finalReport = computeSecurityScore(apkScanResult.packageName, allApkFindings);

  log(`Generating OWASP MASVS v2 & Bytecode Remediation Assessment...`, 94);
  const aiMobileSummary = await generateAiMobileAssessment(
    {
      packageName: apkScanResult.packageName,
      frameworkDetected: apkScanResult.frameworkDetected,
      targetSdkVersion: apkScanResult.targetSdkVersion,
      dexCount: apkScanResult.dexCount,
      fileSizeMb: sizeMb,
      architectures: apkScanResult.architectures,
      permissionsCount: apkScanResult.permissions.length,
      obfuscationStatus: apkScanResult.obfuscationStatus,
      exportedTotal: apkScanResult.exportedComponents?.totalExported || 0,
      unprotectedIpc: apkScanResult.exportedComponents?.unprotectedCount || 0,
      trackers: apkScanResult.trackers || [],
      sdks: apkScanResult.sdks || [],
      probedApisCount: probedApis.length
    },
    allApkFindings
  );
  finalReport.aiExecutiveSummary = aiMobileSummary;

  const totalDuration = ((Date.now() - startTime) / 1000).toFixed(2);
  log(`Mobile audit completed in ${totalDuration}s. Final Grade: ${finalReport.grade} (${finalReport.score}/100)`, 99);

  return {
    ...finalReport,
    isApkAudit: true,
    attackChains: apkAttackChains,
    apkMeta: {
      fileName,
      sizeMb,
      isAppBundle: apkScanResult.isAppBundle,
      sha256: apkScanResult.sha256,
      obfuscationStatus: apkScanResult.obfuscationStatus,
      packageName: apkScanResult.packageName,
      versionName: apkScanResult.versionName,
      versionCode: apkScanResult.versionCode,
      targetSdkVersion: apkScanResult.targetSdkVersion,
      minSdkVersion: apkScanResult.minSdkVersion,
      frameworkDetected: apkScanResult.frameworkDetected,
      architectures: apkScanResult.architectures,
      permissions: apkScanResult.permissions,
      dexCount: apkScanResult.dexCount,
      totalFiles: apkScanResult.telemetry.totalFiles,
      exportedComponents: apkScanResult.exportedComponents,
      deepLinkTargets: apkScanResult.deepLinkTargets || [],
      cveCount: osvApkResult.vulnerableDependencies.length,
      inspectedDepsCount: osvApkResult.inspectedDependenciesCount,
      probedBuckets: cloudApkResult.probedBuckets,
      trackers: apkScanResult.trackers || [],
      sdks: apkScanResult.sdks || [],
      discoveredEndpoints: apkScanResult.discoveredEndpoints || [],
      baasUrls: apkScanResult.baasUrls || [],
      probedApis,
      dexDeepAudit: apkScanResult.dexDeepAudit,
      dexBytecodeGraph: apkScanResult.dexBytecodeGraph,
      nativeElfSummary: apkScanResult.nativeElfSummary,
      pinningStatus: apkScanResult.pinningStatus
    },
    telemetry: {
      totalLinesInspected: apkScanResult.telemetry.totalFiles,
      totalBytesScanned: apkBuffer.length,
      scriptsCount: apkScanResult.dexCount,
      detectedTech: [
        apkScanResult.frameworkDetected,
        ...apkScanResult.architectures,
        ...(apkScanResult.sdks || []).slice(0, 4)
      ],
      durationSeconds: totalDuration,
      realTimeLogs
    }
  };
}

// Auth + plan size check BEFORE the file body is buffered in RAM.
function apkUploadGate(req: express.Request, res: express.Response, next: express.NextFunction) {
  const uid = getAuthenticatedUserId(req);
  const isGuest = !uid || !getAccountById(uid);
  // Guest gets the free plan (25 MB, 1 app/month by IP quota) without login.
  const policy = getPlanPolicy(isGuest ? 'free' : getAccountPlanById(uid));
  const limit = Math.min(policy.maxApkMb, MAX_APK_SIZE_MB) * 1024 * 1024;
  const len = Number(req.headers['content-length'] || 0);
  if (len > limit + 1024 * 1024) {
    return res.status(413).json({ error: `APK exceeds your ${policy.name} ${policy.maxApkMb} MB limit.` });
  }
  multer({ storage: multer.memoryStorage(), limits: { fileSize: limit, files: 1, fields: 5, fieldSize: 64 * 1024 } })
    .single('apk')(req, res, (err: any) => {
      if (err) return res.status(413).json({ error: `APK exceeds your ${policy.name} ${policy.maxApkMb} MB limit.` });
      next();
    });
}

async function authorizeApkRequest(
  req: express.Request,
  res: express.Response
): Promise<{ buffer: Buffer; fileName: string; policy: PlanPolicy; packageName: string; uid: string | null; isGuest: boolean; clientIp: string; ownerKey: string; guestIpKey: string | null; guestCookieKey: string | null } | null> {
  const clientIp = getClientIp(req);
  const apkRate = checkClientRateLimit(clientIp, 'apk');
  if (!apkRate.allowed) {
    res.setHeader('Retry-After', String(apkRate.retryAfterSec));
    res.status(429).json({ error: `APK scan rate limit reached. Retry in ${apkRate.retryAfterSec}s.` });
    return null;
  }

  const uid = getAuthenticatedUserId(req);
  const isGuest = !uid || !getAccountById(uid);

  const checked = validateApkUpload(req);
  if (checked.error || !checked.buffer) {
    res.status(400).json({ error: checked.error });
    return null;
  }

  const plan = isGuest ? 'free' : getAccountPlanById(uid);
  const policy = getPlanPolicy(plan);
  const maxBytes = policy.maxApkMb * 1024 * 1024;
  if (checked.buffer.length > maxBytes) {
    const fileMb = (checked.buffer.length / 1024 / 1024).toFixed(1);
    const upgradeHint =
      policy.id === 'free'
        ? 'Upgrade to Pro Security (75 MB) or Team & Agency (150 MB).'
        : policy.id === 'pro'
          ? 'Upgrade to Team & Agency ($79/mo) for large APK builds up to 150 MB.'
          : 'Split large asset packs into Android App Bundle modules.';
    res.status(413).json({
      error: `Your APK (${fileMb} MB) exceeds the ${policy.name} ${policy.maxApkMb} MB limit. ${upgradeHint}`,
    });
    return null;
  }

  const packageName = peekApkPackageName(checked.buffer, checked.fileName!);
  const quota = consumeScanTargetQuota({
    userId: isGuest ? null : uid,
    clientIp,
    mode: 'apk',
    rawTarget: packageName,
  });
  if (!quota.allowed) {
    res.status(429).json({ error: quota.message || 'Monthly APK audit quota reached.' });
    return null;
  }

  // Guest daily APK limit (default 1/day) via durable IP + cookie keys.
  let guestIpKey: string | null = null;
  let guestCookieKey: string | null = null;
  let ownerKey = uid ? `u:${uid}` : '';
  if (isGuest) {
    if (String(process.env.ALLOW_GUEST_APK_SCAN ?? 'true').trim().toLowerCase() === 'false') {
      releaseScanTargetQuota({ userId: null, clientIp, mode: 'apk', rawTarget: packageName });
      res.status(401).json({ error: 'Please sign in to run an Android APK security audit.', code: 'AUTH_REQUIRED' });
      return null;
    }
    const todayUtc = new Date().toISOString().slice(0, 10);
    const cookieState = getGuestCookieCountToday(req, todayUtc);
    ownerKey = `g:${hashQuotaId(cookieState.token)}`;
    guestIpKey = `checkmyapk:guest:apk:ip:${todayUtc}:${hashQuotaId(clientIp)}`;
    guestCookieKey = `checkmyapk:guest:apk:ck:${todayUtc}:${hashQuotaId(cookieState.token)}`;
    const rawLimit = Number(process.env.GUEST_DAILY_APK_SCAN_LIMIT ?? 1);
    const dailyLimit = Number.isFinite(rawLimit) && rawLimit >= 1 ? Math.min(20, Math.floor(rawLimit)) : 1;
    const [ipUsed, ckUsed] = await Promise.all([
      getDurableGuestQuotaCount(guestIpKey),
      getDurableGuestQuotaCount(guestCookieKey),
    ]);
    if (Math.max(ipUsed, ckUsed) >= dailyLimit) {
      releaseScanTargetQuota({ userId: null, clientIp, mode: 'apk', rawTarget: packageName });
      res.status(429).json({ error: `Free guest APK limit reached (${dailyLimit}/${dailyLimit} today). Create a free account to continue.`, code: 'GUEST_LIMIT_REACHED' });
      return null;
    }
    await Promise.all([incrementDurableGuestQuota(guestIpKey), incrementDurableGuestQuota(guestCookieKey)]);
    setGuestQuotaCookie(res, req, todayUtc, cookieState.count, cookieState.token);
  }

  return {
    buffer: checked.buffer,
    fileName: checked.fileName!,
    policy,
    packageName,
    uid: isGuest ? null : uid,
    isGuest,
    clientIp,
    ownerKey,
    guestIpKey,
    guestCookieKey,
  };
}

async function refundApkQuota(authApk: { uid: string | null; clientIp: string; packageName: string; guestIpKey: string | null; guestCookieKey: string | null }) {
  releaseScanTargetQuota({ userId: authApk.uid, clientIp: authApk.clientIp, mode: 'apk', rawTarget: authApk.packageName });
  if (authApk.guestIpKey && authApk.guestCookieKey) {
    await Promise.all([decrementDurableGuestQuota(authApk.guestIpKey), decrementDurableGuestQuota(authApk.guestCookieKey)]);
  }
}

// 📱 MOBILE APK DEEP SECURITY AUDIT ENDPOINT (Sync Direct Response)
app.post('/api/scan-apk', apkUploadGate, async (req, res) => {
  const authApk = await authorizeApkRequest(req, res);
  if (!authApk) return;
  try {
    const result = await runApkAuditPipeline(authApk.buffer, authApk.fileName);
    recordCompletedScan('apk');
    return res.json(result);
  } catch (err: any) {
    console.error('[ApkAudit] Scan error:', err);
    await refundApkQuota(authApk);
    return res.status(500).json({ error: err.message || 'Failed to parse and audit APK file.' });
  }
});

// ⚙️ ASYNC WORKER QUEUE ENDPOINT (Concurrency-Capped Non-blocking APK Deep Audit + SSE Stream)
app.post('/api/jobs/scan-apk', apkUploadGate, async (req, res) => {
  if (getQueueCapacity().isFull) {
    return res.status(503).json({ error: 'APK worker queue is at capacity right now. Please retry in a few seconds.' });
  }
  const authApk = await authorizeApkRequest(req, res);
  if (!authApk) return;

  const job = createScanJob('apk', `${authApk.fileName} (${authApk.packageName})`, authApk.policy.priorityQueue, authApk.ownerKey);
  let apkBuffer: Buffer | null = authApk.buffer;
  const fileName = authApk.fileName;

  const accepted = enqueueJobTask(
    job.id,
    async () => {
      try {
        if (!apkBuffer) throw new Error('APK buffer was unexpectedly released.');
        const report = await runApkAuditPipeline(apkBuffer, fileName, (progress, stage, timeLabel) => {
          pushScanJobProgress(job.id, progress, stage, timeLabel);
        });
        recordCompletedScan('apk');
        completeScanJob(job.id, report);
      } catch (err: any) {
        console.error(`[AsyncJob ${job.id}] Failed:`, err);
        await refundApkQuota(authApk);
        failScanJob(job.id, err?.message || 'Async APK audit failed.');
      } finally {
        // Allow immediate garbage collection of large 10-150MB APK binary buffer
        apkBuffer = null;
      }
    },
    { priority: authApk.policy.priorityQueue }
  );

  if (!accepted) {
    await refundApkQuota(authApk);
    failScanJob(job.id, 'APK worker queue saturated.');
    apkBuffer = null;
    return res.status(503).json({ error: 'APK worker queue is busy. Please try again shortly.' });
  }

  return res.status(202).json({
    jobId: job.id,
    status: job.status,
    progress: job.progress,
    queuePosition: job.queuePosition,
    pollUrl: `/api/jobs/${job.id}`,
    streamUrl: `/api/jobs/${job.id}/stream`
  });
});

function jobOwnerKeyForRequest(req: express.Request): string {
  const uid = getAuthenticatedUserId(req);
  if (uid && getAccountById(uid)) return `u:${uid}`;
  const todayUtc = new Date().toISOString().slice(0, 10);
  return `g:${hashQuotaId(getGuestCookieCountToday(req, todayUtc).token)}`;
}
function publicJob(job: any) {
  const { ownerKey, ...rest } = job || {};
  return rest;
}

app.get('/api/jobs/:jobId', (req, res) => {
  const job = getScanJob(req.params.jobId);
  if (!job || (job.ownerKey && job.ownerKey !== jobOwnerKeyForRequest(req))) {
    return res.status(404).json({ error: 'Audit job not found or expired.' });
  }
  return res.json(publicJob(job));
});

app.get('/api/jobs/:jobId/stream', (req, res) => {
  const job = getScanJob(req.params.jobId);
  if (!job || (job.ownerKey && job.ownerKey !== jobOwnerKeyForRequest(req))) {
    return res.status(404).json({ error: 'Audit job not found or expired.' });
  }

  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'private, no-store, no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders?.();

  const sendUpdate = (snapshot: any) => {
    res.write(`data: ${JSON.stringify(publicJob(snapshot))}\n\n`);
    if (snapshot.status === 'completed' || snapshot.status === 'failed') {
      unsubscribe();
      res.end();
    }
  };

  const unsubscribe = subscribeScanJob(job.id, sendUpdate);
  sendUpdate(job);

  req.on('close', () => {
    unsubscribe();
  });
});

// Handle Multer upload errors (e.g. > MAX_APK_SIZE_MB) with clean JSON responses
app.use((err: any, _req: express.Request, res: express.Response, next: express.NextFunction) => {
  if (err && err.code === 'LIMIT_FILE_SIZE') {
    return res.status(413).json({ error: `APK exceeds the ${MAX_APK_SIZE_MB}MB server memory guard limit.` });
  }
  if (err && err.name === 'MulterError') {
    return res.status(400).json({ error: `Upload error: ${err.message}` });
  }
  return next(err);
});

// Start Server
async function startServer() {
  if (!IS_PROD) {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true, allowedHosts: ['.trycloudflare.com'] },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distHtmlPath = path.join(__dirname, 'dist', 'index.html');
    app.use(express.static(path.join(__dirname, 'dist'), { index: false }));
    app.get('*', (req, res) => {
      try {
        const cleanPath = req.path.replace(/\/+$/, '');
        const esc = (s: string) =>
          s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        const applySeoMeta = (pageTitle: string, pageDesc: string, canonicalUrl: string, bodyHtml = '') => {
          let html = fs.readFileSync(distHtmlPath, 'utf8');
          html = html
            .replace(/<title>[\s\S]*?<\/title>/i, `<title>${esc(pageTitle)}</title>`)
            .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/i, `$1${esc(pageDesc)}$2`)
            .replace(/(<link\s+rel="canonical"\s+href=")[^"]*(")/i, `$1${esc(canonicalUrl)}$2`)
            .replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/i, `$1${esc(pageTitle)}$2`)
            .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/i, `$1${esc(pageDesc)}$2`)
            .replace(/(<meta\s+property="og:url"\s+content=")[^"]*(")/i, `$1${esc(canonicalUrl)}$2`)
            .replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*(")/i, `$1${esc(pageTitle)}$2`)
            .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/i, `$1${esc(pageDesc)}$2`)

            .replace(/og-image\.svg/g, 'og-image.png');

          if (bodyHtml) {

            // Prerendered content for crawlers/AI search; React replaces it on load.

            html = html.replace('<div id="root"></div>', `<div id="root">${bodyHtml}</div>`);

          }
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          return res.send(html);
        };

        const STATIC_SEO_ROUTES: Record<string, { title: string; desc: string; body?: string }> = {

          '/pricing': {

            title: 'Pricing — Android APK & Website Security Scanner | CheckMyAPK',

            desc: 'Start free with 1 app or website scan per month. Pro Security $15/month and Team & Agency $79/month with unlimited re-scans, copy-paste fix patches and CI/CD API tokens.',

            body: '<main><h1>Simple pricing. Zero guesswork.</h1><p>Start free with 1 monthly app slot, upgrade to Pro Security for unlimited re-scans and AI Fix Doctor, or scale with Team &amp; Agency for CI/CD API tokens and 150 MB builds.</p><h2>Starter — $0</h2><p>1 unique app or website per month, 25 MB APK limit, OWASP MASVS and website checks, full score and findings in your browser.</p><h2>Pro Security — $15/month, $12/month billed annually</h2><p>15 unique apps or websites per month, unlimited re-scans, 75 MB APK limit, copy-paste fix patches, PDF/JSON/Markdown exports.</p><h2>Team &amp; Agency — $79/month, $49/month billed annually</h2><p>60 unique apps or websites per month, unlimited re-scans, 150 MB APK limit, CI/CD API tokens.</p><p><a href="/">Run a free security scan</a></p></main>',

          },

          '/terms': {

            title: 'Terms of Service — CheckMyAPK',

            desc: 'Authorized security assessment rules, acceptable use and disclaimers for CheckMyAPK Android APK and website security scanning.',

            body: '<main><h1>Terms of Service — CheckMyAPK.com</h1><p>Authorized security testing only: scan only Android APKs, domains and API endpoints you own or have explicit written authorization to test. Starter accounts allow 1 unique app/site per month; Pro Security 15; Team &amp; Agency 60, with unlimited fair-use re-scans on paid plans.</p></main>',

          },

          '/refund-policy': {

            title: 'Refund & Cancellation Policy — CheckMyAPK',

            desc: 'Cancel anytime. 7-day first-purchase refund window and duplicate-billing protection for CheckMyAPK subscriptions.',

            body: '<main><h1>Refund &amp; Cancellation Policy — CheckMyAPK.com</h1><p>Cancel anytime before the next renewal; paid features stay active until the end of the billing cycle. First-time paid subscriptions can request a full refund within 7 calendar days for an unresolved platform malfunction.</p></main>',

          },
          '/about': {
            title: 'About HelpYou AI | CheckMyAPK',
            desc: 'HelpYou AI is an independent developer brand based in India building simple, useful, and safe AI-powered mobile apps and tools. CheckMyAPK is a product of HelpYou AI.',
          },
          '/apps': {
            title: 'Our Apps — HelpYou AI | CheckMyAPK',
            desc: 'Explore mobile apps and security tools built by HelpYou AI, including CheckMyAPK and upcoming Android applications.',
          },
          '/contact': {
            title: 'Contact Us — HelpYou AI | CheckMyAPK',
            desc: 'Official developer and support contact for HelpYou AI and CheckMyAPK. Reach out by email, phone, or support form.',
          },
          '/privacy-policy': {
            title: 'Privacy Policy — HelpYou AI & CheckMyAPK',
            desc: 'Privacy Policy for HelpYou AI and CheckMyAPK explaining data collection, third-party services, retention, and user data deletion requests.',
          },
        };

        if (STATIC_SEO_ROUTES[cleanPath]) {
          const meta = STATIC_SEO_ROUTES[cleanPath];

          const body = meta.body || `<main><h1>${esc(meta.title)}</h1><p>${esc(meta.desc)}</p><p><a href="/">CheckMyAPK — Android APK &amp; Website Security Scanner</a></p></main>`;

          return applySeoMeta(meta.title, meta.desc, `https://checkmyapk.com${cleanPath}`, body);
        }

        if (cleanPath === '' || cleanPath === '/') {

          const homeBody = '<main><h1>Scan APKs &amp; Websites for leaked secrets.</h1>'
            + '<p>CheckMyAPK is a free Android APK security scanner and website vulnerability scanner. Catch exposed API keys, risky Android manifest flags, weak TLS/CORS settings and missing security headers in seconds. Uploaded APKs stay in RAM only and are purged right after scanning.</p>'
            + '<h2>What it checks</h2><ul><li>Hardcoded API keys and secrets in classes.dex</li><li>debuggable, allowBackup and cleartext HTTP flags</li><li>Unprotected exported activities, services and deep links</li><li>Leaked keys in website JS bundles</li><li>Exposed .env, .git, source maps and OpenAPI specs</li><li>Missing CSP, HSTS, CORS and HttpOnly cookie flags</li></ul>'
            + '<p><a href="/pricing">Pricing</a> · <a href="/blog">Security blog</a></p></main>';

          return applySeoMeta(
            'CheckMyAPK — Android APK Security Scanner & Website Vulnerability Scanner',
            'Zero-install OWASP MASVS Android APK security scanner, secret scanner, and live website & API vulnerability scanner. Detect leaked API keys, TLS/CORS misconfigurations, and debug backdoors in seconds.',
            'https://checkmyapk.com/',
            homeBody
          );

        }

        if (cleanPath === '/blog' || cleanPath.startsWith('/blog/')) {

          const slug = cleanPath.startsWith('/blog/') ? cleanPath.slice('/blog/'.length) : null;

          const post = slug ? getBlogPostBySlug(slug) : null;

          if (slug && !post) {

            res.status(404).setHeader('Content-Type', 'text/html; charset=utf-8');

            return res.send('<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Article not found | CheckMyAPK</title><meta name="robots" content="noindex"></head><body><main><h1>Article not found</h1><p>This security guide does not exist. <a href="/blog">Browse all guides</a> or <a href="/">run a free scan</a>.</p></main></body></html>');

          }

          if (post) {

            const sections = post.sections.map((sec) =>
              `<h2>${esc(sec.heading)}</h2>` +
              sec.body.map((p) => `<p>${esc(p)}</p>`).join('') +
              (sec.bullets?.length ? `<ul>${sec.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>` : '')
            ).join('');

            const faqs = post.faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('');

            const body = `<main><article><h1>${esc(post.title)}</h1><p>${esc(post.excerpt)}</p>`
              + `<h2>Key takeaways</h2><ul>${post.summaryPoints.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>`
              + sections
              + `<h2>Frequently asked questions</h2>${faqs}`
              + `<p><a href="/">Check your APK for leaked API keys on CheckMyAPK</a></p></article></main>`;

            return applySeoMeta(post.metaTitle, post.metaDescription, `https://checkmyapk.com/blog/${post.slug}`, body);

          }

          const listBody = '<main><h1>Security Blog &amp; Remediation Guides</h1><ul>'
            + BLOG_POSTS.map((p) => `<li><a href="/blog/${p.slug}">${esc(p.title)}</a> — ${esc(p.excerpt)}</li>`).join('')
            + '</ul></main>';

          return applySeoMeta(
            'Security Blog & Remediation Guides | CheckMyAPK',
            'Practical Android APK security, OWASP MASVS v2, HTTP headers, CORS, JWT, and cloud BaaS remediation guides with copy-paste fixes.',
            'https://checkmyapk.com/blog',
            listBody
          );

        }

        // Known SPA-only routes still get the app shell.
        const KNOWN_SPA_ROUTES = new Set(['/privacy', '/terms-of-service', '/refund', '/cancellation-policy', '/account']);

        if (!KNOWN_SPA_ROUTES.has(cleanPath)) {

          res.status(404).setHeader('Content-Type', 'text/html; charset=utf-8');

          return res.send('<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Page not found | CheckMyAPK</title><meta name="robots" content="noindex"></head><body><main><h1>Page not found</h1><p>This page does not exist. <a href="/">Run a free Android APK or website security scan</a> or <a href="/blog">read the security blog</a>.</p></main></body></html>');

        }
      } catch {
        // Fallback to static index.html
      }
      return res.sendFile(distHtmlPath);
    });
  }

  app.listen(Number(PORT), '0.0.0.0', () => {
    void ensureScanStatsHydrated();
    console.log(`\n======================================================`);
    console.log(`🛡️  CheckMyAPK.com Scanner is live on: http://localhost:${PORT}`);
    console.log(`======================================================\n`);
  });
}

startServer();
