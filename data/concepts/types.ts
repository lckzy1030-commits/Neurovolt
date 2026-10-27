import type { DoseOrigin } from "@/lib/types";

export type LearnTopic =
  | "neuro"
  | "endocrine"
  | "anabolic"
  | "adjunct"
  | "peptide"
  | "skin"
  | "metabolic";

export const LEARN_TOPICS: LearnTopic[] = [
  "neuro",
  "endocrine",
  "anabolic",
  "adjunct",
  "peptide",
  "skin",
  "metabolic",
];

export const LEARN_TOPIC_LABEL: Record<LearnTopic, string> = {
  neuro: "Neuro / cognition",
  endocrine: "Axes hormonaux",
  anabolic: "Androgènes / PCT",
  adjunct: "Cardio / GABA / perfusion",
  peptide: "Peptides",
  skin: "Peau / cheveux",
  metabolic: "Métabo / cut",
};

export interface LearnSection {
  heading: string;
  body: string;
}

export interface LearnDoseRow {
  slug: string;
  compound: string;
  origin: DoseOrigin;
  dose: string;
  source: string;
  note: string;
}

export interface LearnArticle {
  slug: string;
  title: string;
  dek: string;
  minutes: number;
  tags: string[];
  topic: LearnTopic;
  relatedSlugs: string[];
  sections: LearnSection[];
  doses?: LearnDoseRow[];
}

export function getConceptsForCompound(slug: string, articles: LearnArticle[]) {
  return articles.filter((a) => a.relatedSlugs.includes(slug));
}
