import crypto from 'crypto';
import { BillingConfigError, type BillingCycle, type PaidAccountPlan } from './dodoPayments.ts';

export type { BillingCycle, PaidAccountPlan };

type EnvLike = Record<string, string | undefined>;

function clean(value: string | undefined): string {
  return String(value || '').trim();
}

/**
 * Paddle price IDs are created in the Paddle dashboard catalog
 * (Catalog > Products > product > Prices) and look like `pri_...`.
 * They are read from the same VITE_ variables the frontend uses, so the
 * hosting dashboard only needs one set of values. Price IDs and the
 * client-side token are publishable; the webhook secret is not.
 */
export function getPaddlePriceIdMap(
  env: EnvLike = process.env
): Record<PaidAccountPlan, Record<BillingCycle, string>> {
  return {
    pro: {
      monthly: clean(env.VITE_PADDLE_PRICE_PRO_MONTHLY),
      annual: clean(env.VITE_PADDLE_PRICE_PRO_ANNUAL),
    },
    agency: {
      monthly: clean(env.VITE_PADDLE_PRICE_AGENCY_MONTHLY),
      annual: clean(env.VITE_PADDLE_PRICE_AGENCY_ANNUAL),
    },
  };
}

export function resolvePlanFromPriceId(
  priceId?: string | null,
  env: EnvLike = process.env
): { plan: PaidAccountPlan; billingCycle: BillingCycle } | null {
  const target = clean(priceId || undefined);
  if (!target) return null;
  const prices = getPaddlePriceIdMap(env);
  for (const plan of ['pro', 'agency'] as const) {
    for (const cycle of ['monthly', 'annual'] as const) {
      if (prices[plan][cycle] && prices[plan][cycle] === target) {
        return { plan, billingCycle: cycle };
      }
    }
  }
  return null;
}

export function getPaddleBillingStatus(env: EnvLike = process.env) {
  const clientTokenConfigured = Boolean(clean(env.VITE_PADDLE_CLIENT_TOKEN));
  const webhookConfigured = Boolean(clean(env.PADDLE_WEBHOOK_SECRET));
  const prices = getPaddlePriceIdMap(env);
  const priceFlags = {
    pro: {
      monthly: Boolean(prices.pro.monthly),
      annual: Boolean(prices.pro.annual),
    },
    agency: {
      monthly: Boolean(prices.agency.monthly),
      annual: Boolean(prices.agency.annual),
    },
  };
  const allPricesConfigured =
    priceFlags.pro.monthly && priceFlags.pro.annual && priceFlags.agency.monthly && priceFlags.agency.annual;

  return {
    provider: 'paddle' as const,
    // Checkout can open once the client token and all four price IDs exist.
    checkoutConfigured: clientTokenConfigured && allPricesConfigured,
    // Fully configured also needs the webhook secret so paid plans activate.
    configured: clientTokenConfigured && allPricesConfigured && webhookConfigured,
    clientTokenConfigured,
    webhookConfigured,
    prices: priceFlags,
  };
}

/**
 * Verify a Paddle Billing webhook signature.
 * Header format: `Paddle-Signature: ts=<unix seconds>;h1=<hex hmac>`
 * Signed payload: `${ts}:${rawBody}` hashed with HMAC-SHA256 using the
 * notification destination's endpoint secret key. The raw, unparsed body
 * must be used. Multiple `h1` values can appear during secret rotation.
 */
export function verifyPaddleSignature(input: {
  rawBody: string | Buffer;
  signatureHeader: string | string[] | undefined;
  secret: string;
  toleranceSeconds?: number;
  nowSeconds?: number;
}): boolean {
  const secret = clean(input.secret);
  const header = Array.isArray(input.signatureHeader)
    ? input.signatureHeader[0] || ''
    : input.signatureHeader || '';
  if (!secret || !header) return false;

  let ts = '';
  const signatures: string[] = [];
  for (const part of header.split(';')) {
    const eq = part.indexOf('=');
    if (eq === -1) continue;
    const key = part.slice(0, eq).trim();
    const value = part.slice(eq + 1).trim();
    if (key === 'ts') ts = value;
    if (key === 'h1' && value) signatures.push(value);
  }
  if (!ts || signatures.length === 0) return false;

  const tsNumber = Number(ts);
  if (!Number.isFinite(tsNumber)) return false;
  const tolerance = input.toleranceSeconds ?? 300;
  const now = input.nowSeconds ?? Math.floor(Date.now() / 1000);
  if (Math.abs(now - tsNumber) > tolerance) return false;

  const rawBuffer = Buffer.isBuffer(input.rawBody) ? input.rawBody : Buffer.from(input.rawBody, 'utf8');
  const expected = crypto
    .createHmac('sha256', secret)
    .update(Buffer.concat([Buffer.from(`${ts}:`, 'utf8'), rawBuffer]))
    .digest('hex');
  const expectedBuffer = Buffer.from(expected, 'utf8');

  return signatures.some((signature) => {
    const candidate = Buffer.from(signature.toLowerCase(), 'utf8');
    return candidate.length === expectedBuffer.length && crypto.timingSafeEqual(candidate, expectedBuffer);
  });
}

export interface PaddleWebhookEvent {
  event_id: string;
  event_type: string;
  occurred_at?: string;
  notification_id?: string;
  data: Record<string, any>;
}

export function unwrapPaddleWebhook(
  rawBody: string,
  signatureHeader: string | string[] | undefined,
  env: EnvLike = process.env
): PaddleWebhookEvent {
  const secret = clean(env.PADDLE_WEBHOOK_SECRET);
  if (!secret) {
    throw new BillingConfigError('Paddle webhook secret is not configured.', 503);
  }
  if (!verifyPaddleSignature({ rawBody, signatureHeader, secret })) {
    throw new Error('Invalid Paddle webhook signature.');
  }
  const parsed = JSON.parse(rawBody) as PaddleWebhookEvent;
  if (!parsed || typeof parsed.event_type !== 'string' || !parsed.data || typeof parsed.data !== 'object') {
    throw new Error('Invalid Paddle webhook payload.');
  }
  return parsed;
}
