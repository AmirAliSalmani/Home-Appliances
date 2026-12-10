/** Tiny in-memory limiter: good enough for one Node process in phase 1. */
const hits = new Map<string, number[]>();

export function allow(key: string, max = 5, windowMs = 10 * 60 * 1000, now = Date.now()): boolean {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= max) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  return true;
}
