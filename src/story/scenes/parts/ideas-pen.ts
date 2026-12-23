// How the pen moves: small path builders for the ideas scene.

import type { CSSProperties } from "react";
import { handLine, rng } from "../../ink";
import type { Point } from "../../types";

/** Custom properties for a mark or an idle wrapper (--w, --t, --d, --a, --from). */
export const vars = (v: Record<string, string | number>) => v as CSSProperties;
/** How hard the pen presses. */
export const weight = (n: number) => vars({ "--w": n });

const f = (n: number) => n.toFixed(1);
export const xy = ([x, y]: Point) => `${f(x)} ${f(y)}`;

/** Freehand edges between corners. */
export const edges = (points: Point[], seed: number, over = 2.5) =>
  points.slice(1).map((p, i) => handLine(points[i][0], points[i][1], p[0], p[1], seed + i, over)).join("");

/** Shading: `n` short strokes, starting along from → to. */
export function hatch(from: Point, to: Point, [dx, dy]: Point, n: number, seed: number) {
  const r = rng(seed);
  return Array.from({ length: n }, (_, i) => {
    const t = (i + r() * 0.4) / (n - 0.6);
    const k = 0.75 + r() * 0.35;
    return `M${xy([from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t])}l${f(dx * k)} ${f(dy * k)}`;
  }).join("");
}

/** An almond leaf with its midrib, growing from x/y. */
export function leaf(x: number, y: number, angle: number, len: number, fat = 0.24) {
  const a = (angle * Math.PI) / 180;
  const at = (u: number, v: number) => xy([x + (Math.cos(a) * u - Math.sin(a) * v) * len, y + (Math.sin(a) * u + Math.cos(a) * v) * len]);
  return `M${at(0, 0)}C${at(0.2, fat)} ${at(0.68, fat * 1.05)} ${at(1, 0)}C${at(0.76, -fat * 0.8)} ${at(0.3, -fat)} ${at(0, 0)}M${at(0.06, 0)}C${at(0.3, 0.05)} ${at(0.55, 0.04)} ${at(0.84, 0)}`;
}

export type Surface = (s: number, t: number) => Point;

/** Maps 0..1 across and down onto a surface seen in perspective. `bulge` lifts the middle, like a page. */
export function surface(tl: Point, tr: Point, bl: Point, br: Point, bulge = 0): Surface {
  return (s, t) => {
    const mix = (i: 0 | 1) => (tl[i] * (1 - s) + tr[i] * s) * (1 - t) + (bl[i] * (1 - s) + br[i] * s) * t;
    return [mix(0), mix(1) - bulge * Math.sin(Math.PI * s)];
  };
}

/** A line across a surface, following its bulge. */
export function across(on: Surface, t: number, from: number, to: number) {
  const at = (k: number) => xy(on(from + (to - from) * k, t));
  return `M${at(0)}C${at(0.33)} ${at(0.67)} ${at(1)}`;
}

/** A rectangle lying on a surface. */
export const box = (on: Surface, s0: number, t0: number, s1: number, t1: number) =>
  `M${xy(on(s0, t0))}L${xy(on(s1, t0))}L${xy(on(s1, t1))}L${xy(on(s0, t1))}Z`;
