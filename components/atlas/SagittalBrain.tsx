"use client";

import { useRef, useState } from "react";
import { BRAIN_REGIONS } from "@/data/brain-regions";
import type { NeuralSystem } from "@/lib/types";

type Pin = {
  id: string;
  slot: string;
  short: string;
  x: number;
  y: number;
  rx: number;
  ry: number;
  rot: number;
  color: string;
  side: "left" | "right";
  ly: number;
};

/** Coordonnées dans le viewBox 1600×900. Le plateau est inset pour laisser les HUD. */
export const BRAIN_PINS: Pin[] = [
  { id: "pfc", slot: "01", short: "PFC", x: 430, y: 330, rx: 62, ry: 42, rot: -16, color: "#29f1ff", side: "left", ly: 96 },
  { id: "acc", slot: "02", short: "ACC", x: 620, y: 268, rx: 40, ry: 18, rot: -8, color: "#7dd3fc", side: "left", ly: 176 },
  { id: "hippocampus", slot: "03", short: "HIPPOCAMPE", x: 855, y: 478, rx: 48, ry: 15, rot: 22, color: "#34d399", side: "left", ly: 256 },
  { id: "amygdala", slot: "04", short: "AMYGDALE", x: 680, y: 500, rx: 16, ry: 12, rot: 8, color: "#6ee7b7", side: "left", ly: 336 },
  { id: "hypothalamus", slot: "05", short: "HYPOTHAL.", x: 740, y: 448, rx: 16, ry: 12, rot: 0, color: "#ff7a18", side: "left", ly: 416 },
  { id: "nacc", slot: "06", short: "N. ACCUMBENS", x: 670, y: 438, rx: 16, ry: 12, rot: 6, color: "#e879f9", side: "left", ly: 496 },
  { id: "striatum", slot: "07", short: "STRIATUM", x: 690, y: 378, rx: 30, ry: 18, rot: 8, color: "#c084fc", side: "right", ly: 160 },
  { id: "vta", slot: "08", short: "VTA", x: 860, y: 490, rx: 14, ry: 12, rot: 0, color: "#818cf8", side: "right", ly: 280 },
  { id: "pituitary", slot: "09", short: "HYPOPHYSE", x: 748, y: 538, rx: 12, ry: 10, rot: 0, color: "#ffb800", side: "right", ly: 420 },
  { id: "cerebellum", slot: "10", short: "CERVELET", x: 1120, y: 640, rx: 78, ry: 48, rot: 8, color: "#22d3ee", side: "right", ly: 640 },
];

const PLATE = { x: 250, y: 30, w: 1100, h: 840 };

