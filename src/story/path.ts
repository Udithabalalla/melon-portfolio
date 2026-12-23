// Reads evenly spaced points off an SVG path in one pass. The browser can do
// this too, but it walks the whole path again for every point it is asked for,
// which kept the page blank for more than a second.

type XY = { x: number; y: number };

const NUMBERS: Record<string, number> = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4 };
/** Straight pieces each curve is cut into. */
const PIECES = 64;

/** Points along the path: `x`/`y`, with `s` the distance travelled to each. */
export function flatten(d: string) {
  const x: number[] = [];
  const y: number[] = [];
  const s: number[] = [];
  let at: XY = { x: 0, y: 0 };
  let handle: XY = at;

  const add = (p: XY) => {
    s.push(s.length ? s[s.length - 1] + Math.hypot(p.x - at.x, p.y - at.y) : 0);
    x.push(p.x);
    y.push(p.y);
    at = p;
  };
  const curve = (b: XY, c: XY, e: XY) => {
    const a = at;
    for (let i = 1; i <= PIECES; i++) {
      const t = i / PIECES;
      const u = 1 - t;
      const mix = (k: "x" | "y") => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * e[k];
      add({ x: mix("x"), y: mix("y") });
    }
    handle = c;
  };

  for (const [, command, rest] of d.matchAll(/([a-zA-Z])([^a-zA-Z]*)/g)) {
    const size = NUMBERS[command];
    if (!size) throw new Error(`The line uses "${command}" in its path. Only ${Object.keys(NUMBERS).join(" ")} are supported.`);
    const all = (rest.match(/-?(?:\d+\.?\d*|\.\d+)/g) ?? []).map(Number);
    for (let i = 0; i + size <= all.length; i += size) {
      const n = all.slice(i, i + size);
      const p = (j: number): XY => ({ x: n[j], y: n[j + 1] });
      if (command === "C") curve(p(0), p(2), p(4));
      else if (command === "S") curve({ x: 2 * at.x - handle.x, y: 2 * at.y - handle.y }, p(0), p(2));
      else if (command === "Q") {
        const [c, e, a] = [p(0), p(2), at];
        const third = (from: XY): XY => ({ x: from.x + ((c.x - from.x) * 2) / 3, y: from.y + ((c.y - from.y) * 2) / 3 });
        curve(third(a), third(e), e);
        handle = at;
      } else {
        add(command === "H" ? { x: n[0], y: at.y } : command === "V" ? { x: at.x, y: n[0] } : p(0));
        handle = at;
      }
    }
  }
  return { x, y, s, length: s[s.length - 1] ?? 0 };
}
