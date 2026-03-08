"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Boxes, Code2, Github, LayoutTemplate, Map, Radar, Route, ShieldCheck, Sparkles, TerminalSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const fadeIn = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.45 },
};

export default function Home() {
  return (
    <main className="pb-20">
      <section className="container-page flex min-h-[calc(100vh-4rem)] items-center pt-14 sm:pt-20" id="product">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
          <p className="mb-4 text-sm uppercase tracking-[0.2em] text-[#B4B4B6]">Zerly AI</p>
          <h1 className="max-w-4xl text-4xl font-semibold leading-tight sm:text-6xl">AI-Powered Code Intelligence</h1>
          <p className="mt-4 max-w-2xl text-lg text-[#B8B8BA]">
            Understand any codebase instantly.
          </p>
          <p className="mt-3 max-w-2xl text-sm text-[#9D9D9F]">
            Zerly scans your repository and reveals architecture, feature flows, and risky modules in seconds.
          </p>
          <p className="mt-2 max-w-2xl text-sm text-[#CFCFD1]">Powered by the Zerlino 32B model.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="https://marketplace.visualstudio.com/" target="_blank" rel="noreferrer">
              <Button size="lg" className="gap-2">
                Install Extension
              </Button>
            </a>
            <Link href="/login">
              <Button size="lg" variant="outline" className="gap-2">
                Get API Key
                <ArrowRight size={16} />
              </Button>
            </Link>
            <Link href="/docs">
              <Button size="lg" variant="ghost">
                View Documentation
              </Button>
            </Link>
            <a href="https://github.com/brittytino/zerly" target="_blank" rel="noreferrer">
              <Button size="lg" variant="ghost" className="gap-2">
                <Github size={16} />
                GitHub
              </Button>
            </a>
          </div>
        </motion.div>
      </section>

      <section className="container-page mt-4 grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Architecture Map Preview</CardTitle>
          </CardHeader>
          <CardContent>
            <Image src="/images/architecture-map.svg" alt="Architecture map example" width={1200} height={700} className="h-auto w-full rounded-lg border border-[#1C1C1E]" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Feature Flow Trace Preview</CardTitle>
          </CardHeader>
          <CardContent>
            <Image src="/images/feature-flow.svg" alt="Feature flow tracing example" width={1200} height={700} className="h-auto w-full rounded-lg border border-[#1C1C1E]" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Explain Mode Preview</CardTitle>
          </CardHeader>
          <CardContent>
            <Image src="/images/explain-mode.svg" alt="Code explanation interface example" width={1200} height={700} className="h-auto w-full rounded-lg border border-[#1C1C1E]" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Risk Insights Preview</CardTitle>
          </CardHeader>
          <CardContent>
            <Image src="/images/risk-insights.svg" alt="Risk detection insights example" width={1200} height={700} className="h-auto w-full rounded-lg border border-[#1C1C1E]" />
          </CardContent>
        </Card>
      </section>

      <section className="container-page mt-2 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <motion.div {...fadeIn}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <LayoutTemplate size={16} />
                Codebase Intelligence
              </CardTitle>
              <CardDescription>
                Zerly scans files, imports, dependencies, folder structures, and frameworks to build instant context.
              </CardDescription>
            </CardHeader>
          </Card>
        </motion.div>
        <motion.div {...fadeIn} transition={{ duration: 0.45, delay: 0.08 }}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base"><Map size={16} />Architecture Maps</CardTitle>
              <CardDescription>
                Mermaid-based diagrams reveal Frontend, API, Services, and Database layers at a glance.
              </CardDescription>
            </CardHeader>
          </Card>
        </motion.div>
        <motion.div {...fadeIn} transition={{ duration: 0.45, delay: 0.16 }}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base"><Route size={16} />Feature Flow Explorer</CardTitle>
              <CardDescription>
                Ask natural-language questions like &quot;How does login work?&quot; and trace execution across files.
              </CardDescription>
            </CardHeader>
          </Card>
        </motion.div>
        <motion.div {...fadeIn} transition={{ duration: 0.45, delay: 0.18 }}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base"><Radar size={16} />Risk Scanner</CardTitle>
              <CardDescription>
                Detect fragile modules early using complexity, file size, dependency density, and function length.
              </CardDescription>
            </CardHeader>
          </Card>
        </motion.div>
        <motion.div {...fadeIn} transition={{ duration: 0.45, delay: 0.22 }}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base"><Sparkles size={16} />AI Code Explanation</CardTitle>
              <CardDescription>
                Explain Mode converts selected code into plain-English reasoning with bug and optimization hints.
              </CardDescription>
            </CardHeader>
          </Card>
        </motion.div>
        <motion.div {...fadeIn} transition={{ duration: 0.45, delay: 0.26 }}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base"><ShieldCheck size={16} />Learning Mode</CardTitle>
              <CardDescription>
                Structured onboarding roadmaps help developers learn unfamiliar repositories faster.
              </CardDescription>
            </CardHeader>
          </Card>
        </motion.div>
      </section>

      <section className="container-page mt-12">
        <Card>
          <CardHeader>
            <CardTitle>Where Zerly Works</CardTitle>
            <CardDescription>Built for modern editor ecosystems and code intelligence workflows.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-2 text-sm text-[#CFCFD1] sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-center gap-2 rounded-md border border-[#1C1C1E] bg-[#0F0F10] px-3 py-2"><Code2 size={14} />VS Code</div>
            <div className="flex items-center gap-2 rounded-md border border-[#1C1C1E] bg-[#0F0F10] px-3 py-2"><Boxes size={14} />Cursor</div>
            <div className="flex items-center gap-2 rounded-md border border-[#1C1C1E] bg-[#0F0F10] px-3 py-2"><Radar size={14} />Windsurf</div>
            <div className="flex items-center gap-2 rounded-md border border-[#1C1C1E] bg-[#0F0F10] px-3 py-2"><LayoutTemplate size={14} />VSCodium</div>
          </CardContent>
        </Card>
      </section>

      <section className="container-page mt-14">
        <motion.div {...fadeIn}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <TerminalSquare size={18} />
                Zerly API Platform
              </CardTitle>
              <CardDescription>
                Zerly also provides a developer API: authenticate with GitHub, get a personal key, and call LLM models through Zerly infrastructure.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="mb-3 text-sm text-[#B8B8BA]">All Zerly platform features are powered by <code>zerly/zerlino-32b</code>.</p>
              <pre className="overflow-x-auto rounded-lg border border-[#1C1C1E] bg-[#0E0E10] p-4 text-xs leading-relaxed text-[#D0D0D2]">
{`curl -X POST https://zerly.tinobritty.me/api/v1/chat/completions \\
  -H "Authorization: Bearer sk_zerly_xxx" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "zerly/zerlino-32b",
    "messages": [{"role": "user", "content": "Explain recursion"}]
  }'`}
              </pre>
            </CardContent>
          </Card>
        </motion.div>
      </section>

      <section className="container-page mt-20" id="extension">
          <motion.div {...fadeIn}>
              <div className="rounded-xl border border-[#1C1C1E] bg-[#111111] p-8 text-center sm:p-12">
                  <h2 className="text-3xl font-semibold">Ready to start?</h2>
                  <p className="mx-auto mt-4 max-w-lg text-[#9D9D9F]">
                      Install the Zerly extension and connect your account to analyze your codebase instantly.
                  </p>
                  
                  <div className="mx-auto mt-8 flex max-w-3xl flex-col items-center justify-center gap-8 md:flex-row md:items-start">
                       <div className="flex flex-col items-center gap-2">
                           <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1C1C1E] text-white font-mono">1</div>
                           <p className="font-medium text-[#EAEAEA]">Install Extension</p>
                           <p className="text-sm text-[#88888B]">From VS Code Marketplace</p>
                       </div>
                       <div className="hidden h-px w-16 bg-[#2C2C2E] md:mt-6 md:block" />
                       <div className="flex flex-col items-center gap-2">
                           <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1C1C1E] text-white font-mono">2</div>
                           <p className="font-medium text-[#EAEAEA]">Connect Account</p>
                           <p className="text-sm text-[#88888B]">Log in with GitHub</p>
                       </div>
                       <div className="hidden h-px w-16 bg-[#2C2C2E] md:mt-6 md:block" />
                       <div className="flex flex-col items-center gap-2">
                           <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1C1C1E] text-white font-mono">3</div>
                           <p className="font-medium text-[#EAEAEA]">Start Analyzing</p>
                           <p className="text-sm text-[#88888B]">Get instant insights</p>
                       </div>
                  </div>

                  <div className="mt-10 flex justify-center gap-4">
                      <a href="https://marketplace.visualstudio.com/" target="_blank" rel="noreferrer">
                          <Button size="lg" className="bg-[#EAEAEA] text-black hover:bg-white">
                              Install Extension
                          </Button>
                      </a>
                      <Link href="/connect">
                         <Button size="lg" variant="outline" className="border-[#1C1C1E] text-[#EAEAEA] hover:bg-[#1C1C1E]">
                             Connect Account
                         </Button>
                      </Link>
                  </div>
              </div>
          </motion.div>
      </section>

      <footer className="container-page mt-20 border-t border-[#1C1C1E] py-8 text-xs text-[#88888B]">
        Built by Zerly AI for trustworthy developer workflows: security-first key handling, auditable proxying, and clean tooling UX.
      </footer>
    </main>
  );
}
