// The same 64 blocks tell every chapter of the story. Each formation says
// where every block sits, how it is sized and turned, which few blocks carry
// the accent colour, and where the camera looks from.

import type { FormationKey } from "../../data/story";

export const BLOCK_COUNT = 64;

export type Vec3 = [number, number, number];

export type Formation = {
  positions: Vec3[];
  scales: Vec3[];
  rotations: Vec3[]; // euler, radians
  accent: boolean[];
  /** Build order: delay (0..1) before each block leaves for its new place. */
  order: number[];
  camera: { position: Vec3; target: Vec3 };
  /** Slow turntable spin while the chapter is open. */
  spin?: number;
  /** Blocks drift gently around their place. */
  drift?: number;
  /** Pairs of block indices joined by a line (the network chapter). */
  links?: [number, number][];
  /** Block that acts as a button in this chapter. */
  action?: number;
  /** Block the chapter's label points at. */
  anchor: number;
  /** Blocks that belong together and act as one button (the work chapter). */
  groups?: number[][];
  /** Extra step back on narrow screens, for wide forms. */
  narrowZoom?: number;
  /** Where the action block belongs (the cube's empty slot), for the finale. */
  slot?: Vec3;
};

// Small deterministic PRNG so the scattered shapes look the same every visit.
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const S = 0.36; // base block size
const uniform = (s = S): Vec3 => [s, s, s];
const ZERO: Vec3 = [0, 0, 0];

/** Delay by height so structures build from the ground up. */
function bottomUp(positions: Vec3[]) {
  const ranked = positions
    .map((p, i) => ({ i, k: p[1] * 10 + p[0] * 0.5 + p[2] * 0.25 }))
    .sort((a, b) => a.k - b.k);
  const order = new Array(positions.length).fill(0);
  ranked.forEach((r, rank) => (order[r.i] = rank / (positions.length - 1)));
  return order;
}

function finish(
  partial: Omit<Formation, "order" | "accent" | "rotations" | "scales"> &
    Partial<Pick<Formation, "order" | "accent" | "rotations" | "scales">>
): Formation {
  const n = BLOCK_COUNT;
  return {
    scales: partial.scales ?? Array.from({ length: n }, () => uniform()),
    rotations: partial.rotations ?? Array.from({ length: n }, () => ZERO),
    accent: partial.accent ?? new Array(n).fill(false),
    order: partial.order ?? bottomUp(partial.positions),
    ...partial,
  } as Formation;
}

// ── 0 · Prologue: loose pieces, not yet anything ───────────────
function scatter(): Formation {
  const r = rng(7);
  const positions: Vec3[] = [];
  const rotations: Vec3[] = [];
  const scales: Vec3[] = [];
  for (let i = 0; i < BLOCK_COUNT; i++) {
    // Points in a flattened ellipsoid, denser towards the middle.
    const u = r() * Math.PI * 2;
    const v = Math.acos(2 * r() - 1);
    const rad = 0.45 + Math.pow(r(), 0.8) * 1.3;
    positions.push([
      Math.sin(v) * Math.cos(u) * rad * 1.15,
      Math.cos(v) * rad * 0.8,
      Math.sin(v) * Math.sin(u) * rad,
    ]);
    rotations.push([r() * Math.PI, r() * Math.PI, r() * Math.PI]);
    const s = S * (0.55 + r() * 0.35);
    scales.push([s, s, s]);
  }
  const accent = new Array(BLOCK_COUNT).fill(false);
  accent[0] = true;
  const order = Array.from({ length: BLOCK_COUNT }, () => r());
  return finish({
    positions,
    rotations,
    scales,
    accent,
    order,
    drift: 1,
    spin: 0.06,
    anchor: 0,
    camera: { position: [0, 0.8, 8.2], target: [0, 0, 0] },
  });
}

// ── 1 · Freelance: eight small islands of work ─────────────────
function islands(): Formation {
  const r = rng(21);
  const centers: Vec3[] = [];
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2 + 0.3;
    const rad = 1.05 + (k % 2) * 0.45;
    centers.push([Math.cos(a) * rad, (r() - 0.5) * 1.1, Math.sin(a) * rad * 0.85]);
  }
  const positions: Vec3[] = [];
  const rotations: Vec3[] = [];
  const scales: Vec3[] = [];
  const accent: boolean[] = [];
  const g = 0.34;
  for (let k = 0; k < 8; k++) {
    const yaw = r() * Math.PI;
    const c = Math.cos(yaw);
    const s = Math.sin(yaw);
    for (let i = 0; i < 8; i++) {
      const lx = ((i & 1) - 0.5) * g;
      const ly = (((i >> 1) & 1) - 0.5) * g;
      const lz = (((i >> 2) & 1) - 0.5) * g;
      positions.push([centers[k][0] + lx * c - lz * s, centers[k][1] + ly, centers[k][2] + lx * s + lz * c]);
      rotations.push([0, -yaw, 0]);
      scales.push(uniform(S * 0.88));
      accent.push(k === 0);
    }
  }
  return finish({
    positions,
    rotations,
    scales,
    accent,
    drift: 0.35,
    spin: 0.05,
    anchor: 7,
    camera: { position: [3.2, 3.0, 6.8], target: [0, 0, 0] },
  });
}

