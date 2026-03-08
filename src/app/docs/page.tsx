import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function DocsPage() {
  return (
    <main className="container-page py-8 md:py-10">
      <div className="grid gap-6 md:grid-cols-[240px_1fr]">
        <aside className="h-fit rounded-xl border border-[#1C1C1E] bg-[#111111] p-4 md:sticky md:top-24">
          <p className="mb-3 text-xs uppercase tracking-[0.15em] text-[#9A9A9D]">Zerly Docs</p>
          <nav className="space-y-1 text-sm">
            <a href="#getting-started" className="block rounded-md px-2 py-1 text-[#D7D7D9] hover:bg-[#18181A]">
              Getting Started
            </a>
            <a href="#auth" className="block rounded-md px-2 py-1 text-[#D7D7D9] hover:bg-[#18181A]">
              Authentication
            </a>
            <a href="#extension" className="block rounded-md px-2 py-1 text-[#D7D7D9] hover:bg-[#18181A]">
              Extension Integration
            </a>
            <a href="#api-usage" className="block rounded-md px-2 py-1 text-[#D7D7D9] hover:bg-[#18181A]">
              API Usage
            </a>
            <a href="#model" className="block rounded-md px-2 py-1 text-[#D7D7D9] hover:bg-[#18181A]">
              Model
            </a>
            <a href="#rate-limits" className="block rounded-md px-2 py-1 text-[#D7D7D9] hover:bg-[#18181A]">
              Rate Limits
            </a>
          </nav>
        </aside>

        <section className="space-y-6">
          <div id="getting-started" className="scroll-mt-24 space-y-4">
            <h1 className="text-3xl font-bold tracking-tight text-[#EAEAEA]">Getting Started</h1>
            <p className="text-[#B9B9BC] leading-7">
              Zerly AI provides the intelligence layer for the Zerly Developer Platform. 
              It powers the Zerly VS Code extension, enabling instant codebase understanding through architecture maps and feature flow tracing.
            </p>
          </div>

          <Card id="auth" className="scroll-mt-24 border-[#1C1C1E] bg-[#0B0B0C]">
            <CardHeader>
              <CardTitle className="text-[#EAEAEA]">Authentication</CardTitle>
              <CardDescription className="text-[#98989B]">
                Authenticate all requests using your Zerly API key.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-[#B9B9BC]">
              <p>Include your API key in the <code>Authorization</code> header:</p>
              <div className="rounded-md border border-[#1C1C1E] bg-[#111111] p-3 font-mono text-xs text-[#EAEAEA]">
                Authorization: Bearer sk_zerly_...
              </div>
            </CardContent>
          </Card>

          <Card id="extension" className="scroll-mt-24 border-[#1C1C1E] bg-[#0B0B0C]">
            <CardHeader>
              <CardTitle className="text-[#EAEAEA]">Extension Integration</CardTitle>
              <CardDescription className="text-[#98989B]">
                Connect your account to the Zerly VS Code extension.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-[#B9B9BC]">
              <ol className="list-decimal pl-4 space-y-2">
                <li>Install the <strong>Zerly</strong> extension from the VS Code Marketplace.</li>
                <li>In VS Code, click <strong>&quot;Connect Zerly Account&quot;</strong>.</li>
                <li>Log in with your GitHub account.</li>
                <li>Your API key will be automatically generated and configured.</li>
              </ol>
              <div className="pt-2">
                <Link href="/connect">
                  <span className="text-blue-400 hover:underline cursor-pointer">Connect Extension Manually &rarr;</span>
                </Link>
              </div>
            </CardContent>
          </Card>

          <Card id="api-usage" className="scroll-mt-24 border-[#1C1C1E] bg-[#0B0B0C]">
            <CardHeader>
              <CardTitle className="text-[#EAEAEA]">API Usage</CardTitle>
              <CardDescription className="text-[#98989B]">
                Interact with the Zerly Intelligence Layer.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-[#B9B9BC]">
              <div className="grid gap-2">
                <div className="font-medium text-[#EAEAEA]">Endpoint</div>
                <div className="rounded-md border border-[#1C1C1E] bg-[#111111] p-3 font-mono text-xs text-[#EAEAEA]">
                  POST https://zerly.tinobritty.me/api/v1/chat/completions
                </div>
              </div>
              
               <div className="grid gap-2">
                <div className="font-medium text-[#EAEAEA]">Example Request</div>
                <pre className="overflow-x-auto rounded-md border border-[#1C1C1E] bg-[#111111] p-3 font-mono text-xs text-[#EAEAEA]">
{`curl -X POST https://zerly.tinobritty.me/api/v1/chat/completions \\
  -H "Authorization: Bearer sk_zerly_xxx" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "zerly/zerlino-32b",
    "messages": [
      {
        "role": "user",
        "content": "Explain recursion"
      }
    ]
  }'`}
                </pre>
              </div>
            </CardContent>
          </Card>

          <Card id="model" className="scroll-mt-24 border-[#1C1C1E] bg-[#0B0B0C]">
             <CardHeader>
              <CardTitle className="text-[#EAEAEA]">Model</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-[#B9B9BC] space-y-2">
              <p>The Zerly platform exposes a single, highly optimized model:</p>
              <div className="inline-block rounded border border-[#1C1C1E] bg-[#111111] px-2 py-1 font-mono text-xs text-[#EAEAEA]">
                zerly/zerlino-32b
              </div>
              <p>This model is trained specifically for code architecture analysis and risk detection.</p>
            </CardContent>
          </Card>

           <Card id="rate-limits" className="scroll-mt-24 border-[#1C1C1E] bg-[#0B0B0C]">
             <CardHeader>
              <CardTitle className="text-[#EAEAEA]">Rate Limits</CardTitle>
            </CardHeader>
             <CardContent className="text-sm text-[#B9B9BC] space-y-2">
              <ul className="list-disc pl-4 space-y-1">
                <li><strong>20 requests</strong> per minute</li>
                <li><strong>1000 requests</strong> per day</li>
              </ul>
              <p>Requests exceeding these limits will receive a <code>429 Too Many Requests</code> response.</p>
            </CardContent>
          </Card>

        </section>
      </div>
    </main>
  );
}
