import { FLOOR, joints, LINE_X, Posture } from "./Posture";

/**
 * The hero picture: plate 1 of an anatomy book. A person standing aligned, the plumb line
 * that drops beside them as the page opens, and three numbered callouts explained in the legend.
 */
export function Plate({ labels, caption }: { labels: { ear: string; spine: string; hip: string; line: string }; caption: string }) {
  const j = joints(1);
  const marks = [
    { n: 1, at: j.ear, side: 1, text: labels.ear },
    { n: 2, at: [j.t[0] - 8, j.t[1]] as const, side: -1, text: labels.spine },
    { n: 3, at: j.hip, side: 1, text: labels.hip },
  ];
  // The weight hangs well below the feet, so the line reads as a plumb line and not part of the body.
  const bobY = FLOOR + 44;
  return (
    <figure className="pr-plate">
      <svg viewBox="20 0 260 712" role="img" aria-labelledby="pr-plate-cap">
        <line x1={LINE_X} y1="0" x2={LINE_X} y2={bobY} className="pr-plumb-line" pathLength={1} />
        <Posture pose={1} />
        <path d={`M ${LINE_X} ${bobY} l -8 9 l 8 24 l 8 -24 z`} className="pr-plumb-weight" />
        {marks.map((m) => {
          const end = m.side < 0 ? 40 : 262;
          const start = m.at[0] + (m.side < 0 ? -10 : 10);
          return (
            <g key={m.n} className="pr-callout">
              <line x1={start} y1={m.at[1]} x2={end + (m.side < 0 ? 12 : -12)} y2={m.at[1]} />
              <circle cx={end} cy={m.at[1]} r="11" />
              <text x={end} y={m.at[1] + 4} textAnchor="middle">
                {m.n}
              </text>
            </g>
          );
        })}
        <text className="pr-plate-tag" x={LINE_X + 14} y={bobY + 28}>
          {labels.line}
        </text>
      </svg>
      <figcaption id="pr-plate-cap">
        <p>{caption}</p>
        <ol className="pr-legend">
          {marks.map((m) => (
            <li key={m.n}>
              <span className="pr-legend-n" aria-hidden="true">
                {m.n}
              </span>
              {m.text}
            </li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}
