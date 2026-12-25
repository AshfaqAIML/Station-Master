# UI/UX Redesign Audit – Station Master

**Date:** 25 December 2026
**Scope:** Full audit of the live website (https://station-master-dun.vercel.app/#/) and the repository that produces it, before the UI/UX transformation.
**Method:** Source inspection of all 393 Markdown files, 1,037 SVG assets and the Docsify configuration; DOM measurements on the live site at 1440×900 and 375×812; programmatic verification of all 60 question sets and their answer keys.

---

## 1. Existing architecture

| Aspect | Finding |
|---|---|
| Frontend framework | **Docsify v4** loaded from jsDelivr CDN – no build step, no `package.json` |
| Entry point | `index.html` (repo root); renders Markdown client-side |
| Routing | Hash routing (`/#/...`); `relativePath: true` – in-page links relative, sidebar links root-absolute |
| Theme | Stock `docsify@4/themes/vue.css` + ~70 lines of inline overrides in `index.html` |
| Plugins | search, zoom-image, copy-code, mermaid (v10 via docsify-mermaid) |
| Content | 393 Markdown files: 110 lessons, 110 lesson answer keys, 60 question sets + 60 question answer keys, subject/course/project indexes |
| Visual assets | 1,037 local SVG diagrams (1,005 embedded across 108 lessons), no PNG/JPEG |
| PDFs | 119 generated PDFs, built by `tools/build_lesson_pdfs.py` (Pandoc + WeasyPrint) in GitHub Actions |
| Deployment | Vercel static hosting of the repo root; no `vercel.json` |
| State/analytics | None – the site is stateless; no learner progress, accounts or tracking exists |

**Verified content inventory:** 12 subjects · 110 lesson pages · 110 separate lesson answer keys · 60 question-bank sets × 25 questions = **1,500 questions**, each set with a separate explained answer key · 1,037 SVG diagrams.

Note: `course/question-bank/README.md` states "61 published sets and 1,525 original questions"; the actual file tree contains **60 sets / 1,500 questions**. The redesigned pages use the verified file-tree numbers. (Content-level discrepancy recorded for the content team; not silently "fixed" by the redesign.)

## 2. Route and page inventory

| Route | Purpose | Notes |
|---|---|---|
| `#/` | Homepage (root `README.md`) | 37 KB contributor-oriented document |
| `#/course/README` | Course home | Learner entry point |
| `#/course/subjects/README` | Subject index | 12-subject table |
| `#/course/subjects/{01–12}/README` | Subject overview ×12 | Lesson table + PDF links |
| `#/course/subjects/{...}/lessons/{NNN}` | Lesson reader ×110 | 3,000–5,000 words each |
| `#/course/subjects/{...}/answer-keys/{...}` | Lesson answer keys ×110 | Linked from lesson footers |
| `#/course/subjects/{...}/images/README` | Image indexes | 12 files |
| `#/course/question-bank/README` | Question-bank index | |
| `#/course/question-bank/{6 collections}/README` | Collection indexes ×6 | Sets + answer-key links |
| `#/course/question-bank/{...}/questions/{set}` | Question sets ×60 | Static Markdown |
| `#/course/question-bank/{...}/answer-keys/{...}` | Question answer keys ×60 | Separate files |
| `#/course/mock-exams/README` | Mock-exam plan | Plan only – no published mock tests exist |
| `#/course/revision/README` | Revision plan | Plan only |
| `#/docs/*`, `#/progress/COURSE-STATUS` | Project documents | Contributor-facing |
| 404 | `_404.md` | Works |

## 3. Feature inventory (what actually exists)

- Full-text search (sidebar, docsify search plugin).
- Image zoom (lightbox) on diagrams.
- Copy-code buttons on code blocks.
- Chapter-end tests and exercises inside lessons; separate answer keys.
- Question-bank sets at five difficulty levels with separate explained answer keys.
- Per-lesson illustrated PDF links.
- Cover page (`#/` marketing hero), global sidebar (31 flat links), mobile sidebar drawer.

**Features that do not exist anywhere:** learner accounts, progress tracking, reading-position memory, mock-exam timers, scored examinations, performance analytics, dark theme, adjustable typography. None of these can be "redesigned"; per the project's truthfulness rules they must not be fabricated. The redesign adds exactly one genuinely new capability – an optional client-side **Practice Mode** on question sets – which reads answers at runtime from the canonical, unchanged answer-key files.

## 4. Page-by-page audit

Severity: **S1** = breaks learning/comprehension · **S2** = significant friction · **S3** = polish.

| Page | Current problem | Severity | Proposed improvement |
|---|---|---|---|
| Site-wide | **53 content files contain LaTeX mathematics (`\[...\]`, `\(...\)`) that renders as raw text** on the site (e.g. `[\sin\theta=\frac{...}]`). No math library is loaded. Worst defect on the site. | **S1** | Add KaTeX; protect `\[ \]` / `\( \)` / `$$` / `$` from the Markdown parser and render server-authoritative sources unchanged |
| Site-wide | Tables wider than the viewport overflow or crush on mobile (measured 450 px tables in a 375 px viewport, no scroll wrapper) | **S1** | Wrap all tables in horizontal scroll containers; align numeric columns |
| Homepage `#/` | Student lands on a 37 KB repository/contributor document: inventory tables, git workflow, AI-agent instructions, a mermaid dependency chart – not a learning dashboard | **S1** | New learner dashboard (`home.md`): welcome, quick actions, subject catalogue, practice entry, study route; contributor README stays on GitHub |
| Homepage | Marketing-style navy gradient cover page with hero buttons precedes any content | S2 | Remove cover page; restrained academic landing |
| Sidebar | 31 flat links, one screen+ of scrolling; group headings are plain bold text, not collapsible; "Question Bank Collections" duplicates subject-area names, creating two competing navigation paths | **S1** | Grouped, collapsible navigation: Course · Subjects (12) · Question Bank (collections) · Assessment & Revision · Project; clear active states; auto-expand current group |
| Site-wide | No top header, no breadcrumbs, no page context – on a lesson you cannot see which subject you are in | S2 | Slim header: breadcrumb, search, theme toggle, GitHub |
| Lesson reader | 860 px full-width prose (≈110+ characters per line) – uncomfortable for long study sessions | S2 | Editorial measure: ~72ch prose column; tables/diagrams may extend wider |
| Lesson reader | No on-page table of contents – lessons contain 10–15 `## Lesson N` sections with no way to jump between them | **S1** | Right-rail TOC with scroll-spy on desktop; collapsible "On this page" on mobile |
| Lesson reader | No previous/next lesson navigation – each lesson dead-ends except footer links | S2 | Prev/next pager derived from the subject's lesson table (no hardcoded lists) |
| Lesson reader | 1,005 diagrams render edge-to-edge with no figure plate or caption (alt text invisible) | S2 | Figure presentation: plate, spacing, caption from alt text, preserved lightbox, print-safe |
| Lesson reader | Learning objectives / chapter-end test / common-mistakes sections are visually identical to body text | S3 | Restrained callout treatment keyed off existing H2 names (no content changes) |
| Question sets | Questions are a flat wall of text; IDs, options and levels have no visual separation; no way to attempt interactively | S2 | Optional Practice Mode: option selection, palette, mark-for-review, submit, results + explanations read live from the canonical answer key |
| Answer keys | Long "quick answer" tables + explanation wall; anchor linking back from results is not supported | S3 | Styled tables; Practice Mode surfaces per-question explanations inline with a link to the full key |
| Subject pages | Lesson tables functional but default GitHub-style styling; status labels not distinguishable | S3 | Table design system, aligned numbers, status badges via CSS only (content untouched) |
| Subject index | One 12-row table with no grouping of Foundation / Core CBT / CBAT | S3 | Grouped catalogue cards with type, lesson count and status |
| Mock exams / revision | Plan-only pages presented without visual hierarchy; no link from them to what is actually practisable today | S2 | Honest "available now vs planned" presentation linking chapter-end tests and question sets |
| Mobile | 15 px page padding; controls below 44 px touch targets; no skip-to-content; focus states invisible | S2 | 20 px mobile padding, 44 px targets, visible focus, reduced-motion support |
| Accessibility | No skip link, no ARIA on sidebar toggle, contrast of muted text at ~4.6:1, no `prefers-reduced-motion` | S2 | WCAG 2.2 AA pass on interactive components |
| Dark theme | Not supported | S3 | Token-based dark mode (figures keep a light plate so SVGs stay legible) |
| Performance | Mermaid (≈600 KB) loads on every page but is used by exactly one contributor page | S3 | Remove unused dependency |
| Typography | Source Sans Pro 15 px with no defined scale; inconsistent heading rhythm | S3 | Inter + 8-step type scale, tabular numerals in tables |

## 5. Technical defects found (pre-existing)

1. **The Chapter 110 (Subject 12, Lesson 012) PDF is missing on `main`** even though its Markdown source, answer key and diagrams are present. The PDF workflow's push trigger is valid (`branches: [main]`); why the builder has not produced this PDF is not established by this audit and is recorded as a pre-existing content-pipeline gap for the maintainer. *Not caused or fixed by the redesign; documented only.*
2. **Broken image link:** `06-advanced-mathematics/lessons/007-trigonometry.md` embeds `../images/trig-345-example.svg`, which does not exist (the diagram was never published; the image index does not list it either). The lesson's worked example (3-4-5 triangle ratios) is left without its diagram. *Fix: publish the missing diagram matching the lesson's own numbers.*
3. **Broken image link:** `docs/PROJECT-STANDARDS.md` → `../images/addition-number-line.svg` (wrong relative path from `docs/`). *Fixed.*
4. **2 lessons reference a legacy `tests/book-…` answer-key path in inline code** (`course/subjects/01-foundation-mathematics/lessons/001`, `007`). These are inline code mentions, not hyperlinks; the working answer-key link is already in each lesson footer. Recorded for the content team; not changed by the redesign.
5. **Count discrepancy:** question-bank README claims 61 sets / 1,525 questions; the tree contains 60 sets / 1,500 questions (every set verified at exactly 25 questions). Redesigned pages state verified numbers only.

## 6. Technical risks and mitigations

| Risk | Mitigation |
|---|---|
| Markdown content must not change (PDF pipeline parses the same sources) | Redesign is 100% presentational: CSS + a client-side enhancement layer. Only the 3 defect fixes above touch content paths, each verified |
| Docsify renders Markdown before plugins can style it | Enhancements run in `doneEach` on the rendered DOM; original DOM is restorable when Practice Mode is switched off |
| KaTeX must not corrupt non-math pages | Math extraction happens on raw Markdown **before** parsing, skipping fenced/inline code; zero `$` characters exist in content, so `$`-delimiters are safe; every extracted expression is render-tested offline (53 files) |
| Answer mappings must never change | Practice Mode reads answers at runtime from the canonical answer-key files (five formats supported); a browser-run verification across all 60 sets/1,500 questions confirms 100% QID coverage with zero mismatches |
| Hash routing + Vercel static hosting | No routing or hosting changes; all assets are local static files |
| GitHub rendering of Markdown files | New HTML-rich pages (`home.md`, subject index) use plain semantic markup that renders acceptably on GitHub; lesson/answer-key content untouched |

## 7. Design system (summary)

Direction: **Academic Minimalism with a Navy Accent** – white/warm-neutral surfaces, deep-charcoal text, deep-navy primary accent, restrained blue links, thin borders instead of shadows, Inter typography with an 8-step scale, 4/8/12-step spacing, one consistent radius family, Lucide-style inline SVG icons at 16/20 px, flat restrained cards, subtle purposeful motion, WCAG AA contrast, token-driven dark mode. Full token sheet ships in `assets/css/station-master.css`.

## 8. Implementation sequence

1. Design tokens + base stylesheet + KaTeX math pipeline (`assets/css`, `assets/js`, `index.html`)
2. Application shell: grouped collapsible sidebar, header with breadcrumbs, theme toggle, mobile drawer
3. Homepage dashboard (`home.md`), cover page removal
4. Subject catalogue + course home restructure
5. Lesson reading experience: measure, TOC rail, figures, callouts, prev/next pager
6. Question-bank presentation + Practice Mode
7. Mock-exam and revision pages (honest availability presentation)
8. Responsive + accessibility pass (320–1920 px)
9. Production QA: functional, regression, screenshots, report
