// The home page: a guided career story, laid out like an exhibition plate.
// The 3D blocks sit centre stage in front of a huge chapter number; a hairline
// label points at the block that matters; the words run along the bottom.

import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Link, useNavigate } from "react-router-dom";
import { chapters, opening as openingLine, warmthForProject } from "../data/story";
import { projects, site } from "../data/content";
import { useTheme } from "../theme";
import { EASE, prefersReducedMotion } from "../lib/motion";
import { ErrorBoundary } from "../components/ui/ErrorBoundary";
import { ChapterDetail, ChapterHeadline, WorkList } from "../components/career/CoverText";
import { ProjectHero } from "../components/career/ProjectHero";
import { StageGlow } from "../components/career/StageGlow";
import { Numeral } from "../components/career/Numeral";
import { StoryNav } from "../components/career/StoryNav";
import { IndexSheet } from "../components/career/IndexSheet";
import { useStoryNavigation } from "../components/career/useStoryNavigation";

const Scene = lazy(() => import("../components/career/Scene"));

const DWELL = 8; // seconds per chapter while playing
const LAST = chapters.length - 1;

// The opening (blocks assembling into the initials) plays once per visit, on
// the way in to the start of the story, and never with reduced motion.
const OPENING_MS = 3600;
// If the 3D stage can't appear (slow network, no WebGL), don't hold visitors.
const OPENING_FALLBACK_MS = 7000;
function shouldPlayOpening() {
  if (prefersReducedMotion || window.location.hash.length > 1) return false;
  try {
    return !sessionStorage.getItem("ub-opening");
  } catch {
    return true;
  }
}

