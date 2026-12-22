// The two text columns along the bottom of the story: the headline on the
// left, the detail (role, story, case studies) on the right.

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { Link } from "react-router-dom";
import type { Chapter } from "../../data/story";
import { contact, projects, site } from "../../data/content";
import { EASE } from "../../lib/motion";
import { CountUp } from "../ui/CountUp";

const column = (delay: number): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: delay } },
  exit: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
});

const item: Variants = {
  hidden: { opacity: 0, y: 18, filter: "blur(8px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.9, ease: EASE } },
  exit: { opacity: 0, y: -10, filter: "blur(6px)", transition: { duration: 0.3, ease: EASE } },
};

// Each line of the headline rises out of a mask.
const line: Variants = {
  hidden: { y: "105%" },
  show: { y: "0%", transition: { duration: 1, ease: EASE } },
  exit: { y: "-105%", transition: { duration: 0.35, ease: EASE } },
};

const pad = (n: number) => String(n).padStart(2, "0");

/** "Learning the craft, *one client* at a time." → serif accent on the starred part. */
function Title({ text }: { text: string }) {
  return (
    <>
      {text.split("*").map((part, i) =>
        i % 2 === 1 ? (
          <em key={i} className="font-serif font-normal italic tracking-normal text-accent">
            {part}
          </em>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}

type HeadlineProps = {
  chapter: Chapter;
  index: number;
  /** A small count set after the title, e.g. the number of case studies. */
  count?: number;
  /** A line under the title (the work chapter shows the hovered project). */
  subtitle?: { key: string; text: ReactNode };
};

export function ChapterHeadline({ chapter, index, count, subtitle }: HeadlineProps) {
  return (
    <motion.div variants={column(0.1)} initial="hidden" animate="show" exit="exit">
      <motion.p variants={item} className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-muted">
        <span className="font-display text-[13px] tracking-normal text-paper">{pad(index + 1)}</span>
        <span aria-hidden className="h-px w-8 bg-line-strong" />
        <span>{chapter.label}</span>
      </motion.p>
      <h1 className="mt-4 max-w-[19ch] text-balance font-display text-[clamp(2.1rem,4.3vw,4.6rem)] font-medium leading-[1.0] tracking-tighter text-paper">
        <span className="block overflow-hidden pb-[0.12em]">
          <motion.span variants={line} className="block">
            <Title text={chapter.title} />
            {count !== undefined && (
              <sup className="ml-2 align-super font-sans text-[0.22em] font-medium tracking-[0.2em] text-muted">
                ({pad(count)})
              </sup>
            )}
          </motion.span>
        </span>
      </h1>
      {chapter.lesson && (
        <motion.p variants={item} className="mt-5 hidden max-w-[46ch] items-baseline gap-4 sm:flex">
          <span className="shrink-0 text-[10px] font-medium uppercase tracking-[0.22em] text-muted">
            {chapter.id === "next" ? "How I work" : "Lesson"}
          </span>
          <span className="font-serif text-[1.15rem] italic leading-snug text-body md:text-[1.3rem]">
            “{chapter.lesson}”
          </span>
        </motion.p>
      )}
      {subtitle && (
        <motion.div variants={item} className="mt-4 hidden min-h-[3.2em] max-w-[52ch] text-[15px] leading-relaxed text-body sm:block">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={subtitle.key}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="line-clamp-2"
            >
              {subtitle.text}
            </motion.p>
          </AnimatePresence>
        </motion.div>
      )}
    </motion.div>
  );
}

type DetailProps = {
  chapter: Chapter;
  isLast: boolean;
  /** Last chapter: the visitor has put the final piece into the cube. */
  placed?: boolean;
  /** Opens a case study with the story's transition. */
  onOpenProject: (slug: string) => void;
};

export function ChapterDetail({ chapter, isLast, placed = false, onOpenProject }: DetailProps) {
  // On small screens long copy starts folded so the 3D stage keeps its room.
  const [expanded, setExpanded] = useState(false);
  const long = chapter.body.length > 170;
  const socials = contact.socials.filter((s) => s.href && s.href !== "#" && !s.href.startsWith("mailto:"));

  // After the hooks above: the finale swaps this column for the contact reveal.
  if (isLast && placed) return <ContactReveal />;

  return (
    <motion.div variants={column(0.25)} initial="hidden" animate="show" exit="exit">
      {chapter.proof && (
        <motion.p variants={item} className="mb-4 flex items-baseline gap-3">
          <CountUp value={chapter.proof.value} className="font-display text-[2.4rem] font-medium leading-none tracking-tight text-paper" />
          <span className="max-w-[16ch] text-[11px] font-medium uppercase leading-snug tracking-[0.2em] text-muted">
            {chapter.proof.label}
          </span>
        </motion.p>
      )}
      <motion.p variants={item} className="text-[11px] font-medium uppercase leading-relaxed tracking-[0.2em] text-muted">
        <span className="text-paper">{chapter.period}</span>
        <span aria-hidden> · </span>
        {chapter.eyebrow}
      </motion.p>

      <motion.div variants={item} className="mt-3">
        <p
          id={`body-${chapter.id}`}
          className={`max-w-[60ch] text-[15px] leading-relaxed text-body lg:line-clamp-none ${long && !expanded ? "line-clamp-3" : ""}`}
        >
          {chapter.body}
        </p>
        {long && (
          <button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            aria-expanded={expanded}
            aria-controls={`body-${chapter.id}`}
            className="link-line is-active mt-2 text-sm text-paper lg:hidden"
          >
            {expanded ? "Show less" : "Read more"}
          </button>
        )}
      </motion.div>

      {chapter.highlights.length > 0 && (
        <motion.p variants={item} className="mt-3 hidden text-[13px] text-muted sm:block">
          {chapter.highlights.map((h, i) => (
            <span key={h}>
              {i > 0 && <span aria-hidden className="px-2 text-line-strong">/</span>}
              {h}
            </span>
          ))}
        </motion.p>
      )}

      {chapter.links.length > 0 && (
        <motion.ul variants={item} className="mt-4 space-y-1.5">
          {chapter.links.map((l) => (
            <li key={l.slug}>
              <Link
                to={`/work/${l.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenProject(l.slug);
                }}
                className="group inline-flex max-w-full items-baseline gap-2 text-sm text-paper"
              >
                <span aria-hidden className="text-accent transition-transform duration-300 ease-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                  ↗
                </span>
                <span className="link-line truncate">
                  <span className="sr-only">Case study: </span>
                  {l.title}
                </span>
              </Link>
            </li>
          ))}
        </motion.ul>
      )}

      {isLast && (
        <motion.div variants={item} className="mt-5">
          <a
            href={`mailto:${site.email}`}
            className="link-line is-active font-display text-[clamp(1.25rem,2vw,1.6rem)] tracking-tight text-paper hover:text-accent"
          >
            {site.email}
          </a>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="link-line hover:text-paper">
                {s.label}
              </a>
            ))}
            <span className="hidden sm:inline">Or drag the copper piece into its place.</span>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}

type WorkListProps = {
  /** The tower highlighted right now, in the scene or here. */
  active: number | null;
  onHover: (i: number | null) => void;
  onOpen: (i: number) => void;
};

/**
 * The work chapter's right column: every case study as a row. It mirrors the
 * towers: hovering a row lifts its tower and the other way round. It is also
 * the keyboard route into each project.
 */
export function WorkList({ active, onHover, onOpen }: WorkListProps) {
  return (
    <motion.div variants={column(0.25)} initial="hidden" animate="show" exit="exit">
      <motion.p variants={item} className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
        <span className="text-paper">Case studies</span>
        <span aria-hidden> · </span>
        Select a tower or a title
      </motion.p>
      <motion.ol variants={item} className="mt-3 border-t border-line" onPointerLeave={() => onHover(null)}>
        {projects.map((p, i) => (
          <li key={p.slug}>
            <Link
              to={`/work/${p.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onOpen(i);
              }}
              onPointerEnter={() => onHover(i)}
              onFocus={() => onHover(i)}
              onBlur={() => onHover(null)}
              data-active={active === i}
              className="group grid grid-cols-[2rem_minmax(0,1fr)_auto] items-baseline gap-3 border-b border-line py-2 transition-colors duration-300"
            >
              <span className="font-display text-[12px] tabular-nums text-muted transition-colors group-data-[active=true]:text-accent">
                {pad(i + 1)}
              </span>
              <span className="truncate text-[15px] text-paper">
                <span className="transition-colors group-data-[active=true]:text-accent">{p.cover.text}</span>
                <span className="ml-2 hidden text-[13px] text-muted lg:inline">{p.category.split(" · ")[0]}</span>
              </span>
              <span className="flex items-baseline gap-2 text-[12px] text-muted">
                {p.year}
                <span
                  aria-hidden
                  className="text-paper transition-transform duration-300 ease-expo group-data-[active=true]:-translate-y-0.5 group-data-[active=true]:translate-x-0.5 group-data-[active=true]:text-accent"
                >
                  ↗
                </span>
              </span>
            </Link>
          </li>
        ))}
      </motion.ol>
    </motion.div>
  );
}

/**
 * The finale's reward: once the last piece is in the cube, the contact
 * options take the stage.
 */
function ContactReveal() {
  const [copied, setCopied] = useState(false);
  const socials = contact.socials.filter((s) => s.href && s.href !== "#" && !s.href.startsWith("mailto:"));
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable: the address is on screen to copy by hand */
    }
  };
  return (
    <motion.div variants={column(0.15)} initial="hidden" animate="show" exit="exit">
      <p className="sr-only" role="status">
        The cube is complete. Contact options are shown.
      </p>
      <motion.p variants={item} className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
        <span className="text-paper">The cube is complete</span>
        <span aria-hidden> · </span>
        Thank you for reading
      </motion.p>
      <motion.p variants={item} className="mt-3 font-display text-[clamp(1.6rem,2.6vw,2.3rem)] font-medium leading-tight tracking-tight text-paper">
        Let's build what's next.
      </motion.p>
      <motion.div variants={item} className="mt-5 flex flex-wrap items-baseline gap-x-5 gap-y-2">
        <a
          href={`mailto:${site.email}`}
          className="link-line is-active font-display text-[clamp(1.2rem,1.9vw,1.5rem)] tracking-tight text-paper hover:text-accent"
        >
          {site.email}
        </a>
        <button type="button" onClick={copy} className="link-line text-[11px] font-medium uppercase tracking-[0.2em] text-muted hover:text-paper">
          {copied ? "Copied" : "Copy"}
        </button>
      </motion.div>
      {socials.length > 0 && (
        <motion.div variants={item} className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
          {socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="link-line hover:text-paper">
              {s.label}
            </a>
          ))}
        </motion.div>
      )}
    </motion.div>
  );
}
