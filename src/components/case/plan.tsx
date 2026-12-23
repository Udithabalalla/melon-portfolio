// Plans the line: reads where things are on the page, lays one stroke through
// them, and decides how far along it the pen is for any scroll position.
//
// The page marks what the line has to visit with data-line="…".

import { spotAt, spotAtHeight, trace, type Knot, type Trace } from "./trace";

type Box = { x: number; y: number; w: number; h: number };

type Page = {
  /** Height of the window, and how far the page can scroll. */
  view: number;
  scroll: number;
  /** Room on either side of the content. */
  margin: number;
  title: Box;
  facts: Box[];
  cover: Box;
  sections: Box[];
  /** The contents beside the article, on wide screens. */
  rail?: { top: number; bottom: number; height: number; stick: number; stops: number[] };
  article: Box;
  next: Box;
};

export type Plan = Trace & {
  /** Small ink dots, and how far along the line each one appears. */
  dots: { x: number; y: number; at: number }[];
  /** How far along the line each section of the article is reached. */
  stops: number[];
  /** [scroll position, length of line] pairs, both increasing. */
  pace: [scroll: number, at: number][];
};

/** Position within the page, untouched by reveal animations or scrolling. */
function boxOf(el: HTMLElement, page: HTMLElement): Box {
  let x = 0;
  let y = 0;
  for (let n: HTMLElement | null = el; n && n !== page; n = n.offsetParent as HTMLElement | null) {
    x += n.offsetLeft;
    y += n.offsetTop;
  }
  return { x, y, w: el.offsetWidth, h: el.offsetHeight };
}

export function readPage(page: HTMLElement): Page {
  const all = (name: string) => [...page.querySelectorAll<HTMLElement>(`[data-line="${name}"]`)];
  const box = (name: string) => boxOf(all(name)[0], page);
  const nav = all("rail")[0];
  const cover = box("cover");
  const article = box("article");
  const facts = all("fact").map((el) => boxOf(el, page));
  const navTop = boxOf(nav, page).y;
  return {
    view: window.innerHeight,
    scroll: Math.max(0, page.offsetHeight - window.innerHeight),
    margin: cover.x,
    title: box("title"),
    facts: facts.filter((b) => b.y === facts[0].y),
    cover,
    sections: all("section").map((el) => boxOf(el, page)),
    rail: nav.offsetWidth
      ? {
          top: article.y,
          bottom: article.y + article.h,
          height: nav.offsetHeight,
          stick: parseFloat(getComputedStyle(nav).top),
          stops: all("stop").map((el) => boxOf(el, page).y - navTop + el.offsetHeight / 2),
        }
      : undefined,
    article,
    next: box("next"),
  };
}

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

/** From the last word of the title, round to the facts that hang from it, and into the margin. */
function opening({ title, facts, cover, margin, rail }: Page, out: number): Knot[] {
  const right = cover.x + cover.w;
  // Where the introduction fills the width, the line has to pass it in the margin.
  const bend = rail ? right - 6 : right + margin * 0.45;
  const from = { x: Math.min(title.x + 16, bend - 14), y: title.y + title.h * 0.66 };
  const line = facts[0].y;
  const drop = line - from.y;
  const round: Knot[] = rail
    ? [{ x: bend, y: from.y + drop * 0.52, heading: 92 }]
    : [
        { x: bend, y: from.y + 56, heading: 90 },
        { x: bend, y: Math.max(from.y + 60, line - 90), heading: 90 },
      ];
  return [
    { ...from, heading: -5, mark: "title" },
    ...round,
    { x: Math.max(bend - Math.max(150, drop * 0.7), facts[facts.length - 1].x + 40), y: line + 1, heading: 181 },
    ...[...facts].reverse().map((f, i): Knot => ({ x: f.x + 3, y: line + [-3, 2, -2, 1][i % 4], heading: 180, mark: `fact${i}` })),
    { x: out, y: line + (cover.x - out) * 1.5, heading: 90 },
  ];
}

