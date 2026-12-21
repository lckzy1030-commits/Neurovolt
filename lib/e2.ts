// Estradiol estimation for a weekly testosterone dose, with one optional compound on top.
//
// Two published male datasets carry the whole model:
//
// 1. Bhasin 2001 (Am J Physiol 281:E1172) — 61 eugonadal men, GnRH agonist to shut down
//    endogenous production, then weekly testosterone enanthate at 25/50/125/300/600 mg.
//    Table 2 gives trough total testosterone one week after the injection. Exogenous
//    testosterone suppresses LH the same way, so the trough anchors transfer reasonably.
//
// 2. Lakshman 2010 (JCEM 95:3955) — the estradiol follow-up on the same cohort plus older
//    men. Table 3 fits total E2 against total testosterone to a rectangular hyperbola,
//    E2 = A·TT/(B + TT), which is aromatase saturating as substrate climbs.
//
// Everything downstream is a population average at trough. Individual aromatisation varies
// several-fold with body fat, SHBG, age and assay, which is why every number here ships
// with a range.

export type AgeGroup = "young" | "older";

/** Trough total testosterone, ng/dL, one week after a weekly injection. Bhasin 2001 Table 2. */
export const TROUGH_T_ANCHORS: { weekly: number; totalT: number }[] = [
  { weekly: 25, totalT: 253 },
  { weekly: 50, totalT: 306 },
  { weekly: 125, totalT: 570 },
  { weekly: 300, totalT: 1345 },
  { weekly: 600, totalT: 2370 },
];

/** Lakshman 2010 Table 3: E2 = A·TT/(B + TT), with the standard error on A. */
export const AROMATISATION: Record<AgeGroup, { a: number; aSe: number; b: number; r2: number; label: string }> = {
  young: { a: 100.7, aSe: 12.4, b: 1981.0, r2: 0.66, label: "under 60" },
  older: { a: 138.3, aSe: 9.3, b: 1470.1, r2: 0.812, label: "60 and over" },
};

/** The vault's own estradiol reference range, kept in step with lib/coach-labs.ts. */
export const E2_RANGE = { low: 15, high: 50, unit: "pg/mL" } as const;

/** Lakshman 2010: multiply pg/mL by this for pmol/L. */
export const PMOL_PER_PG = 3.671;

export const DOSE_MIN = 50;
export const DOSE_MAX = 1500;

export type E2Band = "low" | "normal" | "elevated";

export function classifyE2(pgPerMl: number): E2Band {
  if (pgPerMl < E2_RANGE.low) return "low";
  if (pgPerMl > E2_RANGE.high) return "elevated";
  return "normal";
}

export const BAND_LABEL: Record<E2Band, string> = {
  low: "low",
  normal: "in range",
  elevated: "elevated",
};

/**
 * Trough total testosterone for a weekly dose, ng/dL.
 * Linear between the measured doses; past 600 mg it extends the 300→600 slope, which is the
 * part of this model with no data under it.
 */
export function troughTotalT(weeklyMg: number): number {
  const pts = TROUGH_T_ANCHORS;
  const first = pts[0];
  const last = pts[pts.length - 1];
  if (weeklyMg <= first.weekly) return (weeklyMg / first.weekly) * first.totalT;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1];
    const b = pts[i];
    if (weeklyMg <= b.weekly) {
      return a.totalT + ((weeklyMg - a.weekly) / (b.weekly - a.weekly)) * (b.totalT - a.totalT);
    }
  }
  const prev = pts[pts.length - 2];
  const slope = (last.totalT - prev.totalT) / (last.weekly - prev.weekly);
  return last.totalT + (weeklyMg - last.weekly) * slope;
}

/** Total E2 in pg/mL for a total testosterone in ng/dL. */
export function e2FromTotalT(totalT: number, age: AgeGroup): number {
  const { a, b } = AROMATISATION[age];
  return (a * totalT) / (b + totalT);
}

