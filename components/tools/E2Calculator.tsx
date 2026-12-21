"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  AI_DRUGS,
  BAND_LABEL,
  BOLDENONE,
  CITATIONS,
  DOSE_MAX,
  DOSE_MIN,
  E2_RANGE,
  PMOL_PER_PG,
  aiSuppression,
  classifyE2,
  e2Curve,
  estimateE2,
  estimateWithBoldenone,
  type AgeGroup,
  type AiDrug,
  type E2Band,
} from "@/lib/e2";

const DOSE_PRESETS = [150, 250, 300, 500, 750, 1000];

type AddOn = "none" | "boldenone" | "exemestane" | "anastrozole";

const ADD_ONS: { id: AddOn; title: string; sub: string }[] = [
  { id: "none", title: "none", sub: "testosterone only" },
  { id: "boldenone", title: "boldenone", sub: "eq · contested" },
  { id: "exemestane", title: "aromasin", sub: "exemestane" },
  { id: "anastrozole", title: "arimidex", sub: "anastrozole" },
];

const BAND_TONE: Record<E2Band, string> = {
  low: "text-sky-300",
  normal: "text-emerald-300",
  elevated: "text-amber-300",
};

export function E2Calculator() {
  const [weekly, setWeekly] = useState(250);
  const [age, setAge] = useState<AgeGroup>("young");
  const [unit, setUnit] = useState<"pg" | "pmol">("pg");
  const [source, setSource] = useState<"model" | "bloodwork">("model");
  const [measured, setMeasured] = useState(52);
  const [addOn, setAddOn] = useState<AddOn>("none");
  const [boldWeekly, setBoldWeekly] = useState(300);
  const [exRegimen, setExRegimen] = useState("ex-25-ed");
  const [anRegimen, setAnRegimen] = useState("an-05-ed");

  const modelled = useMemo(() => estimateE2(weekly, age), [weekly, age]);

  // Bloodwork mode rescales the whole model to the one number the user actually has.
  const calibration = source === "bloodwork" && modelled.e2 > 0 ? measured / modelled.e2 : 1;
  const baseline = source === "bloodwork" ? measured : modelled.e2;
  const baseLo = modelled.lo * calibration;
  const baseHi = modelled.hi * calibration;

  const drug: AiDrug | null =
    addOn === "exemestane" || addOn === "anastrozole"
      ? (AI_DRUGS.find((d) => d.id === addOn) ?? null)
      : null;
  const regimen = drug
    ? (drug.regimens.find((r) => r.id === (drug.id === "exemestane" ? exRegimen : anRegimen)) ?? drug.regimens[0])
    : null;
  const suppression = drug && regimen ? aiSuppression(drug, regimen.weeklyMg) : 0;

  const bold = useMemo(
    () => estimateWithBoldenone(weekly, boldWeekly, age),
    [weekly, boldWeekly, age],
  );

  const result = useMemo(() => {
    if (drug) {
      const v = baseline * (1 - suppression);
      return { value: v, lo: baseLo * (1 - suppression), hi: baseHi * (1 - suppression), spread: false };
    }
    if (addOn === "boldenone") {
      return {
        value: bold.ceiling.e2 * calibration,
        lo: bold.floor.e2 * calibration,
        hi: bold.ceiling.e2 * calibration,
        spread: true,
      };
    }
    return { value: baseline, lo: baseLo, hi: baseHi, spread: false };
  }, [drug, suppression, addOn, baseline, baseLo, baseHi, bold, calibration]);

  const fmt = (v: number) =>
    unit === "pg" ? Math.round(v).toString() : Math.round(v * PMOL_PER_PG).toString();
  const unitLabel = unit === "pg" ? "pg/mL" : "pmol/L";
  const band = classifyE2(result.value);

  const curveMax = Math.max(1000, Math.ceil(weekly / 100) * 100);
  const curve = useMemo(() => e2Curve(curveMax, age), [curveMax, age]);

  return (
    <div className="grid gap-10 lg:grid-cols-[320px_1fr]">
      <div>
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600">estrogen tool</p>
        <h1 className="mt-2 text-[2rem] font-medium tracking-tight">e2 calculator</h1>
        <p className="mt-2 text-[14px] text-zinc-500">
          estimated serum estradiol for a weekly testosterone dose, alone or with one of boldenone, aromasin or
          arimidex.
        </p>

        <Step n="01" label="testosterone, mg per week" />
        <div className="mt-3 grid grid-cols-3 gap-1 rounded-xl bg-[#08080d] p-1">
          {DOSE_PRESETS.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setWeekly(d)}
              className={`rounded-lg px-1 py-1.5 text-[12px] tabular-nums ${
                weekly === d ? "bg-white/10 text-zinc-50" : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              {d}
            </button>
          ))}
        </div>
        <input
          type="range"
          min={DOSE_MIN}
          max={DOSE_MAX}
          step={10}
          value={weekly}
          onChange={(e) => setWeekly(Number(e.target.value))}
          className="mt-4 w-full accent-indigo-400"
        />
        <p className="mt-1 text-3xl text-zinc-50 tabular-nums">
          {weekly} <span className="text-[14px] text-zinc-500">mg / week</span>
        </p>
        <p className="mt-2 text-[12px] text-zinc-600">
          trough testosterone ≈ {Math.round(modelled.totalT).toLocaleString("en-US")} ng/dL
          {weekly > 600 ? " · past 600 mg the curve is extrapolated, no data under it" : ""}
        </p>

        <div className="mt-4 grid grid-cols-2 gap-1 rounded-xl bg-[#08080d] p-1">
          {(["young", "older"] as const).map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => setAge(a)}
              className={`rounded-lg px-1 py-1.5 text-[11px] ${
                age === a ? "bg-white/10 text-zinc-50" : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              {a === "young" ? "under 60" : "60 and over"}
            </button>
          ))}
        </div>
        <p className="mt-2 text-[12px] text-zinc-600">
          older men aromatise more for the same testosterone — about 37% more in the source study.
        </p>

        <Step n="02" label="e2 at that dose" />
        <div className="mt-3 grid grid-cols-2 gap-1 rounded-xl bg-[#08080d] p-1">
          <button
            type="button"
            onClick={() => setSource("model")}
            className={`rounded-lg px-1 py-1.5 text-[11px] ${
              source === "model" ? "bg-white/10 text-zinc-50" : "text-zinc-500 hover:text-zinc-300"
            }`}
          >
            use the estimate
          </button>
          <button
            type="button"
            onClick={() => setSource("bloodwork")}
            className={`rounded-lg px-1 py-1.5 text-[11px] ${
              source === "bloodwork" ? "bg-white/10 text-zinc-50" : "text-zinc-500 hover:text-zinc-300"
            }`}
          >
            i know my e2
          </button>
        </div>
        {source === "model" ? (
          <p className="mt-2 text-[12px] text-zinc-600">
            population estimate:{" "}
            <span className="text-zinc-300 tabular-nums">
              {fmt(modelled.e2)} {unitLabel}
            </span>{" "}
            · {Math.round(modelled.lo)}–{Math.round(modelled.hi)} pg/mL on the model&apos;s own error
          </p>
        ) : (
          <>
            <label className="mt-3 block text-[10px] uppercase tracking-widest text-zinc-600">
              measured e2, pg/mL, at {weekly} mg/week
              <input
                type="number"
                value={measured}
                min={1}
                onChange={(e) => setMeasured(Math.max(1, Number(e.target.value) || 0))}
                className="mt-1 w-full rounded-lg border border-white/10 bg-[#08080d] px-2 py-1.5 text-center text-[16px] text-zinc-50 outline-none"
              />
            </label>
            <p className="mt-2 text-[12px] text-zinc-600">
              scales the model by ×{calibration.toFixed(2)}. a trough draw, right before your next pin, is the one that
              compares.
            </p>
          </>
        )}

        <Step n="03" label="add one compound" />
        <div className="mt-3 grid grid-cols-2 gap-2">
          {ADD_ONS.map((o) => (
            <button
              key={o.id}
              type="button"
              onClick={() => setAddOn(o.id)}
              className={`rounded-xl border px-3 py-2 text-left ${
                addOn === o.id
                  ? "border-indigo-400/50 bg-indigo-400/[0.07]"
                  : "border-white/10 bg-[#101018] hover:border-white/25"
              }`}
            >
              <span className="block text-[13px] text-zinc-100">{o.title}</span>
              <span className="block text-[11px] text-zinc-500">{o.sub}</span>
            </button>
          ))}
        </div>
        <p className="mt-2 text-[12px] text-zinc-600">
          one at a time. each is modelled against testosterone alone, never combined.
        </p>

        {addOn === "boldenone" ? (
          <div className="mt-4 rounded-2xl border border-white/10 bg-[#101018] p-4">
            <label className="block text-[10px] uppercase tracking-widest text-zinc-600">
              boldenone, mg / week
              <input
                type="number"
                value={boldWeekly}
                min={0}
                step={50}
                onChange={(e) => setBoldWeekly(Math.max(0, Number(e.target.value) || 0))}
                className="mt-1 w-full rounded-lg border border-white/10 bg-[#08080d] px-2 py-1.5 text-center text-[16px] text-zinc-50 outline-none"
              />
            </label>
            <p className="mt-3 text-[12px] leading-relaxed text-zinc-500">
              the ceiling treats boldenone as {BOLDENONE.claim}. {BOLDENONE.counter}
            </p>
            <Link href={BOLDENONE.slug} className="mt-3 inline-block text-[12px] text-indigo-300 hover:text-indigo-200">
              boldenone undecylenate →
            </Link>
          </div>
        ) : null}

        {drug ? (
          <div className="mt-4 rounded-2xl border border-white/10 bg-[#101018] p-4">
            <p className="text-[15px] text-zinc-100">
              {drug.brand} <span className="text-[12px] text-zinc-500">{drug.name}</span>
            </p>
            <p className="mt-1 text-[12px] text-zinc-500">{drug.blurb}</p>
            <select
              value={drug.id === "exemestane" ? exRegimen : anRegimen}
              onChange={(e) => (drug.id === "exemestane" ? setExRegimen(e.target.value) : setAnRegimen(e.target.value))}
              className="mt-3 w-full rounded-lg border border-white/10 bg-[#08080d] px-2 py-2 text-[13px] outline-none"
            >
              {drug.regimens.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.label}
                </option>
              ))}
            </select>
            <p className="mt-3 text-[13px] text-zinc-300">
              −{Math.round(suppression * 100)}% estradiol
              <span className="ml-2 font-mono text-[10px] uppercase tracking-widest text-zinc-600">
                {regimen?.evidence === "measured" ? "measured in men" : "modelled"}
              </span>
            </p>
            {regimen?.note ? <p className="mt-1 text-[12px] text-zinc-500">{regimen.note}</p> : null}
            <p className="mt-3 text-[11px] leading-relaxed text-zinc-600">{drug.source}</p>
            <Link href={drug.slug} className="mt-3 inline-block text-[12px] text-indigo-300 hover:text-indigo-200">
              {drug.name} →
            </Link>
          </div>
        ) : null}
      </div>

      <div>
        <div className="rounded-2xl border border-white/10 bg-[#101018] p-5">
          <div className="flex items-baseline justify-between gap-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">estimated e2</p>
            <div className="flex gap-1 rounded-lg bg-[#08080d] p-0.5">
              {(["pg", "pmol"] as const).map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => setUnit(u)}
                  className={`rounded-md px-2 py-1 font-mono text-[10px] ${
                    unit === u ? "bg-white/10 text-zinc-100" : "text-zinc-600 hover:text-zinc-400"
                  }`}
                >
                  {u === "pg" ? "pg/mL" : "pmol/L"}
                </button>
              ))}
            </div>
          </div>

          <p className="mt-3 text-6xl text-zinc-50 tabular-nums">
            {result.spread ? `${fmt(result.lo)}–${fmt(result.hi)}` : fmt(result.value)}
            <span className="ml-2 text-[14px] text-zinc-500">{unitLabel}</span>
          </p>
          <p className="mt-2 text-[13px] text-zinc-500">
            {addOn === "none"
              ? source === "bloodwork"
                ? "your bloodwork, unchanged"
                : "testosterone alone, population estimate"
              : addOn === "boldenone"
                ? `${weekly} mg testosterone + ${boldWeekly} mg boldenone · a band, not a number`
                : `${weekly} mg testosterone + ${regimen?.label} ${drug?.brand}`}
          </p>

          <Gauge value={result.value} lo={result.lo} hi={result.hi} />

          <p className="mt-3 text-[13px]">
            <span className="text-zinc-500">reads as </span>
            <span className={BAND_TONE[band]}>{BAND_LABEL[band]}</span>
            <span className="text-zinc-600">
              {" "}
              · the vault uses {E2_RANGE.low}–{E2_RANGE.high} pg/mL
            </span>
          </p>
          {addOn !== "none" && addOn !== "boldenone" && classifyE2(baseline) !== "low" && band === "low" ? (
            <p className="mt-3 rounded-xl border border-sky-400/25 bg-sky-400/[0.05] px-3 py-2 text-[12px] leading-relaxed text-sky-200/90">
              this regimen takes you from {Math.round(baseline)} to {Math.round(result.value)} pg/mL — under the floor.
              crashed estradiol costs joints, lipids, libido and mood, and it is the more common mistake on this page.
            </p>
          ) : null}
        </div>

        <DoseCurve
          curve={curve}
          weekly={weekly}
          calibration={calibration}
          marker={result.value}
          markerLo={result.lo}
          markerHi={result.hi}
          spread={result.spread}
        />

        <div className="mt-6 rounded-2xl border border-white/10 bg-[#101018] p-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">the steps</p>
          <dl className="mt-3 space-y-2 text-[13px]">
            <Row k="testosterone" v={`${weekly} mg / week`} />
            <Row k="trough total T" v={`${Math.round(modelled.totalT).toLocaleString("en-US")} ng/dL`} />
            <Row
              k={source === "bloodwork" ? "your measured e2" : "e2, testosterone alone"}
              v={`${fmt(baseline)} ${unitLabel}`}
            />
            {addOn === "boldenone" ? (
              <Row k={`boldenone ${boldWeekly} mg`} v={`${fmt(result.lo)} – ${fmt(result.hi)} ${unitLabel}`} />
            ) : null}
            {drug && regimen ? (
              <Row k={`${drug.brand} ${regimen.label}`} v={`−${Math.round(suppression * 100)}%`} />
            ) : null}
            <Row k="estimate" v={`${result.spread ? `${fmt(result.lo)}–${fmt(result.hi)}` : fmt(result.value)} ${unitLabel}`} last />
          </dl>
        </div>

        <div className="mt-6 rounded-2xl border border-white/10 bg-[#0c0c12] p-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">what this is built on</p>
          <ul className="mt-3 space-y-2">
            {CITATIONS.map((c) => (
              <li key={c.key} className="text-[12px] leading-relaxed text-zinc-500">
                <a
                  href={c.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-zinc-300 underline decoration-white/20 underline-offset-2 hover:text-zinc-100"
                >
                  {c.key}
                </a>{" "}
                — {c.text}
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-4 text-[12px] leading-relaxed text-zinc-600">
          a planning estimate, not a clinical prediction. the source trials ran 10 days to 20 weeks in small groups of
          men without exogenous androgens on board, and aromatisation swings several-fold with body fat, SHBG and the
          assay your lab runs. boldenone has no human aromatisation study at all. get bloodwork.
        </p>
      </div>
    </div>
  );
}

function Step({ n, label }: { n: string; label: string }) {
  return (
    <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600">
      {n} · {label}
    </p>
  );
}

function Row({ k, v, last }: { k: string; v: string; last?: boolean }) {
  return (
    <div className={`flex justify-between gap-4 py-1.5 ${last ? "" : "border-b border-white/5"}`}>
      <dt className="text-zinc-500">{k}</dt>
      <dd className="tabular-nums text-zinc-100">{v}</dd>
    </div>
  );
}

/** Low / in range / elevated, on a 0–90 pg/mL rail. */
function Gauge({ value, lo, hi }: { value: number; lo: number; hi: number }) {
  const max = 90;
  const pct = (v: number) => `${Math.min(100, Math.max(0, (v / max) * 100))}%`;
  return (
    <div className="mt-5">
      <div className="relative h-2 overflow-hidden rounded-full bg-[#08080d]">
        <div className="absolute inset-y-0 left-0 bg-sky-400/25" style={{ width: pct(E2_RANGE.low) }} />
        <div
          className="absolute inset-y-0 bg-emerald-400/25"
          style={{ left: pct(E2_RANGE.low), width: pct(E2_RANGE.high - E2_RANGE.low) }}
        />
        <div className="absolute inset-y-0 right-0 bg-amber-400/25" style={{ left: pct(E2_RANGE.high) }} />
        {hi > lo ? (
          <div
            className="absolute inset-y-0 bg-white/20"
            style={{ left: pct(lo), width: pct(Math.min(max, hi) - lo) }}
          />
        ) : null}
        <div className="absolute inset-y-0 w-0.5 bg-zinc-50" style={{ left: pct(value) }} />
      </div>
      <div className="mt-1.5 flex justify-between font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-600">
        <span>low</span>
        <span>in range</span>
        <span>elevated</span>
      </div>
    </div>
  );
}

function DoseCurve({
  curve,
  weekly,
  calibration,
  marker,
  markerLo,
  markerHi,
  spread,
}: {
  curve: { weekly: number; e2: number; lo: number; hi: number }[];
  weekly: number;
  calibration: number;
  marker: number;
  markerLo: number;
  markerHi: number;
  spread: boolean;
}) {
  const [hover, setHover] = useState<number | null>(null);
  const w = 720;
  const h = 268;
  const left = 52;
  const right = 18;
  const top = 18;
  const bottom = 32;
  const innerW = w - left - right;
  const innerH = h - top - bottom;

  const xMin = curve[0]?.weekly ?? 0;
  const xMax = curve[curve.length - 1]?.weekly ?? 1;
  const span = xMax - xMin;
  const yMax = Math.max(
    90,
    ...curve.map((p) => p.hi * calibration),
    markerHi,
  ) * 1.06;

  const xOf = (v: number) => left + ((v - xMin) / span) * innerW;
  const yOf = (v: number) => top + innerH - (v / yMax) * innerH;
  const pathOf = (pick: (p: (typeof curve)[number]) => number) =>
    curve.map((p, i) => `${i === 0 ? "M" : "L"}${xOf(p.weekly).toFixed(1)} ${yOf(pick(p) * calibration).toFixed(1)}`).join(" ");

  const bandPath = `${pathOf((p) => p.hi)} L${curve
    .slice()
    .reverse()
    .map((p) => `${xOf(p.weekly).toFixed(1)} ${yOf(p.lo * calibration).toFixed(1)}`)
    .join(" L")} Z`;

  const hp = hover !== null ? curve[hover] : null;
  const xTicks = [xMin, xMin + span * 0.25, xMin + span * 0.5, xMin + span * 0.75, xMax];

  return (
    <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0c0c12] p-4">
      <div className="flex items-baseline justify-between gap-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">e2 by testosterone dose</p>
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-600">aromatase saturates</p>
      </div>
      <div className="relative mt-3">
        <svg
          viewBox={`0 0 ${w} ${h}`}
          className="w-full"
          onMouseLeave={() => setHover(null)}
          onMouseMove={(e) => {
            const box = e.currentTarget.getBoundingClientRect();
            const px = ((e.clientX - box.left) / box.width) * w;
            const v = xMin + ((px - left) / innerW) * span;
            let best = 0;
            let dist = Infinity;
            curve.forEach((p, i) => {
              const d = Math.abs(p.weekly - v);
              if (d < dist) {
                dist = d;
                best = i;
              }
            });
            setHover(best);
          }}
        >
          <rect
            x={left}
            y={yOf(E2_RANGE.high)}
            width={innerW}
            height={Math.max(0, yOf(E2_RANGE.low) - yOf(E2_RANGE.high))}
            fill="rgba(52,211,153,0.07)"
          />
          {[E2_RANGE.low, E2_RANGE.high].map((v) => (
            <line
              key={v}
              x1={left}
              x2={w - right}
              y1={yOf(v)}
              y2={yOf(v)}
              stroke="rgba(52,211,153,0.25)"
              strokeDasharray="3 5"
            />
          ))}
          {[0.25, 0.5, 0.75, 1].map((f) => {
            const v = Math.round((yMax * f) / 5) * 5;
            return (
              <g key={f}>
                <line x1={left} x2={w - right} y1={yOf(v)} y2={yOf(v)} stroke="rgba(255,255,255,0.06)" />
                <text
                  x={left - 8}
                  y={yOf(v) + 4}
                  textAnchor="end"
                  fill="#71717a"
                  fontSize="10"
                  fontFamily="ui-monospace, monospace"
                >
                  {v}
                </text>
              </g>
            );
          })}
          {xTicks.map((t) => (
            <text
              key={t}
              x={xOf(t)}
              y={h - 10}
              textAnchor="middle"
              fill="#71717a"
              fontSize="10"
              fontFamily="ui-monospace, monospace"
            >
              {Math.round(t)}
            </text>
          ))}
          <path d={bandPath} fill="rgba(250,250,250,0.07)" />
          <path d={pathOf((p) => p.e2)} fill="none" stroke="#fafafa" strokeWidth="2.4" strokeLinecap="round" />
          <line
            x1={xOf(weekly)}
            x2={xOf(weekly)}
            y1={top}
            y2={top + innerH}
            stroke="rgba(129,140,248,0.5)"
            strokeDasharray="3 4"
          />
          {spread ? (
            <line
              x1={xOf(weekly)}
              x2={xOf(weekly)}
              y1={yOf(markerHi)}
              y2={yOf(markerLo)}
              stroke="#818cf8"
              strokeWidth="3"
              strokeLinecap="round"
            />
          ) : null}
          <circle cx={xOf(weekly)} cy={yOf(marker)} r="4.5" fill="#818cf8" />
          {hp ? (
            <>
              <line x1={xOf(hp.weekly)} x2={xOf(hp.weekly)} y1={top} y2={top + innerH} stroke="rgba(255,255,255,0.18)" />
              <circle cx={xOf(hp.weekly)} cy={yOf(hp.e2 * calibration)} r="3.4" fill="#fafafa" />
            </>
          ) : null}
        </svg>
        {hp ? (
          <div
            className="pointer-events-none absolute rounded-xl border border-white/10 bg-[#101018]/95 px-3 py-2 text-[12px] shadow-xl"
            style={{ left: `${Math.min(74, Math.max(6, (xOf(hp.weekly) / w) * 100 - 10))}%`, top: 20 }}
          >
            <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
              {Math.round(hp.weekly)} mg / week
            </p>
            <p className="mt-1.5 text-zinc-100 tabular-nums">{Math.round(hp.e2 * calibration)} pg/mL</p>
            <p className="text-[11px] text-zinc-500 tabular-nums">
              {Math.round(hp.lo * calibration)}–{Math.round(hp.hi * calibration)} on model error
            </p>
          </div>
        ) : null}
      </div>
      <div className="mt-3 flex flex-wrap gap-5 text-[12px] text-zinc-400">
        <span className="inline-flex items-center gap-2">
          <span className="h-[2px] w-6 bg-zinc-100" /> testosterone alone
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2 w-6 rounded-sm bg-white/15" /> model error
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-indigo-400" /> your estimate
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2 w-6 rounded-sm bg-emerald-400/25" /> {E2_RANGE.low}–{E2_RANGE.high} pg/mL
        </span>
      </div>
    </div>
  );
}
