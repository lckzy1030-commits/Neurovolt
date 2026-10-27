"use client";

import { useMemo, useState } from "react";
import { FRONTLOAD_ESTERS } from "@/lib/frontload";
import { RelatedTools } from "@/components/layout/RelatedTools";

type Row = {
  id: string;
  esterId: string;
  dose: number;
  every: number;
  weeks: number;
};

const COLORS = ["#67e8f9", "#a78bfa", "#f9a8d4", "#86efac"];

export function CyclePlotter() {
  const [rows, setRows] = useState<Row[]>([
    { id: "a", esterId: "test-e", dose: 250, every: 3.5, weeks: 12 },
  ]);

  const series = useMemo(() => {
    const days = Math.max(...rows.map((r) => r.weeks * 7), 7);
    const xs = Array.from({ length: days + 1 }, (_, d) => d);
    return rows.map((row, i) => {
      const ester = FRONTLOAD_ESTERS.find((e) => e.id === row.esterId)!;
      const k = Math.log(2) / ester.halfLifeDays;
      const points = xs.map((day) => {
        let level = 0;
        for (let t = 0; t <= row.weeks * 7; t += row.every) {
          if (t <= day) level += row.dose * Math.exp(-k * (day - t));
        }
        return level;
      });
      return { row, ester, color: COLORS[i % COLORS.length], points, max: Math.max(...points, 1) };
    });
  }, [rows]);

  const globalMax = Math.max(...series.map((s) => s.max), 1);
  const w = 640;
  const h = 220;

  return (
    <div>
      <h1 className="text-[2rem] font-medium tracking-tight">cycle plotter</h1>
      <p className="mt-2 text-[14px] text-zinc-500">plot ester levels across a run. first-order decay, not a lab.</p>

      <svg viewBox={`0 0 ${w} ${h}`} className="mt-8 w-full rounded-2xl border border-white/10 bg-[#101018]">
        {series.map((s) => {
          const d = s.points
            .map((y, i) => {
              const x = (i / (s.points.length - 1)) * (w - 40) + 20;
              const yy = h - 20 - (y / globalMax) * (h - 40);
              return `${i === 0 ? "M" : "L"}${x} ${yy}`;
            })
            .join(" ");
          return <path key={s.row.id} d={d} fill="none" stroke={s.color} strokeWidth="2" />;
        })}
      </svg>

      <div className="mt-6 space-y-3">
        {rows.map((row, i) => (
          <div key={row.id} className="grid gap-2 rounded-2xl border border-white/10 p-3 sm:grid-cols-5">
            <select
              value={row.esterId}
              onChange={(e) =>
                setRows((rs) => rs.map((r) => (r.id === row.id ? { ...r, esterId: e.target.value } : r)))
              }
              className="rounded-lg bg-[#101018] px-2 py-2 text-[13px] outline-none"
            >
              {FRONTLOAD_ESTERS.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.name}
                </option>
              ))}
            </select>
            <Num label="mg / shot" value={row.dose} onChange={(n) => patch(setRows, row.id, { dose: n })} />
            <Num label="every (d)" value={row.every} onChange={(n) => patch(setRows, row.id, { every: n })} />
            <Num label="weeks" value={row.weeks} onChange={(n) => patch(setRows, row.id, { weeks: n })} />
            <div className="flex items-center justify-between gap-2">
              <span className="h-2 w-8 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />
              {rows.length > 1 ? (
                <button type="button" className="text-[12px] text-zinc-500" onClick={() => setRows((rs) => rs.filter((r) => r.id !== row.id))}>
                  remove
                </button>
              ) : null}
            </div>
          </div>
        ))}
      </div>
      {rows.length < 4 ? (
        <button
          type="button"
          className="mt-4 text-[13px] text-cyan-300"
          onClick={() =>
            setRows((rs) => [
              ...rs,
              {
                id: crypto.randomUUID(),
                esterId: "primo-e",
                dose: 200,
                every: 3.5,
                weeks: 12,
              },
            ])
          }
        >
          + add compound
        </button>
      ) : null}
      <RelatedTools exclude="/cycle-plotter" />
    </div>
  );
}

function Num({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
}) {
  return (
    <label className="text-[11px] text-zinc-500">
      {label}
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(Number(e.target.value) || 0)}
        className="mt-1 w-full rounded-lg bg-[#101018] px-2 py-1.5 text-[13px] text-zinc-100 outline-none"
      />
    </label>
  );
}

function patch(
  setRows: React.Dispatch<React.SetStateAction<Row[]>>,
  id: string,
  partial: Partial<Row>,
) {
  setRows((rs) => rs.map((r) => (r.id === id ? { ...r, ...partial } : r)));
}
