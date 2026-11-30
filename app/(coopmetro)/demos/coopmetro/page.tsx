import type { Metadata } from "next";
import { CoopPage } from "@/components/coopmetro/CoopPage";

// A pitch for a real company, not a public demo: no indexing, no sitemap, no listing.
export const metadata: Metadata = {
  title: "Coopmetro · conceito de novo site (não oficial)",
  description: "Proposta de redesenho da página inicial da Coopmetro, com assistente de IA. Não é o site oficial.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function Page() {
  return <CoopPage />;
}
