"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { COGNITION_STACKS, type StackCategory } from "@/data/cognition";
import { RelatedTools } from "@/components/layout/RelatedTools";
import { StackCard } from "@/components/cognition/StackCard";
import { CategoryLabel } from "@/components/cognition/StackLocale";
import { T, useLocale } from "@/components/i18n/LocaleRoot";

const LENS_IDS = ["1", "2", "3", "4"] as const;

const FILTERS: Array<{ id: "all" | StackCategory }> = [
  { id: "all" },
  { id: "memory" },
  { id: "mood" },
  { id: "focus" },
  { id: "recovery" },
];

export function CognitionHub() {
  const { t } = useLocale();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");
  const stacks = useMemo(
    () => (filter === "all" ? COGNITION_STACKS : COGNITION_STACKS.filter((s) => s.category === filter)),
    [filter],
  );

  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-600">
        <T k="cog.kicker" />
      </p>
      <h1 className="mt-2 text-[2.4rem] font-medium tracking-tight text-zinc-50">cognition</h1>
      <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-zinc-400">
        <T k="cog.lede" />
      </p>
      <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-zinc-500">
        <T k="cog.lede2" />{" "}
        <Link href="/atlas" className="text-cyan-300 hover:underline">
          <T k="cog.atlas" />
        </Link>
        .
      </p>

      <div className="mt-8 flex flex-wrap gap-2 font-mono text-[11px] text-zinc-500">
        <span className="rounded-full border border-white/10 px-3 py-1">{COGNITION_STACKS.length} rosters</span>
        <span className="rounded-full border border-white/10 px-3 py-1">
          {COGNITION_STACKS.reduce((n, s) => n + s.studies, 0)} cited trails
        </span>
        <Link href="/atlas" className="rounded-full border border-cyan-400/30 px-3 py-1 text-cyan-200 hover:bg-cyan-400/10">
          <T k="cog.atlas" /> →
        </Link>
        <Link
          href="/cognition/builder"
          className="rounded-full border border-white/15 px-3 py-1 text-zinc-300 hover:border-white/30"
        >
          <T k="cog.builder" />
        </Link>
      </div>

      <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] sm:grid-cols-2 lg:grid-cols-4">
        {LENS_IDS.map((n) => (
          <div key={n} className="bg-[#0c0c12] p-4">
            <p className="font-mono text-[10px] text-zinc-600">0{n}</p>
            <h2 className="mt-2 text-[14px] text-zinc-100">{t(`cog.lens.${n}.t`)}</h2>
            <p className="mt-2 text-[12px] leading-relaxed text-zinc-500">{t(`cog.lens.${n}.b`)}</p>
          </div>
        ))}
      </div>

      <div className="mt-14 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600">01</p>
          <h2 className="mt-1 text-[1.15rem] text-zinc-100">
            <T k="cog.rosters" />
          </h2>
        </div>
        <p className="flex gap-4 text-[12px] text-zinc-500">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-[2px] bg-zinc-100" /> <T k="cog.inarchive" />
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-[2px] border border-white/30" /> <T k="cog.missing" />
          </span>
        </p>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {FILTERS.map((f) => {
          const on = filter === f.id;
          const n = f.id === "all" ? COGNITION_STACKS.length : COGNITION_STACKS.filter((s) => s.category === f.id).length;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`rounded-full border px-3 py-1.5 text-[12px] ${
                on
                  ? "border-cyan-400/50 bg-cyan-400/10 text-zinc-50"
                  : "border-white/10 text-zinc-400 hover:border-white/25 hover:text-zinc-200"
              }`}
            >
              {f.id === "all" ? t("cog.filter.all") : <CategoryLabel id={f.id} />}
              <span className="ml-2 font-mono text-[10px] text-zinc-500">{n}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {stacks.map((s) => (
          <StackCard key={s.slug} stack={s} index={COGNITION_STACKS.findIndex((x) => x.slug === s.slug)} />
        ))}
      </div>

      <div className="mt-16">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600">02</p>
        <h2 className="mt-1 text-[1.15rem] text-zinc-100">
          <T k="cog.elsewhere" />
        </h2>
        <RelatedTools exclude="/cognition" limit={8} />
      </div>
    </div>
  );
}
