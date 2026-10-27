import type { Metadata } from "next";
import { ArchivePage } from "@/components/layout/ArchivePage";
import { ProfileHub } from "@/components/profile/ProfileHub";

export const metadata: Metadata = {
  title: "Profil — NeuroVault",
  description: "Ton compte NeuroVault. Abonnement Free ou Pro, mascotte, historique réel.",
};

export default function ProfilPage() {
  return (
    <ArchivePage>
      <ProfileHub tab="profil" />
    </ArchivePage>
  );
}
