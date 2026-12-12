import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { copy } from "@/content/prumo";
import type { Lang } from "./i18n";
import { ogSize } from "./og";

const fontDir = join(process.cwd(), "assets/og");

const place: Record<Lang, { what: string; where: string; caption: string }> = {
  pt: { what: "pilates clínico em", where: "Funcionários, BH", caption: "fio de prumo" },
  en: { what: "clinical pilates in", where: "Funcionários, BH", caption: "plumb line" },
};

// The anatomy plate, on graph paper: a fine grid every 24px and a stronger line every 120px.
const grid = [
  "linear-gradient(rgba(31,58,110,0.12) 1px, transparent 1px)",
  "linear-gradient(90deg, rgba(31,58,110,0.12) 1px, transparent 1px)",
  "linear-gradient(rgba(31,58,110,0.07) 1px, transparent 1px)",
  "linear-gradient(90deg, rgba(31,58,110,0.07) 1px, transparent 1px)",
].join(", ");

/** Share card for the Prumo demo, in its own system: graph paper, ink-blue line, the plumb bob. */
export async function renderPrumoOg(lang: Lang) {
  const [bold, regular, label] = await Promise.all([
    readFile(join(fontDir, "SchibstedGrotesk-Bold-prumo.woff")),
    readFile(join(fontDir, "SchibstedGrotesk-Regular-prumo.woff")),
    readFile(join(fontDir, "IBMPlexSansCondensed-Medium-prumo.woff")),
  ]);
  const t = copy[lang];
  const p = place[lang];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          padding: "0 96px",
          gap: 80,
          backgroundColor: "#ebe9e3",
          backgroundImage: grid,
          backgroundSize: "120px 120px, 120px 120px, 24px 24px, 24px 24px",
          color: "#1c2232",
          fontFamily: "Schibsted Grotesk",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 120 }}>
          <svg width="120" height="460" viewBox="0 0 120 460">
            <path d="M60 0v360" stroke="#1f3a6e" strokeWidth="4" fill="none" />
            <path d="M60 360l-34 34 34 62 34-62z" stroke="#1f3a6e" strokeWidth="4" strokeLinejoin="round" fill="none" />
          </svg>
          <div style={{ marginTop: 12, fontFamily: "IBM Plex Sans Condensed", fontSize: 24, color: "#4f566a", whiteSpace: "nowrap" }}>{p.caption}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ fontSize: 150, fontWeight: 700, lineHeight: 0.95, letterSpacing: -5, color: "#1f3a6e" }}>Prumo</div>
          <div style={{ marginTop: 18, fontSize: 40, color: "#1f3a6e" }}>{`${p.what} ${p.where}`}</div>
          <div style={{ marginTop: 40, fontSize: 52, fontWeight: 700, lineHeight: 1.12, letterSpacing: -1, textWrap: "balance" }}>{t.title}</div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Schibsted Grotesk", data: bold, weight: 700, style: "normal" },
        { name: "Schibsted Grotesk", data: regular, weight: 400, style: "normal" },
        { name: "IBM Plex Sans Condensed", data: label, weight: 500, style: "normal" },
      ],
    },
  );
}
