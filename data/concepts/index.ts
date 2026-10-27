export type { LearnArticle, LearnTopic, LearnDoseRow, LearnSection } from "./types";
export { LEARN_TOPICS, LEARN_TOPIC_LABEL, getConceptsForCompound } from "./types";

import { NEURO_ARTICLES } from "./articles-neuro";
import { CORPUS_ARTICLES } from "./articles-corpus";
import { CORPUS_GAP_ARTICLES } from "./articles-gaps";
import type { LearnArticle } from "./types";

export const LEARN_ARTICLES: LearnArticle[] = [
  ...NEURO_ARTICLES,
  ...CORPUS_ARTICLES,
  ...CORPUS_GAP_ARTICLES,
];

export function getLearnArticle(slug: string) {
  return LEARN_ARTICLES.find((a) => a.slug === slug);
}
