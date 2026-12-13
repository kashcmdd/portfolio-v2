# portfolio-v2

A second, editorial portfolio: warm paper, a narrow reading column set in
Newsreader, a handwritten signature, and a project section that puts one plate
ahead of an index. It is deliberately lighter than the main site — React and
Vite only, no animation library, no video, no glass.

Published at https://kashcmdd.github.io/portfolio-v2/.

## Run

```bash
npm install
npm run dev     # http://localhost:3002
npm run build
npm run preview
npm run check   # build, then parity + browser smoke test
```

`npm run check` is what CI runs. The parity step diffs the hand-written
`<noscript>` block against `src/data.ts`; the smoke step drives the built site
in Chromium and asserts no axe violations in light, dark and mobile, the intro
skip rules, reduced motion, the no-JS page, the responsive image choice,
keyboard order during the intro, and no horizontal overflow at 320px.

## Notes

- The contents are a trimmed copy of `src/data/portfolioData.ts` from the main
  portfolio (`src/data.ts` here). Project and journal links point at the
  canonical pages there, so this site is a front door, not a second source of
  truth. Update both when a project changes.
- Images ship as WebP at 208, 592 and 1184 px wide (`name-208.webp` and so on)
  and the browser picks one from the `sizes` each slot declares. The full-size
  originals sit beside them as the source for re-exporting.
- The no-JavaScript version is the `<noscript>` block in `index.html`. It is
  hand-written, so keep it in step with `src/data.ts`; `npm run check` fails
  when the two drift.
- The last two blocks in `styles.css` cover print and forced colors. Print
  forces the light palette (paper has no dark mode), drops the fixed layers and
  prints link URLs; forced colors drops the flowers, whose SVG fills the system
  palette does not override.
- `public/404.html` is self-contained — Pages serves it for unknown paths, and
  those never load the app bundle.
- Fonts are self-hosted, subset to Latin plus the punctuation the copy uses, and
  split by job: Newsreader for everything read (regular and italic, both a
  single 400 weight, so emphasis is the italic alone), Inter variable for the
  interface, and JetBrains Mono for dates and tech lists. 100 kB in total,
  down from 197 kB when all four were variable. The signature is an SVG path
  generated from Alex Brush (SIL OFL; licences in `public/fonts/`), so the hero
  needs no script webfont.
- The flowers are SVG, not a photograph, and they stop moving under
  `prefers-reduced-motion`.
- The intro is skippable, leaves after five seconds, and does not mount at all
  for reduced-motion visitors.
