export type FrontloadMode = "none" | "saturated" | "weeks-in";

export type FrontloadInput = {
  halfLifeDays: number;
  intervalDays: number;
  maintenanceMg: number;
  transitionWeeks: number;
  horizonWeeks?: number;
  mode?: FrontloadMode;
  currentMg?: number;
  currentIntervalDays?: number;
  weeksIn?: number;
};

export type FrontloadShot = {
  day: number;
  at: number;
  week: number;
  dose: number;
  phase: "load" | "maintenance";
};

export function decayFactor(halfLifeDays: number, intervalDays: number) {
  return Math.pow(0.5, intervalDays / halfLifeDays);
}

export function fullLoadDose(maintenanceMg: number, f: number) {
  return maintenanceMg / (1 - f);
}

export function weeklyToShot(weeklyMg: number, intervalDays: number) {
  return (weeklyMg * intervalDays) / 7;
}

export function roundMg(n: number) {
  return Math.round(n * 10) / 10;
}

export function formatMg(n: number) {
  const r = roundMg(n);
  return Number.isInteger(r) ? String(r) : r.toFixed(1);
}

export function shotToWeekly(shotMg: number, intervalDays: number) {
  return intervalDays > 0 ? (shotMg * 7) / intervalDays : 0;
}

export function formatEvery(days: number) {
  if (days <= 1.001) return "ED";
  const n = Number.isInteger(days) ? String(days) : days.toFixed(2).replace(/0+$/, "").replace(/\.$/, "");
  return `E${n}D`;
}

export function historyShots(opts: {
  mode: FrontloadMode;
  halfLifeDays: number;
  currentMg: number;
  currentIntervalDays: number;
  weeksIn: number;
  now: number;
}): Array<{ at: number; dose: number }> {
  const { mode, halfLifeDays, currentMg, currentIntervalDays, weeksIn, now } = opts;
  if (mode === "none" || currentMg <= 0 || currentIntervalDays <= 0) return [];
  const span = mode === "saturated" ? Math.max(12 * halfLifeDays, 28) : Math.max(weeksIn, 0.15) * 7;
  const shots: Array<{ at: number; dose: number }> = [];
  let t = now - currentIntervalDays;
  const start = now - span;
  while (t >= start - 1e-6) {
    shots.push({ at: t, dose: currentMg });
    t -= currentIntervalDays;
  }
  return shots;
}

function onboardAt(
  t: number,
  shots: Array<{ at: number; dose: number }>,
  halfLifeDays: number,
) {
  const k = Math.log(2) / Math.max(halfLifeDays, 0.05);
  let level = 0;
  for (const s of shots) {
    if (s.at <= t + 1e-9) level += s.dose * Math.exp(-k * (t - s.at));
  }
  return level;
}

export function planFrontload(input: FrontloadInput) {
  const { halfLifeDays, intervalDays, maintenanceMg, transitionWeeks } = input;
  const mode = input.mode ?? "none";
  const horizonWeeks = input.horizonWeeks ?? Math.max(transitionWeeks + 3, 5);
  const f = decayFactor(halfLifeDays, intervalDays);
  const full = fullLoadDose(maintenanceMg, f);
  const g = Math.min(1, 1 / Math.pow(Math.max(transitionWeeks, 0.35), 2));
  const firstAt = 1;
  const history = historyShots({
    mode,
    halfLifeDays,
    currentMg: input.currentMg ?? 0,
    currentIntervalDays: input.currentIntervalDays ?? intervalDays,
    weeksIn: input.weeksIn ?? 3,
    now: firstAt,
  });
  const onboard = onboardAt(firstAt, history, halfLifeDays);
  const first = Math.max(0, maintenanceMg + (full - onboard - maintenanceMg) * g);

  const shots: FrontloadShot[] = [];
  const loadEnd = transitionWeeks * 7;
  let extra = first - maintenanceMg;
  let day = 1;
  const lastDay = Math.round(horizonWeeks * 7);

  while (day <= lastDay + 0.01) {
    const inLoad = day <= loadEnd + 0.05;
    const dose = roundMg(inLoad ? maintenanceMg + extra : maintenanceMg);
    shots.push({
      day: Math.round(day),
      at: day,
      week: Math.ceil(day / 7),
      dose,
      phase: inLoad ? "load" : "maintenance",
    });
    extra *= f;
    day += intervalDays;
  }

  const loadShots = shots.filter((s) => s.phase === "load");
  const loadTotal = loadShots.reduce((a, s) => a + s.dose, 0);
  const flatTotal = loadShots.length * maintenanceMg;
  const extraOverFlat = loadTotal - flatTotal;
  const noLoadDaysToTarget = Math.round((4 * halfLifeDays) / intervalDays) * intervalDays;
  const atTargetDay = shots.find((s) => s.dose <= maintenanceMg * 1.08 && s.phase === "load")?.day
    ?? loadShots.at(-1)?.day
    ?? 1;

  return {
    f,
    first,
    ratio: maintenanceMg > 0 ? first / maintenanceMg : 0,
    onboard,
    history,
    shots,
    loadTotal,
    flatTotal,
    extraOverFlat,
    atTargetDay,
    noLoadDaysToTarget: Math.max(noLoadDaysToTarget, Math.round(4 * halfLifeDays)),
    soonerBy: Math.max(0, Math.round(4 * halfLifeDays) - (loadShots.at(-1)?.day ?? 0)),
  };
}

