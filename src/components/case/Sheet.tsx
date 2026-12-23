// Paper things: a sheet with inked edges and a lavender wash behind it, and
// the plate that stands in for a cover image.

import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useInView } from "motion/react";
import type { Project } from "../../data/content";
import { blot, handLine } from "../../story/ink";
import { Motif } from "./Motif";

/** The four sides, each drawn as one loose stroke that overshoots its corners. */
const sides = (w: number, h: number, seed: number) => [
  handLine(0, 0, w, 0, seed, 7),
  handLine(w, 0, w, h, seed + 1, 7),
  handLine(w, h, 0, h, seed + 2, 7),
  handLine(0, h, 0, 0, seed + 3, 7),
];

const CORNERS = { left: 0.03, right: 0.97 };

type SheetProps = {
  seed?: number;
  /** The bottom corner the wash bleeds out from. */
  wash?: keyof typeof CORNERS;
  /** One thin edge, for a sheet the line itself will frame. */
  plain?: boolean;
  className?: string;
  children: ReactNode;
};

export function Sheet({ seed = 1, wash = "right", plain = false, className = "", children }: SheetProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [{ w, h }, setSize] = useState({ w: 0, h: 0 });
  const seen = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });

  useLayoutEffect(() => {
    const el = ref.current!;
    const measure = () => setSize({ w: el.offsetWidth, h: el.offsetHeight });
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    measure();
    return () => observer.disconnect();
  }, []);

  const r = Math.min(w * 0.14, 112);
  return (
    <div ref={ref} className={`case-sheet ${seen ? "is-drawn is-live" : ""} ${className}`}>
      <svg aria-hidden className="case-sheet-wash" style={{ transformOrigin: `${CORNERS[wash] * 100}% 90%` }}>
        <path d={blot(w * CORNERS[wash], h * 0.9, r, r * 0.82, seed)} className="tint-wash case-bloom" fillOpacity={0.7} />
        <path d={blot(w * CORNERS[wash] + r * 0.16, h * 0.9 - r * 0.1, r * 0.74, r * 0.64, seed + 7, 0.18)} className="tint-wash case-bloom" fillOpacity={0.7} />
      </svg>
      {children}
      <svg aria-hidden className="case-sheet-edges">
        {!plain &&
          sides(w, h, seed).map((d, i) => <path key={i} d={d} className="ink case-stroke" pathLength={1} style={{ "--i": i, "--w": 1.25 } as CSSProperties} />)}
        {sides(w, h, seed + 40).map((d, i) => (
          <path key={i} d={d} className="ink ink-fine case-stroke" pathLength={1} transform={i % 2 ? "translate(2 -1.500)" : "translate(-1.500 2)"} style={{ "--i": i + 2 } as CSSProperties} />
        ))}
      </svg>
    </div>
  );
}

/** No picture yet: the project's short name, and the thing the line became on the home page. */
export function Plate({ project }: { project: Project }) {
  return (
    <div className="case-plate">
      <span className="case-serif case-plate-name">{project.cover.text}</span>
      <Motif slug={project.slug} />
    </div>
  );
}
