import type { BrainRegion } from "@/lib/types";

export const BRAIN_REGIONS: BrainRegion[] = [
  {
    id: "pfc",
    name: "Cortex préfrontal",
    latin: "Cortex praefrontalis",
    description:
      "Hub exécutif : planification, inhibition, mémoire de travail, personnalité sociale. Très dopaminergique (D1), cholinergique et NMDA. C’est la région que les nootropes « clarté / focus » visent le plus souvent — et aussi celle qui se fatigue le plus sous stimulants.",
    functions: ["Fonctions exécutives", "Attention", "Décision", "Mémoire de travail"],
    receptors: ["Dopamine D1", "NMDA", "nAChR", "5-HT1A", "AMPA"],
    systems: ["dopamine", "cholinergic", "nmda", "ampa", "serotonin"],
    connections: ["acc", "hippocampus", "striatum", "vta"],
  },
  {
    id: "acc",
    name: "Cortex cingulaire antérieur",
    latin: "Cortex cingularis anterior",
    description:
      "Détection d’erreur, douleur, conflit cognitif, interface émotion / contrôle. Le cingulaire est le « dashboard » de l’effort : trop de bruit ici, et tout paraît urgent. Cibles : NMDA, 5-HT, opioïdes, dopamine.",
    functions: ["Conflit", "Douleur", "Effort", "Contrôle"],
    receptors: ["NMDA", "Dopamine D1", "5-HT1A", "Opioid"],
    systems: ["nmda", "dopamine", "serotonin", "opioid"],
    connections: ["pfc", "amygdala", "hippocampus"],
  },
  {
    id: "hippocampus",
    name: "Hippocampe",
    latin: "Hippocampus",
    description:
      "Consolidation mnésique, carte spatiale, neurogenèse adulte (gyrus denté). Extrêmement plastique, extrêmement vulnérable au cortisol chronique et à l’inflammation. BDNF, NMDA, IGF-1 et NGF y sont des leviers majeurs.",
    functions: ["Mémoire épisodique", "Spatial", "Neurogenèse", "Contexte"],
    receptors: ["NMDA", "TrkB", "GABA-A", "IGF-1R", "AMPA"],
    systems: ["nmda", "ampa", "neurotrophin", "gaba", "gh"],
    connections: ["pfc", "amygdala", "hypothalamus"],
  },
  {
    id: "amygdala",
    name: "Amygdale",
    latin: "Corpus amygdaloideum",
    description:
      "Valence émotionnelle, peur, mémoire affective. Un volume trop haut et tout est menace ; trop bas et le danger n’existe plus. GABA, 5-HT1A, CRF et androgènes y jouent fort. Selank, pregabalin, et les stacks « anxiolyse » s’y lisent.",
    functions: ["Peur", "Valence", "Mémoire émotionnelle"],
    receptors: ["GABA-A", "5-HT1A", "CRF1", "Androgen"],
    systems: ["gaba", "serotonin", "androgen"],
    connections: ["hippocampus", "hypothalamus", "nacc", "pfc"],
  },
  {
    id: "hypothalamus",
    name: "Hypothalamus",
    latin: "Hypothalamus",
    description:
      "Chef d’orchestre neuroendocrine : faim, sommeil, thermorégulation, axe GH, axe HPA. Point d’entrée des GHRH, ghrelin-mimétiques, incrétines et de presque tout ce qui touche au métabolisme.",
    functions: ["Homéostasie", "Axe GH", "Appétit", "Axe HPA"],
    receptors: ["GHRH-R", "GHSR", "GLP-1R", "Leptin-R", "CRF1"],
    systems: ["gh", "glp1", "adrenergic"],
    connections: ["pituitary", "amygdala", "nacc"],
  },
  {
    id: "nacc",
    name: "Nucleus accumbens",
    latin: "Nucleus accumbens",
    description:
      "Saillance, wanting, habitude. Ce n’est pas le « plaisir » au sens pop : c’est le projecteur qui dit « ça compte ». Dopamine D1/D2, opioïdes, GLP-1. Les incrétines et les stimulants s’y croisent — pour le meilleur et pour le craving.",
    functions: ["Récompense", "Motivation", "Habitude", "Wanting"],
    receptors: ["Dopamine D2", "Dopamine D1", "GLP-1R", "Mu-opioid"],
    systems: ["dopamine", "glp1", "opioid"],
    connections: ["vta", "striatum", "pfc", "amygdala"],
  },
  {
    id: "striatum",
    name: "Striatum",
    latin: "Corpus striatum",
    description:
      "Sélection de l’action, apprentissage procédural, boucles Go / No-Go D1 vs D2. Cible des dopaminergiques (Vyvanse, méthylphénidate, bromantane) et du cholinergique striatal. Trop de DA trop longtemps : downregulation, rigidité, anhedonie rebond.",
    functions: ["Motricité", "Habitudes", "Apprentissage", "Go / No-Go"],
    receptors: ["Dopamine D1", "Dopamine D2", "A2A", "NMDA", "nAChR"],
    systems: ["dopamine", "adenosine", "nmda", "cholinergic"],
    connections: ["pfc", "nacc", "vta"],
  },
  {
    id: "vta",
    name: "Aire tegmentale ventrale",
    latin: "Area tegmentalis ventralis",
    description:
      "Source de la dopamine mésocorticolimbique. Nicotine, amphétamines, GLP-1, et même certains peptides y agissent indirectement. C’est le générateur ; le PFC et le NAc sont les haut-parleurs.",
    functions: ["Dopamine", "Saillance", "Éveil"],
    receptors: ["Dopamine D2", "nAChR", "NMDA", "GABA-A", "GLP-1R"],
    systems: ["dopamine", "cholinergic", "nmda", "gaba", "glp1"],
    connections: ["nacc", "pfc", "striatum"],
  },
  {
    id: "pituitary",
    name: "Hypophyse",
    latin: "Hypophysis",
    description:
      "Relais endocrine : GH, ACTH, TSH, gonadotrophines. Cible directe de CJC-1295, Ipamorelin, Tesamorelin, et de la GH exogène (feedback). Un pulse n’est pas un plateau : DAC vs no-DAC vs rhGH, trois cinétiques très différentes.",
    functions: ["GH", "Axes hormonaux", "Relais"],
    receptors: ["GHRH-R", "GHSR", "Somatostatin"],
    systems: ["gh"],
    connections: ["hypothalamus"],
  },
  {
    id: "cerebellum",
    name: "Cervelet",
    latin: "Cerebellum",
    description:
      "Timing, précision motrice, et aussi cognition / langage. GABA et NMDA y dominent. Moins « sexy » pour les peptides, mais essentiel dès qu’on parle coordination, alcool, ou benzodiazépines.",
    functions: ["Coordination", "Timing", "Cognition"],
    receptors: ["GABA-A", "NMDA", "CB1"],
    systems: ["gaba", "nmda"],
    connections: ["pfc", "striatum"],
  },
];

export function getRegion(id: string) {
  return BRAIN_REGIONS.find((r) => r.id === id);
}
