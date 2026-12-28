// The opening: the line comes in stiff and sure of itself, finds a person, and
// their thoughts stream away to the right, from loose windows to a horizon.

import type { ComponentType, MouseEvent } from "react";
import { site } from "../../data/content";
import { opening, voice } from "../../data/journey";
import { head } from "../art/head";
import { useGoTo } from "../context";
import { Arrow, Body, Eyebrow, Heading } from "../copy";
import { Build, Dot, Drawing } from "../ink";
import type { Point, Scene } from "../types";
import { Voice } from "../Voice";
import { KNOT } from "../untangle";
import "./hero.css";
import { City, CityArcs, Mountain, Ridge, Rise, Sun } from "./parts/heroHorizon";
import { life } from "./parts/heroLife";
import { SOFT, STIFF } from "./parts/heroSignal";
import { Birds, Crescent, LooseHair, Sprig, Strands } from "./parts/heroMind";
import { BrowserFrame, ChartCard, ImageFrame, LowerArc, Phone, Pie, SideArc, VioletFrame } from "./parts/heroWindows";

function Opening() {
  const goTo = useGoTo();
  const go = (id: string) => (e: MouseEvent) => {
    e.preventDefault();
    goTo(id);
  };
  return (
    <>
      {/* The loading screen hands its drawing of the name over to this one. */}
      <div className="hero-id">
        <p data-name className="hero-name">
          {site.name}
        </p>
        <span aria-hidden className="eyebrow-line arrive" />
        <Eyebrow>{opening.eyebrow}</Eyebrow>
      </div>
      <Heading as="h1" script lines={opening.title} className="hero-title" />
      <Body n={9} className="mt-[1.3em] max-w-[20.5em]">
        {opening.body}
      </Body>
      <p className="beat-links arrive flex flex-wrap gap-3" style={life({ "--i": 11 })}>
        <a href="#interfaces" onClick={go("interfaces")} className="pill pill-solid">
          Explore my work <Arrow />
        </a>
        <a href="#contact" onClick={go("contact")} className="pill">
          Get in touch <Arrow />
        </a>
      </p>
      {/* By the knot, small, so that it does not compete with the headline. */}
      <div data-aside className="voice-first" aria-live="polite">
        <Voice className="voice-opening" name={voice.intro} lines={voice.opening} />
        <Voice className="voice-reply" lines={voice.reply} />
      </div>
    </>
  );
}

const FOLD = life({ "--w": 0.7 });

/** The figure is drawn in four sittings as the line comes up under it. */
const SITTINGS: { near: Point; upTo: number }[] = [
  { near: [650, 689], upTo: 0.2 },
  { near: [771, 695], upTo: 0.45 },
  { near: [830, 691], upTo: 0.7 },
  { near: [889, 683], upTo: 1 },
];

function Figure() {
  const n = head.strokes.length;
  return (
    <>
      {SITTINGS.map(({ near, upTo }, i) => (
        <Build key={upTo} near={near} span={200}>
          <Drawing data={head} from={Math.round((SITTINGS[i - 1]?.upTo ?? 0) * n)} to={Math.round(upTo * n)} />
        </Build>
      ))}
      {/* The sleeve, the folds under the arm, and the hem above the line. */}
      <Build near={[974, 640]} span={110}>
        <path className="ink ink-fine" d="M953 527C942 549 936 574 936.6 598C937 611 940.6 622 946 632" />
        <path className="ink ink-fine" style={FOLD} d="M936.8 603C929 600.6 920 602.6 911 608" />
        <path className="ink ink-fine" style={FOLD} d="M937.6 610C931 612 925 618 921.4 626" />
        <path className="ink ink-fine" style={FOLD} d="M961 654.6C950 662 934 667 915 670.6" />
      </Build>
    </>
  );
}

/** The knot that opens the loading screen, and that the last scene unties. */
const TANGLE =
  "M1172 295.2C1181.4 295.2 1192 296.5 1198.2 289.5C1202.2 285 1205.5 279.1 1203.9 273.3C1201.7 265.6 1191 264.3 1183 263.9C1173.6 263.4 1162.7 265.9 1158.2 274.1C1154.3 281.2 1156.9 289.6 1159.8 297.1C1165.2 310.9 1179.8 326.1 1194 321.9C1203.4 319.1 1209.3 310 1212.6 300.8C1216.5 289.8 1215.5 277.2 1208.9 267.6C1203.8 260.3 1196.8 252.7 1188 253.3C1180.5 253.8 1174 259 1170.6 265.7C1167.4 272 1164 282.7 1170.3 286C1174 287.9 1177.9 285.7 1182 285.3C1190.2 284.4 1199.6 286.8 1205.2 280.6C1208.6 276.9 1211.6 272.1 1210.4 267.2C1208.8 260.4 1199 259.7 1192 259.3C1183.7 258.9 1173.7 260.3 1169.8 267.6C1166.7 273.5 1168.6 280.4 1171.3 286.5";
const KNOTS = [
  { turn: 0, size: 1.4, w: 0.85, o: 1 },
  { turn: 97, size: 1.3, w: 0.6, o: 0.7 },
  { turn: 205, size: 1.5, w: 0.5, o: 0.5 },
];

