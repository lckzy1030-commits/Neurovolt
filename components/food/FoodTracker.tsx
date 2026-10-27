"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { defaultGoals, readFoodDay, totals, writeFoodDay, type FoodDay, type FoodItem } from "@/lib/food-tracker";

export function FoodTracker() {
  const [day, setDay] = useState<FoodDay>({ date: "", goals: defaultGoals(), refeed: null, items: [] });
  const [name, setName] = useState("");
  const [kcal, setKcal] = useState(0);
  const [protein, setProtein] = useState(0);
  const [carbs, setCarbs] = useState(0);
  const [fat, setFat] = useState(0);

  useEffect(() => {
    setDay(readFoodDay());
    const on = () => setDay(readFoodDay());
    window.addEventListener("nv-food-day", on);
    window.addEventListener("storage", on);
    return () => {
      window.removeEventListener("nv-food-day", on);
      window.removeEventListener("storage", on);
    };
  }, []);

  const eaten = useMemo(() => totals(day), [day]);

  function persist(next: FoodDay) {
    writeFoodDay(next);
    setDay(next);
  }

  function addItem() {
    const item: FoodItem = {
      id: `${Date.now()}`,
      name: name.trim() || "Aliment",
      kcal: Math.max(0, kcal),
      protein: Math.max(0, protein),
      carbs: Math.max(0, carbs),
      fat: Math.max(0, fat),
    };
    persist({ ...day, items: [...day.items, item] });
    setName("");
    setKcal(0);
    setProtein(0);
    setCarbs(0);
    setFat(0);
  }

  if (!day.date) return null;

  return (
    <div>
      <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-600">Today</p>
      <h1 className="text-[2rem] font-medium tracking-tight">food tracker</h1>
      <p className="mt-2 max-w-xl text-[14px] text-zinc-500">
        Les objectifs du jour. Un refeed bien calculé les réécrit — pas l’inverse.
      </p>

      {day.refeed ? (
        <div className="mt-6 rounded-2xl border border-amber-400/35 bg-amber-400/10 px-4 py-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber-300">Refeed appliqué</p>
          <p className="mt-1 text-[15px] text-zinc-100">
            Palier {day.refeed.label} · {day.goals.kcal} kcal aujourd’hui
          </p>
          <Link href="/refeed" className="mt-1 inline-block text-[12px] text-amber-300/90 hover:text-amber-200">
            Recalculer un palier →
          </Link>
        </div>
      ) : (
        <p className="mt-6 text-[13px] text-zinc-500">
          Pas de refeed sur aujourd’hui.{" "}
          <Link href="/refeed" className="text-amber-400/90 hover:text-amber-300">
            Calculer et appliquer →
          </Link>
        </p>
      )}

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Goal k="Calories" v={eaten.kcal} g={day.goals.kcal} u="kcal" />
        <Goal k="Protéines" v={eaten.protein} g={day.goals.protein} u="g" />
        <Goal k="Glucides" v={eaten.carbs} g={day.goals.carbs} u="g" />
        <Goal k="Lipides" v={eaten.fat} g={day.goals.fat} u="g" />
      </div>

      <div className="mt-8 rounded-3xl border border-white/10 bg-[#101018] p-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">Ajouter</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_repeat(4,5.5rem)_auto]">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Aliment"
            className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-[14px] text-zinc-100 outline-none placeholder:text-zinc-600 focus:border-amber-400/50 sm:col-span-2 lg:col-span-1"
          />
          <Num value={kcal} onChange={setKcal} placeholder="kcal" />
          <Num value={protein} onChange={setProtein} placeholder="prot g" />
          <Num value={carbs} onChange={setCarbs} placeholder="gluc g" />
          <Num value={fat} onChange={setFat} placeholder="lip g" />
          <button
            type="button"
            onClick={addItem}
            className="rounded-xl bg-zinc-100 px-4 py-2.5 text-[13px] font-semibold text-zinc-950 hover:bg-white"
          >
            Logger
          </button>
        </div>
        <ul className="mt-5 divide-y divide-white/5">
          {day.items.length === 0 ? (
            <li className="py-3 text-[13px] text-zinc-600">Rien d’encore loggé. Les cibles, elles, sont déjà là.</li>
          ) : (
            day.items.map((it) => (
              <li key={it.id} className="flex justify-between py-2.5 text-[14px] text-zinc-300">
                <span>{it.name}</span>
                <span className="font-mono text-[11px] tabular-nums text-zinc-500">
                  {it.kcal} kcal · {it.protein}p · {it.carbs}g · {it.fat}l
                </span>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}

function Num({ value, onChange, placeholder }: { value: number; onChange: (n: number) => void; placeholder: string }) {
  return (
    <input
      type="number"
      min={0}
      value={value || ""}
      onChange={(e) => onChange(Number(e.target.value) || 0)}
      placeholder={placeholder}
      className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-[14px] tabular-nums text-zinc-100 outline-none placeholder:text-zinc-600 focus:border-amber-400/50"
    />
  );
}

function Goal({ k, v, g, u }: { k: string; v: number; g: number; u: string }) {
  const pct = g > 0 ? Math.min(100, Math.round((v / g) * 100)) : 0;
  return (
    <div className="rounded-2xl border border-white/10 bg-[#101018] p-4">
      <p className="font-mono text-[9px] uppercase tracking-widest text-zinc-500">{k}</p>
      <p className="mt-2 text-2xl font-medium tabular-nums text-zinc-50">
        {g}
        <span className="ml-1 text-[11px] font-normal text-zinc-500">{u}</span>
      </p>
      <p className="mt-1 text-[11px] text-zinc-500">
        {v} mangés · {Math.max(0, g - v)} restants
      </p>
      <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/10">
        <div className="h-full rounded-full bg-amber-400" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
