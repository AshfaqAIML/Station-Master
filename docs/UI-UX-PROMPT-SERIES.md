# Station Master — UI/UX Prompt Series (Visual Refresh v2)

> **Purpose.** The v1 redesign ("Academic Minimalism with a Navy Accent") is structurally sound but
> visually flat: pure-white surfaces, hairline borders, no depth, no warmth, no brand personality.
> This document is a series of ten self-contained prompts that retune the existing system into
> **"Railway Heritage — Editorial Warmth"**: warm paper surfaces, deep railway navy, a saffron-gold
> accent nodding to the Indian Railways, and a serif display face for headings.
>
> **How to use.** Prompts are ordered and cumulative. Each one names the exact files to touch, the
> concrete values to apply, and an acceptance gate. They can be executed by a designer or an AI
> coding agent one by one, or in a single pass. All existing behaviour (hash routing, Practice Mode,
> KaTeX pipeline, answer-key authority, dark mode, drawer navigation) must keep working —
> **no feature removal, no content invention, no markup-breaking changes**.

**Direction change at a glance**

| Aspect | v1 — Academic Minimalism | v2 — Railway Heritage / Editorial Warmth |
| --- | --- | --- |
| Canvas | `#ffffff`, cool grays | Warm paper `#FBF9F4`, sand tints |
| Primary | Navy `#16386b` (flat) | Railway navy `#1D3C78` with gradient depth |
| Accent | None (navy only) | Saffron gold `#E39A2D` (graphics) / `#9A6700` (text-safe) |
| Headings | Inter everywhere | **Fraunces** serif display + Inter UI |
| Surfaces | 1px hairline borders, no shadows | Layered soft shadows, 14–18px radii |
| Landing | Plain white page, small text block | Full navy hero panel with pattern, stats, saffron CTA |
| Motion | Minimal | Card lift, button press, smooth theme cross-fade (reduced-motion safe) |
| Dark mode | Cold charcoal | Warm ink `#12161F`, same saffron accent |

**Files in scope:** `assets/css/station-master.css` (all prompts), `home.md` (P3),
`index.html` (P1, P7), `assets/img/favicon.svg` (P2). `assets/js/station-master.js` is **not**
modified — all hooks (`.sm-*` classes, `#sm-*` ids) are preserved verbatim.

---

## P1 — Design foundation: warm paper, railway navy, saffron accent

**Goal.** Replace the token set so every downstream component inherits warmth and depth.
Pure-white, borderless-flat surfaces are the main reason the site looks plain.

**Do this.**
1. In `assets/css/station-master.css` §01 Tokens, retune:
   - Surfaces: `--sm-bg: #FBF9F4`, `--sm-bg-alt: #F3EFE7`, `--sm-bg-muted: #EAE4D8`.
   - Ink: `--sm-text: #212B3B`, `--sm-text-2: #5B6478`, `--sm-text-3: #8A92A6`.
   - Navy: `--sm-navy: #1D3C78`, `--sm-navy-strong: #14294F`, `--sm-navy-wash: #E9EEF9`,
     `--sm-navy-border: #C9D7EF`; links stay `#1D5CAD` / `#163F7D`.
   - New accent tokens: `--sm-gold: #E39A2D` (graphics/fills only),
     `--sm-gold-ink: #9A6700` (text-safe), `--sm-gold-wash: #FBF0DC`, `--sm-gold-border: #EBD9B4`.
   - Status: green `#1F7A4D` / wash `#E8F4EC` / border `#C8E3D2`; amber `#9A6700` / `#FBF0DC` /
     `#EBD9B4`; red `#B3372F` / `#FBEDEC` / `#F0CFCC`.
   - Borders (warm): `--sm-border: #E4DFD3`, `--sm-border-2: #D2CCBD`.
   - Shadows (layered, warm-tinted):
     `--sm-shadow-sm: 0 1px 2px rgba(31,26,18,.05)`;
     `--sm-shadow-md: 0 1px 2px rgba(31,26,18,.05), 0 6px 16px -6px rgba(31,26,18,.10)`;
     `--sm-shadow-lg: 0 2px 4px rgba(31,26,18,.05), 0 16px 32px -12px rgba(31,26,18,.16)`.
   - Radii: `--sm-r-sm: 8px`, `--sm-r-md: 10px`, `--sm-r-lg: 14px`.
   - Type: add `--sm-font-display: 'Fraunces Variable', 'Iowan Old Style', Georgia, 'Times New Roman', serif`.
