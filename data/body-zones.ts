import { COMPOUNDS } from "@/data/compounds";
import type { Compound, NeuralSystem } from "@/lib/types";

export type BodyKind = "system" | "organ";
export type AnatSystemId = "nervous" | "digestive" | "circulatory" | "endocrine";

export interface BodyZone {
  id: string;
  kind: BodyKind;
  parent?: AnatSystemId;
  name: string;
  latin: string;
  slot: string;
  summary: string;
  functions: string[];
  receptors: string[];
  slugs: string[];
  why: Record<string, string>;
  systems: NeuralSystem[];
}

export const BODY_SYSTEMS: BodyZone[] = [
  {
    id: "nervous",
    kind: "system",
    name: "Système nerveux",
    latin: "Systema nervosum",
    slot: "S1",
    summary:
      "Cerveau, moelle et relais périphériques. Presque tous les nootropes, stimulants, glutamatergiques et neurotrophines s’ancrent ici. C’est le bus « operating system » de l’atlas.",
    functions: ["Cognition", "Humeur", "Éveil", "Plasticité"],
    receptors: ["DA", "ACh", "NMDA", "GABA", "TrkB"],
    slugs: [],
    why: {},
    systems: ["dopamine", "cholinergic", "nmda", "gaba", "neurotrophin"],
  },
  {
    id: "digestive",
    kind: "system",
    name: "Système digestif",
    latin: "Systema digestorium",
    slot: "S2",
    summary:
      "Estomac, intestins, foie et axe vagal. Satiété, motilité, barrière et peptides cytoprotecteurs. Beaucoup d’effets « cerveau » commencent ici.",
    functions: ["Satiété", "Motilité", "Barrière", "Vagal"],
    receptors: ["GLP-1R", "AMY-R", "NO / VEGF"],
    slugs: ["bpc-157", "semaglutide", "retatrutide", "cagrilintide", "kpv"],
    why: {
      "bpc-157": "Peptide cytoprotecteur discuté sur muqueuse et barrière — nœud digestif, pas un nootrope.",
      semaglutide: "GLP-1R intestinal : satiété, motilité, axe gut–brain.",
      retatrutide: "GLP-1 / GIP / glucagon — le signal satiété part d’ici.",
      cagrilintide: "Amyline : ralentit la vidange et pèse sur la motilité.",
      kpv: "Tripeptide α-MSH C-terminal : anti-inflammatoire de barrière (gut / peau).",
    },
    systems: ["glp1", "inflammation"],
  },
  {
    id: "circulatory",
    kind: "system",
    name: "Système circulatoire",
    latin: "Systema cardiovasculare",
    slot: "S3",
    summary:
      "Cœur, vaisseaux, pression, NO, RAS. Telmisartan, nébivolol, éplérénone — kit adjoint des forums AAS — et la GH qui peut monter la TA. Bus de surveillance, pas un nootrope.",
    functions: ["TA", "FC", "Endothélium", "RAS"],
    receptors: ["AT1", "β1", "MR", "NO"],
    slugs: [
      "telmisartan",
      "nebivolol",
      "eplerenone",
      "propranolol",
      "sildenafil",
      "tadalafil",
      "clenbuterol",
      "amiloride",
      "finerenone",
      "hgh",
    ],
    why: {
      telmisartan: "AT1 : pression, endothélium — surveillance de bus, pas un stimulant.",
      nebivolol: "β1 sélectif + NO. Fréquence et TA.",
      eplerenone: "Antagoniste minéralocorticoïde : volémie / TA.",
      propranolol: "β non sélectif. Fréquence, tremblement périphérique.",
      sildenafil: "PDE5 → NO / cGMP vasculaire.",
      tadalafil: "PDE5 plus long. Même bus endothélial.",
      clenbuterol: "β2 : chronotrope, tremblement, TA.",
      amiloride: "ENaC : potassium / volémie.",
      finerenone: "nsMRA : rein–cœur, pas un nootrope.",
      hgh: "GH peut monter la volémie et la TA — lu ici comme risque, pas comme levier.",
    },
    systems: ["adrenergic", "androgen"],
  },
  {
    id: "endocrine",
    kind: "system",
    name: "Système endocrinien",
    latin: "Systema endocrinum",
    slot: "S4",
    summary:
      "Hypothalamus–hypophyse–thyroïde–surrénales–périphérie. GH, IGF-1, incrétines, minéralocorticoïdes. CJC, ipamorelin, tesamorelin, rhGH, éplérénone.",
    functions: ["GH / IGF-1", "Appétit", "Volémie", "Stress"],
    receptors: ["GHRH-R", "GHSR", "GHR", "MR"],
    slugs: [
      "cjc-1295",
      "ipamorelin",
      "tesamorelin",
      "hgh",
      "mk-677",
      "hcg",
      "liothyronine",
      "levothyroxine",
      "eplerenone",
      "tamoxifen",
      "clomiphene",
      "enclomiphene",
      "exemestane",
    ],
    why: {
      "cjc-1295": "Analogue GHRH : hypophyse, pulsatilité GH.",
      ipamorelin: "GHSR (ghreline) : pulse GH, peu de cortisol vs GHRP-6.",
      tesamorelin: "GHRH clinique — IGF-1 et gras viscéral.",
      hgh: "GH exogène : on court-circuite l’hypophyse.",
      "mk-677": "Mimétique ghreline oral : GH/IGF + faim.",
      hcg: "LH-like : testiculaire / axe, pas un nootrope.",
      liothyronine: "T3 périphérique.",
      levothyroxine: "T4 — conversion périphérique.",
      eplerenone: "MR surrénal / rénal.",
      tamoxifen: "SERM : feedback hypothalamo-hypophysaire.",
      clomiphene: "SERM : relance LH/FSH.",
      enclomiphene: "Isomère trans — même nœud d’axe.",
      exemestane: "Inhibiteur d’aromatase : estradiol périphérique.",
    },
    systems: ["gh", "glp1", "androgen"],
  },
];

