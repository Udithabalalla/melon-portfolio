// 01 Ideas: observe, connect, reframe. The line crosses the thinker's rock
// and turns what people said into opportunities. Then: who is asking.

import { aboutMe, ideas } from "../../data/journey";
import { Body, Eyebrow, Heading } from "../copy";
import type { Scene } from "../types";
import { Board } from "./parts/ideas-board";
import { Desk } from "./parts/ideas-desk";
import { Opportunities } from "./parts/ideas-opportunities";
import { Stops } from "./parts/ideas-stops";
import { Thinker } from "./parts/ideas-thinker";
import { Wall } from "./parts/ideas-wall";
import "./ideas.css";

/** Down past the three stops, along the rock, behind him, through the cards, over the desk. */
const THREAD = [
  "M0 118C14 118 20 144 46 150C74 157 89 172 89 200C89 246 34 272 34 330C34 368 60 384 88 391",
  "C122 400 128 430 136 458C148 500 176 513 214 521C250 529 286 535 311 552",
  "C332 567 345 583 366 594C386 605 404 612.5 425 612.5C470 612.5 488 578 527 578",
  "C582 578 588 676 652 676C664 676 676 671 700 668.5C728 666 742 665.5 764 664",
  "C800 661.5 862 612 905 612C925 612 935 618 943 624C955 633 968 638 983 638C1004 638 1020 628 1043 628C1092 628 1120 682 1190 682",
  "C1290 682 1318 562 1338 511C1343 499 1351 488 1363 481C1400 464 1440 478 1482 475",
  "C1502 473 1512 458 1512 438C1512 410 1470 386 1490 353C1500 334 1520 329.5 1538 329.5C1562 329.5 1582 338 1602 342",
  "C1650 352 1668 392 1660 450C1650 520 1628 560 1632 630C1636 700 1672 742 1740 745C1860 750 2020 741 2190 745C2236 746 2262 762 2262 806L2262 900",
].join("");

function Art() {
  return (
    <>
      <Stops />
      <Board />
      <Thinker />
      <Opportunities />
      <Wall />
      <Desk />
    </>
  );
}

export const ideasScene: Scene = {
  id: "ideas",
  axis: "x",
  width: 2500,
  height: 900,
  thread: THREAD,
  weight: 1.4,
  loose: [
    [[0, 118], 18],
    [[89, 200], 16],
    [[214, 521], 9],
    [[425, 612], 8],
    [[652, 676], 6],
    [[983, 638], 5],
    [[1190, 682], 12],
    [[1363, 481], 8],
    [[1602, 342], 8],
    [[1740, 745], 10],
    [[2262, 806], 9],
  ],
  Art,
  beats: [
    {
      id: "ideas",
      x: 292,
      y: 124,
      w: 470,
      near: [212, 520],
      settle: 1010,
      content: (
        <>
          <Eyebrow number={ideas.number}>{ideas.label}</Eyebrow>
          <Heading lines={ideas.title} className="ideas-title mt-[0.3em]" />
          <Body className="mt-[0.7em] max-w-[21em]">{ideas.body}</Body>
        </>
      ),
    },
    {
      id: "about",
      x: 1740,
      y: 150,
      w: 520,
      near: [1700, 741],
      settle: 300,
      content: (
        <>
          <Eyebrow>{aboutMe.label}</Eyebrow>
          <Heading lines={aboutMe.title} className="mt-[0.3em]" />
          <Body className="mt-[0.8em]">{aboutMe.body}</Body>
          <dl className="ideas-stats arrive flex" style={{ "--i": 6 } as React.CSSProperties}>
            {aboutMe.stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse">
                <dt className="t-small">{s.label}</dt>
                <dd className="t-serif">{s.value}</dd>
              </div>
            ))}
          </dl>
        </>
      ),
    },
  ],
};
