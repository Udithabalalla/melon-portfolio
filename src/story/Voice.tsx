// What the line says. It is an intelligence that knows a lot and understands
// little: at first it speaks in type, like a machine, and once it has learned
// to listen it writes by hand. Its name stands over every sentence, because
// everything else on the page is said by the designer.

import type { CSSProperties } from "react";
import { voice } from "../data/journey";
import "./voice.css";

type Props = {
  /** One entry per line. *Asterisks* around a line set it in handwriting. */
  lines: string[];
  name?: string;
  className?: string;
};

export function Voice({ lines, name = voice.name, className = "" }: Props) {
  return (
    <div className={`voice ${className}`}>
      <p className="voice-name t-eyebrow arrive">
        {name}
        <span className="sr-only">: </span>
      </p>
      <p className="voice-words">
        {lines.map((line, n) => {
          const byHand = line.startsWith("*");
          return (
            <span key={line} className={`write ${byHand ? "voice-hand" : "voice-type"}`} style={{ "--i": n + 1 } as CSSProperties}>
              <span>
                {byHand ? line.slice(1, -1) : line}
                {n < lines.length - 1 ? " " : ""}
              </span>
            </span>
          );
        })}
      </p>
    </div>
  );
}
