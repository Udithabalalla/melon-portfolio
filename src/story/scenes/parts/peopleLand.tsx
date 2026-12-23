// The mountain itself: everything between the ledges.

import { Build, Hand, handCircle } from "../../ink";
import type { Point } from "../../types";
import { Bloom, Mist, nib, Panel, vars } from "./peopleMarks";
import { blades, crag, fir, hatch, outline, stem } from "./peoplePen";

export function Fir({ x, y, h, seed = 1, t = 9 }: { x: number; y: number; h: number; seed?: number; t?: number }) {
  const tree = fir(h, seed);
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="sway" style={vars({ "--t": `${t}s`, "--a": "0.5deg", "--d": `${-seed}s` })}>
        <path d={tree.trunk} className="ink" style={nib(1)} />
        <path d={tree.boughs} className="ink" style={nib(1)} />
        <path d={tree.needles} className="ink ink-fine" style={nib(0.7)} />
      </g>
    </g>
  );
}

export function Grass({ x, y, h = 24, n = 6, seed = 1 }: { x: number; y: number; h?: number; n?: number; seed?: number }) {
  return (
    <g className="sway" style={vars({ "--t": `${4.5 + (seed % 4)}s`, "--a": "2.4deg", "--d": `${-seed * 0.7}s` })}>
      <path d={blades(x, y, h, n, seed)} className="ink" style={nib(0.95)} />
    </g>
  );
}

/** A leafy sprig. Every third leaf is tinted. */
export function Sprig({ x, y, h, lean, seed = 1 }: { x: number; y: number; h: number; lean: number; seed?: number }) {
  const { stalk, leaves } = stem(x, y, h, lean, seed);
  return (
    <g className="sway" style={vars({ "--t": `${6 + (seed % 3)}s`, "--a": "1.3deg", "--d": `${-seed}s` })}>
      <path d={stalk} className="ink" style={nib(1.1)} />
      {leaves.map((l, i) => (
        <g key={i}>
          <path d={l.edge} className={(i + seed) % 3 === 0 ? "tint-violet" : "tint-paper"} fillOpacity={(i + seed) % 3 === 0 ? 0.35 : 1} data-fade />
          <path d={l.edge} className="ink" style={nib(1)} />
          <path d={l.vein} className="ink ink-fine" style={nib(0.6)} />
        </g>
      ))}
    </g>
  );
}

const BIRD = "M-13 -5C-9 -8 -4 -6 0 0C3 -7 9 -10 15 -9C9 -7 5 -3 1 3C-1 4 -3 1 -4 -1C-6 -4 -9 -5 -13 -5Z";

export function Bird({ x, y, s = 1, rot = 0, d = 0 }: { x: number; y: number; s?: number; rot?: number; d?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <g className="drift" style={vars({ "--t": `${11 + d}s`, "--d": `${-d}s` })}>
        <path d={BIRD} className="tint-ink" data-fade />
      </g>
    </g>
  );
}

/** An arrow board nailed to a post, with something handwritten on it. */
export function Sign({ x, y, w = 96, h = 36, rot = -4, flip = false, seed = 1, children }: { x: number; y: number; w?: number; h?: number; rot?: number; flip?: boolean; seed?: number; children: string }) {
  const tip = flip ? -1 : 1;
  const a = flip ? w : 0;
  const pts: Point[] = [[a, 0], [a + tip * w, -1], [a + tip * (w + 17), h / 2], [a + tip * (w - 1), h], [a, h + 1]];
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <Panel pts={pts} seed={seed} />
      <path d={`M${a + tip * 8} 6L${a + tip * w * 0.4} 5M${a + tip * w * 0.5} ${h - 5}L${a + tip * w * 0.9} ${h - 6}`} className="ink ink-fine" style={nib(0.6)} />
      <Hand x={w / 2 + tip * 3} y={h * 0.7} lines={[children]} size={27} rot={0} anchor="middle" />
    </g>
  );
}

export function Post({ x, y, h, w = 9, seed = 1 }: { x: number; y: number; h: number; w?: number; seed?: number }) {
  return (
    <>
      <Panel pts={[[x - w / 2, y - h + 5], [x + w / 2, y - h], [x + w / 2 + 1, y], [x - w / 2 - 1, y]]} seed={seed} />
      <path d={`M${x - 1} ${y - h * 0.92}L${x} ${y - h * 0.55}M${x + 1.5} ${y - h * 0.4}L${x + 1} ${y - h * 0.08}`} className="ink ink-fine" style={nib(0.6)} />
    </>
  );
}