export type E2Estimate = {
  weekly: number;
  totalT: number;
  e2: number;
  /** Spread from the standard error on A alone — the model's own uncertainty, not between-person spread. */
  lo: number;
  hi: number;
};

export function estimateE2(weeklyMg: number, age: AgeGroup): E2Estimate {
  const { a, aSe, b } = AROMATISATION[age];
  const totalT = troughTotalT(weeklyMg);
  const ratio = totalT / (b + totalT);
  return {
    weekly: weeklyMg,
    totalT,
    e2: a * ratio,
    lo: (a - aSe) * ratio,
    hi: (a + aSe) * ratio,
  };
}

/** Weekly dose that lands closest to a measured E2 — used to place a bloodwork point on the curve. */
export function doseForE2(target: number, age: AgeGroup): number | null {
  const { a, b } = AROMATISATION[age];
  if (target <= 0 || target >= a) return null;
  const totalT = (b * target) / (a - target);
  let lo = DOSE_MIN;
  let hi = DOSE_MAX;
  if (troughTotalT(hi) < totalT) return null;
  if (troughTotalT(lo) > totalT) return null;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (troughTotalT(mid) < totalT) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

// ---------------------------------------------------------------------------
// Aromatase inhibitors
// ---------------------------------------------------------------------------

export type Evidence = "measured" | "modelled";

export type AiRegimen = {
  id: string;
  label: string;
  /** Weekly milligrams, the only quantity the suppression curve reads. */
  weeklyMg: number;
  evidence: Evidence;
  note?: string;
};

export type AiDrug = {
  id: "exemestane" | "anastrozole";
  name: string;
  brand: string;
  slug: string;
  blurb: string;
  /** Suppression asymptote and half-saturation in weekly mg, fitted to the male trials below. */
  sMax: number;
  k: number;
  regimens: AiRegimen[];
  source: string;
};

export const AI_DRUGS: AiDrug[] = [
  {
    id: "exemestane",
    name: "exemestane",
    brand: "aromasin",
    slug: "/database/exemestane",
    blurb: "steroidal, irreversible. the enzyme has to be rebuilt.",
    // Mauras 2003: 25 mg/day cut E2 38% at the 24 h trough, 50 mg/day 32% — no gain from
    // doubling. The curve saturates almost immediately because the data says it does.
    sMax: 0.4,
    k: 9.2,
    regimens: [
      { id: "ex-12-eod", label: "12.5 mg every other day", weeklyMg: 43.75, evidence: "modelled" },
      { id: "ex-25-eod", label: "25 mg every other day", weeklyMg: 87.5, evidence: "modelled" },
      { id: "ex-12-ed", label: "12.5 mg daily", weeklyMg: 87.5, evidence: "modelled" },
      {
        id: "ex-25-ed",
        label: "25 mg daily",
        weeklyMg: 175,
        evidence: "measured",
        note: "the studied dose, and the breast-cancer label dose.",
      },
      {
        id: "ex-50-ed",
        label: "50 mg daily",
        weeklyMg: 350,
        evidence: "measured",
        note: "measured no better than 25 mg. twice the drug, same estradiol.",
      },
    ],
    source: "Mauras 2003, JCEM 88:5951 — 12 healthy young men, 10 days, crossover.",
  },
  {
    id: "anastrozole",
    name: "anastrozole",
    brand: "arimidex",
    slug: "/database/anastrozole",
    blurb: "non-steroidal, reversible. stop it and estradiol comes back.",
    // Mauras 2000: 0.5 mg/day −50%, 1 mg/day −54% in young men. Fitted through both points.
    sMax: 0.587,
    k: 0.609,
    regimens: [
      { id: "an-025-eod", label: "0.25 mg every other day", weeklyMg: 0.875, evidence: "modelled" },
      { id: "an-025-ed", label: "0.25 mg daily", weeklyMg: 1.75, evidence: "modelled" },
      { id: "an-05-eod", label: "0.5 mg every other day", weeklyMg: 1.75, evidence: "modelled" },
      {
        id: "an-1-2w",
        label: "1 mg twice a week",
        weeklyMg: 2,
        evidence: "measured",
        note: "Leder 2004 saw 37% in elderly men on this schedule.",
      },
      { id: "an-05-ed", label: "0.5 mg daily", weeklyMg: 3.5, evidence: "measured" },
      { id: "an-1-ed", label: "1 mg daily", weeklyMg: 7, evidence: "measured", note: "barely below 0.5 mg. the curve is flat up here." },
    ],
    source: "Mauras 2000, JCEM 85:2370 — 12 young men, 10 days, randomised crossover.",
  },
];

/** Fraction of estradiol removed, 0–1. */
export function aiSuppression(drug: AiDrug, weeklyMg: number): number {
  return (drug.sMax * weeklyMg) / (drug.k + weeklyMg);
}

// ---------------------------------------------------------------------------
// Boldenone
// ---------------------------------------------------------------------------

// No human aromatisation study exists. The "half of testosterone" figure traces back to
// Llewellyn's Anabolics, citing an in vitro paper that never mentions boldenone. Logged
// bloodwork points the other way often enough that the honest output is a band whose floor
// sits at or below the testosterone-only number.
export const BOLDENONE = {
  slug: "/database/boldenone-undecylenate",
  /** Upper bound only: boldenone treated as half an equivalent testosterone dose. */
  maxTestEquivalent: 0.5,
  claim: "half the aromatisation of testosterone",
  claimSource: "Llewellyn, Anabolics — traced to an in vitro study that does not cover boldenone.",
  counter:
    "logged bloodwork on testosterone plus boldenone often comes back at or under the testosterone-only number, which fits boldenone competing for aromatase rather than feeding it.",
};

export type BoldenoneEstimate = { floor: E2Estimate; ceiling: E2Estimate };

/** Testosterone-only on the floor, testosterone + half the boldenone on the ceiling. */
export function estimateWithBoldenone(testWeekly: number, boldWeekly: number, age: AgeGroup): BoldenoneEstimate {
  return {
    floor: estimateE2(testWeekly, age),
    ceiling: estimateE2(testWeekly + boldWeekly * BOLDENONE.maxTestEquivalent, age),
  };
}

// ---------------------------------------------------------------------------
// Chart
// ---------------------------------------------------------------------------

export type CurvePoint = { weekly: number; e2: number; lo: number; hi: number };

export function e2Curve(maxWeekly: number, age: AgeGroup, steps = 72): CurvePoint[] {
  const out: CurvePoint[] = [];
  const span = maxWeekly - DOSE_MIN;
  for (let i = 0; i <= steps; i++) {
    const weekly = DOSE_MIN + (span * i) / steps;
    const { e2, lo, hi } = estimateE2(weekly, age);
    out.push({ weekly, e2, lo, hi });
  }
  return out;
}

export const CITATIONS = [
  {
    key: "Bhasin 2001",
    text: "Testosterone dose-response relationships in healthy young men. Am J Physiol Endocrinol Metab 281:E1172. Trough testosterone per weekly dose.",
    href: "https://journals.physiology.org/doi/full/10.1152/ajpendo.2001.281.6.e1172",
  },
  {
    key: "Lakshman 2010",
    text: "Injected testosterone dose and age on conversion to estradiol and DHT. JCEM 95:3955. The saturating estradiol curve.",
    href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2913038/",
  },
  {
    key: "Mauras 2000",
    text: "Estrogen suppression in males: metabolic effects. JCEM 85:2370. Anastrozole 0.5 and 1 mg daily in young men.",
    href: "https://doi.org/10.1210/jcem.85.7.6676",
  },
  {
    key: "Mauras 2003",
    text: "Pharmacokinetics and dose finding of exemestane in young males. JCEM 88:5951.",
    href: "https://pubmed.ncbi.nlm.nih.gov/14671195/",
  },
];
