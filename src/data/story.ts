// ─────────────────────────────────────────────────────────────
//  The career story, told one chapter at a time on the home page.
//  Facts come from content.ts (experience, education, projects);
//  this file only decides the order and how each step is told.
//
//  Wrap a word in *asterisks* in a title to set it in the serif accent.
// ─────────────────────────────────────────────────────────────

import { about, contact, projects, site } from "./content";

/** Shown while the blocks assemble into the initials, before the story starts. */
export const opening = "Every product starts as *scattered pieces.*";

const stat = (label: string) => {
  const s = about.stats.find((x) => x.label === label);
  if (!s) throw new Error(`Unknown stat in story.ts: ${label}`);
  return { value: s.value, label: s.label };
};

/** Which arrangement the 3D blocks take for a chapter (see career/formations.ts). */
export type FormationKey =
  | "scatter"
  | "islands"
  | "foundation"
  | "interface"
  | "network"
  | "plan"
  | "map"
  | "work"
  | "cube"
  | "initials";

export type StoryLink = { slug: string; title: string };

export type Chapter = {
  /** Used in the URL hash, e.g. /#foundations */
  id: string;
  /** Short name on the timeline. */
  label: string;
  /** Year or period shown on the timeline and above the title. */
  period: string;
  /** Role and organisation, or context, above the title. */
  eyebrow: string;
  title: string;
  body: string;
  highlights: string[];
  links: StoryLink[];
  formation: FormationKey;
  /** Short label pointed at the chapter's key block in the 3D scene. */
  annotation?: string;
  /** "work": the chapter where every block group is a case study. */
  kind?: "work";
  /** What this step taught. Taken from the case studies' own words where one exists. */
  lesson?: string;
  /** A fact from content.ts, counted up beside the chapter's detail. */
  proof?: { value: string; label: string };
};

const project = (slug: string): StoryLink => {
  const p = projects.find((x) => x.slug === slug);
  if (!p) throw new Error(`Unknown project slug in story.ts: ${slug}`);
  return { slug, title: p.title };
};

