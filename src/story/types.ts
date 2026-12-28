import type { ComponentType, ReactNode } from "react";

/** Which way the camera travels through a scene. The visitor just scrolls. */
export type Axis = "x" | "y";

export type SceneId = "hero" | "ideas" | "design" | "interfaces" | "people" | "contact";

export type Point = readonly [number, number];

/**
 * A piece of copy. On wide screens it sits in the drawing at x/y (scene
 * units). On small screens it takes its turn in the panel above the drawing.
 */
export type Beat = {
  id: string;
  /** Other names that links may use for it. */
  also?: string[];
  /** The line itself is speaking. It does so in the quiet between two scenes. */
  voice?: boolean;
  x: number;
  y: number;
  w: number;
  /** The point on the line where this copy arrives. */
  near: Point;
  /** How far before that point it already arrives, along the line. */
  early?: number;
  /** How much further to scroll when a link jumps here, so it sits well in view. */
  settle?: number;
  /** The same, on small screens, when the drawing needs to rest elsewhere. */
  settleCompact?: number;
  /** Small screens: units to move the view down while this copy is up, to bring its drawing closer. */
  lower?: number;
  /** Small screens, in a scene that travels down: look at this x, instead of following the line from side to side. */
  centre?: number;
  content: ReactNode;
};

/**
 * One stretch of the story. Coordinates are scene units: a scene that travels
 * sideways is 900 tall, one that travels down is 1600 wide, and 900 units is
 * always the height of the screen.
 */
export type Scene = {
  id: SceneId;
  axis: Axis;
  width: number;
  height: number;
  /**
   * The line itself, as SVG path data. The next scene is placed so its line
   * starts exactly where this one ends, so leave in the direction the next
   * scene enters.
   */
  thread: string;
  /**
   * A stiff stretch before it, which ends where `thread` starts, and the curve
   * that the line can learn in its place.
   */
  before?: { stiff: string; soft: string };
  /** Thickness of the line here. It grows surer as the story goes on. */
  weight?: number;
  /**
   * How far loose strokes stray from the line, in units, at points along it.
   * Past 22 they curl into a tangle; at 0 they have joined it.
   */
  loose?: (readonly [Point, number])[];
  Art: ComponentType;
  beats: Beat[];
};

/** Where a piece of copy sits and when it arrives: all of a beat but its id and content. */
export type Place = Omit<Beat, "id" | "content">;

/** A traced illustration (see story/art). */
export type InkTone = "ink" | "shade" | "wash" | "violet" | "paper";
export type InkDrawing = {
  strokes: { d: string; w?: number; o?: number; tone?: InkTone }[];
  fills: { d: string; tone: InkTone; o?: number }[];
};