export const BODY_ORGANS: BodyZone[] = [
  {
    id: "heart",
    kind: "organ",
    parent: "circulatory",
    name: "Cœur",
    latin: "Cor",
    slot: "O1",
    summary:
      "Pompe et rythme. β-bloquants, sartans, minéralocorticoïdes s’y lisent surtout comme surveillance hémodynamique, pas comme levier cognitif.",
    functions: ["Débit", "FC", "Pression"],
    receptors: ["β1", "AT1", "NO"],
    slugs: ["nebivolol", "telmisartan", "eplerenone", "propranolol", "clenbuterol", "hgh", "trimetazidine"],
    why: {
      nebivolol: "β1 + NO : fréquence, débit, TA.",
      telmisartan: "AT1 cardiaque / vasculaire.",
      eplerenone: "MR : remodelage, volémie.",
      propranolol: "β non sélectif — chronotrope négatif.",
      clenbuterol: "β2 : tachycardie, charge.",
      hgh: "Rétention hydrosodée, TA — surveillance, pas un inotrope.",
      trimetazidine: "Métabolisme myocytaire — adjoint cardio, pas un nootrope.",
    },
    systems: ["adrenergic"],
  },
  {
    id: "liver",
    kind: "organ",
    parent: "digestive",
    name: "Foie",
    latin: "Hepar",
    slot: "O2",
    summary:
      "IGF-1, métabolisme des ligands, glucagon / stéatose, cuivre (GHK). Les incrétines et la GH se lisent aussi ici. Premier organe à punir un stack sale.",
    functions: ["IGF-1", "Lipides", "Clairance", "Glycémie"],
    receptors: ["GCGR", "GHR", "PPAR-γ"],
    slugs: [
      "hgh",
      "tesamorelin",
      "cjc-1295",
      "semaglutide",
      "retatrutide",
      "telmisartan",
      "ghk-cu",
      "j147",
      "tudca",
      "nac",
      "glutathione",
      "oxandrolone",
      "oxymetholone",
      "methandrostenolone",
      "stanozolol-oral",
      "pitavastatin",
      "pemafibrate",
    ],
    why: {
      hgh: "IGF-1 hépatique — le foie fabrique le message.",
      tesamorelin: "GHRH → IGF-1 ; stéatose viscérale en lecture clinique.",
      "cjc-1295": "Pulse GH → IGF-1 hépatique.",
      semaglutide: "Incrétine : glycérol / stéatose, pas un hepatoprotecteur magique.",
      retatrutide: "Triple agoniste — glucagon hépatique inclus.",
      telmisartan: "PPAR-γ partiel, stéatose discutée.",
      "ghk-cu": "Cuivre / remodelage — clairance hépatique du métal à lire.",
      j147: "Recherche mitochondriale ; métabolisme hépatique du ligand.",
      tudca: "Acide biliaire : chaperon ER, enzymes — floor foie.",
      nac: "Précurseur GSH hépatique.",
      glutathione: "Thiol : redox du parenchyme.",
      oxandrolone: "17α-alkylé oral — le foie voit le ligand en premier.",
      oxymetholone: "17α-alkylé : transaminases, pas un nootrope.",
      methandrostenolone: "Dianabol oral — même bus 17α.",
      "stanozolol-oral": "Winstrol oral : alkylation 17α.",
      pitavastatin: "HMG-CoA hépatique.",
      pemafibrate: "PPARα : triglycérides / foie.",
    },
    systems: ["gh", "glp1", "inflammation"],
  },
  {
    id: "stomach",
    kind: "organ",
    parent: "digestive",
    name: "Estomac",
    latin: "Ventriculus",
    slot: "O3",
    summary:
      "Satiété, vidange, muqueuse. GLP-1 / amyline ralentissent ici ; BPC-157 est discuté pour la cytoprotection gastrique.",
    functions: ["Vidange", "Satiété", "Muqueuse"],
    receptors: ["GLP-1R", "AMY-R"],
    slugs: ["semaglutide", "retatrutide", "cagrilintide", "bpc-157", "ipamorelin"],
    why: {
      semaglutide: "GLP-1R : ralentit la vidange, coupe le food noise.",
      retatrutide: "Triple agoniste — vidange et satiété gastriques.",
      cagrilintide: "Amyline : vidange, satiété, area postrema.",
      "bpc-157": "Cytoprotection gastrique discutée (muqueuse), research.",
      ipamorelin: "GHSR gastrique / ghreline : faim et pulse GH, pas un GLP-1.",
    },
    systems: ["glp1", "inflammation"],
  },
  {
    id: "intestines",
    kind: "organ",
    parent: "digestive",
    name: "Intestins",
    latin: "Intestinum",
    slot: "O4",
    summary:
      "Barrière, motilité, nœud vagal. Une grande partie du signal GLP-1 / amyline et des peptides « gut-brain » passe par ici.",
    functions: ["Barrière", "Motilité", "Vagal"],
    receptors: ["GLP-1R", "NO / VEGF"],
    slugs: ["bpc-157", "semaglutide", "retatrutide", "cagrilintide", "kpv"],
    why: {
      "bpc-157": "Barrière / angiogenèse discutées — peptide gut, pas un secretagogue GH.",
      semaglutide: "GLP-1R L-cells : incretine, motilité, nœud vagal.",
      retatrutide: "GLP-1 / GIP / glucagon — le signal part des intestins.",
      cagrilintide: "Amyline : motilité et satiété, combo GLP-1 fréquent.",
      kpv: "α-MSH C-terminal : anti-inflammatoire de barrière intestinale.",
    },
    systems: ["glp1", "inflammation"],
  },
  {
    id: "kidneys",
    kind: "organ",
    parent: "circulatory",
    name: "Reins",
    latin: "Ren",
    slot: "O5",
    summary:
      "Filtration, volémie, axe RAA. Telmisartan et éplérénone se lisent ici ; les incrétines ont aussi un volet rénal.",
    functions: ["Filtration", "Volémie", "RAA", "Électrolytes"],
    receptors: ["AT1", "MR", "GLP-1R"],
    slugs: ["telmisartan", "eplerenone", "finerenone", "amiloride", "semaglutide", "retatrutide", "hgh"],
    why: {
      telmisartan: "AT1 rénal : filtration, protéinurie, TA.",
      eplerenone: "MR : potassium, volémie.",
      finerenone: "nsMRA — rein–cœur, indication diabète / MRC.",
      amiloride: "ENaC : K+ et volémie.",
      semaglutide: "GLP-1R rénal / hémodynamique — volet clinique, pas un diurétique.",
      retatrutide: "Incrétine : lecture rénale comme le GLP-1.",
      hgh: "Rétention hydrosodée — le rein voit le volume.",
    },
    systems: ["adrenergic", "glp1", "gh"],
  },
  {
    id: "adipose",
    kind: "organ",
    parent: "endocrine",
    name: "Tissu adipeux",
    latin: "Adipocytus / viscéral",
    slot: "O6",
    summary:
      "Cible des incrétines et de tesamorelin (viscéral). Moins de food noise et moins d’inflammation systémique changent le SNC, sans en faire un organe cognitif.",
    functions: ["Stockage", "Viscéral", "Leptine", "Inflammation"],
    receptors: ["GLP-1R", "GHR", "GCGR"],
    slugs: [
      "semaglutide",
      "retatrutide",
      "cagrilintide",
      "tesamorelin",
      "hgh",
      "cardarine",
      "clenbuterol",
      "liothyronine",
      "mk-677",
      "mirabegron",
    ],
    why: {
      semaglutide: "GLP-1 : masse grasse, food noise, pas un thermogénique.",
      retatrutide: "Triple : perte de masse, glucagon / GIP inclus.",
      cagrilintide: "Amyline : soustraction calorique via satiété.",
      tesamorelin: "Viscéral — AMM VIH, lecture IGF-1.",
      hgh: "Lipolyse GH-dépendante, viscéral plus que sous-cutané.",
      cardarine: "PPARδ : oxydation lipidique, research.",
      clenbuterol: "β2 : thermogenèse / tremblement.",
      liothyronine: "T3 : métabolisme de base, pas un coupe-faim.",
      "mk-677": "Ghreline : souvent + faim / eau — lire à l’envers du déficit.",
      mirabegron: "β3 : beigeing discuté, indication vessie.",
    },
    systems: ["glp1", "gh"],
  },
];

