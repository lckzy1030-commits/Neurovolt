import type { Compound } from "@/lib/types";
import { familyOf } from "@/lib/archive";

export type MixKind =
  | "dont-known"
  | "dont-anecdotal"
  | "none"
  | "mix-anecdotal"
  | "clinic";

export const MIX_META: Record<
  MixKind,
  { label: string; hint: string; tone: string; cell: string }
> = {
  "dont-known": {
    label: "Don't mix (commonly known)",
    hint: "Commonly known not to combine — overlapping mechanism, redundant pair, or a well-logged clash.",
    tone: "bg-red-600 text-white",
    cell: "bg-red-600",
  },
  "dont-anecdotal": {
    label: "Anecdotal: don't mix",
    hint: "Specific user reports say not to combine these. Not a clinic prohibition.",
    tone: "bg-amber-400 text-zinc-950",
    cell: "bg-amber-400",
  },
  none: {
    label: "No data",
    hint: "The chart has no entry for this pair. Absence is not safety.",
    tone: "bg-zinc-800 text-zinc-300",
    cell: "bg-zinc-800",
  },
  "mix-anecdotal": {
    label: "Anecdotal: can mix",
    hint: "Specific user reports say these can be combined. Not on clinic lists.",
    tone: "bg-cyan-400 text-zinc-950",
    cell: "bg-cyan-400",
  },
  clinic: {
    label: "Used in clinics",
    hint: "Used together in health and wellness clinic protocols.",
    tone: "bg-emerald-500 text-zinc-950",
    cell: "bg-emerald-500",
  },
};

function canon(slug: string) {
  if (slug.startsWith("testosterone")) return "testosterone";
  if (slug.startsWith("trenbolone")) return "trenbolone";
  if (slug.startsWith("nandrolone")) return "nandrolone";
  if (slug.startsWith("drostanolone")) return "drostanolone";
  if (slug.startsWith("boldenone")) return "boldenone";
  if (slug.startsWith("stanozolol")) return "stanozolol";
  if (slug.startsWith("methenolone")) return "methenolone";
  if (slug === "finasteride-topical") return "finasteride";
  if (slug === "armodafinil") return "modafinil";
  return slug;
}

