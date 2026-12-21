export type ProtocolGoal =
  | "cutting"
  | "recomp"
  | "hair"
  | "acne"
  | "bulking"
  | "sleep"
  | "libido"
  | "misc"
  | "nootropic";

export type ProtocolStim = "none" | "low" | "moderate" | "high";
export type ProtocolRoute = "oral" | "injectable" | "mixed";

export const PROTOCOL_GOAL_LABEL: Record<ProtocolGoal, string> = {
  cutting: "cutting",
  recomp: "recomp",
  hair: "hair loss",
  acne: "acne",
  bulking: "building",
  sleep: "sleep",
  libido: "libido",
  misc: "misc",
  nootropic: "nootropic",
};

export const PROTOCOL_STIM_LABEL: Record<ProtocolStim, string> = {
  none: "none",
  low: "low stim",
  moderate: "medium stim",
  high: "high stim",
};

export const PROTOCOL_ROUTE_LABEL: Record<ProtocolRoute, string> = {
  oral: "oral",
  injectable: "injectable",
  mixed: "mixed",
};

export const PROTOCOL_GOALS: ProtocolGoal[] = [
  "cutting",
  "recomp",
  "hair",
  "acne",
  "bulking",
  "sleep",
  "libido",
  "misc",
  "nootropic",
];

export type ProtocolSwap = {
  slug: string;
  name: string;
  note: string;
};

export type ProtocolCompound = {
  slug: string;
  name: string;
  role: string;
  dose: string;
  admin: string;
  does: string;
  swaps: ProtocolSwap[];
};

export type ProtocolFaq = {
  q: string;
  a: string;
};

export type ProtocolNote = {
  slug?: string;
  name: string;
  note: string;
};

export type ProtocolStack = {
  slug: string;
  sourceId: string;
  name: string;
  dek: string;
  goal: ProtocolGoal;
  stim: ProtocolStim;
  route: ProtocolRoute;
  compounds: ProtocolCompound[];
  whyItWorks?: string;
  synergy?: string;
  sideEffects?: string;
  faq: ProtocolFaq[];
  mitigations: ProtocolNote[];
  tools: ProtocolNote[];
  sectionTitles?: Record<string, string>;
  hiddenSections?: string[];
};

export const PROTOCOL_TOC = [
  { id: "compounds", label: "the compounds" },
  { id: "works", label: "why it works" },
  { id: "together", label: "how they sit together" },
  { id: "sides", label: "side effects to watch" },
  { id: "faq", label: "questions" },
  { id: "mitigations", label: "mitigations" },
  { id: "tools", label: "supporting tools" },
] as const;