function chapterFromHash() {
  const id = window.location.hash.replace(/^#/, "");
  const i = chapters.findIndex((c) => c.id === id);
  return i >= 0 ? i : 0;
}

export function Story() {
  const { theme, setTheme } = useTheme();
  const [index, setIndex] = useState(chapterFromHash);
  const [playing, setPlaying] = useState(false);
  const [indexOpen, setIndexOpen] = useState(false);
  // Work chapter: the tower lit by the pointer or the title list.
  const [workHover, setWorkHover] = useState<number | null>(null);
  // A case study is opening: which project, and whether its tower is on stage.
  const [leaving, setLeaving] = useState<{ slug: string; index: number; tower: boolean } | null>(null);
  const navigate = useNavigate();
  const [opening, setOpening] = useState(shouldPlayOpening);
  // The opening's clock starts when the 3D stage is ready, not on page load,
  // so the initials are actually on screen for their moment.
  const [sceneReady, setSceneReady] = useState(false);
  // Finale: the visitor has put the last piece into the cube.
  const [placed, setPlaced] = useState(false);
  useEffect(() => setPlaced(false), [index]);

  useEffect(() => {
    if (!opening) return;
    try {
      sessionStorage.setItem("ub-opening", "1");
    } catch {
      /* storage unavailable */
    }
    const t = window.setTimeout(() => setOpening(false), sceneReady ? OPENING_MS : OPENING_FALLBACK_MS);
    return () => window.clearTimeout(t);
  }, [opening, sceneReady]);
  const endOpening = useCallback(() => setOpening(false), []);
  const chapter = chapters[index];
  const isWork = chapter.kind === "work";
  // The time of day: blue hour at the first chapter, first light at the last.
  const warmth = index / LAST;
  const bloom = chapter.formation === "cube";

  useEffect(() => setWorkHover(null), [index]);

  // Opening a case study: the camera dives into the tower (in the work
  // chapter), a panel slides up carrying the project's title, and the project
  // page takes over with that title in exactly the same place.
  const openProject = useCallback(
    (slug: string) => {
      const i = projects.findIndex((p) => p.slug === slug);
      if (i < 0 || leaving) return;
      setPlaying(false);
      setIndexOpen(false);
      const to = `/work/${slug}`;
      if (prefersReducedMotion) {
        navigate(to, { state: { fromStory: true } });
        return;
      }
      setLeaving({ slug, index: i, tower: chapters[index].kind === "work" });
      // Hand over once the panel is up and the title has landed.
      window.setTimeout(() => navigate(to, { state: { fromStory: true } }), chapters[index].kind === "work" ? 1700 : 1350);
    },
    [leaving, navigate, index]
  );

  const go = useCallback((i: number) => setIndex(Math.max(0, Math.min(LAST, i))), []);
  const next = useCallback(() => setIndex((i) => Math.min(LAST, i + 1)), []);
  const prev = useCallback(() => setIndex((i) => Math.max(0, i - 1)), []);
  // Any manual step takes over from autoplay.
  const manual = (fn: () => void) => () => {
    setPlaying(false);
    fn();
  };

  // During the opening, any step (scroll, swipe, key) just ends it.
  const step = (fn: () => void) => (opening ? endOpening : manual(fn));
  useStoryNavigation({
    next: step(next),
    prev: step(prev),
    first: step(() => go(0)),
    last: step(() => go(LAST)),
    paused: indexOpen || !!leaving,
  });

  // Autoplay: hold each chapter, then move on; stop at the end.
  useEffect(() => {
    if (!playing) return;
    if (index === LAST) {
      setPlaying(false);
      return;
    }
    const t = window.setTimeout(next, DWELL * 1000);
    return () => window.clearTimeout(t);
  }, [playing, index, next]);

  // Keep the chapter in the URL so it can be shared and so case studies can
  // link back to the step they belong to.
  useEffect(() => {
    const hash = index === 0 ? "" : `#${chapters[index].id}`;
    if (window.location.hash !== hash) {
      window.history.replaceState(window.history.state, "", `${window.location.pathname}${window.location.search}${hash}`);
    }
  }, [index]);

  useEffect(() => {
    const onHash = () => setIndex(chapterFromHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // The story owns the whole viewport: no page scroll underneath it.
  useEffect(() => {
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    document.title = `${site.name} — ${site.role}`;
    return () => {
      html.style.overflow = prevOverflow;
    };
  }, []);

  const closeIndex = useCallback(() => setIndexOpen(false), []);

  // While the index is open, the story behind it is out of reach for
  // keyboard and screen-reader users.
  const stage = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    if (indexOpen) el.setAttribute("inert", "");
    else el.removeAttribute("inert");
  }, [indexOpen]);

  const contactNow = () => {
    setPlaying(false);
    go(LAST);
  };

  // The page around the stage fades out for the opening and back in after.
  const hidden = (on: boolean) =>
    ({
      opacity: on ? 0 : 1,
      transition: "opacity 1.2s cubic-bezier(0.16, 1, 0.3, 1)",
      pointerEvents: on ? "none" : undefined,
    }) as const;

  const fadeIn = (delay: number) => ({
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 1.2, ease: EASE, delay },
  });

  return (
    <div
      className="grain fixed inset-0 overflow-hidden bg-ink text-paper"
      onPointerDown={opening ? endOpening : undefined}
    >
      <Link
        to="/classic"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-paper focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to the long-form portfolio
      </Link>

      <div ref={stage} data-bloom={bloom}>
        <StageGlow warmth={warmth} bloom={bloom} />

        {/* The chapter number, behind the blocks. */}
        <div style={hidden(opening)}>
          <motion.div {...fadeIn(0.4)}>
            <Numeral index={index} />
          </motion.div>
        </div>

        {/* The 3D stage. If WebGL is unavailable the story still reads in full. */}
        <motion.div className="absolute inset-0" {...fadeIn(0.2)}>
          <ErrorBoundary>
            <Suspense fallback={null}>
              <Scene
                formation={opening ? "initials" : chapter.formation}
                theme={theme}
                warmth={opening ? 0 : warmth}
                annotation={opening || placed ? undefined : chapter.annotation}
                piecePlaced={placed}
                onPiecePlaced={() => setPlaced(true)}
                onReady={() => setSceneReady(true)}
                onAction={() => (window.location.href = `mailto:${site.email}`)}
                activeGroup={isWork ? workHover : null}
                onGroupHover={setWorkHover}
                onGroupSelect={(i) => openProject(projects[i].slug)}
                focusGroup={leaving?.tower ? leaving.index : null}
                groupLabels={projects.map((p) => p.cover.text)}
              />
            </Suspense>
          </ErrorBoundary>
        </motion.div>

        {/* Everything around the stage waits out the opening. */}
        <div style={hidden(opening)} aria-hidden={opening || undefined}>
        {/* Crop marks in the four corners frame the plate. */}
        <div aria-hidden className="pointer-events-none absolute inset-3 z-10 md:inset-5">
          <span className="crop crop-tl" />
          <span className="crop crop-tr" />
          <span className="crop crop-bl" />
          <span className="crop crop-br" />
        </div>

        {/* Top edge: name, availability, and three text controls. */}
        <motion.header className="absolute inset-x-0 top-0 z-20" {...fadeIn(0)}>
          <div className="story-edge grid grid-cols-[1fr_auto] items-start pt-7 md:pt-9 lg:grid-cols-3">
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                go(0);
              }}
              className="justify-self-start text-left"
              aria-label={`${site.name}, back to the start of the story`}
            >
              <span className="block font-display text-[15px] font-medium leading-tight tracking-tight">{site.name}</span>
              <span className="hidden text-[11px] uppercase tracking-[0.2em] text-muted sm:block">{site.role}</span>
            </button>

            {site.available && (
              <p className="hidden items-center justify-self-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-muted lg:flex">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                </span>
                Available for work
              </p>
            )}

            <div className="flex items-center gap-5 justify-self-end text-[13px] md:gap-7">
              <button
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setIndexOpen(true);
                }}
                className="link-line text-paper"
              >
                Index<sup className="ml-0.5 text-[9px] text-muted">{String(chapters.length).padStart(2, "0")}</sup>
              </button>
              <div role="group" aria-label="Theme" className="hidden items-center gap-1.5 sm:flex">
                {(["dark", "light"] as const).map((t, i) => (
                  <span key={t} className="flex items-center gap-1.5">
                    {i > 0 && <span aria-hidden className="text-line-strong">/</span>}
                    <button
                      type="button"
                      onClick={() => setTheme(t)}
                      aria-pressed={theme === t}
                      className={`link-line capitalize ${theme === t ? "is-active text-paper" : "text-muted hover:text-paper"}`}
                    >
                      {t}
                    </button>
                  </span>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
                className="link-line capitalize text-paper sm:hidden"
              >
                {theme === "dark" ? "Light" : "Dark"}
              </button>
              <button type="button" onClick={contactNow} className="link-line text-paper">
                Contact
              </button>
            </div>
          </div>
        </motion.header>

        {/* Side edges: how to move, set vertically. */}
        <motion.p
          {...fadeIn(0.8)}
          aria-hidden
          className="story-side story-side-left hidden text-[10px] font-medium uppercase tracking-[0.24em] text-muted lg:block"
        >
          Scroll or use ← → to move
        </motion.p>
        <motion.p
          {...fadeIn(0.8)}
          aria-hidden
          className="story-side story-side-right hidden text-[10px] font-medium uppercase tracking-[0.24em] text-muted lg:block"
        >
          Drag to turn
        </motion.p>

        {/* Bottom edge: the words, then the chapter ruler. */}
        <section aria-label="Chapter" className="story-band absolute inset-x-0 bottom-0 z-10">
          <div className="story-edge pb-6 md:pb-8">
            <p className="sr-only" aria-live="polite" aria-atomic="true">
              Chapter {index + 1} of {chapters.length}: {chapter.label}, {chapter.period}.
            </p>
            <div className="grid grid-cols-1 gap-y-4 lg:grid-cols-12 lg:items-end lg:gap-x-10">
              <div className="lg:col-span-6">
                <AnimatePresence mode="wait" initial={!prefersReducedMotion}>
                  <ChapterHeadline
                    key={chapter.id}
                    chapter={chapter}
                    index={index}
                    count={isWork ? projects.length : undefined}
                    subtitle={
                      isWork
                        ? workHover !== null
                          ? { key: projects[workHover].slug, text: projects[workHover].description }
                          : { key: "intro", text: chapter.body }
                        : undefined
                    }
                  />
                </AnimatePresence>
              </div>
              <div className="lg:col-span-5 lg:col-start-8">
                <AnimatePresence mode="wait" initial={!prefersReducedMotion}>
                  {isWork ? (
                    <WorkList
                      key={chapter.id}
                      active={workHover}
                      onHover={setWorkHover}
                      onOpen={(i) => openProject(projects[i].slug)}
                    />
                  ) : (
                    <ChapterDetail
                      key={chapter.id}
                      chapter={chapter}
                      isLast={index === LAST}
                      placed={placed}
                      onOpenProject={openProject}
                    />
                  )}
                </AnimatePresence>
              </div>
            </div>

            <motion.div className="mt-5 lg:mt-9" {...fadeIn(0.3)}>
              <StoryNav
                chapters={chapters}
                index={index}
                onSelect={(i) => {
                  setPlaying(false);
                  go(i);
                }}
                onPrev={manual(prev)}
                onNext={manual(next)}
                onRestart={manual(() => go(0))}
                playing={playing}
                onTogglePlay={() => {
                  if (!playing && index === LAST) go(0);
                  setPlaying((p) => !p);
                }}
                dwell={DWELL}
              />
            </motion.div>
          </div>
        </section>
        </div>

        {/* The opening: the initials assemble, one line, then the story. */}
        <AnimatePresence>
          {opening && (
            <motion.div
              key="opening"
              className="absolute inset-x-0 bottom-[14%] z-20 flex flex-col items-center gap-6 px-6 text-center md:bottom-[18%]"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 1, ease: EASE, delay: 0.9 } }}
              exit={{ opacity: 0, transition: { duration: 0.5, ease: EASE } }}
            >
              <p className="font-display text-[clamp(1.4rem,2.8vw,2.4rem)] font-medium tracking-tight text-paper">
                {openingLine.split("*").map((part, i) =>
                  i % 2 ? (
                    <em key={i} className="font-serif font-normal italic tracking-normal text-accent">
                      {part}
                    </em>
                  ) : (
                    <span key={i}>{part}</span>
                  )
                )}
              </p>
              <button type="button" onClick={endOpening} className="link-line text-[11px] font-medium uppercase tracking-[0.22em] text-muted hover:text-paper">
                Skip intro
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {indexOpen && (
          <IndexSheet
            chapters={chapters}
            index={index}
            onSelect={(i) => {
              go(i);
              setIndexOpen(false);
            }}
            onClose={closeIndex}
            onOpenProject={openProject}
          />
        )}
      </AnimatePresence>

      {/* Opening a case study: a panel slides up over the story carrying the
          project's title, in the same place the project page will show it. */}
      <AnimatePresence>
        {leaving && (
          <motion.div
            key="wipe"
            aria-live="polite"
            className="grain fixed inset-0 z-[60] overflow-hidden bg-ink"
            initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            transition={{ duration: 0.75, ease: EASE, delay: leaving.tower ? 0.45 : 0.05 }}
          >
            <StageGlow warmth={warmthForProject(projects[leaving.index].slug)} />
            <span className="sr-only">Opening case study: {projects[leaving.index].title}</span>
            <ProjectHero project={projects[leaving.index]} index={leaving.index} delay={leaving.tower ? 0.6 : 0.25} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
