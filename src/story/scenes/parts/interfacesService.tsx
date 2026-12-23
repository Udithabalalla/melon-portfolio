// Service Projects: loose jobs are gathered into one work package, and the
// line hands them to each other across the weeks.

import type { ReactNode } from "react";
import { Build, Dot, Hand, handCircle, handLine, Scribble, Sheet } from "../../ink";
import { Bloom, Guide, hatch, roundRect, vars } from "./interfacesKit";

const PLAN = { x: 1782, y: 348, w: 272, h: 318, rot: 2 };

/** One bar per job. `x`, `y` are where the line meets its left end. */
const BARS = [
  { x: 1802, y: 432, w: 58, fill: "wash" },
  { x: 1874, y: 494, w: 60, fill: "hatch" },
  { x: 1944, y: 556, w: 44, fill: "violet" },
  { x: 1996, y: 618, w: 46, fill: "wash" },
] as const;

/** Each job has its own little emblem, drawn around 0,0. */
const Fan = () => (
  <>
    <path d={handCircle(0, 0, 14, 3)} className="ink" />
    <path d="M0 0C-3 -5 -2 -11 3 -11C6 -10 4 -4 0 0C6 0 11 3 9 7C7 10 2 5 0 0C-3 5 -8 8 -10 5C-11 1 -5 -1 0 0" className="ink ink-fine" />
  </>
);
const Settings = () => (
  <>
    <path d="M-14 -8H14M-14 1H14M-14 10H14" className="ink ink-fine" />
    <path d={`${handCircle(-5, -8, 3.2, 1)}${handCircle(6, 1, 3.2, 2)}${handCircle(-1, 10, 3.2, 3)}`} className="ink" />
  </>
);
const Pipe = () => (
  <>
    <path d="M-15 5H-2C3 5 5 3 5 -2V-13M-15 13H1C10 13 13 9 13 1V-13M2 -13H16M-15 2V16" className="ink ink-fine" />
    <path d="M9 -13V-17M4 -18H14" className="ink" />
  </>
);
const Visit = () => (
  <>
    <path d="M-10 -12H10V14H-10ZM-4 -15H4V-9H-4Z" className="ink ink-fine" />
    <path d="M-5 3L-1 8L6 -3" className="ink" />
  </>
);

type JobProps = { x: number; y: number; rot: number; seed: number; tempo: number; children: ReactNode };

function Job({ x, y, rot, seed, tempo, children }: JobProps) {
  return (
    <g className="sway" style={vars({ "--a": "0.9deg", "--t": `${tempo}s`, "--from": "0% 50%" })}>
      <Sheet x={x} y={y} w={92} h={58} rot={rot} seed={seed}>
        <g transform="translate(24 29)">{children}</g>
        <Scribble x={48} y={21} w={34} rows={3} gap={9} seed={seed} />
      </Sheet>
    </g>
  );
}

function WorkPackage() {
  return (
    <>
      <Bloom x={1558} y={464} r={58} ry={56} seed={4} />
      <Sheet x={1500} y={394} w={112} h={88} rot={-7} seed={52} weight="ink ink-fine" />
      <Sheet x={1494} y={398} w={114} h={88} rot={-2.5} seed={21} double>
        <path d={handLine(14, 20, 78, 20, 2, 1)} className="ink ink-bold" />
        <Scribble x={14} y={35} w={84} rows={2} gap={10} seed={5} />
        <path d="M14 62H42V74H14ZM48 62H70V74H48Z" className="ink ink-fine" />
        <path d="M15 63H34V73H15Z" className="tint-violet" fillOpacity={0.55} data-fade />
      </Sheet>
      <Hand x={1496} y={532} lines={["one work", "package"]} size={30} rot={-7} />
    </>
  );
}

function Jobs() {
  return (
    <>
      <path d="M1640 432C1652 446 1650 470 1662 476M1640 432C1656 470 1644 540 1660 556M1640 432C1658 500 1634 610 1656 634" className="ink ink-fine" />
      <Dot x={1639} y={431} r={3.6} />
      <Job x={1662} y={352} rot={-4} seed={61} tempo={7}>
        <Fan />
      </Job>
      <Job x={1664} y={446} rot={3} seed={62} tempo={9}>
        <Settings />
      </Job>
      <Job x={1660} y={528} rot={-3} seed={63} tempo={8}>
        <Pipe />
      </Job>
      <Job x={1660} y={606} rot={5} seed={64} tempo={10}>
        <Visit />
      </Job>
    </>
  );
}

function PlanSheet() {
  const week = (PLAN.w - 20) / 4;
  return (
    <Sheet {...PLAN} fill="none" double seed={41}>
      <path d={handLine(0, 48, PLAN.w, 48, 7)} className="ink ink-fine" />
      <path d={[1, 2, 3].map((n) => `M${10 + week * n} 50V${PLAN.h - 14}`).join("")} className="guide" data-fade />
      {[1, 2, 3, 4].map((n) => (
        <Hand key={n} x={week * (n - 0.5) + 4} y={37} lines={[`${n}`]} size={27} rot={0} />
      ))}
      <path d={[86, 148, 210, 272].map((y) => handLine(12, y + 26, PLAN.w - 12, y + 26, y, 1)).join("")} className="ink ink-fine" strokeOpacity={0.28} />
    </Sheet>
  );
}

function Bars() {
  return (
    <>
      <path d="M1757 477C1790 470 1820 490 1868 494M1754 552C1810 546 1880 560 1938 556M1753 640C1830 646 1920 616 1990 618" className="guide" data-fade />
      {BARS.map(({ x, y, w, fill }, i) => (
        <g key={y}>
          <path d={roundRect(x + 2.5, y - 8, w, 21, 5)} className={`${fill === "violet" ? "tint-violet" : "tint-wash"} wake`} data-fade />
          <path d={roundRect(x, y - 11, w, 22, 5)} className="tint-paper" fillOpacity={fill === "violet" ? 0 : 0.55} data-fade />
          {fill === "hatch" && <path d={hatch(x + 4, y - 9, w - 14, 18, 5, 6, i)} className="ink ink-fine" strokeOpacity={0.5} />}
          <path d={roundRect(x, y - 11, w, 22, 5)} className="ink" />
          <Dot x={x} y={y} r={3} />
        </g>
      ))}
    </>
  );
}

/** The milestone where the last job hands over. */
function Milestone() {
  return (
    <g className="breathe" style={vars({ "--t": "3.6s" })}>
      <path d="M2076 605L2088 617L2076 629L2064 617Z" className="tint-violet" data-fade />
      <path d="M2076 605L2088 617L2076 629L2064 617Z" className="ink" />
    </g>
  );
}

export function ServiceProjects() {
  return (
    <>
      <Build near={[1440, 396]} span={220}>
        <WorkPackage />
      </Build>
      <Build near={[1600, 436]} span={300}>
        <Guide d="M1552 384C1560 330 1610 312 1652 326" start={[1552, 384]} />
        <Jobs />
      </Build>
      <Build near={[1700, 392]} span={300}>
        <Bloom x={2022} y={386} r={72} ry={62} seed={9} />
        <PlanSheet />
      </Build>
      <Build near={[1790, 420]} span={360}>
        <Bars />
        <Milestone />
      </Build>
    </>
  );
}
