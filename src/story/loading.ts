// Ends the loading screen, which is drawn in index.html. Once everything is
// ready its line winds back in, and the name glides to its place in the opening.

import { prefersReducedMotion } from "../lib/motion";

type Loading = {
  screen: HTMLElement;
  name: SVGElement;
  drawLine: (progress: number) => void;
  /** Lets the drawing run to its end, and resolves when it has. */
  finish: () => Promise<void>;
};
declare global {
  interface Window {
    __loading?: Loading;
  }
}

const GLIDE = 1100;
/** The line's own wind-back, and when the story's line may set out. */
const WIND = 560;

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));
const nextFrame = () => new Promise((resolve) => requestAnimationFrame(resolve));

let leaving: Promise<void> | undefined;

/**
 * Resolves when the story can begin; undefined when there is no loading
 * screen. `landing` is the name on the page, when the opening is what follows.
 */
export function endLoading(landing: HTMLElement | null) {
  if (window.__loading) leaving ??= leave(window.__loading, landing);
  return leaving;
}

async function leave({ screen, name, drawLine, finish }: Loading, landing: HTMLElement | null) {
  // The page must not change shape once it shows. A font that never comes does not hold it up.
  await Promise.race([document.fonts.ready, wait(3000)]);
  await finish();
  await nextFrame();

  const end = () => {
    document.documentElement.style.background = "";
    delete document.documentElement.dataset.loading;
    delete window.__loading;
    leaving = undefined;
    screen.remove();
  };
  document.getElementById("root")!.inert = false;

  if (!landing || prefersReducedMotion) {
    screen.animate({ opacity: [1, 0] }, { duration: prefersReducedMotion ? 200 : 600, easing: "ease", fill: "forwards" }).finished.then(end);
    return;
  }

  // The name on the page stays out of sight until this one reaches it.
  document.documentElement.dataset.loading = "";
  const from = name.getBoundingClientRect();
  const to = landing.getBoundingClientRect();
  const move = `translate(${to.left - from.left}px, ${to.top - from.top}px) scale(${to.width / from.width})`;
  name.animate({ transform: ["none", move] }, { duration: GLIDE, easing: "cubic-bezier(0.65, 0, 0.15, 1)", fill: "forwards" }).finished.then(end);
  screen.animate({ backgroundColor: "transparent" }, { duration: 500, delay: WIND * 0.7, fill: "forwards" });

  const began = performance.now();
  for (let t = 0; t < 1; ) {
    t = Math.min(1, ((await nextFrame()) as number - began) / WIND);
    drawLine(Math.max(0, 1 - t) ** 2);
  }
}
