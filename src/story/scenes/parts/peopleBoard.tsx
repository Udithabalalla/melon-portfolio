// 2023 to 2024, Mooverly: a trail notice board with one product pinned to it.
// The web page, its components and its style guide, with the phone beside them.

import { Build, Hand, handCircle } from "../../ink";
import { Grass, Post } from "./peopleLand";
import { Arc, Bloom, nib, Panel, Solid, vars } from "./peopleMarks";
import { corners, curve, hatch, outline } from "./peoplePen";

const box = (x: number, y: number, w: number, h: number, seed = 1) => outline(corners(x, y, w, h), seed);

/** A rounded rectangle, for screens and buttons. */
const pill = (x: number, y: number, w: number, h: number, r: number) =>
  `M${x + r} ${y}L${x + w - r} ${y}Q${x + w} ${y} ${x + w} ${y + r}L${x + w} ${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}L${x + r} ${y + h}Q${x} ${y + h} ${x} ${y + h - r}L${x} ${y + r}Q${x} ${y} ${x + r} ${y}Z`;

function Pin({ x, y }: { x: number; y: number }) {
  return (
    <>
      <circle cx={x} cy={y} r={3.6} className="tint-violet" data-fade />
      <path d={`M${x + 2} ${y + 3}L${x + 5} ${y + 8}`} className="ink ink-fine" />
    </>
  );
}

function Frame() {
  return (
    <>
      <Post x={306} y={1224} h={276} w={13} seed={5} />
      <Post x={622} y={1222} h={278} w={13} seed={8} />
      <Panel pts={[[282, 974], [648, 970], [650, 1140], [284, 1145]]} seed={3} />
      <path d={outline([[290, 982], [640, 978], [642, 1132], [292, 1137]], 4, 0.003)} className="ink ink-fine" />
      <path d="M292 1020L640 1016M292 1060L641 1056M292 1099L641 1095" className="ink ink-fine" style={nib(0.5)} />
      <Panel pts={[[250, 962], [682, 957], [654, 918], [280, 923]]} seed={5} />
      <path d="M250 962L251 969L683 964L682 957" className="ink" />
      <path d="M272 934L660 929M263 947L671 943" className="ink ink-fine" />
      <path d={hatch([292, 924], [650, 919], [-3, 11], 22, 5) + hatch([282, 936], [660, 931], [-3, 12], 24, 8) + hatch([272, 949], [670, 944], [-3, 12], 25, 9)} className="ink ink-fine" style={nib(0.55)} />
      <path d={hatch([296, 972], [642, 968], [0, 7], 34, 7)} className="ink ink-fine" style={nib(0.6)} />
    </>
  );
}

function WebPage() {
  return (
    <g transform="translate(306 990) rotate(-2)">
      <path d={box(8, -6, 176, 122, 3)} fill="url(#people-bloom)" data-fade />
      <Panel pts={corners(0, 0, 176, 124)} seed={2} loose />
      <path d="M0 14L176 14M34 7L108 7" className="ink ink-fine" />
      <path d={[8, 15, 22].map((x) => handCircle(x, 7, 2, x)).join("")} className="ink ink-fine" style={nib(0.7)} />
      <path d="M12 30L66 29M12 38L52 37.5" className="ink" style={nib(1.7)} />
      <path d="M12 49L72 48.5M12 55L64 55" className="ink ink-fine" />
      <path d={pill(12, 63, 34, 11, 5)} className="tint-ink" data-fade />
      <path d={pill(51, 63, 30, 11, 5)} className="ink ink-fine" />
      <path d={box(94, 24, 70, 50, 4)} className="tint-violet" fillOpacity={0.3} data-fade />
      <path d={box(94, 24, 70, 50, 4)} className="ink ink-fine" />
      <path d="M95 66C106 54 112 50 120 58C128 64 134 44 146 42C154 41 160 48 163 52" className="ink" style={nib(1)} />
      <circle cx={146} cy={42} r={2.4} className="tint-ink" data-fade />
      {[12, 65, 118].map((x) => (
        <g key={x}>
          <path d={box(x, 84, 46, 30, x)} className="ink ink-fine" />
          <path d={`M${x + 6} 93L${x + 26} 93M${x + 6} 100L${x + 38} 100M${x + 6} 106L${x + 32} 106`} className="ink ink-fine" style={nib(0.6)} />
        </g>
      ))}
      <Pin x={88} y={-1} />
    </g>
  );
}

/** Buttons, a switch, a slider, a field: the reusable pieces. */
function ComponentSheet() {
  return (
    <g transform="translate(500 984) rotate(3)">
      <Panel pts={corners(0, 0, 124, 92)} seed={5} loose />
      <path d={pill(10, 13, 44, 15, 7)} className="tint-violet" data-fade />
      <path d="M20 20.500L44 20.500" className="ink ink-paper" />
      <path d={pill(62, 13, 44, 15, 7)} className="ink" />
      <path d="M72 20.500L96 20.500M10 48L54 47.500" className="ink ink-fine" />
      <path d={handCircle(38, 47.7, 4, 3)} className="ink" />
      <path d={pill(62, 41, 24, 13, 6.5)} className="ink" />
      <circle cx={79} cy={47.500} r={4.2} className="tint-ink" data-fade />
      <path d={box(95, 42, 12, 12, 8)} className="ink" />
      <path d="M97.500 48L101 52L108 41" className="ink ink-violet" style={nib(1.5)} />
      <path d={pill(10, 66, 68, 15, 3)} className="ink ink-fine" />
      <path d="M16 73.500L42 73.500M88 70L110 70M88 77L104 77" className="ink ink-fine" />
      <Pin x={62} y={0} />
    </g>
  );
}

