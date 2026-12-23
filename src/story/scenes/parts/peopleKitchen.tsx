// 2022 to 2024, freelancing: a laptop on a kitchen table, and post from far away.

import type { ReactNode } from "react";
import { Build, Hand, handCircle, Scribble } from "../../ink";
import { Grass, Post, Sign } from "./peopleLand";
import { Bloom, Dots, nib, Panel, Solid, vars } from "./peopleMarks";
import { corners, hatch, outline } from "./peoplePen";

function Table() {
  return (
    <>
      <path d="M1088 630L1086 748M1097 630L1092 748M1290 626L1294 746M1281 626L1287 746" className="ink ink-fine" />
      <Panel pts={[[1050, 610], [1064, 610], [1057, 768], [1047, 768]]} seed={2} />
      <Panel pts={[[1311, 606], [1326, 605], [1332, 767], [1322, 767]]} seed={3} />
      <Panel pts={[[1055, 609], [1321, 604], [1320, 627], [1057, 632]]} seed={4} />
      <path d={outline([[1158, 612], [1232, 611], [1232, 624], [1158, 626]], 5, 0.01)} className="ink ink-fine" />
      <path d={handCircle(1195, 618, 2.6, 2)} className="ink" style={nib(1)} />
      <Panel pts={[[1034, 601], [1339, 595], [1313, 572], [1070, 577]]} seed={6} />
      <path d="M1034 601L1035 610L1339 604L1339 595" className="ink" />
      <path d="M1068 594C1100 592 1118 594 1142 592M1080 584C1096 583 1110 584 1126 583M1240 581C1262 580 1280 581 1300 580M1262 597C1290 595 1306 596 1322 595" className="ink ink-fine" style={nib(0.6)} />
    </>
  );
}

function TeaTowel() {
  return (
    <g transform="translate(-34 1)">
      <Solid d="M1080 592C1096 590 1108 591 1124 590C1127 610 1126 634 1130 656C1118 659 1108 655 1100 659C1092 661 1088 657 1083 659C1085 636 1080 614 1080 592Z" />
      <path d="M1081 642C1094 640 1112 643 1129 639M1082 647C1094 645 1112 648 1129 645" className="ink ink-violet" style={nib(1.2)} />
      <path d="M1099 595C1101 616 1098 636 1101 656M1113 594C1114 612 1113 628 1116 638" className="ink ink-fine" style={nib(0.6)} />
    </g>
  );
}

function Laptop() {
  return (
    <>
      <Panel pts={[[1160, 578], [1148, 503], [1249, 500], [1254, 576]]} seed={7} w={1.5} />
      <path d={outline([[1166, 572], [1155, 509], [1243, 506], [1248, 570]], 8, 0.004)} className="tint-wash" fillOpacity={0.75} data-fade />
      <path d={outline([[1166, 572], [1155, 509], [1243, 506], [1248, 570]], 8, 0.004)} className="ink ink-fine" />
      <path d="M1163 519L1184 518M1166 536L1198 535M1167 543L1192 542M1168 550L1196 549" className="ink" style={nib(1)} />
      <path d="M1206 528L1238 527L1240 556L1208 557ZM1208 556L1221 541L1229 549L1234 544L1240 552" className="ink" style={nib(0.9)} />
      <path d={outline([[1169, 557], [1188, 556], [1189, 563], [1170, 564]], 2)} className="tint-violet" data-fade />
      <Panel pts={[[1144, 592], [1268, 589], [1254, 577], [1159, 579]]} seed={9} />
      <path d="M1144 592L1145 595L1268 592L1268 589" className="ink" />
      <path d="M1163 583L1251 581M1160 586L1254 584M1190 590L1222 589L1220 587L1193 588Z" className="ink ink-fine" style={nib(0.8)} />
    </>
  );
}

