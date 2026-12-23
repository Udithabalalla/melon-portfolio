// What streams out of the mind: a brush of violet behind the head, birds,
// loose hair, and the sprig that grows from the strands.

import { rng } from "../../ink";
import { life, sway } from "./heroLife";

const VIOLET = "ink ink-violet";

/** An arc drawn as a pen stroke; angles in degrees, clockwise from three o'clock. */
function arc(cx: number, cy: number, r: number, from: number, to: number) {
  const at = (deg: number) => {
    const a = (deg * Math.PI) / 180;
    return `${(cx + Math.cos(a) * r).toFixed(1)} ${(cy + Math.sin(a) * r).toFixed(1)}`;
  };
  return `M${at(from)}A${r} ${r} 0 ${to - from > 180 ? 1 : 0} 1 ${at(to)}`;
}

type Sweep = { cx: number; cy: number; r: number; from: number; to: number; bristles: number; seed: number };

/**
 * One sweep of a drying brush. The outer bristles carry the paint all the way
 * round; the inner ones run dry sooner and skip.
 */
function Brush({ cx, cy, r, from, to, bristles, seed }: Sweep) {
  const rand = rng(seed);
  return (
    <>
      {Array.from({ length: bristles }, (_, i) => {
        const dry = i / bristles;
        const start = from + dry * 9 * rand();
        const end = to - (to - from) * (dry ** 0.7 * 0.62 + (rand() - 0.5) * 0.16 * dry);
        return <path key={i} className={VIOLET} style={life({ "--w": 1.7 - dry * 0.6 })} strokeOpacity={0.62 - dry * 0.3} d={arc(cx + rand() * 0.8, cy + rand() * 0.8, r - i * 1.25, start, end)} />;
      })}
    </>
  );
}

export function Crescent() {
  return (
    <g className="breathe" style={life({ "--t": "8s" })}>
      <path data-fade className="tint-wash" fillOpacity={0.8} d="M884 350C888 338 896 328 907 321C905 328 908.6 332 908 339C907.6 344 912.6 349 910 355C908.6 360 904 364 905.6 369C906 372 904 376 902 378C896 375 887 370 881 366C880 360 882 355 884 350Z" />
      <Brush cx={944} cy={369} r={62} from={202} to={325} bristles={9} seed={4} />
      <Brush cx={946} cy={371} r={35} from={194} to={352} bristles={5} seed={9} />
      <Brush cx={947} cy={370} r={33} from={202} to={256} bristles={6} seed={12} />
      <Brush cx={945} cy={372} r={34} from={296} to={334} bristles={8} seed={15} />
      <path className={VIOLET} style={life({ "--w": 0.8 })} strokeOpacity={0.4} d="M937 376C941 372.6 949 372.8 953 379" />
    </g>
  );
}

const SOARING = "M-10.8 -8.4C-7.6 -8.2 -5 -6.6 -3.2 -3.6C-2.6 -2.4 -1.9 -1.2 -1 -.6C-.2 -1 .8 -1 1.4 -.6C1.9 -3.4 3.2 -6.6 5.4 -8.4C7 -9.8 8.8 -10.6 10.6 -10.8C8.6 -8.8 7 -6.6 6 -3.8C5.4 -2 4.8 -.2 3.6 1C4.6 1.8 5.8 2.8 6.6 4C5 3.8 3.4 3.2 2.2 2.4C.6 3.2 -1.6 3.4 -3.2 2.6C-4 2.4 -4.8 2.4 -5.4 2.6C-5 1.8 -4.4 1.2 -3.6 .8C-4.6 -1.6 -6.8 -5.4 -10.8 -8.4Z";
const TURNING = "M-7.8 4.4C-5.2 1.8 -2.8 .5 -.8 .1C1.8 -1.1 4.2 -3 6.8 -5.6C5.8 -2.6 4.2 .4 2.1 2.1C.6 3.2 -1 3 -2.2 2.2C-4 2.5 -6 3.2 -7.8 4.4Z";