/** The side of the mountain away from the light. */
const EAST_FACE = "M1180 168L1214 212L1238 226L1262 268L1304 304L1326 316L1392 372L1300 420L1212 418L1226 372L1194 330L1208 286L1178 244L1190 206Z";

/** The mountain the path comes down from: the line drops onto its summit. */
export function Summit() {
  return (
    <>
      <Build near={[1180, 60]} span={200}>
        <Bloom x={1296} y={214} r={74} seed={5} />
        <path d={handCircle(1306, 204, 70, 3)} className="ink ink-fine" />
        <Bird x={1012} y={206} s={0.95} rot={-6} d={1} />
        <Bird x={964} y={236} s={0.7} rot={4} d={4} />
        <Bird x={1052} y={176} s={0.62} rot={-12} d={6} />
      </Build>
      <Build near={[1180, 168]} span={340}>
        <path d={crag([[1179, 168], [1150, 206], [1122, 224], [1088, 276], [1042, 306], [1010, 348], [962, 372], [912, 412], [872, 424]], 6, 5, 26)} className="ink" />
        <path d={EAST_FACE} className="tint-paper" data-fade />
        <path d={EAST_FACE} fill="url(#people-shadow)" data-fade />
        <path d={crag([[1180, 167], [1214, 212], [1238, 226], [1262, 268], [1304, 304], [1326, 316], [1362, 352], [1424, 392], [1490, 418]], 4, 5, 24)} className="ink" />
        <path d={crag([[1181, 172], [1190, 206], [1178, 244], [1208, 286], [1194, 330], [1226, 372], [1212, 418]], 9, 6, 20)} className="ink" style={nib(1.1)} />
        <path d={hatch([1194, 200], [1212, 284], [34, 40], 9, 2)} className="ink ink-fine" />
        <path d={hatch([1214, 290], [1204, 330], [40, 46], 6, 3)} className="ink ink-fine" />
        <path d={hatch([1258, 276], [1320, 326], [-16, 44], 7, 6)} className="ink ink-fine" />
        <path d={crag([[1088, 278], [1078, 318], [1052, 346], [1058, 384]], 3, 5, 18)} className="ink ink-fine" />
        <path d={crag([[1012, 348], [1004, 378], [980, 404]], 8, 4, 16)} className="ink ink-fine" />
        <path d={hatch([1148, 212], [1124, 232], [-8, 26], 5, 3) + hatch([1118, 236], [1092, 276], [2, 26], 6, 8) + hatch([1004, 356], [972, 378], [-6, 22], 5, 2)} className="ink ink-fine" style={nib(0.6)} />
        <path d="M1158 262L1150 282L1156 292M1144 306L1152 322M1170 300L1164 326L1172 342M1156 352L1166 370M1100 350L1092 366M1240 366L1252 384L1248 398M1284 358L1300 372M1340 356L1352 372M1376 378L1384 390" className="ink ink-fine" style={nib(0.7)} />
        <path d={hatch([1080, 296], [1052, 344], [-18, 14], 7, 5)} className="ink ink-fine" style={nib(0.6)} />
      </Build>
      <Build near={[1128, 326]} span={260}>
        <path d={crag([[1330, 322], [1366, 276], [1384, 262], [1412, 296], [1440, 306], [1478, 346], [1508, 360]], 12, 5, 20)} className="ink ink-fine" />
        <path d={crag([[1384, 264], [1378, 300], [1396, 326], [1388, 352]], 5, 4, 16)} className="ink ink-fine" style={nib(0.7)} />
        <path d={hatch([1390, 278], [1426, 312], [10, 34], 6, 8)} className="ink ink-fine" style={nib(0.6)} />
        <Mist x={1210} y={426} r={330} ry={40} />
        {[[1118, 432, 46], [1140, 436, 62], [1168, 434, 40], [1296, 430, 44], [1316, 436, 66], [1340, 438, 52], [1436, 432, 58], [1462, 436, 42]].map(([x, y, h], i) => (
          <Fir key={x} x={x} y={y} h={h} seed={i + 2} t={8 + (i % 4)} />
        ))}
      </Build>
    </>
  );
}

type LedgeProps = {
  /** Where the line reaches the ledge. */
  near: Point;
  /** The top edge, taking over from the line, then the slope at the far end. */
  rim: Point[];
  /** Where the rock face turns: two deep creases, then finer ones. */
  creases: Point[][];
  /** The planes in shadow. */
  shade: Point[][];
  hatches: string[];
  /** Broken ground at the foot. */
  ground: string;
  seed: number;
};

