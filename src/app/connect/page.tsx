import { redirect } from "next/navigation";
import Link from "next/link";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { createApiKey } from "@/lib/apiKey";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ConnectFlow } from "@/components/connect-flow";
import { CheckCircle2 } from "lucide-react";

export default async function ConnectPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login?callbackUrl=/connect");
  }

  const existingKey = await db.apiKey.findUnique({
    where: { userId: session.user.id },
  });

  let rawKey: string | null = null;

  if (!existingKey) {
    const { rawKey: newKey, keyHash } = createApiKey();
    rawKey = newKey;

    await db.apiKey.create({
      data: {
        userId: session.user.id,
        keyHash,
      },
    });
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4">
      <Card className="w-full max-w-md border-[#1C1C1E] bg-[#111111] text-[#EAEAEA]">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-900/30">
            <CheckCircle2 className="h-6 w-6 text-green-500" />
          </div>
          <CardTitle className="text-xl font-semibold">Connect Zerly Account</CardTitle>
          <CardDescription className="text-[#98989B]">
            Link your account to the VS Code extension.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <ConnectFlow existingKey={Boolean(existingKey)} newRawKey={rawKey} />

          <div className="flex flex-col gap-3 pt-4 border-t border-[#1C1C1E]">
            <Link href="/dashboard" className="w-full">
              <Button variant="ghost" className="w-full text-[#98989B] hover:text-[#EAEAEA] hover:bg-[#1C1C1E]">
                Go to Dashboard
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
