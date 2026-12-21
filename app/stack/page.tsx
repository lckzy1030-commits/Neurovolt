import type { Metadata } from "next";
import { ArchivePage } from "@/components/layout/ArchivePage";
import { StackHub } from "@/components/stack/StackHub";

export const metadata: Metadata = {
  title: "Stacks · NeuroVault",
  description:
    "Protocol stacks grouped by goal, stimulant load, and route. Every compound links to its fiche.",
};

export default function StackPage() {
  return (
    <ArchivePage wide>
      <StackHub />
    </ArchivePage>
  );
}
