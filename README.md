# The Arc

An active personal manifesto, built as a progressive web app: seven laws of governed
capability, five gates before action, and the counterfeit each virtue turns into.

**https://benwassa.github.io/arc/**

Vite + React + TypeScript. No third-party requests at runtime — fonts are self-hosted and
nothing is sent anywhere.

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173/arc/
```

| Script | What it does |
|---|---|
| `npm run dev` | Dev server, with the service worker enabled |
| `npm run build` | Typecheck, then build to `dist/` |
| `npm run preview` | Serve the production build |
| `npm run typecheck` | `tsc` only |
| `npm run lint` | ESLint |
| `npm run format` | Prettier, write |

## Layout

| Path | What it is |
|---|---|
| `src/content/` | **The manifesto.** All prose lives here as typed data. |
| `src/types/content.ts` | The shape of every content type. |
| `src/components/layout/` | Header, chapter nav and overlay menu, footer. |
| `src/components/chapters/` | One component per chapter, plus the arc diagram. |
| `src/components/runner/` | The interactive filter: state machine and its steps. |
| `src/components/pwa/` | Install, offline, and update-available chrome. |
| `src/hooks/` | One hook per behaviour — progress, active chapter, menu, clipboard. |
| `src/styles/global.css` | The design system and every component, organised in `@layer`s. |
| `src/sw/sw.ts` | Offline cache and the update prompt. |
| `public/` | Fonts, icons, screenshots, manifest, `offline.html`. |
| `DESIGN.md` | The design review and the plan behind the current build. |

## Editing the manifesto

Content is data, not markup. Each chapter renders whatever its content module exports, so
adding an entry is a matter of adding an object.

**Add a law** — append to `LAWS` in `src/content/laws.ts` with the next `id` (`law-08`) and
`number`. Each law carries its self-test; that is the operative half, so do not leave it out.

**Add a gate** — append to `GATES` in `src/content/gates.ts`. Gates are ordered and the order
is load-bearing, so a new gate goes where its weight puts it, and the numbers below it shift.
One entry serves both the readable list and the runner: `title`/`body` are how it reads, and
`question`/`hint`/`short`/`clear`/`flag` are how the runner asks it.

**Change a verdict** — `src/content/verdicts.ts`. They are evaluated in order, so severity
ranks top to bottom.

**Change a colour or a size** — every value lives in the `tokens` layer at the top of
`src/styles/global.css`. Nothing below it hardcodes a colour, the arc diagram included. If you
change an ink or accent value, re-check contrast: every text token is currently at or above
WCAG AA on both the canvas and raised surfaces.

**Update the revision date** — `SITE.revision` in `src/content/site.ts`, and `dateModified` in
the JSON-LD block in `index.html`. It is the evidence behind the "active" claim.

## Shipping a revision

Push to `main`. `.github/workflows/pages.yml` typechecks, lints, builds, and deploys `dist/`.

Readers with the app installed do not have to do anything. Assets are content-hashed and
precached, so a revision is a new URL; when a new service worker is waiting, the running page
offers a **New revision available · Reload** prompt rather than swapping the document out from
under someone mid-read.

## Browser support

Modern evergreen browsers. The page has a print stylesheet, because a manifesto is a thing
people print.
