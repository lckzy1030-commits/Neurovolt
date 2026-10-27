"use client";

import { REST_PRESETS, formatClock } from "@/lib/workout";

export function RestTimer({
  remaining,
  preset,
  onPreset,
  onSkip,
}: {
  remaining: number;
  preset: number;
  onPreset: (sec: number) => void;
  onSkip: () => void;
}) {
  const active = remaining > 0;
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t px-4 py-3 backdrop-blur-xl ${
        active ? "border-amber-400/35 bg-[#120e08]/95" : "border-white/10 bg-[#08080d]/95"
      }`}
    >
      <div className="mx-auto flex max-w-[720px] items-center gap-3">
        <p className={`min-w-[4.6rem] font-mono text-2xl tabular-nums ${active ? "text-amber-300" : "text-zinc-500"}`}>
          {formatClock(active ? remaining : preset)}
        </p>
        <div className="flex flex-1 flex-wrap gap-1.5">
          {REST_PRESETS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => onPreset(s)}
              className={`rounded-full px-2.5 py-1 font-mono text-[11px] ${
                preset === s ? "bg-amber-400 text-zinc-950" : "bg-white/8 text-zinc-400 hover:bg-white/12"
              }`}
            >
              {s}s
            </button>
          ))}
        </div>
        {active ? (
          <button
            type="button"
            onClick={onSkip}
            className="rounded-full border border-white/15 px-3 py-1.5 text-[12px] text-zinc-300 hover:bg-white/8"
          >
            Passer
          </button>
        ) : (
          <p className="hidden text-[11px] text-zinc-600 sm:block">Repos</p>
        )}
      </div>
    </div>
  );
}
