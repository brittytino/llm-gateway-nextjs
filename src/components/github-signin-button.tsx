"use client";

import { useTransition } from "react";
import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";

export function GitHubSignInButton() {
  const [pending, startTransition] = useTransition();

  return (
    <Button
      size="lg"
      className="w-full"
      onClick={() => {
        startTransition(() => {
          void signIn("github", { callbackUrl: "/dashboard" });
        });
      }}
      disabled={pending}
    >
      {pending ? "Connecting..." : "Continue with GitHub"}
    </Button>
  );
}
