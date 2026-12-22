# Uditha Balalla — Portfolio

A portfolio for an AI Product Designer, built in React with Motion and React Three Fiber.
The whole site is one motion piece: a WebGL particle system runs behind every
page and, as you scroll, builds the story of an AI product, chapter by chapter.

## Stack
- **Vite + React + TypeScript**
- **Tailwind CSS** (design tokens in `tailwind.config.js`)
- **Motion** (`motion/react`) — every animation: reveals, scroll-linked effects,
  springs, shared-layout nav highlight, page transitions
- **Lenis** — smooth scrolling, driven by Motion's frame loop so scroll-linked
  animations read the scroll position in the same frame
- **Raw WebGL** — the story field (~11k GPU particles, no three.js)
- Self-hosted fonts: Space Grotesk (display), Inter (body), Instrument Serif (accents)

## Run it
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview the build
```

## Home page: the career story (`/`)
The home page is a guided, full-screen story of the career in nine steps.
One set of 64 rounded 3D blocks rebuilds itself into a new form for every
chapter while the text tells that step. The long-form scrolling portfolio
lives at `/classic`; case studies stay at `/work/:slug`.

The page is laid out like an exhibition plate rather than a hero section:
the blocks sit centre stage in front of a huge outlined chapter number
([`Numeral`](src/components/career/Numeral.tsx)); a hairline callout points
at the block that matters in each chapter (its text is the chapter's
`annotation`, the block is the formation's `anchor`); crop marks frame the
corners; the headline and the detail run along the bottom
([`CoverText`](src/components/career/CoverText.tsx)) above a chapter ruler
([`StoryNav`](src/components/career/StoryNav.tsx)). Controls are text, not
buttons, with a hairline that draws itself on hover (`.link-line`).

| # | Chapter | Form the blocks take |
|---|---|---|
| 01 | Intro | loose, scattered pieces |
| 02 | Freelance (2022–24) | eight small islands, one per client |
| 03 | Foundations (2023) | a solid slab with a raised data-model core |
| 04 | Product (2023–24) | a screen in components, with a component row in front |
| 05 | AI R&D (2024) | a four-layer neural network, linked by lines |
| 06 | Enterprise (2025–26) | a plan over time: work packages on a timeline |
| 07 | AI Product (2026–) | a dispatcher map with three urgent signals |
| 08 | Work | six towers, one per case study; select one to open it |
| 09 | Contact | a complete cube, one piece left out (click it to email) |

- **Selected work (08):** projects get their own heading, as on the classic
  site. Each tower has a teal top block and a pulsing marker, so it reads as
  something to open; hovering a tower or its row in the title list lifts it,
  lights it up and shows the project's summary under the heading. Selecting
  one sends the camera into that tower while the others sink, then a panel
  slides up carrying the project's title, and the case-study page takes over
  with the title in exactly the same place ([`ProjectHero`](src/components/career/ProjectHero.tsx)).
  Case-study links in the other chapters and in the Index use the same panel.
- **Case-study pages (`/work/:slug`):** [`ProjectPage.tsx`](src/pages/ProjectPage.tsx),
  in the story's look rather than the classic site's. A contents rail (a
  fold-out list on small screens) moves through Overview, Challenge,
  Approach, Results and every numbered section, and follows the reading
  position; previous / next move between projects. Content comes from each
  project in `content.ts`.
- **Copy and order:** [`src/data/story.ts`](src/data/story.ts). Facts come
  from `content.ts`; wrap a word in `*asterisks*` in a title for the serif
  accent. A chapter's `links` become case-study links, and that case study's
  "Back to the story" link returns to the chapter.
- **Forms and camera angles:** [`career/formations.ts`](src/components/career/formations.ts)
  (every formation must place exactly 64 blocks).
- **3D stage:** [`career/Scene.tsx`](src/components/career/Scene.tsx), built on
  React Three Fiber and drei. It is lazy-loaded, so the text never waits for
  three.js, and an error boundary leaves the story readable without WebGL.
- **Moving through it:** wheel or trackpad (one step per gesture), swipe,
  arrow keys / Space / Home / End, the chapter ruler, the Index sheet, or Play
  (8 s per chapter). Each chapter has its own URL hash, e.g. `/#research`.
- **Light that tells the story:** `warmth = chapter / 8` takes the stage from
  cool blue hour (verdigris air, a low cool key light) to warm first light (a
  copper glow, the key light climbed like a rising sun): [`StageGlow`](src/components/career/StageGlow.tsx)
  and `StageLights` in Scene.tsx. Case studies open in the light of the
  chapter they belong to (`warmthForProject`).
- **Opening:** on the way in, the blocks first spell **UB** with the line
  "Every product starts as scattered pieces." (`opening` in story.ts, the
  `initials` formation), then break into the story. Once per browser session,
  never on deep links or with reduced motion; any scroll, key or click skips it.
- **Lessons and proof points:** each chapter can carry a `lesson` (set under
  the headline as a serif pull-quote) and a `proof` fact from `about.stats`
  (counted up in the detail column). Lessons come from the case studies' own
  words; the Freelance and Product lines are written from the experience notes.
