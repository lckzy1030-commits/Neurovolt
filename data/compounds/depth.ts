import type {
  Anecdote,
  BrainRegionLink,
  Compound,
  LabMarker,
  ReportedEffect,
  StackSuggestion,
} from "@/lib/types";
import { ESTER_VOICE } from "./ester-voice";

const SKETCH_SIGNAL = "Voir fiche — structure de corpus, pas un protocole.";
const SKETCH_META = "Hépatique et/ou rénal selon la molécule. Labs > folklore.";
const SKETCH_SIDE = "Voir classe et SmPC.";

function thinProse(c: Compound) {
  const detail = c.mechanismDetail?.trim() ?? "";
  return (
    detail.length < 220 ||
    detail === c.summary.trim() ||
    detail === c.mechanism.trim() ||
    c.signaling === SKETCH_SIGNAL
  );
}

function oral17(c: Compound) {
  return (
    c.routes.some((r) => /oral/i.test(r)) &&
    (c.tags.some((t) => /17aa|methyl|oral/i.test(t)) ||
      /methyl|17|oral|turina|anadrol|oxymeth|stanoz|fluoxy|furaza|epistane|halotestin|anavar|winstrol/i.test(
        `${c.slug} ${c.name} ${c.tags.join(" ")}`,
      ))
  );
}

function klassOf(c: Compound) {
  return c.klass ?? c.category;
}

function essay(c: Compound): string {
  const n = c.name;
  const hl = c.halfLife;
  const routes = c.routes.join(", ");
  const k = klassOf(c);
  const oral = c.routes.some((r) => /oral/i.test(r));
  const ester = c.tags.includes("ester") || /propionate|enanthate|cypionate|decanoate|undecano|acetate|hex|suspension|sustanon|phenyl|isocaproate/i.test(c.slug);

  const angles: Record<string, string> = {
    "testo-deriv": ester
      ? `${n} n’est pas une autre hormone : c’est de la testostérone dont on a changé la chaîne ester. L’AR, l’aromatase et la 5α-réductase restent le script de classe. Ce qui change, c’est la dent de scie — pics E2, sites, nombre de piqûres. Demi-vie notée : ${hl}. Voies : ${routes}. Lire la fiche « testostérone (classe) » pour le tableau clinique (Htc, TA, HPTA) ; celle-ci ne sert qu’à ne pas confondre un prop et un Nebido.`
      : `${n} est le ligand-mère. Aromatisation, DHT tissulaire, suppression, hématocrite. Cinétique = ester, pas une personnalité. ${hl}.`,
    "dht-deriv": `${n} est un DHT-dérivé : peu ou pas d’aromatisation, plus de cuir chevelu / prostate / lipids selon la molécule, et souvent un oral 17-aa si la porte d’entrée est la gélule. On le stack « dry » à tort comme un anti-eau magique. Le dry, c’est l’absence d’E2 — et l’absence d’E2 a un coût articulaire / humeur. ${hl}. Voies : ${routes}.`,
    "19-nor": `${n} est un 19-nor. Progestagène, suppression franche, PRL parfois, libido et sommeil comme vrais endpoints. Ce n’est pas une testo « plus sèche ». Tren n’est pas nandrolone ; MENT n’est pas du tren. Demi-vie / ester : ${hl}. ${routes}. Cabergoline n’est pas un préventif aveugle.`,
    sarm: `${n} est un SARM. Sélectif ≠ HPTA intact, ≠ lipids intacts, ≠ foie intact parce que c’est oral. Le vault le range avec les androgènes pour le shutdown, pas pour la chimie stéroïdienne. TUDCA n’autorise pas un run. SERM en sortie = folklore de corridor, encore un médicament. ${hl}.`,
    androgen: `${n} parle à l’AR. Le détail (17-aa, ester, oraux, halo, cheque) change le dégât, pas le récepteur. Labs > folklore. ${hl}. ${routes}.`,
    pct: `${n} est un outil d’axe (SERM, AI, hCG, ou voisin). Ce n’est pas une testo, pas un nootrope, pas un « restart » en gélule. Thrombo, vision, E2 crash, fertilité : lire la classe, pas le titre du forum. ${hl}.`,
    protection: `${n} est un adjoint de dégât — foie, thiols, bile, enzymes. Ça ne transforme pas un 17-aa en vitamine. ${hl}.`,
    cardio: `${n} se lit sur la TA, la FC, le RAS, le NO — le bus de surveillance des androgènes et des cuts. Médicament. K+, créat, FC de repos. ${hl}.`,
    cognitive: `${n} est rangé cognitif. Mécanisme ≠ espresso. Atlas et ladder d’évidence avant le shop. ${hl}. ${routes}.`,
    metabolic: `${n} est métabolique (β2, thyroïde, PPAR, uncoupler, incrétine voisine). Cut ≠ nootrope. Cardio et glucose d’abord. ${hl}.`,
    hair: `${n} vise le follicule (DHT, croissance, anti-androgène local). Systémique possible même en topique. Grossesse autour des 5-ARI. ${hl}.`,
    skin: `${n} est un rétinoïde / kératolytique / peptide cosmétique. Photosensibilité, barrière, grossesse (isotrétinoïne). Pas un androgène. ${hl}.`,
    "skin-hair": `${n} touche peau et/ou cheveux. Séparer l’effet cosmétique de l’axe androgène. ${hl}.`,
    secretagogue: `${n} pousse GH/IGF ou un voisin d’axe, sans être de la rhGH. Faim, eau, glucose, PIP selon la porte. ${hl}.`,
    incretin: `${n} est une incrétine / satiété. Vidange, nausée, masse maigre à surveiller. Pas un SARM. ${hl}.`,
    healing: `${n} est un peptide de réparation dans le folklore et parfois la préclinique. Lots research, pas une AMM tendon. ${hl}.`,
    "peptide-performance": `${n} est un peptide de performance / recherche. Qualité de lot = le vrai risque n°1. ${hl}.`,
    research: `${n} est investigational. Le vault le nomme pour que le ladder d’évidence soit visible, pas pour un shop protocol. ${hl}.`,
  };

  const body = angles[k] ?? `${n} : ${c.mechanism} Cinétique : ${hl}. Voies : ${routes}. Fiche éducative NeuroVault — pas un cycle.`;
  const liver = oral && (k === "sarm" || k === "dht-deriv" || oral17(c))
    ? " Oral 17-aa ou SARM : enzymes, TUDCA/NAC si le bilan le dit, jamais comme permis."
    : "";
  return `${c.summary.trim()} ${body}${liver} Pas un conseil médical.`;
}

