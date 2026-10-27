import type { Metadata } from "next";
import { ArchivePage } from "@/components/layout/ArchivePage";
import { RelatedTools } from "@/components/layout/RelatedTools";
import { RefeedCalculator } from "@/components/tools/RefeedCalculator";

export const metadata: Metadata = {
  title: "Refeed — NeuroVault",
  description: "Calcule un jour refeed (kcal + macros). Free : 2 / semaine. Pro : illimité + historique.",
};

export default function RefeedPage() {
  return (
    <ArchivePage>
      <RefeedCalculator />
      <RelatedTools exclude="/refeed" />
    </ArchivePage>
  );
}