const BIRDS = [
  { d: TURNING, x: 978, y: 247, s: 0.95, rot: 4, glide: "12s", flap: "-1s" },
  { d: TURNING, x: 966, y: 271, s: 0.9, rot: -4, glide: "10s", flap: "-4.4s" },
  { d: SOARING, x: 1007, y: 255, s: 0.92, rot: 2, glide: "11s", flap: "-3s" },
  { d: SOARING, x: 994, y: 284, s: 0.96, rot: 16, glide: "13s", flap: "0s" },
];

export function Birds() {
  return (
    <>
      {BIRDS.map((b) => (
        <g key={b.x} transform={`translate(${b.x} ${b.y}) rotate(${b.rot}) scale(${b.s})`}>
          <g className="hero-glide" style={life({ "--t": b.glide })}>
            <g className="hero-flap" style={life({ "--d": b.flap })}>
              <path data-fade className="tint-ink" d={b.d} />
            </g>
          </g>
        </g>
      ))}
    </>
  );
}

/** Two wisps with free ends, so the hair has some air in it. */
export function LooseHair() {
  return (
    <>
      <g className="sway" style={sway("0% 5%", 7, 0.9)}>
        <path className="ink ink-fine" d="M906 369C926 366 948 370 966 380C986 391 996 407 1015 409C1022 409.6 1028 407 1033 403" />
      </g>
      <g className="sway" style={sway("0% 90%", 9, 1.1)}>
        <path className="ink ink-fine" d="M962 462C984 466 1004 458 1022 444C1040 430 1056 425 1078 427C1086 428 1092 426 1096 422" />
      </g>
    </>
  );
}

const STRAND = life({ "--w": 1.3 });

/** The strands that leave the head: one up over the windows, one down through them. */
export function Strands() {
  return (
    <>
      <path className="ink" style={STRAND} d="M1086 392.4C1106 391 1124 383 1136 368C1147 354 1146 341 1153 331C1160 320 1172 317.4 1185 317.4C1199 317.4 1206 323 1217 315.6C1232 306 1228 292 1229.4 279" />
      <path className="ink" style={STRAND} d="M1088 394.6C1106 393 1122 397 1133 406C1150 420 1160 437 1176 451C1186 460 1196 464 1208 463.8" />
      <g className="sway" style={sway("0% 100%", 8, 0.5)}>
        <path className="ink ink-fine" d="M1092 393C1112 391 1130 382 1142 366C1152 352 1151 338 1160 329C1168 321.6 1178 322 1187 321" />
      </g>
    </>
  );
}

type LeafProps = { shape: string; shade: string; rib: string; veins: string[]; tone?: "violet" | "shade" };

function Leaf({ shape, shade, rib, veins, tone = "shade" }: LeafProps) {
  return (
    <>
      <path data-fade className="tint-paper" d={shape} />
      <path data-fade className={`tint-${tone}`} fillOpacity={tone === "violet" ? 0.62 : 0.42} d={shade} />
      <path className="ink" style={life({ "--w": 1.25 })} d={shape} />
      <path className="ink" style={life({ "--w": 0.9 })} d={rib} />
      {veins.map((d) => (
        <path key={d} className="ink ink-fine" style={life({ "--w": 0.6 })} d={d} />
      ))}
    </>
  );
}

const VIOLET_LEAF = "M1046 304.6C1047.2 313 1048.6 322 1052.6 329.6C1056.4 336.6 1063 339.6 1070 340.8C1069.6 333 1068.8 325.6 1064.4 319.4C1059.6 312.6 1052 309 1046 304.6Z";

const BUD = "M1047.4 340.4C1046.4 349 1049 358 1059.6 362.4C1064.6 355.6 1062.8 347.4 1056.4 344.6C1053.4 343.4 1050 342.6 1047.4 340.4Z";

