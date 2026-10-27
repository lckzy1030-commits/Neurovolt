export type HormoneId =
  | "testosterone"
  | "trenbolone"
  | "nandrolone"
  | "drostanolone"
  | "boldenone"
  | "methenolone"
  | "dihydrotestosterone"
  | "trestolone";

export type EsterId =
  | "base"
  | "acetate"
  | "propionate"
  | "phenylpropionate"
  | "caproate"
  | "isocaproate"
  | "enanthate"
  | "cypionate"
  | "decanoate"
  | "buciclate"
  | "undecanoate"
  | "hhc";

export const HORMONES: { id: HormoneId; name: string; mw: number; slug: string }[] = [
  { id: "testosterone", name: "Testosterone", mw: 288.42, slug: "testosterone" },
  { id: "trenbolone", name: "Trenbolone", mw: 270.37, slug: "trenbolone" },
  { id: "nandrolone", name: "Nandrolone", mw: 274.4, slug: "nandrolone" },
  { id: "drostanolone", name: "Drostanolone", mw: 304.47, slug: "drostanolone" },
  { id: "boldenone", name: "Boldenone", mw: 286.41, slug: "boldenone" },
  { id: "methenolone", name: "Methenolone", mw: 302.45, slug: "methenolone" },
  { id: "dihydrotestosterone", name: "DHT", mw: 290.44, slug: "drostanolone" },
  { id: "trestolone", name: "Trestolone (MENT)", mw: 288.43, slug: "trestolone" },
];

/** Acid MW. Ester mass = parent − H2O + acid. */
const ACID_MW: Record<EsterId, number | null> = {
  base: null,
  acetate: 60.052,
  propionate: 74.079,
  phenylpropionate: 150.18,
  caproate: 116.16,
  isocaproate: 116.16,
  enanthate: 130.185,
  cypionate: 142.2,
  decanoate: 172.27,
  buciclate: 186.25,
  undecanoate: 186.29,
  hhc: 158.2,
};

export const ESTERS: { id: EsterId; name: string }[] = [
  { id: "base", name: "Base / suspension" },
  { id: "acetate", name: "Acetate" },
  { id: "propionate", name: "Propionate" },
  { id: "caproate", name: "Caproate (hexanoate)" },
  { id: "isocaproate", name: "Isocaproate" },
  { id: "enanthate", name: "Enanthate" },
  { id: "cypionate", name: "Cypionate" },
  { id: "phenylpropionate", name: "Phenylpropionate" },
  { id: "decanoate", name: "Decanoate" },
  { id: "buciclate", name: "Buciclate" },
  { id: "undecanoate", name: "Undecanoate" },
  { id: "hhc", name: "Hexahydrobenzylcarbonate" },
];

const WATER = 18.015;

export function esterMw(parentMw: number, ester: EsterId) {
  const acid = ACID_MW[ester];
  if (acid == null) return parentMw;
  return parentMw - WATER + acid;
}

export function freeBaseFraction(parentMw: number, ester: EsterId) {
  return parentMw / esterMw(parentMw, ester);
}

export function freeHormoneMg(doseMg: number, parentMw: number, ester: EsterId) {
  return doseMg * freeBaseFraction(parentMw, ester);
}

export function matchDose(fromMg: number, parentMw: number, from: EsterId, to: EsterId) {
  const free = freeHormoneMg(fromMg, parentMw, from);
  return free / freeBaseFraction(parentMw, to);
}
