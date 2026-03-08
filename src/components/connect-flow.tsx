"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CheckCircle2, AlertTriangle, ArrowRight } from "lucide-react";

export function ConnectFlow({ existingKey, newRawKey }: { existingKey: boolean; newRawKey?: string | null }) {
  const [key, setKey] = useState<string | null | undefined>(newRawKey);
  const [loading, setLoading] = useState(false);

  // If we have a key (either new or rotated), show the success state
  if (key) {
    const deepLink = `vscode://tinobritty.zerly/auth?key=${key}`;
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
    try {
      const res = await fetch("/api/keys", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "rotate" }),
      });
      const data = await res.json();
      if (data.apiKey) {
        setKey(data.apiKey);
        // Automatically open deep link after rotation? 
        // Better to let user click "Open VS Code" to avoid popup blockers or confusion.
      } else if (data.maskedKey && !data.apiKey) {
           // fallback if rotation fails or returns unexpected format
          alert("Key rotation failed or not returned. Please check dashboard.");
      }
    } catch (e) {
      console.error(e);
      alert("Failed to rotate key. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-orange-500/20 bg-orange-500/10 p-4">
        <div className="flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-orange-500 shrink-0" />
          <div className="space-y-1">
            <p className="text-sm font-medium text-orange-500">Active Key Exists</p>
            <p className="text-xs text-[#98989B]">
              You have an active API key, but for security we cannot show it again. 
              To connect this extension, you must generate a new key.
            </p>
          </div>
        </div>
      </div>
      
      <Button 
        onClick={onRotate} 
        disabled={loading}
        className="w-full bg-[#EAEAEA] text-black hover:bg-white"
      >
        {loading ? "Generating..." : "Generate New Key & Connect"}
      </Button>
      
      <p className="text-center text-xs text-[#555557]">
        Warning: This will invalidate your previous key.
      </p>
    </div>
  );
}
