// The line through the Design scene, and the places where the drawings meet
// it. It arrives as a loose curve, passes through a pencil, circles an idea,
// straightens into the wires of a user flow, and ends as the edge of a
// finished screen.

import type { Point } from "../../types";

/** The pencil lies along the line: in at the eraser, out at the tip. */
export const PENCIL = { tip: [1033, 754] as Point, end: [1261, 389] as Point, length: 430, angle: -58 };

/** The idea worth keeping. The line circles it. */
export const CHOSEN = { x: 950, y: 735, rx: 88, ry: 56 };

/** Three wireframes, each a step lower than the last. */
export const WIRE = { w: 150, h: 316 };
export const LIST = { x: 270, y: 1050 };
export const MAP = { x: 474, y: 1106 };
export const DETAIL = { x: 678, y: 1162 };
/** Heights at which the line leaves the list, crosses the map and enters the detail. */
export const WIRE_Y = { list: 1190, mapIn: 1250, mapOut: 1290, detail: 1344 };

/** The question at the end of the flow. */
export const CHECK = { x: 753, y: 1556, r: 32 };

/** The finished screen: the detail wireframe, enlarged. */
export const SCREEN = { x: 1190, y: 1730, w: 246, h: 520, r: 34 };
/** The line bends into it with an exact quarter circle. */
export const BASELINE = { y: 1890, bend: 124 };

const deg = Math.PI / 180;

/** A pen going round an ellipse, a little wider as it goes. Angles run clockwise from the right. */
function circled({ x, y, rx, ry }: typeof CHOSEN, from: number, to: number, grow: number) {
  const steps = Math.ceil((to - from) / 60);
  const d = ((to - from) / steps) * deg;
  const at = (i: number) => {
    const a = from * deg + d * i;
    const k = 1 + (grow * i) / steps;
    return { x: x + rx * k * Math.cos(a), y: y + ry * k * Math.sin(a), dx: -rx * k * Math.sin(a), dy: ry * k * Math.cos(a) };
  };
  return Array.from({ length: steps }, (_, i) => {
    const p = at(i);
    const q = at(i + 1);
    return `C${[p.x + (p.dx * d) / 3, p.y + (p.dy * d) / 3, q.x - (q.dx * d) / 3, q.y - (q.dy * d) / 3, q.x, q.y].map((n) => n.toFixed(1)).join(" ")}`;
  }).join("");
}

/** A wire from one screen to the next: across, down, across, with small round corners. */
function wire(fromX: number, fromY: number, toX: number, toY: number, r = 14) {
  const mid = (fromX + toX) / 2;
  return `L${fromX} ${fromY}H${mid - r}Q${mid} ${fromY} ${mid} ${fromY + r}V${toY - r}Q${mid} ${toY} ${mid + r} ${toY}H${toX}`;
}

/** A quarter circle from one point to another, setting off downwards or sideways. */
function corner(x1: number, y1: number, x2: number, y2: number, off: "down" | "sideways") {
  const c = 0.5523;
  const [ax, ay] = off === "down" ? [x1, y1 + (y2 - y1) * c] : [x1 + (x2 - x1) * c, y1];
  const [bx, by] = off === "down" ? [x2 - (x2 - x1) * c, y2] : [x2, y2 - (y2 - y1) * c];
  return `C${[ax, ay, bx, by, x2, y2].map((n) => +n.toFixed(2)).join(" ")}`;
}

const [tipX, tipY] = PENCIL.tip;
const [endX, endY] = PENCIL.end;
const listTop = LIST.x + WIRE.w / 2;
const { x: left, y: top, h, r } = SCREEN;

export const thread = [
  // Loose: down to the pencil, through it, and once around the idea.
  `M1180 0C1180 130 1337 267 ${endX} ${endY}L${tipX} ${tipY}`,
  circled(CHOSEN, 20, 432, 0.14),
  // Ruled: the curve flattens out and starts to turn square corners.
  `C850 822 780 955 600 955H${listTop + 30}Q${listTop} 955 ${listTop} 985V${LIST.y}`,
  wire(LIST.x + WIRE.w, WIRE_Y.list, MAP.x, WIRE_Y.mapIn),
  wire(MAP.x + WIRE.w, WIRE_Y.mapOut, DETAIL.x, WIRE_Y.detail),
  `L${CHECK.x} ${DETAIL.y + WIRE.h}V${BASELINE.y - BASELINE.bend}`,
  // Exact: a baseline, then the outline of the finished screen.
  `${corner(CHECK.x, BASELINE.y - BASELINE.bend, CHECK.x + BASELINE.bend, BASELINE.y, "down")}H${left - r}`,
  `${corner(left - r, BASELINE.y, left, BASELINE.y + r, "sideways")}V${top + h - r}${corner(left, top + h - r, left + r, top + h, "down")}H1600`,
].join("");
