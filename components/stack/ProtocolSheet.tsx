"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  archiveTally,
  memberInArchive,
  relatedProtocols,
  type ProtocolStack,
} from "@/data/stacks";
import { PROTOCOL_GOAL_LABEL, PROTOCOL_STIM_LABEL, PROTOCOL_TOC } from "@/data/stacks/types";
import { MoleculeMark } from "@/components/cognition/MoleculeMark";

export function ProtocolSheet({ stack }: { stack: ProtocolStack }) {
  const { total, inArchive } = archiveTally(stack);
  const related = relatedProtocols(stack);
  const hidden = new Set(stack.hiddenSections ?? []);
  const titles = stack.sectionTitles ?? {};
  const toc = PROTOCOL_TOC.filter((t) => {
    if (t.id === "works" && (hidden.has("why") || !stack.whyItWorks)) return false;
    if (t.id === "together" && (hidden.has("together") || !stack.synergy)) return false;
    if (t.id === "sides" && !stack.sideEffects) return false;
    if (t.id === "faq" && !stack.faq.length) return false;
    if (t.id === "mitigations" && !stack.mitigations.length) return false;
    if (t.id === "tools" && !stack.tools.length) return false;
    return true;
  });

  return (
    <div className="flex gap-12">
      <article className="min-w-0 flex-1">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600">
          <Link href="/stack" className="hover:text-zinc-400">
            ← stacks
          </Link>
          <span className="mx-2">/</span>
          {stack.slug}
        </p>
        <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
          {PROTOCOL_GOAL_LABEL[stack.goal]}
          <span className="ml-3 rounded border border-white/10 px-2 py-0.5">{total} compounds</span>
          <span className="ml-3 rounded border border-white/10 px-2 py-0.5">{PROTOCOL_STIM_LABEL[stack.stim]}</span>
          <span className="ml-3 rounded border border-white/10 px-2 py-0.5">{stack.route}</span>
        </p>
        <h1 className="mt-3 text-[2.4rem] font-medium tracking-tight text-zinc-50">{stack.name}</h1>
        <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-zinc-400">{stack.dek}</p>

        <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/5 sm:grid-cols-3">
          <Meta k="Compounds" v={String(total)} />
          <Meta k="In our archive" v={`${inArchive} of ${total}`} />
          <Meta k="Stimulant" v={PROTOCOL_STIM_LABEL[stack.stim]} />
        </dl>

        <Section id="compounds" n="00" title="the compounds">
          <div className="grid gap-3 sm:grid-cols-2">
            {stack.compounds.map((m, i) => {
              const inArc = memberInArchive(m.slug);
              return (
                <div key={`${m.slug}-${i}`} className="rounded-2xl border border-white/10 bg-[#101018] p-4">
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
                  {m.role ? <p className="mt-1 text-[12px] text-zinc-500">{m.role}</p> : null}
                  {m.dose ? (
                    <div className="mt-4 flex justify-between border-t border-white/10 pt-3 text-[12px]">
                      <span className="uppercase tracking-widest text-zinc-600">Dose</span>
                      <span className="text-right text-zinc-200">{m.dose}</span>
                    </div>
                  ) : null}
                  {m.admin ? (
                    <div className="mt-2 flex items-start justify-between gap-3 text-[12px]">
                      <span className="uppercase tracking-widest text-zinc-600">Admin</span>
                      <span className="text-right text-zinc-400">{m.admin}</span>
                    </div>
                  ) : null}
                  {m.does ? <p className="mt-3 text-[13px] leading-relaxed text-zinc-400">{m.does}</p> : null}
                  {m.swaps.length ? (
                    <div className="mt-3 text-[12px] text-zinc-500">
                      <p className="uppercase tracking-widest text-zinc-600">Swaps</p>
                      <ul className="mt-1 space-y-1">
                        {m.swaps.map((a) => (
                          <li key={a.slug}>
                            {memberInArchive(a.slug) ? (
                              <Link href={`/database/${a.slug}`} className="text-cyan-300">
                                {a.name}
                              </Link>
                            ) : (
                              a.name
                            )}
                            {a.note ? <span className="ml-2 text-zinc-600">{a.note}</span> : null}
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

        {toc.some((t) => t.id === "works") ? (
          <Section id="works" n="01" title={titles.why ?? "why it works"}>
            <p className="text-zinc-400">{stack.whyItWorks}</p>
          </Section>
        ) : null}

        {toc.some((t) => t.id === "together") ? (
          <Section id="together" n="02" title={titles.together ?? "how they sit together"}>
            <p className="text-zinc-400">{stack.synergy}</p>
          </Section>
        ) : null}

        {toc.some((t) => t.id === "sides") ? (
          <Section id="sides" n="03" title={titles.sides ?? "side effects to watch"}>
            <p className="whitespace-pre-wrap text-zinc-400">{stack.sideEffects}</p>
          </Section>
        ) : null}

        {toc.some((t) => t.id === "faq") ? (
          <Section id="faq" n="04" title={titles.faq ?? "questions"}>
            <dl className="space-y-5">
              {stack.faq.map((item) => (
                <div key={item.q}>
                  <dt className="text-[14px] text-zinc-100">{item.q}</dt>
                  <dd className="mt-1 text-zinc-400">{item.a}</dd>
                </div>
              ))}
            </dl>
          </Section>
        ) : null}

        {toc.some((t) => t.id === "mitigations") ? (
          <Section id="mitigations" n="05" title={titles.mitigations ?? "mitigations"}>
            <NoteList items={stack.mitigations} />
          </Section>
        ) : null}

        {toc.some((t) => t.id === "tools") ? (
          <Section id="tools" n="06" title={titles.tools ?? "supporting tools"}>
            <NoteList items={stack.tools} />
          </Section>
        ) : null}

        {related.length ? (
          <div className="mt-16">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600">nearby protocols</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-3">
              {related.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/stack/${s.slug}`}
                    className="block rounded-2xl border border-white/10 bg-[#101018] p-4 hover:border-white/20"
                  >
                    <p className="text-[14px] text-zinc-100">{s.name}</p>
                    <p className="mt-1 line-clamp-2 text-[12px] text-zinc-500">{s.dek}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </article>
      <OnThisPage items={toc} />
    </div>
  );
}

function NoteList({ items }: { items: { slug?: string; name: string; note: string }[] }) {
  return (
    <ul className="space-y-4">
      {items.map((item) => (
        <li key={`${item.slug ?? item.name}-${item.note.slice(0, 24)}`}>
          <p className="text-[14px] text-zinc-100">
            {item.slug && memberInArchive(item.slug) ? (
              <Link href={`/database/${item.slug}`} className="hover:text-cyan-300">
                {item.name}
              </Link>
            ) : (
              item.name
            )}
          </p>
          {item.note ? <p className="mt-1 text-zinc-400">{item.note}</p> : null}
        </li>
      ))}
    </ul>
  );
}

function Meta({ k, v }: { k: string; v: string }) {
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

function OnThisPage({ items }: { items: { id: string; label: string }[] }) {
  const ids = useMemo(() => items.map((t) => t.id), [items]);
  const [active, setActive] = useState(ids[0] ?? "");

  useEffect(() => {
    const nodes = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: [0, 0.25, 1] },
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [ids]);

  if (!items.length) return null;

  return (
    <nav className="sticky top-20 hidden w-52 shrink-0 xl:block" aria-label="On this page">
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600">On this page</p>
      <ul className="mt-3 space-y-2">
        {items.map((t) => (
          <li key={t.id}>
            <a
              href={`#${t.id}`}
              className={`block text-[12px] ${active === t.id ? "text-zinc-100" : "text-zinc-500 hover:text-zinc-300"}`}
            >
              {t.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