export function SagittalBrain({
  selected,
  hover,
  focus,
  system,
  showPaths,
  onSelect,
  onHover,
}: {
  selected: string | null;
  hover: string | null;
  focus: boolean;
  system: string;
  showPaths: boolean;
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
}) {
  const dragging = useRef(false);
  const moved = useRef(false);
  const last = useRef({ x: 0, y: 0 });
  const [rot, setRot] = useState({ x: 3, y: -7 });

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const t = e.target as HTMLElement;
    if (t.closest("[data-pin]")) return;
    dragging.current = true;
    moved.current = false;
    last.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    const dx = e.clientX - last.current.x;
    const dy = e.clientY - last.current.y;
    if (Math.abs(dx) + Math.abs(dy) > 2) moved.current = true;
    last.current = { x: e.clientX, y: e.clientY };
    setRot((r) => ({
      x: clamp(r.x - dy * 0.18, -26, 26),
      y: clamp(r.y + dx * 0.22, -38, 38),
    }));
  };

  const endDrag = () => {
    dragging.current = false;
  };

  const active = hover ?? selected;

  return (
    <div className="relative h-full w-full overflow-hidden" style={{ perspective: "1800px" }}>
      <div
        className="pointer-events-none absolute inset-x-16 bottom-[10%] h-[38%] opacity-25"
        style={{
          background: "radial-gradient(ellipse at center, rgba(41,241,255,0.16), transparent 70%)",
          transform: "rotateX(78deg) translateZ(-90px)",
        }}
      />
      <p className="pointer-events-none absolute bottom-3 left-1/2 z-10 -translate-x-1/2 font-mono text-[9px] tracking-[0.22em] text-nv-mute">
        GLISSER POUR ORBITER · DOUBLE-CLIC RESET
      </p>
      <div
        className="h-full w-full cursor-grab touch-none active:cursor-grabbing"
        style={{
          transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg)`,
          transformStyle: "preserve-3d",
          transition: dragging.current ? "none" : "transform 0.45s ease-out",
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onDoubleClick={() => setRot({ x: 3, y: -7 })}
      >
        <img
          src="/atlas/brain-atlas-sagittal.png?v=2"
          alt=""
          draggable={false}
          className="pointer-events-none absolute inset-[6%] h-[88%] w-[88%] select-none object-contain"
          style={{
            transform: "translateZ(-48px)",
            opacity: 0.16,
            filter: "blur(8px) saturate(0.65)",
          }}
        />
        <svg
          viewBox="0 0 1600 900"
          width="100%"
          height="100%"
          preserveAspectRatio="xMidYMid meet"
          className="relative h-full w-full select-none"
          style={{ transform: "translateZ(24px)" }}
        >
          <defs>
            <filter id="nvPinGlow" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="2.2" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="nvLineGlow">
              <feGaussianBlur stdDeviation="1.4" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <image
            href="/atlas/brain-atlas-sagittal.png?v=2"
            x={PLATE.x}
            y={PLATE.y}
            width={PLATE.w}
            height={PLATE.h}
            preserveAspectRatio="xMidYMid meet"
            opacity="0.4"
            style={{ mixBlendMode: "screen" }}
          />

          {focus && (
            <rect width="1600" height="900" fill="rgba(2,4,8,0.45)" className="pointer-events-none" />
          )}

          {showPaths &&
            selected &&
            BRAIN_REGIONS.find((r) => r.id === selected)?.connections.map((cid) => {
              const a = BRAIN_PINS.find((p) => p.id === selected);
              const b = BRAIN_PINS.find((p) => p.id === cid);
              if (!a || !b) return null;
              return (
                <path
                  key={cid}
                  d={`M ${a.x} ${a.y} Q ${(a.x + b.x) / 2} ${(a.y + b.y) / 2 - 28} ${b.x} ${b.y}`}
                  fill="none"
                  stroke="#ff7a18"
                  strokeWidth="1"
                  strokeDasharray="3 8"
                  strokeOpacity="0.35"
                  className="pointer-events-none"
                />
              );
            })}

          {BRAIN_PINS.map((pin) => {
            const region = BRAIN_REGIONS.find((r) => r.id === pin.id);
            const on = selected === pin.id;
            const hov = hover === pin.id;
            const sysOk =
              system === "Tous" || region?.systems.includes(system as NeuralSystem);
            const dim = (focus && !on) || !sysOk;
            const lit = on || hov;
            const stroke = on ? "#ff7a18" : lit ? pin.color : "rgba(41,241,255,0.38)";
            const boxW = lit ? 148 : 44;
            const boxX = pin.side === "left" ? 16 : 1600 - 16 - boxW;
            return (
              <g
                key={pin.id}
                opacity={dim ? 0.12 : lit ? 1 : 0.42}
                className="pointer-events-none"
                filter={lit ? "url(#nvLineGlow)" : undefined}
              >
                <path
                  d={leaderPath(pin, boxX, boxW)}
                  fill="none"
                  stroke={stroke}
                  strokeWidth={on ? 1.5 : 0.9}
                />
                <rect
                  x={boxX}
                  y={pin.ly - 12}
                  width={boxW}
                  height="20"
                  fill={on ? "rgba(255,122,24,0.14)" : "rgba(5,8,12,0.82)"}
                  stroke={stroke}
                  strokeWidth="1"
                />
                <text
                  x={boxX + 10}
                  y={pin.ly + 3}
                  fill={on ? "#ff9f50" : "#c8f7ff"}
                  fontSize="11"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                  letterSpacing="0.14em"
                >
                  {lit ? `${pin.slot}  ${pin.short}` : pin.slot}
                </text>
              </g>
            );
          })}

          {BRAIN_PINS.map((pin) => {
            const region = BRAIN_REGIONS.find((r) => r.id === pin.id);
            const on = selected === pin.id;
            const hov = hover === pin.id;
            const sysOk =
              system === "Tous" || region?.systems.includes(system as NeuralSystem);
            const dim = (focus && !on) || !sysOk;
            const lit = on || hov;
            return (
              <g
                key={`hit-${pin.id}`}
                data-pin={pin.id}
                opacity={dim ? 0.16 : 1}
                className="cursor-pointer"
                onClick={() => {
                  if (moved.current) return;
                  onSelect(pin.id);
                }}
                onMouseEnter={() => onHover(pin.id)}
                onMouseLeave={() => onHover(null)}
              >
                <ellipse
                  cx={pin.x}
                  cy={pin.y}
                  rx={pin.rx}
                  ry={pin.ry}
                  transform={`rotate(${pin.rot} ${pin.x} ${pin.y})`}
                  fill="transparent"
                  stroke={lit ? (on ? "#ff7a18" : pin.color) : "transparent"}
                  strokeWidth={on ? 1.3 : 1}
                  strokeDasharray={on ? undefined : "3 5"}
                />
                <circle
                  cx={pin.x}
                  cy={pin.y}
                  r={on ? 5 : 3.2}
                  fill="#05070a"
                  stroke={on ? "#ff7a18" : pin.color}
                  strokeWidth="1.3"
                  filter={lit ? "url(#nvPinGlow)" : undefined}
                />
                <circle cx={pin.x} cy={pin.y} r="1.2" fill={on ? "#ff7a18" : "#fff"} />
              </g>
            );
          })}
        </svg>
      </div>
      {active ? (
        <p className="pointer-events-none absolute left-4 top-3 z-10 font-mono text-[10px] tracking-[0.24em] text-[#29f1ff]/80">
          LOCK · {BRAIN_REGIONS.find((r) => r.id === active)?.name.toUpperCase()}
        </p>
      ) : null}
    </div>
  );
}

function leaderPath(pin: Pin, boxX: number, boxW: number) {
  if (pin.side === "left") {
    const start = boxX + boxW;
    const knee = Math.min(pin.x - 28, 270);
    return `M ${start} ${pin.ly} H ${knee} L ${pin.x} ${pin.y}`;
  }
  const start = boxX;
  const knee = Math.max(pin.x + 28, 1330);
  return `M ${start} ${pin.ly} H ${knee} L ${pin.x} ${pin.y}`;
}

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}
