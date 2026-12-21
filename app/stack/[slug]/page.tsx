import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArchivePage } from "@/components/layout/ArchivePage";
import { ProtocolSheet } from "@/components/stack/ProtocolSheet";
import { getProtocolStack, PROTOCOL_STACKS } from "@/data/stacks";

export function generateStaticParams() {
  return PROTOCOL_STACKS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const stack = getProtocolStack(slug);
  if (!stack) return { title: "Stacks" };
  return {
    title: `${stack.name} · Stacks`,
    description: stack.dek,
  };
}

export default async function ProtocolStackPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const stack = getProtocolStack(slug);
  if (!stack) notFound();
  return (
    <ArchivePage wide>
      <ProtocolSheet stack={stack} />
    </ArchivePage>
  );
}
