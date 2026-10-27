"use client";

import { useMemo, useState } from "react";
import { SYRINGES, peptideMath } from "@/lib/peptide";

const PEP = [5, 10, 15];
const WATER = [1, 2, 3, 5];
const DOSE = [50, 100, 250, 500];

export function PeptideCalculator() {
  const [syringe, setSyringe] = useState(100);
  const [peptideMg, setPeptideMg] = useState(5);
  const [waterMl, setWaterMl] = useState(2);
  const [doseMcg, setDoseMcg] = useState(250);
  const [otherPep, setOtherPep] = useState(false);
  const [otherWater, setOtherWater] = useState(false);
  const [otherDose, setOtherDose] = useState(false);

  const m = peptideMath({ peptideMg, waterMl, doseMcg, syringeUnits: syringe });
  const syr = SYRINGES.find((s) => s.units === syringe) ?? SYRINGES[2];
  const units = Math.max(0, m.units);
  const barrelPct = Math.min(100, Math.max(0, m.barrel));
  const fill = Math.min(100, (units / syr.units) * 100);

  return (
    <div>
      <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-600">Reconstitution tool</p>
      <h1 className="text-[2rem] font-medium tracking-tight">peptide calculator</h1>
      <p className="mt-2 max-w-2xl text-[14px] text-zinc-500">
        Units on a U-100 insulin syringe for any vial, water and dose. Photograph of a real barrel — not a rectangle.
      </p>

      <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600">Syringe</p>
      <div className="mt-2 grid gap-2 sm:grid-cols-3">
        {SYRINGES.map((s) => (
          <button
            key={s.units}
            type="button"
            onClick={() => setSyringe(s.units)}
            className={`flex items-center gap-3 overflow-hidden rounded-2xl border px-3 py-2.5 text-left ${
              syringe === s.units ? "border-indigo-400/70 bg-indigo-500/15" : "border-white/10 bg-[#101018]"
            }`}
          >
            <span className="relative h-10 w-[5.2rem] shrink-0 overflow-hidden rounded-md bg-white">
              <img
                src="/tools/insulin-syringe.jpg"
                alt=""
                className="h-full w-[9rem] max-w-none object-cover"
                style={{
                  objectPosition: s.units === 100 ? "12% 50%" : s.units === 50 ? "36% 50%" : "58% 50%",
                }}
              />
            </span>
            <span>
              <span className="block text-[14px] text-zinc-100">{s.label}</span>
              <span className="text-[11px] text-zinc-500">{s.units} units · U-100</span>
            </span>
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_1fr_1.2fr]">
        <VialCard
          src="/tools/vial-peptide-tight.jpg"
          banner="PEPTIDE"
          amount={`${peptideMg}MG`}
          lines={["99% Purity", "Research Use Only"]}
          accent="#ea580c"
          size={{ w: 368, h: 760 }}
          box={{ x: 52, y: 314, w: 262, h: 306 }}
        />
        <VialCard
          src="/tools/vial-bac-tight.jpg"
          banner="BAC WATER"
          amount={`${waterMl}ML`}
          lines={["0.9% benzyl alcohol", "Sterile diluent"]}
          accent="#0e7490"
          size={{ w: 368, h: 740 }}
          box={{ x: 56, y: 352, w: 228, h: 240 }}
        />

        <div className="rounded-2xl border border-white/10 bg-[#101018] p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">Pull the syringe to</p>
          <p className="mt-1 text-5xl font-medium tabular-nums text-zinc-50">
            {Math.round(units)}
            <span className="ml-2 text-[13px] font-normal uppercase tracking-widest text-zinc-500">units</span>
          </p>
          <p className="mt-1 text-[12px] text-zinc-500">
            {m.drawMl.toFixed(2)} ml on a {syr.label} U-100
          </p>

          <SchematicSyringe units={units} max={syr.units} />
          <PhotoSyringe units={units} max={syr.units} />

          <div className="mt-4">
            <div className="relative h-1.5 rounded-full bg-white/10">
              <div className="absolute left-0 top-0 h-1.5 rounded-full bg-indigo-500" style={{ width: `${barrelPct}%` }} />
            </div>
            <div className="mt-1 flex justify-between font-mono text-[9px] uppercase tracking-widest text-zinc-600">
              <span>0</span>
              <span>{barrelPct.toFixed(0)}% of barrel</span>
              <span>100</span>
            </div>
          </div>

          <dl className="mt-6 space-y-2 text-[13px] text-zinc-400">
            <div className="flex justify-between">
              <dt>concentration</dt>
              <dd className="tabular-nums text-zinc-200">{Math.round(m.concentration).toLocaleString("en-US")} mcg/ml</dd>
            </div>
            <div className="flex justify-between">
              <dt>draw volume</dt>
              <dd className="tabular-nums text-zinc-200">{m.drawMl.toFixed(3)} ml</dd>
            </div>
            <div className="flex justify-between">
              <dt>doses per vial</dt>
              <dd className="tabular-nums text-zinc-200">{m.doses.toFixed(1)}</dd>
            </div>
            <div className="flex justify-between">
              <dt>fill</dt>
              <dd className="tabular-nums text-zinc-200">
                {fill.toFixed(0)}% · {syr.label}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="mt-2 grid gap-4 lg:grid-cols-2">
        <ChipRow
          label="Peptide in vial"
          values={PEP}
          unit="mg"
          current={peptideMg}
          other={otherPep}
          onOther={() => setOtherPep(true)}
          onPick={(n) => {
            setOtherPep(false);
            setPeptideMg(n);
          }}
          onCustom={setPeptideMg}
        />
        <ChipRow
          label="Bacteriostatic water"
          values={WATER}
          unit="ml"
          current={waterMl}
          other={otherWater}
          onOther={() => setOtherWater(true)}
          onPick={(n) => {
            setOtherWater(false);
            setWaterMl(n);
          }}
          onCustom={setWaterMl}
        />
      </div>
      <ChipRow
        label="Dose per injection"
        values={DOSE}
        unit="mcg"
        current={doseMcg}
        other={otherDose}
        onOther={() => setOtherDose(true)}
        onPick={(n) => {
          setOtherDose(false);
          setDoseMcg(n);
        }}
        onCustom={setDoseMcg}
      />

      <p className="mt-8 max-w-2xl text-[11px] leading-relaxed text-zinc-600">
        Syringe photograph: Wesalius, Wikimedia Commons, CC BY 4.0 (U-100, plunger left, needle right). Vials are original
        NeuroVault stills with NV labels. Arithmetic only, not a protocol.
      </p>
    </div>
  );
}

function VialCard({
  src,
  banner,
  amount,
  lines,
  accent,
  size,
  box,
}: {
  src: string;
  banner: string;
  amount: string;
  lines: string[];
  accent: string;
  size: { w: number; h: number };
  box: { x: number; y: number; w: number; h: number };
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#d4d4d8]">
      <div className="relative">
        <img src={src} alt="" width={size.w} height={size.h} className="block h-auto w-full" />
        <div
          className="pointer-events-none absolute box-border flex flex-col overflow-hidden text-center"
          style={{
            top: `${(box.y / size.h) * 100}%`,
            left: `${(box.x / size.w) * 100}%`,
            width: `${(box.w / size.w) * 100}%`,
            height: `${(box.h / size.h) * 100}%`,
            containerType: "size",
          }}
        >
          <div className="flex items-center justify-center gap-[0.32em] pt-[8%]">
            <span
              className="grid place-items-center rounded-[0.12em] bg-cyan-800 font-black leading-none text-white"
              style={{ width: "7.4cqh", height: "7.4cqh", fontSize: "5cqh" }}
            >
              N
            </span>
            <span className="font-semibold tracking-[0.18em] text-zinc-500" style={{ fontSize: "5.2cqh" }}>
              NEUROVAULT
            </span>
          </div>
          <div
            className="mx-[6%] mt-[6%] font-extrabold tracking-[0.14em] text-white"
            style={{ background: accent, fontSize: "8cqh", padding: "4.5% 0" }}
          >
            {banner}
          </div>
          <p className="mt-[8%] font-extrabold leading-none tracking-tight text-zinc-900" style={{ fontSize: "14cqh" }}>
            {amount}
          </p>
          <div className="mt-[5%] space-y-[0.1em] leading-tight text-zinc-500" style={{ fontSize: "5cqh" }}>
            {lines.map((l) => (
              <p key={l}>{l}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function SchematicSyringe({ units, max }: { units: number; max: number }) {
  const ticks = useMemo(() => {
    const step = max <= 30 ? 5 : max <= 50 ? 10 : 20;
    const out: number[] = [];
    for (let n = max; n >= 0; n -= step) out.push(n);
    return out;
  }, [max]);
  const fill = Math.min(1, Math.max(0, units / max));
  const barrelX = 48;
  const barrelW = 220;
  const needleX = barrelX + barrelW;
  const liquidW = fill * barrelW;
  const liquidX = needleX - liquidW;

  return (
    <div className="mt-5">
      <svg viewBox="0 0 320 72" className="w-full" aria-hidden>
        <rect x="8" y="28" width="28" height="16" rx="2" fill="#d4d4d8" />
        <rect x="34" y="22" width="10" height="28" rx="1.5" fill="#e4e4e7" />
        <rect x={barrelX} y="24" width={barrelW} height="24" rx="3" fill="#f4f4f5" stroke="#a1a1aa" strokeWidth="1.2" />
        <rect x={liquidX} y="26" width={Math.max(liquidW, 0)} height="20" fill="#6366f1" opacity="0.55" />
        <rect
          x={liquidX - 6}
          y="27"
          width="8"
          height="18"
          rx="1"
          fill="#18181b"
        />
        <rect x={needleX} y="33" width="36" height="6" rx="1" fill="#f97316" />
        <polygon points={`${needleX + 36},36 ${needleX + 48},36 ${needleX + 36},33`} fill="#fb923c" />
        {ticks.map((t, i) => {
          const x = barrelX + (i / (ticks.length - 1)) * barrelW;
          return (
            <g key={t}>
              <line x1={x} y1="24" x2={x} y2="30" stroke="#3f3f46" strokeWidth="1" />
              <text x={x} y="18" textAnchor="middle" fontSize="7" fill="#71717a" fontFamily="ui-monospace, monospace">
                {t}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function PhotoSyringe({ units, max }: { units: number; max: number }) {
  const fill = Math.min(1, Math.max(0, units / max));
  // Tight U-100 photo: 100 is ~32.8%, black stopper begins ~70%. Never paint the bung or orange cap.
  const barrelLeft = 32.8;
  const barrelRight = 69.4;
  const left = barrelLeft + (1 - fill) * (barrelRight - barrelLeft);
  const width = fill <= 0 ? 0 : Math.max(0.9, barrelRight - left);

  return (
    <div id="photo-syringe" className="relative mt-1 overflow-hidden rounded-lg bg-white">
      <img
        src="/tools/insulin-syringe-tight.jpg"
        alt="U-100 insulin syringe, plunger left, needle right"
        className="block h-auto w-full"
      />
      {width > 0 ? (
        <div
          className="pointer-events-none absolute rounded-[1px] bg-indigo-500/50"
          style={{
            left: `${left}%`,
            width: `${width}%`,
            top: "47%",
            height: "24%",
          }}
        />
      ) : null}
    </div>
  );
}

function ChipRow({
  label,
  values,
  unit,
  current,
  other,
  onPick,
  onOther,
  onCustom,
}: {
  label: string;
  values: number[];
  unit: string;
  current: number;
  other: boolean;
  onPick: (n: number) => void;
  onOther: () => void;
  onCustom: (n: number) => void;
}) {
  return (
    <div className="mt-6">
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600">{label}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {values.map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => onPick(n)}
            className={`rounded-full px-4 py-2 text-[13px] ${
              !other && current === n ? "bg-indigo-500 text-white" : "bg-white/5 text-zinc-300"
            }`}
          >
            {n} {unit}
          </button>
        ))}
        <button
          type="button"
          onClick={onOther}
          className={`rounded-full px-4 py-2 text-[13px] ${other ? "bg-indigo-500 text-white" : "bg-white/5 text-zinc-300"}`}
        >
          other
        </button>
        {other ? (
          <input
            type="number"
            value={current}
            onChange={(e) => onCustom(Number(e.target.value) || 0)}
            className="w-24 rounded-full border border-white/15 bg-transparent px-3 text-[13px] outline-none"
          />
        ) : null}
      </div>
    </div>
  );
}
