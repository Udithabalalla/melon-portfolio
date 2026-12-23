// 2025 to 2026, intern at IFS: out where the work happens. Poles, turbines, a
// hard hat, and the journey map made from what people said there.

import { Build, Hand } from "../../ink";
import type { Point } from "../../types";
import { Fir, Grass, Sign } from "./peopleLand";
import { Arc, Mist, nib, Panel, Solid, vars } from "./peopleMarks";
import { crag, curve, hatch, outline } from "./peoplePen";

/** One blade, pointing up from the hub at 0,0. */
const blade = (r: number) => `M${r * -0.025} ${r * -0.05}C${r * -0.07} ${r * -0.2} ${r * -0.05} ${r * -0.34} ${r * -0.03} ${r * -0.5}L0 ${-r}L${r * 0.028} ${r * -0.4}L${r * 0.03} ${r * -0.05}Z`;

function Turbine({ x, y, h, r, t, turn = 0 }: { x: number; y: number; h: number; r: number; t: number; turn?: number }) {
  const w = h * 0.016;
  return (
    <g transform={`translate(${x} ${y})`}>
      <Solid d={`M${-w * 1.9} 0L${-w * 0.8} ${-h}L${w * 0.8} ${-h}L${w * 1.9} 0Z`} w={1} />
      <path d={`M${w * 0.7} ${-h * 0.05}L${w * 0.2} ${-h * 0.8}`} className="ink ink-fine" style={nib(0.6)} />
      <g transform={`translate(0 ${-h}) rotate(${turn})`}>
        <g className="people-rotor" style={vars({ "--t": `${t}s` })}>
          {[0, 120, 240].map((a) => (
            <g key={a} transform={`rotate(${a})`}>
              <Solid d={blade(r)} w={1} />
            </g>
          ))}
          <circle r={r * 0.055} className="tint-ink" data-fade />
        </g>
      </g>
    </g>
  );
}

function Hills() {
  return (
    <>
      <Mist x={1270} y={1532} r={260} ry={40} seed={4} />
      <path d={crag([[968, 1562], [1036, 1530], [1098, 1544], [1176, 1506], [1254, 1518], [1330, 1484], [1392, 1476], [1452, 1500], [1508, 1488]], 7, 3, 28)} className="ink ink-fine" />
      <path d={crag([[1120, 1574], [1200, 1548], [1300, 1540], [1400, 1520], [1508, 1540]], 9, 3, 30)} className="ink ink-fine" style={nib(0.6)} />
      <path d={hatch([1190, 1510], [1310, 1496], [-12, 22], 9, 4)} className="ink ink-fine" style={nib(0.6)} />
    </>
  );
}

const INSULATORS: Point[] = [[1352, 1386], [1372, 1384], [1420, 1379], [1440, 1377]];

function UtilityPole() {
  return (
    <>
      <path d={curve([[1352, 1374], [1306, 1420], [1252, 1448]]) + curve([[1372, 1372], [1320, 1428], [1262, 1448]])} className="ink ink-fine" style={nib(0.7)} />
      <path d={curve([[1420, 1367], [1464, 1384], [1510, 1386]]) + curve([[1440, 1365], [1476, 1376], [1510, 1374]])} className="ink ink-fine" style={nib(0.7)} />
      <path d="M1257 1530L1257 1438M1244 1450L1270 1447" className="ink" style={nib(1)} />
      <Panel pts={[[1390, 1350], [1400, 1349], [1403, 1660], [1391, 1660]]} seed={4} />
      <path d="M1396 1360L1398 1450M1394 1500L1396 1640" className="ink ink-fine" style={nib(0.6)} />
      <path d="M1366 1392L1393 1424M1428 1386L1400 1422" className="ink" style={nib(1)} />
      <Panel pts={[[1342, 1387], [1450, 1376], [1451, 1383], [1343, 1395]]} seed={5} />
      {INSULATORS.map(([x, y]) => (
        <path key={x} d={`M${x - 3.500} ${y}L${x - 2.500} ${y - 6}Q${x} ${y - 13} ${x + 2.500} ${y - 6}L${x + 3.500} ${y}Z`} className="ink" style={nib(1)} />
      ))}
      <Solid d="M1405 1440C1405 1435 1430 1434 1430 1439L1431 1480C1431 1486 1406 1487 1406 1481Z" />
      <path d="M1405 1441C1409 1446 1426 1445 1430 1440M1411 1434L1411 1426M1423 1433L1423 1425M1400 1450L1406 1450M1400 1472L1406 1472" className="ink" style={nib(1)} />
      <path d={hatch([1421, 1448], [1422, 1478], [8, -1], 10, 3)} className="ink ink-fine" style={nib(0.55)} />
    </>
  );
}

// The map stands on its folds: every panel leans the other way.
const FOLDS: Point[] = [[1118, 1672], [1186, 1684], [1246, 1671], [1316, 1683], [1378, 1670], [1446, 1681]];
const TOPS = [1562, 1570, 1562, 1569, 1561, 1567];
/** A point on panel i: u across, v down, both 0 to 1. */
const on = (i: number, u: number, v: number): Point => {
  const [a, b] = [FOLDS[i], FOLDS[i + 1]];
  const top = TOPS[i] + (TOPS[i + 1] - TOPS[i]) * u;
  return [a[0] + (b[0] - a[0]) * u, top + (a[1] + (b[1] - a[1]) * u - top) * v];
};
const line = (...pts: Point[]) => pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join("");

