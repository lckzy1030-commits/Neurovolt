import { fromRoster, type CognitionStack } from "../types";

export const studyTime: CognitionStack = {
  slug: "study-time",
  name: "Study Time",
  dek: "A slow cholinergic core plus a delayed dopaminergic push — for long reading blocks, not a pre-workout.",
  note: "The job is encoding, not a 40-hour lock-in. If you need a stimulant, this is the wrong card. Research ligands at the bottom of the list are map entries, not a homework cocktail.",
  category: "memory",
  studies: 22,
  stimulant: "low",
  atlasRegions: ["hippocampus", "pfc", "striatum"],
  related: ["word-retrieval", "think-quick", "quiet-mind"],
  ...fromRoster([
    {
      slug: "noopept",
      name: "Noopept",
      role: "the dipeptide core",
      dose: "10 to 20 mg",
      evidenceRung: 2,
      atlasRegions: ["hippocampus", "pfc"],
      alternatives: [{ name: "Semax (intranasal)", dose: "200–600 mcg", slug: "semax" }],
      works:
        "A dipeptide analogue discussed as NGF/BDNF-adjacent in rodent hippocampus and cortex. Human PK in Western indexes is thin. Treat it as a cholinergic-leaning research ligand, not a racetam clone you can dose from a forum screenshot.",
      expect:
        "Anecdotes cluster on verbal fluency after several days, not a first-dose sparkle. If you feel ‘on’, you stacked the wrong card.",
      timing:
        "Split or morning. Pair it with Alpha-GPC, not with a third unrelated time of day.",
      sides:
        "Headache, irritability, overstimulation when choline is ignored. Research-chemical quality is a separate risk from pharmacology.",
      claims: [
        { label: "receptor / trophic signalling", rung: 2, note: "Rodent NGF/BDNF-adjacent papers. Not a human target-engagement study." },
        { label: "benefit in people", rung: 1, note: "Thin Western RCT trail." },
      ],
    },
    {
      slug: "alpha-gpc",
      name: "Alpha-GPC",
      role: "the choline supply",
      dose: "300 to 600 mg",
      evidenceRung: 3,
      atlasRegions: ["pfc", "hippocampus"],
      works:
        "A choline donor with a cleaner oral story than bitartrate for many people. It is substrate, not a nootropic personality. Headache after Noopept is often a choline-accounting error.",
      expect: "Mostly silent. Acute notice is often GI or a dull cholinergic headache at high grams.",
      timing: "With the Noopept dose. Evening grams are how people invent ‘choline insomnia’.",
      sides: "Cholinergic headache, fishy sweat at high dose, GI. TMAO chatter exists — not a prohibition, not free grams.",
      claims: [
        { label: "raises choline availability", rung: 3, note: "Human choline-status work exists; cognition in the young is noisier." },
      ],
    },
    {
      slug: "bromantane",
      name: "Bromantane",
      role: "the delayed dopaminergic half",
      dose: "50 to 75 mg",
      evidenceRung: 3,
      atlasRegions: ["striatum", "pfc"],
      alternatives: [{ name: "L-Tyrosine", dose: "500–2000 mg", slug: "l-tyrosine" }],
      works:
        "Actoprotector: it nudges tyrosine hydroxylase rather than dumping vesicular dopamine. The vault logs a 2–5 day lag. The opposite of a study-pill at the library door.",
      expect:
        "Russian asthenia programmes reported mood/fatigue shifts across days. Impatient dropouts at day two are the most common false-negative.",
      timing: "Morning, with food if the gut complains. Not at night. Give it several mornings.",
      sides: "Insomnia, edginess, messy legal status. Restricted in sport.",
      claims: [
        { label: "dopamine synthesis", rung: 2, note: "TH / actoprotector framing, including hippocampal plasticity work." },
        { label: "effect in people", rung: 3, note: "Asthenia programmes — not a healthy-student memory RCT." },
      ],
    },
    {
      slug: "l-tyrosine",
      name: "L-Tyrosine",
      role: "the catecholamine buffer",
      dose: "500 to 2000 mg",
      evidenceRung: 3,
      atlasRegions: ["striatum", "pfc"],
      works:
        "Catecholamine precursor. Useful when sleep debt or acute stress empties the pool. Useless as a daily ‘more dopamine’ vitamin in a fed, rested adult.",
      expect: "Fed and slept, many people notice nothing. That is a feature.",
      timing: "Morning or pre-stress block. Skip it on rest days if you already eat protein.",
      sides: "Nausea, headache, theoretically unhelpful in active mania / hyperthyroid contexts.",
      claims: [
        { label: "stress / sleep-debt cognition", rung: 3, note: "Military and deprivation models are the least dishonest human frame." },
        { label: "everyday ‘smart’ use", rung: 1, note: "Fed, slept adults: often a null." },
      ],
    },
    {
      slug: "semax",
      name: "Semax",
      role: "the BDNF-adjacent counterpart",
      dose: "intranasal, research mcg",
      evidenceRung: 2,
      atlasRegions: ["pfc", "hippocampus"],
      works:
        "ACTH(4–10) analogue. In this roster it is the ‘keep the sentence moving’ half next to Noopept, not a stimulant. Intranasal research use is the logged route.",
      expect: "Maybe cleaner verbal afternoons after days. Or a dry nose. Insomnia if you treat it like modafinil.",
      timing: "Morning / daytime. Not at night.",
      sides: "Nasal irritation, headache, overstimulation. Research-chemical quality.",
      claims: [
        { label: "Russian BDNF / stroke literature", rung: 3, note: "Not a healthy-student RCT of this roster." },
      ],
    },
    {
      slug: "lions-mane",
      name: "Lion’s Mane",
      role: "the slow mycelium half",
      dose: "food / extract, variable",
      evidenceRung: 2,
      atlasRegions: ["hippocampus"],
      works:
        "Erinacines / hericenones → NGF folklore with modest, messy human trials. Extract roulette is the practical problem. The opposite of Dihexa on risk.",
      expect: "Weeks, or nothing. Anyone promising week-one IQ is selling the capsule.",
      timing: "Food clock, daily boredom.",
      sides: "GI, rare rash, extract identity.",
      claims: [
        { label: "small human / NGF-adjacent", rung: 2, note: "Heterogeneous products." },
      ],
    },
    {
      slug: "nsi-189",
      name: "NSI-189",
      role: "the hippocampal neurogenesis experiment",
      dose: "research-only",
      evidenceRung: 2,
      atlasRegions: ["hippocampus"],
      works:
        "Depression / hippocampal-volume programmes. Phase 2 was mixed. On this card as a named neurogenesis ligand, not as a reading-week vitamin.",
      expect: "Usually nothing. Mood stories are a different job.",
      timing: "Daytime if used at all. Default: the core four without it.",
      sides: "Investigational. Headache, mood, grey-lot quality.",
      claims: [
        { label: "depression / hippocampal programmes", rung: 3, note: "Mixed. Not a student memory trial." },
      ],
    },
    {
      slug: "prl-8-53",
      name: "PRL-8-53",
      role: "the 1970s word-list fossil",
      dose: "historical 5 mg — identity of powder is the real question",
      evidenceRung: 1,
      atlasRegions: ["hippocampus", "pfc"],
      works:
        "Hansl’s tiny older-adult word-list study became a legend. Mechanism never solidified. Treat as a historical curiosity sitting next to the verbal core, not as a third dipeptide.",
      expect: "Anecdotes, or a mislabelled powder. Replication is the hole.",
      timing: "Historical: pre-task. Practical: omit unless you like fossils.",
      sides: "Unknown; vendor identity. Not a grocery item.",
      claims: [
        { label: "one small 1970s human study", rung: 3, note: "n tiny, methods dated, unreplicated." },
        { label: "modern replication", rung: 0, note: "The honest rung." },
      ],
    },
    {
      slug: "acd856",
      name: "ACD856",
      role: "Trk PAM — amplify the neurotrophin already there",
      dose: "investigational",
      evidenceRung: 2,
      atlasRegions: ["hippocampus", "pfc"],
      works:
        "Allosteric Trk (NGF/BDNF) modulator. Elegant idea: do not flood, amplify. Phase 1 published. Not a capsule you should invent a reading protocol around.",
      expect: "Clinical-programme silence in healthy readers. Correct.",
      timing: "Not a consumer clock. Map entry.",
      sides: "Investigational. Unknown chronic.",
      claims: [
        { label: "Phase 1 / Trk PAM rationale", rung: 2, note: "Early. Not a stack RCT." },
      ],
    },
    {
      slug: "cerebrolysin",
      name: "Cérébrolysine",
      role: "the porcine hydrolysate",
      dose: "IM clinical / grey — not a spray",
      evidenceRung: 2,
      atlasRegions: ["hippocampus", "pfc"],
      works:
        "Peptide hydrolysate used in some countries for stroke / decline. Lot, prion-theory, and IM-pain conversations are real. Not Semax in a vial. On the map because ‘neurotrophin soup’ is what people reach for when Noopept feels small.",
      expect: "Injection days. Maybe nothing. Maybe a sore hip.",
      timing: "Clinic / grey IM clock. Not a library morning.",
      sides: "Injection, lot quality, theoretical prion chatter, headache.",
      claims: [
        { label: "stroke / cognitive impairment programmes (regional)", rung: 3, note: "Heterogeneous. Not a healthy-student RCT." },
      ],
    },
    {
      slug: "bpn14770",
      name: "BPN14770",
      role: "PDE4D allosteric — AMPc without the old emesis story, in theory",
      dose: "investigational",
      evidenceRung: 2,
      atlasRegions: ["pfc", "hippocampus"],
      works:
        "Zatolmilast. Fragile-X / cognition programmes. PDE4 emesis is the historical tax. Not TAK-653. Not a homework pill.",
      expect: "Clinical silence, or nausea if someone is being clever with grey powder.",
      timing: "Not a consumer clock.",
      sides: "Nausea, headache, insomnia, investigational status.",
      claims: [
        { label: "Fragile-X / PDE4D programmes", rung: 3, note: "Read the papers. Not this roster’s RCT." },
      ],
    },
    {
      slug: "dihexa",
      name: "Dihexa",
      role: "HGF/c-Met — the loudest maybe, last on purpose",
      dose: "research-only",
      evidenceRung: 1,
      atlasRegions: ["hippocampus"],
      works:
        "Spectacular rodent synaptogenesis. c-Met is a proto-oncogene conversation. Last on this roster so the map is honest, not so you swallow it before a seminar.",
      expect: "Anecdotes from a different planet than a reading block. Default: omit.",
      timing: "Default omit.",
      sides: "Unknown chronic. Growth-factor signalling is the adult pause.",
      claims: [
        { label: "rodent synaptogenesis", rung: 2, note: "Mice. Human safety hole." },
        { label: "healthy encoding", rung: 0, note: "No." },
      ],
    },
  ]),
  worksIntro:
    "Two legs at the core: a cholinergic / NGF-adjacent dipeptide, and a synthesis-side dopamine actoprotector. Alpha-GPC feeds the acetylcholine pool. Tyrosine is the cheap buffer while bromantane is still late. Semax, Lion’s Mane, and the research ligands below are the rest of the map — neurotrophin, neurogenesis, PDE4D, a 1970s fossil, a porcine hydrolysate, and a c-Met warning. This is not twelve stimulants stacked.",
  expectIntro:
    "Nothing here has a clean, measured acute time-course in healthy adults on this exact roster. Expect days, not a 20-minute lift. If day one feels like a drug, you probably smuggled caffeine or dosed bromantane like modafinil.",
  timingIntro:
    "Core four are daytime. Bromantane is the clock — start it before you need the week to feel even. Research ligands default to omit. Do not front-load this roster the night before an exam.",
  sidesIntro:
    "The stack is ‘low stimulant’ only if you do not smuggle caffeine and bromantane into the same irritable afternoon. Sides add. Grey powders add a second, non-pharmacological risk.",
  evidenceIntro:
    "Tyrosine and Alpha-GPC have human data in narrow contexts. Bromantane’s human story is mostly Russian asthenia work. Noopept and Semax are heavier on cells/animals and regional literature. NSI-189, ACD856, BPN14770, Cerebrolysin, PRL-8-53, Dihexa descend from there. There is no randomised trial of this roster.",
  references: [
    { n: 1, title: "Ostrovskaya et al. — Noopept (GVS-111) cognitive effects in rodents", pmid: "12596521" },
    { n: 2, title: "Mikhaylova et al. — bromantane and hippocampal plasticity in rats", pmid: "17984544" },
    { n: 3, title: "Morozov et al. — ladasten / bromantane in asthenia", pmid: "11922181" },
    { n: 4, title: "Jongkees et al. — tyrosine under stress", pmid: "25725911" },
    { n: 5, title: "Mori et al. — Hericium erinaceus and cognitive function (small human)", pmid: "18844328" },
    { n: 6, title: "NeuroVault fiches on this roster — educational, not a protocol" },
  ],
};
