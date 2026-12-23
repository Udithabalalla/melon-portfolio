import { useRef, useState, type MouseEvent, type PointerEvent } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
  type Variants,
} from "motion/react";
import { hero, site } from "../data/content";
import { useTheme } from "../theme";
import { scrollToHash } from "../hooks/useSmoothScroll";
import { EASE, prefersReducedMotion } from "../lib/motion";
import { storyScene } from "./story/story";
import { RotatingWord } from "./hero/RotatingWord";
import { MagneticButton } from "./hero/MagneticButton";

const headlineVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.075, delayChildren: 0.25 } },
};
const wordVariants: Variants = {
  hidden: { y: "105%", opacity: 0, filter: "blur(12px)" },
  show: {
    y: "0%",
    opacity: 1,
    filter: "blur(0px)",
    transition: { type: "spring", stiffness: 110, damping: 20, mass: 0.9 },
  },
};

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.1, ease: EASE, delay },
});

// Colours for the rotating word, one per word: violet, a deeper violet, then ink.
// All clear WCAG AA contrast (≥ 5:1) on their theme's background.
const ACCENTS = {
  dark: ["#B4A5FA", "#CFC5FC", "#F2F0EA"],
  light: ["#6B50D0", "#4B369E", "#121116"],
};

/** Shift a layer against the cursor; bigger `depth` reads as closer. */
function useDepth(sx: MotionValue<number>, sy: MotionValue<number>, depth: number) {
  const x = useTransform(sx, (v) => v * -depth);
  const y = useTransform(sy, (v) => v * -depth * 0.6);
  return { x, y };
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { theme } = useTheme();
  const [hovering, setHovering] = useState(false);

  // Pointer position, normalised to -1…1 across the hero, eased by springs.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 20, mass: 0.8 });
  const sy = useSpring(py, { stiffness: 60, damping: 20, mass: 0.8 });
  const eyebrowDepth = useDepth(sx, sy, 6);
  const headlineDepth = useDepth(sx, sy, 14);
  const bodyDepth = useDepth(sx, sy, 4);

  // Soft spotlight that trails the cursor.
  const gx = useMotionValue(0);
  const gy = useMotionValue(0);
  const glowX = useSpring(gx, { stiffness: 140, damping: 26 });
  const glowY = useSpring(gy, { stiffness: 140, damping: 26 });
  const glowLeft = useTransform(glowX, (v) => v - 320);
  const glowTop = useTransform(glowY, (v) => v - 320);

  // Scroll-out: the copy lifts, fades and blurs away into the field, which
  // carries on behind the rest of the page.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : 140]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);
  const contentBlur = useTransform(scrollYProgress, [0, 0.65], [0, prefersReducedMotion ? 0 : 6]);
  // "none" until blur kicks in, so the copy isn't held on a filter layer at rest.
  const contentFilter = useTransform(contentBlur, (v) => (v > 0.05 ? `blur(${v}px)` : "none"));

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    px.set(((e.clientX - r.left) / r.width) * 2 - 1);
    py.set(((e.clientY - r.top) / r.height) * 2 - 1);
    gx.set(e.clientX - r.left);
    gy.set(e.clientY - r.top);
    if (!hovering) {
      // First move: jump the spotlight here instead of sweeping in from 0,0.
      glowX.jump(e.clientX - r.left);
      glowY.jump(e.clientY - r.top);
      setHovering(true);
    }
  };
  const onPointerLeave = () => {
    px.set(0);
    py.set(0);
    setHovering(false);
  };

  const goTo = (hash: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollToHash(hash);
  };

  const fullHeadline = [...hero.headline, hero.rotating[0]].join(" ");

  return (
    <section
      id="top"
      ref={ref}
      {...storyScene(0)}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden"
    >
      {/* cursor spotlight */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 -z-10 h-[640px] w-[640px] rounded-full"
        style={{
          x: glowLeft,
          y: glowTop,
          background: "radial-gradient(closest-side, var(--hero-glow), transparent)",
        }}
        animate={{ opacity: hovering ? 1 : 0 }}
        transition={{ duration: 0.6, ease: EASE }}
      />

      {/* legibility scrim behind the headline */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(85% 65% at 20% 52%, rgb(var(--bg) / 0.78) 0%, rgb(var(--bg) / 0.28) 40%, transparent 64%)",
        }}
      />
      {/* on phones the copy spans the full width, so soften the field behind it */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 md:hidden"
        style={{
          background:
            "linear-gradient(to bottom, transparent 8%, rgb(var(--bg) / 0.6) 22%, rgb(var(--bg) / 0.6) 72%, transparent 90%)",
        }}
      />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity, filter: contentFilter }}
        className="container-wide pt-28"
      >
        <motion.div style={eyebrowDepth}>
          <motion.div
            {...fadeUp(0.1)}
            data-quiet
            className="mb-8 flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.25em] text-muted"
          >
            <span className="h-px w-10 bg-line" />
            {site.role}
            {site.available && (
              <span className="flex items-center gap-2 text-body">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Available for work
              </span>
            )}
          </motion.div>
        </motion.div>

        <motion.div style={headlineDepth}>
          <motion.h1
            aria-label={fullHeadline}
            variants={headlineVariants}
            initial="hidden"
            animate="show"
            className="max-w-[15ch] font-display text-[clamp(2.8rem,9vw,8.5rem)] font-medium leading-[0.95] tracking-tightest text-balance"
          >
            {hero.headline.map((w) => (
              <span key={w} aria-hidden>
                <span className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-top">
                  <motion.span variants={wordVariants} className="inline-block">
                    {w}
                  </motion.span>
                </span>{" "}
              </span>
            ))}
            <span
              aria-hidden
              className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-top"
            >
              <motion.span
                variants={wordVariants}
                className="inline-block font-serif font-normal italic tracking-[-0.02em]"
              >
                <RotatingWord words={hero.rotating} colors={ACCENTS[theme]} />
              </motion.span>
            </span>
          </motion.h1>
        </motion.div>

        <motion.div style={bodyDepth}>
          <motion.p {...fadeUp(0.85)} data-quiet className="mt-10 max-w-xl text-lg text-body md:text-xl">
            {hero.intro}
          </motion.p>

          <motion.div {...fadeUp(1)} className="mt-12 flex flex-wrap items-center gap-3">
            <MagneticButton href="#work" onClick={goTo("#work")}>
              View selected work
            </MagneticButton>
            <MagneticButton href="#contact" variant="ghost" onClick={goTo("#contact")}>
              Get in touch
            </MagneticButton>
          </motion.div>

          <motion.div
            {...fadeUp(1.3)}
            data-quiet
            className="mt-16 flex items-center gap-4 text-xs uppercase tracking-[0.2em] text-muted"
          >
            <span className="relative h-10 w-px overflow-hidden bg-line">
              <motion.span
                className="absolute left-0 top-0 h-3 w-px bg-paper"
                animate={{ y: [-12, 40] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              />
            </span>
            Scroll to explore
            <span className="hidden h-px w-6 bg-line [@media(hover:hover)]:block" />
            <span className="hidden [@media(hover:hover)]:inline">
              Scroll to watch it take shape · click to send a pulse
            </span>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
