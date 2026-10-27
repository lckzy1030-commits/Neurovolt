"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { RestTimer } from "@/components/workout/RestTimer";
import {
  EXERCISE_CATALOG,
  addExercise,
  exerciseVolume,
  finishSession,
  formatClock,
  readLive,
  sessionVolume,
  uid,
  writeLive,
  type LiveSession,
  type SessionExercise,
  type SetRow,
} from "@/lib/workout";

export function ActiveSession() {
  const router = useRouter();
  const [session, setSession] = useState<LiveSession | null>(null);
  const [now, setNow] = useState(Date.now());
  const [picker, setPicker] = useState(false);
  const [query, setQuery] = useState("");
  const [confirmEnd, setConfirmEnd] = useState(false);

  useEffect(() => {
    const live = readLive();
    if (!live) {
      router.replace("/workout");
      return;
    }
    setSession(live);
  }, [router]);

  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(t);
  }, []);

  const persist = useCallback((next: LiveSession) => {
    setSession(next);
    writeLive(next);
  }, []);

  const restLeft = session?.restUntil ? Math.max(0, Math.floor((session.restUntil - now) / 1000)) : 0;
  const elapsed = session ? Math.floor((now - session.startedAt) / 1000) : 0;
  const volume = session ? sessionVolume(session) : 0;

  function patchExercise(exId: string, fn: (ex: SessionExercise) => SessionExercise) {
    if (!session) return;
    persist({ ...session, exercises: session.exercises.map((e) => (e.id === exId ? fn(e) : e)) });
  }

  function toggleSet(ex: SessionExercise, set: SetRow) {
    if (!session) return;
    const done = !set.done;
    const restSec = session.restSec || ex.restSec || 90;
    persist({
      ...session,
      restUntil: done ? Date.now() + restSec * 1000 : session.restUntil,
      restSec,
      exercises: session.exercises.map((e) =>
        e.id !== ex.id
          ? e
          : { ...e, sets: e.sets.map((s) => (s.id === set.id ? { ...s, done } : s)) },
      ),
    });
  }

  function addSet(ex: SessionExercise) {
    const last = ex.sets.at(-1);
    patchExercise(ex.id, (e) => ({
      ...e,
      sets: [...e.sets, { id: uid(), kg: last?.kg ?? 0, reps: last?.reps ?? 0, done: false }],
    }));
  }

  function removeSet(ex: SessionExercise, setId: string) {
    if (ex.sets.length <= 1) return;
    patchExercise(ex.id, (e) => ({ ...e, sets: e.sets.filter((s) => s.id !== setId) }));
  }

  function removeExercise(exId: string) {
    if (!session) return;
    persist({ ...session, exercises: session.exercises.filter((e) => e.id !== exId) });
  }

  function setRest(sec: number) {
    if (!session) return;
    persist({
      ...session,
      restSec: sec,
      restUntil: session.restUntil ? Date.now() + sec * 1000 : null,
    });
  }

  function endWorkout() {
    if (!session) return;
    finishSession(session);
    router.replace("/workout?done=1");
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EXERCISE_CATALOG.filter(
      (e) => !q || e.name.toLowerCase().includes(q) || e.muscle.toLowerCase().includes(q),
    );
  }, [query]);

  if (!session) {
    return <p className="px-5 py-16 text-center text-zinc-500">Ouverture de la séance…</p>;
  }

  return (
    <div className="pb-36">
      <header className="sticky top-14 z-30 -mx-5 mb-6 border-b border-white/10 bg-[#08080d]/90 px-5 py-3 backdrop-blur-xl">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber-400">Séance en cours</p>
            <h1 className="text-[1.45rem] font-medium tracking-tight">{session.title}</h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="font-mono text-lg tabular-nums text-zinc-100">{formatClock(elapsed)}</p>
              <p className="text-[11px] text-zinc-500">{Math.round(volume).toLocaleString("fr-FR")} kg volume</p>
            </div>
            <button
              type="button"
              onClick={() => setConfirmEnd(true)}
              className="rounded-full bg-zinc-100 px-3 py-1.5 text-[12px] font-semibold text-zinc-950 hover:bg-white"
            >
              Terminer
            </button>
          </div>
        </div>
      </header>

      {session.exercises.length === 0 ? (
        <p className="rounded-2xl border border-white/10 bg-[#101018] px-4 py-8 text-center text-[14px] text-zinc-500">
          Séance vide. Ajoute un exercice — tu n’es pas en train d’éditer une routine.
        </p>
      ) : null}

      <div className="space-y-4">
        {session.exercises.map((ex) => (
          <article key={ex.id} className="rounded-3xl border border-white/10 bg-[#101018] p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-[16px] font-medium text-zinc-50">{ex.name}</h2>
                <p className="mt-0.5 text-[12px] text-zinc-500">
                  {ex.sets.filter((s) => s.done).length}/{ex.sets.length} séries · {Math.round(exerciseVolume(ex))} kg
                </p>
              </div>
              <button
                type="button"
                onClick={() => removeExercise(ex.id)}
                className="text-[11px] text-zinc-600 hover:text-zinc-300"
              >
                Retirer
              </button>
            </div>

            <div className="mt-3 grid max-w-md grid-cols-[2rem_5.75rem_5.75rem_2.4rem_1.6rem] gap-2 px-1 font-mono text-[9px] uppercase tracking-widest text-zinc-600">
              <span>#</span>
              <span>kg</span>
              <span>reps</span>
              <span className="text-center">ok</span>
              <span />
            </div>
            <div className="mt-1 max-w-md space-y-1.5">
              {ex.sets.map((set, i) => (
                <div
                  key={set.id}
                  className={`grid grid-cols-[2rem_5.75rem_5.75rem_2.4rem_1.6rem] items-center gap-2 rounded-xl px-1 py-1 ${
                    set.done ? "bg-emerald-500/10" : ""
                  }`}
                >
                  <span className="text-center font-mono text-[12px] text-zinc-500">{i + 1}</span>
                  <input
                    type="number"
                    inputMode="decimal"
                    value={set.kg}
                    onChange={(e) =>
                      patchExercise(ex.id, (x) => ({
                        ...x,
                        sets: x.sets.map((s) => (s.id === set.id ? { ...s, kg: Number(e.target.value) || 0 } : s)),
                      }))
                    }
                    className="w-24 rounded-lg border border-white/10 bg-white/[0.04] px-2 py-2 text-[15px] tabular-nums text-zinc-50 outline-none focus:border-amber-400/50"
                  />
                  <input
                    type="number"
                    inputMode="numeric"
                    value={set.reps}
                    onChange={(e) =>
                      patchExercise(ex.id, (x) => ({
                        ...x,
                        sets: x.sets.map((s) => (s.id === set.id ? { ...s, reps: Number(e.target.value) || 0 } : s)),
                      }))
                    }
                    className="w-24 rounded-lg border border-white/10 bg-white/[0.04] px-2 py-2 text-[15px] tabular-nums text-zinc-50 outline-none focus:border-amber-400/50"
                  />
                  <button
                    type="button"
                    onClick={() => toggleSet(ex, set)}
                    className={`mx-auto grid h-8 w-8 place-items-center rounded-lg text-[13px] font-bold ${
                      set.done ? "bg-emerald-400 text-zinc-950" : "border border-white/15 text-zinc-500"
                    }`}
                    aria-label={set.done ? "Série validée" : "Valider la série"}
                  >
                    ✓
                  </button>
                  <button
                    type="button"
                    onClick={() => removeSet(ex, set.id)}
                    disabled={ex.sets.length <= 1}
                    className="text-[16px] text-zinc-600 hover:text-zinc-300 disabled:opacity-20"
                    aria-label="Supprimer la série"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => addSet(ex)}
              className="mt-3 w-full rounded-xl border border-dashed border-white/15 py-2 text-[13px] text-zinc-400 hover:border-amber-400/40 hover:text-amber-200"
            >
              + Ajouter une série
            </button>
          </article>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setPicker(true)}
        className="mt-4 w-full rounded-2xl border border-white/10 bg-[#101018] py-3 text-[14px] text-zinc-200 hover:border-white/20"
      >
        + Ajouter un exercice
      </button>

      <button
        type="button"
        onClick={() => setConfirmEnd(true)}
        className="mt-3 mb-4 w-full rounded-2xl bg-zinc-100 py-3.5 text-[15px] font-semibold text-zinc-950 hover:bg-white"
      >
        Terminer la séance
      </button>

      <RestTimer
        remaining={restLeft}
        preset={session.restSec}
        onPreset={setRest}
        onSkip={() => persist({ ...session, restUntil: null })}
      />

      {picker ? (
        <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center">
          <button type="button" className="absolute inset-0 bg-black/65" aria-label="Fermer" onClick={() => setPicker(false)} />
          <div className="relative max-h-[80vh] w-full max-w-md overflow-hidden rounded-t-3xl border border-white/10 bg-[#121218] sm:rounded-3xl">
            <div className="border-b border-white/10 p-4">
              <p className="text-[15px] font-medium">Ajouter un exercice</p>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Chercher"
                className="mt-3 w-full rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-[14px] outline-none focus:border-amber-400/50"
              />
            </div>
            <ul className="max-h-[52vh] overflow-y-auto p-2">
              {filtered.map((e) => (
                <li key={e.id}>
                  <button
                    type="button"
                    onClick={() => {
                      persist(addExercise(session, e.id));
                      setPicker(false);
                      setQuery("");
                    }}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left hover:bg-white/5"
                  >
                    <span className="text-[14px] text-zinc-100">{e.name}</span>
                    <span className="text-[11px] text-zinc-500">{e.muscle}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}

      {confirmEnd ? (
        <div className="fixed inset-0 z-[70] flex items-end justify-center p-4 sm:items-center">
          <button type="button" className="absolute inset-0 bg-black/65" aria-label="Fermer" onClick={() => setConfirmEnd(false)} />
          <div className="relative w-full max-w-md rounded-3xl border border-white/10 bg-[#121218] p-6">
            <h2 className="text-[1.35rem] font-medium tracking-tight">Terminer la séance ?</h2>
            <p className="mt-2 text-[14px] text-zinc-400">
              {formatClock(elapsed)} · {Math.round(volume).toLocaleString("fr-FR")} kg de volume. Tout est sauvegardé en local.
            </p>
            <button
              type="button"
              onClick={endWorkout}
              className="mt-5 w-full rounded-2xl bg-zinc-100 py-3.5 text-[15px] font-semibold text-zinc-950"
            >
              Sauvegarder et quitter
            </button>
            <button type="button" onClick={() => setConfirmEnd(false)} className="mt-2 w-full py-2 text-[13px] text-zinc-500">
              Continuer
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
