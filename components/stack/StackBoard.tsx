import Link from "next/link";
import { STACK_GROUPS, STACK_ITEMS } from "@/data/stack";
import { RelatedTools } from "@/components/layout/RelatedTools";

export function StackBoard() {
  return (
    <div>
      <h1 className="text-[2rem] font-medium tracking-tight">stacks</h1>
      <p className="mt-2 max-w-xl text-[14px] text-zinc-500">
        how pieces sit together. educational maps, not a protocol to copy.
      </p>
      <div className="mt-10 space-y-12">
        {STACK_GROUPS.map((g) => (
          <section key={g.id}>
            <h2 className="text-[1.2rem] text-zinc-100">{g.label}</h2>
            <p className="mt-1 text-[13px] text-zinc-500">{g.dek}</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {STACK_ITEMS.filter((i) => i.group === g.id).map((item) => (
                <article key={item.slug} className="rounded-2xl border border-white/10 bg-[#101018] p-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-[15px] text-zinc-50">{item.name}</h3>
                    <span className="font-mono text-[11px] text-zinc-500">{item.dose}</span>
                  </div>
                  <p className="mt-2 text-[13px] text-zinc-400">{item.summary}</p>
                  {item.compoundSlug ? (
                    <Link href={`/database/${item.compoundSlug}`} className="mt-3 inline-block text-[12px] text-cyan-300">
                      open fiche →
                    </Link>
                  ) : null}
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
      <RelatedTools exclude="/stack" />
    </div>
  );
}
