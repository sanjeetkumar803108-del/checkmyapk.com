import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

export type ScanModeKind = 'apk' | 'web';

export interface LiveScanStats {
  totalScans: number;
  apkScans: number;
  webScans: number;
  lastScanAt: string | null;
  lastScanMode: ScanModeKind | null;
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = process.env.DATA_DIR?.trim()
  ? path.resolve(process.env.DATA_DIR.trim())
  : path.resolve(__dirname, '..', '..', '.data');
const STATS_PATH = path.join(DATA_DIR, 'scan_stats.json');
const ACCOUNTS_PATH = path.join(DATA_DIR, 'accounts.json');
const GUEST_QUOTAS_PATH = path.join(DATA_DIR, 'guest_quotas.json');

const REDIS_KEYS = {
  apk: 'checkmyapk:stats:apk',
  web: 'checkmyapk:stats:web',
  lastScanAt: 'checkmyapk:stats:last_scan_at',
  lastScanMode: 'checkmyapk:stats:last_scan_mode',
} as const;

type StatsListener = (stats: LiveScanStats) => void;
const listeners = new Set<StatsListener>();

let cachedStats: LiveScanStats | null = null;
let hydratePromise: Promise<LiveScanStats> | null = null;
let isHydrated = false;
let loggedStorageMode = false;

function getUpstashConfig(): { url: string; token: string } | null {
  const url = (process.env.UPSTASH_REDIS_REST_URL || '').trim().replace(/\/+$/, '');
  const token = (process.env.UPSTASH_REDIS_REST_TOKEN || '').trim();
  if (!url || !token) return null;
  return { url, token };
}

function parseNonNegInt(raw: unknown): number {
  const num = typeof raw === 'number' ? raw : Number(raw);
  if (!Number.isFinite(num) || num <= 0) return 0;
  return Math.floor(num);
}

function getEnvBaseline(): { apkScans: number; webScans: number } {
  return {
    apkScans: parseNonNegInt(process.env.SCAN_STATS_BASE_APK),
    webScans: parseNonNegInt(process.env.SCAN_STATS_BASE_WEB),
  };
}

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readJsonSafe<T>(filePath: string): T | null {
  try {
    if (!fs.existsSync(filePath)) return null;
    return JSON.parse(fs.readFileSync(filePath, 'utf8')) as T;
  } catch {
    return null;
  }
}

function pickNewerScanMeta(
  a: { lastScanAt: string | null; lastScanMode: ScanModeKind | null },
  b: { lastScanAt: string | null; lastScanMode: ScanModeKind | null }
): { lastScanAt: string | null; lastScanMode: ScanModeKind | null } {
  const aMs = a.lastScanAt ? Date.parse(a.lastScanAt) : NaN;
  const bMs = b.lastScanAt ? Date.parse(b.lastScanAt) : NaN;
  const aValid = Number.isFinite(aMs);
  const bValid = Number.isFinite(bMs);

  if (aValid && bValid) {
    return bMs >= aMs
      ? { lastScanAt: b.lastScanAt, lastScanMode: b.lastScanMode ?? a.lastScanMode }
      : { lastScanAt: a.lastScanAt, lastScanMode: a.lastScanMode ?? b.lastScanMode };
  }
  if (bValid) return b;
  if (aValid) return a;
  return { lastScanAt: null, lastScanMode: a.lastScanMode ?? b.lastScanMode };
}

function mergeStats(base: LiveScanStats, incoming: Partial<LiveScanStats>): LiveScanStats {
  const apkScans = Math.max(parseNonNegInt(base.apkScans), parseNonNegInt(incoming.apkScans));
  const webScans = Math.max(parseNonNegInt(base.webScans), parseNonNegInt(incoming.webScans));
  const meta = pickNewerScanMeta(
    { lastScanAt: base.lastScanAt, lastScanMode: base.lastScanMode },
    {
      lastScanAt: typeof incoming.lastScanAt === 'string' && incoming.lastScanAt ? incoming.lastScanAt : null,
      lastScanMode:
        incoming.lastScanMode === 'apk' || incoming.lastScanMode === 'web'
          ? incoming.lastScanMode
          : null,
    }
  );

  return {
    totalScans: apkScans + webScans,
    apkScans,
    webScans,
    lastScanAt: meta.lastScanAt,
    lastScanMode: meta.lastScanMode,
  };
}

/**
 * Computes an initial 100% real scan baseline strictly from persisted local
 * scan records (accounts.json & guest_quotas.json) plus optional env floor
 * (SCAN_STATS_BASE_APK / SCAN_STATS_BASE_WEB). Never fabricates numbers.
 */
function computeRealHistoricalBaseline(): LiveScanStats {
  const envBase = getEnvBaseline();
  let apkScans = envBase.apkScans;
  let webScans = envBase.webScans;
  let lastScanAt: string | null = null;
  let lastScanMode: ScanModeKind | null = null;

  const accountsDb = readJsonSafe<{
    users?: Array<{
      scansHistory?: Array<{ mode?: string; timestamp?: string }>;
      monthlyTargetCounts?: Record<string, number>;
    }>;
  }>(ACCOUNTS_PATH);

  if (Array.isArray(accountsDb?.users)) {
    let accountsApk = 0;
    let accountsWeb = 0;
    for (const user of accountsDb.users) {
      let histApk = 0;
      let histWeb = 0;
      if (Array.isArray(user.scansHistory)) {
        for (const entry of user.scansHistory) {
          if (entry?.mode === 'apk') histApk += 1;
          else if (entry?.mode === 'web') histWeb += 1;

          if (typeof entry?.timestamp === 'string' && entry.timestamp) {
            if (!lastScanAt || Date.parse(entry.timestamp) > Date.parse(lastScanAt)) {
              lastScanAt = entry.timestamp;
              lastScanMode = entry.mode === 'apk' ? 'apk' : entry.mode === 'web' ? 'web' : lastScanMode;
            }
          }
        }
      }

      let targetApk = 0;
      let targetWeb = 0;
      if (user.monthlyTargetCounts && typeof user.monthlyTargetCounts === 'object') {
        for (const [key, count] of Object.entries(user.monthlyTargetCounts)) {
          const n = parseNonNegInt(count);
          if (key.startsWith('apk:')) targetApk += n;
          else if (key.startsWith('web:')) targetWeb += n;
        }
      }

      accountsApk += Math.max(histApk, targetApk);
      accountsWeb += Math.max(histWeb, targetWeb);
    }

    apkScans = Math.max(apkScans, accountsApk);
    webScans = Math.max(webScans, accountsWeb);
  }

  const guestDb = readJsonSafe<{
    guests?: Record<
      string,
      {
        monthlyTargetCounts?: Record<string, number>;
      }
    >;
  }>(GUEST_QUOTAS_PATH);

  if (guestDb?.guests && typeof guestDb.guests === 'object') {
    let guestApk = 0;
    let guestWeb = 0;
    for (const guest of Object.values(guestDb.guests)) {
      if (guest?.monthlyTargetCounts && typeof guest.monthlyTargetCounts === 'object') {
        for (const [key, count] of Object.entries(guest.monthlyTargetCounts)) {
          const n = parseNonNegInt(count);
          if (key.startsWith('apk:')) guestApk += n;
          else if (key.startsWith('web:')) guestWeb += n;
        }
      }
    }
    if (!accountsDb?.users?.length) {
      apkScans = Math.max(apkScans, guestApk);
      webScans = Math.max(webScans, guestWeb);
    } else {
      apkScans += guestApk;
      webScans += guestWeb;
    }
  }

  return {
    totalScans: apkScans + webScans,
    apkScans,
    webScans,
    lastScanAt,
    lastScanMode,
  };
}

function saveStatsToDisk(stats: LiveScanStats) {
  try {
    ensureDataDir();
    const tmpPath = `${STATS_PATH}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(stats, null, 2), 'utf8');
    fs.renameSync(tmpPath, STATS_PATH);
  } catch (err) {
    console.warn('[ScanStats] Failed to persist scan_stats.json:', err);
  }
}

function notifyListeners(stats: LiveScanStats) {
  const snapshot = { ...stats };
  for (const listener of listeners) {
    try {
      listener(snapshot);
    } catch {
      // Ignore individual broken stream listeners
    }
  }
}

function logStorageBackendOnce() {
  if (loggedStorageMode) return;
  loggedStorageMode = true;
  if (getUpstashConfig()) {
    console.info('[ScanStats] Durable backend: Upstash Redis REST + local disk cache');
  } else {
    console.info(`[ScanStats] Durable backend: local disk (${STATS_PATH})`);
  }
}

function loadStats(): LiveScanStats {
  logStorageBackendOnce();
  if (cachedStats) return cachedStats;

  const baseline = computeRealHistoricalBaseline();
  const existing = readJsonSafe<Partial<LiveScanStats>>(STATS_PATH);
  if (
    existing &&
    typeof existing.apkScans === 'number' &&
    typeof existing.webScans === 'number' &&
    Number.isFinite(existing.apkScans) &&
    Number.isFinite(existing.webScans)
  ) {
    cachedStats = mergeStats(baseline, existing);
    if (
      cachedStats.apkScans !== existing.apkScans ||
      cachedStats.webScans !== existing.webScans
    ) {
      saveStatsToDisk(cachedStats);
    }
    return cachedStats;
  }

  cachedStats = baseline;
  saveStatsToDisk(cachedStats);
  return cachedStats;
}

async function runUpstashPipeline(commands: Array<Array<string | number>>): Promise<Array<{ result?: unknown; error?: string }> | null> {
  const cfg = getUpstashConfig();
  if (!cfg) return null;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch(`${cfg.url}/pipeline`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${cfg.token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(commands),
      signal: controller.signal,
    });
    if (!res.ok) {
      console.warn(`[ScanStats] Upstash pipeline failed with HTTP ${res.status}`);
      return null;
    }
    const data = (await res.json()) as Array<{ result?: unknown; error?: string }>;
    return Array.isArray(data) ? data : null;
  } catch (err) {
    console.warn('[ScanStats] Upstash pipeline request failed:', err instanceof Error ? err.message : err);
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function syncIncrementToUpstash(mode: ScanModeKind, fallbackSnapshot: LiveScanStats) {
  const cfg = getUpstashConfig();
  if (!cfg) return;

  const modeKey = mode === 'apk' ? REDIS_KEYS.apk : REDIS_KEYS.web;
  const results = await runUpstashPipeline([
    ['INCR', modeKey],
    ['GET', REDIS_KEYS.apk],
    ['GET', REDIS_KEYS.web],
    ['SET', REDIS_KEYS.lastScanAt, fallbackSnapshot.lastScanAt || new Date().toISOString()],
    ['SET', REDIS_KEYS.lastScanMode, mode],
  ]);

  if (!results) return;

  const remoteApk = parseNonNegInt(results[1]?.result);
  const remoteWeb = parseNonNegInt(results[2]?.result);
  const merged = mergeStats(loadStats(), {
    apkScans: remoteApk,
    webScans: remoteWeb,
    lastScanAt: fallbackSnapshot.lastScanAt,
    lastScanMode: mode,
  });

  // If Redis had a lower count than local floor (e.g. brand-new Redis DB), seed Redis upward
  const repairCmds: Array<Array<string | number>> = [];
  if (merged.apkScans > remoteApk) repairCmds.push(['SET', REDIS_KEYS.apk, merged.apkScans]);
  if (merged.webScans > remoteWeb) repairCmds.push(['SET', REDIS_KEYS.web, merged.webScans]);
  if (repairCmds.length > 0) {
    void runUpstashPipeline(repairCmds);
  }

  const changed =
    merged.apkScans !== cachedStats?.apkScans ||
    merged.webScans !== cachedStats?.webScans ||
    merged.lastScanAt !== cachedStats?.lastScanAt ||
    merged.lastScanMode !== cachedStats?.lastScanMode;

  cachedStats = merged;
  saveStatsToDisk(merged);
  if (changed) {
    notifyListeners(merged);
  }
}

/**
 * Loads durable scan counters from Upstash Redis (when configured) and merges
 * monotonically with local disk cache / real historical baseline so totals never
 * reset to zero across redeploys.
 */
export async function ensureScanStatsHydrated(): Promise<LiveScanStats> {
  const local = loadStats();
  if (!getUpstashConfig()) {
    isHydrated = true;
    return { ...local };
  }
  if (isHydrated) {
    return { ...local };
  }
  if (hydratePromise) {
    return hydratePromise;
  }

  hydratePromise = (async () => {
    const results = await runUpstashPipeline([
      ['GET', REDIS_KEYS.apk],
      ['GET', REDIS_KEYS.web],
      ['GET', REDIS_KEYS.lastScanAt],
      ['GET', REDIS_KEYS.lastScanMode],
    ]);

    if (!results) {
      return { ...loadStats() };
    }

    const remoteApk = parseNonNegInt(results[0]?.result);
    const remoteWeb = parseNonNegInt(results[1]?.result);
    const rawLastAt = typeof results[2]?.result === 'string' ? results[2].result : null;
    const rawLastMode =
      results[3]?.result === 'apk' || results[3]?.result === 'web'
        ? (results[3].result as ScanModeKind)
        : null;

    const merged = mergeStats(loadStats(), {
      apkScans: remoteApk,
      webScans: remoteWeb,
      lastScanAt: rawLastAt,
      lastScanMode: rawLastMode,
    });

    // Seed Upstash if it is brand-new or behind our persisted floor
    const seedCmds: Array<Array<string | number>> = [];
    if (merged.apkScans > remoteApk) seedCmds.push(['SET', REDIS_KEYS.apk, merged.apkScans]);
    if (merged.webScans > remoteWeb) seedCmds.push(['SET', REDIS_KEYS.web, merged.webScans]);
    if (merged.lastScanAt && merged.lastScanAt !== rawLastAt) {
      seedCmds.push(['SET', REDIS_KEYS.lastScanAt, merged.lastScanAt]);
    }
    if (merged.lastScanMode && merged.lastScanMode !== rawLastMode) {
      seedCmds.push(['SET', REDIS_KEYS.lastScanMode, merged.lastScanMode]);
    }
    if (seedCmds.length > 0) {
      await runUpstashPipeline(seedCmds);
    }

    const prev = cachedStats;
    cachedStats = merged;
    isHydrated = true;
    saveStatsToDisk(merged);

    if (
      !prev ||
      prev.apkScans !== merged.apkScans ||
      prev.webScans !== merged.webScans ||
      prev.lastScanAt !== merged.lastScanAt ||
      prev.lastScanMode !== merged.lastScanMode
    ) {
      notifyListeners(merged);
    }

    return { ...merged };
  })().finally(() => {
    hydratePromise = null;
  });

  return hydratePromise;
}

export function getLiveScanStats(): LiveScanStats {
  return { ...loadStats() };
}

export function recordCompletedScan(mode: ScanModeKind): LiveScanStats {
  const current = loadStats();
  const next: LiveScanStats = {
    apkScans: current.apkScans + (mode === 'apk' ? 1 : 0),
    webScans: current.webScans + (mode === 'web' ? 1 : 0),
    totalScans: current.apkScans + current.webScans + 1,
    lastScanAt: new Date().toISOString(),
    lastScanMode: mode,
  };

  cachedStats = next;
  saveStatsToDisk(next);
  notifyListeners(next);

  if (getUpstashConfig()) {
    void syncIncrementToUpstash(mode, next);
  }

  return { ...next };
}

export function subscribeScanStats(listener: StatsListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

// 🛡️ Persistent Guest Quota Helper (survives page refresh, restarts & redeploys)
const memoryGuestQuotaMap = new Map<string, number>();

export async function getDurableGuestQuotaCount(key: string): Promise<number> {
  const local = memoryGuestQuotaMap.get(key) ?? 0;
  const cfg = getUpstashConfig();
  if (!cfg) return local;

  const res = await runUpstashPipeline([['GET', key]]);
  const remote = res ? parseNonNegInt(res[0]?.result) : 0;
  const merged = Math.max(local, remote);
  memoryGuestQuotaMap.set(key, merged);
  return merged;
}

export async function incrementDurableGuestQuota(key: string, ttlSeconds = 172800): Promise<number> {
  // Prune memory map if unusually large
  if (memoryGuestQuotaMap.size > 10000) {
    memoryGuestQuotaMap.clear();
  }
  const nextLocal = (memoryGuestQuotaMap.get(key) ?? 0) + 1;
  memoryGuestQuotaMap.set(key, nextLocal);

  const cfg = getUpstashConfig();
  if (!cfg) return nextLocal;

  const res = await runUpstashPipeline([
    ['INCR', key],
    ['EXPIRE', key, ttlSeconds],
  ]);
  const remote = res ? parseNonNegInt(res[0]?.result) : 0;
  const merged = Math.max(nextLocal, remote);
  memoryGuestQuotaMap.set(key, merged);
  return merged;
}

export async function decrementDurableGuestQuota(key: string): Promise<number> {
  const nextLocal = Math.max(0, (memoryGuestQuotaMap.get(key) ?? 0) - 1);
  memoryGuestQuotaMap.set(key, nextLocal);
  if (!getUpstashConfig()) return nextLocal;
  const res = await runUpstashPipeline([['DECR', key]]);
  let remote = res ? Number(res[0]?.result) : NaN;
  if (!Number.isFinite(remote)) remote = nextLocal;
  if (remote < 0) {
    await runUpstashPipeline([['SET', key, 0]]);
    remote = 0;
  }
  const merged = Math.max(0, Math.min(nextLocal, remote));
  memoryGuestQuotaMap.set(key, merged);
  return merged;
}
