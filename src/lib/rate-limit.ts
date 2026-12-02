// A simple "too many requests" guard for public forms. It counts requests per visitor inside a time window
// and says when to try again. Counts live in the server's memory, so they reset when the app restarts and
// are not shared between several server copies. That is enough for one Hostinger Node app; a shared store
// (the database) is the upgrade if the site ever runs on several servers.

interface Bucket {
  count: number;
  resetAt: number;
}

const buckets = new Map<string, Bucket>();

export interface LimitResult {
  allowed: boolean;
  /** Seconds until the visitor may try again (0 when allowed). */
  retryAfter: number;
}

export function takeToken(key: string, max: number, windowMs: number, now = Date.now()): LimitResult {
  // Forget old entries now and then so memory cannot grow without end.
  if (buckets.size > 5000) for (const [k, b] of buckets) if (b.resetAt <= now) buckets.delete(k);

  const bucket = buckets.get(key);
  if (!bucket || bucket.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfter: 0 };
  }
  if (bucket.count >= max) return { allowed: false, retryAfter: Math.ceil((bucket.resetAt - now) / 1000) };
  bucket.count += 1;
  return { allowed: true, retryAfter: 0 };
}

/**
 * The visitor's address as seen by the hosting proxy. The LAST entry of x-forwarded-for is the one our own
 * proxy added; earlier entries can be forged by the visitor, so they are ignored.
 */
export function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const last = forwarded?.split(",").pop()?.trim();
  return last || request.headers.get("x-real-ip") || "unknown";
}
