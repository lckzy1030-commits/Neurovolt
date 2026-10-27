"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ARCHIVE_FAMILIES, COMPOUND_COUNT, compoundsInFamily, familyCounts, type ArchiveFamilyId } from "@/lib/archive";
import { ARCHIVE_LINKS, FAMILY_LINKS, RECENT_ADDITIONS } from "@/lib/nav";
import { COGNITION_STACKS } from "@/data/cognition";
import { STACK_ITEMS } from "@/data/stack";
import { LEARN_ARTICLES } from "@/data/concepts";
import { BrowseGlyph, type BrowseGlyphName } from "@/components/layout/BrowseGlyph";

const LINK_ICON: Record<string, BrowseGlyphName> = {
  "/database": "db",
  "/tree": "tree",
  "/stack": "stack",
  "/cognition": "brain",
  "/atlas": "atlas",
  "/topics": "book",
  "/ester-calculator": "ester",
  "/peptide-calculator": "syringe",
  "/refeed": "bolt",
  "/food-tracker": "plot",
  "/workout": "bolt",
  "/analyses": "plot",
  "/profil": "family",
  "/cycle-plotter": "plot",
  "/frontload-calculator": "bolt",
  "/interaction-checker": "mix",
  "/compare": "mix",
  "/cognition/builder": "stack",
  "/pricing": "bolt",
};

const FAMILY_ICON: Record<string, BrowseGlyphName> = {
  anabolics: "bolt",
  peptides: "syringe",
  nootropics: "brain",
  adjuncts: "stack",
  "hair-skin": "family",
  hormonal: "ester",
  "fat-loss": "plot",
  sarms: "db",
};

export function BrowseMenu({ onNavigate }: { onNavigate: () => void }) {
  const [openFamily, setOpenFamily] = useState<ArchiveFamilyId | null>(null);
  const counts = useMemo(() => familyCounts(), []);
  const extraCount: Record<string, number> = {
    "/database": COMPOUND_COUNT,
    "/tree": COMPOUND_COUNT,
    "/stack": STACK_ITEMS.length,
    "/cognition": COGNITION_STACKS.length,
    "/topics": LEARN_ARTICLES.length,
  };

  return (
    <div className="relative z-[60] border-t border-white/[0.06] bg-[#0c0c12]">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-5 py-8 lg:grid-cols-3">
        <div className="min-w-0">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-600">The archive</p>
          <ul className="mt-4 space-y-1">
            {ARCHIVE_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={onNavigate}
                  className="flex max-w-full items-center gap-2.5 py-1 text-[13px] text-zinc-300 hover:text-white"
                >
                  <BrowseGlyph name={LINK_ICON[l.href] ?? "family"} />
                  <span className="min-w-0 flex-1 truncate">{l.label}</span>
                  {extraCount[l.href] != null ? (
                    <span className="font-mono text-[10px] text-zinc-600">{extraCount[l.href]}</span>
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-600">By family</p>
          <ul className="mt-4 space-y-1">
            {FAMILY_LINKS.map((l) => {
              const id = familyIdFromHref(l.href);
              const expanded = openFamily === id;
              const n = id ? counts[id] ?? 0 : 0;
              return (
                <li key={l.href} className="relative z-10">
                  <div className="flex items-center gap-2">
                    {id ? <BrowseGlyph name={FAMILY_ICON[id] ?? "family"} /> : null}
                    <Link
                      href={l.href}
                      onClick={onNavigate}
                      className="py-1 text-[13px] text-zinc-300 hover:text-white"
                    >
                      {l.label}
                    </Link>
                    <span className="font-mono text-[10px] text-zinc-600">{n}</span>
                    {id ? (
                      <button
                        type="button"
                        aria-expanded={expanded}
                        aria-label={`Show ${l.label} compounds`}
                        onClick={() => setOpenFamily(expanded ? null : id)}
                        className="ml-auto rounded px-1.5 py-0.5 font-mono text-[10px] text-zinc-600 hover:bg-white/10 hover:text-zinc-300"
                      >
                        {expanded ? "–" : "+"}
                      </button>
                    ) : null}
                  </div>
                  {expanded && id ? <FamilyCompoundList id={id} onNavigate={onNavigate} /> : null}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="min-w-0">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-600">Recently added</p>
          <ul className="mt-4 space-y-2">
            {RECENT_ADDITIONS.map((r) => (
              <li key={r.slug}>
                <Link
                  href={`/database/${r.slug}`}
                  onClick={onNavigate}
                  className="inline-block py-1 text-[13px] text-zinc-300 hover:text-white"
                >
                  {r.name}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-700">
            {COMPOUND_COUNT} compounds · {ARCHIVE_FAMILIES.length} families
          </p>
        </div>
      </div>
    </div>
  );
}

function familyIdFromHref(href: string): ArchiveFamilyId | null {
  const id = new URL(href, "http://local.invalid").searchParams.get("family");
  if (ARCHIVE_FAMILIES.some((f) => f.id === id)) return id as ArchiveFamilyId;
  return null;
}

function FamilyCompoundList({
  id,
  onNavigate,
}: {
  id: ArchiveFamilyId;
  onNavigate: () => void;
}) {
  const items = useMemo(
    () =>
      compoundsInFamily(id)
        .slice()
        .sort((a, b) => a.name.localeCompare(b.name)),
    [id],
  );

  return (
    <ul className="relative z-20 mb-2 ml-2 max-h-56 overflow-y-auto border-l border-white/10 pl-3">
      {items.map((c) => (
        <li key={c.slug}>
          <Link
            href={`/database/${c.slug}`}
            onClick={onNavigate}
            className="block py-1 text-[12px] text-zinc-500 hover:text-zinc-200"
          >
            {c.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}
