// Lumora: a family at home, the caregiver who fits, and one line between
// them that turns into a heart on the way.

import { Build, Dot, Hand, handCircle, handLine, Scribble, Sheet } from "../../ink";
import { Bloom, Guide, hatch, roundRect, vars } from "./interfacesKit";
import { Carer } from "./interfacesFaces";

const PHONE = { x: 3076, y: 126, w: 200, h: 392, rot: 5 };
/** The caregiver's portrait, measured inside the phone. The line runs through it. */
const PORTRAIT = { x: 100, y: 118, r: 46 };

/** Stands on y = 0, gable to the left, long side running back to the right. */
function House() {
  return (
    <>
      <path d="M0 0L0 -48L31 -84L112 -82L146 -44L141 -42V-3L62 0Z" className="tint-paper" data-fade />
      <path d="M31 -84L112 -82L149 -42L68 -42Z" className="tint-wash wake" data-fade />
      <path d={`${handLine(0, 0, 0, -46, 3)}${handLine(62, 0, 62, -46, 4)}${handLine(141, -3, 141, -42, 5)}${handLine(62, 0, 141, -3, 6)}${handLine(0, 0, 62, 0, 7)}`} className="ink" />
      <path d="M-7 -40L31 -84.5L69 -41.5M31 -84.5L113 -82L150 -41.5L69 -41.5" className="ink" style={vars({ "--w": 1.7 })} />
      <path d="M41 -76L118 -75M51 -65L128 -64.5M60 -53.5L139 -53" className="ink ink-fine" strokeOpacity={0.45} />
      <path d={`${hatch(66, -38, 70, 9, 5, 5, 3)}`} className="ink ink-fine" strokeOpacity={0.4} />
      {/* Door, step and round attic window. */}
      <path d="M22 0V-25C22 -33 40 -33 40 -25V0" className="ink" />
      <path d="M18 0H44M16 4H46" className="ink ink-fine" />
      <Dot x={36} y={-13} r={1.5} />
      <path d={`${handCircle(31, -56, 7, 4)}M31 -63V-49M24 -56H38`} className="ink ink-fine" />
      {/* Someone is home. */}
      {[80, 110].map((x) => (
        <g key={x}>
          <path d={`M${x} -29H${x + 18}V-11H${x}Z`} className="tint-violet wake" fillOpacity={0.35} data-fade />
          <path d={`M${x} -29H${x + 18}V-11H${x}ZM${x + 9} -29V-11M${x} -20H${x + 18}`} className="ink ink-fine" />
        </g>
      ))}
      <path d="M92 -83V-104H105V-82.5" className="tint-paper" data-fade />
      <path d="M92 -83V-104M105 -82.5V-104M89.5 -104H107.5" className="ink" />
      <g className="sway" style={vars({ "--a": "3deg", "--t": "7s" })}>
        <path d="M98 -110C94 -120 106 -126 101 -137C97 -146 107 -152 104 -162" className="ink ink-fine" />
      </g>
    </>
  );
}

function Shrub() {
  return (
    <g className="sway" style={vars({ "--a": "1.8deg", "--t": "5.5s" })}>
      <path d="M0 0C-1 -14 -5 -26 -12 -38M0 0C2 -18 4 -34 3 -50M1 0C6 -12 13 -22 21 -30" className="ink ink-fine" />
      <path d="M-12 -38C-19 -43 -20 -51 -15 -55C-10 -50 -9 -43 -12 -38ZM-6 -23C-14 -24 -19 -30 -18 -36C-11 -35 -7 -30 -6 -23ZM3 -50C-2 -58 -1 -67 4 -71C9 -65 9 -56 3 -50ZM3.5 -30C10 -34 13 -41 11 -46C5 -44 2 -37 3.5 -30ZM21 -30C24 -38 31 -41 36 -39C35 -32 29 -28 21 -30ZM10 -17C17 -18 23 -15 25 -10C19 -8 12 -11 10 -17Z" className="ink" style={vars({ "--w": 1.1 })} />
    </g>
  );
}

