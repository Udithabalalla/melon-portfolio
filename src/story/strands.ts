// The line starts as many. Loose strokes tangle around it where the story sets
// out, settle as it goes, and join it one by one, until a single clear line is
// left. How far they stray is up to each scene (see `loose` in types.ts).

import { nearest, STEP, type PlacedScene, type World } from "./world";

export type Strand = {
  scene: number;
  d: string;
  /** Thickness and strength of the ink. */
  w: number;
  o: number;
  /** The stretch of the line it goes with. It is drawn a little after the tip has passed. */
  s0: number;
  s1: number;
  lag: number;
  /** How much of the stroke lies before each sample of that stretch, 0 to 1. */
  part: Float32Array;
};

/** Each hand: when it joins the line (units from it), and its own rhythm. */
const HANDS = [
  { joins: 0, w: 0.9, o: 0.7, lag: 34, slow: 236, quick: 104, curl: 92, phase: 0.4 },
  { joins: 2, w: 0.8, o: 0.55, lag: 70, slow: 198, quick: 91, curl: -76, phase: 2.1 },
  { joins: 5, w: 0.7, o: 0.5, lag: 18, slow: 271, quick: 117, curl: 109, phase: 3.9 },
  { joins: 9, w: 0.7, o: 0.42, lag: 96, slow: 217, quick: 83, curl: -87, phase: 5.2 },
];

const TURN = Math.PI * 2;
/** Strokes that stray further than this also curl round on themselves. */
const CALM = 22;

/** How far strokes may stray at every sample: eased from one mark to the next. */
function straying(world: World) {
  const marks = world.scenes.flatMap(({ scene }) => (scene.loose ?? []).map(([at, amount]) => ({ s: nearest(world, scene.id, at), amount })));
  const out = new Float32Array(world.xs.length);
  if (!marks.length) return out;
  let i = 0;
  for (let k = 0; k < out.length; k++) {
    while (i < marks.length - 2 && k * STEP >= marks[i + 1].s) i++;
    const [a, b] = [marks[i], marks[i + 1] ?? marks[i]];
    const t = Math.max(0, Math.min(1, (k * STEP - a.s) / (b.s - a.s || 1)));
    out[k] = a.amount + (b.amount - a.amount) * t * t * (3 - 2 * t);
  }
  return out;
}

export function buildStrands(world: World): Strand[] {
  const stray = straying(world);
  return world.scenes.flatMap((placed, scene) => HANDS.flatMap((hand) => drawn(world, placed, scene, hand, stray) ?? []));
}

function drawn(world: World, { ox, oy, s0, s1 }: PlacedScene, scene: number, hand: (typeof HANDS)[number], stray: Float32Array): Strand | undefined {
  const far = (k: number) => Math.max(0, stray[k] - hand.joins);
  // One sample past the end, so a stroke carries on into the next scene.
  let from = Math.floor(s0 / STEP);
  let to = Math.min(world.xs.length - 1, Math.ceil(s1 / STEP));
  while (from < to && !far(from + 1)) from++;
  while (to > from && !far(to - 1)) to--;
  if (to - from < 3) return;

  const wave = (s: number, turn: number) => 0.6 * Math.sin((TURN * s) / hand.slow + hand.phase + turn) + 0.4 * Math.sin((TURN * s) / hand.quick + hand.phase * 2.3 + turn * 1.7);
  const n = to - from + 1;
  const xs: number[] = [];
  const ys: number[] = [];
  for (let k = from; k <= to; k++) {
    const s = k * STEP;
    const curl = Math.max(0, far(k) - CALM);
    const round = (TURN * s) / hand.curl + hand.phase;
    xs.push(world.xs[k] - ox + Math.min(far(k), CALM) * wave(s, 0) + curl * Math.cos(round));
    ys.push(world.ys[k] - oy + Math.min(far(k), CALM) * wave(s, 1.9) + curl * Math.sin(round));
  }

  const part = new Float32Array(n);
  for (let i = 1; i < n; i++) part[i] = part[i - 1] + Math.hypot(xs[i] - xs[i - 1], ys[i] - ys[i - 1]);
  const whole = part[n - 1] || 1;
  for (let i = 0; i < n; i++) part[i] /= whole;

  // Curves through the middle of every pair of samples.
  const f = (v: number) => +v.toFixed(1);
  let d = `M${f(xs[0])} ${f(ys[0])}`;
  for (let i = 1; i < n - 1; i++) d += `Q${f(xs[i])} ${f(ys[i])} ${f((xs[i] + xs[i + 1]) / 2)} ${f((ys[i] + ys[i + 1]) / 2)}`;
  d += `L${f(xs[n - 1])} ${f(ys[n - 1])}`;

  return { scene, d, w: hand.w, o: hand.o, lag: hand.lag, s0: from * STEP, s1: to * STEP, part };
}
