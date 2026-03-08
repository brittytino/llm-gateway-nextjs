import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { extractBearerToken, hashApiKey } from "@/lib/apiKey";
import { applyRateLimit } from "@/lib/rateLimit";
import { forwardToOpenRouter } from "@/lib/openrouter";

export const runtime = "nodejs";
const ZERLY_MODEL = "zerly/zerlino-32b";

const bodySchema = z.object({
  model: z.string().optional(),
  messages: z.array(z.record(z.string(), z.any())).min(1),
});

export async function POST(request: Request) {
  const token = extractBearerToken(request.headers.get("authorization"));

  if (!token) {
    return NextResponse.json(
      { error: "Missing or invalid Authorization header" },
      { status: 401 },
    );
  }

  const isValidKeyFormat = /^sk_(zerly|llm)_[a-f0-9]{8,}$/i.test(token);
  if (!isValidKeyFormat) {
    return NextResponse.json({ error: "Invalid API key format" }, { status: 401 });
  }

  const keyHash = hashApiKey(token);

  const apiKey = await db.apiKey
    .findUnique({
      where: { keyHash },
      select: { userId: true },
    })
    .catch(() => null);

  if (!apiKey) {
    return NextResponse.json({ error: "Invalid API key" }, { status: 401 });
  }

  const payload = await request.json().catch(() => null);
  const parsed = bodySchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const rate = await applyRateLimit(apiKey.userId);

  if (!rate.success) {
    return NextResponse.json(
      {
        error: "Rate limit exceeded",
        limits: {
          minuteRemaining: rate.minuteRemaining,
          dayRemaining: rate.dayRemaining,
        },
      },
      {
        status: 429,
        headers: {
          "X-RateLimit-Remaining-Minute": String(rate.minuteRemaining),
          "X-RateLimit-Remaining-Day": String(rate.dayRemaining),
        },
      },
    );
  }

  const startTime = Date.now();

  const upstreamPayload = {
    ...(payload as Record<string, unknown>),
    model: ZERLY_MODEL,
  };

  let upstreamResponse: Response;
  try {
    upstreamResponse = await forwardToOpenRouter(upstreamPayload);
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      return NextResponse.json(
        { error: "Upstream request timed out" },
        { status: 504 },
      );
    }
    
    // Log internal error but return generic message
    console.error("Upstream error:", error);
    return NextResponse.json(
      { error: "Service unavailable" },
      { status: 502 },
    );
  }

  if (!upstreamResponse.ok) {
     const errorBody = await upstreamResponse.text().catch(() => "Unknown error");
     console.error("Upstream error response:", upstreamResponse.status, errorBody);
     
     // Map upstream errors to generic errors to hide provider details
     if (upstreamResponse.status === 429) {
       return NextResponse.json({ error: "System is busy, please try again later" }, { status: 429 });
     }
     
     return NextResponse.json({ error: "Upstream service error" }, { status: 502 });
  }

  const latency = Date.now() - startTime;
  const isStreaming = Boolean((payload as { stream?: boolean })?.stream);

  if (isStreaming) {
    void Promise.all([
      db.apiKey
        .update({
          where: { keyHash },
          data: {
            requests: {
              increment: 1,
            },
          },
        })
        .catch(() => null),
      db.requestLog
        .create({
          data: {
            userId: apiKey.userId,
            model: ZERLY_MODEL,
            tokens: null,
            latency,
          },
        })
        .catch(() => null),
    ]);

    return new NextResponse(upstreamResponse.body, {
      status: upstreamResponse.status,
      headers: {
        "Content-Type":
          upstreamResponse.headers.get("content-type") ?? "text/event-stream",
        "X-RateLimit-Remaining-Minute": String(rate.minuteRemaining),
        "X-RateLimit-Remaining-Day": String(rate.dayRemaining),
      },
    });
  }

  const responseBody = await upstreamResponse.text();

  const usage = (() => {
    try {
      const parsedBody = JSON.parse(responseBody) as { usage?: { total_tokens?: number } };
      return parsedBody.usage?.total_tokens;
    } catch {
      return undefined;
    }
  })();

  await Promise.all([
    db.apiKey
      .update({
        where: { keyHash },
        data: {
          requests: {
            increment: 1,
          },
        },
      })
      .catch(() => null),
    db.requestLog
      .create({
        data: {
          userId: apiKey.userId,
          model: ZERLY_MODEL,
          tokens: usage ?? null,
          latency: latency,
        },
      })
      .catch(() => null),
  ]);

  return new NextResponse(responseBody, {
    status: upstreamResponse.status,
    headers: {
      "Content-Type": upstreamResponse.headers.get("content-type") ?? "application/json",
      "X-RateLimit-Remaining-Minute": String(rate.minuteRemaining),
      "X-RateLimit-Remaining-Day": String(rate.dayRemaining),
    },
  });
}
