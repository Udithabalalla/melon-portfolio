// A case study, in the same language as the story: crop marks, text
// controls, the outlined number. A contents rail lets visitors move through
// the project's sections; previous / next move between projects.

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { Link, Navigate, useLocation, useParams } from "react-router-dom";
import { projects, site } from "../data/content";
import { chapterForProject, warmthForProject } from "../data/story";
import { useTheme } from "../theme";
import { EASE, prefersReducedMotion } from "../lib/motion";
import { useSmoothScroll } from "../hooks/useSmoothScroll";
import { ProjectHero } from "../components/career/ProjectHero";
import { StageGlow } from "../components/career/StageGlow";

const pad = (n: number) => String(n).padStart(2, "0");
const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

type Block = { id: string; label: string; kind: "lead" | "part" | "section"; body: string; image?: string; imageAlt?: string };

export function ProjectPage() {
  useSmoothScroll();
  const { slug } = useParams<{ slug: string }>();
  const location = useLocation();
  const { theme, setTheme } = useTheme();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  // Arriving from the story, its panel already showed the title: no second intro.
  const fromStory = !!(location.state as { fromStory?: boolean } | null)?.fromStory;

  // Every block of the case study, in reading order, for the page and its contents rail.
  const blocks = useMemo<Block[]>(() => {
    if (!project) return [];
    return [
      { id: "overview", label: "Overview", kind: "lead", body: project.overview },
      { id: "challenge", label: "Challenge", kind: "part", body: project.challenge },
      { id: "approach", label: "Approach", kind: "part", body: project.approach },
      { id: "results", label: "Results", kind: "part", body: project.results },
      ...project.sections.map((s) => ({
        id: slugify(s.heading),
        label: s.heading,
        kind: "section" as const,
        body: s.body,
        image: s.image,
        imageAlt: s.imageAlt,
      })),
    ];
  }, [project]);

  // Each project starts at the top, including when moving between projects.
  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number, o?: object) => void } }).__lenis;
    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
    if (project) document.title = `${project.title} — ${site.name}`;
  }, [slug, project]);

  // Which block is being read, for the contents rail.
  const [current, setCurrent] = useState("overview");
  useEffect(() => {
    const els = blocks.map((b) => document.getElementById(b.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setCurrent(visible[0].target.id);
      },
      { rootMargin: "-35% 0px -60% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [blocks]);

  const goTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: HTMLElement, o?: object) => void } }).__lenis;
    if (lenis) {
      lenis.scrollTo(el, {
        offset: -110,
        duration: 1.2,
        // If anything above changed height on the way, settle onto the target.
        onComplete: () => {
          if (Math.abs(el.getBoundingClientRect().top - 110) > 24) lenis.scrollTo(el, { offset: -110, duration: 0.5 });
        },
      });
    } else el.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
    history.replaceState(history.state, "", `#${id}`);
  };

  const heroRef = useRef<HTMLDivElement>(null);

  if (!project) return <Navigate to="/#work" replace />;

  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const chapter = chapterForProject(project.slug);
  const meta = [
    { label: "Client", value: project.client },
    { label: "Role", value: project.role },
    { label: "Timeline", value: project.timeline },
    { label: "Tools", value: project.tools.join(", ") },
  ];
  const sectionNumber = (b: Block) => blocks.filter((x) => x.kind === "section").indexOf(b) + 1;

  // Content below the title comes into focus after it.
  const reveal = (delay = 0) => ({
    initial: { opacity: 0, y: 24, filter: "blur(8px)" },
    whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
    viewport: { once: true, margin: "0px 0px -10% 0px" },
    transition: { duration: 0.9, ease: EASE, delay },
  });

  return (
    <div className="grain relative min-h-screen bg-ink text-paper">
      {/* Corners and the top edge stay put while the page scrolls. */}
      <div aria-hidden className="pointer-events-none fixed inset-3 z-30 md:inset-5">
        <span className="crop crop-tl" />
        <span className="crop crop-tr" />
        <span className="crop crop-bl" />
        <span className="crop crop-br" />
      </div>

      <motion.header
        className="project-topbar fixed inset-x-0 top-0 z-40"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: EASE, delay: fromStory ? 0.1 : 0 }}
      >
        <div className="story-edge grid grid-cols-[1fr_auto] items-start pb-4 pt-7 md:pt-9 lg:grid-cols-3">
          <Link to="/" className="justify-self-start">
            <span className="block font-display text-[15px] font-medium leading-tight tracking-tight">{site.name}</span>
            <span className="hidden text-[11px] uppercase tracking-[0.2em] text-muted sm:block">{site.role}</span>
          </Link>
          <p className="hidden justify-self-center text-[11px] font-medium uppercase tracking-[0.2em] text-muted lg:block">
            Case study <span className="text-paper">{pad(index + 1)}</span> / {pad(projects.length)}
          </p>
          <div className="flex items-center gap-5 justify-self-end text-[13px] md:gap-7">
            <Link to="/#work" className="group inline-flex items-baseline gap-2 text-paper">
              <span aria-hidden className="transition-transform duration-500 ease-expo group-hover:-translate-x-1">
                ←
              </span>
              <span className="link-line">
                <span className="sm:hidden">Work</span>
                <span className="hidden sm:inline">Selected work</span>
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              className="link-line capitalize text-muted hover:text-paper"
            >
              {theme === "dark" ? "Light" : "Dark"}
            </button>
          </div>
        </div>
      </motion.header>

      <main>
        {/* Hero: the same title the story's panel showed, then the facts. */}
        <section ref={heroRef} className="relative isolate flex min-h-[72svh] flex-col overflow-hidden md:min-h-[92svh]">
          {/* The light of the chapter this project belongs to, laid out exactly
              like the panel that opened it, so the hand-over doesn't jump. It
              sits behind everything in the hero (isolate + -z-10), so it can
              only brighten what is under the text, never wash over it. */}
          <StageGlow warmth={warmthForProject(project.slug)} className="absolute inset-x-0 top-0 -z-10 h-[100svh]" />
          <ProjectHero key={project.slug} project={project} index={index} animate={!fromStory} delay={0.1} />
          <motion.dl
            className="story-edge mt-auto grid grid-cols-2 gap-x-6 gap-y-6 pb-10 pt-16 md:grid-cols-4 md:pb-14"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: fromStory ? 0.2 : 0.7 }}
          >
            {meta.map((m) => (
              <div key={m.label} className="border-t border-line pt-3">
                <dt className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">{m.label}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-body">{m.value}</dd>
              </div>
            ))}
          </motion.dl>
        </section>

        {/* Cover, as a plate with a caption. */}
        <motion.figure className="story-edge" {...reveal()}>
          <div
            className="relative aspect-[16/10] w-full overflow-hidden border border-line md:aspect-[21/9]"
            style={{
              // No image yet: a plate with copper light falling onto it, the
              // light's position stepping across the series.
              background: project.coverImage ? undefined : `radial-gradient(90% 120% at ${18 + index * 13}% 0%, var(--cover-glow), transparent 62%), linear-gradient(180deg, rgb(var(--surface)), rgb(var(--bg)))`,
            }}
          >
            {project.coverImage ? (
              <img src={project.coverImage} alt={project.cover.text} className="h-full w-full object-cover object-top" />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <span className="font-display text-[clamp(2rem,6vw,5rem)] font-medium tracking-tight text-paper">{project.cover.text}</span>
              </div>
            )}
          </div>
          <figcaption className="mt-3 flex justify-between text-[11px] uppercase tracking-[0.2em] text-muted">
            <span>Fig. {pad(index + 1)}.0 — {project.cover.text}</span>
            <span>{project.year}</span>
          </figcaption>
        </motion.figure>

        {/* The case study, with its contents rail. */}
        <div className="story-edge mt-24 grid gap-x-10 md:mt-32 lg:grid-cols-12">
          <aside className="hidden lg:col-span-3 lg:block">
            <nav aria-label="Contents" className="sticky top-32">
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">Contents</p>
              <ol className="mt-4 border-l border-line">
                {blocks.map((b) => {
                  const active = current === b.id;
                  return (
                    <li key={b.id}>
                      <a
                        href={`#${b.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          goTo(b.id);
                        }}
                        aria-current={active ? "location" : undefined}
                        className={`relative -ml-px flex gap-3 border-l py-1.5 pl-4 text-[11px] uppercase leading-snug tracking-[0.14em] transition-colors duration-300 ${
                          active ? "border-accent text-paper" : "border-transparent text-muted hover:text-paper"
                        }`}
                      >
                        <span className={`w-5 shrink-0 font-display tracking-normal ${active ? "text-accent" : ""}`}>
                          {b.kind === "section" ? pad(sectionNumber(b)) : "—"}
                        </span>
                        <span className="line-clamp-2">{b.label}</span>
                      </a>
                    </li>
                  );
                })}
              </ol>
            </nav>
          </aside>

          <article className="lg:col-span-8 lg:col-start-5">
            {/* Small screens: the contents as a list you can open. */}
            <details className="group mb-14 border-y border-line py-3 lg:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between text-[11px] font-medium uppercase tracking-[0.2em] text-paper">
                Contents
                <span aria-hidden className="text-muted transition-transform group-open:rotate-45">+</span>
              </summary>
              <ol className="mt-3 space-y-2">
                {blocks.map((b) => (
                  <li key={b.id}>
                    <a
                      href={`#${b.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        goTo(b.id);
                      }}
                      className="flex gap-3 text-[11px] uppercase tracking-[0.14em] text-muted hover:text-paper"
                    >
                      <span className="w-5 shrink-0 font-display tracking-normal">{b.kind === "section" ? pad(sectionNumber(b)) : "—"}</span>
                      {b.label}
                    </a>
                  </li>
                ))}
              </ol>
            </details>

            {blocks.map((b) =>
              b.kind === "lead" ? (
                <motion.section key={b.id} id={b.id} className="scroll-mt-32" {...reveal()}>
                  <h2 className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">{b.label}</h2>
                  <p className="mt-5 text-balance font-display text-[clamp(1.4rem,2.4vw,2.1rem)] font-light leading-[1.35] tracking-tight text-paper">
                    {b.body}
                  </p>
                </motion.section>
              ) : b.kind === "part" ? (
                <motion.section key={b.id} id={b.id} className="mt-16 scroll-mt-32 border-t border-line pt-8 md:mt-20" {...reveal()}>
                  <h2 className="font-display text-xl font-medium tracking-tight text-paper md:text-2xl">{b.label}</h2>
                  <p className="mt-4 max-w-[68ch] text-[17px] leading-relaxed text-body">{b.body}</p>
                </motion.section>
              ) : (
                <motion.section key={b.id} id={b.id} className="mt-20 scroll-mt-32 md:mt-28" {...reveal()}>
                  <h2 className="flex items-baseline gap-4 border-t border-line pt-6 text-[12px] font-medium uppercase leading-snug tracking-[0.2em] text-paper">
                    <span className="shrink-0 font-display text-[13px] tracking-normal text-accent">§ {pad(sectionNumber(b))}</span>
                    <span>{b.label}</span>
                  </h2>
                  <p className="mt-5 max-w-[68ch] text-[17px] leading-relaxed text-body">{b.body}</p>
                  {b.image && (
                    <figure className="mt-8">
                      {/* Loaded up front so jumping through the contents lands where it should. */}
                      <img src={b.image} alt={b.imageAlt ?? b.label} className="w-full border border-line" />
                      {b.imageAlt && (
                        <figcaption className="mt-3 text-[11px] uppercase leading-relaxed tracking-[0.16em] text-muted">
                          Fig. {pad(index + 1)}.{sectionNumber(b)} — {b.imageAlt}
                        </figcaption>
                      )}
                    </figure>
                  )}
                </motion.section>
              )
            )}
          </article>
        </div>

        {/* Between projects. */}
        <nav aria-label="More case studies" className="story-edge mt-32 md:mt-44">
          <div className="grid border-t border-line md:grid-cols-2">
            {[
              { p: prev, i: (index - 1 + projects.length) % projects.length, dir: "Previous", arrow: "←" },
              { p: next, i: (index + 1) % projects.length, dir: "Next", arrow: "→" },
            ].map(({ p, i, dir, arrow }, k) => (
              <Link
                key={dir}
                to={`/work/${p.slug}`}
                className={`group flex flex-col gap-3 border-b border-line py-8 md:py-12 ${
                  k === 1 ? "md:items-end md:border-l md:pl-10 md:text-right" : "md:pr-10"
                }`}
              >
                <span className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
                  {k === 0 && <span aria-hidden>{arrow}</span>}
                  {dir} · {pad(i + 1)}
                  {k === 1 && <span aria-hidden>{arrow}</span>}
                </span>
                <span className="max-w-[24ch] font-display text-[clamp(1.4rem,2.6vw,2.2rem)] font-medium leading-tight tracking-tight text-paper transition-colors duration-300 group-hover:text-accent">
                  {p.title}
                </span>
              </Link>
            ))}
          </div>
        </nav>

        <footer className="story-edge flex flex-col gap-3 py-10 text-[11px] uppercase tracking-[0.2em] text-muted md:flex-row md:items-center md:justify-between">
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
          <span className="flex flex-wrap gap-x-6 gap-y-2">
            {chapter && (
              <Link to={`/#${chapter.id}`} className="link-line hover:text-paper">
                In the story: {chapter.label}
              </Link>
            )}
            <Link to="/#work" className="link-line hover:text-paper">
              All case studies
            </Link>
          </span>
        </footer>
      </main>
    </div>
  );
}
