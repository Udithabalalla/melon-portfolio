// Where the thoughts are heading: a strand of hair becomes the ground of a
// city, then the ridge of a mountain, and the line goes round the sun.

import { Dot, handCircle, handLine, Wash } from "../../ink";
import type { Point } from "../../types";
import { life } from "./heroLife";

/** The upper strand: over the top, past the towers, and up to the summit. */
const RISE = "M1229.4 283C1229 262 1238 246 1255 236.6C1271 227.6 1292 226 1308 230.4";
const RIDGE = "C1322 234.4 1338 238.6 1352 235.6C1366 232.4 1376 221 1392 211C1407 201 1418 190 1430 179.6C1435 176.4 1439 177.4 1443.4 173.4";

export function Rise() {
  return <path className="ink" style={life({ "--w": 1.3 })} d={RISE} />;
}

/** Height of the ridge where the city stands, so every tower has its feet on it. */
const GROUND: Point[] = [[1296, 228], [1308, 230.4], [1322, 234], [1338, 236.8], [1352, 235.6], [1366, 229.4], [1378, 220.6], [1392, 211]];

function ground(x: number) {
  const i = Math.max(1, GROUND.findIndex(([gx]) => gx >= x));
  const [[x0, y0], [x1, y1]] = [GROUND[i - 1], GROUND[i]];
  return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
}

type Tower = {
  x: number;
  w: number;
  top: number;
  /** Drop of the roof from left to right. */
  slant?: number;
  /** Width of the side in shade, and how dark it is. */
  side?: number;
  dark?: number;
  /** Rows of windows. */
  rows?: number;
  mast?: number;
};

const SKYLINE: Tower[] = [
  { x: 1306.4, w: 4, top: 225, slant: -2 },
  { x: 1311.6, w: 4.4, top: 221, side: 1.6, dark: 0.3 },
  { x: 1317, w: 7.4, top: 215, slant: 2.4, side: 2.6, dark: 0.5, rows: 2 },
  { x: 1325, w: 5.6, top: 222.4, side: 5.6, dark: 0.55 },
  { x: 1331.6, w: 7.6, top: 210, side: 2.8, dark: 0.5, rows: 4, mast: 7 },
  { x: 1340, w: 6, top: 219.6, slant: -2, side: 2, dark: 0.35 },
  { x: 1359.6, w: 5, top: 212, side: 5, dark: 0.28 },
  { x: 1347, w: 12.2, top: 195, slant: 2.6, side: 4.6, dark: 0.95, rows: 7 },
  { x: 1378.6, w: 5, top: 204, side: 2, dark: 0.45 },
  { x: 1365.2, w: 12.6, top: 163, side: 4, dark: 0.55, rows: 12 },
  { x: 1384.4, w: 6.6, top: 196, slant: 1.8, side: 3, dark: 0.7, rows: 2, mast: 5 },
];

function Building({ x, w, top, slant = 0, side = 0, dark = 0.5, rows = 0, mast = 0 }: Tower) {
  const right = x + w;
  const [footL, footR] = [ground(x), ground(right)];
  const eave = top + slant;
  const edge = right - side;
  const seed = Math.round(x);
  return (
    <>
      <path data-fade className="tint-paper" d={`M${x} ${footL}V${top}L${right} ${eave}V${footR}Z`} />
      {side > 0 && <path data-fade className="tint-ink" fillOpacity={dark * 0.62} d={`M${edge} ${ground(edge)}V${eave - (slant * side) / w}L${right} ${eave}V${footR}Z`} />}
      {mast > 0 && <path className="ink" style={life({ "--w": 0.7 })} d={`M${x + w * 0.45} ${top}V${top - mast}`} />}
      <path className="ink" style={life({ "--w": 0.95 })} d={handLine(x, footL, x, top, seed, 0.6)} />
      <path className="ink" style={life({ "--w": 0.95 })} d={handLine(x, top, right, eave, seed + 1, 1)} />
      <path className="ink" style={life({ "--w": 1.1 })} d={handLine(right, eave, right, footR, seed + 2, 0.4)} />
      {rows > 0 && (
        <path
          className="ink ink-fine"
          style={life({ "--w": 0.55 })}
          d={Array.from({ length: rows }, (_, i) => `M${x + 1.8} ${top + slant + 3.6 + i * 4.6}h${((w - side) * (i % 3 === 1 ? 0.35 : 0.58)).toFixed(1)}`).join("")}
        />
      )}
    </>
  );
}