const PAIR: Record<string, MixKind> = {
  "tamoxifen|clomiphene": "clinic",
  "tamoxifen|testosterone": "clinic",
  "anastrozole|testosterone": "clinic",
  "hcg|testosterone": "clinic",
  "enclomiphene|testosterone": "clinic",
  "clomiphene|testosterone": "clinic",
  "ipamorelin|tesamorelin": "clinic",
  "ipamorelin|cjc-1295": "clinic",
  "cjc-1295|tesamorelin": "clinic",
  "hgh|ipamorelin": "mix-anecdotal",
  "hgh|cjc-1295": "mix-anecdotal",
  "bpc-157|tb-500": "mix-anecdotal",
  "bpc-157|tb500": "mix-anecdotal",
  "semaglutide|tirzepatide": "dont-known",
  "retatrutide|tirzepatide": "dont-anecdotal",
  "retatrutide|semaglutide": "dont-known",
  "cagrilintide|semaglutide": "clinic",
  "dnp|bam15": "dont-known",
  "finasteride|dutasteride": "dont-known",
  "tadalafil|sildenafil": "dont-anecdotal",
  "noopept|alpha-gpc": "mix-anecdotal",
  "noopept|bromantane": "mix-anecdotal",
  "noopept|semax": "mix-anecdotal",
  "selank|semax": "mix-anecdotal",
  "selank|l-tyrosine": "mix-anecdotal",
  "bromantane|l-tyrosine": "mix-anecdotal",
  "bromantane|alpha-gpc": "mix-anecdotal",
  "modafinil|alpha-gpc": "mix-anecdotal",
  "modafinil|l-tyrosine": "mix-anecdotal",
  "modafinil|bromantane": "dont-anecdotal",
  "modafinil|memantine": "dont-anecdotal",
  "modafinil|noopept": "dont-anecdotal",
  "nac|tudca": "mix-anecdotal",
  "nac|memantine": "mix-anecdotal",
  "nac|l-tyrosine": "mix-anecdotal",
  "memantine|noopept": "dont-anecdotal",
  "testosterone|trenbolone": "mix-anecdotal",
  "testosterone|nandrolone": "mix-anecdotal",
  "drostanolone|testosterone": "mix-anecdotal",
  "trenbolone|nandrolone": "dont-anecdotal",
  "anastrozole|letrozole": "dont-known",
  "clomiphene|enclomiphene": "dont-known",
  "hgh|semaglutide": "mix-anecdotal",
  "telmisartan|nebivolol": "clinic",
  "telmisartan|testosterone": "clinic",
  "lions-mane|alpha-gpc": "mix-anecdotal",
  "lions-mane|noopept": "mix-anecdotal",
  "selank|nac": "mix-anecdotal",
  "finasteride|minoxidil": "clinic",
  "dutasteride|minoxidil": "clinic",
  "finasteride|testosterone": "clinic",
  "dutasteride|testosterone": "clinic",
  "caffeine|modafinil": "dont-anecdotal",
  "caffeine|methylphenidate": "dont-anecdotal",
  "caffeine|lisdexamfetamine": "dont-anecdotal",
  "caffeine|phenylpiracetam": "dont-anecdotal",
  "caffeine|l-tyrosine": "mix-anecdotal",
  "piracetam|alpha-gpc": "mix-anecdotal",
  "piracetam|citicoline": "mix-anecdotal",
  "piracetam|noopept": "mix-anecdotal",
  "phenylpiracetam|alpha-gpc": "mix-anecdotal",
  "phenylpiracetam|modafinil": "dont-anecdotal",
  "aniracetam|alpha-gpc": "mix-anecdotal",
  "citicoline|alpha-gpc": "dont-anecdotal",
  "citicoline|noopept": "mix-anecdotal",
  "mk-677|ipamorelin": "dont-anecdotal",
  "mk-677|hgh": "dont-anecdotal",
  "mk-677|cjc-1295": "dont-anecdotal",
  "mk-677|tesamorelin": "dont-anecdotal",
  "mk-677|semaglutide": "mix-anecdotal",
  "s-23|rad-140": "dont-anecdotal",
  "s-23|ostarine": "dont-anecdotal",
  "andarine|rad-140": "dont-anecdotal",
  "andarine|s-23": "dont-anecdotal",
  "s-23|tudca": "mix-anecdotal",
  "andarine|tudca": "mix-anecdotal",
  "s-23|enclomiphene": "clinic",
  "andarine|tamoxifen": "clinic",
  "piracetam|phenylpiracetam": "dont-anecdotal",
  "tudca|oxymetholone": "mix-anecdotal",
  "tudca|methandrostenolone": "mix-anecdotal",
  "nac|oxymetholone": "mix-anecdotal",
  "tamoxifen|anastrozole": "mix-anecdotal",
  "enclomiphene|anastrozole": "mix-anecdotal",
  "clenbuterol|liothyronine": "dont-anecdotal",
  "clenbuterol|albuterol": "dont-known",
  "liothyronine|levothyroxine": "dont-known",
  "sildenafil|tadalafil": "dont-anecdotal",
  "propranolol|nebivolol": "dont-known",
  "telmisartan|eplerenone": "clinic",
  "baclofen|pregabalin": "dont-anecdotal",
  "trazodone|pregabalin": "dont-anecdotal",
  "caffeine|theanine": "mix-anecdotal",
};

function key(a: string, b: string) {
  return [a, b].sort().join("|");
}

const PAIR_NORM: Record<string, MixKind> = Object.fromEntries(
  Object.entries(PAIR).map(([k, v]) => {
    const [x, y] = k.split("|");
    return [key(x, y), v];
  }),
);

