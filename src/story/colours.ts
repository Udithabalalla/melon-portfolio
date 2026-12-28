// The accent colour says how far the story has come: cool blue where it starts
// from the machine, warm coral where it arrives at people. Each scene takes
// the colours of its stretch of the line; the pen, the timeline and the menu
// take the colour of the point the visitor has reached.
//
// In CSS the accent is still called --violet, the colour the case studies and
// /classic keep. It is also about the middle of the way.

import type { Theme } from "../theme";

type RGB = readonly [r: number, g: number, b: number];

/** The colour at the start of each scene, and at the very end. */
const WAY: Record<Theme, string[]> = {
  light: ["#3F66F0", "#5B66EE", "#8067E4", "#A865CC", "#C95F9B", "#E0645F", "#E9632F"],
  dark: ["#7B97FF", "#8E92FD", "#A690F8", "#C48FE4", "#E48BBB", "#F68F85", "#FF9A66"],
};
const PAPER: Record<Theme, RGB> = { light: [250, 249, 245], dark: [21, 20, 27] };
const INK: Record<Theme, RGB> = { light: [18, 17, 22], dark: [242, 240, 234] };

const rgb = (hex: string): RGB => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as unknown as RGB;
const mix = (a: RGB, b: RGB, t: number): RGB => [0, 1, 2].map((i) => Math.round(a[i] + (b[i] - a[i]) * t)) as unknown as RGB;

function luminance(c: RGB) {
  const [r, g, b] = c.map((v) => (v / 255 <= 0.03928 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a: RGB, b: RGB) {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

/** The accent at `at` scenes along the way: 0 is the start of the first, 1 the start of the second. */
export function colourAt(at: number, theme: Theme): RGB {
  const way = WAY[theme];
  const i = Math.max(0, Math.min(way.length - 2, Math.floor(at)));
  return mix(rgb(way[i]), rgb(way[i + 1]), Math.max(0, Math.min(1, at - i)));
}

/** The accent and what is made from it: a pale wash, and a shade that small text can be read in. */
export function tones(colour: RGB, theme: Theme) {
  let text = colour;
  for (let t = 0; contrast(text, PAPER[theme]) < 4.6 && t < 1; t += 0.04) text = mix(colour, INK[theme], t);
  return { "--violet": colour.join(" "), "--wash": mix(PAPER[theme], colour, theme === "light" ? 0.24 : 0.27).join(" "), "--accent": text.join(" ") };
}

const css = (vars: Record<string, string>) => Object.entries(vars).map(([name, value]) => `${name}:${value};`).join("");

/** Solid blacks, such as hair, are softened at night, with a hint of the scene's colour. */
const solid = (colour: RGB, theme: Theme) => (theme === "light" ? INK.light : mix([60, 58, 70], colour, 0.14)).join(" ");

/** The rules that colour the scenes, in the order of the story, in both themes. */
export function sceneColours(ids: string[]) {
  return (["light", "dark"] as const)
    .map((theme) => {
      const root = `[data-theme="${theme}"] .story-stage`;
      const last = colourAt(ids.length, theme).join(" ");
      return [
        `${root}{${css(tones(colourAt(0, theme), theme))}--cool:${colourAt(0, theme).join(" ")};--warm:${last};--way:${WAY[theme].join(",")};}`,
        // The last scene has arrived, so its drawings are as warm as they get.
        ...ids.map((id, i) => `${root} [data-scene="${id}"]{${css(tones(colourAt(i + (i === ids.length - 1 ? 0.8 : 0.5), theme), theme))}--ink-solid:${solid(colourAt(i + 0.5, theme), theme)};--from:${colourAt(i, theme).join(" ")};--to:${colourAt(i + 1, theme).join(" ")};}`),
      ].join("");
    })
    .join("");
}