function signalingOf(c: Compound): string {
  const k = klassOf(c);
  const map: Record<string, string> = {
    "testo-deriv": "AR → transcription. E2 via CYP19. DHT via 5α-réductase tissulaire. L’ester n’entre pas dans le noyau.",
    "dht-deriv": "AR (souvent haute affinité). Peu d’E2. Lipids / scalp / oraux 17-aa selon molécule.",
    "19-nor": "AR + activité progestagène. PRL / libido / sommeil comme lectures cliniques, pas comme folklore obligatoire.",
    sarm: "Modulateur AR non stéroïdien. Sélectivité tissu ≠ absence d’axe.",
    pct: "SERM : ER tissu-dépendant. AI : aromatase. hCG : LHCGR Leydig. Ne pas les confondre.",
    cardio: "AT1 / β / MR / NO selon la molécule. Surveillance, pas un pump cognitif.",
    protection: "Bile, GSH, membranes, enzymes. Support, pas un antidote de cycle.",
    cognitive: "Voir récepteurs de fiche. Plasticité ≠ éveil.",
    metabolic: "β2 / TRβ / PPAR / uncoupling selon ligand.",
    hair: "5-AR ou AR folliculaire ou croissance (minox). Trois axes, trois fiches.",
    skin: "RAR/RXR ou kératinocytes. Photosensibilité.",
    secretagogue: "GHRH-R / GHSR / GHR. IGF-1 en aval hépatique.",
    healing: "NO / VEGF / actine folklore selon peptide. Préclinique d’abord.",
  };
  return map[k] ?? c.signaling;
}

function metabolismOf(c: Compound): string {
  if (c.metabolism && c.metabolism !== SKETCH_META && c.metabolism.length > 40) return c.metabolism;
  if (c.routes.some((r) => /oral/i.test(r))) {
    return "Premier passage hépatique probable. 17-aa / SARM oraux : regarder les enzymes, pas le TUDCA du vendor. Rénale ensuite selon molécule.";
  }
  if (c.routes.some((r) => /IM|SC|inject/i.test(r))) {
    return "Dépôt huileux ou aqueux → hydrolyse d’ester si présente → ligand libre. Clairance hépatique / rénale du ligand, pas de l’huile.";
  }
  if (c.routes.some((r) => /topi/i.test(r))) {
    return "Cutané + fuite systémique possible (rétinoïdes, 5-ARI topo, minox). Le véhicule est une partie de la PK.";
  }
  return "Hépatique et/ou rénal. Labs > folklore.";
}

