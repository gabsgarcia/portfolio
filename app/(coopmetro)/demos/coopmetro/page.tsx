import type { Metadata } from "next";
import { CoopPage } from "@/components/coopmetro/CoopPage";

// A pitch for a real company, not a public demo: no indexing, no sitemap, no listing.
export const metadata: Metadata = {
  title: "Coopmetro · conceito de novo site (não oficial)",
  description: "Proposta de redesenho da página inicial da Coopmetro, com assistente de IA. Não é o site oficial.",
  openGraph: { title: "Coopmetro · conceito de novo site", description: "Proposta de novo site para a Coopmetro, com assistente de IA. Conceito, não é o site oficial.", type: "website", locale: "pt_BR" },
  twitter: { card: "summary_large_image" },
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function Page() {
  return <CoopPage />;
}
