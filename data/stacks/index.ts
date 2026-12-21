import { getCompound } from "@/data/compounds";
import raw from "./protocols.json";
import type { ProtocolStack } from "./types";

export type {
  ProtocolCompound,
  ProtocolFaq,
  ProtocolGoal,
  ProtocolNote,
  ProtocolRoute,
  ProtocolStack,
  ProtocolStim,
  ProtocolSwap,
} from "./types";
export {
  PROTOCOL_GOAL_LABEL,
  PROTOCOL_GOALS,
  PROTOCOL_ROUTE_LABEL,
  PROTOCOL_STIM_LABEL,
  PROTOCOL_TOC,
} from "./types";

export const PROTOCOL_STACKS = raw as ProtocolStack[];

export function getProtocolStack(slug: string) {
  return PROTOCOL_STACKS.find((s) => s.slug === slug);
}

export function memberInArchive(slug: string) {
  return Boolean(getCompound(slug));
}

export function archiveTally(stack: ProtocolStack) {
  const total = stack.compounds.length;
  const inArchive = stack.compounds.filter((m) => memberInArchive(m.slug)).length;
  return { total, inArchive };
}

export function protocolsForCompound(slug: string) {
  return PROTOCOL_STACKS.filter(
    (s) =>
      s.compounds.some((m) => m.slug === slug) ||
      s.compounds.some((m) => m.swaps.some((a) => a.slug === slug)) ||
      s.mitigations.some((m) => m.slug === slug) ||
      s.tools.some((m) => m.slug === slug),
  );
}

export function relatedProtocols(stack: ProtocolStack) {
  return PROTOCOL_STACKS.filter((s) => s.slug !== stack.slug && s.goal === stack.goal).slice(0, 3);
}

export function avoidCompoundIndex() {
  const map = new Map<string, string>();
  for (const s of PROTOCOL_STACKS) {
    for (const c of s.compounds) {
      if (!map.has(c.slug)) map.set(c.slug, c.name);
      for (const swap of c.swaps) {
        if (!map.has(swap.slug)) map.set(swap.slug, swap.name);
      }
    }
  }
  return [...map.entries()].map(([slug, name]) => ({ slug, name }));
}