const PAIR_WHY: Record<string, string> = {
  "clomiphene|tamoxifen": "Two SERMs. Clinic PCT sometimes sequences them; concurrent is redundant ER occupancy.",
  "tamoxifen|testosterone": "SERM next to androgen is how clinics watch gynecomastia / PCT — not a blast permit.",
  "anastrozole|testosterone": "AI next to testo is clinic-shaped E2 control. Titrate on labs, not on a feeling of bloat.",
  "hcg|testosterone": "hCG on-cycle is Leydig furniture in clinic TRT/fertility, not a nootropic.",
  "enclomiphene|testosterone": "Enclomiphene + androgen: clinic-shaped axis talk. Still two medicines.",
  "clomiphene|testosterone": "Clomiphene + androgen: PCT/clinic pairing. Vision and mood are the SERM bill.",
  "ipamorelin|tesamorelin": "GHRP + GHRH analogue: clinic-shaped GH pulse pair.",
  "cjc-1295|ipamorelin": "GHRH + GHRP. Pulse math, not a licence to double IGF.",
  "cjc-1295|tesamorelin": "Two GHRH-axis tools. Redundant more often than synergistic.",
  "hgh|ipamorelin": "Exogenous GH plus a secretagogue: same IGF bus. Anecdote, not a protocol.",
  "cjc-1295|hgh": "GH plus GHRH analogue — stacked in logs, still one axis.",
  "bpc-157|tb-500": "Healing-peptide folklore pair. Lots, not a tendon AMM.",
  "bpc-157|tb500": "Healing-peptide folklore pair. Lots, not a tendon AMM.",
  "semaglutide|tirzepatide": "Two incretins. Pick one receptor story — dual-agonist already includes GLP-1.",
  "retatrutide|tirzepatide": "Stacked incretin agonists. Anecdotal don’t: GI and lean-mass cost stack.",
  "retatrutide|semaglutide": "Triple-agonist plus GLP-1: same satiety lever twice.",
  "cagrilintide|semaglutide": "Amylin analogue + GLP-1 is a clinic-shaped pairing in trials.",
  "bam15|dnp": "Two uncouplers. Heat is not a personality.",
  "dutasteride|finasteride": "Two 5-ARIs. Same enzyme, dutasteride already occupies both isoforms.",
  "sildenafil|tadalafil": "Two PDE5. Hypotension/headache, not more erection math.",
  "tadalafil|sildenafil": "Two PDE5. Hypotension/headache, not more erection math.",
  "alpha-gpc|noopept": "Racetam-adjacent plus choline: the usual log pairing for the headache.",
  "bromantane|noopept": "Dipeptide plus delayed actoprotector. Anecdote stack, watch sleep.",
  "noopept|semax": "Two research noots. Map pairing, not a study cocktail.",
  "selank|semax": "The peptide cousins. Social vs trophic — stacked in logs constantly.",
  "l-tyrosine|selank": "Amino buffer next to anxiolytic peptide. Floor, not a sparkle.",
  "bromantane|l-tyrosine": "Actoprotector plus the precursor it spends. Still not a pre-workout.",
  "alpha-gpc|bromantane": "Choline plus delayed DA. Anecdote pairing on Think Quick.",
  "alpha-gpc|modafinil": "Wake core plus choline. Common, not studied as a pair.",
  "l-tyrosine|modafinil": "Wake core spending tyrosine. Sleep is the bill.",
  "bromantane|modafinil": "Two wake jobs. Logs call this jaw, not clarity.",
  "memantine|modafinil": "NMDA lid on a wake core. Anti-stack energy — don’t treat as synergy.",
  "modafinil|noopept": "Stimulant universe plus dipeptide. Anecdotal don’t: overclock, not encode.",
  "nac|tudca": "Thiol plus bile acid. Support pair, never a 17-aa permit.",
  "memantine|nac": "Come-down pair on Dopamine Reset. Floor, not a new identity.",
  "l-tyrosine|nac": "Precursor plus thiol. Harmless-looking, still two jobs.",
  "memantine|noopept": "NMDA antagonist vs AMPA-ish dipeptide. Opposite levers.",
  "testosterone|trenbolone": "Androgen base plus 19-nor. Common in logs, suppression and sleep stack.",
  "nandrolone|testosterone": "Test base plus Deca-class 19-nor. Clinic-adjacent in some TRT+ pain logs — still two axes.",
  "drostanolone|testosterone": "DHT-deriv on a testo base. Dry look is E2/water, not magic.",
  "nandrolone|trenbolone": "Two 19-nors. PRL, suppression, sleep — the classic ugly pair.",
  "anastrozole|letrozole": "Two AIs. E2 crash. Pick one.",
  "clomiphene|enclomiphene": "Parent plus the isomer. Redundant ER occupancy.",
  "hgh|semaglutide": "GH (lean/IGF) next to incretin (satiété). Anecdote body-recomp pairing.",
  "nebivolol|telmisartan": "Two antihypertensives. Clinic pairing possible, hypotension is the cost.",
  "telmisartan|testosterone": "RAS blocker next to androgen — how clinics actually watch BP.",
  "alpha-gpc|lions-mane": "Choline plus mycelium slow layer. Floor pairing.",
  "lions-mane|noopept": "Slow neurotrophin plus dipeptide. Study Time furniture.",
  "nac|selank": "Thiol plus anxiolytic peptide. Quiet Mind furniture.",
  "finasteride|minoxidil": "5-ARI plus growth. Clinic AGA pairing.",
  "dutasteride|minoxidil": "Dual-isoform 5-ARI plus growth. Clinic AGA pairing.",
  "finasteride|testosterone": "Androgen plus 5-ARI. Clinic/AGA — DHT tissue story, not a PCT.",
  "dutasteride|testosterone": "Androgen plus dual 5-ARI. Stronger DHT block, not a free pass.",
  "caffeine|modafinil": "Two wake cores. Jaw, not clarity.",
  "caffeine|methylphenidate": "Xanthine plus a prescription stimulant. Cardio stacks.",
  "caffeine|lisdexamfetamine": "Xanthine plus amphetamine prodrug. Pulse first.",
  "caffeine|phenylpiracetam": "Stimulant racetam plus coffee. Same lever twice.",
  "caffeine|l-tyrosine": "Coffee plus precursor. Harmless-looking spend.",
  "alpha-gpc|piracetam": "Classic racetam + choline pairing.",
  "citicoline|piracetam": "Citidine-choline plus piracetam. Same idea as alpha-GPC.",
  "noopept|piracetam": "Two racetam-adjacent. Redundant more than additive.",
  "alpha-gpc|phenylpiracetam": "Stimulant racetam plus choline. Watch the wake load.",
  "modafinil|phenylpiracetam": "Two wake jobs. Don’t.",
  "alpha-gpc|aniracetam": "Fat-soluble racetam plus choline. Headache pairing.",
  "alpha-gpc|citicoline": "Two choline donors. Pick one; more is GI, not more ACh.",
  "citicoline|noopept": "Choline donor plus dipeptide. Anecdote encode pair.",
  "ipamorelin|mk-677": "GHRP plus oral ghrelin mimetic. Same hunger/IGF bus.",
  "hgh|mk-677": "Exogenous GH plus MK-677. IGF twice.",
  "cjc-1295|mk-677": "GHRH analogue plus MK-677. Axis pile-up.",
  "mk-677|tesamorelin": "Two GH-axis pushes. Glucose first.",
  "mk-677|semaglutide": "Hunger mimetic vs satiety incretin. Opposite appetite levers — sometimes logged.",
  "rad-140|s-23": "Two SARMs. Two shutdowns.",
  "ostarine|s-23": "Two SARMs. Sélectif does not mean stackable.",
  "andarine|rad-140": "Two SARMs. Vision (S4) plus shutdown (RAD).",
  "andarine|s-23": "Two SARMs. Worst of both lipids.",
  "s-23|tudca": "SARM oral plus bile support. Support, not a permit.",
  "andarine|tudca": "SARM oral plus bile support. Support, not a permit.",
  "enclomiphene|s-23": "SARM plus SERM. Clinic-shaped PCT talk, still two medicines.",
  "andarine|tamoxifen": "SARM plus SERM. Corridor PCT, not a study.",
  "phenylpiracetam|piracetam": "Stimulant racetam plus the parent. Redundant ACh spend.",
  "oxymetholone|tudca": "17-aa plus bile acid. The TUDCA does not change histology.",
  "methandrostenolone|tudca": "Dianabol plus bile. Support, never a vitamin.",
  "nac|oxymetholone": "Thiol next to a 17-aa. Same story as TUDCA.",
  "anastrozole|tamoxifen": "AI plus SERM. Logged, crash E2 is the failure mode.",
  "anastrozole|enclomiphene": "AI plus SERM. Logged, crash E2 is the failure mode.",
  "clenbuterol|liothyronine": "β2 plus T3. Pulse and heat stacked. Anecdotal don’t.",
  "albuterol|clenbuterol": "Two β2. Same receptor twice.",
  "levothyroxine|liothyronine": "Two thyroid hormones. Clinic replacement is not a cut stack.",
  "nebivolol|propranolol": "Two beta-blockers. Pick the receptor story, don’t add.",
  "eplerenone|telmisartan": "MR plus ARB. Clinic-shaped BP/potassium pairing.",
  "baclofen|pregabalin": "Two GABAergics. Sedation stacks. Anecdotal don’t as a shop cocktail.",
  "pregabalin|trazodone": "Hypnotic plus gabapentinoid. Hangover math.",
  "caffeine|theanine": "The classic xanthine buffer. Anecdote, not a nootropic.",
};

