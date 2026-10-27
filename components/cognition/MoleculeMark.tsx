export function MoleculeMark({ seed }: { seed: string }) {
  const n = seed.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  const rings = [
    { cx: 18 + (n % 8), cy: 16, r: 5 },
    { cx: 32, cy: 12 + (n % 5), r: 4 },
    { cx: 28, cy: 28, r: 6 },
  ];
  return (
    <svg viewBox="0 0 48 48" className="h-14 w-14 text-cyan-200/35" fill="none" aria-hidden>
      <rect width="48" height="48" rx="8" className="fill-white/[0.04]" />
      {rings.map((c, i) => (
        <circle key={i} cx={c.cx} cy={c.cy} r={c.r} stroke="currentColor" strokeWidth="1.2" />
      ))}
      <path
        d={`M${rings[0].cx} ${rings[0].cy} L${rings[1].cx} ${rings[1].cy} L${rings[2].cx} ${rings[2].cy}`}
        stroke="currentColor"
        strokeWidth="1"
      />
    </svg>
  );
}
