import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { createApiKey, maskApiKey } from "@/lib/apiKey";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const revalidate = 0;

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
  Pragma: "no-cache",
  Expires: "0",
};

const payloadSchema = z.object({
  action: z.enum(["rotate"]).default("rotate"),
});

export async function GET() {
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401, headers: NO_STORE_HEADERS });
  }

  const apiKey = await db.apiKey.findUnique({ where: { userId: session.user.id } });

  return NextResponse.json(
    {
      hasKey: Boolean(apiKey),
      maskedKey: apiKey ? "sk_zerly_********************" : null,
    },
    { headers: NO_STORE_HEADERS },
  );
}

export async function POST(request: Request) {
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401, headers: NO_STORE_HEADERS });
  }

  const body = await request.json().catch(() => ({ action: "rotate" }));
  const parsed = payloadSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400, headers: NO_STORE_HEADERS });
  }

  try {
    const userExists = await db.user.findUnique({
      where: { id: session.user.id },
      select: { id: true },
    });

    if (!userExists) {
      return NextResponse.json(
        { error: "Session out of sync. Please sign out and sign in again." },
        { status: 401, headers: NO_STORE_HEADERS },
      );
    }

    const { rawKey, keyHash } = createApiKey();

    await db.apiKey.upsert({
      where: { userId: session.user.id },
      create: {
        userId: session.user.id,
        keyHash,
      },
      update: {
        keyHash,
      },
    });

    return NextResponse.json({
      apiKey: rawKey,
      maskedKey: maskApiKey(rawKey),
    }, { headers: NO_STORE_HEADERS });
  } catch (err) {
    console.error("[api/keys] upsert failed:", err);
    return NextResponse.json(
      { error: "Failed to generate API key. Please try again." },
      { status: 500, headers: NO_STORE_HEADERS },
    );
  }
}
