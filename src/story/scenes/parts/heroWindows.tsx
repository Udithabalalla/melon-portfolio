// Thoughts turning into interfaces: loose frames, half drawn, floating beside
// the strands. The line itself is the ground they stand on.

import { Dot, handCircle, handLine, Sheet } from "../../ink";
import { life } from "./heroLife";

/** A corner handle, as on a selected layer. */
function Handle({ x, y, solid = false }: { x: number; y: number; solid?: boolean }) {
  return (
    <g transform={`translate(${x - 2.2} ${y - 2.2})`}>
      <rect data-fade width={4.4} height={4.4} className={solid ? "tint-ink" : "tint-paper"} />
      {!solid && <rect className="ink" style={life({ "--w": 0.8 })} width={4.4} height={4.4} />}
    </g>
  );
}

/** A card with a chart on it. The line runs along its lower edge. */
export function ChartCard() {
  return (
    <g style={life({ "--w": 1.1 })}>
      <rect data-fade className="tint-wash" fillOpacity={0.55} x={1124} y={409} width={46} height={51} />
      <path className="ink ink-fine" d={handLine(1097, 405.4, 1117, 407, 5)} />
      <Sheet x={1118} y={404} w={47} h={52} seed={12} fill="none" double />
      <path className="ink ink-fine" d={handLine(1125, 412.5, 1149, 411.5, 3, 1)} />
      <path className="ink ink-fine" style={life({ "--w": 0.7 })} d={handLine(1125, 418, 1137, 418, 4, 1)} />
      <path data-fade className="tint-violet" fillOpacity={0.3} d="M1126 450C1135 448 1141 444 1146 438.6C1151 432.6 1153 426 1160 420.6V450Z" />
      <path className="ink ink-fine" d="M1125.6 427V450.4H1161" />
      <path className="ink" style={life({ "--w": 1 })} d="M1126 449.6C1135 448 1141 444 1146 438.6C1151 432.6 1153 426 1160 420.6" />
      <Dot x={1160} y={420.4} r={2} tone="violet" />
    </g>
  );
}

/** A browser window, left open at the corners. */
export function BrowserFrame() {
  return (
    <>
      <path className="ink ink-fine" d={handLine(1150, 355, 1237, 355, 21, 5)} />
      <path className="ink ink-fine" d="M1151 354V381C1151 385 1150.4 389 1150.6 392" />
      <path className="ink ink-fine" d="M1236.4 355C1236.6 364 1237.2 372 1236.6 382" />
      <path className="ink ink-fine" d={handLine(1219, 429, 1219, 457, 8, 4)} />
      <path className="ink ink-fine" style={life({ "--w": 0.6 })} d={handLine(1152, 365.6, 1234, 365.2, 9)} />
      {[1157, 1162.4, 1167.8].map((x) => (
        <circle key={x} data-fade className="tint-ink" fillOpacity={0.7} cx={x} cy={360.4} r={1.3} />
      ))}
      <Handle x={1151} y={355} solid />
      <Handle x={1219} y={456.6} />
      <path className="hero-dotted" data-fade d="M1168 401.6H1256" />
    </>
  );
}

const SCREEN = "M1187.4 373H1213.2C1216.6 373 1218.4 374.8 1218.4 378.2V422.8C1218.4 426.2 1216.6 428 1213.2 428H1187.4C1184 428 1182.2 426.2 1182.2 422.8V378.2C1182.2 374.8 1184 373 1187.4 373Z";

export function Phone() {
  return (
    <g className="float" style={life({ "--t": "6.5s", "--a": 4 })}>
      <path data-fade className="tint-wash" d={SCREEN} transform="translate(3.4 3)" />
      <path data-fade className="tint-paper" d={SCREEN} />
      <path data-fade className="tint-wash" fillOpacity={0.85} d={SCREEN} />
      <path data-fade className="tint-violet" fillOpacity={0.32} d="M1182.4 409C1188 402 1193 407 1198 401C1204 394 1206 383 1218.2 378V422.8C1218.2 426.2 1216.6 428 1213.2 428H1187.4C1184 428 1182.4 426.2 1182.4 422.8Z" />
      <path className="ink" style={life({ "--w": 1.25 })} d={SCREEN} />
      <path className="ink ink-fine" style={life({ "--w": 0.7 })} d="M1184 376.4C1184 374.4 1186 371.6 1189 371.6H1212C1217 371.2 1220 373.4 1219.8 378V421" />
      <path className="ink" style={life({ "--w": 1 })} d="M1196 377.6H1204.6" />
      {/* The same idea, sprouting. */}
      <path className="ink" style={life({ "--w": 1 })} d="M1194.6 412C1196.4 404 1200 394 1208 384.6" />
      <path data-fade className="tint-ink" d="M1199.4 400C1194.6 399.8 1191.8 396 1192 391.6C1197 392.2 1200 395.4 1199.4 400Z" />
      <path className="ink" style={life({ "--w": 0.9 })} d="M1202.6 394.4C1202.6 389.6 1206.4 386.8 1212 387.4C1211.6 392 1207.6 395 1202.6 394.4Z" />
      <path className="ink ink-fine" d="M1188 418.4H1206M1188 422.4H1199" />
    </g>
  );
}