function pairWhy(a: string, b: string) {
  return PAIR_WHY[key(a, b)] ?? PAIR_WHY[key(canon(a), canon(b))];
}

export type MixVerdict = { kind: MixKind; why: string; rule: string };

function verdict(kind: MixKind, why: string, rule: string): MixVerdict {
  return { kind, why, rule };
}

export function mixExplain(a: Compound, b: Compound): MixVerdict {
  if (a.slug === b.slug) return verdict("none", "Same fiche — a pair needs two names.", "identity");

  const pairHit = PAIR_NORM[key(a.slug, b.slug)] ?? PAIR_NORM[key(canon(a.slug), canon(b.slug))];
  if (pairHit) {
    return verdict(
      pairHit,
      pairWhy(a.slug, b.slug) ??
        `Named pair in the vault chart: ${a.name} × ${b.name}. Colour is a logged clash or clinic pairing, not a prescription.`,
      "explicit-pair",
    );
  }
  if (canon(a.slug) === canon(b.slug)) {
    return verdict(
      "dont-known",
      `Same ligand, two galenics (${a.name} / ${b.name}). Stacking esters of one hormone is redundant PK, not a new molecule.`,
      "same-ligand",
    );
  }

  const fa = familyOf(a).id;
  const fb = familyOf(b).id;
  const ka = a.klass;
  const kb = b.klass;

  if (a.category === "stimulant" && b.category === "stimulant") {
    return verdict("dont-anecdotal", "Two wake cores. Logs call this jaw, not clarity.", "stim-stim");
  }
  if ((a.slug === "modafinil" || b.slug === "modafinil") && (a.category === "stimulant" || b.category === "stimulant") && a.slug !== b.slug) {
    return verdict("dont-anecdotal", "Modafinil already is the wake job. A second stimulant is the same lever.", "moda-stim");
  }

  if (fa === "hormonal" && fb === "anabolics") {
    return verdict("clinic", "PCT / AI / hCG next to an androgen is how clinics actually watch an axis.", "hormonal-androgen");
  }
  if (fa === "anabolics" && fb === "hormonal") {
    return verdict("clinic", "PCT / AI / hCG next to an androgen is how clinics actually watch an axis.", "hormonal-androgen");
  }
  if (fa === "peptides" && fb === "peptides" && ka === kb && ka === "healing") {
    return verdict("mix-anecdotal", "Healing peptides get stacked in logs (BPC/TB). Anecdote, not a tendon AMM.", "healing-duo");
  }
  if (fa === "peptides" && fb === "peptides" && (ka === "secretagogue" || kb === "secretagogue")) {
    return verdict("clinic", "GHRH + GHRP is a clinic-shaped GH pulse pair — still not a licence to double IGF.", "gh-secretagogue");
  }
  if (fa === "anabolics" && fb === "anabolics" && ka === "19-nor" && kb === "19-nor") {
    return verdict("dont-anecdotal", "Two 19-nors: suppression and PRL stack. Tren + deca is the classic ugly pair.", "nor-nor");
  }
  if (a.category === "anabolic" && b.category === "anabolic" && a.routes.includes("Orale") && b.routes.includes("Orale")) {
    return verdict("dont-anecdotal", "Two oral androgens: liver first. TUDCA does not make this a vitamin.", "oral-oral");
  }
  if (fa === "sarms" && fb === "sarms") {
    return verdict("dont-anecdotal", "Two SARMs = two shutdowns. Sélectif does not mean stackable.", "sarm-sarm");
  }
  if (fa === "fat-loss" && fb === "fat-loss") {
    return verdict("dont-anecdotal", "Two cut agents: pulse, tremor, glucose. Cardio first.", "cut-cut");
  }
  if ((fa === "anabolics" || fa === "sarms") && fb === "hair-skin") {
    return verdict("clinic", "Androgen + scalp/skin tool is the usual AGA pairing in clinic and logs.", "androgen-hair");
  }
  if ((fb === "anabolics" || fb === "sarms") && fa === "hair-skin") {
    return verdict("clinic", "Androgen + scalp/skin tool is the usual AGA pairing in clinic and logs.", "androgen-hair");
  }
  if (fa === "peptides" && fb === "anabolics") {
    return verdict("mix-anecdotal", "Peptide next to an androgen is common in logs. Not a documented synergy.", "pep-androgen");
  }
  if (fb === "peptides" && fa === "anabolics") {
    return verdict("mix-anecdotal", "Peptide next to an androgen is common in logs. Not a documented synergy.", "pep-androgen");
  }
  if (fa === "nootropics" && fb === "nootropics") {
    return verdict("mix-anecdotal", "Two noots: often stacked. Watch stimulant load and sleep, not just the mix colour.", "noot-noot");
  }
  if (fa === "adjuncts" && (fb === "anabolics" || fb === "nootropics")) {
    return verdict("mix-anecdotal", "Adjunct beside the main job (TA, thiols, choline). Support, not a second blast.", "adjunct-main");
  }
  if (fb === "adjuncts" && (fa === "anabolics" || fa === "nootropics")) {
    return verdict("mix-anecdotal", "Adjunct beside the main job (TA, thiols, choline). Support, not a second blast.", "adjunct-main");
  }
  if (ka === "pct" && kb === "pct") {
    const ai = /anastrozole|letrozole|exemestane/;
    const serm = /tamoxifen|clomiphene|enclomiphene|raloxifene/;
    if (ai.test(a.slug) && ai.test(b.slug)) {
      return verdict("dont-known", "Two AIs: E2 crash. Pick one and titrate on labs.", "ai-ai");
    }
    if (serm.test(a.slug) && serm.test(b.slug)) {
      return verdict("dont-known", "Two SERMs: redundant ER occupancy, more thrombo/mood, not more LH.", "serm-serm");
    }
    return verdict("mix-anecdotal", "SERM + AI is sometimes logged. Crash E2 is the failure mode.", "pct-pct");
  }
  if (
    (ka === "protection" || kb === "protection") &&
    (fa === "anabolics" || fb === "anabolics" || fa === "sarms" || fb === "sarms")
  ) {
    return verdict("mix-anecdotal", "Thiol / bile next to an oral androgen: support, never a permit.", "protect-androgen");
  }
  if (fa === "hair-skin" && fb === "hair-skin") {
    if (/finasteride|dutasteride/.test(a.slug) && /finasteride|dutasteride/.test(b.slug)) {
      return verdict("dont-known", "Two 5-ARIs: same enzyme twice. Choose, do not add.", "5ar-5ar");
    }
    return verdict("mix-anecdotal", "Skin/hair tools are often combined (minox + 5-ARI). Irritation stacks.", "hair-hair");
  }
  if (fa === "hormonal" && fb === "hormonal") {
    return verdict("mix-anecdotal", "Two axis tools. Check they are not two AIs or two SERMs.", "hormonal-hormonal");
  }
  if (fa === "adjuncts" && fb === "adjuncts" && ka === "cardio" && kb === "cardio") {
    return verdict("clinic", "Two antihypertensives: clinic pairing possible, hypotension is the cost.", "cardio-cardio");
  }
  if (fa === fb) {
    return verdict("mix-anecdotal", `Same archive family (${fa}). Logged together more often than studied together.`, "same-family");
  }

  return verdict(
    "none",
    "No named pair and no family heuristic. Absence is not safety — the chart simply has no entry.",
    "no-data",
  );
}

export function mixPair(a: Compound, b: Compound): MixKind {
  return mixExplain(a, b).kind;
}

export function mixMatrix(compounds: Compound[]) {
  return compounds.map((row) =>
    compounds.map((col) => (row.slug === col.slug ? null : mixPair(row, col))),
  );
}
