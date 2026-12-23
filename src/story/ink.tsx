// The drawing kit. Scenes are plain SVG built from these: the engine finds
// the marks and draws them as the line reaches them.
//
//   <Build near={[x, y]} span={300}>   an object. It starts drawing when the line
//                                      passes closest to x/y, and takes `span`
//                                      units of the line to finish. Its marks are
//                                      drawn one after another, in order.
//     <path className="ink" … />       a stroke that draws itself
//     <Wash … />, data-fade            colour that blooms in
//     <Hand … />, data-write           handwriting that writes itself
//   </Build>
//
// Once an object is finished it stays, and its idle classes start (sway,
// float, breathe, drift, twinkle: see story.css).

import type { CSSProperties, ReactNode, SVGProps } from "react";
import type { InkDrawing, Point } from "./types";

type BuildProps = {
  near: Point;
  /** Units of the line it takes to draw this. */
  span?: number;
  /** Start this many units after the line passes `near`. */
  after?: number;
  children: ReactNode;
} & Omit<SVGProps<SVGGElement>, "near">;

export function Build({ near, span = 260, after = 0, children, ...rest }: BuildProps) {
  return (
    <g data-near={`${near[0]} ${near[1]}`} data-span={span} data-after={after} {...rest}>
      {children}
    </g>
  );
}

/** Small repeatable randomness, so a drawing wobbles the same way every time. */
export function rng(seed: number) {
  let a = (seed * 2654435761) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const f = (n: number) => n.toFixed(1);

/** A straight line as a hand would draw it: a slight bow, a slight overshoot. */
export function handLine(x1: number, y1: number, x2: number, y2: number, seed = 1, over = 3) {
  const r = rng(seed);
  const len = Math.hypot(x2 - x1, y2 - y1) || 1;
  const ux = (x2 - x1) / len;
  const uy = (y2 - y1) / len;
  const bow = (r() - 0.5) * Math.min(5, len * 0.018);
  const o1 = r() * over;
  const o2 = r() * over;
  const at = (t: number, b: number) => `${f(x1 + (x2 - x1) * t - uy * b)} ${f(y1 + (y2 - y1) * t + ux * b)}`;
  return `M${f(x1 - ux * o1)} ${f(y1 - uy * o1)}C${at(0.33, bow)} ${at(0.66, bow * (0.4 + r()))} ${f(x2 + ux * o2)} ${f(y2 + uy * o2)}`;
}

/** A circle drawn in one go, ending just past where it began. */
export function handCircle(cx: number, cy: number, r: number, seed = 1) {
  const rand = rng(seed);
  const start = rand() * Math.PI * 2;
  const n = 8;
  const total = Math.PI * 2 + 0.22;
  const pts = Array.from({ length: n + 1 }, (_, i) => {
    const a = start + (total * i) / n;
    const rr = r * (1 + (rand() - 0.5) * 0.035);
    return { x: cx + Math.cos(a) * rr, y: cy + Math.sin(a) * rr, a };
  });
  const h = (4 / 3) * Math.tan(total / n / 4) * r;
  return pts.slice(1).reduce((d, p, i) => {
    const q = pts[i];
    return `${d}C${f(q.x - Math.sin(q.a) * h)} ${f(q.y + Math.cos(q.a) * h)} ${f(p.x + Math.sin(p.a) * h)} ${f(p.y - Math.cos(p.a) * h)} ${f(p.x)} ${f(p.y)}`;
  }, `M${f(pts[0].x)} ${f(pts[0].y)}`);
}

/** A soft, uneven blot, for watercolour. */
export function blot(cx: number, cy: number, rx: number, ry = rx, seed = 1, rough = 0.12) {
  const r = rng(seed);
  const n = 9;
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (Math.PI * 2 * i) / n;
    const k = 1 + (r() - 0.5) * rough * 2;
    return [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k];
  });
  const mid = (a: number[], b: number[]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const m0 = mid(pts[n - 1], pts[0]);
  return `${pts.reduce((d, p, i) => {
    const m = mid(p, pts[(i + 1) % n]);
    return `${d}Q${f(p[0])} ${f(p[1])} ${f(m[0])} ${f(m[1])}`;
  }, `M${f(m0[0])} ${f(m0[1])}`)}Z`;
}

