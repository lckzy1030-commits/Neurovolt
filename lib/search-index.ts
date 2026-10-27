import { COGNITION_STACKS } from "@/data/cognition";
import { LEARN_ARTICLES } from "@/data/concepts";
import { COMPOUNDS } from "@/data/compounds";
import { ARCHIVE_LINKS } from "@/lib/nav";

export type SearchHit = {
  href: string;
  title: string;
  hint: string;
  kind: "tool" | "compound" | "topic" | "stack";
};

export function searchVault(q: string): SearchHit[] {
  const s = q.trim().toLowerCase();
  const tools: SearchHit[] = ARCHIVE_LINKS.map((l) => ({
    href: l.href,
    title: l.label,
    hint: l.hint ?? "Tool",
    kind: "tool",
  }));
  const compounds: SearchHit[] = COMPOUNDS.map((c) => ({
    href: `/database/${c.slug}`,
    title: c.name,
    hint: c.aliases[0] ?? c.category,
    kind: "compound",
  }));
  const topics: SearchHit[] = LEARN_ARTICLES.map((a) => ({
    href: `/topics/${a.slug}`,
    title: a.title,
    hint: a.dek,
    kind: "topic",
  }));
  const stacks: SearchHit[] = COGNITION_STACKS.map((s) => ({
    href: `/cognition/${s.slug}`,
    title: s.name,
    hint: s.dek,
    kind: "stack",
  }));
  const all = [...tools, ...stacks, ...topics, ...compounds];
  if (!s) return [...tools, ...topics.slice(0, 4), ...compounds.slice(0, 8)];
  return all.filter((h) => `${h.title} ${h.hint}`.toLowerCase().includes(s)).slice(0, 24);
}
