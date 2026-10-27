"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { COMPOUNDS } from "@/data/compounds";
import { MIX_META, mixExplain, mixMatrix, type MixKind, type MixVerdict } from "@/lib/interactions";
import { RelatedTools } from "@/components/layout/RelatedTools";

const STARTER = [
  ["modafinil", "bromantane"],
  ["noopept", "alpha-gpc"],
  ["testosterone", "anastrozole"],
  ["selank", "semax"],
  ["nac", "tudca"],
];

export function InteractionChecker() {
  const [q, setQ] = useState("");
  const [picked, setPicked] = useState<string[]>([]);

  const suggestions = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return [];
    return COMPOUNDS.filter(
      (c) =>
        !picked.includes(c.slug) &&
        `${c.name} ${c.aliases.join(" ")}`.toLowerCase().includes(s),
    ).slice(0, 8);
  }, [q, picked]);

  const selected = picked
    .map((slug) => COMPOUNDS.find((c) => c.slug === slug))
    .filter(Boolean) as typeof COMPOUNDS;

  const pairs: { a: (typeof COMPOUNDS)[number]; b: (typeof COMPOUNDS)[number]; verdict: MixVerdict }[] = [];
  for (let i = 0; i < selected.length; i++) {
    for (let j = i + 1; j < selected.length; j++) {
      pairs.push({ a: selected[i], b: selected[j], verdict: mixExplain(selected[i], selected[j]) });
    }
  }

  const matrix = selected.length >= 2 ? mixMatrix(selected) : [];

  return (
    <div>
      <div className="mb-8 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-[13px] text-zinc-500">
        Charted from vault pair rules and anecdotal reports. These are not recommendations. Verify everything
        before use. Absence of a cell is not safety.
      </div>
      <h1 className="text-[2rem] font-medium tracking-tight">interaction checker</h1>
      <p className="mt-2 max-w-2xl text-[14px] text-zinc-500">
        Pick 2 to 5 compounds. Every pair is scored, then drawn as a chart — the vault’s own mix map, not a
        scraped clinic poster.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {STARTER.map(([a, b]) => (
          <button
            key={a + b}
            type="button"
            onClick={() => setPicked([a, b])}
            className="rounded-full border border-white/10 px-3 py-1 text-[12px] text-zinc-400 hover:border-white/25 hover:text-zinc-200"
          >
            {COMPOUNDS.find((c) => c.slug === a)?.name} × {COMPOUNDS.find((c) => c.slug === b)?.name}
          </button>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-white/10 bg-[#101018] p-4">
        <div className="flex items-center justify-between text-[12px] text-zinc-500">
          <span>Compounds</span>
          <span>{picked.length}/5</span>
        </div>
        <div className="mt-2 flex flex-wrap gap-2">
          {selected.map((c) => (
            <button
              key={c.slug}
              type="button"
              onClick={() => setPicked((p) => p.filter((x) => x !== c.slug))}
              className="rounded-full bg-white/10 px-3 py-1 text-[13px] text-zinc-100"
            >
              {c.name} ×
            </button>
          ))}
        </div>
        {picked.length < 5 ? (
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search compounds"
            className="mt-3 w-full bg-transparent text-[14px] outline-none placeholder:text-zinc-600"
          />
        ) : null}
        {suggestions.length ? (
          <ul className="mt-2 border-t border-white/5 pt-2">
            {suggestions.map((c) => (
              <li key={c.slug}>
                <button
                  type="button"
                  className="w-full px-1 py-1.5 text-left text-[13px] text-zinc-300 hover:text-white"
                  onClick={() => {
                    setPicked((p) => [...p, c.slug]);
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

      {selected.length < 2 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-white/15 py-10 text-center text-[14px] text-zinc-500">
          Pick at least 2 compounds to see how they mix.
        </div>
      ) : (
        <>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[420px] border-separate border-spacing-1 text-[12px]">
              <thead>
                <tr>
                  <th className="w-28" />
                  {selected.map((c) => (
                    <th key={c.slug} className="px-1 pb-2 font-normal text-zinc-400">
                      {c.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {selected.map((row, i) => (
                  <tr key={row.slug}>
                    <th className="pr-2 text-left font-normal text-zinc-400">{row.name}</th>
                    {selected.map((col, j) => {
                      if (i === j) {
                        return (
                          <td key={col.slug}>
                            <div className="h-10 rounded-lg bg-white/5" />
                          </td>
                        );
                      }
                      const kind = matrix[i][j]!;
                      return (
                        <td key={col.slug} title={`${row.name} × ${col.name}: ${MIX_META[kind].label}`}>
                          <div className={`flex h-10 items-center justify-center rounded-lg ${MIX_META[kind].cell}`}>
                            <span className="sr-only">{MIX_META[kind].label}</span>
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="mt-6 space-y-2">
            {pairs.map((p) => (
              <li
                key={p.a.slug + p.b.slug}
                className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-white/10 bg-[#101018] px-4 py-3"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-[14px] text-zinc-200">
                    <Link href={`/database/${p.a.slug}`} className="hover:text-cyan-300">
                      {p.a.name}
                    </Link>
                    <span className="text-zinc-600"> × </span>
                    <Link href={`/database/${p.b.slug}`} className="hover:text-cyan-300">
                      {p.b.name}
                    </Link>
                  </p>
                  <p className="mt-1 text-[12px] leading-relaxed text-zinc-500">{p.verdict.why}</p>
                  <p className="mt-1 font-mono text-[9px] uppercase tracking-widest text-zinc-700">{p.verdict.rule}</p>
                </div>
                <span className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] ${MIX_META[p.verdict.kind].tone}`}>
                  {MIX_META[p.verdict.kind].label}
                </span>
              </li>
            ))}
          </ul>
        </>
      )}

      <h2 className="mt-12 text-[16px] text-zinc-100">How to read results</h2>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {(Object.keys(MIX_META) as MixKind[]).map((k) => (
          <div key={k} className="flex gap-3 rounded-2xl border border-white/10 p-3">
            <span className={`self-start rounded-full px-2 py-1 text-[11px] ${MIX_META[k].tone}`}>
              {MIX_META[k].label}
            </span>
            <p className="text-[13px] text-zinc-500">{MIX_META[k].hint}</p>
          </div>
        ))}
      </div>
      <p className="mt-4 text-[12px] text-zinc-600">
        Blanket comments such as “all can be mixed” or “don’t mix any” are not included in the chart. Cognition
        rosters that use a pair still do not make the pair a protocol — open the{" "}
        <Link href="/cognition" className="text-cyan-300">
          cognition hub
        </Link>
        .
      </p>
      <RelatedTools exclude="/interaction-checker" limit={6} />
    </div>
  );
}
