import type { Metadata } from "next";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { LocaleRoot } from "@/components/i18n/LocaleRoot";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NeuroVault Archive",
  description: "Private pharmapedia — compounds, trees, calculators. Educational only.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <LocaleRoot>
          <Suspense fallback={<div className="h-14 border-b border-white/[0.06] bg-[#08080d]" />}>
            <SiteHeader />
          </Suspense>
          {children}
          <SiteFooter />
        </LocaleRoot>
      </body>
    </html>
  );
}
