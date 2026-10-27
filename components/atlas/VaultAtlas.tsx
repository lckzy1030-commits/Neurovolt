"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { BRAIN_REGIONS } from "@/data/brain-regions";
import {
  BODY_ZONES,
  SYSTEM_FILTERS,
  getBodyZone,
  getCompoundsForBodyZone,
} from "@/data/body-zones";
import { getCompoundsByRegion } from "@/data/compounds";
import { stacksForBodyZone, stacksForRegion } from "@/data/cognition";
import { SYSTEM_LABEL, type NeuralSystem } from "@/lib/types";
import { BrainViewport } from "@/components/atlas/BrainViewport";
import { BodyViewport } from "@/components/atlas/BodyViewport";
import { StackName } from "@/components/cognition/StackLocale";

type View = "brain" | "body";

export function VaultAtlas({
  initialRegion,
  initialView = "brain",
}: {
  initialRegion?: string;
  initialView?: View;
}) {
  const startRegion = BRAIN_REGIONS.some((r) => r.id === initialRegion)
    ? initialRegion!
    : "hippocampus";
  const startZone = BODY_ZONES.some((z) => z.id === initialRegion) ? initialRegion! : "nervous";

  const [view, setView] = useState<View>(initialView);
  const [selected, setSelected] = useState(startRegion);
  const [bodySelected, setBodySelected] = useState(startZone);
  const [hover, setHover] = useState<string | null>(null);
  const [system, setSystem] = useState("Tous");
  const [paths, setPaths] = useState(true);
  const [focus, setFocus] = useState(false);
  const [zoomNonce, setZoomNonce] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  const pickRegion = (id: string) => {
    setSelected(id);
    setZoomed(true);
    setZoomNonce((n) => n + 1);
  };

  const pickBody = (id: string) => {
    setBodySelected(id);
    setZoomed(true);
    setZoomNonce((n) => n + 1);
  };

  const region = BRAIN_REGIONS.find((r) => r.id === selected) ?? BRAIN_REGIONS[2];
  const zone = getBodyZone(bodySelected) ?? BODY_ZONES[0];

  const brainCompounds = useMemo(() => {
    return getCompoundsByRegion(region.id).filter((c) => {
      if (system === "Tous") return true;
      return c.systems.includes(system as NeuralSystem) || region.systems.includes(system as NeuralSystem);
    });
  }, [region, system]);

  const bodyCompounds = useMemo(() => {
    return getCompoundsForBodyZone(zone.id).filter((c) => {
      if (system === "Tous") return true;
      return c.systems.includes(system as NeuralSystem);
    });
  }, [zone, system]);

  const compounds = view === "brain" ? brainCompounds : bodyCompounds;
  const stacks = view === "brain" ? stacksForRegion(region.id) : stacksForBodyZone(zone.id);
  const title = view === "brain" ? region.name : zone.name;
  const latin = view === "brain" ? region.latin : zone.latin;
  const blurb = view === "brain" ? region.description : zone.summary;
  const functions = view === "brain" ? region.functions : zone.functions;
  const receptors = view === "brain" ? region.receptors : zone.receptors;

  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-600">interactive map</p>
      <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[2.4rem] font-medium tracking-tight text-zinc-50">
            {view === "brain" ? "brain atlas" : "body atlas"}
          </h1>
          <p className="mt-2 max-w-xl text-[14px] leading-relaxed text-zinc-500">
            Click a pin. The vault compounds that actually land on that organ come up on the right —
            not a dump of the other atlas. Educational map — not a dose.
          </p>
        </div>
        <div className="flex rounded-full border border-white/10 p-1">
          {(["brain", "body"] as const).map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => {
                setView(v);
                setHover(null);
                setZoomed(false);
                setZoomNonce((n) => n + 1);
              }}
              className={`rounded-full px-4 py-1.5 text-[12px] ${
                view === v ? "bg-white/10 text-zinc-50" : "text-zinc-500 hover:text-zinc-200"
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {SYSTEM_FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setSystem(f.id)}
            className={`rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest ${
              system === f.id
                ? "border-cyan-400/50 bg-cyan-400/10 text-cyan-100"
                : "border-white/10 text-zinc-500 hover:border-white/25"
            }`}
          >
            {f.label}
          </button>
        ))}
        {view === "brain" ? (
          <button
            type="button"
            onClick={() => setPaths((p) => !p)}
            className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-zinc-500 hover:border-white/25"
          >
            {paths ? "paths on" : "paths off"}
          </button>
        ) : null}
        <button
          type="button"
          onClick={() => setFocus((f) => !f)}
          className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-zinc-500 hover:border-white/25"
        >
          {focus ? "focus on" : "focus off"}
        </button>
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)]">
        <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#0a0a10]">
          <div className="h-[min(72vh,720px)] min-h-[420px]">
            {view === "brain" ? (
              <BrainViewport
                selected={selected}
                hover={hover}
                focus={focus}
                system={system}
                showPaths={paths}
                zoomNonce={zoomNonce}
                zoomed={zoomed}
                onSelect={pickRegion}
                onUnzoom={() => {
                  setZoomed(false);
                  setZoomNonce((n) => n + 1);
                }}
                onHover={setHover}
              />
            ) : (
              <BodyViewport
                selected={bodySelected}
                hover={hover}
                focus={focus}
                system={system}
                zoomNonce={zoomNonce}
                zoomed={zoomed}
                onSelect={pickBody}
                onUnzoom={() => {
                  setZoomed(false);
                  setZoomNonce((n) => n + 1);
                }}
                onHover={setHover}
              />
            )}
          </div>
        </div>

        <aside className="rounded-[1.5rem] border border-white/10 bg-[#101018] p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600">{latin}</p>
          <h2 className="mt-1 text-[1.4rem] text-zinc-50">{title}</h2>
          <p className="mt-3 text-[13px] leading-relaxed text-zinc-400">{blurb}</p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {functions.map((fn) => (
              <span key={fn} className="rounded-full border border-white/10 px-2 py-0.5 text-[11px] text-zinc-400">
                {fn}
              </span>
            ))}
          </div>
          <p className="mt-3 font-mono text-[10px] uppercase tracking-widest text-zinc-600">
            {receptors.join(" · ")}
          </p>

          {view === "brain" && region.connections.length ? (
            <div className="mt-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">wired to</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {region.connections.map((id) => {
                  const r = BRAIN_REGIONS.find((x) => x.id === id);
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => pickRegion(id)}
                      className="rounded-full border border-white/10 px-2 py-0.5 text-[11px] text-zinc-400 hover:border-cyan-400/40 hover:text-cyan-200"
                    >
                      {r?.name ?? id}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}

          {stacks.length ? (
            <div className="mt-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">cognition rosters</p>
              <ul className="mt-2 space-y-2">
                {stacks.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/cognition/${s.slug}`} className="block text-[13px] text-cyan-300 hover:underline">
                      <StackName slug={s.slug} name={s.name} />
                      <span className="ml-2 text-zinc-600">{s.members.length} cmpd</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="mt-6">
            <p className="flex items-baseline justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">
              <span>compounds here</span>
              <span>{compounds.length}</span>
            </p>
            <ul className="mt-3 max-h-[320px] space-y-2 overflow-y-auto pr-1">
              {compounds.slice(0, 40).map((c) => {
                const pin =
                  view === "brain"
                    ? c.brainRegions.find((r) => r.regionId === region.id)
                    : undefined;
                const why = view === "brain" ? pin?.why || pin?.effect : zone.why[c.slug];
                return (
                  <li key={c.slug}>
                    <Link href={`/database/${c.slug}`} className="group block rounded-xl border border-white/5 px-3 py-2 hover:border-white/15">
                      <p className="text-[13px] text-zinc-200 group-hover:text-white">{c.name}</p>
                      {why ? (
                        <p className="mt-1 text-[11px] leading-relaxed text-cyan-200/70">{why}</p>
                      ) : (
                        <p className="line-clamp-2 text-[11px] text-zinc-600">{c.summary}</p>
                      )}
                      {c.systems[0] ? (
                        <p className="mt-1 font-mono text-[9px] uppercase tracking-widest text-zinc-600">
                          {SYSTEM_LABEL[c.systems[0]]}
                        </p>
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
            {compounds.length === 0 ? (
              <p className="mt-3 text-[12px] text-zinc-600">Nothing in the vault for this pin yet — try another region or clear the system filter.</p>
            ) : null}
          </div>
        </aside>
      </div>

      <div className="mt-8">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600">
          {view === "brain" ? "all regions" : "systems & organs"}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {(view === "brain" ? BRAIN_REGIONS : BODY_ZONES).map((item) => {
            const on = view === "brain" ? selected === item.id : bodySelected === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => (view === "brain" ? pickRegion(item.id) : pickBody(item.id))}
                className={`rounded-full border px-3 py-1.5 text-[12px] ${
                  on
                    ? "border-cyan-400/50 bg-cyan-400/10 text-zinc-50"
                    : "border-white/10 text-zinc-400 hover:border-white/25"
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
