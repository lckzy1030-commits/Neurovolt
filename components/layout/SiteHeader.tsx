"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrowseMenu } from "@/components/layout/BrowseMenu";
import { SearchPalette } from "@/components/search/SearchPalette";
import { LocaleToggle, useLocale } from "@/components/i18n/LocaleRoot";

export function SiteHeader() {
  const [open, setOpen] = useState<"browse" | null>(null);
  const [search, setSearch] = useState(false);
  const pathname = usePathname();
  const { t } = useLocale();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setSearch(false);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearch((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    setOpen(null);
  }, [pathname]);

  const navCls = (href: string) =>
    `rounded-md px-2.5 py-1.5 hover:text-zinc-200 ${pathname === href ? "text-zinc-100" : ""}`;

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#08080d]/90 backdrop-blur-xl">
      <div className="relative z-[61] mx-auto flex h-14 max-w-[1280px] items-center gap-2 px-4 sm:gap-6 sm:px-5">
        <Link href="/" className="shrink-0 font-mono text-[11px] font-semibold uppercase tracking-[0.18em]">
          <span className="text-zinc-500">Neuro</span>
          <span className="text-zinc-200"> Vault</span>
          <span className="ml-1.5 text-cyan-400/90">Archive</span>
        </Link>

        <nav className="flex items-center gap-1 text-[12px] uppercase tracking-[0.16em] text-zinc-400">
          <button
            type="button"
            onClick={() => setOpen(open === "browse" ? null : "browse")}
            className={`rounded-md px-2.5 py-1.5 ${open === "browse" ? "bg-white/10 text-zinc-100" : "hover:text-zinc-200"}`}
          >
            {t("nav.browse")}
            <span className="ml-1 text-[9px]">▾</span>
          </button>
          <Link href="/database" className={`hidden md:inline ${navCls("/database")}`}>
            {t("nav.database")}
          </Link>
          <Link href="/tree" className={`hidden md:inline ${navCls("/tree")}`}>
            {t("nav.tree")}
          </Link>
          <Link href="/cognition" className={`hidden lg:inline ${navCls("/cognition")}`}>
            {t("nav.cognition")}
          </Link>
          <Link href="/atlas" className={`hidden xl:inline ${navCls("/atlas")}`}>
            {t("nav.atlas")}
          </Link>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSearch(true)}
            className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-zinc-500 sm:px-3"
            aria-label={t("nav.search")}
          >
            <span className="hidden text-[12px] sm:inline">{t("nav.search")}</span>
            <span className="sm:hidden font-mono text-[11px]">⌕</span>
            <kbd className="hidden rounded border border-white/10 px-1.5 font-mono text-[10px] text-zinc-500 md:inline">
              ⌘K
            </kbd>
          </button>
          <LocaleToggle />
          <Link
            href="/pricing"
            title="Voir l’offre Pro"
            className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] ${
              pathname === "/pricing"
                ? "bg-amber-300 text-zinc-950"
                : "bg-gradient-to-b from-amber-300 to-amber-500 text-zinc-950 shadow-[0_0_18px_rgba(245,158,11,0.35)] hover:from-amber-200 hover:to-amber-400"
            }`}
          >
            PRO
          </Link>
          <Link
            href="/profil"
            className={`grid h-8 w-8 place-items-center rounded-full border text-[11px] font-semibold ${
              pathname === "/profil" || pathname === "/analyses"
                ? "border-zinc-100 bg-zinc-100 text-zinc-950"
                : "border-white/15 bg-white/[0.04] text-zinc-200 hover:border-white/30 hover:bg-white/[0.08]"
            }`}
            aria-label="Profil"
          >
            N
          </Link>
          <Link
            href="/database"
            className="hidden rounded-full bg-zinc-100 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-zinc-950 hover:bg-white sm:inline"
          >
            {t("nav.open")}
          </Link>
        </div>
      </div>

      {open === "browse" ? <BrowseMenu onNavigate={() => setOpen(null)} /> : null}

      <SearchPalette open={search} onClose={() => setSearch(false)} />
    </header>
  );
}
