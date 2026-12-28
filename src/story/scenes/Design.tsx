// 02 Design: the line turns downhill. Sketch, structure, system: each stop
// gives the idea a firmer shape, with the skills that belong to it.

import type { CSSProperties } from "react";
import { design, toolkit, voice } from "../../data/journey";
import { Body, Eyebrow, Heading } from "../copy";
import type { Place, Scene } from "../types";
import { Voice } from "../Voice";
import { PENCIL, thread } from "./parts/designLine";
import { Sketch } from "./parts/designSketch";
import { Structure } from "./parts/designStructure";
import { System } from "./parts/designSystem";
import "./design.css";

const order = (i: number) => ({ "--i": i }) as CSSProperties;

function Stop({ step, line, groups }: (typeof toolkit)[number]) {
  return (
    <>
      <h3 className="t-serif arrive">{step}</h3>
      <p className="t-hand arrive mt-[0.2em]" style={order(1)}>
        {line}
      </p>
      <div className="design-skills arrive grid gap-[1.6em]" style={order(3)}>
        {groups.map((g) => (
          <div key={g.category}>
            <h4 className="t-eyebrow">{g.category}</h4>
            <ul className="t-small mt-[0.5em]">
              {g.items.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}

const PLACES: Place[] = [
  { x: 250, y: 590, w: 450, near: PENCIL.tip, settle: 450, settleCompact: 260, centre: 1170 },
  { x: 940, y: 1110, w: 440, near: [345, 1050], settle: 560, settleCompact: 400 },
  { x: 250, y: 1800, w: 430, near: [753, 1700], settle: 800 },
];

function Art() {
  return (
    <>
      <Sketch />
      <Structure />
      <System />
    </>
  );
}

export const designScene: Scene = {
  id: "design",
  axis: "y",
  width: 1600,
  height: 2700,
  thread,
  weight: 1.5,
  // The last loose strokes meet at the point of the pencil.
  loose: [
    [[1180, 0], 9],
    [[1261, 389], 4],
    [PENCIL.tip, 0],
  ],
  Art,
  beats: [
    { id: "voice-mistakes", voice: true, x: 690, y: -86, w: 440, near: [1180, 0], early: 240, settle: 260, settleCompact: 160, content: <Voice lines={voice.mistakes} /> },
    {
      id: "design",
      x: 250,
      y: 92,
      w: 560,
      near: [1180, 130],
      settle: 460,
      settleCompact: 400,
      content: (
        <>
          <Eyebrow number={design.number}>{design.label}</Eyebrow>
          <Heading lines={design.title} className="mt-[0.3em]" />
          <Body className="mt-[0.7em] max-w-[23em]">{design.body}</Body>
        </>
      ),
    },
    ...toolkit.map((t, i) => ({ id: t.id, ...PLACES[i], content: <Stop {...t} /> })),
  ],
};
