import type { Compound } from "@/lib/types";
import { EVIDENCE_LABEL, SYSTEM_LABEL } from "@/lib/types";

function pkDays(halfLife: string): number | null {
  const week = halfLife.match(/(\d+(?:[.,]\d+)?)\s*(?:j|d|jour)/i);
  const hour = halfLife.match(/(\d+(?:[.,]\d+)?)\s*h/i);
  if (week) return parseFloat(week[1].replace(",", "."));
  if (hour) return parseFloat(hour[1].replace(",", ".")) / 24;
  return null;
}

export function FicheSignals({ compound }: { compound: Compound }) {
  const days = pkDays(compound.halfLife);
  const ev = compound.evidenceOverall;
  const systems = compound.systems.slice(0, 6);
  const receptors = compound.receptors.slice(0, 6);

  return (
    <section className="mt-10">
      <h2 className="text-[1.15rem] text-zinc-100">Signaux</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-[#101018] p-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">Evidence</p>
          <p className="mt-2 text-[13px] text-zinc-200">{EVIDENCE_LABEL[ev]}</p>
          <div className="mt-3 flex gap-1">
            {([1, 2, 3, 4, 5] as const).map((n) => (
              <span
                key={n}
                className="h-1.5 flex-1 rounded-full"
                style={{ background: n <= ev ? "#22d3ee" : "rgba(255,255,255,0.08)" }}
              />
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#101018] p-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">PK strip</p>
          <p className="mt-2 text-[13px] text-zinc-200">
            {days != null ? `~${days < 1 ? `${Math.round(days * 24)} h` : `${days} j`} parsed` : compound.halfLife}
          </p>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full bg-cyan-400/80"
              style={{ width: `${Math.min(100, days != null ? (Math.log10(days + 0.2) + 1) * 38 : 28)}%` }}
            />
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#101018] p-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">Routes</p>
          <ul className="mt-2 space-y-1 text-[12px] text-zinc-300">
            {compound.bioavailability.slice(0, 3).map((b) => (
              <li key={b.route}>
                <span className="text-zinc-100">{b.route}</span>
                <span className="text-zinc-500"> · {b.estimate}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {receptors.length ? (
        <div className="mt-3 rounded-2xl border border-white/10 bg-[#101018] p-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">Receptors</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {receptors.map((r) => (
              <span key={r.name} className="rounded-full border border-cyan-400/20 px-2.5 py-1 text-[11px] text-cyan-100">
                {r.name}
                <span className="ml-1 text-zinc-500">{r.action}</span>
              </span>
            ))}
          </div>
        </div>
      ) : null}
      {systems.length ? (
        <p className="mt-3 font-mono text-[10px] uppercase tracking-widest text-zinc-600">
          {systems.map((s) => SYSTEM_LABEL[s]).join(" · ")}
        </p>
      ) : null}
    </section>
  );
}