2. In `index.html`, add
   `<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource-variable/fraunces@5.1.0/index.css">`
   next to the Inter link; set `themeColor` to `#FBF9F4` (light) and `#12161F` (dark);
   update the Docsify `themeColor` config to `#1D3C78`.

**Accept.** Body background is warm paper, not white. No selector outside §01/§16 references the
old hex values. All JS hooks untouched.

---

## P2 — Brand chrome: header, sidebar, favicon

**Goal.** Make the persistent chrome feel branded and warm instead of generic.

**Do this.**
1. Header: keep the fixed glass bar, warm-tint it
   (`background: color-mix(in srgb, var(--sm-bg) 92%, transparent)`; blur 14px), border-bottom
   `var(--sm-border)`.
2. Brand glyph: 28px rounded square with gradient
   `linear-gradient(135deg, #14294F, #2A4E96)`; white book icon; `border-radius: 8px`.
3. Sidebar: surface `#F6F2EA` (one step deeper than the page), border-right `var(--sm-border)`;
   active item = navy text on `--sm-navy-wash` with `font-weight: 600` **plus** a 3px rounded
   navy bar on the left edge of the link (pseudo-element); group labels keep the uppercase style
   with saffron-tinted hover.
4. Search input: white surface, warm border, saffron focus ring
   (`box-shadow: 0 0 0 3px var(--sm-gold-wash)`; border `#C9A24B`).
5. Favicon: keep the book, put it on the navy gradient with a saffron bookmark line, radius 14.

**Accept.** Sidebar is visibly a distinct warm panel; active nav item reads at a glance; focus ring
on search is gold, not gray.

---

## P3 — Landing hero: the one big first impression

**Goal.** The homepage must land. Replace the small text block with a full-width navy hero panel
containing the kicker, serif display headline, sub-copy, stat chips and CTAs.

**Do this.**
1. Restructure `home.md`: move the stat strip and the primary/secondary CTAs **inside** the
   `.sm-hero` panel (keep the same numbers: 12 subjects · 110 lessons · 60 sets / 1,500
   questions · 1,037 diagrams — verified figures only).
2. Style `.sm-hero` as a rounded 18px panel:
   - background: `linear-gradient(140deg, #14294F 0%, #1D3C78 55%, #2A4E96 100%)` plus a subtle
     repeating diagonal line pattern (SVG data-URI, ~4% white opacity) and a radial saffron glow
     (`rgba(227,154,45,.16)`) in the top-right;
   - padding: `48px 48px 40px` desktop, `28px 22px` mobile;
   - kicker: saffron `#E8B45A`, 12px, 0.14em uppercase tracking;
   - headline: `--sm-font-display`, `clamp(2rem, 4vw, 2.8rem)`, weight 560, paper white `#F6F1E7`;
   - sub-copy: `#C9D4EA`, 17px, max 62ch;
   - stat chips: `rgba(255,255,255,.07)` surface, `1px solid rgba(255,255,255,.14)` border, serif
     numerals in white, 12.5px warm labels;
   - primary CTA: saffron `#E39A2D` with ink text `#241B06` (AA ≥ 7:1), hover darkens and lifts;
     secondary CTA: transparent with `1px solid rgba(255,255,255,.35)` border, white text.
3. Below the hero keep the quick-action buttons row (secondary buttons on paper).

**Accept.** At 1280px the hero fills the content column edge-to-edge of the prose measure with
comfortable padding; at 375px it stacks without horizontal scroll; headline renders in the serif
face; all four stats and both CTAs present and keyboard-focusable.

---

## P4 — Card system: depth, hierarchy, hover life

