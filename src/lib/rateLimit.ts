import { Redis } from "@upstash/redis";

const MINUTE_LIMIT = 20;
const DAY_LIMIT = 1000;

export const RATE_LIMITS = {
  minute: MINUTE_LIMIT,
  day: DAY_LIMIT,
};

const hasRedisConfig =
  Boolean(process.env.UPSTASH_REDIS_REST_URL) &&
  Boolean(process.env.UPSTASH_REDIS_REST_TOKEN);

const redis = hasRedisConfig
  ? new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL!,
      token: process.env.UPSTASH_REDIS_REST_TOKEN!,
    })
  : null;

const todayKey = () => new Date().toISOString().slice(0, 10);

export async function applyRateLimit(identifier: string) {
  if (!redis) {
    return {
      success: true,
      minuteRemaining: MINUTE_LIMIT,
      dayRemaining: DAY_LIMIT,
      reason: "redis_not_configured",
    };
  }

  const minuteBucket = Math.floor(Date.now() / 60000);
  const minuteKey = `ratelimit:${identifier}:m:${minuteBucket}`;
  const dayKey = `ratelimit:${identifier}:d:${todayKey()}`;

  const [minuteCount, dayCount] = await Promise.all([
    redis.incr(minuteKey),
    redis.incr(dayKey),
  ]);

  if (minuteCount === 1) await redis.expire(minuteKey, 60);
  if (dayCount === 1) await redis.expire(dayKey, 60 * 60 * 24);

  const minuteRemaining = Math.max(MINUTE_LIMIT - minuteCount, 0);
  const dayRemaining = Math.max(DAY_LIMIT - dayCount, 0);
  const exceeded = minuteCount > MINUTE_LIMIT || dayCount > DAY_LIMIT;

  return {
    success: !exceeded,
    minuteRemaining,
    dayRemaining,
    reason: exceeded ? "limit_exceeded" : "ok",
  };
}
