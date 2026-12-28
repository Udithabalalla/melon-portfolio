// On the opening screen the line asks visitors to draw something for it. Their
// scribble becomes the knot the story starts from, a thread unwinds out of it
// into a curve, and the stiff line learns to bend by copying that. With a mouse
// they just draw; on a touch screen the button switches from scrolling to
// drawing first; from the keyboard it scribbles for them.

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { scribble as words } from "../data/journey";
import { prefersReducedMotion } from "../lib/motion";
import type { Engine, Place } from "./engine";
import { lengthOf, mess, pen, resample, toKnot, turnsIn, untangle, type XY } from "./untangle";

const SAVED = "ub-scribble";
/** Shorter strokes, in the drawing's units, are taken for a click. */
const LEAST = 160;
/** Fewer turns than this, in full circles, leave nothing to untangle. */
const MESSY = 1.8;
const UNWIND = 2300;

type State = "idle" | "armed" | "drawing" | "tame" | "unwinding" | "done";

type Props = { stage: RefObject<HTMLDivElement>; paper: RefObject<SVGSVGElement>; engine: RefObject<Engine>; at: Place };

/** Calls `step` with 0 to 1 over `ms`, and resolves at the end. `alive` ends it early. */
function play(ms: number, alive: () => boolean, step: (t: number) => void) {
  return new Promise<boolean>((resolve) => {
    let began = 0;
    const frame = (now: number) => {
      if (!alive()) return resolve(false);
      began ||= now;
      const t = Math.min(1, (now - began) / ms);
      step(t);
      if (t < 1) requestAnimationFrame(frame);
      else resolve(true);
    };
    requestAnimationFrame(frame);
  });
}

