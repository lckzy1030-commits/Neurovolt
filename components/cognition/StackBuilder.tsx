"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { COMPOUNDS } from "@/data/compounds";
import { COGNITION_STACKS } from "@/data/cognition";
import { MIX_META, mixExplain, type MixKind } from "@/lib/interactions";
import { RelatedTools } from "@/components/layout/RelatedTools";
import { STACK_COPY_FR } from "@/data/cognition/copy-fr";
import { useLocale } from "@/components/i18n/LocaleRoot";

const JOBS = [
  { id: "focus", label: "deadline / focus", seed: ["modafinil", "alpha-gpc", "l-tyrosine"] },
  { id: "memory", label: "study / encode", seed: ["noopept", "piracetam", "citicoline", "lions-mane"] },
  { id: "mood", label: "quiet / sleep", seed: ["selank", "nac", "trazodone"] },
  { id: "recovery", label: "androgen cover", seed: ["nac", "tudca", "telmisartan"] },
] as const;

function parsePicks(raw: string | null) {
  if (!raw) return ["modafinil", "alpha-gpc"];
  const slugs = raw
    .split(",")
    .map((s) => s.trim())
    .filter((s) => COMPOUNDS.some((c) => c.slug === s))
    .slice(0, 8);
  return slugs.length ? slugs : ["modafinil", "alpha-gpc"];
}

function jaccard(a: string[], b: string[]) {
  const A = new Set(a);
  const B = new Set(b);
  let inter = 0;
  for (const x of A) if (B.has(x)) inter++;
  const union = A.size + B.size - inter;
  return union === 0 ? 0 : inter / union;
}

