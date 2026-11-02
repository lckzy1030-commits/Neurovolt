"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { addBloodPanel, removeBloodPanel, reviewBloodPanel, todayISO, type Student } from "@/lib/coach";
import {
  analyzePanel,
  auxNotes,
  COACH_DISCLAIMER,
  emptyValues,
  flagOf,
  gradeOfFlag,
  GRADE_LABEL,
  LAB_MARKERS,
  markersByGroup,
  movesFor,
  parseValues,
  rangeLabel,
  type BloodAnalysis,
  type BloodPanel,
  type BloodValues,
} from "@/lib/coach-labs";
import { WatchMarkers } from "@/components/coach/DeskOps";
import { Area, Card, Field, GhostBtn, Overlay, PrimaryBtn, Label, fieldCls } from "@/components/coach/fields";

export function BloodworkCard({ student }: { student: Student }) {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<string | null>(student.bloodworks[0]?.id ?? null);
  const [showAnalysis, setShowAnalysis] = useState(false);

  const panel = student.bloodworks.find((p) => p.id === view) ?? student.bloodworks[0] ?? null;
  const analysis = useMemo(() => (panel ? analyzePanel(panel) : null), [panel]);

  return (
    <Card className="mt-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">Bloodwork</p>
          <p className="mt-1 text-[12px] text-zinc-600">{COACH_DISCLAIMER}</p>
        </div>
        <PrimaryBtn onClick={() => setOpen(true)}>Ajouter un bilan</PrimaryBtn>
      </div>
      <WatchMarkers student={student} />

      {student.bloodworks.length === 0 ? (
        <p className="mt-4 text-[13px] text-zinc-600">Aucun tube. Valeur + unité + zone ref — le vide n’est pas un zéro.</p>
      ) : (
        <>
          <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
            {student.bloodworks.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setView(p.id);
                  setShowAnalysis(false);
                }}
                className={`shrink-0 rounded-full px-3 py-1.5 font-mono text-[11px] ${
                  panel?.id === p.id ? "bg-zinc-100 text-zinc-950" : "border border-white/12 text-zinc-400"
                }`}
              >
                {p.date}
                {!p.reviewed && analyzePanel(p).score !== "ok" ? " · !" : ""}
              </button>
            ))}
          </div>
          {panel && analysis ? (
            <PanelBody
              panel={panel}
              analysis={analysis}
              student={student}
              showAnalysis={showAnalysis}
              onAnalyse={() => setShowAnalysis(true)}
            />
          ) : null}
        </>
      )}

      {open ? (
        <BloodPanelForm
          onClose={() => setOpen(false)}
          onSave={(draft) => {
            addBloodPanel(student.id, draft);
            setOpen(false);
            setView(null);
            setShowAnalysis(true);
          }}
        />
      ) : null}
    </Card>
  );
}