// ── 2 · Foundations: one solid slab, a data model at its core ──
function foundation(): Formation {
  const positions: Vec3[] = [];
  const accent: boolean[] = [];
  const scales: Vec3[] = [];
  const g = 0.34;
  for (let i = 0; i < BLOCK_COUNT; i++) {
    const x = i % 8;
    const z = Math.floor(i / 8);
    const core = x >= 3 && x <= 4 && z >= 3 && z <= 4;
    positions.push([(x - 3.5) * g, core ? -0.25 : -0.5, (z - 3.5) * g]);
    scales.push(core ? [S * 0.84, S * 1.6, S * 0.84] : [S * 0.84, S * 0.5, S * 0.84]);
    accent.push(core);
  }
  return finish({
    positions,
    scales,
    accent,
    anchor: 36,
    camera: { position: [3.4, 4.9, 5.0], target: [0, -0.4, 0] },
  });
}

// ── 3 · Product: a screen laid out in components, and a few reusable
//    components lifted out in front of it, like a library being built ──
function interfaceWall(): Formation {
  const positions: Vec3[] = [];
  const scales: Vec3[] = [];
  const rotations: Vec3[] = [];
  const accent: boolean[] = [];
  const cols = 10;
  const rows = 6;
  const g = 0.3;
  for (let i = 0; i < cols * rows; i++) {
    const col = i % cols;
    const row = Math.floor(i / cols); // 0 = bottom
    let z = 0;
    if (row === rows - 1) z = 0.05; // header bar
    else if (col === 0) z = 0.12; // side navigation
    else if (row >= 3) z = col <= 6 ? 0.22 : 0.08; // hero card + side panel
    else z = Math.floor((col - 1) / 3) % 2 === 0 ? 0.15 : 0.07; // three cards
    positions.push([(col - (cols - 1) / 2) * g, (row - (rows - 1) / 2) * g, z]);
    scales.push([g * 0.9, g * 0.9, S * 0.3]);
    rotations.push(ZERO);
    accent.push(false);
  }
  // Four components, pulled out of the screen. One is the primary button.
  // They sit in a tidy row in front of the screen.
  const parts: [number, Vec3][] = [
    [-0.75, [S * 1.15, S * 0.42, S * 0.42]], // primary button
    [-0.15, uniform(S * 0.5)],
    [0.3, [S * 0.5, S * 0.5, S * 0.25]],
    [0.78, [S * 0.9, S * 0.3, S * 0.3]],
  ];
  parts.forEach(([x, scale], k) => {
    positions.push([x, -1.35, 0.75]);
    scales.push(scale);
    rotations.push(ZERO);
    accent.push(k === 0);
  });
  return finish({
    positions,
    scales,
    rotations,
    accent,
    drift: 0.15,
    anchor: 60,
    camera: { position: [3.4, 1.3, 6.0], target: [0, -0.25, 0.3] },
  });
}

// ── 4 · AI R&D: a small neural network, layer by layer ─────────
function network(): Formation {
  const layers = [12, 20, 20, 12];
  const positions: Vec3[] = [];
  const rotations: Vec3[] = [];
  const scales: Vec3[] = [];
  const accent: boolean[] = [];
  const start: number[] = [];
  let idx = 0;
  layers.forEach((count, l) => {
    start.push(idx);
    const x = (l - 1.5) * 0.95;
    const rad = count === 12 ? 0.72 : 1.1;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + l * 0.2;
      positions.push([x, Math.cos(a) * rad, Math.sin(a) * rad]);
      rotations.push([a, Math.PI / 4, Math.PI / 4]);
      scales.push(uniform(S * 0.55));
      accent.push(l === 3 && i % 4 === 0);
      idx++;
    }
  });
  // Join each node to the three closest-in-angle nodes of the next layer.
  const links: [number, number][] = [];
  for (let l = 0; l < layers.length - 1; l++) {
    const a = layers[l];
    const b = layers[l + 1];
    for (let i = 0; i < a; i++) {
      const centre = Math.round((i / a) * b);
      for (const d of [-1, 0, 1]) {
        links.push([start[l] + i, start[l + 1] + ((centre + d + b) % b)]);
      }
    }
  }
  return finish({
    positions,
    rotations,
    scales,
    accent,
    links,
    spin: 0.08,
    anchor: 56,
    order: positions.map((p) => (p[0] + 1.8) / 3.6),
    camera: { position: [4.2, 1.6, 5.8], target: [0, 0, 0] },
  });
}

