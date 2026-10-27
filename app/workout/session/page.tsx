import type { Metadata } from "next";
import { ArchivePage } from "@/components/layout/ArchivePage";
import { ActiveSession } from "@/components/workout/ActiveSession";

export const metadata: Metadata = {
  title: "Séance en cours — NeuroVault",
  description: "Séance active : séries, validation, volume, repos.",
};

export default function WorkoutSessionPage() {
  return (
    <ArchivePage>
      <ActiveSession />
    </ArchivePage>
  );
}
