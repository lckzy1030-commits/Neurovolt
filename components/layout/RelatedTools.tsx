import Link from "next/link";
import { RELATED_TOOLS } from "@/lib/archive";

export function RelatedTools({ exclude, limit = 4 }: { exclude?: string; limit?: number }) {
  const items = RELATED_TOOLS.filter((t) => t.href !== exclude).slice(0, limit);
  return (
    <div className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((t) => (
        <Link
          key={t.href}
          href={t.href}
          className="rounded-2xl border border-white/[0.07] bg-[#101018]/80 p-4 transition hover:border-white/15"
        >
          <p className="text-[14px] text-zinc-100">{t.title}</p>
          <p className="mt-1 text-[12px] text-zinc-500">{t.hint}</p>
        </Link>
      ))}
    </div>
  );
}
