// Text pieces shared by the scenes.

import type { CSSProperties, ReactNode } from "react";
import type { Place } from "./types";

const i = (n: number) => ({ "--i": n }) as CSSProperties;

/**
 * Matches entries from content.ts with their places in the drawing. An entry
 * without one is left out, rather than taking the whole page down with it.
 */
export function placed<T>(entries: T[], places: Partial<Record<string, Place>>, key: (entry: T) => string, file: string) {
  return entries.flatMap((entry) => {
    const place = places[key(entry)];
    if (place) return [{ entry, place }];
    console.error(`"${key(entry)}" is not on the home page yet: give it a place in PLACES (${file}), and a drawing.`);
    return [];
  });
}

/** Splits "plain *accent*" into spans. */
export function Marked({ text }: { text: string }) {
  return (
    <>
      {text.split("*").map((part, n) => (n % 2 ? <em key={n}>{part}</em> : part))}
    </>
  );
}

type HeadingProps = { lines: string[]; as?: "h1" | "h2" | "h3"; script?: boolean; from?: number; className?: string };

/** A heading that arrives line by line. `script` writes it by hand. */
export function Heading({ lines, as: Tag = "h2", script = false, from = 1, className = "" }: HeadingProps) {
  return (
    <Tag className={`${script ? "t-script" : "t-serif"} ${className}`}>
      {lines.map((l, n) => (
        <span key={n} className={script ? "write" : "rise"} style={i(from + n)}>
          <span>
            <Marked text={l} />
            {n < lines.length - 1 ? " " : ""}
          </span>
        </span>
      ))}
    </Tag>
  );
}

/** "01 ——— IDEAS" */
export function Eyebrow({ number, children }: { number?: string; children: ReactNode }) {
  return (
    <p className="t-eyebrow arrive" style={i(0)}>
      {number && (
        <>
          <span>{number}</span>
          <span aria-hidden className="eyebrow-line" />
        </>
      )}
      <span>{children}</span>
    </p>
  );
}

export function Body({ children, n = 4, className = "" }: { children: ReactNode; n?: number; className?: string }) {
  return (
    <p className={`t-body arrive ${className}`} style={i(n)}>
      {children}
    </p>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 18 10" className={`arrow ${className}`} fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 5h15.5M12.5 1l4 4-4 4" />
    </svg>
  );
}
