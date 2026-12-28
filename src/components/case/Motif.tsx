// A small drawing for each project without a cover: the same objects the line
// passes on the home page. Marks draw in the order given by their `i`.

import type { CSSProperties, ReactNode } from "react";
import { blot, handLine } from "../../story/ink";
import { stroke } from "./trace";

const order = (i: number, w?: number) => ({ "--i": i, ...(w && { "--w": w }) }) as CSSProperties;

function Pen({ d, i = 0, w, className = "" }: { d: string; i?: number; w?: number; className?: string }) {
  return <path d={d} pathLength={1} className={`ink case-stroke ${className}`} style={order(i, w)} />;
}

/** Tempo of the quiet movement a finished drawing keeps (see story.css). */
const idle = (seconds: number) => ({ "--t": `${seconds}s` }) as CSSProperties;

function Bloom({ i = 0, children }: { i?: number; children: ReactNode }) {
  return (
    <g className="case-bloom" style={order(i)}>
      {children}
    </g>
  );
}

function Note({ x, y, size = 27, rot = -5, children }: { x: number; y: number; size?: number; rot?: number; children: string }) {
  return (
    <text className="hand" fontSize={size} textAnchor="middle" transform={`translate(${x} ${y}) rotate(${rot})`}>
      {children}
    </text>
  );
}

/** What needs attention on one side, where it is on the other, and the way there. */
function LiveMap() {
  const rows = [70, 112, 154, 196, 238];
  const pins = [
    { x: 292, y: 118 },
    { x: 486, y: 96 },
    { x: 330, y: 246 },
    { x: 498, y: 232 },
  ];
  return (
    <>
      <Bloom>
        <path d={blot(418, 168, 96, 84, 11)} className="tint-wash" fillOpacity={0.65} />
        <rect x="34" y={rows[1] - 15} width="164" height="32" rx="7" className="tint-wash" />
      </Bloom>
      <Pen d={[handLine(18, 26, 542, 20, 3), handLine(542, 20, 546, 300, 4), handLine(546, 302, 16, 306, 5), handLine(17, 306, 18, 24, 6)].join("")} />
      <Pen i={2} d={handLine(214, 26, 212, 304, 8)} />
      {rows.map((y, n) => (
        <Pen key={y} i={3 + n} className="ink-fine" d={`M46 ${y - 5}a6 6 0 1 0 .1 0M68 ${y - 4}H${[158, 182, 146, 170, 134][n]}M68 ${y + 7}H${[126, 142, 118, 130, 112][n]}`} />
      ))}
      <Pen i={5} className="ink-fine" d="M214 176C262 168 288 190 336 180S436 128 544 140M268 26C262 88 286 132 276 196S252 268 262 304M424 24C416 78 440 112 430 158S396 240 408 303" />
      <Pen i={8} w={1.7} d="M292 118C326 150 316 196 372 188S452 150 414 164" />
      <Bloom i={10}>
        <circle cx={414} cy={164} r="19" className="tint-violet breathe" fillOpacity={0.3} style={idle(4)} />
        <circle cx={414} cy={164} r="8" className="tint-violet" />
        {pins.map(({ x, y }) => (
          <circle key={x} cx={x} cy={y} r="4.500" className="tint-ink" />
        ))}
      </Bloom>
      <Bloom i={11}>
        <Note x={424} y={216} size={24}>
          look here first
        </Note>
      </Bloom>
    </>
  );
}

/** Four pieces of work, each waiting for the one before. */
function WorkPackage() {
  const bars = [0, 1, 2, 3].map((n) => ({ x: 44 + n * 116, y: 82 + n * 56 }));
  const last = bars[3];
  return (
    <>
      <Bloom>
        <path d={blot(286, 214, 118, 92, 5)} className="tint-wash" fillOpacity={0.6} />
        {bars.map(({ x }, n) => (
          <path key={n} d={`M${x - 14} 58V312`} className="case-guide" />
        ))}
        {bars.map(({ x, y }, n) => (
          <rect key={n} x={x + 3} y={y + 3} width="92" height="27" rx="7" className={["tint-wash", "tint-paper", "tint-violet", "tint-wash"][n]} />
        ))}
      </Bloom>
      {bars.map(({ x, y }, n) => (
        <Pen key={n} i={n * 3} d={`M${x + 7} ${y}H${x + 85}A7 7 0 0 1 ${x + 92} ${y + 7}V${y + 20}A7 7 0 0 1 ${x + 85} ${y + 27}H${x + 7}A7 7 0 0 1 ${x} ${y + 20}V${y + 7}A7 7 0 0 1 ${x + 7} ${y}`} />
      ))}
      <Pen i={5} className="ink-fine" d={Array.from({ length: 13 }, (_, n) => `M${bars[1].x + 7 + n * 6} ${bars[1].y + 23}l5 -19`).join("")} />
      {bars.slice(1).map(({ x, y }, n) => (
        <Pen key={n} i={n * 3 + 2} d={`M${x - 24} ${y - 43}C${x - 4} ${y - 43} ${x - 24} ${y + 13} ${x} ${y + 13}`} />
      ))}
      <Pen i={11} d={`M${last.x + 92} ${last.y + 13}H${last.x + 122}`} />
      <Bloom i={12}>
        <path d={`M${last.x + 122} ${last.y + 13}l12 -12 12 12-12 12Z`} className="tint-violet twinkle" style={idle(2.6)} />
        {bars.map(({ x, y }, n) => (
          <circle key={n} cx={x} cy={y + 13} r="3" className="tint-ink" />
        ))}
      </Bloom>
      <Bloom i={2}>
        {bars.map(({ x }, n) => (
          <Note key={n} x={x + 44} y={50}>
            {`${n + 1}`}
          </Note>
        ))}
      </Bloom>
    </>
  );
}

