"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { COGNITION_STACKS } from "@/data/cognition";
import { avoidCompoundIndex, PROTOCOL_STACKS } from "@/data/stacks";
import {
  PROTOCOL_GOAL_LABEL,
  PROTOCOL_GOALS,
  PROTOCOL_ROUTE_LABEL,
  PROTOCOL_STIM_LABEL,
  type ProtocolGoal,
  type ProtocolRoute,
  type ProtocolStim,
} from "@/data/stacks/types";
import { RelatedTools } from "@/components/layout/RelatedTools";
import { ProtocolCard, type HubCard } from "@/components/stack/ProtocolCard";

type SortKey = "curated" | "size" | "az";

const STIMS: ProtocolStim[] = ["none", "low", "moderate", "high"];
const ROUTES: Array<"any" | ProtocolRoute> = ["any", "oral", "injectable", "mixed"];

function asHubCards(): HubCard[] {
  const protocols: HubCard[] = PROTOCOL_STACKS.map((s) => ({
    href: `/stack/${s.slug}`,
    slug: s.slug,
    name: s.name,
    dek: s.dek,
    goal: s.goal,
    stim: s.stim,
    route: s.route,
    compounds: s.compounds.map((c) => ({ slug: c.slug, name: c.name })),
  }));
  const cognition: HubCard[] = COGNITION_STACKS.map((s) => ({
    href: `/cognition/${s.slug}`,
    slug: s.slug,
    name: s.name,
    dek: s.dek,
    goal: "nootropic",
    stim: s.stimulant,
    route: "oral",
    compounds: s.members.map((m) => ({ slug: m.slug, name: m.name })),
  }));
  return [...protocols, ...cognition];
}

const ALL = asHubCards();
const AVOID = avoidCompoundIndex();

