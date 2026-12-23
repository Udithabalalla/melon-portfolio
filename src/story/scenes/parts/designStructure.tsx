// Stop two, Structure: the three small sketches again, now ruled and measured.
// The line is the wire between them: find it, see it, do it.

import type { ReactNode } from "react";
import type { Point } from "../../types";
import { Build, Dot, Hand } from "../../ink";
import { CHECK, DETAIL, LIST, MAP, WIRE, WIRE_Y } from "./designLine";
import { Bloom, LooseArrow, Measure, pace, Placeholder, weight } from "./designPens";

const { w: W, h: H } = WIRE;
const RULED = weight(1.15);
const FAINT = weight(0.65);

/** Pencilled guides that run past the edges of a screen, as if left by a ruler. */
function Guides({ reach = 26 }: { reach?: number }) {
  const lines = [`M${-reach} 0H${W + reach}`, `M${-reach * 0.7} ${H}H${W + reach * 1.2}`, `M0 ${-reach}V${H + reach * 0.8}`, `M${W} ${-reach * 0.8}V${H + reach}`];
  return (
    <>
      {lines.map((d) => (
        <path key={d} className="ink ink-fine" style={FAINT} d={d} />
      ))}
    </>
  );
}

/** One wireframe. Children use its top-left corner as 0,0. */
function Wireframe({ at, children }: { at: { x: number; y: number }; children: ReactNode }) {
  return (
    <g transform={`translate(${at.x} ${at.y})`}>
      <Guides />
      <rect className="tint-paper" width={W} height={H} rx={16} data-fade />
      <rect className="ink" style={weight(1.35)} width={W} height={H} rx={16} />
      <path className="ink ink-fine" d={`M${W / 2 - 18} 10H${W / 2 + 18}`} />
      {children}
    </g>
  );
}

/** Ruled lines standing in for text. */
function Text({ x, y, widths, gap = 9 }: { x: number; y: number; widths: number[]; gap?: number }) {
  return (
    <>
      {widths.map((w, i) => (
        <path key={i} className="ink ink-fine" d={`M${x} ${y + i * gap}h${w}`} />
      ))}
    </>
  );
}

function TitleBar({ width }: { width: number }) {
  return (
    <>
      <path className="ink" style={RULED} d="M20 28l-5 5 5 5" />
      <path className="ink" style={weight(3)} d={`M30 33h${width}`} />
    </>
  );
}

const ROWS = [92, 140, 188, 236];

function ListScreen() {
  const picked = WIRE_Y.list - LIST.y;
  return (
    <Wireframe at={LIST}>
      <TitleBar width={46} />
      <rect className="ink" style={RULED} x={14} y={46} width={122} height={18} rx={9} />
      <circle className="ink ink-fine" cx={25} cy={55} r={3.4} />
      <path className="ink ink-fine" d="M27.6 57.6l3 3" />
      <rect className="tint-wash" x={8} y={picked - 23} width={W - 9} height={46} data-fade />
      {ROWS.map((y, i) => (
        <g key={y}>
          <Placeholder x={14} y={y - 15} w={30} h={30} r={3} />
          <path className="ink" style={weight(1.8)} d={`M54 ${y - 8}h${[52, 60, 44, 56][i]}`} />
          <Text x={54} y={y + 2} widths={[[66, 58, 70, 50][i], [40, 48, 30, 42][i]]} gap={8} />
          {i < ROWS.length - 1 && <path className="ink ink-fine" style={FAINT} d={`M14 ${y + 24}H${W}`} />}
        </g>
      ))}
      <path className="ink" style={RULED} d={`M0 274H${W}`} />
      {[30, 60, 90, 120].map((x) => (
        <circle key={x} className="ink" style={RULED} cx={x} cy={292} r={5} />
      ))}
      <circle className="tint-violet" cx={W} cy={picked} r={4.5} data-fade />
    </Wireframe>
  );
}

