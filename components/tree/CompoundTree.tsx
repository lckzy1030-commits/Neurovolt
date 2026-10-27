"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ARCHIVE_FAMILIES,
  COMPOUND_COUNT,
  familyCounts,
  groupedFamily,
  type ArchiveFamilyId,
} from "@/lib/archive";

const ROW_A: ArchiveFamilyId[] = ["peptides", "sarms", "fat-loss", "nootropics", "hormonal", "hair-skin"];
const ROW_B: ArchiveFamilyId[] = ["anabolics", "adjuncts"];

export function CompoundTree() {
  const counts = useMemo(() => familyCounts(), []);
  const [familyId, setFamilyId] = useState<ArchiveFamilyId | null>(null);
  const [groupId, setGroupId] = useState<string | null>(null);
  const [q, setQ] = useState("");

  const grouped = familyId ? groupedFamily(familyId) : null;
  const activeGroup = grouped?.groups.find((g) => g.id === groupId) ?? grouped?.groups[0];

  const visibleGroups = useMemo(() => {
    if (!grouped) return [];
    const s = q.trim().toLowerCase();
    if (!s) return grouped.groups;
    return grouped.groups
      .map((g) => ({
        ...g,
        items: g.items.filter((c) => `${c.name} ${c.aliases.join(" ")} ${c.summary}`.toLowerCase().includes(s)),
      }))
      .filter((g) => g.items.length > 0);
  }, [grouped, q]);

  const pickFamily = (id: ArchiveFamilyId) => {
    const next = familyId === id ? null : id;
    setFamilyId(next);
    setGroupId(null);
    setQ("");
  };

  return (
    <div>
      <div className="flex flex-col items-center">
        <button
          type="button"
          onClick={() => {
            setFamilyId(null);
            setGroupId(null);
            setQ("");
          }}
          className="rounded-full border border-white/15 bg-[#12121a] px-5 py-2.5 text-[14px] text-zinc-100"
        >
          the vault
          <span className="ml-2 font-mono text-[10px] text-cyan-400/80">{COMPOUND_COUNT}</span>
        </button>

        <svg viewBox="0 0 100 20" className="h-10 w-full max-w-5xl text-white/20" aria-hidden>
          <path
            d="M50 0 v7 M6 7 h88 M6 7 v13 M22 7 v13 M38 7 v13 M50 7 v13 M62 7 v13 M78 7 v13 M94 7 v13"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.55"
          />
        </svg>

        <div className="flex w-full max-w-5xl flex-col items-center gap-2">
          <div className="flex flex-wrap justify-center gap-2">
            {ROW_A.map((id) => (
              <FamilyChip
                key={id}
                id={id}
                on={familyId === id}
                count={counts[id] ?? 0}
                onClick={() => pickFamily(id)}
              />
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {ROW_B.map((id) => (
              <FamilyChip
                key={id}
                id={id}
                on={familyId === id}
                count={counts[id] ?? 0}
                onClick={() => pickFamily(id)}
              />
            ))}
          </div>
        </div>
      </div>

      {grouped ? (
        <div className="mt-10">
          <svg viewBox="0 0 100 12" className="mx-auto h-6 w-full max-w-5xl text-white/20" aria-hidden>
            <path d="M50 0 v5 M8 5 h84 M8 5 v7 M30 5 v7 M50 5 v7 M70 5 v7 M92 5 v7" fill="none" stroke="currentColor" strokeWidth="0.55" />
          </svg>
          <div className="mx-auto flex max-w-5xl flex-col items-center gap-4">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={`filter ${grouped.family.label.toLowerCase()}…`}
              className="w-full max-w-md rounded-full border border-white/10 bg-[#101018] px-4 py-2 text-[13px] text-zinc-200 outline-none placeholder:text-zinc-600 focus:border-cyan-400/40"
            />
            <div className="flex flex-wrap justify-center gap-2">
              {grouped.groups.map((g) => {
                const on = (groupId ?? grouped.groups[0]?.id) === g.id;
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setGroupId(on && groupId ? null : g.id)}
                    className={`rounded-full border px-3 py-1.5 text-[13px] ${
                      on
                        ? "border-cyan-400/50 bg-cyan-400/10 text-zinc-50"
                        : "border-white/10 bg-[#12121a] text-zinc-300 hover:border-white/25"
                    }`}
                  >
                    {g.label}
                    <span className="ml-2 font-mono text-[10px] text-zinc-500">{g.items.length}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <p className="mt-16 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-700">
          open a family — then a group — then the molecule
        </p>
      )}

      {grouped && visibleGroups.length === 0 ? (
        <p className="mt-10 text-center text-[13px] text-zinc-500">No compound in this family matches that filter.</p>
      ) : null}

      {activeGroup && !q ? (
        <GroupGrid items={activeGroup.items} label={activeGroup.label} />
      ) : null}

      {q && visibleGroups.length ? (
        <div className="mx-auto mt-10 max-w-5xl space-y-10">
          {visibleGroups.map((g) => (
            <div key={g.id}>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">
                {g.label} · {g.items.length}
              </p>
              <GroupGrid items={g.items} />
            </div>
          ))}
        </div>
      ) : null}

      {grouped ? (
        <div className="mx-auto mt-10 flex max-w-5xl justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">
          <span>
            {grouped.family.label} · {grouped.total}
          </span>
          <button
            type="button"
            onClick={() => {
              setFamilyId(null);
              setGroupId(null);
              setQ("");
            }}
          >
            collapse all
          </button>
        </div>
      ) : null}
    </div>
  );
}

function FamilyChip({
  id,
  on,
  count,
  onClick,
}: {
  id: ArchiveFamilyId;
  on: boolean;
  count: number;
  onClick: () => void;
}) {
  const family = ARCHIVE_FAMILIES.find((f) => f.id === id)!;
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-3 py-1.5 text-[13px] ${
        on
          ? "border-cyan-400/50 bg-cyan-400/10 text-zinc-50"
          : "border-white/10 bg-[#12121a] text-zinc-300 hover:border-white/25"
      }`}
    >
      {family.label}
      <span className="ml-2 font-mono text-[10px] text-zinc-500">{count}</span>
    </button>
  );
}

function GroupGrid({
  items,
  label,
}: {
  items: { slug: string; name: string; summary: string; tags: string[] }[];
  label?: string;
}) {
  return (
    <div className="mx-auto mt-8 max-w-5xl">
      {label ? (
        <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">{label}</p>
      ) : null}
      <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((c) => (
          <li key={c.slug}>
            <Link
              href={`/database/${c.slug}`}
              className="block rounded-2xl border border-white/[0.07] bg-[#101018]/80 px-4 py-3 hover:border-white/15"
            >
              <p className="text-[14px] text-zinc-100">{c.name}</p>
              <p className="mt-1 line-clamp-2 text-[12px] text-zinc-500">{c.summary}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
