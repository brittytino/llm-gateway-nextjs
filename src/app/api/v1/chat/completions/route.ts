import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { extractBearerToken, hashApiKey } from "@/lib/apiKey";
import { applyRateLimit } from "@/lib/rateLimit";
import { forwardToOpenRouter } from "@/lib/openrouter";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const revalidate = 0;

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
  Pragma: "no-cache",
  Expires: "0",
};

/** Public model name shown to clients — real upstream models are never exposed. */
const PUBLIC_MODEL = "zerly/zerlino-32b";

const bodySchema = z.object({
  model: z.string().optional(),
  messages: z.array(z.record(z.string(), z.any())).min(1),
});

/**
 * Replace every occurrence of the real upstream model name with the public
 * model name so OpenRouter internals are never leaked to callers.
 */
function maskModel(text: string, realModel: string): string {
  // Only replace if it differs (avoids no-op work on already-correct labels)
  if (!realModel || realModel === PUBLIC_MODEL) return text;
  return text.split(realModel).join(PUBLIC_MODEL);
}

export async function POST(request: Request) {
  const token = extractBearerToken(request.headers.get("authorization"));

  if (!token) {
    return NextResponse.json(
      { error: "Missing or invalid Authorization header" },
      { status: 401, headers: NO_STORE_HEADERS },
    );
  }

  const isValidKeyFormat = /^sk_(zerly|llm)_[a-f0-9]{8,}$/i.test(token);
  if (!isValidKeyFormat) {
    return NextResponse.json(
      { error: "Invalid API key format" },
      { status: 401, headers: NO_STORE_HEADERS },
    );
  }

  const keyHash = hashApiKey(token);

  const apiKey = await db.apiKey
    .findUnique({
      where: { keyHash },
      select: { userId: true },
    })
    .catch(() => null);

  if (!apiKey) {
    return NextResponse.json({ error: "Invalid API key" }, { status: 401, headers: NO_STORE_HEADERS });
  }

  const payload = await request.json().catch(() => null);
  const parsed = bodySchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400, headers: NO_STORE_HEADERS });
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
          ...NO_STORE_HEADERS,
          "X-RateLimit-Remaining-Minute": String(rate.minuteRemaining),
          "X-RateLimit-Remaining-Day": String(rate.dayRemaining),
        },
      },
    );
  }

  const startTime = Date.now();

  // Strip caller-supplied model — upstream selection is handled internally
  const { model: _ignored, ...restPayload } = payload as Record<string, unknown>;
  void _ignored;

  let upstreamResponse: Response;
  let usedModel: string;

  try {
    ({ response: upstreamResponse, usedModel } = await forwardToOpenRouter(
      restPayload as Parameters<typeof forwardToOpenRouter>[0],
    ));
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      return NextResponse.json(
        { error: "Upstream request timed out" },
        { status: 504, headers: NO_STORE_HEADERS },
      );
    }
    console.error("[route] All upstream models failed:", error);
    return NextResponse.json({ error: "Service unavailable" }, { status: 502, headers: NO_STORE_HEADERS });
  }

  if (!upstreamResponse.ok) {
    const errorBody = await upstreamResponse.text().catch(() => "");
    console.error("[route] Upstream error", upstreamResponse.status, errorBody);

    if (upstreamResponse.status === 429) {
      return NextResponse.json(
        { error: "System is busy, please try again later" },
        { status: 429, headers: NO_STORE_HEADERS },
      );
    }
    return NextResponse.json({ error: "Upstream service error" }, { status: 502, headers: NO_STORE_HEADERS });
  }

  const latency = Date.now() - startTime;
  const isStreaming = Boolean((payload as { stream?: boolean })?.stream);

  if (isStreaming) {
    // Async fire-and-forget for usage tracking
    void Promise.all([
      db.apiKey
        .update({ where: { keyHash }, data: { requests: { increment: 1 } } })
        .catch(() => null),
      db.requestLog
        .create({ data: { userId: apiKey.userId, model: PUBLIC_MODEL, tokens: null, latency } })
        .catch(() => null),
    ]);

    // Stream through a TransformStream that replaces the real model name in SSE chunks
    const { readable, writable } = new TransformStream<Uint8Array, Uint8Array>({
      transform(chunk, controller) {
        const text = new TextDecoder().decode(chunk);
        const masked = maskModel(text, usedModel);
        controller.enqueue(new TextEncoder().encode(masked));
      },
    });

    void upstreamResponse.body?.pipeTo(writable).catch(() => null);

    return new NextResponse(readable, {
      status: upstreamResponse.status,
      headers: {
        ...NO_STORE_HEADERS,
        "Content-Type":
          upstreamResponse.headers.get("content-type") ?? "text/event-stream",
        "X-RateLimit-Remaining-Minute": String(rate.minuteRemaining),
        "X-RateLimit-Remaining-Day": String(rate.dayRemaining),
      },
    });
  }

  // Non-streaming: parse, replace model field, re-serialize
  const rawBody = await upstreamResponse.text();
  const maskedBody = maskModel(rawBody, usedModel);

  const usage = (() => {
    try {
      const parsed = JSON.parse(maskedBody) as { usage?: { total_tokens?: number } };
      return parsed.usage?.total_tokens;
    } catch {
      return undefined;
    }
  })();

  await Promise.all([
    db.apiKey
      .update({ where: { keyHash }, data: { requests: { increment: 1 } } })
      .catch(() => null),
    db.requestLog
      .create({
        data: {
          userId: apiKey.userId,
          model: PUBLIC_MODEL,
          tokens: usage ?? null,
          latency,
        },
      })
      .catch(() => null),
  ]);

  return new NextResponse(maskedBody, {
    status: upstreamResponse.status,
    headers: {
      ...NO_STORE_HEADERS,
      "Content-Type": upstreamResponse.headers.get("content-type") ?? "application/json",
      "X-RateLimit-Remaining-Minute": String(rate.minuteRemaining),
      "X-RateLimit-Remaining-Day": String(rate.dayRemaining),
    },
  });
}

