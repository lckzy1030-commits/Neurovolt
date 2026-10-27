import { COMPOUNDS } from "@/data/compounds";
import type { Compound } from "@/lib/types";

export type ArchiveFamilyId =
  | "peptides"
  | "sarms"
  | "fat-loss"
  | "nootropics"
  | "hormonal"
  | "hair-skin"
  | "anabolics"
  | "adjuncts";

export type ArchiveGroup = {
  id: string;
  label: string;
  match: (c: Compound) => boolean;
};

export type ArchiveFamily = {
  id: ArchiveFamilyId;
  label: string;
  match: (c: Compound) => boolean;
  groups: ArchiveGroup[];
};

const cat = (c: Compound, ...ids: string[]) => ids.includes(c.category);
const klass = (c: Compound, ...ids: string[]) => !!c.klass && ids.includes(c.klass);
const fam = (c: Compound, ...ids: string[]) => !!c.family && ids.includes(c.family);

export const ARCHIVE_FAMILIES: ArchiveFamily[] = [
  {
    id: "peptides",
    label: "Peptides",
    match: (c) =>
      fam(c, "peptide") ||
      cat(c, "peptide", "incretin", "secretagogue", "copper-peptide"),
    groups: [
      { id: "healing", label: "Healing / recovery", match: (c) => klass(c, "healing") },
      {
        id: "gh",
        label: "Growth hormone / secretagogues",
        match: (c) => klass(c, "secretagogue") || cat(c, "secretagogue"),
      },
      {
        id: "incretin",
        label: "Weight loss / GLP-1s",
        match: (c) => klass(c, "incretin") || cat(c, "incretin"),
      },
      {
        id: "performance",
        label: "Performance peptides",
        match: (c) => klass(c, "peptide-performance"),
      },
      { id: "research", label: "Research peptides", match: (c) => klass(c, "research") },
      {
        id: "other-pep",
        label: "Other peptides",
        match: () => true,
      },
    ],
  },
  {
    id: "sarms",
    label: "SARMs",
    match: (c) => cat(c, "sarm") || klass(c, "sarm"),
    groups: [{ id: "all-sarms", label: "All SARMs", match: () => true }],
  },
  {
    id: "fat-loss",
    label: "Fat loss & metabolic",
    match: (c) =>
      klass(c, "metabolic") ||
      (c.usage?.includes("metabolic") ?? false) ||
      cat(c, "research-ligand") && (c.summary.toLowerCase().includes("fat") || c.tags.includes("metabolic")),
    groups: [{ id: "all-meta", label: "Metabolic agents", match: () => true }],
  },
  {
    id: "nootropics",
    label: "Nootropics",
    match: (c) =>
      fam(c, "nootropic") ||
      cat(c, "nootropic", "stimulant", "racetam-adjacent", "fungal") ||
      klass(c, "cognitive"),
    groups: [
      { id: "cognitive", label: "Cognitive", match: (c) => klass(c, "cognitive") || cat(c, "nootropic", "racetam-adjacent") },
      { id: "stim", label: "Stimulants / arousal", match: (c) => cat(c, "stimulant") },
      { id: "other-noot", label: "Other nootropics", match: () => true },
    ],
  },
  {
    id: "hormonal",
    label: "Hormonal support",
    match: (c) => klass(c, "pct") || (c.usage?.includes("pct") ?? false),
    groups: [{ id: "pct", label: "PCT / SERMs / AI", match: () => true }],
  },
  {
    id: "hair-skin",
    label: "Hair & skin",
    match: (c) =>
      fam(c, "cosmetic") || cat(c, "topical") || klass(c, "skin", "hair", "skin-hair"),
    groups: [
      { id: "hair", label: "Hair", match: (c) => klass(c, "hair", "skin-hair") },
      { id: "skin", label: "Skin", match: (c) => klass(c, "skin", "skin-hair") },
      { id: "other-cos", label: "Other cosmetic", match: () => true },
    ],
  },
  {
    id: "anabolics",
    label: "Anabolic steroids",
    match: (c) => fam(c, "anabolic") || cat(c, "anabolic", "hormone"),
    groups: [
      { id: "testo", label: "Testosterone derivatives", match: (c) => klass(c, "testo-deriv") },
      { id: "dht", label: "DHT derivatives", match: (c) => klass(c, "dht-deriv") },
      { id: "nor", label: "19-nor", match: (c) => klass(c, "19-nor") },
      { id: "androgen", label: "Other androgens", match: (c) => klass(c, "androgen") || true },
    ],
  },
  {
    id: "adjuncts",
    label: "Ancillaries",
    match: () => true,
    groups: [
      { id: "cardio", label: "Cardio / BP", match: (c) => klass(c, "cardio") },
      { id: "protection", label: "Organ protection", match: (c) => klass(c, "protection") },
      { id: "other-adj", label: "Other ancillaries", match: () => true },
    ],
  },
];

