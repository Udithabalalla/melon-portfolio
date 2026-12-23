// What he is looking at: everything people said and did, pinned up above him.

import { Build, Dot, Hand, Scribble, Sheet } from "../../ink";
import { Photograph } from "./ideas-girl";
import { Arc, Note, Pin, QuoteMark, Someone } from "./ideas-marks";
import { vars, weight } from "./ideas-pen";

function PinnedNote() {
  return (
    <Build near={[764, 664]} span={260}>
      <Dot x={761} y={402} r={1.8} />
      <Arc d="M683 532C684 520 690 508 701 500" dotted />
      <g className="twinkle" style={vars({ "--t": "5s" })}>
        <Pin x={683} y={532} r={2.6} />
      </g>
      <g className="sway" style={vars({ "--t": "8s", "--a": "0.8deg", "--from": "34% 12%" })}>
        <path d="M694 446L738 428L742 470L708 494Z" className="tint-wash" fillOpacity={0.8} data-fade />
        <Note x={709} y={459.5} w={59} h={78} rot={-18.5} seed={21} rows={6}>
          <QuoteMark x={8} y={11} size={0.55} rot={0} />
        </Note>
        <circle cx={736} cy={447.5} r={9.4} className="tint-paper" data-fade />
        <circle cx={736} cy={447.5} r={9.4} className="ink ink-fine" />
        <Pin x={736} y={447.5} r={4.8} />
      </g>
    </Build>
  );
}

function Polaroid() {
  return (
    <Build near={[764, 664]} after={60} span={340}>
      <g className="sway" style={vars({ "--t": "9s", "--a": "0.7deg", "--from": "50% 4%" })}>
        <Sheet x={772} y={343} w={99} h={108} rot={-14.5} seed={33}>
          <g transform="translate(6.5 6.5)">
            <Photograph />
          </g>
        </Sheet>
        <g transform="rotate(-14.5 822 329)">
          <rect x={817.5} y={319} width={8} height={18} className="tint-paper" fillOpacity={0.8} data-fade />
          <path className="ink ink-fine" d="M817.5 319.5C820 318.8 823 318.8 825.6 319.2C825.2 325 825.4 331 825.7 337C823 337.6 820 337.4 817.4 337C817.8 331 817.6 325 817.5 319" />
        </g>
      </g>
    </Build>
  );
}

/** One step in the journey's bottom row. */
const step = (x: number, y: number, w: number) => `M${x} ${y}L${x + w} ${y + w * 0.05}L${x + w - 2} ${y + 11 + w * 0.05}L${x - 1.5} ${y + 11}Z`;

const FEELINGS: [number, number][] = [
  [934, 431],
  [995, 410],
  [1040, 433],
  [1091, 415],
];

function Journey() {
  return (
    <>
      <Build near={[764, 664]} after={90} span={240}>
        <g className="breathe" style={vars({ "--t": "10s" })}>
          <circle cx={1125} cy={430} r={76} className="tint-wash" fillOpacity={0.75} data-fade />
          <path d="M1061 388A76 76 0 0 1 1173 371C1156 384 1140 374 1122 383C1104 391 1084 380 1061 388Z" className="tint-violet" fillOpacity={0.2} data-fade />
        </g>
        <circle cx={1122} cy={365} r={1.6} className="tint-violet" data-fade />
        {/* The sheet behind, with a face on it. */}
        <path d="M1131 390L1185 399L1172 514L1117 506Z" className="tint-paper" fillOpacity={0.45} data-fade />
        <path className="ink ink-fine" d="M1133 390C1150 393 1168 396 1186 399M1184.5 398C1181 437 1177 475 1172 514.5M1173 513.5C1165 512 1158 511 1150 509.5" />
        <circle cx={1153.5} cy={439.5} r={13.5} className="ink" />
        <path className="ink" d="M1149.6 434.6L1149.8 437M1157.8 435L1157.9 437.2M1146.6 443.4C1149.5 449.4 1157.6 449.6 1160.6 443.8" />
        <path className="ink ink-fine" d="M1132 470.5C1142 472 1152 474 1163 475.4M1130 478.5L1147 480.6M1130.5 484.5L1146 487M1131 490L1143 492" />
      </Build>
      <Build near={[764, 664]} after={140} span={300}>
        <path d="M889 357C935 355 985 356 1010 363L1000 520L880 520L877 453Z" className="tint-paper" data-fade />
        <path d="M1000 361C1046 369 1090 380 1131 399L1117 517L1000 520Z" className="tint-paper" fillOpacity={0.55} data-fade />
        <path className="ink" d="M877 455C880 422 884 390 889.5 356M887.5 357.5C925 355.5 968 355 1006 362.5C1050 371 1088 383 1134 390.5" />
        <path className="ink ink-fine" d="M1042 378C1072 385 1102 392 1132 399.5M1090 398.5C1104 399 1118 399 1132.5 399.5" />
        <path className="ink" d="M1131 398C1128 424 1125 448 1122 470" />
        <path className="ink ink-fine" d="M1122 470C1120.5 486 1119 502 1117 518M1118 517C1111 517 1104 516.5 1096 516.8C1096.5 523 1096 529 1095.5 535" />
        <circle cx={895} cy={364.5} r={1.3} className="tint-ink" data-fade />
        <Hand x={906} y={394} lines={["User Journey"]} size={26} rot={0} />
        <path className="ink" d="M907 419C914 426 923 431 934 431C960 431 970 410 995 410C1017 410 1020 433 1040 433C1062 433 1070 415 1091 415C1101 415 1108 421 1114 428" />
        {FEELINGS.map(([x, y]) => (
          <Pin key={x} x={x} y={y} r={3.1} />
        ))}
        <path className="ideas-arc ideas-arc-dotted" d="M995 416L993 440M1068 422L1066 440M1090 421L1087 450M1058 446L1057 466" data-fade />
        <path className="ink ink-fine" d={[step(905.5, 451, 52), step(966, 452.5, 44), step(1017.5, 454.5, 42), step(1067.5, 457.5, 40)].join("")} />
        <path className="ink ink-fine" style={vars({ strokeOpacity: 0.35 })} d="M919 469L950 470M970 470L1000 472M1096 490L1118 493" />
      </Build>
    </>
  );
}

