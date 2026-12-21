import type { Metadata } from "next";
import { ArchivePage } from "@/components/layout/ArchivePage";
import { RelatedTools } from "@/components/layout/RelatedTools";
import { E2Calculator } from "@/components/tools/E2Calculator";

export const metadata: Metadata = {
  title: "E2 Calculator · NeuroVault",
  description:
    "Estimated serum estradiol for a weekly testosterone dose, alone or with boldenone, aromasin or arimidex. Built on Bhasin 2001, Lakshman 2010 and the male aromatase inhibitor trials.",
};

export default function E2CalculatorPage() {
  return (
    <ArchivePage wide>
      <E2Calculator />
      <RelatedTools exclude="/e2-calculator" />
    </ArchivePage>
  );
}
