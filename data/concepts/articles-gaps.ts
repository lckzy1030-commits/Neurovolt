import type { LearnArticle } from "./types";

export const CORPUS_GAP_ARTICLES: LearnArticle[] = [
  {
    slug: "lire-une-fiche",
    title: "Lire une fiche NeuroVault sans se faire avoir",
    dek: "Échelle des preuves, label vs étude vs user, et pourquoi « rien écrit » n’est pas un feu vert.",
    minutes: 11,
    tags: ["méthode", "evidence", "fiches"],
    topic: "anabolic",
    relatedSlugs: [
      "testosterone",
      "trenbolone",
      "tamoxifen",
      "modafinil",
      "semaglutide",
    ],
    sections: [
      {
        heading: "Trois origines, trois poids",
        body: "Chaque ligne de dose porte une étiquette d’origine : label (AMM / SmPC / FDA quand on l’a), study (RCT, cohorte, pharmacologie publiée), user (logs, forums, « bro science » agrégée). Le label répond à « que dit la régulation pour une indication » — pas à « comment les gens détournent la molécule ». L’étude répond à « que montre un protocole documenté », souvent hors indication ou dose forum. Le user répond à « que font les humains quand personne ne les observe » : utile pour repérer des signaux (PIP, insomnia tren, crash AI), dangereux si tu le traites comme médecine. NeuroVault les affiche côte à côte pour que tu voies le conflit, pas pour trancher à ta place.",
      },
      {
        heading: "L’échelle des preuves (sans prétendre être Cochrane)",
        body: "En haut : revues systématiques, RCT bien conduits, guidelines endocrino / cardio avec grades. Au milieu : études petites N, pharmacocinétique, biomarqueurs sans outcome dur. En bas : case reports, animaux, in vitro, et anecdotes massives. Une fiche riche en PK (demi-vie, CYP) n’implique pas efficacité sur ton objectif. Un nootrope avec 3 papers russes n’égale pas un semaglutide avec outcomes CV. Quand une section « mécanisme » est longue et « usage humain chiffré » est vide, c’est un signal honnête : tu es dans l’hypothèse, pas dans le protocole.",
      },
      {
        heading: "Absence de données ≠ innocuité",
        body: "« Pas d’interaction listée » veut dire : notre graphe n’a pas trouvé de paire documentée, pas « combine librement ». « Pas de hepatotox rapportée » sur un 17-aa peut vouloir dire « peu de cas publiés », pas foie en acier. « Pas de PCT dans la fiche » ne veut pas dire shutdown absent — beaucoup de SARMs et peptides n’ont tout simplement pas de culture PCT dans la littérature. Inversement, une ligne user à 500 mg ne valide pas ta blast : c’est une distribution de comportements, pas une prescription. La bonne lecture : repérer ce qui est reproductible (labs, TA, sommeil, enzymes) vs ce qui est esthétique (pump, « feel »).",
      },
      {
        heading: "Comment utiliser la fiche en pratique (intellectuellement)",
        body: "Commence par le profil : voie, demi-vie, axes touchés (E2, PRL, lipides, CNS). Croise relatedSlugs pour les adjuvants que les gens associent — et vérifie si c’est cohérent mécaniquement (ex. AI + SERM ne se substituent pas). Compare label vs user sur la même molécule : l’écart te dit où tu quittes la médecine. Si tu ne trouves pas ton cas (TRT + telmisartan + peptide off-label), la fiche reste une carte, pas un GPS : elle ne remplace ni médecin ni bilan. NeuroVault est encyclopédie critique, pas coach de cycle.",
      },
    ],
  },
  {
    slug: "bilan-sang",
    title: "Bilan sanguin : quoi tirer, quand, et pourquoi les forums se trompent",
    dek: "Htc, E2, lipides, PRL, TSH — la traduction labo d’un terrain androgénique sans fantasme de « panel parfait ».",
    minutes: 13,
    tags: ["labs", "monitoring", "TRT"],
    topic: "endocrine",
    relatedSlugs: [
      "testosterone",
      "testosterone-enanthate",
      "trenbolone",
      "anastrozole",
      "hcg",
    ],
    sections: [
      {
        heading: "Le minimum intellectuellement honnête",
        body: "Sur testostérone exogène (TRT ou blast), l’HPTA ne te « parle » plus via LH/FSH : ces valeurs sont écrasées, pas informatives pour ajuster la dose. Ce qui compte : hématocrite / hémoglobine (viscosité, erythrocytose TRT), lipides (HDL surtout — le canary), ALT/AST/GGT (foie, surtout si oraux ou polythérapie), créatinine ± cystatinine (masse musculaire fausse la créat), PSA selon âge et contexte. E2 : utile si symptômes ou AI/SERM, inutile si tu chasses un chiffre esthétique sans gynéo ni crash. PRL si 19-nor, certains oraux, ou libido effondrée + galactorrhée. TSH ± T4L si fatigue atypique — la testo n’immunise pas contre un hypothyroïde concomitant.",
      },
      {
        heading: "Timing de prélèvement (PK > superstition)",
        body: "Testostérone totale : pic ~24–48 h post-injection pour énanthate/cypionate, plus tôt pour propionate, plateau flou pour undécanoate. Comparer deux labs sans même créneau relatif à l’injection, c’est du bruit. E2 (immuno vs LC-MS) : les unités et méthodes ne se comparent pas entre labos ; suis la même chaîne. Lipides : jeûne 8–12 h si ton labo l’exige — sinon sois cohérent dans le temps. Hématocrite : pas besoin d’être à jeun ; besoin de hydratation stable (déshydratation artificielle = fausse alerte). « Tirer au trough » vs « au peak » n’est pas une religion : choisis une règle et documente-la dans ton carnet, pas sur Discord.",
      },
      {
        heading: "Ce que les chiffres ne disent pas",
        body: "E2 « dans la plage » avec joints secs, libido morte et humeur plate = peut-être AI too low ou SHBG / contexte mal lu — le lab n’est qu’un couche. HDL à 0,35 g/L sous tren + oraux : le risque CV long terme existe même si ta TA est « ok » grâce au telmisartan. Hématocrite 0,52 sans symptômes vs 0,48 avec céphalées : le seuil n’est pas universel. PRL modérément haute sur nandrolone sans symptôme : cabergoline n’est pas un multiplicateur de gains. TSH borderline : répéter avant de brandir levothyroxine « pour le cut ».",
      },
      {
        heading: "Fréquence : TRT vs blast vs oraux",
        body: "TRT stable : 2×/an minimum si dose fixe ; plus si titration, symptômes, ou hématocrite qui monte. Blast : baseline pré-cycle (lipides, hématocrite, foie), milieu si cycle >8 sem ou molécules hépatotox, post pour voir la dégradation — pas un panel hebdo sauf si tu corriges déjà un problème. Oraux 17-aa : enzymes toutes les 2–4 semaines selon durée ; bilirubine si prurit ou urines foncées — le TUDCA ne remplace pas l’arrêt. Aucun de ces intervalles n’est un avis médical : c’est de l’hygiène de données pour décider avec un pro si tu en as un.",
      },
    ],
  },
  {
    slug: "pip-injection",
    title: "PIP et technique injectable : esters, volumes, huiles",
    dek: "Pourquoi ça brûle, pourquoi ça n’absorbe pas, et ce que la pharmacocinétique impose sans mode d’emploi criminel.",
    minutes: 12,
    tags: ["injection", "PIP", "PK"],
    topic: "anabolic",
    relatedSlugs: [
      "testosterone-enanthate",
      "testosterone-cypionate",
      "trenbolone-acetate",
      "nandrolone-decanoate",
      "bpc-157",
    ],
    sections: [
      {
        heading: "PIP n’est pas « mauvaise technique » seul",
        body: "Post-Injection Pain = inflammation locale : cristaux d’ester, pH de la solution, solvant (benzyl benzoate, alcool benzylique), volume par site, microtrauma musculaire, parfois contamination ou particules. Les esters courts (propionate, acétate) libèrent plus vite → pics de concentration locale plus irritants. Les décanoate / undécanoate : gros volumes, viscosité, cinétique lente — moins de PIP aigu, plus de « nodule » si mal placé. Le carrier (MCT vs huile de ricin vs sésame) change la viscosité et la tolérance cutanée. BPC-157 n’a rien à voir avec l’AAS injectable : autre voie, autre expectative — ne confonds pas « anti-inflammatoire peptide » et « excuse pour enfoncer 3 mL de cyp dans le deltoïde ».",
      },
      {
        heading: "Volumes et anatomie (niveau lycée, pas tutoriel)",
        body: "Le muscle a une capacité d’absorption finie. Au-delà, tu étires la gaine, tu créés pression, tu retardes la dispersion — douleur et risque de granulome. Les grandes masses (fessier, vastus externe) tolèrent plus que deltoïde ou triceps. Rotation des sites : principe de base pour éviter fibrose. Profondeur et angle relèvent de l’éducation médicale standard (IM dans le bulk musculaire, pas intravasculaire volontaire). NeuroVault ne cartographie pas « où se piquer pour éviter le sciatic » : si tu ne sais pas, tu n’as pas la compétence — la fiche est PK, pas formation paramédicale.",
      },
      {
        heading: "Ester = horloge, pas douleur seule",
        body: "Énanthate vs cypionate : demi-vies proches chez l’humain ; la différence ressentie est souvent huile, mg/mL, et placebo de marque. Acétate tren : fluctuations violentes, effets CNS/sommeil plus liés au pic qu’à la molécule « plus forte ». Décanoate Deca : pic tardif, E2/PRL décalés — PIP faible ne veut pas dire cycle « soft ». Suspension : pas d’ester, pic rapide, PIP légendaire dans les récits. Comprendre ça évite de blâmer « lab sous-dosé » quand c’est du cristallisation froid ou BB trop élevé.",
      },
      {
        heading: "Quand arrêter au lieu de « masser »",
        body: "Chaleur diffuse, fièvre, crepitus, rougeur qui s’étend : penser infection / nécrose — pas plus de volume au même site. Douleur disproportionnée + urticule : excipient ou huile. PIP qui dure >7–10 jours ou nodule persistant : échographie si tu as accès aux soins. Les forums recommandent chaleur, AINS, changement de lab : parfois vrai, parfois masque un abcès. La leçon NV : optimise le schéma (ester, concentration, fréquence, site logique) avant d’empiler des mg pour « no PIP brag ».",
      },
    ],
  },
  {
    slug: "gestion-e2",
    title: "Gestion des œstrogènes : aromatisation, crash, SERM vs AI",
    dek: "Symptômes vs labs, pourquoi le tamoxifène n’est pas un anti-aromatase, et comment se crasher « en range ».",
    minutes: 14,
    tags: ["E2", "aromatase", "SERM"],
    topic: "endocrine",
    relatedSlugs: [
      "testosterone",
      "anastrozole",
      "tamoxifen",
      "trenbolone",
      "nandrolone",
    ],
    sections: [
      {
        heading: "Aromatisation : qui produit vraiment de l’E2",
        body: "Testostérone (et certains esters) → aromatase (CYP19) → estradiol. DHT-dérivés non aromatisables (masteron, winstrol, oxandrolone) : moins d’E2 direct, pas « zéro œstrogène » si tu empiles testo. 19-nor : progestagène, interaction complexe avec récepteurs œstrogéniques et PRL — le tableau n’est pas « juste E2 haute ». Tren + gynéo : souvent débat SERM vs AI vs cabergoline ; réduire à « bloque l’E2 » est une erreur de modèle mental. L’E2 n’est pas une toxine : articulations, libido, lipides, humeur — l’objectif n’est pas le plancher.",
      },
      {
        heading: "AI : anastrozole, exemestane, letrozole",
        body: "Inhibiteurs non stéroïdiens (anastrozole, letrozole) vs stéroïdien suicide (exemestane) : demi-vie, rebond, effet sur lipides. Doses forum microscopiques vs cliniques TRT : le crash E2 est fréquent quand on dose sur peur du gynéo sans symptôme. Symptômes bas E2 : douleurs articulaires, sécheresse, dysfonction érectile paradoxale, humeur plate. Labs « bas de range » avec ces signes = sur-traitement. Letrozole en blast est un marteau ; difficile à titrer sans dommages collatéraux.",
      },
      {
        heading: "SERM : tamoxifène, enclomiphène, raloxifène",
        body: "Tamoxifène bloque ER dans certaines tissus (mamelons), pas dans le foie ou l’os de la même façon — utile gynéo, pas équivalent AI. Enclomiphène / clomiphene : remontée LH/FSH, pas gestion E2 aiguë sur cycle lourd. Confusion classique : « j’ai pris du nolva donc mon E2 baisse » — faux mécanisme pour l’aromatisation ; parfois symptômes mieux pour d’autres raisons. Sur TRT sans testicules fonctionnels, SERM seul ne recrée pas un homme fertile.",
      },
      {
        heading: "Stratégie NV (conceptuelle, pas protocole)",
        body: "Traite d’abord les symptômes clairs (gynéo douloureux, retention pathologique) avant le chiffre. Ajuste testo / dose avant d’empiler AI sur blast modéré. Si 19-nor : PRL et progestation dans le tableau. Documente méthode E2 (immuno vs MS). Si tu oscilles entre AI et SERM chaque semaine, tu ne sauras jamais ce qui marche — c’est du bruit, pas de la pharmacologie. Et si tout est « bas » sauf humeur : regarde sommeil, calories, neuro stims — pas tout est E2.",
      },
    ],
  },
  {
    slug: "hepatotox-oraux",
    title: "Oraux 17-α-alkylés : foie, enzymes, bilirubine",
    dek: "Pourquoi le TUDCA n’est pas un permis, ce que signifient ALT/AST, et quand « finir la fin de semaine » est une mauvaise idée.",
    minutes: 12,
    tags: ["17-aa", "hépatotox", "foie"],
    topic: "anabolic",
    relatedSlugs: [
      "methandrostenolone",
      "turinabol",
      "oxymetholone",
      "tudca",
      "nac",
    ],
    sections: [
      {
        heading: "Mécanisme : pas que « stress hépatique »",
        body: "La 17α-alkylation permet le first-pass oral mais perturbe l’export biliaire (BSEP), augmente la rétention de sels biliaires, cholestase mixte, parfois hyperbilirubinémie avec enzymes modérément élevées. Dianabol, turinabol, anadrol, winstrol oral, MTREN : même famille de risque, degrés différents. Alcool, paracétamol, certains antifongiques : synergies bêtises. NAC et TUDCA ont des rationales (glutathion, flux biliaire) en études et anecdotes — ils ne transforment pas un oral agressif en vitamine.",
      },
      {
        heading: "Enzymes vs bilirubine vs symptômes",
        body: "ALT/AST x3–5 ULN : signal d’arrêt ou réévaluation selon contexte clinique — pas « tant que c’est pas x10 ». GGT aide au foie vs muscle. Bilirubine directe, prurit, selles pâles : cholestase > transaminite seule. Urines foncées + ictère : urgence réelle, pas thread forum. Les oraux « mild » (oxandrolone) peuvent cholestase à doses forum. Durée cumulée compte : 6 semaines dianabol + alcool week-end > même dose sans solvant vie.",
      },
      {
        heading: "TUDCA / NAC : adjuvants, pas armure",
        body: "TUDCA (acide tauroursodésoxycholique) : données cholestase ; usage préventif chez les bodybuilders = extrapolation. NAC : antidote paracétamol, antioxydant hépatique — ne neutralise pas un 17-aa. Empiler TUDCA + NAC + « support » marketing sans labs = théâtre. Si tu utilises ces molécules, c’est pour réduire un risque documenté, pas pour prolonger un oral que ton foie refuse déjà.",
      },
      {
        heading: "Règles de décision (non médicales)",
        body: "Baseline foie avant oral. Répéter à mi-parcours. Stop si symptômes + labs qui dérivent ensemble. Pas de combo oral + oral 17-aa « parce que c’est short ». MTREN et YK-11 ne sont pas des exceptions magiques. Après arrêt : la plupart des transaminases redescendent en semaines à mois ; cholestase prolongée existe — minimiser la durée est le seul levier sûr dont tout le monde est d’accord.",
      },
    ],
  },
  {
    slug: "fertilite-trt",
    title: "Fertilité, TRT et HPTA : ce que « recovery » veut dire",
    dek: "hCG, SERMs, spermatogenèse — et pourquoi « restart naturel » est souvent un récit marketing.",
    minutes: 13,
    tags: ["fertilité", "HPTA", "TRT"],
    topic: "endocrine",
    relatedSlugs: [
      "testosterone",
      "hcg",
      "enclomiphene",
      "tamoxifen",
      "nandrolone",
    ],
    sections: [
      {
        heading: "TRT = suppression, pas surprise",
        body: "Testostérone exogène envoie un signal négatif hypothalamo-hypophysaire : LH/FSH chutent, testicules rétrécissent, spermatogenèse baisse — dose-dépendant, parfois réversible, parfois lent. « Je me sens bien sur TRT » n’inclut pas « je reste fertile ». Les 19-nor (nandrolone, tren) ont une réputation de recovery plus pénible : anecdata + mécanismes progestatifs — planifier la fertilité avant, pas après 5 ans de blast.",
      },
      {
        heading: "hCG : mimétique LH, pas PCT universel",
        body: "hCG stimule les cellules de Leydig → testostérone intratesticulaire, maintien partiel du volume testiculaire. Utilisé en clinique fertilité masculine avec FSH recombinant parfois. Sur TRT : schémas « hCG concurrent » pour préserver sperme — evidence mixte, coût, desensibilisation possible si doses folie. Ce n’est pas un « mini-PCT » magique après années de suppression sans monitoring sperme.",
      },
      {
        heading: "SERMs : enclomiphène vs tamoxifène vs clomiphene",
        body: "Enclomiphène (isomère trans) : essais sur hypogonadisme avec préservation relative de la spermatogenèse vs TRT seule — contexte prescription US récente. Tamoxifène / clomiphene : remontée gonadotropines, utilisés off-label fertilité et « restart ». Efficacité variable si axis longtemps éteint ou après 19-nor. « PCT 4 semaines nolva » : peut suffire pour un jeune post-cycle testo seule ; peut échouer silencieusement — seul un spermogramme ou LH/FSH + symptômes dit quelque chose.",
      },
      {
        heading: "Recovery : timeline réaliste",
        body: "Mois à plus d’un an pour normalisation sperme après cycle lourd : la littérature case reports + expérience andrologie. FSH/LH « dans la norme basse » avec libido ok ≠ fertilité prouvée. Cryoconservation avant blast si enfants possibles : option adulte, pas parano. NeuroVault stance : si la fertilité compte, TRT classique n’est pas le plan par défaut — discuter enclomiphène, hCG, ou acceptation du risque. Aucun stack forum ne garantit des enfants.",
      },
    ],
  },
  {
    slug: "sommeil-architecture",
    title: "Architecture du sommeil vs androgènes et stims",
    dek: "Adénosine, GABA, insomnie tren — pourquoi le noopept ne répare pas un SWS volé.",
    minutes: 11,
    tags: ["sommeil", "CNS", "androgènes"],
    topic: "neuro",
    relatedSlugs: [
      "trenbolone",
      "modafinil",
      "noopept",
      "testosterone",
      "bpc-157",
    ],
    sections: [
      {
        heading: "Cycles NREM/REM en une page",
        body: "Sommeil lent profond (SWS, delta) : récupération physique, GH pulsatile, glymphatique. REM : consolidation mémoire, humeur. Blocage REM ou SWS = lendemain cognitif même si « heures au lit » ok. Adénosine monte avec l’éveil : caféine antagonise A1/A2A — effet sur l’endormissement plus que sur l’architecture une fois endormi. GABAergiques (benzos, Z-drugs, alcool) endormissent en cassant parfois la structure — dette cachée.",
      },
      {
        heading: "Androgènes et tren insomnia",
        body: "Testostérone modère le sommeil chez certains (apnée, ronflements). Trenbolone : récits massifs d’insomnie, sueurs, rêves vifs — mécanisme multi (CNS, catécholamines, peut-être progestation), pas juste « dose too high ». Nandrolone plus sedatif dans les anecdotes. Fixer avec un racetam ou modafinil le lendemain = emprunt sur la banque adénosine : tu trades une nuit pour une semaine de rebound. BPC-157 ne remplace pas le sommeil ; au mieux tolérance tissulaire, pas GABA.",
      },
      {
        heading: "Modafinil, noopept : pas des hypnotiques",
        body: "Modafinil : histamine/Orexin/DAT léger — réveil, pas architecture réparatrice. Prendre à 16 h pour « compenser tren » = protéger la gym au détriment du SWS. Noopept : anecdotes clarté, demi-vie courte, données sommeil pauvres — ne compte pas dessus pour delta. Les peptites « sleep hack » sans melatonine ou orexin sont rares ; la plupart des stacks peaufinent l’éveil.",
      },
      {
        heading: "Priorités NV",
        body: "Si le sommeil <6 h structuré depuis des semaines, arrête de chercher la molécule — c’est le cycle ou la stim. Hygiène : lumière matin, pas de tren dose PM si tu réagis. Apnée du sommeil non diagnostiquée + TRT = combo classique. Mesurer (wearable) avec scepticisme : utile tendance, pas vérité REM. Le vrai nootrope sommeil reste boring : heures fixes, alcool down, androgène dose/fréquence ajustés ou arrêt.",
      },
    ],
  },
  {
    slug: "cyp-interactions",
    title: "CYP450 et interactions : ce que le checker sait (et pas)",
    dek: "3A4, 2D6, aromatase — graphe NeuroVault vs réalité clinicopharmacologique.",
    minutes: 12,
    tags: ["CYP", "interactions", "PK"],
    topic: "adjunct",
    relatedSlugs: [
      "anastrozole",
      "telmisartan",
      "modafinil",
      "testosterone",
      "finasteride-topical",
    ],
    sections: [
      {
        heading: "Rappel : substrat vs inhibiteur vs inducteur",
        body: "CYP3A4 metabolise une moitié des médicaments — telmisartan, statines, beaucoup d’AIs et stéroïdes partiellement. 2D6 : tamoxifène → endoxifène (génétique PM importante). Inhibiteur fort (kétoconazole, ritonavir) monte les niveaux du substrat. Inducteur (rifampicine, millepertuis) les baisse. La testostérone est surtout voie non CYP dominante pour l’effet androgène ; les interactions cliniques passent souvent par adjuvants (AI, sartan, PDE5, stims).",
      },
      {
        heading: "Aromatase (CYP19) ≠ CYP3A4",
        body: "Anastrozole, exemestane, letrozole : cibles aromatase — ne pas confondre avec « bloque le foie 3A4 » même si panels interaction les listent parfois adjacent. Finastéride topique : systémique faible vs oral ; interactions 5α-reductase vs CYP — checker peut sur-signaler si données manquent. Modafinil : induction 3A4 modérée avec usage chronique — théorique pour contraceptifs oraux ou substrats étroits.",
      },
      {
        heading: "Ce que NeuroVault peut afficher",
        body: "Paires documentées (literature, labels) : risque théorique ou cas. Absence de lien : pas de preuve d’innocuité, preuve d’absence dans le corpus. Dose et voie comptent : finasteride topique vs 5 mg oral ≠ même exposition. Polythérapie bodybuilding (AI + sartan + tadalafil + stim) multiplie les coins sombres — le graphe montre des arêtes connues, pas l’explosion combinatoire de 6 off-labels.",
      },
      {
        heading: "Usage intelligent du checker",
        body: "Cherche les interactions à conséquence (QT, bleeding, hepatotox, hypotension). Génétique 2D6 pour tamoxifène si gynéo sérieux — un test pharmacogénétique vaut plus qu’un thread. Ne stoppe pas un médicament vital parce qu’une fiche dit « caution 3A4 » sans contexte. En cas de doute réel : pharmacien / médecin avec liste complète (y compris peptides et « research »). NV reste outil éducatif : il agrège, il ne simule pas ta concentration plasmatique.",
      },
    ],
  },
];
