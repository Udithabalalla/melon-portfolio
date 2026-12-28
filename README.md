# Uditha Balalla — Portfolio

A portfolio for an AI Product Designer, built in React. The home page is one
hand-drawn line: scrolling draws it, the camera follows it sideways and down,
and a scene builds up around it at every stop.

## Stack
- **Vite + React + TypeScript**
- **Tailwind CSS** (design tokens in `tailwind.config.js`)
- **SVG and plain CSS** — every drawing and its idle movement on the home page
- **Lenis** — smooth scrolling
- **Motion** (`motion/react`) and a WebGL particle field — `/classic` only,
  plus page transitions
- Self-hosted fonts: Sacramento (opening headline and the line's last words), La
  Belle Aurore (handwriting), Instrument Serif (headings), Inter (body), Space
  Grotesk (what the line types, and `/classic`)

## Run it
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview the build
```

## Home page: the line (`/`)
The line is an AI, and the story is what it learns from people. It sets out
stiff and sure of itself, and ends by asking the visitor a question. The visitor
only scrolls; the content decides which way the view travels.

| Scene | Travels | What the line draws |
|---|---|---|
| Hero | sideways | the profile, whose thoughts become interfaces |
| 01 Ideas | sideways | research stops, the thinker and the wall, then About |
| 02 Design | down | pencil sketches, wireframes, a design system (skills) |
| 03 Interfaces | sideways | a stop for each main project, then three quick stops in one view |
| 04 People | down | a mountain path with a ledge per role, then studies |
| Contact | sideways | two people talking, the tangle resolved |

- **The line learns.** It comes in at right angles, like a signal, and softens
  where it meets its first person. Between two scenes it says one short sentence:
  typed at first, handwritten once it has learned to listen. Its name stands over
  each one, because everything else on the page is said by the designer.
- **Messy to clear.** From that first person on, loose strokes braid around the
  line. They join it one by one until the pencil in Design, and leave a single
  line that grows bolder up to Contact.
- **Scribble.** On the opening screen the line asks visitors to draw something
  human. What they draw becomes the knot the story starts from, a thread unwinds
  out of it into a curve, and the stiff line learns to bend by copying that. A
  mouse just draws; on a touch screen the button switches from
  scrolling to drawing; from the keyboard the button scribbles for them. The
  knot stays until the browser tab is closed.
- **Cool to warm.** The accent colour tells how far the story has come: blue at
  the start (intelligence), coral at the end (human). The line, each scene's
  washes, the timeline and the menu all take the colour of that point.
- **Loading.** A line arrives tangled and leaves straight while the name is
  inked in, then the name glides to its place in the opening. It plays on every
  full load of the home page; scrolling, a tap or a key hurries it.
- **Drawings stay.** Whatever the line has reached stays drawn when you scroll
  back, and keeps a little life of its own (leaves sway, steam rises). The
  rewind button in the header makes scrolling back undraw it instead. It is off
  until the visitor turns it on, and their choice is remembered.
- **Ways to move:** wheel, trackpad or swipe in either direction, the
  ← and → keys (one stop at a time), the menu, the timeline, or a link such as
  `/#interfaces`. Coming back from a case study returns to the same place.
- **Small screens:** copy above and drawing below, or side by side when the
  screen is wider than it is tall. One piece of copy shows at a time.
- **Reduced motion:** no opening and no idle movement; scrolling moves the
  view directly.

### Where things live
| To change | Edit |
|---|---|
| Words on the home page | [`src/data/journey.ts`](src/data/journey.ts); facts come from `content.ts` |
| What the line says | `voice` in [`src/data/journey.ts`](src/data/journey.ts); \*asterisks\* around a line set it in handwriting |
| The stiff start, and the curve it learns | [`src/story/scenes/parts/heroSignal.ts`](src/story/scenes/parts/heroSignal.ts) |
| A scene's drawing, or where its copy sits | [`src/story/scenes/`](src/story/scenes) |
| The order of scenes | [`src/pages/Line.tsx`](src/pages/Line.tsx) |
| How fast scrolling draws (`PACE`) and the opening | [`src/story/engine.ts`](src/story/engine.ts) |
| How the camera follows the line | [`src/story/world.ts`](src/story/world.ts) |
| How far the loose strokes stray (`loose`) and how bold the line is (`weight`) | each scene; drawn by [`src/story/strands.ts`](src/story/strands.ts) |
| The scribble | [`src/story/Scribble.tsx`](src/story/Scribble.tsx); the unwinding is in [`untangle.ts`](src/story/untangle.ts), its words in `journey.ts` |
| The colours along the way | [`src/story/colours.ts`](src/story/colours.ts); the loading screen's own are in `index.html` |
| How much scrolling each stretch takes | [`src/story/pace.ts`](src/story/pace.ts) |
| The loading screen | [`index.html`](index.html) draws it, [`src/story/loading.ts`](src/story/loading.ts) ends it |
| Pens, paper, handwriting, washes | [`src/story/ink.tsx`](src/story/ink.tsx), [`story.css`](src/story/story.css) |
| The people | [`src/story/art/`](src/story/art) |

The loading screen has the name as outlines, not text, so it can show before
any font has loaded. If the name in `content.ts` changes, redraw it there too.

### How a scene works
- Coordinates are scene units: 900 units is always the height of the screen.
- `thread` is the scene's part of the line. The next scene starts exactly
  where it ends.
- Wrap drawings in `<Build near={[x, y]}>`: they start drawing when the line
  passes that point. Inside, anything with the `ink` class draws as a stroke,
  `data-fade` fades in and `data-write` is written left to right.
- `beats` are the pieces of copy; each arrives when the line passes its `near`.
  With `voice: true` it is the line speaking: keep it to one sentence, in the
  quiet between two scenes.
- `before` is a stiff stretch ahead of `thread`, with the curve that can take its
  place. Only the opening has one.
- **Adding a case study:** add it to `projects` in `content.ts`, then give its
  slug a place in `PLACES` and a drawing in
  [`Interfaces.tsx`](src/story/scenes/Interfaces.tsx).
- **Quick stops:** the projects listed in `QUICK` in `journey.ts` share one
  view, with smaller drawings. Moving a project in or out of that list also
  means moving its drawing in `Interfaces.tsx`.
- **Adding a job:** add it to `experience` in `content.ts`, then give its start
  year a place in `PLACES` and a ledge with a drawing in
  [`People.tsx`](src/story/scenes/People.tsx). Until then the home page leaves
  it out and says so in the browser console.

The previous home page, a 3D story made of blocks, is no longer linked. Its
code is still in [`src/pages/Story.tsx`](src/pages/Story.tsx),
`src/components/career/` and `src/data/story.ts`.

## Editing content
**All copy, projects, and links live in one file:** [`src/data/content.ts`](src/data/content.ts).
Change the name, role, bio, stats, project details, and social links there — no
component edits needed. A new project or job also needs a drawing on the home
page (see "How a scene works").

### Project images
Set `coverImage` on a project (a path under `public/`) to replace its
placeholder, and `image` / `imageAlt` on any of its `sections` to illustrate
the case study. For confidential work, set `confidential: true`, use neutral names, and
never add real screens: the case study then says that details were changed or left out.

## The long-form page (`/classic`)
Navbar (with theme toggle) · Hero (interactive particle field) · About (marquee + stats) · Skills · Experience & Education · Selected Work · Contact · Footer

## Motion on `/classic`: "signal from noise"
### The story field
[`StoryField.tsx`](src/components/story/StoryField.tsx) is one WebGL particle
system behind `/classic`, mounted once in [`App.tsx`](src/App.tsx).
As you scroll, the same particles take each chapter's form apart and **build
the next one**: they assemble from the bottom up, swirl in flight and settle
crisp. Scroll back and the form deconstructs. A caption
([`StoryCaption.tsx`](src/components/story/StoryCaption.tsx)) names each
chapter.

| Chapter | Section | Form |
|---|---|---|
| 01 Noise | Hero | a turbulent nebula; the cursor stirs it |
| 02 Intelligence | About | a neural network, with pulses flowing through it |
| 03 Craft | Skills | a geodesic dome, built ring by ring |
| 04 Journey | Experience | a rising double helix with a milestone per role |
| 05 Product | Work, case studies | an exploded interface: window, layout, content, AI assistant |
| 06 People | Contact | the word "hello." |

- A section picks its chapter by spreading `storyScene(n)` onto its root
  ([`story.ts`](src/components/story/story.ts), which also holds the chapter
  titles and lines).
- The forms are procedural, in [`shapes.ts`](src/components/story/shapes.ts).
  Each point also carries a position along its shape's path, which the shader
  turns into travelling pulses of light.
- Where each form sits, how big and bright it is, and how it moves are the
  `SCENES` at the top of `StoryField.tsx`, with `mobile` overrides per scene.
- The cursor parts the particles and tilts the form; a click sends a ring of
  light; the page opens with every particle bursting out of a single point.

### The rest of the language
Shared timing lives in [`lib/motion.ts`](src/lib/motion.ts): one expo-out
curve, a few spring presets, and `focusIn` — the signature reveal, where content
comes into focus (rising, fading in, un-blurring), echoing the field.
- [`Reveal`](src/components/ui/Reveal.tsx) / [`SplitReveal`](src/components/ui/SplitReveal.tsx)
  — focus-in reveals for blocks and word-masked headlines.
- [`SectionIntro`](src/components/ui/SectionIntro.tsx) — numbered chapter
  markers (01–05) whose rule draws itself.
- [`ScrollWords`](src/components/ui/ScrollWords.tsx) — the About paragraph
  lights up word by word with the scroll. [`CountUp`](src/components/ui/CountUp.tsx)
  counts the stats in.
- `.lens-surface` + [`trackLens`](src/components/ui/lens.ts) — cards with a
  soft glow that follows the cursor (Skills, Contact socials). Skill cards swing
  up into place like pieces being set.
- [`ScrambleText`](src/components/ui/ScrambleText.tsx) — the Contact heading
  decodes itself from random glyphs, as the particles spell "hello.".
- [`Marquee`](src/components/ui/Marquee.tsx) speeds up, leans and reverses with
  scroll velocity.
- Experience timelines draw themselves as you scroll; project covers open from
  an inset window as they scroll in, drift in parallax, and show a "View case
  study" pill that trails the cursor.
- The navbar's active highlight slides between links (shared layout), and the
  bar tucks away while you scroll down.
- Hero: rotating serif accent word (`hero.rotating` in
  [`content.ts`](src/data/content.ts), colours `ACCENTS` in
  [`Hero.tsx`](src/components/Hero.tsx)), cursor depth parallax, spotlight
  (`--hero-glow` in [`index.css`](src/index.css)), magnetic buttons.

## Project case studies (`/work/:slug`)
Every project opens a full case-study page ([`ProjectPage.tsx`](src/pages/ProjectPage.tsx),
parts in [`src/components/case/`](src/components/case)), drawn in the same ink
as the home page: the line starts at the title, runs through the facts, and
becomes the margin of the page. A contents list follows the reading position,
and the page ends with the next project.
- Routing is client-side via `react-router-dom` (`src/App.tsx`).
- Case-study copy lives alongside each project's other fields in
  [`src/data/content.ts`](src/data/content.ts) (`tags`, `client`, `timeline`,
  `overview`, `challenge`, `approach`, `results`, `sections`).
- Add a project: append an entry to the `projects` array with a unique `slug` —
  the card, detail page, and prev/next navigation all pick it up automatically.
  On the home page it also needs a place and a drawing (see "How a scene works").

## Theming (light / dark)
- Toggle lives in the navbar; choice is saved to `localStorage` and defaults to
  light, like the drawings. An inline script in `index.html` applies the
  theme before first paint (no flash).
- Colors are one explicit token per semantic role, defined for both themes
  in [`src/index.css`](src/index.css) and mapped to Tailwind
  ([`tailwind.config.js`](tailwind.config.js)). The theme swaps surface and
  ink; it never changes the meaning of the design.

  Palette **"Ink and paper"**: warm paper, near-black ink, and one violet that
  marks the line and what matters.

  | Token | Role | Light | Dark |
  |---|---|---|---|
  | `ink` (`--bg`) | page background | paper `#FAF9F5` | night `#15141B` |
  | `paper` (`--fg`) | headlines | ink `#121116` | chalk `#F2F0EA` |
  | `body` | paragraphs | `#504E57` | `#C7C3D0` |
  | `muted` | labels, metadata | `#6A6872` | `#9D99A9` |
  | `accent` | violet for small text and focus | `#6B50D0` | `#B4A5FA` |
  | `--violet` | violet for drawing and large type (the home page sets its own, see `colours.ts`) | `#8F78EE` | `#A38FF7` |
  | `--wash`, `--shade` | watercolour, pencil shading | `#E2DBFA`, `#96939E` | `#362F58`, `#625E72` |
  | `--ink-line`, `--ink-solid` | strokes, solid areas such as hair | `#16151A` | `#E2DFE8`, `#423D58` |

  Text roles clear WCAG AA (4.5:1) in both themes. `--violet` clears 3:1, so
  keep it to drawings and large headings.
  Don't tint text with opacity (`text-paper/80`); pick the role instead.
- Buttons: dark fill with light text in light mode, light fill with dark text
  in dark mode (`bg-paper text-ink`).
- Text blocks marked `data-quiet` (or `<Reveal quiet>`) keep the particle field
  clear behind them, so decoration never sits under body copy or labels.
- The story field ([`StoryField.tsx`](src/components/story/StoryField.tsx))
  recolours live on theme switch with the same roles in both themes: mostly
  neutral ink particles, a minority in violet, pulses in violet. Light
  mode is quieter: about half the particles, finer crisp dots, lower opacity.
- ⚠️ Editing `tailwind.config.js` requires a **dev-server restart** to recompile
  the color tokens (Vite doesn't hot-reload that file).

## Notes
- Respects `prefers-reduced-motion` from one flag in `lib/motion.ts`: the
  story field shows each chapter's form as a still frame, and content appears
  without movement (`MotionConfig reducedMotion="always"` in `App.tsx`). **On Windows this follows Settings → Accessibility → Visual
  effects → Animation effects**, so with that off you'll see the still version.
- To preview full motion locally regardless of that setting, open the dev
  server with `?motion` (e.g. `http://localhost:5173/?motion`). This switch is
  compiled out of production builds.
- The story field pauses in hidden tabs, caps device pixel ratio at 2, scales
  its particle count to the device (11k / 8k / 5k), and degrades to a plain
  background if WebGL is unavailable or the context is lost.
- Scroll reveals **replay** every time an element re-enters the viewport. Pass
  `once` to a `<Reveal>`/`<SplitReveal>` to play it only the first time.
- Opening a page starts it at the top (see
  [`useRouteScrollFix.ts`](src/hooks/useRouteScrollFix.ts)). Going back to the
  home page returns to the same place on the line. `scrollToHash()` calls
  `lenis.resize()` before scrolling, since Lenis caches the page height.
- Deploy anywhere static: Vercel, Netlify, or GitHub Pages (`dist/`). Since
  this is a client-side-routed SPA, configure your host to rewrite unknown
  paths (e.g. `/work/website-qa`) back to `index.html`.
