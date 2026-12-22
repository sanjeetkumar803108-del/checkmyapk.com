export interface ScoreCardReportInput {
  targetUrl?: string;
  score?: number;
  grade?: string;
  isApkAudit?: boolean;
  timestamp?: string;
  findings?: Array<{ severity?: string }>;
}

function getGradePalette(score: number): { stroke: string; glow: string; badgeBg: string; badgeText: string } {
  if (score >= 85) {
    return {
      stroke: '#34d399',
      glow: 'rgba(16, 185, 129, 0.25)',
      badgeBg: 'rgba(16, 185, 129, 0.16)',
      badgeText: '#6ee7b7',
    };
  }
  if (score >= 65) {
    return {
      stroke: '#38bdf8',
      glow: 'rgba(56, 189, 248, 0.22)',
      badgeBg: 'rgba(56, 189, 248, 0.16)',
      badgeText: '#7dd3fc',
    };
  }
  if (score >= 45) {
    return {
      stroke: '#fbbf24',
      glow: 'rgba(251, 191, 36, 0.22)',
      badgeBg: 'rgba(251, 191, 36, 0.16)',
      badgeText: '#fde68a',
    };
  }
  return {
    stroke: '#fb7185',
    glow: 'rgba(244, 63, 94, 0.24)',
    badgeBg: 'rgba(244, 63, 94, 0.16)',
    badgeText: '#fda4af',
  };
}

