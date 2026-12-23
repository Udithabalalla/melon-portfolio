// Vision Optical: the line bends into the brow of a pair of glasses, and the
// chart behind them comes into focus. The arm carries it on, down to People.

import type { ReactNode } from "react";
import { Build, Dot, handCircle, handLine, Scribble, Sheet } from "../../ink";
import { Bloom, flow, Guide, roundRect, vars, type Knot } from "./interfacesKit";

/** Seen from the right, so the far lens is narrower. */
const FAR = { x: 4034, y: 400, rx: 50, ry: 53 };
const NEAR = { x: 4176, y: 405, rx: 62, ry: 56 };

/** The stretch of the main line that is the glasses' brow, bridge and arm. */
export const BROW: Knot[] = [
  [3936, 434, 2],
  [3997, 365, -50],
  [4034, 347, 0],
  [4071, 366, 50],
  [4082, 388, 78, -62],
  [4097, 377, 0],
  [4113, 392, 72, -80],
  [4131, 367, -48],
  [4176, 349, 0],
  [4221, 367, 34],
  [4252, 379, 10],
  [4334, 396, 13],
  [4380, 480, 90],
];

/** A soft panto shape: flatter brow, rounder below. */
function lens({ x, y, rx, ry }: typeof NEAR, inset = 0) {
  const w = rx - inset;
  const h = ry - inset;
  return flow([
    [x, y - h, 0],
    [x + w, y - h * 0.12, 91],
    [x - w * 0.02, y + h, 180],
    [x - w, y - h * 0.12, 269],
    [x, y - h, 0],
  ]);
}

/** Test letters on a grid of five, one unit thick. */
const LETTERS: Record<string, string> = {
  C: "m4.3 1.6a2 2 0 1 0 0 1.8",
  D: "m.5 0v5m-.5 -4.5h2.6a2 2 0 0 1 0 4h-2.1",
  E: "m.5 0v5m-.5 -4.5h5m-5 2h5m-5 2h5",
  F: "m.5 0v5m-.5 -4.5h5m-5 2h4",
  L: "m.5 0v4.5h4.5",
  O: "m2.5 .5a2 2 0 1 1 -.01 0z",
  P: "m.5 0v5m-.5 -4.5h3.2a1.2 1.2 0 0 1 0 2.4h-2.7",
  T: "m0 .5h5m-2.5 -.5v5",
  Z: "m0 .5h4.4l-3.8 4h4.4",
};
const ROWS = [
  { text: "E", size: 82, y: 24 },
  { text: "FP", size: 54, y: 126 },
  { text: "TOZ", size: 40, y: 202 },
  { text: "LPED", size: 29, y: 262 },
  { text: "PECFD", size: 20, y: 310 },
  { text: "EDFCZP", size: 14, y: 346 },
];
const POSTER = { x: 3994, y: 122, w: 198, h: 380, rot: -2 };

function TestLetters({ className, dx = 0 }: { className: string; dx?: number }) {
  return (
    <g transform={`translate(${POSTER.x + dx} ${POSTER.y}) rotate(${POSTER.rot})`}>
      {ROWS.map(({ text, size, y }) => {
        const pitch = 8;
        const width = ((text.length - 1) * pitch + 5) * (size / 5);
        return (
          <path
            key={text}
            transform={`translate(${(POSTER.w - width) / 2} ${y}) scale(${size / 5})`}
            d={[...text].map((c, i) => `M${i * pitch} 0${LETTERS[c]}`).join("")}
            className={`optotype ${className}`}
            data-fade
          />
        );
      })}
    </g>
  );
}

function EyeChart() {
  const { x, y, w, h, rot } = POSTER;
  return (
    <>
      <Sheet {...POSTER} double seed={111}>
        <path d="M22 118H176M22 336H176" className="ink ink-fine" strokeOpacity={0.35} />
      </Sheet>
      <TestLetters className="optotype-blur" dx={-3} />
      <TestLetters className="optotype-blur" dx={3} />
      <g transform={`translate(${x} ${y}) rotate(${rot})`}>
        <path d={`M${w / 2 - 16} -7H${w / 2 + 16}V7H${w / 2 - 16}Z`} className="tint-wash" data-fade />
        <path d={`${handLine(w / 2 - 16, -7, w / 2 + 16, -7, 2)}${handLine(w / 2 + 16, 7, w / 2 - 16, 7, 3)}M8 ${h - 10}L18 ${h - 10}`} className="ink ink-fine" />
      </g>
    </>
  );
}