/** Once round the cover, loosely, and out into the margin again. */
function frame({ cover: c, article, rail }: Page, out: number, off: number, spine: number): Knot[] {
  const [l, r, t, b] = [c.x - off, c.x + c.w + off, c.y - off, c.y + c.h + off];
  const turn = off * 1.9;
  return [
    // In a narrow margin, keep clear of the words until the cover.
    ...(rail ? [] : [{ x: out, y: t - 64, heading: 90 }]),
    { x: l, y: t + turn * 2, heading: 90, mark: "frame" },
    { x: l + 2, y: b - turn, heading: 90 },
    { x: l + turn, y: b + 1, heading: 1 },
    { x: c.x + c.w * 0.55, y: b - 3, heading: 0 },
    { x: r - turn, y: b - 1, heading: 1 },
    { x: r + 1, y: b - turn, heading: -90 },
    { x: r - 3, y: t + turn, heading: -91 },
    { x: r - turn, y: t, heading: 180 },
    { x: c.x + c.w * 0.45, y: t + 2, heading: 180 },
    { x: l + turn * 0.4, y: t - 2, heading: 178 },
    { x: out, y: t + (l - out) * 1.3 + turn, heading: 90, mark: "framed" },
    { x: out + 1.5, y: b, heading: 90 },
    { x: spine, y: Math.max(b + 60, article.y - 24), heading: 90, mark: "spine" },
  ];
}

/** Straight down beside the article, as straight as a hand goes. */
function descent(x: number, from: number, to: number): Knot[] {
  const pieces = Math.max(1, Math.round((to - from) / 420));
  return Array.from({ length: pieces }, (_, i) => ({
    x: x + (i === pieces - 1 ? 0 : [1.2, -0.8, 0.6, -1.2][i % 4]),
    y: from + ((to - from) * (i + 1)) / pieces,
    heading: 90,
    mark: i === pieces - 1 ? "turn" : undefined,
  }));
}

/** On to the next project, stopping just short of its name. */
function leaving({ next, rail }: Page, spine: number): Knot[] {
  const y = next.y + next.h / 2;
  return [rail ? { x: next.x - 30, y, heading: -4 } : { x: spine, y, heading: 90 }];
}

export function planLine(page: Page): Plan {
  const { cover, margin, rail, sections, view, article, next } = page;
  const wide = !!rail;
  const spine = wide ? cover.x + 8 : Math.round(margin * 0.42);
  const out = wide ? cover.x - 36 : spine;
  const turnAt = wide ? article.y + article.h + 10 : next.y - 34;

  const line = trace(
    [...opening(page, out), ...frame(page, out, wide ? 12 : 7, spine)],
    descent(spine, Math.max(cover.y + cover.h + 60, article.y - 24), turnAt),
    leaving(page, spine)
  );
  const { marks, length, spots } = line;
  const onSpine = (y: number) => spotAtHeight(line, y, marks.spine, marks.turn).at;

  // The pen reaches a section when its heading comes up to reading height. On
  // wide screens it is then level with that section's entry in the contents,
  // which stay in view; otherwise it is beside the heading itself.
  const reading = view * 0.4;
  const arrivals = sections.map((s) => clamp(s.y - reading, 0, page.scroll));
  const stops = sections.map((s, i) => {
    if (!rail) return onSpine(s.y + 18);
    const railTop = clamp(arrivals[i] + rail.stick, rail.top, rail.bottom - rail.height);
    return onSpine(railTop + rail.stops[i]);
  });

  // Whatever the first screen shows of the opening is drawn on arrival.
  const fold = spots.findIndex((s) => s.y > view * 0.9);
  const ready = Math.min(spots[fold]?.at ?? marks.frame, marks.frame);

  const pace = (
    [
      [0, ready],
      [cover.y - view * 0.74, marks.frame],
      [cover.y - view * 0.13, marks.framed],
      ...arrivals.map((y, i): [number, number] => [y, stops[i]]),
      [turnAt - view * 0.7, marks.turn],
      [page.scroll, length],
    ] as Plan["pace"]
  ).reduce<Plan["pace"]>((kept, key) => {
    const last = kept[kept.length - 1];
    if (!last || (key[0] > last[0] && key[1] > last[1])) kept.push(key);
    return kept;
  }, []);

  const dots = Object.entries(marks)
    .filter(([name]) => name === "title" || name.startsWith("fact"))
    .map(([, at]) => spotAt(line, at));
  if (!wide) dots.push(...stops.map((at) => spotAt(line, at)));

  return { ...line, dots, stops, pace };
}

/** How long the line is when the page has scrolled this far. */
export function lengthAt({ pace }: Plan, scroll: number) {
  const i = pace.findIndex(([y]) => y > scroll);
  if (i === 0) return pace[0][1];
  if (i < 0) return pace[pace.length - 1][1];
  const [[y0, a0], [y1, a1]] = [pace[i - 1], pace[i]];
  return a0 + ((a1 - a0) * (scroll - y0)) / (y1 - y0);
}
