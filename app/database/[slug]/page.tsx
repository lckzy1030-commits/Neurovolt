import { notFound } from "next/navigation";
import { COMPOUNDS, getCompound } from "@/data/compounds";
import { ArchivePage } from "@/components/layout/ArchivePage";
import { CompoundSheet } from "@/components/database/CompoundSheet";

export function generateStaticParams() {
  return COMPOUNDS.map((c) => ({ slug: c.slug }));
}

export default async function CompoundPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const compound = getCompound(slug);
  if (!compound) notFound();
  return (
    <ArchivePage>
      <CompoundSheet compound={compound} />
    </ArchivePage>
  );
}
