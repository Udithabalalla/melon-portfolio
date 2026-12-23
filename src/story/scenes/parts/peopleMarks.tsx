// Marks shared by the drawings on the mountain path: ink over paper, washes, arcs.

import type { CSSProperties } from "react";
import { blot } from "../../ink";
import type { Point } from "../../types";
import { brush, outline, sides } from "./peoplePen";

/** Custom properties, which React's style type does not know about. */
export const vars = (v: Record<string, string | number>) => v as CSSProperties;

/** The width of the pen for one stroke. */
export const nib = (w: number) => vars({ "--w": w });

type SolidProps = { d: string; tint?: "paper" | "wash" | "solid"; ink?: string; w?: number };

/** A closed outline that hides what is behind it. */
export function Solid({ d, tint = "paper", ink = "ink", w }: SolidProps) {
  return (
    <>
      <path d={d} className={`tint-${tint}`} data-fade />
      <path d={d} className={ink} style={w ? nib(w) : undefined} />
    </>
  );
}

type PanelProps = { pts: Point[]; seed?: number; w?: number; loose?: boolean };

/** A straight-sided thing: paper, wood, card. `loose` goes over it a second time. */
export function Panel({ pts, seed = 1, w, loose = false }: PanelProps) {
  return (
    <>
      <path d={outline(pts, seed, 0)} className="tint-paper" data-fade />
      <path d={sides(pts, seed)} className="ink" style={w ? nib(w) : undefined} />
      {loose && <path d={sides(pts, seed + 50, 5)} className="ink ink-fine" transform="translate(1.6 -1.4)" style={nib(0.6)} />}
    </>
  );
}

/** Watercolour: pale inside, darker where it dried at the edge. */
export function Bloom({ x, y, r, ry = r, seed = 1 }: { x: number; y: number; r: number; ry?: number; seed?: number }) {
  return (
    <>
      <path d={blot(x, y, r, ry, seed, 0.1)} fill="url(#people-bloom)" data-fade />
      <path d={blot(x + r * 0.34, y - ry * 0.3, r * 0.5, ry * 0.46, seed + 9, 0.2)} fill="url(#people-bloom)" fillOpacity={0.6} data-fade />
    </>
  );
}

/** Lavender haze: a few wet strokes, one over another. */
export function Mist({ x, y, r, ry, seed = 1 }: { x: number; y: number; r: number; ry: number; seed?: number }) {
  return (
    <>
      <path d={brush(x - r, x + r * 0.7, y - ry * 0.35, ry, seed)} className="tint-wash" fillOpacity={0.42} data-fade />
      <path d={brush(x - r * 0.62, x + r, y + ry * 0.1, ry * 0.9, seed + 3)} className="tint-wash" fillOpacity={0.42} data-fade />
      <path d={brush(x - r * 0.4, x + r * 0.45, y + ry * 0.5, ry * 0.6, seed + 6)} className="tint-wash" fillOpacity={0.5} data-fade />
    </>
  );
}

/** The gradients behind the washes and the shadows. */
export function Pigments() {
  return (
    <defs>
      <radialGradient id="people-bloom" cx="0.42" cy="0.55" r="0.62">
        <stop offset="0" stopColor="rgb(var(--wash))" stopOpacity="0.35" />
        <stop offset="0.7" stopColor="rgb(var(--wash))" stopOpacity="0.7" />
        <stop offset="1" stopColor="rgb(var(--wash))" />
      </radialGradient>
      <linearGradient id="people-shadow" x1="0.3" y1="0" x2="0.6" y2="1">
        <stop offset="0" stopColor="rgb(var(--shade))" stopOpacity="0.42" />
        <stop offset="1" stopColor="rgb(var(--shade))" stopOpacity="0.03" />
      </linearGradient>
    </defs>
  );
}

/** A thin construction arc with a dot at each end. */
export function Arc({ d, from, to, violet = false }: { d: string; from: Point; to: Point; violet?: boolean }) {
  return (
    <>
      <path d={d} className="ink ink-fine" style={nib(0.7)} />
      <circle cx={from[0]} cy={from[1]} r={2.6} className="tint-ink" data-fade />
      <circle cx={to[0]} cy={to[1]} r={3.4} className={violet ? "tint-violet" : "tint-ink"} data-fade />
    </>
  );
}

/** A fine dotted arc, as on a map. */
export function Dots({ d }: { d: string }) {
  return <path d={d} className="people-dots" data-fade />;
}
