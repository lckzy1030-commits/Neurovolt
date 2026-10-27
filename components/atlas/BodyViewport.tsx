"use client";

import dynamic from "next/dynamic";
import { BODY_MARKERS } from "@/components/atlas/body-markers";
import { getBodyZone } from "@/data/body-zones";
import type { NeuralSystem } from "@/lib/types";

const BodyScene = dynamic(() => import("@/components/atlas/BodyScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center font-mono text-[10px] tracking-[0.22em] text-cyan-400/70">
      loading somatic mesh
    </div>
  ),
});

export function BodyViewport({
  selected,
  hover,
  focus,
  system,
  zoomNonce,
  zoomed,
  onSelect,
  onUnzoom,
  onHover,
}: {
  selected: string | null;
  hover: string | null;
  focus: boolean;
  system: string;
  zoomNonce: number;
  zoomed: boolean;
  onSelect: (id: string) => void;
  onUnzoom: () => void;
  onHover: (id: string | null) => void;
}) {
  const active = hover ?? selected;
  const name = getBodyZone(active ?? "")?.name;

  return (
    <div role="img" aria-label="body atlas 3d" className="relative h-full w-full overflow-hidden bg-[#05060a]">
      <BodyScene
        selected={selected}
        hover={hover}
        focus={focus}
        system={system}
        zoomNonce={zoomNonce}
        zoomed={zoomed}
        onSelect={onSelect}
        onUnzoom={onUnzoom}
        onHover={onHover}
      />
      <div className="pointer-events-none absolute inset-0 z-10">
        {BODY_MARKERS.map((pin) => {
          const zone = getBodyZone(pin.id);
          const on = selected === pin.id;
          const hov = hover === pin.id;
          const sysOk = system === "Tous" || zone?.systems.includes(system as NeuralSystem);
          const dim = (focus && !on) || !sysOk;
          const lit = on || hov;
          const top = 8 + (pin.ly / 640) * 78;
          const sideStyle = pin.side === "left" ? { left: 10 } : { right: 10 };
          return (
            <button
              key={pin.id}
              type="button"
              className="pointer-events-auto absolute font-mono text-[10px] tracking-[0.14em]"
              style={{
                top: `${top}%`,
                ...sideStyle,
                border: `1px solid ${on ? "#ff7a18" : lit ? pin.color : "rgba(41,241,255,0.38)"}`,
                background: on ? "rgba(255,122,24,0.16)" : "rgba(5,8,12,0.84)",
                color: on ? "#ff9f50" : "#c8f7ff",
                padding: "3px 8px",
                opacity: dim ? 0.2 : 1,
                whiteSpace: "nowrap",
              }}
              onClick={() => onSelect(pin.id)}
              onMouseEnter={() => onHover(pin.id)}
              onMouseLeave={() => onHover(null)}
            >
              {lit ? `${pin.slot}  ${pin.short}` : pin.slot}
            </button>
          );
        })}
      </div>
      <div
        className="pointer-events-none absolute inset-x-10 bottom-[6%] h-[22%] opacity-30"
        style={{
          background: "radial-gradient(ellipse at center, rgba(41,241,255,0.14), transparent 70%)",
        }}
      />
      <p className="pointer-events-none absolute bottom-3 left-1/2 z-10 -translate-x-1/2 font-mono text-[9px] tracking-[0.22em] text-zinc-500">
        drag to orbit · scroll to dolly · double-click reset
      </p>
      <p className="pointer-events-none absolute bottom-3 right-3 z-10 font-mono text-[8px] tracking-[0.14em] text-zinc-600">
        mesh · C.J. Goldman · CC-BY
      </p>
      {name ? (
        <p className="pointer-events-none absolute left-4 top-3 z-10 font-mono text-[10px] tracking-[0.24em] text-[#29f1ff]/80">
          LOCK · {name.toUpperCase()}
        </p>
      ) : null}
    </div>
  );
}