/** A planner's journey across four horizons, with its low and its lift. */
function Journey() {
  const stops = [
    { x: 104, y: 130, name: "year" },
    { x: 222, y: 82, name: "quarter" },
    { x: 340, y: 200, name: "week" },
    { x: 458, y: 116, name: "day" },
  ];
  return (
    <>
      <Bloom>
        <path d={blot(356, 196, 92, 78, 9)} className="tint-wash" fillOpacity={0.7} />
        {stops.map(({ x, y }) => (
          <path key={x} d={`M${x} ${y + 12}V262`} className="case-guide" />
        ))}
      </Bloom>
      <Pen d={stroke([6, 236, -62], [104, 130, -26], [222, 82, 0], [340, 200, 6], [458, 116, -34], [554, 78, -4])} w={1.7} />
      <Pen i={7} className="ink-fine" d="M352 196C358 180 380 180 383 194C386 209 360 212 358 198C357 184 380 183 390 196C396 204 382 214 372 206" />
      <g className="twinkle" style={idle(3)}>
        <Pen i={6} className="ink-fine" d="M222 62V46M206 66L196 54M238 66L248 54" />
      </g>
      <Bloom i={6}>
        {stops.map(({ x, y }) => (
          <circle key={x} cx={x} cy={y} r="5.500" className="tint-violet" />
        ))}
      </Bloom>
      {stops.map(({ x, name }, n) => (
        <g key={name}>
          <Pen i={8 + n} className="ink-fine" d={`${handLine(x - 48, 266, x + 46, 266, n + 1)}${handLine(x + 46, 266, x + 45, 302, n + 2)}${handLine(x + 46, 302, x - 48, 301, n + 3)}${handLine(x - 48, 302, x - 47, 266, n + 4)}`} />
          <Bloom i={9 + n}>
            <Note x={x} y={292}>
              {name}
            </Note>
          </Bloom>
        </g>
      ))}
    </>
  );
}

/** A family's own words, and the match they lead to. */
function OwnWords() {
  const words = [
    [16, 26, 48],
    [82, 48, 52],
    [16, 70, 34],
  ];
  return (
    <>
      <Bloom>
        <path d={blot(412, 176, 104, 92, 4)} className="tint-wash" fillOpacity={0.7} />
      </Bloom>
      <g transform="translate(24 60) rotate(-4)">
        <Bloom i={2}>
          {words.map(([x, y, w]) => (
            <rect key={y} x={x} y={y - 8} width={w} height="13" className="tint-wash" />
          ))}
        </Bloom>
        <Pen d={`${handLine(0, 0, 164, 0, 3)}${handLine(164, 0, 164, 118, 4)}${handLine(164, 118, 0, 118, 5)}${handLine(0, 118, 0, 0, 6)}`} />
        <Pen i={3} className="ink-fine" d={[26, 48, 70, 92].map((y, n) => handLine(16, y, n === 3 ? 96 : 146, y - 1, n + 9)).join("")} />
      </g>
      <Bloom i={5}>
        <g className="breathe" style={idle(3.4)}>
          <path d={`${HEART.right}${HEART.left}`} transform="translate(9 5)" className="tint-violet" fillOpacity={0.42} />
        </g>
      </Bloom>
      <Pen i={4} w={1.7} d={stroke([112, 182, 86], [236, 292, 6], [392, 262, -50])} />
      <Pen i={7} w={1.7} d={HEART.right} />
      <Pen i={9} w={1.7} d={HEART.left} />
      <Pen i={11} w={1.7} d={stroke([392, 262, 50], [474, 284, -22], [552, 176, -66])} />
      <Bloom i={8}>
        <Note x={254} y={86} rot={-7}>
          in their
        </Note>
        <Note x={266} y={116} rot={-7}>
          own words
        </Note>
      </Bloom>
    </>
  );
}
const HEART = {
  right: stroke([392, 262, -50], [470, 164, -92], [430, 120, 184], [392, 158, 102]),
  left: stroke([392, 158, -102], [354, 120, 176], [314, 164, 88], [392, 262, 50]),
};

