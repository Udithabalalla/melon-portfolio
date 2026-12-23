// Dispatcher Console: a van out on the line, and the console that sees it.

import { Build, Dot, handCircle, handLine, rng, Scribble, Sheet } from "../../ink";
import { Bloom, Guide, hatch, roundRect, vars } from "./interfacesKit";

const WINDOW = { x: 848, y: 158, w: 500, h: 330, rot: -3 };
/** The order list ends and the map begins here, measured inside the window. */
const LIST_W = 150;
const BAR_H = 28;

const VAN_BODY =
  "M3 -13C1 -28 1 -46 3.5 -58C4.5 -64 8 -66.5 14 -67C36 -69 58 -69 75 -67C84 -65 92 -54 100 -43.5C111 -41.5 122 -38.5 127 -33C131 -28 132 -20 131.5 -13L120 -12.5A15 15 0 0 0 90 -12.5L44 -12.5A15 15 0 0 0 14 -12.5Z";

function Wheel({ x }: { x: number }) {
  return (
    <>
      <circle cx={x} cy={-11} r={11} className="tint-paper" data-fade />
      <path d={handCircle(x, -11, 11, x)} className="ink ink-bold" />
      <path d={handCircle(x, -11, 5.5, x + 1)} className="ink ink-fine" />
      <Dot x={x} y={-11} r={1.6} />
    </>
  );
}

/** Seen from the side, wheels on y = 0. */
function Van() {
  return (
    <>
      <path d={hatch(6, 1, 118, 6, 5, 8, 4)} className="ink ink-fine" strokeOpacity={0.4} />
      <path d={VAN_BODY} className="tint-paper" data-fade />
      <path d="M4 -40L98 -40C108 -38 120 -36 126 -32L129 -24L3 -24Z" className="tint-wash wake" data-fade />
      <path d={VAN_BODY} className="ink" />
      <path d="M75 -60.5L85 -59.5C90 -54 94.5 -48.5 98 -43L76 -42.5Z" className="ink" style={vars({ "--w": 1.1 })} />
      <path d="M71 -66V-13M42 -67.5V-13M42 -40H71M46 -35H52M75 -35H80" className="ink ink-fine" />
      <path d="M80 -43.5L88 -57.5M85 -43.5L91 -53.5" className="ink ink-fine" strokeOpacity={0.45} />
      <path d="M119 -36C125 -34 128 -31 129 -27L121 -28ZM3 -46H7.5V-36H2.5M124 -17H131" className="ink ink-fine" />
      <path d="M95 -47C99 -51 102 -48 101 -43L96 -42Z" className="tint-ink" data-fade />
      {/* The ladder on the roof rack. */}
      <path d="M12 -73.5L82 -72.5M12 -77.5L82 -76.5M20 -77.5V-73.5M30 -77.5V-73M40 -77V-73M50 -77V-73M60 -77V-73M70 -76.5V-72.5M22 -73V-67.5M66 -72.5V-67.5" className="ink ink-fine" />
      <Wheel x={29} />
      <Wheel x={105} />
    </>
  );
}

function OrderRow({ y, i, urgent = false }: { y: number; i: number; urgent?: boolean }) {
  return (
    <>
      {urgent && <rect x={3} y={y - 13} width={LIST_W - 6} height={42} className="tint-wash wake" data-fade />}
      {urgent ? <Dot x={16} y={y + 1} r={4.5} tone="violet" /> : <path d={handCircle(16, y + 1, 4, i)} className="ink ink-fine" />}
      <path d={handLine(29, y, 78 + ((i * 17) % 26), y, i, 1)} className="ink" />
      <path d={handLine(29, y + 13, 96 - ((i * 13) % 22), y + 13, i + 9, 1)} className="ink ink-fine" />
      <path d={roundRect(114, y + 4, 25, 11, 5.5)} className={urgent ? "ink ink-violet" : "ink ink-fine"} />
      <path d={handLine(6, y + 30, LIST_W - 6, y + 30, i + 20, 1)} className="ink ink-fine" strokeOpacity={0.3} />
    </>
  );
}