// ── 5 · Enterprise: a plan over time, work packages on a timeline ──
function plan(): Formation {
  const lengths = [6, 9, 12, 10, 14, 13];
  const starts = [0, 1, 2, 0, 3, 1];
  const highlight = 2; // the service project
  const positions: Vec3[] = [];
  const scales: Vec3[] = [];
  const accent: boolean[] = [];
  const step = 0.22;
  const width = 17 * step;
  lengths.forEach((len, row) => {
    for (let i = 0; i < len; i++) {
      const x = (starts[row] + i) * step - width / 2 + step / 2;
      positions.push([x, (2.5 - row) * 0.4, row * -0.05]);
      scales.push([step * 0.92, S * 0.58, S * 0.58]);
      accent.push(row === highlight);
    }
  });
  return finish({
    positions,
    scales,
    accent,
    order: positions.map((p) => (p[0] + width / 2) / width),
    anchor: 26,
    camera: { position: [-1.6, 1.4, 7.0], target: [0, 0, 0] },
  });
}

// ── 6 · AI Product: a dispatcher's map, with three urgent signals ──
function map(): Formation {
  const positions: Vec3[] = [];
  const scales: Vec3[] = [];
  const rotations: Vec3[] = [];
  const accent: boolean[] = [];
  const cells: [number, number][] = [];
  const R = 4;
  for (let q = -R; q <= R; q++) {
    for (let r = Math.max(-R, -q - R); r <= Math.min(R, -q + R); r++) cells.push([q, r]);
  }
  const size = 0.22;
  // A low, readable surface: a few raised districts, mostly flat ground.
  const heightAt = (x: number, z: number) =>
    0.08 + 0.32 * Math.max(0, Math.sin(x * 1.4 + 0.6) * Math.cos(z * 1.2 - 0.4)) + 0.04 * Math.sin(x * 3 + z * 2);
  for (const [q, r] of cells) {
    const x = size * Math.sqrt(3) * (q + r / 2);
    const z = size * 1.5 * r;
    const h = Math.max(0.07, heightAt(x, z));
    positions.push([x, -0.6 + h / 2, z]);
    scales.push([S * 0.82, h, S * 0.82]);
    rotations.push(ZERO);
    accent.push(false);
  }
  // Three signals floating above the map (61 cells + 3 = 64).
  const pins: [number, number][] = [
    [2, -3],
    [-3, 1],
    [1, 2],
  ];
  for (const [q, r] of pins) {
    const x = size * Math.sqrt(3) * (q + r / 2);
    const z = size * 1.5 * r;
    positions.push([x, 0.35, z]);
    scales.push(uniform(S * 0.55));
    rotations.push([Math.PI / 4, 0, Math.PI / 4]);
    accent.push(true);
  }
  return finish({
    positions,
    scales,
    rotations,
    accent,
    drift: 0.12,
    anchor: 61,
    camera: { position: [2.4, 5.4, 4.6], target: [0, -0.4, 0] },
  });
}

// ── 8 · Work: six towers on a gallery floor, one per case study, each
//    capped in the accent colour to show it can be opened ──
function work(): Formation {
  const layers = [3, 3, 3, 2, 2, 3]; // 4 blocks a layer: 64 in all
  const positions: Vec3[] = [];
  const accent: boolean[] = [];
  const scales: Vec3[] = [];
  const groups: number[][] = [];
  const g = 0.38;
  layers.forEach((count, t) => {
    const cx = ((t % 3) - 1) * 1.3;
    const cz = (Math.floor(t / 3) - 0.5) * 1.35; // 01–03 at the back, 04–06 in front
    const group: number[] = [];
    for (let layer = 0; layer < count; layer++) {
      for (let k = 0; k < 4; k++) {
        group.push(positions.length);
        positions.push([cx + ((k & 1) - 0.5) * g, -0.7 + g / 2 + layer * g, cz + ((k >> 1) - 0.5) * g]);
        scales.push(uniform(S * 0.96));
        // One accent block on top of each tower: a quiet "this opens".
        accent.push(layer === count - 1 && k === 3);
      }
    }
    groups.push(group);
  });
  return finish({
    positions,
    scales,
    accent,
    groups,
    anchor: 0,
    narrowZoom: 1.45,
    camera: { position: [2.7, 4.5, 5.9], target: [0, -0.45, 0.15] },
  });
}