type SheetProps = {
  x: number;
  y: number;
  w: number;
  h: number;
  rot?: number;
  seed?: number;
  /** "none" lets the line show through. */
  fill?: "paper" | "wash" | "none";
  /** A second, looser pass of the pen. */
  double?: boolean;
  weight?: "ink" | "ink ink-fine" | "ink ink-bold";
  children?: ReactNode;
};

/** A sheet of paper, card or window frame. Children use its top-left as 0,0. */
export function Sheet({ x, y, w, h, rot = 0, seed = 1, fill = "paper", double = false, weight = "ink", children }: SheetProps) {
  const side = (s: number) => [
    handLine(0, 0, w, 0, s),
    handLine(w, 0, w, h, s + 1),
    handLine(w, h, 0, h, s + 2),
    handLine(0, h, 0, 0, s + 3),
  ];
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      {fill !== "none" && <rect width={w} height={h} className={fill === "wash" ? "tint-wash" : "tint-paper"} data-fade />}
      {side(seed).map((d, i) => (
        <path key={i} d={d} className={weight} />
      ))}
      {double && side(seed + 40).map((d, i) => <path key={i} d={d} className="ink ink-fine" transform={`translate(${i % 2 ? 2 : -1.5} ${i % 2 ? -1.5 : 2})`} />)}
      {children}
    </g>
  );
}

/** Lines of "writing" on a sheet. */
export function Scribble({ x, y, w, rows = 3, gap = 12, seed = 1, className = "ink ink-fine" }: { x: number; y: number; w: number; rows?: number; gap?: number; seed?: number; className?: string }) {
  const r = rng(seed);
  return (
    <>
      {Array.from({ length: rows }, (_, i) => (
        <path key={i} className={className} d={handLine(x, y + i * gap, x + w * (i === rows - 1 ? 0.45 + r() * 0.25 : 0.86 + r() * 0.14), y + i * gap, seed + i, 1)} />
      ))}
    </>
  );
}

type HandProps = {
  x: number;
  y: number;
  /** One entry per line. */
  lines: string[];
  size?: number;
  rot?: number;
  anchor?: "start" | "middle" | "end";
  className?: string;
};

/** A handwritten margin note. Decorative: the real copy lives in the beats. */
export function Hand({ x, y, lines, size = 30, rot = -10, anchor = "start", className = "" }: HandProps) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      {lines.map((t, i) => (
        <text key={i} data-write y={i * size * 0.98} x={i * size * 0.18} textAnchor={anchor} fontSize={size} className={`hand ${className}`}>
          {t}
        </text>
      ))}
    </g>
  );
}

/** A point on the line. */
export function Dot({ x, y, r = 4, tone = "ink" }: { x: number; y: number; r?: number; tone?: "ink" | "violet" }) {
  return <circle cx={x} cy={y} r={r} className={tone === "ink" ? "tint-ink" : "tint-violet"} data-fade />;
}

/** A lavender watercolour bloom. */
export function Wash({ x, y, r, ry, seed = 1, className = "", style, tone = "wash" }: { x: number; y: number; r: number; ry?: number; seed?: number; className?: string; style?: CSSProperties; tone?: "wash" | "violet" }) {
  return <path d={blot(x, y, r, ry ?? r, seed)} className={`tint-${tone} ${className}`} style={style} data-fade />;
}

/**
 * A traced illustration: colour blooms, the pen draws, then the solid blacks
 * and shading fill in. `from` and `to` pick a run of strokes, so one drawing
 * can be spread over several builds; the fills go with the first and last.
 */
export function Drawing({ data, from = 0, to = data.strokes.length }: { data: InkDrawing; from?: number; to?: number }) {
  const fill = (p: InkDrawing["fills"][number], i: number) => (
    <path key={`f${i}`} d={p.d} className={`tint-${p.tone === "ink" ? "solid" : p.tone}`} fillOpacity={p.o} data-fade />
  );
  const under = (p: InkDrawing["fills"][number]) => p.tone !== "ink" && p.tone !== "shade";
  return (
    <>
      {from === 0 && data.fills.filter(under).map(fill)}
      {data.strokes.slice(from, to).map((p, i) => (
        <path key={i} d={p.d} className={`ink ${p.tone && p.tone !== "ink" ? `ink-${p.tone}` : ""}`} style={{ "--w": p.w ?? 1.4 } as CSSProperties} strokeOpacity={p.o} />
      ))}
      {to >= data.strokes.length && data.fills.filter((p) => !under(p)).map(fill)}
    </>
  );
}
