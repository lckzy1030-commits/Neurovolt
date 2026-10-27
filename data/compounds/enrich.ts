import type {
  Anecdote,
  Compound,
  DoseOrigin,
  DoseProtocol,
  ProtocolLevel,
  ReportedEffect,
  SourceRef,
} from "@/lib/types";

function d(
  origin: DoseOrigin,
  level: ProtocolLevel,
  context: string,
  range: string,
  frequency: string,
  notes: string,
): DoseProtocol {
  return { origin, level, context, range, frequency, notes };
}

export interface CompoundEnrichment {
  protocols?: DoseProtocol[];
  sources?: SourceRef[];
  effects?: ReportedEffect[];
  anecdotes?: Anecdote[];
}

const disclaimer =
  "Éducatif uniquement. Ne pas utiliser comme posologie. Titration clinique / labs.";

export const ENRICH: Record<string, CompoundEnrichment> = {
  tamoxifen: {
    protocols: [
      d("label", "beginner", "AMM sein / ATLAS", "20 mg", "1× / j", "SmPC. Thrombo, vision, endomètre. " + disclaimer),
      d("user", "advanced", "PCT / gynéco (logs)", "10–40 mg", "1× / j, 2–6 sem", "Hors AMM. Durée courte vs cancer. " + disclaimer),
    ],
    sources: [
      { title: "ATLAS / aTTom — tamoxifène adjuvant 20 mg", year: 2013 },
      { title: "SmPC Nolvadex" },
    ],
    effects: [
      { name: "Anti-E2 sein / gynéco", evidence: 4, note: "Clinique sein ; logs gynéco AAS." },
      { name: "LH/FSH (PCT)", evidence: 3, note: "SERM, pas une testo." },
    ],
  },
  clomiphene: {
    protocols: [
      d("label", "beginner", "Fertilité (ovulation)", "50 mg", "× 5 j / cycle", "SmPC Clomid. " + disclaimer),
      d("user", "advanced", "PCT logs", "25–50 mg", "1× / j, 3–4 sem", "Vision, humeur, mix d’isomères. " + disclaimer),
    ],
    sources: [{ title: "SmPC clomifène citrate" }],
    effects: [{ name: "LH/FSH / fertilité", evidence: 5, note: "AMM. PCT = extra-clinique." }],
  },
  enclomiphene: {
    protocols: [
      d("study", "intermediate", "Essais hypogonadisme (Repros)", "12,5–25 mg", "1× / j", "Androxal : SERM trans. Pas d’AMM large. " + disclaimer),
      d("user", "advanced", "PCT / TRT alternatif (logs)", "12,5–25 mg", "1× / j", "Toujours un SERM. " + disclaimer),
    ],
    sources: [{ title: "Wiehle et al. — enclomiphène vs testo (hypogonadisme)", year: 2014 }],
  },
  exemestane: {
    protocols: [
      d("label", "beginner", "AMM sein", "25 mg", "1× / j", "Aromasin. " + disclaimer),
      d("user", "advanced", "AAS / E2", "6,25–12,5 mg", "EOD, titré E2", "Crash E2, lipids, articulations. " + disclaimer),
    ],
    sources: [{ title: "SmPC Aromasin (exémestane 25 mg)" }],
  },
  anastrozole: {
    protocols: [
      d("label", "beginner", "AMM sein", "1 mg", "1× / j", "Arimidex. " + disclaimer),
      d("user", "advanced", "AAS", "0,25–0,5 mg", "EOD", "Surdosage communautaire classique. " + disclaimer),
    ],
    sources: [{ title: "SmPC Arimidex" }],
  },
  letrozole: {
    protocols: [
      d("label", "beginner", "AMM sein", "2,5 mg", "1× / j", "Femara. E2 plancher. " + disclaimer),
      d("study", "intermediate", "Fertilité off-label", "2,5–5 mg", "J3–J7 de cycle (protocoles)", "Vs clomid dans certains essais. " + disclaimer),
      d("user", "advanced", "AAS", "0,625–1,25 mg", "EOD ou 2× / sem", "Très facile de crasher. " + disclaimer),
    ],
    sources: [{ title: "SmPC Femara" }, { title: "Essais letrozole vs clomifène (induction ovulation)" }],
  },
  raloxifene: {
    protocols: [
      d("label", "beginner", "Os / sein (Evista)", "60 mg", "1× / j", "Thrombo de classe. " + disclaimer),
      d("user", "advanced", "Gynéco logs", "60–120 mg", "1× / j", "Pitch « moins clomid-brain ». " + disclaimer),
    ],
    sources: [{ title: "SmPC Evista (raloxifène 60 mg)" }],
  },
  hcg: {
    protocols: [
      d("label", "beginner", "Fertilité / ovulation", "5000–10 000 UI", "Trigger unique", "Pregnyl. " + disclaimer),
      d("study", "intermediate", "Andrologie / hypogonadisme", "500–2500 UI", "2–3× / sem", "Leydig, fertilité masculine. " + disclaimer),
      d("user", "advanced", "On-cycle AAS", "250–500 UI", "EOD ou 2× / sem", "Testicules « on ». Médicament. " + disclaimer),
    ],
    sources: [{ title: "SmPC gonadotrophine chorionique" }],
  },
  cabergoline: {
    protocols: [
      d("label", "beginner", "Hyperprolactinémie", "0,25–1 mg", "1–2× / sem", "Dostinex. Valves à dose Parkinson. " + disclaimer),
      d("user", "advanced", "19-nor / PRL logs", "0,25 mg", "1–2× / sem", "Pas en aveugle. " + disclaimer),
    ],
    sources: [{ title: "SmPC Dostinex" }, { title: "Valvulopathie agonistes D2 (ergoliniques)" }],
  },
  tudca: {
    protocols: [
      d("study", "intermediate", "Cholestase / foie (essais)", "500–1750 mg", "split / j", "Acide biliaire. " + disclaimer),
      d("user", "advanced", "Support 17-aa", "250–500 mg", "1–2× / j", "N’autorise pas un méthyl. " + disclaimer),
    ],
    sources: [{ title: "Essais TUDCA cholestase / insulinosensibilité" }],
  },
  nac: {
    protocols: [
      d("label", "beginner", "Mucolyse / paracétamol (contexte)", "600 mg", "1–2× / j (mucolyse)", "Aussi antidote IV hospitalier. " + disclaimer),
      d("study", "intermediate", "Complément / craving", "1200–2700 mg", "split", "Essais hétérogènes. " + disclaimer),
      d("user", "advanced", "Duo foie 17-aa", "1200–1800 mg", "split", "Complément. " + disclaimer),
    ],
    sources: [{ title: "SmPC NAC ; revues N-acétylcystéine" }],
  },
  clenbuterol: {
    protocols: [
      d("label", "beginner", "Respiratoire (selon pays)", "20–40 µg", "1× / j", "Pas d’AMM US orale. " + disclaimer),
      d("user", "advanced", "Cut logs", "20–80 µg", "1× / j, 2 sem on / off folklore", "FC, crampes, downregulation. " + disclaimer),
    ],
    sources: [{ title: "Labels Spiropent / clenbutérol (pays)" }],
    effects: [{ name: "Bronchodilatation / thermogenèse", evidence: 3, note: "β2. Cardio = le coût." }],
  },
  albuterol: {
    protocols: [
      d("label", "beginner", "Asthme inhalé", "90–180 µg", "à la demande", "Ventolin. " + disclaimer),
      d("label", "intermediate", "Oral (selon pays)", "2–4 mg", "3–4× / j", "Tremblement. " + disclaimer),
    ],
    sources: [{ title: "SmPC salbutamol / albutérol" }],
  },
  liothyronine: {
    protocols: [
      d("label", "beginner", "Hypothyroïdie (titré)", "25–75 µg", "1× / j ou split", "Cytomel. TSH / T3. " + disclaimer),
      d("user", "advanced", "Cut AAS logs", "25–50 µg", "1× / j", "Catabolisme, os, cœur. " + disclaimer),
    ],
    sources: [{ title: "SmPC liothyronine" }],
  },
  levothyroxine: {
    protocols: [
      d("label", "beginner", "Remplacement T4", "50–150 µg", "1× / j à jeun", "TSH. Pas un cut. " + disclaimer),
    ],
    sources: [{ title: "SmPC lévothyroxine" }],
  },
  cardarine: {
    protocols: [
      d("user", "advanced", "Logs endurance", "10–20 mg", "1× / j", "Research. Signal tumoral animal. " + disclaimer),
    ],
    sources: [{ title: "Agonistes PPAR-δ — toxicologie animale (GW501516)" }],
    anecdotes: [
      {
        title: "Le cardio in a pill",
        body: "Les logs parlent de RPE qui baisse. Les papiers parlent de tumeurs à dose chronique chez le rongeur. Le deuxième texte pèse plus.",
      },
    ],
  },
  trimetazidine: {
    protocols: [
      d("label", "beginner", "Angor (Vastarel / Metagard)", "35 mg", "2× / j", "WADA. Parkinsonisme long cours. " + disclaimer),
    ],
    sources: [{ title: "SmPC trimétazidine 35 mg LP" }],
  },
  pemafibrate: {
    protocols: [
      d("label", "beginner", "Dyslipidémie (Japon)", "0,1–0,2 mg", "2× / j", "Parmodia. " + disclaimer),
    ],
    sources: [{ title: "SmPC Parmodia (pémafibrate)" }],
  },
  pitavastatin: {
    protocols: [
      d("label", "beginner", "LDL", "1–4 mg", "1× / j", "Livalo. Myalgie de classe. " + disclaimer),
    ],
    sources: [{ title: "SmPC pitavastatine" }],
  },
  pentoxifylline: {
    protocols: [
      d("label", "beginner", "Claudication", "400 mg", "3× / j", "Trental. " + disclaimer),
      d("study", "intermediate", "NASH (essais)", "400 mg", "3× / j", "Signal hétérogène. " + disclaimer),
    ],
    sources: [{ title: "SmPC pentoxifylline ; essais NASH" }],
  },
  sildenafil: {
    protocols: [
      d("label", "beginner", "ED à la demande", "25–100 mg", "1×, 30–60 min avant", "Pas de nitrates. " + disclaimer),
      d("label", "intermediate", "HTAP", "20 mg", "3× / j", "Revatio. " + disclaimer),
      d("user", "advanced", "Pompe / daily logs", "25–50 mg", "1× / j", "Céphalée, reflux. " + disclaimer),
    ],
    sources: [{ title: "SmPC Viagra / Revatio" }],
  },
  tadalafil: {
    protocols: [
      d("label", "beginner", "Daily ED / BPH", "5 mg", "1× / j", "Cialis. " + disclaimer),
      d("label", "intermediate", "À la demande", "10–20 mg", "occasionnel", "Demi-vie longue. " + disclaimer),
    ],
    sources: [{ title: "SmPC Cialis" }],
  },
  naltrexone: {
    protocols: [
      d("label", "beginner", "AUD / opioïdes", "50 mg", "1× / j", "Revia. " + disclaimer),
      d("user", "advanced", "LDN folklore", "1,5–4,5 mg", "coucher", "Immuno / inflammation : hors AMM. " + disclaimer),
    ],
    sources: [{ title: "SmPC naltrexone 50 mg" }],
  },
  pyridostigmine: {
    protocols: [
      d("label", "beginner", "Myasthénie", "60 mg", "3–6× / j titré", "Mestinon. Cholinergique. " + disclaimer),
      d("user", "advanced", "Dump GH folklore", "30–60 mg", "pre-sécrétagogue", "Périphérique, pas un GHRH. " + disclaimer),
    ],
    sources: [{ title: "SmPC Mestinon" }],
  },
  brivaracetam: {
    protocols: [
      d("label", "beginner", "Épilepsie", "25–100 mg", "2× / j", "Briviact. Pas un racétam nootrope. " + disclaimer),
    ],
    sources: [{ title: "SmPC Briviact" }],
  },
  trazodone: {
    protocols: [
      d("study", "intermediate", "Insomnie off-label", "25–100 mg", "coucher", "Hangover, priapisme rare. " + disclaimer),
      d("label", "beginner", "Dépression", "150–400 mg", "split / soir", "SARI. " + disclaimer),
    ],
    sources: [{ title: "SmPC trazodone ; usages sommeil" }],
  },
  glutathione: {
    protocols: [
      d("study", "intermediate", "Oral (F% discutée)", "250–1000 mg", "1× / j", "NAC souvent plus pragmatique. " + disclaimer),
      d("user", "advanced", "IV / nébulisé folklore", "600–1200 mg IV", "cures", "Cadre clinique si IV. " + disclaimer),
    ],
    sources: [{ title: "Revues glutathion oral vs NAC" }],
  },
  propranolol: {
    protocols: [
      d("study", "intermediate", "Anxiété de performance", "10–40 mg", "60–90 min avant", "Essais tremblement / prise de parole. " + disclaimer),
      d("label", "beginner", "HTA / migraine (titré)", "40–160 mg", "split LP selon forme", "Non sélectif, asthme. " + disclaimer),
    ],
    sources: [
      { title: "SmPC propranolol" },
      { title: "β-bloquants situationnels — anxiété de performance" },
    ],
    effects: [{ name: "Tremblement / FC", evidence: 5, note: "Périphérique > anxiolyse centrale." }],
  },
  baclofen: {
    protocols: [
      d("label", "beginner", "Spasticité", "5–25 mg", "3× / j titré", "Lioresal. Sevrage = convulsions. " + disclaimer),
      d("study", "intermediate", "AUD (protocoles encadrés)", "30–80 mg+", "split, titration lente", "Haute dose = clinique. " + disclaimer),
    ],
    sources: [{ title: "SmPC baclofène" }, { title: "Essais baclofène AUD (haute dose)" }],
  },
  lactoferrin: {
    protocols: [
      d("study", "intermediate", "Complément (essais fer / immunité)", "100–300 mg", "1× / j", "Bovine vs saturation. " + disclaimer),
    ],
    sources: [{ title: "Revues lactoferrine orale" }],
  },
  forskolin: {
    protocols: [
      d("study", "intermediate", "Coleus standardisé", "25–50 mg forskoline", "1× / j", "Extraits 10–20 % : 250 mg gélule ≠ 250 mg forskoline. " + disclaimer),
    ],
    sources: [{ title: "Essais Coleus forskohlii / forskoline (hétérogènes)" }],
  },
  mirabegron: {
    protocols: [
      d("label", "beginner", "Vessie hyperactive", "25–50 mg", "1× / j", "Myrbetriq. HTA, 2D6. " + disclaimer),
      d("study", "intermediate", "BAT / dépense (recherche)", "50–200 mg", "1× / j (essais)", "Pas un clen. " + disclaimer),
    ],
    sources: [{ title: "SmPC mirabégron" }, { title: "Essais β3 / tissu adipeux brun" }],
  },
  amd3100: {
    protocols: [
      d("label", "beginner", "Mobilisation CD34 (Mozobil)", "0,24 mg/kg", "SC, protocole greffe + G-CSF", "AMM onco. " + disclaimer),
    ],
    sources: [{ title: "SmPC plérixafor (Mozobil) 0,24 mg/kg" }],
  },
  dnp: {
    protocols: [
      d(
        "study",
        "advanced",
        "Historique / intoxications — ne pas reproduire",
        "3–5 mg/kg (littérature ancienne)",
        "—",
        "Marge nulle. Hyperthermie, cataractes, décès. Interdit. Pas un protocole.",
      ),
    ],
    sources: [{ title: "Intoxications 2,4-dinitrophénol — séries de cas" }],
    anecdotes: [
      {
        title: "Le thermomètre avant le miroir",
        body: "Les logs qui « marchent » et les nécrologies partagent les mêmes mg. Il n’y a pas de sweet spot communautaire.",
      },
    ],
  },
  amiloride: {
    protocols: [
      d("label", "beginner", "HTA / combo thiazide", "5–10 mg", "1× / j", "ENaC. HyperK+. " + disclaimer),
    ],
    sources: [{ title: "SmPC amiloride" }],
  },
  finerenone: {
    protocols: [
      d("study", "intermediate", "CKD diabétique / IC", "10–20 mg", "1× / j", "FIDELIO-DKD. K+. " + disclaimer),
    ],
    sources: [{ title: "Bakris et al. — FIDELIO-DKD (finérénone)", year: 2020 }, { title: "SmPC Kerendia" }],
  },
  methyltrienolone: {
    protocols: [
      d("study", "advanced", "Ligand AR in vitro (R1881)", "nM (bench)", "—", "Pas une dose humaine. 17-aa. Foie. " + disclaimer),
      d("user", "advanced", "Logs — déconseillé", "µg oraux rapportés", "jours", "Hépatotoxicité de référence. Pas un tren light."),
    ],
    sources: [{ title: "Méthyltriénolone / R1881 — ligand de référence AR" }],
  },
  testosterone: {
    protocols: [
      d("label", "beginner", "TRT (tous esters, titré)", "50–100 mg / sem équivalent", "selon ester", "Cyp/E 1–2× sem ; prop EOD. " + disclaimer),
      d("user", "advanced", "Blast logs", "250–500 mg / sem", "split esters", "Hors AMM. Htc, E2, TA. " + disclaimer),
    ],
    sources: [{ title: "Guidelines hypogonadisme masculin / SmPC testo" }],
  },
  "testosterone-suspension": {
    protocols: [
      d("user", "advanced", "Logs no-ester", "25–100 mg", "1–2× / j IM", "Pics, douleur, E2 en dents de scie. " + disclaimer),
    ],
    sources: [{ title: "Testostérone aqueuse — PK courte" }],
  },
  "testosterone-propionate": {
    protocols: [
      d("label", "beginner", "TRT historique", "25–50 mg", "EOD", "SmPC anciens. " + disclaimer),
      d("user", "advanced", "Logs", "50–100 mg", "ED / EOD", "Sites douloureux. " + disclaimer),
    ],
    sources: [{ title: "Testostérone propionate — monographies" }],
  },
  "testosterone-phenylpropionate": {
    protocols: [
      d("label", "beginner", "Fraction Sustanon", "60 mg / 250 mg blend", "voir Sustanon", "Rare en solo. " + disclaimer),
    ],
  },
  "testosterone-isocaproate": {
    protocols: [
      d("label", "beginner", "Fraction Sustanon", "60 mg / 250 mg blend", "voir Sustanon", "Rare en solo. " + disclaimer),
    ],
  },
  "testosterone-enanthate": {
    protocols: [
      d("label", "beginner", "TRT", "50–100 mg / sem (souvent 25–50 mg 2×)", "1–2× / sem", "SmPC énanthate. " + disclaimer),
      d("user", "advanced", "Blast logs", "250–500 mg / sem", "2× / sem", "Classe testo. " + disclaimer),
    ],
    sources: [{ title: "SmPC testostérone énanthate" }],
  },
  "testosterone-cypionate": {
    protocols: [
      d("label", "beginner", "TRT US", "50–100 mg / sem", "1–2× / sem", "Depo-Testosterone. " + disclaimer),
      d("user", "advanced", "Blast logs", "250–500 mg / sem", "2× / sem", "Quasi = énanthate. " + disclaimer),
    ],
    sources: [{ title: "SmPC testosterone cypionate (Depo-Testosterone)" }],
  },
  "testosterone-undecanoate": {
    protocols: [
      d("label", "beginner", "Nebido / Aveed", "750–1000 mg IM", "q10–14 sem après charge", "Technique inj. PE huileuse. " + disclaimer),
    ],
    sources: [{ title: "SmPC Nebido / Aveed (undécanoate IM)" }],
  },
  "testosterone-undecanoate-oral": {
    protocols: [
      d("label", "beginner", "Jatenzo / Andriol (selon pays)", "Jatenzo 237–396 mg", "2× / j repas gras", "Pas un 17-aa. " + disclaimer),
    ],
    sources: [{ title: "SmPC Jatenzo / Andriol (U oral)" }],
  },
  "sustanon-250": {
    protocols: [
      d("label", "beginner", "TRT historique", "250 mg", "toutes les 2–3 sem (label)", "Pics du prop. " + disclaimer),
      d("user", "advanced", "Logs", "250 mg", "1–2× / sem (comme un E)", "Blend ≠ plateau magique. " + disclaimer),
    ],
    sources: [{ title: "Sustanon 250 SmPC (prop/PP/iso/decanoate)" }],
  },
  oxymetholone: {
    protocols: [
      d("label", "beginner", "Anadrol historique", "50–100 mg", "1× / j", "Anémie / cachexie. Foie. " + disclaimer),
      d("user", "advanced", "Logs", "25–50 mg", "1× / j, court", "Eau, TA. " + disclaimer),
    ],
    sources: [{ title: "Anadrol 50 label (oxymétholone)" }],
  },
  turinabol: {
    protocols: [
      d("user", "advanced", "Logs Tbol", "10–40 mg", "split", "17-aa. Moins wet que dbol. " + disclaimer),
    ],
    sources: [{ title: "Oral-Turinabol — histoire RDA / 17-aa" }],
  },
  "trenbolone-acetate": {
    protocols: [
      d("user", "advanced", "Logs ace", "50–100 mg", "ED / EOD", "Vétérinaire. Sommeil = stop. " + disclaimer),
    ],
    sources: [{ title: "Trenbolone acetate — implant / extra-clinique" }],
  },
  "trenbolone-enanthate": {
    protocols: [
      d("user", "advanced", "Logs tren E", "200–400 mg / sem", "2× / sem", "Queue longue si sides. " + disclaimer),
    ],
  },
  "trenbolone-hexahydrobenzylcarbonate": {
    protocols: [
      d("user", "advanced", "Parabolan logs", "76–228 mg / sem (ampoules historiques)", "1–2× / sem", "Fakes. " + disclaimer),
    ],
    sources: [{ title: "Parabolan (hexahydrobenzylcarbonate) — historique" }],
  },
  "stanozolol-oral": {
    protocols: [
      d("label", "beginner", "Oral historique", "2–6 mg", "split", "Winstrol tabs. " + disclaimer),
      d("user", "advanced", "Logs", "20–50 mg", "split", "Foie, joints. " + disclaimer),
    ],
  },
  "stanozolol-injectable": {
    protocols: [
      d("user", "advanced", "Depot logs", "50 mg", "EOD", "Aqueux. Cheveux / tendons. " + disclaimer),
    ],
  },
  "nandrolone-decanoate": {
    protocols: [
      d("study", "intermediate", "Deca Durabolin clinique ancien", "50–100 mg / sem", "IM", "Anémie / cachexie. " + disclaimer),
      d("user", "advanced", "Logs", "200–400 mg / sem", "1× / sem", "PRL, PCT long. " + disclaimer),
    ],
    sources: [{ title: "Deca-Durabolin (nandrolone décanoate)" }],
  },
  "nandrolone-phenylpropionate": {
    protocols: [
      d("user", "advanced", "NPP logs", "100 mg", "EOD (~300–400 mg / sem)", "Même 19-nor, moins de queue. " + disclaimer),
    ],
  },
  "drostanolone-propionate": {
    protocols: [
      d("user", "advanced", "Masteron P logs", "100 mg", "EOD", "DHT, vertex. " + disclaimer),
    ],
  },
  "drostanolone-enanthate": {
    protocols: [
      d("user", "advanced", "Masteron E logs", "400–600 mg / sem", "2× / sem", "Même DHT. " + disclaimer),
    ],
  },
  "boldenone-undecylenate": {
    protocols: [
      d("user", "advanced", "EQ logs", "400–600 mg / sem", "1× / sem", "Htc. Lent. " + disclaimer),
    ],
    sources: [{ title: "Equipoise (boldénone undécylénate) vétérinaire" }],
  },
  "boldenone-acetate": {
    protocols: [
      d("user", "advanced", "Logs rares", "50–100 mg", "EOD", "Lots. " + disclaimer),
    ],
  },
  fluoxymesterone: {
    protocols: [
      d("label", "beginner", "Halotestin historique", "2–10 mg", "split", "Androgénie, Htc, foie. " + disclaimer),
      d("user", "advanced", "Logs force", "10–20 mg", "split, court", "Tendons / humeur. " + disclaimer),
    ],
    sources: [{ title: "SmPC fluoxymestérone / Halotestin (historique)" }],
  },
  mibolerone: {
    protocols: [
      d("label", "beginner", "Cheque Drops vétérinaire", "µg / gouttes (chienne, œstrus)", "selon label véto", "Pas un AAS humain. " + disclaimer),
      d("user", "advanced", "Logs extra-cliniques", "50–200 µg folklore", "gouttes", "19-nor 17-aa. Foie. Confusion avec test drops. " + disclaimer),
    ],
    sources: [{ title: "Mibolérone (Cheque Drops) — label vétérinaire" }],
  },
  "testosterone-acetate": {
    protocols: [
      d("user", "advanced", "Logs ace IM", "25–50 mg", "ED / EOD", "Plus court que prop. " + disclaimer),
    ],
  },
  "testosterone-acetate-oral": {
    protocols: [
      d("user", "advanced", "Gouttes folklore", "10–25 mg", "plusieurs prises / j", "F% irrégulière. ≠ Cheque/mibolérone. " + disclaimer),
    ],
  },
  "testosterone-decanoate": {
    protocols: [
      d("label", "beginner", "Fraction Sustanon", "100 mg / 250 mg blend", "voir Sustanon", "Ester long. " + disclaimer),
    ],
  },
  mesterolone: {
    protocols: [
      d("label", "beginner", "Proviron (hypogonadisme / infertilité selon pays)", "25–75 mg", "split", "SHBG, libido, peu d’anabolisme. " + disclaimer),
      d("user", "advanced", "Logs on-cycle", "25–50 mg", "split", "DHT oral. Cheveux. " + disclaimer),
    ],
    sources: [{ title: "SmPC Proviron (mestérolone)" }],
  },
  methyltestosterone: {
    protocols: [
      d("label", "beginner", "Historique", "10–50 mg", "oral / buccal", "17-aa. Foie. " + disclaimer),
    ],
    sources: [{ title: "Méthyltestostérone — labels historiques" }],
  },
  trestolone: {
    protocols: [
      d("study", "intermediate", "MENT recherche (implants / acétate)", "acétate ~5–10 mg ED folklore vs implants clin.", "schéma recherche", "7α-méthyl-E2. " + disclaimer),
      d("user", "advanced", "Logs acetate", "10–25 mg", "ED", "19-nor. Pas un tren. " + disclaimer),
    ],
    sources: [{ title: "MENT / trestolone — male contraception research" }],
  },
  dihydroboldenone: {
    protocols: [
      d("user", "advanced", "DHB logs", "200–400 mg / sem (cyp)", "EOD / 2× sem", "Pip. " + disclaimer),
    ],
  },
  methasterone: {
    protocols: [
      d("user", "advanced", "Superdrol logs", "10–20 mg", "1× / j, court", "Foie, TA. " + disclaimer),
    ],
    sources: [{ title: "Méthastérone / methyldrostanolone — designer 17-aa" }],
  },
  epistane: {
    protocols: [
      d("user", "advanced", "Logs Havoc", "20–40 mg", "split", "17-aa designer. " + disclaimer),
    ],
  },
  desoxymethyltestosterone: {
    protocols: [
      d("user", "advanced", "Madol logs", "10–20 mg", "1× / j", "Designer BALCO. " + disclaimer),
    ],
  },
  furazabol: {
    protocols: [
      d("user", "advanced", "Miotolan logs", "5–20 mg", "split", "17-aa. " + disclaimer),
    ],
  },
  methylstenbolone: {
    protocols: [
      d("user", "advanced", "Ultradrol logs", "4–12 mg", "1× / j", "Designer. Foie. " + disclaimer),
    ],
  },
  clostebol: {
    protocols: [
      d("study", "intermediate", "Acétate IM / topique (pays)", "IM folklore 100 mg EOD ; crèmes dopage", "selon forme", "4-chloro. " + disclaimer),
    ],
  },
  quinbolone: {
    protocols: [
      d("study", "intermediate", "Anabolicum Vister historique", "oral, posologies d’époque", "—", "Boldénone orale. Rare. " + disclaimer),
    ],
  },
  "methenolone-enanthate": {
    protocols: [
      d("user", "advanced", "Primo E logs", "400–800 mg / sem", "2× / sem", "Fakes. " + disclaimer),
    ],
  },
  "methenolone-acetate": {
    protocols: [
      d("user", "advanced", "Primo oral logs", "25–50 mg", "split", "First-pass. " + disclaimer),
    ],
  },
  oxandrolone: {
    protocols: [
      d("label", "beginner", "Indications historiques", "5–20 mg", "1× / j", "Oxandrin. 17-aa. " + disclaimer),
      d("user", "advanced", "Cut logs", "20–50 mg", "split", "Foie, lipids, SHBG. " + disclaimer),
    ],
    sources: [{ title: "Label oxandrolone (historique US)" }],
  },
  trenbolone: {
    protocols: [
      d("user", "advanced", "Logs vétérinaires / AAS", "Ace 50–100 mg EOD", "ester-dépendant", "Pas d’AMM humaine. Sommeil / TA. " + disclaimer),
    ],
    sources: [{ title: "Trenbolone — usage vétérinaire ; rapports extra-cliniques" }],
  },
  nandrolone: {
    protocols: [
      d("study", "intermediate", "Usages cliniques anciens", "50–100 mg / sem", "IM", "Anémie / cachexie historiques. " + disclaimer),
      d("user", "advanced", "Logs", "200–400 mg / sem", "IM", "PRL / libido. " + disclaimer),
    ],
    sources: [{ title: "Nandrolone décanoate — monographies historiques" }],
  },
  "rad-140": {
    protocols: [
      d("study", "intermediate", "Programmes oncologie", "50–100 mg", "essais", "Autre monde que les logs. " + disclaimer),
      d("user", "advanced", "Logs SARM", "5–10 mg", "1× / j", "Shutdown, lipids, foie. " + disclaimer),
    ],
    sources: [{ title: "RAD-140 — développement clinique (cachexie / sein)" }],
  },
  "lgd-4033": {
    protocols: [
      d("study", "intermediate", "Essais (hanche / cachexie)", "0,1–1 mg", "1× / j (études)", "Bas vs logs. " + disclaimer),
      d("user", "advanced", "Logs", "2–10 mg", "1× / j", "Eau, shutdown. " + disclaimer),
    ],
    sources: [{ title: "Basaria / Dalton — LGD-4033 essais" }],
  },
  ostarine: {
    protocols: [
      d("study", "intermediate", "Essais GTx", "3–18 mg", "1× / j", "Cachexie / hanche. " + disclaimer),
      d("user", "advanced", "Logs", "10–25 mg", "1× / j", "« Mild » se vérifie aux labs. " + disclaimer),
    ],
    sources: [{ title: "Enobosarm (ostarine) — essais cliniques" }],
  },
  "yk-11": {
    protocols: [
      d("user", "advanced", "Logs research", "5–10 mg", "1× / j", "Quasi pas de clinique. Foie. " + disclaimer),
    ],
    sources: [{ title: "YK-11 — préclinique myostatine / AR" }],
  },
  boldenone: {
    protocols: [
      d("user", "advanced", "Logs EQ", "200–600 mg / sem", "IM", "Hématocrite, lent. Vétérinaire. " + disclaimer),
    ],
    sources: [{ title: "Boldénone — usage vétérinaire" }],
  },
  methandrostenolone: {
    protocols: [
      d("user", "advanced", "Logs dbol", "10–30 mg", "split", "17-aa, foie, eau. " + disclaimer),
    ],
    sources: [{ title: "Méthandrostenolone — monographies historiques" }],
  },
  stanozolol: {
    protocols: [
      d("label", "beginner", "Indications historiques (oral)", "2–6 mg", "split", "Winstrol. 17-aa. " + disclaimer),
      d("user", "advanced", "Logs", "10–50 mg oral ou IM", "selon forme", "Articulations sèches, foie oral. " + disclaimer),
    ],
    sources: [{ title: "Stanozolol — labels historiques" }],
  },
  drostanolone: {
    protocols: [
      d("user", "advanced", "Logs masteron", "300–600 mg / sem", "IM", "DHT-like, sec, cheveux. " + disclaimer),
    ],
    sources: [{ title: "Drostanolone — usage historique" }],
  },
  methenolone: {
    protocols: [
      d("user", "advanced", "Logs primo", "400–800 mg / sem", "IM", "Cher, « mild », suppression réelle. " + disclaimer),
    ],
    sources: [{ title: "Méthénolone — Primobolan monographies" }],
  },
  abaloparatide: {
    protocols: [
      d("label", "beginner", "Ostéoporose", "80 µg", "SC / j", "Tymlos. HyperCa. Durée limitée. " + disclaimer),
    ],
    sources: [{ title: "SmPC Tymlos (abaloparatide 80 µg)" }],
  },
  epithalon: {
    protocols: [
      d("study", "intermediate", "Protocoles Khavinson", "5–10 mg", "SC × 10–20 j", "Data humaine mince. " + disclaimer),
    ],
    sources: [{ title: "Khavinson — epithalamin / epithalon" }],
  },
  kpv: {
    protocols: [
      d("user", "advanced", "Logs", "200–500 µg", "SC / oral", "Préclinique α-MSH. " + disclaimer),
    ],
    sources: [{ title: "KPV / α-MSH fragments — inflammation préclinique" }],
  },
  "foxo4-dri": {
    protocols: [
      d("study", "advanced", "Souris (Baar)", "~5 mg/kg", "schéma sénolytique animal", "Pas une dose humaine. " + disclaimer),
      d("user", "advanced", "Logs", "5–10 mg", "SC, cures", "Extrapolation. Lots. " + disclaimer),
    ],
    sources: [{ title: "Baar et al. — FOXO4-DRI sénescence", year: 2017 }],
  },
  "mots-c": {
    protocols: [
      d("user", "advanced", "Logs mito", "5–15 mg", "SC 1–3× / sem", "Préclinique AMPK. " + disclaimer),
    ],
    sources: [{ title: "Lee / Cohen — MOTS-c métabolisme" }],
  },
  "ss-31": {
    protocols: [
      d("study", "intermediate", "Élamiprétide essais", "0,01–0,5 mg/kg", "IV selon protocole", "Pipeline, pas OTC. " + disclaimer),
    ],
    sources: [{ title: "Essais élamiprétide (SS-31) — mito / cardiolipine" }],
  },
  cerebrolysin: {
    protocols: [
      d("study", "intermediate", "AVC / déclin (pratiques)", "10–30 ml", "IV ou IM, 5–20 j", "Hydrolysat. Encadrement. " + disclaimer),
    ],
    sources: [{ title: "Essais cérébrolysine (AVC, CARS, pratiques CEE)" }],
    effects: [{ name: "Récupération post-AVC (hétérogène)", evidence: 3, note: "Méta-analyses discutées." }],
  },
  "estriol-cream": {
    protocols: [
      d("label", "beginner", "Atrophie (vaginale)", "0,5–1 mg", "selon SmPC local", "Ovestin. " + disclaimer),
      d("user", "advanced", "Visage folklore", "0,3 % crème", "soir", "Absorption E. Contexte HRT. " + disclaimer),
    ],
    sources: [{ title: "SmPC estriol (formes vaginales)" }],
  },
  isotretinoin: {
    protocols: [
      d("label", "beginner", "Acné sévère", "0,5–1 mg/kg / j", "cumul ~120–150 mg/kg", "Térato. Lipids. iPLEDGE-like. " + disclaimer),
    ],
    sources: [{ title: "Guidelines isotrétinoïne ; SmPC Roaccutane" }],
    effects: [{ name: "Rémission acné nodulaire", evidence: 5, note: "Gold standard oral." }],
  },
  "snap-8": {
    protocols: [
      d("study", "intermediate", "Cosmétique", "3–10 % dans un sérum", "2× / j", "Marketing > essais. " + disclaimer),
    ],
    sources: [{ title: "Acetyl octapeptide-3 — data fournisseurs" }],
  },
  tretinoin: {
    protocols: [
      d("label", "beginner", "Acné / photoaging", "0,025–0,1 %", "soir, intro lente", "SPF. Grossesse = non. " + disclaimer),
    ],
    sources: [{ title: "SmPC trétinoïne topique" }],
  },
  adapalene: {
    protocols: [
      d("label", "beginner", "Acné", "0,1 % (0,3 % ordonnance)", "soir", "Differin. " + disclaimer),
    ],
    sources: [{ title: "SmPC adapalène" }],
  },
  tazarotene: {
    protocols: [
      d("label", "beginner", "Psoriasis / acné / photodamage", "0,045–0,1 %", "soir", "Plus irritant. " + disclaimer),
    ],
    sources: [{ title: "SmPC tazarotène" }],
  },
  minoxidil: {
    protocols: [
      d("label", "beginner", "AGA", "5 % 1 ml", "2× / j scalp", "Rebound à l’arrêt. " + disclaimer),
    ],
    sources: [{ title: "Rogaine / SmPC minoxidil topique" }],
  },
  "finasteride-topical": {
    protocols: [
      d("study", "intermediate", "Essais / composés", "0,01–0,2 %", "1× / j", "F% systémique non nulle. " + disclaimer),
    ],
    sources: [{ title: "Finastéride topique — essais AGA" }],
  },
  ru58841: {
    protocols: [
      d("user", "advanced", "Logs research", "5 % solution", "1× / j", "Anti-AR. Lots. " + disclaimer),
    ],
    sources: [{ title: "RU58841 — préclinique folliculaire" }],
  },
  retinol: {
    protocols: [
      d("study", "intermediate", "Cosmétique", "0,2–1 %", "soir", "Moins fort qu’ATRA. " + disclaimer),
    ],
    sources: [{ title: "Rétinol topique — revues photoaging" }],
  },
  "azelaic-acid": {
    protocols: [
      d("label", "beginner", "Acné / rosacée / pigment", "15–20 %", "1–2× / j", "Finacea / Skinoren. " + disclaimer),
    ],
    sources: [{ title: "SmPC acide azélaïque" }],
  },
};

export function enrichCompound(c: Compound): Compound {
  const extra = ENRICH[c.slug];
  if (!extra) return c;
  const placeholder = c.protocols.every((p) => p.range === "Non posé ici");
  return {
    ...c,
    protocols: extra.protocols && placeholder ? extra.protocols : c.protocols,
    sources: extra.sources?.length
      ? [
          ...extra.sources,
          ...c.sources.filter((s) => !extra.sources!.some((x) => x.title === s.title)),
        ]
      : c.sources,
    effects: extra.effects?.length && c.effects.length === 0 ? extra.effects : c.effects,
    anecdotes: extra.anecdotes?.length && c.anecdotes.length === 0 ? extra.anecdotes : c.anecdotes,
  };
}
