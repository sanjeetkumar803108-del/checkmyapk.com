import React from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Clock,
  Code2,
  ExternalLink,
  FileCheck2,
  Globe,
  Lock,
  Mail,
  MapPin,
  Phone,
  Shield,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Trash2,
  UserCheck,
} from 'lucide-react';
import {
  BRAND_INFO,
  OUR_APPS,
  PRIVACY_POLICY_SECTIONS,
  type AppShowcaseItem,
  type PrivacySectionItem,
} from '../data/brandConfig';
import { ContactUsForm } from './ContactUsForm';

export type BrandPageId = 'about' | 'apps' | 'contact' | 'privacy-policy';

interface CommonPageProps {
  onBackHome: () => void;
  onNavigatePage: (page: BrandPageId) => void;
}

const ACCENT_STYLES: Record<
  AppShowcaseItem['accent'] | PrivacySectionItem['accent'],
  {
    pill: string;
    iconBox: string;
    topGlow: string;
    borderHover: string;
    dot: string;
  }
> = {
  emerald: {
    pill: 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-400 border-emerald-500/25',
    iconBox: 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-400 border-emerald-500/25',
    topGlow: 'via-emerald-400/60',
    borderHover: 'hover:border-emerald-500/40',
    dot: 'bg-emerald-500',
  },
  cyan: {
    pill: 'bg-cyan-500/12 text-cyan-600 dark:text-cyan-400 border-cyan-500/25',
    iconBox: 'bg-cyan-500/12 text-cyan-600 dark:text-cyan-400 border-cyan-500/25',
    topGlow: 'via-cyan-400/60',
    borderHover: 'hover:border-cyan-500/40',
    dot: 'bg-cyan-500',
  },
  violet: {
    pill: 'bg-violet-500/12 text-violet-600 dark:text-violet-400 border-violet-500/25',
    iconBox: 'bg-violet-500/12 text-violet-600 dark:text-violet-400 border-violet-500/25',
    topGlow: 'via-violet-400/60',
    borderHover: 'hover:border-violet-500/40',
    dot: 'bg-violet-500',
  },
  amber: {
    pill: 'bg-amber-500/12 text-amber-600 dark:text-amber-400 border-amber-500/25',
    iconBox: 'bg-amber-500/12 text-amber-600 dark:text-amber-400 border-amber-500/25',
    topGlow: 'via-amber-400/60',
    borderHover: 'hover:border-amber-500/40',
    dot: 'bg-amber-500',
  },
  rose: {
    pill: 'bg-rose-500/12 text-rose-600 dark:text-rose-400 border-rose-500/25',
    iconBox: 'bg-rose-500/12 text-rose-600 dark:text-rose-400 border-rose-500/25',
    topGlow: 'via-rose-400/60',
    borderHover: 'hover:border-rose-500/40',
    dot: 'bg-rose-500',
  },
  sky: {
    pill: 'bg-sky-500/12 text-sky-600 dark:text-sky-400 border-sky-500/25',
    iconBox: 'bg-sky-500/12 text-sky-600 dark:text-sky-400 border-sky-500/25',
    topGlow: 'via-sky-400/60',
    borderHover: 'hover:border-sky-500/40',
    dot: 'bg-sky-500',
  },
};

const PageTopBar: React.FC<{
  badge: string;
  badgeColor?: string;
  onBackHome: () => void;
}> = ({ badge, badgeColor = 'text-emerald-600 dark:text-emerald-400 border-emerald-500/25 bg-emerald-500/10', onBackHome }) => (
  <div className="flex items-center justify-between gap-3">
    <a
      href="/"
      onClick={(e) => {
        if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
          e.preventDefault();
          onBackHome();
        }
      }}
      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg wb-surface-muted text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white transition-colors"
    >
      <ArrowLeft className="w-3.5 h-3.5" />
      <span>Back to Scanner</span>
    </a>

    <span className={`font-mono text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border ${badgeColor}`}>
      {badge}
    </span>
  </div>
);

