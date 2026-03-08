import Link from "next/link";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { GitHubSignInButton } from "@/components/github-signin-button";

const AUTH_ERROR_COPY: Record<string, string> = {
  OAuthSignin: "GitHub sign-in could not be started.",
  OAuthCallback: "GitHub callback validation failed.",
  OAuthCreateAccount: "Account creation failed during OAuth.",
  AccessDenied: "Access was denied by the OAuth provider.",
  Configuration: "Authentication configuration is invalid.",
  Default: "Authentication could not be completed.",
};

type LoginPageProps = {
  searchParams?: {
    error?: string;
  };
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const session = await auth();

  if (session?.user?.id) {
    redirect("/dashboard");
  }

  const errorCode = searchParams?.error;
  const errorMessage = errorCode ? AUTH_ERROR_COPY[errorCode] ?? AUTH_ERROR_COPY.Default : null;

  return (
    <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4">
      <div className="w-full max-w-sm">
        {/* Logo mark */}
        <div className="mb-8 text-center">
          <span className="text-2xl font-bold tracking-tight text-[#FAFAFA]">Zerly</span>
          <p className="mt-2 text-sm text-[#52525B]">Developer Platform</p>
        </div>

        <div className="rounded-2xl border border-[#1A1A1D] bg-[#0E0E10] p-6">
          <h1 className="mb-1 text-base font-semibold text-[#FAFAFA]">Sign in to continue</h1>
          <p className="mb-6 text-sm text-[#52525B]">
            Authenticate with GitHub to receive your personal API key.
          </p>

          {errorMessage && (
            <div className="mb-4 rounded-xl border border-red-900/40 bg-red-950/20 p-3">
              <p className="text-xs font-medium text-red-400">Authentication error</p>
              <p className="mt-0.5 text-xs text-red-400/70">{errorMessage}</p>
              <p className="mt-2 text-xs text-[#3F3F46]">
                Ensure the GitHub OAuth callback URL is set to:
                <br />
                <code className="font-mono text-[#52525B]">
                  https://zerly.tinobritty.me/api/auth/callback/github
                </code>
              </p>
            </div>
          )}

          <GitHubSignInButton />

          <p className="mt-4 text-xs text-[#3F3F46]">
            By continuing, you agree to use this gateway responsibly and within rate limits.
          </p>
        </div>

        <p className="mt-6 text-center text-xs text-[#3F3F46]">
          <Link href="/" className="hover:text-[#71717A]">
            ← Back to homepage
          </Link>
        </p>
      </div>
    </main>
  );
}
