import "@/components/coopmetro/coopmetro.css";
import { coopSans } from "@/lib/coopmetroFont";
import { SITE_URL } from "@/lib/meta";

// The Coopmetro concept is its own site: own root layout, no portfolio styles or fonts.
export const metadata = { metadataBase: new URL(SITE_URL) };

export const viewport = { themeColor: "#0d5a4c" };

export default function CoopLayout({ children }: { children: React.ReactNode }) {
  return (
    <html data-scroll-behavior="smooth" lang="pt-BR" className={coopSans.variable}>
      <body style={{ margin: 0, background: "#eef1ec" }}>{children}</body>
    </html>
  );
}
