"use client";

import { useMemo, useState } from "react";
import {
  FRONTLOAD_ESTERS,
  formatEvery,
  formatMg,
  planFrontload,
  remainingCurve,
  shotToWeekly,
  weeklyToShot,
  type FrontloadMode,
} from "@/lib/frontload";

export function FrontloadCalculator() {
  const [esterId, setEsterId] = useState("test-e");
  const ester = FRONTLOAD_ESTERS.find((e) => e.id === esterId) ?? FRONTLOAD_ESTERS[0];
  const [weeks, setWeeks] = useState(2);
  const [weekly, setWeekly] = useState(() => shotToWeekly(ester.defaultMg, ester.defaultInterval));
  const [every, setEvery] = useState(ester.defaultInterval);
  const [mode, setMode] = useState<FrontloadMode>("none");
  const [curWeekly, setCurWeekly] = useState(() => shotToWeekly(ester.defaultMg, ester.defaultInterval));
  const [curEvery, setCurEvery] = useState(ester.defaultInterval);
  const [weeksIn, setWeeksIn] = useState(3);

  const mg = weeklyToShot(weekly, every);
  const curMg = weeklyToShot(curWeekly, curEvery);

  const plan = useMemo(
    () =>
      planFrontload({
        halfLifeDays: ester.halfLifeDays,
        intervalDays: every,
        maintenanceMg: mg,
        transitionWeeks: weeks,
        horizonWeeks: Math.max(weeks + 6, 8),
        mode,
        currentMg: curMg,
        currentIntervalDays: curEvery,
        weeksIn,
      }),
    [ester.halfLifeDays, every, mg, weeks, mode, curMg, curEvery, weeksIn],
  );

  const weeksByKey = groupBy(plan.shots, (s) => s.week);
  const lastDay = plan.shots.at(-1)?.at ?? weeks * 7;
  const tStart = plan.history.reduce((m, s) => Math.min(m, s.at), 0);
  const loaded = useMemo(
    () => remainingCurve([...plan.history, ...plan.shots], ester.halfLifeDays, lastDay, 0.25, tStart),
    [plan.history, plan.shots, ester.halfLifeDays, lastDay, tStart],
  );
  const flat = useMemo(
    () =>
      remainingCurve(
        [...plan.history, ...plan.shots.map((s) => ({ at: s.at, dose: mg }))],
        ester.halfLifeDays,
        lastDay,
        0.25,
        tStart,
      ),
    [plan.history, plan.shots, ester.halfLifeDays, lastDay, mg, tStart],
  );
  const maintainStart = weeks * 7;
  const targetAvg = useMemo(() => {
    const slice = loaded.filter((p) => p.t >= maintainStart);
    if (!slice.length) return 0;
    return slice.reduce((a, p) => a + p.level, 0) / slice.length;
  }, [loaded, maintainStart]);

  return (
    <div className="grid gap-10 lg:grid-cols-[280px_1fr]">
      <div>
        <h1 className="text-[2rem] font-medium tracking-tight">front-load calculator</h1>
        <p className="mt-2 text-[14px] text-zinc-500">
          you’re on x, you want to be on y, you have z weeks. this works out what to inject.
        </p>

        <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600">Transition length</p>
        <input
          type="range"
          min={0.5}
          max={8}
          step={0.5}
          value={weeks}
          onChange={(e) => setWeeks(Number(e.target.value))}
          className="mt-4 w-full accent-indigo-400"
        />
        <p className="mt-2 text-3xl text-zinc-50">
          {weeks} <span className="text-[14px] text-zinc-500">weeks</span>
        </p>
        <p className="mt-2 text-[12px] text-zinc-600">
          Drag it left and the first dose climbs. Drag it right and the load falls away.
        </p>

        <div className="mt-8 rounded-2xl border border-white/10 bg-[#101018] p-4">
          <p className="text-[15px] text-zinc-100">{ester.name}</p>
          <p className="text-[12px] text-zinc-500">
            t½ {ester.halfLifeDays} d · {Math.round(mg)} mg / shot
          </p>
          <label className="mt-4 block text-[11px] uppercase tracking-widest text-zinc-600">Compound</label>
          <select
            value={esterId}
            onChange={(e) => {
              const next = FRONTLOAD_ESTERS.find((x) => x.id === e.target.value)!;
              setEsterId(next.id);
              const w = shotToWeekly(next.defaultMg, next.defaultInterval);
              setWeekly(w);
              setEvery(next.defaultInterval);
              setCurWeekly(w);
              setCurEvery(next.defaultInterval);
            }}
            className="mt-1 w-full rounded-lg border border-white/10 bg-[#08080d] px-2 py-2 text-[13px] outline-none"
          >
            {FRONTLOAD_ESTERS.map((e) => (
              <option key={e.id} value={e.id}>
                {e.name}
              </option>
            ))}
          </select>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <Stepper
              label="Target mg/wk"
              value={weekly}
              step={50}
              min={0}
              onChange={setWeekly}
            />
            <Stepper
              label="Every"
              value={every}
              step={0.5}
              min={0.5}
              display={formatEvery(every)}
              onChange={setEvery}
            />
          </div>
          <div className="mt-3 grid grid-cols-3 gap-1 rounded-xl bg-[#08080d] p-1">
            {(
              [
                ["none", "not using"],
                ["saturated", "saturated"],
                ["weeks-in", "N wks in"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setMode(id)}
                className={`rounded-lg px-1 py-1.5 text-[11px] ${
                  mode === id ? "bg-white/10 text-zinc-50" : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          {mode !== "none" ? (
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Stepper
                label="Currently mg/wk"
                value={curWeekly}
                step={50}
                min={0}
                onChange={setCurWeekly}
              />
              <Stepper
                label="Every"
                value={curEvery}
                step={0.5}
                min={0.5}
                display={formatEvery(curEvery)}
                onChange={setCurEvery}
              />
            </div>
          ) : null}
          {mode === "weeks-in" ? (
            <div className="mt-3">
              <Stepper label="Weeks in" value={weeksIn} step={0.5} min={0.5} onChange={setWeeksIn} />
            </div>
          ) : null}
        </div>
      </div>

      <div>
        <div className="grid gap-4 sm:grid-cols-3">
          <Stat k="First injection" v={`${Math.round(plan.first)}`} u="mg" s={`${plan.ratio.toFixed(2)}x the maintenance dose`} />
          <Stat k="At target" v={`${plan.atTargetDay}`} u="days" s={`${plan.soonerBy} days sooner than a flat start`} />
          <Stat k="Extra over flat" v={`+${Math.round(plan.extraOverFlat)}`} u="mg" s={`${Math.round(plan.loadTotal)} scheduled vs ${Math.round(plan.flatTotal)} flat`} />
        </div>

        <BloodLevelChart
          name={ester.name}
          loaded={loaded}
          flat={flat}
          targetAvg={targetAvg}
          shots={plan.shots}
          every={every}
          mg={Math.round(mg)}
        />

        <div className="mt-6 rounded-2xl border border-white/10 bg-[#101018] p-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">Per compound</p>
          <p className="mt-2 text-[15px] text-zinc-100">{ester.name}</p>
          <dl className="mt-4 space-y-2 text-[13px]">
            <div className="flex justify-between gap-4 border-b border-white/5 py-1.5">
              <dt className="text-zinc-500">Load window total</dt>
              <dd className="tabular-nums text-zinc-100">{Math.round(plan.loadTotal).toLocaleString("en-US")} mg</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-white/5 py-1.5">
              <dt className="text-zinc-500">Same window, flat</dt>
              <dd className="tabular-nums text-zinc-100">{Math.round(plan.flatTotal).toLocaleString("en-US")} mg</dd>
            </div>
            <div className="flex justify-between gap-4 py-1.5">
              <dt className="text-zinc-500">At target</dt>
              <dd className="tabular-nums text-zinc-100">Day {plan.atTargetDay}</dd>
            </div>
          </dl>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-white/10">
          <div className="flex justify-between px-4 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">
            <span>The schedule</span>
            <span>every injection, through to maintenance</span>
          </div>
          <table className="w-full text-left text-[13px]">
            <tbody>
              {Object.entries(weeksByKey).map(([week, shots]) => (
                <WeekRows key={week} week={Number(week)} shots={shots} />
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-[12px] text-zinc-600">
          {ester.name} {formatMg(mg)} mg every {every} days from here on. A decay visualiser, not a PK simulator. Single
          compartment, first-order elimination.
        </p>
      </div>
    </div>
  );
}

type LevelPt = { t: number; level: number };

function BloodLevelChart({
  name,
  loaded,
  flat,
  targetAvg,
  shots,
  every,
  mg,
}: {
  name: string;
  loaded: LevelPt[];
  flat: LevelPt[];
  targetAvg: number;
  shots: Array<{ day: number; dose: number; phase: string }>;
  every: number;
  mg: number;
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
  const tMin = loaded[0]?.t ?? 0;
  const tMax = Math.max(loaded.at(-1)?.t ?? 1, tMin + 1);
  const span = tMax - tMin;
  const yMax = Math.max(...loaded.map((p) => p.level), ...flat.map((p) => p.level), targetAvg, 1) * 1.08;
  const xOf = (t: number) => left + ((t - tMin) / span) * innerW;
  const yOf = (v: number) => top + innerH - (v / yMax) * innerH;
  const pathOf = (pts: LevelPt[]) =>
    pts
      .map((p, i) => `${i === 0 ? "M" : "L"}${xOf(p.t).toFixed(1)} ${yOf(p.level).toFixed(1)}`)
      .join(" ");
  const yTicks = [0.25, 0.5, 0.75, 1].map((f) => Math.round(yMax * f));
  const hi = hover ?? -1;
  const lp = hi >= 0 ? loaded[hi] : null;
  const fp = hi >= 0 ? flat[hi] : null;
  const firstMaint = shots.find((s) => s.phase === "maintenance");
  const loadShots = shots.filter((s) => s.phase === "load");
  const shown = loadShots.slice(-2).concat(firstMaint ? [firstMaint] : []);

  return (
    <div className="mt-8">
      <div className="space-y-3">
        {shown.map((s) => (
          <div key={`${s.phase}-${s.day}`}>
            {s.phase === "maintenance" ? (
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">
                Week {Math.ceil(s.day / 7)} maintenance
              </p>
            ) : null}
            <p className="text-[15px] text-zinc-200">
              Day {s.day} <span className="ml-3 tabular-nums text-zinc-400">{formatMg(s.dose)} mg</span>
            </p>
          </div>
        ))}
        <p className="text-[13px] text-zinc-500">
          {name} {formatMg(mg)} mg every {every} days from here on.
        </p>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0c0c12] p-4">
        <div className="flex items-baseline justify-between gap-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">{name}</p>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-600">the curve, not a lab</p>
        </div>
        <div className="relative mt-3">
          <svg
            viewBox={`0 0 ${w} ${h}`}
            className="w-full"
            onMouseLeave={() => setHover(null)}
            onMouseMove={(e) => {
              const box = e.currentTarget.getBoundingClientRect();
              const px = ((e.clientX - box.left) / box.width) * w;
              const t = tMin + ((px - left) / innerW) * span;
              let best = 0;
              let dist = Infinity;
              loaded.forEach((p, i) => {
                const d = Math.abs(p.t - t);
                if (d < dist) {
                  dist = d;
                  best = i;
                }
              });
              setHover(best);
            }}
          >
            {yTicks.map((v) => (
              <g key={v}>
                <line x1={left} x2={w - right} y1={yOf(v)} y2={yOf(v)} stroke="rgba(255,255,255,0.06)" />
                <text x={left - 8} y={yOf(v) + 4} textAnchor="end" fill="#71717a" fontSize="10" fontFamily="ui-monospace, monospace">
                  {v}
                </text>
              </g>
            ))}
            <line
              x1={left}
              x2={w - right}
              y1={yOf(targetAvg)}
              y2={yOf(targetAvg)}
              stroke="#52525b"
              strokeDasharray="2 6"
              strokeWidth="1.2"
              vectorEffect="nonScalingStroke"
            />
            <path
              d={pathOf(flat)}
              fill="none"
              stroke="#d4d4d8"
              strokeWidth="2.2"
              strokeDasharray="7 5"
              strokeLinecap="butt"
              vectorEffect="nonScalingStroke"
            />
            <path d={pathOf(loaded)} fill="none" stroke="#fafafa" strokeWidth="2.4" strokeLinecap="round" />
            {lp ? (
              <>
                <line x1={xOf(lp.t)} x2={xOf(lp.t)} y1={top} y2={top + innerH} stroke="rgba(255,255,255,0.22)" />
                {fp ? <circle cx={xOf(fp.t)} cy={yOf(fp.level)} r="3.4" fill="#d4d4d8" /> : null}
                <circle cx={xOf(lp.t)} cy={yOf(lp.level)} r="3.6" fill="#fafafa" />
              </>
            ) : null}
          </svg>
          {lp && fp ? (
            <div
              className="pointer-events-none absolute rounded-xl border border-white/10 bg-[#101018]/95 px-3 py-2 text-[12px] shadow-xl"
              style={{
                left: `${Math.min(78, Math.max(8, (xOf(lp.t) / w) * 100 - 12))}%`,
                top: 28,
              }}
            >
              <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">Day {Math.round(lp.t)}</p>
              <p className="mt-1.5 flex items-center gap-2 text-zinc-100">
                <span className="inline-block h-[2px] w-5 bg-zinc-100" />
                front-loaded{" "}
                <span className="tabular-nums">
                  {lp.level.toFixed(2)} AU / {lp.level.toFixed(2)} mg
                </span>
              </p>
              <p className="mt-1 flex items-center gap-2 text-zinc-400">
                <span className="inline-block w-5 border-t border-dashed border-zinc-400" />
                no load{" "}
                <span className="tabular-nums">
                  {fp.level.toFixed(2)} AU / {fp.level.toFixed(2)} mg
                </span>
              </p>
            </div>
          ) : null}
        </div>
        <div className="mt-3 flex flex-wrap gap-5 text-[12px] text-zinc-400">
          <span className="inline-flex items-center gap-2">
            <span className="h-[2px] w-6 bg-zinc-100" /> front-loaded
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-6 border-t-2 border-dashed border-zinc-300" /> no load
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-6 border-t border-dotted border-zinc-500" /> target average {targetAvg.toFixed(1)} AU
          </span>
        </div>
      </div>
    </div>
  );
}

function Stepper({
  label,
  value,
  onChange,
  step,
  min,
  display,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
  step: number;
  min: number;
  display?: string;
}) {
  const shown = display ?? String(Math.round(value * 100) / 100);
  return (
    <label className="text-[10px] uppercase tracking-widest text-zinc-600">
      {label}
      <span className="mt-1 flex items-center rounded-lg border border-white/10 bg-[#08080d]">
        <button
          type="button"
          className="px-2 py-1.5 text-zinc-500 hover:text-zinc-200"
          onClick={() => onChange(Math.max(min, Math.round((value - step) * 100) / 100))}
        >
          −
        </button>
        {display ? (
          <span className="w-full py-1.5 text-center text-[16px] text-zinc-50">{shown}</span>
        ) : (
          <input
            type="number"
            value={Math.round(value * 100) / 100}
            onChange={(e) => onChange(Number(e.target.value) || 0)}
            className="w-full bg-transparent py-1.5 text-center text-[16px] text-zinc-50 outline-none"
          />
        )}
        <button
          type="button"
          className="px-2 py-1.5 text-zinc-500 hover:text-zinc-200"
          onClick={() => onChange(Math.round((value + step) * 100) / 100)}
        >
          +
        </button>
      </span>
    </label>
  );
}

function Stat({ k, v, u, s }: { k: string; v: string; u: string; s: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#101018] p-4">
      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">{k}</p>
      <p className="mt-2 text-4xl text-zinc-50">
        {v}
        <span className="ml-1 text-[13px] text-zinc-500">{u}</span>
      </p>
      <p className="mt-2 text-[12px] text-zinc-500">{s}</p>
    </div>
  );
}

function WeekRows({
  week,
  shots,
}: {
  week: number;
  shots: { day: number; dose: number; phase: string }[];
}) {
  const load = shots.some((s) => s.phase === "load");
  return (
    <>
      <tr className="bg-white/[0.03] text-[11px] uppercase tracking-widest text-zinc-600">
        <td className="px-4 py-2" colSpan={2}>
          Week {week} {load ? "load window" : "maintenance"}
        </td>
      </tr>
      {shots.map((s) => (
        <tr key={s.day} className="border-t border-white/5">
          <td className="px-4 py-2 text-zinc-400">Day {s.day}</td>
          <td className="px-4 py-2 text-zinc-100">{formatMg(s.dose)} mg</td>
        </tr>
      ))}
    </>
  );
}

function groupBy<T>(arr: T[], fn: (x: T) => number) {
  const out: Record<number, T[]> = {};
  for (const x of arr) {
    const k = fn(x);
    (out[k] ??= []).push(x);
  }
  return out;
}
