import Link from "next/link";
import { requireSession } from "@/lib/auth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { KeyManager } from "@/components/key-manager";

export default async function OnboardingPage() {
  await requireSession();

  return (
    <main className="container-page flex min-h-[calc(100vh-4rem)] items-center justify-center py-12">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle>Welcome to Zerly LLM Gateway</CardTitle>
          <CardDescription>
            Your account is ready. Rotate once to reveal a fresh key and store it securely.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <KeyManager maskedKey="sk_zerly_********************" />
          <ol className="space-y-2 text-sm text-[#A6A6A8]">
            <li>1. Click regenerate key.</li>
            <li>2. Copy the new raw key immediately.</li>
            <li>3. Use it in your Authorization header.</li>
          </ol>
          <Link href="/dashboard" className="inline-flex rounded-md border border-[#1C1C1E] px-4 py-2 text-sm hover:bg-[#141416]">
            Continue to dashboard
          </Link>
        </CardContent>
      </Card>
    </main>
  );
}
