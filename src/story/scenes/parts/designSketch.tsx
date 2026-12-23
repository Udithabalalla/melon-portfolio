// Stop one, Sketch: a pencil halfway through a sheet of quick ideas. The line
// is its stroke, and it circles the idea worth keeping.

import type { ReactNode } from "react";
import { Build, Dot, Hand, handCircle, handLine, Scribble, Wash } from "../../ink";
import { CHOSEN, PENCIL } from "./designLine";
import { LooseArrow, LooseBox, pace, shading, stroke, weight } from "./designPens";

const SHEET = { x: 826, y: 500, w: 622, h: 420, rot: -4 };
const EDGE = weight(1.25);

/** Draws in the sheet's own coordinates, from its top-left corner. */
function OnSheet({ children }: { children: ReactNode }) {
  return <g transform={`translate(${SHEET.x} ${SHEET.y}) rotate(${SHEET.rot})`}>{children}</g>;
}

/** Left unfilled, so the line can be drawn on it. One corner is curling up. */
function Paper() {
  const { w, h } = SHEET;
  return (
    <OnSheet>
      <path className="tint-wash" fillOpacity={0.8} d={`M${w - 128} ${h - 70}L${w + 16} ${h - 92}L${w + 34} ${h + 18}C${w - 20} ${h + 30} ${w - 70} ${h + 24} ${w - 114} ${h + 34}Z`} data-fade />
      <path className="ink" style={EDGE} d={handLine(0, 0, w, 0, 11, 9)} />
      <path className="ink" style={EDGE} d={handLine(w, 0, w, h - 58, 12, 4)} />
      <path className="ink" style={EDGE} d={handLine(w - 62, h, 0, h, 13, 4)} />
      <path className="ink" style={EDGE} d={handLine(0, h, 0, 0, 14, 9)} />
      <path className="ink ink-fine" d={handLine(-3, h - 40, 3, -5, 15, 4)} />
      <path className="ink ink-fine" d={`M${w - 30} 20L${w + 22} 24L${w + 18} ${h - 60}`} />
      <path className="ink ink-fine" d={`M30 ${h + 2}L26 ${h + 20}L${w - 120} ${h + 17}`} />
      <path className="tint-paper" d={`M${w - 62} ${h}C${w - 44} ${h - 8} ${w - 34} ${h - 24} ${w - 38} ${h - 44}C${w - 24} ${h - 40} ${w - 8} ${h - 46} ${w} ${h - 58}Z`} data-fade />
      <path className="ink" d={`M${w - 62} ${h}C${w - 44} ${h - 8} ${w - 34} ${h - 24} ${w - 38} ${h - 44}C${w - 24} ${h - 40} ${w - 8} ${h - 46} ${w} ${h - 58}`} />
      <path className="ink ink-fine" d={`M${w - 62} ${h}C${w - 40} ${h - 14} ${w - 18} ${h - 34} ${w} ${h - 58}M${w - 36} ${h - 36}L${w - 18} ${h - 41}M${w - 36} ${h - 28}L${w - 12} ${h - 39}M${w - 39} ${h - 20}L${w - 22} ${h - 29}`} />
    </OnSheet>
  );
}

/** First try: everything on one screen. It gets crossed out. */
function TooMuch() {
  const box = { x: 36, y: 32, w: 148, h: 100 };
  return (
    <OnSheet>
      <LooseBox {...box} seed={21} />
      <path className="ink" d={handLine(38, 47, 183, 46, 22)} />
      <path className="ink" d={handLine(66, 47, 65, 131, 23)} />
      <Scribble x={43} y={58} w={17} rows={5} gap={13} seed={24} />
      <path className="ink ink-fine" d={shading({ x: 76, y: 84, w: 34, h: 38 }, 9, 25, 3)} />
      <path className="ink" d="M74 123L117 122M80 122V101L88 101V122M94 122V90L102 89V122" />
      <path className="ink ink-fine" d={handCircle(142, 80, 17, 26)} />
      <path className="ink ink-fine" d="M142 80L142 62M142 80L156 91" />
      <Scribble x={76} y={57} w={36} rows={3} gap={8} seed={27} />
      <Scribble x={125} y={108} w={48} rows={3} gap={8} seed={28} />
      <path className="ink ink-bold" d={stroke([[24, 122], [70, 92], [128, 56], [198, 22]], 29, 3)} />
      <path className="ink ink-bold" d={stroke([[32, 28], [82, 62], [140, 98], [194, 138]], 30, 3)} />
    </OnSheet>
  );
}

