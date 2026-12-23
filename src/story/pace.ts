// How far to scroll for each stretch of the line. The camera should feel
// evenly paced, so a stretch costs as much scrolling as the camera travels in
// it, within limits; and each piece of copy keeps the screen for a minimum.

import { soften, STEP, type Camera, type World } from "./world";

export type Pace = {
  /** Pixels of scrolling from the first resting point to the end of the line. */
  length: number;
  /** From pixels scrolled to a position on the line, and back. */
  toS: (y: number) => number;
  toScroll: (s: number) => number;
};

type Options = {
  /** Pixels of scrolling per unit of the line, on average. */
  rate: number;
  /** Stretches that take at least this many pixels. */
  least: { from: number; to: number; px: number }[];
};

export function buildPace(world: World, cam: Camera, { rate, least }: Options): Pace {
  const first = Math.round(cam.start / STEP);
  const n = world.xs.length - 1 - first;
  const travel = Array.from({ length: n }, (_, i) => Math.hypot(cam.cx[first + i + 1] - cam.cx[first + i], cam.cy[first + i + 1] - cam.cy[first + i]));
  const usual = [...travel].sort((a, b) => a - b)[n >> 1] || 1;
  let cost = soften(Float32Array.from(travel, (t) => Math.max(0.6, Math.min(2.2, t / usual))), 10);

  const sum = (a = 0, b = n) => cost.slice(a, b).reduce((x, y) => x + y, 0);
  const scale = ((world.total - cam.start) * rate) / sum();
  cost = cost.map((c) => c * scale);
  for (const { from, to, px } of least) {
    const a = Math.max(0, Math.round((from - cam.start) / STEP));
    const b = Math.min(n, Math.round((to - cam.start) / STEP));
    const short = b > a ? px / sum(a, b) : 0;
    if (short > 1) for (let i = a; i < b; i++) cost[i] *= short;
  }
  cost = soften(cost, 6);

  // Pixels scrolled at every sample, from 0 at the first resting point.
  const at = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) at[i + 1] = at[i] + cost[i];
  const sOf = (i: number) => Math.min(world.total, (first + i) * STEP);

  return {
    length: at[n],
    toS(y) {
      if (y <= 0) return cam.start;
      if (y >= at[n]) return world.total;
      let lo = 0;
      let hi = n;
      while (hi - lo > 1) {
        const mid = (lo + hi) >> 1;
        if (at[mid] <= y) lo = mid;
        else hi = mid;
      }
      return sOf(lo) + ((y - at[lo]) / (at[hi] - at[lo] || 1)) * (sOf(hi) - sOf(lo));
    },
    toScroll(s) {
      if (s <= cam.start) return 0;
      if (s >= world.total) return at[n];
      const i = Math.min(n - 1, Math.floor(s / STEP) - first);
      return at[i] + ((s - sOf(i)) / (sOf(i + 1) - sOf(i) || 1)) * cost[i];
    },
  };
}
