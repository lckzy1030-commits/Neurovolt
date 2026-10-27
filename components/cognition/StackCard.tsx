"use client";

import Link from "next/link";
import { archiveTally, memberInArchive, type CognitionStack } from "@/data/cognition";
import { CategoryLabel, StackDek, StackName } from "@/components/cognition/StackLocale";
import { useLocale } from "@/components/i18n/LocaleRoot";

export function StackCard({ stack, index }: { stack: CognitionStack; index: number }) {
  const { locale } = useLocale();
  const { total, inArchive } = archiveTally(stack);
  const n = String(index + 1).padStart(2, "0");
  const fr = locale === "fr";

  return (
    <article className="flex flex-col rounded-2xl border border-white/[0.07] bg-[#101018]/90 p-5">
      <div className="flex items-start justify-between gap-3">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">
          {n} <CategoryLabel id={stack.category} />
        </p>
        <span className="rounded border border-white/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
          {stack.studies} {fr ? "études" : "studies"}
        </span>
      </div>
      <h2 className="mt-3 text-[1.25rem] font-medium tracking-tight text-zinc-50">
        <StackName slug={stack.slug} name={stack.name} />
      </h2>
      <p className="mt-2 flex-1 text-[13px] leading-relaxed text-zinc-500">
        <StackDek slug={stack.slug} dek={stack.dek} />
      </p>
      <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
        <span className="flex max-w-[55%] flex-wrap gap-1" title="Filled = in the vault">
          {stack.members.map((m) => (
            <span
              key={m.slug}
              className={`h-2.5 w-2.5 rounded-[2px] ${memberInArchive(m.slug) ? "bg-zinc-100" : "border border-white/25"}`}
            />
          ))}
        </span>
        <span className="text-[12px] text-zinc-500">
          {total} {fr ? "composés" : "compounds"}
          <span className="ml-2 text-zinc-600">
            {inArchive} {fr ? "dans l’archive" : "in our archive"}
          </span>
        </span>
      </div>
      <Link
        href={`/cognition/${stack.slug}`}
        className="mt-4 text-[13px] text-cyan-300/90 hover:text-cyan-200"
      >
        {fr ? "ouvrir ce roster →" : "open this stack →"}
      </Link>
    </article>
  );
}
