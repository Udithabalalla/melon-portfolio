import { useEffect, useRef } from "react";

/**
 * Set while something on the stage is being dragged, so it isn't read as a
 * swipe. It holds briefly after release too, since touchend follows pointerup.
 */
export const navLock = { current: false, until: 0 };
const dragLocked = () => navLock.current || performance.now() < navLock.until;

type Options = {
  next: () => void;
  prev: () => void;
  first: () => void;
  last: () => void;
  /** While true (e.g. the index is open), input is left alone. */
  paused: boolean;
};

/**
 * One step per gesture: a wheel or trackpad flick, a swipe, or an arrow key.
 * A trackpad keeps sending wheel events long after the flick (inertia), so
 * after a step we wait until the wheel has been quiet before taking another.
 */
export function useStoryNavigation({ next, prev, first, last, paused }: Options) {
  const opts = useRef({ next, prev, first, last, paused });
  opts.current = { next, prev, first, last, paused };

  useEffect(() => {
    let acc = 0;
    let locked = false;
    let lockUntil = 0;
    let lastWheel = 0;

    const inScrollable = (el: EventTarget | null) =>
      el instanceof Element && !!el.closest("[data-story-ignore]");

    const onWheel = (e: WheelEvent) => {
      if (opts.current.paused || inScrollable(e.target) || e.ctrlKey) return;
      const now = performance.now();
      const quiet = now - lastWheel > 180;
      lastWheel = now;
      if (locked) {
        if (now > lockUntil && quiet) locked = false;
        else return;
      }
      acc += Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(acc) < 40) return;
      if (acc > 0) opts.current.next();
      else opts.current.prev();
      acc = 0;
      locked = true;
      lockUntil = now + 650;
    };

    const onKey = (e: KeyboardEvent) => {
      if (opts.current.paused || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      const onControl = !!t && /^(BUTTON|A)$/.test(t.tagName);
      switch (e.key) {
        case "ArrowRight":
        case "ArrowDown":
        case "PageDown":
          e.preventDefault();
          opts.current.next();
          break;
        case " ":
          if (onControl) return; // Space presses the focused button instead
          e.preventDefault();
          if (e.shiftKey) opts.current.prev();
          else opts.current.next();
          break;
        case "ArrowLeft":
        case "ArrowUp":
        case "PageUp":
          e.preventDefault();
          opts.current.prev();
          break;
        case "Home":
          e.preventDefault();
          opts.current.first();
          break;
        case "End":
          e.preventDefault();
          opts.current.last();
          break;
      }
    };

    let startX = 0;
    let startY = 0;
    let tracking = false;
    const onTouchStart = (e: TouchEvent) => {
      if (dragLocked() || opts.current.paused || inScrollable(e.target) || e.touches.length !== 1) return;
      tracking = true;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    };
    const onTouchEnd = (e: TouchEvent) => {
      if (!tracking) return;
      tracking = false;
      if (dragLocked()) return;
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      const horizontal = Math.abs(dx) > Math.abs(dy);
      const d = horizontal ? dx : dy;
      if (Math.abs(d) < 50) return;
      // Swipe up or left moves forward, like turning a page.
      if (d < 0) opts.current.next();
      else opts.current.prev();
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, []);
}
