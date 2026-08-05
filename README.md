# The Arc

An active personal manifesto, built as a dependency-free progressive web app:
seven laws of governed capability, five gates before action, and the counterfeit
each virtue turns into.

**https://benwassa.github.io/arc/**

No build step, no framework, no third-party requests at runtime. Edit the files,
push to `main`, and GitHub Pages deploys.

## Files

| Path | What it is |
|---|---|
| `index.html` | The manifesto. All content lives here. |
| `styles.css` | The design system and every component, organised in `@layer`s. |
| `app.js` | Navigation, the filter runner, and the app shell. All enhancement. |
| `sw.js` | Offline cache and the update prompt. |
| `offline.html` | Shown only before anything has been cached. |
| `manifest.webmanifest` | Install metadata. |
| `fonts/` | Latin-subset Literata and IBM Plex Mono, self-hosted. |
| `icons/`, `icon.svg` | App icons, including the padded maskable variant. |
| `screenshots/` | Manifest screenshots and the social card. |
| `DESIGN.md` | The design review and the plan behind the current build. |

## Editing the manifesto

Everything readable is plain HTML in `index.html`. The patterns to follow:

**Add a law** — copy an existing `<li class="law rail">` into `<ol class="laws">`,
give it the next `id` (`law-08`), update the `law__number`, and point its
`permalink` at the new id. Each law carries its self-test in the `law__test`
aside; that is the operative half, so do not leave it out.

**Add a gate** — same shape inside `<ol class="gates">`. Gates are ordered and
the order is load-bearing, so a new gate goes where its weight puts it, and the
numbers below it shift.

**A new gate also belongs in the runner.** The interactive filter reads the
`GATES` array in `app.js`; add a matching entry with its `question`, `hint`,
`short` label for the verdict ledger, and the wording of its two answers. If the
new gate should change the headline verdict, add a rule to `VERDICTS` — they are
evaluated in order, so severity ranks top to bottom.

**Change a colour or a size** — every value lives in the `tokens` layer at the
top of `styles.css`. Nothing below it hardcodes a colour, the arc diagram
included. If you change an ink or accent value, re-check contrast: every text
token is currently at or above WCAG AA on both the canvas and raised surfaces.

**Update the revision date** — the footer `<time>` and `dateModified` in the
JSON-LD block. It is the evidence behind the "active" claim.

## Local preview

Service workers need HTTP, so open it through a server rather than from disk:

```bash
python3 -m http.server 8000
```

Then <http://localhost:8000>.

To see changes while a service worker is already installed, use a hard reload,
or DevTools → Application → Service Workers → Update on reload.

## Shipping a revision

Push to `main`. `.github/workflows/pages.yml` deploys the repository as-is.

Readers with the app installed do not have to do anything: assets are served
stale-while-revalidate, so a revision lands on their next visit. When the service
worker itself changes, bump `VERSION` in `sw.js` — the running page then offers
a **New revision available · Reload** prompt rather than swapping the document
out from under someone mid-read.

## Browser support

Modern evergreen browsers. The page degrades cleanly: with JavaScript disabled
it still reads, navigates, and prints — only the filter runner and the app-shell
chrome are missing. It also has a print stylesheet, because a manifesto is a
thing people print.
