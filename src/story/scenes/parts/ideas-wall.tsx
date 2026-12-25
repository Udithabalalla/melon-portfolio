// Small screens only: there the About copy has its own panel, so the wall
// above the desk is free for a few drawings pegged to a string.

import { Build, Scribble, Sheet, Wash } from "../../ink";
import { Pin } from "./ideas-marks";
import { hatch, leaf, vars, weight } from "./ideas-pen";

const Peg = ({ x, y }: { x: number; y: number }) => (
  <path className="ink" d={`M${x - 3} ${y - 9}L${x + 3} ${y - 9}L${x + 3.5} ${y + 11}L${x - 3.5} ${y + 11}ZM${x - 3} ${y}L${x + 3} ${y}`} />
);

const LEAVES: [number, number, number, number][] = [
  [66, 30, -78, 26],
  [64, 44, -142, 25],
  [63, 50, -28, 27],
  [60, 68, -152, 27],
  [59, 75, -20, 28],
  [57, 93, -156, 23],
  [56, 100, -18, 24],
];

function Botanical() {
  return (
    <g className="sway" style={vars({ "--t": "7s", "--a": "0.9deg", "--from": "50% 0%" })}>
      <Sheet x={1738} y={232} w={122} h={152} rot={-2.5} seed={121} double>
        <Wash x={70} y={72} r={34} ry={38} seed={8} />
        <path className="ink" d="M53 134C56 104 61 66 66 30" />
        {LEAVES.map(([x, y, angle, len]) => (
          <path key={y} className="ink ink-fine" d={leaf(x, y, angle, len)} />
        ))}
      </Sheet>
      <Peg x={1800} y={230} />
    </g>
  );
}

function Plan() {
  return (
    <g className="sway" style={vars({ "--t": "8.5s", "--d": "-3s", "--a": "0.8deg", "--from": "50% 0%" })}>
      <Sheet x={1902} y={248} w={150} h={112} rot={1.5} seed={131}>
        <path className="ink" d="M16 20L60 20L60 90L16 90ZM92 34L132 34L132 76L92 76Z" />
        <path d="M22 50L54 50L54 68L22 68Z" className="tint-violet" fillOpacity={0.55} data-fade />
        <path d="M98 40L126 40L126 52L98 52Z" className="tint-wash" data-fade />
        <Scribble x={22} y={30} w={30} rows={2} gap={9} seed={133} />
        <Scribble x={98} y={60} w={26} rows={2} gap={8} seed={137} />
        <path className="ink ink-fine" d="M65 56C72 52 80 52 87 55M82 51L87.5 55L82 59" />
      </Sheet>
      <Peg x={1978} y={250} />
    </g>
  );
}

function Hills() {
  return (
    <g className="sway" style={vars({ "--t": "6.5s", "--d": "-2s", "--a": "1.1deg", "--from": "50% 0%" })}>
      <Sheet x={2096} y={238} w={104} h={124} rot={-3} seed={141}>
        <circle cx={66} cy={40} r={15} className="tint-violet" fillOpacity={0.55} data-fade />
        <path className="ink" d="M10 74C24 60 34 50 44 54C54 58 62 72 76 66C84 62 90 60 95 62M10 88C30 78 56 84 95 78" />
        <path className="ink ink-fine" d={hatch([46, 58], [70, 72], [-9, 12], 9, 5)} />
        <path className="ink ink-fine" d="M10 12L94 11L95 96L10 97Z" />
      </Sheet>
      <Peg x={2146} y={236} />
    </g>
  );
}

export function Wall() {
  return (
    <g className="ideas-wall" transform="translate(0 40)" style={weight(1.2)}>
      <Build near={[1640, 600]} after={40} span={420}>
        <path className="ink" d="M1660 196C1780 246 1900 262 1990 252C2090 242 2180 222 2262 186" />
        <Pin x={1660} y={196} r={4} />
        <Pin x={2262} y={186} r={4} />
        <Botanical />
        <Plan />
        <Hills />
      </Build>
    </g>
  );
}
