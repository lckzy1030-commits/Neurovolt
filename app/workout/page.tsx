import type { Metadata } from "next";
import { ArchivePage } from "@/components/layout/ArchivePage";
import { WorkoutHub } from "@/components/workout/WorkoutHub";

export const metadata: Metadata = {
  title: "Entraînement — NeuroVault",
  description: "Démarre une séance vide ou une routine. Tracking de séries, repos, volume.",
};

export default async function WorkoutPage({
  searchParams,
}: {
  searchParams: Promise<{ done?: string }>;
}) {
  const { done } = await searchParams;
  return (
    <ArchivePage>
      <WorkoutHub justFinished={done === "1"} />
    </ArchivePage>
  );
}