function MapScreen() {
  const enters = WIRE_Y.mapIn - MAP.y;
  const leaves = WIRE_Y.mapOut - MAP.y;
  return (
    <Wireframe at={MAP}>
      <path className="tint-wash" d="M74 128L112 131L110 172L78 160ZM1 189L48 175L60 180V222H1Z" data-fade />
      <path className="ink ink-fine" d={`M0 84L62 62L${W} 78M0 188L48 174L118 206L${W} 196M36 48V222M62 62L74 222M118 48L108 222M0 118L150 128`} />
      <rect className="tint-paper" x={14} y={22} width={122} height={20} rx={10} data-fade />
      <rect className="ink" style={RULED} x={14} y={22} width={122} height={20} rx={10} />
      <path className="ink ink-fine" d="M28 32h48" />
      <path className="ink ink-violet" style={weight(2)} d={`M0 ${enters}H36L${72} ${enters - 6}L92 ${enters - 14}L110 ${leaves}H${W}`} />
      <g transform={`translate(92 ${enters - 14})`}>
        <g className="pulse-ring">
          <circle className="ink ink-violet" style={weight(1)} r={13} />
        </g>
        <path className="tint-paper" d="M0 0C-14 -17 -10 -33 0 -33C10 -33 14 -17 0 0Z" data-fade />
        <path className="ink" style={weight(1.5)} d="M0 0C-14 -17 -10 -33 0 -33C10 -33 14 -17 0 0Z" />
        <circle className="tint-violet" cy={-21} r={4.2} data-fade />
      </g>
      <rect className="tint-paper" x={8} y={222} width={W - 16} height={84} rx={10} data-fade />
      <rect className="ink" style={RULED} x={8} y={222} width={W - 16} height={84} rx={10} />
      <path className="ink ink-fine" d={`M${W / 2 - 10} 230h20`} />
      <Placeholder x={18} y={242} w={36} h={36} r={3} />
      <path className="ink" style={weight(1.8)} d="M64 247h50" />
      <Text x={64} y={258} widths={[62, 48, 56]} gap={9} />
      <path className="ink ink-fine" d="M18 292h114" />
    </Wireframe>
  );
}

/** The same screen comes back at the last stop, finished. */
function DetailScreen() {
  return (
    <Wireframe at={DETAIL}>
      <path className="ink" style={RULED} d="M20 22l-5 5 5 5" />
      <Placeholder x={12} y={40} w={126} h={96} r={4} />
      <path className="ink" style={weight(3.4)} d="M12 154h84" />
      <Text x={12} y={168} widths={[122, 104]} gap={10} />
      <path className="ink ink-fine" d="M12 194H138M12 218H138" />
      <path className="ink" style={weight(1.8)} d="M12 206h46" />
      <rect className="ink" style={RULED} x={114} y={199} width={24} height={14} rx={7} />
      <circle className="ink" style={RULED} cx={131} cy={206} r={4.6} />
      <rect className="ink" style={RULED} x={12} y={226} width={126} height={24} rx={5} />
      <path className="ink ink-fine" d="M20 238h40" />
      <rect className="tint-wash" x={12} y={259} width={126} height={27} rx={13.5} data-fade />
      <rect className="ink" style={weight(1.5)} x={12} y={259} width={126} height={27} rx={13.5} />
      <path className="ink" style={weight(2.2)} d="M58 272.5h34" />
      <path className="ink ink-fine" d={`M${W / 2 - 22} 302h44`} />
    </Wireframe>
  );
}

/** The rows everything sits on, marked at the side of the last screen. */
function BaselineGrid() {
  const x = DETAIL.x + W;
  return (
    <>
      {Array.from({ length: 15 }, (_, i) => (
        <path key={i} className="ink ink-fine" style={FAINT} d={`M${x} ${DETAIL.y + 40 + i * 16}h${i % 5 === 0 ? 38 : 24}`} />
      ))}
      <Measure from={[x + 48, DETAIL.y + 40]} to={[x + 48, DETAIL.y + 56]} label="16" side={9} className="ink ink-violet" />
    </>
  );
}

