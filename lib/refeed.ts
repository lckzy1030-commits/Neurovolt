export const FREE_REFEED_LIMIT = 2;
export const REFEED_USAGE_KEY = "nv-refeed-usage";
export const REFEED_LAST_PLAN_KEY = "nv-refeed-last-plan";

export function isoWeekKey(d = new Date()) {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
  const week = Math.ceil(((t.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  return `${t.getUTCFullYear()}-W${String(week).padStart(2, "0")}`;
}

export type RefeedUsage = { week: string; used: number };

export function readRefeedUsage(): RefeedUsage {
  const week = isoWeekKey();
  if (typeof window === "undefined") return { week, used: 0 };
  try {
    const raw = window.localStorage.getItem(REFEED_USAGE_KEY);
    if (!raw) return { week, used: 0 };
    const parsed = JSON.parse(raw) as RefeedUsage;
    if (parsed.week !== week) return { week, used: 0 };
    return { week, used: Math.max(0, Math.min(FREE_REFEED_LIMIT, Number(parsed.used) || 0)) };
  } catch {
    return { week, used: 0 };
  }
}

export function writeRefeedUsage(usage: RefeedUsage) {
  window.localStorage.setItem(REFEED_USAGE_KEY, JSON.stringify(usage));
}

export function remainingRefeeds(usage: RefeedUsage) {
  return Math.max(0, FREE_REFEED_LIMIT - usage.used);
}

export type RefeedTierId = "conservateur" | "modere" | "agressif";

export const REFEED_TIERS: Record<
  RefeedTierId,
  { id: RefeedTierId; label: string; hint: string; factor: number; fatShare: number }
> = {
  conservateur: {
    id: "conservateur",
    label: "Conservateur",
    hint: "+10% · lever le pied",
    factor: 1.1,
    fatShare: 0.22,
  },
  modere: {
    id: "modere",
    label: "Modéré",
    hint: "+18% · le standard",
    factor: 1.18,
    fatShare: 0.2,
  },
  agressif: {
    id: "agressif",
    label: "Agressif",
    hint: "+28% · glucides hauts",
    factor: 1.28,
    fatShare: 0.16,
  },
};

export type RefeedMacros = {
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  surplus: number;
};

export type RefeedPlan = RefeedMacros & {
  tdee: number;
  proteinG: number;
  weightKg: number;
};

export function macrosForTier(input: { tdee: number; proteinG: number; weightKg: number }, tier: RefeedTierId): RefeedMacros {
  const spec = REFEED_TIERS[tier];
  const tdee = Math.max(800, input.tdee);
  const protein = Math.max(60, Math.round(input.proteinG || input.weightKg * 2.2));
  const kcal = Math.round(tdee * spec.factor);
  const fat = Math.max(35, Math.round((kcal * spec.fatShare) / 9));
  const carbs = Math.max(40, Math.round((kcal - protein * 4 - fat * 9) / 4));
  return { kcal, protein, carbs, fat, surplus: kcal - tdee };
}

export function planRefeed(input: { tdee: number; proteinG: number; weightKg: number }, tier: RefeedTierId = "modere"): RefeedPlan {
  return { ...input, ...macrosForTier(input, tier) };
}

export function readLastPlan(): RefeedPlan | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(REFEED_LAST_PLAN_KEY);
    if (!raw) return null;
    const p = JSON.parse(raw) as RefeedPlan;
    if (!p?.kcal || !p?.tdee) return null;
    return p;
  } catch {
    return null;
  }
}

export function writeLastPlan(plan: RefeedPlan) {
  window.sessionStorage.setItem(REFEED_LAST_PLAN_KEY, JSON.stringify(plan));
}
