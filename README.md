# RRB Station Master – Complete Beginner-to-Exam-Ready Study Repository

> **Start here.** This repository is a structured, textbook-style learning programme for candidates preparing for the Indian Railways RRB Station Master recruitment examination. It is designed to take a learner from foundational knowledge through subject learning, topic-wise practice, assessment, CBAT preparation and final revision.

**Repository:** [AshfaqAIML/Station-Master](https://github.com/AshfaqAIML/Station-Master)  
**Primary branch:** `main`  
**Learner-facing entry point:** [Course Home](course/README.md)  
**All subject folders:** [Subject Index](course/subjects/README.md)  
**Project handover and contributor instructions:** [Master Project Guide](docs/MASTER-PROJECT-GUIDE.md)  
**Progress record:** [Course Status](progress/COURSE-STATUS.md)  
**Inventory checked:** 18 December 2026

---

## Contents

- [What this repository is](#what-this-repository-is)
- [Start learning](#start-learning)
- [Repository at a glance](#repository-at-a-glance)
- [Repository navigation map](#repository-navigation-map)
- [The 12 learner-facing subjects](#the-12-learner-facing-subjects)
- [Course architecture and learning maps](#course-architecture-and-learning-maps)
- [How a lesson is organised](#how-a-lesson-is-organised)
- [Question bank, tests and revision](#question-bank-tests-and-revision)
- [Diagrams, PDFs and publishing workflow](#diagrams-pdfs-and-publishing-workflow)
- [Current progress and known gaps](#current-progress-and-known-gaps)
- [Official syllabus and accuracy rules](#official-syllabus-and-accuracy-rules)
- [Guide for AI coding agents and future contributors](#guide-for-ai-coding-agents-and-future-contributors)
- [Important project documents](#important-project-documents)
- [Working with the repository](#working-with-the-repository)

## What this repository is

This is primarily an **educational-content repository**, not a finished learning-management application. Its central product is a coherent set of study materials: full Markdown lessons, worked examples, diagrams, exercises, separate answer keys, illustrated PDFs, question-bank collections, assessment plans and revision resources.

The programme is intended for a learner who may be starting with weak or incomplete foundations in Mathematics, Science, English reading or Reasoning. Lessons therefore begin with the basic idea, explain unfamiliar terms, show the method step by step, and increase difficulty gradually. The goal is not to collect short notes; it is to build a complete and logically ordered study course.

The repository contains two related organisational views:

1. **Learner-facing structure:** 12 numbered subject folders under `course/subjects/`. This is the actual navigation system readers should use.
2. **Curriculum-planning structure:** an 11-book programme described in [Course Architecture](docs/COURSE-ARCHITECTURE.md). These books group the 12 subjects and later practice stages conceptually; they are not 11 top-level folders.

The learner should normally begin at the Course Home and follow the numbered subjects and lesson pages. Contributors and coding agents should also read the project documents before changing the material.

## Start learning

### Recommended first steps for a learner

1. Open the [Course Home](course/README.md).
2. Open the [Subject Index](course/subjects/README.md).
3. Begin with **Subject 01 – Foundation Mathematics**, Lesson 001.
4. Read each lesson fully, including the worked examples and diagrams.
5. Attempt the exercises and chapter-end test before opening the separate answer key.
6. Continue to the next lesson in numerical order.
7. Move to the next subject according to the recommended study route in the Course Home.

**The canonical learner route is:**

`course/README.md` → `course/subjects/README.md` → Subject README → `lessons/` → matching `answer-keys/`

A lesson page labelled **Planned** is an outline, not a complete lesson. A page labelled **Drafted** has teaching content but is not automatically proof of a full quality review.

### Main learner links

| Resource | Purpose |
|---|---|
| [Course Home](course/README.md) | Main learner entry point, course overview and recommended study order |
| [All Subjects](course/subjects/README.md) | Index of the 12 numbered subject folders |
| [Question Bank](course/question-bank/README.md) | Topic-wise question collections and separate answer keys |
| [Tests and Mock Examinations](course/mock-exams/README.md) | Assessment and mock-test resource area |
| [Revision Resources](course/revision/README.md) | Final revision and consolidation resource area |

## Repository at a glance

The following counts describe the files present on the remote `main` branch when this README was checked on 18 December 2026. They are inventory counts, not a statement that every item has passed educational, syllabus or visual review.

| Resource | Current repository inventory |
|---|---:|
| Learner-facing subject folders | 12 |
| Lesson Markdown files | 110 |
| Separate lesson answer-key Markdown files | 110 |
| Individual lesson PDFs present | 109 |
| Combined subject-reader PDFs present | 10 |
| Total PDFs in the subject resource tree | 119 |
| Local SVG diagrams and visual assets | 1,037 |
| Published Book 9 topic sets | 21 |
| Original Book 9 questions in those sets | 525 |

The missing individual PDF is the expected **Subject 12, Lesson 012 / Chapter 110 – Speed, Accuracy and Performance Review** PDF. Its Markdown source, separate answer key and original diagrams are present. The missing PDF is recorded as pending in the progress and master guide documents; do not infer that it exists merely because the automated build was reported successful.

## Repository navigation map

The following map shows where the main resources live. Some optional folders (such as `images/` or `editions/`) are present only in subjects that currently use them.

```text
Station-Master/
│
├── README.md                         # This repository-wide guide
│
├── course/
│   ├── README.md                     # Learner-facing course home
│   ├── subjects/
│   │   ├── README.md                 # Index of all 12 subjects
│   │   ├── 01-foundation-mathematics/
│   │   ├── 02-foundation-science/
│   │   ├── 03-foundation-english/
│   │   ├── 04-foundation-reasoning/
│   │   ├── 05-mathematics-arithmetic/
│   │   ├── 06-advanced-mathematics/
│   │   ├── 07-basic-science/
│   │   ├── 08-data-analysis-interpretation/
│   │   ├── 09-logical-reasoning/
│   │   ├── 10-reading-comprehension/
│   │   ├── 11-mental-reasoning/
│   │   └── 12-cbat-preparation/
│   │
│   ├── question-bank/
│   │   ├── README.md                 # Central Book 9 index
│   │   ├── course_outline_document.md
│   │   └── mathematics-and-numerical-ability/
│   │       ├── README.md
│   │       ├── questions/
│   │       └── answer-keys/
│   │
│   ├── mock-exams/
│   │   └── README.md                 # Assessment and mock-exam plan
│   │
│   └── revision/
│       └── README.md                 # Revision resource plan
│
├── docs/
│   ├── MASTER-PROJECT-GUIDE.md       # Main handover and continuation rules
│   ├── COURSE-ARCHITECTURE.md        # Curriculum stages and book structure
│   ├── PROJECT-STANDARDS.md          # Teaching and quality standards
│   ├── OFFICIAL-SYLLABUS-ANALYSIS.md # Syllabus mapping and source caveats
│   └── ILLUSTRATED-LESSON-PUBLISHING.md
│
├── progress/
│   └── COURSE-STATUS.md              # Current completion and next task
│
├── tools/
│   ├── build_lesson_pdfs.py          # Markdown-to-PDF and reader builder
│   └── requirements-pdf.txt          # Python PDF dependencies
│
└── .github/
    └── workflows/
        └── build-lesson-pdfs.yml     # Automated PDF build and publication
```

### Inside a subject folder

A typical subject folder has this structure:

```text
subject-name/
├── README.md              # Subject overview, lesson index and status
├── lessons/
│   ├── 001-topic-name.md  # Full lesson source
│   └── 001-topic-name.pdf # Generated illustrated reading/print version
├── answer-keys/
│   └── 001-topic-name-answer-key.md
├── images/
│   └── topic-diagram.svg
├── editions/
│   └── SUBJECT-COMPLETE-READER.pdf
└── QUALITY-AUDIT.md       # Present where a subject audit has been recorded
```

Not every subject currently has every optional folder. Check the subject's own README rather than assuming that an absent folder or file exists.

### Which file should I open?

| Your goal | Open this first |
|---|---|
| Start studying | [Course Home](course/README.md) |
| Find a subject or lesson | [Subject Index](course/subjects/README.md) |
| Read a full chapter | The chapter's Markdown file under that subject's `lessons/` |
| Print or read offline | The matching PDF, when present |
| Check solutions | The matching file under that subject's `answer-keys/` |
| Find a subject's diagrams | Its `images/README.md`, when present |
| Read a combined subject book | Its `editions/` folder, when a reader PDF is published |
| Find practice by topic | [Question Bank](course/question-bank/README.md) |
| Check current completion | [Course Status](progress/COURSE-STATUS.md) |
| Understand project rules | [Master Project Guide](docs/MASTER-PROJECT-GUIDE.md) and [Project Standards](docs/PROJECT-STANDARDS.md) |
| Check examination-topic mapping | [Official Syllabus Analysis](docs/OFFICIAL-SYLLABUS-ANALYSIS.md) |

## The 12 learner-facing subjects

The table below is the actual subject navigation structure. Open each subject's README for the detailed lesson list, individual chapter links, answer keys, illustrations and publication status.

| No. | Subject | Lesson pages in the plan | Role |
|---:|---|---:|---|
| 01 | [Foundation Mathematics](course/subjects/01-foundation-mathematics/README.md) | 13 | Foundation |
| 02 | [Foundation Science](course/subjects/02-foundation-science/README.md) | 9 | Foundation |
| 03 | [Foundation English](course/subjects/03-foundation-english/README.md) | 6 | Foundation |
| 04 | [Foundation Reasoning](course/subjects/04-foundation-reasoning/README.md) | 5 | Foundation |
| 05 | [Mathematics – Arithmetic and Numerical Ability](course/subjects/05-mathematics-arithmetic/README.md) | 8 | Core CBT subject |
| 06 | [Advanced Mathematics and Applications](course/subjects/06-advanced-mathematics/README.md) | 10 | Core CBT subject |
| 07 | [Basic Science](course/subjects/07-basic-science/README.md) | 12 | Core CBT subject |
| 08 | [Data Analysis and Interpretation](course/subjects/08-data-analysis-interpretation/README.md) | 13 | Core CBT subject |
| 09 | [Logical Reasoning](course/subjects/09-logical-reasoning/README.md) | 9 | Core CBT subject |
| 10 | [English Reading Comprehension](course/subjects/10-reading-comprehension/README.md) | 8 | Core CBT subject |
| 11 | [Mental Reasoning](course/subjects/11-mental-reasoning/README.md) | 5 | Core CBT subject |
| 12 | [CBAT Preparation](course/subjects/12-cbat-preparation/README.md) | 12 | Separate aptitude stage |

The 110 lesson-page total is a curriculum inventory. For the actual state of each page, consult the relevant subject README and the course progress tracker.

## Course architecture and learning maps

### Seven learning stages

The intended programme moves through seven stages. They describe the learning progression, not necessarily seven separate software modules.

1. **Foundation:** Basic Mathematics, Science, English and Reasoning.
2. **Basic subject learning:** Introduce syllabus-linked subjects with clear explanations.
3. **Intermediate learning:** Develop multi-step methods and stronger understanding.
4. **Examination-level learning:** Practise more demanding questions and time management.
5. **Practice and testing:** Topic question banks, chapter tests, subject tests and CBT mocks.
6. **CBAT preparation:** Official aptitude-test information plus clearly labelled supplementary skill practice.
7. **Final preparation:** Revision, mock-performance analysis and examination strategy.

### Learning-path map

```mermaid
flowchart TD
    A["Start: learner diagnostic"] --> B["Foundation Mathematics"]
    A --> C["Foundation Science"]
    A --> D["Foundation English"]
    A --> E["Foundation Reasoning"]
    B --> F["Arithmetic and Numerical Ability"]
    B --> G["Advanced Mathematics"]
    B --> H["Data Analysis and Interpretation"]
    C --> I["Basic Science"]
    D --> J["English Reading Comprehension"]
    E --> K["Logical Reasoning"]
    E --> L["Mental Reasoning"]
    B --> L
    F --> H
    F --> G
    F --> M["Topic-wise Question Bank"]
    G --> M
    I --> M
    H --> M
    K --> M
    J --> M
    L --> M
    M --> N["Chapter / Subject Tests"]
    N --> O["Full CBT Mock Examinations"]
    P["CBAT preparation"] -. "Study alongside later CBT preparation" .-> O
    O --> Q["Review weak areas and revise"]
    Q --> R["Final examination preparation"]
```

This is a planning map, not a rigid timetable. A learner who needs more foundational work should spend more time on prerequisites. CBAT preparation is a distinct aptitude track and should not be treated as ordinary CBT MCQ practice.

### Subject dependencies

| Learning area | Depends on or benefits from | Why it matters |
|---|---|---|
| Foundation subjects (01–04) | Learner's starting level | Build the reading, calculation and reasoning skills used throughout the course |
| Arithmetic (05) | Foundation Mathematics | Supports numerical problem-solving, later mathematics and data interpretation |
| Advanced Mathematics (06) | Foundation Mathematics and arithmetic | Uses earlier number and calculation skills |
| Basic Science (07) | Foundation Science and basic calculations | Develops subject understanding and numerical applications |
| Data Analysis and Interpretation (08) | Arithmetic, percentages, ratios, averages and basic reading | Requires calculation and accurate interpretation of tables and charts |
| Logical Reasoning (09) | Foundation Reasoning and careful reading | Develops formal logic and structured problem-solving |
| Reading Comprehension (10) | Foundation English | Builds passage understanding and evidence-based answers |
| Mental Reasoning (11) | Basic number operations and pattern recognition | Builds analogy, series, coding, ranking and arrangement skills |
| CBAT (12) | Official instructions and ongoing aptitude practice | Must remain distinct from CBT syllabus study and generic MCQ mocks |
| Question bank (Book 9) | Lessons from the corresponding subject | Reinforces taught topics at graduated difficulty |
| Mock examinations (Book 10) | Sufficient coverage of the tested subjects | Measures readiness and identifies weak areas |
| Revision (Book 11) | Completed and reviewed course content | Consolidates formulas, concepts, mistakes and examination strategy |

### How the 11-book planning model maps to the 12 subject folders

The book series is a curriculum-planning abstraction. Do not look for a separate top-level directory for every book.

| Planning book | Scope | Learner-facing location |
|---|---|---|
| Book 1 – Foundations for Complete Beginners | Foundation Mathematics, Science, English and Reasoning | Subjects 01–04 |
| Book 2 – Mathematics: Arithmetic and Numerical Ability | Arithmetic topics | Subject 05 |
| Book 3 – Advanced Mathematics and Applications | Algebra, geometry, trigonometry, mensuration, probability and statistics | Subject 06 |
| Book 4 – Complete Basic Science | Core Science learning | Subject 07 |
| Book 5 – Data Analysis and Interpretation | Tables, charts, graphs and data reasoning | Subject 08 |
| Book 6 – Logical Reasoning and Reading Comprehension | Logic and passage-based English | Subjects 09–10 |
| Book 7 – Complete Mental Reasoning | Analogy, series, coding, ranking and arrangements | Subject 11 |
| Book 8 – Complete CBAT Preparation | Aptitude-test information and supplementary practice | Subject 12 |
| Book 9 – Complete Topic-Wise Question Bank | Separate subject/topic question collections | `course/question-bank/` |
| Book 10 – Tests and Mock Examinations | Chapter, subject, mixed and full CBT assessments | `course/mock-exams/` |
| Book 11 – Final Revision and Examination Handbook | Formula sheets, summaries, revision plans and strategy | `course/revision/` and future revision resources |

The book titles and detailed coverage are defined in [Course Architecture](docs/COURSE-ARCHITECTURE.md). The learner-facing subject folders and their READMEs remain the navigation source of truth.

## How a lesson is organised

The project aims to produce full textbook-style lessons, not short topic summaries. Depending on the subject, a complete chapter should include:

1. Chapter introduction and learning objectives.
2. Prerequisite knowledge.
3. A simple explanation of the basic idea.
4. Important terms and their meanings.
5. Detailed concepts and methods.
6. Everyday examples and applications.
7. Step-by-step solved examples, moving from easy to difficult.
8. Common mistakes and important cautions.
9. Chapter summary.
10. Independent exercises and a chapter-end test.
11. A separate answer key with checked answers and explanations.
12. Navigation links to the next lesson and relevant resources.

### Teaching principles

- Use simple, clear English and explain unfamiliar words.
- Do not assume that the learner already knows the topic.
- Explain why a formula or method works before relying on it.
- Show every calculation step and state units where relevant.
- Teach the standard method before introducing shortcuts.
- Use a diagram, table or example when it genuinely improves understanding.
- Increase difficulty gradually.
- Keep detailed answer keys separate where appropriate so learners can attempt questions first.
- Do not treat the existence of a file as proof that its content is complete or verified.

The complete rules are in [Project Standards](docs/PROJECT-STANDARDS.md).

## Question bank, tests and revision

### Book 9 – Topic-Wise Question Bank

The central index is [Question Bank](course/question-bank/README.md). Its detailed planning authority is [course_outline_document.md](course/question-bank/course_outline_document.md).

The planned collections are:

1. Mathematics and Numerical Ability (Subject 05).
2. Advanced Mathematics (Subject 06).
3. Basic Science (Subject 07).
4. Data Analysis and Interpretation (Subject 08).
5. Logical Reasoning (Subject 09).
6. Reading Comprehension (Subject 10).
7. Mental Reasoning (Subject 11).

CBAT preparation is kept separate. General MCQs must not be presented as official CBAT screens or as a replacement for the official aptitude process.

Each topic set should use five difficulty levels: Very Easy, Easy, Moderate, Difficult and Examination Level. The standard first set for a topic contains five questions per level (25 total), with unique IDs, four options for single-answer MCQs, exactly one defensible correct answer and a separate explained answer key.

**Published Book 9 work at the time of this README:**

| Topic | Learner set | Separate answer key |
|---|---|---|
| Number System – Set 001 | [Questions](course/question-bank/mathematics-and-numerical-ability/questions/number-system-set-001.md) | [Explained answers](course/question-bank/mathematics-and-numerical-ability/answer-keys/number-system-set-001-answer-key.md) |
| LCM and HCF – Set 001 | [Questions](course/question-bank/mathematics-and-numerical-ability/questions/lcm-and-hcf-set-001.md) | [Explained answers](course/question-bank/mathematics-and-numerical-ability/answer-keys/lcm-and-hcf-set-001-answer-key.md) |
| Ratio and Proportion – Set 001 | [Questions](course/question-bank/mathematics-and-numerical-ability/questions/ratio-and-proportion-set-001.md) | [Explained answers](course/question-bank/mathematics-and-numerical-ability/answer-keys/ratio-and-proportion-set-001-answer-key.md) |
| Average – Set 001 | [Questions](course/question-bank/mathematics-and-numerical-ability/questions/average-set-001.md) | [Explained answers](course/question-bank/mathematics-and-numerical-ability/answer-keys/average-set-001-answer-key.md) |

These twenty-one sets contain **525 original practice questions**. They are not actual previous-year questions. The Mathematics and Numerical Ability question-bank collection is complete; the Advanced Mathematics collection has published **Introduction to Algebra – Set 001**, **Algebraic Operations – Set 001**, **Linear Equations – Set 001**, **Arithmetic Progression – Set 001**, **Basic Geometry – Set 001**, **Triangles and Circles – Set 001**, **Trigonometry – Set 001**, **Mensuration – Set 001**, **Probability – Set 001** and **Statistics – Set 001**. The Advanced Mathematics collection is complete; Basic Science has published **Units and Measurements – Set 001**, **Mass, Weight and Density – Set 001**, and **Motion – Set 001**. The next task is **Speed and Velocity – Set 001**. Confirm the latest task in [Course Status](progress/COURSE-STATUS.md) and the collection README before continuing.

### Book 10 – Tests and Mock Examinations

The resource entry point is [Mock Exams](course/mock-exams/README.md). The intended assessment progression is:

- Lesson exercises and chapter-end tests.
- Subject-level and mixed-subject tests.
- Full-length CBT mock examinations based on the latest verified examination pattern.
- Performance analysis, including accuracy, skipped and incorrect questions, weak-topic analysis and a practical improvement plan.

Do not assume that a planned assessment is already implemented. Check the folder contents and current progress before describing a mock test as published.

### Book 11 – Revision

The resource entry point is [Revision](course/revision/README.md). The planned revision system includes mathematics formulas and calculation methods, science definitions and units, data-interpretation techniques, reasoning approaches, reading-comprehension strategies, CBAT rules and final examination planning.

## Diagrams, PDFs and publishing workflow

### Diagrams and local visual assets

Diagrams are stored inside the relevant subject's `images/` folder and embedded in lesson Markdown with relative paths. SVG is used extensively for clear, scalable and maintainable diagrams.

- Read a subject's `images/README.md` when present to browse its visuals.
- Keep image files inside the repository; do not make an external image URL the only copy of a required diagram.
- Use meaningful filenames and alternative text.
- When editing a lesson or moving an image, verify every relative image path.
- Do not add decorative images when a diagram, map or chart does not improve learning.

### Markdown is the canonical chapter source

The lesson Markdown file under `lessons/` is the editable source of truth. The PDF is a generated reading and printing format. If the two disagree, inspect and correct the Markdown source, then rebuild the PDF.

A combined subject reader is generated only when the build script recognises all relevant lesson pages in that subject as full lessons. A reader PDF is therefore not guaranteed to exist for every subject at every stage.

### Automated PDF workflow

The repository uses:

- Workflow: `.github/workflows/build-lesson-pdfs.yml`
- Builder: `tools/build_lesson_pdfs.py`
- Python requirements: `tools/requirements-pdf.txt`
- GitHub Actions runner: Ubuntu with Python 3.12.
- PDF generation components: Pandoc, WeasyPrint and pypdf, plus the system libraries installed by the workflow.

The workflow runs on pushes to `main` that change subject lesson Markdown, subject images, the PDF builder, its requirements or the workflow itself. It can also be started manually. It builds eligible chapter PDFs and combined subject readers, then commits generated PDFs to `main` when there are changes.

The current builder treats a lesson as a full chapter when its Markdown has substantial content (at least 3,000 characters) and contains a `## Chapter-end test` heading. This is a technical build rule, not an educational quality certificate.

**Important:** A green GitHub Actions run proves that the workflow completed; it does not prove that every PDF page is visually correct. Inspect the actual published PDF for missing diagrams, awkward page breaks, clipped tables, spacing problems and incomplete pages.

For the exact publishing requirements, read [Illustrated Lesson Publishing](docs/ILLUSTRATED-LESSON-PUBLISHING.md).

## Current progress and known gaps

This section is a high-level snapshot, not a replacement for the live [Course Status](progress/COURSE-STATUS.md) and subject-specific audit files.

### Content and resource snapshot

- The repository currently contains 12 learner-facing subjects and 110 lesson Markdown files.
- The subject folders contain separate answer-key files and locally stored diagrams.
- 109 individual lesson PDFs and 10 combined reader PDFs are present in the checked repository inventory.
- Subject lesson pages are at different stages of drafting, checking and visual review. Consult each subject README for its own status.
- Book 9 has twenty-one published topic sets (525 original questions): eight in the completed Mathematics and Numerical Ability collection, ten in the completed Advanced Mathematics collection and three in Basic Science.

### Explicitly recorded next work

- **Next Book 9 task:** Basic Science – Speed and Velocity, Set 001 (Subject 07, Lesson 004 – Chapter 55).
- The Mathematics and Numerical Ability question-bank collection is complete; Advanced Mathematics is complete with ten published Set 001 topics through Statistics.
- Basic Science has started with Units and Measurements – Set 001. The remaining Basic Science topics and the Data Analysis and Interpretation, Logical Reasoning, Reading Comprehension and Mental Reasoning collections still need to be built.

### Recorded quality and publication checks

- The Chapter 110 – Speed, Accuracy and Performance Review PDF is still missing from the remote subject folder, even though its Markdown source, answer key and diagrams are present.
- Page-by-page visual inspection remains pending for multiple subject PDF groups, including Foundation English, Foundation Reasoning, Mathematics, Basic Science, Logical Reasoning and Mental Reasoning.
- The Advanced Mathematics subject has a recorded full-coverage and quality-review item.
- A successful automated PDF build must not be described as a completed page-by-page visual review.

The live status file contains the detailed checklist. Update it when work is actually completed; do not silently remove pending items.

## Official syllabus and accuracy rules

The current applicable RRB Station Master Centralised Employment Notice (CEN), official corrigenda and official RRB/RDSO instructions take priority for examination-specific claims.

Use this source order:

1. Latest applicable official RRB notification, corrigenda and official instructions.
2. [Official Syllabus Analysis](docs/OFFICIAL-SYLLABUS-ANALYSIS.md) and the repository's syllabus crosswalk.
3. The relevant subject README, lesson and answer key for the teaching scope.
4. Original questions created for this repository as practice material only.

Rules that apply across the project:

- Recheck current official rules before publishing information about the examination pattern, marks, qualifying requirements, negative marking, CBAT procedure or test batteries.
- Clearly separate official syllabus topics from foundation prerequisites and supplementary practice.
- Do not invent chapter-wise weightage, likely question counts, cut-offs or guarantees.
- Do not call a generated question an actual previous-year question (PYQ) unless its original paper, year, examination and source are verified.
- Keep CBT preparation distinct from CBAT preparation. Ordinary MCQs do not replace official aptitude-test practice.
- Mathematical answers and answer-key mappings must be independently checked.
- Record uncertainty and source limitations rather than filling a gap with an assumption.

## Guide for AI coding agents and future contributors

This repository is deliberately documented so that a coding agent can understand the project from its GitHub URL and later help design, audit or implement a study roadmap.

**Repository URL to provide to an agent:**  
[https://github.com/AshfaqAIML/Station-Master](https://github.com/AshfaqAIML/Station-Master)

### Required agent reading order

Before proposing a curriculum change, creating a roadmap, adding lessons or editing files, the agent should inspect the repository on the current target branch and read:

1. This root `README.md` – purpose, navigation, architecture and current inventory.
2. [Master Project Guide](docs/MASTER-PROJECT-GUIDE.md) – operating rules, project continuity, learner needs and current next task.
3. [Course Status](progress/COURSE-STATUS.md) – actual progress and open work.
4. [Official Syllabus Analysis](docs/OFFICIAL-SYLLABUS-ANALYSIS.md) – examination mapping, source hierarchy and syllabus caveats.
5. [Course Architecture](docs/COURSE-ARCHITECTURE.md) – learning stages, subject dependencies and the 11-book model.
6. [Project Standards](docs/PROJECT-STANDARDS.md) – teaching, answer, assessment and completion standards.
7. [Course Home](course/README.md) and [Subject Index](course/subjects/README.md) – learner-facing navigation.
8. The relevant subject README, lesson Markdown, answer key, image index, quality audit and question-bank collection documents for the task.
9. The PDF workflow and builder when changing diagrams, lesson publishing or generated PDFs.

Do not rely only on this root README. It is the orientation map; the linked files contain the detailed, authoritative project instructions.

### Special instructions when developing a study roadmap

When asked to create a personalised study roadmap from this repository, the agent should:

- First map the learner's current knowledge and progress against the actual subjects and lessons in the repository.
- Distinguish lessons that exist from lessons the learner has completed, understood or mastered. Repository publication status is not learner-completion data.
- Use the dependency map in this README and the detailed architecture document to order prerequisites correctly.
- Map each roadmap milestone to exact subject, lesson and practice-resource links. Avoid vague tasks such as "study Mathematics" when a specific chapter can be assigned.
- Separate foundation learning, core syllabus preparation, supplementary practice, topic-wise question banks, CBT assessments, CBAT preparation and final revision.
- Ask for missing planning constraints only when they are genuinely needed, such as available study hours, target examination window, current level, daily schedule and preferred rest days. Do not invent these details.
- Use diagnostic tests or short baseline exercises to establish a realistic starting point. Do not assume the learner has mastered a subject just because its files are published.
- Include a realistic sequence, weekly targets, daily study blocks, revision intervals, question practice, mock-test checkpoints, error-log reviews and buffer time.
- Give a measurable completion criterion for each phase, such as lessons completed, exercises attempted, accuracy, weak areas reviewed and tests passed.
- Recheck official RRB notices and corrigenda for current examination rules before fixing the final exam-preparation phase.
- Preserve existing course content and progress records. Do not rename, delete, rewrite or reorganise source material unless the user explicitly requests that work.
- Update progress records only after the relevant work has been performed and verified.

### Ready-to-use instruction for a coding agent

The following project brief can be provided with the repository URL when starting a future roadmap task:

> **Project context:** Analyse the complete repository at https://github.com/AshfaqAIML/Station-Master. It is a beginner-to-exam-ready RRB Station Master study-material repository. Do not treat it as a finished learning application.
>
> Read the root README, `docs/MASTER-PROJECT-GUIDE.md`, `progress/COURSE-STATUS.md`, `docs/OFFICIAL-SYLLABUS-ANALYSIS.md`, `docs/COURSE-ARCHITECTURE.md`, `docs/PROJECT-STANDARDS.md`, `course/README.md` and `course/subjects/README.md`. Then inspect the relevant subject READMEs, actual lesson files, answer keys, question-bank sets, and any assessment or revision resources.
>
> Build your understanding from the actual files on the active branch. Identify the learner-facing navigation, the 12 subject folders, the 11-book curriculum-planning model, prerequisite relationships, completed and pending content, available diagrams and PDFs, and the limitations recorded in progress and audit documents. Do not infer completion from file existence alone.
>
> When I ask for a study roadmap, map the programme to my current knowledge, available study time and target date. If this information is not provided, identify exactly what is missing rather than inventing it. Produce a phased roadmap with prerequisite order, linked lessons, weekly and daily targets, exercises, question-bank practice, tests, revision intervals, mock checkpoints, CBAT work and measurable milestones. Check the latest official RRB instructions for all current examination rules. Keep official syllabus topics separate from foundation and supplementary material. Do not change repository files unless I explicitly ask you to implement the roadmap.

## Important project documents

These files contain the details behind the repository map:

| Document | Why it matters |
|---|---|
| [Master Project Guide](docs/MASTER-PROJECT-GUIDE.md) | Main project handover, continuation procedure, project-specific rules and exact current task |
| [Course Architecture](docs/COURSE-ARCHITECTURE.md) | Seven learning stages, eleven-book planning structure, topic sequence and dependencies |
| [Project Standards](docs/PROJECT-STANDARDS.md) | Teaching style, chapter structure, subject-specific standards and completion rules |
| [Official Syllabus Analysis](docs/OFFICIAL-SYLLABUS-ANALYSIS.md) | Current syllabus mapping, official-source hierarchy and areas requiring caution |
| [Illustrated Lesson Publishing](docs/ILLUSTRATED-LESSON-PUBLISHING.md) | Markdown, local images, answer keys, PDFs and combined reader rules |
| [Course Status](progress/COURSE-STATUS.md) | Live completion checklist, current question-bank progress and next task |
| [Book 9 Outline](course/question-bank/course_outline_document.md) | Question-bank collections, IDs, difficulty levels, source mapping and QA requirements |

## Working with the repository

### Clone the repository

```bash
git clone https://github.com/AshfaqAIML/Station-Master.git
cd Station-Master
git switch main
```

### Safe contribution workflow

1. Read the relevant project documents and target subject README.
2. Inspect the existing files before creating or replacing anything.
3. Preserve the established numbering, filenames, links and learning sequence.
4. Write or edit the Markdown source first.
5. Check explanations, calculations, answer options, answer keys, image paths and links.
6. Update the relevant subject index and progress records when the work is actually complete.
7. Review the GitHub Actions PDF build where the change affects lesson Markdown or images.
8. Fetch or inspect the committed files on the remote branch before reporting publication as complete.

### Progress labels

Use the repository's status meanings consistently:

| Label | Meaning |
|---|---|
| **Planned** | A structured outline exists; full teaching content is not yet written |
| **Drafted** | Full teaching content exists but still needs review |
| **Reviewed** | Teaching explanations, examples, diagrams and structure have been checked |
| **Verified** | Relevant calculations, answer keys, syllabus alignment and visuals have been checked |
| **Published** | The content has been confirmed on the remote GitHub branch |

These labels are not interchangeable. In particular, **Drafted** does not mean **Verified**, and a successful PDF workflow does not mean that every page has passed visual inspection.

---

**Main learner entry point:** [Open the Course Home](course/README.md)  
**Main project handover:** [Read the Master Project Guide](docs/MASTER-PROJECT-GUIDE.md)  
**Live progress:** [Open Course Status](progress/COURSE-STATUS.md)