export function Scribble({ stage, paper, engine, at }: Props) {
  const [state, setState] = useState<State>("idle");
  /** Counts up with every new scribble, so an older one stops moving. */
  const turn = useRef(0);
  const points = useRef<XY[]>([]);
  /** The pointer that is drawing, if any. */
  const pointer = useRef(-1);

  const parts = useCallback(() => {
    const [knot, thread] = paper.current!.querySelectorAll("path");
    return { knot, thread, tip: paper.current!.querySelector("circle")! };
  }, [paper]);

  /** Shows a scribble where the knot was. */
  const settle = useCallback(
    (drawn: readonly XY[], t = 1) => {
      const { knot } = parts();
      const { transform, scale } = toKnot(drawn)(t);
      knot.setAttribute("transform", transform);
      knot.style.setProperty("--w", `${1.3 / scale}`);
    },
    [parts]
  );

  const release = useCallback(async () => {
    const mine = turn.current;
    const alive = () => turn.current === mine && Boolean(paper.current);
    const { knot, thread, tip } = parts();
    const drawn = resample(points.current);
    tip.style.opacity = "0";
    if (lengthOf(points.current) < LEAST) {
      thread.setAttribute("d", "");
      return setState(knot.getAttribute("d") ? "done" : "idle");
    }
    if (turnsIn(points.current) < MESSY) {
      setState("tame");
      await play(500, alive, (t) => (thread.style.opacity = `${1 - t}`));
      if (alive()) thread.setAttribute("d", "");
      return;
    }
    try {
      sessionStorage.setItem(SAVED, JSON.stringify(drawn.map((p) => p.map(Math.round))));
    } catch {
      /* storage unavailable */
    }

    setState("unwinding");
    knot.setAttribute("d", pen(drawn));
    settle(drawn, 0);
    stage.current!.dataset.scribbled = "";
    const route = engine.current!.opening();
    if (prefersReducedMotion) {
      settle(drawn);
      thread.setAttribute("d", "");
      engine.current!.learn(1);
      stage.current!.dataset.learned = "";
      return setState("done");
    }

    // The scribble shrinks into the knot, while a thread of it finds the line.
    const unwind = untangle(drawn, route);
    const there = await play(UNWIND, alive, (t) => {
      settle(drawn, Math.min(1, t * 1.25));
      thread.setAttribute("d", pen(unwind(t)));
    });
    if (!there) return;
    // Then a light runs along it, and the line bends to follow the light.
    const taught = "learned" in stage.current!.dataset;
    const lit = await play(taught ? 1100 : 1700, alive, (t) => {
      const [x, y] = route[Math.round((1 - (1 - t) ** 2) * (route.length - 1))];
      tip.setAttribute("transform", `translate(${x} ${y})`);
      tip.style.opacity = `${Math.sin(Math.PI * t)}`;
      thread.style.opacity = `${Math.min(1, 2.4 - 2.4 * t)}`;
      if (!taught) engine.current!.learn(t);
    });
    stage.current!.dataset.learned = "";
    if (!lit) return engine.current?.learn(1);
    thread.setAttribute("d", "");
    setState("done");
  }, [engine, paper, parts, settle, stage]);

  const begin = useCallback(() => {
    turn.current++;
    points.current = [];
    const { thread } = parts();
    thread.setAttribute("d", "");
    thread.style.opacity = "";
    setState("drawing");
  }, [parts]);

  const add = useCallback(
    (p: XY) => {
      const last = points.current[points.current.length - 1];
      if (last && Math.hypot(p[0] - last[0], p[1] - last[1]) < 2.5) return;
      points.current.push(p);
      const { thread, tip } = parts();
      thread.setAttribute("d", pen(points.current));
      tip.setAttribute("transform", `translate(${p[0]} ${p[1]})`);
      tip.style.opacity = "1";
    },
    [parts]
  );

  // A scribble from earlier in this visit is still the knot.
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(SAVED) ?? "null") as XY[] | null;
      if (!saved?.length) return;
      parts().knot.setAttribute("d", pen(saved));
      settle(saved);
      stage.current!.dataset.scribbled = "";
      stage.current!.dataset.learned = "";
      setState("done");
    } catch {
      /* storage unavailable, or not ours */
    }
  }, [parts, settle, stage]);

  // Drawing on the paper.
  const armed = state === "armed";
  const ready = useRef(armed);
  ready.current = armed;
  useEffect(() => {
    const el = stage.current!;
    if (at !== "start") return;
    const down = (e: PointerEvent) => {
      if (pointer.current !== -1 || e.button !== 0 || (e.pointerType === "touch" && !ready.current)) return;
      if ((e.target as Element).closest("a, button, .beat, header, footer")) return;
      pointer.current = e.pointerId;
      el.setPointerCapture(e.pointerId);
      begin();
      add(engine.current!.toWorld(e.clientX, e.clientY));
    };
    const move = (e: PointerEvent) => {
      if (e.pointerId !== pointer.current) return;
      // Everything the pen did since the last frame, not only where it is now.
      const all = e.getCoalescedEvents?.() ?? [];
      for (const p of all.length ? all : [e]) add(engine.current!.toWorld(p.clientX, p.clientY));
    };
    const up = (e: PointerEvent) => {
      if (e.pointerId !== pointer.current) return;
      pointer.current = -1;
      release();
    };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    return () => {
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
    };
  }, [add, at, begin, engine, release, stage]);

  // Scrolling on, or Escape, puts the pen down.
  useEffect(() => {
    if (!armed) return;
    if (at !== "start") return setState("idle");
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setState("idle");
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [armed, at]);

  /** Shows how it is done. */
  const demonstrate = async () => {
    begin();
    const mine = turn.current;
    const { x, y, rx, ry } = engine.current!.room();
    const all = mess(x, y, rx, ry);
    if (prefersReducedMotion) points.current = all;
    else {
      let drawn = 0;
      const whole = await play(1300, () => turn.current === mine, (t) => {
        for (; drawn < t * all.length; drawn++) add(all[drawn]);
      });
      if (!whole) return;
    }
    release();
  };

  const onClick = (e: React.MouseEvent) => {
    if (armed) return setState("idle");
    const touch = (e.nativeEvent as PointerEvent).pointerType === "touch";
    if (touch) setState("armed");
    else demonstrate();
  };

  const busy = state === "drawing" || state === "unwinding";
  return (
    <>
      {/* While it is there, a finger draws instead of scrolling. */}
      {(armed || state === "drawing") && <div aria-hidden className="scribble-sheet" onTouchStart={(e) => e.stopPropagation()} onTouchMove={(e) => e.stopPropagation()} />}
      <button type="button" className="scribble-button" onClick={onClick} disabled={busy || at !== "start"}>
        <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 20c.6-2.400 1.200-3.800 2-4.600L16.800 4.600a2 2 0 0 1 2.800 2.800L8.800 18.200c-.8.8-2.400 1.300-4.800 1.800ZM14.800 6.600l2.800 2.800" />
        </svg>
        <span aria-live="polite">{words[state]}</span>
      </button>
    </>
  );
}
