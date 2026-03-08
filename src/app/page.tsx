"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Boxes,
  Code2,
  Github,
  LayoutTemplate,
  Map,
  Radar,
  Route,
  ShieldCheck,
  Sparkles,
  TerminalSquare,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.5 },
};

const FEATURES = [
  {
    icon: LayoutTemplate,
    title: "Codebase Intelligence",
    desc: "Scans files, imports, dependencies, and frameworks to build instant deep context.",
  },
  {
    icon: Map,
    title: "Architecture Maps",
    desc: "Mermaid-based diagrams reveal Frontend, API, Services, and Database layers at a glance.",
  },
  {
    icon: Route,
    title: "Feature Flow Explorer",
    desc: 'Ask "How does login work?" and trace execution across files with natural language.',
  },
  {
    icon: Radar,
    title: "Risk Scanner",
    desc: "Detect fragile modules early using complexity, file size, and dependency density.",
  },
  {
    icon: Sparkles,
    title: "AI Code Explanation",
    desc: "Convert selected code into plain-English reasoning with bug and optimization hints.",
  },
  {
    icon: ShieldCheck,
    title: "Learning Mode",
    desc: "Structured onboarding roadmaps help developers learn unfamiliar repositories faster.",
  },
];

const STATS = [
  { label: "Model Parameters", value: "32B" },
  { label: "Requests / minute", value: "20" },
  { label: "Requests / day", value: "1,000" },
  { label: "Avg. Response", value: "< 2s" },
];

const EDITORS = [
  { icon: Code2, label: "VS Code" },
  { icon: Boxes, label: "Cursor" },
  { icon: Radar, label: "Windsurf" },
  { icon: LayoutTemplate, label: "VSCodium" },
];

