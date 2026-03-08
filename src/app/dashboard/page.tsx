import Link from "next/link";
import { db } from "@/lib/db";
import { requireSession } from "@/lib/auth";
import { RATE_LIMITS } from "@/lib/rateLimit";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { KeyManager } from "@/components/key-manager";
import { SignOutButton } from "@/components/sign-out-button";

export default async function DashboardPage() {
  const session = await requireSession();

  const [apiKey, todayRequests] = await Promise.all([
    db.apiKey.findUnique({ where: { userId: session.user.id } }),
    db.requestLog.count({
      where: {
        userId: session.user.id,
        createdAt: {
          gte: new Date(new Date().setHours(0, 0, 0, 0)),
        },
      },
    }),
  ]);

  const masked = apiKey ? `sk_zerly_${"*".repeat(20)}` : "No key created";
  const totalRequests = apiKey?.requests ?? 0;

  return (
    <main className="container-page py-8 md:py-10">
      <div className="mb-8 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Zerly Developer Platform</h1>
          <p className="text-sm text-[#A0A0A3]">Manage credentials and monitor API usage.</p>
        </div>
        <SignOutButton />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Profile</CardTitle>
            <CardDescription>Authenticated via GitHub OAuth</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p className="text-[#D6D6D8]">{session.user.name ?? "GitHub User"}</p>
            <p className="text-[#98989B]">{session.user.email ?? "No public email"}</p>
            <p className="text-[#98989B]">User ID: {session.user.id}</p>
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>API Key</CardTitle>
            <CardDescription>
              Stored as SHA256 hash in the database. Raw keys are never persisted.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <KeyManager maskedKey={masked} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Limits</CardTitle>
            <CardDescription>Default request quotas</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-[#AAAAAC]">Per minute</span>
              <Badge>{RATE_LIMITS.minute} req</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#AAAAAC]">Per day</span>
              <Badge>{RATE_LIMITS.day} req</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#AAAAAC]">Today usage</span>
              <Badge>{todayRequests} req</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#AAAAAC]">Total usage</span>
              <Badge>{totalRequests} req</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-6 flex flex-wrap gap-3 text-sm">
        <Link href="/docs" className="rounded-md border border-[#1C1C1E] px-4 py-2 hover:bg-[#141416]">
          View API docs
        </Link>
        <Link href="/onboarding" className="rounded-md border border-[#1C1C1E] px-4 py-2 hover:bg-[#141416]">
          Open onboarding
        </Link>
      </div>
    </main>
  );
}
