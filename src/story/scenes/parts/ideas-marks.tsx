// Small marks the ideas scene uses again and again.

import type { ReactNode } from "react";
import { Scribble, Sheet } from "../../ink";
import { weight } from "./ideas-pen";

/** A construction arc, as thin as a compass line. */
export function Arc({ d, dotted = false }: { d: string; dotted?: boolean }) {
  return <path d={d} className={`ideas-arc ${dotted ? "ideas-arc-dotted" : ""}`} data-fade />;
}

const COMMA = "M0 8.8C0 4.4 2.6 1.2 6.4 0L6.9 1.5C4.9 2.7 3.9 4 3.8 5.4C5.9 5.5 7.2 7 7.2 8.9C7.2 11 5.6 12.5 3.6 12.5C1.4 12.5 0 11 0 8.8Z";

/** A heavy opening quotation mark. */
export function QuoteMark({ x, y, size = 1, rot = -8 }: { x: number; y: number; size?: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${size})`}>
      <path d={COMMA} className="tint-ink" data-fade />
      <path d={COMMA} transform="translate(9)" className="tint-ink" data-fade />
    </g>
  );
}

/** A round pin. */
export function Pin({ x, y, r = 4 }: { x: number; y: number; r?: number }) {
  return <circle cx={x} cy={y} r={r} className="tint-violet" data-fade />;
}

type NoteProps = { x: number; y: number; w: number; h: number; rot: number; seed: number; rows?: number; children?: ReactNode };

/** A written note. */
export function Note({ x, y, w, h, rot, seed, rows = 6, children }: NoteProps) {
  return (
    <Sheet x={x} y={y} w={w} h={h} rot={rot} seed={seed}>
      <Scribble x={w * 0.2} y={h * 0.3} w={w * 0.6} rows={rows} gap={(h * 0.52) / (rows - 1)} seed={seed + 7} />
      {children}
    </Sheet>
  );
}

/** Head and shoulders, for "someone". */
export function Someone({ x, y, r = 8 }: { x: number; y: number; r?: number }) {
  return (
    <>
      <circle cx={x} cy={y} r={r} className="ink" style={weight(1.1)} />
      <path
        className="ink"
        style={weight(1.1)}
        d={`M${x - r * 1.75} ${y + r * 3.1}C${x - r * 1.75} ${y + r * 1.9} ${x - r} ${y + r * 1.55} ${x} ${y + r * 1.55}C${x + r} ${y + r * 1.55} ${x + r * 1.75} ${y + r * 1.9} ${x + r * 1.75} ${y + r * 3.1}`}
      />
    </>
  );
}
