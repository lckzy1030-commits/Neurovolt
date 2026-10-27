"use client";

import { STACK_COPY_FR, STACK_CATEGORY_LABEL_FR, STIMULANT_LABEL_FR, TOC_FR } from "@/data/cognition/copy-fr";
import { STACK_CATEGORY_LABEL, STIMULANT_LABEL, type CognitionStack, type StimulantLoad } from "@/data/cognition";
import { useLocale } from "@/components/i18n/LocaleRoot";

export function useStackCopy(stack: Pick<CognitionStack, "slug" | "name" | "dek" | "note">) {
  const { locale } = useLocale();
  const fr = STACK_COPY_FR[stack.slug];
  if (locale === "fr" && fr) {
    return { name: fr.name, dek: fr.dek, note: fr.note ?? stack.note };
  }
  return { name: stack.name, dek: stack.dek, note: stack.note };
}

export function StackHeadline({ stack }: { stack: Pick<CognitionStack, "slug" | "name" | "dek" | "note"> }) {
  const { name, dek, note } = useStackCopy(stack);
  return (
    <>
      <h1 className="mt-3 text-[2.4rem] font-medium tracking-tight text-zinc-50">{name}</h1>
      <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-zinc-400">{dek}</p>
      {note ? (
        <p className="mt-6 max-w-2xl rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.04] px-4 py-3 text-[14px] leading-relaxed text-zinc-300">
          {note}
        </p>
      ) : null}
    </>
  );
}

export function StackName({ slug, name }: { slug: string; name: string }) {
  const { locale } = useLocale();
  const fr = STACK_COPY_FR[slug];
  return <>{locale === "fr" && fr ? fr.name : name}</>;
}

export function StackDek({ slug, dek }: { slug: string; dek: string }) {
  const { locale } = useLocale();
  const fr = STACK_COPY_FR[slug];
  return <>{locale === "fr" && fr ? fr.dek : dek}</>;
}

export function CategoryLabel({ id }: { id: string }) {
  const { locale } = useLocale();
  if (locale === "fr" && STACK_CATEGORY_LABEL_FR[id]) return <>{STACK_CATEGORY_LABEL_FR[id]}</>;
  return <>{STACK_CATEGORY_LABEL[id as keyof typeof STACK_CATEGORY_LABEL] ?? id}</>;
}

export function StimLabel({ load }: { load: StimulantLoad }) {
  const { locale } = useLocale();
  if (locale === "fr") return <>{STIMULANT_LABEL_FR[load]}</>;
  return <>{STIMULANT_LABEL[load]}</>;
}

export function TocTitle({ id, fallback }: { id: string; fallback: string }) {
  const { locale } = useLocale();
  return <>{locale === "fr" && TOC_FR[id] ? TOC_FR[id] : fallback}</>;
}