function effectsOf(c: Compound): ReportedEffect[] {
  if (c.effects.length >= 2) return c.effects;
  const k = klassOf(c);
  const extra: ReportedEffect[] = [...c.effects];
  const push = (name: string, evidence: ReportedEffect["evidence"], note: string) => {
    if (!extra.some((e) => e.name === name)) extra.push({ name, evidence, note });
  };
  if (k === "testo-deriv") {
    push("Androgénie / TRT ou logs", c.evidenceOverall, "Classe testo. Ester = cinétique.");
    push("Aromatisation", 4, "E2 : rétention, gynéco, humeur — labs, pas un AI aveugle.");
    push("Hématocrite", 4, "Viscosité. Cadre médical si ça monte.");
  } else if (k === "dht-deriv") {
    push("Androgénie « sèche »", 3, "Peu d’E2. Articulations / humeur possibles.");
    push("Scalp / lipids", 3, "DHT-like. Pas un détail cosmétique.");
  } else if (k === "19-nor") {
    push("Anabolisme / suppression", 3, "HPTA souvent à plat.");
    push("Sommeil / PRL / libido", 2, "Endpoints 19-nor, variables.");
  } else if (k === "sarm") {
    push("Masse / force (logs)", 2, "Investigational + forums.");
    push("Shutdown / lipids", 3, "Le vrai coût « sélectif ».");
  } else if (k === "pct") {
    push("Axe (LH/FSH ou E2)", 4, "Médicament. Indication ≠ cycle.");
  } else if (k === "cardio") {
    push("TA / FC / RAS", 5, "SmPC. Adjoint AAS, pas un nootrope.");
  } else if (k === "protection") {
    push("Support organe", 3, "Complément ou médicament selon fiche.");
  } else if (k === "hair") {
    push("AGA / follicule", 3, "Voir origin label vs hors AMM.");
  } else if (k === "skin" || k === "skin-hair") {
    push("Peau (rétinoïde / barrière)", 4, "Photosensibilité fréquente.");
  } else if (k === "metabolic") {
    push("Dépense / appétit / thyroïde", 3, "Cardio et labs d’abord.");
  } else if (k === "secretagogue") {
    push("GH / IGF-1", 3, "Pulse ≠ rhGH.");
  } else if (k === "cognitive") {
    push("Cognition (hétérogène)", 2, "Ladder d’évidence sur la fiche.");
  } else {
    push("Effet de classe", c.evidenceOverall, c.summary.slice(0, 140));
  }
  return extra.slice(0, 5);
}

function regionsOf(c: Compound): BrainRegionLink[] {
  if (c.brainRegions.length >= 2) return c.brainRegions;
  const k = klassOf(c);
  const gaba = c.systems.includes("gaba") || /baclofen|pregabalin|brivaracetam|trazodone|phenibut/i.test(c.slug);
  const stim = c.category === "stimulant" || c.systems.includes("adenosine") || c.systems.includes("dopamine");
  const out: BrainRegionLink[] = [...c.brainRegions];
  const add = (regionId: string, effect: string, why: string) => {
    if (!out.some((r) => r.regionId === regionId)) out.push({ regionId, effect, why });
  };
  if (k === "testo-deriv" || k === "dht-deriv" || k === "19-nor" || k === "sarm" || k === "androgen" || k === "pct") {
    add("hypothalamus", "GnRH / HPTA", `${c.name} : l’axe se lit ici avant le biceps.`);
    add("pituitary", "LH/FSH / PRL selon classe", "Hypophyse = labs, pas un feeling.");
  }
  if (k === "19-nor") {
    add("pfc", "Sommeil / humeur (logs)", "19-nor : le cortex sent le run avant le miroir.");
    add("amygdala", "Bruit émotionnel", "Tren/dec a un dossier amygdale dans les logs.");
  }
  if (k === "cognitive" || c.category === "nootropic" || c.category === "racetam-adjacent") {
    add("pfc", "Attention / clarté", "Pin nootrope par défaut, à vérifier sur la fiche.");
    add("hippocampus", "Encodage", "Là où les claims mnésiques atterrissent.");
  }
  if (stim) {
    add("pfc", "Éveil", `${c.name} : éveil cortical.`);
    add("vta", "DA mésolimbique", "VTA si la molécule touche la DA.");
    add("striatum", "Drive / A2A ou DA", "Striatum = motivation / tremor selon ligand.");
  }
  if (gaba) {
    add("amygdala", "Bruit / anxiolyse", "GABA : l’amygdale avant le deadline.");
    add("cerebellum", "Tonus / coordination", `${c.name} pinne le cervelet — région trop vide dans le vault.`);
    add("pfc", "Sédation / contrôle", "Le PFC s’éteint plus qu’il ne s’allume.");
  }
  if (k === "secretagogue" || c.systems.includes("gh")) {
    add("hypothalamus", "Ghréline / GHRH", "Axe GH.");
    add("pituitary", "Pulse GH", "Hypophyse.");
  }
  if (k === "cardio") {
    add("hypothalamus", "Autonome / TA", "Cardio adjoint : le SNC autonome, pas un nootrope.");
  }
  if (k === "metabolic") {
    add("hypothalamus", "Appétit / thyroïde / β2", "Cut = hypothalamus avant le miroir.");
  }
  if (out.length === 0) {
    add("hypothalamus", "Lecture d’axe", `${c.name} n’avait pas de pin — hypothalamus comme bus par défaut.`);
  }
  return out;
}