// ── Opening: the initials, set in blocks, with the rest as loose pieces ──
// A 5×7 pixel letter for U and for B (35 blocks). The other 29 hang around
// them, small and unplaced, one of them the copper "first piece".
const LETTERS: Record<string, string[]> = {
  U: ["X...X", "X...X", "X...X", "X...X", "X...X", "X...X", ".XXX."],
  B: ["XXXX.", "X...X", "X...X", "XXXX.", "X...X", "X...X", "XXXX."],
};
function initials(): Formation {
  const g = 0.3;
  const cells: Vec3[] = [];
  ["U", "B"].forEach((ch, li) => {
    LETTERS[ch].forEach((row, r) => {
      [...row].forEach((px, c) => {
        if (px !== "X") return;
        const col = c + li * 6; // one empty column between the letters
        cells.push([(col - 5) * g, (3 - r) * g + 0.25, 0]);
      });
    });
  });
  const r = rng(11);
  const positions: Vec3[] = new Array(BLOCK_COUNT);
  const scales: Vec3[] = new Array(BLOCK_COUNT);
  const rotations: Vec3[] = new Array(BLOCK_COUNT);
  const accent = new Array(BLOCK_COUNT).fill(false);
  // Blocks 1–35 set the letters.
  cells.forEach((p, k) => {
    positions[k + 1] = p;
    scales[k + 1] = uniform(g * 0.9);
    rotations[k + 1] = ZERO;
  });
  // Block 0 and 36–63: loose pieces in a wide, shallow ring.
  const loose = [0, ...Array.from({ length: BLOCK_COUNT - 1 - cells.length }, (_, k) => k + 1 + cells.length)];
  loose.forEach((i, k) => {
    const a = (k / loose.length) * Math.PI * 2 + r() * 0.3;
    const rad = 2.3 + r() * 0.7;
    positions[i] = i === 0 ? [1.55, -1.05, 0.6] : [Math.cos(a) * rad, Math.sin(a) * rad * 0.62 + 0.2, (r() - 0.5) * 1.4];
    const sc = i === 0 ? S * 0.75 : S * (0.25 + r() * 0.25);
    scales[i] = uniform(sc);
    rotations[i] = [r() * Math.PI, r() * Math.PI, r() * Math.PI];
  });
  accent[0] = true;
  return finish({
    positions,
    scales,
    rotations,
    accent,
    drift: 0.4,
    anchor: 0,
    narrowZoom: 1.6,
    camera: { position: [0, 0.35, 8.6], target: [0, 0.2, 0] },
  });
}

// ── 7 · Next: a complete cube, with one piece left out ─────────
function cube(): Formation {
  const positions: Vec3[] = [];
  const rotations: Vec3[] = [];
  const accent: boolean[] = [];
  const scales: Vec3[] = [];
  const g = 0.42;
  const missing = 63; // x=3, y=3, z=3: the front-top corner
  for (let i = 0; i < BLOCK_COUNT; i++) {
    const x = i % 4;
    const y = Math.floor(i / 4) % 4;
    const z = Math.floor(i / 16);
    if (i === missing) {
      // Off to the visitor's right of the cube (across the view, not towards
      // the camera), so the empty corner stays visible as a notch.
      positions.push([(x - 1.5) * g + 0.9, (y - 1.5) * g + 0.5, (z - 1.5) * g - 0.85]);
      rotations.push([0.5, 0.7, 0.2]);
      scales.push(uniform(S * 1.05));
      accent.push(true);
    } else {
      positions.push([(x - 1.5) * g, (y - 1.5) * g, (z - 1.5) * g]);
      rotations.push(ZERO);
      scales.push(uniform());
      accent.push(false);
    }
  }
  return finish({
    positions,
    rotations,
    scales,
    accent,
    // Still, so the empty corner keeps facing the visitor and the piece
    // stays where they can grab it.
    action: missing,
    slot: [1.5 * g, 1.5 * g, 1.5 * g],
    anchor: missing,
    camera: { position: [4.1, 2.9, 5.5], target: [0.1, 0.05, 0.1] },
  });
}

const builders: Record<FormationKey, () => Formation> = {
  scatter,
  islands,
  foundation,
  interface: interfaceWall,
  network,
  plan,
  map,
  work,
  cube,
  initials,
};

const cache = new Map<FormationKey, Formation>();

export function getFormation(key: FormationKey): Formation {
  let f = cache.get(key);
  if (!f) {
    f = builders[key]();
    if (f.positions.length !== BLOCK_COUNT) {
      throw new Error(`Formation ${key} has ${f.positions.length} blocks, expected ${BLOCK_COUNT}`);
    }
    cache.set(key, f);
  }
  return f;
}
