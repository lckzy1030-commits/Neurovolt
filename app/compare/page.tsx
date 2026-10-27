import type { Metadata } from "next";
import { ArchivePage } from "@/components/layout/ArchivePage";
import { CompareBoard } from "@/components/database/CompareBoard";

export const metadata: Metadata = {
  title: "Compare · NeuroVault",
  description: "Put two vault fiches on one screen — mechanism, PK, receptors, mix rule.",
};

type Search = Promise<{ a?: string; b?: string }>;

export default async function ComparePage({ searchParams }: { searchParams: Search }) {
  const sp = await searchParams;
  return (
    <ArchivePage>
      <CompareBoard initialA={sp.a} initialB={sp.b} />
    </ArchivePage>
  );
}
