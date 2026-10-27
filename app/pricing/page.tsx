import type { Metadata } from "next";
import { PricingView } from "@/components/pricing/PricingView";

export const metadata: Metadata = {
  title: "Pro — NeuroVault",
  description: "Passe Pro. Refeed illimité, score métabolique, analytics, mascotte. 7,99€ / mois, sans engagement.",
};

export default async function PricingPage({
  searchParams,
}: {
  searchParams: Promise<{ checkout?: string }>;
}) {
  const { checkout } = await searchParams;
  return <PricingView checkout={checkout} />;
}