export function familyOf(c: Compound): ArchiveFamily {
  return ARCHIVE_FAMILIES.find((f) => f.match(c)) ?? ARCHIVE_FAMILIES[ARCHIVE_FAMILIES.length - 1];
}

export function groupOf(c: Compound, family: ArchiveFamily): ArchiveGroup {
  return family.groups.find((g) => g.match(c)) ?? family.groups[family.groups.length - 1];
}

export function compoundsInFamily(id: ArchiveFamilyId) {
  return COMPOUNDS.filter((c) => familyOf(c).id === id);
}

export function familyCounts() {
  const used = new Set<string>();
  const counts: Record<string, number> = {};
  for (const family of ARCHIVE_FAMILIES) {
    const list = COMPOUNDS.filter((c) => !used.has(c.slug) && family.match(c));
    list.forEach((c) => used.add(c.slug));
    counts[family.id] = list.length;
  }
  return counts;
}

export function groupedFamily(id: ArchiveFamilyId) {
  const family = ARCHIVE_FAMILIES.find((f) => f.id === id)!;
  const members = compoundsInFamily(id);
  const used = new Set<string>();
  const groups = family.groups.map((g) => {
    const items = members.filter((c) => !used.has(c.slug) && g.match(c));
    items.forEach((c) => used.add(c.slug));
    return { ...g, items };
  }).filter((g) => g.items.length > 0);
  return { family, groups, total: members.length };
}

export const COMPOUND_COUNT = COMPOUNDS.length;

export function searchCompounds(q: string) {
  const s = q.trim().toLowerCase();
  if (!s) return COMPOUNDS;
  return COMPOUNDS.filter((c) => {
    const blob = [c.name, c.slug, ...c.aliases, c.summary, c.category, c.klass ?? "", c.family ?? ""].join(" ").toLowerCase();
    return blob.includes(s);
  });
}

export function primaryUse(c: Compound) {
  return c.summary.replace(/\s+/g, " ").trim();
}

export const RELATED_TOOLS = [
  { href: "/food-tracker", title: "food tracker", hint: "objectifs du jour, nourris par le refeed." },
  { href: "/workout", title: "entraînement", hint: "séance live. séries, repos, volume." },
  { href: "/analyses", title: "analyses", hint: "chaque métrique, sans calories partout." },
  { href: "/profil", title: "profil", hint: "plan Free ou Pro, mascotte, historique." },
  { href: "/cycle-plotter", title: "cycle plotter", hint: "chart blood levels across a cycle." },
  { href: "/frontload-calculator", title: "front-load calculator", hint: "reach a target dose faster." },
  { href: "/ester-calculator", title: "ester converter", hint: "convert between ester weights." },
  { href: "/stack", title: "stacks", hint: "protocols built around a goal." },
  { href: "/cognition", title: "cognition", hint: "nootropic stacks and the evidence ladder." },
  { href: "/atlas", title: "atlas", hint: "brain and body — click a pin." },
  { href: "/peptide-calculator", title: "peptide calculator", hint: "what to pull on the syringe." },
  { href: "/refeed", title: "refeed calculator", hint: "un jour plus haut, macros comprises." },
  { href: "/interaction-checker", title: "interaction checker", hint: "see how each pair mixes." },
  { href: "/compare", title: "compare", hint: "two fiches on one screen." },
  { href: "/cognition/builder", title: "stack builder", hint: "sandbox a job map." },
  { href: "/tree", title: "compound tree", hint: "family, then group, then the molecule." },
  { href: "/database", title: "database", hint: "every compound in the vault." },
] as const;
