import type { LearnArticle } from "./types";

export const NEURO_ARTICLES: LearnArticle[] = [
  {
    slug: "bdnf",
    title: "BDNF, le facteur qui n’est pas une vitamine",
    dek: "Pourquoi tout le monde invoque le BDNF, ce qu’il fait vraiment, et comment on le module sans se raconter de films.",
    minutes: 8,
    tags: ["neurotrophines", "plasticité", "hippocampe"],
    topic: "neuro",
    relatedSlugs: [
      "semax",
      "noopept",
      "lions-mane",
      "dihexa",
      "tak-653",
      "acd856",
      "nsi-189",
      "cerebrolysin",
      "ghk-cu",
    ],
    sections: [
      {
        heading: "C’est quoi",
        body: "Le BDNF (brain-derived neurotrophic factor) est une protéine sécrétée par les neurones et la glie. Elle se lie au récepteur TrkB et dit à la cellule : « reste en vie, pousse des épines dendritiques, consolide cette synapse ». Ce n’est pas un stimulant. C’est un signal de construction. On le trouve partout, mais l’hippocampe et le cortex en parlent le plus dans la littérature nootropes.",
      },
      {
        heading: "Pourquoi ça compte",
        body: "Sans BDNF suffisant, la LTP (la forme cellulaire de « j’apprends ») se fait mal, la neurogenèse du gyrus denté ralenti, et le stress chronique a plus de prise. Dépression, Alzheimer, inactivité : le BDNF baisse souvent dans ces tableaux. Hausser le BDNF n’est pas un antidépresseur à lui seul — beaucoup de molécules qui « marchent » le font monter en parallèle, corrélation ≠ levier unique.",
      },
      {
        heading: "Comment on le module (honnêtement)",
        body: "Les leviers les plus reproductibles ne sont pas des peptides : exercice (surtout un peu intense), sommeil, apprentissage réel (pas scroller), jeûne intermittent chez certains, omega-3 en déficit. Côté molécules, Semax et Noopept ont des données d’expression BDNF (surtout russes / préclinique). Lion’s Mane pousse plutôt NGF, avec un BDNF parfois secondaire. Les AMPA PAM (TAK-653) et les Trk PAM (ACD856) visent la cascade plus en aval. Dihexa passe par HGF/c-Met. La cérébrolysine est un hydrolysat : pitch neurotrophine, lots hétérogènes, IM/IV cliniques dans certains pays — ce n’est pas un Semax en spray.",
      },
      {
        heading: "Ce que les forums exagèrent",
        body: "« J’ai boosté mon BDNF donc je suis plus intelligent » est une phrase vide. On ne dose pas le BDNF cérébral dans un appartement. On observe des proxies (mémoire, humeur, rêves) contaminés par le placebo. Un cycle Semax de 10 jours peut se sentir « plus net » sans que personne n’ait mesuré une neurotrophine. Garde le BDNF comme boussole de mécanisme, pas comme score de jeu.",
      },
    ],
  },
  {
    slug: "dopamine",
    title: "Réguler la dopamine sans la casser",
    dek: "Synthèse, D1/D2, downregulation, motivation — et pourquoi le week-end après Vyvanse fait si gris.",
    minutes: 10,
    tags: ["dopamine", "TDAH", "motivation"],
    topic: "neuro",
    relatedSlugs: [
      "bromantane",
      "l-tyrosine",
      "lisdexamfetamine",
      "methylphenidate",
      "modafinil",
      "cabergoline",
      "naltrexone",
      "kw-6356",
    ],
    sections: [
      {
        heading: "La chaîne de montage",
        body: "Tyrosine → L-DOPA (tyrosine hydroxylase, étape limitante) → dopamine. Ensuite on la range dans des vésicules (VMAT2), on la relâche, on la recapture (DAT), on la dégrade (MAO, COMT). Bromantane pousse la synthèse (TH). L-tyrosine fournit le substrat — utile surtout quand le système est drainé (stress, sommeil). Les amphétamines forcent le relargage. Le méthylphénidate bloque surtout la recapture. Le modafinil touche le DAT avec une main beaucoup plus légère.",
      },
      {
        heading: "D1 n’est pas D2",
        body: "D1 (cortex, voie directe du striatum) : « go », working memory, seuil d’effort. Courbe en U inversé : trop de D1 cortical et tu stéréotypes, tu perds la flexibilité. D2 (voie indirecte, NAc) : « pas maintenant », filtre, wanting vs liking. Les antagonistes D2 antipsychotiques calment la psychose et aplatissent la motivation. La cabergoline est un agoniste D2 (PRL) : à dose Parkinson elle n’est pas un « mood hack », elle est un médicament avec valvulopathie et contrôle des impulsions. Les stimulants saturent D1 et D2. A2A (adénosine) freine D2 : d’où le café et les ligands type KW-6356.",
      },
      {
        heading: "Downregulation, le mot que tout le monde brandit",
        body: "Si tu inondes la fente synaptique tous les jours, le neurone post-synaptique range des récepteurs, le pré-synaptique change son DAT, et le ressenti « magique » du mois 1 s’étiole. L’anhedonie du week-end post-lisdexamfétamine mélange sommeil, calories et tolérance. La naltrexone (LDN 1,5–4,5 mg folklore vs 50 mg AUD) parle opioïdes, pas DAT — utile comme concept de renforcement, pas comme reset Vyvanse.",
      },
      {
        heading: "Motivation ≠ plaisir",
        body: "La dopamine parle surtout de saillance et d’effort, pas du liking hédonique (plutôt opioïdes, endocannabinoïdes). D’où des gens sous GLP-1 qui perdent le food noise sans devenir heureux, et des gens sous stimulants qui finissent des tâches sans rien goûter. Si tu chasses la motivation au mg, tu peux te retrouver avec un cortex efficace et une vie plate.",
      },
    ],
  },
  {
    slug: "cholinergic",
    title: "Système cholinergique et mémoire",
    dek: "Acétylcholine, M1/M4, nicotiniques, et pourquoi trop de choline rend triste.",
    minutes: 8,
    tags: ["acétylcholine", "mémoire", "M1"],
    topic: "neuro",
    relatedSlugs: ["alpha-gpc", "noopept", "pyridostigmine", "asp4354", "af710b", "memantine"],
    sections: [
      {
        heading: "Deux familles, deux jobs",
        body: "Nicotiniques (nAChR, ionotropes) : attention, éveil, VTA. Muscariniques (M1–M5, GPCR) : M1 hippocampique/cortical pour l’encodage, M4 striatal pour calmer un peu la DA, M2/M3 surtout périphériques (cœur, glandes, tube). Les AChEI (donépézil, et la pyridostigmine en périphérie) augmentent l’ACh : mémoire parfois, nausée / crampes souvent. La pyridostigmine (Mestinon) est un inhibiteur d’AChE périphérique (myasthénie) — folklore GH « dump » via un réflexe vagal, pas un nootrope.",
      },
      {
        heading: "Alpha-GPC n’est pas un smart drug",
        body: "C’est un donneur de choline qui traverse mieux la BHE que le bitartrate. Il sert de brique pour l’ACh et les membranes. En stack racetam / Noopept, il répare parfois la céphalée. En solo à haute dose, certains décrivent un plat émotionnel muscarinique.",
      },
      {
        heading: "La nouvelle vague M1/M4",
        body: "Xanomeline, PAM M4 (ASP4354), dual M1/σ1 (AF710B). L’idée : viser la mémoire et la psychose sans inonder le tube digestif. Un vendor qui vend « du ASP4354 » mérite plus de méfiance que d’enthousiasme.",
      },
      {
        heading: "Mémoire pratique",
        body: "Encoder un souvenir a besoin d’ACh au bon moment et de NMDA/AMPA pour coller la synapse. Un cholinergique à 23 h peut voler le REM. Timing > mg. Memantine (NMDA uncompetitive) est l’autre levier : trop haut, tu perds la LTP que tu voulais acheter.",
      },
    ],
    doses: [
      {
        slug: "alpha-gpc",
        compound: "Alpha-GPC",
        origin: "study",
        dose: "300–600 mg",
        source: "Cognition / puissance (essais hétérogènes)",
        note: "Au-delà, muscarinique / humeur plat chez une minorité.",
      },
      {
        slug: "pyridostigmine",
        compound: "Pyridostigmine",
        origin: "label",
        dose: "60 mg × 3 (myasthénie, titré)",
        source: "SmPC Mestinon",
        note: "Le 30–60 mg « pre-GH » de forum n’est pas une AMM.",
      },
    ],
  },
  {
    slug: "neuroplasticite",
    title: "Neuroplasticité : le mot valise utile",
    dek: "LTP, neurogenèse, synaptogenèse — trois choses différentes que les forums collent sous un même sticker.",
    minutes: 7,
    tags: ["LTP", "hippocampe", "apprentissage"],
    topic: "neuro",
    relatedSlugs: [
      "semax",
      "noopept",
      "lions-mane",
      "tak-653",
      "dihexa",
      "nsi-189",
      "memantine",
      "cerebrolysin",
      "selank",
    ],
    sections: [
      {
        heading: "Trois leviers, pas un",
        body: "LTP/LTD : renforcer ou affaiblir une synapse existante (NMDA, AMPA, CaMKII). Synaptogenèse : fabriquer de nouvelles connexions (HGF/c-Met, neurotrophines). Neurogenèse adulte : surtout gyrus denté (NSI-189 a vendu cette histoire ; l’exercice aussi). Dire « je suis plus plastique » sans préciser lequel, c’est du marketing.",
      },
      {
        heading: "La plasticité n’est pas gentille",
        body: "Le PTSD, l’addiction, les habitudes de doomscroll sont de la plasticité réussie dans la mauvaise direction. Hausser BDNF + dopamine + répétition = tu graves ce que tu répètes. Le composé ne choisit pas le curriculum.",
      },
      {
        heading: "Où se placent les molécules du vault",
        body: "Semax / Noopept / Lion’s Mane : neurotrophines. TAK-653 : AMPA PAM (LTP). Dihexa : synaptogenèse agressive (c-Met). NSI-189 : neurogenèse (signal clinique mitigé). Cérébrolysine : hydrolysat, essais AVC/déclin selon pays, 10–30 ml IV/IM en cures. Memantine : moins d’excitotoxicité, parfois moins de LTP utile à dose haute. Le sommeil et l’entraînement restent les AMPA PAM les moins discutés.",
      },
    ],
  },
  {
    slug: "hpa-stress",
    title: "Axe HPA et stress",
    dek: "Hypothalamus, hypophyse, surrénales — pourquoi le cortisol chronique mange l’hippocampe.",
    minutes: 8,
    tags: ["cortisol", "stress", "sommeil"],
    topic: "endocrine",
    relatedSlugs: [
      "selank",
      "pregabalin",
      "baclofen",
      "trazodone",
      "propranolol",
      "eplerenone",
      "finerenone",
      "ipamorelin",
    ],
    sections: [
      {
        heading: "La boucle",
        body: "Menace (amygdale) → CRH hypothalamique → ACTH hypophysaire → cortisol surrénal. Le cortisol aide à tenir puis doit redescendre (feedback hippocampe / PFC). Si le feedback casse : sommeil léger, ventre, irritabilité, mémoire contextuelle pourrie.",
      },
      {
        heading: "Ce que les peptides ne font pas",
        body: "Selank et quelques GABAergiques baissent le volume subjectif. Ils ne réparent pas un job toxique. La prégabaline peut éteindre l’anxiété avec un liking ; l’axe HPA n’est pas « guéri ». Le baclofène (GABA-B) et la trazodone (sommeil) sont des médicaments, pas des adaptogènes. Les sécrétagogues GH parlent à un autre axe.",
      },
      {
        heading: "Minéralocorticoïdes, le cousin oublié",
        body: "Aldostérone et récepteurs MR (éplérénone, finérénone). Il existe des MR dans l’hippocampe. Extraire de là un protocole looksmax « MRA for cortisol » est un saut. L’usage réel reste cardiaque / rénal, avec un potassium à surveiller. Le propranolol situationnel (10–40 mg) coupe le tremblement adrénergique, pas le CRH.",
      },
      {
        heading: "Leviers prosaïques",
        body: "Lumière le matin, café pas à 17 h, zone 2, relations qui ne sont pas un CRH continu, et ne pas empiler stimulants + déficit calorique extrême + 4 h de sommeil. Ça bat 80 % des stacks « adaptogènes » en rapport preuve/contrainte.",
      },
    ],
  },
  {
    slug: "neuroinflammation",
    title: "Inflammation et cerveau",
    dek: "Microglie, cytokines, gut, et pourquoi « anti-inflam » n’est pas un nootrope.",
    minutes: 8,
    tags: ["microglie", "cytokines", "gut-brain"],
    topic: "neuro",
    relatedSlugs: [
      "bpc-157",
      "ghk-cu",
      "kpv",
      "glutathione",
      "nac",
      "lactoferrin",
      "j147",
      "semaglutide",
      "ss-31",
    ],
    sections: [
      {
        heading: "Un système immunitaire dans la boîte crânienne",
        body: "La microglie élagage les synapses, mange les débris, et peut basculer en mode « trop zélé ». Cytokines (IL-6, TNF) changent la DA, la 5-HT et le BDNF. BPC-157, GHK-Cu et KPV (fragment α-MSH) touchent des milieux tissulaires anti-inflammatoires en préclinique — ce ne sont pas des AINS cérébraux validés.",
      },
      {
        heading: "Thiols, fer, mito",
        body: "NAC (précurseur GSH) a de la clinique (mucolyse, paracétamol, parfois craving). Le glutathion oral a une F% discutée ; l’IV est un autre monde. La lactoferrine lie le fer et module l’immunité muqueuse — complément, pas un peptide research. SS-31 (élamiprétide) vise la cardiolipine mitochondriale en pipeline. J147 joue mitochondrial / AD souris.",
      },
      {
        heading: "Incrétines et peptides repair",
        body: "Perdre de la graisse viscérale (sema, reta, tesamorelin dans son indication) baisse souvent un tonus inflammatoire systémique. Ça peut éclaircir le cerveau indirectement. Attribuer ça à « le GLP-1 qui soigne la microglie » est en avance.",
      },
      {
        heading: "Ce que tu contrôles",
        body: "Sommeil, alcool, dents, graisse viscérale, entraînement, et ne pas vivre au ibuprofène + sartan + cut déshydraté. Un hsCRP qui explose n’est pas un détail cosmétique.",
      },
    ],
  },
  {
    slug: "axe-gh",
    title: "Axe GH / IGF-1, pulses vs plateau",
    dek: "GHRH, ghréline, DAC, rhGH — trois cinétiques, trois personnalités.",
    minutes: 8,
    tags: ["GH", "IGF-1", "sommeil"],
    topic: "endocrine",
    relatedSlugs: [
      "cjc-1295",
      "ipamorelin",
      "tesamorelin",
      "hgh",
      "pyridostigmine",
      "abaloparatide",
      "mots-c",
    ],
    sections: [
      {
        heading: "Physiologie en une minute",
        body: "L’hypothalamus lâche du GHRH, la somatostatine freine, la ghréline (et les GHRP) donnent un coup de pouce. L’hypophyse pulse de la GH, surtout en sommeil profond. Le foie fabrique de l’IGF-1. Un pulse n’est pas un plateau : les récepteurs et le glucose s’en souviennent.",
      },
      {
        heading: "Les outils du vault",
        body: "modGRF (CJC no-DAC) : mini-GHRH, à jeun, souvent + ipamorelin. CJC-1295 DAC : albumine, jours, plus « GH-like ». Tesamorelin : cousin clinique, gras viscéral VIH (2 mg SC/j, AMM). rhGH : on court-circuite l’hypophyse. Ipamorelin : GHSR sélectif. La pyridostigmine est parfois collée en « dump » — périphérique, pas un GHRH. MOTS-c est mitochondrial (AMPK), pas un sécrétagogue. L’abaloparatide est un analogue PTHrP osseux : autre axe, autre AMM (80 µg SC/j).",
      },
      {
        heading: "Looksmaxing vs labs",
        body: "Peau, sommeil, récup : parfois vrais, souvent de l’eau la première semaine. IGF-1 et glycémie à jeun sont plus honnêtes qu’un selfie. Empiler reta + GH « pour rester full » est une conversation médicale, pas un stack Discord.",
      },
    ],
    doses: [
      {
        slug: "tesamorelin",
        compound: "Tésamoréline",
        origin: "label",
        dose: "2 mg SC / jour",
        source: "Egrifta SmPC (lipodystrophie VIH)",
        note: "Indication, pas un « mini GH » cosmétique.",
      },
      {
        slug: "ipamorelin",
        compound: "Ipamorelin",
        origin: "user",
        dose: "200–300 µg SC",
        source: "Logs sécrétagogues (research)",
        note: "Souvent 1–3× / j + modGRF. Jamais AMM.",
      },
      {
        slug: "hgh",
        compound: "rhGH",
        origin: "label",
        dose: "0,15–0,3 mg/j (déficit adulte, titré)",
        source: "SmPC somatropine adulte",
        note: "Les 2–4 UI « looks » sont extra-cliniques.",
      },
    ],
  },
];