/* ── 1. ABOUT PAGE (/about) ── */
export const AboutPage: React.FC<CommonPageProps> = ({ onBackHome, onNavigatePage }) => {
  return (
    <div className="max-w-4xl mx-auto py-3 sm:py-12 space-y-5 sm:space-y-6">
      <PageTopBar badge="HelpYou AI · Organization" onBackHome={onBackHome} />

      <div className="wb-bezel p-1.5 rounded-2xl relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
        />
        <div className="wb-surface rounded-xl p-4 sm:p-10 space-y-6 sm:space-y-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-emerald-500/15 via-cyan-500/15 to-violet-500/15 border border-emerald-500/25 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{BRAND_INFO.tagline}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-display font-bold tracking-[-0.03em] text-slate-950 dark:text-white">
              About{' '}
              <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-violet-400 bg-clip-text text-transparent">
                {BRAND_INFO.organizationName}
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              {BRAND_INFO.aboutSummary}
            </p>
          </div>

          {/* Mission Card */}
          <div className="p-5 rounded-xl bg-gradient-to-br from-emerald-500/10 via-cyan-500/5 to-transparent border border-emerald-500/25 flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-semibold">
                Our Mission
              </div>
              <p className="text-sm sm:text-base font-medium text-slate-900 dark:text-white mt-1">
                {BRAND_INFO.mission}
              </p>
            </div>
          </div>

          {/* Developer & Location Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-cyan-500/[0.06] border border-cyan-500/25 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-cyan-500/15 border border-cyan-500/25 text-cyan-600 dark:text-cyan-400 flex items-center justify-center shrink-0">
                <UserCheck className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Developer
                </div>
                <div className="text-sm font-semibold text-slate-950 dark:text-white truncate">
                  {BRAND_INFO.developerName}
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-violet-500/[0.06] border border-violet-500/25 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-violet-500/15 border border-violet-500/25 text-violet-600 dark:text-violet-400 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Location
                </div>
                <div className="text-sm font-semibold text-slate-950 dark:text-white truncate">
                  {BRAND_INFO.location}
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="pt-4 border-t border-slate-200/70 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="/apps"
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                    e.preventDefault();
                    onNavigatePage('apps');
                  }
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition-colors"
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>Explore Our Apps</span>
              </a>
              <a
                href="/contact"
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                    e.preventDefault();
                    onNavigatePage('contact');
                  }
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg wb-surface-muted text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-cyan-500/40 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-cyan-500" />
                <span>Contact Us</span>
              </a>
            </div>

            <a
              href="/privacy-policy"
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                  e.preventDefault();
                  onNavigatePage('privacy-policy');
                }
              }}
              className="text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-emerald-500 transition-colors"
            >
              Read Privacy Policy →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ── 2. OUR APPS PAGE (/apps) ── */
export const AppsPage: React.FC<CommonPageProps> = ({ onBackHome, onNavigatePage }) => {
  return (
    <div className="max-w-5xl mx-auto py-3 sm:py-12 space-y-5 sm:space-y-6">
      <PageTopBar
        badge="HelpYou AI · Apps Portfolio"
        badgeColor="text-cyan-600 dark:text-cyan-400 border-cyan-500/25 bg-cyan-500/10"
        onBackHome={onBackHome}
      />

      <div className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-display font-bold tracking-[-0.03em] text-slate-950 dark:text-white">
          Our{' '}
          <span className="bg-gradient-to-r from-cyan-400 via-emerald-400 to-violet-400 bg-clip-text text-transparent">
            Apps &amp; Tools
          </span>
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
          Simple, useful, and privacy-first software built by {BRAND_INFO.organizationName}.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {OUR_APPS.map((app) => {
          const style = ACCENT_STYLES[app.accent];
          return (
            <div key={app.id} className="wb-bezel p-1.5 rounded-2xl relative flex flex-col">
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent ${style.topGlow} to-transparent`}
              />
              <div
                className={`wb-surface rounded-xl p-5 flex-1 flex flex-col justify-between gap-5 transition-colors ${style.borderHover}`}
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`inline-flex items-center gap-1.5 text-[10px] font-mono font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border ${style.pill}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
                      {app.category}
                    </span>

                    <div className={`w-8 h-8 rounded-lg border flex items-center justify-center ${style.iconBox}`}>
                      {app.status === 'live-web' ? (
                        <Globe className="w-4 h-4" />
                      ) : (
                        <Smartphone className="w-4 h-4" />
                      )}
                    </div>
                  </div>

                  <div>
                    <h2 className="text-lg font-display font-bold text-slate-950 dark:text-white">
                      {app.name}
                    </h2>
                    <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                      {app.tagline}
                    </div>
                  </div>

                  <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
                    {app.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-200/70 dark:border-white/10 flex items-center justify-between gap-2">
                  {app.playStoreUrl ? (
                    <a
                      href={app.playStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition-colors"
                    >
                      <span>Google Play</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-500/10 border border-amber-500/25 text-amber-600 dark:text-amber-400 text-[11px] font-mono font-semibold">
                      <Clock className="w-3 h-3" />
                      Play Store: Coming soon
                    </span>
                  )}

                  {app.webUrl && (
                    <a
                      href="/"
                      onClick={(e) => {
                        if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                          e.preventDefault();
                          onBackHome();
                        }
                      }}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
                    >
                      <span>Open Web</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="wb-surface rounded-xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-violet-500/12 border border-violet-500/25 text-violet-600 dark:text-violet-400 flex items-center justify-center shrink-0">
            <Code2 className="w-4 h-4" />
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-950 dark:text-white">
              Published under {BRAND_INFO.organizationName}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              All apps follow Google Play User Data &amp; OWASP MASVS security standards.
            </div>
          </div>
        </div>

        <a
          href="/privacy-policy"
          onClick={(e) => {
            if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
              e.preventDefault();
              onNavigatePage('privacy-policy');
            }
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg wb-surface-muted text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-violet-500/40 transition-colors shrink-0"
        >
          <Lock className="w-3.5 h-3.5 text-violet-500" />
          <span>View Privacy Policy</span>
        </a>
      </div>
    </div>
  );
};

/* ── 3. CONTACT PAGE (/contact) ── */
export const ContactPage: React.FC<
  CommonPageProps & { defaultName?: string; defaultEmail?: string }
> = ({ onBackHome, defaultName = '', defaultEmail = '' }) => {
  return (
    <div className="max-w-5xl mx-auto py-3 sm:py-12 space-y-5 sm:space-y-6">
      <PageTopBar
        badge="HelpYou AI · Support Desk"
        badgeColor="text-sky-600 dark:text-sky-400 border-sky-500/25 bg-sky-500/10"
        onBackHome={onBackHome}
      />

      <div className="wb-bezel p-1.5 rounded-2xl relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent"
        />
        <div className="wb-surface rounded-xl p-4 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="space-y-2">
              <h1 className="text-3xl font-display font-bold tracking-[-0.03em] text-slate-950 dark:text-white">
                Contact{' '}
                <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                  Us
                </span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Official support &amp; developer contact for {BRAND_INFO.organizationName} and{' '}
                {BRAND_INFO.productName}.
              </p>
            </div>

            <div className="space-y-3">
              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="p-3.5 rounded-xl bg-emerald-500/[0.07] border border-emerald-500/25 flex items-start gap-3 hover:border-emerald-500/50 transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Email
                  </div>
                  <div className="text-xs sm:text-sm font-mono font-semibold text-slate-950 dark:text-white break-all">
                    {BRAND_INFO.email}
                  </div>
                </div>
              </a>

              {BRAND_INFO.phone && (
                <div className="p-3.5 rounded-xl bg-cyan-500/[0.07] border border-cyan-500/25 flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Phone
                    </div>
                    <div className="text-xs sm:text-sm font-mono font-semibold text-slate-950 dark:text-white">
                      {BRAND_INFO.phone}
                    </div>
                  </div>
                </div>
              )}

              <div className="p-3.5 rounded-xl bg-violet-500/[0.07] border border-violet-500/25 flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-violet-500/15 text-violet-600 dark:text-violet-400 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Address
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-slate-900 dark:text-slate-200 leading-relaxed">
                    {BRAND_INFO.address}
                  </div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-amber-500/[0.08] border border-amber-500/25 flex items-center gap-2.5 text-xs font-medium text-amber-700 dark:text-amber-300">
                <Clock className="w-4 h-4 shrink-0" />
                <span>{BRAND_INFO.replyTime}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactUsForm defaultName={defaultName} defaultEmail={defaultEmail} />
          </div>
        </div>
      </div>
    </div>
  );
};

/* ── 4. PRIVACY POLICY PAGE (/privacy-policy) ── */
export const PrivacyPolicyPage: React.FC<CommonPageProps> = ({ onBackHome, onNavigatePage }) => {
  return (
    <div className="max-w-4xl mx-auto py-3 sm:py-12 space-y-5 sm:space-y-6">
      <PageTopBar
        badge={`Updated ${BRAND_INFO.privacyLastUpdated}`}
        badgeColor="text-violet-600 dark:text-violet-400 border-violet-500/25 bg-violet-500/10"
        onBackHome={onBackHome}
      />

      <div className="wb-bezel p-1.5 rounded-2xl relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/60 to-transparent"
        />
        <div className="wb-surface rounded-xl p-4 sm:p-10 space-y-5 sm:space-y-6">
          <div className="space-y-3 border-b border-slate-200/70 dark:border-white/10 pb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/25 text-xs font-semibold text-violet-600 dark:text-violet-300">
              <Shield className="w-3.5 h-3.5" />
              <span>{BRAND_INFO.organizationName} &amp; {BRAND_INFO.productName}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-display font-bold tracking-[-0.03em] text-slate-950 dark:text-white">
              Privacy{' '}
              <span className="bg-gradient-to-r from-violet-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                Policy
              </span>
            </h1>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              This Privacy Policy explains how <strong>{BRAND_INFO.organizationName}</strong> and{' '}
              <strong>{BRAND_INFO.productName}</strong> collect, use, protect, and delete information
              across our website (<span className="font-mono">checkmyapk.com</span>) and mobile
              applications.
            </p>
          </div>

          <div className="space-y-4">
            {PRIVACY_POLICY_SECTIONS.map((sec) => {
              const style = ACCENT_STYLES[sec.accent];
              return (
                <section
                  key={sec.id}
                  className="p-5 rounded-xl bg-slate-50/70 dark:bg-white/[0.025] border border-slate-200/80 dark:border-white/[0.08] space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-base sm:text-lg font-display font-bold text-slate-950 dark:text-white">
                      {sec.title}
                    </h2>
                    <span className={`text-[10px] font-mono font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${style.pill}`}>
                      {sec.badge}
                    </span>
                  </div>

                  <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
                    {sec.summary}
                  </p>

                  <ul className="space-y-2">
                    {sec.points.map((pt, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-700 dark:text-slate-300 leading-relaxed"
                      >
                        <span className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${style.dot}`} />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>

          {/* Data Deletion Callout */}
          <div className="p-5 rounded-xl bg-gradient-to-r from-rose-500/10 via-amber-500/5 to-transparent border border-rose-500/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
                <Trash2 className="w-4 h-4" />
              </div>
              <div>
                <div className="text-sm font-bold text-slate-950 dark:text-white">
                  Request Data Deletion
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                  Email <span className="font-mono font-semibold">{BRAND_INFO.email}</span> anytime
                  to delete your account or stored records.
                </p>
              </div>
            </div>

            <a
              href="/contact"
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                  e.preventDefault();
                  onNavigatePage('contact');
                }
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold transition-colors shrink-0"
            >
              <FileCheck2 className="w-3.5 h-3.5" />
              <span>Contact Privacy Desk</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
