// CSE Analyzer: the line is the market's trend. Past the last candle it runs
// on through the forecast, which widens the further ahead it looks.

import { Build, Dot, Hand, handCircle, handLine } from "../../ink";
import { flow, hatch, roundRect, vars, type Knot } from "./interfacesKit";

/** Today: the last candle, where knowing ends and forecasting begins. */
const TODAY = [3712, 476] as const;

/** The stretch of the main line that crosses the chart. */
export const TREND: Knot[] = [
  [3438, 630, -6],
  [3516, 598, -16],
  [3592, 598, 2],
  [3660, 524, -46],
  [TODAY[0], TODAY[1], -34],
  [3868, 396, -22],
];

const CHART = { left: 3418, right: 3880, top: 342, bottom: 712 };

/** Open and close, then the high and the low, as heights on the page. */
const CANDLES = [
  [640, 616, 602, 652],
  [616, 630, 604, 646],
  [630, 602, 590, 640],
  [602, 586, 568, 614],
  [586, 606, 574, 620],
  [606, 590, 578, 624],
  [590, 610, 576, 628],
  [610, 580, 570, 620],
  [580, 548, 538, 594],
  [548, 528, 512, 562],
  [528, 542, 510, 556],
  [542, 482, 466, 552],
] as const;
const candleX = (i: number) => 3448 + i * 23;

function Candles({ from = 0, to = CANDLES.length, thin = 1 }: { from?: number; to?: number; thin?: number }) {
  return (
    <>
      {CANDLES.slice(from, to).map(([open, close, high, low], n) => {
        const x = candleX(from + n);
        const top = Math.min(open, close);
        const body = `M${x - 6.5} ${top}H${x + 6.5}V${Math.max(open, close)}H${x - 6.5}Z`;
        return (
          <g key={x} className="interfaces-candle" style={vars({ "--d": `${-(from + n) * 0.7}s` })}>
            <path d={`M${x} ${high}V${top}M${x} ${Math.max(open, close)}V${low}`} className="ink" style={vars({ "--w": 1.3 * thin })} />
            <path d={body} className={close < open ? "tint-paper" : "tint-ink"} data-fade />
            <path d={body} className="ink" style={vars({ "--w": 1.3 * thin })} />
          </g>
        );
      })}
    </>
  );
}

function Axes() {
  const { left, right, top, bottom } = CHART;
  const levels = [400, 464, 528, 592, 656];
  return (
    <>
      <path d={levels.map((y) => `M${left} ${y}H${right}`).join("")} className="guide" strokeOpacity={0.35} data-fade />
      <path d={handLine(left, top, left, bottom, 3, 6)} className="ink" />
      <path d={handLine(left, bottom, right, bottom, 5, 8)} className="ink" />
      <path d={`${levels.map((y) => `M${left - 5} ${y}H${left + 4}`).join("")}${CANDLES.map((_, i) => (i % 3 ? "" : `M${candleX(i)} ${bottom - 3}V${bottom + 5}`)).join("")}`} className="ink ink-fine" />
      <path d={[16, 26, 20, 30, 18, 14, 24, 28, 38, 32, 20, 44].map((h, i) => hatch(candleX(i) - 6, bottom - h, 9, h - 2, 3.4, 2, i)).join("")} className="ink ink-fine" strokeOpacity={0.42} />
    </>
  );
}

/** The best and the worst it might do from here. */
const UPPER: Knot[] = [
  [TODAY[0], TODAY[1], -46],
  [3776, 414, -38],
  [3858, 352, -36],
];
const LOWER: Knot[] = [
  [TODAY[0], TODAY[1], -8],
  [3786, 474, 4],
  [3868, 482, 6],
];

