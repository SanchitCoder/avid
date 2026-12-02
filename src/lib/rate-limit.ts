import "server-only";

/**
 * Sliding-window limiter held in memory. On serverless hosting each instance keeps
 * its own window, so treat it as a first line of defence (see README).
 */
const hits = new Map<string, number[]>();

export function allow(key: string, limit = 5, windowMs = 10 * 60_000): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.delete(hits.keys().next().value as string);
  return true;
}
