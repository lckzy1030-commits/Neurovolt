"use client";

import { useEffect, useState } from "react";
import { GoProLink } from "@/components/pro/GoProLink";
import { FREE_REFEED_LIMIT, readRefeedUsage, remainingRefeeds } from "@/lib/refeed";
import { PRO_PRICE_LABEL } from "@/lib/billing";
import { readPlan, type PlanTier } from "@/lib/plan";

export function AbonnementCard() {
  const [left, setLeft] = useState(FREE_REFEED_LIMIT);
  const [plan, setPlan] = useState<PlanTier>("free");

  useEffect(() => {
    const load = () => {
      setLeft(remainingRefeeds(readRefeedUsage()));
      setPlan(readPlan());
    };
    load();
    window.addEventListener("nv-plan", load);
    window.addEventListener("storage", load);
    return () => {
      window.removeEventListener("nv-plan", load);
      window.removeEventListener("storage", load);
    };
  }, []);

  const pro = plan === "pro";

  return (
    <section className="mt-8 rounded-3xl border border-white/10 bg-[#101018] p-6">
      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">Abonnement</p>
      <div className="mt-3 flex items-baseline justify-between gap-3">
        <h2 className="text-[1.35rem] font-medium tracking-tight text-zinc-50">{pro ? "Plan Pro" : "Plan Free"}</h2>
        <p className={`font-mono text-[11px] ${pro ? "text-amber-300" : "text-zinc-400"}`}>
          {pro ? "Illimité" : `${left}/${FREE_REFEED_LIMIT} refeeds`}
        </p>
      </div>
      {pro ? (
        <p className="mt-2 text-[13px] leading-relaxed text-zinc-500">
          Refeed sans plafond, analyses sur tes vrais logs, mascotte qui réagit aux PR. {PRO_PRICE_LABEL}/mois.
        </p>
      ) : (
        <>
          <p className="mt-2 text-[13px] leading-relaxed text-zinc-500">
            Deux refeeds par semaine, stats de base, mascotte statique. Pro ({PRO_PRICE_LABEL}/mois) enlève le plafond.
          </p>
          <GoProLink className="mt-5">Passer Pro</GoProLink>
          <GoProLink variant="nudge" className="mt-3 block text-center">
            Voir Free vs Pro → /pricing
          </GoProLink>
        </>
      )}
    </section>
  );
}
