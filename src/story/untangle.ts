// The geometry of the scribble: a stroke is unwound, turn by turn, until it
// lies along the line. Coordinates are the opening scene's units.

export type XY = readonly [x: number, y: number];

/**
 * Bends one stroke into another from its start to its end, the way one learns
 * a movement: `t` runs from 0, as it was, to 1.
 */
export function bend(from: readonly XY[], to: readonly XY[], n = 520) {
  const [a, b] = [resample(from, n), resample(to, n)];
  return (t: number): XY[] =>
    a.map(([x, y], i) => {
      const own = ease(clamp(t * 1.7 - (0.7 * i) / n));
      return [mix(x, b[i][0], own), mix(y, b[i][1], own)];
    });
}

/** The knot the story sets out from. */
export const KNOT = { x: 88, y: 412, size: 92 };

const N = 260;
const clamp = (n: number, a = 0, b = 1) => Math.max(a, Math.min(b, n));
const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

export function lengthOf(points: readonly XY[]) {
  let sum = 0;
  for (let i = 1; i < points.length; i++) sum += Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]);
  return sum;
}

/** The same stroke, as evenly spaced points. */
export function resample(points: readonly XY[], n = N): XY[] {
  const step = lengthOf(points) / (n - 1) || 1;
  const out: XY[] = [points[0]];
  let left = step;
  for (let i = 1; i < points.length; i++) {
    let [x, y] = points[i - 1];
    const [ex, ey] = points[i];
    let d = Math.hypot(ex - x, ey - y);
    while (d >= left && out.length < n) {
      x += ((ex - x) * left) / d;
      y += ((ey - y) * left) / d;
      out.push([x, y]);
      d = Math.hypot(ex - x, ey - y);
      left = step;
    }
    left -= d;
  }
  while (out.length < n) out.push(points[points.length - 1]);
  return out;
}

/** Path data through the points, rounded like a pen would. */
export function pen(points: readonly XY[]) {
  const f = (v: number) => +v.toFixed(1);
  if (points.length < 2) return "";
  let d = `M${f(points[0][0])} ${f(points[0][1])}`;
  for (let i = 1; i < points.length - 1; i++) {
    const [x, y] = points[i];
    const [nx, ny] = points[i + 1];
    d += `Q${f(x)} ${f(y)} ${f((x + nx) / 2)} ${f((y + ny) / 2)}`;
  }
  const [ex, ey] = points[points.length - 1];
  return `${d}L${f(ex)} ${f(ey)}`;
}

/** Which way the pen heads at every point, counting full turns instead of starting over at 360 degrees. */
function headings(points: readonly XY[]) {
  const out: number[] = [];
  for (let i = 0; i < points.length - 1; i++) {
    const a = Math.atan2(points[i + 1][1] - points[i][1], points[i + 1][0] - points[i][0]);
    const last = out[i - 1] ?? a;
    out.push(last + Math.atan2(Math.sin(a - last), Math.cos(a - last)));
  }
  return out;
}

/** How often the pen turned, in full circles, whichever way it went. */
export function turnsIn(points: readonly XY[]) {
  const way = headings(resample(points, 120));
  return way.slice(1).reduce((sum, a, i) => sum + Math.abs(a - way[i]), 0) / (2 * Math.PI);
}

const middle = (points: readonly XY[]): XY => [points.reduce((s, p) => s + p[0], 0) / points.length, points.reduce((s, p) => s + p[1], 0) / points.length];
const mean = (list: readonly number[]) => list.reduce((a, b) => a + b, 0) / list.length;

/**
 * Turns one stroke into another by easing the direction of every piece of it,
 * so loops open up the way a pulled thread does. The far end goes first.
 */
export function untangle(from: readonly XY[], to: readonly XY[]) {
  const [a, b] = [resample(from), resample(to)];
  const [ta, tb] = [headings(a), headings(b)];
  const turns = Math.round((mean(ta) - mean(tb)) / (2 * Math.PI)) * 2 * Math.PI;
  const [la, lb] = [lengthOf(a) / (N - 1), lengthOf(b) / (N - 1)];
  const [ma, mb] = [middle(a), middle(b)];

  return (t: number): XY[] => {
    const near = ease(t);
    const string: XY[] = [[0, 0]];
    for (let i = 0; i < N - 1; i++) {
      const own = ease(clamp(t * 1.7 - 0.7 * (1 - i / N)));
      const way = mix(ta[i], tb[i] + turns, own);
      const step = mix(la, lb, own);
      const [x, y] = string[i];
      string.push([x + Math.cos(way) * step, y + Math.sin(way) * step]);
    }
    // A loose thread would whip about, so it is also led towards where it belongs.
    const [mx, my] = middle(string);
    const [cx, cy] = [mix(ma[0], mb[0], near) - mx, mix(ma[1], mb[1], near) - my];
    return string.map(([x, y], i) => [mix(x + cx, mix(a[i][0], b[i][0], near), 0.5), mix(y + cy, mix(a[i][1], b[i][1], near), 0.5)]);
  };
}

/** Moves and shrinks a scribble until it is the knot: `t` runs from where it was drawn to there. */
export function toKnot(points: readonly XY[]) {
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const small = KNOT.size / Math.max(x1 - x0, y1 - y0, 1);
  const [cx, cy] = [(x0 + x1) / 2, (y0 + y1) / 2];
  return (t: number) => {
    const e = ease(t);
    const scale = mix(1, small, e);
    return { scale, transform: `translate(${mix(cx, KNOT.x, e).toFixed(2)} ${mix(cy, KNOT.y, e).toFixed(2)}) scale(${scale.toFixed(4)}) translate(${-cx.toFixed(2)} ${-cy.toFixed(2)})` };
  };
}

/** A mess of loops around a point, for visitors who would rather watch. */
export function mess(cx: number, cy: number, rx: number, ry: number): XY[] {
  const phase = Math.random() * 6;
  return Array.from({ length: 220 }, (_, i) => {
    const u = i / 219;
    const w = u * Math.PI * 2;
    const reach = 0.55 + 0.45 * Math.sin(w * 1.3 + phase);
    return [cx + rx * (0.72 * reach * Math.cos(w * 6.2 + phase) + 0.28 * Math.sin(w * 2.1)), cy + ry * (0.8 * reach * Math.sin(w * 5.6) + 0.2 * Math.cos(w * 1.7 + phase))];
  });
}
