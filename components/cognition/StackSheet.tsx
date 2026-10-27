import Link from "next/link";
import { BRAIN_REGIONS, getRegion } from "@/data/brain-regions";
import { archiveTally, memberInArchive, relatedStacks, type CognitionStack } from "@/data/cognition";
import { CategoryLabel, StackHeadline, StackName, StackDek, StimLabel, TocTitle } from "@/components/cognition/StackLocale";
import { EvidenceBar } from "@/components/cognition/EvidenceBar";
import { MoleculeMark } from "@/components/cognition/MoleculeMark";
import { OnThisPage } from "@/components/cognition/OnThisPage";

export function StackSheet({ stack }: { stack: CognitionStack }) {
  const { total, inArchive } = archiveTally(stack);
  const nameOf = (slug: string) => stack.members.find((m) => m.slug === slug)?.name ?? slug;
  const regions = (stack.atlasRegions ?? []).map((id) => getRegion(id)).filter(Boolean);
  const related = relatedStacks(stack);

  return (
    <div className="flex gap-12">
      <article className="min-w-0 flex-1">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600">
          <Link href="/cognition" className="hover:text-zinc-400">
            ← cognition
          </Link>
          <span className="mx-2">/</span>
          {stack.slug}
        </p>
        <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
          <CategoryLabel id={stack.category} />
          <span className="ml-3 rounded border border-white/10 px-2 py-0.5">{total} compounds</span>
          <span className="ml-3 rounded border border-white/10 px-2 py-0.5">{stack.studies} studies</span>
        </p>
        <StackHeadline stack={stack} />

        <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/5 sm:grid-cols-3">
          <Meta k="Compounds" v={String(total)} />
          <Meta k="In our archive" v={`${inArchive} of ${total}`} />
          <Meta k="Stimulant" v={<StimLabel load={stack.stimulant} />} />
        </dl>

        <Section id="compounds" n="00" title={<TocTitle id="compounds" fallback="the compounds" />}>
          <div className="grid gap-3 sm:grid-cols-2">
            {stack.members.map((m, i) => {
              const inArc = memberInArchive(m.slug);
              return (
                <div key={m.slug} className="rounded-2xl border border-white/10 bg-[#101018] p-4">
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-mono text-[10px] text-zinc-600">{String(i + 1).padStart(2, "0")}</span>
                    <MoleculeMark seed={m.slug} />
                  </div>
                  <h3 className="mt-2 text-[16px] text-zinc-50">
                    {inArc ? (
                      <Link href={`/database/${m.slug}`} className="hover:text-cyan-300">
                        {m.name} <span className="text-cyan-400/80">↗</span>
                      </Link>
                    ) : (
                      m.name
                    )}
                  </h3>
                  <p className="mt-1 text-[12px] text-zinc-500">{m.role}</p>
                  <div className="mt-4 flex justify-between border-t border-white/10 pt-3 text-[12px]">
                    <span className="uppercase tracking-widest text-zinc-600">Dose</span>
                    <span className="text-zinc-200">{m.dose}</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-[12px]">
                    <span className="uppercase tracking-widest text-zinc-600">Evidence</span>
                    <EvidenceBar rung={m.evidenceRung} />
                  </div>
                  {m.atlasRegions?.length ? (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {m.atlasRegions.map((id) => {
                        const r = BRAIN_REGIONS.find((x) => x.id === id);
                        return (
                          <Link
                            key={id}
                            href={`/atlas?region=${id}`}
                            className="rounded-full border border-white/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-zinc-500 hover:border-cyan-400/40 hover:text-cyan-200"
                          >
                            {r?.name ?? id}
                          </Link>
                        );
                      })}
                    </div>
                  ) : null}
                  {m.alternatives?.length ? (
                    <div className="mt-3 text-[12px] text-zinc-500">
                      <p className="uppercase tracking-widest text-zinc-600">Alternatives</p>
                      <ul className="mt-1 space-y-0.5">
                        {m.alternatives.map((a) => (
                          <li key={a.name}>
                            {a.slug && memberInArchive(a.slug) ? (
                              <Link href={`/database/${a.slug}`} className="text-cyan-300">
                                {a.name}
                              </Link>
                            ) : a.slug && a.slug.includes("-") && !a.slug.includes(" ") ? (
                              <Link href={`/cognition/${a.slug}`} className="text-cyan-300">
                                {a.name}
                              </Link>
                            ) : (
                              a.name
                            )}
                            <span className="ml-2 text-zinc-600">{a.dose}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </Section>

        <Section id="works" n="01" title={<TocTitle id="works" fallback="how each one works" />}>
          <p className="text-zinc-400">{stack.worksIntro}</p>
          <CompoundRows items={stack.works} nameOf={nameOf} />
        </Section>

        <Section id="expect" n="02" title={<TocTitle id="expect" fallback="what to expect" />}>
          {stack.expectIntro ? <p className="text-zinc-400">{stack.expectIntro}</p> : null}
          <CompoundRows items={stack.expect} nameOf={nameOf} />
        </Section>

        <Section id="timing" n="03" title={<TocTitle id="timing" fallback="timing" />}>
          <p className="text-zinc-400">{stack.timingIntro}</p>
          <CompoundRows items={stack.timing} nameOf={nameOf} />
        </Section>

        <Section id="sides" n="04" title={<TocTitle id="sides" fallback="side effects to watch" />}>
          <p className="text-zinc-400">{stack.sidesIntro}</p>
          <CompoundRows items={stack.sides} nameOf={nameOf} />
        </Section>

        <Section id="evidence" n="05" title={<TocTitle id="evidence" fallback="how strong the evidence is" />}>
          <p className="text-zinc-400">{stack.evidenceIntro}</p>
          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-600">
            the ladder, low to high: cells · animals · people · randomised trials
          </p>
          <div className="mt-6 space-y-8">
            {stack.evidence.map((row) => (
              <div key={row.slug}>
                <h3 className="text-[15px] text-zinc-100">{nameOf(row.slug)}</h3>
                <ul className="mt-3 space-y-3">
                  {row.claims.map((c) => (
                    <li key={c.label}>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="text-[13px] text-zinc-300">{c.label}</span>
                        <EvidenceBar rung={c.rung} />
                      </div>
                      <p className="mt-1 text-[13px] text-zinc-500">{c.note}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="atlas" n="06" title={<TocTitle id="atlas" fallback="on the atlas" />}>
          <p className="text-zinc-400">
            These pins are where the roster actually spends its story. Open a region to see every vault compound
            that lands there — brain first, body when the cover is hepatic or endocrine.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {regions.map((r) =>
              r ? (
                <Link
                  key={r.id}
                  href={`/atlas?region=${r.id}`}
                  className="rounded-2xl border border-white/10 bg-[#101018] p-4 hover:border-cyan-400/30"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">{r.latin}</p>
                  <p className="mt-1 text-[15px] text-zinc-100">{r.name}</p>
                  <p className="mt-2 line-clamp-3 text-[12px] leading-relaxed text-zinc-500">{r.description}</p>
                </Link>
              ) : null,
            )}
            <Link
              href="/atlas?view=body"
              className="rounded-2xl border border-dashed border-white/15 p-4 hover:border-white/30"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">body atlas</p>
              <p className="mt-1 text-[15px] text-zinc-100">Liver, heart, gut, adipose</p>
              <p className="mt-2 text-[12px] text-zinc-500">
                Cover stacks live here as much as they live in cortex. Open the soma map.
              </p>
            </Link>
          </div>
        </Section>

        <Section id="references" n="07" title={<TocTitle id="references" fallback="references" />}>
          <ol className="space-y-3 text-[13px] text-zinc-400">
            {stack.references.map((r) => (
              <li key={r.n} className="flex gap-3">
                <span className="w-5 shrink-0 font-mono text-zinc-600">{r.n}</span>
                <span>
                  {r.title}
                  {r.pmid ? (
                    <>
                      {". "}
                      <a
                        href={`https://pubmed.ncbi.nlm.nih.gov/${r.pmid}/`}
                        className="text-cyan-300 hover:underline"
                        target="_blank"
                        rel="noreferrer"
                      >
                        PMID {r.pmid}
                      </a>
                    </>
                  ) : (
                    <span className="text-zinc-600"> — vault note</span>
                  )}
                </span>
              </li>
            ))}
          </ol>
        </Section>

        {related.length ? (
          <div className="mt-16">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600">nearby rosters</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-3">
              {related.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/cognition/${s.slug}`}
                    className="block rounded-2xl border border-white/10 bg-[#101018] p-4 hover:border-white/20"
                  >
                    <p className="text-[14px] text-zinc-100">
                      <StackName slug={s.slug} name={s.name} />
                    </p>
                    <p className="mt-1 line-clamp-2 text-[12px] text-zinc-500">
                      <StackDek slug={s.slug} dek={s.dek} />
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </article>
      <OnThisPage />
    </div>
  );
}

function Meta({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div className="bg-[#0c0c12] px-4 py-3">
      <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">{k}</dt>
      <dd className="mt-1 text-[14px] text-zinc-100">{v}</dd>
    </div>
  );
}

function Section({
  id,
  n,
  title,
  children,
}: {
  id: string;
  n: string;
  title: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 mt-14">
      <h2 className="text-[1.15rem] text-zinc-100">
        <span className="mr-2 font-mono text-[11px] text-zinc-600">{n}</span>
        {title}
      </h2>
      <div className="mt-4 space-y-4 text-[14px] leading-relaxed">{children}</div>
    </section>
  );
}

function CompoundRows({
  items,
  nameOf,
}: {
  items: { slug: string; body: string }[];
  nameOf: (slug: string) => string;
}) {
  return (
    <div className="mt-6 space-y-5">
      {items.map((row) => (
        <div key={row.slug} className="grid gap-2 sm:grid-cols-[140px_1fr] sm:gap-6">
          {memberInArchive(row.slug) ? (
            <Link href={`/database/${row.slug}`} className="text-[14px] text-zinc-200 hover:text-cyan-300">
              {nameOf(row.slug)}
            </Link>
          ) : (
            <p className="text-[14px] text-zinc-200">{nameOf(row.slug)}</p>
          )}
          <p className="text-zinc-400">{row.body}</p>
        </div>
      ))}
    </div>
  );
}
