"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AbonnementCard } from "@/components/pro/AbonnementCard";
import { VaultMascot } from "@/components/profile/VaultMascot";
import { AnalysesBoard } from "@/components/profile/AnalysesBoard";
import { lastPr, recentFood, recentWorkouts, workoutSummary } from "@/lib/analyses";
import { totals } from "@/lib/food-tracker";
import { readPlan, type PlanTier } from "@/lib/plan";

export function ProfileHub({ tab }: { tab: "profil" | "analyses" }) {
  const [plan, setPlan] = useState<PlanTier>("free");
  const [pr, setPr] = useState<ReturnType<typeof lastPr>>(null);
  const [workouts, setWorkouts] = useState<ReturnType<typeof recentWorkouts>>([]);
  const [food, setFood] = useState<ReturnType<typeof recentFood>>([]);

  useEffect(() => {
    const load = () => {
      setPlan(readPlan());
      setPr(lastPr());
      setWorkouts(recentWorkouts());
      setFood(recentFood());
    };
    load();
    window.addEventListener("nv-plan", load);
    window.addEventListener("nv-food-day", load);
    window.addEventListener("nv-workout", load);
    window.addEventListener("storage", load);
    return () => {
      window.removeEventListener("nv-plan", load);
      window.removeEventListener("nv-food-day", load);
      window.removeEventListener("nv-workout", load);
      window.removeEventListener("storage", load);
    };
  }, []);

  const mood = plan === "pro" && pr ? "pr" : "idle";

  return (
    <div className="mx-auto w-full max-w-[720px] flex-1">
      <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-600">Compte</p>
      <h1 className="mt-2 text-[2rem] font-medium tracking-tight">{tab === "analyses" ? "Analyses" : "Profil"}</h1>
      <p className="mt-2 text-[14px] text-zinc-500">
        Local, sans compte cloud. Les chiffres viennent de tes logs — rien n’est inventé.
      </p>

      <nav className="mt-6 flex gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1">
        <TabLink href="/profil" active={tab === "profil"}>
          Profil
        </TabLink>
        <TabLink href="/analyses" active={tab === "analyses"}>
          Analyses
        </TabLink>
      </nav>

      {tab === "profil" ? (
        <>
          <section className="mt-8 rounded-3xl border border-white/10 bg-[#101018] p-6">
            <div className="flex items-center gap-5">
              <VaultMascot mood={mood} size={96} />
              <div className="min-w-0">
                <p className="text-[16px] text-zinc-100">Toi</p>
                <p className="mt-0.5 text-[13px] text-zinc-500">Session locale · plan {plan === "pro" ? "Pro" : "Free"}</p>
                {mood === "pr" && pr ? (
                  <p className="mt-2 text-[13px] text-amber-300">
                    PR · {pr.name} {pr.kg} kg × {pr.reps}
                  </p>
                ) : plan === "free" ? (
                  <p className="mt-2 text-[12px] text-zinc-600">Mascotte présente. Les réactions PR arrivent avec Pro.</p>
                ) : (
                  <p className="mt-2 text-[12px] text-zinc-600">Pas de PR plus lourd que la séance précédente — encore.</p>
                )}
              </div>
            </div>
          </section>

          <AbonnementCard />

          <section className="mt-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">Historique séances</p>
            {workouts.length === 0 ? (
              <Empty href="/workout" cta="Démarrer un entraînement">
                Aucune séance sauvegardée. Rien n’est pré-rempli.
              </Empty>
            ) : (
              <ul className="mt-3 space-y-2">
                {workouts.map((w) => {
                  const s = workoutSummary(w);
                  return (
                    <li key={w.id} className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#101018] px-4 py-3">
                      <div>
                        <p className="text-[14px] text-zinc-100">{s.title}</p>
                        <p className="mt-0.5 font-mono text-[11px] text-zinc-500">
                          {s.clock} · {s.volume.toLocaleString("fr-FR")} kg · {s.exercises} exo · {s.sets}{" "}
                          {s.sets > 1 ? "séries" : "série"}
                        </p>
                      </div>
                      <p className="font-mono text-[11px] text-zinc-600">{s.when}</p>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          <section className="mt-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">Jours food</p>
            {food.length === 0 ? (
              <Empty href="/food-tracker" cta="Ouvrir le tracker">
                Aucun aliment loggé. Les cibles du jour ne comptent pas comme un historique.
              </Empty>
            ) : (
              <ul className="mt-3 space-y-2">
                {food.map((d) => {
                  const t = totals(d);
                  return (
                    <li key={d.date} className="rounded-2xl border border-white/10 bg-[#101018] px-4 py-3">
                      <div className="flex items-center justify-between">
                        <p className="text-[14px] text-zinc-100">{d.date}</p>
                        <p className="font-mono text-[11px] text-zinc-500">{d.items.length} items</p>
                      </div>
                      <p className="mt-1 font-mono text-[11px] text-zinc-500">
                        {Math.round(t.kcal)} kcal · {Math.round(t.protein)} g prot · {Math.round(t.carbs)} g gluc ·{" "}
                        {Math.round(t.fat)} g lip
                      </p>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </>
      ) : (
        <AnalysesBoard />
      )}
    </div>
  );
}

function TabLink({ href, active, children }: { href: string; active: boolean; children: string }) {
  return (
    <Link
      href={href}
      className={`flex-1 rounded-full px-4 py-2 text-center text-[13px] ${
        active ? "bg-zinc-100 font-medium text-zinc-950" : "text-zinc-400 hover:text-zinc-200"
      }`}
    >
      {children}
    </Link>
  );
}

function Empty({ href, cta, children }: { href: string; cta: string; children: string }) {
  return (
    <div className="mt-3 rounded-2xl border border-dashed border-white/12 bg-white/[0.02] px-4 py-6">
      <p className="text-[13px] leading-relaxed text-zinc-500">{children}</p>
      <Link href={href} className="mt-3 inline-block text-[12px] text-amber-400/90 hover:text-amber-300">
        {cta} →
      </Link>
    </div>
  );
}
