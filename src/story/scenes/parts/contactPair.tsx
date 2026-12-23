// Two people face to face: the one from the opening, and a friend.

import type { CSSProperties, ReactNode } from "react";
import { head } from "../../art/head";
import { Dot, Drawing } from "../../ink";
import type { InkDrawing } from "../../types";
import { designerEye, friendBrow, friendClothes, friendEye, friendHair, hairLight, looseStrands } from "./contactFriend";

const life = (vars: Record<string, string>) => vars as CSSProperties;

// The traced head is taken apart by where its marks lie, in its own frame units.
type Box = readonly [x0: number, y0: number, x1: number, y1: number];
type Mark = { d: string };

const PROFILE: Box = [800, 372, 872, 540];
const EAR: Box = [876, 420, 912, 458];
const EYE: Box = [839, 401, 861, 417];
const EYE_AND_BROW: Box = [839, 393, 866, 417];
const HAIR: Box = [870, 340, 1140, 475];
const NAPE: Box = [905, 452, 980, 510];

const COORDINATES = /(-?[\d.]+)[ ,](-?[\d.]+)/g;

function bounds({ d }: Mark): Box {
  const points = Array.from(d.matchAll(COORDINATES), ([, x, y]) => [Number(x), Number(y)]);
  const xs = points.map(([x]) => x);
  const ys = points.map(([, y]) => y);
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
}

function within(box: Box, mark: Mark) {
  const b = bounds(mark);
  return b[0] >= box[0] && b[1] >= box[1] && b[2] <= box[2] && b[3] <= box[3];
}

const pick = ({ fills, strokes }: InkDrawing, keep: (m: Mark) => boolean): InkDrawing => ({ fills: fills.filter(keep), strokes: strokes.filter(keep) });

/** Hair long enough to catch the wind. */
const isStreaming = (m: Mark) => within(HAIR, m) && bounds(m)[2] > 960;

/** Small pulls on the contour around each feature, enough to make it someone else's. */
const PULLS = [
  { x: 853, y: 388, reach: 9, dx: -1.6, dy: -0.8 }, // rounder forehead
  { x: 842, y: 399, reach: 6, dx: 1.6, dy: 0 }, // softer brow
  { x: 817, y: 418, reach: 8, dx: 3.6, dy: -1.6 }, // shorter nose
  { x: 819, y: 434, reach: 3.5, dx: -1.3, dy: -0.4 }, // fuller lips
  { x: 818, y: 442, reach: 3.5, dx: -1.5, dy: 0 },
  { x: 829, y: 439, reach: 4, dx: 0.6, dy: -2.6 }, // a smile
  { x: 811, y: 457, reach: 9, dx: 3.4, dy: -1.6 }, // smaller chin
];

function reshape<T extends Mark>(mark: T): T {
  const d = mark.d.replace(COORDINATES, (_, a, b) => {
    const [x, y] = [Number(a), Number(b)];
    const moved = PULLS.reduce(
      (p, { x: px, y: py, reach, dx, dy }) => {
        const pull = Math.exp(-((x - px) ** 2 + (y - py) ** 2) / (2 * reach ** 2));
        return [p[0] + dx * pull, p[1] + dy * pull];
      },
      [x, y]
    );
    return `${moved[0].toFixed(1)} ${moved[1].toFixed(1)}`;
  });
  return { ...mark, d };
}

const isFeature = (m: Mark) => within(PROFILE, m) || within(EAR, m);
const features = pick(head, (m) => isFeature(m) && !within(EYE, m));
const designerBody = pick(head, (m) => !isFeature(m) && !isStreaming(m) && !within(NAPE, m));
const designerHair = pick(head, isStreaming);
const face = pick(features, (m) => !within(EYE_AND_BROW, m));
const friendFace: InkDrawing = { fills: face.fills.map(reshape), strokes: face.strokes.map(reshape) };

type StandProps = { x: number; y: number; scale: number; lean: number; mirrored?: boolean; children: ReactNode };

/** Stands someone in the scene by the base of their neck. */
export function Stand({ x, y, scale, lean, mirrored = false, children }: StandProps) {
  return <g transform={`translate(${x} ${y}) scale(${mirrored ? -scale : scale} ${scale}) rotate(${lean}) translate(-880 -540)`}>{children}</g>;
}

/** An open eye that blinks now and then. */
function Eye({ data, delay }: { data: InkDrawing; delay: string }) {
  return (
    <g style={life({ "--d": delay })}>
      <g className="contact-open">
        <Drawing data={data} />
      </g>
      <g className="contact-closed">
        <path className="ink" style={life({ "--w": "1.3" })} d="M858 411.6C854 413.2 849.4 412.8 845.4 409.6" />
      </g>
    </g>
  );
}

/** A face starts from its contour; the solid accents follow. */
function Features({ fills, strokes }: InkDrawing) {
  return (
    <>
      <Drawing data={{ fills: [], strokes }} />
      <Drawing data={{ fills, strokes: [] }} />
    </>
  );
}

export function Designer() {
  return (
    <>
      <g className="contact-features">
        <Features {...features} />
        <Eye data={designerEye} delay="-2s" />
      </g>
      <Drawing data={designerBody} />
      {/* As in the opening, a strand leaves the nape and runs on, off the page. */}
      <path className="ink" d="M951 457C940 460.6 930.4 470 926 481C922.4 490 922.6 498.4 930.4 501.4C944 506.6 959 500.4 972 495.2C984 490.6 994 483 1006 479C1013 476.8 1021 477.6 1020.4 482.4C1019.8 487.4 1011.8 487 1012.4 481.4C1013.2 474.6 1026 472.4 1036 469.6C1058 463.4 1078 456 1100 444" />
      <Dot x={992} y={485.8} r={2.6} tone="violet" />
      <g className="sway" style={life({ "--from": "4% 30%", "--a": "0.7deg", "--t": "7s" })}>
        <Drawing data={designerHair} />
      </g>
    </>
  );
}

export function FriendFace() {
  return (
    <g className="contact-features">
      <Features {...friendFace} />
      <Drawing data={friendBrow} />
      <Eye data={friendEye} delay="-5s" />
    </g>
  );
}

export function FriendHair() {
  return (
    <>
      <Drawing data={friendHair} />
      <Drawing data={hairLight} />
      <g className="sway" style={life({ "--from": "50% 0%", "--a": "1deg", "--t": "6s", "--d": "-2s" })}>
        <Drawing data={looseStrands} />
      </g>
      <g className="sway" style={life({ "--from": "50% 0%", "--a": "5deg", "--t": "3.4s" })}>
        <path className="ink" style={life({ "--w": "0.8" })} d="M884 449.6C883.4 452 882.8 454 882.2 456.4" />
        <Dot x={881.6} y={459.4} r={2.7} tone="violet" />
      </g>
    </>
  );
}

export const FriendClothes = () => <Drawing data={friendClothes} />;
