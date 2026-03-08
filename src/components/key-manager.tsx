"use client";

import { useState } from "react";
import { CheckCircle2, Copy, RefreshCw } from "lucide-react";

type KeyManagerProps = {
  maskedKey: string;
};

export function KeyManager({ maskedKey }: KeyManagerProps) {
  const [displayKey, setDisplayKey] = useState(maskedKey);
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onCopy = async () => {
    await navigator.clipboard.writeText(displayKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const onRotate = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/keys", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "rotate" }),
      });

      const data = (await response.json()) as { apiKey?: string; error?: string };

      if (!response.ok || !data.apiKey) {
        throw new Error(data.error ?? "Unable to rotate key");
      }

      setDisplayKey(data.apiKey);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unexpected error");
    } finally {
      setLoading(false);
    }
  };

  const isMasked = displayKey.includes("*") || displayKey.startsWith("No key");

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <input
            value={displayKey}
            readOnly
            className="w-full rounded-lg border border-[#1A1A1D] bg-[#0A0A0C] px-3 py-2.5 font-mono text-xs text-[#A1A1AA] outline-none focus:border-[#2A2A2E]"
          />
        </div>
        <button
          onClick={onCopy}
          disabled={isMasked}
          title={isMasked ? "Regenerate key to copy" : "Copy API Key"}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#1A1A1D] bg-[#0A0A0C] text-[#52525B] transition-colors hover:border-[#2A2A2E] hover:text-[#A1A1AA] disabled:pointer-events-none disabled:opacity-40"
        >
          {copied ? <CheckCircle2 size={14} className="text-green-500" /> : <Copy size={14} />}
        </button>
      </div>

      {error && (
        <p className="text-xs text-red-400">{error}</p>
      )}

      <div className="flex items-center justify-between">
        {isMasked && !displayKey.startsWith("No key") && (
          <p className="text-xs text-[#3F3F46]">Regenerate to reveal and copy</p>
        )}
        {displayKey.startsWith("No key") && (
          <p className="text-xs text-[#3F3F46]">No key yet — click Regenerate to create one</p>
        )}
        {!isMasked && (
          <p className="text-xs text-[#3F3F46]">Copy now — key won&apos;t be shown again</p>
        )}
        <button
          onClick={onRotate}
          disabled={loading}
          className="ml-auto flex items-center gap-1.5 rounded-lg border border-[#1A1A1D] bg-[#0A0A0C] px-3 py-1.5 text-xs text-[#71717A] transition-colors hover:border-[#2A2A2E] hover:text-[#A1A1AA] disabled:pointer-events-none disabled:opacity-50"
        >
          <RefreshCw size={12} className={loading ? "animate-spin" : ""} />
          {loading ? "Regenerating…" : "Regenerate Key"}
        </button>
      </div>
    </div>
  );
}