/** A wooden ruler, laid along the step from screen to screen. */
function Ruler() {
  const length = 430;
  return (
    <g transform="translate(252 1432) rotate(15.3)">
      <rect className="tint-wash" x={7} y={8} width={length} height={42} fillOpacity={0.7} data-fade />
      <rect className="tint-paper" width={length} height={42} data-fade />
      <rect className="ink" style={weight(1.3)} width={length} height={42} rx={1.5} />
      <path className="ink ink-fine" style={FAINT} d={`M0 34H${length}`} />
      <path className="ink ink-fine" d={Array.from({ length: 41 }, (_, i) => `M${15 + i * 10} 0v${i % 10 === 0 ? 17 : i % 5 === 0 ? 12 : 7}`).join("")} />
      {[0, 1, 2, 3, 4].map((n) => (
        <text key={n} className="tint-ink" x={15 + n * 100} y={29} textAnchor="middle" fontSize={11} data-fade>
          {n}
        </text>
      ))}
    </g>
  );
}

/** Does it work? If not, back to the start. */
function Check() {
  const { x, y, r } = CHECK;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path className="tint-paper" d={`M0 ${-r}L${r} 0L0 ${r}L${-r} 0Z`} data-fade />
      <path className="ink" style={weight(1.35)} d={`M0 ${-r}L${r} 0L0 ${r}L${-r} 0Z`} />
      <path className="ink ink-violet" style={weight(2.2)} d="M-9 0L-2 7L10 -8" />
    </g>
  );
}

/** A dot that runs along the wire between two screens. */
function Pulse({ from, name }: { from: Point; name: string }) {
  return (
    <g className={`design-pulse ${name}`}>
      <circle className="tint-violet" cx={from[0]} cy={from[1]} r={4} data-fade />
    </g>
  );
}

export function Structure() {
  const listOut: Point = [LIST.x + W, WIRE_Y.list];
  const mapOut: Point = [MAP.x + W, WIRE_Y.mapOut];
  return (
    <>
      <Build near={[560, 955]} span={300}>
        <Bloom x={MAP.x + 128} y={MAP.y + 24} r={118} seed={91} />
      </Build>
      <Build near={[LIST.x + W / 2, LIST.y]} after={-150} span={330}>
        <ListScreen />
      </Build>
      <Build near={listOut} after={-60} span={300}>
        <MapScreen />
      </Build>
      <Build near={mapOut} after={-60} span={300}>
        <DetailScreen />
        <BaselineGrid />
      </Build>
      <Build near={listOut} after={120} span={260}>
        <Measure from={[LIST.x + W, 1078]} to={[MAP.x, 1078]} label="54" />
        <Measure from={[LIST.x, LIST.y + H + 26]} to={[LIST.x + W, LIST.y + H + 26]} label="150" side={18} />
        <Hand x={LIST.x + 92} y={LIST.y - 18} lines={["find it"]} size={32} rot={-7} />
        <Hand x={MAP.x + 34} y={MAP.y - 18} lines={["see it"]} size={32} rot={-7} />
        <Hand x={DETAIL.x + 44} y={DETAIL.y - 18} lines={["do it"]} size={32} rot={-7} />
        <Pulse from={listOut} name="design-pulse-list" />
        <Pulse from={mapOut} name="design-pulse-map" />
      </Build>
      <Build near={[CHECK.x, CHECK.y]} after={-60} span={300}>
        <Check />
        <path d={`M${CHECK.x - CHECK.r - 6} ${CHECK.y}C590 1646 280 1606 218 1424C200 1364 220 1310 256 1290`} fill="none" stroke="rgb(var(--ink-line))" strokeWidth={1.2} strokeDasharray="1 7" strokeLinecap="round" data-fade />
        <LooseArrow points={[[240, 1296], [258, 1288]]} size={9} className="ink ink-violet" />
        <Hand x={344} y={1656} lines={["test it, then again"]} size={32} rot={-5} />
        <g className="twinkle" style={pace({ t: 5 })}>
          <Dot x={218} y={1424} r={4} tone="violet" />
        </g>
      </Build>
      <Build near={[560, 955]} after={60} span={300}>
        <Ruler />
      </Build>
    </>
  );
}
