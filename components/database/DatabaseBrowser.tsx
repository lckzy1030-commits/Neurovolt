"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { COMPOUNDS } from "@/data/compounds";
import { ARCHIVE_FAMILIES, familyOf, primaryUse } from "@/lib/archive";

export function DatabaseBrowser({ initialFamily = "" }: { initialFamily?: string }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const family = initialFamily;

  const rows = useMemo(() => {
    return COMPOUNDS.filter((c) => {
      if (family && familyOf(c).id !== family) return false;
      if (q.trim()) {
        const blob = `${c.name} ${c.aliases.join(" ")} ${c.summary}`.toLowerCase();
        if (!blob.includes(q.trim().toLowerCase())) return false;
      }
      return true;
    }).sort((a, b) => a.name.localeCompare(b.name));
  }, [q, family]);

  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600">{COMPOUNDS.length} products</p>
      <h1 className="mt-2 text-[2.2rem] font-medium tracking-tight">the database</h1>
      <p className="mt-2 text-[14px] text-zinc-500">every compound we track. search for one, or scroll the a–z list below.</p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <span className="text-[14px] text-zinc-200">A–Z compound list</span>
        <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[11px] text-zinc-400">{rows.length}</span>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="search compounds..."
          className="w-full max-w-xs rounded-full border border-white/10 bg-[#101018] px-4 py-2 text-[13px] outline-none placeholder:text-zinc-600"
        />
        <select
          value={family}
          onChange={(e) => {
            const next = e.target.value;
            router.push(next ? `/database?family=${next}` : "/database");
          }}
          className="rounded-full border border-white/10 bg-[#101018] px-4 py-2 text-[13px] outline-none"
        >
          <option value="">all categories</option>
          {ARCHIVE_FAMILIES.map((f) => (
            <option key={f.id} value={f.id}>
              {f.label}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-[13px]">
          <thead className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-600">
            <tr>
              <th className="py-2 pr-4 font-normal">Name</th>
              <th className="py-2 pr-4 font-normal">Category</th>
              <th className="py-2 font-normal">Primary use</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((c) => (
              <tr key={c.slug} className="border-t border-white/5 hover:bg-white/[0.03]">
                <td className="py-3 pr-4">
                  <Link href={`/database/${c.slug}`} className="text-zinc-100 hover:text-white">
                    {c.name}
                  </Link>
                </td>
                <td className="py-3 pr-4">
                  <span className="rounded-full border border-white/10 px-2 py-0.5 text-[11px] text-zinc-400">
                    {familyOf(c).label}
                  </span>
                </td>
                <td className="max-w-xl py-3 text-zinc-500">
                  <span className="line-clamp-2">{primaryUse(c)}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