export function StackBuilder() {
  const router = useRouter();
  const params = useSearchParams();
  const { locale } = useLocale();
  const [q, setQ] = useState("");
  const [picked, setPickedState] = useState<string[]>(() => parsePicks(params.get("p")));

  const commit = (next: string[]) => {
    setPickedState(next);
    const qs = next.join(",");
    router.replace(qs ? `/cognition/builder?p=${encodeURIComponent(qs)}` : "/cognition/builder", { scroll: false });
  };

  const suggestions = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return [];
    return COMPOUNDS.filter(
      (c) => !picked.includes(c.slug) && `${c.name} ${c.aliases.join(" ")}`.toLowerCase().includes(s),
    ).slice(0, 8);
  }, [q, picked]);

  const selected = picked.map((slug) => COMPOUNDS.find((c) => c.slug === slug)).filter(Boolean) as typeof COMPOUNDS;

  const pairs: { a: string; b: string; kind: MixKind; why: string }[] = [];
  for (let i = 0; i < selected.length; i++) {
    for (let j = i + 1; j < selected.length; j++) {
      const v = mixExplain(selected[i], selected[j]);
      pairs.push({ a: selected[i].name, b: selected[j].name, kind: v.kind, why: v.why });
    }
  }

  const clashes = pairs.filter((p) => p.kind === "dont-known" || p.kind === "dont-anecdotal");
  const scores = COGNITION_STACKS.map((s) => {
    const members = s.members.map((m) => m.slug);
    return {
      stack: s,
      score: jaccard(picked, members),
      overlap: s.members.filter((m) => picked.includes(m.slug)).length,
    };
  })
    .filter((x) => x.overlap > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      /* ignore */
    }
  };

  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-600">job map sandbox</p>
      <h1 className="mt-2 text-[2.4rem] font-medium tracking-tight text-zinc-50">stack builder</h1>
      <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-zinc-500">
        Pick 2 to 8 vault compounds. Every pair is scored with the same mix rules as the interaction checker. The URL
        saves the roster; Jaccard overlap scores it against the fixed cognition cards. Not a protocol generator.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {JOBS.map((job) => (
          <button
            key={job.id}
            type="button"
            onClick={() => commit(job.seed.filter((slug) => COMPOUNDS.some((c) => c.slug === slug)))}
            className="rounded-full border border-white/10 px-3 py-1 text-[12px] text-zinc-400 hover:border-white/25 hover:text-zinc-200"
          >
            {job.label}
          </button>
        ))}
        <button
          type="button"
          onClick={copyLink}
          className="rounded-full border border-white/10 px-3 py-1 text-[12px] text-zinc-400 hover:border-white/25 hover:text-zinc-200"
        >
          copy URL
        </button>
        <Link
          href="/cognition"
          className="rounded-full border border-cyan-400/30 px-3 py-1 text-[12px] text-cyan-200 hover:bg-cyan-400/10"
        >
          fixed rosters →
        </Link>
      </div>

      <div className="mt-8 rounded-2xl border border-white/10 bg-[#101018] p-4">
        <div className="flex items-center justify-between text-[12px] text-zinc-500">
          <span>Pieces</span>
          <span>{picked.length}/8</span>
        </div>
        <div className="mt-2 flex flex-wrap gap-2">
          {selected.map((c) => (
            <button
              key={c.slug}
              type="button"
              onClick={() => commit(picked.filter((x) => x !== c.slug))}
              className="rounded-full bg-white/10 px-3 py-1 text-[13px] text-zinc-100"
            >
              {c.name} ×
            </button>
          ))}
        </div>
        {picked.length < 8 ? (
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="add a vault compound"
            className="mt-3 w-full bg-transparent text-[14px] outline-none placeholder:text-zinc-600"
          />
        ) : null}
        {suggestions.length ? (
          <ul className="mt-2">
            {suggestions.map((c) => (
              <li key={c.slug}>
                <button
                  type="button"
                  className="w-full px-1 py-1 text-left text-[13px] text-zinc-400 hover:text-zinc-100"
                  onClick={() => {
                    commit([...picked, c.slug]);
                    setQ("");
                  }}
                >
                  {c.name}
                </button>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      {scores.length ? (
        <div className="mt-6 rounded-2xl border border-white/10 bg-[#101018] p-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">score vs fixed rosters</p>
          <ul className="mt-3 space-y-2">
            {scores.map((s) => {
              const label =
                locale === "fr" && STACK_COPY_FR[s.stack.slug] ? STACK_COPY_FR[s.stack.slug].name : s.stack.name;
              return (
                <li key={s.stack.slug} className="flex items-center justify-between gap-3 text-[13px]">
                  <Link href={`/cognition/${s.stack.slug}`} className="text-cyan-300 hover:underline">
                    {label}
                  </Link>
                  <span className="tabular-nums text-zinc-400">
                    {Math.round(s.score * 100)}% · {s.overlap} shared
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}

      {clashes.length ? (
        <div className="mt-6 rounded-2xl border border-amber-400/30 bg-amber-400/5 p-4 text-[13px] text-amber-100">
          {clashes.length} pair{clashes.length > 1 ? "s" : ""} the vault would not treat as casual:{" "}
          {clashes.map((p) => `${p.a} × ${p.b}`).join(" · ")}
        </div>
      ) : null}

      {pairs.length ? (
        <ul className="mt-6 space-y-2">
          {pairs.map((p) => (
            <li key={p.a + p.b} className="rounded-xl border border-white/5 px-3 py-2">
              <div className="flex items-center justify-between gap-3 text-[13px]">
                <span className="text-zinc-300">
                  {p.a} × {p.b}
                </span>
                <span className={`rounded-full px-2 py-0.5 font-mono text-[10px] uppercase ${MIX_META[p.kind].tone}`}>
                  {MIX_META[p.kind].label}
                </span>
              </div>
              <p className="mt-1 text-[12px] text-zinc-500">{p.why}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-6 text-[13px] text-zinc-600">Add at least two compounds.</p>
      )}

      <div className="mt-10">
        <RelatedTools exclude="/cognition" limit={4} />
      </div>
    </div>
  );
}