export function ImageFrame() {
  return (
    <>
      <path className="ink ink-fine" d={handLine(1229, 316.4, 1280, 316.4, 31, 4)} />
      <path className="ink ink-fine" style={life({ "--w": 0.7 })} d="M1230 321C1232.4 331 1231.8 343 1227.6 351.6" />
      <path className="ink ink-fine" d="M1237 382.2H1271" />
      <path className="ink ink-fine" d="M1246.4 316C1246 306 1249 296 1256.4 287.6" />
      <Dot x={1246.4} y={316.2} r={1.9} />
      <g className="float" style={life({ "--t": "8s", "--a": 3 })}>
        <Sheet x={1243} y={344.6} w={27} h={34} seed={33} weight="ink ink-fine">
          <path className="ink ink-fine" style={life({ "--w": 0.7 })} d="M3 24C7 17 9.4 15 12 19C14.6 22.6 17 13 24 21" />
          <circle className="ink ink-fine" style={life({ "--w": 0.7 })} cx={8.4} cy={9} r={2.6} />
          <path className="ink ink-fine" style={life({ "--w": 0.6 })} d="M4 29H18" />
        </Sheet>
      </g>
      <path className="hero-dotted" data-fade d="M1269 285H1292" />
      <Dot x={1269} y={285} r={1.9} />
      <Dot x={1176} y={396.6} r={1.6} />
    </>
  );
}

/** The violet square. The line wanders through it, so it stays see-through. */
export function VioletFrame() {
  return (
    <g style={life({ "--w": 1.1 })}>
      <rect data-fade className="tint-wash" fillOpacity={0.62} x={1283} y={314} width={34} height={36} />
      <path data-fade className="tint-violet" fillOpacity={0.34} d="M1281 317H1311.6C1313 329 1308 345 1297 347.4C1286 343 1280.6 331 1281 317Z" />
      <Sheet x={1280} y={316.4} w={33} h={36.6} seed={52} fill="none" double />
      <path className="ink" style={life({ "--w": 1.4 })} d="M1313.6 285V381" />
      <Handle x={1313.6} y={285} solid />
      <Handle x={1280} y={353} />
      <Handle x={1313.4} y={353} />
      <path className="ink ink-fine" style={life({ "--w": 0.7 })} d="M1291 328.6C1296 327.6 1300 325.4 1304.6 322" />
      <Dot x={1305} y={322} r={2.4} />
    </g>
  );
}

/** A small share of something, still being decided. */
export function Pie() {
  return (
    <>
      <path data-fade className="tint-wash" fillOpacity={0.5} d="M1229 460C1238 463 1246 463 1253 459.4L1253 470C1245 468 1237 465 1229 460Z" />
      <g className="breathe" style={life({ "--t": "7s" })}>
        <circle data-fade className="tint-wash" cx={1269.6} cy={464.6} r={16} />
        <path data-fade className="tint-violet" fillOpacity={0.42} d="M1268 463.6L1252 465C1252.6 473 1259 479.4 1267.6 479.4Z" />
        <path className="ink" style={life({ "--w": 1 })} d={handCircle(1268, 463, 16, 7)} />
        <path className="ink" style={life({ "--w": 0.9 })} d="M1251.6 465L1268 463.6L1267.6 479" />
      </g>
    </>
  );
}

/** Compass arcs swung around the windows. */
export function LowerArc() {
  return (
    <>
      <path className="ink ink-fine" style={life({ "--w": 0.8 })} d="M1129 488C1135 504 1146 519 1163 523.4C1186 529 1212 513 1226 495.6C1234 485 1238 471 1237.4 457" />
      <Dot x={1129} y={488} r={1.7} />
      <g className="twinkle" style={life({ "--t": "4.5s" })}>
        <Dot x={1226.4} y={495} r={3.2} tone="violet" />
      </g>
    </>
  );
}

export function SideArc() {
  return (
    <>
      <path className="ink ink-fine" style={life({ "--w": 0.8 })} d="M1316 372C1327 387 1331 404 1328 420C1325.6 433 1319 443 1310 451" />
      <Dot x={1310} y={451} r={1.7} />
      <path className="ink ink-fine" style={life({ "--w": 0.7 })} d="M1342 316.4H1350" />
      <path className="hero-dotted" data-fade d="M1367.4 318V332" />
      <Dot x={1367.4} y={334} r={1.6} />
    </>
  );
}