function PanelBody({
  panel,
  analysis,
  student,
  showAnalysis,
  onAnalyse,
}: {
  panel: BloodPanel;
  analysis: BloodAnalysis;
  student: Student;
  showAnalysis: boolean;
  onAnalyse: () => void;
}) {
  const aux = auxNotes(student.kind ?? "natty", analysis);
  const grade = GRADE_LABEL[analysis.score];
  const tone =
    analysis.score === "ok" ? "text-emerald-400" : analysis.score === "off" ? "text-amber-300" : "text-zinc-200";

  return (
    <div className="mt-4">
      <div className="flex flex-wrap items-center gap-2">
        <PrimaryBtn onClick={onAnalyse}>Analyser le bilan</PrimaryBtn>
        {panel.reviewed ? (
          <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-400/80">reviewé</span>
        ) : (
          <GhostBtn
            className="px-3 py-1.5 text-[12px]"
            onClick={() => reviewBloodPanel(student.id, panel.id, true)}
          >
            Marquer reviewé
          </GhostBtn>
        )}
        <button
          type="button"
          className="ml-auto text-[11px] text-zinc-600 hover:text-zinc-300"
          onClick={() => {
            if (!confirm("Retirer ce bilan ?")) return;
            removeBloodPanel(student.id, panel.id);
          }}
        >
          retirer
        </button>
      </div>

      {panel.lab ? <p className="mt-3 font-mono text-[11px] text-zinc-600">{panel.lab}</p> : null}
      {panel.pdfNote ? (
        <p className="mt-1 text-[12px] text-zinc-500">
          PDF :{" "}
          {/^https?:\/\//.test(panel.pdfNote) ? (
            <a href={panel.pdfNote} className="text-amber-400/90" target="_blank" rel="noreferrer">
              {panel.pdfNote}
            </a>
          ) : (
            panel.pdfNote
          )}
        </p>
      ) : null}

      <ul className="mt-4 divide-y divide-white/5 rounded-2xl border border-white/8">
        {LAB_MARKERS.filter((m) => panel.values[m.id] != null).map((m) => {
          const v = panel.values[m.id];
          const reading = analysis.ok.concat(analysis.flags).find((r) => r.def.id === m.id);
          return (
            <li key={m.id} className="flex flex-wrap items-baseline justify-between gap-2 px-3 py-2 text-[13px]">
              <span className="text-zinc-300">{m.label}</span>
              <span className="font-mono text-zinc-100">
                {v} {m.unit}
              </span>
              <span className="font-mono text-[11px] text-zinc-600">ref {rangeLabel(m)}</span>
              <span
                className={`font-mono text-[10px] uppercase tracking-widest ${
                  reading?.grade === "off"
                    ? "text-amber-300"
                    : reading?.grade === "watch"
                      ? "text-zinc-200"
                      : "text-emerald-400/70"
                }`}
              >
                {GRADE_LABEL[reading?.grade ?? "ok"]}
              </span>
            </li>
          );
        })}
      </ul>

      {showAnalysis ? (
        <div className="mt-5">
          <p className={`text-[16px] ${tone}`}>{grade}</p>
          <p className="mt-1 text-[13px] text-zinc-500">{analysis.headline}</p>

          {analysis.flags.length === 0 ? (
            <p className="mt-3 text-[13px] text-zinc-500">Rien à corriger sur les chiffres remplis.</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {[...analysis.flags]
                .sort((a, b) => Number(b.grade === "off") - Number(a.grade === "off"))
                .map((r) => (
                <li key={r.def.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-[15px] text-zinc-100">
                      {r.def.label}{" "}
                      <span className="font-mono text-amber-300">
                        {r.value} {r.def.unit}
                      </span>
                      <span className="ml-2 font-mono text-[11px] text-zinc-600">ref {rangeLabel(r.def)}</span>
                    </p>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                      {GRADE_LABEL[r.grade]}
                    </span>
                  </div>
                  {r.issue ? <p className="mt-2 text-[13px] leading-relaxed text-zinc-400">{r.issue}</p> : null}
                  {movesFor(r.moves, student.kind ?? "natty").length ? (
                    <ul className="mt-3 space-y-2">
                      {movesFor(r.moves, student.kind ?? "natty").map((m) => (
                        <li key={m.title} className="rounded-xl border border-white/8 bg-[#0c0c14] px-3 py-2.5">
                          <p className="text-[13px] text-zinc-200">{m.title}</p>
                          <p className="mt-1 text-[12px] leading-relaxed text-zinc-500">{m.detail}</p>
                          {m.href ? (
                            <Link
                              href={m.href}
                              className="mt-1.5 inline-block font-mono text-[10px] uppercase tracking-widest text-amber-400/90"
                            >
                              fiche vault →
                            </Link>
                          ) : null}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-4 rounded-2xl border border-white/10 bg-[#0c0c14] p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">Auxiliaires / notes coach</p>
            <p className="mt-2 whitespace-pre-line text-[13px] leading-relaxed text-zinc-300">{aux}</p>
          </div>
          <p className="mt-3 text-[11px] text-zinc-600">{COACH_DISCLAIMER}</p>
        </div>
      ) : (
        <p className="mt-3 text-[12px] text-zinc-600">
          Statut auto sur chaque ligne. « Analyser le bilan » liste les hors normes et les pistes
          {student.kind === "enhanced" ? " Enhanced" : " Natty"}.
        </p>
      )}

      {panel.note ? <p className="mt-4 text-[13px] leading-relaxed text-zinc-500">{panel.note}</p> : null}
    </div>
  );
}

function BloodPanelForm({
  onClose,
  onSave,
}: {
  onClose: () => void;
  onSave: (panel: Omit<BloodPanel, "id">) => void;
}) {
  const [date, setDate] = useState(todayISO());
  const [lab, setLab] = useState("");
  const [note, setNote] = useState("");
  const [pdfNote, setPdfNote] = useState("");
  const [values, setValues] = useState<BloodValues>(emptyValues);
  const [preview, setPreview] = useState(false);

  const parsed = parseValues(values);
  const draft: Omit<BloodPanel, "id"> = {
    date,
    lab: lab.trim(),
    note: note.trim(),
    pdfNote: pdfNote.trim(),
    reviewed: false,
    values: parsed,
  };
  const analysis = analyzePanel({ id: "draft", ...draft });

  function setVal(id: string, raw: string) {
    setValues((v) => ({ ...v, [id]: raw === "" ? "" : Number(raw) }));
  }

  return (
    <Overlay onClose={onClose}>
      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">Nouveau bilan</p>
      <p className="mt-1 text-[13px] text-zinc-500">Remplis seulement ce que tu as. Zone ref sous chaque champ.</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <Field label="Date du tube" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        <Field label="Labo" placeholder="Cerba, Unilabs…" value={lab} onChange={(e) => setLab(e.target.value)} />
      </div>
      <div className="mt-3">
        <Field
          label="Lien / note PDF"
          placeholder="Drive, Dropbox, ou « PDF dans le dossier Alex »"
          value={pdfNote}
          onChange={(e) => setPdfNote(e.target.value)}
        />
      </div>

      {markersByGroup().map((g) => (
        <div key={g.id} className="mt-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">{g.label}</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {g.markers.map((m) => (
              <label key={m.id} className="block">
                <Label>
                  {m.label} · {m.unit}
                </Label>
                <input
                  className={fieldCls}
                  type="number"
                  step="any"
                  placeholder="—"
                  value={values[m.id] === "" ? "" : values[m.id]}
                  onChange={(e) => setVal(m.id, e.target.value)}
                />
                <p className="mt-1 font-mono text-[10px] text-zinc-600">
                  ref {rangeLabel(m)}
                  {typeof values[m.id] === "number"
                    ? ` · ${GRADE_LABEL[gradeOfFlag(flagOf(m, values[m.id] as number))]}`
                    : ""}
                </p>
              </label>
            ))}
          </div>
        </div>
      ))}

      <div className="mt-4">
        <Area label="Note" value={note} onChange={(e) => setNote(e.target.value)} placeholder="À jeun, J12 cycle, oral en cours…" />
      </div>

      <button type="button" className="mt-4 text-[12px] text-amber-400/90" onClick={() => setPreview((v) => !v)}>
        {preview ? "Masquer l’analyse" : "Analyser"}
      </button>
      {preview ? (
        <div className="mt-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3">
          <p className="text-[13px] text-zinc-200">{GRADE_LABEL[analysis.score]}</p>
          <p className="mt-1 text-[12px] text-zinc-400">{analysis.headline}</p>
          {analysis.flags.length === 0 ? (
            <p className="mt-2 text-[12px] text-zinc-500">
              {Object.keys(parsed).length === 0 ? "Aucun chiffre — remplis au moins un marqueur." : "Dans les clous."}
            </p>
          ) : (
            <ul className="mt-2 space-y-1 text-[12px] text-zinc-400">
              {analysis.flags.map((f) => (
                <li key={f.def.id}>
                  {f.def.label} {f.value} {f.def.unit} · {GRADE_LABEL[f.grade]} — {f.issue}
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : null}

      <div className="mt-5 flex gap-2">
        <PrimaryBtn
          className="flex-1"
          onClick={() => {
            if (Object.keys(parsed).length === 0) return;
            onSave(draft);
          }}
        >
          Enregistrer le bilan
        </PrimaryBtn>
        <GhostBtn onClick={onClose}>Annuler</GhostBtn>
      </div>
      <p className="mt-3 text-[11px] leading-relaxed text-zinc-600">
        {LAB_MARKERS.length} marqueurs. {COACH_DISCLAIMER}
      </p>
    </Overlay>
  );
}