/** What the lens does: sharp, and a little closer. */
function InFocus({ id, shape }: { id: string; shape: typeof NEAR }) {
  const inner = lens(shape, 5);
  const { x, y } = shape;
  return (
    <>
      <path d={lens(shape)} className="tint-paper" data-fade />
      <path d={inner} className="tint-wash wake wake-soft" fillOpacity={0.6} data-fade />
      <clipPath id={id}>
        <path d={inner} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <g transform={`translate(${x} ${y}) scale(1.12) translate(${-x} ${-y})`}>
          <TestLetters className="optotype-sharp" />
        </g>
        <g className="interfaces-glint">
          <path d={`M${x - 20} ${y + 70}L${x + 14} ${y - 70}H${x + 28}L${x - 6} ${y + 70}ZM${x + 2} ${y + 70}L${x + 36} ${y - 70}H${x + 41}L${x + 7} ${y + 70}Z`} className="tint-paper" fillOpacity={0.3} data-fade />
        </g>
      </g>
    </>
  );
}

function Glasses() {
  const rim = vars({ "--w": 2.3 });
  return (
    <>
      <InFocus id="interfaces-far-lens" shape={FAR} />
      <InFocus id="interfaces-near-lens" shape={NEAR} />
      <path d={lens(FAR)} className="ink" style={rim} />
      <path d={lens(NEAR)} className="ink" style={rim} />
      <path d={`${lens(FAR, 4.5)}${lens(NEAR, 5)}`} className="ink ink-fine" />
      {/* Second wire of the bridge, and the nose pads. */}
      <path d={flow([[4084, 396, -60], [4097, 385, 0], [4111, 399, 68]])} className="ink" />
      <path d="M4083 408C4090 408 4092 412 4091 418M4115 412C4108 411 4105 415 4106 421" className="ink ink-fine" />
      <path d="M4089 416C4093 418 4093 428 4089 433C4085 429 4085 420 4089 416ZM4108 419C4112 421 4113 431 4109 437C4104 432 4104 423 4108 419Z" className="ink" style={vars({ "--w": 1.1 })} />
      {/* Hinge, arm and tip. The main line is the arm's upper edge. */}
      <path d="M4229 368L4250 374L4249 387L4234 383Z" className="tint-solid" data-fade />
      <path d={flow([[4249, 387, 10], [4330, 404, 13], [4352, 416, 42]])} className="ink" />
      <path d="M4346 397C4370 404 4385 440 4385.5 480C4386 506 4385 528 4383 548C4381 553 4378 552 4377 547C4376 526 4377 502 4375 482C4371 450 4361 424 4344 408Z" className="tint-solid" data-fade />
      <path d="M4362 415C4375 433 4380 460 4380.5 488" className="ink ink-paper" strokeOpacity={0.55} />
    </>
  );
}

type FileProps = { x: number; y: number; w: number; h: number; rot: number; seed: number; tempo: number; children: ReactNode };

/** One of the four things the clinic used to keep in four places. */
function File({ tempo, children, ...sheet }: FileProps) {
  return (
    <g className="float" style={vars({ "--a": 4, "--t": `${tempo}s` })}>
      <Sheet {...sheet}>{children}</Sheet>
    </g>
  );
}

function Appointments() {
  return (
    <File x={3852} y={142} w={108} h={84} rot={-5} seed={121} tempo={7}>
      <path d="M0 21H108M26 5V-5M54 5V-5M82 5V-5" className="ink" />
      <path d="M58 45H78V63H58Z" className="tint-violet wake" fillOpacity={0.5} data-fade />
      <path d="M14 45H98M14 63H98M36 28V78M57 28V78M78 28V78" className="ink ink-fine" strokeOpacity={0.5} />
      <path d="M62 54L67 59L76 48" className="ink" />
    </File>
  );
}

