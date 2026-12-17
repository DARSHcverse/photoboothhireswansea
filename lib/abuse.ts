/**
 * Shared abuse guards for the public form routes (booking, contact, quote).
 *
 * Every form emails a confirmation to whatever address is typed in, so
 * without limits the site could be used to send repeated emails, or fake
 * "Booking Confirmed" messages, to a stranger. There is no database, so the
 * counters live in memory: Vercel reuses warm instances, which makes this a
 * real brake on bursts, though not a hard guarantee across cold starts.
 */

const hits = new Map<string, number[]>();

function hit(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > limit;
}

export function clientIp(request: Request): string {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}

/**
 * True when this request should be refused: more than 5 submissions an hour
 * from one IP, or more than 3 confirmations a day to one email address.
 */
export function isRateLimited(request: Request, form: string, email?: string): boolean {
  const HOUR = 60 * 60 * 1000;
  if (hit(`${form}:ip:${clientIp(request)}`, 5, HOUR)) return true;
  if (email && hit(`any:email:${email.toLowerCase()}`, 3, 24 * HOUR)) return true;
  return false;
}

const EMAIL_RE = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:]{2,}$/;

export function isEmail(value: string): boolean {
  return value.length <= 254 && EMAIL_RE.test(value);
}

/** Trimmed string, cut to max characters. */
export function clip(value: unknown, max: number): string {
  return String(value ?? "").trim().slice(0, max);
}

export function tooManyRequests() {
  return Response.json(
    { error: "Too many requests. Please try again later, or message us on WhatsApp." },
    { status: 429 },
  );
}
