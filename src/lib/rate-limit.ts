// Minimal in-memory sliding window rate limiter
const ipRequests = new Map<string, { count: number; expiresAt: number }>();

export function checkRateLimit(ip: string, limit = 5, windowMs = 60 * 1000): boolean {
  const now = Date.now();
  const record = ipRequests.get(ip);

  if (!record || now > record.expiresAt) {
    ipRequests.set(ip, { count: 1, expiresAt: now + windowMs });
    return true;
  }

  if (record.count >= limit) {
    return false;
  }

  record.count += 1;
  return true;
}
