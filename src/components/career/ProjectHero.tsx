// The top of a case study: its number, category and title, with the number
// set huge and outlined behind. Used twice, in exactly the same place: by the
// panel that slides over the story when a project is opened, and by the
// project page itself, so one hands over to the other without a jump.

import { motion } from "motion/react";
import type { Project } from "../../data/content";
import { EASE } from "../../lib/motion";

const pad = (n: number) => String(n).padStart(2, "0");

type Props = {
  project: Project;
  index: number;
  /** Lines rise into place; off when the panel already showed them. */
  animate?: boolean;
  delay?: number;
};

export function ProjectHero({ project, index, animate = true, delay = 0 }: Props) {
  const rise = (d: number) =>
    animate
      ? {
          initial: { y: "105%" },
          animate: { y: "0%" },
          transition: { duration: 0.85, ease: EASE, delay: delay + d },
        }
      : {};

  return (
    <>
      <span aria-hidden className="project-numeral pointer-events-none absolute select-none">
        <motion.span
          className="block"
          initial={animate ? { opacity: 0, y: "8%" } : false}
          animate={{ opacity: 1, y: "0%" }}
          transition={{ duration: 1.4, ease: EASE, delay }}
        >
          {pad(index + 1)}
        </motion.span>
      </span>
      <div className="project-hero story-edge relative">
        <p className="block overflow-hidden">
          <motion.span
            {...rise(0)}
            className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-muted"
          >
            <span className="font-display text-[13px] tracking-normal text-paper">{pad(index + 1)}</span>
            <span aria-hidden className="h-px w-8 bg-line-strong" />
            <span>{project.category}</span>
          </motion.span>
        </p>
        <h1 className="mt-5 max-w-[22ch] text-balance font-display text-[clamp(2.3rem,5.4vw,5.6rem)] font-medium leading-[1] tracking-tighter text-paper">
          <span className="-mb-[0.16em] block overflow-hidden pb-[0.16em]">
            <motion.span {...rise(0.08)} className="block">
              {project.title}
            </motion.span>
          </span>
        </h1>
      </div>
    </>
  );
}
