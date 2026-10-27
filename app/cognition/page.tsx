import type { Metadata } from "next";
import { ArchivePage } from "@/components/layout/ArchivePage";
import { CognitionHub } from "@/components/cognition/CognitionHub";

export const metadata: Metadata = {
  title: "Cognition · NeuroVault",
  description:
    "Nootropic stacks with an evidence ladder: what it does, what to expect, timing, sides, and how sure we are.",
};

export default function CognitionPage() {
  return (
    <ArchivePage wide>
      <CognitionHub />
    </ArchivePage>
  );
}
