"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { COMPOUNDS, getCompound } from "@/data/compounds";
import { MIX_META, mixExplain } from "@/lib/interactions";
import { esterForCompound, esterLevelCurve } from "@/lib/frontload";
import { SYSTEM_LABEL } from "@/lib/types";
import { RelatedTools } from "@/components/layout/RelatedTools";

function Picker({
  label,
  value,
  exclude,
  onPick,
}: {
  label: string;
  value: string;
  exclude: string;
  onPick: (slug: string) => void;
}) {
  const [q, setQ] = useState("");
  const hits = useMemo(() => {
    const s = q.trim().toLowerCase();
    return COMPOUNDS.filter(
      (c) =>
        c.slug !== exclude &&
        (!s || `${c.name} ${c.aliases.join(" ")} ${c.slug}`.toLowerCase().includes(s)),
    ).slice(0, 8);
  }, [q, exclude]);
  const current = getCompound(value);

  return (
    <div className="rounded-2xl border border-white/10 bg-[#101018] p-4">
      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">{label}</p>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={current?.name ?? "search"}
        className="mt-3 w-full border-b border-white/10 bg-transparent pb-2 text-[14px] text-zinc-100 outline-none placeholder:text-zinc-600"
      />
      <ul className="mt-2 max-h-40 overflow-y-auto">
        {hits.map((c) => (
          <li key={c.slug}>
            <button
              type="button"
              onClick={() => {
                onPick(c.slug);
                setQ("");
              }}
              className={`w-full px-1 py-1.5 text-left text-[13px] ${
                c.slug === value ? "text-cyan-200" : "text-zinc-400 hover:text-zinc-100"
              }`}
            >
              {c.name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Column({ slug }: { slug: string }) {
  const c = getCompound(slug);
  if (!c) return <p className="text-zinc-600">Pick a fiche.</p>;
  return (
    <div>
      <Link href={`/database/${c.slug}`} className="text-[1.35rem] text-zinc-50 hover:text-cyan-200">
        {c.name}
      </Link>
      <p className="mt-2 text-[13px] leading-relaxed text-zinc-500">{c.summary}</p>
      <dl className="mt-4 space-y-2 text-[13px]">
        <Row k="Half-life" v={c.halfLife} />
        <Row k="Routes" v={c.routes.join(", ")} />
        <Row k="Status" v={c.status} />
        <Row k="Systems" v={c.systems.map((s) => SYSTEM_LABEL[s]).join(" · ")} />
        <Row k="Receptors" v={c.receptors.map((r) => r.name).join(" · ") || "—"} />
      </dl>
      <p className="mt-4 text-[13px] leading-relaxed text-zinc-400">{c.mechanism}</p>
      <ul className="mt-4 list-disc space-y-1 pl-5 text-[12px] text-zinc-500">
        {c.effects.slice(0, 4).map((e) => (
          <li key={e.name}>
            {e.name} <span className="text-zinc-600">E{e.evidence}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function PkOverlay({ a, b, nameA, nameB }: { a: string; b: string; nameA: string; nameB: string }) {
  const ea = esterForCompound(a);
  const eb = esterForCompound(b);
  if (!ea && !eb) return null;
  const weeks = 8;
  const series = [
    ea ? { name: nameA, color: "#67e8f9", points: esterLevelCurve({ halfLifeDays: ea.halfLifeDays, dose: ea.defaultMg, intervalDays: ea.defaultInterval, weeks }) } : null,
    eb ? { name: nameB, color: "#a78bfa", points: esterLevelCurve({ halfLifeDays: eb.halfLifeDays, dose: eb.defaultMg, intervalDays: eb.defaultInterval, weeks }) } : null,
  ].filter(Boolean) as { name: string; color: string; points: number[] }[];
  const globalMax = Math.max(...series.flatMap((s) => s.points), 1);
  const w = 640;
  const h = 180;
  const n = series[0].points.length;

  return (
    <div className="mt-6 rounded-2xl border border-white/10 bg-[#101018] p-4">
      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">PK overlay · first-order decay</p>
      <p className="mt-1 text-[12px] text-zinc-500">
        Same math as the cycle plotter. Default clinic-shaped interval and mg — not your protocol.
      </p>
      <svg viewBox={`0 0 ${w} ${h}`} className="mt-4 w-full">
        {series.map((s) => {
          const d = s.points
            .map((y, i) => {
              const x = (i / (n - 1)) * (w - 40) + 20;
              const yy = h - 20 - (y / globalMax) * (h - 36);
              return `${i === 0 ? "M" : "L"}${x} ${yy}`;
            })
            .join(" ");
          return <path key={s.name} d={d} fill="none" stroke={s.color} strokeWidth="2" />;
        })}
      </svg>
      <div className="mt-2 flex flex-wrap gap-4 text-[12px] text-zinc-400">
        {series.map((s) => (
          <span key={s.name} className="inline-flex items-center gap-2">
            <span className="h-1.5 w-4 rounded-full" style={{ background: s.color }} />
            {s.name}
          </span>
        ))}
        <span className="text-zinc-600">{weeks} weeks</span>
      </div>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-3 border-b border-white/5 py-1">
      <dt className="font-mono text-[10px] uppercase tracking-widest text-zinc-600">{k}</dt>
      <dd className="text-right text-zinc-300">{v}</dd>
    </div>
  );
}

export function CompareBoard({ initialA, initialB }: { initialA?: string; initialB?: string }) {
  const router = useRouter();
  const [a, setA] = useState(initialA && getCompound(initialA) ? initialA : "testosterone-enanthate");
  const [b, setB] = useState(initialB && getCompound(initialB) ? initialB : "testosterone-cypionate");

  const left = getCompound(a);
  const right = getCompound(b);
  const mix = left && right ? mixExplain(left, right) : null;

  const commit = (nextA: string, nextB: string) => {
    setA(nextA);
    setB(nextB);
    router.replace(`/compare?a=${nextA}&b=${nextB}`, { scroll: false });
  };

  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-600">two fiches</p>
      <h1 className="mt-2 text-[2.4rem] font-medium tracking-tight text-zinc-50">compare</h1>
      <p className="mt-3 max-w-2xl text-[14px] text-zinc-500">
        Same vault, two molecules. Mechanism, PK, receptors, and the mix rule the checker would fire. Educational — not
        a stack to copy.
      </p>

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        <Picker label="A" value={a} exclude={b} onPick={(slug) => commit(slug, b)} />
        <Picker label="B" value={b} exclude={a} onPick={(slug) => commit(a, slug)} />
      </div>

      {mix ? (
        <div className={`mt-6 rounded-2xl px-4 py-3 text-[13px] ${MIX_META[mix.kind].tone}`}>
          <p className="font-medium">
            Mix rule: {MIX_META[mix.kind].label}
          </p>
          <p className="mt-1 opacity-90">{mix.why}</p>
        </div>
      ) : null}

      {left && right ? <PkOverlay a={left.slug} b={right.slug} nameA={left.name} nameB={right.name} /> : null}

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <Column slug={a} />
        <Column slug={b} />
      </div>

      <div className="mt-10">
        <RelatedTools exclude="/database" limit={4} />
      </div>
    </div>
  );
}
