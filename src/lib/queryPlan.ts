export function speedup(beforeMs: number, afterMs: number): number {
  if (
    !Number.isFinite(beforeMs) ||
    !Number.isFinite(afterMs) ||
    beforeMs <= 0 ||
    afterMs <= 0
  ) {
    throw new RangeError("speedup requires positive, finite durations");
  }
  return beforeMs / afterMs;
}

export function barPercent(ms: number): number {
  if (!Number.isFinite(ms) || ms <= 0) {
    throw new RangeError("barPercent requires a positive, finite duration");
  }
  const min = Math.log10(0.01);
  const max = Math.log10(1000);
  const ratio = (Math.log10(ms) - min) / (max - min);
  return Math.min(Math.max(ratio, 0.02), 1) * 100;
}

export function formatMs(ms: number): string {
  if (!Number.isFinite(ms) || ms < 0) {
    throw new RangeError("formatMs requires a finite, non-negative duration");
  }
  if (ms < 1) return `${ms.toFixed(2)} ms`;
  if (ms < 100) return `${ms.toFixed(1)} ms`;
  if (ms < 1000) return `${Math.round(ms)} ms`;
  return `${(ms / 1000).toFixed(1)} s`;
}

export function maxSpeedup(
  rows: { beforeMs: number; afterMs: number }[],
): number | null {
  if (rows.length === 0) return null;
  return rows.reduce(
    (best, row) => Math.max(best, speedup(row.beforeMs, row.afterMs)),
    0,
  );
}
