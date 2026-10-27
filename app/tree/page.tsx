import { ArchivePage } from "@/components/layout/ArchivePage";
import { PageHero } from "@/components/layout/PageHero";
import { CompoundTree } from "@/components/tree/CompoundTree";

export default function TreePage() {
  return (
    <ArchivePage wide>
      <PageHero
        kicker="Sorting tool"
        title="compound tree"
        dek="Start at the vault. Open a family, then a group, then the molecule. Counts are live from the corpus."
      />
      <CompoundTree />
    </ArchivePage>
  );
}
