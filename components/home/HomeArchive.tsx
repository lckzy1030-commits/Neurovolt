import Link from "next/link";
import { COMPOUNDS } from "@/data/compounds";
import { familyCounts } from "@/lib/archive";
import { RECENT_ADDITIONS, RESOURCE_CARDS } from "@/lib/nav";
import { RecentCard } from "@/components/home/RecentCard";
import { ResourceCard } from "@/components/home/ResourceCard";

export function HomeArchive() {
  const primary = RESOURCE_CARDS.slice(0, 4);
  const mid = RESOURCE_CARDS.slice(4, 7);
  const rest = RESOURCE_CARDS.slice(7);
  const counts = familyCounts();

  return (
    <div className="nv-lattice relative flex-1">
      <MoleculeDust />

      <section className="relative mx-auto max-w-[1100px] px-5 pb-4 pt-14">
        <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-600">the vault</p>
        <h1 className="mt-2 text-[2rem] font-medium tracking-tight text-zinc-50">NeuroVault archive</h1>
        <p className="mt-2 max-w-xl text-[14px] text-zinc-500">
          every compound worth knowing, cited and reviewed. trees, stacks, and the calculators that keep the labels honest.
        </p>
        <div className="mt-6 flex flex-wrap gap-2 font-mono text-[11px] text-zinc-500">
          <Stat n={COMPOUNDS.length} l="cmpd" href="/database" />
          <Stat n={counts.peptides ?? 0} l="peptides" href="/database?family=peptides" />
          <Stat n={counts.nootropics ?? 0} l="noots" href="/database?family=nootropics" />
          <Stat n={counts.anabolics ?? 0} l="androgens" href="/database?family=anabolics" />
          <Stat n={counts["fat-loss"] ?? 0} l="fat loss" href="/database?family=fat-loss" />
        </div>
      </section>

      <section className="relative mx-auto max-w-[1100px] px-5 pb-8 pt-10">
        <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-600">
          The main resources
        </p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {primary.map((card) => (
            <ResourceCard key={card.href} {...card} />
          ))}
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {mid.map((card) => (
            <ResourceCard key={card.href} {...card} />
          ))}
        </div>
        {rest.length ? (
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((card) => (
              <ResourceCard key={card.href} {...card} />
            ))}
          </div>
        ) : null}
      </section>

      <section className="relative mx-auto max-w-[1100px] px-5 pb-20 pt-10">
        <div className="mb-4 flex items-end justify-between">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-600">
            Recent additions
          </p>
          <Link
            href="/database"
            className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500 hover:text-zinc-300"
          >
            all →
          </Link>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2">
          {RECENT_ADDITIONS.map((item) => (
            <RecentCard key={item.slug} {...item} />
          ))}
        </div>
      </section>
    </div>
  );
}

function Stat({ n, l, href }: { n: number; l: string; href: string }) {
  return (
    <Link href={href} className="rounded-full border border-white/10 px-3 py-1 hover:border-white/25">
      <span className="text-zinc-200">{n}</span> {l}
    </Link>
  );
}

function MoleculeDust() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.14]"
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <g fill="none" stroke="#9ec5d8" strokeWidth="0.35">
        <circle cx="8" cy="22" r="1.1" />
        <circle cx="12" cy="27" r="0.8" />
        <path d="M8 22 12 27" />
        <circle cx="92" cy="16" r="1.1" />
        <circle cx="87" cy="21" r="0.7" />
        <path d="M92 16 87 21" />
        <circle cx="7" cy="72" r="0.9" />
        <circle cx="11" cy="77" r="1.1" />
        <path d="M7 72 11 77" />
        <circle cx="93" cy="78" r="0.8" />
        <circle cx="88" cy="83" r="1.1" />
        <path d="M93 78 88 83" />
      </g>
    </svg>
  );
}
