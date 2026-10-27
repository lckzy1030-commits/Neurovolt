import type { EvidenceRung } from "@/data/cognition";
import { EVIDENCE_RUNG_LABEL } from "@/data/cognition";

export function EvidenceBar({
  rung,
  caption,
}: {
  rung: EvidenceRung;
  caption?: string;
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="flex gap-0.5" aria-label={`${rung} of 4`}>
        {([1, 2, 3, 4] as const).map((i) => (
          <span
            key={i}
            className={`h-2.5 w-2.5 rounded-[2px] ${i <= rung ? "bg-zinc-100" : "bg-white/10"}`}
          />
        ))}
      </span>
      {caption ? <span className="text-[11px] text-zinc-500">{caption}</span> : (
        <span className="text-[11px] text-zinc-500">{EVIDENCE_RUNG_LABEL[rung]}</span>
      )}
    </div>
  );
}