/** Second try: a conversation. */
function Conversation() {
  return (
    <OnSheet>
      <path className="ink" d={stroke([[222, 32], [300, 28], [318, 38], [316, 62], [300, 70], [250, 71], [236, 84], [238, 70], [224, 68], [216, 52], [223, 31]], 31, 1.2)} />
      <Scribble x={232} y={44} w={66} rows={2} gap={12} seed={32} />
      <path className="ink" d={stroke([[262, 92], [330, 90], [342, 100], [340, 118], [330, 124], [334, 136], [316, 125], [266, 126], [254, 116], [263, 91]], 33, 1.2)} />
      <path className="ink ink-fine" d={shading({ x: 264, y: 100, w: 62, h: 14 }, 17, 34, 5)} />
    </OnSheet>
  );
}

/** Third: a map with a route scribbled across it. */
function Territory() {
  const box = { x: 432, y: 74, w: 154, h: 108 };
  return (
    <OnSheet>
      <LooseBox {...box} seed={41} over={8} />
      <path className="ink ink-fine" d={stroke([[433, 116], [470, 122], [504, 104], [540, 112], [586, 90]], 42, 2)} />
      <path className="ink ink-fine" d={stroke([[466, 76], [474, 120], [466, 150], [478, 182]], 43, 2)} />
      <path className="ink ink-fine" d={stroke([[540, 75], [536, 112], [548, 146], [540, 181]], 44, 2)} />
      <path className="ink" d={stroke([[446, 168], [472, 152], [500, 160], [522, 138], [528, 122]], 45, 1.5)} />
      <path className="ink" d="M529 122C516 104 520 90 531 90C543 90 546 105 529 122" />
      <circle className="tint-ink" cx={531} cy={102} r={3.4} data-fade />
      <path className="ink ink-fine" d={shading({ x: 488, y: 84, w: 24, h: 16 }, 8, 46, 6)} />
    </OnSheet>
  );
}

/** Fourth: a stack of cards to flick through. */
function CardStack() {
  return (
    <OnSheet>
      <LooseBox x={440} y={248} w={92} h={112} seed={51} />
      <path className="ink" style={weight(1.1)} d="M451 246L450 235L546 232L549 343L534 344" />
      <path className="ink ink-fine" d="M464 233L463 221L561 218L564 329L550 330" />
      <path className="ink" d={handLine(441, 312, 531, 311, 54)} />
      <path className="ink ink-fine" d={shading({ x: 448, y: 258, w: 74, h: 44 }, 19, 55, 12)} />
      <Scribble x={450} y={324} w={68} rows={3} gap={11} seed={56} />
    </OnSheet>
  );
}

/** Fifth: a journey with its ups and downs. */
function JourneyLine() {
  const stops: [number, number][] = [[258, 318], [290, 294], [322, 322], [356, 290], [386, 306]];
  return (
    <OnSheet>
      <LooseBox x={240} y={270} w={162} h={92} seed={57} over={8} />
      <path className="ink" style={weight(1.2)} d={stroke(stops, 58, 1)} />
      {stops.slice(0, 4).map(([x, y]) => (
        <circle key={x} className="tint-ink" cx={x} cy={y} r={2.8} data-fade />
      ))}
      <path className="ink ink-fine" d="M252 340L278 339L279 351L253 352ZM290 340L316 338L317 350L290 351ZM329 338L355 338L355 350L330 350ZM367 338L391 337L392 349L367 350Z" />
    </OnSheet>
  );
}

