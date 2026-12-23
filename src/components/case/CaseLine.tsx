// One ink line down the whole case study. It leaves the title, carries the
// facts, goes round the cover, runs down beside the contents and leads into
// the next project. What has been read stays drawn; the violet tip shows where
// you are.

import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { cancelFrame, frame } from "motion/react";
import { prefersReducedMotion } from "../../lib/motion";
import { lengthAt, planLine, readPage, type Plan } from "./plan";
import { spotAt } from "./trace";

/** Time the first screen's part of the line takes to draw itself. */
const OPENING_MS = 2600;
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2);

type Props = {
  page: RefObject<HTMLElement>;
  /** Called with the number of sections the line has reached so far. */
  onReach: (count: number) => void;
};

export function CaseLine({ page, onReach }: Props) {
  const [plan, setPlan] = useState<Plan | null>(null);
  const drawing = useRef<SVGSVGElement>(null);
  const tip = useRef<HTMLDivElement>(null);
  // Outlives a new plan, so a resize doesn't start the drawing again.
  const pen = useRef({ opened: prefersReducedMotion ? 1 : 0, furthest: 0, drawn: 0, reached: -1 });

  // Plan again whenever the page changes shape: resize, fonts, images, the contents list.
  useEffect(() => {
    const el = page.current;
    if (!el) return;
    const replan = () => setPlan(planLine(readPage(el)));
    const observer = new ResizeObserver(replan);
    observer.observe(el);
    window.addEventListener("resize", replan);
    let watching = true;
    document.fonts.ready.then(() => watching && replan());
    return () => {
      watching = false;
      observer.disconnect();
      window.removeEventListener("resize", replan);
    };
  }, [page]);

  useLayoutEffect(() => {
    const svg = drawing.current;
    if (!plan || !svg) return;
    const strokes = [...svg.querySelectorAll<SVGPathElement>("[data-stretch]")];
    const dots = [...svg.querySelectorAll<SVGElement>("[data-at]")];
    const state = pen.current;
    if (state.opened >= 1) state.drawn = lengthAt(plan, state.furthest);

    // The tip eases towards its place on the screen, not on the page, so it
    // keeps up with the contents however fast the page moves.
    let place = lengthAt(plan, window.scrollY) - window.scrollY;
    let settledAt = -1;

    const draw = (delta: number) => {
      const scroll = window.scrollY;
      const goal = lengthAt(plan, scroll) - scroll;
      if (scroll === settledAt && state.opened >= 1 && Math.abs(goal - place) < 0.1) return;
      settledAt = scroll;
      // Someone who starts reading doesn't wait for the opening.
      state.opened = Math.min(1, state.opened + (delta / OPENING_MS) * (scroll > 0 ? 5 : 1));
      state.furthest = Math.max(state.furthest, scroll);
      place += prefersReducedMotion ? goal - place : (goal - place) * (1 - Math.exp(-delta / 120));

      const held = (1 - ease(state.opened)) * plan.pace[0][1];
      const at = Math.max(0, scroll + place - held);
      // The tip may run ahead for a moment after a jump; the ink never does.
      state.drawn = Math.max(state.drawn, Math.min(at, scroll + goal));

      plan.stretches.forEach(({ from, length }, i) => {
        const done = Math.min(length, state.drawn - from);
        strokes[i].style.visibility = done > 0 ? "visible" : "hidden";
        strokes[i].style.strokeDashoffset = `${length - Math.max(0, done)}`;
      });
      dots.forEach((dot) => dot.classList.toggle("is-on", state.drawn >= Number(dot.dataset.at) - 1));
      const { x, y } = spotAt(plan, Math.min(at, state.drawn));
      tip.current!.style.transform = `translate(${x}px, ${y}px)`;

      const reached = plan.stops.filter((stop) => stop <= state.drawn + 1).length;
      if (reached !== state.reached) onReach((state.reached = reached));
    };

    draw(0);
    const tick = ({ delta }: { delta: number }) => draw(delta);
    frame.update(tick, true);
    return () => cancelFrame(tick);
  }, [plan, onReach]);

  if (!plan) return null;
  return (
    <>
      <svg ref={drawing} aria-hidden width="1" height="1" className="case-line">
        {plan.stretches.map(({ d, length }, i) => (
          <path key={i} data-stretch d={d} className="ink" pathLength={length} strokeDasharray={`${length} ${length + 10}`} />
        ))}
        {plan.dots.map(({ x, y, at }, i) => (
          <circle key={i} data-at={at} cx={x} cy={y} r="3.2" className="case-dot" />
        ))}
      </svg>
      <div ref={tip} aria-hidden className="pen case-tip" />
    </>
  );
}
