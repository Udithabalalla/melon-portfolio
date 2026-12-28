// The end of the line: it has learned to listen, and asks what comes next.

import { Link } from "react-router-dom";
import { ending, voice } from "../../data/journey";
import { Arrow, Body, Eyebrow, Heading } from "../copy";
import { Build, Dot } from "../ink";
import type { Scene } from "../types";
import { Voice } from "../Voice";
import "./contact.css";
import "./hero.css"; // the birds' flight
import { Designer, FriendClothes, FriendFace, FriendHair, Stand } from "./parts/contactPair";
import { Birds, Crescent, Sprig } from "./parts/heroMind";

/** Where each of them stands: the friend's back and hair follow the line. */
const FRIEND = { x: 1084, y: 528, scale: 1.24, lean: -12, mirrored: true };
const DESIGNER = { x: 1476, y: 518, scale: 1.3, lean: -14 };

/** The clean loop between them, and the end of the line above it. */
const LOOP = { x: 1288, y: 297, r: 44 };
const END = { x: 1294, y: 190 };

/** The friend is drawn as the line climbs their back, circles the bun and leaves over the brow. */
function Friend() {
  return (
    <>
      <Build near={[938, 560]} span={260}>
        <Stand {...FRIEND}>
          <FriendClothes />
        </Stand>
      </Build>
      <Build near={[1048, 449]} span={260}>
        <Stand {...FRIEND}>
          <FriendFace />
        </Stand>
      </Build>
      <Build near={[961, 370]} span={260}>
        <Stand {...FRIEND}>
          <FriendHair />
        </Stand>
      </Build>
    </>
  );
}

/** What passes between them: a light on the loop above, a dotted arc below. */
function Conversation() {
  return (
    <Build near={[LOOP.x, LOOP.y - LOOP.r]} span={160}>
      <g className="contact-orbit">
        {/* Unseen: it keeps the group's box, and so its turning point, on the loop. */}
        <circle cx={LOOP.x} cy={LOOP.y} r={LOOP.r + 3.4} fill="none" />
        <Dot x={LOOP.x - LOOP.r} y={LOOP.y} r={3.4} tone="violet" />
      </g>
      <path data-fade className="contact-dotted" d="M1117 604C1160 706 1372 712 1430 632" />
      <Dot x={1117} y={604} r={2.8} />
      <Dot x={1430} y={632} r={3} tone="violet" />
    </Build>
  );
}

/** The dot the story set out from, now with the opening's crescent over it like a sunrise. */
function Clarity() {
  return (
    <Build near={[1388, 256]} span={220}>
      <g transform={`translate(${END.x} ${END.y}) translate(-944 -369)`}>
        <Crescent />
      </g>
      {["0s", "-1.6s"].map((delay) => (
        <circle key={delay} className="tint-violet pulse-ring" style={{ "--d": delay } as React.CSSProperties} cx={END.x} cy={END.y} r={15} fillOpacity={0.35} data-fade />
      ))}
      <Dot x={END.x} y={END.y} r={6} tone="violet" />
    </Build>
  );
}

function Art() {
  return (
    <>
      <Build near={[400, 676]} span={80}>
        <Dot x={400} y={676} />
      </Build>
      <Build near={[742, 708]} span={320}>
        <g transform="translate(742 708) translate(-1042 -412)">
          <Sprig />
        </g>
      </Build>
      <Friend />
      <Build near={[1072, 285]} span={420}>
        <Stand {...DESIGNER}>
          <Designer />
        </Stand>
      </Build>
      <Conversation />
      <Build near={[1332, 297]} span={260}>
        <g transform="translate(2566 -76) scale(-1 1)">
          <Birds />
        </g>
      </Build>
      <Clarity />
    </>
  );
}

