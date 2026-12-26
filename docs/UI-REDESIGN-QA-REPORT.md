# UI/UX Redesign – QA and Regression Report

**Date:** 25 December 2026
**Branch:** `redesign/ui-ux-transformation`
**Scope:** Functional QA, regression QA, visual QA, responsive and accessibility verification of the redesigned Docsify site, tested against a local static build of this branch.

---

## 1. Test method

- Local static serving of the repository with a no-cache server; every check executed in a real browser (Chromium) against the actual rendered application, not source inspection alone.
- Automated DOM probes across all 60 question sets, all 55 mathematics-bearing files, and 10 viewport widths (320–1920 px).
- Visual review of final screenshots with an independent vision model.
- Static verification of every relative link and every answer-key mapping with scripts run against the file tree.

## 2. Functional QA results

| Feature | Test | Result |
|---|---|---|
| Hash routing | Direct URL access to subjects, lessons, answer keys, question sets, docs | **Pass** – all routes render |
| Sidebar navigation | Group collapse/expand, keyboard (Enter/Space), auto-expand of active group, active highlighting | **Pass** |
| Sidebar wrapping | Long subject labels wrap; zero horizontal overflow after fix | **Pass** (fixed: docsify injects `white-space: nowrap` on sidebar links; overridden) |
| Breadcrumbs | Derived from live sidebar map + page H1 on every page type | **Pass** |
| Search | Query "place value" returned 41 results across subjects/lessons | **Pass** |
| Theme toggle | Light/dark switch, persistence across reload, figures keep light plates in dark mode | **Pass** |
| Reading progress | Docsify progress bar restyled; tracks scroll | **Pass** |
| On-page TOC | Right rail ≥1441 px with scroll-spy; collapsible block below; links scroll with header offset | **Pass** |
| Prev/next lesson pager | Derived from subject README lesson tables; verified navigation Division → Multiplication Tables; first/last lessons render single-sided | **Pass** |
| Figures | Wrapped in bordered plates with captions from alt text; click-to-zoom lightbox works inside figures; lazy loading | **Pass** |
| Tables | All tables wrapped in scrollable containers; no page-level overflow at any viewport | **Pass** |
| Mathematics (KaTeX) | **All 55 files with mathematics render; 0 KaTeX errors; 0 visible raw LaTeX** (see §4) | **Pass** |
| Practice Mode | Toggle on/off; option select/deselect; mark for review; palette states; check answers; results panel with correct/incorrect/unattempted/accuracy; per-question explanations; reset; session restore after refresh | **Pass** |
| Practice Mode coverage | **60/60 sets: 25 questions parsed, 4 options each, 100% answer-key coverage** (1,500 questions) | **Pass** |
| Answer integrity | Answers read at runtime from canonical answer-key files; no mappings stored or changed in the redesign | **Pass** (verified in §3) |
| 404 page | Unknown routes render the not-found page with working links | **Pass** |
| External links | Open in new tab with `noopener` | **Pass** |
| Console | Zero console errors on homepage, course home, subject index, subject page, lessons, question sets, answer keys, docs | **Pass** |

## 3. Regression QA (content preservation)

