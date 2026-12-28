// 03 Interfaces: a walk past a studio wall. The line wires six projects
// together, and in each one it becomes part of the thing it was: a road, the
// link between jobs, a journey, a heart, a trend, a pair of glasses.

import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { interfaces, quickStops, voice, work } from "../../data/journey";
import { Arrow, Body, Eyebrow, Heading, placed } from "../copy";
import type { Place, Scene } from "../types";
import { Voice } from "../Voice";
import { OperationsConsole } from "./parts/interfacesConsole";
import { Exhibit, flow, type Knot, smaller } from "./parts/interfacesKit";
import { Lumora } from "./parts/interfacesLumora";
import { CseAnalyzer, TREND } from "./parts/interfacesMarket";
import { BROW, VisionOptical } from "./parts/interfacesOptical";
import { PlanningResearch } from "./parts/interfacesPlanning";
import { JobBundles } from "./parts/interfacesBundles";
import "./interfaces.css";

const LINE = flow([
  [0, 450, 0],
  [410, 660, 0],
  [640, 651, -4],
  [886, 624, -9],
  // Up into the console, where it is a street on the map.
  [1064, 474, -76],
  [1114, 350, -58],
  [1213, 290, -4],
  [1356, 338, 24],
  // Through the work package, then from bar to bar across the weeks.
  [1494, 438, 14],
  [1620, 440, -8],
  [1700, 392, -10],
  [1802, 432, 8],
  [1860, 432, 0],
  [1874, 494, 0],
  [1934, 494, 0],
  [1944, 556, 0],
  [1988, 556, 0],
  [1996, 618, 0],
  [2042, 618, 0],
  [2104, 614, -6],
  [2196, 440, -84],
  // A planner's journey, with its low and its lift.
  [2314, 262, -14],
  [2404, 224, 0],
  [2502, 312, 2],
  [2588, 254, -34],
  [2664, 212, -12],
  // From here on the drawings are smaller, and share one view.
  ...([
    // Down past the calendar to a family's front door.
    [2778, 330, 86],
    [2790, 560, 86],
    [2864, 668, 4],
    [2936, 560, -92],
    // A heart in one stroke.
    [2954, 424, -50],
    [3002, 364, -92],
    [2978, 338, 184],
    [2954, 360, 102, -102],
    [2930, 338, 176],
    [2906, 364, 88],
    [2954, 424, 50],
    [3014, 440, -24],
    [3082, 310, -74],
    [3166, 252, 0],
    [3264, 266, 16],
    [3346, 410, 82],
    // The market's trend, and on into the forecast.
    ...TREND,
    // The brow, bridge and arm of the glasses, and away down.
    ...BROW,
    [4378, 550, 95],
  ] satisfies Knot[]).map(smaller),
  [3812, 660, 90],
  [3812, 900, 90],
]);

function Art() {
  return (
    <>
      <Exhibit slug="operations-console">
        <OperationsConsole />
      </Exhibit>
      <Exhibit slug="job-bundles">
        <JobBundles />
      </Exhibit>
      <Exhibit slug="planning-research">
        <PlanningResearch />
      </Exhibit>
      <Exhibit small slug="lumora-caregiver-companion">
        <Lumora />
      </Exhibit>
      <Exhibit small slug="cse-analyzer">
        <CseAnalyzer />
      </Exhibit>
      <Exhibit small slug="vision-optical-erp">
        <VisionOptical />
      </Exhibit>
    </>
  );
}

function Project({ slug, name, line, label }: (typeof work)[number]) {
  return (
    <Link to={`/work/${slug}`} data-project={slug} className="project has-arrow arrive block">
      <span className="t-eyebrow">{label}</span>
      <h3 className="project-name t-serif mt-[0.12em]">
        <span>{name}</span>
      </h3>
      <span className="t-small mt-[0.6em] block">{line}</span>
      <span className="project-open t-small mt-[0.9em]">
        Open case study <Arrow />
      </span>
    </Link>
  );
}

/** The projects that share a view: a line each, under their drawings. */
function QuickStops() {
  return (
    <>
      <p className="t-hand arrive">{quickStops.label}</p>
      <ul className="quick-stops">
        {quickStops.work.map(({ slug, name, label }, i) => (
          <li key={slug}>
            <Link to={`/work/${slug}`} data-project={slug} className="project quick-stop has-arrow arrive" style={{ "--i": i + 1 } as CSSProperties}>
              <span className="t-serif">
                {name} <Arrow />
              </span>
              <span className="t-eyebrow">{label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

/** Where each project's words sit, and when they arrive, by slug. */
const PLACES: Partial<Record<string, Place>> = {
  "operations-console": { x: 1084, y: 556, w: 384, near: [1000, 566], settle: 420 },
  "job-bundles": { x: 1494, y: 124, w: 372, near: [1500, 440], settle: 590, lower: 110 },
  "planning-research": { x: 2212, y: 560, w: 340, near: [2180, 520], settle: 655 },
};

export const interfacesScene: Scene = {
  id: "interfaces",
  axis: "x",
  width: 4000,
  height: 900,
  thread: LINE,
  weight: 1.7,
  Art,
  beats: [
    { id: "voice-less", voice: true, x: -190, y: 612, w: 400, near: [0, 450], early: 300, settle: 330, settleCompact: 260, content: <Voice lines={voice.less} /> },
    {
      id: "interfaces",
      x: 180,
      y: 170,
      w: 520,
      near: [260, 590],
      settle: 950, // far enough for the first project to be in view
      settleCompact: 560,
      content: (
        <>
          <Eyebrow number={interfaces.number}>{interfaces.label}</Eyebrow>
          <Heading lines={interfaces.title} className="mt-[0.3em]" />
          <Body className="mt-[0.7em] max-w-[23em]">{interfaces.body}</Body>
        </>
      ),
    },
    ...placed(work, PLACES, (p) => p.slug, "Interfaces.tsx").map(({ entry, place }) => ({ id: entry.slug, ...place, content: <Project {...entry} /> })),
    { id: "quick-stops", also: quickStops.work.map((p) => p.slug), x: 2800, y: 584, w: 1010, near: [2830, 500], settle: 1500, settleCompact: 1460, content: <QuickStops /> },
  ],
};