- **Finale:** in the last chapter, drag the copper piece into the cube's empty
  corner (or tap it) and it snaps in, the light bursts, and the contact options
  take over the detail column. Email stays visible throughout for anyone who
  doesn't play.
- Reduced motion: blocks and camera jump straight to each form.

## Editing content
**All copy, projects, and links live in one file:** [`src/data/content.ts`](src/data/content.ts).
Change the name, role, bio, stats, project details, and social links there — no
component edits needed.

### Project images
Set `coverImage` on a project (a path under `public/`) to replace its gradient
placeholder, and `image` / `imageAlt` on any of its `sections` to illustrate
the case study. See the dispatcher console project for an example.

## Sections
Navbar (with theme toggle) · Hero (interactive particle field) · About (marquee + stats) · Skills · Experience & Education · Selected Work · Contact · Footer

## The motion system: "signal from noise"
### The story field
[`StoryField.tsx`](src/components/story/StoryField.tsx) is one WebGL particle
system, fixed behind every page and mounted once in [`App.tsx`](src/App.tsx).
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
Every project opens a full case-study page ([`ProjectPage.tsx`](src/pages/ProjectPage.tsx)),
from the story's Selected work towers, its chapter links, the Index, or the
classic site's cards: a client/role/timeline/tools grid, cover, overview,
challenge/approach/results, numbered deep-dive sections with a contents rail,
and prev/next project navigation.
- Routing is client-side via `react-router-dom` (`src/App.tsx`).
- Case-study copy lives alongside each project's other fields in
  [`src/data/content.ts`](src/data/content.ts) (`tags`, `client`, `timeline`,
  `overview`, `challenge`, `approach`, `results`, `sections`).
- Add a project: append an entry to the `projects` array with a unique `slug` —
  the card, detail page, and prev/next navigation all pick it up automatically.
  The story's Selected work chapter has one tower per project and is built
  for six; a different count needs the `work` formation in
  [`formations.ts`](src/components/career/formations.ts) adjusted (64 blocks).

## Theming (light / dark)
- Toggle lives in the navbar; choice is saved to `localStorage` and defaults to
  the visitor's system preference. An inline script in `index.html` applies the
  theme before first paint (no flash).
- Colors are one explicit token per semantic role, defined for both themes
  in [`src/index.css`](src/index.css) and mapped to Tailwind
  ([`tailwind.config.js`](tailwind.config.js)). The theme swaps surface and
  ink; it never changes the meaning of the design.

  Palette **"First Light"**: ink and bone neutrals carry almost every pixel;
  **copper** is the one accent (the serif word in each headline, the active
  ruler step, markers, links on hover, focus ring, selection, single 3D
  blocks); **verdigris**, copper's patina, is kept to light and atmosphere
  (the blue-hour glow, the 3D rim light) and /classic secondary accents.

  | Token | Role | Light | Dark |
  |---|---|---|---|
  | `ink` | page background | bone `#F5F2EC` | graphite `#121417` |
  | `surface` | cards, caption | `#FCFAF6` | `#1A1D21` |
  | `paper` | headlines | ink `#16181B` | bone `#F4F1EA` |
  | `body` | paragraphs, bullets | `#3B3D40` | `#CEC9BF` |
  | `muted` | labels, metadata | `#5E5F61` | `#A19C92` |
  | `accent` / `accent-2` | copper / verdigris | `#9A4A24` / `#2F665E` | `#E59E76` / `#8DBAB2` |
  | `line-strong` | interactive boundaries | `#8A877F` | `#6B7078` |
  | `line` | decorative dividers | `#DDD8CF` | `#2A2E33` |

  Every text role clears WCAG AA on both the background and the card surface
  (headlines ≥ 15:1, body ≥ 9.7:1, labels ≥ 5.7:1, copper ≥ 5.5:1;
  interactive boundaries ≥ 3.2:1), including at the brightest point of the
  stage glow and on the label backdrops over the 3D scene.
  Don't tint text with opacity (`text-paper/80`); pick the role instead.
- Buttons: dark fill with light text in light mode, light fill with dark text
  in dark mode (`bg-paper text-ink`).
- Text blocks marked `data-quiet` (or `<Reveal quiet>`) keep the particle field
  clear behind them, so decoration never sits under body copy or labels.
- The story field ([`StoryField.tsx`](src/components/story/StoryField.tsx))
  recolours live on theme switch with the same roles in both themes: mostly
  neutral ink particles, a minority in copper and verdigris, pulses in copper. Light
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
- Client-side navigation (e.g. Home → a project page → back) resets scroll to
  the top (see [`useRouteScrollFix.ts`](src/hooks/useRouteScrollFix.ts)), and
  the new page comes into focus. `scrollToHash()` also calls
  `lenis.resize()` before scrolling, since Lenis caches the page's scroll
  limit and a stale (too-small) limit from a shorter previous page would
  otherwise clamp the scroll short of its target.
- Deploy anywhere static: Vercel, Netlify, or GitHub Pages (`dist/`). Since
  this is a client-side-routed SPA, configure your host to rewrite unknown
  paths (e.g. `/work/website-qa`) back to `index.html`.
