// A person seen from the side, drawn like the stick figure a physiotherapist sketches on an
// assessment sheet: the spine is the line with small ticks for the vertebrae, the circles
// are joints, and the dots are what the plumb line is checked against (ear, shoulder, hip,
// knee, ankle). `pose` goes from 0 (head forward, rounded back) to 1 (aligned). Aligned is
// not straight: the spine keeps its natural curves.

type Pt = [number, number];
type Joints = Record<"head" | "ear" | "c7" | "t" | "l" | "s" | "sh" | "elb" | "hand" | "hip" | "knee" | "ank" | "heel" | "toe", Pt>;

export const LINE_X = 150;
export const FLOOR = 614;

const aligned: Joints = {
  head: [158, 58], ear: [150, 62], c7: [150, 116], t: [143, 205], l: [153, 300], s: [150, 368],
  sh: [152, 150], elb: [166, 256], hand: [176, 334], hip: [153, 388], knee: [155, 505], ank: [150, 602],
  heel: [138, FLOOR], toe: [196, FLOOR],
};

const slumped: Joints = {
  head: [200, 94], ear: [192, 98], c7: [164, 134], t: [129, 206], l: [140, 302], s: [150, 370],
  sh: [170, 170], elb: [190, 262], hand: [208, 342], hip: [157, 390], knee: [163, 505], ank: [150, 602],
  heel: [138, FLOOR], toe: [196, FLOOR],
};

const r = (n: number) => Math.round(n * 10) / 10;

export function joints(pose: number): Joints {
  const out = {} as Joints;
  for (const k of Object.keys(aligned) as (keyof Joints)[]) {
    out[k] = [r(slumped[k][0] + (aligned[k][0] - slumped[k][0]) * pose), r(slumped[k][1] + (aligned[k][1] - slumped[k][1]) * pose)];
  }
  return out;
}

/** Point on a Catmull-Rom curve through `pts`, with u from 0 to pts.length - 1. */
function curve(pts: Pt[], u: number): Pt {
  const i = Math.min(Math.floor(u), pts.length - 2);
  const f = u - i;
  const p0 = pts[Math.max(i - 1, 0)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(i + 2, pts.length - 1)];
  const c = (a: number, b: number, d: number, e: number) =>
    0.5 * (2 * b + (-a + d) * f + (2 * a - 5 * b + 4 * d - e) * f * f + (-a + 3 * b - 3 * d + e) * f * f * f);
  return [c(p0[0], p1[0], p2[0], p3[0]), c(p0[1], p1[1], p2[1], p3[1])];
}

const TICKS = 22;
const STEPS = 48;

export function Posture({ pose, landmarks = true }: { pose: number; landmarks?: boolean }) {
  const j = joints(pose);
  const spine: Pt[] = [j.c7, j.t, j.l, j.s];
  const last = spine.length - 1;
  const d = Array.from({ length: STEPS + 1 }, (_, n) => curve(spine, (n / STEPS) * last))
    .map(([x, y], n) => `${n ? "L" : "M"}${r(x)} ${r(y)}`)
    .join(" ");
  // Vertebra ticks point to the back (left), longer toward the lower back.
  const ticks = Array.from({ length: TICKS }, (_, n) => {
    const u = ((n + 0.5) / TICKS) * last;
    const [x, y] = curve(spine, u);
    const [x2, y2] = curve(spine, Math.min(u + 0.02, last));
    const len = Math.hypot(x2 - x, y2 - y) || 1;
    const nx = -(y2 - y) / len, ny = (x2 - x) / len; // normal
    const w = 7 + (n / TICKS) * 6;
    const side = nx < 0 ? 1 : -1;
    return `M${r(x)} ${r(y)} l${r(nx * w * side)} ${r(ny * w * side)}`;
  }).join(" ");
  const seg = (a: Pt, b: Pt) => `M${a[0]} ${a[1]} L${b[0]} ${b[1]}`;
  const neckTop: Pt = [r(j.c7[0] + (j.head[0] - j.c7[0]) * 0.45), r(j.c7[1] + (j.head[1] - j.c7[1]) * 0.45)];

  return (
    <g className="pr-person">
      <path className="pr-person-arm" d={`${seg(j.sh, j.elb)} ${seg(j.elb, j.hand)}`} />
      <path className="pr-person-limb" d={`${d} ${seg(j.c7, j.sh)} ${seg(j.c7, neckTop)} ${seg(j.s, j.hip)} ${seg(j.hip, j.knee)} ${seg(j.knee, j.ank)} ${seg(j.heel, j.toe)}`} />
      <path className="pr-person-ticks" d={ticks} />
      <circle className="pr-person-head" cx={j.head[0]} cy={j.head[1]} r="30" />
      <path className="pr-person-nose" d={`M${j.head[0] + 22} ${j.head[1] - 4} l9 7 l-8 3`} />
      {(["sh", "elb", "hip", "knee"] as const).map((k) => (
        <circle key={k} className="pr-person-joint" cx={j[k][0]} cy={j[k][1]} r="6" />
      ))}
      {landmarks &&
        (["ear", "sh", "hip", "knee", "ank"] as const).map((k, i) => (
          <circle key={k} className="pr-person-mark" cx={j[k][0]} cy={j[k][1]} r="4.5" style={{ "--i": i } as React.CSSProperties} />
        ))}
    </g>
  );
}
