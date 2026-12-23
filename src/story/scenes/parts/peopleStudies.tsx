// Studied along the way: the valley floor, with books, a cap and a diploma.

import { Build, handCircle } from "../../ink";
import { Grass, Post, Sign, Sprig } from "./peopleLand";
import { Arc, Bloom, Mist, nib, Solid, vars } from "./peopleMarks";
import { hatch, ripples } from "./peoplePen";

/** I, B and M in the sign's own space, as plain capitals: the handwriting's I looks like an S. */
const IBM = [
  "M33.3 10.3C31 15 28.6 19.9 25.7 25.2M29.9 10.7L37.4 9.9M22.2 25.6L29.9 24.8",
  "M45.2 9.9C42.6 15 39.9 20.1 37.1 25.4M44.3 10.6C49.1 8.5 54.2 9 52.9 12.6C51.8 15.7 47 17 42 17.2C47.6 16.6 51.1 18.3 49.9 21.2C48.3 24.7 42.4 25.7 36.4 25.2",
  "M54.2 25.4C57.2 20.3 60 15 62.5 9.9C62.3 13.7 62.4 17.2 62.8 20.6C66.5 16.6 70.3 13 74.3 9.4C72.4 14.6 70.3 19.9 68.8 25.2",
];

function LetteredSign({ x, y, w, rot, seed, letters }: { x: number; y: number; w: number; rot: number; seed: number; letters: string[] }) {
  return (
    <>
      <Sign x={x} y={y} w={w} rot={rot} seed={seed}>
        {""}
      </Sign>
      <g transform={`translate(${x} ${y}) rotate(${rot})`}>
        {letters.map((d) => (
          <path key={d} d={d} className="ink" style={nib(1.6)} />
        ))}
      </g>
    </>
  );
}

/** Lying flat, seen from the spine. */
function Spine({ x, y, w, h, tint = "paper", rot = 0 }: { x: number; y: number; w: number; h: number; tint?: "paper" | "wash" | "solid"; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <Solid d={`M3 0L${w - 3} 0Q${w + 2} ${h / 2} ${w - 3} ${h}L3 ${h}Q-2 ${h / 2} 3 0Z`} tint={tint} />
      <path d={`M16 0Q14 ${h / 2} 16 ${h}M21 0Q19 ${h / 2} 21 ${h}M${w - 16} 0Q${w - 14} ${h / 2} ${w - 16} ${h}M${w - 21} 0Q${w - 19} ${h / 2} ${w - 21} ${h}`} className={`ink ink-fine ${tint === "solid" ? "ink-paper" : ""}`} />
      <path d={`M${w * 0.32} ${h / 2}L${w * 0.68} ${h / 2}`} className={`ink ${tint === "solid" ? "ink-paper" : ""}`} style={nib(1.5)} />
    </g>
  );
}

/** Lying flat, seen from the pages. */
function Pages({ x, y, w, h, rot = 0 }: { x: number; y: number; w: number; h: number; rot?: number }) {
  const rows = Array.from({ length: Math.floor((h - 8) / 3) }, (_, i) => `M${8 + (i % 3) * 3} ${6 + i * 3}L${w - 4 - (i % 2) * 6} ${6 + i * 3}`).join("");
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <Solid d={`M${w} 0L6 0Q-5 ${h / 2} 6 ${h}L${w} ${h}L${w} ${h - 4}L10 ${h - 4}Q2 ${h / 2} 10 4L${w} 4Z`} />
      <path d={`M10 4L${w - 3} 4L${w - 3} ${h - 4}L10 ${h - 4}Q2 ${h / 2} 10 4Z`} className="tint-paper" data-fade />
      <path d={`M${w - 3} 4L${w - 3} ${h - 4}`} className="ink" style={nib(1)} />
      <path d={rows} className="ink ink-fine" style={nib(0.5)} />
    </g>
  );
}

