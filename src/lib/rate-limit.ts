/*
 * Fixed-window rate limiting: at most LIMIT submissions per WINDOW per IP.
 *
 * With UPSTASH_REDIS_REST_URL/TOKEN set, counts are shared across every serverless instance.
 * Without them it falls back to memory, which only limits per instance — fine for local
 * development, weaker in production (each Vercel instance has its own memory).
 */

const LIMIT = 5;
const WINDOW_SECONDS = 10 * 60;

type Result = { allowed: boolean; remaining: number };

const memory = new Map<string, { count: number; resetAt: number }>();

function memoryLimit(key: string): Result {
  const now = Date.now();
  const entry = memory.get(key);
  if (!entry || entry.resetAt <= now) {
    memory.set(key, { count: 1, resetAt: now + WINDOW_SECONDS * 1000 });
    return { allowed: true, remaining: LIMIT - 1 };
  }
  entry.count += 1;
  // Opportunistic cleanup so the map can't grow without bound.
  if (memory.size > 5000) {
    for (const [k, v] of memory) if (v.resetAt <= now) memory.delete(k);
  }
  return {
    allowed: entry.count <= LIMIT,
    remaining: Math.max(0, LIMIT - entry.count),
  };
}

async function upstashLimit(
  key: string,
  url: string,
  token: string,
): Promise<Result> {
  const response = await fetch(`${url}/pipeline`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify([
      ["INCR", key],
      ["EXPIRE", key, String(WINDOW_SECONDS), "NX"],
    ]),
    cache: "no-store",
  });
  if (!response.ok) throw new Error(`Upstash responded ${response.status}`);
  const [incr] = (await response.json()) as [{ result: number }, unknown];
  const count = incr.result;
  return { allowed: count <= LIMIT, remaining: Math.max(0, LIMIT - count) };
}

export async function rateLimit(identifier: string): Promise<Result> {
  const key = `contact:${identifier}`;
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) {
    try {
      return await upstashLimit(key, url, token);
    } catch (error) {
      console.error(
        "[rate-limit] Upstash unavailable, using in-memory fallback",
        error,
      );
    }
  }
  return memoryLimit(key);
}
