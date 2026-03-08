"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { AlertTriangle, ArrowRight } from "lucide-react";

type ConnectFlowProps = {
  existingKey: boolean;
  initialError?: string | null;
};

export function ConnectFlow({ existingKey, initialError }: ConnectFlowProps) {
  const [key, setKey] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(initialError ?? null);

  // If we have a key (either new or rotated), show the success state
  if (key) {
    const deepLink = `vscode://tinobritty.zerly/auth?key=${encodeURIComponent(key)}`;
    return (
      <div className="space-y-6">
        <div className="rounded-lg border border-yellow-500/20 bg-yellow-500/10 p-4">
          <p className="mb-2 text-sm font-medium text-yellow-500">New API Key Generated</p>
          <div className="flex items-center justify-between rounded bg-black/40 px-3 py-2 font-mono text-sm">
            <span className="truncate">{key}</span>
          </div>
          <p className="mt-2 text-xs text-[#98989B]">
            We&apos;ve generated a new key for you. It has been sent to VS Code.
          </p>
        </div>
        <a href={deepLink} className="block w-full">
          <Button className="w-full bg-[#EAEAEA] text-black hover:bg-white">
            Open VS Code
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </a>
      </div>
    );
  }

  // If existing key but we don't have the raw value (security), ask to rotate
  const onRotate = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/keys", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "rotate" }),
      });

      const data: { apiKey?: string; error?: string } = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(data.error ?? "Failed to generate API key. Please try again.");
        return;
      }

      if (data.apiKey) {
        setKey(data.apiKey);
        return;
      }

      setError("API key was not returned. Please try again.");
    } catch (e) {
      console.error("[connect-flow] failed to rotate key:", e);
      setError("Failed to rotate key. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {error ? (
        <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-4">
          <p className="text-xs text-red-300">{error}</p>
        </div>
      ) : null}

      <div className="rounded-lg border border-orange-500/20 bg-orange-500/10 p-4">
        <div className="flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-orange-500 shrink-0" />
          <div className="space-y-1">
            <p className="text-sm font-medium text-orange-500">
              {existingKey ? "Active Key Exists" : "Generate Your First API Key"}
            </p>
            <p className="text-xs text-[#98989B]">
              {existingKey
                ? "You already have an active API key, but for security we cannot show it again. Generate a fresh key to connect this extension now."
                : "No API key was found for your account yet. Generate one now and connect it to the extension."}
            </p>
          </div>
        </div>
      </div>
      
      <Button 
        onClick={onRotate} 
        disabled={loading}
        className="w-full bg-[#EAEAEA] text-black hover:bg-white"
      >
        {loading ? "Generating..." : existingKey ? "Generate New Key & Connect" : "Generate Key & Connect"}
      </Button>
      
      <p className="text-center text-xs text-[#555557]">
        {existingKey
          ? "Warning: This will invalidate your previous key."
          : "Your key is shown once. Save it in a secure place if needed."}
      </p>
    </div>
  );
}
