// The home page: one hand-drawn line, followed from its first words to its last.
// Scrolling moves the camera along it, sideways through some scenes and down
// through others, and the drawing builds up around it.

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { site } from "../data/content";
import { prefersReducedMotion } from "../lib/motion";
import { StoryBar, StoryHeader } from "./Chrome";
import { createEngine, type Bookmark, type Engine, type Place } from "./engine";
import { sceneColours } from "./colours";
import { StoryContext } from "./context";
import { Scribble } from "./Scribble";
import { endLoading } from "./loading";
import type { Scene, SceneId } from "./types";
import { buildStrands } from "./strands";
import { useRewind } from "./useRewind";
import { buildWorld, partsOf, type World } from "./world";
import "./story.css";

const SAVED = "ub-line-at";
type Saved = Bookmark & { hash: string };

/** Whether this page has been open since the browser last loaded the site. */
let visited = false;

/** Where to pick the story up, when the visitor comes back to it or reloads. */
function readSaved(hash: string): Bookmark | undefined {
  const load = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
  if (!visited && load?.type === "navigate") return;
  try {
    const saved = JSON.parse(sessionStorage.getItem(SAVED) ?? "null") as Saved | null;
    // Reloading at the start plays the opening again.
    if (!visited && saved?.atStart) return;
    // A different link in the address asks for its own place.
    if (saved?.hash === hash && Number.isFinite(saved.at) && Number.isFinite(saved.drawn)) return saved;
  } catch {
    /* storage unavailable */
  }
}