function Console() {
  const { w, h } = WINDOW;
  return (
    <Sheet {...WINDOW} fill="none" double seed={11}>
      <rect x={2} y={2} width={LIST_W - 2} height={h - 4} className="tint-paper" data-fade />
      <path d={handLine(0, BAR_H, w, BAR_H - 1, 5)} className="ink" />
      <path d={`${handCircle(16, 14, 3.2, 2)}${handCircle(28, 14, 3.2, 3)}${handCircle(40, 14, 3.2, 4)}`} className="ink ink-fine" />
      <path d={`M64 ${BAR_H}V11C64 8 66 7 69 7H122C125 7 127 8 127 11V${BAR_H}M76 18H112M140 18H172M186 18H216`} className="ink ink-fine" />
      <path d={handLine(LIST_W, BAR_H, LIST_W, h, 8)} className="ink" />
      {[52, 101, 150, 199, 248, 297].map((y, i) => (
        <OrderRow key={y} y={y} i={i + 1} urgent={i === 1} />
      ))}
    </Sheet>
  );
}

type Spot = readonly [number, number];

/** The main line's way through town, measured inside the window. Buildings keep clear of it. */
const HIGH_STREET: Spot[] = [[196, 330], [226, 262], [264, 208], [318, 162], [356, 150], [420, 168], [500, 210]];
const RIVER: Spot[] = [[336, 28], [334, 78], [360, 142], [360, 200], [392, 262], [394, 330]];

function distance([px, py]: Spot, way: Spot[]) {
  return Math.min(
    ...way.slice(1).map(([bx, by], i) => {
      const [ax, ay] = way[i];
      const t = Math.max(0, Math.min(1, ((px - ax) * (bx - ax) + (py - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2)));
      return Math.hypot(px - ax - (bx - ax) * t, py - ay - (by - ay) * t);
    })
  );
}

/** City blocks on a grid that has settled with age. The gaps between them are the streets. */
function cityBlocks() {
  const r = rng(12);
  const plots: string[] = [];
  const parks: string[] = [];
  const settle = (x: number, y: number) => `${(x + 9 * Math.sin(y / 58)).toFixed(1)} ${(y + 7 * Math.sin(x / 66)).toFixed(1)}`;
  for (let x = 160; x < 490; x += 37) {
    for (let y = 38; y < 320; y += 29) {
      const w = 28 - r() * 4;
      const h = 20 - r() * 4;
      const centre: Spot = [x + w / 2 + 9 * Math.sin(y / 58), y + h / 2 + 7 * Math.sin(x / 66)];
      const roll = r();
      if (distance(centre, HIGH_STREET) < 21 || distance(centre, RIVER) < 32 || centre[0] > 482 || centre[1] > 312) continue;
      const block = `M${settle(x, y)}L${settle(x + w, y)}L${settle(x + w, y + h)}L${settle(x, y + h)}Z`;
      plots.push(block);
      if (roll > 0.86) parks.push(block);
      else if (roll > 0.5) plots.push(`M${settle(x + w * 0.52, y)}L${settle(x + w * 0.52, y + h)}`);
    }
  }
  return { plots: plots.join(""), parks: parks.join("") };
}
const CITY = cityBlocks();

/** The town inside the window's frame: blocks, a river, and the zoom buttons. */
function MapGround() {
  const { x, y, rot } = WINDOW;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path d="M322 29C304 78 356 116 344 172C334 222 384 262 378 329H410C414 262 366 226 376 176C388 118 338 82 352 29Z" className="tint-wash wake" data-fade />
      <path d="M322 29C304 78 356 116 344 172C334 222 384 262 378 329M352 29C338 82 388 118 376 176C366 226 414 262 410 329" className="ink ink-fine" />
      <path d="M332 54C340 62 326 74 334 84M356 208C366 218 360 230 370 238M390 286C398 294 388 302 396 312" className="ink ink-violet" style={vars({ "--w": 0.9 })} />
      <path d={CITY.parks} className="tint-shade" fillOpacity={0.24} data-fade />
      <path d={CITY.plots} className="ink" style={vars({ "--w": 0.8 })} strokeOpacity={0.42} />
      <rect x={158} y={282} width={19} height={36} className="tint-paper" data-fade />
      <path d={`${roundRect(159, 283, 17, 34, 4)}M159 300H176M164 292H171M167.5 288.5V295.5M164 308.5H171`} className="ink ink-fine" />
    </g>
  );
}

