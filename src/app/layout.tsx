import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { SiteNavbar } from "@/components/site-navbar";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://zerly.tinobritty.in"),
  title: "Zerly – AI Code Intelligence",
  description:
    "Zerly AI-powered developer tooling: secure, rate-limited LLM gateway access for developers.",
  icons: {
    icon: "/images/logo.png",
    apple: "/images/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} ${jetbrainsMono.variable} bg-[#09090B] text-[#FAFAFA] antialiased`}>
        <div className="min-h-screen">
          <SiteNavbar />
          <div>{children}</div>
        </div>
      </body>
    </html>
  );
}