function Records() {
  return (
    <File x={3862} y={254} w={102} h={76} rot={4} seed={131} tempo={9}>
      <path d={roundRect(12, 13, 34, 44, 2)} className="tint-wash wake" data-fade />
      <path d={`${handCircle(29, 29, 7.5, 2)}M15 56C16 44 42 44 43 56`} className="ink" />
      <Scribble x={56} y={20} w={34} rows={4} gap={11} seed={14} />
    </File>
  );
}

/** Frames on a shelf. */
function Stock() {
  const pair = (x: number, y: number) =>
    `${handCircle(x, y, 7, x)}${handCircle(x + 19, y, 7, y)}M${x + 7} ${y - 2}C${x + 9} ${y - 5} ${x + 10} ${y - 5} ${x + 12} ${y - 2}M${x - 7} ${y - 3}L${x - 11} ${y - 5}M${x + 26} ${y - 3}L${x + 30} ${y - 5}`;
  return (
    <File x={4262} y={134} w={122} h={92} rot={4} seed={141} tempo={8}>
      <path d={`${pair(26, 27)}${pair(76, 27)}${pair(26, 66)}`} className="ink" style={vars({ "--w": 1.1 })} />
      <path d="M8 38H114M8 78H114" className="ink ink-fine" />
      <path d="M66 77V58H82V77ZM86 77V52H101V77Z" className="tint-wash wake" data-fade />
      <path d="M66 77V58H82V77ZM86 77V52H101V77ZM66 64H82M86 59H101" className="ink ink-fine" />
    </File>
  );
}

function Bill() {
  const edge = "M0 0H86V118L79 112L72 119L65 112L58 119L50 112L43 119L36 112L29 119L21 112L14 119L7 112L0 118Z";
  return (
    <g className="float" style={vars({ "--a": 4, "--t": "10s" })}>
      <g transform="translate(4424 232) rotate(-4)">
        <path d={edge} className="tint-paper" data-fade />
        <path d={edge} className="ink" />
        <path d={handLine(12, 16, 50, 16, 3, 1)} className="ink ink-bold" />
        <path d="M12 32H44M62 32H74M12 44H50M60 44H74M12 56H38M64 56H74M12 68H74" className="ink ink-fine" />
        <path d="M12 82H34" className="ink" />
        <path d={roundRect(48, 74, 28, 15, 7)} className="tint-violet wake" fillOpacity={0.55} data-fade />
        <path d="M54 81.5H70" className="ink" />
      </g>
    </g>
  );
}

/** Threads from every file to the one pair of glasses. */
function Wiring() {
  return (
    <>
      <path d="M3908 230C3906 238 3908 246 3912 253M3966 300C3984 306 3990 330 3996 356M4306 232C4300 280 4262 330 4224 362M4422 300C4392 310 4356 350 4330 392" className="ink ink-fine" />
      {[
        [3908, 230],
        [3966, 300],
        [4306, 232],
        [4422, 300],
      ].map(([x, y]) => (
        <Dot key={x} x={x} y={y} r={3.2} tone="violet" />
      ))}
      {[
        [3996, 358],
        [4224, 363],
        [4330, 393],
      ].map(([x, y]) => (
        <Dot key={x} x={x} y={y} r={3.2} />
      ))}
    </>
  );
}

export function VisionOptical() {
  return (
    <>
      <Build near={[3872, 396]} span={320}>
        <Bloom x={4178} y={214} r={96} ry={104} seed={61} />
        <EyeChart />
      </Build>
      <Build near={[3900, 424]} span={240}>
        <Appointments />
        <Records />
      </Build>
      <Build near={[4000, 364]} span={340}>
        <Glasses />
      </Build>
      <Build near={[4180, 352]} span={260}>
        <Stock />
        <Bill />
        <Guide d="M4530 372C4552 440 4498 500 4424 500" start={[4530, 372]} end={[4424, 500]} tone="violet" />
      </Build>
      <Build near={[4260, 382]} span={200}>
        <Wiring />
      </Build>
    </>
  );
}
