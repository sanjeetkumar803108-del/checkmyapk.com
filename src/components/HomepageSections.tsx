import React from 'react';
import {
  ArrowRight,
  Check,
  Globe,
  Mail,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Upload,
  Zap,
} from 'lucide-react';
import type { AccountPlan, UserAccount } from '../types/account';
import type { LegalDocId } from '../data/legalDocs';
import { LiveScanTelemetryBar } from './LiveScanTelemetryBar';
import { PLAN_POLICIES } from '../data/planPolicy';

interface HomepageSectionsProps {
  currentUser: UserAccount | null;
  onSelectPlan: (plan: AccountPlan, billingCycle?: 'monthly' | 'annual') => void;
  checkoutBusyPlan?: AccountPlan | null;
  onStartAudit: (mode: 'apk' | 'web') => void;
  onOpenLegal?: (doc: LegalDocId) => void;
  onOpenPricingPage?: () => void;
  onOpenContact?: () => void;
}

const HOW_IT_WORKS_STEPS = [
  {
    num: '01',
    title: 'Upload or Paste URL',
    detail: 'Drop an .apk/.aab build or enter any live https:// website URL.',
    icon: Upload,
    accent: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/25',
  },
  {
    num: '02',
    title: 'Fast RAM-Only Scan',
    detail: 'Checks leaked keys, manifest flags, TLS/CORS headers, and open endpoints in seconds.',
    icon: Zap,
    accent: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/25',
  },
  {
    num: '03',
    title: 'Score & Fix Code',
    detail: 'Get a 0–100 score, exact file/URL evidence, and copy-paste patches.',
    icon: ShieldCheck,
    accent: 'text-violet-400 bg-violet-500/10 border-violet-500/25',
  },
];

const APK_CHECKS = [
  'Hardcoded API keys & secrets in classes*.dex',
  'debuggable, allowBackup & cleartext HTTP flags',
  'Unprotected exported activities, services & deep links',
  'Weak SSL TrustManager & missing R8 obfuscation',
  'Exposed Firebase, Supabase & public cloud buckets',
];

const WEB_CHECKS = [
  'Leaked keys in JS bundles (OpenAI, Stripe, AWS, Firebase)',
  'Exposed .env, .git, source maps & OpenAPI specs',
  'Missing CSP, HSTS, CORS & HttpOnly cookie flags',
  'Outdated frontend packages with known CVEs',
  'Rate-limit gaps & missing SPF/DMARC DNS records',
];

