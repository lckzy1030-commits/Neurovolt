/** Domaine NeuroVault — types partagés pour les fiches et l’atlas. */

export type CompoundStatus =
  | "research"
  | "clinical"
  | "investigational"
  | "nutraceutical";

export type CompoundCategory =
  | "peptide"
  | "nootropic"
  | "incretin"
  | "secretagogue"
  | "copper-peptide"
  | "fungal"
  | "racetam-adjacent"
  | "stimulant"
  | "research-ligand"
  | "hormone"
  | "adjunct"
  | "anabolic"
  | "sarm"
  | "topical";

/** Catégorie principale de navigation. */
export type CompoundFamily =
  | "nootropic"
  | "anabolic"
  | "adjunct"
  | "peptide"
  | "cosmetic"
  | "other";

export type CompoundKlass =
  | "androgen"
  | "testo-deriv"
  | "dht-deriv"
  | "19-nor"
  | "sarm"
  | "peptide-performance"
  | "healing"
  | "secretagogue"
  | "incretin"
  | "research"
  | "pct"
  | "protection"
  | "cardio"
  | "cognitive"
  | "metabolic"
  | "skin"
  | "hair"
  | "skin-hair";

export type UsageTag =
  | "focus"
  | "stress"
  | "plasticity"
  | "arousal"
  | "mood"
  | "sleep"
  | "metabolic"
  | "recovery"
  | "pct"
  | "protection"
  | "skin"
  | "hair";

export type NeuralSystem =
  | "dopamine"
  | "serotonin"
  | "gaba"
  | "cholinergic"
  | "nmda"
  | "ampa"
  | "androgen"
  | "glp1"
  | "gh"
  | "neurotrophin"
  | "inflammation"
  | "adrenergic"
  | "adenosine"
  | "opioid";

export type ProtocolLevel = "beginner" | "intermediate" | "advanced";

export type DoseOrigin = "label" | "study" | "user";

/** 1 = anecdotique · 5 = essais contrôlés solides */
export type EvidenceLevel = 1 | 2 | 3 | 4 | 5;

export interface ReceptorTarget {
  name: string;
  family: string;
  action: string;
}

export interface BrainRegionLink {
  regionId: string;
  effect: string;
  why: string;
}

export interface DoseProtocol {
  level: ProtocolLevel;
  context: string;
  range: string;
  frequency: string;
  notes: string;
  /** AMM / essai publié / logs utilisateurs — éducatif, pas une posologie. */
  origin?: DoseOrigin;
}

export interface ReportedEffect {
  name: string;
  evidence: EvidenceLevel;
  note: string;
}

export interface StackSuggestion {
  withSlug: string;
  withName: string;
  why: string;
}

export interface SourceRef {
  title: string;
  year?: number;
  note?: string;
}

export interface Bioavailability {
  route: string;
  estimate: string;
  note: string;
}

export interface Anecdote {
  title: string;
  body: string;
}

export interface LabMarker {
  marker: string;
  why: string;
  when: string;
}

export interface Compound {
  slug: string;
  name: string;
  aliases: string[];
  category: CompoundCategory;
  status: CompoundStatus;
  formula?: string;
  halfLife: string;
  routes: string[];
  reconstitution?: string;
  summary: string;
  mechanism: string;
  mechanismDetail: string;
  signaling: string;
  metabolism: string;
  bioavailability: Bioavailability[];
  receptors: ReceptorTarget[];
  systems: NeuralSystem[];
  brainRegions: BrainRegionLink[];
  protocols: DoseProtocol[];
  effects: ReportedEffect[];
  sideEffects: string[];
  anecdotes: Anecdote[];
  onset: string;
  individualVariance: string;
  precautions: string[];
  interactions: string[];
  contraindications: string[];
  stacks: StackSuggestion[];
  labs?: LabMarker[];
  sources: SourceRef[];
  tags: string[];
  popularity: number;
  evidenceOverall: EvidenceLevel;
  family?: CompoundFamily;
  klass?: CompoundKlass;
  usage?: UsageTag[];
}

export interface BrainRegion {
  id: string;
  name: string;
  latin?: string;
  description: string;
  functions: string[];
  receptors: string[];
  systems: NeuralSystem[];
  connections: string[];
}

export const STATUS_LABEL: Record<CompoundStatus, string> = {
  research: "Research",
  clinical: "Clinical",
  investigational: "Investigational",
  nutraceutical: "Nutraceutical",
};

export const CATEGORY_LABEL: Record<CompoundCategory, string> = {
  peptide: "Peptide",
  nootropic: "Nootropique",
  incretin: "Incrétine",
  secretagogue: "Sécrétagogue",
  "copper-peptide": "Peptide cuivre",
  fungal: "Fongique",
  "racetam-adjacent": "Racetam / apparenté",
  stimulant: "Stimulant / éveil",
  "research-ligand": "Ligand de recherche",
  hormone: "Hormone",
  adjunct: "Adjoint / support",
  anabolic: "Androgène",
  sarm: "SARM",
  topical: "Topique",
};

export const FAMILY_LABEL: Record<CompoundFamily, string> = {
  nootropic: "Nootropiques",
  anabolic: "Anabolisants",
  adjunct: "Auxiliaires",
  peptide: "Peptides",
  cosmetic: "Cosmétiques",
  other: "Autres",
};

export const KLASS_LABEL: Record<CompoundKlass, string> = {
  androgen: "Androgènes",
  "testo-deriv": "Dérivés testo",
  "dht-deriv": "Dérivés DHT",
  "19-nor": "19-nor",
  sarm: "SARMs",
  "peptide-performance": "Peptides performance",
  healing: "Réparation",
  secretagogue: "Sécrétagogues",
  incretin: "Incrétines",
  research: "Recherche",
  pct: "PCT",
  protection: "Protection",
  cardio: "Cardio / TA",
  cognitive: "Cognitif",
  metabolic: "Métabo / β2 / thyroïde",
  skin: "Peau",
  hair: "Cheveux",
  "skin-hair": "Peau + cheveux",
};

export const USAGE_LABEL: Record<UsageTag, string> = {
  focus: "Focus",
  stress: "Stress",
  plasticity: "Plasticité",
  arousal: "Éveil",
  mood: "Humeur",
  sleep: "Sommeil",
  metabolic: "Métabo",
  recovery: "Récupération",
  pct: "PCT",
  protection: "Protection",
  skin: "Peau",
  hair: "Cheveux",
};

export const SYSTEM_LABEL: Record<NeuralSystem, string> = {
  dopamine: "Dopamine",
  serotonin: "Sérotonine",
  gaba: "GABA",
  cholinergic: "Cholinergique",
  nmda: "NMDA",
  ampa: "AMPA",
  androgen: "Androgène",
  glp1: "Incrétine / GLP-1",
  gh: "GH / IGF-1",
  neurotrophin: "Neurotrophines",
  inflammation: "Inflammation",
  adrenergic: "Adrénergique",
  adenosine: "Adénosine",
  opioid: "Opioïde endogène",
};

export const PROTOCOL_LABEL: Record<ProtocolLevel, string> = {
  beginner: "Débutant",
  intermediate: "Intermédiaire",
  advanced: "Avancé",
};

export const DOSE_ORIGIN_LABEL: Record<DoseOrigin, string> = {
  label: "AMM / SmPC",
  study: "Étude",
  user: "Exemples utilisateurs",
};

export const EVIDENCE_LABEL: Record<EvidenceLevel, string> = {
  1: "Anecdotique",
  2: "Préclinique / rapports",
  3: "Signal clinique limité",
  4: "Essais cohérents",
  5: "Gold standard clinique",
};
