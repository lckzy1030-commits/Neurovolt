import { getCompound } from "@/data/compounds";
import { COGNITION_STACKS } from "./stacks";
import type { CognitionStack } from "./types";

export type { CognitionStack, StackMember, EvidenceRung, StackCategory, StimulantLoad } from "./types";
export {
  STACK_CATEGORY_LABEL,
  EVIDENCE_RUNG_LABEL,
  STIMULANT_LABEL,
  TOC,
} from "./types";
export { COGNITION_STACKS, getCognitionStack } from "./stacks";

export function memberInArchive(slug: string) {
  return Boolean(getCompound(slug));
}

export function archiveTally(stack: CognitionStack) {
  const total = stack.members.length;
  const inArchive = stack.members.filter((m) => memberInArchive(m.slug)).length;
  return { total, inArchive };
}

export function stacksForCompound(slug: string) {
  return COGNITION_STACKS.filter(
    (s) =>
      s.members.some((m) => m.slug === slug) ||
      s.members.some((m) => m.alternatives?.some((a) => a.slug === slug)),
  );
}

export function stacksForRegion(regionId: string) {
  return COGNITION_STACKS.filter(
    (s) =>
      s.atlasRegions?.includes(regionId) ||
      s.members.some((m) => m.atlasRegions?.includes(regionId)),
  );
}

export function stacksForBodyZone(zoneId: string) {
  if (zoneId === "nervous") {
    return COGNITION_STACKS.filter((s) => (s.atlasRegions?.length ?? 0) > 0);
  }
  return COGNITION_STACKS.filter((s) => s.bodyZones?.includes(zoneId));
}

export function relatedStacks(stack: CognitionStack) {
  const ids = new Set(stack.related ?? []);
  return COGNITION_STACKS.filter((s) => s.slug !== stack.slug && ids.has(s.slug));
}
