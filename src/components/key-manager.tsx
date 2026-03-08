"use client";

import { useState } from "react";
import { CheckCircle2, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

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
        headers: {
          "Content-Type": "application/json",
        },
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

    const isMasked = displayKey.includes("*");

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Input
          value={displayKey}
          readOnly
          className="font-mono text-sm"
        />
        <Button
          variant="outline"
          size="icon"
          onClick={onCopy}
          disabled={isMasked}
          title={isMasked ? "Regenerate key to copy" : "Copy API Key"}
        >
          {copied ? <CheckCircle2 size={16} /> : <Copy size={16} />}
        </Button>
      </div>

      <div className="flex justify-end">
        <Button
          variant="destructive"
          onClick={onRotate}
          disabled={loading}
          className="bg-red-900/20 text-red-500 hover:bg-red-900/40 border border-red-900/50"
        >
          {loading ? "Regenerating..." : "Regenerate Key"}
        </Button>
      </div>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
