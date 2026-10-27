"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { buildAnalyses, type MetricCard } from "@/lib/analyses";

const BAR: Record<MetricCard["id"], string> = {
  kcal: "bg-zinc-200",
  protein: "bg-sky-400",
  carbs: "bg-amber-400",
  fat: "bg-rose-400",
  volume: "bg-emerald-400",
  sessions: "bg-violet-400",
};

export function AnalysesBoard() {
  const [cards, setCards] = useState<MetricCard[] | null>(null);

  useEffect(() => {
    const load = () => setCards(buildAnalyses());
    load();
    window.addEventListener("nv-food-day", load);
    window.addEventListener("nv-workout", load);
    window.addEventListener("storage", load);
    return () => {
      window.removeEventListener("nv-food-day", load);
      window.removeEventListener("nv-workout", load);
      window.removeEventListener("storage", load);
    };
  }, []);

  if (!cards) return <p className="mt-8 text-[13px] text-zinc-600">Lecture des logs locaux…</p>;

  return (
    <div className="mt-8">
      <p className="text-[13px] text-zinc-500">
        14 derniers jours. Chaque carte lit sa propre métrique — jamais un report des calories sur le reste.
      </p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {cards.map((card) => (
          <article key={card.id} className="rounded-3xl border border-white/10 bg-[#101018] p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">{card.title}</p>
            {card.empty ? (
              <div className="mt-4">
                <p className="text-[15px] text-zinc-400">Rien à afficher.</p>
                <p className="mt-2 text-[13px] leading-relaxed text-zinc-600">{card.emptyCopy}</p>
                <Link href={card.href} className="mt-3 inline-block text-[12px] text-amber-400/90 hover:text-amber-300">
                  Ouvrir →
                </Link>
              </div>
            ) : (
              <>
                <p className="mt-3 text-[1.75rem] font-medium tabular-nums tracking-tight text-zinc-50">
                  {Math.round(card.total).toLocaleString("fr-FR")}
                  <span className="ml-2 text-[12px] font-normal uppercase tracking-widest text-zinc-500">{card.unit}</span>
                </p>
                <p className="mt-1 text-[12px] text-zinc-500">{card.hint}</p>
                <Spark series={card.series} bar={BAR[card.id]} />
              </>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}

function Spark({ series, bar }: { series: MetricCard["series"]; bar: string }) {
  const max = Math.max(...series.map((p) => p.value), 1);
  return (
    <div className="mt-5 flex h-16 items-end gap-1" aria-hidden>
      {series.map((p) => (
        <div key={p.date} className="flex h-full min-w-0 flex-1 items-end">
          <div
            className={`w-full rounded-sm ${bar}`}
            style={{ height: `${Math.max(6, (p.value / max) * 100)}%`, opacity: p.value ? 1 : 0.18 }}
            title={`${p.date}: ${p.value}`}
          />
        </div>
      ))}
    </div>
  );
}
