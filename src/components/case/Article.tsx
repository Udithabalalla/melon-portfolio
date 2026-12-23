// The case study itself, block by block, with notes in the margin.

import { motion } from "motion/react";
import { EASE } from "../../lib/motion";
import type { Block } from "./blocks";
import { Sheet } from "./Sheet";

/** Content settles into place once, as it comes into view. */
export const settle = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "0px 0px -8% 0px" },
  transition: { duration: 0.8, ease: EASE },
};

/** Handwritten beside the parts every case study has. */
const NOTES: Record<string, string> = {
  overview: "the setting",
  challenge: "what made it hard",
  approach: "how it took shape",
  results: "what changed",
};

function MarginNote({ children }: { children: string }) {
  return (
    <p aria-hidden className="case-hand case-note">
      <svg viewBox="0 0 64 30" fill="none">
        <path d="M60 6C44 1 22 6 7 21" className="case-note-arc" />
        <circle cx="5" cy="23" r="2.400" className="tint-violet" />
      </svg>
      {children}
    </p>
  );
}

/** Findings written as "(1) … (2) …" read better as a list. */
function Prose({ text }: { text: string }) {
  const [intro, ...points] = text.split(/\s*\(\d\)\s+/);
  if (points.length < 3) return <p className="case-prose">{text}</p>;
  return (
    <>
      <p className="case-prose">{intro}</p>
      <ol className="case-points">
        {points.map((p) => (
          <li key={p} className="case-prose">
            {p}
          </li>
        ))}
      </ol>
    </>
  );
}

/** "Phase 1 — Setting the stage" puts the phase beside the number. */
function SectionHeading({ number, label }: { number?: string; label: string }) {
  const [, phase, title = label] = label.match(/^(Phase \d+) — (.+)$/) ?? [];
  return (
    <h2>
      <span className="case-label">
        {number}
        <span aria-hidden className="eyebrow-line" />
        {phase}
      </span>
      <span className="case-serif case-heading">{title}</span>
    </h2>
  );
}

function Figure({ block, project, seed }: { block: Block; project: string; seed: number }) {
  return (
    <figure className="case-figure">
      <Sheet seed={seed} wash={seed % 2 ? "right" : "left"}>
        {/* Loaded up front so jumping through the contents lands where it should. */}
        <img src={block.image} alt={block.imageAlt ?? block.label} />
      </Sheet>
      {block.imageAlt && (
        <figcaption>
          <span className="case-hand">
            Fig. {project}.{Number(block.number)}
          </span>
          <span>{block.imageAlt}</span>
        </figcaption>
      )}
    </figure>
  );
}

/** `project` is the project's number, used in the figure captions. */
export function Article({ blocks, project }: { blocks: Block[]; project: string }) {
  return blocks.map((b, i) => (
    <motion.section key={b.id} id={b.id} tabIndex={-1} aria-label={b.label} data-line="section" className={`case-block case-${b.kind}`} {...settle}>
      {b.kind === "lead" && (
        <>
          <h2 className="case-label">{b.label}</h2>
          <p className="case-serif">{b.body}</p>
        </>
      )}
      {b.kind === "part" && (
        <>
          <h2 className="case-serif case-heading">{b.label}</h2>
          <Prose text={b.body} />
        </>
      )}
      {b.kind === "section" && (
        <>
          <SectionHeading number={b.number} label={b.label} />
          <Prose text={b.body} />
          {b.image && <Figure block={b} project={project} seed={i} />}
        </>
      )}
      {NOTES[b.id] && <MarginNote>{NOTES[b.id]}</MarginNote>}
    </motion.section>
  ));
}
