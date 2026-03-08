import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { createApiKey, maskApiKey } from "@/lib/apiKey";

export const runtime = "nodejs";

const payloadSchema = z.object({
  action: z.enum(["rotate"]).default("rotate"),
});

export async function GET() {
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const apiKey = await db.apiKey.findUnique({ where: { userId: session.user.id } });

  return NextResponse.json({
    hasKey: Boolean(apiKey),
    maskedKey: apiKey ? "sk_zerly_********************" : null,
  });
}

export async function POST(request: Request) {
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => ({ action: "rotate" }));
  const parsed = payloadSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  try {
    const { rawKey, keyHash } = createApiKey();

    await db.apiKey.upsert({
      where: { userId: session.user.id },
      create: {
        userId: session.user.id,
        keyHash,
      },
      update: {
        keyHash,
        requests: 0,
      },
    });

    return NextResponse.json({
      apiKey: rawKey,
      maskedKey: maskApiKey(rawKey),
    });
  } catch (err) {
    console.error("[api/keys] upsert failed:", err);
    return NextResponse.json(
      { error: "Failed to generate API key. Please try again." },
      { status: 500 },
    );
  }
}
