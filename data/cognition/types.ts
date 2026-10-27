export type EvidenceRung = 0 | 1 | 2 | 3 | 4;

export type StimulantLoad = "low" | "moderate" | "high";

export type StackCategory = "memory" | "mood" | "focus" | "recovery";

export const STACK_CATEGORY_LABEL: Record<StackCategory, string> = {
  memory: "Memory & learning",
  mood: "Mood & stress",
  focus: "Focus",
  recovery: "Recovery",
};

export const EVIDENCE_RUNG_LABEL: Record<EvidenceRung, string> = {
  0: "none",
  1: "cells",
  2: "animals",
  3: "people",
  4: "randomised trials",
};

export const STIMULANT_LABEL: Record<StimulantLoad, string> = {
  low: "low",
  moderate: "moderate",
  high: "high",
};

export type StackAlternative = {
  name: string;
  dose: string;
  slug?: string;
};

export type StackMember = {
  slug: string;
  name: string;
  role: string;
  dose: string;
  evidenceRung: EvidenceRung;
  alternatives?: StackAlternative[];
  atlasRegions?: string[];
};

export type EvidenceClaim = {
  label: string;
  rung: EvidenceRung;
  note: string;
};

export type RosterRow = StackMember & {
  works: string;
  expect: string;
  timing: string;
  sides: string;
  claims: EvidenceClaim[];
};

export function fromRoster(rows: RosterRow[]) {
  return {
    members: rows.map((r) => ({
      slug: r.slug,
      name: r.name,
      role: r.role,
      dose: r.dose,
      evidenceRung: r.evidenceRung,
      alternatives: r.alternatives,
      atlasRegions: r.atlasRegions,
    })),
    works: rows.map((r) => ({ slug: r.slug, body: r.works })),
    expect: rows.map((r) => ({ slug: r.slug, body: r.expect })),
    timing: rows.map((r) => ({ slug: r.slug, body: r.timing })),
    sides: rows.map((r) => ({ slug: r.slug, body: r.sides })),
    evidence: rows.map((r) => ({ slug: r.slug, claims: r.claims })),
  };
}

export type CognitionRef = {
  n: number;
  title: string;
  pmid?: string;
};

export type CognitionStack = {
  slug: string;
  name: string;
  dek: string;
  note?: string;
  category: StackCategory;
  studies: number;
  stimulant: StimulantLoad;
  atlasRegions?: string[];
  bodyZones?: string[];
  related?: string[];
  members: StackMember[];
  worksIntro: string;
  works: { slug: string; body: string }[];
  expectIntro?: string;
  expect: { slug: string; body: string }[];
  timingIntro: string;
  timing: { slug: string; body: string }[];
  sidesIntro: string;
  sides: { slug: string; body: string }[];
  evidenceIntro: string;
  evidence: { slug: string; claims: EvidenceClaim[] }[];
  references: CognitionRef[];
};

export const TOC = [
  { id: "compounds", label: "the compounds" },
  { id: "works", label: "how each one works" },
  { id: "expect", label: "what to expect" },
  { id: "timing", label: "timing" },
  { id: "sides", label: "side effects to watch" },
  { id: "evidence", label: "how strong the evidence is" },
  { id: "atlas", label: "on the atlas" },
  { id: "references", label: "references" },
] as const;
