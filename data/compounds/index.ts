import type { Compound } from "@/lib/types";
import { PEPTIDE_COMPOUNDS } from "./peptides";
import { NOOTROPIC_COMPOUNDS } from "./nootropics";
import { METABOLIC_COMPOUNDS } from "./metabolic";
import { STIMULANT_COMPOUNDS } from "./stimulants";
import { RESEARCH_COMPOUNDS } from "./research";
import { ADJUNCT_COMPOUNDS } from "./adjuncts";
import { ANABOLIC_COMPOUNDS } from "./anabolics";
import { ANABOLIC_ESTER_COMPOUNDS } from "./anabolic-esters";
import { ANABOLIC_EXTRA_COMPOUNDS } from "./anabolic-extra";
import { AUXILIARY_COMPOUNDS } from "./auxiliaries";
import { COSMETIC_COMPOUNDS } from "./cosmetics";
import { PEPTIDE_EXTRA_COMPOUNDS } from "./peptides-extra";
import { MISSING_COMPOUNDS } from "./missing";
import { STACK_ROSTER_COMPOUNDS } from "./stack-roster";
import { enrichCompound } from "./enrich";
import { deepen } from "./depth";

/**
 * Corpus local. Contenu éducatif, usage recherche uniquement. Pas un conseil médical.
 */
export const COMPOUNDS: Compound[] = [
  ...PEPTIDE_COMPOUNDS,
  ...NOOTROPIC_COMPOUNDS,
  ...METABOLIC_COMPOUNDS,
  ...STIMULANT_COMPOUNDS,
  ...RESEARCH_COMPOUNDS,
  ...ADJUNCT_COMPOUNDS,
  ...ANABOLIC_COMPOUNDS,
  ...ANABOLIC_ESTER_COMPOUNDS,
  ...ANABOLIC_EXTRA_COMPOUNDS,
  ...AUXILIARY_COMPOUNDS,
  ...COSMETIC_COMPOUNDS,
  ...PEPTIDE_EXTRA_COMPOUNDS,
  ...MISSING_COMPOUNDS,
  ...STACK_ROSTER_COMPOUNDS,
]
  .map(enrichCompound)
  .map(deepen)
  .sort((a, b) => b.popularity - a.popularity);

export function getCompound(slug: string) {
  return COMPOUNDS.find((c) => c.slug === slug);
}

export function getCompoundsByRegion(regionId: string) {
  return COMPOUNDS.filter((c) => c.brainRegions.some((b) => b.regionId === regionId));
}

export function getCompoundsByReceptor(query: string) {
  const q = query.toLowerCase();
  return COMPOUNDS.filter((c) =>
    c.receptors.some(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.family.toLowerCase().includes(q) ||
        r.action.toLowerCase().includes(q),
    ),
  );
}

export function getCompoundsBySystem(system: string) {
  if (system === "Tous" || system === "all") return COMPOUNDS;
  return COMPOUNDS.filter((c) => c.systems.includes(system as Compound["systems"][number]));
}

export const ALL_RECEPTORS = Array.from(
  new Set(COMPOUNDS.flatMap((c) => c.receptors.map((r) => r.name))),
).sort();

export const ALL_TAGS = Array.from(new Set(COMPOUNDS.flatMap((c) => c.tags))).sort();
export const ALL_SYSTEMS = Array.from(new Set(COMPOUNDS.flatMap((c) => c.systems))).sort();