function MokaPot() {
  return (
    <>
      <path d="M1304 548C1312 545 1318 546 1318 552C1318 560 1316 568 1313 573" className="ink ink-bold" style={nib(3.4)} />
      <Solid d="M1280 566L1276 588C1282 591 1300 591 1305 587L1301 565Z" />
      <Solid d="M1275 541C1272 539 1269 537 1267 534C1271 533 1276 535 1279 537C1288 535 1299 535 1305 540L1301 563C1295 565 1286 565 1280 563Z" />
      <path d="M1279 564C1286 567 1296 567 1302 564M1286 540L1287 562M1296 539L1294 562M1287 568L1285 588M1295 568L1297 588" className="ink ink-fine" />
      <path d="M1278 538C1283 533 1286 531 1290 530C1295 531 1300 534 1304 539" className="ink" />
      <circle cx={1290} cy={526.5} r={3.4} className="tint-ink" data-fade />
      <path d={hatch([1297, 543], [1296, 560], [6, -2], 6, 4)} className="ink ink-fine" style={nib(0.6)} />
    </>
  );
}

function Mug() {
  return (
    <g transform="translate(-104 -30)">
      <path d="M1216 604C1208 603 1207 616 1217 616" className="ink" />
      <Solid d="M1215 598C1215 608 1216 615 1218 620C1223 623 1233 623 1237 620C1239 614 1240 607 1240 598Z" />
      <Solid d="M1215 598C1215 594 1240 594 1240 598C1240 602 1215 602 1215 598Z" />
    </g>
  );
}

function Steam({ x, y, t }: { x: number; y: number; t: number }) {
  return (
    <g className="people-steam" style={vars({ "--t": `${t}s` })}>
      <path d={`M${x} ${y}c-5 -8 5 -12 1 -20c-4 -7 4 -10 2 -18`} className="ink ink-fine" />
    </g>
  );
}

/** Side on, pulled up to the table and just left. */
function Chair() {
  return (
    <>
      <path d="M1392 660L1386 754M1460 656L1468 752M1388 716L1466 714" className="ink ink-fine" />
      <path d="M1462 566C1460 596 1459 626 1459 655M1466 565C1465 596 1464 626 1464 652" className="ink" style={nib(1)} />
      <Panel pts={[[1447, 580], [1463, 568], [1462, 586], [1447, 600]]} seed={3} />
      <Panel pts={[[1447, 616], [1461, 606], [1461, 619], [1447, 630]]} seed={5} />
      <Solid d="M1440 662C1441 630 1441 602 1444 573L1449 572C1448 604 1447 632 1448 662L1454 768L1447 768Z" />
      <Solid d="M1364 670C1388 667 1420 667 1447 667L1462 655C1434 653 1406 655 1382 657Z" />
      <path d="M1364 670L1365 676L1447 674L1447 667M1447 674L1461 661" className="ink" />
      <Panel pts={[[1367, 676], [1374, 676], [1368, 768], [1362, 768]]} seed={6} />
      <path d="M1371 724L1449 722M1371 728L1449 726" className="ink" style={nib(1)} />
      <path d="M1392 663C1410 661 1426 662 1444 661" className="ink ink-fine" style={nib(0.6)} />
    </>
  );
}

function Postcard({ x, y, rot, w = 98, h = 66, seed, t, children }: { x: number; y: number; rot: number; w?: number; h?: number; seed: number; t: number; children: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <g className="float" style={vars({ "--t": `${t}s`, "--d": `${-seed}s`, "--a": 6 })}>
        <path d={outline([[9, -8], [w + 9, -6], [w + 7, h - 9], [7, h - 7]], seed)} fill="url(#people-bloom)" data-fade />
        <Panel pts={corners(0, 0, w, h)} seed={seed} loose />
        {children}
      </g>
    </g>
  );
}

function Postmark({ x, y }: { x: number; y: number }) {
  return (
    <>
      <path d={handCircle(x, y, 10, 4)} className="ink ink-fine" />
      <path d={handCircle(x, y, 6.5, 6)} className="ink ink-fine" style={nib(0.6)} />
      <path d={`M${x + 10} ${y - 5}q5 -3 10 0t10 0M${x + 11} ${y}q5 -3 10 0t10 0M${x + 10} ${y + 5}q5 -3 10 0t10 0`} className="ink ink-fine" style={nib(0.7)} />
    </>
  );
}

