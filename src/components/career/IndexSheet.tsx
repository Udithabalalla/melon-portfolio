import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiX } from "react-icons/fi";
import type { Chapter } from "../../data/story";
import { projects } from "../../data/content";
import { EASE } from "../../lib/motion";

type Props = {
  chapters: Chapter[];
  index: number;
  onSelect: (i: number) => void;
  onClose: () => void;
  /** Opens a case study with the story's transition. */
  onOpenProject: (slug: string) => void;
};

const pad = (n: number) => String(n).padStart(2, "0");
const plain = (t: string) => t.split("*").join("");

/** Every chapter and case study on one sheet, for visitors who want to jump. */
export function IndexSheet({ chapters, index, onSelect, onClose, onOpenProject }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      previous?.focus?.();
    };
  }, [onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Index"
      data-story-ignore
      className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-ink"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: EASE }}
    >
      <div className="container-wide pb-16 pt-6">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted">Index</span>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close index"
            className="grid h-11 w-11 place-items-center rounded-full border border-line-strong text-paper transition-colors hover:bg-surface"
          >
            <FiX className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-10 grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <section>
            <h2 className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted">The story</h2>
            <ol className="mt-4 border-t border-line">
              {chapters.map((c, i) => (
                <motion.li
                  key={c.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: EASE, delay: 0.05 + i * 0.04 }}
                >
                  <button
                    type="button"
                    onClick={() => onSelect(i)}
                    aria-current={i === index ? "step" : undefined}
                    className="group grid w-full grid-cols-[2.5rem_1fr] items-baseline gap-x-4 border-b border-line py-5 text-left md:grid-cols-[3rem_9rem_1fr]"
                  >
                    <span className={`font-display text-sm tabular-nums ${i === index ? "text-accent" : "text-muted"}`}>
                      {pad(i + 1)}
                    </span>
                    <span className="hidden text-xs uppercase tracking-[0.16em] text-muted md:block">{c.period}</span>
                    <span className="font-display text-xl tracking-tight text-paper transition-colors duration-300 group-hover:text-accent md:text-2xl">
                      {plain(c.title)}
                      <span className="mt-1 block font-sans text-sm tracking-normal text-muted md:hidden">{c.period}</span>
                    </span>
                  </button>
                </motion.li>
              ))}
            </ol>
          </section>

          <section>
            <h2 className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted">Case studies</h2>
            <ul className="mt-4 border-t border-line">
              {projects.map((p) => (
                <li key={p.slug}>
                  <Link
                    to={`/work/${p.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenProject(p.slug);
                    }}
                    className="group flex items-start justify-between gap-6 border-b border-line py-5 transition-colors duration-300 hover:text-accent"
                  >
                    <span>
                      <span className="block text-paper transition-colors duration-300 group-hover:text-accent">{p.title}</span>
                      <span className="mt-1 block text-sm text-muted">
                        {p.category} · {p.year}
                      </span>
                    </span>
                    <FiArrowUpRight aria-hidden className="mt-1 h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-accent" />
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              to="/classic"
              className="mt-8 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-paper"
            >
              Read the long-form portfolio
              <FiArrowUpRight aria-hidden className="h-4 w-4" />
            </Link>
          </section>
        </div>
      </div>
    </motion.div>
  );
}