// The line passes under the copy, becomes the friend's back, bun and crown, tangles,
// opens into the loop, reaches the designer's hair and comes to rest above them both.
export const contactScene: Scene = {
  id: "contact",
  axis: "x",
  width: 1700,
  height: 900,
  weight: 2.2,
  thread:
    "M0 450C42.7 450 80.6 455.6 120 472C174.6 494.8 202.3 545 250 580C300.3 616.9 342.4 652.2 400 676C459.5 700.6 515.8 708.8 580 714C642.9 719.1 699.9 725 760 706C798.2 693.9 830.7 679.1 862 654C894.9 627.6 913.6 594.9 937.7 560.3C953.5 537.5 958.1 510.5 979.8 493.2C995.9 480.4 1018.3 483.1 1033.2 469C1039.5 463 1046.9 458.1 1048.7 449.5C1050.5 441 1047.1 432.8 1042.4 425.4C1035.6 414.4 1023.1 410.7 1011 406C999.7 401.5 986.7 406.2 977.1 398.8C968.1 391.8 961.8 381.5 961.6 370.1C961.4 358.5 967.8 347.9 976.8 340.4C986.5 332.4 1000.9 337.9 1011.7 331.4C1023.2 324.4 1026.4 310.9 1036.9 302.5C1047.9 293.6 1058.7 286.1 1072.6 283.4C1084.7 281.1 1095.4 287.4 1107.6 285.8C1115.6 284.8 1121.9 280.4 1130 280C1145.6 279.2 1156.4 295.3 1172 295.2C1181.4 295.2 1192 296.5 1198.2 289.5C1202.2 285 1205.5 279.1 1203.9 273.3C1201.7 265.6 1191 264.3 1183 263.9C1173.6 263.4 1162.7 265.9 1158.2 274.1C1154.3 281.2 1156.9 289.6 1159.8 297.1C1165.2 310.9 1179.8 326.1 1194 321.9C1203.4 319.1 1209.3 310 1212.6 300.8C1216.5 289.8 1215.5 277.2 1208.9 267.6C1203.8 260.3 1196.8 252.7 1188 253.3C1180.5 253.8 1174 259 1170.6 265.7C1167.4 272 1164 282.7 1170.3 286C1174 287.9 1177.9 285.7 1182 285.3C1190.2 284.4 1199.6 286.8 1205.2 280.6C1208.6 276.9 1211.6 272.1 1210.4 267.2C1208.8 260.4 1199 259.7 1192 259.3C1183.7 258.9 1173.7 260.3 1169.8 267.6C1166.7 273.5 1168.6 280.4 1171.3 286.5C1176.2 297.9 1190.1 300.6 1202 304C1233.5 313 1255.2 341 1288 341C1299.8 341 1310.8 336.4 1319.1 328.1C1327.4 319.8 1332 308.8 1332 297C1332 285.2 1327.4 274.2 1319.1 265.9C1310.8 257.6 1299.8 253 1288 253C1276.2 253 1265.2 257.6 1256.9 265.9C1248.6 274.2 1244 285.2 1244 297C1244 308.8 1248.6 319.8 1256.9 328.1C1265.2 336.4 1276.2 341 1288 341C1305.2 341 1320.5 338.4 1336 331C1351.5 323.6 1364.5 314.3 1374 300C1383 286.6 1388.5 272.2 1388 256C1387.6 241.2 1383.3 227.5 1374 216C1364.7 204.5 1352 198.7 1338 194C1323.3 189.1 1309.4 191.4 1294 190",
  Art,
  beats: [
    { id: "voice-humble", voice: true, x: -44, y: 122, w: 340, near: [0, 450], early: 60, settle: 220, settleCompact: 240, content: <Voice lines={voice.humble} /> },
    {
      id: "contact",
      x: 368,
      y: 178,
      w: 540,
      near: [480, 690],
      settle: 3000, // all the way to the end
      content: (
        <>
          <Eyebrow>{ending.label}</Eyebrow>
          <Heading lines={ending.title} className="mt-[0.3em]" />
          <Body className="mt-[0.7em] max-w-[28em]">{ending.body}</Body>
          <p className="beat-links contact-links arrive flex flex-wrap gap-3" style={{ "--i": 6 } as React.CSSProperties}>
            {ending.links.map((l, i) => (
              <a key={l.label} href={l.href} className={`pill ${i === 0 ? "pill-solid" : ""}`} {...(l.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
                {l.label === "Email" ? l.handle : l.label} <Arrow />
              </a>
            ))}
            <Link to="/classic" className="pill">
              Long-form portfolio <Arrow />
            </Link>
          </p>
          <div data-aside className="voice-last">
            <Voice lines={voice.question} />
          </div>
        </>
      ),
    },
  ],
};