/** A tiny phone, 34 by 62. */
function TinyPhone({ x, y, seed, children }: { x: number; y: number; seed: number; children: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <LooseBox x={0} y={0} w={34} h={62} seed={seed} over={3} />
      {children}
    </g>
  );
}

/** The last, and the one that stays: three small steps instead of one big screen. */
function ThreeSteps() {
  return (
    <g transform={`translate(${CHOSEN.x} ${CHOSEN.y}) rotate(${SHEET.rot})`}>
      <g className="breathe" style={pace({ t: 7 })}>
        <Wash x={8} y={5} r={74} ry={44} seed={61} style={{ fillOpacity: 0.85 }} />
      </g>
      <TinyPhone x={-66} y={-31} seed={62}>
        <Scribble x={6} y={13} w={23} rows={5} gap={9} seed={63} />
      </TinyPhone>
      <TinyPhone x={-17} y={-30} seed={66}>
        <path className="ink ink-fine" d={stroke([[2, 40], [12, 30], [22, 36], [32, 20]], 67, 1)} />
        <circle className="tint-violet" cx={21} cy={24} r={3.6} data-fade />
      </TinyPhone>
      <TinyPhone x={32} y={-31} seed={70}>
        <path className="ink ink-fine" d={shading({ x: 6, y: 7, w: 22, h: 18 }, 8, 71, 4)} />
        <Scribble x={6} y={34} w={22} rows={2} gap={7} seed={72} />
        <path className="ink" d="M7 53L27 52" />
      </TinyPhone>
      <path className="ink" d="M-29 2L-20 1M-24 -2L-20 1L-24 5M20 1L29 1M25 -3L29 1L25 5" />
    </g>
  );
}

/** Shading on the paper beside the pencil, denser near the tip. */
function CastShadow() {
  const strokes = Array.from({ length: 30 }, (_, i) => {
    const x = 26 + i * 9.5 + i * i * 0.08;
    const reach = 7 + i * 0.9 + (i % 3) * 2;
    return `M${x.toFixed(1)} ${Math.min(19, 5.5 + x * 0.21).toFixed(1)}l${(reach * 0.75).toFixed(1)} ${reach.toFixed(1)}`;
  });
  return (
    <>
      {[0, 10, 20].map((from) => (
        <path key={from} className="ink ink-fine" style={weight(0.7)} strokeOpacity={0.6 - from * 0.014} d={strokes.slice(from, from + 10).join("")} />
      ))}
    </>
  );
}