function anecdotesOf(c: Compound): Anecdote[] {
  if (c.anecdotes.length) return c.anecdotes;
  const k = klassOf(c);
  const title = `${c.name} — ce que les logs répètent`;
  const byK: Record<string, string> = {
    "testo-deriv": "Les gens discuttent l’huile et le jour d’injection plus que l’E2. Le vault inverse : cinétique d’abord, puis le même tableau Htc/TA/HPTA que la classe.",
    "dht-deriv": "« Dry » vendu comme un confort. Souvent des articulations plus bruyantes et un HDL plus triste. Le miroir n’est pas un bilan.",
    "19-nor": "Le premier signal n’est pas la force, c’est le sommeil ou la libido. Ceux qui « se sentent bien » J3 et ignorent la PRL apprennent plus tard.",
    sarm: "Sélectif jusqu’au labo. LH basse, HDL bas, parfois ALAT. Le TUDCA dans le panier n’était pas un protocole, c’était un espoir.",
    pct: "Le SERM n’est pas une testo. Vision, humeur, thrombo : les sides de médicament arrivent chez des gens qui voulaient « juste un restart ».",
    cardio: "On l’ajoute quand le poignet ou le pouls parlent. C’est déjà tard. Médicament, K+, pas un stack pump.",
    protection: "Avalé en préventif aveugle sur un méthyl. Ça rassure. Ça ne change pas l’histologie.",
    hair: "Shed précoce pris pour un échec. Ou un side sexuel pris pour « dans la tête ». Les deux méritent un clinicien, pas un forum.",
    skin: "Purge, photosensibilité, « j’ai tout mélangé ». Un rétinoïde à la fois.",
    metabolic: "Le cut sent la molécule avant la ceinture : tremblements, faim, pouls. Cardarine n’est pas de la T3, la T3 n’est pas du clen.",
    secretagogue: "Faim ou eau J1, IGF plus tard. Ceux qui voulaient un cut découvrent le frigo.",
    cognitive: "J1 magique ou rien. Les deux logs existent. La dose historique et le sleep debt expliquent plus que le vendor.",
    healing: "Le tendon « réparé » en 11 jours. Ou rien. Lots, attente, et le reste du programme (charge, sommeil) font le vrai travail.",
  };
  return [{ title, body: byK[k] ?? `${c.name} : les logs oscillent entre magie J1 et placebo J14. La fiche sert à cadrer la classe, pas à départager une anecdote.` }];
}

