import Image from "next/image";
import Link from "next/link";
import { auth } from "@/auth";
import { buttonVariants } from "@/components/ui/button";
import { UserMenu } from "@/components/user-menu";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Product" },
  { href: "/docs", label: "Docs" },
  { href: "/docs#api-usage", label: "API" },
  { href: "/dashboard", label: "Dashboard" },
];

export async function SiteNavbar() {
  const session = await auth();
  const repoUrl = "https://github.com/brittytino/zerly";

  return (
    <header className="sticky top-0 z-50 border-b border-[#1A1A1D] bg-[#09090B]/95 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between">
        {/* Left: Logo + Nav */}
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/images/logo.png"
              alt="Zerly"
              width={28}
              height={28}
              className="rounded-sm"
              priority
            />
            <span className="text-base font-bold tracking-tight text-[#FAFAFA]">Zerly</span>
          </Link>
          <nav className="hidden items-center gap-0.5 md:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  buttonVariants({ variant: "ghost", size: "sm" }),
                  "text-[#71717A] hover:text-[#FAFAFA]",
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Right: GitHub link + User */}
        <div className="flex items-center gap-2">
          <a
            href={repoUrl}
            target="_blank"
            rel="noreferrer"
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "hidden gap-1.5 text-[#71717A] hover:text-[#FAFAFA] sm:inline-flex",
            )}
          >
            <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
            </svg>
            GitHub
          </a>

          {session?.user?.id ? (
            <UserMenu
              name={session.user.name ?? "User"}
              email={session.user.email ?? ""}
              image={session.user.image ?? null}
            />
          ) : (
            <Link href="/login" className={cn(buttonVariants({ size: "sm" }), "hidden md:inline-flex")}>
              Get API Key
            </Link>
          )}

          {/* Mobile menu */}
          <details className="relative md:hidden">
            <summary className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "list-none cursor-pointer")}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <rect y="3" width="16" height="1.5" rx="0.75" fill="currentColor" />
                <rect y="7.25" width="16" height="1.5" rx="0.75" fill="currentColor" />
                <rect y="11.5" width="16" height="1.5" rx="0.75" fill="currentColor" />
              </svg>
            </summary>
            <div className="absolute right-0 mt-2 w-56 rounded-xl border border-[#1A1A1D] bg-[#0E0E10] p-1.5 shadow-2xl shadow-black/60">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block rounded-lg px-3 py-2 text-sm text-[#A1A1AA] hover:bg-[#161618] hover:text-[#FAFAFA]"
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={repoUrl}
                target="_blank"
                rel="noreferrer"
                className="block rounded-lg px-3 py-2 text-sm text-[#A1A1AA] hover:bg-[#161618] hover:text-[#FAFAFA]"
              >
                GitHub
              </a>
              <div className="mx-1 mt-1.5 border-t border-[#1A1A1D] pt-1.5">
                {session?.user?.id ? (
                  <UserMenu
                    name={session.user.name ?? "User"}
                    email={session.user.email ?? ""}
                    image={session.user.image ?? null}
                  />
                ) : (
                  <Link href="/login" className="block rounded-lg px-3 py-2 text-sm font-medium text-[#FAFAFA] hover:bg-[#161618]">
                    Get API Key
                  </Link>
                )}
              </div>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
