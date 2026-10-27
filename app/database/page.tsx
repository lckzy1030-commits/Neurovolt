import { ArchivePage } from "@/components/layout/ArchivePage";
import { DatabaseBrowser } from "@/components/database/DatabaseBrowser";

export default async function DatabasePage({
  searchParams,
}: {
  searchParams: Promise<{ family?: string }>;
}) {
  const sp = await searchParams;
  const family = typeof sp.family === "string" ? sp.family : "";
  return (
    <ArchivePage wide>
      <DatabaseBrowser key={family} initialFamily={family} />
    </ArchivePage>
  );
}