function interactionsOf(c: Compound): string[] {
  if (c.interactions.length >= 3) return c.interactions;
  const k = klassOf(c);
  const base = [...c.interactions];
  const add = (s: string) => {
    if (!base.includes(s)) base.push(s);
  };
  if (k === "testo-deriv") {
    add("AI (anastrozole / exémestane) — si E2 réel, pas en aveugle");
    add("SERM (tamoxifène) — gynéco / PCT, médicament");
    add("hCG — Leydig on-cycle, médicament");
    add("Telmisartan / nébivolol — TA / FC");
  } else if (k === "dht-deriv") {
    add("Testostérone (base fréquente des logs « dry »)");
    add("TUDCA / NAC si oral 17-aa");
    add("Finastéride — DHT déjà bas, conversation différente");
  } else if (k === "19-nor") {
    add("Cabergoline — PRL si labs, pas en préventif");
    add("Testostérone — base fréquente");
    add("Autre 19-nor — shutdown et PRL additifs");
  } else if (k === "sarm") {
    add("Autre SARM — deux shutdowns");
    add("TUDCA / NAC — enzymes, pas un permis");
    add("Enclomiphène / tamoxifène — PCT de corridor");
  } else if (k === "pct") {
    add("Autre SERM ou autre AI — redondance / crash E2");
    add("Testostérone — clinique TRT, extra-clinique cycle");
  } else if (k === "cardio") {
    add("Autre antihypertenseur — hypotension");
    add("AAS — c’est pour ça que la fiche existe");
  } else if (k === "protection") {
    add("17-aa oraux — support, pas un bouclier");
    add("Paracétamol (NAC) — le vrai dossier clinique");
  } else if (k === "hair") {
    add("Autre 5-ARI — redondant");
    add("Minoxidil — combo AGA");
  } else if (k === "cognitive" || c.category === "stimulant") {
    add("Autre stimulant / eugéroïque — éveil additif");
    add("Choline (alpha-GPC / citicoline) si racetam");
  } else if (k === "metabolic") {
    add("Autre cut (clen / T3 / DNP) — cardio empilé");
    add("Incrétine — appétit vs β2, axes différents");
  } else if (k === "secretagogue") {
    add("rhGH / autre sécrétagogue — même axe");
    add("Incrétines — faim vs satiété");
  }
  add("Checker de paires du vault — absence ≠ sécurité");
  return base;
}

function sidesOf(c: Compound): string[] {
  const sides = c.sideEffects.filter((s) => s !== SKETCH_SIDE);
  if (sides.length >= 3) return c.sideEffects;
  const k = klassOf(c);
  const extra = [
    ...(k === "testo-deriv" ? ["HPTA off", "E2 / rétention / gynéco", "Hématocrite", "TA"] : []),
    ...(k === "dht-deriv" ? ["Scalp", "Lipids", "Sécheresse articulaire", "Foie si 17-aa"] : []),
    ...(k === "19-nor" ? ["Suppression franche", "Sommeil", "Libido / PRL", "TA / sueurs selon molécule"] : []),
    ...(k === "sarm" ? ["Shutdown", "Lipids", "Foie possible", "Libido en fin de run"] : []),
    ...(k === "pct" ? ["Thrombo (SERM)", "Vision (clomid-like)", "Crash E2 (AI)", "Humeur"] : []),
    ...(k === "cardio" ? ["Hypotension", "Bradycardie", "K+ / créat selon molécule"] : []),
    ...(k === "cognitive" ? ["Céphalée", "Insomnie", "Anxiété", "GI"] : []),
    ...(k === "hair" ? ["Sides sexuels (5-ARI)", "Shed précoce", "Irritation véhicule"] : []),
    ...(k === "skin" ? ["Irritation", "Photosensibilité", "Purge"] : []),
    ...(k === "metabolic" ? ["TA / FC", "Tremor", "Insomnie", "Glucose selon molécule"] : []),
    ...(k === "secretagogue" ? ["Faim", "Eau", "Glucose", "Fourmillements"] : []),
    ...(k === "protection" ? ["GI", "Interactions selon molécule"] : []),
  ];
  return Array.from(new Set([...sides, ...extra])).slice(0, 8);
}

function precautionsOf(c: Compound): string[] {
  const p = c.precautions.filter((x) => x !== "Pas un conseil médical." && x !== "Surveillance clinique si médicament.");
  const extra = [
    "Éducatif uniquement — pas une posologie.",
    "Labs et clinicien si médicament ou androgène.",
  ];
  if (oral17(c) || klassOf(c) === "sarm") extra.push("Enzymes hépatiques si oral.");
  if (klassOf(c) === "19-nor" || klassOf(c) === "testo-deriv") extra.push("Htc, TA, E2 ou PRL selon classe.");
  return Array.from(new Set([...p, ...extra]));
}