function Clippings() {
  return (
    <>
      <Build near={[943, 624]} span={220}>
        <g className="float" style={vars({ "--t": "9s", "--d": "-2s", "--a": 2.5 })}>
          <Sheet x={948} y={482} w={62} h={74} rot={4} seed={51} weight="ink ink-fine" />
          <Sheet x={930.5} y={485} w={59} h={73} rot={1.2} seed={55}>
            <path className="ink ink-fine" d="M8 9C5.5 9 5.5 14 8.5 13.5M14 9.5C12 9.5 12 14 15 13.5" />
            <Scribble x={11} y={20} w={41} rows={5} gap={8} seed={58} />
            <path className="ink" d="M40 27L50 27M41 35.5L50 35.5" />
          </Sheet>
          <Sheet x={981} y={481} w={8.5} h={9} rot={2} seed={60} fill="none" />
          <Pin x={985} y={490} r={4} />
        </g>
      </Build>
      <Build near={[943, 624]} after={50} span={220}>
        <g className="breathe" style={vars({ "--t": "7s", "--d": "-2s" })}>
          <circle cx={1073} cy={516} r={26} className="tint-wash" data-fade />
        </g>
        <path d="M1015 550L1030 547L1032 572L1019 575Z" className="tint-wash" data-fade />
        <g className="sway" style={vars({ "--t": "7s", "--d": "-3s", "--a": "0.9deg", "--from": "92% 10%" })}>
          <Note x={1017} y={513.5} w={59.5} h={73} rot={-5.5} seed={63} rows={6}>
            <path className="ink ink-fine" d="M12 10C9 10.5 9.5 15 13 14M18 10.5L20 10.5" />
          </Note>
          <circle cx={1073} cy={516} r={18} className="tint-violet" fillOpacity={0.16} data-fade />
          <Pin x={1074.5} y={515} r={4.2} />
        </g>
      </Build>
    </>
  );
}

function Quotes() {
  return (
    <>
      <Build near={[943, 624]} after={20} span={260}>
        <QuoteMark x={906} y={262} size={1.05} />
        <Hand x={936} y={294} lines={["It's difficult", "to keep track", "of my progress.”"]} size={26} rot={-13} />
        <Arc d="M1122 303C1130 304 1135 307 1140 311C1156 326 1162 356 1163 394" />
        <Dot x={1140} y={311} r={2.6} />
      </Build>
      <Build near={[1030, 628]} span={170}>
        <Arc d="M1066 483C1100 470 1138 472 1158 485C1172 494 1180 506 1183 519" />
        <Dot x={1066} y={483} r={2.6} />
        <Dot x={1183} y={519} r={2.2} />
        <QuoteMark x={1086} y={543} size={1.05} />
        <Hand x={1102} y={576} lines={["I just want", "a simpler way", "to get this done.”"]} size={26} rot={-11} />
      </Build>
    </>
  );
}

function Persona() {
  return (
    <Build near={[1150, 666]} span={200}>
      <Arc d="M1262 415C1251 418 1244 426 1241 437M1226 472C1230 480 1236 486 1243 490M1275 514C1280 511 1283 507 1286 502" dotted />
      <g className="twinkle" style={vars({ "--t": "6s", "--d": "-2s" })}>
        <Pin x={1262} y={415} r={2.6} />
      </g>
      <Dot x={1225} y={471} r={1.6} />
      <Dot x={1270} y={519} r={1.6} />
      <g className="float" style={vars({ "--t": "8s", "--d": "-4s", "--a": 4 })}>
        <Sheet x={1236} y={441} w={56} h={61.5} rot={-10} seed={71}>
          <Someone x={28} y={22} r={8.2} />
        </Sheet>
      </g>
    </Build>
  );
}

/** The wall, back to front. */
export function Board() {
  return (
    // A lighter pen than the thinker's, so he stays in front.
    <g style={weight(1.05)} strokeOpacity={0.85}>
      <Polaroid />
      <PinnedNote />
      <Journey />
      <Clippings />
      <Quotes />
      <Persona />
    </g>
  );
}
