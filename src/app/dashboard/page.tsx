import Image from "next/image";
import Link from "next/link";
import { db } from "@/lib/db";
import { requireSession } from "@/lib/auth";
import { RATE_LIMITS } from "@/lib/rateLimit";
import { KeyManager } from "@/components/key-manager";
import { BookOpen, ExternalLink, Plug, Zap } from "lucide-react";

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

  const masked = apiKey ? `sk_zerly_${"*".repeat(20)}` : "No key created — click Regenerate to create one";
  const totalRequests = apiKey?.requests ?? 0;
  const todayPct = Math.min(Math.round((todayRequests / RATE_LIMITS.day) * 100), 100);

  return (
    <main className="container-page py-8 md:py-12">
      {/* Header */}
      <div className="mb-8 flex items-center gap-4">
        {session.user.image ? (
          <Image
            src={session.user.image}
            alt={session.user.name ?? "User"}
            width={48}
            height={48}
            className="rounded-full border border-[#1A1A1D]"
          />
        ) : (
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#1A1A1D] bg-[#111113] text-lg font-semibold text-[#71717A]">
            {(session.user.name ?? "U").charAt(0).toUpperCase()}
          </div>
        )}
        <div>
          <h1 className="text-xl font-bold text-[#FAFAFA]">
            {session.user.name ?? "Developer"}
          </h1>
          <p className="text-sm text-[#52525B]">{session.user.email}</p>
        </div>
      </div>

      {/* Main grid */}
      <div className="grid gap-4 lg:grid-cols-3">
        {/* API Key — spans 2 cols */}
        <div className="rounded-xl border border-[#1A1A1D] bg-[#0E0E10] p-5 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-[#FAFAFA]">API Key</p>
              <p className="text-xs text-[#52525B]">
                Stored as SHA-256 hash. Raw key is never persisted.
              </p>
            </div>
            <span className="rounded-full border border-[#1A1A1D] bg-[#161618] px-2.5 py-0.5 text-xs text-[#52525B]">
              {apiKey ? "Active" : "No key"}
            </span>
          </div>
          <KeyManager maskedKey={masked} />
        </div>

        {/* Profile card */}
        <div className="rounded-xl border border-[#1A1A1D] bg-[#0E0E10] p-5">
          <p className="mb-3 text-sm font-semibold text-[#FAFAFA]">Account</p>
          <div className="space-y-2.5 text-xs">
            <div className="flex flex-col gap-0.5">
              <span className="text-[#3F3F46]">Provider</span>
              <span className="text-[#A1A1AA]">GitHub OAuth</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-[#3F3F46]">User ID</span>
              <span className="font-mono text-[#71717A]">{session.user.id}</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-[#3F3F46]">Email</span>
              <span className="text-[#A1A1AA]">{session.user.email ?? "No public email"}</span>
            </div>
          </div>
        </div>

        {/* Usage card */}
        <div className="rounded-xl border border-[#1A1A1D] bg-[#0E0E10] p-5">
          <div className="mb-4 flex items-center gap-2">
            <Zap size={14} className="text-[#52525B]" />
            <p className="text-sm font-semibold text-[#FAFAFA]">Today&apos;s Usage</p>
          </div>
          <div className="mb-2 flex items-end justify-between">
            <span className="text-3xl font-bold tracking-tight text-[#FAFAFA]">{todayRequests}</span>
            <span className="text-xs text-[#3F3F46]">/ {RATE_LIMITS.day} req</span>
          </div>
          <div className="h-1 w-full overflow-hidden rounded-full bg-[#1A1A1D]">
            <div
              className="h-full rounded-full bg-white"
              style={{ width: `${todayPct}%` }}
            />
          </div>
          <p className="mt-1.5 text-xs text-[#3F3F46]">{todayPct}% of daily limit used</p>
        </div>

        {/* Rate limits */}
        <div className="rounded-xl border border-[#1A1A1D] bg-[#0E0E10] p-5">
          <p className="mb-4 text-sm font-semibold text-[#FAFAFA]">Rate Limits</p>
          <div className="space-y-3">
            {[
              { label: "Per minute", value: `${RATE_LIMITS.minute} req` },
              { label: "Per day", value: `${RATE_LIMITS.day} req` },
              { label: "Total all-time", value: `${totalRequests} req` },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between">
                <span className="text-xs text-[#52525B]">{item.label}</span>
                <span className="rounded-md border border-[#1A1A1D] bg-[#161618] px-2 py-0.5 text-xs font-mono text-[#A1A1AA]">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div className="rounded-xl border border-[#1A1A1D] bg-[#0E0E10] p-5">
          <p className="mb-4 text-sm font-semibold text-[#FAFAFA]">Quick Links</p>
          <div className="space-y-2">
            <Link
              href="/docs"
              className="flex items-center justify-between rounded-lg border border-[#1A1A1D] px-3 py-2.5 text-sm text-[#71717A] transition-colors hover:border-[#2A2A2E] hover:bg-[#111113] hover:text-[#FAFAFA]"
            >
              <span className="flex items-center gap-2">
                <BookOpen size={13} />
                API Documentation
              </span>
              <ExternalLink size={12} className="text-[#3F3F46]" />
            </Link>
            <Link
              href="/connect"
              className="flex items-center justify-between rounded-lg border border-[#1A1A1D] px-3 py-2.5 text-sm text-[#71717A] transition-colors hover:border-[#2A2A2E] hover:bg-[#111113] hover:text-[#FAFAFA]"
            >
              <span className="flex items-center gap-2">
                <Plug size={13} />
                Connect Extension
              </span>
              <ExternalLink size={12} className="text-[#3F3F46]" />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