function cleanDisplayTarget(raw?: string): string {
  if (!raw) return 'security-audit';
  return raw.replace(/^https?:\/\//i, '').replace(/\/+$/, '').slice(0, 48);
}

function sanitizeFilename(raw: string): string {
  return raw.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 36) || 'audit';
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

export async function downloadScoreCardPng(report: ScoreCardReportInput): Promise<boolean> {
  if (typeof document === 'undefined') return false;

  const width = 1080;
  const height = 1080;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return false;

  const score = Math.max(0, Math.min(100, Math.round(Number(report.score ?? 0))));
  const grade = String(report.grade || (score >= 90 ? 'A+' : score >= 80 ? 'A' : score >= 70 ? 'B' : score >= 55 ? 'C' : 'D'));
  const target = cleanDisplayTarget(report.targetUrl);
  const findings = Array.isArray(report.findings) ? report.findings : [];
  const criticalCount = findings.filter((f) => f.severity === 'CRITICAL').length;
  const highCount = findings.filter((f) => f.severity === 'HIGH').length;
  const mediumCount = findings.filter((f) => f.severity === 'MEDIUM').length;
  const lowCount = findings.filter((f) => f.severity === 'LOW').length;
  const passCount = findings.filter((f) => f.severity === 'PASS').length;
  const palette = getGradePalette(score);

  // Background
  ctx.fillStyle = '#09090b';
  ctx.fillRect(0, 0, width, height);

  // Subtle ambient glow
  const glow = ctx.createRadialGradient(width / 2, 340, 40, width / 2, 340, 520);
  glow.addColorStop(0, palette.glow);
  glow.addColorStop(1, 'rgba(9, 9, 11, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  // Outer card bezel
  roundRect(ctx, 56, 56, width - 112, height - 112, 42);
  ctx.fillStyle = '#111114';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.10)';
  ctx.stroke();

  // Top Header: Brand + Badge
  ctx.fillStyle = '#10b981';
  roundRect(ctx, 112, 114, 48, 48, 12);
  ctx.fill();
  ctx.fillStyle = '#09090b';
  ctx.font = 'bold 28px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('✓', 136, 139);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 34px system-ui, -apple-system, sans-serif';
  ctx.fillText('CheckMyAPK', 176, 139);

  const pillText = report.isApkAudit ? 'ANDROID APK AUDIT' : 'WEB SECURITY AUDIT';
  ctx.font = '600 20px ui-monospace, SFMono-Regular, monospace';
  const pillW = Math.max(240, ctx.measureText(pillText).width + 44);
  roundRect(ctx, width - 112 - pillW, 114, pillW, 48, 24);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
  ctx.stroke();
  ctx.fillStyle = '#94a3b8';
  ctx.textAlign = 'center';
  ctx.fillText(pillText, width - 112 - pillW / 2, 139);

  // Target Label
  ctx.textAlign = 'center';
  ctx.fillStyle = '#64748b';
  ctx.font = '600 22px ui-monospace, SFMono-Regular, monospace';
  ctx.fillText('AUDITED TARGET', width / 2, 232);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 42px system-ui, -apple-system, sans-serif';
  ctx.fillText(target, width / 2, 286);

  // Score Ring
  const cx = width / 2;
  const cy = 505;
  const radius = 148;

  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.lineWidth = 24;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.stroke();

  const startAngle = -Math.PI / 2;
  const endAngle = startAngle + (Math.PI * 2 * score) / 100;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, startAngle, endAngle);
  ctx.lineWidth = 24;
  ctx.lineCap = 'round';
  ctx.strokeStyle = palette.stroke;
  ctx.stroke();

  // Score Number
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 96px system-ui, -apple-system, sans-serif';
  ctx.fillText(String(score), cx, cy - 8);
  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 24px ui-monospace, SFMono-Regular, monospace';
  ctx.fillText('/ 100', cx, cy + 56);

  // Grade Pill
  const gradeLabel = `GRADE ${grade}`;
  ctx.font = 'bold 24px ui-monospace, SFMono-Regular, monospace';
  const gw = Math.max(180, ctx.measureText(gradeLabel).width + 52);
  roundRect(ctx, cx - gw / 2, 686, gw, 50, 25);
  ctx.fillStyle = palette.badgeBg;
  ctx.fill();
  ctx.strokeStyle = palette.stroke;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = palette.badgeText;
  ctx.fillText(gradeLabel, cx, 712);

  // 5 Severity Tiles
  const tiles = [
    { label: 'CRITICAL', count: criticalCount, color: '#fb7185', bg: 'rgba(244,63,94,0.10)', border: 'rgba(244,63,94,0.35)' },
    { label: 'HIGH', count: highCount, color: '#fb923c', bg: 'rgba(249,115,22,0.10)', border: 'rgba(249,115,22,0.35)' },
    { label: 'MEDIUM', count: mediumCount, color: '#fbbf24', bg: 'rgba(251,191,36,0.10)', border: 'rgba(251,191,36,0.35)' },
    { label: 'LOW', count: lowCount, color: '#38bdf8', bg: 'rgba(56,189,248,0.10)', border: 'rgba(56,189,248,0.35)' },
    { label: 'PASSED', count: passCount, color: '#34d399', bg: 'rgba(16,185,129,0.10)', border: 'rgba(16,185,129,0.35)' },
  ];

  const tileGap = 16;
  const totalTileWidth = width - 224;
  const tileW = (totalTileWidth - tileGap * 4) / 5;
  const tileY = 776;
  const tileH = 112;

  tiles.forEach((tile, idx) => {
    const tx = 112 + idx * (tileW + tileGap);
    roundRect(ctx, tx, tileY, tileW, tileH, 16);
    ctx.fillStyle = tile.bg;
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = tile.border;
    ctx.stroke();

    ctx.fillStyle = tile.color;
    ctx.font = 'bold 42px system-ui, -apple-system, sans-serif';
    ctx.fillText(String(tile.count), tx + tileW / 2, tileY + 46);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '700 16px system-ui, -apple-system, sans-serif';
    ctx.fillText(tile.label, tx + tileW / 2, tileY + 84);
  });

  // Footer
  ctx.fillStyle = '#64748b';
  ctx.font = '500 22px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'left';
  const dateText = report.timestamp
    ? new Date(report.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    : new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  ctx.fillText(`Scanned ${dateText}`, 112, 954);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#34d399';
  ctx.font = 'bold 24px ui-monospace, SFMono-Regular, monospace';
  ctx.fillText('checkmyapk.com', width - 112, 954);

  return new Promise<boolean>((resolve) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        resolve(false);
        return;
      }
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = `checkmyapk-score-${sanitizeFilename(target)}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);
      resolve(true);
    }, 'image/png');
  });
}
