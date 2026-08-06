# The Arc — design review and plan

A review of the app across every domain that matters for shipping it, and the plan
that was implemented in response. Written as a working document: findings first,
then the system, then the decisions that follow from it.

---

## 1. What this thing is

A single-page personal manifesto, installable as a PWA, hosted on GitHub Pages,
dependency-free. It is organised as a code of laws, a decision filter, and a
catalogue of failure modes.

The brief that follows from that: **this is a working document, not a landing
page.** Its job is to be re-read and used, not admired once. Closer in kind to a
field manual or a legal code than to a marketing site. Every decision below is
measured against that.

The design also has to honour what is already here. The bronze-on-basalt palette,
Literata, the arc diagram and the ledger layout are the project's identity, not
placeholders. This is an evolution of that system, not a replacement.

---

## 2. Findings

### Information architecture

| | Finding |
|---|---|
| **A1** | **Three competing numbering systems for the same five chapters.** The mobile menu numbers them `01–05`; the chapter headings use `00, I, II, III, IV`; the desktop nav uses none. The heading indices are also off-by-one against the menu, so "chapter II" means two different chapters depending on where you look. |
| **A2** | **Nothing below chapter level is addressable.** Seven laws and five gates, none linkable. For a document whose whole purpose is to be quoted back at yourself, that is the central miss. |
| **A3** | **The arc diagram is drawn twice**, ~2 KB of duplicated SVG, and the second instance sits directly above a list that says the same thing in words. Repetition without addition. |
| **A4** | **Antidotes are stranded.** Each reversal ends with "Antidote: Law 7" as plain prose. The document contains its own cross-reference graph and does not use it. |

### Navigation and interaction

| | Finding |
|---|---|
| **B1** | **Navigation is `<button>` + `scrollIntoView` instead of links.** No URL updates, no deep links, no open-in-new-tab, no copyable section address, nothing without JS. The manifest's own shortcuts (`./#code`) point at anchors the nav itself refuses to use. |
| **B2** | **The mobile menu declares `role="dialog" aria-modal="true"` with no focus trap** and no close control inside it. It announces a contract it does not keep. |
| **B3** | **The "active manifesto" claim is inert.** The page describes a five-gate decision filter and a per-law self-test, then offers no way to actually run either. The strongest thing in the subject's world is sitting on the page as prose. |

### Accessibility

| | Finding |
|---|---|
| **C1** | **Contrast failure.** Diagram axis labels use `#756e62` on `#0d100d` — **3.79:1** at 9px, below the 4.5:1 required. `--ink-muted` (`#958d7f`, 5.83:1) passes but with no margin. |
| **C2** | **Diagram colours are hardcoded** as SVG presentation attributes (`fill="#0d100d"`, `stroke="#c59655"`, …), duplicating and silently overriding the token system. Two sources of truth for the same colours. |
| **C3** | Footer sets a manifesto line as `<h2>`. It is a pull-quote, not a section heading. |
| **C4** | No focus management after in-page navigation — focus stays on the button while the viewport moves elsewhere. |

### Performance and offline

| | Finding |
|---|---|
| **D1** | **Fonts come from Google Fonts** — render-blocking, two extra origins, a third-party dependency in a document about self-sufficiency. Worse: an installed PWA opened offline before the font cache is warm falls back to Georgia. The offline promise is only half kept. |
| **D2** | **Service worker is cache-first with a manually bumped version.** A deployed change is invisible until the version string is edited by hand, and there is no update path for a client already running — no `updatefound` handling, no prompt, no reload. |
| **D3** | Three font families requested; one of them (IBM Plex Sans) does about 60% of the reading and adds the least character. |

### PWA

| | Finding |
|---|---|
| **E1** | **The app is very likely not installable on Android.** Chrome requires a raster icon of at least 192px; the manifest ships a lone SVG. The `beforeinstallprompt` handler and its Install button probably never fire on the platform where install matters most. |
| **E2** | `purpose: "any maskable"` on an icon with no safe-zone padding — an adaptive-icon mask will crop into the mark. |
| **E3** | No `apple-touch-icon`, no manifest `screenshots`, `categories`, `lang`, or `dir`. |

### SEO and metadata

| | Finding |
|---|---|
| **F1** | **`og:image` points at `/screenshots/desktop.png`, which does not exist.** Every share renders as a bare link. |
| **F2** | No structured data, no `robots.txt`, no sitemap. |
| **F3** | The description is repeated verbatim three times and drops the word "active" — the one word that distinguishes this from any other manifesto. |

### Code architecture

| | Finding |
|---|---|
| **G1** | **`styles.css` is one 18 KB line; `index.html` is one 22 KB line.** Hand-minified source with no build step, in a document whose own footer says "revise freely". The format actively fights the stated purpose. Gzip makes the saving worth roughly nothing. |
| **G2** | **The stylesheet has an appended patch block that fights the code above it.** `.hero__figure` width, `.chapter-heading__index` margin and three media queries are each declared twice, later value silently winning. |
| **G3** | **~15 dead rules** for a `.arc-seal` component that no longer exists in the markup. |
| **G4** | `app.js` is half minified, half formatted — two styles in 50 lines. |

### Copy

| | Finding |
|---|---|
| **H1** | "Three layers · seven laws · five gates" — there are no layers. There are three **stages**. The one factual claim in the caption is wrong. |
| **H2** | Archetype marks read `/ O` and `/ S`. The reader has to decode a legend that is not provided. |
| **H3** | Chapter decks are inconsistent — chapters II and IV have one, I, III and V do not, with no rule behind which. |
| **H4** | An "active manifesto" that is "revised freely" shows no revision date. The status indicator asserts currency and provides no evidence for it. |
| **H5** | The offline page drops the document's voice entirely and reads like a browser error. |

