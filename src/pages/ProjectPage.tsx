// A case study: the quiet page behind each project on the line. The same ink
// line runs down it as you read, from the title to the next project.

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { Link, Navigate, useNavigationType, useParams } from "react-router-dom";
import { projects, site, type Project } from "../data/content";
import { EASE, prefersReducedMotion } from "../lib/motion";
import { useSmoothScroll } from "../hooks/useSmoothScroll";
import { Brand, ThemeButton } from "../story/Chrome";
import { Arrow } from "../story/copy";
import { Article, settle } from "../components/case/Article";
import { bindDash, blocksOf, pad } from "../components/case/blocks";
import { CaseLine } from "../components/case/CaseLine";
import { ContentsList, ContentsRail } from "../components/case/Contents";
import { MoreWork } from "../components/case/MoreWork";
import { Plate, Sheet } from "../components/case/Sheet";
import "../story/story.css";
import "../components/case/case.css";

type Lenis = { scrollTo: (target: number | HTMLElement, options?: object) => void };
const lenis = () => (window as unknown as { __lenis?: Lenis }).__lenis;

/** Where a section's top lands when opened from the contents: its scroll-margin-top in case.css. */
const LANDING = 128;
/** A section is being read until its end passes this height in the window. */
const READING = LANDING + 120;

/** Back and forward bring the reader to where they were; the browser does that itself. */
let travelled = false;
window.addEventListener("popstate", () => (travelled = true));

/** Moves the keyboard and the screen reader to a section too, without moving the page. */
const focusOn = (section: HTMLElement) => section.focus({ preventScroll: true });

/** Opens the page at a section. Returns a function that lets go of it. */
function landOn(section: HTMLElement) {
  const land = () => section.scrollIntoView({ behavior: "instant" });
  const holding = new AbortController();
  const { signal } = holding;
  const release = () => holding.abort();

  land();
  focusOn(section);
  // Fonts and pictures still move things about as they arrive: land again
  // each time, unless the reader has moved on.
  document.fonts.addEventListener("loadingdone", land, { signal });
  document.addEventListener("load", land, { signal, capture: true });
  for (const input of ["wheel", "touchstart", "pointerdown", "keydown"]) window.addEventListener(input, release, { signal, passive: true });
  return release;
}

/** The section being read. */
function sectionInView(sections: HTMLElement[]) {
  const unread = sections.filter((s) => s.getBoundingClientRect().bottom > READING);
  // The last sections can't always reach the top of a tall window: go by the one that was chosen.
  const atEnd = window.scrollY + window.innerHeight > document.documentElement.scrollHeight - 2;
  const chosen = atEnd && unread.find((s) => `#${s.id}` === location.hash);
  return chosen || unread[0] || sections[sections.length - 1];
}

/** On paper the page is shorter, which would scroll the reader up and leave them there. */
function useKeepPlaceWhenPrinting() {
  useEffect(() => {
    let place = 0;
    const leave = () => (place = window.scrollY);
    const comeBack = () => window.scrollTo(0, place);
    window.addEventListener("beforeprint", leave);
    window.addEventListener("afterprint", comeBack);
    return () => {
      window.removeEventListener("beforeprint", leave);
      window.removeEventListener("afterprint", comeBack);
    };
  }, []);
}

const wrap = (i: number) => (i + projects.length) % projects.length;