/** Lies along the line, tip on the paper. Drawn pointing left, then turned. */
function Pencil() {
  const cone = 72;
  const ferrule = 368;
  const end = PENCIL.length;
  return (
    <g transform={`translate(${PENCIL.tip.join(" ")}) rotate(${PENCIL.angle})`}>
      <g className="design-writing">
        <path className="tint-paper" d={`M${ferrule} -16H${end - 8}Q${end} -16 ${end} -8V8Q${end} 16 ${end - 8} 16H${ferrule}Z`} data-fade />
        <path className="tint-violet" fillOpacity={0.34} d={`M${ferrule + 34} -14H${end - 7}Q${end - 1} -14 ${end - 1} -7V8Q${end - 1} 14 ${end - 8} 14H${ferrule + 34}Z`} data-fade />
        <path className="ink" d={`M${ferrule + 34} -14.5H${end - 8}Q${end} -14.5 ${end} -6.5V6.5Q${end} 14.5 ${end - 8} 14.5H${ferrule + 34}`} />
        <path className="ink" d={`M${ferrule} -16.8H${ferrule + 34}V16.8H${ferrule}Z`} />
        <path className="ink ink-fine" d={[5, 10, 24, 29].map((x) => `M${ferrule + x} -16.8Q${ferrule + x + 2.6} 0 ${ferrule + x} 16.8`).join("")} />
        <path className="tint-shade" fillOpacity={0.45} d={`M${ferrule} 6H${ferrule + 34}V16.8H${ferrule}Z`} data-fade />
        <path className="tint-paper" d={`M0 0L${cone} -16H${ferrule}V16H${cone}Z`} data-fade />
        <path className="tint-violet" fillOpacity={0.3} d={`M${cone + 4} -7Q${cone - 8} 1 ${cone + 2} 9H${ferrule - 3}V-7Z`} data-fade />
        <path className="tint-solid" d={`M${cone} 8Q${cone - 7} 12 ${cone} 16H${ferrule}V8Z`} data-fade />
        <path className="ink" d={`M${ferrule} -16H${cone}Q${cone - 8} -12 ${cone} -8Q${cone - 13} 0 ${cone} 8Q${cone - 8} 12 ${cone} 16H${ferrule}`} />
        <path className="ink ink-fine" d={`M${ferrule} -8H${cone}M${ferrule} 8H${cone}`} />
        <path className="ink" d={`M${cone} -16L15 -3.4M${cone} 16L15 3.4`} />
        <path className="ink ink-fine" d="M58 7L24 3.4M52 -3L30 -1.6M60 -9.5L38 -6M62 2L46 1.4M50 9L32 5.6" />
        <path className="tint-ink" d="M0 0C5 -1.6 10 -2.7 17 -3.8Q14.6 0 17 3.8C10 2.8 5 1.5 0 0Z" data-fade />
        <text className="tint-ink" x={ferrule - 14} y={4.4} textAnchor="end" fontSize={13} letterSpacing="0.16em" fontFamily="Instrument Serif, serif" data-fade>
          2B
        </text>
        <CastShadow />
      </g>
    </g>
  );
}

export function Sketch() {
  return (
    <>
      <Build near={[1180, 0]} after={230} span={330}>
        <Paper />
      </Build>
      <Build near={PENCIL.end} after={-60} span={260}>
        <TooMuch />
      </Build>
      <Build near={PENCIL.end} after={40} span={260}>
        <Conversation />
      </Build>
      <Build near={PENCIL.end} after={150} span={260}>
        <Territory />
      </Build>
      <Build near={PENCIL.tip} after={-120} span={220}>
        <CardStack />
      </Build>
      <Build near={PENCIL.tip} after={-40} span={240}>
        <JourneyLine />
      </Build>
      <Build near={PENCIL.end} after={-70} span={400}>
        <Pencil />
      </Build>
      <Build near={PENCIL.tip} after={-20} span={300}>
        <ThreeSteps />
      </Build>
      <Build near={PENCIL.tip} after={120} span={360}>
        <OnSheet>
          <LooseArrow points={[[108, 142], [116, 154], [112, 172]]} seed={81} />
          <LooseArrow points={[[356, 104], [384, 98], [418, 108]]} seed={82} />
          <LooseArrow points={[[528, 190], [536, 200], [530, 212]]} seed={83} />
          <LooseArrow points={[[430, 306], [420, 311], [411, 310]]} seed={84} size={7} />
        </OnSheet>
        <Hand x={866} y={482} lines={["too much"]} size={32} rot={-8} />
        <Hand x={892} y={886} lines={["this one!"]} size={36} rot={-8} className="hand-violet" />
        <path className="ink ink-violet" style={weight(1.3)} d="M898 902C930 896 978 888 1008 886C980 893 950 899 926 906" />
        <path d="M1362 408C1440 424 1502 482 1516 566C1521 600 1519 634 1510 664" fill="none" stroke="rgb(var(--ink-line))" strokeWidth={1.1} strokeDasharray="1 6" strokeLinecap="round" data-fade />
        <g className="twinkle" style={pace({ t: 5 })}>
          <Dot x={1362} y={408} r={4} tone="violet" />
        </g>
        <Dot x={1510} y={666} r={2.6} />
      </Build>
    </>
  );
}
