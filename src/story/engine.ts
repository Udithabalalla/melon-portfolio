// Turns scrolling into drawing. One loop reads the scroll position, moves the
// camera along the line, and draws whatever the line has reached. Anything
// drawn stays drawn, including when the visitor scrolls back.
//
// It writes straight to the DOM: React renders the scenes once and is only
// told when the chapter changes.

import Lenis from "lenis";
import type { Theme } from "../theme";
import { colourAt, tones } from "./colours";
import { buildPace, type Pace } from "./pace";
import type { Strand } from "./strands";
import { flatten } from "./path";
import { bend, KNOT, type XY } from "./untangle";
import { buildCamera, nearest, read, STEP, VIEW_H, type Camera, type World } from "./world";
import type { SceneId } from "./types";

export type EngineElements = {
  stage: HTMLElement;
  spacer: HTMLElement;
  /** Everything that moves with the camera. */
  worlds: HTMLElement[];
  copy: HTMLElement;
  pen: HTMLElement;
  pulses: HTMLElement[];
  /** The marker, the drawn part of the timeline, and the direction arrow. */
  timeline: HTMLElement;
  compass: HTMLElement;
};

/** At the opening, somewhere along the line, or at its end. */
export type Place = "start" | "along" | "end";

/** How far a visitor had come: where they were, and how much was drawn. Both are positions on the line. */
export type Bookmark = { at: number; drawn: number; atStart: boolean };

export type EngineOptions = {
  world: World;
  /** The loose strokes around the line, in the order they are on the page. */
  strands: Strand[];
  reduced: boolean;
  /** Continue from here, instead of playing the opening. */
  resume?: Bookmark;
  /** Or start at this scene or piece of copy. */
  anchor?: string;
  /** Hold the opening until then: the loading screen is still up. */
  begin?: Promise<void>;
  onChapter: (scene: SceneId) => void;
  /** The piece of copy the line has reached. */
  onBeat: (id: string) => void;
  onPlace: (place: Place) => void;
};

export type Engine = {
  goTo: (id: string, instant?: boolean) => void;
  step: (dir: 1 | -1) => void;
  /** Keeps the story still, while something covers it. */
  hold: (on: boolean) => void;
  /** Whether scrolling back takes the drawing apart again, instead of leaving it there. */
  setRewind: (on: boolean) => void;
  bookmark: () => Bookmark;
  /** A point of the window, in the drawing's units. */
  toWorld: (clientX: number, clientY: number) => [number, number];
  /** The line on the opening screen as a hand would draw it, from the knot to where it rests. */
  opening: () => XY[];
  /** Bends the stiff start of the line into that curve: 0 is stiff, 1 has learned it. */
  learn: (t: number) => void;
  /** Somewhere on the opening screen with room to draw. */
  room: () => { x: number; y: number; rx: number; ry: number };
  destroy: () => void;
};

type Mark = { el: SVGElement; kind: "stroke" | "fade" | "write"; len: number; a: number; b: number; done: boolean };
type Box = { x0: number; y0: number; x1: number; y1: number };
type Build = { el: SVGGElement; scene: number; s0: number; s1: number; p: number; marks: Mark[]; done: boolean; box: Box; away: boolean };
type BeatRef = { id: string; voice: boolean; also: string[]; el: HTMLElement; s: number; settle: number; settleCompact: number; in: boolean; left: number; top: number; height: number; past: boolean };

/** The timeline's stops, in order. Contact shares the last one. */
const CHAPTERS: SceneId[] = ["ideas", "design", "interfaces", "people"];
/** Width of the timeline, counted in stops (matches --stop in story.css). */
const TIMELINE_SPAN = 4.4;

/** Every inline style that drawing a mark can leave behind. */
const DRAWN = ["stroke-dasharray", "stroke-dashoffset", "visibility", "opacity", "clip-path"];

const clamp = (n: number, a = 0, b = 1) => Math.max(a, Math.min(b, n));
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2);

/**
 * Pixels of scrolling per pixel of line. On wide screens the line outruns the
 * wheel a little. On small ones the copy takes turns, so it needs longer.
 */
const PACE = { wide: 0.62, tall: 1.05, side: 0.8 };
/** Seconds an object takes to draw at the very fastest. */
const FASTEST = 0.9;
const OPENING = 3.4;
/** Where the header starts to hide what passes under it, on wide screens. */
const HEADER = 75;

