import type { Metadata } from "next";
import { Suspense } from "react";
import { ArchivePage } from "@/components/layout/ArchivePage";
import { StackBuilder } from "@/components/cognition/StackBuilder";

export const metadata: Metadata = {
  title: "Stack builder · NeuroVault",
  description: "Sandbox a 2–8 compound job map against the vault mix rules. Not a protocol.",
};

export default function BuilderPage() {
  return (
    <ArchivePage>
      <Suspense fallback={<p className="text-zinc-500">Loading builder…</p>}>
        <StackBuilder />
      </Suspense>
    </ArchivePage>
  );
}
