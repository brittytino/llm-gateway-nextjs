import Link from "next/link";
import { auth } from "@/auth";
import { buttonVariants } from "@/components/ui/button";
import { SignOutButton } from "@/components/sign-out-button";
import { cn } from "@/lib/utils";

export async function SiteNavbar() {
  const session = await auth();
  const repoUrl = "https://github.com/brittytino/zerly";

  return (
    <header className="sticky top-0 z-50 border-b border-[#1C1C1E] bg-[#0B0B0C]/95 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="text-sm font-semibold tracking-wide text-[#EAEAEA]">
            Zerly
          </Link>
          <nav className="hidden items-center gap-2 md:flex">
            <Link
              href="/"
              className={cn(
                buttonVariants({ variant: "ghost", size: "sm" }),
                "text-[#C9C9CC]",
              )}
            >
              Product
            </Link>
            <Link
              href="/docs"
              className={cn(
                buttonVariants({ variant: "ghost", size: "sm" }),
                "text-[#C9C9CC]",
              )}
            >
              Docs
            </Link>
            <Link
              href="/docs#api-usage"
              className={cn(
                buttonVariants({ variant: "ghost", size: "sm" }),
                "text-[#C9C9CC]",
              )}
            >
              API
            </Link>
            <Link
              href="/dashboard"
              className={cn(
                buttonVariants({ variant: "ghost", size: "sm" }),
                "text-[#C9C9CC]",
              )}
            >
              Dashboard
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={repoUrl}
            target="_blank"
            rel="noreferrer"
            className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "hidden sm:inline-flex")}
          >
            GitHub
          </a>

          <details className="relative md:hidden">
            <summary className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "list-none")}>Menu</summary>
            <div className="absolute right-0 mt-2 w-56 rounded-lg border border-[#1C1C1E] bg-[#111111] p-2 shadow-xl">
              <Link href="/" className="block rounded-md px-3 py-2 text-sm text-[#D7D7D9] hover:bg-[#18181A]">
                Product
              </Link>
              <Link href="/docs" className="block rounded-md px-3 py-2 text-sm text-[#D7D7D9] hover:bg-[#18181A]">
                Docs
              </Link>
              <Link href="/docs#api-usage" className="block rounded-md px-3 py-2 text-sm text-[#D7D7D9] hover:bg-[#18181A]">
                API
              </Link>
              <Link href="/dashboard" className="block rounded-md px-3 py-2 text-sm text-[#D7D7D9] hover:bg-[#18181A]">
                Dashboard
              </Link>
              <a
                href={repoUrl}
                target="_blank"
                rel="noreferrer"
                className="block rounded-md px-3 py-2 text-sm text-[#D7D7D9] hover:bg-[#18181A]"
              >
                GitHub Repository
              </a>
              <div className="mt-2 border-t border-[#1C1C1E] pt-2">
                {session?.user?.id ? (
                  <SignOutButton />
                ) : (
                  <Link href="/login" className={cn(buttonVariants({ size: "sm" }), "w-full")}>Get API Key</Link>
                )}
              </div>
            </div>
          </details>

          {session?.user?.id ? (
            <div className="hidden md:block">
              <SignOutButton />
            </div>
          ) : (
            <Link href="/login" className={cn(buttonVariants({ size: "sm" }), "hidden md:inline-flex")}>
              Get API Key
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
