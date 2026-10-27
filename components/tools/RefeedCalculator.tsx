"use client";

import { useEffect, useMemo, useState } from "react";
import {
  FREE_REFEED_LIMIT,
  macrosForTier,
  planRefeed,
  readLastPlan,
  readRefeedUsage,
  remainingRefeeds,
  writeLastPlan,
  writeRefeedUsage,
  type RefeedPlan,
} from "@/lib/refeed";
import { ProHistoryNudge, ProLimitBanner, ProLimitModal } from "@/components/pro/ProLimitModal";
import { ApplyRefeed } from "@/components/tools/ApplyRefeed";

export function RefeedCalculator() {
  const [tdee, setTdee] = useState(2400);
  const [weightKg, setWeightKg] = useState(80);
  const [proteinG, setProteinG] = useState(180);
  const [used, setUsed] = useState(0);
  const [plan, setPlan] = useState<RefeedPlan | null>(null);
  const [modal, setModal] = useState(false);
  const remaining = Math.max(0, FREE_REFEED_LIMIT - used);

  useEffect(() => {
    setUsed(readRefeedUsage().used);
    const last = readLastPlan();
    if (last) {
      setPlan(last);
      setTdee(last.tdee);
      setWeightKg(last.weightKg);
      setProteinG(last.proteinG);
    }
  }, []);

  const preview = useMemo(
    () => macrosForTier({ tdee, proteinG, weightKg }, "modere"),
    [tdee, proteinG, weightKg],
  );

  function calculate() {
    const usage = readRefeedUsage();
    if (remainingRefeeds(usage) <= 0) {
      setUsed(FREE_REFEED_LIMIT);
      setModal(true);
      return;
    }
    const next = { week: usage.week, used: usage.used + 1 };
    writeRefeedUsage(next);
    setUsed(next.used);
    const result = planRefeed({ tdee, proteinG, weightKg }, "modere");
    writeLastPlan(result);
    setPlan(result);
  }

  return (
    <div>
      <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-600">Metabolic tool</p>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[2rem] font-medium tracking-tight">refeed calculator</h1>
          <p className="mt-2 max-w-xl text-[14px] text-zinc-500">
            Un jour un peu plus haut, glucides d’abord. Tu calcules, tu choisis le palier, tu l’envoies au Food Tracker.
          </p>
        </div>
        <p className="rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 font-mono text-[11px] text-amber-200">
          {remaining}/{FREE_REFEED_LIMIT} restants
        </p>
      </div>

      <div className="mt-6">
        <ProLimitBanner remaining={remaining} />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_1.15fr]">
        <div className="rounded-3xl border border-white/10 bg-[#101018] p-5">
          <Field label="Dépense (TDEE)" unit="kcal" value={tdee} onChange={setTdee} />
          <Field label="Poids" unit="kg" value={weightKg} onChange={setWeightKg} />
          <Field label="Protéines du jour" unit="g" value={proteinG} onChange={setProteinG} />
          <button
            type="button"
            onClick={calculate}
            className="mt-6 w-full rounded-2xl bg-zinc-100 px-5 py-3.5 text-[15px] font-semibold text-zinc-950 hover:bg-white"
          >
            Calculer le refeed
          </button>
        </div>

        <div className="rounded-3xl border border-white/10 bg-[#101018] p-5">
          {plan ? (
            <>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber-400">Jour refeed</p>
              <p className="mt-2 text-5xl font-medium tabular-nums tracking-tight text-zinc-50">
                {plan.kcal}
                <span className="ml-2 text-[13px] font-normal uppercase tracking-widest text-zinc-500">kcal</span>
              </p>
              <p className="mt-1 text-[13px] text-zinc-500">
                Base modérée +{plan.surplus} kcal vs TDEE. Ajuste le palier avant d’envoyer au tracker.
              </p>
              <dl className="mt-6 grid grid-cols-3 gap-3 text-center">
                <Macro k="Prot" v={plan.protein} />
                <Macro k="Glucides" v={plan.carbs} />
                <Macro k="Lipides" v={plan.fat} />
              </dl>
              <ApplyRefeed plan={plan} />
              <ProHistoryNudge />
            </>
          ) : (
            <>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600">Aperçu</p>
              <p className="mt-2 text-[14px] text-zinc-500">
                Autour de {preview.kcal} kcal, {preview.carbs} g de glucides en palier modéré. Le calcul fige le jour — puis tu
                appliques.
              </p>
            </>
          )}
        </div>
      </div>

      <ProLimitModal open={modal} onClose={() => setModal(false)} />
    </div>
  );
}

function Field({
  label,
  unit,
  value,
  onChange,
}: {
  label: string;
  unit: string;
  value: number;
  onChange: (n: number) => void;
}) {
  return (
    <label className="mt-4 block first:mt-0">
      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">{label}</span>
      <span className="mt-1 flex items-end gap-2 border-b border-white/10 focus-within:border-amber-400/60">
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(Number(e.target.value) || 0)}
          className="w-full bg-transparent text-3xl tabular-nums text-zinc-50 outline-none"
        />
        <span className="mb-1 text-[12px] text-zinc-500">{unit}</span>
      </span>
    </label>
  );
}

function Macro({ k, v }: { k: string; v: number }) {
  return (
    <div className="rounded-2xl bg-white/[0.04] py-3">
      <p className="font-mono text-[9px] uppercase tracking-widest text-zinc-500">{k}</p>
      <p className="mt-1 text-xl tabular-nums text-zinc-100">{v}g</p>
    </div>
  );
}
