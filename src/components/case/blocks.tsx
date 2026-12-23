// A project from content.ts as the blocks of its case study, in reading order.

import type { Project } from "../../data/content";

export type Block = {
  /** Used in the URL hash. */
  id: string;
  label: string;
  kind: "lead" | "part" | "section";
  body: string;
  /** Sections are numbered: "01". */
  number?: string;
  image?: string;
  imageAlt?: string;
};

export const pad = (n: number) => String(n).padStart(2, "0");

/** Keeps a dash with the word before it, so no line of a title starts with one. */
export const bindDash = (title: string) => title.replace(/ — /g, "\u00a0— ");

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export function blocksOf(project: Project): Block[] {
  return [
    { id: "overview", label: "Overview", kind: "lead", body: project.overview },
    { id: "challenge", label: "Challenge", kind: "part", body: project.challenge },
    { id: "approach", label: "Approach", kind: "part", body: project.approach },
    { id: "results", label: "Results", kind: "part", body: project.results },
    ...project.sections.map(
      ({ heading, body, image, imageAlt }, i): Block => ({
        id: slugify(heading),
        label: sentenceCase(heading),
        kind: "section",
        body,
        number: pad(i + 1),
        image,
        imageAlt,
      })
    ),
  ];
}

/** Words that keep their capitals when a heading is set in sentence case. */
const CAPITALS: Record<string, string> = { ai: "AI", figma: "Figma", i: "I" };

/** Section headings are written in capitals; the serif reads better without them. */
function sentenceCase(heading: string) {
  if (heading !== heading.toUpperCase()) return heading;
  return heading
    .toLowerCase()
    .replace(/[a-z]+/g, (word) => CAPITALS[word] ?? word)
    .replace(/(^|— )([a-z])/g, (_, before: string, first: string) => before + first.toUpperCase());
}
