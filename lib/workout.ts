export const LIVE_KEY = "nv-workout-live";
export const HISTORY_KEY = "nv-workout-history";
export const REST_PRESETS = [60, 90, 120, 180] as const;

export type CatalogExercise = { id: string; name: string; muscle: string };

export const EXERCISE_CATALOG: CatalogExercise[] = [
  { id: "squat", name: "Squat barre", muscle: "Jambes" },
  { id: "front-squat", name: "Squat avant", muscle: "Jambes" },
  { id: "rdl", name: "RDL", muscle: "Jambes" },
  { id: "leg-press", name: "Presse à cuisses", muscle: "Jambes" },
  { id: "lunge", name: "Fentes", muscle: "Jambes" },
  { id: "leg-curl", name: "Leg curl", muscle: "Jambes" },
  { id: "bench", name: "Développé couché", muscle: "Pectoraux" },
  { id: "incline-bench", name: "Développé incliné", muscle: "Pectoraux" },
  { id: "dip", name: "Dips", muscle: "Pectoraux" },
  { id: "ohp", name: "Développé militaire", muscle: "Épaules" },
  { id: "lateral", name: "Élévations latérales", muscle: "Épaules" },
  { id: "row", name: "Row barre", muscle: "Dos" },
  { id: "pullup", name: "Tractions", muscle: "Dos" },
  { id: "lat-pulldown", name: "Tirage vertical", muscle: "Dos" },
  { id: "cable-row", name: "Tirage horizontal", muscle: "Dos" },
  { id: "deadlift", name: "Soulevé de terre", muscle: "Dos" },
  { id: "curl", name: "Curl haltères", muscle: "Bras" },
  { id: "tricep", name: "Extension triceps", muscle: "Bras" },
  { id: "plank", name: "Planche", muscle: "Gainage" },
];

export type SetRow = { id: string; kg: number; reps: number; done: boolean };
export type SessionExercise = {
  id: string;
  catalogId: string;
  name: string;
  restSec: number;
  sets: SetRow[];
};
export type LiveSession = {
  id: string;
  title: string;
  startedAt: number;
  restUntil: number | null;
  restSec: number;
  exercises: SessionExercise[];
};
export type SavedWorkout = LiveSession & {
  finishedAt: number;
  durationSec: number;
  volume: number;
};
export type Routine = {
  id: string;
  name: string;
  hint: string;
  blocks: { catalogId: string; sets: number; restSec: number }[];
};

export const ROUTINES: Routine[] = [
  {
    id: "full",
    name: "Full body",
    hint: "Squat · couché · row",
    blocks: [
      { catalogId: "squat", sets: 3, restSec: 120 },
      { catalogId: "bench", sets: 3, restSec: 90 },
      { catalogId: "row", sets: 3, restSec: 90 },
    ],
  },
  {
    id: "push",
    name: "Push",
    hint: "Couché · militaire · triceps",
    blocks: [
      { catalogId: "bench", sets: 4, restSec: 120 },
      { catalogId: "ohp", sets: 3, restSec: 90 },
      { catalogId: "tricep", sets: 3, restSec: 60 },
    ],
  },
  {
    id: "pull",
    name: "Pull",
    hint: "Tractions · row · curl",
    blocks: [
      { catalogId: "pullup", sets: 3, restSec: 90 },
      { catalogId: "row", sets: 3, restSec: 90 },
      { catalogId: "curl", sets: 3, restSec: 60 },
    ],
  },
  {
    id: "legs",
    name: "Jambes",
    hint: "Squat · RDL · fentes",
    blocks: [
      { catalogId: "squat", sets: 4, restSec: 180 },
      { catalogId: "rdl", sets: 3, restSec: 120 },
      { catalogId: "lunge", sets: 3, restSec: 90 },
    ],
  },
];

export function uid() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export function catalogById(id: string) {
  return EXERCISE_CATALOG.find((e) => e.id === id);
}

function emptySets(n: number, kg = 0, reps = 0): SetRow[] {
  return Array.from({ length: n }, () => ({ id: uid(), kg, reps, done: false }));
}

export function sessionVolume(session: LiveSession) {
  return session.exercises.reduce(
    (sum, ex) => sum + ex.sets.reduce((s, set) => s + (set.done ? set.kg * set.reps : 0), 0),
    0,
  );
}

export function exerciseVolume(ex: SessionExercise) {
  return ex.sets.reduce((s, set) => s + (set.done ? set.kg * set.reps : 0), 0);
}

export function readLive(): LiveSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(LIVE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as LiveSession;
    if (!parsed?.id || !Array.isArray(parsed.exercises)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function writeLive(session: LiveSession | null) {
  if (session) window.localStorage.setItem(LIVE_KEY, JSON.stringify(session));
  else window.localStorage.removeItem(LIVE_KEY);
}

export function readHistory(): SavedWorkout[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as SavedWorkout[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function writeHistory(items: SavedWorkout[]) {
  window.localStorage.setItem(HISTORY_KEY, JSON.stringify(items.slice(0, 40)));
  window.dispatchEvent(new CustomEvent("nv-workout"));
}

export function lastSetsFor(catalogId: string): { kg: number; reps: number } | null {
  for (const w of readHistory()) {
    const ex = w.exercises.find((e) => e.catalogId === catalogId);
    const done = ex?.sets.filter((s) => s.done).at(-1);
    if (done) return { kg: done.kg, reps: done.reps };
  }
  return null;
}

export function startEmpty(): LiveSession {
  return {
    id: uid(),
    title: "Entraînement vide",
    startedAt: Date.now(),
    restUntil: null,
    restSec: 90,
    exercises: [],
  };
}

export function startRoutine(routine: Routine): LiveSession {
  return {
    id: uid(),
    title: routine.name,
    startedAt: Date.now(),
    restUntil: null,
    restSec: routine.blocks[0]?.restSec ?? 90,
    exercises: routine.blocks.map((b) => {
      const cat = catalogById(b.catalogId);
      const prev = lastSetsFor(b.catalogId);
      return {
        id: uid(),
        catalogId: b.catalogId,
        name: cat?.name ?? b.catalogId,
        restSec: b.restSec,
        sets: emptySets(b.sets, prev?.kg ?? 0, prev?.reps ?? 0),
      };
    }),
  };
}

export function addExercise(session: LiveSession, catalogId: string): LiveSession {
  const cat = catalogById(catalogId);
  if (!cat) return session;
  if (session.exercises.some((e) => e.catalogId === catalogId)) return session;
  const prev = lastSetsFor(catalogId);
  return {
    ...session,
    exercises: [
      ...session.exercises,
      {
        id: uid(),
        catalogId,
        name: cat.name,
        restSec: session.restSec,
        sets: emptySets(3, prev?.kg ?? 0, prev?.reps ?? 0),
      },
    ],
  };
}

export function finishSession(session: LiveSession): SavedWorkout {
  const finishedAt = Date.now();
  const saved: SavedWorkout = {
    ...session,
    restUntil: null,
    finishedAt,
    durationSec: Math.max(1, Math.round((finishedAt - session.startedAt) / 1000)),
    volume: sessionVolume(session),
  };
  writeHistory([saved, ...readHistory()]);
  writeLive(null);
  return saved;
}

export function formatClock(sec: number) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}