export const chapters: Chapter[] = [
  {
    id: "intro",
    proof: stat("Years of experience"),
    label: "Intro",
    period: "Prologue",
    eyebrow: site.location,
    title: "I turn scattered pieces into products people *understand.*",
    body: "Five years across freelance work, AI research and enterprise software, told in six steps, then the work itself. Each step rebuilds the same set of blocks into something new.",
    highlights: [],
    links: [],
    formation: "scatter",
    annotation: "The first piece",
  },
  {
    id: "freelance",
    lesson: "Clear scope and honest communication are part of the design.",
    label: "Freelance",
    period: "2022 – 2024",
    eyebrow: "Freelance UI/UX Designer · Upwork & Freelancer",
    title: "Learning the craft, *one client* at a time.",
    body: "My first products were for international clients. Each one was its own small island of work: discovery, wireframes, high-fidelity prototypes and front-end builds, with scope and delivery managed on my own.",
    highlights: ["International clients", "Discovery to hi-fi prototype", "Front-end delivery"],
    links: [],
    formation: "islands",
    annotation: "First client",
  },
  {
    id: "foundations",
    lesson: "Decisions made at the schema level shape what the experience can be.",
    label: "Foundations",
    period: "2023",
    eyebrow: "Diploma in Software Engineering · NIBM",
    title: "Laying the *foundation* under the pixels.",
    body: "I studied software engineering to understand what sits beneath an interface. My diploma project, Vision Optical, was a full ERP for an eye-care institute: one data model connecting appointments, patient records, inventory and billing.",
    highlights: ["Relational data model", "Full-stack ownership", "Built around the clinic day"],
    links: [project("vision-optical-erp")],
    formation: "foundation",
    annotation: "Data model core",
  },
  {
    id: "product",
    lesson: "Research only matters once it changes the interface.",
    label: "Product",
    period: "2023 – 2024",
    eyebrow: "Senior UI/UX Designer · Mooverly, Anuradhapura",
    title: "Owning a product *end to end.*",
    body: "At Mooverly I owned product design across web and mobile. I ran user research, turned what I learned into interface improvements, and built the reusable components and style guides that kept the product consistent.",
    highlights: ["Web and mobile", "User research", "Components and style guides"],
    links: [],
    formation: "interface",
    annotation: "Primary button",
  },
  {
    id: "research",
    lesson: "Interrogate the data before trusting the output.",
    proof: stat("R&D projects shipped"),
    label: "AI R&D",
    period: "2024",
    eyebrow: "Research & development · HND in Software Engineering",
    title: "Teaching machines to *read people.*",
    body: "Two R&D projects pulled me into AI. Lumora uses NLP to match families with caregivers and explains why each one surfaced. CSE Analyzer applies machine learning to Colombo Stock Exchange data. Both taught me to question the data before trusting the output.",
    highlights: ["NLP ranking", "Explainable results", "Predictive modelling"],
    links: [project("lumora-caregiver-companion"), project("cse-analyzer")],
    formation: "network",
    annotation: "Output layer",
  },
  {
    id: "enterprise",
    lesson: "Every customer check-in either confirms a direction or saves you from building the wrong thing.",
    proof: stat("Class BSc (Hons)"),
    label: "Enterprise",
    period: "2025 – 2026",
    eyebrow: "UI/UX Designer (Intern) · IFS R&D International",
    title: "Designing for *enterprise* scale.",
    body: "At IFS I moved into enterprise software. On Service Projects for IFS Cloud I helped design how a quoted job becomes a planned, trackable work package, shaped through regular sessions with a real customer. Alongside it, I finished a First Class BSc (Hons) in Software Engineering.",
    highlights: ["Customer validation", "Reusable work-package flow", "First Class BSc (Hons)"],
    links: [project("service-projects")],
    formation: "plan",
    annotation: "Service project",
  },
  {
    id: "ai-product",
    lesson: "A large part of good design is deciding what not to build yet.",
    label: "AI Product",
    period: "2026 – Now",
    eyebrow: "AI Product Designer · IFS R&D International",
    title: "Designing AI products people actually *trust.*",
    body: "Today I design AI-driven experiences for field-service and asset-management platforms. I led discovery for the settings and map of a next-gen dispatcher console, and turned workshop transcripts into the personas and journeys behind a new workforce-planning capability.",
    highlights: ["Discovery lead", "Map visual language", "AI-assisted research synthesis"],
    links: [project("dispatcher-console-settings-and-map"), project("workforce-planning-research")],
    formation: "map",
    annotation: "Urgent order",
  },
  {
    id: "work",
    label: "Work",
    period: "Case studies",
    eyebrow: "Selected work",
    title: "Selected *work.*",
    body: "Six projects across product strategy, research and end-to-end design. Each tower is one of them: select it to open the case study.",
    highlights: [],
    links: projects.map((p) => ({ slug: p.slug, title: p.title })),
    formation: "work",
    kind: "work",
  },
  {
    id: "next",
    lesson: contact.quote,
    label: "Contact",
    period: "What's next",
    eyebrow: "Get in touch",
    title: "The next piece is *yours.*",
    body: contact.body,
    highlights: [],
    links: [],
    formation: "cube",
    annotation: "Your piece",
  },
];

/** Index of the chapter that features a case study, for "back to the story" links. */
export function chapterForProject(slug: string): Chapter | undefined {
  return chapters.find((c) => c.kind !== "work" && c.links.some((l) => l.slug === slug));
}

/**
 * The time of day (0 = blue hour, 1 = first light) of the chapter a case
 * study belongs to, so it opens in the same light the story showed it in.
 */
export function warmthForProject(slug: string): number {
  const c = chapterForProject(slug);
  return c ? chapters.indexOf(c) / (chapters.length - 1) : 7 / 8;
}
