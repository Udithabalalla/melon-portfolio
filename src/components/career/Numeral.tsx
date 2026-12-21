import { AnimatePresence, motion } from "motion/react";
import { EASE } from "../../lib/motion";

/**
 * The chapter number, set huge and outlined behind the 3D stage, so the
 * blocks float in front of it. Each digit rolls to the next like a counter.
 */
export function Numeral({ index }: { index: number }) {
  const digits = String(index + 1).padStart(2, "0").split("");
  return (
    <div aria-hidden className="story-numeral-wrap pointer-events-none absolute inset-x-0 flex justify-center">
      {digits.map((d, i) => (
        <span key={i} className="story-numeral relative inline-block overflow-hidden">
          {/* A hidden copy keeps the slot sized while digits roll in and out. */}
          <span className="invisible">{d}</span>
          <AnimatePresence initial={false}>
            <motion.span
              key={d}
              className="absolute inset-0"
              initial={{ y: "70%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              exit={{ y: "-70%", opacity: 0 }}
              transition={{ duration: 1.1, ease: EASE, delay: i * 0.08 }}
            >
              {d}
            </motion.span>
          </AnimatePresence>
        </span>
      ))}
    </div>
  );
}
