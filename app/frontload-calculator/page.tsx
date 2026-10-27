import { ArchivePage } from "@/components/layout/ArchivePage";
import { RelatedTools } from "@/components/layout/RelatedTools";
import { FrontloadCalculator } from "@/components/tools/FrontloadCalculator";

export default function FrontloadPage() {
  return (
    <ArchivePage wide>
      <FrontloadCalculator />
      <RelatedTools exclude="/frontload-calculator" />
    </ArchivePage>
  );
}