/** Remaining mass over time (mg-equivalent AU). Instant add, first-order decay. */
export function remainingCurve(
  shots: Array<{ at: number; dose: number }>,
  halfLifeDays: number,
  lastDay: number,
  step = 0.25,
  tStart = 0,
) {
  const k = Math.log(2) / Math.max(halfLifeDays, 0.05);
  const points: Array<{ t: number; level: number }> = [];
  const start = Math.min(tStart, 0);
  for (let t = start; t <= lastDay + 1e-6; t += step) {
    let level = 0;
    for (const s of shots) {
      if (s.at <= t + 1e-9) level += s.dose * Math.exp(-k * (t - s.at));
    }
    points.push({ t: Math.round(t * 1000) / 1000, level });
  }
  return points;
}

export function esterLevelCurve(opts: {
  halfLifeDays: number;
  dose: number;
  intervalDays: number;
  weeks: number;
}) {
  const k = Math.log(2) / opts.halfLifeDays;
  const last = opts.weeks * 7;
  const points: number[] = [];
  for (let day = 0; day <= last; day++) {
    let level = 0;
    for (let t = 0; t <= last; t += opts.intervalDays) {
      if (t <= day) level += opts.dose * Math.exp(-k * (day - t));
    }
    points.push(level);
  }
  return points;
}

export const ESTER_BY_SLUG: Record<string, string> = {
  "testosterone-enanthate": "test-e",
  "testosterone-cypionate": "test-c",
  "testosterone-propionate": "test-p",
  "trenbolone-acetate": "tren-a",
  "trenbolone-enanthate": "tren-e",
  "nandrolone-phenylpropionate": "npp",
  "nandrolone-decanoate": "deca",
  "methenolone-enanthate": "primo-e",
  "drostanolone-propionate": "mast-p",
  "boldenone-undecylenate": "eq",
};

export function esterForCompound(slug: string) {
  const id = ESTER_BY_SLUG[slug];
  return id ? FRONTLOAD_ESTERS.find((e) => e.id === id) : undefined;
}

export const FRONTLOAD_ESTERS: {
  id: string;
  name: string;
  halfLifeDays: number;
  defaultInterval: number;
  defaultMg: number;
}[] = [
  { id: "test-e", name: "Testosterone enanthate", halfLifeDays: 4.5, defaultInterval: 3.5, defaultMg: 250 },
  { id: "test-c", name: "Testosterone cypionate", halfLifeDays: 5, defaultInterval: 3.5, defaultMg: 200 },
  { id: "test-p", name: "Testosterone propionate", halfLifeDays: 0.8, defaultInterval: 1, defaultMg: 50 },
  { id: "tren-a", name: "Trenbolone acetate", halfLifeDays: 1, defaultInterval: 1, defaultMg: 50 },
  { id: "tren-e", name: "Trenbolone enanthate", halfLifeDays: 4.5, defaultInterval: 3.5, defaultMg: 100 },
  { id: "npp", name: "Nandrolone phenylpropionate", halfLifeDays: 2.5, defaultInterval: 2, defaultMg: 100 },
  { id: "deca", name: "Nandrolone decanoate", halfLifeDays: 7, defaultInterval: 7, defaultMg: 200 },
  { id: "primo-e", name: "Methenolone enanthate", halfLifeDays: 5, defaultInterval: 3.5, defaultMg: 200 },
  { id: "mast-p", name: "Drostanolone propionate", halfLifeDays: 1, defaultInterval: 1, defaultMg: 100 },
  { id: "eq", name: "Boldenone undecylenate", halfLifeDays: 14, defaultInterval: 7, defaultMg: 300 },
];