export function City() {
  return (
    <>
      {/* The spire at the edge of town. */}
      <path data-fade className="tint-ink" fillOpacity={0.45} d="M1300.4 203C1302 212 1303.6 221 1304.4 229.8L1300.6 228.8Z" />
      <path className="ink" style={life({ "--w": 0.95 })} d="M1296.4 228C1297 220 1298.4 211 1300.4 203C1302.2 212 1303.8 221 1304.6 229.6" />
      <path className="ink ink-fine" d="M1300.4 204V190" />
      {SKYLINE.map((t) => (
        <Building key={t.x} {...t} />
      ))}
      {/* The setback and aerial of the tallest one. */}
      <path className="ink" style={life({ "--w": 0.9 })} d="M1367.4 163V156.4H1374.4V163M1371 156V143" />
      {/* Water below: the city, reflected in a few strokes. */}
      <path className="ink ink-fine" d="M1316 243C1326 242.6 1336 243.6 1345 242" />
      <path className="ink ink-fine" style={life({ "--w": 0.7 })} d="M1332 247.6H1350" />
      <path className="ink ink-fine" d="M1356 239.6C1363 243.4 1374 244.2 1388 244.2L1466 244" />
    </>
  );
}

/** The arc and the dots that measure the city out. */
export function CityArcs() {
  return (
    <>
      <path className="hero-dotted" data-fade d="M1290 262C1284 226 1300 178 1347 170" />
      <path className="ink ink-fine" style={life({ "--w": 0.7 })} d="M1305 262C1305.6 270 1308 277 1312 283" />
      <g className="twinkle" style={life({ "--t": "5s" })}>
        <Dot x={1292} y={182} r={2.8} />
      </g>
    </>
  );
}

/** The strand carries on past the city and becomes the ridge. */
export function Ridge() {
  return <path className="ink" style={life({ "--w": 1.3 })} d={`M1308 230.4${RIDGE}`} />;
}

export function Mountain() {
  return (
    <>
      <path data-fade className="tint-shade" fillOpacity={0.24} d="M1430 180.6L1442 176C1440 182 1433 190 1427 196C1420 202 1412 206 1402 208C1410 201 1420 190 1430 180.6Z" />
      <path data-fade className="tint-shade" fillOpacity={0.62} d="M1443.4 174C1449 178 1454 177.4 1458 181C1464 187 1468 191.6 1480.6 191.4C1476 197 1470 199.6 1463.6 198.4C1457 197 1455 192 1451 190.4C1449.4 185 1446 180 1443.4 174Z" />
      <path data-fade className="tint-wash" fillOpacity={0.9} d="M1445 181C1448 187 1449 192 1452 195.6C1456 199 1462 200.6 1466 203C1460 205.4 1455 205.6 1452 205.4C1449 198 1446.6 189 1445 181Z" />
      <path className="ink" style={life({ "--w": 1.3 })} d="M1443.4 173.4C1449 177.6 1454 176.8 1458.4 180.6C1465 187 1469 192 1482 191.4" />
      <path className="ink" style={life({ "--w": 0.9 })} d="M1443.4 174C1445 180 1449 183 1449.4 188C1450 193 1454 196 1455 201" />
      <path className="ink ink-fine" style={life({ "--w": 0.7 })} d="M1450 181.6L1455.6 194M1454.4 181.6L1461.6 196.4M1459 184L1467 197M1464 188.6L1471 196.4M1469.4 191.8L1474.6 195.6" />
      <path className="ink ink-fine" style={life({ "--w": 0.7 })} d="M1438 179.6L1429 189M1433 181.4L1420 194M1427 185.6L1413 199.4" />
      <path className="ink ink-fine" style={life({ "--w": 0.7 })} d="M1482 191.4C1492 195 1498 201.6 1508 206C1514 208.6 1518 210 1524 212" />
    </>
  );
}

export function Sun() {
  return (
    <>
      <g className="breathe" style={life({ "--t": "7s" })}>
        <Wash x={1512} y={138} r={21} seed={5} />
      </g>
      {/* A second turn of the pen, over the wash. */}
      <path className="ink" style={life({ "--w": 1.1 })} d={handCircle(1518, 143, 23.2, 3)} />
      <path className="hero-dotted" data-fade d="M1481 133C1487 116 1502 105 1520 105" />
      <Dot x={1479} y={136} r={2.6} />
    </>
  );
}
