"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { searchVault } from "@/lib/search-index";
import { useLocale } from "@/components/i18n/LocaleRoot";

export function SearchPalette({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [q, setQ] = useState("");
  const router = useRouter();
  const hits = useMemo(() => searchVault(q), [q]);
  const { t } = useLocale();

  useEffect(() => {
    if (!open) setQ("");
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <div
        className="mx-auto mt-[12vh] w-[min(640px,92vw)] overflow-hidden rounded-2xl border border-white/10 bg-[#101018] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <input
          autoFocus
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t("search.placeholder")}
          className="w-full border-b border-white/10 bg-transparent px-4 py-3 text-[14px] text-zinc-100 outline-none placeholder:text-zinc-600"
        />
        <ul className="max-h-[50vh] overflow-y-auto py-2">
          {hits.map((h) => (
            <li key={h.href + h.title}>
              <button
                type="button"
                className="flex w-full items-baseline justify-between gap-3 px-4 py-2 text-left hover:bg-white/5"
                onClick={() => {
                  router.push(h.href);
                  onClose();
                }}
              >
                <span className="text-[13px] text-zinc-200">{h.title}</span>
                <span className="truncate font-mono text-[10px] uppercase tracking-widest text-zinc-600">
                  {h.kind}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
