"use client";

import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { AlertTriangle, ArrowRight, Copy, CheckCircle2 } from "lucide-react";

type ConnectFlowProps = {
  existingKey: boolean;
  initialError?: string | null;
};

export function ConnectFlow({ existingKey, initialError }: ConnectFlowProps) {
  const [key, setKey] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(initialError ?? null);
  const [isOpeningEditor, setIsOpeningEditor] = useState(false);
  const [launchAttempted, setLaunchAttempted] = useState(false);
  const [copied, setCopied] = useState(false);

  const extensionId = useMemo(() => {
    if (typeof window === "undefined") return "tinobritty.zerly";

    const params = new URLSearchParams(window.location.search);
    const fromQuery = params.get("extensionId") ?? params.get("ext");

    if (!fromQuery) return "tinobritty.zerly";
    // Keep protocol path safe and deterministic.
    return fromQuery.replace(/[^a-z0-9.-]/gi, "").toLowerCase() || "tinobritty.zerly";
  }, []);

  const deepLink = key
    ? `vscode://${extensionId}/auth?key=${encodeURIComponent(key)}`
    : null;

  const triggerOpenVSCode = () => {
    if (!deepLink || typeof window === "undefined") return;

    setIsOpeningEditor(true);
    setLaunchAttempted(true);

    // Use direct location navigation for custom protocol handoff.
    window.location.href = deepLink;

    // Browser cannot confirm protocol success reliably, so timeout into fallback state.
    window.setTimeout(() => {
      setIsOpeningEditor(false);
    }, 1800);
  };

  useEffect(() => {
    if (!deepLink || launchAttempted) return;
    triggerOpenVSCode();
  }, [deepLink, launchAttempted]);

  const onCopyKey = async () => {
    if (!key) return;

    try {
      await navigator.clipboard.writeText(key);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setError("Could not copy key. Please copy it manually from the field.");
    }
  };

  // If we have a key (either new or rotated), show the success state
  if (key) {
    return (
      <div className="space-y-6">
        <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 p-4">
          <div className="mb-2 flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            <p className="text-sm font-medium text-emerald-300">Key generated successfully</p>
          </div>

          <div className="flex items-center justify-between gap-2 rounded bg-black/40 px-3 py-2 font-mono text-sm">
            <span className="truncate">{key}</span>
            <button
              type="button"
              onClick={onCopyKey}
              className="inline-flex h-7 items-center rounded border border-[#2A2A2D] px-2 text-xs text-[#C8C8CC] hover:bg-[#1A1A1D]"
            >
              {copied ? "Copied" : "Copy"}
              <Copy className="ml-1 h-3.5 w-3.5" />
            </button>
          </div>

          <p className="mt-2 text-xs text-[#98989B]">
            {isOpeningEditor
              ? "Opening VS Code now..."
              : "If VS Code did not open, use the button below to retry instantly."}
          </p>
        </div>

        <Button onClick={triggerOpenVSCode} className="w-full bg-[#EAEAEA] text-black hover:bg-white">
          {isOpeningEditor ? "Opening VS Code..." : "Open VS Code"}
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>

        {launchAttempted && !isOpeningEditor ? (
          <p className="text-center text-xs text-[#7A7A81]">
            If nothing happens, ensure the installed extension ID matches <span className="font-mono">{extensionId}</span>.
          </p>
        ) : null}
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
