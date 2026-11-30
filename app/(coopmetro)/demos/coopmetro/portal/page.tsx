import type { Metadata } from "next";
import { ConceptBar, CoopFooter, CoopHeader } from "@/components/coopmetro/Chrome";
import { ContactPanel, Toaster } from "@/components/coopmetro/Live";
import { Portal } from "@/components/coopmetro/Portal";

// Same rules as the concept home: a pitch, never indexed or listed.
export const metadata: Metadata = {
  title: "Coopmetro · conceito do portal do cooperado (não oficial)",
  description: "Proposta de portal do cooperado no mesmo visual do novo site. Demonstração, não é o portal oficial.",
  openGraph: { title: "Coopmetro · conceito do portal do cooperado", description: "Proposta de portal do cooperado no mesmo visual do novo site. Conceito, não é o portal oficial.", type: "website", locale: "pt_BR" },
  twitter: { card: "summary_large_image" },
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function Page() {
  return (
    <div className="cm" id="topo">
      <ConceptBar />
      <CoopHeader onHome={false} />
      <main className="cm-portal-main">
        <Portal />
      </main>
      <CoopFooter />
      <ContactPanel />
      <Toaster />
    </div>
  );
}