function stacksOf(c: Compound): StackSuggestion[] {
  if (c.stacks.length >= 2) return c.stacks;
  const k = klassOf(c);
  const extra: StackSuggestion[] = [...c.stacks];
  const add = (withSlug: string, withName: string, why: string) => {
    if (withSlug === c.slug) return;
    if (!extra.some((s) => s.withSlug === withSlug)) extra.push({ withSlug, withName, why });
  };
  if (k === "testo-deriv") {
    add("testosterone", "Testostérone (classe)", "Même ligand. L’ester est de la PK.");
    add("telmisartan", "Telmisartan", "TA / RAS.");
    add("anastrozole", "Anastrozole", "Si E2 réel.");
  } else if (k === "dht-deriv" || k === "19-nor" || k === "sarm") {
    add("tudca", "TUDCA", "Enzymes orales / 17-aa — pas un permis.");
    add("nac", "NAC", "Thiol. Complément.");
    add("enclomiphene", "Enclomiphène", "PCT de corridor.");
  } else if (k === "pct") {
    add("testosterone", "Testostérone", "L’axe que le SERM / AI / hCG prétend servir.");
  } else if (k === "cognitive") {
    add("alpha-gpc", "Alpha-GPC", "Choline de corridor.");
    add("nac", "NAC", "Floor, pas un sparkle.");
  } else if (k === "hair") {
    add("minoxidil", "Minoxidil", "Pousse vs DHT.");
  }
  add("testosterone", "Testostérone", "Référence d’androgène du vault.") ;
  return extra.filter((s) => s.withSlug !== c.slug).slice(0, 5);
}

function onsetOf(c: Compound) {
  if (c.onset && c.onset !== "Variable") return c.onset;
  if (klassOf(c) === "testo-deriv" && c.tags.includes("ester")) return `Cinétique d’ester : ${c.halfLife}. Effet clinique androgène : jours à semaines.`;
  if (c.category === "stimulant") return "30–120 min selon ligand et jeûne.";
  if (klassOf(c) === "hair") return "Mois pour un verdict capillaire. Sides : plus tôt.";
  return c.onset;
}

function varianceOf(c: Compound) {
  if (c.individualVariance && c.individualVariance !== "Élevée.") return c.individualVariance;
  return `Élevée. Classe ${klassOf(c)}, voies ${c.routes.join("/")}, cinétique ${c.halfLife}.`;
}

function sourcesOf(c: Compound) {
  const src = c.sources.filter((s) => !/structure de corpus|Classification éducative/i.test(s.title));
  if (src.length) return c.sources;
  return [
    { title: `Fiche ${c.name} — corpus éducatif NeuroVault (classe ${klassOf(c)}). Pas une AMM, pas un cycle.` },
    { title: "SmPC / essais de classe quand le statut est clinique ; logs quand investigational." },
  ];
}

function bioOf(c: Compound) {
  if (c.bioavailability.length && c.bioavailability[0].note !== "Fiche de classification.") return c.bioavailability;
  return c.routes.map((route) => ({
    route,
    estimate: "Voir classe / SmPC",
    note: `${c.name} : ${c.halfLife}`,
  }));
}

