// Lays the scenes out end to end along the line, and works out where the
// camera should be for every point on it.

import { flatten } from "./path";
import type { Point, Scene, SceneId } from "./types";

/** Distance between samples along the line, in scene units. */
export const STEP = 8;
/** The screen is always this many units tall. */
export const VIEW_H = 900;

export type PlacedScene = {
  scene: Scene;
  /** Where the scene's top-left corner sits in the world. */
  ox: number;
  oy: number;
  /** The stretch of the line that belongs to this scene. */
  s0: number;
  s1: number;
};

export type World = {
  scenes: PlacedScene[];
  total: number;
  /** Position of the line in the world at every sample. */
  xs: Float32Array;
  ys: Float32Array;
  sceneAt: Uint8Array;
};

/** The scene's line from end to end, in the parts it is drawn in. */
export const partsOf = (scene: Scene) => (scene.before ? [scene.before.stiff, scene.thread] : [scene.thread]);

const built = new WeakMap<Scene[], World>();

/** The same scenes always make the same world, so coming back to the page costs nothing. */
export function buildWorld(scenes: Scene[]): World {
  const known = built.get(scenes);
  if (known) return known;

  // Only used to measure: the engine's dashes rely on the browser's own length.
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");

  const placed: PlacedScene[] = [];
  const xs: number[] = [];
  const ys: number[] = [];
  const at: number[] = [];
  let s = 0;
  let end = { x: 0, y: 0 };

  scenes.forEach((scene, i) => {
    const d = partsOf(scene).join("");
    path.setAttribute("d", d);
    const len = path.getTotalLength();
    const line = flatten(d);
    const ox = i === 0 ? 0 : end.x - line.x[0];
    const oy = i === 0 ? 0 : end.y - line.y[0];
    placed.push({ scene, ox, oy, s0: s, s1: s + len });
    // Samples sit on one global grid, so a position is just an index.
    let j = 0;
    for (let k = Math.ceil(s / STEP); k * STEP < s + len; k++) {
      const want = ((k * STEP - s) / len) * line.length;
      while (j < line.s.length - 2 && line.s[j + 1] < want) j++;
      const t = (want - line.s[j]) / (line.s[j + 1] - line.s[j] || 1);
      xs[k] = ox + line.x[j] + (line.x[j + 1] - line.x[j]) * t;
      ys[k] = oy + line.y[j] + (line.y[j + 1] - line.y[j]) * t;
      at[k] = i;
    }
    end = { x: ox + line.x[line.x.length - 1], y: oy + line.y[line.y.length - 1] };
    s += len;
  });
  xs.push(end.x);
  ys.push(end.y);
  at.push(scenes.length - 1);

  const world = { scenes: placed, total: s, xs: Float32Array.from(xs), ys: Float32Array.from(ys), sceneAt: Uint8Array.from(at) };
  built.set(scenes, world);
  return world;
}

/** Reads a sampled track at any position along the line. */
export function read(track: Float32Array, s: number) {
  // The last sample is the very end of the line, which rarely falls on the grid.
  const f = s >= (track.length - 2) * STEP + STEP / 2 ? track.length - 1 : Math.max(0, s / STEP);
  const i = Math.floor(f);
  const j = Math.min(track.length - 1, i + 1);
  return track[i] + (track[j] - track[i]) * (f - i);
}

/** Where along the line it passes closest to a point in a scene. */
export function nearest(world: World, id: SceneId, [x, y]: Point) {
  const p = world.scenes.find((q) => q.scene.id === id)!;
  let best = Infinity;
  let at = p.s0;
  for (let k = Math.ceil(p.s0 / STEP); k * STEP <= p.s1 && k < world.xs.length; k++) {
    const d = Math.hypot(world.xs[k] - p.ox - x, world.ys[k] - p.oy - y);
    if (d < best - 0.5) {
      best = d;
      at = k * STEP;
    }
  }
  return at;
}

export type Camera = {
  /** Centre of the view in the world, per sample. */
  cx: Float32Array;
  cy: Float32Array;
  /** Where the line stands when the page opens, before any scrolling. */
  start: number;
};

type View = { vw: number; compact: boolean };

/**
 * The camera travels sideways or down with each scene, keeping the line's
 * tip a little ahead of centre, and rounds the corners between them.
 */
