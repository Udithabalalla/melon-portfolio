// Workforce Planning: the line becomes the emotional curve of a planner's
// journey, from the year's plan down to a single day.

import { Build, Dot, Hand, handCircle, handLine, Scribble, Sheet } from "../../ink";
import { Bloom, Guide, hatch, roundRect, vars } from "./interfacesKit";
import { Planner } from "./interfacesFaces";

const JOURNEY = { x: 2226, y: 138, w: 432, h: 274, rot: 2 };

/** The moments on the curve, one for each planning horizon. */
export const MOMENTS = [
  { x: 2314, y: 262, label: "year" },
  { x: 2404, y: 224, label: "quarter" },
  { x: 2502, y: 312, label: "week" },
  { x: 2588, y: 254, label: "day" },
] as const;

function JourneyMap() {
  return (
    <Sheet {...JOURNEY} fill="none" double seed={71}>
      <path d={handLine(26, 34, 128, 34, 4, 1)} className="ink ink-bold" />
      <path d={handLine(26, 49, 196, 49, 6, 1)} className="ink ink-fine" />
            {MOMENTS.map(({ label }, i) => {
        const x = 50 + i * 92;
        return (
          <g key={label}>
            {i === 2 && <path d={roundRect(x + 3, 213, 84, 32, 3)} className="tint-wash wake" data-fade />}
            <path d={`${handLine(x, 210, x + 84, 210, i, 2)}${handLine(x + 84, 210, x + 84, 242, i + 3, 2)}${handLine(x + 84, 242, x, 242, i + 5, 2)}${handLine(x, 242, x, 210, i + 7, 2)}`} className="ink ink-fine" />
            <Hand x={x + 42} y={233} lines={[label]} size={27} rot={-2} anchor="middle" />
          </g>
        );
      })}
    </Sheet>
  );
}

function Moments() {
  return (
    <>
      <path d={MOMENTS.map(({ x, y }) => `M${x} ${y + 9}V${344 + (x - 2314) * 0.035}`).join("")} className="guide" data-fade />
      {MOMENTS.map(({ x, y, label }, i) => (
        <g key={label} className="twinkle" style={vars({ "--t": `${3.5 + i * 0.7}s`, "--d": `${i * 0.5}s` })}>
          <Dot x={x} y={y} r={5.5} tone="violet" />
        </g>
      ))}
      {/* High hopes in the quarter, and the week where the plan comes apart. */}
      <path d="M2404 206V194M2417 210L2425 201M2391 210L2383 201" className="ink" />
      <path d="M2520 306C2516 296 2532 292 2536 302C2540 314 2518 318 2518 306C2518 294 2542 294 2544 306C2546 318 2524 324 2522 310C2521 300 2538 300 2548 312" className="ink ink-fine" />
    </>
  );
}

function PersonaCard() {
  return (
    <g className="sway" style={vars({ "--a": "0.8deg", "--t": "8s", "--from": "50% 0%" })}>
      <Sheet x={2140} y={352} w={126} h={170} rot={-7} seed={81} double>
        <path d={roundRect(15, 16, 96, 82, 2)} className="tint-wash wake" data-fade />
        <Planner x={63} y={56} />
        <path d={`${handLine(15, 16, 111, 16, 3, 2)}${handLine(111, 16, 111, 98, 4, 2)}${handLine(111, 98, 15, 98, 5, 2)}${handLine(15, 98, 15, 16, 6, 2)}`} className="ink ink-fine" />
        <path d={handLine(15, 114, 74, 114, 6, 1)} className="ink ink-bold" />
        <Scribble x={15} y={129} w={94} rows={3} gap={11} seed={12} />
      </Sheet>
      <circle cx={2207} cy={350} r={7} className="tint-violet" data-fade />
      <path d={handCircle(2207, 350, 7, 5)} className="ink ink-fine" />
    </g>
  );
}

