"use client";

import { useEffect, type ReactNode } from "react";
import { PasserProButton } from "@/components/pricing/PasserProButton";
import { PRO_PRICE_LABEL } from "@/lib/billing";
import { writePlan } from "@/lib/plan";

const FREE = [
  { ok: true, label: "Archive, atlas et calculateurs" },
  { ok: false, label: "2 refeeds / semaine" },
  { ok: false, label: "Score du jour, sans historique" },
  { ok: false, label: "Macros à ajuster à la main" },
  { ok: false, label: "Stats de base" },
  { ok: false, label: "Mascotte présente, sans réactions PR" },
];

const PRO = [
  { ok: true, label: "Refeed illimité" },
  { ok: true, label: "Score métabolique + historique température" },
  { ok: true, label: "Application du refeed aux macros du jour" },
  { ok: true, label: "Analytics avancées" },
  { ok: true, label: "Mascotte + réactions PR" },
];

export function PricingView({ checkout }: { checkout?: string }) {
  useEffect(() => {
    if (checkout === "success") writePlan("pro");
  }, [checkout]);

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[28rem] bg-[radial-gradient(ellipse_at_top,rgba(245,158,11,0.16),transparent_58%)]" />

      <div className="relative mx-auto max-w-[1080px] px-5 pb-28 pt-10 sm:pt-16">
        {checkout === "success" ? (
          <p className="mb-6 rounded-xl border border-emerald-400/25 bg-emerald-500/10 px-4 py-3 text-[13px] text-emerald-100">
            Paiement reçu. Ton compte Pro s’active dès le retour Stripe.
          </p>
        ) : null}
        {checkout === "cancel" ? (
          <p className="mb-6 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-[13px] text-zinc-300">
            Paiement annulé. Rien n’a été débité — tu peux reprendre quand tu veux.
          </p>
        ) : null}

        <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-amber-400/90">NeuroVault Pro</p>
        <h1 className="mt-3 max-w-xl text-[2.35rem] font-medium leading-[1.05] tracking-tight text-zinc-50 sm:text-[3.15rem]">
          Passe Pro.
          <span className="block text-zinc-400">Optimise pour de vrai.</span>
        </h1>
        <p className="mt-4 max-w-lg text-[16px] leading-relaxed text-zinc-400">
          Le vault reste lisible en free. Pro débloque la boucle complète : refeed, score, macros du jour, analytics, et une
          mascotte qui réagit quand tu casses un PR.
        </p>

        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          <PlanCard
            name="Free"
            price="0€"
            period="pour explorer"
            tone="muted"
            items={FREE}
            footer={<p className="text-[13px] text-zinc-500">Déjà inclus. Suffisant pour lire — pas pour piloter.</p>}
          />
          <PlanCard
            name="Pro"
            price={PRO_PRICE_LABEL}
            period="/ mois"
            tone="pro"
            badge="Le vrai outil"
            items={PRO}
            footer={
              <>
                <PasserProButton />
                <p className="mt-3 text-center text-[12px] leading-relaxed text-zinc-500">
                  Annulable en un clic. Pas d’engagement long. Tu restes Pro tant que ça te sert.
                </p>
              </>
            }
          />
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-amber-400/20 bg-[#08080d]/95 p-3 backdrop-blur-xl lg:hidden">
        <PasserProButton />
        <p className="mt-1.5 text-center text-[11px] text-zinc-500">
          {PRO_PRICE_LABEL}/mois · sans engagement
        </p>
      </div>
    </div>
  );
}

function PlanCard({
  name,
  price,
  period,
  tone,
  badge,
  items,
  footer,
}: {
  name: string;
  price: string;
  period: string;
  tone: "muted" | "pro";
  badge?: string;
  items: { ok: boolean; label: string }[];
  footer: ReactNode;
}) {
  const pro = tone === "pro";
  return (
    <article
      className={`relative flex flex-col rounded-3xl border p-6 sm:p-8 ${
        pro
          ? "order-first border-amber-400/40 bg-gradient-to-b from-amber-400/10 to-[#101018] shadow-[0_0_80px_rgba(245,158,11,0.12)] lg:order-none"
          : "border-white/10 bg-[#101018]/80"
      }`}
    >
      {badge ? (
        <span className="absolute right-5 top-5 rounded-full bg-amber-400 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-950">
          {badge}
        </span>
      ) : null}
      <p className={`font-mono text-[10px] uppercase tracking-[0.22em] ${pro ? "text-amber-300" : "text-zinc-500"}`}>{name}</p>
      <p className="mt-3 flex items-end gap-2">
        <span className="text-5xl font-medium tracking-tight text-zinc-50">{price}</span>
        <span className="mb-1.5 text-[14px] text-zinc-500">{period}</span>
      </p>
      <ul className="mt-8 flex-1 space-y-3">
        {items.map((item) => (
          <li key={item.label} className="flex gap-3 text-[14px] leading-snug">
            <span className={`mt-0.5 font-mono text-[12px] ${item.ok ? "text-amber-300" : "text-zinc-600"}`}>
              {item.ok ? "▸" : "–"}
            </span>
            <span className={item.ok ? "text-zinc-100" : "text-zinc-500"}>{item.label}</span>
          </li>
        ))}
      </ul>
      <div className="mt-8">{footer}</div>
    </article>
  );
}
