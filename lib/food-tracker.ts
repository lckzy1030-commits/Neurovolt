import type { RefeedMacros, RefeedTierId } from "@/lib/refeed";

export const FOOD_DAY_PREFIX = "nv-food-";

export type FoodItem = {
  id: string;
  name: string;
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
};

export type DayGoals = {
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
};

export type FoodDay = {
  date: string;
  goals: DayGoals;
  refeed: null | { tier: RefeedTierId; label: string; appliedAt: string };
  items: FoodItem[];
};

export function todayKey(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function defaultGoals(): DayGoals {
  return { kcal: 2200, protein: 160, carbs: 220, fat: 70 };
}

export function readFoodDay(date = todayKey()): FoodDay {
  const empty: FoodDay = { date, goals: defaultGoals(), refeed: null, items: [] };
  if (typeof window === "undefined") return empty;
  try {
    const raw = window.localStorage.getItem(FOOD_DAY_PREFIX + date);
    if (!raw) return empty;
    const parsed = JSON.parse(raw) as FoodDay;
    return {
      date,
      goals: { ...defaultGoals(), ...parsed.goals },
      refeed: parsed.refeed ?? null,
      items: Array.isArray(parsed.items) ? parsed.items : [],
    };
  } catch {
    return empty;
  }
}

export function writeFoodDay(day: FoodDay) {
  window.localStorage.setItem(FOOD_DAY_PREFIX + day.date, JSON.stringify(day));
  window.dispatchEvent(new CustomEvent("nv-food-day", { detail: day }));
}

export function listFoodDays(): FoodDay[] {
  if (typeof window === "undefined") return [];
  const out: FoodDay[] = [];
  for (let i = 0; i < window.localStorage.length; i++) {
    const key = window.localStorage.key(i);
    if (!key?.startsWith(FOOD_DAY_PREFIX)) continue;
    const date = key.slice(FOOD_DAY_PREFIX.length);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) continue;
    out.push(readFoodDay(date));
  }
  return out.sort((a, b) => a.date.localeCompare(b.date));
}

export function applyRefeedToToday(macros: RefeedMacros, tier: { id: RefeedTierId; label: string }) {
  const date = todayKey();
  const day = readFoodDay(date);
  const next: FoodDay = {
    ...day,
    date,
    goals: {
      kcal: macros.kcal,
      protein: macros.protein,
      carbs: macros.carbs,
      fat: macros.fat,
    },
    refeed: { tier: tier.id, label: tier.label, appliedAt: new Date().toISOString() },
  };
  writeFoodDay(next);
  return next;
}

export function totals(day: FoodDay): DayGoals {
  return day.items.reduce(
    (acc, it) => ({
      kcal: acc.kcal + it.kcal,
      protein: acc.protein + it.protein,
      carbs: acc.carbs + it.carbs,
      fat: acc.fat + it.fat,
    }),
    { kcal: 0, protein: 0, carbs: 0, fat: 0 },
  );
}
