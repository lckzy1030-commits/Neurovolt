"use client";

import { GoProLink } from "@/components/pro/GoProLink";

export function ProLimitModal({
  open,
  onClose,
  title = "Tes refeeds Free sont posés.",
  body = "Deux calculs par semaine, c’est le rythme Free. Passe Pro pour enchaîner sans compter — et garder l’historique.",
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  body?: string;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center p-4 sm:items-center">
      <button type="button" className="absolute inset-0 bg-black/65 backdrop-blur-sm" aria-label="Fermer" onClick={onClose} />
      <div className="relative w-full max-w-md rounded-3xl border border-amber-400/30 bg-[#121218] p-6 shadow-[0_0_80px_rgba(245,158,11,0.18)]">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-amber-400">0/2 cette semaine</p>
        <h2 className="mt-2 text-[1.45rem] font-medium tracking-tight text-zinc-50">{title}</h2>
        <p className="mt-2 text-[14px] leading-relaxed text-zinc-400">{body}</p>
        <GoProLink className="mt-6">Passe Pro pour illimité</GoProLink>
        <button
          type="button"
          onClick={onClose}
          className="mt-3 w-full py-2 text-center text-[13px] text-zinc-500 hover:text-zinc-300"
        >
          Plus tard
        </button>
      </div>
    </div>
  );
}

export function ProLimitBanner({ remaining }: { remaining: number }) {
  if (remaining > 0) return null;
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-amber-400/30 bg-amber-400/10 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-[13px] leading-relaxed text-amber-100">
        <span className="font-medium">0/2 refeeds Free.</span> Passe Pro pour illimité — tu continues dès que tu veux.
      </p>
      <GoProLink variant="banner">Passe Pro pour illimité</GoProLink>
    </div>
  );
}

export function ProHistoryNudge() {
  return (
    <p className="mt-4 text-[12px] text-zinc-500">
      Ce calcul reste sur l’écran.{" "}
      <GoProLink variant="nudge">Débloque l’historique Pro →</GoProLink>
    </p>
  );
}
