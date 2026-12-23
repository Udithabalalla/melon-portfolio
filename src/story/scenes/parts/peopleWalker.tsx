// The one person on the mountain: someone walking on, seen from behind.

import type { ReactNode } from "react";
import { type WalkerMark, walker } from "../../art/walker";
import { Build } from "../../ink";
import type { Point } from "../../types";
import { nib, vars } from "./peopleMarks";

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
          <Marks of={walker.hair} />
          <g className="sway" style={vars({ "--t": "4.6s", "--a": "2.4deg", "--from": "4% 18%" })}>
            <Marks of={walker.tail} />
          </g>
        </>,
      )}
      {pass(130, 190, <Marks of={walker.gear} />)}
      {pass(240, 120, <Marks of={walker.folds} />)}
    </>
  );
}
