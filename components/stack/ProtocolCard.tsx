"use client";

import Link from "next/link";
import { memberInArchive } from "@/data/stacks";
import { PROTOCOL_GOAL_LABEL, PROTOCOL_STIM_LABEL, type ProtocolGoal, type ProtocolRoute, type ProtocolStim } from "@/data/stacks/types";

export type HubCard = {
  href: string;
  slug: string;
  name: string;
  dek: string;
  goal: ProtocolGoal;
  stim: ProtocolStim;
  route: ProtocolRoute;
  compounds: { slug: string; name: string }[];
};

export function ProtocolCard({ stack, index }: { stack: HubCard; index: number }) {
  const total = stack.compounds.length;
  const inArchive = stack.compounds.filter((m) => memberInArchive(m.slug)).length;
  const n = String(index + 1).padStart(2, "0");

  return (
    <article className="flex flex-col rounded-2xl border border-white/[0.07] bg-[#101018]/90 p-5">
      <div className="flex items-start justify-between gap-3">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">
          {n} · {PROTOCOL_GOAL_LABEL[stack.goal]}
        </p>
        <span className="rounded border border-white/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
          {PROTOCOL_STIM_LABEL[stack.stim]}
        </span>
      </div>
      <h2 className="mt-3 text-[1.25rem] font-medium tracking-tight text-zinc-50">{stack.name}</h2>
      <p className="mt-2 flex-1 text-[13px] leading-relaxed text-zinc-500">{stack.dek}</p>
      <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
        <span className="flex max-w-[55%] flex-wrap gap-1" title="Filled = in the vault">
          {stack.compounds.map((m) => (
            <span
              key={`${m.slug}-${m.name}`}
              className={`h-2.5 w-2.5 rounded-[2px] ${memberInArchive(m.slug) ? "bg-zinc-100" : "border border-white/25"}`}
            />
          ))}
        </span>
        <span className="shrink-0 text-right text-[12px] text-zinc-500">
          {total} compounds
          <span className="mt-0.5 block text-zinc-600">
            {inArchive} in archive · {stack.route}
          </span>
        </span>
      </div>
      <Link href={stack.href} className="mt-4 text-[13px] text-cyan-300/90 hover:text-cyan-200">
        open this stack →
      </Link>
    </article>
  );
}
