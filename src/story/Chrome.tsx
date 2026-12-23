// What stays on screen while the drawing moves: the name and navigation at
// the top, and at the bottom the scroll hint and the timeline, whose marker
// slides along with the line.

import { useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import { flushSync } from "react-dom";
import { Link } from "react-router-dom";
import { FiMenu, FiMoon, FiRewind, FiSun, FiX } from "react-icons/fi";
import { site } from "../data/content";
import { stops, timeline } from "../data/journey";
import { useTheme } from "../theme";
import type { Place } from "./engine";
import type { SceneId } from "./types";

/** Which navigation item each scene lights up. About is one piece of copy, not a scene. */
const NAV_FOR: Partial<Record<SceneId, string>> = { design: "sketch", interfaces: "interfaces", people: "people", contact: "contact" };

export function ThemeButton() {
  const { theme, toggle } = useTheme();
  const next = theme === "dark" ? "light" : "dark";
  return (
    <button type="button" onClick={toggle} aria-label={`Switch to ${next} theme`} className="round-button">
      {theme === "dark" ? <FiSun aria-hidden /> : <FiMoon aria-hidden />}
    </button>
  );
}

/** The tip says what the setting does now. It shows on hover and focus, and for a moment after a tap. */
function RewindButton({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  const [told, setTold] = useState(false);
  useEffect(() => {
    if (!told) return;
    const timer = setTimeout(() => setTold(false), 2400);
    return () => clearTimeout(timer);
  }, [told, on]);
  const toggle = () => {
    onToggle();
    setTold(true);
  };
  return (
    <span className="tool">
      <button type="button" onClick={toggle} aria-pressed={on} aria-label="Rewind the drawing when scrolling back" className="round-button">
        <FiRewind aria-hidden />
      </button>
      <span aria-hidden className={`tip ${told ? "is-told" : ""}`}>
        {on ? "Scrolling back rewinds the drawing" : "Drawings stay when you scroll back"}
      </span>
    </span>
  );
}

export function Brand() {
  return (
    <>
      <svg aria-hidden viewBox="0 0 20 20" className="brand-star">
        <path d="M10 0c.9 5.6 3.6 8.7 10 10-6.400 1.300-9.100 4.400-10 10-.9-5.600-3.600-8.700-10-10C6.400 8.700 9.100 5.600 10 0Z" fill="currentColor" />
      </svg>
      <span className="brand-name">{site.name}</span>
    </>
  );
}

type HeaderProps = {
  chapter: SceneId;
  beat: string;
  /** On the opening screen, where the name stands large. */
  landing: boolean;
  /** Whether scrolling back rewinds the drawing. */
  rewind: boolean;
  onRewind: () => void;
  open: boolean;
  onOpen: (open: boolean) => void;
  onGo: (id: string) => void;
};

export function StoryHeader({ chapter, beat, landing, rewind, onRewind, open, onOpen, onGo }: HeaderProps) {
  const menuButton = useRef<HTMLButtonElement>(null);
  const active = beat === "about" ? beat : NAV_FOR[chapter];
  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    if (!open) return onGo(id);
    // The story has to be reachable again before focus can move into it.
    flushSync(() => onOpen(false));
    onGo(id);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      onOpen(false);
      menuButton.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpen]);

  return (
    <header className={`story-header ${landing && !open ? "is-landing" : ""}`}>
      <a href="#hero" onClick={go("hero")} className="brand">
        <Brand />
      </a>
      <nav aria-label="Main" className="story-nav">
        {stops.map((s) => (
          <a key={s.to} href={`#${s.to}`} onClick={go(s.to)} aria-current={active === s.to ? "location" : undefined}>
            {s.label}
          </a>
        ))}
      </nav>
      <div className="story-tools">
        <RewindButton on={rewind} onToggle={onRewind} />
        <ThemeButton />
        <button ref={menuButton} type="button" className="round-button menu-button" aria-expanded={open} aria-controls="story-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => onOpen(!open)}>
          {open ? <FiX aria-hidden /> : <FiMenu aria-hidden />}
        </button>
      </div>
      {open && (
        <nav id="story-menu" aria-label="Main" className="story-menu">
          {stops.map((s, i) => (
            <a key={s.to} href={`#${s.to}`} onClick={go(s.to)} className="t-serif" style={{ "--i": i } as CSSProperties}>
              {s.label}
            </a>
          ))}
          <Link to="/classic">Read the long-form portfolio</Link>
        </nav>
      )}
    </header>
  );
}

type BarProps = {
  chapter: SceneId;
  place: Place;
  onGo: (id: string) => void;
  onStep: () => void;
  timelineRef: RefObject<HTMLElement>;
  compassRef: RefObject<HTMLDivElement>;
};

export function StoryBar({ chapter, place, onGo, onStep, timelineRef, compassRef }: BarProps) {
  const active = chapter === "contact" ? "people" : chapter;
  const hint = { start: "Scroll to explore", along: "Scroll to continue", end: "Back to the start" }[place];
  return (
    <footer className="story-bar">
      <div ref={compassRef} className="scroll-hint">
        <button type="button" onClick={onStep} aria-label={hint}>
          <svg aria-hidden viewBox="0 0 20 32" className="mouse" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
            <rect x="1" y="1" width="18" height="30" rx="9" />
            <path className="mouse-wheel" d="M10 7v6" />
          </svg>
          <span className="scroll-text">{hint}</span>
          <svg aria-hidden viewBox="0 0 64 64" className="compass" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 32h55M53 27l6 5-6 5" />
          </svg>
        </button>
      </div>
      <nav ref={timelineRef} aria-label="Chapters" className="timeline">
        <span aria-hidden className="timeline-line" />
        <span aria-hidden className="timeline-drawn" />
        <span aria-hidden className="timeline-marker" />
        <ol>
          {timeline.map((t) => (
            <li key={t.to}>
              <a
                href={`#${t.to}`}
                aria-current={active === t.to ? "step" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  onGo(t.to);
                }}
              >
                <span aria-hidden className="timeline-dot" />
                <span>{t.number}</span>
                <span>{t.label}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </footer>
  );
}