export function StackHub() {
  const [goal, setGoal] = useState<"all" | ProtocolGoal>("all");
  const [stim, setStim] = useState<"any" | ProtocolStim>("any");
  const [route, setRoute] = useState<"any" | ProtocolRoute>("any");
  const [avoid, setAvoid] = useState<string[]>([]);
  const [avoidQ, setAvoidQ] = useState("");
  const [sort, setSort] = useState<SortKey>("curated");

  const stimLocked = goal === "all";

  const matches = useMemo(() => {
    const q = avoidQ.trim().toLowerCase();
    return AVOID.filter((c) => !q || c.name.toLowerCase().includes(q) || c.slug.includes(q)).slice(0, 8);
  }, [avoidQ]);

  const stacks = useMemo(() => {
    let list = ALL.filter((s) => {
      if (goal !== "all" && s.goal !== goal) return false;
      if (!stimLocked && stim !== "any" && s.stim !== stim) return false;
      if (route !== "any" && s.route !== route) return false;
      if (avoid.length && s.compounds.some((c) => avoid.includes(c.slug))) return false;
      return true;
    });
    if (sort === "size") list = [...list].sort((a, b) => b.compounds.length - a.compounds.length);
    if (sort === "az") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [goal, stim, route, avoid, sort, stimLocked]);

  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-600">// protocols</p>
      <h1 className="mt-2 text-[2.4rem] font-medium tracking-tight text-zinc-50">stacks</h1>
      <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-zinc-400">
        what people actually run, grouped by what they are for and how hard they hit. every compound links to its
        fiche, so you can check the thing before you buy it.
      </p>

      <div className="mt-10 space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
        <FilterRow n="01" label="goal">
          <Chip on={goal === "all"} onClick={() => { setGoal("all"); setStim("any"); }}>
            all goals
          </Chip>
          {PROTOCOL_GOALS.map((g) => (
            <Chip key={g} on={goal === g} onClick={() => setGoal(g)}>
              {PROTOCOL_GOAL_LABEL[g]}
            </Chip>
          ))}
        </FilterRow>

        <FilterRow n="02" label="stimulant">
          {stimLocked ? (
            <span className="text-[12px] text-zinc-600">pick a goal first</span>
          ) : (
            <>
              <Chip on={stim === "any"} onClick={() => setStim("any")}>
                any
              </Chip>
              {STIMS.map((s) => (
                <Chip key={s} on={stim === s} onClick={() => setStim(s)}>
                  {PROTOCOL_STIM_LABEL[s]}
                </Chip>
              ))}
            </>
          )}
        </FilterRow>

        <FilterRow n="03" label="route">
          {ROUTES.map((r) => (
            <Chip key={r} on={route === r} onClick={() => setRoute(r)}>
              {r === "any" ? "any" : PROTOCOL_ROUTE_LABEL[r]}
            </Chip>
          ))}
        </FilterRow>

        <div className="flex flex-wrap items-start gap-3 border-t border-white/5 pt-4">
          <span className="w-24 shrink-0 pt-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">
            04 avoid
          </span>
          <div className="min-w-0 flex-1">
            <input
              value={avoidQ}
              onChange={(e) => setAvoidQ(e.target.value)}
              placeholder={`search ${AVOID.length} compounds to leave out`}
              className="w-full rounded-full border border-white/10 bg-transparent px-4 py-2 text-[13px] text-zinc-200 placeholder:text-zinc-600 outline-none focus:border-cyan-400/40"
            />
            {avoidQ.trim() ? (
              <ul className="mt-2 flex flex-wrap gap-2">
                {matches.map((c) => (
                  <li key={c.slug}>
                    <button
                      type="button"
                      onClick={() => {
                        setAvoid((prev) => (prev.includes(c.slug) ? prev : [...prev, c.slug]));
                        setAvoidQ("");
                      }}
                      className="rounded-full border border-white/10 px-3 py-1 text-[12px] text-zinc-300 hover:border-white/30"
                    >
                      {c.name}
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}
            {avoid.length ? (
              <ul className="mt-2 flex flex-wrap gap-2">
                {avoid.map((slug) => {
                  const name = AVOID.find((c) => c.slug === slug)?.name ?? slug;
                  return (
                    <li key={slug}>
                      <button
                        type="button"
                        onClick={() => setAvoid((prev) => prev.filter((x) => x !== slug))}
                        className="rounded-full border border-rose-400/30 bg-rose-400/10 px-3 py-1 text-[12px] text-rose-200"
                      >
                        {name} ×
                      </button>
                    </li>
                  );
                })}
              </ul>
            ) : null}
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-end justify-between gap-3">
        <p className="text-[13px] text-zinc-500">
          <span className="font-mono text-zinc-200">{stacks.length}</span> stacks shown
        </p>
        <div className="flex flex-wrap gap-2">
          {(
            [
              ["curated", "curated"],
              ["size", "size"],
              ["az", "a–z"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setSort(id)}
              className={`rounded-full border px-3 py-1 text-[12px] ${
                sort === id
                  ? "border-cyan-400/50 bg-cyan-400/10 text-zinc-50"
                  : "border-white/10 text-zinc-400 hover:border-white/25"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {stacks.map((s) => (
          <ProtocolCard key={s.href} stack={s} index={ALL.findIndex((x) => x.href === s.href)} />
        ))}
      </div>

      {stacks.length === 0 ? (
        <p className="mt-10 text-[14px] text-zinc-500">nothing matches those filters. drop a constraint and try again.</p>
      ) : null}

      <p className="mt-10 max-w-2xl text-[12px] leading-relaxed text-zinc-600">
        educational maps, not a protocol to copy.{" "}
        <Link href="/cognition" className="text-cyan-300/80 hover:underline">
          cognition rosters
        </Link>{" "}
        live in the same board under nootropic.
      </p>

      <div className="mt-16">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600">05</p>
        <h2 className="mt-1 text-[1.15rem] text-zinc-100">elsewhere in the vault</h2>
        <RelatedTools exclude="/stack" limit={8} />
      </div>
    </div>
  );
}

function FilterRow({ n, label, children }: { n: string; label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="w-24 shrink-0 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">
        {n} {label}
      </span>
      {children}
    </div>
  );
}

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-3 py-1.5 text-[12px] ${
        on
          ? "border-cyan-400/50 bg-cyan-400/10 text-zinc-50"
          : "border-white/10 text-zinc-400 hover:border-white/25 hover:text-zinc-200"
      }`}
    >
      {children}
    </button>
  );
}
