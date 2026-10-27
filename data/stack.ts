export type StackGroupId = "base" | "support" | "adjoints" | "sommeil";

export interface StackItem {
  slug: string;
  name: string;
  dose: string;
  why: string;
  summary: string;
  benefits: string[];
  group: StackGroupId;
  compoundSlug?: string;
}

export const STACK_GROUPS: Array<{
  id: StackGroupId;
  label: string;
  dek: string;
}> = [
  {
    id: "base",
    label: "Base quotidienne",
    dek: "Lipides, foie, minéraux, hormones de fond. Le socle qu’on tient presque tous les jours.",
  },
  {
    id: "support",
    label: "Support",
    dek: "Antioxydants, collagène, cholestérol, neurotransmetteurs. Utile, pas magique.",
  },
  {
    id: "adjoints",
    label: "Adjoints (si besoin)",
    dek: "Tension, LDL, prostate, cortisol, électrolytes. Plusieurs sont des médicaments — pas des vitamines.",
  },
  {
    id: "sommeil",
    label: "Sommeil",
    dek: "De la mélatonine OTC au DORA sur ordonnance. Outil de nuit, pas un nootrope.",
  },
];

export const STACK_ITEMS: StackItem[] = [
  {
    slug: "omega-3",
    name: "Oméga-3 (EPA/DHA)",
    dose: "2–4 g EPA+DHA",
    why: "Lipides, inflammation, cœur",
    summary:
      "Huile de poisson / algue dosée en EPA+DHA, pas en « grammes d’huile ». Socle lipidique et anti-inflammatoire le plus documenté du stack OTC.",
    benefits: ["Triglycérides", "Inflammation", "Cœur", "Humeur (modeste)"],
    group: "base",
  },
  {
    slug: "nac",
    name: "NAC",
    dose: "1200–1800 mg",
    why: "Foie + antioxydant",
    summary:
      "Précurseur du glutathion. Utilisé pour le foie, le mucus, parfois le craving. Sent l’œuf, marche mieux en split (matin / soir).",
    benefits: ["Glutathion", "Foie", "Antioxydant", "Mucus"],
    group: "base",
  },
  {
    slug: "tudca",
    name: "TUDCA",
    dose: "250–500 mg",
    why: "Foie (surtout avec oraux)",
    summary:
      "Acide biliaire cytoprotecteur. Folklore bodybuilding : oraux 17-α-alkylés, « cycle support ». Ça n’autorise pas un méthyl.",
    benefits: ["Cholestase", "Enzymes hépatiques", "Bile"],
    group: "base",
  },
  {
    slug: "vitamine-d3",
    name: "Vitamine D3",
    dose: "4000–6000 UI",
    why: "Hormones, immunité, humeur",
    summary:
      "Hormone stéroïde plus qu’une vitamine. Cible 25-OH-D, pas un chiffre internet. Pairer avec K2 si tu pousses les UI.",
    benefits: ["Immunité", "Humeur", "Os", "Androgènes (contexte)"],
    group: "base",
  },
  {
    slug: "magnesium",
    name: "Magnésium",
    dose: "300–400 mg (glycinate)",
    why: "Sommeil, tension, crampes",
    summary:
      "Glycinate / bisglycinate le soir : moins de transit que l’oxyde. Oxyde = laxatif, pas un stack sommeil.",
    benefits: ["Sommeil", "Crampes", "Tension", "NMDA / relaxation"],
    group: "base",
  },
  {
    slug: "zinc",
    name: "Zinc",
    dose: "25–50 mg",
    why: "Testostérone, prostate, immunité",
    summary:
      "Corrige un déficit plus qu’il n’augmente la testo d’un statut replet. 50 mg au long cours : surveiller le cuivre.",
    benefits: ["Immunité", "Peau", "Prostate", "Androgènes si carence"],
    group: "base",
  },
  {
    slug: "vitamine-e",
    name: "Vitamine E",
    dose: "200–400 UI",
    why: "Antioxydant + lipides",
    summary:
      "Tocophérols / tocotriénols, liposoluble. Utile en contexte oxydatif / lipides ; mégadoses longues = bruit hémorragique.",
    benefits: ["Antioxydant lipidique", "Membranes", "Peau"],
    group: "base",
  },
  {
    slug: "coq10",
    name: "CoQ10",
    dose: "100–200 mg",
    why: "Cœur + énergie cellulaire",
    summary:
      "Ubiquinone / ubiquinol, chaîne respiratoire mito. Classique sous statine (déplétion théorique). Mieux absorbé avec un repas gras.",
    benefits: ["Mitochondries", "Cœur", "Fatigue (contexte)"],
    group: "base",
  },
  {
    slug: "astaxanthine",
    name: "Astaxanthine",
    dose: "6–12 mg",
    why: "Antioxydant puissant",
    summary:
      "Caroténoïde marin, très lipophile. Peau / yeux / oxydation d’effort : claims marketing denses, données humaines plus modestes.",
    benefits: ["Antioxydant", "Peau", "Yeux", "Récupération"],
    group: "support",
  },
  {
    slug: "vitamine-c",
    name: "Vitamine C",
    dose: "1–2 g",
    why: "Cortisol, collagène, antioxydant",
    summary:
      "Ascorbate. Collagène, immunité de corridor, parfois un buffer de cortisol d’effort. Au-delà de 2 g : surtout de l’urine et du transit.",
    benefits: ["Collagène", "Antioxydant", "Fer (absorption)", "Cortisol (contexte)"],
    group: "support",
  },
  {
    slug: "vitamine-k2",
    name: "Vitamine K2 (MK-7)",
    dose: "100–200 mcg",
    why: "Avec la D3 (calcium)",
    summary:
      "Dirige le calcium vers l’os plutôt que le vaisseau — logique MK-7 à côté de la D3. Anticoagulants = contre-indication de salon.",
    benefits: ["Os", "Calcium", "Vaisseaux"],
    group: "support",
  },
  {
    slug: "p5p",
    name: "P5P (B6 active)",
    dose: "50–100 mg",
    why: "Prolactine + neurotransmetteurs",
    summary:
      "Pyridoxal-5-phosphate. Folklore : PRL, rêve, DA/5-HT. La B6 au long cours à haute dose = neuropathie — 50–100 mg n’est pas un bonbon.",
    benefits: ["Prolactine (contexte)", "B6 active", "Sommeil / rêves"],
    group: "support",
  },
  {
    slug: "taurine",
    name: "Taurine",
    dose: "2–5 g",
    why: "Tension, crampes, rétention",
    summary:
      "Acide aminé osmolyte, cheap, bénin. TA, crampes, « hold d’eau », un peu de GABA-like. Split sur la journée si 5 g.",
    benefits: ["Tension", "Crampes", "Osmolyte", "Cœur"],
    group: "support",
  },
  {
    slug: "citrus-bergamot",
    name: "Citrus Bergamot",
    dose: "500–1000 mg",
    why: "Cholestérol",
    summary:
      "Polyphénols de bergamote. Pitch lipids / HDL. Moins de data qu’ézétimibe, plus de marketing que le citron de cuisine.",
    benefits: ["LDL / HDL (contexte)", "Métabo", "Antioxydant"],
    group: "support",
  },
  {
    slug: "garlic-allicin",
    name: "Garlic extract / Allicine",
    dose: "600–1200 mg",
    why: "Tension + lipides",
    summary:
      "Extrait standardisé (allicine). Petit effet TA / lipides, haleine garantie. Ce n’est pas un sartan.",
    benefits: ["Tension", "Lipides", "Endothélium"],
    group: "support",
  },
  {
    slug: "curcumine",
    name: "Curcumine (avec pipérine)",
    dose: "500–1000 mg",
    why: "Inflammation",
    summary:
      "Sans pipérine / phytosome, la curcumine ne s’absorbe presque pas. Articulations, NF-κB de forum. Interactions CYP possibles via pipérine.",
    benefits: ["Inflammation", "Articulations", "Antioxydant"],
    group: "support",
  },
  {
    slug: "telmisartan-stack",
    name: "Telmisartan",
    dose: "20–40 mg",
    why: "Tension artérielle",
    summary:
      "ARB lipophile, PPAR-γ partiel. Fiche complète dans Composés : ce n’est pas un complément, c’est un antihypertenseur.",
    benefits: ["TA", "RAS", "Endothélium"],
    group: "adjoints",
    compoundSlug: "telmisartan",
  },
  {
    slug: "nebivolol-stack",
    name: "Nébivolol",
    dose: "2.5–5 mg",
    why: "Tension + cœur",
    summary:
      "β1 sélectif + vasodilatation NO. FC, TA, parfois anxiété de stimulant. Médicament — voir la fiche.",
    benefits: ["FC", "TA", "NO / endothélium"],
    group: "adjoints",
    compoundSlug: "nebivolol",
  },
  {
    slug: "ezetimibe",
    name: "Ézétimibe",
    dose: "10 mg",
    why: "LDL élevé",
    summary:
      "Bloque NPC1L1, absorption cholestérol. 10 mg plat, souvent add-on à une statine. Ordonnance, labs, pas un bergamote.",
    benefits: ["LDL", "Absorption intestinale"],
    group: "adjoints",
  },
  {
    slug: "red-yeast-rice",
    name: "Red Yeast Rice",
    dose: "600–1200 mg",
    why: "Cholestérol",
    summary:
      "Monacoline K = lovastatine de fait. « Naturel » n’enlève ni myalgies ni interactions. Qualité de lot très variable.",
    benefits: ["LDL", "HMG-CoA (de fait)"],
    group: "adjoints",
  },
  {
    slug: "hawthorn",
    name: "Hawthorn (Aubépine)",
    dose: "500–1000 mg",
    why: "Support cardiaque",
    summary:
      "Crataegus. Tradition inotrope / vasculaire légère. Support, pas un traitement d’insuffisance.",
    benefits: ["Confort cardiaque", "Circulation"],
    group: "adjoints",
  },
  {
    slug: "grape-seed",
    name: "Grape Seed Extract",
    dose: "200–400 mg",
    why: "Vascularisation + antioxydant",
    summary:
      "OPC / proanthocyanidines. Endothélium, jambes lourdes, antiox. Complément, pas un IEC.",
    benefits: ["Vaisseaux", "Antioxydant", "Microcirculation"],
    group: "adjoints",
  },
  {
    slug: "lycopene",
    name: "Lycopène",
    dose: "10–20 mg",
    why: "Prostate",
    summary:
      "Caroténoïde tomate. Prostate / oxydation : signal épidémio plus que protocole. Liposoluble, avec un gras.",
    benefits: ["Prostate", "Antioxydant"],
    group: "adjoints",
  },
  {
    slug: "saw-palmetto",
    name: "Saw Palmetto",
    dose: "320 mg",
    why: "Prostate (si besoin)",
    summary:
      "Serenoa, 320 mg lipidostérolique. LUTS / DHT de forum. Effet clinique hétérogène — uniquement si le tableau prostate est réel.",
    benefits: ["Prostate", "LUTS (contexte)"],
    group: "adjoints",
  },
  {
    slug: "ashwagandha",
    name: "Ashwagandha KSM-66",
    dose: "300–600 mg",
    why: "Stress / cortisol",
    summary:
      "Withania, extrait racine KSM-66. Anxiété, sommeil, parfois testo si stressé. Rare : thyroïde, rêves, anhedonie paradoxale.",
    benefits: ["Cortisol", "Stress", "Sommeil"],
    group: "adjoints",
  },
  {
    slug: "electrolytes",
    name: "Électrolytes",
    dose: "Selon transpiration",
    why: "Sodium / potassium / magnésium",
    summary:
      "Pas un gélule unique : Na / K / Mg selon sueur, café, sauna, low-carb. Trop de K sans contexte (sartans, éplérénone) = mauvaise idée.",
    benefits: ["Crampes", "Tension", "Hydratation", "Effort"],
    group: "adjoints",
  },
  {
    slug: "melatonine",
    name: "Mélatonine",
    dose: "0.3–3 mg",
    why: "Endormissement, jet lag",
    summary:
      "Hormone, pas un sédatif GABA. Les doses forum 10 mg sont souvent trop hautes : 0.3–1 mg suffit souvent. Horloge > coma.",
    benefits: ["Latence d’endormissement", "Jet lag", "Rythme"],
    group: "sommeil",
  },
  {
    slug: "lemborexant",
    name: "Lemborexant",
    dose: "5–10 mg",
    why: "Insomnie (DORA, ordonnance)",
    summary:
      "Antagoniste orexine (Dayvigo). Maintien de sommeil, moins d’architecture GABA-like que les Z-drugs. Médicament, pas un complément.",
    benefits: ["Maintien de sommeil", "Orechine / éveil"],
    group: "sommeil",
  },
];

export function getStackItem(slug: string) {
  return STACK_ITEMS.find((i) => i.slug === slug);
}