export function Sprig() {
  return (
    <g className="sway" style={sway("14% 100%", 7, 1.1)}>
      <path className="ink" d="M1042 412.4C1050 402 1060 392 1067 381C1073 370 1076 358 1076.2 346C1076.6 339 1077 333 1077 326" />
      <path className="ink" style={life({ "--w": 1.1 })} d="M1043.5 409C1046.4 402 1046.8 394 1045.4 386" />
      <path className="ink" style={life({ "--w": 1.1 })} d="M1067 381.5C1066 374 1062.5 368 1060 362" />
      <path className="ink" style={life({ "--w": 1.1 })} d="M1075.8 348C1074.4 345 1072.4 342.6 1070 340.6" />
      <path className="ink" style={life({ "--w": 1.1 })} d="M1067.5 381C1071.4 378 1075.4 375.6 1079.4 373" />

      <Leaf
        shape="M1030 350C1029.6 359 1029.4 366 1031.6 372C1034 379 1040 383.4 1045.4 387C1047 380 1047.4 373 1045.4 367C1042.6 360 1035.4 356.4 1030 350Z"
        shade="M1030.6 367C1035 368 1040 376 1045 386.4C1038 383 1032.6 378 1030.6 367Z"
        rib="M1031.6 355C1036 365 1040.6 375 1045 386"
        veins={["M1036.4 365.4C1036.6 369 1036 372 1034.8 375", "M1040 373.4C1041.6 371 1043.4 369.4 1045.6 368.4"]}
      />
      {/* A bud, still closed. */}
      <path data-fade className="tint-paper" d={BUD} />
      <path data-fade className="tint-shade" fillOpacity={0.42} d="M1047.4 340.4C1046.4 349 1049 358 1059.6 362.4C1057.6 354.6 1055 347.6 1047.4 340.4Z" />
      <path className="ink" style={life({ "--w": 1.2 })} d={BUD} />
      <path className="ink" style={life({ "--w": 0.9 })} d="M1047.4 340.4C1055 347.6 1057.6 354.6 1059.6 362.4" />

      <g className="sway" style={sway("44% 100%", 5.5, 1.6)}>
        <Leaf
          shape="M1079.2 280.6C1075 290 1069.4 298.4 1069 307.4C1068.8 315 1072.6 321 1077 326.4C1082 320.6 1086.6 314.4 1087 306.6C1087.2 297 1081.4 289.6 1079.2 280.6Z"
          shade="M1078.8 292C1076 300 1070 304 1069.4 310C1070 317 1073.4 322 1077 326C1078.6 314 1079 303 1078.8 292Z"
          rib="M1079.4 287C1079.4 300 1078.6 313 1077 326.2"
          veins={["M1078.8 306C1080.8 303 1082.6 301.4 1085 300", "M1078 315C1080.4 312 1082.8 310.6 1085.6 309.6"]}
        />
      </g>
      <g className="sway" style={sway("100% 100%", 6.5, 1.8)}>
        <Leaf
          tone="violet"
          shape={VIOLET_LEAF}
          shade={VIOLET_LEAF}
          rib="M1048.6 309C1056 319 1062.6 330 1069.6 340"
          veins={["M1055 317.8C1054.4 321.6 1054.6 324.6 1055.6 328", "M1060 324.8C1059.6 328.6 1060.4 332 1062 335", "M1058.4 322.4C1060.6 320.6 1062.6 320 1064.6 320.4", "M1063.4 330.2C1065 328.8 1066.4 328.2 1068.2 328.2"]}
        />
      </g>
      <Leaf
        shape="M1114.4 330.6C1104.6 338.4 1092 341.6 1085.4 351.4C1081 358 1079.6 365.4 1079.2 373C1089.4 373.4 1099.6 371.4 1106 363.6C1113 355 1113.2 341.6 1114.4 330.6Z"
        shade="M1079.6 372.6C1086 366 1092 360 1097 354C1102 358.4 1106 358.4 1109.6 357.6C1104 370 1092 374 1079.6 372.6Z"
        rib="M1112.6 335C1102 348.4 1090.6 361 1079.6 372.6"
        veins={["M1093.6 356.4C1093 352 1093.4 348 1094.6 344.6", "M1102 346.4C1102.4 342.8 1103.6 340.6 1105.4 338.6", "M1090 360.6C1095 361.6 1100.4 361 1106.4 359"]}
      />
    </g>
  );
}
