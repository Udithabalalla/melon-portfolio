// ─────────────────────────────────────────────────────────────
//  The words along the line on the home page, scene by scene.
//  Facts come from content.ts; this file decides how they are told.
//
//  Wrap words in *asterisks* in a title to set them in the accent colour.
// ─────────────────────────────────────────────────────────────

import { about, contact, education, experience, projects, skills } from "./content";

export const opening = {
  eyebrow: "AI Product Designer",
  title: ["Making *intelligence*", "feel *human.*"],
  body: "I turn complex AI capabilities into clear, thoughtful products that people can understand, trust, and use.",
};

/**
 * What the line says. It is an AI that knows a lot and understands little, and
 * it learns on the way. Lines in *asterisks* are written by hand: it starts to
 * do that when it starts to listen.
 */
export const voice = {
  name: "The line",
  /** The first time, it says what it is. */
  intro: "The line, an AI",
  opening: ["I know everything.", "I understand no one."],
  /** To a visitor who scribbles for it. */
  reply: ["*Oh. I didn't*", "*know you could*", "*do that.*"],
  listening: ["So I stopped answering", "*and started listening.*"],
  mistakes: ["*I got it wrong a lot.*", "*People showed me where.*"],
  less: ["*I learned to say less.*"],
  purpose: ["*Then I learned*", "*who I was for.*"],
  humble: ["*I know less*", "*than I thought.*", "*I understand more.*"],
  /** Its last words, in the hand of the headline. */
  question: ["So, what", "shall we make?"],
};

/** The line asks visitors to scribble something for it on the opening screen, and follows what they do. */
export const scribble = {
  idle: "Draw me something human.",
  armed: "Use your finger. Anywhere.",
  drawing: "Go on…",
  tame: "Too tidy. That's how I do it.",
  unwinding: "Learning…",
  done: "Show me another.",
};

export const ideas = {
  number: "01",
  label: "Ideas",
  title: ["Start with", "the right questions.", "*not assumptions.*"],
  body: "Research turns uncertainty into a problem worth solving.",
};

export const aboutMe = {
  label: "About",
  title: ["And the person", "*asking them.*"],
  body: "I'm Uditha, an AI Product Designer and research engineer. I design AI-driven experiences at IFS, and I work where user research, interface design and front-end engineering meet.",
  stats: about.stats,
};

export const design = {
  number: "02",
  label: "Design",
  title: ["Give the idea", "*a shape.*"],
  body: "I sketch early, test often, and build the system underneath so it all holds together.",
};

const group = (category: string) => {
  const g = skills.find((s) => s.category === category);
  if (!g) throw new Error(`Unknown skill group in journey.ts: ${category}`);
  return g;
};

/** Three stops on the way down, two skill groups at each. */
export const toolkit = [
  { id: "sketch", step: "Sketch", line: "Understand it, then draw it badly on purpose.", groups: [group("Research"), group("Design")] },
  { id: "structure", step: "Structure", line: "Find the logic, and let the machine carry some of the weight.", groups: [group("AI"), group("Tools")] },
  { id: "system", step: "System", line: "Make it real, and make it last.", groups: [group("Development"), group("Soft Skills")] },
];

const count = (n: number) => ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"][n] ?? String(n);

export const interfaces = {
  number: "03",
  label: "Interfaces",
  title: ["Make the complex", "*feel obvious.*"],
  body: `${count(projects.length)} projects where dense systems, data and AI became something people could simply use.`,
};

/** The projects that share one view on the home page, in the order they are drawn. The rest get a stop each. */
const QUICK = ["lumora-caregiver-companion", "cse-analyzer", "vision-optical-erp"];

const all = projects.map((p) => ({
  slug: p.slug,
  name: p.cover.text,
  // One supporting line: the full title, or the summary when the title says no more than the name.
  line: p.title === p.cover.text ? p.description.split(". ")[0].replace(/\.?$/, ".") : p.title,
  // Confidential work says so in its case study; here it only leaves the year out.
  label: p.confidential ? p.category : `${p.category} · ${p.year}`,
}));

export const work = all.filter((p) => !QUICK.includes(p.slug));
export const quickStops = {
  label: `and ${count(QUICK.length).toLowerCase()} quick stops`,
  work: QUICK.flatMap((slug) => all.filter((p) => p.slug === slug)),
};

export const people = {
  number: "04",
  label: "People",
  title: ["Built with people,", "*for people.*"],
  body: "Every team taught me to listen a little closer. This is the path so far.",
};

/** Oldest first: the line walks forward in time. */
export const path = [...experience].reverse().map((e) => ({ ...e, since: e.period?.slice(0, 4) ?? e.role, bullets: e.bullets.slice(0, 2) }));

export const studies = {
  title: "Studied along the way",
  main: education.filter((e) => !e.subtitle?.includes("Certification")),
  certificates: education.filter((e) => e.subtitle?.includes("Certification")),
};

export const ending = {
  label: contact.label,
  title: ["Let's design something", "*people love to use.*"],
  body: contact.body,
  // Links without a real address yet stay hidden until content.ts has one.
  links: contact.socials.filter((s) => s.href !== "#"),
};

/** Where each item in the top navigation goes along the line. */
export const stops = [
  { label: "About", to: "about" },
  { label: "Skills", to: "sketch" },
  { label: "Experience", to: "people" },
  { label: "Work", to: "interfaces" },
  { label: "Contact", to: "contact" },
];

/** The timeline at the bottom of the screen. */
export const timeline = [ideas, design, interfaces, people].map(({ number, label }) => ({ number, label, to: label.toLowerCase() }));
