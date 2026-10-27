"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ROUTINES,
  formatClock,
  readHistory,
  readLive,
  startEmpty,
  startRoutine,
  writeLive,
  type SavedWorkout,
} from "@/lib/workout";

export function WorkoutHub({ justFinished }: { justFinished?: boolean }) {
  const router = useRouter();
  const [live, setLive] = useState(false);
  const [history, setHistory] = useState<SavedWorkout[]>([]);
  const [replaceAsk, setReplaceAsk] = useState<null | { kind: "empty" | "routine"; id?: string }>(null);

  useEffect(() => {
    setLive(Boolean(readLive()));
    setHistory(readHistory());
  }, [justFinished]);

  function goLive() {
    router.push("/workout/session");
  }

  function beginEmpty() {
    if (readLive()) {
      setReplaceAsk({ kind: "empty" });
      return;
    }
    writeLive(startEmpty());
    goLive();
  }

  function beginRoutine(id: string) {
    if (readLive()) {
      setReplaceAsk({ kind: "routine", id });
      return;
    }
    const r = ROUTINES.find((x) => x.id === id);
    if (!r) return;
    writeLive(startRoutine(r));
    goLive();
  }

  function confirmReplace() {
    if (!replaceAsk) return;
    if (replaceAsk.kind === "empty") writeLive(startEmpty());
    else {
      const r = ROUTINES.find((x) => x.id === replaceAsk.id);
      if (r) writeLive(startRoutine(r));
    }
    setReplaceAsk(null);
    goLive();
  }

  return (
    <div>
      <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-600">Workout</p>
      <h1 className="text-[2rem] font-medium tracking-tight">entraînement</h1>
      <p className="mt-2 max-w-xl text-[14px] text-zinc-500">
        Tu démarres une séance — pas une fiche. Séries, repos, volume, puis tu sauvegardes.
      </p>

      {justFinished ? (
        <p className="mt-5 rounded-2xl border border-emerald-400/25 bg-emerald-500/10 px-4 py-3 text-[14px] text-emerald-100">
          Séance enregistrée. Elle est dans l’historique, en bas.
        </p>
      ) : null}

      {live ? (
        <button
          type="button"
          onClick={goLive}
          className="mt-6 w-full rounded-2xl border border-amber-400/40 bg-amber-400/10 px-5 py-4 text-left hover:bg-amber-400/15"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-amber-300">En cours</p>
          <p className="mt-1 text-[16px] font-medium text-zinc-50">Reprendre la séance</p>
        </button>
      ) : null}

      <button
        type="button"
        onClick={beginEmpty}
        className="mt-4 w-full rounded-2xl bg-zinc-100 py-4 text-[16px] font-semibold text-zinc-950 hover:bg-white"
      >
        Démarrer un Entraînement Vide
      </button>

      <p className="mt-10 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600">Routines</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {ROUTINES.map((r) => (
          <button
            key={r.id}
            type="button"
            onClick={() => beginRoutine(r.id)}
            className="rounded-2xl border border-white/10 bg-[#101018] p-5 text-left hover:border-white/20"
          >
            <p className="text-[16px] font-medium text-zinc-50">{r.name}</p>
            <p className="mt-1 text-[13px] text-zinc-500">{r.hint}</p>
            <p className="mt-3 text-[12px] text-amber-300/90">Démarrer →</p>
          </button>
        ))}
      </div>

      <p className="mt-10 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600">Historique</p>
      {history.length === 0 ? (
        <p className="mt-3 text-[13px] text-zinc-600">Pas encore de séance sauvegardée.</p>
      ) : (
        <ul className="mt-3 space-y-2">
          {history.slice(0, 8).map((w) => (
            <li key={w.id} className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#101018] px-4 py-3">
              <div>
                <p className="text-[14px] text-zinc-100">{w.title}</p>
                <p className="text-[12px] text-zinc-500">
                  {formatClock(w.durationSec)} · {Math.round(w.volume).toLocaleString("fr-FR")} kg · {w.exercises.length}{" "}
                  exo
                </p>
              </div>
              <p className="font-mono text-[11px] text-zinc-600">
                {new Date(w.finishedAt).toLocaleDateString("fr-FR")}
              </p>
            </li>
          ))}
        </ul>
      )}

      {replaceAsk ? (
        <div className="fixed inset-0 z-[70] flex items-end justify-center p-4 sm:items-center">
          <button type="button" className="absolute inset-0 bg-black/65" aria-label="Fermer" onClick={() => setReplaceAsk(null)} />
          <div className="relative w-full max-w-md rounded-3xl border border-white/10 bg-[#121218] p-6">
            <h2 className="text-[1.25rem] font-medium">Une séance tourne déjà.</h2>
            <p className="mt-2 text-[14px] text-zinc-400">Reprendre, ou jeter et démarrer celle-ci ?</p>
            <button type="button" onClick={goLive} className="mt-5 w-full rounded-2xl bg-amber-400 py-3 font-semibold text-zinc-950">
              Reprendre
            </button>
            <button type="button" onClick={confirmReplace} className="mt-2 w-full rounded-2xl border border-white/15 py-3 text-zinc-200">
              Remplacer
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
