// Small tools shared by the six drawings on the Interfaces wall.

import type { CSSProperties, ReactNode } from "react";
import { blot, Dot, rng } from "../../ink";

const f = (n: number) => n.toFixed(1);
const RAD = Math.PI / 180;

/** CSS variables as a style: line weight (--w), tempo (--t), delay (--d), amount (--a). */
export const vars = (v: Record<`--${string}`, string | number>) => v as CSSProperties;

/**
 * A stop on a flowing stroke: where the pen is and which way it is heading
 * (0 = right, 90 = down). `turn` makes a corner: it leaves in that direction.
 */
export type Knot = readonly [x: number, y: number, heading: number, turn?: number];

/** One unhurried stroke through a list of knots. */
export function flow(knots: readonly Knot[]) {
  return knots.slice(1).reduce((d, [x, y, heading], i) => {
    const [px, py, arrived, turn] = knots[i];
    const leave = (turn ?? arrived) * RAD;
    const arrive = heading * RAD;
    const reach = Math.hypot(x - px, y - py) * 0.39;
    return `${d}C${f(px + Math.cos(leave) * reach)} ${f(py + Math.sin(leave) * reach)} ${f(x - Math.cos(arrive) * reach)} ${f(y - Math.sin(arrive) * reach)} ${f(x)} ${f(y)}`;
  }, `M${f(knots[0][0])} ${f(knots[0][1])}`);
}

/** The later projects share one view: their drawings, and the line through them, are this much smaller. */
const SMALL = { scale: 0.62, from: 2760, x: 2800, y: 96 };
export const smaller = ([x, y, ...way]: Knot): Knot => [SMALL.x + (x - SMALL.from) * SMALL.scale, SMALL.y + y * SMALL.scale, ...way];

/** Loose parallel shading inside a box, leaning to the right by `lean`. */
export function hatch(x: number, y: number, w: number, h: number, gap = 5, lean = 6, seed = 1) {
  const r = rng(seed);
  const strokes = Array.from({ length: Math.floor(w / gap) + 1 }, (_, i) => {
    const at = x + i * gap;
    return `M${f(at + r() * 1.5)} ${f(y + h - r() * h * 0.18)}L${f(at + lean + r() * 1.5)} ${f(y + r() * h * 0.18)}`;
  });
  return strokes.join("");
}

export const roundRect = (x: number, y: number, w: number, h: number, r: number) =>
  `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`;

/** Watercolour behind an object: two thin layers that don't quite agree, and a pooled edge. */
export function Bloom({ x, y, r, ry = r, seed = 1 }: { x: number; y: number; r: number; ry?: number; seed?: number }) {
  const body = blot(x, y, r, ry, seed);
  return (
    <>
      <path d={body} className="tint-wash wake wake-soft" fillOpacity={0.62} data-fade />
      <path d={blot(x + r * 0.14, y - ry * 0.1, r * 0.76, ry * 0.8, seed + 7, 0.18)} className="tint-wash" fillOpacity={0.6} data-fade />
      <path d={body} className="bloom-edge" data-fade />
    </>
  );
}

/** A dotted construction arc, with a small dot at each end that is given. */
export function Guide({ d, start, end, tone = "ink" }: { d: string; start?: readonly [number, number]; end?: readonly [number, number]; tone?: "ink" | "violet" }) {
  return (
    <>
      <path d={d} className={`guide ${tone === "violet" ? "guide-violet" : ""}`} data-fade />
      {[start, end].map((p, i) => p && <Dot key={i} x={p[0]} y={p[1]} r={2.6} tone={tone} />)}
    </>
  );
}

/** Everything that belongs to one project. It wakes when the project's link is pointed at. */
export function Exhibit({ slug, small, children }: { slug: string; small?: boolean; children: ReactNode }) {
  const fit = small ? `translate(${SMALL.x} ${SMALL.y}) scale(${SMALL.scale}) translate(${-SMALL.from} 0)` : undefined;
  return (
    <g data-exhibit={slug} className={small ? "is-small" : undefined} transform={fit}>
      {children}
    </g>
  );
}