const FEELING: Point[] = [on(0, 0.3, 0.34), on(0, 0.75, 0.46), on(1, 0.35, 0.6), on(2, 0.1, 0.52), on(2, 0.6, 0.3), on(3, 0.3, 0.5), on(3, 0.9, 0.42), on(4, 0.35, 0.26), on(4, 0.8, 0.2)];

function JourneyMap() {
  return (
    <>
      {[0, 1, 2, 3, 4].map((i) => {
        const face = outline([on(i, 0, 0), on(i, 1, 0), on(i, 1, 1), on(i, 0, 1)], i + 3, 0.004);
        return (
          <g key={i}>
            <Solid d={face} />
            {i % 2 === 1 && <path d={face} className="tint-wash" fillOpacity={0.8} data-fade />}
            <path d={line(on(i, 0.14, 0.13), on(i, i % 2 ? 0.7 : 0.55, 0.13))} className="ink" style={nib(1.3)} />
            <path d={line(on(i, 0, 0.72), on(i, 1, 0.72))} className="ink ink-fine" style={nib(0.6)} />
            <path d={[0.8, 0.86, 0.92].map((v, k) => line(on(i, 0.14, v), on(i, 0.8 - k * 0.16, v))).join("")} className="ink ink-fine" style={nib(0.6)} />
          </g>
        );
      })}
      <path d={curve(FEELING)} className="ink" style={nib(1.4)} />
      {[1, 2, 4, 5, 7].map((i) => (
        <circle key={i} cx={FEELING[i][0]} cy={FEELING[i][1]} r={4} className="tint-violet" data-fade />
      ))}
    </>
  );
}

/** Peak towards us, on the left. */
function HardHat() {
  return (
    <g transform="translate(1050 1676) rotate(-3)">
      <Solid d="M4 -15C28 -17 48 -25 57 -36C62 -36 64 -31 61 -26C50 -13 28 -5 2 -3Z" />
      <Solid d="M-52 -28C-58 -68 -36 -96 0 -97C38 -97 59 -70 57 -35C42 -23 18 -15 -2 -15C-24 -15 -42 -20 -52 -28Z" />
      <path d="M42 -81C25 -70 18 -46 20 -18C34 -21 48 -28 57 -35C58 -58 52 -72 42 -81Z" fill="url(#people-shadow)" data-fade />
      <Solid d="M-37 -21C-46 -58 -34 -92 -5 -101C5 -103 15 -101 18 -96C-6 -86 -17 -56 -13 -16C-22 -16 -30 -18 -37 -21Z" />
      <path d="M-25 -18C-32 -54 -22 -86 4 -100M8 -16C5 -50 12 -78 31 -90M20 -18C18 -46 25 -70 42 -81" className="ink ink-fine" />
      <path d="M-47 -40C-48 -58 -44 -70 -38 -79" className="ink ink-fine" style={nib(0.6)} />
      <Solid d="M-53 -31C-70 -27 -85 -15 -82 -6C-76 2 -40 3 -9 -1C1 -3 6 -8 7 -15C-12 -13 -40 -18 -53 -31Z" />
      <path d="M-78 -8C-62 -4 -34 -4 -10 -8M-58 -22C-44 -14 -26 -11 -8 -11" className="ink ink-fine" style={nib(0.6)} />
      <path d={hatch([30, -80], [46, -34], [8, -5], 14, 3)} className="ink ink-fine" style={nib(0.6)} />
      <path d="M33 -36L45 -41L46 -34L34 -29Z" className="ink" style={nib(0.9)} />
      <circle cx={-24} cy={-48} r={4.500} className="tint-violet" data-fade />
    </g>
  );
}

export function Field() {
  return (
    <>
      <Build near={[792, 1436]} span={300}>
        <Hills />
        <Turbine x={1090} y={1548} h={176} r={88} t={26} turn={14} />
        <Turbine x={1196} y={1512} h={108} r={54} t={19} turn={48} />
        <Turbine x={1006} y={1546} h={76} r={36} t={16} turn={80} />
      </Build>
      <Build near={[832, 1480]} span={260}>
        <Fir x={1300} y={1512} h={58} seed={4} />
        <Fir x={1324} y={1508} h={40} seed={9} t={7} />
        <UtilityPole />
        <Sign x={1306} y={1504} w={92} rot={4} flip seed={6}>
          2025
        </Sign>
      </Build>
      <Build near={[876, 1566]} span={260}>
        <JourneyMap />
        <HardHat />
        <Arc d="M1464 1566C1496 1590 1508 1626 1500 1660" from={[1500, 1660]} to={[1464, 1566]} violet />
        <Grass x={1112} y={1680} h={18} n={5} seed={4} />
        <Grass x={1462} y={1682} h={24} n={6} seed={9} />
      </Build>
      <Build near={[950, 1660]} span={140}>
        <Hand x={1196} y={1338} lines={["out in the field"]} size={28} rot={-9} />
      </Build>
    </>
  );
}