function Mortarboard() {
  return (
    <>
      <Solid d="M1184 2388L1187 2416C1206 2428 1256 2427 1273 2414L1276 2386Z" tint="solid" />
      <path d="M1188 2409C1208 2420 1254 2419 1273 2407" className="ink ink-paper" style={nib(0.8)} />
      <Solid d="M1130 2380L1232 2350L1334 2376L1230 2410Z" w={1.4} />
      <path d="M1130 2380L1131 2385L1230 2415L1334 2381L1334 2376" className="ink" />
      <path d={hatch([1146, 2381], [1228, 2406], [42, -13], 18, 5)} className="ink ink-fine" style={nib(0.6)} />
      <path d={hatch([1236, 2356], [1318, 2376], [-20, 6], 8, 7)} className="ink ink-fine" style={nib(0.6)} />
      <path d="M1232 2379C1256 2374 1284 2376 1308 2384" className="ink ink-violet" style={nib(1.8)} />
      <path d={handCircle(1231, 2379, 3.6, 3)} className="ink" />
      <g className="sway" style={vars({ "--from": "50% 0%", "--a": "4deg", "--t": "3.8s" })}>
        <path d="M1308 2384C1312 2396 1311 2408 1312 2420" className="ink ink-violet" style={nib(1.8)} />
        <path d="M1307 2420L1317 2420L1316 2427L1308 2427Z" className="tint-violet" data-fade />
        <path d="M1308 2427L1304 2452M1310 2427L1308 2454M1312 2427L1312 2455M1314 2427L1316 2454M1316 2427L1320 2451" className="ink ink-violet" style={nib(1.2)} />
      </g>
    </>
  );
}

function Diploma() {
  return (
    <g transform="translate(1354 2512) rotate(-4)">
      <Solid d="M10 2L134 0C143 1 146 8 146 17C146 27 142 33 134 34L10 35C3 34 0 27 0 18C0 9 3 3 10 2Z" />
      <path d="M134 0C127 2 124 9 124 17C124 26 128 33 134 34M134 7C130 9 129 13 130 18C131 23 134 25 137 23C140 20 139 14 136 13" className="ink" style={nib(1)} />
      <path d="M18 9L112 8M14 28L110 27" className="ink ink-fine" style={nib(0.6)} />
      <path d="M58 1C54 10 54 26 58 35L76 35C72 26 72 10 76 1Z" className="tint-violet" data-fade />
      <path d="M58 1C54 10 54 26 58 35M76 1C72 10 72 26 76 35" className="ink" style={nib(1)} />
      <Solid d="M66 18C52 2 40 4 42 14C44 24 56 22 66 18Z" tint="wash" />
      <Solid d="M66 18C80 0 94 4 91 14C88 24 76 22 66 18Z" tint="wash" />
      <Solid d="M64 19C56 24 48 29 38 32L46 34L46 42C56 36 64 30 69 21Z" tint="wash" />
      <Solid d="M66 20C74 26 84 30 95 31L87 35L89 42C78 38 69 31 64 22Z" tint="wash" />
      <circle cx={66} cy={18} r={4} className="tint-violet" data-fade />
    </g>
  );
}

/** Still water where the mountain ends. */
function Lake() {
  return (
    <>
      <Mist x={1200} y={2616} r={310} ry={42} seed={8} />
      <g className="people-lap">
        <path d={ripples(900, 1500, 2580, 8, 5)} className="ink ink-fine" style={nib(0.7)} />
      </g>
      <g className="people-lap" style={vars({ "--t": "5s" })}>
        <path d={ripples(1130, 1330, 2562, 5, 11) + ripples(1390, 1490, 2564, 4, 3)} className="ink" style={nib(0.8)} />
      </g>
    </>
  );
}

export function Studies() {
  return (
    <>
      <Build near={[790, 2320]} span={220}>
        <Post x={1024} y={2546} h={232} seed={4} />
        <Sign x={1004} y={2330} w={104} h={40} rot={-4} seed={3}>
          Google
        </Sign>
        <Sign x={924} y={2380} w={118} h={38} rot={3} flip seed={5}>
          CalArts
        </Sign>
        <LetteredSign x={1008} y={2432} w={86} rot={-2} seed={8} letters={IBM} />
        <Grass x={1022} y={2549} h={24} n={6} seed={6} />
        <Arc d="M1116 2322C1156 2288 1220 2280 1262 2300" from={[1116, 2322]} to={[1262, 2300]} violet />
      </Build>
      <Build near={[886, 2450]} span={260}>
        <Bloom x={1262} y={2412} r={104} seed={7} />
        <Spine x={1126} y={2512} w={214} h={38} />
        <Pages x={1142} y={2482} w={186} h={30} rot={0.5} />
        <Spine x={1132} y={2452} w={188} h={30} tint="wash" rot={-0.8} />
        <Spine x={1156} y={2427} w={146} h={24} tint="solid" rot={0.8} />
        <Mortarboard />
      </Build>
      <Build near={[950, 2512]} span={240}>
        <Sprig x={1440} y={2540} h={188} lean={26} seed={4} />
        <Sprig x={1428} y={2536} h={104} lean={-46} seed={8} />
        <Diploma />
        <Grass x={1500} y={2551} h={24} n={6} seed={2} />
        <Lake />
      </Build>
    </>
  );
}
