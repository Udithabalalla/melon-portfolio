// Three ways of holding the pen, one for each stop: loose, ruled, exact.

import type { CSSProperties, SVGProps } from "react";
import { blot, handLine, rng } from "../../ink";

const f = (n: number) => n.toFixed(1);

/** A quick smooth stroke through a few points, each a little off. */
export function stroke(points: [number, number][], seed = 1, wobble = 1.5) {
  const r = rng(seed);
  const p = points.map(([x, y]) => [x + (r() - 0.5) * 2 * wobble, y + (r() - 0.5) * 2 * wobble]);
  return p.slice(1).reduce((d, b, i) => {
    const a = p[i];
    const before = p[i - 1] ?? a;
    const after = p[i + 2] ?? b;
    return `${d}C${f(a[0] + (b[0] - before[0]) / 6)} ${f(a[1] + (b[1] - before[1]) / 6)} ${f(b[0] - (after[0] - a[0]) / 6)} ${f(b[1] - (after[1] - a[1]) / 6)} ${f(b[0])} ${f(b[1])}`;
  }, `M${f(p[0][0])} ${f(p[0][1])}`);
}

type Box = { x: number; y: number; w: number; h: number };

/** Back-and-forth shading that fills a box without lifting the pen. */
export function shading({ x, y, w, h }: Box, turns: number, seed = 1, lean = 10) {
  const r = rng(seed);
  const points = Array.from({ length: turns }, (_, i) => {
    const across = x + (w * i) / (turns - 1);
    const jitter = (r() - 0.5) * h * 0.22;
    return i % 2 ? `${f(across - lean / 2)} ${f(y + h + jitter)}` : `${f(across + lean / 2)} ${f(y + jitter)}`;
  });
  return `M${points.join("L")}`;
}

/** A box drawn in a hurry: the corners overshoot and it takes a second go. */
export function LooseBox({ x, y, w, h, seed = 1, over = 6 }: Box & { seed?: number; over?: number }) {
  const corners = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
  const r = rng(seed);
  const off = () => (r() - 0.5) * 4;
  return (
    <>
      {corners.map(([ax, ay], i) => {
        const [bx, by] = corners[(i + 1) % 4];
        return <path key={i} className="ink" style={weight(1.2)} d={handLine(ax + off(), ay + off(), bx + off(), by + off(), seed + i, over)} />;
      })}
      <path className="ink ink-fine" d={handLine(x + off(), y + h + 2, x + w * 0.9, y + h + off(), seed + 9, over)} />
      <path className="ink ink-fine" d={handLine(x + w + 2, y + off(), x + w + off(), y + h * 0.8, seed + 10, over)} />
    </>
  );
}

/** An arrow: a curve with a two-stroke head. */
export function LooseArrow({ points, seed = 1, size = 9, className = "ink" }: { points: [number, number][]; seed?: number; size?: number; className?: string }) {
  const [x, y] = points[points.length - 1];
  const [px, py] = points[points.length - 2];
  const a = Math.atan2(y - py, x - px);
  const barb = (t: number) => `${f(x - Math.cos(a + t) * size)} ${f(y - Math.sin(a + t) * size)}`;
  return (
    <>
      <path className={className} d={stroke(points, seed, 1)} />
      <path className={className} d={`M${barb(0.55)}L${f(x)} ${f(y)}L${barb(-0.5)}`} />
    </>
  );
}

/** A picture placeholder: a box with its diagonals. */
export function Placeholder({ x, y, w, h, r = 0 }: Box & { r?: number }) {
  return (
    <>
      <rect className="ink" style={weight(1.1)} x={x} y={y} width={w} height={h} rx={r} />
      <path className="ink ink-fine" d={`M${x} ${y}L${x + w} ${y + h}M${x + w} ${y}L${x} ${y + h}`} />
    </>
  );
}

/** A measurement: a line with a tick at each end and its value beside it. */
export function Measure({ from, to, label, side = -6, className = "ink ink-fine" }: { from: [number, number]; to: [number, number]; label?: string; side?: number; className?: string }) {
  const [ax, ay] = from;
  const [bx, by] = to;
  const across = ay === by;
  const tick = (x: number, y: number) => (across ? `M${x} ${y - 5}V${y + 5}` : `M${x - 5} ${y}H${x + 5}`);
  return (
    <>
      <path className={className} d={`M${ax} ${ay}L${bx} ${by}${tick(ax, ay)}${tick(bx, by)}`} />
      {label && (
        <Label x={(ax + bx) / 2 + (across ? 0 : side)} y={(ay + by) / 2 + (across ? side : 4)} anchor={across ? "middle" : side < 0 ? "end" : "start"}>
          {label}
        </Label>
      )}
    </>
  );
}

/** Small printed lettering, for specifications. */
export function Label({ children, anchor = "start", size = 12, ...rest }: { anchor?: "start" | "middle" | "end"; size?: number } & SVGProps<SVGTextElement>) {
  return (
    <text className="tint-ink" fillOpacity={0.62} fontSize={size} textAnchor={anchor} letterSpacing="0.02em" data-fade {...rest}>
      {children}
    </text>
  );
}

/** Inline settings for a mark or an idle wrapper. */
export const weight = (w: number) => ({ "--w": w }) as CSSProperties;
export const pace = (vars: { t?: number; d?: number; a?: number }) =>
  ({
    ...(vars.t && { "--t": `${vars.t}s` }),
    ...(vars.d && { "--d": `${vars.d}s` }),
    ...(vars.a !== undefined && { "--a": vars.a }),
  }) as CSSProperties;

/** Watercolour: thin, with the colour pooled a little at its edge. */
export function Bloom({ x, y, r, seed = 1 }: { x: number; y: number; r: number; seed?: number }) {
  const edge = blot(x, y, r, r, seed, 0.05);
  return (
    <>
      <path className="tint-wash" fillOpacity={0.72} d={edge} data-fade />
      <path fill="none" stroke="rgb(var(--violet))" strokeOpacity={0.16} strokeWidth={2.5} d={edge} data-fade />
      <path className="tint-violet" fillOpacity={0.05} d={blot(x + r * 0.1, y - r * 0.12, r * 0.8, r * 0.78, seed + 1, 0.06)} data-fade />
    </>
  );
}
