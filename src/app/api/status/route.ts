import { NextResponse } from "next/server";
import { Redis } from "@upstash/redis";
import { db } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const revalidate = 0;

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
  Pragma: "no-cache",
  Expires: "0",
};

export async function GET() {
  const startedAt = Date.now();

  const dbCheck = await db.$queryRawUnsafe("SELECT 1").then(
    () => ({ ok: true as const }),
    (error: unknown) => ({
      ok: false as const,
      message: error instanceof Error ? error.message : "Unknown database error",
    }),
  );

  const hasRedisConfig =
    Boolean(process.env.UPSTASH_REDIS_REST_URL) &&
    Boolean(process.env.UPSTASH_REDIS_REST_TOKEN);

  const redisCheck = hasRedisConfig
    ? await new Redis({
        url: process.env.UPSTASH_REDIS_REST_URL!,
        token: process.env.UPSTASH_REDIS_REST_TOKEN!,
      })
        .get("__zerly_status_probe__")
        .then(() => ({ ok: true as const }))
        .catch((error: unknown) => ({
          ok: false as const,
          message: error instanceof Error ? error.message : "Unknown redis error",
        }))
    : {
        ok: false as const,
        message: "Missing Upstash Redis configuration",
      };

  const ok = dbCheck.ok && redisCheck.ok;

  return NextResponse.json(
    {
      ok,
      service: "zerly-llm-gateway",
      checks: {
        database: dbCheck,
        redis: redisCheck,
      },
      latencyMs: Date.now() - startedAt,
      timestamp: new Date().toISOString(),
    },
    { status: ok ? 200 : 503, headers: NO_STORE_HEADERS },
  );
}
