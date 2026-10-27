import type { Metadata } from "next";
import { ArchivePage } from "@/components/layout/ArchivePage";
import { VaultAtlas } from "@/components/atlas/VaultAtlas";

export const metadata: Metadata = {
  title: "Atlas · NeuroVault",
  description: "Brain and body atlas — click a pin, see the vault compounds and cognition rosters that land there.",
};

type AtlasSearch = Promise<{ region?: string; view?: string }>;

export default async function AtlasPage({ searchParams }: { searchParams: AtlasSearch }) {
  const sp = await searchParams;
  const region = typeof sp.region === "string" ? sp.region : undefined;
  const view = sp.view === "body" ? "body" : "brain";
  return (
    <ArchivePage wide>
      <VaultAtlas initialRegion={region} initialView={view} />
    </ArchivePage>
  );
}