export const BODY_ZONES: BodyZone[] = [...BODY_SYSTEMS, ...BODY_ORGANS];

const LEGACY_IDS: Record<string, string> = {
  cns: "nervous",
  cardio: "heart",
  gut: "digestive",
};

export function getBodyZone(id: string) {
  const mapped = LEGACY_IDS[id] ?? id;
  return BODY_ZONES.find((z) => z.id === mapped);
}

export function bodyFocusId(selected: string | null, hover: string | null) {
  return hover ?? selected ?? null;
}

export function isSystemHighlighted(
  systemId: string,
  selected: string | null,
  hover: string | null,
) {
  const z = getBodyZone(bodyFocusId(selected, hover) ?? "");
  return z?.kind === "system" && z.id === systemId;
}

export function isOrganHighlighted(
  organId: string,
  selected: string | null,
  hover: string | null,
) {
  const z = getBodyZone(bodyFocusId(selected, hover) ?? "");
  if (!z) return false;
  if (z.kind === "organ") return z.id === organId;
  const organ = getBodyZone(organId);
  return z.kind === "system" && organ?.parent === z.id;
}

export function slugsForBodyZone(id: string): string[] {
  const zone = getBodyZone(id);
  if (!zone) return [];
  if (zone.kind === "organ") return zone.slugs;
  if (zone.id === "nervous") return [];
  const child = BODY_ORGANS.filter((o) => o.parent === zone.id).flatMap((o) => o.slugs);
  return [...new Set([...zone.slugs, ...child])];
}

export function getCompoundsForBodyZone(id: string): Compound[] {
  const zone = getBodyZone(id);
  if (!zone) return [];
  if (zone.id === "nervous") {
    return COMPOUNDS.filter((c) => c.brainRegions.length > 0);
  }
  const set = new Set(slugsForBodyZone(zone.id));
  return COMPOUNDS.filter((c) => set.has(c.slug));
}

export const SYSTEM_FILTERS: Array<{ id: string; label: string }> = [
  { id: "Tous", label: "ALL SYS" },
  { id: "dopamine", label: "DOPAMINE" },
  { id: "serotonin", label: "SEROTONIN" },
  { id: "gaba", label: "GABA" },
  { id: "cholinergic", label: "CHOLINERGIC" },
  { id: "nmda", label: "NMDA" },
  { id: "ampa", label: "AMPA" },
  { id: "glp1", label: "GLP-1" },
  { id: "gh", label: "GH / IGF-1" },
  { id: "neurotrophin", label: "NEUROTROPHIN" },
  { id: "adrenergic", label: "ADRENERGIC" },
  { id: "adenosine", label: "ADENOSINE" },
  { id: "inflammation", label: "INFLAM" },
  { id: "androgen", label: "ANDROGEN" },
];
