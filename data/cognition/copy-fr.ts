export type StackCopy = { name: string; dek: string; note?: string };

export const STACK_COPY_FR: Record<string, StackCopy> = {
  "study-time": {
    name: "Temps d’étude",
    dek: "Un cœur cholinergique lent plus une poussée dopaminergique retardée — pour de longs blocs de lecture, pas un pre-workout.",
    note: "Le job, c’est l’encodage, pas un lock-in de 40 h. Si tu as besoin d’un stimulant, mauvaise carte. Les ligands de recherche en bas de liste sont des pins de carte, pas un cocktail de devoirs.",
  },
  "loose-lips": {
    name: "Langue déliée",
    dek: "Peptides anxiolytiques plus un tampon tyrosine — pour le coût social, pas une greffe de personnalité.",
    note: "C’est une carte bouche-et-pièce. Si le log est muet sur la parole et le coût social, mauvais job. Les GABAergiques de prescription en bas sont nommés parce qu’ils existent — ce n’est pas un protocole de soirée.",
  },
  "think-quick": {
    name: "Penser vite",
    dek: "Éveil plus choline et un actoprotecteur retardé. De la netteté avec une facture : le sommeil.",
    note: "Charge stimulante haute. Roster d’éveil, pas une pile mémoire. Si le sommeil est déjà cassé, prends Dopamine Reset. Les stimulants de prescription sont nommés parce qu’ils sont dans l’archive — pas une licence.",
  },
  "word-retrieval": {
    name: "Retrouver les mots",
    dek: "Dipeptide, ligand neurogénique de recherche, choline — des noms et des noms communs, pas un QI.",
    note: "Le job : noms, noms, bout de la langue. Si tu voulais un stimulant, tu as ouvert Penser vite par erreur. Le bas de liste est une carte de recherche, pas une liste de courses.",
  },
  "dopamine-reset": {
    name: "Reset dopamine",
    dek: "Après un mois stimulant bruyant : NAC, un couvercle glutamatergique, du sommeil, et pas de bromantane tant que le sommeil n’existe pas.",
    note: "Carte de descente, pas une nouvelle identité. Si Penser vite est encore sur la table de nuit, tu n’es pas encore sur cette carte.",
  },
  "on-androgen-cover": {
    name: "Couverture androgène",
    dek: "La testo n’est pas un nootrope. Sommeil, humeur, tension, plancher glutathion pendant que l’androgène est on.",
    note: "Les androgènes changent sommeil, hématocrite, affect. Le job cognitif ici n’est pas de devenir plus malin — c’est de ne pas le devenir moins à force d’insomnie, d’irritabilité et d’une semaine cardio bruyante.",
  },
  "on-tren-cover": {
    name: "Couverture tren",
    dek: "Le tren est un 19-nor à personnalité nocturne. Sommeil, thiols, mitochondries, amygdale plus calme — dégât controlé, pas un stack smart-drug.",
    note: "Si les nuits sont déjà tranchantes, ajouter un stimulant est une faute de roster. Les ligands neurogéniques sont des pins, pas des antidotes au tren.",
  },
  "after-androgen": {
    name: "Après androgène",
    dek: "Le PCT n’est pas un cycle nootrope. Outils d’axe, thiols, sommeil, puis tyrosine et bromantane — après que la semaine de crash arrête de vibrer.",
    note: "La semaine de crash, c’est sommeil, nourriture, labs. Un actoprotecteur retardé est une conversation de semaine 2, pas un secours J1. SERM et hCG sont du mobilier d’axe, pas des pilules d’étude.",
  },
  "quiet-mind": {
    name: "Tête calme",
    dek: "Peptide anxiolytique, un thiol, un neurotrophine en forme d’aliment — pour une amygdale bruyante, pas pour un deadline.",
    note: "Si le job est un papier pour 08:00, mauvaise carte. Si le job est d’arrêter de traiter chaque notif comme une menace, reste ici. Les GABAergiques cliniques en bas sont nommés, pas vendus.",
  },
  "night-shift": {
    name: "Nuit de quart",
    dek: "Architecture de sommeil quand l’hypothalamus a perdu l’argument — hypnotique comme meuble, peptides et thiols comme plancher.",
    note: "Carte sommeil-récup, pas deadline. Si le job est de finir un deck à 06:00, tu voulais Deadline Day. Les médicaments en bas sont nommés, pas un cocktail de shop.",
  },
  "deadline-day": {
    name: "Jour de deadline",
    dek: "Énergie ADHD-shaped : un cœur d’éveil, stimulants de prescription nommés, choline et tyrosine comme dépense — charge haute, facture sommeil haute.",
    note: "Cette carte existe parce que les logs disent « deadline » et veulent dire amphétamine ou méthylphénidate, pas Lion’s Mane. Un seul univers stimulant. La mémantine est anti-stack. Voir Reset dopamine après la semaine d’enfer.",
  },
  "social-room": {
    name: "Pièce sociale",
    dek: "Assez lâche pour parler, pas ivre — peptide anxiolytique, bêta-bloc périphérique, plancher thiol, GABAergiques cliniques nommés en bas.",
    note: "Anxiété sociale sans bouteille, pas un stimulant de soirée. La trazodone est sur la carte comme « mauvais outil pour la pièce ». Médicaments en bas : nommés, pas un pre-game.",
  },
  "flow-state": {
    name: "État de flow",
    dek: "Cognition de création — dipeptide cholinergique, couche mycélium lente, spray BDNF, ligands trophiques de recherche en bas d’échelle.",
    note: "Le job est un travail génératif à longue demi-vie dans la tête, pas un deadline stimulant. NSI-189, TAK-653, BPN14770, J147, Dihexa : pins, pas un cocktail flow.",
  },
  "mito-floor": {
    name: "Plancher mito",
    dek: "Cognition mitochondriale et long-horizon — MOTS-c et SS-31 comme carte d’organelle, peptides d’axe GH nommés, thiols et BPC comme plancher.",
    note: "Récupération et énergie cérébrale longue, pas Deadline Day. Sécrétagogues et GH exogène avec honnêteté hypothalamus–hypophyse — pas un protocole jeunesse.",
  },
};

export const STACK_CATEGORY_LABEL_FR: Record<string, string> = {
  memory: "Mémoire & apprentissage",
  mood: "Humeur & stress",
  focus: "Focus",
  recovery: "Récupération",
};

export const TOC_FR: Record<string, string> = {
  compounds: "les composés",
  works: "comment chacun marche",
  expect: "à quoi s’attendre",
  timing: "timing",
  sides: "effets à surveiller",
  evidence: "force de la preuve",
  atlas: "sur l’atlas",
  references: "références",
};

export const STIMULANT_LABEL_FR: Record<string, string> = {
  low: "basse",
  moderate: "modérée",
  high: "haute",
};
