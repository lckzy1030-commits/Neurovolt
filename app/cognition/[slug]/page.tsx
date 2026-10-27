import { notFound } from "next/navigation";
import { COGNITION_STACKS, getCognitionStack } from "@/data/cognition";
import { ArchivePage } from "@/components/layout/ArchivePage";
import { StackSheet } from "@/components/cognition/StackSheet";

export function generateStaticParams() {
  return COGNITION_STACKS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const stack = getCognitionStack(slug);
  if (!stack) return { title: "Cognition" };
  return {
    title: `${stack.name} · Cognition`,
    description: stack.dek,
  };
}

export default async function CognitionStackPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const stack = getCognitionStack(slug);
  if (!stack) notFound();
  return (
    <ArchivePage wide>
      <StackSheet stack={stack} />
    </ArchivePage>
  );
}
