import "./globals.css";
import type { Metadata } from "next";
import { NotFoundPage } from "@/components/NotFound";
import { fontVars } from "@/lib/fonts";
import { themeInitScript } from "@/lib/theme";

// Any URL that matches no route at all. The app has one root layout per site, so this page
// brings its own html, fonts and theme. It can't know the language, so it opens in Portuguese
// with a line pointing to the English home.
export const metadata: Metadata = { title: "Página não encontrada · Gabi Garcia", robots: { index: false } };

export default function GlobalNotFound() {
  return (
    <html lang="pt-BR" className={fontVars} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <NotFoundPage lang="pt" />
      </body>
    </html>
  );
}
