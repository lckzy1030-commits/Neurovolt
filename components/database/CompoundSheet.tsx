import Link from "next/link";
import type { Compound } from "@/lib/types";
import { DOSE_ORIGIN_LABEL, PROTOCOL_LABEL, SYSTEM_LABEL } from "@/lib/types";
import { familyOf } from "@/lib/archive";
import { BRAIN_REGIONS } from "@/data/brain-regions";
import { stacksForCompound } from "@/data/cognition";
import { protocolsForCompound } from "@/data/stacks";
import { RelatedTools } from "@/components/layout/RelatedTools";
import { FicheSignals } from "@/components/database/FicheSignals";
import { T } from "@/components/i18n/LocaleRoot";
import { StackDek, StackName } from "@/components/cognition/StackLocale";

export function CompoundSheet({ compound }: { compound: Compound }) {
  const family = familyOf(compound);
  const regions = compound.brainRegions
    .map((b) => ({ ...b, region: BRAIN_REGIONS.find((r) => r.id === b.regionId) }))
    .filter((b) => b.region);
  const stacks = stacksForCompound(compound.slug);
  const protocols = protocolsForCompound(compound.slug);

  return (
    <article>
      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-600">
        <Link href="/database" className="hover:text-zinc-400">
          database
        </Link>
        <span className="mx-2">/</span>
        <Link href={`/database?family=${family.id}`} className="hover:text-zinc-400">
          {family.label}
        </Link>
      </p>
      <h1 className="mt-3 text-[2.4rem] font-medium tracking-tight text-zinc-50">{compound.name}</h1>
      {compound.aliases.length ? (
        <p className="mt-2 text-[14px] text-zinc-500">{compound.aliases.join(" · ")}</p>
      ) : null}
      <p className="mt-6 max-w-2xl text-[16px] leading-relaxed text-zinc-300">{compound.summary}</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {compound.systems.slice(0, 6).map((s) => (
          <Link
            key={s}
            href={`/atlas?region=${compound.brainRegions[0]?.regionId ?? "pfc"}`}
            className="rounded-full border border-white/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-zinc-500 hover:border-cyan-400/40 hover:text-cyan-200"
          >
            {SYSTEM_LABEL[s]}
          </Link>
        ))}
        <Link
          href="/tree"
          className="rounded-full border border-white/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-zinc-500 hover:text-zinc-300"
        >
          on the tree
        </Link>
        <Link
          href="/interaction-checker"
          className="rounded-full border border-white/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-zinc-500 hover:text-zinc-300"
        >
          check a mix
        </Link>
        <Link
          href={`/compare?a=${compound.slug}&b=${compound.slug === "testosterone-enanthate" ? "testosterone-cypionate" : "testosterone-enanthate"}`}
          className="rounded-full border border-white/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-zinc-500 hover:text-zinc-300"
        >
          <T k="sheet.compare" />
        </Link>
      </div>

      <dl className="mt-8 grid gap-4 sm:grid-cols-3">
        <Meta k="Half-life" v={compound.halfLife} />
        <Meta k="Routes" v={compound.routes.join(", ")} />
        <Meta k="Status" v={compound.status} />
      </dl>

      <FicheSignals compound={compound} />

      <Section title="Mechanism">
        <p>{compound.mechanism}</p>
        <p className="mt-3 text-zinc-500">{compound.mechanismDetail}</p>
        {compound.signaling ? <p className="mt-3 text-zinc-500">{compound.signaling}</p> : null}
      </Section>

      {regions.length ? (
        <Section title="On the atlas">
          <p className="mb-4 text-zinc-500">
            Pins this fiche actually claims. Open a region to see every other vault compound that lands there.
          </p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {regions.map((b) => (
              <li key={b.regionId}>
                <Link
                  href={`/atlas?region=${b.regionId}`}
                  className="block rounded-2xl border border-white/10 bg-[#101018] p-4 hover:border-cyan-400/30"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-600">
                    {b.region?.latin}
                  </p>
                  <p className="mt-1 text-[14px] text-zinc-100">{b.region?.name}</p>
                  <p className="mt-2 text-[12px] text-zinc-500">{b.why || b.effect}</p>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {protocols.length ? (
        <Section title="Protocol stacks">
          <ul className="grid gap-3 sm:grid-cols-2">
            {protocols.map((s) => (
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
        </Section>
      ) : null}

      {stacks.length ? (
        <Section title="Cognition rosters">
          <ul className="grid gap-3 sm:grid-cols-2">
            {stacks.map((s) => (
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
        </Section>
      ) : null}

      {compound.labs?.length ? (
        <Section title={<T k="sheet.labs" />}>
          <p className="mb-4 text-zinc-500">
            What this fiche actually asks a tube for. Not a panel to copy — markers the vault would watch if this were a
            medicine.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[13px]">
              <thead className="text-[11px] uppercase tracking-widest text-zinc-600">
                <tr>
                  <th className="py-2 font-normal">Marker</th>
                  <th className="py-2 font-normal">Why</th>
                  <th className="py-2 font-normal">When</th>
                </tr>
              </thead>
              <tbody>
                {compound.labs.map((lab) => (
                  <tr key={lab.marker} className="border-t border-white/5">
                    <td className="py-2 pr-3 text-zinc-100">{lab.marker}</td>
                    <td className="py-2 pr-3 text-zinc-400">{lab.why}</td>
                    <td className="py-2 text-zinc-500">{lab.when}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
      ) : null}

      {compound.protocols.length ? (
        <Section title="Logged doses">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[13px]">
              <thead className="text-[11px] uppercase tracking-widest text-zinc-600">
                <tr>
                  <th className="py-2 font-normal">Origin</th>
                  <th className="py-2 font-normal">Context</th>
                  <th className="py-2 font-normal">Range</th>
                  <th className="py-2 font-normal">Notes</th>
                </tr>
              </thead>
              <tbody>
                {compound.protocols.map((p, i) => (
                  <tr key={i} className="border-t border-white/5">
                    <td className="py-2 pr-3 text-zinc-400">
                      {p.origin ? DOSE_ORIGIN_LABEL[p.origin] : PROTOCOL_LABEL[p.level]}
                    </td>
                    <td className="py-2 pr-3">{p.context}</td>
                    <td className="py-2 pr-3 text-zinc-100">
                      {p.range} · {p.frequency}
                    </td>
                    <td className="py-2 text-zinc-500">{p.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
      ) : null}

      {compound.effects.length ? (
        <Section title="Reported effects">
          <ul className="space-y-2">
            {compound.effects.map((e) => (
              <li key={e.name} className="flex flex-wrap items-baseline gap-2">
                <span className="text-zinc-200">{e.name}</span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-600">{e.evidence}</span>
                <span className="text-[13px] text-zinc-500">{e.note}</span>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {compound.sideEffects.length ? (
        <Section title="Risks logged">
          <ul className="list-disc space-y-1 pl-5 text-zinc-400">
            {compound.sideEffects.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </Section>
      ) : null}

      {compound.precautions.length ? (
        <Section title="Precautions">
          <ul className="list-disc space-y-1 pl-5 text-zinc-400">
            {compound.precautions.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </Section>
      ) : null}

      {compound.interactions.length ? (
        <Section title="Interactions">
          <ul className="list-disc space-y-1 pl-5 text-zinc-400">
            {compound.interactions.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <p className="mt-4 text-[13px] text-zinc-500">
            Pair it on the{" "}
            <Link href="/interaction-checker" className="text-cyan-300 hover:underline">
              interaction checker
            </Link>{" "}
            to see how this fiche sits against another vault compound.
          </p>
        </Section>
      ) : null}

      {compound.sources.length ? (
        <Section title="Sources">
          <ul className="space-y-1 text-zinc-500">
            {compound.sources.map((s) => (
              <li key={s.title}>
                {s.title}
                {s.year ? ` (${s.year})` : ""}
                {s.note ? <span className="text-zinc-600"> — {s.note}</span> : null}
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <RelatedTools exclude="/database" limit={6} />
    </article>
  );
}

function Meta({ k, v }: { k: string; v: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#101018] px-4 py-3">
      <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">{k}</dt>
      <dd className="mt-1 text-[13px] text-zinc-200">{v}</dd>
    </div>
  );
}

function Section({ title, children }: { title: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-[1.15rem] text-zinc-100">{title}</h2>
      <div className="mt-3 text-[14px] leading-relaxed text-zinc-400">{children}</div>
    </section>
  );
}
