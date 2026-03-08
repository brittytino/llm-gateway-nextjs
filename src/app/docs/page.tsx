import Link from "next/link";

const NAV = [
  { href: "#getting-started", label: "Getting Started" },
  { href: "#auth", label: "Authentication" },
  { href: "#extension", label: "Extension Setup" },
  { href: "#api-usage", label: "API Usage" },
  { href: "#model", label: "Model" },
  { href: "#rate-limits", label: "Rate Limits" },
];

function Code({ children }: { children: React.ReactNode }) {
  return (
    <code className="rounded bg-[#161618] px-1.5 py-0.5 font-mono text-xs text-[#A1A1AA]">
      {children}
    </code>
  );
}

function Pre({ children }: { children: string }) {
  return (
    <pre className="overflow-x-auto rounded-lg border border-[#1A1A1D] bg-[#0A0A0C] p-4 font-mono text-xs leading-6 text-[#A1A1AA]">
      {children}
    </pre>
  );
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div id={id} className="scroll-mt-24">
      <h2 className="mb-4 text-xl font-bold tracking-tight text-[#FAFAFA]">{title}</h2>
      <div className="space-y-4 text-sm leading-7 text-[#71717A]">{children}</div>
    </div>
  );
}

export default function DocsPage() {
  return (
    <main className="container-page py-8 md:py-12">
      <div className="grid gap-8 md:grid-cols-[220px_1fr]">
        {/* Sidebar */}
        <aside className="h-fit md:sticky md:top-24">
          <div className="rounded-xl border border-[#1A1A1D] bg-[#0E0E10] p-4">
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#3F3F46]">
              Documentation
            </p>
            <nav className="space-y-0.5">
              {NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="block rounded-lg px-3 py-1.5 text-sm text-[#52525B] transition-colors hover:bg-[#161618] hover:text-[#A1A1AA]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </aside>

        {/* Content */}
        <div className="space-y-12">
          {/* Getting Started */}
          <Section id="getting-started" title="Getting Started">
            <p>
              Zerly AI provides the intelligence layer for the Zerly Developer Platform.
              It powers the Zerly VS Code extension, enabling instant codebase understanding
              through architecture maps and feature flow tracing.
            </p>
            <p>
              To get started, authenticate with GitHub to receive your personal API key. All
              requests to the Zerly API must include this key in the{" "}
              <Code>Authorization</Code> header.
            </p>
            <div className="flex gap-3">
              <Link
                href="/login"
                className="inline-flex h-9 items-center rounded-lg border border-[#1A1A1D] bg-[#111113] px-4 text-sm text-[#A1A1AA] transition-colors hover:border-[#2A2A2E] hover:bg-[#161618] hover:text-[#FAFAFA]"
              >
                Get API Key
              </Link>
              <Link
                href="/connect"
                className="inline-flex h-9 items-center rounded-lg border border-[#1A1A1D] px-4 text-sm text-[#52525B] transition-colors hover:text-[#A1A1AA]"
              >
                Connect Extension
              </Link>
            </div>
          </Section>

          <div className="border-t border-[#1A1A1D]" />

          {/* Authentication */}
          <Section id="auth" title="Authentication">
            <p>
              All API requests require a bearer token in the <Code>Authorization</Code> header.
              Your API key is generated when you sign in with GitHub.
            </p>
            <Pre>{`Authorization: Bearer sk_zerly_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`}</Pre>
            <p>
              Keys follow the format <Code>sk_zerly_&lt;32-char-hex&gt;</Code> and are stored
              as SHA-256 hashes — the raw key is never persisted. If you lose your key, use the
              dashboard to regenerate it.
            </p>
          </Section>

          <div className="border-t border-[#1A1A1D]" />

          {/* Extension */}
          <Section id="extension" title="Extension Setup">
            <p>
              The Zerly VS Code extension connects to your account using a deep link. Follow
              these steps to set it up:
            </p>
            <ol className="list-decimal space-y-2 pl-5 text-[#71717A]">
              <li>
                Install the <strong className="text-[#A1A1AA]">Zerly</strong> extension from
                the VS Code Marketplace.
              </li>
              <li>
                In VS Code, run the command <Code>Zerly: Connect Account</Code>.
              </li>
              <li>Sign in with GitHub in your browser.</li>
              <li>
                Your API key is automatically sent to the extension via a{" "}
                <Code>vscode://</Code> deep link.
              </li>
            </ol>
            <p>
              Recommended production flow from extension: open <Code>https://zerly.tinobritty.me/connect?autoConnect=1&amp;extensionId=publisher.extension&amp;setupProviders=1</Code> after sign-in to enable zero copy/paste auth and immediate handoff.
            </p>
            <p>
              If your extension uses a different extension ID, pass <Code>extensionId</Code> so the browser opens the correct VS Code protocol target.
            </p>
            <p>
              Alternatively, visit the{" "}
              <Link href="/connect" className="text-[#A1A1AA] underline underline-offset-4 hover:text-[#FAFAFA]">
                /connect
              </Link>{" "}
              page to manually copy your key or trigger the deep link.
            </p>
          </Section>

          <div className="border-t border-[#1A1A1D]" />

          {/* API Usage */}
          <Section id="api-usage" title="API Usage">
            <p>
              The Zerly API is OpenAI-compatible. Use it anywhere you would use
              the OpenAI chat completions endpoint with a custom base URL.
            </p>
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#3F3F46]">
                Endpoint
              </p>
              <Pre>{`POST https://zerly.tinobritty.me/api/v1/chat/completions`}</Pre>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#3F3F46]">
                Example Request
              </p>
              <Pre>{`curl -X POST https://zerly.tinobritty.me/api/v1/chat/completions \\
  -H "Authorization: Bearer sk_zerly_xxx" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "zerly/zerlino-32b",
    "messages": [
      { "role": "user", "content": "Explain recursion" }
    ]
  }'`}</Pre>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#3F3F46]">
                Response
              </p>
              <Pre>{`{
  "id": "chatcmpl-...",
  "object": "chat.completion",
  "choices": [{
    "message": { "role": "assistant", "content": "..." },
    "finish_reason": "stop"
  }]
}`}</Pre>
            </div>
          </Section>

          <div className="border-t border-[#1A1A1D]" />

          {/* Model */}
          <Section id="model" title="Model">
            <p>
              The Zerly platform exposes a single, highly optimized model trained specifically
              for code architecture analysis and risk detection:
            </p>
            <div className="inline-block rounded-lg border border-[#1A1A1D] bg-[#0A0A0C] px-4 py-2 font-mono text-sm text-[#A1A1AA]">
              zerly/zerlino-32b
            </div>
            <p>
              You must specify this exact model name in every request. Requests using other
              model identifiers will be rejected with a <Code>400 Bad Request</Code> error.
            </p>
          </Section>

          <div className="border-t border-[#1A1A1D]" />

          {/* Rate Limits */}
          <Section id="rate-limits" title="Rate Limits">
            <p>
              To ensure fair access, all API keys are subject to the following rate limits:
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              {[
                { label: "Per minute", value: "20 requests" },
                { label: "Per day", value: "1,000 requests" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between rounded-xl border border-[#1A1A1D] bg-[#0E0E10] px-4 py-3"
                >
                  <span className="text-[#52525B]">{item.label}</span>
                  <span className="font-mono text-sm font-semibold text-[#FAFAFA]">{item.value}</span>
                </div>
              ))}
            </div>
            <p>
              Requests that exceed these limits receive a{" "}
              <Code>429 Too Many Requests</Code> response. Limits reset on a rolling window
              basis.
            </p>
          </Section>
        </div>
      </div>
    </main>
  );
}