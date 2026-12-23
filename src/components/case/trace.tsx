// The pen. Turns a list of knots into one unhurried stroke, and knows where
// the pen is at any point along it.

/** Where the pen is and which way it is heading, in degrees (0 = right, 90 = down). */
export type Knot = { x: number; y: number; heading: number; /** Name this point, to find it again along the stroke. */ mark?: string };

export type Spot = { x: number; y: number; /** Distance travelled so far. */ at: number };

/** Part of the line with its own path, so drawing it only repaints that part. */
export type Stretch = { d: string; from: number; length: number };

export type Trace = { stretches: Stretch[]; spots: Spot[]; marks: Record<string, number>; length: number };

const RAD = Math.PI / 180;
/** Handle length that makes a quarter turn very nearly round. */
const REACH = 0.39;
const f = (n: number) => n.toFixed(1);

function bezier(a: Knot, b: Knot) {
  const reach = Math.hypot(b.x - a.x, b.y - a.y) * REACH;
  return [
    a.x,
    a.y,
    a.x + Math.cos(a.heading * RAD) * reach,
    a.y + Math.sin(a.heading * RAD) * reach,
    b.x - Math.cos(b.heading * RAD) * reach,
    b.y - Math.sin(b.heading * RAD) * reach,
    b.x,
    b.y,
  ];
}

function pointOn([x0, y0, x1, y1, x2, y2, x3, y3]: number[], t: number) {
  const u = 1 - t;
  const [a, b, c, d] = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
  return { x: a * x0 + b * x1 + c * x2 + d * x3, y: a * y0 + b * y1 + c * y2 + d * y3 };
}

/** Draws each part in turn; every part starts where the one before it ended. */
export function trace(...parts: Knot[][]): Trace {
  const start = parts[0][0];
  const spots: Spot[] = [{ x: start.x, y: start.y, at: 0 }];
  const marks: Record<string, number> = start.mark ? { [start.mark]: 0 } : {};
  const stretches: Stretch[] = [];
  let pen = start;
  let at = 0;

  for (const part of parts) {
    const from = at;
    let d = `M${f(pen.x)} ${f(pen.y)}`;
    for (const knot of part) {
      if (knot === pen) continue;
      const curve = bezier(pen, knot);
      d += `C${curve.slice(2).map(f).join(" ")}`;
      const steps = Math.max(8, Math.ceil(Math.hypot(knot.x - pen.x, knot.y - pen.y) / 10));
      for (let i = 1; i <= steps; i++) {
        const last = spots[spots.length - 1];
        const p = pointOn(curve, i / steps);
        at += Math.hypot(p.x - last.x, p.y - last.y);
        spots.push({ ...p, at });
      }
      if (knot.mark) marks[knot.mark] = at;
      pen = knot;
    }
    stretches.push({ d, from, length: at - from });
  }
  return { stretches, spots, marks, length: at };
}

/** The first spot for which `key` has reached `value`, eased between its neighbours. */
function seek(spots: Spot[], key: "at" | "y", value: number, lo = 0, hi = spots.length - 1): Spot {
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (spots[mid][key] < value) lo = mid;
    else hi = mid;
  }
  const [a, b] = [spots[lo], spots[hi]];
  const t = Math.min(1, Math.max(0, (value - a[key]) / (b[key] - a[key] || 1)));
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, at: a.at + (b.at - a.at) * t };
}

export const spotAt = ({ spots }: Trace, at: number) => seek(spots, "at", at);

/** Where a downhill stretch, starting at `from`, reaches the height `y`. */
export const spotAtHeight = ({ spots }: Trace, y: number, from: number, to: number) =>
  seek(spots, "y", y, spots.findIndex((s) => s.at >= from), spots.findIndex((s) => s.at >= to));

/** Just the path data, for small drawings. */
export const stroke = (...knots: [x: number, y: number, heading: number][]) => trace(knots.map(([x, y, heading]) => ({ x, y, heading }))).stretches[0].d;