/** What the family wrote, with the words that mattered picked out. */
function FamilyNote() {
  return (
    <>
      <Sheet x={2822} y={142} w={150} h={104} rot={-5} seed={101}>
        <path d="M16 15H62V27H16ZM78 35H124V47H78ZM16 55H48V67H16Z" className="tint-wash wake" data-fade />
        <Scribble x={16} y={21} w={116} rows={4} gap={20} seed={4} />
      </Sheet>
      <Hand x={2836} y={290} lines={["in their", "own words"]} size={30} rot={-7} />
      <Guide d="M2846 572C2838 520 2862 480 2858 430C2854 388 2838 366 2836 330" start={[2846, 572]} />
    </>
  );
}

function Phone() {
  const { w, h } = PHONE;
  const { x: px, y: py, r } = PORTRAIT;
  return (
    <g transform={`translate(${PHONE.x} ${PHONE.y}) rotate(${PHONE.rot})`}>
      <path d={roundRect(0, 0, w, h, 28)} className="ink" style={vars({ "--w": 1.7 })} />
      <path d={roundRect(6, 6, w - 12, h - 12, 22)} className="ink ink-fine" />
      <path d={`M${w + 2} 92V128M-2 86V104M-2 114V132`} className="ink ink-bold" />
      <path d={roundRect(w / 2 - 22, 14, 44, 11, 5.5)} className="tint-ink" data-fade />

      <defs>
        <clipPath id="interfaces-portrait">
          <circle cx={px} cy={py} r={r} />
        </clipPath>
      </defs>
      <circle cx={px} cy={py} r={r} className="tint-paper" data-fade />
      <circle cx={px + 3} cy={py + 2} r={r} className="tint-wash wake" data-fade />
      <g clipPath="url(#interfaces-portrait)">
        <Carer x={px - 5} y={py + 4} scale={0.56} />
      </g>
      <path d={handCircle(px, py, r, 9)} className="ink" />

      <path d={handLine(64, 184, 136, 184, 3, 1)} className="ink ink-bold" />
      <path d={handLine(76, 196, 124, 196, 6, 1)} className="ink ink-fine" />
      <Hand x={20} y={234} lines={["why this match"]} size={26} rot={-2} />
      {[258, 284, 310].map((y, i) => (
        <g key={y}>
          <path d={roundRect(48, y - 7, [62, 84, 48][i], 14, 3)} className="tint-wash wake" data-fade />
          <path d={`M26 ${y}L31 ${y + 5}L39 ${y - 6}`} className="ink ink-violet" style={vars({ "--w": 2 })} />
          <path d={handLine(50, y, 160 - i * 13, y, i + 4, 1)} className="ink ink-fine" />
        </g>
      ))}
      <path d={roundRect(26, 338, w - 52, 30, 15)} className="tint-ink" data-fade />
      <path d="M76 353H118M124 349L129 353L124 357" className="ink ink-paper" />
    </g>
  );
}

/** Fills in once the line has closed the heart. */
function HeartGlow() {
  return (
    <g className="breathe" style={vars({ "--t": "2.8s" })}>
      <path d="M2954 424C2934 402 2904 392 2906 362C2908 338 2940 334 2954 358C2966 332 3002 334 3004 364C3004 392 2972 404 2954 424Z" transform="translate(6 5)" className="tint-violet wake" fillOpacity={0.32} data-fade />
    </g>
  );
}

export function Lumora() {
  return (
    <>
      <Build near={[2772, 420]} span={320}>
        <Bloom x={2900} y={640} r={86} ry={46} seed={31} />
        <g transform="translate(2806 666)">
          <House />
        </g>
        <g transform="translate(2968 668)">
          <Shrub />
        </g>
      </Build>
      <Build near={[2780, 300]} span={260}>
        <FamilyNote />
      </Build>
      <Build near={[2920, 560]} span={420}>
        <Bloom x={3240} y={436} r={76} ry={88} seed={35} />
        <Phone />
        <Guide d="M3292 124C3322 146 3338 184 3334 226" start={[3292, 124]} end={[3334, 226]} />
      </Build>
      <Build near={[2954, 424]} after={330} span={200}>
        <HeartGlow />
      </Build>
    </>
  );
}