/** A square note with one corner lifting. */
function StickyNote({ x, y, rot, seed, tempo, tone = "wash" }: { x: number; y: number; rot: number; seed: number; tempo: number; tone?: "wash" | "violet" }) {
  const shape = "M0 0H62V46C58 54 52 60 45 63H0Z";
  return (
    <g className="sway" style={vars({ "--a": "1.2deg", "--t": `${tempo}s`, "--from": "50% 0%" })}>
      <g transform={`translate(${x} ${y}) rotate(${rot})`}>
        <path d={shape} className="tint-paper" data-fade />
        <path d={shape} className={`tint-${tone} wake`} fillOpacity={tone === "violet" ? 0.5 : 1} data-fade />
        <path d={shape} className="ink" />
        <path d="M45 63C46 56 46 51 44 46C50 48 56 48 62 46" className="ink ink-fine" />
        <Scribble x={9} y={17} w={44} rows={3} gap={10} seed={seed} />
      </g>
    </g>
  );
}

/** Crews down the side, days across the top. The last crew still has a gap. */
const SHIFTS = [
  { row: 0, from: 0, days: 3, fill: "hatch" },
  { row: 0, from: 5, days: 2, fill: "hatch" },
  { row: 1, from: 1, days: 4, fill: "wash" },
  { row: 2, from: 0, days: 2, fill: "wash" },
  { row: 2, from: 3, days: 4, fill: "hatch" },
  { row: 3, from: 2, days: 3, fill: "gap" },
] as const;

function ShiftCalendar() {
  const cell = { w: 21.6, h: 24 };
  return (
    <Sheet x={2582} y={434} w={176} h={158} rot={5} seed={91} double>
      <path d={handLine(0, 32, 176, 32, 3)} className="ink ink-fine" />
      <path d={handLine(14, 18, 74, 18, 6, 1)} className="ink ink-bold" />
      <path d={[36, 72, 110, 146].map((x) => `M${x} 6V-9C${x} -13 ${x + 5} -13 ${x + 5} -9V-2`).join("")} className="ink" />
      <path d={[1, 2, 3, 4, 5, 6].map((n) => `M${12 + n * cell.w} 38V148`).join("")} className="ink ink-fine" strokeOpacity={0.32} />
      <path d={[1, 2, 3].map((n) => handLine(8, 40 + n * 27, 168, 40 + n * 27, n, 1)).join("")} className="ink ink-fine" strokeOpacity={0.32} />
      {SHIFTS.map(({ row, from, days, fill }) => {
        const box = roundRect(14 + from * cell.w, 43 + row * 27, days * cell.w - 4, 19, 4);
        return (
          <g key={`${row}${from}`}>
            {fill !== "gap" && <path d={box} className="tint-paper" data-fade />}
            {fill === "wash" && <path d={box} className="tint-wash wake" data-fade />}
            {fill === "hatch" && <path d={hatch(17 + from * cell.w, 45 + row * 27, days * cell.w - 14, 15, 5, 5, row + from)} className="ink ink-fine" strokeOpacity={0.55} />}
            <path d={box} className={fill === "gap" ? "guide guide-violet" : "ink ink-fine"} data-fade={fill === "gap" ? "" : undefined} />
          </g>
        );
      })}
    </Sheet>
  );
}

export function WorkforcePlanning() {
  return (
    <>
      <Build near={[2060, 618]} span={360}>
        <Bloom x={2650} y={404} r={84} ry={78} seed={22} />
        <JourneyMap />
      </Build>
      <Build near={[2180, 520]} span={300}>
        <Guide d="M2146 328C2132 262 2158 196 2204 160" end={[2204, 160]} />
        <PersonaCard />
      </Build>
      <Build near={[2300, 256]} span={300}>
        <Moments />
      </Build>
      <Build near={[2400, 304]} span={280}>
        <StickyNote x={2318} y={410} rot={-5} seed={6} tempo={6} />
        <StickyNote x={2396} y={424} rot={4} seed={7} tempo={7.5} tone="violet" />
        <StickyNote x={2472} y={408} rot={-3} seed={8} tempo={9} />
      </Build>
      <Build near={[2500, 236]} span={320}>
        <ShiftCalendar />
      </Build>
    </>
  );
}
