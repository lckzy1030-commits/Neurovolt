import type { Compound } from "@/lib/types";

/** Fiche structurelle courte — à enrichir plus tard comme les nootropes. */
export function sketch(partial: Partial<Compound> & Pick<Compound, "slug" | "name" | "summary">): Compound {
  return {
    aliases: [],
    category: "adjunct",
    status: "research",
    halfLife: "Voir littérature / SmPC.",
    routes: ["Orale"],
    reconstitution: undefined,
    mechanism: partial.summary,
    mechanismDetail: partial.summary,
    signaling: "Voir fiche — structure de corpus, pas un protocole.",
    metabolism: "Hépatique et/ou rénal selon la molécule. Labs > folklore.",
    bioavailability: [{ route: "Orale", estimate: "Variable", note: "Fiche de classification." }],
    receptors: [],
    systems: ["androgen"],
    brainRegions: [],
    protocols: [
      {
        level: "beginner",
        context: "Éducatif uniquement",
        range: "Non posé ici",
        frequency: "—",
        notes: "Pas une posologie. Usage recherche / lecture.",
      },
    ],
    effects: [],
    sideEffects: ["Voir classe et SmPC."],
    anecdotes: [],
    onset: "Variable",
    individualVariance: "Élevée.",
    precautions: ["Pas un conseil médical.", "Surveillance clinique si médicament."],
    interactions: [],
    contraindications: ["Grossesse selon classe", "Hypersensibilité"],
    stacks: [],
    sources: [{ title: "Classification éducative NeuroVault — pas une AMM / pas un cycle." }],
    tags: [],
    popularity: 45,
    evidenceOverall: 2,
    ...partial,
  };
}
