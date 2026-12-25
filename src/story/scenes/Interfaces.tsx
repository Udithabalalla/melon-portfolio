// 03 Interfaces: a walk past a studio wall. The line wires six projects
// together, and in each one it becomes part of the thing it was: a road, the
// link between jobs, a journey, a heart, a trend, a pair of glasses.

import { Link } from "react-router-dom";
import { interfaces, work } from "../../data/journey";
import { Arrow, Body, Eyebrow, Heading, placed } from "../copy";
import type { Place, Scene } from "../types";
import { DispatcherConsole } from "./parts/interfacesDispatcher";
import { Exhibit, flow } from "./parts/interfacesKit";
import { Lumora } from "./parts/interfacesLumora";
import { CseAnalyzer, TREND } from "./parts/interfacesMarket";
import { BROW, VisionOptical } from "./parts/interfacesOptical";
import { WorkforcePlanning } from "./parts/interfacesPlanning";
import { ServiceProjects } from "./parts/interfacesService";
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
  [4362, 720, 88],
  [4380, 900, 90],
]);

function Art() {
  return (
    <>
      <Exhibit slug="dispatcher-console-settings-and-map">
        <DispatcherConsole />
      </Exhibit>
      <Exhibit slug="service-projects">
        <ServiceProjects />
      </Exhibit>
      <Exhibit slug="workforce-planning-research">
        <WorkforcePlanning />
      </Exhibit>
      <Exhibit slug="lumora-caregiver-companion">
        <Lumora />
      </Exhibit>
      <Exhibit slug="cse-analyzer">
        <CseAnalyzer />
      </Exhibit>
      <Exhibit slug="vision-optical-erp">
        <VisionOptical />
      </Exhibit>
    </>
  );
}

function Project({ slug, name, line, category, year }: (typeof work)[number]) {
  return (
    <Link to={`/work/${slug}`} className="project has-arrow arrive block">
      <span className="t-eyebrow">
        {category} · {year}
      </span>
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

/** Where each project's words sit, and when they arrive, by slug. */
const PLACES: Partial<Record<string, Place>> = {
  "dispatcher-console-settings-and-map": { x: 1084, y: 556, w: 384, near: [1000, 566], settle: 420 },
  "service-projects": { x: 1494, y: 124, w: 372, near: [1500, 440], settle: 590, lower: 110 },
  "workforce-planning-research": { x: 2212, y: 560, w: 340, near: [2180, 520], settle: 655 },
  "lumora-caregiver-companion": { x: 3030, y: 572, w: 320, near: [2790, 560], settle: 1100 },
  "cse-analyzer": { x: 3414, y: 126, w: 340, near: [3330, 380], settle: 710, lower: 130 },
  "vision-optical-erp": { x: 3956, y: 566, w: 360, near: [3936, 434], settle: 505 },
};

export const interfacesScene: Scene = {
  id: "interfaces",
  axis: "x",
  width: 4600,
  height: 900,
  thread: LINE,
  weight: 1.7,
  Art,
  beats: [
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
  ],
};
