"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ESTERS,
  HORMONES,
  type EsterId,
  type HormoneId,
  freeBaseFraction,
  freeHormoneMg,
  matchDose,
} from "@/lib/esters";

type Tab = "convert" | "match" | "vial" | "stack";

export function EsterConverter() {
  const [tab, setTab] = useState<Tab>("convert");
  const [dose, setDose] = useState(250);
  const [hormone, setHormone] = useState<HormoneId>("testosterone");
  const [ester, setEster] = useState<EsterId>("enanthate");
  const [toEster, setToEster] = useState<EsterId>("cypionate");
  const [conc, setConc] = useState(250);
  const [vol, setVol] = useState(1);

  const h = HORMONES.find((x) => x.id === hormone)!;
  const frac = freeBaseFraction(h.mw, ester);
  const delivered = freeHormoneMg(dose, h.mw, ester);
  const esterWeight = dose - delivered;
  const matched = matchDose(dose, h.mw, ester, toEster);
  const vialFree = freeHormoneMg(conc * vol, h.mw, ester);

  const rows = useMemo(
    () =>
      ESTERS.map((e) => ({
        ...e,
        pct: freeBaseFraction(h.mw, e.id) * 100,
      })),
    [h.mw],
  );

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center gap-3">
        <h1 className="text-[2rem] font-medium tracking-tight">ester converter</h1>
        <div className="flex rounded-full bg-white/5 p-1 text-[12px] text-zinc-400">
          {(["convert", "match", "vial", "stack"] as Tab[]).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`rounded-full px-3 py-1 ${tab === t ? "bg-indigo-500 text-white" : ""}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-10 lg:grid-cols-[1fr_220px]">
        <div>
          <div className="flex items-end gap-8">
            <label className="block">
              <input
                type="number"
                value={dose}
                onChange={(e) => setDose(Number(e.target.value) || 0)}
                className="w-28 border-b border-indigo-400 bg-transparent text-5xl text-zinc-50 outline-none"
              />
              <span className="ml-2 text-zinc-500">mg</span>
            </label>
            <select
              value={hormone}
              onChange={(e) => setHormone(e.target.value as HormoneId)}
              className="bg-transparent text-[15px] text-zinc-200 outline-none"
            >
              {HORMONES.map((x) => (
                <option key={x.id} value={x.id} className="bg-[#101018]">
                  {x.name}
                </option>
              ))}
            </select>
          </div>

          {tab === "match" ? (
            <div className="mt-8 rounded-2xl border border-white/10 p-4 text-[14px] text-zinc-300">
              {dose} mg {h.name} {ESTERS.find((e) => e.id === ester)?.name} →{" "}
              <strong className="text-zinc-50">{matched.toFixed(1)} mg</strong>{" "}
              {ESTERS.find((e) => e.id === toEster)?.name} for the same free hormone.
              <div className="mt-3">
                <label className="mr-2 text-zinc-500">to</label>
                <select
                  value={toEster}
                  onChange={(e) => setToEster(e.target.value as EsterId)}
                  className="bg-transparent outline-none"
                >
                  {ESTERS.map((e) => (
                    <option key={e.id} value={e.id} className="bg-[#101018]">
                      {e.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ) : null}

          {tab === "vial" ? (
            <div className="mt-8 space-y-3 text-[14px] text-zinc-400">
              <label className="flex items-center gap-2">
                concentration
                <input
                  type="number"
                  value={conc}
                  onChange={(e) => setConc(Number(e.target.value) || 0)}
                  className="w-24 border-b border-white/20 bg-transparent text-zinc-100 outline-none"
                />
                mg/ml
              </label>
              <label className="flex items-center gap-2">
                volume
                <input
                  type="number"
                  value={vol}
                  onChange={(e) => setVol(Number(e.target.value) || 0)}
                  className="w-24 border-b border-white/20 bg-transparent text-zinc-100 outline-none"
                />
                ml
              </label>
              <p>
                vial carries <span className="text-zinc-100">{(conc * vol).toFixed(0)} mg</span> ester mass,{" "}
                <span className="text-zinc-100">{vialFree.toFixed(1)} mg</span> free {h.name.toLowerCase()}.
              </p>
            </div>
          ) : null}

          {tab === "stack" ? (
            <p className="mt-8 max-w-md text-[14px] text-zinc-500">
              Add estered doses as separate convert rows. Free hormone is additive by mass — not by milligrams on the
              label. Blend {delivered.toFixed(1)} mg free from this line with whatever else you log.
            </p>
          ) : null}

          <div className="mt-8 flex items-end gap-8">
            <div className="relative h-72 w-28 overflow-hidden rounded-md bg-zinc-200">
              <div
                className="absolute bottom-0 left-0 right-0 bg-[#1a1a24]"
                style={{ height: `${Math.min(100, (1 - frac) * 100)}%` }}
              />
              <span className="absolute inset-0 flex items-center justify-center text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                hormone
              </span>
            </div>
            <div className="relative h-72 w-10">
              {[100, 80, 60, 40, 20, 0].map((n) => (
                <span
                  key={n}
                  className="absolute left-0 text-[11px] text-zinc-600"
                  style={{ bottom: `${n}%`, transform: "translateY(50%)" }}
                >
                  {n}
                </span>
              ))}
              <span
                className="absolute left-0 text-[12px] text-indigo-300"
                style={{ bottom: `${frac * 100}%`, transform: "translateY(50%)" }}
              >
                {delivered.toFixed(1)}
              </span>
            </div>
          </div>

          <p className="mt-4 text-3xl text-zinc-50">
            {delivered.toFixed(1)}
            <span className="ml-2 text-[13px] text-zinc-500">mg hormone delivered</span>
          </p>
          <div className="mt-4 flex justify-between border-t border-white/10 pt-3 text-[13px] text-zinc-500">
            <span>ester weight</span>
            <span>{esterWeight.toFixed(1)} mg</span>
          </div>
        </div>

        <div className="space-y-1 pt-16">
          {rows.map((e) => {
            const on = e.id === ester;
            return (
              <button
                key={e.id}
                type="button"
                onClick={() => setEster(e.id)}
                className={`block w-full rounded-md px-3 py-2 text-left text-[13px] ${
                  on ? "bg-white/10 text-zinc-50" : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                {e.name}
                {on ? <span className="mt-0.5 block font-mono text-[11px] text-indigo-300">{e.pct.toFixed(2)}%</span> : null}
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-10 text-[13px]">
        <Link href={`/database/${h.slug}`} className="text-indigo-300 underline-offset-2 hover:underline">
          {h.name} in the archive
        </Link>
      </p>
      <p className="mt-3 max-w-md text-[12px] text-zinc-600">
        This is a mass conversion. It does not account for release rate, bioavailability or potency.
      </p>
    </div>
  );
}
