"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { applyRefeedToToday, readFoodDay } from "@/lib/food-tracker";
import {
  FREE_REFEED_LIMIT,
  REFEED_TIERS,
  macrosForTier,
  remainingRefeeds,
  readRefeedUsage,
  type RefeedPlan,
  type RefeedTierId,
} from "@/lib/refeed";
import { ProLimitModal } from "@/components/pro/ProLimitModal";

export function ApplyRefeed({ plan }: { plan: RefeedPlan }) {
  const [tier, setTier] = useState<RefeedTierId>("modere");
  const [applied, setApplied] = useState<null | { tier: RefeedTierId; kcal: number; protein: number; carbs: number; fat: number }>(null);
  const [upsell, setUpsell] = useState(false);

  const macros = useMemo(
    () => macrosForTier({ tdee: plan.tdee, proteinG: plan.proteinG, weightKg: plan.weightKg }, tier),
    [plan, tier],
  );

  function apply() {
    const left = remainingRefeeds(readRefeedUsage());
    const today = readFoodDay();
    const already = today.refeed != null;

    if (left <= 0 && already) {
      setUpsell(true);
      return;
    }

    applyRefeedToToday(macros, REFEED_TIERS[tier]);
    setApplied({ tier, ...macros });
  }

  return (
    <div className="mt-8 rounded-2xl border border-amber-400/25 bg-gradient-to-b from-amber-400/10 to-transparent p-4 sm:p-5">
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber-300">Food tracker</p>
      <p className="mt-1 text-[16px] font-medium tracking-tight text-zinc-50">Appliquer ce refeed à aujourd’hui</p>
      <p className="mt-1 text-[13px] leading-relaxed text-zinc-500">
        Choisis l’amplitude. Tes cibles du jour — kcal, prot, glucides, lipides — suivent.
      </p>

      <div className="mt-4 grid gap-2 sm:grid-cols-3">
        {(Object.values(REFEED_TIERS) as (typeof REFEED_TIERS)[RefeedTierId][]).map((t) => {
          const m = macrosForTier({ tdee: plan.tdee, proteinG: plan.proteinG, weightKg: plan.weightKg }, t.id);
          const on = tier === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setTier(t.id);
                setApplied(null);
              }}
              className={`rounded-2xl border px-3 py-3 text-left transition ${
                on
                  ? "border-amber-400 bg-amber-400/15 text-zinc-50"
                  : "border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/20"
              }`}
            >
              <span className="block text-[13px] font-medium">{t.label}</span>
              <span className="mt-0.5 block text-[11px] opacity-80">{t.hint}</span>
              <span className="mt-2 block text-[15px] tabular-nums text-zinc-100">{m.kcal} kcal</span>
            </button>
          );
        })}
      </div>

      <dl className="mt-4 grid grid-cols-4 gap-2 text-center text-[11px] text-zinc-500">
        <span>
          <b className="block text-[14px] font-medium tabular-nums text-zinc-100">{macros.kcal}</b>
          kcal
        </span>
        <span>
          <b className="block text-[14px] font-medium tabular-nums text-zinc-100">{macros.protein}g</b>
          prot
        </span>
        <span>
          <b className="block text-[14px] font-medium tabular-nums text-zinc-100">{macros.carbs}g</b>
          glucides
        </span>
        <span>
          <b className="block text-[14px] font-medium tabular-nums text-zinc-100">{macros.fat}g</b>
          lipides
        </span>
      </dl>

      {applied ? (
        <div className="mt-5 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-4">
          <p className="text-[15px] font-medium text-emerald-100">C’est appliqué.</p>
          <p className="mt-1 text-[13px] leading-relaxed text-emerald-100/80">
            Aujourd’hui suit le palier {REFEED_TIERS[applied.tier].label} · {applied.kcal} kcal, {applied.protein}g /{" "}
            {applied.carbs}g / {applied.fat}g.
          </p>
          <Link
            href="/food-tracker"
            className="mt-3 inline-flex rounded-full bg-emerald-300 px-4 py-2 text-[12px] font-semibold text-zinc-950 hover:bg-emerald-200"
          >
            Ouvrir le Food Tracker
          </Link>
        </div>
      ) : (
        <button
          type="button"
          onClick={apply}
          className="mt-5 flex w-full items-center justify-center rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 px-5 py-4 text-[16px] font-semibold tracking-tight text-zinc-950 shadow-[0_0_36px_rgba(245,158,11,0.32)] hover:from-amber-200 hover:to-amber-400"
        >
          Appliquer ce refeed à aujourd’hui
        </button>
      )}

      <ProLimitModal
        open={upsell}
        onClose={() => setUpsell(false)}
        title="Ce jour est déjà posé."
        body={`Tes ${FREE_REFEED_LIMIT} calculs Free sont utilisés. Passe Pro pour changer de palier, réappliquer, et garder l’historique.`}
      />
    </div>
  );
}