**Goal.** Subject and question-bank cards are the main navigation surface — they must invite a
click and communicate hierarchy.

**Do this.**
1. `.sm-card`: white surface `#FFFFFF`, `1px solid var(--sm-border)`, radius `--sm-r-lg`,
   default shadow `--sm-shadow-sm`.
2. Hover/focus-visible: `transform: translateY(-2px)`, shadow grows to `--sm-shadow-lg`,
   border-color `--sm-navy-border)`; transition `0.18s var(--sm-ease)`.
3. `.sm-card-num`: serif font, 13px, navy on navy-wash chip, radius 6px.
4. `.sm-card-title`: 15.5px, weight 620; `.sm-card-desc` 13px `--sm-text-2`.
5. `.sm-card-meta`: top border hairline, 10px padding-top, sits at the card bottom.
6. Badges keep their variants (`accent`/`success`/`warning`/`danger`) on the new warm washes;
   default badge = sand `--sm-bg-muted` with `--sm-text-2`.
7. Grid gap 16px; single column below 768px (unchanged), but allow 2-up from 640px–768px.

**Accept.** Cards visibly lift on hover with a soft shadow bloom; number chips render in serif;
badge colors still map 1:1 to their meaning.

---

## P5 — Long-form content: editorial typography, warm tables, callouts, figures

**Goal.** Lesson pages (the bulk of the site) should read like a well-set textbook.

**Do this.**
1. `h1/h2/h3` switch to `--sm-font-display` (weights 600/560/560, tracking −0.01em);
   body stays Inter 16px/1.7; `strong` 640.
2. `h2` keeps a bottom rule, now `1px solid var(--sm-border)` with an 28px saffron underline
   segment under the first 3 characters via a `::after` on a wrapping span is NOT allowed
   (no markup change) — instead give `h2` a `border-bottom` plus
   `background: linear-gradient(var(--sm-gold), var(--sm-gold)) left bottom / 56px 2px no-repeat`
   with `padding-bottom: 12px` for the accent segment.
3. Blockquote: sand wash `--sm-bg-alt`, 3px navy left bar, radius 0 10px 10px 0.
4. Tables: th row = sand `--sm-bg-alt`, 11.5px uppercase, `--sm-text-2`; row hover =
   `color-mix(in srgb, var(--sm-bg-alt) 60%, transparent)`; wrapper keeps radius 14 + warm border +
   `--sm-shadow-sm`.
5. Callouts (`.sm-callout` variants): radius 12, warm washes, 3px left bars — objectives navy,
   test white-on-navy-border, mistakes amber, summary green, prereq/terms sand; titles 1.02rem.
6. Figures: white plate, warm border, `--sm-shadow-sm`, radius 14; the "Figure" label uses
   saffron-ink `#9A6700`.
7. Code blocks: deep navy `#10192B` with warm-white text (unchanged behaviour); inline code on
   sand `--sm-bg-muted`.
8. Pager: card-style with hover lift + navy border; labels keep uppercase style.

**Accept.** A lesson page shows serif headings, gold h2 accent, warm tables and callouts; KaTeX
display blocks still scroll horizontally on narrow screens; no layout shift from the font swap
(`font-display: swap` already set by Fontsource).

---

## P6 — Practice Mode: exam-day polish

**Goal.** Make the CBT practice surface feel like a real exam interface: confident selected
states, unmistakable correct/wrong feedback, a celebratory but restrained result panel.

**Do this.**
1. `.sm-practice-bar`: `--sm-navy-wash` with 1px `--sm-navy-border`, radius 14; title navy 650.
2. Options: white surface, `1px solid var(--sm-border-2)`, radius 10; hover = navy border +
   navy-wash; selected = 1.5px navy border, navy-wash fill, key circle filled navy/white.
3. Checked states: correct = green border + green wash + green key fill; wrong = red equivalents;
   others dimmed to 0.6. Explanation panel: sand wash with navy left bar, "Explanation" label
   saffron-ink.
4. Palette buttons: radius 8; answered = navy fill white text; marked = amber ring dot (keep);
   correct/wrong fills green/red; skipped 0.55 opacity.