/** What the market did, and the range of what it might do next. */
function Market() {
  const candles = [
    [70, 246, 26, 0],
    [104, 238, 18, 1],
    [138, 234, 32, 0],
    [172, 244, 24, 1],
    [206, 226, 34, 0],
    [240, 198, 40, 0],
    [274, 178, 18, 1],
    [308, 146, 50, 0],
  ];
  return (
    <>
      <Bloom>
        {[110, 170, 230].map((y) => (
          <path key={y} d={`M44 ${y}H548`} className="case-guide" strokeOpacity={0.35} />
        ))}
      </Bloom>
      <Pen d={`${handLine(40, 48, 40, 302, 2)}${handLine(34, 302, 552, 301, 3)}`} />
      <Pen i={2} w={1.7} d={stroke([40, 256, -6], [138, 234, -4], [180, 240, 0], [250, 190, -44], [334, 118, -36])} />
      <Bloom i={4}>
        <path d="M334 118C390 76 450 46 520 22L526 156C458 134 392 128 334 118Z" className="tint-wash" fillOpacity={0.75} />
        <path d="M334 48V302" className="case-guide case-guide-violet" />
      </Bloom>
      {candles.map(([x, y, h, down], n) => (
        <g key={x}>
          <Bloom i={3 + n * 0.6}>
            <rect x={x - 7} y={y - h / 2} width="14" height={h} className={down ? "tint-ink" : "tint-paper"} />
          </Bloom>
          <Pen i={3 + n * 0.6} d={`M${x} ${y - h / 2 - 12}V${y - h / 2}H${x + 7}V${y + h / 2}H${x - 7}V${y - h / 2}H${x}M${x} ${y + h / 2}V${y + h / 2 + 11}`} />
        </g>
      ))}
      <Pen i={9} className="ink-violet" d="M334 118C390 76 450 46 520 22" />
      <Pen i={9} className="ink-violet" d="M334 118C392 128 458 134 526 156" />
      <Pen i={9} w={1.7} d="M334 118C396 86 456 74 540 66" />
      <Bloom i={8}>
        <circle cx="334" cy="118" r="9" className="tint-violet pulse-ring" fillOpacity={0.35} />
        <circle cx="334" cy="118" r="5.500" className="tint-violet" />
        <Note x={450} y={216} size={29} rot={-7}>
          what comes next?
        </Note>
      </Bloom>
    </>
  );
}

/** A pair of glasses, and what they do for a line of letters. */
function InFocus() {
  const lenses = [
    { x: 184, id: "case-lens-left" },
    { x: 372, id: "case-lens-right" },
  ];
  const lens = (x: number, r = 76) => stroke([x, 176 - r, 0], [x + r, 170, 91], [x, 176 + r, 180], [x - r, 170, 269], [x, 176 - r, 0]);
  const letters = (className: string, dx = 0) => (
    <text x={295 + dx} y={196} textAnchor="middle" className={`case-letters ${className}`}>
      EFPTOZLD
    </text>
  );
  return (
    <>
      <Bloom>
        <path d={blot(392, 214, 116, 100, 6)} className="tint-wash" fillOpacity={0.7} />
        {letters("case-letters-blur", -4)}
        {letters("case-letters-blur", 4)}
      </Bloom>
      {lenses.map(({ x, id }, n) => (
        <Bloom key={id} i={4 + n * 2}>
          <path d={lens(x)} className="tint-paper" />
          <path d={lens(x, 70)} className="tint-wash" fillOpacity={0.55} />
          <clipPath id={id}>
            <path d={lens(x, 71)} />
          </clipPath>
          <g clipPath={`url(#${id})`}>{letters("")}</g>
        </Bloom>
      ))}
      {lenses.map(({ x }, n) => (
        <g key={x}>
          <Pen i={2 + n * 3} w={2.3} d={lens(x)} />
          <Pen i={3 + n * 3} className="ink-fine" d={lens(x, 71)} />
        </g>
      ))}
      <Pen i={4} w={2} d={stroke([257, 156, -50], [278, 142, 0], [299, 156, 50])} />
      <Pen i={1} w={2} d={stroke([14, 96, 8], [70, 112, 22], [112, 150, 60])} />
      <Pen i={7} w={2} d={stroke([444, 150, -60], [486, 112, -22], [548, 94, -8])} />
    </>
  );
}

const MOTIFS: Record<string, () => JSX.Element> = {
  "operations-console": LiveMap,
  "job-bundles": WorkPackage,
  "planning-research": Journey,
  "lumora-caregiver-companion": OwnWords,
  "cse-analyzer": Market,
  "vision-optical-erp": InFocus,
};

export function Motif({ slug }: { slug: string }) {
  const Drawing = MOTIFS[slug];
  if (!Drawing) return null;
  return (
    <svg aria-hidden viewBox="0 0 560 330" className="case-motif">
      <Drawing />
    </svg>
  );
}