/** Type, colour, spacing. */
function StyleGuide() {
  return (
    <g transform="translate(522 1070) rotate(-5)">
      <path d={box(-7, 7, 112, 94, 5)} fill="url(#people-bloom)" data-fade />
      <Panel pts={corners(0, 0, 112, 96)} seed={6} loose />
      <text x={10} y={42} fontSize={42} className="people-specimen" data-fade>
        Aa
      </text>
      <path d="M62 18L100 17M62 27L94 26.500M62 35L98 34.500" className="ink ink-fine" />
      <path d="M10 53L101 52" className="ink ink-fine" style={nib(0.6)} />
      {["ink", "violet", "wash", "paper"].map((tint, i) => (
        <g key={tint}>
          <circle cx={21 + i * 23} cy={67} r={8} className={`tint-${tint}`} data-fade />
          <path d={handCircle(21 + i * 23, 67, 8.6, i + 2)} className="ink ink-fine" />
        </g>
      ))}
      <path d="M12 85L22 85M12 82L12 88M22 82L22 88M34 85L52 85M34 82L34 88M52 82L52 88M64 85L94 85M64 82L64 88M94 82L94 88" className="ink ink-fine" style={nib(0.7)} />
      <Pin x={56} y={0} />
    </g>
  );
}

/** Leaning on a post of the board. */
function Phone() {
  return (
    <g transform="translate(214 1042) rotate(11)">
      <Solid d={pill(4, 1, 84, 168, 14)} />
      <Solid d={pill(0, 0, 84, 168, 14)} w={1.4} />
      <path d={pill(5, 6, 74, 156, 10)} className="ink ink-fine" />
      <path d="M34 12L50 12" className="ink" style={nib(2.2)} />
      <path d="M13 30L48 30" className="ink" style={nib(1.7)} />
      <path d="M13 38L38 38" className="ink ink-fine" />
      <path d={handCircle(66, 33, 5.500, 4)} className="ink ink-fine" />
      <path d={pill(12, 48, 60, 42, 6)} className="tint-violet" fillOpacity={0.35} data-fade />
      <path d={pill(12, 48, 60, 42, 6)} className="ink ink-fine" />
      <path d={curve([[18, 80], [28, 70], [38, 74], [50, 60], [66, 56]])} className="ink" />
      <circle cx={50} cy={60} r={2.500} className="tint-ink" data-fade />
      {[102, 118, 134].map((y) => (
        <g key={y}>
          <path d={pill(12, y - 5, 10, 10, 3)} className="ink ink-fine" />
          <path d={`M28 ${y - 2}L${y === 118 ? 58 : 66} ${y - 2}M28 ${y + 4}L50 ${y + 4}`} className="ink ink-fine" style={nib(0.7)} />
        </g>
      ))}
      <path d="M30 154L54 154" className="ink" style={nib(1.6)} />
    </g>
  );
}

/** The year, on a plank under the board. */
function Plank() {
  return (
    <>
      <path d="M360 1144L360 1162M448 1143L448 1160" className="ink ink-fine" />
      <g className="sway" style={vars({ "--from": "50% 0%", "--a": "1.2deg", "--t": "5s" })}>
        <Panel pts={[[346, 1163], [464, 1160], [465, 1194], [347, 1197]]} seed={9} />
        <path d="M354 1170L390 1169M410 1190L458 1189" className="ink ink-fine" style={nib(0.6)} />
        <Hand x={406} y={1187} lines={["2023"]} size={27} rot={-2} anchor="middle" />
      </g>
    </>
  );
}

export function NoticeBoard() {
  return (
    <>
      <Build near={[812, 995]} span={280}>
        <Bloom x={614} y={1000} r={104} seed={6} />
        <Bloom x={214} y={1056} r={62} ry={56} seed={2} />
        <Arc d="M664 902C704 920 726 956 722 1002" from={[664, 902]} to={[722, 1002]} violet />
        <Frame />
      </Build>
      <Build near={[762, 1062]} span={280}>
        <WebPage />
        <ComponentSheet />
        <StyleGuide />
      </Build>
      <Build near={[722, 1146]} span={220}>
        <Phone />
        <Plank />
        <Grass x={312} y={1226} h={24} n={6} seed={3} />
        <Grass x={616} y={1224} h={18} n={5} seed={7} />
      </Build>
      <Build near={[640, 1220]} span={120}>
        <Hand x={128} y={1000} lines={["end", "to end"]} size={28} rot={-9} />
      </Build>
    </>
  );
}