5. Result panel: header = `linear-gradient(135deg, #14294F, #2A4E96)` with white title and a
   larger score line (15.5px, weight 650, full opacity); stats grid keeps borders; footer links on
   sand wash.
6. Switch: track navy when on; knob shadow softens.

**Accept.** Full practice flow (select → mark → check → retry) still works with localStorage
restore; every state is distinguishable by color AND text/shape (never color alone); contrast of
white-on-navy fills ≥ 4.5:1.

---

## P7 — Dark mode: warm ink, not cold charcoal

**Do this.** Retune `html[data-sm-theme='dark']`:
`--sm-bg: #12161F`, `--sm-bg-alt: #1A2029`, `--sm-bg-muted: #232B37`, text `#E8E6E1` /
`#A7AEBD` / `#737B8C`; navy accents brighten (`--sm-navy: #8FB3E8`, wash `#1C2740`, border
`#31456B`); gold `#E8B45A` for accents, wash `#2A2312`, border `#4E3F1E`; green `#6CC79A`,
red `#E98D85` with their washes; borders `#242D3C` / `#333E52`; shadows deepen to 0.5 alpha;
primary buttons in dark mode use `#2E4F94` fill with white text; figure plates stay light.
Theme toggle cross-fades via a 0.25s transition on `body` background/color.

**Accept.** No leftover cold-gray tokens; hero panel renders with the same gradient (slightly
deepened); practice states keep AA contrast; `prefers-color-scheme` fallback unchanged.

---

## P8 — Motion & micro-interactions (reduced-motion safe)

**Do this.** Standardise on `--sm-ease: cubic-bezier(0.2, 0.6, 0.25, 1)` and 140–200ms windows:
buttons `:active { transform: translateY(1px) }`; primary button hover lifts 1px with shadow;
cards lift 2px (P4); sidebar links and TOC entries transition color/background only; theme
cross-fade on `body`; keep the existing `prefers-reduced-motion` kill-switch block as the last
word (it already zeroes all animations/transitions).

**Accept.** Nothing animates when the OS requests reduced motion; no transition exceeds 250ms.

---

## P9 — Responsive & touch pass

**Do this.** Keep the existing 1440/1080/900/768/400 breakpoints and drawer behaviour; retune only:
hero padding clamp; stat chips wrap 2×2 below 640px; quick actions full-width below 400px;
`.sm-q` padding 16px and option rows keep ≥44px touch height on mobile; card grid allows 2-up
(≥640px) before collapsing to 1-up.

**Accept.** 375 / 768 / 1280 / 1600 viewports: no horizontal scroll, no clipped text, drawer +
backdrop + swipe area work as before.

---

## P10 — Accessibility & QA gate

**Do this.**
1. Programmatic WCAG 2.2 AA contrast check over every token pair used for text
   (body, links, muted text, badge text on wash, white on navy, ink on saffron, dark-mode set).
2. Keyboard walk: skip-link → header actions → sidebar → content → practice controls; focus rings
   remain 2px `--sm-focus` with 2px offset everywhere.
3. Console gate: zero errors on Home, a math lesson (KaTeX), and a question set (Practice Mode),
   in both themes.
4. Regression: KaTeX delimiter pipeline, TOC scroll-spy, breadcrumbs, prev/next pager, search,
   copy-code, print stylesheet — all still functioning.

**Accept.** All contrast pairs ≥ 4.5:1 (≥ 3:1 for ≥24px bold display text); console clean;
no functional regressions; report results in `docs/UI-REDESIGN-QA-REPORT.md`.

---

*Implementation note: prompts P1–P9 were implemented in a single pass over
`assets/css/station-master.css` + `home.md` + `index.html` + `assets/img/favicon.svg`.
The enhancement layer JS received exactly one surgical change — `resetPractice()` now
syncs the `sm-practice-checked` class off the root on retry — which, together with new
sibling-combinator selectors, repairs a latent v1 defect where correct/wrong option
colours never rendered (question cards are siblings of the practice root, not
descendants). All other JS behaviour is unchanged.*
