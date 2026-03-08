import Link from "next/link";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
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
    <main className="container-page flex min-h-[calc(100vh-4rem)] items-center justify-center py-12">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle>Sign in</CardTitle>
          <CardDescription>
            Authenticate with GitHub to receive your personal Zerly API key.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {errorMessage ? (
            <div className="rounded-lg border border-[#2A2A2D] bg-[#141416] p-3 text-xs text-[#CFCFD2]">
              <p className="font-medium text-[#EAEAEA]">Authentication issue</p>
              <p className="mt-1">{errorMessage}</p>
              <p className="mt-2 text-[#A3A3A6]">
                Verify GitHub OAuth callback URL is set to:
                <br />
                <code>https://zerly.tinobritty.me/api/auth/callback/github</code>
              </p>
            </div>
          ) : null}
          <GitHubSignInButton />
          <p className="text-xs text-[#9C9C9F]">
            By continuing, you agree to use this gateway responsibly and within rate limits.
          </p>
          <Link href="/" className="text-xs text-[#C6C6C8] underline-offset-4 hover:underline">
            Return to landing page
          </Link>
        </CardContent>
      </Card>
    </main>
  );
}
