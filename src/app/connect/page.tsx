import { redirect } from "next/navigation";
import Link from "next/link";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { createApiKey } from "@/lib/apiKey";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CheckCircle2, Copy } from "lucide-react";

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

  // If we have a raw key (just generated), we can pass it.
  // If not, we can't show it.
  
  const deepLink = rawKey 
    ? `vscode://tinobritty.zerly/auth?key=${rawKey}`
    : `vscode://tinobritty.zerly/auth`; 

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4">
      <Card className="w-full max-w-md border-[#1C1C1E] bg-[#111111] text-[#EAEAEA]">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-900/30">
            <CheckCircle2 className="h-6 w-6 text-green-500" />
          </div>
          <CardTitle className="text-xl font-semibold">Zerly extension connected successfully</CardTitle>
          <CardDescription className="text-[#98989B]">
            Your account is now linked to the Zerly extension.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {rawKey ? (
            <div className="rounded-lg border border-yellow-500/20 bg-yellow-500/10 p-4">
              <p className="mb-2 text-sm font-medium text-yellow-500">New API Key Generated</p>
              <div className="flex items-center justify-between rounded bg-black/40 px-3 py-2 font-mono text-sm">
                <span className="truncate">{rawKey}</span>
              </div>
              <p className="mt-2 text-xs text-[#98989B]">
                We&apos;ve generated a new key for you. It has been sent to VS Code.
              </p>
            </div>
          ) : (
             <div className="rounded-lg border border-[#1C1C1E] bg-black/20 p-4">
               <p className="text-sm text-[#98989B]">
                 You already have an active API key. 
               </p>
             </div>
          )}

          <div className="flex flex-col gap-3">
             <a href={deepLink} className="w-full">
              <Button className="w-full bg-[#EAEAEA] text-black hover:bg-white">
                Open VS Code
              </Button>
            </a>
            <Link href="/dashboard" className="w-full">
              <Button variant="outline" className="w-full border-[#1C1C1E] text-[#EAEAEA] hover:bg-[#1C1C1E]">
                Go to Dashboard
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
