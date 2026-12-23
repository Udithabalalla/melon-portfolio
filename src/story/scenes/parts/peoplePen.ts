// Pen strokes for the mountain path: pure functions that return path data.

import { rng } from "../../ink";
import type { Point } from "../../types";

const f = (n: number) => n.toFixed(1);
const at = (x: number, y: number) => `${f(x)} ${f(y)}`;

/** One smooth stroke through every point. */
export function curve(pts: Point[]) {
  return pts.slice(1).reduce((d, p, i) => {
    const a = pts[i];
    const before = pts[i - 1] ?? a;
    const after = pts[i + 2] ?? p;
    return `${d}C${at(a[0] + (p[0] - before[0]) / 6, a[1] + (p[1] - before[1]) / 6)} ${at(p[0] - (after[0] - a[0]) / 6, p[1] - (after[1] - a[1]) / 6)} ${at(p[0], p[1])}`;
  }, `M${at(...pts[0])}`);
}

/** A closed shape with straight sides that bow a little, as if drawn without a ruler. */
export function outline(pts: Point[], seed = 1, bow = 0.012) {
  const r = rng(seed);
  return `${pts.reduce((d, p, i) => {
    const q = pts[(i + 1) % pts.length];
    const b = (r() - 0.5) * 2 * bow;
    return `${d}Q${at((p[0] + q[0]) / 2 - (q[1] - p[1]) * b, (p[1] + q[1]) / 2 + (q[0] - p[0]) * b)} ${at(...q)}`;
  }, `M${at(...pts[0])}`)}Z`;
}

