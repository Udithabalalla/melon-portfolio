// Shorthand for the CSS variables that tune a mark's weight and idle motion.

import type { CSSProperties } from "react";

export const life = (vars: Record<string, string | number>) => vars as CSSProperties;

/**
 * Tuning for the sway class. Half a swing of head start, so it sets off from
 * the position it was drawn in instead of jumping to one side.
 */
export const sway = (from: string, seconds: number, degrees: number) =>
  life({ "--from": from, "--t": `${seconds}s`, "--d": `${-seconds / 2}s`, "--a": `${degrees}deg` });