export function buildCamera(world: World, { vw, compact }: View): Camera {
  const n = world.xs.length;
  const cx = new Float32Array(n);
  const cy = new Float32Array(n);
  const last = world.scenes[world.scenes.length - 1];

  // On a wide screen the opening shows the whole first frame. On a narrow
  // one it rests on the figure.
  const openX = compact ? 1010 : Math.min(vw * 0.86, 1500);
  const opensOnHero = world.scenes[0].scene.id === "hero";
  const start = opensOnHero ? Math.max(0, world.xs.findIndex((x) => x >= openX)) * STEP : 0;

  const rest = compact ? 0.62 : 0.72;
  const open = !opensOnHero ? rest : compact ? 0.64 : 0.86;
  const lead = (s: number) => {
    const t = Math.max(0, Math.min(1, (s - start) / 900));
    return open + (rest - open) * t * t * (3 - 2 * t) - 0.5;
  };

  // Small screens: what each piece of copy asks of the view while it is up.
  const asks = world.scenes
    .flatMap(({ scene }) => scene.beats.map((b) => ({ s: nearest(world, scene.id, b.near), lower: compact ? b.lower ?? 0 : 0, centre: b.centre })))
    .sort((a, b) => a.s - b.s);
  let ask = 0;

  let far = -Infinity;
  let sceneIndex = -1;
  for (let k = 0; k < n; k++) {
    while (ask < asks.length - 1 && asks[ask + 1].s <= k * STEP) ask++;
    const { scene, ox, oy } = world.scenes[world.sceneAt[k]];
    const along = scene.axis === "x" ? world.xs[k] : world.ys[k];
    // The line loops back on itself; the camera never does.
    if (world.sceneAt[k] !== sceneIndex) {
      sceneIndex = world.sceneAt[k];
      far = along;
    } else far = Math.max(far, along);

    if (scene.axis === "x") {
      cx[k] = far - lead(k * STEP) * vw;
      cy[k] = oy + VIEW_H / 2;
    } else {
      // A wide view keeps still, so copy stays put. A narrow one follows the line from
      // side to side, or looks at the drawing beside it for as long as the tip stays in view.
      const half = vw / 2;
      const x = world.xs[k] - ox;
      const look = Math.max(x - 0.38 * vw, Math.min(x + 0.38 * vw, asks[ask].centre ?? x));
      cx[k] = ox + (compact ? Math.max(half, Math.min(scene.width - half, look)) : scene.width / 2);
      cy[k] = far - (compact ? 0.04 : 0.1) * VIEW_H;
    }
    if (k * STEP >= asks[ask].s) cy[k] += asks[ask].lower;
    if (sceneIndex === 0) cx[k] = Math.max(cx[k], vw / 2);
    if (world.scenes[sceneIndex] === last && scene.axis === "x") cx[k] = Math.min(cx[k], Math.max(ox + scene.width - vw / 2, cx[Math.max(0, k - 1)]));
  }

  const camera = { cx: soften(cx, compact ? 16 : 24), cy: soften(cy, 24), start };
  // Hold the first frame: smoothing would let the first scroll leak into it.
  if (opensOnHero && !compact) {
    const k0 = start / STEP;
    const drift = camera.cx[k0] - vw / 2;
    for (let k = 0; k < Math.min(n, k0 + 160); k++) camera.cx[k] -= drift * (k <= k0 ? 1 : 1 - (k - k0) / 160);
    for (let k = 0; k <= k0; k++) camera.cx[k] = vw / 2;
  }
  return camera;
}

/** Three box blurs: close to a gaussian, and the ends stay put. */
export function soften(track: Float32Array, radius: number, passes = 3) {
  let a = track;
  for (let p = 0; p < passes; p++) {
    const b = new Float32Array(a.length);
    const clamp = (i: number) => a[Math.max(0, Math.min(a.length - 1, i))];
    let sum = 0;
    for (let i = -radius; i <= radius; i++) sum += clamp(i);
    for (let i = 0; i < a.length; i++) {
      b[i] = sum / (radius * 2 + 1);
      sum += clamp(i + radius + 1) - clamp(i - radius);
    }
    a = b;
  }
  return a;
}
