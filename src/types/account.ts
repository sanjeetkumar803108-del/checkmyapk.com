export type AccountPlan = 'free' | 'pro' | 'agency';

export interface SavedScanEntry {
  id: string;
  target: string;
  mode: 'apk' | 'web';
  score: number;
  grade: string;
  criticalCount: number;
  timestamp: string;
  hasReport?: boolean;
}

export interface TrackedTargetUsage {
  target: string;
  count: number;
}

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  authProvider?: 'email' | 'google';
  emailVerified?: boolean;
  isAdmin?: boolean;
  planExpiresAt?: string | null;
  plan: AccountPlan;
  billingCycle?: 'monthly' | 'annual';
  billingStatus?: 'active' | 'past_due' | 'on_hold' | 'paused' | 'cancelled' | 'expired' | 'failed';
  dodoCustomerId?: string | null;
  dodoSubscriptionId?: string | null;
  paddleCustomerId?: string | null;
  paddleSubscriptionId?: string | null;
  isOwner?: boolean;
  dailyScansUsed: number;
  dailyScanLimit: number | null;
  scanQuotaPeriod?: 'month' | 'day';
  monthlyAppsUsed: number;
  monthlyAppLimit: number;
  maxApkMb: number;
  maxRescansPerTarget: number | null;
  monthlyTargets?: TrackedTargetUsage[];
  apiToken: string;
  scansHistory: SavedScanEntry[];
  createdAt: string;
}