/** The four corners of a rectangle. */
export const corners = (x: number, y: number, w: number, h: number): Point[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

/** The sides of a shape drawn one by one, each running slightly past its corner. */
export function sides(pts: Point[], seed = 1, over = 2) {
  const r = rng(seed);
  return pts
    .map((p, i) => {
      const q = pts[(i + 1) % pts.length];
      const len = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
      const [ux, uy] = [(q[0] - p[0]) / len, (q[1] - p[1]) / len];
      const b = (r() - 0.5) * Math.min(4, len * 0.02);
      const [o1, o2] = [r() * Math.min(over, len * 0.05), r() * Math.min(over, len * 0.05)];
      return `M${at(p[0] - ux * o1, p[1] - uy * o1)}Q${at((p[0] + q[0]) / 2 - uy * b, (p[1] + q[1]) / 2 + ux * b)} ${at(q[0] + ux * o2, q[1] + uy * o2)}`;
    })
    .join("");
}

/** One wet brushstroke, dragged sideways from x0 to x1 and running dry at both ends. */
export function brush(x0: number, x1: number, y: number, h: number, seed = 1) {
  const r = rng(seed);
  const n = 7;
  const edge = (side: number) =>
    Array.from({ length: n }, (_, i): Point => {
      const t = i / (n - 1);
      const full = Math.sin(Math.PI * (0.12 + 0.76 * t));
      return [x0 + (x1 - x0) * t + (r() - 0.5) * 30, y + side * (h / 2) * full * (0.7 + r() * 0.6)];
    });
  const [top, bottom] = [edge(-1), edge(1).reverse()];
  return `${curve([...top, ...bottom, top[0]])}Z`;
}

/** Light on still water: broken level strokes that spread out towards the viewer. */
export function ripples(x0: number, x1: number, y: number, rows: number, seed = 1) {
  const r = rng(seed);
  let d = "";
  for (let i = 0; i < rows; i++) {
    const level = y + i * 7 + i * i * 1.5;
    const inset = Math.abs(i - rows * 0.35) * (x1 - x0) * 0.045;
    for (let x = x0 + inset + r() * 50; x < x1 - inset; ) {
      const len = 14 + r() ** 2 * 110;
      const tilt = (r() - 0.5) * 1.6;
      d += `M${at(x, level + tilt)}L${at(Math.min(x + len, x1), level - tilt)}`;
      x += len + 18 + r() * 70;
    }
  }
  return d;
}

/** A broken, rocky edge through the given corners. */
export function crag(pts: Point[], seed = 1, rough = 5, step = 26) {
  const r = rng(seed);
  return pts.slice(1).reduce((d, p, i) => {
    const a = pts[i];
    const len = Math.hypot(p[0] - a[0], p[1] - a[1]);
    const n = Math.max(1, Math.round(len / step));
    let out = d;
    for (let k = 1; k <= n; k++) {
      const t = k === n ? 1 : (k + (r() - 0.5) * 0.7) / n;
      const j = k === n ? 0 : (r() - 0.5) * rough;
      out += `L${at(a[0] + (p[0] - a[0]) * t - ((p[1] - a[1]) / len) * j, a[1] + (p[1] - a[1]) * t + ((p[0] - a[0]) / len) * j)}`;
    }
    return out;
  }, `M${at(...pts[0])}`);
}

/** Parallel shading: `n` strokes that start along a to b and run in direction v. */
export function hatch(a: Point, b: Point, v: Point, n: number, seed = 1) {
  const r = rng(seed);
  return Array.from({ length: n }, (_, i) => {
    const t = (i + r() * 0.5) / n;
    const k = 0.55 + r() * 0.5;
    const x = a[0] + (b[0] - a[0]) * t;
    const y = a[1] + (b[1] - a[1]) * t;
    return `M${at(x, y)}Q${at(x + v[0] * k * 0.5 + (r() - 0.5) * 2, y + v[1] * k * 0.5 + (r() - 0.5) * 2)} ${at(x + v[0] * k, y + v[1] * k)}`;
  }).join("");
}

/** Blades of grass fanning out from one root. */
export function blades(x: number, y: number, h: number, n: number, seed = 1) {
  const r = rng(seed);
  return Array.from({ length: n }, (_, i) => {
    const lean = (i / Math.max(1, n - 1) - 0.5) * 1.5 + (r() - 0.5) * 0.3;
    const tall = h * (0.55 + r() * 0.45) * (1 - Math.abs(lean) * 0.35);
    const root = x + (i - n / 2) * h * 0.06;
    return `M${at(root, y + r() * 1.5)}Q${at(root + lean * tall * 0.2, y - tall * 0.62)} ${at(root + lean * tall * 0.75, y - tall)}`;
  }).join("");
}

/** A fir tree in three passes of the pen: trunk, boughs, needles. The root is at 0,0. */
export function fir(h: number, seed = 1) {
  const r = rng(seed);
  const tiers = Math.round(6 + h / 22);
  const boughs: string[] = [];
  const needles: string[] = [];
  for (let i = 0; i < tiers; i++) {
    const t = (i + 0.7) / tiers;
    for (const side of [-1, 1]) {
      const y = -h * (1 - t * 0.86) + (r() - 0.5) * h * 0.03;
      const reach = h * (0.03 + 0.21 * t ** 0.9) * (0.78 + r() * 0.4);
      const drop = reach * (0.42 + r() * 0.22);
      const tip: Point = [side * reach, y + drop];
      boughs.push(`M${at(side * 0.6, y)}Q${at(side * reach * 0.5, y + drop * 0.95)} ${at(tip[0], tip[1] - reach * 0.07)}`);
      for (let k = 1; k <= 3 + reach / 7; k++) {
        const u = k / (4 + reach / 7);
        const nx = side * reach * u;
        const ny = y + drop * (1 - (1 - u) ** 2) * 0.95;
        needles.push(`M${at(nx, ny)}l${at(side * (1 + r() * 2), h * 0.018 + r() * h * 0.022)}`);
      }
    }
  }
  return {
    trunk: `M0 ${f(-h)}L${at(-0.8, -h * 0.5)}L${at(-h * 0.013, 0)}M${at(0.6, -h * 0.55)}L${at(h * 0.016, 1)}`,
    boughs: boughs.join(""),
    needles: needles.join(""),
  };
}

/** A leaf that starts at x/y and points along `angle` (radians): its outline and its vein. */
export function leaf(x: number, y: number, len: number, angle: number, fat = 0.24) {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  const p = (u: number, v: number) => at(x + c * u * len - s * v * len, y + s * u * len + c * v * len);
  return {
    edge: `M${p(0, 0)}C${p(0.25, fat)} ${p(0.7, fat * 0.8)} ${p(1, 0)}C${p(0.68, -fat * 0.9)} ${p(0.22, -fat)} ${p(0, 0)}`,
    vein: `M${p(0.04, 0)}Q${p(0.45, fat * 0.12)} ${p(0.84, 0)}`,
  };
}

/** A stem with leaves in pairs, growing up from x/y to x + lean/y - h. */
export function stem(x: number, y: number, h: number, lean: number, seed = 1) {
  const r = rng(seed);
  const point = (t: number): Point => [x + lean * t ** 1.6, y - h * t];
  const pairs = Math.max(3, Math.round(h / 17));
  const leaves = Array.from({ length: pairs }, (_, i) => {
    const t = 0.24 + (0.7 * i) / pairs;
    const [px, py] = point(t);
    const up = -Math.PI / 2 + Math.atan2(lean * 1.4 * t, h);
    const len = h * (0.2 - 0.09 * t) * (0.85 + r() * 0.35);
    return [-1, 1].map((side) => leaf(px, py - r() * 5, len, up + side * (0.75 + r() * 0.35)));
  }).flat();
  const [tx, ty] = point(1);
  leaves.push(leaf(tx, ty + 2, h * 0.13, -Math.PI / 2 + Math.atan2(lean, h)));
  return { stalk: curve([0, 0.3, 0.6, 1].map(point)), leaves };
}