export function createEngine(el: EngineElements, opts: EngineOptions): Engine {
  const { world, reduced } = opts;
  let k = 1;
  let vw = 1600;
  let compact = false;
  // Both are set by measure(), before the first frame.
  let cam!: Camera;
  let pace!: Pace;
  // The window the drawing shows through.
  let artLeft = 0;
  let artTop = 0;
  let artH = 900;

  // ── What there is to draw ──────────────────────────────────
  const threads = world.scenes.flatMap(({ scene, s0 }) => {
    let from = s0;
    return Array.from(el.stage.querySelectorAll<SVGPathElement>(`[data-thread="${scene.id}"]`), (path) => {
      const len = path.getTotalLength();
      return { path, len, s0: from, s1: (from += len), state: 0 };
    });
  });

  // The stiff start, and what it can learn. A visitor may have taught it earlier.
  const first = world.scenes[0].scene.before;
  const points = (d: string) => {
    const line = flatten(d);
    return line.x.map((x, i): XY => [x, line.y[i]]);
  };
  const soft = first && points(first.soft);
  const lesson = first && bend(points(first.stiff), soft!);
  function learn(t: number) {
    if (!first || !lesson) return;
    const th = threads[0];
    const now = lesson(t);
    th.path.setAttribute("d", t === 1 ? first.soft : t === 0 ? first.stiff : `M${now.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}`);
    th.len = th.path.getTotalLength();
    th.path.style.strokeDasharray = `${th.len} ${th.len + 10}`;
    // The light and the pen follow the line, so they have to know where it is.
    for (let i = Math.ceil(th.s0 / STEP); i * STEP < th.s1; i++) [world.xs[i], world.ys[i]] = now[Math.round(((i * STEP - th.s0) / (th.s1 - th.s0)) * (now.length - 1))];
  }
  learn("learned" in el.stage.dataset ? 1 : 0);

  const strandEls = el.stage.querySelectorAll<SVGPathElement>("[data-strand]");
  const loose = opts.strands.map((strand, i) => ({ ...strand, path: strandEls[i], len: strandEls[i].getTotalLength(), state: -1 }));

  const builds: Build[] = [];
  world.scenes.forEach(({ scene, ox, oy, s0, s1 }, i) => {
    const root = el.stage.querySelector(`[data-art="${scene.id}"]`)!;
    root.querySelectorAll<SVGGElement>("[data-near]").forEach((g) => {
      const at = g.dataset.near!.split(" ").map(Number);
      const [x, y, scale] = placed(g, at[0], at[1]);
      const span = Number(g.dataset.span) * scale;
      // Finish before the line does, however late the object starts.
      const from = Math.min(nearest(world, scene.id, [x, y]) + Number(g.dataset.after) * scale, world.total - span * 0.6);
      const box = boxOf(g, ox, oy);
      builds.push({ el: g, scene: i, s0: Math.max(s0 - 200, Math.min(from, s1 + 400)), s1: from + span, p: 0, marks: collect(g), done: false, box, away: false });
    });
  });
  builds.sort((a, b) => a.s0 - b.s0);

  // Everything is measured before anything is changed: going back and forth
  // makes the browser lay the page out again for every stroke.
  for (const { path, len } of [...threads, ...loose]) hide(path, len, 10);
  for (const b of builds) for (const m of b.marks) if (m.kind === "stroke") hide(m.el, m.len, 4);

  /** Winds a stroke back to its start. */
  function hide(stroke: SVGElement, len: number, gap: number) {
    stroke.style.strokeDasharray = `${len} ${len + gap}`;
    stroke.style.strokeDashoffset = `${len}`;
  }

  /** A point of an object in the scene's units, and the object's scale, whatever groups it sits in. */
  function placed(g: SVGGElement, x: number, y: number) {
    let scale = 1;
    for (let n = g.parentElement as Element | null; n instanceof SVGGElement; n = n.parentElement) {
      const m = n.transform.baseVal.consolidate()?.matrix;
      if (!m) continue;
      [x, y] = [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f];
      scale *= Math.hypot(m.a, m.b);
    }
    return [x, y, scale];
  }

  /** Where an object lies in the world. */
  function boxOf(g: SVGGElement, ox: number, oy: number): Box {
    const b = g.getBBox();
    const [x, y, scale] = placed(g, b.x, b.y);
    return { x0: ox + x, y0: oy + y, x1: ox + x + b.width * scale, y1: oy + y + b.height * scale };
  }

  function collect(g: SVGGElement): Mark[] {
    const found = Array.from(g.querySelectorAll<SVGElement>(".ink, [data-fade], [data-write]")).filter((m) => m.closest("[data-near]") === g);
    const kinds = found.map((m): Mark["kind"] => (m.hasAttribute("data-write") ? "write" : m.hasAttribute("data-fade") ? "fade" : "stroke"));
    const lens = found.map((m, i) => (kinds[i] === "stroke" ? (m as SVGGeometryElement).getTotalLength() : 0));
    // Long strokes take longer, but not in proportion, or small ones would snap in.
    const cost = kinds.map((kind, i) => ({ write: 9, fade: 3, stroke: 2 + Math.sqrt(lens[i]) })[kind]);
    const total = cost.reduce((a, b) => a + b, 0) || 1;
    let at = 0;
    return found.map((m, i) => {
      const a = at / total;
      at += cost[i];
      // Each mark starts before the last one has finished.
      const b = Math.min(1, a + (cost[i] / total) * 2.4 + 0.06);
      return { el: m, kind: kinds[i], len: lens[i], a: Math.min(a, 0.94), b, done: false };
    });
  }

  function drawBuild(b: Build, p: number) {
    if ((b.p > 0) !== (p > 0)) b.el.classList.toggle("is-on", p > 0);
    if (p < b.p) reopen(b);
    b.p = p;
    for (const m of b.marks) {
      if (m.done) continue;
      const t = clamp((p - m.a) / (m.b - m.a));
      if (t === 0) {
        if (m.kind === "stroke") m.el.style.visibility = "hidden";
        else m.el.style.opacity = "0";
        continue;
      }
      if (m.kind === "stroke") {
        m.el.style.visibility = "";
        m.el.style.strokeDashoffset = `${m.len * (1 - t)}`;
      } else if (m.kind === "fade") m.el.style.opacity = `${t}`;
      else {
        m.el.style.opacity = "1";
        m.el.style.clipPath = `inset(-40% ${(100 - t * 108).toFixed(1)}% -40% -8%)`;
      }
      if (t === 1) {
        m.done = true;
        m.el.style.strokeDasharray = "";
        m.el.style.strokeDashoffset = "";
        m.el.style.opacity = "";
        m.el.style.clipPath = "";
      }
    }
    if (p === 1) {
      b.done = true;
      b.el.classList.add("is-live");
    }
  }

  /** Rewinding: a finished object goes back to being drawn. */
  function reopen(b: Build) {
    if (b.done) b.el.classList.remove("is-live", "is-away");
    b.done = b.away = false;
    for (const m of b.marks) {
      if (m.done && m.kind === "stroke") hide(m.el, m.len, 4);
      m.done = false;
    }
  }

  const beats: BeatRef[] = world.scenes.flatMap(({ scene, ox, oy }) =>
    scene.beats.map((b) => ({
      id: b.id,
      voice: b.voice ?? false,
      also: b.also ?? [],
      el: el.copy.querySelector<HTMLElement>(`[data-beat="${b.id}"]`)!,
      s: nearest(world, scene.id, b.near) - (b.early ?? 0),
      settle: b.settle ?? 220,
      settleCompact: b.settleCompact ?? b.settle ?? 220,
      in: false,
      // What the line says is gone before the edge of the screen cuts into it.
      left: b.voice ? ox + b.x : Infinity,
      // Copy in a scene that travels down leaves under the header.
      top: scene.axis === "y" ? oy + b.y : Infinity,
      height: 0,
      past: false,
    }))
  );

  // Only drawings leave the page when far away. Copy stays, for keyboards and screen readers.
  const sceneEls = world.scenes.map(({ scene }) => Array.from(el.stage.querySelectorAll<SVGElement>(`svg[data-scene="${scene.id}"]`)));
  const shown = world.scenes.map(() => true);

  // ── Scrolling ──────────────────────────────────────────────
  const lenis = reduced ? null : new Lenis({ lerp: 0.11, smoothWheel: true, gestureOrientation: "both", wheelMultiplier: 1.05 });
  (window as unknown as { __lenis?: Lenis }).__lenis = lenis ?? undefined;
  const restoration = history.scrollRestoration;
  history.scrollRestoration = "manual";

  /** Where the visitor is on the line. */
  const position = () => pace.toS(lenis ? lenis.scroll : window.scrollY);

  function scrollToS(s: number, instant = false, onComplete?: () => void) {
    const y = pace.toScroll(s);
    // Known at once, in case the window changes size before the next frame.
    if (instant) aim = s;
    if (!lenis) {
      window.scrollTo(0, y);
      return onComplete?.();
    }
    lenis.resize();
    const far = Math.abs(y - lenis.scroll) / window.innerHeight;
    lenis.scrollTo(y, instant ? { immediate: true, force: true } : { duration: Math.min(2.8, 1.1 + far * 0.18), easing: ease, onComplete });
  }

  let size = "";
  function measure() {
    const atStart = ready && aim <= cam.start + 60;
    const w = el.stage.clientWidth;
    const h = el.stage.clientHeight;
    size = `${w} ${h}`;
    compact = w < 820 || h < 640 || w / h < 1.4;
    // Small screens: copy above and drawing below, or side by side when there
    // is more width than height. The drawing fills its share of the screen
    // (its outer margins can go).
    const side = compact && w / h > 1.1;
    el.stage.classList.toggle("is-compact", compact);
    el.stage.classList.toggle("is-side", side);
    const low = side && h <= 480;
    const bar = low ? 52 : 64;
    el.stage.style.setProperty("--bar", `${bar}px`);
    artLeft = side ? Math.round(w * (low ? 0.46 : 0.42)) : 0;
    el.stage.style.setProperty("--art-left", `${artLeft}px`);
    // In a tall layout the longest piece of copy decides where the drawing begins.
    const longest = compact && !side ? Math.max(...beats.map((b) => bottom(b.el))) : 0;
    artTop = side ? bar : compact ? Math.round(clamp(bar + longest + 8, h * 0.42, h * 0.58)) : 0;
    artH = compact ? h - artTop - bar : h;
    k = compact ? artH / 740 : h / VIEW_H;
    vw = (w - artLeft) / k;
    el.stage.style.setProperty("--k", `${k}`);
    el.stage.style.setProperty("--art-top", `${artTop}px`);
    // On the smallest phones the opening's copy reaches into the drawing: what follows it moves down.
    el.stage.style.setProperty("--over", `${compact && !side ? Math.max(0, Math.round(bar + bottom(beats[0].el) + 8 - artTop)) : 0}px`);
    el.stage.style.setProperty("--pen-w", compact ? "1.45" : `${clamp(1.15 / k, 1, 1.5)}`);
    for (const b of beats) b.height = compact ? 0 : b.el.offsetHeight / k;
    cam = buildCamera(world, { vw, compact });
    pace = buildPace(world, cam, {
      rate: k * (side ? PACE.side : compact ? PACE.tall : PACE.wide),
      // One ordinary swipe should not carry the visitor past a piece of copy.
      least: compact ? beats.map((b, i) => ({ from: b.s - 40, to: (beats[i + 1]?.s ?? world.total) - 40, px: b.voice ? Math.max(250, h * 0.42) : Math.max(320, h * 0.55) })) : [],
    });
    // The large viewport, so the end stays in reach when a phone hides its address bar.
    el.spacer.style.height = `calc(100lvh + ${Math.ceil(pace.length)}px)`;
    lenis?.resize();
    if (!ready) return;
    // Stay with the same part of the drawing.
    const keep = atStart ? cam.start : aim;
    if (Math.abs(position() - keep) > 4) scrollToS(keep, true);
  }
  /** Measures again, but only when the stage has changed size: a phone's address bar must not interrupt a scroll. */
  function remeasure() {
    if (size !== `${el.stage.clientWidth} ${el.stage.clientHeight}`) measure();
  }
  const bottom = (beat: HTMLElement) => {
    const last = Array.from(beat.children).filter((n) => !n.hasAttribute("data-aside")).pop() as HTMLElement | undefined;
    return last ? last.offsetTop + last.offsetHeight : 0;
  };

  // ── The loop ───────────────────────────────────────────────
  let ready = false;
  let raf = 0;
  let last = 0;
  let pen = 0;
  let front = 0;
  let seen = 0;
  /** Where the visitor has scrolled to. What is seen trails behind it during the opening. */
  let aim = 0;
  let opening = 0;
  let hurried = false;
  let held = false;
  let waiting = false;
  let rewinding = false;
  let chapter: SceneId | "" = "";
  let place: Place = "start";
  let current = "";
  let pulse = 0;
  // What takes the colour of the point the visitor has reached: small pieces only, for the drawing is too large to recolour as it moves.
  const tinted = [el.pen, ...el.pulses, el.timeline, ...el.stage.querySelectorAll<HTMLElement>(".story-header, .scribble-button")];
  let tint = "";

  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
    last = now;
    lenis?.raf(now);
    if (waiting) {
      // Everything in place, and nothing drawn yet.
      pen = front = -1000;
      return render(0, dt);
    }

    let target = (aim = position());
    let view = target;
    if (opening < 1) {
      // The opening draws the line up to the first resting point. Scrolling hurries it.
      const hurry = target > cam.start + 20;
      hurried ||= hurry;
      opening = Math.min(1, opening + (dt / OPENING) * (hurry ? 5 : 1));
      const s = cam.start * ease(opening);
      view = hurry ? Math.min(target, s + (target - cam.start)) : s;
      target = view;
    }
    if (hurried && beats[0]?.in) {
      // The headline is still being written: let it keep up.
      beats[0].el.getAnimations({ subtree: true }).forEach((a) => a.updatePlaybackRate(5));
      hurried = false;
    }
    pen += (target - pen) * (reduced ? 1 : 1 - Math.exp(-dt * 9));
    if (Math.abs(target - pen) < 0.3) pen = target;
    if (rewinding && front > pen) {
      // Winds back to the tip rather than jumping there, when switched on along the way.
      front = reduced || front - pen < 1 ? pen : pen + (front - pen) * Math.exp(-dt * 14);
    } else front = Math.max(front, pen);
    render(view, dt);
  }

  function render(view: number, dt: number) {
    seen = view;
    const cx = read(cam.cx, view);
    const cy = read(cam.cy, view);
    const tx = (artLeft + el.stage.clientWidth) / 2 - cx * k;
    const ty = artTop + artH / 2 - cy * k;
    const t = `translate3d(${tx.toFixed(2)}px,${ty.toFixed(2)}px,0)`;
    for (const w of el.worlds) w.style.transform = w === el.copy && compact ? "" : t;

    const hw = vw / 2 + 500;
    const hh = VIEW_H / 2 + 400;
    world.scenes.forEach(({ scene, ox, oy }, i) => {
      const on = cx + hw > ox - 100 && cx - hw < ox + scene.width + 100 && cy + hh > oy - 100 && cy - hh < oy + scene.height + 100;
      if (on === shown[i]) return;
      shown[i] = on;
      for (const n of sceneEls[i]) n.style.display = on ? "" : "none";
    });

    // The line.
    for (const th of threads) {
      const state = front >= th.s1 ? 2 : front > th.s0 ? 1 : 0;
      if (state === 2 && th.state === 2) continue;
      if (state === 0) {
        th.path.style.visibility = "hidden";
        th.state = state;
        continue;
      }
      th.path.style.visibility = "";
      // By share, not by length: a part that has learned to bend is longer or shorter than it was.
      th.path.style.strokeDashoffset = state === 2 ? "0" : `${th.len * (1 - (front - th.s0) / (th.s1 - th.s0))}`;
      th.state = state;
    }

    for (const l of loose) {
      const at = front - l.lag;
      const state = at >= l.s1 ? 2 : at > l.s0 ? 1 : 0;
      if (state !== 1 && state === l.state) continue;
      if (state !== l.state) l.path.style.visibility = state ? "" : "hidden";
      l.state = state;
      const f = clamp((at - l.s0) / STEP, 0, l.part.length - 1);
      const i = Math.min(l.part.length - 2, Math.floor(f));
      l.path.style.strokeDashoffset = `${l.len * (1 - l.part[i] - (l.part[i + 1] - l.part[i]) * (f - i))}`;
    }

    // Everything along it. Finished drawings rest while they are out of sight.
    const sx = vw / 2 + 150;
    const sy = artH / k / 2 + 150;
    for (const b of builds) {
      if (b.done) {
        const away = b.box.x1 < cx - sx || b.box.x0 > cx + sx || b.box.y1 < cy - sy || b.box.y0 > cy + sy;
        if (away !== b.away) b.el.classList.toggle("is-away", (b.away = away));
        if (!rewinding || front >= b.s1) continue;
      }
      if (b.s0 > front && !b.p) continue;
      let goal = clamp((front - b.s0) / (b.s1 - b.s0));
      // Once an object is mostly there it finishes itself.
      if (goal > 0.55 || (reduced && goal > 0)) goal = 1;
      else if (goal < b.p) goal = goal > 0.45 ? b.p : 0;
      const step = reduced || !shown[b.scene] ? 1 : dt / FASTEST;
      const next = clamp(goal, b.p - (rewinding ? step : 0), b.p + step);
      if (next !== b.p) drawBuild(b, next);
    }

    // Copy.
    let now = beats[0]?.id ?? "";
    for (const b of beats) {
      const reached = front >= b.s - (b.in ? 160 : 60);
      if (reached !== b.in && (reached || rewinding)) b.el.classList.toggle("is-in", (b.in = reached));
      if (view >= b.s - 40) now = b.id;
      // On its way out under the header, copy fades before it is cut through.
      const past = b.height > 0 && (HEADER / k - (b.top - cy + VIEW_H / 2) > b.height * 0.55 || b.left - cx + vw / 2 < 34);
      if (past !== b.past) b.el.classList.toggle("is-past", (b.past = past));
    }
    if (now !== current) {
      current = now;
      for (const b of beats) b.el.classList.toggle("is-current", b.id === now);
      opts.onBeat(now);
    }

    // The glowing tip, and light running along what is already drawn.
    const px = (s: number) => `translate3d(${(read(world.xs, s) * k).toFixed(1)}px,${(read(world.ys, s) * k).toFixed(1)}px,0)`;
    el.pen.style.transform = px(pen);
    warm();
    if (!reduced) {
      pulse = (pulse + dt / 5.5) % 1;
      el.pulses.forEach((p, i) => {
        const u = (pulse + i / el.pulses.length) % 1;
        const from = Math.max(0, pen - 1700);
        p.style.transform = px(from + (pen - from) * u);
        p.style.opacity = `${Math.sin(Math.PI * u) * 0.9}`;
      });
    }

    // Which way next, and how far along.
    const ahead = Math.min(world.total, view + 260);
    const dx = read(cam.cx, ahead) - cx;
    const dy = read(cam.cy, ahead) - cy;
    if (place === "end") el.compass.style.setProperty("--dir", "180deg");
    else if (Math.hypot(dx, dy) > 12) el.compass.style.setProperty("--dir", `${Math.round((Math.atan2(dy, dx) * 180) / Math.PI)}deg`);
    const at = along(view);
    el.timeline.style.setProperty("--at", `${at.pos}`);
    el.timeline.style.setProperty("--on", `${at.on}`);

    const id = world.scenes[world.sceneAt[Math.round(clamp(view - 160, 0, world.total) / 8)] ?? 0].scene.id;
    if (id !== chapter) {
      chapter = id;
      opts.onChapter(id);
    }
    const here = view > world.total - 40 ? "end" : view > cam.start + 60 ? "along" : "start";
    if (here !== place) {
      place = here;
      opts.onPlace(here);
    }
  }

  /** Gives the pen and the controls the colour of the line at its tip. */
  function warm() {
    const i = world.scenes.findIndex((p) => pen < p.s1);
    const p = world.scenes[i];
    const theme = (document.documentElement.dataset.theme ?? "light") as Theme;
    // In small steps the eye does not see, so that most frames change nothing.
    const at = Math.round((p ? i + clamp((pen - p.s0) / (p.s1 - p.s0)) : world.scenes.length) * 24) / 24;
    if (tint === `${theme} ${at}`) return;
    tint = `${theme} ${at}`;
    const colour = colourAt(at, theme);
    for (const [name, value] of Object.entries(tones(colour, theme))) for (const n of tinted) n.style.setProperty(name, value);
    // Its tip is a pixel until it has met the person, and wears round from there.
    el.pen.style.setProperty("--round", clamp((pen - threads[0].s1) / 1500).toFixed(2));
  }

  /**
   * Position on the timeline, 0 to 1. The stops are evenly spaced, with a
   * longer last stretch up to the arrow. During the opening the marker waits,
   * out of sight, at the first stop.
   */
  function along(s: number) {
    const starts = CHAPTERS.map((c) => (world.scenes.find((p) => p.scene.id === c)?.s0 ?? world.total) + 160);
    const stops = [cam.start, ...starts, world.total];
    let i = 0;
    while (i < stops.length - 2 && s >= stops[i + 1]) i++;
    const t = clamp((s - stops[i]) / Math.max(1, stops[i + 1] - stops[i]));
    if (i === 0) return { pos: 0, on: clamp(t * 1.4 - 0.4) };
    const spot = (n: number) => (n < CHAPTERS.length ? n / TIMELINE_SPAN : 1);
    return { pos: spot(i - 1) + (spot(i) - spot(i - 1)) * t, on: 1 };
  }

  // ── Input ──────────────────────────────────────────────────
  /** The stop the arrow keys are already heading for, so quick presses add up. */
  let heading: number | null = null;
  const forget = () => {
    heading = null;
  };
  lenis?.on("virtual-scroll", forget);

  const named = (id: string) => beats.find((b) => b.id === id || b.also.includes(id));

  function goTo(id: string, instant = false) {
    hold(false);
    forget();
    const b = named(id);
    if (b) return scrollToS(rest(b), instant);
    const p = world.scenes.find((q) => q.scene.id === id);
    if (p) goTo(p.scene.beats[0].id, instant);
  }

  /** Where the view settles for a piece of copy. */
  function rest(b: BeatRef) {
    return b === beats[0] ? cam.start : Math.min(world.total, b.s + (compact ? b.settleCompact : b.settle));
  }

  /** On to the next piece of copy, or back to the previous one. */
  function step(dir: 1 | -1) {
    const s = heading ?? position();
    const stops = beats.map(rest);
    heading = dir > 0 ? stops.find((q) => q > s + 30) ?? world.total : [...stops].reverse().find((q) => q < s - 30) ?? cam.start;
    scrollToS(heading, false, forget);
  }

  function toWorld(clientX: number, clientY: number): [number, number] {
    const middle = (artLeft + el.stage.clientWidth) / 2;
    return [read(cam.cx, seen) + (clientX - middle) / k, read(cam.cy, seen) + (clientY - artTop - artH / 2) / k];
  }

  function hold(on: boolean) {
    if (on === held) return;
    held = on;
    document.documentElement.style.overflow = on ? "hidden" : "";
    if (on) lenis?.stop();
    else lenis?.start();
  }

  const onKey = (e: KeyboardEvent) => {
    if (held || waiting || e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
    const t = e.target as HTMLElement | null;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.closest("[role=dialog]"))) return;
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    if (!e.repeat) step(e.key === "ArrowRight" ? 1 : -1);
  };

  // Tabbing to something off screen brings it into view.
  const onFocus = (e: FocusEvent) => {
    const host = (e.target as HTMLElement).closest<HTMLElement>("[data-beat]");
    el.stage.scrollTo(0, 0);
    // A link that led here has already set the camera moving (see StoryStage).
    if (!host || host === e.target || !(e.target as HTMLElement).matches(":focus-visible")) return;
    const beat = beats.find((b) => b.el === host)!;
    beat.in = true;
    host.classList.add("is-in");
    const r = host.getBoundingClientRect();
    const inView = r.left >= 0 && r.right <= window.innerWidth && r.top >= 0 && r.bottom <= window.innerHeight;
    // Mid-journey, what is in view now is about to leave.
    if (!inView || lenis?.isScrolling === "smooth" || (compact && !host.classList.contains("is-current"))) goTo(host.dataset.beat!);
  };
  // Browsers scroll clipped boxes to reveal focus; the camera does that job here.
  const onClip = () => el.stage.scrollTo(0, 0);

  // Swiping sideways moves along the line too.
  let touch: { x: number; y: number; t: number; sideways: boolean | null; v: number } | null = null;
  const onTouchStart = (e: TouchEvent) => {
    touch = !held && e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY, t: e.timeStamp, sideways: null, v: 0 } : null;
  };
  const onTouchMove = (e: TouchEvent) => {
    if (!touch) return;
    const { clientX: x, clientY: y } = e.touches[0];
    const dx = x - touch.x;
    if (touch.sideways === null) {
      if (Math.hypot(dx, y - touch.y) < 8) return;
      touch.sideways = Math.abs(dx) > Math.abs(y - touch.y) * 1.2;
    }
    if (!touch.sideways) return;
    const dtMs = Math.max(8, e.timeStamp - touch.t);
    touch.v = 0.6 * touch.v + 0.4 * (-dx / dtMs);
    touch.x = x;
    touch.t = e.timeStamp;
    window.scrollBy(0, -dx * 1.3);
  };
  const onTouchEnd = () => {
    if (touch?.sideways && lenis && Math.abs(touch.v) > 0.15) lenis.scrollTo(window.scrollY + touch.v * 420, { duration: 0.9 });
    touch = null;
  };

  window.addEventListener("keydown", onKey);
  el.stage.addEventListener("focusin", onFocus);
  el.stage.addEventListener("scroll", onClip);
  el.stage.addEventListener("touchstart", onTouchStart, { passive: true });
  el.stage.addEventListener("touchmove", onTouchMove, { passive: true });
  el.stage.addEventListener("touchend", onTouchEnd, { passive: true });

  measure();
  ready = true;
  const resize = new ResizeObserver(remeasure);
  resize.observe(el.stage);
  // This one comes before the next frame is drawn; the observer comes after.
  window.addEventListener("resize", remeasure);
  // The copy's height, and so the layout, depends on the typefaces.
  let gone = false;
  document.fonts?.ready.then(() => gone || measure());

  /** Finish everything up to a point without animating. */
  function settleAt(s: number, drawn = s) {
    opening = 1;
    pen = seen = aim = s;
    front = Math.max(s, drawn);
    for (const b of builds) if (b.s0 < front - 700) drawBuild(b, 1);
  }

  if (opts.anchor && (named(opts.anchor) || world.scenes.some((p) => p.scene.id === opts.anchor))) {
    goTo(opts.anchor, true);
    settleAt(position());
  } else if (opts.resume) {
    scrollToS(opts.resume.at, true);
    settleAt(position(), Math.min(world.total, opts.resume.drawn));
  } else {
    window.scrollTo(0, 0);
    lenis?.scrollTo(0, { immediate: true, force: true });
    if (reduced) settleAt(cam.start);
    else if (opts.begin) {
      waiting = true;
      lenis?.stop();
      opts.begin.then(() => {
        if (gone) return;
        waiting = false;
        pen = front = 0;
        lenis?.start();
      });
    }
  }
  raf = requestAnimationFrame(frame);

  if (import.meta.env.DEV) {
    // Used by screenshot scripts: jump to a point and draw everything up to it.
    (window as unknown as Record<string, unknown>).__story = {
      world,
      start: () => cam.start,
      at: position,
      rest: (id: string) => rest(named(id)!),
      seek: (s: number) => {
        scrollToS(s, true);
        opening = 1;
        pen = front = Math.max(front, s);
        for (const b of builds) if (!b.done && b.s0 < s) drawBuild(b, clamp((s - b.s0) / (b.s1 - b.s0)) > 0.55 ? 1 : Math.max(b.p, clamp((s - b.s0) / (b.s1 - b.s0))));
      },
      nearest: (id: SceneId, x: number, y: number) => nearest(world, id, [x, y]),
      goTo,
    };
  }

  return {
    goTo,
    step,
    hold,
    setRewind: (on) => {
      rewinding = on;
    },
    bookmark: () => ({ at: seen, drawn: front, atStart: seen <= cam.start + 60 }),
    toWorld,
    opening: () => {
      const [from, to] = [Math.ceil(threads[0].s1 / STEP), Math.round(cam.start / STEP)];
      const rest = Array.from({ length: to - from + 1 }, (_, i): XY => [world.xs[from + i], world.ys[from + i]]);
      return [...(soft ?? []).filter(([x]) => x >= KNOT.x), ...rest];
    },
    learn,
    room: () => {
      // Below his shoulder; on a tall screen, in front of him.
      const tall = compact && !artLeft;
      const w = el.stage.clientWidth - artLeft;
      const [x, y] = toWorld(artLeft + w * (tall ? 0.2 : artLeft ? 0.78 : 0.84), artTop + artH * (tall ? 0.45 : 0.7));
      return { x, y, rx: tall ? 190 : artLeft ? 125 : 150, ry: tall ? 140 : 85 };
    },
    destroy() {
      gone = true;
      hold(false);
      cancelAnimationFrame(raf);
      resize.disconnect();
      window.removeEventListener("resize", remeasure);
      window.removeEventListener("keydown", onKey);
      el.stage.removeEventListener("focusin", onFocus);
      el.stage.removeEventListener("scroll", onClip);
      el.stage.removeEventListener("touchstart", onTouchStart);
      el.stage.removeEventListener("touchmove", onTouchMove);
      el.stage.removeEventListener("touchend", onTouchEnd);
      lenis?.destroy();
      (window as unknown as { __lenis?: Lenis }).__lenis = undefined;
      history.scrollRestoration = restoration;
      // React may run this effect again on the same elements: put them back.
      for (const b of builds) {
        b.el.classList.remove("is-on", "is-live", "is-away");
        for (const m of b.marks) for (const p of DRAWN) m.el.style.removeProperty(p);
      }
      for (const b of beats) b.el.classList.remove("is-in", "is-current", "is-past");
      sceneEls.flat().forEach((n) => (n.style.display = ""));
    },
  };
}