export function ProjectPage() {
  useSmoothScroll();
  useKeepPlaceWhenPrinting();
  const { slug } = useParams<{ slug: string }>();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  const returning = useNavigationType() === "POP" && travelled;

  // Each project starts at the top, including when moving between projects,
  // unless the address names a section.
  useLayoutEffect(() => {
    if (!project) return;
    document.title = `${project.title} — ${site.name}`;

    const section = returning ? null : document.getElementById(location.hash.slice(1));
    if (section) return landOn(section);
    if (lenis()) lenis()!.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
    // Only when the project changes: moving within one leaves the page where it is.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [project]);

  if (!project) return <Navigate to="/#interfaces" replace />;
  return <CaseStudy key={project.slug} project={project} index={index} />;
}

function CaseHeader({ number }: { number: number }) {
  return (
    <header className="case-header case-edge">
      <Link to="/" className="brand">
        <Brand />
      </Link>
      <p className="case-count">
        Case study <span>{pad(number)}</span> / {pad(projects.length)}
      </p>
      <Link to="/#interfaces" className="case-back">
        <Arrow className="case-arrow-back" />
        All work
      </Link>
      <ThemeButton />
    </header>
  );
}

function Hero({ project, number }: { project: Project; number: number }) {
  const facts = [
    { label: "Client", value: project.client },
    { label: "Role", value: project.role },
    { label: "Timeline", value: project.timeline },
    { label: "Tools", value: project.tools.join(", ") },
  ];
  const arrive = (delay: number) => ({
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease: EASE, delay },
  });

  return (
    <section className="case-hero case-edge">
      <motion.p className="case-label" {...arrive(0.1)}>
        {pad(number)}
        <span aria-hidden className="eyebrow-line" />
        {project.category}
      </motion.p>
      <h1 className="case-serif case-title">
        <motion.span initial={{ y: "105%" }} animate={{ y: "0%" }} transition={{ duration: 1, ease: EASE, delay: 0.15 }}>
          {bindDash(project.title)}
          <span data-line="title" />
        </motion.span>
      </h1>
      <motion.div className="case-standfirst" {...arrive(0.45)}>
        <p>{project.description}</p>
        <p aria-hidden className="case-hand">
          follow the line
        </p>
      </motion.div>
      <motion.dl className="case-facts" {...arrive(0.9)}>
        {facts.map((f) => (
          <div key={f.label} data-line="fact">
            <dt className="case-label">{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </motion.dl>
    </section>
  );
}

function Cover({ project, number }: { project: Project; number: number }) {
  return (
    <motion.figure className="case-cover case-edge" {...settle}>
      <div data-line="cover">
        <Sheet seed={number} plain>
          {project.coverImage ? <img src={project.coverImage} alt={project.cover.text} /> : <Plate project={project} />}
        </Sheet>
      </div>
      <figcaption>
        <span className="case-hand">Fig. {pad(number)}.0</span>
        <span>{project.cover.text}</span>
        <span>{project.year}</span>
      </figcaption>
      {project.confidential && <p className="case-confidential">Names, screens and details are changed or left out to protect confidential work. The drawings are illustrations, not the product.</p>}
    </motion.figure>
  );
}

function CaseStudy({ project, index }: { project: Project; index: number }) {
  const page = useRef<HTMLDivElement>(null);
  const blocks = useMemo(() => blocksOf(project), [project]);
  const [reached, setReached] = useState(0);

  // Which block is being read, for the contents.
  const [current, setCurrent] = useState(blocks[0].id);
  const updateCurrent = useCallback(() => setCurrent(sectionInView(blocks.map((b) => document.getElementById(b.id)!)).id), [blocks]);
  useEffect(() => {
    updateCurrent();
    window.addEventListener("scroll", updateCurrent, { passive: true });
    return () => window.removeEventListener("scroll", updateCurrent);
  }, [updateCurrent]);

  const goTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const smooth = lenis();
    if (smooth) {
      smooth.scrollTo(el, {
        duration: 1.2,
        // If anything above changed height on the way, settle onto the target.
        onComplete: () => {
          if (Math.abs(el.getBoundingClientRect().top - LANDING) > 24) smooth.scrollTo(el, { duration: 0.5 });
        },
      });
    } else el.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
    focusOn(el);
    history.replaceState(history.state, "", `#${id}`);
    updateCurrent(); // At the end of the page there may be nothing left to scroll.
  };

  const neighbour = (i: number) => ({ project: projects[wrap(i)], number: wrap(i) + 1 });

  return (
    <div ref={page} className="case">
      <CaseHeader number={index + 1} />
      <main>
        <Hero project={project} number={index + 1} />
        <Cover project={project} number={index + 1} />
        <div className="case-body case-edge">
          <ContentsRail blocks={blocks} current={current} reached={reached} onGo={goTo} />
          <article data-line="article">
            <ContentsList blocks={blocks} current={current} onGo={goTo} />
            <Article blocks={blocks} project={pad(index + 1)} />
          </article>
        </div>
        <MoreWork previous={neighbour(index - 1)} next={neighbour(index + 1)} />
        <footer className="case-footer case-edge">
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
          <Link to={`/#${project.slug}`}>See {project.cover.text} on the line</Link>
          <Link to="/#interfaces">All case studies</Link>
        </footer>
      </main>
      <CaseLine page={page} onReach={setReached} />
    </div>
  );
}
