"use client";

import { useEffect, useState } from "react";
import { TOC } from "@/data/cognition";
import { TocTitle } from "@/components/cognition/StackLocale";
import { useLocale } from "@/components/i18n/LocaleRoot";

export function OnThisPage() {
  const { locale } = useLocale();
  const [active, setActive] = useState<string>(TOC[0].id);

  useEffect(() => {
    const nodes = TOC.map((t) => document.getElementById(t.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: [0, 0.25, 1] },
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  return (
    <nav className="sticky top-20 hidden w-52 shrink-0 xl:block" aria-label="On this page">
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600">
        {locale === "fr" ? "Sur cette page" : "On this page"}
      </p>
      <ul className="mt-3 space-y-2">
        {TOC.map((t) => (
          <li key={t.id}>
            <a
              href={`#${t.id}`}
              className={`block text-[12px] ${active === t.id ? "text-zinc-100" : "text-zinc-500 hover:text-zinc-300"}`}
            >
              <TocTitle id={t.id} fallback={t.label} />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