| Check | Method | Result |
|---|---|---|
| No lesson removed or reordered | Lesson lists parsed from all 12 subject READMEs before/after | **Unchanged** – 110 lessons, same order |
| No question or answer changed | All 60 sets re-verified against their answer keys: 25 questions/set, QID→option mapping identical to source | **Unchanged** |
| No answer key disconnected | Path convention verified for all 60 sets + all lesson answer keys | **Pass** |
| Relative links | 3,176 internal links scanned | 5 broken found: 2 fixed (PROJECT-STANDARDS image path; missing trig-345 SVG published), 3 are the known pending Chapter 110 PDF links (pre-existing, documented below) |
| SVG paths | All 1,005 embedded diagrams resolve; the one missing diagram was created and registered in the image index | **Pass** |
| PDF pipeline | No lesson Markdown was rewritten except the five mathematics repairs (delimiter syntax only, per the project's own notation standard) and no images were moved; the automated PDF workflow triggers are unchanged and valid (`branches: [main]`) | **Pass** |
| Git history | Branch created from `main`; no force operations; phase commits | **Pass** |

## 4. Mathematics rendering detail

- 50 files already used `\[...\]` / `\(...\)` delimiters: all render via KaTeX with the Markdown parser protected from the LaTeX (verified in-browser, file by file).
- 5 files (Arithmetic L001; Advanced Mathematics L009 + its key; Basic Science L005–L006) had **delimiter backslashes stripped in the source itself** (e.g. a bare `[ \frac{p}{q} ]`), which rendered as raw text on both the site and GitHub. Delimiters and stripped commands (`leq`) were restored mechanically; content is unchanged. All five now render with 0 errors and no visible raw LaTeX (65 / 63 / 25 / 28 / 28 KaTeX outputs respectively).
- `$$`/`$` delimiters specified by the project's notation standard are also supported for future content; current content contains zero `$` characters.

## 5. Responsive and accessibility results

| Viewport (px) | Horizontal overflow | Notes |
|---|---|---|
| 320 / 360 / 375 / 390 / 430 | **0** | Tables scroll internally; display equations scroll within their blocks; TOC becomes a collapsible block |
| 768 / 1024 / 1280 | **0** | Menu button visible ≤768; right rail hidden <1441 |
| 1440 / 1920 | **0** | Right-rail TOC visible ≥1441 |

Accessibility checks performed: skip-to-content link; `banner`/`Breadcrumb`/`switch`/`group` ARIA roles; `aria-pressed` on options and mark buttons; `aria-expanded` on collapsible groups and the menu button; visible 2 px focus ring on keyboard Tab (verified); touch targets ≥42–44 px on mobile; `prefers-reduced-motion` disables transitions; body text contrast 15.5:1, secondary text 5.6:1, navy accent 9.7:1 on white; figure alt text preserved; KaTeX renders hidden MathML for screen readers.

## 6. Visual QA

Independent vision-model review of final screenshots (before/after sets in `download/screenshots/`): homepage **NO DEFECTS** (after fixing an invisible-button contrast bug and sidebar label wrapping found during review), mobile homepage **NO DEFECTS**, lesson page clean apart from the sidebar items noted and fixed during the pass.

Issues found and fixed during visual QA:
1. Primary button text invisible (navy-on-navy) – docsify's `.markdown-section a` theme rule outranked component colors; fixed with raised specificity for all button/card/pager link styles.
2. Sidebar labels could not wrap (docsify-injected `nowrap`); fixed.
3. Frosted header showed scrolled text too prominently; opacity raised to 96 %.

## 7. Known limitations (honest list)

1. **No learner analytics or progress tracking exists or was added** – the site is stateless by design; nothing was fabricated. Progress data in the repo describes content completion, not learner activity.
2. **Mock examinations remain a plan** – no timed CBT mock exists in the repository; the redesigned page presents what is actually available today and links to chapter-end tests and question sets. Practice Mode has no timer because the published sets explicitly carry no official time limit.
3. **Chapter 110 PDF is still absent on `main`** – its Markdown, answer key and diagrams are present; why the automated build has not published the PDF was not established by this redesign (the workflow trigger itself is valid). The three links to it will resolve once the PDF is built.
4. **Question-bank README count drift** – `course/question-bank/README.md` states 61 sets / 1,525 questions; the verified tree contains 60 sets / 1,500 questions (every set exactly 25). Redesigned pages use the verified numbers; the README text itself was left for the content team.
5. **Mermaid removed from the site** – only the contributor-facing root README used a mermaid diagram; GitHub renders it natively. If future lesson content needs mermaid on the site, the plugin must be re-added.
6. **Two lessons reference a legacy `tests/book-…` answer-key path in inline code** (Foundation Mathematics L001, L007) – a content-level wording issue recorded for the content team; the working answer-key links in the lesson footers are unaffected.
7. **KaTeX `$` delimiter active for future content** – current content contains no `$`, so no false positives are possible today; authors should follow the repo's notation standard.
8. **Search indexes raw Markdown** – search snippets can show LaTeX source for the mathematics files, matching pre-existing behaviour.

## 8. Deliverables

- Redesigned application: `index.html`, `assets/css/station-master.css`, `assets/js/station-master.js`, `_sidebar.md`, `home.md`, restructured course/subject/assessment pages.
- Audit: `docs/UI-REDESIGN-AUDIT.md` (this report: `docs/UI-REDESIGN-QA-REPORT.md`).
- Screenshots: `download/screenshots/before/` (7) and `download/screenshots/after/` (13).

## 9. Deployment record (added after release)

- **PR #1** (design system, app shell, dashboard) merged 25 December 2026; **PR #2** (`4bf680c` — enhancement layer, course page restructure, five math delimiter repairs) merged the same day, completing the transformation. No force operations at any point; full history preserved on `main`.
- **Production verification on https://station-master-dun.vercel.app/#/** immediately after the merge: homepage dashboard renders with grouped sidebar, header and breadcrumbs; Advanced Mathematics Lesson 9 renders 63 formulas via KaTeX with 0 errors and 0 raw LaTeX, 28-item on-page TOC and prev/next pager; Number System Set 001 loads Practice Mode with all 25 questions, 100 options and the question palette; **zero console messages and zero page errors** on all three routes; hash routing unchanged.
- The automated PDF workflow rebuilt and published the illustrated chapter PDFs after the merge (`9ba73a7`), including the five repaired mathematics sources.

## 10. Visual Refresh v2 — "Railway Heritage / Editorial Warmth"

The v1 direction (Academic Minimalism) was structurally sound but visually flat. A prompt series of ten self-contained improvement prompts (`docs/UI-UX-PROMPT-SERIES.md`) was written first, then implemented in one pass and QA-gated.

**Scope of change.** `assets/css/station-master.css` (full token retune and component restyle), `home.md` (stats and primary CTAs moved inside the hero panel), `index.html` (Fraunces Variable display face added; theme colors and Docsify themeColor updated), `assets/img/favicon.svg` (navy gradient + saffron bookmark). The enhancement layer JS changed by exactly one line (see defect 1 below).

**Design direction.** Warm paper surfaces (`#fbf9f4` family), railway navy primary (`#1d3c78`) with gradient depth, saffron-gold accent (`#e39a2d` fills / `#8a5b00` text), Fraunces serif display headings with Inter body, layered warm shadows, navy gradient hero panel with diagonal pattern and saffron glow, gold segment under section headings, and a warm-ink dark theme (`#12161f` family).

**Verification results (local, pre-deploy).**

1. *WCAG 2.2 AA contrast:* 36/36 token pairs pass ≥ 4.5:1 in both themes (scripted check covering body, muted and label text, links, buttons, hero panel, badges, callouts, palette buttons, and the dark set).
2. *Homepage (1280px, light + dark):* hero panel renders with gradient, 18px radius, saffron kicker and primary CTA; serif display headline at 44px; 4 stat chips with serif numerals; 18 cards with serif number chips; progress bar navy→gold gradient; Fraunces + Inter both load (`document.fonts.check`).
3. *Lesson pages:* Foundation Mathematics L001 and Advanced Mathematics L007 verified — serif h1, meta block, objectives callout (h2 saffron segment correctly suppressed inside callouts, shown on content h2s), Trigonometry renders 61 KaTeX formulas with 0 errors and 0 fallbacks, 6 figure plates with saffron "Figure" labels, 8 wrapped tables, breadcrumb, 28-item TOC rail and prev/next pager.
4. *Practice Mode (Average Set 001, 25 questions):* toggle, option selection (navy border + wash + ring + filled key), mark-for-review, unanswered-confirm dialog, check answers, result panel (gradient head, score line at 15.5px, 4 stat cells), correct/wrong option colours, question palette state chips, retry, and localStorage session restore after reload — all pass.
5. *Responsive:* 375px (no horizontal scroll, drawer opens/closes with backdrop, hero compact padding, 2×2 stat chips, full-width CTAs), 768px (two-up card grid), 1280px and 1600px (content cap) — all pass.
6. *Accessibility:* keyboard focus rings 2px `#2f6fd0` verified on cards/buttons; `prefers-reduced-motion` kill-switch retained as the final rule.
7. *Console:* zero messages and zero page errors on all tested routes in both themes.

**Latent v1 defects found and fixed during this pass.**

1. *Correct/wrong option colours never rendered in v1.* Question cards are injected into `.sm-q-level` holders that are **siblings** of `.sm-practice-root`, so v1's `.sm-practice-checked .sm-opt.is-correct` selectors (descendant-scoped) never matched any option. Fixed with additional general-sibling selectors (`.sm-practice-root.sm-practice-checked ~ .sm-q-level …`), including the dark-theme key-colour variants.
2. *`sm-practice-checked` stayed on the root after retry.* `resetPractice()` cleared state but never re-synced the root class; harmless in v1 (no rule depended on it) but visible once defect 1 was fixed. Fixed by syncing the class in `resetPractice()` (the single JS line changed in this pass).

---

## 11. Production verification — v2 refresh (26 December 2026)

Verified against the production deployment `https://station-master-dun.vercel.app` serving `main` @ `8c8ecd7` (PR #5), deployed 26 December 2026 13:42 IST. Every check ran in a real headless browser against the live site, after the PR #5 array-index repair.

| Route | Checks | Result |
|---|---|---|
| Homepage `#/` | Hero panel + kicker, 4 stat chips, 18 subject cards, Fraunces and Inter both loaded (`document.fonts.check`), 36 sidebar links | **Pass** — 0 console messages, 0 page errors |
| Lesson — Foundation Mathematics L001 | H1, 3 callouts, 1 figure plate, breadcrumb, 11 TOC links, first-lesson pager correctly single-sided | **Pass** — console clean |
| Lesson — Advanced Mathematics L007 (Trigonometry) | 61 KaTeX formulas rendered, 0 raw LaTeX visible | **Pass** — console clean |
| Question set — Number System Set 001 | 25 questions / 100 options / practice bar present; toggle ON → palette renders 25 buttons, switch `aria-checked="true"`; one clean click on option 1 → exactly one `aria-pressed="true"` (no deselect regression) | **Pass** — console clean |
| Session restore | Reload of the same set: practice mode stays on, selection restored, correct document title | **Pass** |

No "Page not found" content on any verified route. The v2 refresh is confirmed live and healthy in production.