/** Where the line sets out. */
function Complexity() {
  return (
    <>
      {/* Until a visitor scribbles a knot of their own. */}
      <g className="hero-knot">
        {KNOTS.map(({ turn, size, w, o }) => (
          <path key={turn} className="ink" style={life({ "--w": w })} strokeOpacity={o} transform={`translate(${KNOT.x} ${KNOT.y}) rotate(${turn}) scale(${size}) translate(-1186 -288)`} d={TANGLE} />
        ))}
      </g>
      <g className="breathe">
        <circle data-fade className="tint-wash" fillOpacity={0.55} cx={76} cy={405} r={23} />
      </g>
      <circle data-fade className="tint-violet pulse-ring" fillOpacity={0.3} cx={76} cy={405} r={15} />
      <Dot x={76} y={405} r={7} tone="violet" />
    </>
  );
}

function VioletDots() {
  return (
    <>
      <Dot x={977} y={493.4} r={4} tone="violet" />
      <Dot x={1012} y={668} r={2.6} tone="violet" />
    </>
  );
}

/**
 * Everything around the figure, back to front. The windows lie behind the
 * strands that thread through them, so this is not the order they arrive in:
 * `near` decides that. All up to the phone is finished before the first scroll.
 */
const AROUND: { Draw: ComponentType; near: Point; span: number; after?: number }[] = [
  { Draw: Birds, near: [974, 568], span: 130, after: 10 },
  { Draw: LooseHair, near: [960, 535], span: 220 },
  { Draw: ChartCard, near: [1048, 471], span: 170 },
  { Draw: BrowserFrame, near: [1080, 460], span: 190 },
  { Draw: ImageFrame, near: [1110, 457], span: 170 },
  { Draw: Phone, near: [1120, 457], span: 170 },
  { Draw: LowerArc, near: [1130, 457], span: 170 },
  { Draw: Pie, near: [1237, 440], span: 150 },
  { Draw: VioletFrame, near: [1260, 403], span: 220 },
  { Draw: SideArc, near: [1310, 390], span: 160 },
  { Draw: Strands, near: [974, 568], span: 170, after: 30 },
  { Draw: Sprig, near: [974, 568], span: 210 },
  { Draw: Rise, near: [1160, 457], span: 330 },
  { Draw: City, near: [1300, 393], span: 330 },
  { Draw: Ridge, near: [1312, 385], span: 300 },
  { Draw: CityArcs, near: [1283, 325], span: 200 },
  { Draw: Mountain, near: [1393, 250], span: 170 },
  { Draw: Sun, near: [1518, 119.6], span: 150 },
  { Draw: VioletDots, near: [977, 493.4], span: 90 },
];

function Art() {
  return (
    <>
      <Build near={[76, 405]} span={260}>
        <Complexity />
      </Build>
      <Build near={[940, 671]} span={170}>
        <Crescent />
      </Build>
      <Figure />
      {AROUND.map(({ Draw, ...when }, i) => (
        <Build key={i} {...when}>
          <Draw />
        </Build>
      ))}
    </>
  );
}

const THREAD = [
  // Up to here it was stiff (see heroSignal.ts). Meeting the person, it bends for the first time.
  "M889 682.6",
  // Closing the chest, up the shoulder, and round the collar.
  "C926 676.4 962 668 974 640C982 619 979 592 974.6 568C971 547 961 530 951.4 519C945 511.6 938 507 935 501.6C931 495 920 494.6 918.6 498.6C917.6 502.4 926 502.8 933 503.6C950 505.4 963 498.6 977 493.4",
  // A small loop, then the ground the windows stand on.
  "C1000 485.4 1018 480 1034 474.8C1042 472.4 1048 478 1047.4 484C1047 489.4 1043.6 491.6 1040.6 491.2C1036.6 490.6 1034.4 486 1035 482.4C1035.8 477.4 1040 474.4 1046 471.6C1060 466 1074 461 1090 457.8C1100 456 1112 456.6 1122 456.6C1140 456.6 1160 456 1174 456.8C1188 457.4 1192 463.6 1207 463.8",
  // Up through the violet window.
  "C1240 464 1240 436 1246 420C1252 404 1262 401.6 1283 400.6C1303 400 1313.6 392 1313.6 374C1313.6 361 1306 354.4 1300 347.4C1292 337.6 1280.6 326 1280.6 313C1280.6 300 1290 294 1303 288.6C1335 275 1370 262 1393 250",
  // Under the mountain, with one more loop, and once round the sun.
  "C1412 240 1413 221 1420 213.6C1427 206.6 1434 205.6 1440 205.8C1446 206 1448 211 1447.6 215.6C1447 220.6 1443.6 223.2 1440.6 222.8C1436.6 222.4 1435 218 1435.6 213.6C1436.2 208.8 1440 206 1446 205.8C1466 205.6 1474 201.4 1482 191.4C1491 180 1502 167.6 1518 166.4",
  "C1530.8 166.2 1541.4 156 1541.4 143C1541.4 130 1531 119.6 1518 119.6C1505 119.6 1494.6 130 1494.6 143C1494.6 156 1505 166.4 1518 167C1550 168.4 1560 118 1600 118",
].join("");

export const hero: Scene = {
  id: "hero",
  axis: "x",
  width: 1600,
  height: 900,
  thread: THREAD,
  before: { stiff: STIFF, soft: SOFT },
  weight: 1.3,
  // With the person come the first doubts: loose strokes that try other ways.
  loose: [
    [[889, 682.6], 0],
    [[974, 600], 2.5],
    [[977, 493], 5],
    [[1122, 456], 9],
    [[1313, 374], 11],
    [[1393, 250], 10],
    [[1600, 118], 18],
  ],
  Art,
  beats: [
    { id: "hero", x: 313, y: 172, w: 470, near: [29, 405], content: <Opening /> },
    { id: "voice-listening", voice: true, x: 1296, y: 520, w: 380, near: [1393, 250], settle: 330, settleCompact: 300, content: <Voice lines={voice.listening} /> },
  ],
};
