// A bounded, best-effort per-instance throttle. Configure distributed edge
// rate limits in the hosting dashboard as well; cold starts reset this map.
import { getRequestHeader } from "@tanstack/react-start/server";

const buckets = new Map<string, { count: number; expires: number }>();
const MAX_BUCKETS = 4096;

export function takeRequestSlot(scope: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  // Do not trust arbitrary X-Forwarded-For supplied by a client.
  const ip = getRequestHeader("x-nf-client-connection-ip")?.slice(0, 100) || "unknown";
  const key = scope + ":" + ip;
  for (const [k, bucket] of buckets) {
    if (bucket.expires <= now) buckets.delete(k);
  }
  const current = buckets.get(key);
  if (current) {
    if (current.count >= limit) return false;
    current.count++;
    return true;
  }
  if (buckets.size >= MAX_BUCKETS) return false;
  buckets.set(key, { count: 1, expires: now + windowMs });
  return true;
}
