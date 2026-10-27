import { ArchivePage } from "@/components/layout/ArchivePage";
import { RelatedTools } from "@/components/layout/RelatedTools";
import { EsterConverter } from "@/components/tools/EsterConverter";

export default function EsterPage() {
  return (
    <ArchivePage>
      <EsterConverter />
      <RelatedTools exclude="/ester-calculator" />
    </ArchivePage>
  );
}