export function StoryStage({ scenes }: { scenes: Scene[] }) {
  const stage = useRef<HTMLDivElement>(null);
  const spacer = useRef<HTMLDivElement>(null);
  const threadWorld = useRef<HTMLDivElement>(null);
  const artWorld = useRef<HTMLDivElement>(null);
  const copyWorld = useRef<HTMLDivElement>(null);
  const pen = useRef<HTMLDivElement>(null);
  const paper = useRef<SVGSVGElement>(null);
  const timeline = useRef<HTMLElement>(null);
  const compass = useRef<HTMLDivElement>(null);
  const engine = useRef<Engine | null>(null);

  const [chapter, setChapter] = useState<SceneId>(scenes[0].id);
  const [beat, setBeat] = useState(scenes[0].beats[0].id);
  const [at, setAt] = useState<Place>("start");
  const [menuOpen, setMenuOpen] = useState(false);
  const [rewind, toggleRewind] = useRewind();
  const { hash } = useLocation();
  const navigation = useNavigationType();
  const [arrival] = useState(() => ({ hash, resume: navigation === "POP" ? readSaved(hash) : undefined }));
  // The address as it stands. goTo changes it without telling the router.
  const address = useRef(hash);

  const world = useMemo<World>(() => buildWorld(scenes), [scenes]);
  const strands = useMemo(() => buildStrands(world), [world]);
  const colours = useMemo(() => sceneColours(scenes.map((s) => s.id)), [scenes]);

  useEffect(() => {
    document.title = `${site.name} — ${site.role}`;
    visited = true;
    const opens = !arrival.resume && !arrival.hash;
    const e = createEngine(
      {
        stage: stage.current!,
        spacer: spacer.current!,
        worlds: [threadWorld.current!, artWorld.current!, copyWorld.current!],
        copy: copyWorld.current!,
        pen: pen.current!,
        pulses: Array.from(threadWorld.current!.querySelectorAll<HTMLElement>(".pulse")),
        timeline: timeline.current!,
        compass: compass.current!,
      },
      {
        world,
        strands,
        reduced: prefersReducedMotion,
        resume: arrival.resume,
        anchor: arrival.resume ? undefined : arrival.hash.slice(1) || undefined,
        begin: endLoading(opens ? stage.current!.querySelector<HTMLElement>("[data-name]") : null),
        onChapter: setChapter,
        onBeat: setBeat,
        onPlace: setAt,
      }
    );
    engine.current = e;
    return () => {
      e.destroy();
      engine.current = null;
    };
  }, [world, strands, arrival]);

  useEffect(() => engine.current?.setRewind(rewind), [rewind, world, strands, arrival]);

  // Leaves a bookmark for the way back. A layout effect, because it has to
  // happen before the next page scrolls to its own top.
  useLayoutEffect(() => {
    const save = () => {
      if (!engine.current) return;
      try {
        sessionStorage.setItem(SAVED, JSON.stringify({ ...engine.current.bookmark(), hash: address.current } satisfies Saved));
      } catch {
        /* storage unavailable */
      }
    };
    window.addEventListener("pagehide", save);
    return () => {
      save();
      window.removeEventListener("pagehide", save);
    };
  }, []);

  // Links elsewhere on the page (/#contact) once it is already open.
  useEffect(() => {
    if (hash && hash !== address.current) engine.current?.goTo(hash.slice(1));
    address.current = hash;
  }, [hash]);

  const goTo = useCallback((id: string) => {
    engine.current?.goTo(id);
    // Keyboards and screen readers go along, so the next Tab continues from there.
    stage.current?.querySelector<HTMLElement>(`[data-beat="${id}"], [data-project="${id}"]`)?.focus({ preventScroll: true });
    // Keep the address shareable without adding a step to the back button.
    address.current = id === "hero" ? "" : `#${id}`;
    history.replaceState(history.state, "", `/${address.current}`);
  }, []);

  // While the menu covers the story, the story waits, and Tab stays in the menu.
  useEffect(() => {
    engine.current?.hold(menuOpen);
    stage.current?.querySelectorAll<HTMLElement>("main, .story-bar, .scribble-button").forEach((n) => (n.inert = menuOpen));
    if (!menuOpen) return;
    // A wider window has no use for the menu.
    const close = () => stage.current?.classList.contains("is-compact") || setMenuOpen(false);
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, [menuOpen]);

  // Drawn once: moving along the line only changes the header and the bar.
  const story = useMemo(
    () => (
        <main id="story">
          <div aria-hidden className="art-window">
            <div ref={threadWorld} className="world">
              {world.scenes.map(({ scene, ox, oy }, i) => (
                <svg key={scene.id} data-scene={scene.id} className="scene-art" viewBox={`0 0 ${scene.width} ${scene.height}`} style={place(ox, oy, scene.width, scene.height)}>
                  {strands.map((s, n) => s.scene === i && <path key={n} data-strand d={s.d} className="thread" strokeOpacity={s.o} style={{ "--w": s.w } as CSSProperties} />)}
                  <linearGradient id={`warming-${scene.id}`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={scene.axis === "x" ? scene.width : 0} y2={scene.axis === "y" ? scene.height : 0}>
                    <stop offset="0" style={{ stopColor: "rgb(var(--from))" }} />
                    <stop offset="1" style={{ stopColor: "rgb(var(--to))" }} />
                  </linearGradient>
                  {partsOf(scene).map((d, n) => (
                    <path key={`line-${n}`} data-thread={scene.id} d={d} className="thread thread-main" style={{ "--w": scene.weight, stroke: `url(#warming-${scene.id})` } as CSSProperties} />
                  ))}
                </svg>
              ))}
              <div className="pulse" />
              <div className="pulse" />
              <div ref={pen} className="pen" />
            </div>
            <div ref={artWorld} className="world">
              {world.scenes.map(({ scene, ox, oy }) => (
                <svg key={scene.id} data-scene={scene.id} data-art={scene.id} className="scene-art" viewBox={`0 0 ${scene.width} ${scene.height}`} style={place(ox, oy, scene.width, scene.height)}>
                  <scene.Art />
                </svg>
              ))}
              {/* What the visitor scribbles on the opening screen: the knot, its thread, and the pen. */}
              <svg ref={paper} data-scene={world.scenes[0].scene.id} className="scene-art scribble-paper" viewBox={`0 0 ${world.scenes[0].scene.width} ${world.scenes[0].scene.height}`} style={place(0, 0, world.scenes[0].scene.width, world.scenes[0].scene.height)}>
                <path className="ink" />
                <path className="ink" />
                <circle r={7} className="tint-violet" opacity={0} />
              </svg>
            </div>
          </div>

          <div ref={copyWorld} className="world world-copy">
            {world.scenes.map(({ scene, ox, oy }) => (
              <section key={scene.id} data-scene={scene.id} aria-label={scene.id} className="scene-copy" style={place(ox, oy)}>
                {scene.beats.map((b) => (
                  <div key={b.id} data-beat={b.id} data-voice={b.voice || undefined} tabIndex={-1} className="beat" style={{ "--x": b.x, "--y": b.y, "--bw": b.w } as CSSProperties}>
                    {b.content}
                  </div>
                ))}
              </section>
            ))}
          </div>
        </main>
    ),
    [world, strands]
  );

  return (
    <StoryContext.Provider value={goTo}>
      <style>{colours}</style>
      <div ref={stage} className="story-stage" data-at={at}>
        <StoryHeader chapter={chapter} beat={beat} landing={at === "start"} rewind={rewind} onRewind={toggleRewind} open={menuOpen} onOpen={setMenuOpen} onGo={goTo} />
        {story}
        <Scribble stage={stage} paper={paper} engine={engine} at={at} />
        <StoryBar chapter={chapter} place={at} onGo={goTo} timelineRef={timeline} compassRef={compass} onStep={() => (at === "end" ? goTo("hero") : engine.current?.step(1))} />
      </div>
      <div ref={spacer} aria-hidden />
    </StoryContext.Provider>
  );
}

const u = (n: number) => `calc(var(--k) * ${n.toFixed(2)}px)`;
const place = (x: number, y: number, w?: number, h?: number) => ({
  left: u(x),
  top: u(y),
  ...(w && h ? { width: u(w), height: u(h) } : {}),
});