/** The shelves of rock the path runs across, from the top down. */
export const LEDGES: LedgeProps[] = [
  {
    seed: 3,
    near: [913, 660],
    rim: [[1026, 768], [1132, 770], [1140, 774], [1290, 768], [1412, 770], [1436, 782], [1456, 828], [1478, 846], [1509, 918]],
    creases: [
      [[1330, 769], [1300, 818], [1276, 842], [1236, 924]],
      [[1330, 769], [1356, 820], [1390, 850], [1412, 926]],
      [[1194, 771], [1214, 806], [1188, 850], [1206, 908]],
      [[1300, 818], [1250, 802], [1214, 806]],
      [[1356, 820], [1330, 858], [1344, 920]],
      [[1436, 782], [1412, 806], [1390, 850]],
      [[1188, 850], [1150, 838], [1122, 860]],
    ],
    shade: [[[1330, 769], [1412, 770], [1436, 782], [1412, 806], [1390, 850], [1356, 820]], [[1436, 782], [1456, 828], [1478, 846], [1504, 906], [1410, 922], [1390, 850], [1412, 806]]],
    hatches: [hatch([1342, 780], [1424, 786], [6, 44], 15, 4), hatch([1410, 812], [1482, 872], [-4, 46], 13, 7), hatch([1306, 820], [1262, 884], [20, 26], 8, 9), hatch([1204, 780], [1216, 806], [30, 8], 5, 2)],
    ground: "M1128 916L1204 919M1220 926L1330 922M1346 927L1398 928M1418 928L1512 922M1258 938L1300 937M1440 940L1484 938",
  },
  {
    seed: 14,
    near: [734, 1118],
    rim: [[594, 1222], [462, 1224], [330, 1221], [214, 1224], [190, 1234], [166, 1284], [146, 1300], [98, 1380]],
    creases: [
      [[318, 1222], [346, 1276], [370, 1298], [404, 1384]],
      [[318, 1222], [288, 1278], [252, 1306], [226, 1386]],
      [[452, 1224], [432, 1262], [462, 1306], [448, 1362]],
      [[346, 1276], [396, 1256], [432, 1262]],
      [[288, 1278], [312, 1318], [296, 1382]],
      [[190, 1234], [218, 1262], [252, 1306]],
    ],
    shade: [[[318, 1222], [214, 1224], [190, 1234], [218, 1262], [252, 1306], [288, 1278]], [[190, 1234], [166, 1284], [146, 1300], [104, 1372], [228, 1380], [252, 1306], [218, 1262]]],
    hatches: [hatch([204, 1238], [304, 1234], [-8, 42], 16, 2), hatch([176, 1286], [246, 1312], [-14, 52], 13, 6), hatch([344, 1282], [388, 1350], [-22, 24], 8, 3), hatch([440, 1236], [430, 1264], [-30, 6], 5, 8)],
    ground: "M92 1384L188 1390M204 1391L300 1388M322 1392L436 1387M452 1382L512 1386M150 1402L196 1403M350 1404L402 1402",
  },
  {
    seed: 25,
    near: [880, 1574],
    rim: [[1036, 1676], [1160, 1679], [1300, 1675], [1448, 1680], [1468, 1694], [1476, 1734], [1494, 1752], [1511, 1812]],
    creases: [
      [[1378, 1678], [1350, 1724], [1356, 1762], [1312, 1826]],
      [[1378, 1678], [1404, 1730], [1398, 1770], [1428, 1830]],
      [[1238, 1678], [1222, 1716], [1246, 1752], [1226, 1816]],
      [[1350, 1724], [1290, 1706], [1222, 1716]],
      [[1404, 1730], [1446, 1712], [1468, 1694]],
      [[1246, 1752], [1200, 1764], [1160, 1790]],
    ],
    shade: [[[1378, 1678], [1448, 1680], [1468, 1694], [1446, 1712], [1404, 1730]], [[1468, 1694], [1476, 1734], [1494, 1752], [1508, 1804], [1424, 1824], [1398, 1770], [1404, 1730], [1446, 1712]]],
    hatches: [hatch([1390, 1688], [1456, 1692], [10, 28], 12, 5), hatch([1408, 1738], [1478, 1752], [8, 52], 13, 3), hatch([1354, 1730], [1330, 1800], [22, 20], 8, 6), hatch([1236, 1686], [1230, 1714], [34, 4], 5, 4)],
    ground: "M1132 1822L1214 1824M1236 1829L1318 1826M1340 1831L1420 1832M1440 1831L1512 1826M1270 1842L1322 1841",
  },
  {
    seed: 36,
    near: [762, 1974],
    rim: [[594, 2118], [452, 2121], [320, 2117], [184, 2120], [158, 2134], [150, 2176], [128, 2196], [100, 2256]],
    creases: [
      [[266, 2119], [296, 2162], [290, 2206], [336, 2274]],
      [[266, 2119], [238, 2172], [246, 2210], [216, 2276]],
      [[410, 2120], [428, 2158], [404, 2196], [424, 2260]],
      [[296, 2162], [352, 2146], [428, 2158]],
      [[238, 2172], [190, 2154], [158, 2134]],
      [[404, 2196], [450, 2206], [486, 2230]],
    ],
    shade: [[[266, 2119], [184, 2120], [158, 2134], [190, 2154], [238, 2172]], [[158, 2134], [150, 2176], [128, 2196], [104, 2248], [218, 2266], [246, 2210], [238, 2172], [190, 2154]]],
    hatches: [hatch([172, 2130], [254, 2128], [-6, 32], 13, 8), hatch([164, 2164], [240, 2186], [-14, 56], 14, 4), hatch([292, 2166], [318, 2242], [-26, 18], 8, 2), hatch([414, 2128], [424, 2156], [-32, 4], 5, 9)],
    ground: "M96 2262L186 2270M204 2275L300 2272M324 2277L404 2274M426 2270L500 2273M240 2288L290 2287",
  },
];

