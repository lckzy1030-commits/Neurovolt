"use client";

import { useState } from "react";

type Props = {
  size?: "hero" | "inline";
  className?: string;
};

export function PasserProButton({ size = "hero", className = "" }: Props) {
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<null | { kind: "config" | "error"; text: string }>(null);

  async function startCheckout() {
    setBusy(true);
    setNotice(null);
    try {
      const res = await fetch("/api/checkout", { method: "POST" });
      const data = (await res.json()) as { url?: string; configured?: boolean; message?: string };
      if (data.url) {
        window.location.assign(data.url);
        return;
      }
      if (data.configured === false || res.status === 503) {
        setNotice({
          kind: "config",
          text: data.message ?? "Stripe n’est pas encore configuré. Le paiement arrive — le parcours Pro est déjà en place.",
        });
        return;
      }
      setNotice({
        kind: "error",
        text: data.message ?? "Le checkout n’a pas pu s’ouvrir. Réessaie dans un instant.",
      });
    } catch {
      setNotice({
        kind: "error",
        text: "Pas de connexion au paiement. Vérifie le réseau et réessaie.",
      });
    } finally {
      setBusy(false);
    }
  }

  const hero = size === "hero";

  return (
    <div className={className}>
      <button
        type="button"
        onClick={startCheckout}
        disabled={busy}
        className={
          hero
            ? "flex w-full items-center justify-center rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 px-6 py-4 text-[17px] font-semibold tracking-tight text-zinc-950 shadow-[0_0_40px_rgba(245,158,11,0.35)] transition hover:from-amber-200 hover:to-amber-400 disabled:opacity-70"
            : "inline-flex items-center justify-center rounded-full bg-amber-400 px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-zinc-950 hover:bg-amber-300 disabled:opacity-70"
        }
      >
        {busy ? "Ouverture du paiement…" : "Passer Pro"}
      </button>
      {notice ? (
        <div
          className={`mt-3 rounded-xl border px-4 py-3 text-[13px] leading-relaxed ${
            notice.kind === "config"
              ? "border-amber-400/30 bg-amber-400/10 text-amber-100"
              : "border-red-400/25 bg-red-500/10 text-red-100"
          }`}
        >
          <p className="font-medium">{notice.kind === "config" ? "Bientôt — config requise" : "Paiement indisponible"}</p>
          <p className="mt-1 text-[12px] opacity-90">{notice.text}</p>
        </div>
      ) : null}
    </div>
  );
}