export default function Home() {
  return (
    <main className="overflow-hidden pb-24">
      {/* Hero */}
      <section className="relative" id="product">
        {/* Background gradient */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-gradient-to-b from-white/[0.03] to-transparent blur-3xl" />
        </div>

        <div className="container-page flex min-h-[calc(100vh-4rem)] flex-col justify-center pt-20 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="max-w-4xl"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#1E1E21] bg-[#111113] px-3 py-1.5 text-xs text-[#71717A]">
              <Zap size={11} className="text-white" />
              Powered by Zerlino 32B
            </div>

            <h1 className="text-5xl font-bold leading-[1.1] tracking-tight text-[#FAFAFA] sm:text-7xl">
              AI-powered code
              <br />
              <span className="text-[#71717A]">intelligence layer</span>
            </h1>

            <p className="mt-6 max-w-xl text-base text-[#71717A] sm:text-lg">
              Understand any codebase instantly. Zerly scans your repository and reveals
              architecture, feature flows, and risky modules in seconds.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="https://marketplace.visualstudio.com/" target="_blank" rel="noreferrer">
                <Button size="lg" className="h-11 gap-2 rounded-lg bg-white px-6 text-sm font-semibold text-black hover:bg-zinc-100">
                  Install Extension
                  <ArrowRight size={15} />
                </Button>
              </a>
              <Link href="/login">
                <Button
                  size="lg"
                  variant="outline"
                  className="h-11 gap-2 rounded-lg border-[#1E1E21] px-6 text-sm text-[#A1A1AA] hover:border-[#2E2E31] hover:bg-[#111113] hover:text-[#FAFAFA]"
                >
                  Get API Key
                </Button>
              </Link>
              <Link href="/docs">
                <Button
                  size="lg"
                  variant="ghost"
                  className="h-11 px-6 text-sm text-[#52525B] hover:text-[#A1A1AA]"
                >
                  View Docs
                </Button>
              </Link>
              <a href="https://github.com/brittytino/zerly" target="_blank" rel="noreferrer">
                <Button
                  size="lg"
                  variant="ghost"
                  className="h-11 gap-2 px-6 text-sm text-[#52525B] hover:text-[#A1A1AA]"
                >
                  <Github size={15} />
                  GitHub
                </Button>
              </a>
            </div>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="mt-16 flex flex-wrap gap-px overflow-hidden rounded-xl border border-[#1A1A1D]"
          >
            {STATS.map((s) => (
              <div
                key={s.label}
                className="flex flex-1 basis-40 flex-col gap-0.5 bg-[#0E0E10] px-5 py-4"
              >
                <span className="text-2xl font-bold tracking-tight text-[#FAFAFA]">{s.value}</span>
                <span className="text-xs text-[#52525B]">{s.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="container-page" id="features">
        <motion.div {...fadeUp} className="mb-8">
          <p className="mb-2 text-xs uppercase tracking-[0.15em] text-[#52525B]">Capabilities</p>
          <h2 className="text-3xl font-bold tracking-tight text-[#FAFAFA]">
            Everything you need to understand code
          </h2>
        </motion.div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              {...fadeUp}
              transition={{ duration: 0.45, delay: i * 0.06 }}
            >
              <div className="group rounded-xl border border-[#1A1A1D] bg-[#0E0E10] p-5 transition-colors hover:border-[#2A2A2E] hover:bg-[#111113]">
                <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg border border-[#1A1A1D] bg-[#161618]">
                  <f.icon size={15} className="text-[#71717A]" />
                </div>
                <h3 className="mb-1.5 text-sm font-semibold text-[#FAFAFA]">{f.title}</h3>
                <p className="text-sm leading-relaxed text-[#52525B]">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Compatible editors */}
      <section className="container-page mt-14">
        <motion.div {...fadeUp}>
          <div className="rounded-xl border border-[#1A1A1D] bg-[#0E0E10] p-6">
            <p className="mb-4 text-sm font-medium text-[#FAFAFA]">Where Zerly Works</p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {EDITORS.map((editor) => (
                <div
                  key={editor.label}
                  className="flex items-center gap-2.5 rounded-lg border border-[#1A1A1D] bg-[#0A0A0C] px-3 py-2.5 text-sm text-[#71717A]"
                >
                  <editor.icon size={14} />
                  {editor.label}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* API Platform */}
      <section className="container-page mt-14" id="api">
        <motion.div {...fadeUp}>
          <div className="rounded-xl border border-[#1A1A1D] bg-[#0E0E10] p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#1A1A1D] bg-[#161618]">
                <TerminalSquare size={15} className="text-[#71717A]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#FAFAFA]">Zerly API Platform</p>
                <p className="text-xs text-[#52525B]">OpenAI-compatible REST API</p>
              </div>
            </div>
            <p className="mb-5 text-sm text-[#71717A]">
              All Zerly platform features are powered by{" "}
              <code className="rounded bg-[#161618] px-1.5 py-0.5 text-xs font-mono text-[#A1A1AA]">
                zerly/zerlino-32b
              </code>
              . Use it directly via the API or through the VS Code extension.
            </p>
            <pre className="overflow-x-auto rounded-lg border border-[#1A1A1D] bg-[#0A0A0C] p-4 font-mono text-xs leading-6 text-[#A1A1AA]">
{`curl -X POST https://zerly.tinobritty.me/api/v1/chat/completions \\
  -H "Authorization: Bearer sk_zerly_xxx" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "zerly/zerlino-32b",
    "messages": [{"role": "user", "content": "Explain recursion"}]
  }'`}
            </pre>
          </div>
        </motion.div>
      </section>

      {/* CTA */}
      <section className="container-page mt-14" id="extension">
        <motion.div {...fadeUp}>
          <div className="overflow-hidden rounded-xl border border-[#1A1A1D] bg-[#0E0E10]">
            <div className="relative p-8 text-center sm:p-14">
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent" />
              <h2 className="text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-4xl">
                Ready to start?
              </h2>
              <p className="mx-auto mt-4 max-w-md text-sm text-[#71717A]">
                Install the Zerly extension and connect your account to analyze your codebase instantly.
              </p>

              <div className="mx-auto mt-10 flex max-w-2xl justify-center gap-10">
                {[
                  { step: "1", title: "Install Extension", sub: "From VS Code Marketplace" },
                  { step: "2", title: "Connect Account", sub: "Log in with GitHub" },
                  { step: "3", title: "Start Analyzing", sub: "Get instant insights" },
                ].map((item, i) => (
                  <div key={i} className="flex flex-col items-center gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1A1A1D] bg-[#161618] font-mono text-sm font-semibold text-[#A1A1AA]">
                      {item.step}
                    </div>
                    <p className="text-sm font-medium text-[#FAFAFA]">{item.title}</p>
                    <p className="text-xs text-[#52525B]">{item.sub}</p>
                  </div>
                ))}
              </div>

              <div className="mt-10 flex flex-wrap justify-center gap-3">
                <a href="https://marketplace.visualstudio.com/" target="_blank" rel="noreferrer">
                  <Button className="h-10 gap-2 rounded-lg bg-white px-6 text-sm font-semibold text-black hover:bg-zinc-100">
                    Install Extension
                  </Button>
                </a>
                <Link href="/connect">
                  <Button
                    variant="outline"
                    className="h-10 gap-2 rounded-lg border-[#1E1E21] px-6 text-sm text-[#A1A1AA] hover:border-[#2E2E31] hover:bg-[#111113] hover:text-[#FAFAFA]"
                  >
                    Connect Account
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="mt-24 border-t border-[#1A1A1D]">
        <div className="container-page py-12">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
            {/* Brand */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/logo.png" alt="Zerly" className="h-6 w-6 rounded-sm" />
                <span className="text-sm font-bold tracking-tight text-[#FAFAFA]">Zerly</span>
              </div>
              <p className="max-w-xs text-xs leading-relaxed text-[#3F3F46]">
                Secure, rate-limited AI gateway powering the Zerly VS Code extension with instant codebase intelligence.
              </p>
            </div>

            {/* Links */}
            <div className="flex gap-12">
              <div className="flex flex-col gap-2">
                <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-[#27272A]">Platform</p>
                <Link href="/" className="text-xs text-[#3F3F46] transition-colors hover:text-[#71717A]">Product</Link>
                <Link href="/dashboard" className="text-xs text-[#3F3F46] transition-colors hover:text-[#71717A]">Dashboard</Link>
                <Link href="/connect" className="text-xs text-[#3F3F46] transition-colors hover:text-[#71717A]">Connect</Link>
              </div>
              <div className="flex flex-col gap-2">
                <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-[#27272A]">Developers</p>
                <Link href="/docs" className="text-xs text-[#3F3F46] transition-colors hover:text-[#71717A]">Documentation</Link>
                <Link href="/docs#api-usage" className="text-xs text-[#3F3F46] transition-colors hover:text-[#71717A]">API Reference</Link>
                <a
                  href="https://github.com/brittytino/zerly"
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-[#3F3F46] transition-colors hover:text-[#71717A]"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-[#1A1A1D] pt-6 sm:flex-row sm:items-center">
            <p className="text-xs text-[#27272A]">
              © {new Date().getFullYear()} Zerly AI. All rights reserved.
            </p>
            <p className="text-xs text-[#27272A]">
              Built for trustworthy developer workflows.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
