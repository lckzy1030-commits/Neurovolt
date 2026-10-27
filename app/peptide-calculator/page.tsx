import { ArchivePage } from "@/components/layout/ArchivePage";
import { RelatedTools } from "@/components/layout/RelatedTools";
import { PeptideCalculator } from "@/components/tools/PeptideCalculator";

export default function PeptidePage() {
  return (
    <ArchivePage wide>
      <PeptideCalculator />
      <RelatedTools exclude="/peptide-calculator" />
    </ArchivePage>
  );
}
