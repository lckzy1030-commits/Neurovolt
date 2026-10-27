"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { DICT, type Locale } from "@/lib/i18n-dict";

type Ctx = {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (k: string) => string;
};

const LocaleContext = createContext<Ctx | null>(null);

export function LocaleRoot({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("fr");

  useEffect(() => {
    const stored = window.localStorage.getItem("nv-locale");
    if (stored === "fr" || stored === "en") setLocaleState(stored);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = (l: Locale) => {
    setLocaleState(l);
    window.localStorage.setItem("nv-locale", l);
  };

  const value = useMemo<Ctx>(
    () => ({
      locale,
      setLocale,
      t: (k) => DICT[locale][k] ?? DICT.en[k] ?? k,
    }),
    [locale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    return {
      locale: "fr" as Locale,
      setLocale: () => undefined,
      t: (k: string) => DICT.fr[k] ?? k,
    };
  }
  return ctx;
}

export function T({ k }: { k: string }) {
  const { t } = useLocale();
  return <>{t(k)}</>;
}

export function LocaleToggle() {
  const { locale, setLocale } = useLocale();
  return (
    <button
      type="button"
      onClick={() => setLocale(locale === "fr" ? "en" : "fr")}
      className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-zinc-400 hover:border-white/25 hover:text-zinc-200"
      aria-label="language"
    >
      {locale === "fr" ? "FR" : "EN"}
    </button>
  );
}
