import { listFoodDays, totals, type DayGoals, type FoodDay } from "@/lib/food-tracker";
import { formatClock, readHistory, type SavedWorkout } from "@/lib/workout";

export type DayPoint = { date: string; value: number };

export type MetricId = "kcal" | "protein" | "carbs" | "fat" | "volume" | "sessions";

export type MetricCard = {
  id: MetricId;
  title: string;
  unit: string;
  hint: string;
  total: number;
  empty: boolean;
  emptyCopy: string;
  href: string;
  series: DayPoint[];
};

function lastNDates(n: number) {
  const out: string[] = [];
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  for (let i = n - 1; i >= 0; i--) {
    const x = new Date(d);
    x.setDate(d.getDate() - i);
    const y = x.getFullYear();
    const m = String(x.getMonth() + 1).padStart(2, "0");
    const day = String(x.getDate()).padStart(2, "0");
    out.push(`${y}-${m}-${day}`);
  }
  return out;
}

function dateOfWorkout(w: SavedWorkout) {
  const d = new Date(w.finishedAt);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function fillSeries(dates: string[], byDate: Map<string, number>): DayPoint[] {
  return dates.map((date) => ({ date, value: byDate.get(date) ?? 0 }));
}

function hasSignal(series: DayPoint[]) {
  return series.some((p) => p.value > 0);
}

export function buildAnalyses(): MetricCard[] {
  const dates = lastNDates(14);
  const days = listFoodDays();
  const logged = new Map<string, DayGoals>();
  for (const day of days) {
    if (!day.items.length) continue;
    logged.set(day.date, totals(day));
  }

  const kcalMap = new Map<string, number>();
  const proteinMap = new Map<string, number>();
  const carbsMap = new Map<string, number>();
  const fatMap = new Map<string, number>();
  for (const [date, t] of logged) {
    kcalMap.set(date, t.kcal);
    proteinMap.set(date, t.protein);
    carbsMap.set(date, t.carbs);
    fatMap.set(date, t.fat);
  }

  const workouts = readHistory();
  const volumeMap = new Map<string, number>();
  const sessionMap = new Map<string, number>();
  for (const w of workouts) {
    const date = dateOfWorkout(w);
    volumeMap.set(date, (volumeMap.get(date) ?? 0) + w.volume);
    sessionMap.set(date, (sessionMap.get(date) ?? 0) + 1);
  }

  const kcal = fillSeries(dates, kcalMap);
  const protein = fillSeries(dates, proteinMap);
  const carbs = fillSeries(dates, carbsMap);
  const fat = fillSeries(dates, fatMap);
  const volume = fillSeries(dates, volumeMap);
  const sessions = fillSeries(dates, sessionMap);

  const sum = (s: DayPoint[]) => s.reduce((n, p) => n + p.value, 0);

  return [
    {
      id: "kcal",
      title: "Calories",
      unit: "kcal",
      hint: "Somme des repas loggés, 14 jours.",
      total: sum(kcal),
      empty: !hasSignal(kcal),
      emptyCopy: "Aucun repas loggé. Les calories n’apparaissent qu’après un aliment dans Food Tracker.",
      href: "/food-tracker",
      series: kcal,
    },
    {
      id: "protein",
      title: "Protéines",
      unit: "g",
      hint: "Grammes de protéines loggés, pas les kcal.",
      total: sum(protein),
      empty: !hasSignal(protein),
      emptyCopy: "Pas de protéines loggées. Ajoute les grammes sur chaque aliment — ce n’est pas les calories.",
      href: "/food-tracker",
      series: protein,
    },
    {
      id: "carbs",
      title: "Glucides",
      unit: "g",
      hint: "Grammes de glucides loggés.",
      total: sum(carbs),
      empty: !hasSignal(carbs),
      emptyCopy: "Pas de glucides loggés. Renseigne les glucides à l’ajout d’un aliment.",
      href: "/food-tracker",
      series: carbs,
    },
    {
      id: "fat",
      title: "Lipides",
      unit: "g",
      hint: "Grammes de lipides loggés.",
      total: sum(fat),
      empty: !hasSignal(fat),
      emptyCopy: "Pas de lipides loggés. Les graisses ont leur propre champ, distinct des kcal.",
      href: "/food-tracker",
      series: fat,
    },
    {
      id: "volume",
      title: "Volume",
      unit: "kg",
      hint: "Charge × reps des séries validées.",
      total: sum(volume),
      empty: !hasSignal(volume),
      emptyCopy: "Aucune série validée. Termine une séance pour voir le volume ici.",
      href: "/workout",
      series: volume,
    },
    {
      id: "sessions",
      title: "Séances",
      unit: "séance(s)",
      hint: "Séances sauvegardées, pas un proxy calories.",
      total: sum(sessions),
      empty: !hasSignal(sessions),
      emptyCopy: "Historique vide. Démarre un entraînement, puis Terminer la séance.",
      href: "/workout",
      series: sessions,
    },
  ];
}

export function recentWorkouts(limit = 8): SavedWorkout[] {
  return readHistory().slice(0, limit);
}

export function workoutSummary(w: SavedWorkout) {
  const sets = w.exercises.reduce((n, e) => n + e.sets.filter((s) => s.done).length, 0);
  return {
    title: w.title,
    when: new Date(w.finishedAt).toLocaleDateString("fr-FR"),
    clock: formatClock(w.durationSec),
    volume: Math.round(w.volume),
    exercises: w.exercises.length,
    sets,
  };
}

export function recentFood(limit = 8): FoodDay[] {
  return listFoodDays()
    .filter((d) => d.items.length > 0)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, limit);
}

export function lastPr(): { name: string; kg: number; reps: number } | null {
  const hist = readHistory();
  if (!hist.length) return null;
  const latest = hist[0];
  for (const ex of latest.exercises) {
    const done = [...ex.sets].reverse().find((s) => s.done && s.kg > 0);
    if (!done) continue;
    let bestBefore = 0;
    for (const older of hist.slice(1)) {
      const prev = older.exercises.find((e) => e.catalogId === ex.catalogId);
      if (!prev) continue;
      for (const s of prev.sets) {
        if (s.done) bestBefore = Math.max(bestBefore, s.kg);
      }
    }
    if (done.kg > bestBefore && bestBefore > 0) {
      return { name: ex.name, kg: done.kg, reps: done.reps };
    }
  }
  return null;
}
