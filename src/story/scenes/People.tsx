// 04 People: the path so far, walked down a mountain from the first client to
// today. The line is the trail: each ledge it crosses holds one chapter.

import type { CSSProperties } from "react";
import { path, people, studies, voice } from "../../data/journey";
import { Body, Eyebrow, Heading, placed } from "../copy";
import type { Place, Scene } from "../types";
import { Voice } from "../Voice";
import { NoticeBoard } from "./parts/peopleBoard";
import { Dialogue } from "./parts/peopleDialogue";
import { Field } from "./parts/peopleField";
import { Kitchen } from "./parts/peopleKitchen";
import { Ledge, LEDGES, Summit, Trail } from "./parts/peopleLand";
import { Pigments } from "./parts/peopleMarks";
import { Studies } from "./parts/peopleStudies";
import "./people.css";

function Art() {
  return (
    <>
      <Pigments />
      <Summit />
      {LEDGES.map((l) => (
        <Ledge key={l.seed} {...l} />
      ))}
      <Trail />
      <Kitchen />
      <NoticeBoard />
      <Field />
      <Dialogue />
      <Studies />
    </>
  );
}

const step = (n: number) => ({ "--i": n }) as CSSProperties;

function Role({ role, org, period, bullets }: (typeof path)[number]) {
  return (
    <>
      <p className="t-hand arrive">{period}</p>
      <h3 className="role-title t-serif arrive mt-[0.1em]" style={step(1)}>
        {role}
      </h3>
      <p className="t-eyebrow arrive mt-[0.6em]" style={step(2)}>
        {org}
      </p>
      <ul className="t-small arrive mt-[0.8em] space-y-[0.35em]" style={step(3)}>
        {bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
    </>
  );
}

/** "IBM · Certification" and friends, down to who gave them. */
const ISSUERS = [...new Set(studies.certificates.map((c) => c.subtitle?.split(" · ")[0]))].join(", ");

/** The ledge for each job, by the year it started. Each ledge is drawn for its job. */
const PLACES: Partial<Record<string, Place>> = {
  "2022": { x: 290, y: 560, w: 390, near: [926, 558], settle: 390, settleCompact: 450, centre: 1190 },
  "2023": { x: 930, y: 1010, w: 390, near: [800, 1008], settle: 340, settleCompact: 400, centre: 445 },
  "2025": { x: 290, y: 1470, w: 390, near: [800, 1444], settle: 380, settleCompact: 440, centre: 1250 },
  "2026": { x: 930, y: 1905, w: 390, near: [828, 1890], settle: 370, settleCompact: 385, centre: 460 },
};

export const peopleScene: Scene = {
  id: "people",
  axis: "y",
  width: 1600,
  height: 3000,
  weight: 1.9,
  thread:
    "M1180 0C1180 60 1180 112 1180 168C1180 232 1126 262 1128 322C1130 376 1066 408 1012 452C950 502 912 560 912 632C912 716 966 768 1030 768C1132 768 1140 868 1050 890C920 922 800 964 752 1080C722 1156 690 1222 620 1222L580 1222C484 1222 476 1316 566 1338C690 1368 810 1410 860 1530C892 1608 930 1676 1000 1676L1040 1676C1138 1676 1146 1776 1056 1800C926 1834 806 1872 754 1986C722 2058 690 2118 620 2118L580 2118C484 2118 476 2212 566 2234C700 2266 800 2300 856 2400C906 2490 960 2550 1080 2550L1600 2550",
  Art,
  beats: [
    { id: "voice-purpose", voice: true, x: 780, y: -120, w: 340, near: [1180, 0], early: 380, settle: 400, settleCompact: 320, content: <Voice lines={voice.purpose} /> },
    {
      id: "people",
      x: 270,
      y: 190,
      w: 560,
      near: [1180, 100],
      settle: 580, // far enough for the first job to be in view
      settleCompact: 460,
      content: (
        <>
          <Eyebrow number={people.number}>{people.label}</Eyebrow>
          <Heading lines={people.title} className="mt-[0.3em]" />
          <Body className="mt-[0.7em] max-w-[23em]">{people.body}</Body>
        </>
      ),
    },
    ...placed(path, PLACES, (r) => r.since, "People.tsx").map(({ entry, place }, i) => ({ id: `role-${i + 1}`, ...place, content: <Role {...entry} /> })),
    {
      id: "studies",
      x: 290,
      y: 2350,
      w: 430,
      near: [780, 2314],
      settle: 440,
      centre: 1180,
      content: (
        <>
          <h3 className="t-hand arrive">{studies.title}</h3>
          <ul className="people-studies t-small arrive mt-[0.8em] space-y-[0.6em]" style={step(1)}>
            {studies.main.map((s) => (
              <li key={s.title}>
                <strong className="block font-medium text-paper">{s.title}</strong>
                {s.subtitle}
              </li>
            ))}
            <li>
              <strong className="block font-medium text-paper">Certificates</strong>
              {ISSUERS}
            </li>
          </ul>
        </>
      ),
    },
  ],
};
