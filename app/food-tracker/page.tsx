import type { Metadata } from "next";
import { ArchivePage } from "@/components/layout/ArchivePage";
import { RelatedTools } from "@/components/layout/RelatedTools";
import { FoodTracker } from "@/components/food/FoodTracker";

export const metadata: Metadata = {
  title: "Food Tracker — NeuroVault",
  description: "Objectifs du jour. Un refeed les réécrit : calories, protéines, glucides, lipides.",
};

export default function FoodTrackerPage() {
  return (
    <ArchivePage>
      <FoodTracker />
      <RelatedTools exclude="/food-tracker" />
    </ArchivePage>
  );
}
