export type NavLink = {
  href: string;
  label: string;
  hint?: string;
  count?: string;
};

export const ARCHIVE_LINKS: NavLink[] = [
  { href: "/database", label: "Database", hint: "every compound in the vault" },
  { href: "/tree", label: "Compound Tree", hint: "families, esters, and branches" },
  { href: "/stack", label: "Stacks", hint: "how pieces sit together" },
  { href: "/cognition", label: "Cognition", hint: "nootropic stacks, and how good the evidence is" },
  { href: "/atlas", label: "Atlas", hint: "brain and body — click a pin, see the compounds" },
  { href: "/topics", label: "Topics", hint: "the notes, written up" },
  { href: "/ester-calculator", label: "Ester Converter", hint: "what the dose actually delivers" },
  { href: "/peptide-calculator", label: "Peptide Calculator", hint: "what to pull on the syringe" },
  { href: "/refeed", label: "Refeed Calculator", hint: "un jour plus haut, macros comprises" },
  { href: "/food-tracker", label: "Food Tracker", hint: "objectifs du jour, nourris par le refeed" },
  { href: "/workout", label: "Entraînement", hint: "séance en cours, séries, repos, volume" },
  { href: "/analyses", label: "Analyses", hint: "calories, macros, volume — chacun sa métrique" },
  { href: "/profil", label: "Profil", hint: "abonnement, mascotte, historique réel" },
  { href: "/cycle-plotter", label: "Cycle Plotter", hint: "plot the run" },
  { href: "/frontload-calculator", label: "Front-load Calculator", hint: "get to steady state faster" },
  { href: "/interaction-checker", label: "Interaction Checker", hint: "see how pairs mix" },
  { href: "/compare", label: "Compare", hint: "two fiches, one screen" },
  { href: "/cognition/builder", label: "Stack builder", hint: "sandbox a job map against mix rules" },
  { href: "/pricing", label: "Pro", hint: "7,99€ / mois — refeed, score, analytics" },
];

export const FAMILY_LINKS: NavLink[] = [
  { href: "/database?family=anabolics", label: "Anabolics" },
  { href: "/database?family=peptides", label: "Peptides" },
  { href: "/database?family=nootropics", label: "Nootropics" },
  { href: "/database?family=adjuncts", label: "Ancillaries" },
  { href: "/database?family=hair-skin", label: "Skin & hair" },
  { href: "/database?family=hormonal", label: "Hormonal support" },
  { href: "/database?family=fat-loss", label: "Fat loss" },
  { href: "/database?family=sarms", label: "SARMs" },
];

export const RESOURCE_CARDS: {
  href: string;
  title: string;
  description: string;
  icon: "db" | "tree" | "ester" | "bolt" | "syringe" | "plot" | "mix" | "atlas";
}[] = [
  {
    href: "/database",
    title: "database",
    description: "every compound worth knowing about.",
    icon: "db",
  },
  {
    href: "/tree",
    title: "compound tree",
    description: "testo, DHT, 19-nor, esters — the map.",
    icon: "tree",
  },
  {
    href: "/ester-calculator",
    title: "ester converter",
    description: "what your dose actually delivers.",
    icon: "ester",
  },
  {
    href: "/frontload-calculator",
    title: "front-load",
    description: "get to your dose faster.",
    icon: "bolt",
  },
  {
    href: "/peptide-calculator",
    title: "peptide calculator",
    description: "what to pull on the syringe.",
    icon: "syringe",
  },
  {
    href: "/refeed",
    title: "refeed",
    description: "un jour plus haut. 2 calculs Free / semaine.",
    icon: "bolt",
  },
  {
    href: "/food-tracker",
    title: "food tracker",
    description: "les macros du jour. un refeed les réécrit.",
    icon: "plot",
  },
  {
    href: "/workout",
    title: "entraînement",
    description: "séance live. séries, repos, volume.",
    icon: "bolt",
  },
  {
    href: "/cycle-plotter",
    title: "plotter",
    description: "plot your cycle.",
    icon: "plot",
  },
  {
    href: "/interaction-checker",
    title: "interaction checker",
    description: "pick 2 to 5 and see how every pair mixes.",
    icon: "mix",
  },
  {
    href: "/stack",
    title: "stacks",
    description: "how pieces sit together.",
    icon: "plot",
  },
  {
    href: "/cognition",
    title: "cognition",
    description: "nootropic stacks, and how good the evidence is.",
    icon: "atlas",
  },
  {
    href: "/atlas",
    title: "atlas",
    description: "brain and body. click a pin, see the vault.",
    icon: "tree",
  },
  {
    href: "/topics",
    title: "topics",
    description: "the notes, written up.",
    icon: "db",
  },
  {
    href: "/compare",
    title: "compare",
    description: "two fiches on one screen.",
    icon: "mix",
  },
];

export const RECENT_ADDITIONS: {
  slug: string;
  name: string;
  blurb: string;
  tag: string;
}[] = [
  {
    slug: "mk-677",
    name: "Ibutamorène",
    blurb: "MK-677. Oral ghrelin mimetic — hunger, water, IGF-1. Not a SARM and not rhGH.",
    tag: "GH axis",
  },
  {
    slug: "finasteride",
    name: "Finastéride oral",
    blurb: "The 1 mg AGA standard. Systemic 5-AR II, not the topical leak story.",
    tag: "Hair",
  },
  {
    slug: "caffeine",
    name: "Caféine",
    blurb: "Adenosine antagonist. The most studied wake molecule, and the worst stack on a eugeroic.",
    tag: "Nootropics",
  },
  {
    slug: "piracetam",
    name: "Piracetam",
    blurb: "The original racetam. Grams, not milligrams. Heterogeneous human file outside local labels.",
    tag: "Nootropics",
  },
  {
    slug: "fluoxymesterone",
    name: "Halotestin",
    blurb:
      "Fluoxymesterone. A 17-aa androgen logged for force, hematocrit, and a short fuse — not a mild oral.",
    tag: "Androgens",
  },
  {
    slug: "trestolone",
    name: "MENT",
    blurb:
      "Trestolone. A 7α-methyl 19-nor from male-contraception research. Strong anabolism, atypical estradiol.",
    tag: "19-nor",
  },
  {
    slug: "mibolerone",
    name: "Cheque Drops",
    blurb:
      "Mibolerone. Veterinary microgram 19-nor — not oral test acetate, despite the forum mix-up.",
    tag: "19-nor",
  },
  {
    slug: "mots-c",
    name: "MOTS-c",
    blurb:
      "Mitochondrial ORF peptide. AMPK / metabolic research, not a Cardarine substitute.",
    tag: "Peptides",
  },
];