/** A shelf of rock. */
export function Ledge({ near, rim, creases, shade, hatches, ground, seed }: LedgeProps) {
  return (
    <Build near={near} span={290}>
      {shade.map((s, i) => (
        <path key={i} d={outline(s, seed + i, 0)} fill="url(#people-shadow)" data-fade />
      ))}
      <path d={crag(rim, seed, 3, 60)} className="ink" style={nib(1.5)} />
      {creases.map((c, i) => (
        <path key={i} d={crag(c, seed + i + 1, 4, 60)} className={i < 2 ? "ink" : "ink ink-fine"} style={nib(i < 2 ? 1.15 : 0.7)} />
      ))}
      {hatches.map((d) => (
        <path key={d} d={d} className="ink ink-fine" style={nib(0.6)} />
      ))}
      <path d={ground} className="ink ink-fine" style={nib(0.8)} />
    </Build>
  );
}

/** The lower edge of the path where it doubles back, worn into dashes, and what grows along it. */
export function Trail() {
  return (
    <>
      <Build near={[1050, 890]} span={420}>
        <path d="M1084 896C1040 914 996 922 950 936M930 942C900 951 878 960 856 972M842 981C826 992 812 1004 802 1018M794 1030C788 1042 782 1054 777 1068" className="ink ink-fine" />
        <Fir x={1000} y={908} h={44} seed={5} t={8} />
        <Grass x={870} y={952} h={18} n={5} seed={3} />
      </Build>
      <Build near={[566, 1338]} span={420}>
        <path d="M534 1346C580 1360 630 1370 676 1386M694 1393C722 1404 748 1418 768 1434M780 1446C796 1462 808 1478 818 1496M825 1510C832 1526 838 1538 844 1552" className="ink ink-fine" />
        <Fir x={700} y={1372} h={62} seed={8} t={10} />
        <Fir x={724} y={1382} h={42} seed={2} t={8} />
        <Grass x={622} y={1350} h={16} n={5} seed={6} />
      </Build>
      <Build near={[1056, 1800]} span={420}>
        <path d="M1090 1806C1044 1824 996 1834 952 1848M934 1854C902 1866 880 1876 858 1888M844 1898C828 1910 816 1922 806 1936M798 1948C790 1962 784 1976 778 1990" className="ink ink-fine" />
        <Grass x={956} y={1826} h={20} n={6} seed={4} />
      </Build>
      <Build near={[566, 2234]} span={420}>
        <path d="M534 2240C584 2256 636 2266 684 2282M702 2289C732 2300 758 2314 778 2330M790 2342C806 2358 818 2376 828 2394M836 2408C846 2426 856 2444 868 2460" className="ink ink-fine" />
        <Fir x={740} y={2288} h={70} seed={6} t={9} />
        <Fir x={764} y={2300} h={46} seed={3} t={8} />
        <Grass x={640} y={2252} h={18} n={5} seed={7} />
      </Build>
    </>
  );
}
