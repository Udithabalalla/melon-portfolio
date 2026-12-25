// The one person on the mountain: the thinker from Ideas, walking on, seen from
// behind. It is the same head of hair, turned the other way.

import type { ReactNode } from "react";
import { thinker } from "../../art/thinker";
import { type WalkerMark, walker } from "../../art/walker";
import { Build, Drawing } from "../../ink";
import type { InkDrawing, Point } from "../../types";
import { nib } from "./peopleMarks";

/** The thinker's hair: its shape, and the strokes that lie in and around it. */
const hair: InkDrawing = {
  fills: thinker.fills.slice(0, 1),
  // It is drawn at less than half the size, so the pen has to be broader.
  strokes: thinker.strokes.slice(5, 17).map((s) => ({ ...s, w: (s.w ?? 1) * 1.7 })),
};

function Marks({ of }: { of: WalkerMark[] }) {
  return (
    <>
      {of.map(({ d, w, tone, o }, i) =>
        w ? (
          <path key={i} d={d} className={tone ? `ink ink-${tone}` : "ink"} style={nib(w)} strokeOpacity={o} />
        ) : (
          <path key={i} d={d} className={`tint-${tone}`} fillOpacity={o} data-fade />
        ),
      )}
    </>
  );
}

/** Stands at x/y. The figure is drawn first, then hair, bag and pole, then folds and colour. */
export function Walker({ x, y, near }: { x: number; y: number; near: Point }) {
  // Each build carries its own offset: the engine measures builds in the scene's units.
  const pass = (after: number, span: number, children: ReactNode) => (
    <Build near={near} after={after} span={span}>
      <g transform={`translate(${x} ${y})`}>{children}</g>
    </Build>
  );
  return (
    <>
      {pass(0, 40, <Marks of={walker.paper} />)}
      {pass(230, 120, <Marks of={walker.wash} />)}
      {pass(0, 200, <Marks of={walker.body} />)}
      {pass(
        110,
        120,
        <>
          <g transform="translate(-12 -182) scale(-0.38 0.44) translate(-871 -504)">
            <Drawing data={hair} />
          </g>
          <Marks of={walker.ear} />
        </>,
      )}
      {pass(130, 190, <Marks of={walker.gear} />)}
      {pass(240, 120, <Marks of={walker.folds} />)}
    </>
  );
}