function labsOf(c: Compound): LabMarker[] {
  if (c.labs && c.labs.length >= 2) return c.labs;
  const k = klassOf(c);
  const byK: Record<string, LabMarker[]> = {
    "testo-deriv": [
      { marker: "Hématocrite / Hb", why: "Viscosité. Le biceps n’annonce pas un 54 %.", when: "baseline, S6, S12" },
      { marker: "E2", why: "Rétention, gynéco, humeur. AI aveugle = crash.", when: "si sides, pas en rituel" },
      { marker: "TA", why: "RAS androgène. Telmisartan est un médicament, pas un pump.", when: "chaque visite / domicile" },
      { marker: "LH / FSH", why: "HPTA off. Le SERM ne se lit pas au feeling.", when: "avant PCT, pas pendant le blast" },
    ],
    "19-nor": [
      { marker: "Prolactine", why: "Libido / lactation folklore. Labs avant caber.", when: "si sides, S4–S8" },
      { marker: "Lipides", why: "HDL souvent triste. Le 19-nor n’est pas du dry innocent.", when: "baseline + mi-run" },
      { marker: "Hématocrite", why: "Même bus que la testo, souvent plus tard.", when: "S6+" },
      { marker: "Sommeil / FC repos", why: "Le premier signal tren/dec n’est pas le miroir.", when: "chaque semaine" },
    ],
    "dht-deriv": [
      { marker: "Lipides (HDL/LDL)", why: "DHT-dérivé = lipids avant le dry look.", when: "baseline + mi-run" },
      { marker: "PSA / DRE si âge", why: "Prostate. Pas un forum.", when: "cadre médical" },
      { marker: "ALAT / ASAT / GGT", why: "Si oral 17-aa. TUDCA ne remplace pas le tube.", when: "S3–S6 si oral" },
    ],
    sarm: [
      { marker: "LH / testo totale", why: "Sélectif ≠ axe intact.", when: "fin de run / avant SERM folklore" },
      { marker: "Lipides", why: "HDL. Le premier labo qui ment aux logs « clean ».", when: "S4" },
      { marker: "ALAT / ASAT", why: "Oral. Pas parce que « ce n’est pas un stéroïde ».", when: "S3–S6" },
    ],
    pct: [
      { marker: "E2", why: "AI : crash. SERM : E2 parfois trompeur.", when: "pendant le titrage" },
      { marker: "LH / FSH / testo", why: "C’est le job du SERM / hCG. Le feeling ment.", when: "S3–S6 de PCT" },
      { marker: "Hémostase si SERM", why: "Thrombo. Médicament, pas un restart en gélule.", when: "facteurs de risque" },
    ],
    cardio: [
      { marker: "TA / FC", why: "C’est le endpoint.", when: "domicile, série" },
      { marker: "K+ / créatinine", why: "Selon molécule (MR, RAS).", when: "S2–S4" },
    ],
    protection: [
      { marker: "ALAT / ASAT / GGT / bili", why: "Le thiol se juge au foie, pas au panier vendor.", when: "pendant l’oral" },
    ],
    metabolic: [
      { marker: "Glucose / HbA1c", why: "β2, T3, incrétine, uncoupler : trois dossiers sucre.", when: "selon ligand" },
      { marker: "TSH / T3 / T4", why: "Si thyroïde. T3 n’est pas du clen.", when: "cadre médical" },
      { marker: "FC repos", why: "Cut = cardio d’abord.", when: "quotidien" },
    ],
    secretagogue: [
      { marker: "IGF-1", why: "Aval GH/GHRH. Pas un feeling de pump.", when: "S4–S8" },
      { marker: "Glucose / jeûne", why: "GH antagonise l’insuline.", when: "si faim / soif" },
    ],
    incretin: [
      { marker: "Glucose / HbA1c", why: "Le job clinique.", when: "suivi" },
      { marker: "Masse maigre / force", why: "Satiété ≠ recomposition automatique.", when: "mensuel" },
    ],
    hair: [
      { marker: "PSA si 5-ARI et âge", why: "DHT systémique même en topo parfois.", when: "cadre médical" },
    ],
    cognitive: [
      { marker: "Sommeil (logs)", why: "Le premier labo d’un nootrope, c’est la nuit.", when: "chaque run" },
    ],
  };
  const extra = byK[k] ?? [{ marker: "Clinique selon statut", why: `${c.name} : labs > folklore.`, when: "si médicament" }];
  return extra;
}

export function deepen(c: Compound): Compound {
  const voice = ESTER_VOICE[c.slug];
  const needs = thinProse(c) || c.effects.length < 2 || c.brainRegions.length < 1 || c.anecdotes.length < 1 || c.interactions.length < 2;
  const base: Compound =
    !needs && c.mechanismDetail.length >= 220
      ? {
          ...c,
          brainRegions: regionsOf(c),
          interactions: interactionsOf(c),
        }
      : {
          ...c,
          mechanismDetail: thinProse(c) ? essay(c) : c.mechanismDetail,
          signaling: c.signaling === SKETCH_SIGNAL || c.signaling.length < 24 ? signalingOf(c) : c.signaling,
          metabolism: metabolismOf(c),
          bioavailability: bioOf(c),
          effects: effectsOf(c),
          anecdotes: anecdotesOf(c),
          brainRegions: regionsOf(c),
          interactions: interactionsOf(c),
          sideEffects: sidesOf(c),
          precautions: precautionsOf(c),
          stacks: stacksOf(c),
          onset: onsetOf(c),
          individualVariance: varianceOf(c),
          sources: sourcesOf(c),
        };
  return {
    ...base,
    mechanismDetail: voice ?? base.mechanismDetail,
    labs: labsOf(base),
  };
}
