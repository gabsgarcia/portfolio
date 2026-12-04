import type { CoverKind } from "@/content/projects";
import { Posture } from "@/components/prumo/Posture";
import { playersFont } from "@/lib/playersFont";

// Drawn covers: a faithful sketch of each product's main screen, made in
// HTML so it stays sharp and themed. Swap for real screenshots any time
// by rendering an <Image> here instead.

export function Cover({ kind, lang }: { kind: CoverKind; lang: "pt" | "en" }) {
  if (kind === "rongalong") return <RongAlongCover lang={lang} />;
  if (kind === "kissa") return <KissaCover />;
  if (kind === "prumo") return <PrumoCover lang={lang} />;
  return <PlayersCover />;
}

function RongAlongCover({ lang }: { lang: "pt" | "en" }) {
  const unsure = lang === "pt" ? "IA em dúvida" : "AI unsure";
  return (
    <div className="cover cover--rong" aria-hidden="true">
      <div className="rong-line">
        <span className="rong-th" lang="th">ฉันรักเธอ</span>
        <span className="rong-rom" lang="th-Latn">chan rak thoe</span>
        <span className="rong-en" lang="en">I love you</span>
      </div>
      <div className="rong-line rong-line--unsure">
        <span className="rong-th" lang="th">ใจของฉัน</span>
        <span className="rong-rom" lang="th-Latn">
          <mark>jai</mark> khoong chan
        </span>
        <span className="rong-flag">⚠ {unsure}</span>
      </div>
      <div className="rong-line rong-line--dim">
        <span className="rong-th" lang="th">เธออออ~</span>
        <span className="rong-rom" lang="th-Latn">thoe~</span>
      </div>
    </div>
  );
}

// The Kissa demo in miniature: its own palette (paper, matcha, hanko red), not the portfolio's.
const kissaRows = [
  ["Matcha latte", "22"],
  ["Tamago sando", "28"],
  ["Dorayaki", "14"],
];

function KissaCover() {
  const rows = kissaRows;
  return (
    <div className="cover cover--kissa" aria-hidden="true">
      <div className="kissa-cv-top">
        <span className="kissa-cv-stamp" lang="ja">喫<br />茶</span>
        <span className="kissa-cv-name">Kissa</span>
      </div>
      <ul className="kissa-cv-menu">
        {rows.map(([n, p]) => (
          <li key={n}>
            <span>{n}</span>
            <i />
            <span>R$ {p}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// The Prumo demo in miniature: graph paper, the spine plate and one chat exchange.
function PrumoCover({ lang }: { lang: "pt" | "en" }) {
  const q = lang === "pt" ? "Tenho hérnia, posso fazer?" : "I have a herniated disc, can I do it?";
  const a = lang === "pt" ? "Na maioria dos casos, pode. A avaliação define o que fazer no seu caso." : "In most cases, yes. The assessment decides what is right for you.";
  return (
    <div className="cover cover--prumo" aria-hidden="true">
      <svg className="prumo-cv-spine" viewBox="96 20 120 610">
        <path className="prumo-cv-line" d="M150 6V630" />
        <Posture pose={1} landmarks={false} />
      </svg>
      <div className="prumo-cv-chat">
        <span className="prumo-cv-name">Prumo</span>
        <p className="prumo-cv-you">{q}</p>
        <p className="prumo-cv-bot">{a}</p>
      </div>
    </div>
  );
}

// Players4Players in miniature: its pixel-art city at dusk, an arcade heading,
// one session card and a chat line. Its own palette, like the app, in both themes.
const skyline = [
  [0, 46, 14, 18], [14, 38, 10, 26], [24, 50, 16, 14], [40, 30, 8, 34], [48, 42, 14, 22],
  [62, 34, 12, 30], [74, 48, 10, 16], [84, 26, 10, 38], [94, 40, 14, 24], [108, 46, 12, 18],
  [120, 32, 10, 32], [130, 44, 16, 20], [146, 36, 10, 28], [156, 50, 4, 14],
];
const windows = [[16, 42], [26, 54], [42, 34], [42, 42], [64, 38], [86, 30], [86, 40], [96, 44], [122, 36], [132, 48], [148, 40]];

function PlayersCover() {
  return (
    <div className={`cover cover--players ${playersFont.variable}`} aria-hidden="true">
      <svg className="p4p-city" shapeRendering="crispEdges">
        <defs>
          {/* One block of city, tiled across the cover so the pixels stay square at any width. */}
          <pattern id="p4p-city" width="160" height="64" patternUnits="userSpaceOnUse" patternTransform="scale(1.5)">
            {skyline.map(([x, y, w, h]) => (
              <rect key={x} x={x} y={y} width={w} height={h} />
            ))}
            {windows.map(([x, y]) => (
              <rect key={`${x}-${y}`} className="p4p-win" x={x} y={y} width={2} height={2} />
            ))}
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#p4p-city)" />
      </svg>
      <p className="p4p-title">Join a Game Session</p>
      <div className="p4p-card">
        <span className="p4p-thumb">
          <i /><i /><i /><i />
        </span>
        <span className="p4p-info">
          <b>Friday raid</b>
          <span>Dec 11 · 8:00 PM</span>
          <span className="p4p-players">
            <i /><i /><i /> 3 players
          </span>
        </span>
      </div>
      <p className="p4p-chat">
        <b>ward</b> Who&apos;s in for Friday?
      </p>
    </div>
  );
}