/** Words on one side, the address on the other. */
function WrittenCard() {
  return (
    <>
      <path d="M52 8L52 58" className="ink ink-fine" />
      <Scribble x={8} y={16} w={36} rows={5} gap={9} seed={5} />
      <path d={outline([[76, 7], [91, 7], [91, 26], [76, 26]], 4)} className="tint-violet" fillOpacity={0.75} data-fade />
      <path d={outline([[74, 5], [93, 5], [93, 28], [74, 28]], 5)} className="ink" style={nib(1)} />
      <path d="M59 40L89 39M59 47L85 47M59 54L78 53" className="ink" style={nib(1)} />
      <Postmark x={69} y={20} />
    </>
  );
}

/** A harbour, a boat and a low sun. */
function PictureCard() {
  return (
    <>
      <path d={outline([[6, 6], [92, 6], [92, 60], [6, 60]], 6, 0.004)} className="ink ink-fine" />
      <circle cx={66} cy={28} r={9} className="tint-violet" data-fade />
      <path d="M6 38L22 38L26 30L34 25L42 31L50 38L92 38" className="ink" style={nib(1)} />
      <path d="M34 25L36 33L33 38M28 31L30 36" className="ink ink-fine" style={nib(0.7)} />
      <path d="M58 47C62 51 74 51 79 46ZM67 46L67 29L77 43L67 43M65 33L59 43L65 43" className="ink" style={nib(1)} />
      <path d="M12 45L30 45M20 51L44 50M38 56L70 56M80 53L89 53" className="ink ink-fine" style={nib(0.8)} />
    </>
  );
}

/** Airmail, with a striped border. */
function Envelope() {
  const slants = (y: number) => Array.from({ length: 9 }, (_, i) => `M${8 + i * 10.4} ${y}l4 0l-3 4l-4 0Z`).join("");
  return (
    <>
      <path d={slants(1) + slants(61)} className="tint-violet" data-fade />
      <path d="M2 7C18 20 34 32 48 40C64 31 82 18 96 7M3 60L38 34M95 60L58 34" className="ink" style={nib(1)} />
    </>
  );
}

export function Kitchen() {
  return (
    <>
      <Build near={[952, 514]} span={240} after={-150}>
        <Bloom x={1216} y={560} r={118} ry={84} seed={4} />
        <Dots d="M870 548C900 566 930 572 968 566" />
        <Dots d="M1508 404C1486 408 1468 420 1456 440" />
        <Dots d="M1318 478C1262 446 1150 448 1086 508" />
        <Postcard x={1316} y={446} rot={-8} seed={7} t={8.5}>
          <WrittenCard />
        </Postcard>
        <Postcard x={1390} y={474} rot={9} seed={3} t={7}>
          <PictureCard />
        </Postcard>
      </Build>
      <Build near={[912, 620]} span={200}>
        <Postcard x={984} y={522} rot={-14} seed={11} t={9.5} w={98} h={66}>
          <Envelope />
        </Postcard>
        <Hand x={764} y={506} lines={["clients,", "far away"]} size={28} rot={-9} />
        <Post x={966} y={754} h={142} seed={3} />
        <Sign x={940} y={626} w={78} rot={-5} seed={4}>
          2022
        </Sign>
        <Grass x={964} y={758} h={26} n={7} seed={2} />
      </Build>
      <Build near={[912, 640]} span={300}>
        <Table />
        <Laptop />
        <TeaTowel />
        <MokaPot />
        <Mug />
      </Build>
      <Build near={[950, 736]} span={190}>
        <Steam x={1123} y={562} t={5} />
        <Steam x={1268} y={526} t={6.5} />
        <Chair />
        <Grass x={1350} y={770} h={20} n={5} seed={5} />
      </Build>
    </>
  );
}