function Forecast() {
  const back = [...LOWER].reverse().map(([x, y, heading]): Knot => [x, y, heading + 180]);
  return (
    <>
      <defs>
        <linearGradient id="interfaces-forecast">
          <stop offset="0" className="forecast-near" />
          <stop offset="1" className="forecast-far" />
        </linearGradient>
      </defs>
      <g className="twinkle" style={vars({ "--t": "5s" })}>
        <path d={`${flow(UPPER)}L3868 482${flow(back).replace(/^M[^C]*/, "")}Z`} fill="url(#interfaces-forecast)" data-fade />
      </g>
      <path d={`${flow([[TODAY[0], TODAY[1], -40], [3784, 434, -20], [3850, 382, -36]])}${flow([[TODAY[0], TODAY[1], -20], [3796, 452, -14], [3862, 442, -4]])}`} className="ink ink-violet" style={vars({ "--w": 0.8 })} strokeOpacity={0.6} />
      <path d={flow(UPPER)} className="ink ink-violet" style={vars({ "--w": 1.2 })} />
      <path d={flow(LOWER)} className="ink ink-violet" style={vars({ "--w": 1.2 })} />
      <path d={`M${TODAY[0]} ${CHART.top + 10}V${CHART.bottom}`} className="guide guide-violet" data-fade />
      <Hand x={3738} y={572} lines={["what comes", "next?"]} size={30} rot={-7} />
      <Dot x={TODAY[0]} y={TODAY[1]} r={5} tone="violet" />
      <circle cx={TODAY[0]} cy={TODAY[1]} r={9} className="pulse-ring guide-ring" data-fade />
    </>
  );
}

const LENS = { x: 3534, y: 590, r: 56, zoom: 1.75 };

/** A real magnifier: it redraws the candles under it, larger. */
function Magnifier() {
  const { x, y, r, zoom } = LENS;
  return (
    <g className="interfaces-magnifier">
      <circle cx={x} cy={y} r={r} className="tint-paper" data-fade />
      <circle cx={x} cy={y} r={r} className="tint-wash wake" fillOpacity={0.55} data-fade />
      <defs>
        <clipPath id="interfaces-lens">
          <circle cx={x} cy={y} r={r - 3} />
        </clipPath>
      </defs>
      <g clipPath="url(#interfaces-lens)">
        <g transform={`translate(${x} ${y}) scale(${zoom}) translate(${-x} ${-y})`}>
          <path d={flow(TREND)} className="ink" style={vars({ "--w": 1 })} />
          <Candles from={1} to={7} thin={0.8} />
        </g>
      </g>
      <path d={handCircle(x, y, r, 3)} className="ink" style={vars({ "--w": 2.2 })} />
      <path d={handCircle(x, y, r - 5, 8)} className="ink ink-fine" />
      <path d={`M${x - 40} ${y - 18}C${x - 36} ${y - 30} ${x - 26} ${y - 39} ${x - 14} ${y - 42}M${x - 43} ${y - 6}L${x - 43} ${y - 9}`} className="ink ink-paper" style={vars({ "--w": 3 })} />
      <g transform={`translate(${x} ${y}) rotate(47)`}>
        <path d={`M${r} -4H${r + 14}V4H${r}Z`} className="tint-paper" data-fade />
        <path d={`M${r + 1} -4H${r + 14}M${r + 1} 4H${r + 14}`} className="ink" />
        <path d={roundRect(r + 14, -7, 72, 14, 6)} className="tint-solid" data-fade />
        <path d={`M${r + 20} -3H${r + 72}`} className="ink ink-paper" strokeOpacity={0.6} />
      </g>
    </g>
  );
}

export function CseAnalyzer() {
  return (
    <>
      <Build near={[3330, 400]} span={260}>
        <Axes />
      </Build>
      <Build near={[3440, 628]} span={360}>
        <Candles />
      </Build>
      <Build near={[3580, 600]} span={260}>
        <Magnifier />
      </Build>
      <Build near={[3700, 484]} span={240}>
        <Forecast />
      </Build>
    </>
  );
}