---

## 3. The system

### Colour

Dark, single-theme, and committed. This is a document read at night; the ground
is the identity, and a light variant would be a different object. The neutral is
inherited: a near-black carrying a green bias, so it reads as chosen rather than
as `#111`.

| Token | Value | Role | On canvas |
|---|---|---|---|
| `--basalt` | `#0d100d` | canvas | — |
| `--basalt-deep` | `#080a08` | recesses, overlay, scrollbar track | — |
| `--slate` / `--slate-raised` | `#141813` / `#191e18` | raised surfaces | — |
| `--ink` | `#efe9dd` | primary text | 15.83:1 |
| `--ink-soft` | `#c9c1b1` | secondary text | 10.71:1 |
| `--ink-muted` | `#9e9687` | body prose | 6.53:1 |
| `--ink-faint` | `#8d8576` | smallest mono labels | 5.24:1 |
| `--bronze` | `#c8994f` | accent — structure, numerals, rules | 7.41:1 |
| `--bronze-bright` | `#e3be7c` | accent — interactive, focus | 10.87:1 |
| `--clear` | `#86a175` | **semantic**: gate cleared | 6.72:1 |
| `--flag` | `#cd7f68` | **semantic**: counterfeit, gate failed | 6.23:1 |

Three notes with rules, not one accent pop: **bronze is structural**, olive and
rust are **semantic only** and never decorate. Every text token clears WCAG AA on
both the canvas and raised surfaces; every one is verified, not estimated.
Interactive borders use `--bronze` or `--ink-faint` so control edges clear 3:1;
decorative hairlines stay below that deliberately, since they carry no meaning.

### Type

Two families, down from three.

- **Literata** (variable, `opsz 7–72`, `wght 400–600`, plus italic) — display,
  headings, body, quotes. The optical-size axis is the point: display sizes get
  the tight high-contrast cut, body text gets the sturdy one, from one file.
- **IBM Plex Mono** (400/500) — the instrument face. Numerals, eyebrows, labels,
  axis text, status, controls. Small, uppercase, letterspaced.

**The deliberate risk:** running the body in the serif rather than a UI sans. A
sans would be safer and would read as a website. One reading face across its full
optical range, with a monospace for marginalia, reads as a document — which is
what this is. Both are self-hosted as latin-subset woff2, so the offline promise
is kept and no third party is involved.

### Layout

**A ledger, not a landing page.** A two-column spine runs the length of the
document: a narrow left rail carrying mono numerals and eyebrows, and a content
column capped near a 66-character measure. Chapters are divided by hairlines that
run full-bleed past the content edge, so the page reads as ruled stock. Wide
artifacts — the arc diagram, the reversal ledger, the filter — break the rail and
take the full content width. On small screens the rail folds into an inline
eyebrow above each heading; the numeral never disappears, because the numbering
*is* the structure.

---

## 4. Decisions

**One numbering system** (fixes A1). Chapters are `I–V` everywhere — nav, menu,
headings. Within them, numbering is used only where order carries meaning:
laws `01–07` and gates `01–05` are enumerated and ordered (gate 01 is explicitly
"the first gate, always"); stages are `I–III` because they are a true sequence.
Reversals get no numbers, because they are a set, not a sequence — they are keyed
by the virtue they counterfeit.

**Everything addressable** (A2, B1). Navigation becomes real anchors. Every law
and gate gets a stable `id` and a hover-revealed permalink. The URL updates as
you move.

**The diagram earns its second appearance or loses it** (A3). It loses it. The
hero keeps the full arc map as the thesis image; the north-star section drops the
duplicate and gives the three stages a stepped ledger treatment instead.

**The cross-reference graph gets used** (A4). Each reversal carries an explicit
`Antidote` field linking to the law that corrects it.

**The filter becomes an instrument** (B3). The five gates stay as prose, and gain
a runner: name what you are weighing, answer five questions, get a verdict you can
copy. Progressive enhancement — hidden without JS, no storage, no network, no
data leaves the page. This is the "active" in "active manifesto", made real.

**Diagram colours move into tokens** (C2), the failing label colour is retired
(C1), fonts are self-hosted (D1, D3), the service worker moves to
stale-while-revalidate with a real update prompt (D2), PNG icons ship at 192/512
plus a padded maskable and an apple-touch-icon (E1, E2), and the `og:image` is a
genuine screenshot of the built page rather than a promise (F1).

**Source becomes readable** (G1–G4). Readable HTML, CSS and JS with comments.
The stylesheet is organised with `@layer tokens, base, layout, components,
utilities` so the cascade is structural rather than accidental — which is what
actually fixes the duplicate-declaration class of bug, not just the current
instances of it. Dead rules deleted.

**Copy** (H1–H5). "Three stages · seven laws · five gates". Archetype marks
become `OPERATOR` and `STEWARD`. Every chapter gets a deck. A revision line gives
the status indicator something to stand on. The offline page speaks in the
document's voice.

One thing deliberately left alone: the footer's "The Connector remains the
deliberate import." It is private shorthand whose referent is not in the document.
Rewriting it would mean inventing meaning, so the wording is untouched and only
its framing improved — it now sits under a labelled `Standing note`. Worth the
author deciding whether the reader is meant to understand it.