export const HomepageSections: React.FC<HomepageSectionsProps> = ({
  onStartAudit,
  onOpenLegal,
  onOpenPricingPage,
  onOpenContact,
}) => {
  return (
    <div className="w-full space-y-10 sm:space-y-14 pt-2 pb-6">
      {/* ── Block 1: How It Works (3 Crisp Steps) ── */}
      <section aria-label="How It Works" className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
        {HOW_IT_WORKS_STEPS.map((step) => {
          const Icon = step.icon;
          return (
            <div key={step.num} className="wb-bezel p-1 rounded-xl">
              <div className="wb-surface rounded-lg p-4 h-full space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div
                    className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 ${step.accent}`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="font-mono text-[10px] font-semibold text-slate-500 tabular-nums">
                    STEP {step.num}
                  </span>
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-display font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* ── Block 2: What It Checks (Clean 2-Column Developer Checklist) ── */}
      <section id="detection-matrix" className="scroll-mt-20 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 text-left">
          <div className="space-y-1">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-emerald-400 font-semibold">
              What It Checks
            </span>
            <h2 className="text-xl sm:text-2xl font-display font-semibold tracking-[-0.03em] text-white">
              Clear checks for mobile &amp; web builds.
            </h2>
          </div>
          <p className="text-xs text-slate-400">
            Real code &amp; header checks — no filler.
          </p>
        </div>

        <div className="wb-bezel p-1.5 rounded-2xl relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent"
          />
          <div className="wb-surface rounded-xl overflow-hidden text-left grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/10">
            {/* Android APK / AAB */}
            <div className="p-4 sm:p-5 flex flex-col justify-between gap-4">
              <div className="space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center shrink-0">
                      <Smartphone className="w-4 h-4 text-emerald-400" />
                    </div>
                    <h3 className="text-sm font-display font-semibold text-white truncate">
                      Android APK / AAB
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => onStartAudit('apk')}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-[11px] font-semibold bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/25 text-emerald-400 transition-colors cursor-pointer shrink-0"
                  >
                    <span>Scan APK</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>

                <ul className="space-y-2.5">
                  {APK_CHECKS.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-300 leading-snug"
                    >
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Website & API */}
            <div className="p-4 sm:p-5 flex flex-col justify-between gap-4">
              <div className="space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center shrink-0">
                      <Globe className="w-4 h-4 text-cyan-400" />
                    </div>
                    <h3 className="text-sm font-display font-semibold text-white truncate">
                      Website &amp; API
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => onStartAudit('web')}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-[11px] font-semibold bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/25 text-cyan-400 transition-colors cursor-pointer shrink-0"
                  >
                    <span>Scan URL</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>

                <ul className="space-y-2.5">
                  {WEB_CHECKS.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-300 leading-snug"
                    >
                      <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Block 3: Live Audit Counter + Compact 2-Card Action Strip ── */}
      <LiveScanTelemetryBar />

      {/* FAQ — visible content matching the FAQPage schema in index.html */}
      <section aria-label="Frequently Asked Questions" className="space-y-4 text-left">
        <h2 className="text-xl sm:text-2xl font-display font-semibold tracking-[-0.03em] text-white">
          Frequently asked questions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {[
            ['Are uploaded .apk files saved on your servers?',
             'No. Uploaded APK binaries stay strictly inside volatile server memory buffers during the audit and are discarded immediately once your JSON/PDF report is generated.'],
            ['What do Confirmed vs Heuristic / Tentative tags mean?',
             'Findings verified through deterministic binary parsing or live HTTP probes carry higher confidence, while pattern-matched discoveries are tagged so engineers can verify runtime protections without false alarm fatigue.'],
            ['Why does Domain Ownership verification unlock a 15-request burst?',
             'Unverified public domains receive a gentle 4-request rate probe so our scanner never overwhelms third-party sites. Verifying DNS TXT or HTML Meta ownership proves authorization for the full 15-request burst test.'],
            ['Can I export results for Play Store or GitHub PR reviews?',
             'Paid plans include Print-to-PDF formatting, structured JSON telemetry, downloadable Markdown, and a Copy PR Summary button for Slack or GitHub Pull Requests. Free scans show the full score and findings in your browser.'],
          ].map(([q, a]) => (
            <div key={q} className="wb-bezel p-1 rounded-xl">
              <div className="wb-surface rounded-lg p-4 h-full space-y-1.5">
                <h3 className="text-sm font-display font-semibold text-white">{q}</h3>
                <p className="text-xs sm:text-[13px] text-slate-400 leading-relaxed">{a}</p>
              </div>
            </div>
          ))}
        </div>
      </section>


      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-left">
        {/* Left Card: Pricing */}
        <section id="pricing" className="scroll-mt-20 wb-bezel p-1 rounded-xl">
          <div className="wb-surface rounded-lg p-4 sm:p-5 h-full flex flex-col justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-emerald-400 font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Free &amp; Pro Plans</span>
              </div>
              <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed">
                Start free with {PLAN_POLICIES.free.monthlyUniqueTargets} app or site/month. Upgrade to Pro for copy-paste patches and {PLAN_POLICIES.pro.maxApkMb} MB APKs.
              </p>
            </div>
            <div>
              {onOpenPricingPage && (
                <button
                  type="button"
                  onClick={onOpenPricingPage}
                  className="wb-emerald-btn h-9 px-4 rounded-md text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>View Pricing</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Right Card: Privacy & Support */}
        <section id="contact" className="scroll-mt-20 wb-bezel p-1 rounded-xl">
          <div className="wb-surface rounded-lg p-4 sm:p-5 h-full flex flex-col justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-cyan-400 font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Zero File Retention · Support</span>
              </div>
              <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed">
                Uploaded APKs stay in RAM only and are purged right after scanning. Questions?
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {onOpenContact ? (
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="wb-surface-muted h-9 px-4 rounded-md text-xs font-semibold text-white hover:border-cyan-500/40 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Mail className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Contact Us</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <a
                  href="mailto:support@checkmyapk.com"
                  className="wb-surface-muted h-9 px-4 rounded-md text-xs font-semibold text-white hover:border-cyan-500/40 inline-flex items-center gap-1.5 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Contact Us</span>
                </a>
              )}
              {onOpenLegal && (
                <button
                  type="button"
                  onClick={() => onOpenLegal('privacy')}
                  className="text-xs font-medium text-slate-400 hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
