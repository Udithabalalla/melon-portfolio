// Where the thinking lands: three cards the line threads together.

import type { ReactNode } from "react";
import { Build, Dot, Hand, handLine, Wash } from "../../ink";
import { Arc, Pin, Someone } from "./ideas-marks";
import { vars, weight } from "./ideas-pen";

type CardProps = { x: number; y: number; width: number; height: number; seed: number; children: ReactNode };

/** A card with softly rounded corners, a loose second outline and some copy. */
function Card({ x, y, width, height, seed, children }: CardProps) {
  const r = 4;
  const text = width * 0.43;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={width} height={height} rx={r} className="tint-paper" data-fade />
      <path
        className="ink"
        d={`M${r} 0L${width - r} 0.4Q${width} 0.4 ${width} ${r}L${width - 0.6} ${height - r}Q${width - 0.6} ${height} ${width - r} ${height}L${r} ${height + 0.6}Q0.4 ${height} 0.4 ${height - r}L0 ${r}Q0 0 ${r + 3} 0.4`}
      />
      <path className="ink ink-fine" d={`${handLine(-4, -2.5, width * 0.4, -2, seed)}${handLine(-4, -2, -3.5, height * 0.6, seed + 1)}${handLine(width * 0.55, height + 3.5, width - 2, height + 4, seed + 2)}`} />
      <path className="ink" d={handLine(text, height * 0.31, width * 0.88, height * 0.31, seed + 3, 1)} />
      <path className="ink ink-fine" d={[0.43, 0.55].map((t, i) => handLine(text, height * t, width * 0.88, height * t, seed + 4 + i, 1)).join("")} />
      <path className="ink ink-fine" d={handLine(text, height * 0.67, width * 0.66, height * 0.67, seed + 6, 1)} />
      {children}
    </g>
  );
}

function Bulb() {
  return (
    <>
      <Wash x={28} y={36} r={16} seed={9} />
      <path className="ink" style={weight(1.2)} d="M24.4 48C24.4 43 21 41 21 35.5C21 31 24 28.5 28 28.5C32 28.5 35 31 35 35.5C35 41 31.6 43 31.6 48ZM24.8 50.5L31.2 50.5M26 53L30 53M28 47L28 40M26 38L28 40.5L30 38" />
      <g className="twinkle" style={vars({ "--t": "2.8s" })}>
        <path className="ink ink-violet" style={weight(1.1)} d="M28 22.5L28 19.5M38 26L40.2 23.8M18 26L15.8 23.8M41.5 35.5L44.5 35.5M14.5 35.5L11.5 35.5" />
      </g>
    </>
  );
}

function Chart() {
  return (
    <>
      <path d="M12 25L40 24L41 52L13 53Z" className="tint-wash" data-fade />
      <path className="ink" style={weight(1.2)} d="M15.5 55L15.5 46L20 46L20 55ZM23.8 55L23.8 41.5L28.5 41.5L28.5 55ZM32.3 55L32.3 36.5L38 36.5L38 55Z" />
      <path className="ink" style={weight(1)} d="M16 40.5L23 37L27 38L36 29.5M32.6 29.2L36.5 29L36.2 33" />
    </>
  );
}

function Person() {
  return (
    <>
      <path d="M10 20L37 19.5L36.5 45L10.5 45.5Z" className="tint-wash" data-fade />
      <path d="M10 20L30 19.5L24 26L11 34Z" className="tint-violet" fillOpacity={0.35} data-fade />
      <Someone x={23.5} y={28} r={5.6} />
    </>
  );
}

export function Opportunities() {
  return (
    <g style={weight(1.25)}>
      <Build near={[1312, 545]} span={260}>
        <Arc d="M1387 371C1356 390 1341 420 1340.5 458C1340.5 470 1341.5 480 1344 491" />
        <Arc d="M1360 537C1374 562 1392 576 1412 581C1434 586 1456 578 1470 569M1516 458C1517 470 1516 482 1514 494" />
        <Dot x={1387.5} y={371} r={1.5} />
        <Dot x={1396.5} y={409} r={1.3} />
        <g className="twinkle" style={vars({ "--t": "5s", "--d": "-1s" })}>
          <Pin x={1387.5} y={340} r={2.8} />
        </g>
        <Pin x={1402} y={578} r={2.8} />
      </Build>
      <Build near={[1363, 481]} after={-60} span={320}>
        <circle cx={1449} cy={456} r={53} className="tint-violet" fillOpacity={0.55} data-fade />
        <Card x={1420} y={500} width={111} height={69} seed={91}>
          <Person />
        </Card>
        <path d="M1357 423L1382 424L1384 505L1400 508L1398 516L1360 515Z" className="tint-wash" data-fade />
        <Card x={1364} y={427} width={118} height={84.5} seed={81}>
          <Chart />
        </Card>
      </Build>
      <Build near={[1482, 475]} after={-60} span={240}>
        <Card x={1415} y={353} width={134} height={83} seed={101}>
          <Bulb />
        </Card>
      </Build>
      <Build near={[1363, 481]} span={80}>
        <Dot x={1346} y={497} r={3.2} />
        <Dot x={1363.5} y={481} r={3.2} />
      </Build>
      <Build near={[1482, 475]} span={80}>
        <Dot x={1482} y={475} r={3.2} />
        <Dot x={1511.5} y={441} r={2.4} />
      </Build>
      <Build near={[1490, 353]} span={260}>
        <Dot x={1490} y={353} r={3.2} />
        <path className="ink" d="M1450 317C1450.5 329 1450 341 1450.5 353" />
        <Hand x={1414} y={314} lines={["Opportunities"]} size={34} rot={-17} />
        <g className="twinkle" style={vars({ "--t": "3.4s", "--d": "-1s" })}>
          <path className="ink" d="M1566 247L1563.5 240M1576 246L1579.5 237M1583 256L1592 252.5" />
        </g>
      </Build>
    </g>
  );
}
