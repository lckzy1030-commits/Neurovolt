import type { Metadata } from "next";
import { ArchivePage } from "@/components/layout/ArchivePage";
import { ProfileHub } from "@/components/profile/ProfileHub";

export const metadata: Metadata = {
  title: "Analyses — NeuroVault",
  description: "Calories, macros, volume et séances — chaque carte lit sa propre donnée.",
};

export default function AnalysesPage() {
  return (
    <ArchivePage>
      <ProfileHub tab="analyses" />
    </ArchivePage>
  );
}