const PIN = "M0 0C-2.5 -6 -10 -10 -10 -17.5A10 10 0 0 1 10 -17.5C10 -10 2.5 -6 0 0Z";

function Pin({ x, y, scale = 1, urgent = false }: { x: number; y: number; scale?: number; urgent?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d={PIN} className={urgent ? "tint-violet" : "tint-paper"} data-fade />
      <path d={PIN} className="ink" style={vars({ "--w": 1.4 / scale })} />
      {urgent ? <path d="M0 -23V-16.5M0 -12.8V-12.6" className="ink ink-paper" style={vars({ "--w": 1.5 })} /> : <circle cy={-17.5} r={3} className="tint-ink" data-fade />}
    </g>
  );
}

/** Where the urgent job is: right on the line. */
const JOB = [1213, 290] as const;

function Pins() {
  return (
    <>
      <g transform={`translate(${JOB[0]} ${JOB[1]})`}>
        {/* The bridge the line crosses to get here. */}
        <path d="M-22 2.5C-8 -1 10 -0.5 32 4" className="ink" style={vars({ "--w": 1.5 })} />
        <path d="M-21 -5C-8 -8 10 -7.5 33 -3.5M-23 9.5C-8 6 10 6.5 31 11" className="ink ink-fine" />
        <ellipse rx={26} ry={11} className="tint-violet" fillOpacity={0.22} data-fade />
        {[0, 1.6].map((d) => (
          <ellipse key={d} rx={26} ry={11} className="pulse-ring guide-ring" style={vars({ "--d": `${d}s` })} data-fade />
        ))}
      </g>
      <Guide d="M1310 428C1290 414 1296 392 1282 376C1266 356 1238 352 1228 326C1223 314 1217 304 1213 294" tone="violet" start={[1310, 428]} />
      <Pin x={1046} y={262} />
      <Pin x={1150} y={222} scale={0.85} />
      <Pin x={1296} y={236} />
      <Pin x={1040} y={398} scale={0.85} />
      <Pin x={1196} y={424} />
      <g className="float" style={vars({ "--a": 4, "--t": "4.5s" })}>
        <Pin x={JOB[0]} y={JOB[1]} scale={1.9} urgent />
      </g>
    </>
  );
}

/** The job itself, pulled out of the console. */
function OrderCard() {
  return (
    <Sheet x={1262} y={392} w={128} h={92} rot={4} seed={31}>
      <Dot x={16} y={18} r={4.5} tone="violet" />
      <path d={handLine(28, 18, 92, 18, 3, 1)} className="ink" />
      <Scribble x={14} y={36} w={98} rows={2} gap={11} seed={8} />
      <path d={roundRect(14, 62, 46, 17, 8.5)} className="tint-ink" data-fade />
      <path d="M25 70.5H49" className="ink ink-paper" />
      <path d={roundRect(68, 62, 32, 17, 8.5)} className="ink ink-fine" />
    </Sheet>
  );
}

export function DispatcherConsole() {
  return (
    <>
      <Build near={[640, 652]} span={260}>
        <Bloom x={796} y={590} r={62} ry={34} seed={6} />
        <g transform="translate(706 645.5) rotate(-5.5)">
          <g className="interfaces-creep">
            <Van />
          </g>
        </g>
      </Build>
      <Build near={[800, 636]} span={420}>
        <Bloom x={880} y={452} r={78} ry={62} seed={14} />
        <Guide d="M822 312C796 250 800 186 834 132" end={[834, 132]} />
        <Console />
      </Build>
      <Build near={[930, 612]} span={330}>
        <MapGround />
      </Build>
      <Build near={[1110, 356]} span={260}>
        <Pins />
      </Build>
      <Build near={[1300, 306]} span={220}>
        <Guide d="M1376 122C1424 168 1440 246 1416 318" start={[1376, 122]} end={[1416, 318]} />
        <OrderCard />
      </Build>
    </>
  );
}
