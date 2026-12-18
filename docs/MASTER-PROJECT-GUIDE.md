# RRB Station Master Examination – Complete Beginner-to-Exam-Ready Course

> **This is the master project guide and continuation document. Read it first whenever you open, continue, review, or hand over this project.** It records the project's purpose, learner profile, examination-syllabus boundaries, complete textbook roadmap, teaching rules, content standards, repository structure, progress, and the exact next task. It is deliberately detailed so work can continue consistently even in a new chat or after a long gap.

**Project repository:** [`AshfaqAIML/Station-Master`](https://github.com/AshfaqAIML/Station-Master)  
**Default branch:** `main`  
**Primary audience:** A complete beginner preparing for the Indian Railways RRB Station Master recruitment examination  
**Teaching language:** Simple, clear English  
**Project format:** Textbook-style Markdown course with illustrated chapter PDFs, exercises, answer keys, assessments, mock tests, CBAT preparation, and revision material  
**Project status:** In progress; see [Current progress and exact next task](#15-current-progress-and-exact-next-task).

---

## 0. Read this first – instructions for a future assistant or contributor

> **Canonical reader route:** `course/README.md` → `course/subjects/` → the subject's `lessons/` folder. This guide preserves project rules and continuation context. Readers should use `course/`, not the older book-grouped drafting paths, to navigate the lessons.

This section is an operating handover. Follow it before creating new lessons or editing files.

### 0.1 What this project is

Build a **complete, beginner-friendly, textbook-quality RRB Station Master preparation programme**. The learner may have weak or incomplete foundations in Mathematics, Science, English reading, and Reasoning. Teach from the beginning; do not assume prior subject knowledge.

The intended progression is:

**Foundation → Basic concepts → Detailed subject learning → Solved examples → Independent practice → Examination-level practice → Chapter and subject tests → CBT mocks → CBAT preparation → Final revision.**

The project is not a collection of short notes. Each topic must be taught properly and placed in a logical learning sequence.

### 0.2 Current checkpoint – Book 9 Question Bank

The 110 planned lesson pages are drafted. Subject 12 – CBAT Preparation is drafted through **Chapter 110 – Speed, Accuracy and Performance Review**. Its Markdown lesson, separate answer key and twelve SVG diagrams are on `main`. The associated PDF workflow reported success, but the expected Chapter 110 PDF remains absent from the remote `main` branch; keep this as a separate publication-check item. Page-by-page visual review of Chapters 99–110 remains pending.

The next curriculum stage is **Book 9 – Complete Topic-Wise Question Bank** (Stage 4 – Practice and Question Banks). Read `course/question-bank/course_outline_document.md` before adding question sets. It consolidates the source hierarchy, seven repository collection categories, five difficulty levels, question IDs, answer-key requirements, and publication QA.

The first Book 9 collection is Mathematics and Numerical Ability. All eight topic sets are published:

- Number System (Subject 05, Lesson 001 – Chapter 34): Set 001, 25 original MCQs and a separate explained answer key.
- LCM and HCF (Subject 05, Lesson 002 – Chapter 35): Set 001, 25 original MCQs and a separate explained answer key.
- Ratio and Proportion (Subject 05, Lesson 003 – Chapter 36): Set 001, 25 original MCQs and a separate explained answer key.
- Average (Subject 05, Lesson 004 – Chapter 37): Set 001, 25 original MCQs and a separate explained answer key.
- Percentage (Subject 05, Lesson 005 – Chapter 38): Set 001, 25 original MCQs and a separate explained answer key.
- Profit, Loss and Discount (Subject 05, Lesson 006 – Chapter 39): Set 001, 25 original MCQs and a separate explained answer key.
- Time, Speed and Distance (Subject 05, Lesson 007 – Chapter 40): Set 001, 25 original MCQs and a separate explained answer key.
- Power and Work (Subject 05, Lesson 008 – Chapter 41): Set 001, 25 original MCQs and a separate explained answer key.
- Files: `course/question-bank/mathematics-and-numerical-ability/`.
- Central entry point: `course/question-bank/README.md`.

All eight sets have been checked for 25 unique IDs each, five questions at each difficulty level, four options per question, 25 matching explanations, reciprocal file links and numerical correctness. The Power and Work set covers mechanical work, force and displacement, angled forces, power, lifting, kinetic energy, electrical energy and efficiency. The Average set covers calculating averages and totals, missing values, adding/removing/replacing values, combined group averages, equally spaced numbers and practical applications. All eight sets are original practice, not actual previous-year papers.

**Published Advanced Mathematics sets:** Introduction to Algebra – Set 001 and Algebraic Operations – Set 001 (Subject 06, Lessons 001–002), 50 original questions and separate explained answer keys. Book 9 total: ten sets and 250 original questions. **Exact next content task:** Linear Equations – Set 001 (Subject 06, Lesson 003 – Chapter 44). Keep the Chapter 110 PDF publication check and earlier page-by-page PDF reviews as separate pending quality tasks.

### 0.3 Required restart procedure

At the beginning of any new session, do the following:

1. Read this `README.md` completely enough to understand the project rules, roadmap, current progress, and next task.
2. Read `progress/COURSE-STATUS.md` to check the latest recorded work.
3. Read `docs/PROJECT-STANDARDS.md` before writing instructional content.
4. Read `docs/OFFICIAL-SYLLABUS-ANALYSIS.md` before creating or changing examination-specific material.
5. Read `docs/COURSE-ARCHITECTURE.md` if the book structure, dependencies, or learning sequence needs clarification.
6. Inspect the relevant book README, existing chapter files, answer keys, and repository status before editing. Preserve existing user work; do not replace files blindly.
7. Continue from the exact next unchecked task. If the status file and actual files disagree, inspect the files and correct the status record rather than assuming either one is correct.
8. After producing a chapter, verify its explanations, calculations, question wording, answer key, links, and filename. Update all progress documents.
9. Report honestly what was written, checked, committed, or pushed. A local file is not a GitHub commit; a local commit is not a remote push.

### 0.4 How to respond when the learner says “next”

The learner commonly advances the course by saying **“next”** or **“nxt.”** Interpret this as a request to continue the current course sequence, not as a request to redesign the project.

- Continue with the next lesson or chapter in sequence.
- Do not repeat completed lessons.
- Do not ask for project details already recorded here.
- Keep the same beginner-friendly explanation style.
- When a chapter is complete, include exercises and a chapter-end test; keep the answer key separate where practical.
- Do not jump to the next chapter until the current chapter content is complete.

### 0.5 Non-negotiable truthfulness rules

- Do not invent official examination rules, test batteries, marks, cut-offs, question formats, or notification updates.
- Distinguish **officially named topics**, **foundation prerequisites**, and **supplementary practice**.
- Do not call generated questions actual previous-year questions.
- Do not claim a chapter, book, audit, Git commit, or push is complete unless it has actually been completed and checked.
- Never put access tokens, passwords, or other credentials in this repository, README, lesson files, logs, or project memory.

---

## 0.6 Illustrated Markdown chapters and the final subject reader

The learner wants the repository to feel like the complete chapters shown in the chat, not like bare text files. Follow this publishing approach for every new lesson:

- The individual Markdown lesson file is the canonical reader page and must contain the full chapter, not a short outline or a summary of the chat lesson.
- Embed useful diagrams and images directly in that Markdown using relative paths to locally stored assets in the subject's `images/` folder.
- Use meaningful image alternative text and a short caption where needed. Prefer accurate SVG diagrams for mathematical methods; do not depend on external image URLs.
- Keep chapter tests in the lesson file and keep detailed answers in the matching separate answer-key file.
- GitHub renders Markdown and embedded images together. It cannot reproduce chat-only interactive controls as live widgets, so express quizzes as readable MCQs and provide the answer key separately.
- At the end of a subject, after all its chapters are drafted and reviewed, create a combined reader edition under that subject's `editions/` folder. Preserve chapter order, all explanations, tests and local illustrations. The edition must not be published as complete while any chapter is only a placeholder.

For the Foundation Mathematics subject, the illustrated publishing guide is [here](../course/subjects/01-foundation-mathematics/images/README.md), and the final reader-edition plan is [here](../course/subjects/01-foundation-mathematics/editions/README.md). The first five chapters now have embedded diagrams. Future chapters must follow the same standard.

## 0.7 Mathematical notation – mandatory readability rule

Mathematical expressions must appear as readable, rendered equations to learners. Do not leave raw LaTeX commands such as `\\frac`, `\\sqrt`, `\\times` or `\\div` visible. In GitHub Markdown, use single dollar signs for inline mathematics and double dollar signs on separate lines for display mathematics. Example: `$12 / 3 = 4# RRB Station Master Examination – Complete Beginner-to-Exam-Ready Course

> **This is the master project guide and continuation document. Read it first whenever you open, continue, review, or hand over this project.** It records the project's purpose, learner profile, examination-syllabus boundaries, complete textbook roadmap, teaching rules, content standards, repository structure, progress, and the exact next task. It is deliberately detailed so work can continue consistently even in a new chat or after a long gap.

**Project repository:** [`AshfaqAIML/Station-Master`](https://github.com/AshfaqAIML/Station-Master)  
**Default branch:** `main`  
**Primary audience:** A complete beginner preparing for the Indian Railways RRB Station Master recruitment examination  
**Teaching language:** Simple, clear English  
**Project format:** Textbook-style Markdown course with illustrated chapter PDFs, exercises, answer keys, assessments, mock tests, CBAT preparation, and revision material  
**Project status:** In progress; see [Current progress and exact next task](#15-current-progress-and-exact-next-task).

---

## 0. Read this first – instructions for a future assistant or contributor

> **Canonical reader route:** `course/README.md` → `course/subjects/` → the subject's `lessons/` folder. This guide preserves project rules and continuation context. Readers should use `course/`, not the older book-grouped drafting paths, to navigate the lessons.

This section is an operating handover. Follow it before creating new lessons or editing files.

### 0.1 What this project is

Build a **complete, beginner-friendly, textbook-quality RRB Station Master preparation programme**. The learner may have weak or incomplete foundations in Mathematics, Science, English reading, and Reasoning. Teach from the beginning; do not assume prior subject knowledge.

The intended progression is:

**Foundation → Basic concepts → Detailed subject learning → Solved examples → Independent practice → Examination-level practice → Chapter and subject tests → CBT mocks → CBAT preparation → Final revision.**

The project is not a collection of short notes. Each topic must be taught properly and placed in a logical learning sequence.

### 0.2 Current checkpoint – Book 9 Question Bank

The 110 planned lesson pages are drafted. Subject 12 – CBAT Preparation is drafted through **Chapter 110 – Speed, Accuracy and Performance Review**. Its Markdown lesson, separate answer key and twelve SVG diagrams are on `main`. The associated PDF workflow reported success, but the expected Chapter 110 PDF remains absent from the remote `main` branch; keep this as a separate publication-check item. Page-by-page visual review of Chapters 99–110 remains pending.

The next curriculum stage is **Book 9 – Complete Topic-Wise Question Bank** (Stage 4 – Practice and Question Banks). Read `course/question-bank/course_outline_document.md` before adding question sets. It consolidates the source hierarchy, seven repository collection categories, five difficulty levels, question IDs, answer-key requirements, and publication QA.

The first Book 9 collection is Mathematics and Numerical Ability. All eight topic sets are published:

- Number System (Subject 05, Lesson 001 – Chapter 34): Set 001, 25 original MCQs and a separate explained answer key.
- LCM and HCF (Subject 05, Lesson 002 – Chapter 35): Set 001, 25 original MCQs and a separate explained answer key.
- Ratio and Proportion (Subject 05, Lesson 003 – Chapter 36): Set 001, 25 original MCQs and a separate explained answer key.
- Average (Subject 05, Lesson 004 – Chapter 37): Set 001, 25 original MCQs and a separate explained answer key.
- Percentage (Subject 05, Lesson 005 – Chapter 38): Set 001, 25 original MCQs and a separate explained answer key.
- Profit, Loss and Discount (Subject 05, Lesson 006 – Chapter 39): Set 001, 25 original MCQs and a separate explained answer key.
- Time, Speed and Distance (Subject 05, Lesson 007 – Chapter 40): Set 001, 25 original MCQs and a separate explained answer key.
- Power and Work (Subject 05, Lesson 008 – Chapter 41): Set 001, 25 original MCQs and a separate explained answer key.
- Files: `course/question-bank/mathematics-and-numerical-ability/`.
- Central entry point: `course/question-bank/README.md`.

All eight sets have been checked for 25 unique IDs each, five questions at each difficulty level, four options per question, 25 matching explanations, reciprocal file links and numerical correctness. The Power and Work set covers mechanical work, force and displacement, angled forces, power, lifting, kinetic energy, electrical energy and efficiency. The Average set covers calculating averages and totals, missing values, adding/removing/replacing values, combined group averages, equally spaced numbers and practical applications. All eight sets are original practice, not actual previous-year papers.

**Published Advanced Mathematics sets:** Introduction to Algebra – Set 001 and Algebraic Operations – Set 001 (Subject 06, Lessons 001–002), 50 original questions and separate explained answer keys. Book 9 total: ten sets and 250 original questions. **Exact next content task:** Linear Equations – Set 001 (Subject 06, Lesson 003 – Chapter 44). Keep the Chapter 110 PDF publication check and earlier page-by-page PDF reviews as separate pending quality tasks.

### 0.3 Required restart procedure

At the beginning of any new session, do the following:

1. Read this `README.md` completely enough to understand the project rules, roadmap, current progress, and next task.
2. Read `progress/COURSE-STATUS.md` to check the latest recorded work.
3. Read `docs/PROJECT-STANDARDS.md` before writing instructional content.
4. Read `docs/OFFICIAL-SYLLABUS-ANALYSIS.md` before creating or changing examination-specific material.
5. Read `docs/COURSE-ARCHITECTURE.md` if the book structure, dependencies, or learning sequence needs clarification.
6. Inspect the relevant book README, existing chapter files, answer keys, and repository status before editing. Preserve existing user work; do not replace files blindly.
7. Continue from the exact next unchecked task. If the status file and actual files disagree, inspect the files and correct the status record rather than assuming either one is correct.
8. After producing a chapter, verify its explanations, calculations, question wording, answer key, links, and filename. Update all progress documents.
9. Report honestly what was written, checked, committed, or pushed. A local file is not a GitHub commit; a local commit is not a remote push.

### 0.4 How to respond when the learner says “next”

The learner commonly advances the course by saying **“next”** or **“nxt.”** Interpret this as a request to continue the current course sequence, not as a request to redesign the project.

- Continue with the next lesson or chapter in sequence.
- Do not repeat completed lessons.
- Do not ask for project details already recorded here.
- Keep the same beginner-friendly explanation style.
- When a chapter is complete, include exercises and a chapter-end test; keep the answer key separate where practical.
- Do not jump to the next chapter until the current chapter content is complete.

### 0.5 Non-negotiable truthfulness rules

- Do not invent official examination rules, test batteries, marks, cut-offs, question formats, or notification updates.
- Distinguish **officially named topics**, **foundation prerequisites**, and **supplementary practice**.
- Do not call generated questions actual previous-year questions.
- Do not claim a chapter, book, audit, Git commit, or push is complete unless it has actually been completed and checked.
- Never put access tokens, passwords, or other credentials in this repository, README, lesson files, logs, or project memory.

---

## 0.6 Illustrated Markdown chapters and the final subject reader

The learner wants the repository to feel like the complete chapters shown in the chat, not like bare text files. Follow this publishing approach for every new lesson:

- The individual Markdown lesson file is the canonical reader page and must contain the full chapter, not a short outline or a summary of the chat lesson.
- Embed useful diagrams and images directly in that Markdown using relative paths to locally stored assets in the subject's `images/` folder.
- Use meaningful image alternative text and a short caption where needed. Prefer accurate SVG diagrams for mathematical methods; do not depend on external image URLs.
- Keep chapter tests in the lesson file and keep detailed answers in the matching separate answer-key file.
- GitHub renders Markdown and embedded images together. It cannot reproduce chat-only interactive controls as live widgets, so express quizzes as readable MCQs and provide the answer key separately.
- At the end of a subject, after all its chapters are drafted and reviewed, create a combined reader edition under that subject's `editions/` folder. Preserve chapter order, all explanations, tests and local illustrations. The edition must not be published as complete while any chapter is only a placeholder.

For the Foundation Mathematics subject, the illustrated publishing guide is [here](../course/subjects/01-foundation-mathematics/images/README.md), and the final reader-edition plan is [here](../course/subjects/01-foundation-mathematics/editions/README.md). The first five chapters now have embedded diagrams. Future chapters must follow the same standard.

; for a displayed fraction use:

```text
$
\\frac{12}{3}=4
$
```

Never use square brackets alone as math delimiters (for example, `[ \\frac{12}{3}=4 ]`) or put equations inside code formatting. Use ordinary symbols such as `12 ÷ 3 = 4` when they are clearer. Review rendered GitHub pages and PDFs for fractions, powers, roots and multi-line calculations before publishing. Apply this rule to all future lessons, question sets, options, answer keys and revision material.

## 1. Project objective and learner profile

### 1.1 Main objective

Create a complete study course that takes a learner from absolute beginner level to confident examination preparation for the RRB Station Master recruitment examination.

By the end, the learner should be able to:

- Understand the foundational knowledge needed for every subject.
- Explain the concepts in the examination syllabus in their own words.
- Solve numerical problems with clear working.
- Read and interpret tables, charts, graphs, and written information.
- Solve logical and mental-reasoning questions systematically.
- Understand English comprehension passages without assuming advanced fluency.
- Practise with reliable topic-wise questions and realistic CBT mock examinations.
- Understand the official CBAT requirements and practise relevant aptitude skills.
- Review mistakes, identify weak subjects, and follow a final revision plan.

### 1.2 Learner assumptions

Assume the learner:

- May have forgotten school-level Mathematics.
- May not be comfortable with fractions, decimals, percentages, ratios, or algebra.
- May need basic Science explained using familiar everyday examples.
- May be an intermediate or developing English reader.
- May not know how to approach reasoning questions.
- Needs detailed instruction, not just a list of formulas or answers.

Do not mistake simple language for shallow content. Explanations must remain complete and accurate while using ordinary words.

### 1.3 Teaching language and tone

Use simple, direct English. Define technical words immediately. Avoid unnecessary jargon, unexplained abbreviations, and long sentences. Use Indian examples, Indian number formatting where useful, and Indian currency (`₹`) where relevant. Keep standard mathematical notation and explain it before use.

---

## 2. Examination reference and syllabus accuracy

### 2.1 Primary examination reference

The project was set up around the dedicated **CEN 08/2026 – Station Master** recruitment notice. The Ministry of Railways' Press Information Bureau announcement dated **27 October 2026** states that Station Master recruitment is to be notified separately from 2026 onwards and points candidates to the detailed CEN 08/2026 notification.

- [CEN 08/2026 – Station Master detailed notification (official RRB PDF)](https://rrb.indianrailways.gov.in/-/image/1793016771817CEN_08_2026_StationMaster.pdf/examsDocuments)
- [PIB announcement – Indian Railways to Recruit 1,265 Station Masters Nationwide](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2329071&lang=2&reg=48)
- [Official Railway Recruitment Board portal](https://rrb.indianrailways.gov.in/)
- [Official RRB application portal](https://www.rrbapply.gov.in/)
- [Research Designs and Standards Organisation (RDSO)](https://rdso.indianrailways.gov.in/)
- [RDSO Aptitude Test FAQ (PDF)](https://rdso.indianrailways.gov.in/uploads/File/FAQ%20.pdf)

**Important verification status:** The existence of CEN 08/2026 and the separate Station Master recruitment decision are supported by the PIB announcement. The detailed notification PDF is the controlling source for the examination pattern, syllabus, eligibility, stages, qualifying marks, and all other recruitment provisions. The detailed numerical pattern below is the project's working snapshot taken from the CEN material reviewed during project setup. Re-open the official PDF and check every applicable corrigendum before publishing or relying on exam-specific figures. If the official document changes, update this README and the syllabus-analysis document first, then update affected books and tests.

### 2.2 Working CBT pattern recorded for course design

The project currently records this CBT structure:

| Section | Indicative questions |
|---|---:|
| Basic Science, Mathematical and Analytical Capability | 60 |
| Logical Capability | 20 |
| Mental Reasoning | 20 |
| **Total** | **100** |

Working snapshot:

- Total questions: **100**.
- Duration: **120 minutes**.
- Total marks: **100**, with one mark per question.
- Negative marking: **one-third mark** for each incorrect answer.
- Unattempted questions: no marks deducted.
- The section-wise question distribution is recorded as **indicative**, not a guarantee that every actual paper will use the exact same split.

Do not assign official marks to individual chapters unless the latest notification expressly does so. The 60/20/20 split is a section-level working pattern, not a chapter-wise weightage table.

### 2.3 Selection stages recorded in the project

The working selection sequence is:

1. Computer Based Test (CBT).
2. Computer Based Aptitude Test (CBAT) for candidates shortlisted under the applicable rules.
3. Document Verification (DV).
4. Prescribed medical examination.

Always confirm the current sequence and shortlisting rules in the applicable notification.

### 2.4 CBT scoring and CBAT snapshot

The course's current working notes record:

| Item | Recorded rule |
|---|---|
| CBT correct answer | +1 mark |
| CBT incorrect answer | −1/3 mark |
| CBT unattempted answer | 0 marks |
| CBAT negative marking | No negative marking, as described in RDSO's published FAQ |
| CBAT minimum T-score | At least 42 in each applicable test/score dimension, as described in RDSO's published FAQ |
| Final merit weightage | 70% CBT and 30% CBAT, as described in RDSO's published FAQ and subject to the current recruitment notice |

RDSO's published FAQ explains that the Station Master/Traffic Assistant aptitude battery contains five tests and can generate six scores because the fifth test assesses two separate personality dimensions. Both dimensions must meet the minimum T-score criterion described in the FAQ. RDSO also explains that a T-score is a converted score based on the test-group mean and standard deviation; it is not simply the candidate's raw number of correct answers.

Sources: [RDSO Aptitude Test FAQ](https://rdso.indianrailways.gov.in/uploads/File/FAQ%20.pdf), especially the answers about T-score qualification, score conversion, five tests/six scores, no negative marking, and 70:30 merit weightage. Check whether a later RDSO document or CEN corrigendum supersedes this FAQ before presenting it as current.

### 2.5 Official topics, foundation topics, and supplementary practice

Every syllabus entry in this project must be assigned to one of the following categories:

- **Officially listed:** A topic or subject explicitly named in the current applicable notification.
- **Foundation prerequisite:** Basic knowledge taught because the learner needs it to understand an official topic. It is not automatically a separate official syllabus item.
- **Supplementary practice:** An additional topic or question variation that may strengthen preparation but must not be represented as an explicit official requirement unless confirmed.

Examples of important distinctions:

- The working topic list names **Power and Work**. The conventional arithmetic chapter **Time and Work** can be useful supplementary practice, but do not describe it as an explicitly named standalone official topic unless the current notification confirms it.
- Bar graphs and line graphs are useful ways to teach the broad topic of charts and graphs. Do not call them separate official subheadings unless the notice does so.
- Alphabetical series and other pattern variations may be taught as supplementary exercises under series completion if they are not individually named in the official syllabus.
- Observation, attention, concentration, memory, decision-making, and spatial exercises may support aptitude development. Do not invent official CBAT battery names from these general skill labels.

### 2.6 Detailed syllabus map used for course planning

The following is the project syllabus map captured during setup. Verify it against the current official notification before final publication.

#### A. Mathematics

1. Number System
2. LCM and HCF
3. Ratio and Proportion
4. Average
5. Percentage
6. Profit, Loss and Discount
7. Time, Speed and Distance
8. Power and Work
9. Algebra
10. Linear Equations
11. Arithmetic Progression
12. Geometry
13. Trigonometry
14. Area and Volumes / Mensuration
15. Probability
16. Basic Statistics

Foundation prerequisites include counting, number names, place value, face value, addition, subtraction, multiplication, division, multiplication tables, fractions, decimals, positive and negative numbers, basic percentages and ratios, and BODMAS.

#### B. Basic Science

1. Units and Measurements
2. Mass, Weight and Density
3. Work and Power
4. Energy and Kinetic Energy
5. Force and Friction
6. Speed and Velocity
7. Relative Velocity
8. Heat and Temperature
9. Basic Electricity
10. Levers and Simple Machines

Foundation lessons may introduce the meaning of Science, physical quantities, measurement, elementary motion, and familiar everyday examples before the detailed syllabus lessons.

#### C. Data Analysis and Interpretation

1. Understanding numerical information
2. Reading text-based information
3. Tables and tabular data
4. Charts and graphs
5. Scatter plots
6. Pie charts
7. Statistical curves and distributions
8. Venn diagrams
9. Data sufficiency
10. Data arrangement
11. Multi-source data interpretation
12. Drawing conclusions from information

Bar graphs and line graphs are recommended learning forms under charts and graphs. Prerequisites: arithmetic, fractions, decimals, percentages, ratios, averages, and basic reading.

#### D. Logical Reasoning

1. Binary Logic
2. Syllogism
3. Clocks
4. Calendars
5. Assumptions
6. Blood Relations
7. Family Trees
8. Logical Puzzles

Teach the meaning of statements, conditions, relationships, and conclusions before introducing complex problems.

#### E. English Reading Comprehension

The working syllabus notes include passages that may draw on:

- History
- Society
- Literature
- Science
- Environment
- Abstract topics
- Mythology
- Technology
- Culture

Teach students to identify the main idea, supporting ideas, specific information, applications, logical structure, writer's style, and conclusions supported by the passage. Start with short and simple passages and gradually increase difficulty.

#### F. Mental Reasoning

1. Analogy
2. Series Completion
3. Coding and Decoding
4. Ranking
5. Arrangements

Use number, letter, word, and symbol variations where appropriate. Label any extra pattern type as supplementary if it is not explicitly named by the official source.

#### G. CBAT

Begin CBAT content with an official-document review. Teach the actual purpose, structure, stages, test instructions, scoring, and qualification requirements only to the extent supported by current RRB/RDSO documents. Supporting training exercises may address observation, attention, concentration, memory, instruction-following, speed, accuracy, decision-making, spatial understanding, and mental processing. These descriptions are preparation goals, not official battery titles.

### 2.7 Subject overlaps

Connect overlapping knowledge across books rather than teaching it in isolation.

| Related areas | Shared knowledge |
|---|---|
| Mathematics and Science | Speed, measurement, work, power, and calculations |
| Mathematics and Data Interpretation | Percentages, ratios, averages, and statistics |
| Logical and Mental Reasoning | Patterns, relationships, and logical thinking |
| English and Data Interpretation | Reading information and drawing supported conclusions |
| Mental Reasoning and CBAT preparation | Attention, processing speed, and accuracy |

---

## 3. Complete course roadmap – 11-book textbook series

The course is divided into seven learning stages and eleven books. The architecture below is the full planned curriculum. A planned chapter is not considered written or complete until its actual lesson file, exercises, answers, and assessment have been produced and checked.

### Stage 1 – Foundation

## Book 1 – Foundations for Complete Beginners

**Purpose:** Build the basic knowledge required before the main subject textbooks. No prior knowledge should be assumed. This book has four parts.

### Part A – Basic Mathematics

| Chapter | Planned topic and coverage |
|---|---|
| 1 | **Understanding Numbers:** meaning of numbers; ten digits; counting; number names; place value; face value; expanded form; comparing numbers; ascending and descending order; odd and even numbers. |
| 2 | **Addition:** meaning and symbols; counting and number-line addition; addition without carrying; addition with carrying; column method; adding three or more numbers; zero; mental addition; daily-life word problems; properties of addition. |
| 3 | **Subtraction:** meaning of subtraction; taking away and finding the difference; number-line subtraction; subtraction without borrowing; subtraction with borrowing/regrouping; subtraction across zeros; column method; checking subtraction using addition; mental subtraction; word problems. **This is the next chapter to write.** |
| 4 | **Multiplication:** repeated addition; multiplication sign; arrays and groups; multiplication tables; single-digit multiplication; carrying; two- and three-digit multiplication; multiplication by 10, 100, and 1,000; properties; word problems. |
| 5 | **Division:** sharing and grouping; division terms; division as the reverse of multiplication; exact division; remainders; short division; long division; division by 10, 100, and 1,000; checking answers; word problems. |
| 6 | **Multiplication Tables:** tables from 1 to 20 as appropriate; patterns; related multiplication facts; mental recall; practice and speed-building methods. |
| 7 | **Fractions:** numerator and denominator; unit and non-unit fractions; proper, improper and mixed fractions; equivalent fractions; simplest form; comparison; addition and subtraction; multiplication and division at a suitable level; everyday examples. |
| 8 | **Decimals:** tenths, hundredths and thousandths; place value; reading and writing decimals; comparing decimals; converting simple fractions to decimals; addition and subtraction; multiplication and division basics; money and measurement applications. |
| 9 | **Basic Percentages:** meaning of percent; the symbol `%`; fractions/decimals/percent conversions; finding simple percentages; percentage of quantities; everyday examples. |
| 10 | **Basic Ratios:** meaning of ratio; writing and reading ratios; simplifying ratios; equivalent ratios; comparing quantities; simple proportion ideas. |
| 11 | **Basic Calculations:** mixed arithmetic; estimation; checking calculations; mental arithmetic; order of operations preparation; practical numerical problems. |
| 12 | **Positive and Negative Numbers:** number line; positive and negative integers; zero; comparing integers; addition and subtraction of signed numbers; simple multiplication and division rules. |
| 13 | **BODMAS:** brackets, orders, division, multiplication, addition and subtraction; order of operations; left-to-right handling where required; nested examples; common mistakes. |

### Part B – Basic Science

| Chapter | Planned topic and coverage |
|---|---|
| 14 | **Meaning of Science:** observation, questions, experiments, evidence, and everyday examples of science. |
| 15 | **Physical Quantities:** what can be measured; length, mass, time, temperature, area, volume, and other introductory quantities. |
| 16 | **Units and Measurements:** standard units; SI basics; measuring instruments; reading measurements; conversions; accuracy and common errors. |
| 17 | **Basic Motion:** rest and motion; position; distance; time; simple motion observations; introductory speed. |
| 18 | **Force:** meaning of force; push and pull; effects of force; everyday examples; basic units and simple applications. |
| 19 | **Work and Energy:** everyday versus scientific meaning of work; energy forms; energy transfer and transformation; basic examples. |
| 20 | **Heat:** sources of heat; heating and cooling; conduction, convection and radiation at an introductory level. |
| 21 | **Temperature:** meaning; difference between heat and temperature; thermometers; Celsius and other scales as needed. |
| 22 | **Basic Electricity:** electric charge; current; voltage; resistance; conductors and insulators; cells; simple circuits; electrical safety. |

### Part C – Basic English

| Chapter | Planned topic and coverage |
|---|---|
| 23 | **Understanding English Sentences:** words, phrases and sentences; subject and verb at a basic level; sentence meaning; punctuation where it affects understanding. |
| 24 | **Common Vocabulary:** high-frequency words; simple synonyms and antonyms; words commonly used in examination instructions; meanings in context. |
| 25 | **Understanding Questions:** question words; identifying what is being asked; reading MCQ instructions; negative wording such as “not” and “except”. |
| 26 | **Reading Short Passages:** sentence-by-sentence reading; locating facts; understanding paragraph meaning; simple comprehension. |
| 27 | **Finding the Main Idea:** topic versus main idea; title; supporting details; identifying the central message. |
| 28 | **Understanding Instructions:** sequence words; conditions; directions; applying written instructions carefully. |

### Part D – Basic Reasoning

| Chapter | Planned topic and coverage |
|---|---|
| 29 | **Understanding Patterns:** repeated patterns; changes; simple number and shape patterns. |
| 30 | **Recognising Relationships:** same/different; part/whole; cause/effect; basic number and word relationships. |
| 31 | **Identifying Differences:** comparing objects, words, numbers, and simple figures. |
| 32 | **Basic Number Patterns:** counting patterns; addition/subtraction patterns; skip counting; simple sequences. |
| 33 | **Simple Logical Thinking:** facts, conditions, simple conclusions, and explaining why an answer follows. |

**Book 1 completion standard:** All four parts must be written, exercised, tested, and checked. Do not mark Book 1 complete after Mathematics alone.

---

### Stage 2 – Basic and detailed subject learning

## Book 2 – Mathematics: Arithmetic and Numerical Ability

**Purpose:** Teach the main arithmetic topics after the learner has mastered Book 1 foundations.

1. **Number System:** natural, whole, integer, rational and other relevant number types; divisibility; factors; multiples; primes; composite numbers; remainders; properties and problems.
2. **LCM and HCF:** factors and multiples; prime factorisation; listing method; division method; relation between LCM and HCF where applicable; word problems.
3. **Ratio and Proportion:** equivalent ratios; simplification; comparison; division in a ratio; direct and inverse proportion where appropriate; word problems.
4. **Average:** arithmetic mean; sum and count; missing value; combined average; change in average; practical problems.
5. **Percentage:** conversions; percentage of a quantity; increase and decrease; successive changes if appropriate; applications.
6. **Profit, Loss and Discount:** cost price; selling price; marked price; profit and loss; profit/loss percentage; discount; successive discount if appropriate; word problems.
7. **Time, Speed and Distance:** distance, speed, time; formula triangle and derivation; units; average speed; relative motion; trains and other relevant applications if suitable.
8. **Power and Work:** the mathematical treatment of the named syllabus topic; distinguish it clearly from the separate supplementary arithmetic topic of Time and Work.

**Supplementary only unless newly verified:** Time and Work as commonly taught in aptitude arithmetic.

## Book 3 – Advanced Mathematics and Mathematical Applications
**Purpose:** Cover algebraic, geometric, progression, mensuration, probability, and statistics topics after arithmetic foundations.

1. **Introduction to Algebra:** variables, constants, coefficients, terms, expressions, and simple substitution.
2. **Algebraic Operations:** addition, subtraction, multiplication and division of expressions; brackets; identities where relevant.
3. **Linear Equations:** meaning of equality; one-variable equations; solving step by step; checking; word problems.
4. **Arithmetic Progression:** sequences; first term; common difference; nth term and sum only to the level justified by the syllabus and preparation needs.
5. **Basic Geometry:** points, lines, rays, angles, parallel/perpendicular lines, polygons, and core properties.
6. **Triangles and Circles:** triangle types; angle properties; congruence/similarity where appropriate; circle parts; basic theorems and calculations.
7. **Trigonometry:** right triangles; sine, cosine and tangent; ratios; standard angles; identities and simple applications at a beginner-to-exam level.
8. **Mensuration – Area and Volumes:** perimeter; plane figures; surface area; volume; units; conversions; solved applications.
9. **Probability:** experiments; outcomes; sample space; events; favourable outcomes; elementary probability.
10. **Statistics:** data; frequency; mean; median; mode; range; reading and interpreting basic statistical information.

## Book 4 – Complete Basic Science

**Purpose:** Develop the concepts behind the Science syllabus with definitions, familiar examples, diagrams, formulas, and numerical problems.

1. **Units and Measurements:** physical quantities; SI base and derived units; prefixes; instruments; conversions; measurement errors and significant ideas as appropriate.
2. **Mass, Weight and Density:** mass versus weight; gravitational effect; density; units; formulas; numerical problems.
3. **Motion:** rest and motion; distance and displacement; scalar/vector ideas if needed; time; basic graphs where appropriate.
4. **Speed and Velocity:** definitions; difference; average speed/velocity; formulas; units; numerical examples.
5. **Relative Velocity:** direction and motion of two objects; same and opposite directions; worked problems.
6. **Friction:** causes; static/sliding/rolling friction; advantages; disadvantages; ways to increase or reduce friction.
7. **Work and Power:** scientific work; force and displacement; power; units; formulas; applications and calculations.
8. **Energy:** forms; transfer; transformation; conservation; everyday and railway-related examples where accurate.
9. **Kinetic Energy:** moving objects; formula; dependence on mass and speed; numerical questions.
10. **Heat and Temperature:** distinction; temperature measurement; heat transfer; expansion and practical applications as appropriate.
11. **Basic Electricity:** current, potential difference, resistance; circuit symbols; Ohm's law if within the relevant depth; series/parallel basics if useful; safety.
12. **Levers and Simple Machines:** fulcrum, load, effort; classes of lever; mechanical advantage; pulleys and inclined planes as supplementary/simple-machine context.

## Book 5 – Complete Data Analysis and Interpretation

**Purpose:** Teach students to extract, calculate, compare, and interpret information presented in words, tables, charts, diagrams, and multiple sources.

1. **Introduction to Data:** meaning of data; numerical information; units; categories; data versus conclusion.
2. **Reading Text-Based Data:** finding numerical facts, conditions, comparisons, and important details in paragraphs.
3. **Understanding Tables:** rows, columns, headings, totals, differences, missing entries, and comparisons.
4. **Bar Graphs:** reading bars, scales, categories, totals, and comparisons. Treat as a teaching form under graphs unless official text lists it separately.
5. **Line Graphs:** changes over time; increases/decreases; reading multiple lines. Treat as a teaching form under graphs unless officially separate.
6. **Pie Charts:** sectors; fractions; percentages; angles; comparing categories; calculations.
7. **Scatter Plots:** axes; points; clusters; positive/negative/no apparent relationship; avoid unsupported causal claims.
8. **Statistical Curves and Distributions:** frequency; shape; centre; spread; interpreting a distribution and its features at the required level.
9. **Venn Diagrams:** sets; membership; union; intersection; complement where appropriate; two- and three-set problems.
10. **Data Sufficiency:** determine whether one or more statements contain enough information; distinguish sufficiency from solving.
11. **Data Arrangement:** place information into a table, order, or structured form under conditions.
12. **Multi-Source Data Analysis:** combine multiple tables, charts, passages, or data sources without mixing units or time periods.
13. **Drawing Conclusions:** supported inference; comparison; trend; identifying what can and cannot be concluded.

Use realistic examples involving passenger counts, ticket sales, train schedules, station activity, monthly revenue, population, production, and distribution. Use fictional data for teaching unless clearly identified as sourced real data.

## Book 6 – Logical Reasoning and Reading Comprehension

**Purpose:** Teach the logical and English comprehension skills recorded in the syllabus map.

### Part A – Logical Reasoning

1. **Introduction to Logic:** statements, facts, conditions, and conclusions.
2. **Binary Logic:** true/false statements, combinations, conditions, and logical operations at the required level.
3. **Syllogism:** statements, categories, Venn representations, valid conclusions, and common traps.
4. **Clocks:** clock face, hour/minute hands, time relationships, angle problems, and standard question patterns.
5. **Calendars:** days, dates, months, ordinary/leap years, odd days if required, and date questions.
6. **Assumptions:** what is stated versus assumed; necessary assumptions; statement-based reasoning.
7. **Blood Relations:** family terms, generations, maternal/paternal links, and multi-step relations.
8. **Family Trees:** diagrams; symbols; identifying relationships from a tree.
9. **Logical Puzzles:** conditions; ordering; seating/position arrangements where relevant; elimination and systematic tables.

### Part B – Reading Comprehension

10. **Understanding Passages:** read sentences and paragraphs; understand context and structure.
11. **Main Idea:** identify the central message, purpose, and suitable title.
12. **Supporting Ideas:** identify reasons, explanations, examples, and evidence.
13. **Finding Information:** locate specific facts and details without relying on outside assumptions.
14. **Application:** apply a passage's stated principle or information to a new situation.
15. **Logical Structure:** sequence, comparison, cause/effect, problem/solution, and argument structure.
16. **Writer's Style and Purpose:** understand tone, style, and purpose only when supported by textual evidence.
17. **Drawing Conclusions:** infer carefully; distinguish a supported inference from an unsupported assumption.

Use gradually harder passages based on history, society, literature, science, environment, abstract ideas, mythology, technology, and culture. Explain difficult words simply. Do not assume fluent English reading.

## Book 7 – Complete Mental Reasoning

**Purpose:** Build speed, accuracy, pattern recognition, and systematic problem-solving.

1. **Analogy:** word, number, letter, and relationship analogies.
2. **Series Completion:** number and other sequence patterns; differences; alternating patterns; identify the rule before choosing the answer.
3. **Coding and Decoding:** letter, number, word, and symbol codes; identify and apply the rule.
4. **Ranking:** positions; order; left/right/top/bottom; comparisons; missing ranks.
5. **Arrangements:** ordering people or objects under conditions; tables and diagrams; eliminate contradictions systematically.

Use five practice levels in every major topic:

- Level 1 – Very Easy
- Level 2 – Easy
- Level 3 – Moderate
- Level 4 – Difficult
- Level 5 – Examination Level

Alphabetical series, mixed pattern variations, and other useful forms may be included as supplementary exercises when not separately listed in the controlling official source.

---

### Stage 3 – Aptitude preparation

## Book 8 – Complete CBAT Preparation

**Purpose:** Prepare the learner for the Station Master Computer Based Aptitude Test using accurate official information and appropriate additional skill-building exercises.

### Part A – Understand the test

1. **Introduction to CBAT:** purpose; why aptitude is assessed for safety-related railway work; how it differs from CBT.
2. **CBT versus CBAT:** format, objectives, scoring, qualification, and preparation differences.
3. **Official CBAT Rules:** shortlisting, test language, qualifying requirements, score treatment, and final merit only as confirmed by the latest RRB notice/RDSO documents.
4. **Understanding T-Scores:** raw score; mean; standard deviation; T-score conversion; why raw marks and T-scores differ. Use official examples and clearly label any extra teaching examples.

### Part B – Supporting aptitude development

5. Observation and noticing details.
6. Attention and concentration.
7. Memory and recall.
8. Following instructions accurately.
9. Speed and accuracy.
10. Decision-making using given information.
11. Spatial understanding and orientation.
12. Mental processing and responding to changing information.

These are **supporting learning areas**. They are not to be represented as official CBAT battery names unless a current official source uses those exact labels.

### Part C – Practice programme

- Begin with untimed examples so the learner understands instructions.
- Move to timed practice gradually.
- Keep practice exercises clearly separate from official test material.
- Track speed, accuracy, missed instructions, and recurring mistakes.
- Teach the learner to use the official example questions/instructions and to manage time and rest periods appropriately.
- Do not claim that ordinary MCQ tests reproduce or replace the actual CBAT.

### Part D – Official reference and revision

Maintain a source log for the current RRB notification, RDSO FAQ/guidelines, amendments, and dates checked. Recheck before every new edition or major update.

---

### Stage 4 – Practice and question banks

## Book 9 – Complete Topic-Wise Question Bank

**Purpose:** Give students enough graduated practice to apply every taught concept and identify weak areas.

Create separate collections for:

1. Mathematics
2. Basic Science
3. Data Analysis and Interpretation
4. Logical Reasoning
5. Reading Comprehension
6. Mental Reasoning

For each major topic, prepare questions at five levels: basic understanding, easy, moderate, difficult, and examination level.

Question types may include:

- Multiple-choice questions with four options where suitable.
- Numerical problems.
- Conceptual Science questions.
- Logical statements and puzzles.
- Data tables, charts, graphs, and multi-source sets.
- Reading comprehension passages.
- Mixed questions combining multiple concepts.

Every question must:

- Be clearly worded and have one defensible correct answer where it is a single-answer MCQ.
- Have plausible but unambiguous options.
- Be checked for calculation and answer-key accuracy.
- Be mapped to a syllabus topic or clearly labelled supplementary topic.
- Have a difficulty label.
- Include a complete explanation in the answer key.
- Explain common distractors when helpful.
- Avoid unnecessary duplication.

**Previous-year questions:** Use the label “actual previous-year question” only when the year, exam, and source are verified. Label newly written questions “original practice question” or “examination-style question.” Never fabricate PYQs.

## Book 10 – Complete Testing and Mock Examination System

**Purpose:** Evaluate readiness systematically and provide useful performance feedback.

### Test types

1. **Lesson exercises:** short checks after a lesson.
2. **Chapter tests:** test the complete chapter, including basic, conceptual, numerical, and examination-level questions.
3. **Part tests:** combine chapters within one part of a book.
4. **Subject tests:** separate Mathematics, Science, Data Analysis, Logical Reasoning, Reading Comprehension, and Mental Reasoning tests as appropriate.
5. **Mixed practice tests:** combine several completed subjects.
6. **Full-length CBT mock tests:** use the latest verified official pattern, duration, marks, and negative marking.
7. **Targeted improvement tests:** generate new practice based on weak topics identified in a prior assessment.

### Full-length CBT mock requirements

The working snapshot in this README is 100 questions, 120 minutes, and the indicative 60/20/20 distribution. Revalidate before generating each series of mocks. Do not state that every live paper must have the exact same section split if the notification describes it as indicative.

Do not show solutions before the learner submits the mock when it is intended to simulate an examination.

### Required performance report

After submission, report:

- Total questions and marks available.
- Correct answers.
- Incorrect answers.
- Unattempted questions.
- Final score using the verified marking scheme.
- Accuracy percentage, with the denominator clearly defined.
- Section-wise performance.
- Topic-wise weak areas.
- Time management and question-attempt pattern where data is available.
- Detailed explanations for incorrect answers.
- A practical improvement plan and a targeted follow-up test.

Do not make a performance claim unsupported by the answers or timing data actually collected.

## Book 11 – Final Revision and Examination Handbook

**Purpose:** Consolidate the complete course without removing concepts that the student still needs.

1. **Mathematics Formula Handbook:** formulas, symbols, conditions, units, and examples.
2. **Calculation Handbook:** arithmetic methods, estimation, and time-saving approaches taught after normal methods.
3. **Science Quick Revision:** definitions, physical quantities, units, formulas, diagrams, and common confusions.
4. **Data Interpretation Handbook:** table, graph, chart, Venn, sufficiency, and multi-source methods.
5. **Reasoning Handbook:** patterns, steps, diagrams, rules, and common traps.
6. **Reading Comprehension Handbook:** passage-solving method, vocabulary, inference, and common errors.
7. **CBAT Revision:** official structure and requirements, T-score explanation, practice guidance, and source links.
8. **Final Examination Strategy:** study planning, revision order, question selection, time management, accuracy, and examination-day checklist.

Include daily revision, weekly subject revision, monthly mixed revision, flashcards, quick questions, and a final full-syllabus revision programme. Use spaced revision so that older topics are revisited.

---

## 4. Standard structure required for every lesson and chapter

All books must follow a consistent teaching format. A chapter may adapt the sequence where necessary, but must not omit essential teaching and practice components.

### 4.1 Standard chapter template

1. Chapter title and book/part reference.
2. Learning level (beginner, basic, intermediate, advanced, or examination level).
3. What the learner will be able to do after the chapter.
4. Prerequisite knowledge; state “none” when there is no prerequisite.
5. Simple introduction explaining why the topic matters.
6. Important words and their plain-language meanings.
7. Basic concept explained from the beginning.
8. Detailed concept explanation, in a logical sequence.
9. Everyday examples and practical applications.
10. Diagrams, tables, number lines, or text illustrations where helpful.
11. Step-by-step solved examples, starting easy and increasing in difficulty.
12. Normal solution method before shortcuts or tricks.
13. Common mistakes and how to avoid them.
14. Topic-wise practice exercises.
15. Chapter summary and important rules/formulas.
16. Chapter-end test.
17. Separate answer key with full explanations.
18. Sources and accuracy notes for claims that depend on official or external material.

### 4.2 Mathematics-specific teaching rules

- Explain each symbol and term before using it.
- Explain why a formula works, not only what the formula is.
- Show every calculation step.
- Align digits correctly by place value in written methods.
- Show carrying, borrowing, regrouping, and intermediate steps.
- Use easy numbers before large or complex numbers.
- Teach the normal method first and shortcuts later.
- Include a way to check the answer where possible.
- Independently verify every numerical answer and answer key.

### 4.3 Science-specific teaching rules

- Begin with a familiar example.
- Explain the scientific meaning, which may differ from everyday language.
- Define units and symbols.
- Use labelled diagrams where they improve understanding.
- Explain formulas, conditions, and units.
- Include conceptual questions and numerical questions where suitable.
- Do not introduce a formula without explaining the quantities in it.

### 4.4 Reasoning-specific teaching rules

- Explain what the question is asking.
- Explain how to recognise the pattern, relationship, or condition.
- Show the complete thought process in learner-facing steps.
- Use diagrams, tables, or elimination grids where helpful.
- Demonstrate more than one question type for a major topic.
- Explain common traps and why wrong options are wrong.

### 4.5 Reading-comprehension-specific rules

- Begin with short, accessible passages.
- Explain unfamiliar vocabulary in context.
- Teach how to find the main idea and supporting details.
- Distinguish information stated directly from information inferred.
- Ensure each answer is supported by the passage.
- Increase passage length and difficulty gradually.

### 4.6 CBAT-specific rules

- Recheck official documents before teaching specific rules or test structure.
- Separate sourced official facts from additional aptitude-development practice.
- Do not create or claim official battery names or formats without an official source.
- State clearly that generic exercises and MCQ mock tests do not replace official CBAT practice.

---

## 5. Difficulty and learning progression

Every major topic should build through these levels:

| Level | Name | Expected learner ability |
|---|---|---|
| 1 | Very Easy | Recognise the idea and answer direct questions. |
| 2 | Easy | Apply the concept in a simple problem. |
| 3 | Moderate | Solve multi-step or combined questions. |
| 4 | Difficult | Handle unfamiliar variations and more complex conditions. |
| 5 | Examination Level | Solve realistic questions within an appropriate time limit. |

Do not introduce Level 4 or Level 5 questions before the learner has been taught the underlying concepts and simpler versions.

### Subject dependencies and recommended order

- **Book 1** is the foundation for all later books.
- **Book 2** builds arithmetic and provides essential support for Data Interpretation.
- **Book 3** builds on foundational arithmetic and develops the remaining Mathematics topics.
- **Book 4** uses basic number and measurement skills from Book 1.
- **Book 5** depends on arithmetic, fractions, decimals, percentages, ratios, averages, and reading skills.
- **Book 6** depends on basic English comprehension and elementary logical thinking.
- **Book 7** depends on number operations, pattern recognition, and relationship skills.
- **Book 8** may be studied alongside later CBT preparation; do not postpone every aptitude exercise until the end.
- **Books 9 and 10** draw from all subject books.
- **Book 11** consolidates all completed content.

The learner may study English, basic reasoning, and basic Science alongside Mathematics. Do not force a single-subject-only sequence if parallel learning is more practical.

---

## 6. Question bank, answer key, and assessment rules

### 6.1 Answer-key separation

Where practical, keep answers separate from the learner-facing exercise file so the learner can attempt questions first. Use paths under `tests/` for answer keys and assessment files. Link to the answer key from the chapter without placing the answers immediately beside every practice question.

### 6.2 MCQ quality

- Four options where appropriate.
- Exactly one correct answer for a single-answer MCQ.
- No ambiguous wording.
- No accidental clues caused by option length or grammar.
- Distractors should be plausible and traceable to common errors.
- Avoid duplicate questions unless deliberate spaced revision is intended.
- Check that the answer is not contradicted by another part of the same test.

### 6.3 Scoring

Use the latest official marking rules for full-length exam simulations. For chapter and subject tests, clearly state the scoring scheme selected for that practice test. Do not automatically apply official negative marking to every small learning exercise unless the assessment is designed to simulate the CBT.

### 6.4 Performance analysis

A useful performance report should diagnose why mistakes occurred, not just report a mark. Group mistakes into concept gaps, calculation errors, misunderstood wording, poor time allocation, guessing, or careless reading when the response data supports those categories.

---

## 7. Repository layout and file-naming rules

Use this structure as the project grows:

```text
Station-Master/
├── README.md
├── course/
│   ├── README.md
│   ├── subjects/
│   │   ├── README.md
│   │   └── 01-subject-name/
│   │       ├── README.md
│   │       ├── lessons/
│   │       └── answer-keys/
│   ├── question-bank/
│   ├── mock-exams/
│   └── revision/
├── docs/
├── progress/
└── (other supporting project files)
```

Some planned folders may not exist yet. Create them when their first real content is added; do not add empty structures just to make the tree look complete.

### File naming

Use lower-case, hyphen-separated file names. Give chapters two-digit numbers so their order remains stable:

- `chapter-01-understanding-numbers.md`
- `chapter-02-addition.md`
- `chapter-03-subtraction.md`

For separate answer keys:

- `chapter-01-answer-key.md`
- `chapter-02-answer-key.md`
- `chapter-03-answer-key.md`

Keep the same chapter number in the lesson, answer key, progress tracker, and book README.

---

## 8. Progress tracking and completion definitions

### 8.1 Status labels

Use these status labels consistently:

- **Not started:** No lesson content has been created.
- **Outline drafted:** A topic outline exists, but complete teaching content does not.
- **Drafted:** Main content exists but has not passed all quality checks.
- **Reviewed:** Explanations, examples, and structure have been checked.
- **Verified:** Calculations, answer keys, sources, and syllabus mapping have been checked as applicable.
- **Complete:** All required content and assessment components exist and pass review.
- **Published/committed:** Changes have been committed to the stated branch. A remote push must be separately confirmed.

Do not use “complete” as a synonym for “text generated.”

### 8.2 Chapter completion checklist

- [ ] Correctly mapped to the course architecture.
- [ ] Learning objectives included.
- [ ] Prerequisites identified.
- [ ] Beginner explanation is complete.
- [ ] Important terms are explained.
- [ ] Solved examples increase gradually in difficulty.
- [ ] Every calculation has been checked.
- [ ] Exercises cover all important lessons.
- [ ] Chapter summary included.
- [ ] Chapter-end test included.
- [ ] Separate answer key exists.
- [ ] Every answer-key item is verified.
- [ ] File links and numbering are correct.
- [ ] Status tracker and book README updated.

### 8.3 Book completion checklist

- [ ] All planned parts and chapters are written.
- [ ] Every official syllabus topic assigned to the book is covered.
- [ ] Foundation and supplementary topics are labelled correctly.
- [ ] All chapters pass the chapter checklist.
- [ ] Part tests and a subject-level test exist.
- [ ] Question bank coverage is sufficient.
- [ ] Terminology and notation are consistent.
- [ ] Independent content and answer-key audit completed.
- [ ] Book README and project progress updated.

---

## 9. Quality assurance and final audit

Act as an independent textbook editor, subject teacher, question setter, and syllabus auditor when reviewing the course.

Check:

1. Official syllabus coverage.
2. Correct distinction between official, foundation, and supplementary topics.
3. Correctness of definitions and explanations.
4. Correct formulas, symbols, and units.
5. Every numerical calculation and final answer.
6. Answer-key consistency with question wording and options.
7. Duplicate or near-duplicate questions.
8. Ambiguous questions or multiple correct options.
9. Missing prerequisites and unexplained terms.
10. Whether difficulty rises gradually.
11. Whether exercises actually test the taught lesson.
12. CBAT claims against official RRB/RDSO documentation.
13. Mock-test distribution and scoring against the latest notice.
14. Whether current notification amendments have been applied.
15. Links, file names, internal references, and progress records.

For each issue found, record the file, chapter, exact problem, why it matters, correction needed, and corrected text where practical. Do not declare the course complete while an official syllabus topic or required assessment remains missing.

---

## 10. Source and update policy

### 10.1 Preferred source order

1. The current applicable RRB Station Master Centralised Employment Notice (CEN), annexures, and official corrigenda.
2. Official RRB notices and recruitment portal updates.
3. RDSO documents and FAQs for aptitude-test guidance.
4. Government of India / Ministry of Railways / PIB announcements for official context.
5. Reputable educational resources for supplementary explanations only.

Third-party coaching sites may help identify common question styles, but they must not override official documents.

### 10.2 Source log requirements

When updating examination information, record:

- Document title and issuing authority.
- CEN/notice number.
- Publication or update date, when available.
- Date checked.
- Exact topic or rule supported.
- Whether it replaces or amends an earlier rule.
- The files that were updated as a result.

### 10.3 Change management

When an official change is discovered:

1. Confirm it in the official document.
2. Update `docs/OFFICIAL-SYLLABUS-ANALYSIS.md`.
3. Update the relevant section of this README.
4. Identify every affected book, chapter, CBAT guide, question bank, and mock test.
5. Correct affected content and answer keys.
6. Record the date and nature of the change in the progress log.

Do not silently change the course based on a third-party summary.

---

## 11. Current repository contents

The canonical learner-facing structure is under `course/`. It contains the course home, numbered subject folders, individual lesson files, separate answer keys, question-bank entry point, mock-exam entry point, and revision entry point. Project standards, syllabus analysis, architecture, the master handover guide, and progress tracking remain under `docs/` and `progress/`.

The previous `books/` and `tests/` paths have been replaced as the primary learner navigation route. Use the new `course/subjects/` paths in all future links and updates.

## 12. Current progress and exact next task

### 12.1 Prompt-series setup

The original 14-prompt workflow has been used as the project-generation plan:

| Prompt | Task | Recorded status |
|---|---|---|
| 1 | Establish project and teaching standards | Completed as project instructions |
| 2 | Analyse official syllabus | Drafted; must be rechecked against the controlling notice and amendments when updated |
| 3 | Design complete course architecture | Drafted |
| 4 | Create beginner foundation course | Foundation outline drafted; actual chapters being written sequentially |
| 5 | Mathematics and Basic Science textbooks | Planned |
| 6 | Data Analysis and Interpretation textbook | Planned |
| 7 | Logical Reasoning and Reading Comprehension | Planned |
| 8 | Mental Reasoning textbook | Planned |
| 9 | CBAT preparation course | Planned; official research required at creation/update time |
| 10 | Topic-wise question bank | In progress – Book 9 outline and first two Mathematics topic sets published and checked |
| 11 | Chapter and subject tests | Planned beyond existing chapter tests |
| 12 | Full-length mock examinations | Planned |
| 13 | Revision and memory system | Planned |
| 14 | Complete quality audit | Planned |

### 12.2 Content completed or drafted

| Item | Recorded state | File |
|---|---|---|
| Project standards | Written | `docs/PROJECT-STANDARDS.md` |
| Syllabus analysis | Written; verification caveat applies | `docs/OFFICIAL-SYLLABUS-ANALYSIS.md` |
| Course architecture | Written | `docs/COURSE-ARCHITECTURE.md` |
| Book 1 outline | Written | `course/subjects/01-foundation-mathematics/README.md` |
| Book 1, Mathematics, Chapter 1 – Understanding Numbers | Drafted | `course/subjects/01-foundation-mathematics/lessons/001-understanding-numbers.md` |
| Book 1, Mathematics, Chapter 2 – Addition | Drafted | `course/subjects/01-foundation-mathematics/lessons/002-addition.md` |
| Book 1, Mathematics, Chapter 3 – Subtraction | Drafted; arithmetic checked | `course/subjects/01-foundation-mathematics/lessons/003-subtraction.md` |
| Book 1, Mathematics, Chapter 4 – Multiplication | Drafted; worked calculations checked; full pedagogical audit pending | `course/subjects/01-foundation-mathematics/lessons/004-multiplication.md` |
| Book 1, Mathematics, Chapter 5 – Division | Drafted; 66 exercise and word-problem calculations checked; pedagogical audit pending | `course/subjects/01-foundation-mathematics/lessons/005-division.md` |
| Book 1, Mathematics, Chapter 6 – Multiplication Tables | Drafted; multiplication facts and 79 exercise calculations checked; pedagogical audit pending | `course/subjects/01-foundation-mathematics/lessons/006-multiplication-tables.md` |
| Book 1, Mathematics, Chapter 7 – Fractions | Drafted; 94 exercise items and 15 test responses checked, with fraction calculations independently verified; pedagogical audit pending | `course/subjects/01-foundation-mathematics/lessons/007-fractions.md` |
| Book 1, Mathematics, Chapter 8 – Decimals | Drafted; decimal place-value, conversion, rounding, arithmetic and word-problem calculations checked; pedagogical audit pending | `course/subjects/01-foundation-mathematics/lessons/008-decimals.md` |
| Book 1, Mathematics, Chapter 9 – Basic Percentages | Drafted; conversions, percentage calculations, increases, decreases, discounts and marks examples checked; pedagogical audit pending | `course/subjects/01-foundation-mathematics/lessons/009-basic-percentages.md` |
| Book 1, Mathematics, Chapter 10 – Basic Ratios | Drafted; ratio simplification, equivalent ratios, comparisons, unit conversion, sharing problems and answer key calculations checked; pedagogical audit pending | `course/subjects/01-foundation-mathematics/lessons/010-basic-ratios.md` |
| Book 1, Mathematics, Chapter 11 – Basic Calculations | Drafted; operation selection, arithmetic, estimation, mental calculation, inverse-operation checks, decimal practice and word-problem answers checked; pedagogical audit pending | `course/subjects/01-foundation-mathematics/lessons/011-basic-calculations.md` |
| Book 1, Mathematics, Chapter 12 – Positive and Negative Numbers | Drafted; number-line concepts, comparisons, opposites, absolute value, integer operations, everyday examples and test answers checked; pedagogical audit pending | `course/subjects/01-foundation-mathematics/lessons/012-positive-and-negative-numbers.md` |
| Book 1, Mathematics, Chapter 13 – BODMAS | Drafted; brackets, powers, roots, equal-priority left-to-right rules, mixed operations, nested brackets, word problems and test answers checked; pedagogical audit pending | `course/subjects/01-foundation-mathematics/lessons/013-bodmas.md` |
| Book 1, Science, Chapter 14 – Meaning of Science | Drafted; scientific thinking, observation, inference, questions, investigation, fair tests, evidence, conclusions, communication and safety checked; pedagogical audit pending | `course/subjects/02-foundation-science/lessons/001-meaning-of-science.md` |
| Book 1, Science, Chapter 15 – Physical Quantities | Drafted; physical quantities, numbers and units, length, mass versus weight, time, temperature, instruments, measurement and estimation explained; independent pedagogical audit pending | `course/subjects/02-foundation-science/lessons/002-physical-quantities.md` |
| Book 1, Science, Chapter 16 – Units and Measurements | Drafted; SI base and derived units, prefixes, conversions, measuring tools, scale reading, area, volume, accuracy, precision and errors explained; independent pedagogical audit pending | `course/subjects/02-foundation-science/lessons/003-units-and-measurements.md` |
| Book 1, Science, Chapter 17 – Basic Motion | Drafted; reference points, rest and motion, relative motion, distance, displacement, types of motion, uniform and non-uniform motion, speed and distance-time tables explained; independent pedagogical audit pending | `course/subjects/02-foundation-science/lessons/004-basic-motion.md` |
| Book 1, Science, Chapter 18 – Force | Drafted; pushes and pulls, effects of force, force arrows, contact and non-contact forces, friction, air resistance, balanced and unbalanced forces, simple resultant force, gravity, magnetism, electrostatic force and force measurement explained; independent pedagogical audit pending | `course/subjects/02-foundation-science/lessons/005-force.md` |
| Chapter 1 answer key | Written | `course/subjects/01-foundation-mathematics/answer-keys/001-understanding-numbers-answer-key.md` |
| Chapter 2 answer key | Written | `course/subjects/01-foundation-mathematics/answer-keys/002-addition-answer-key.md` |
| Chapter 3 answer key | Written; answers checked | `course/subjects/01-foundation-mathematics/answer-keys/003-subtraction-answer-key.md` |
| Chapter 4 answer key | Written; exercise and test calculations checked | `course/subjects/01-foundation-mathematics/answer-keys/004-multiplication-answer-key.md` |
| Chapter 5 answer key | Written; exercise and test calculations checked | `course/subjects/01-foundation-mathematics/answer-keys/005-division-answer-key.md` |
| Chapter 6 answer key | Written; exercise and test calculations checked | `course/subjects/01-foundation-mathematics/answer-keys/006-multiplication-tables-answer-key.md` |
| Chapter 7 answer key | Written; fraction calculations and test answers checked | `course/subjects/01-foundation-mathematics/answer-keys/007-fractions-answer-key.md` |
| Chapter 8 answer key | Written; decimal exercise and test answers checked | `course/subjects/01-foundation-mathematics/answer-keys/008-decimals-answer-key.md` |
| Chapter 9 answer key | Written; percentage exercise and test answers checked | `course/subjects/01-foundation-mathematics/answer-keys/009-basic-percentages-answer-key.md` |
| Chapter 10 answer key | Written; ratio exercise and test answers checked | `course/subjects/01-foundation-mathematics/answer-keys/010-basic-ratios-answer-key.md` |
| Chapter 11 answer key | Written; mixed arithmetic, estimation, word problems and test answers checked | `course/subjects/01-foundation-mathematics/answer-keys/011-basic-calculations-answer-key.md` |
| Chapter 12 answer key | Written; integer calculations, word problems and 15 test answers checked | `course/subjects/01-foundation-mathematics/answer-keys/012-positive-and-negative-numbers-answer-key.md` |
| Chapter 13 answer key | Written; BODMAS exercises, word problems and 15 test answers checked | `course/subjects/01-foundation-mathematics/answer-keys/013-bodmas-answer-key.md` |
| Foundation Science Lesson 001 answer key | Written; exercise responses and 15 test answers checked | `course/subjects/02-foundation-science/answer-keys/001-meaning-of-science-answer-key.md` |
| Foundation Science Lesson 002 answer key | Written; eight topic exercise sets, final mixed practice and 15 test answers checked against the lesson | `course/subjects/02-foundation-science/answer-keys/002-physical-quantities-answer-key.md` |
| Foundation Science Lesson 003 answer key | Written; eight topic exercise sets, final mixed practice and 15 test answers checked against the lesson | `course/subjects/02-foundation-science/answer-keys/003-units-and-measurements-answer-key.md` |
| Foundation Science Lesson 004 answer key | Written; eight topic exercise sets, final mixed practice and 15 test answers checked against the lesson | `course/subjects/02-foundation-science/answer-keys/004-basic-motion-answer-key.md` |
| Foundation Science Lesson 005 answer key | Written; eight topic exercise sets, final mixed practice and 15 test answers checked against the lesson | `course/subjects/02-foundation-science/answer-keys/005-force-answer-key.md` |
| Foundation Science Lesson 001 illustrations | Eight local SVG diagrams embedded in the lesson | `course/subjects/02-foundation-science/images/` |
| Foundation Science Lesson 002 illustrations | Eight local SVG diagrams embedded in the lesson | `course/subjects/02-foundation-science/images/` |
| Foundation Science Lesson 003 illustrations | Eight local SVG diagrams embedded in the lesson | `course/subjects/02-foundation-science/images/` |
| Foundation Science Lesson 004 illustrations | Eight local SVG diagrams embedded in the lesson | `course/subjects/02-foundation-science/images/` |
| Foundation Science Lesson 005 illustrations | Eight local SVG diagrams embedded in the lesson | `course/subjects/02-foundation-science/images/` |
| Foundation Science Lesson 001 illustrated PDF | Generated and published by GitHub Actions; 24 pages | `course/subjects/02-foundation-science/lessons/001-meaning-of-science.pdf` |
| Foundation Science Lesson 002 illustrated PDF | Generated and published by GitHub Actions; 29 pages | `course/subjects/02-foundation-science/lessons/002-physical-quantities.pdf` |
| Foundation Science Lesson 003 illustrated PDF | Generated and published by GitHub Actions; 29 pages | `course/subjects/02-foundation-science/lessons/003-units-and-measurements.pdf` |
| Foundation Science Lesson 004 illustrated PDF | Generated and published by GitHub Actions; 29 pages | `course/subjects/02-foundation-science/lessons/004-basic-motion.pdf` |
| Foundation Science Lesson 005 illustrated PDF | Generated and published by GitHub Actions; 29 pages; page-by-page visual review pending | `course/subjects/02-foundation-science/lessons/005-force.pdf` |
| Chapter 13 illustrations | Seven local SVG diagrams embedded in the chapter | `course/subjects/01-foundation-mathematics/images/` |
| Chapter 12 illustrated PDF | Generated and published by GitHub Actions; 23 pages | `course/subjects/01-foundation-mathematics/lessons/012-positive-and-negative-numbers.pdf` |
| Chapter 13 illustrated PDF | Generated and published by GitHub Actions; 26 pages | `course/subjects/01-foundation-mathematics/lessons/013-bodmas.pdf` |
| Combined Foundation Mathematics reader PDF | Generated and published by GitHub Actions; 328 pages | `course/subjects/01-foundation-mathematics/editions/01-foundation-mathematics-COMPLETE-READER.pdf` |
| Chapter 12 illustrations | Seven local SVG diagrams embedded in the chapter | `course/subjects/01-foundation-mathematics/images/` |
| Chapter 11 illustrations | Six local SVG diagrams embedded in the chapter | `course/subjects/01-foundation-mathematics/images/` |
| Chapter 11 illustrated PDF | Generated and published by GitHub Actions; 28 pages | `course/subjects/01-foundation-mathematics/lessons/011-basic-calculations.pdf` |
| Chapter 10 illustrations | Seven local SVG diagrams embedded in the chapter | `course/subjects/01-foundation-mathematics/images/` |
| Chapter 10 illustrated PDF | Generated and published by GitHub Actions; 26 pages | `course/subjects/01-foundation-mathematics/lessons/010-basic-ratios.pdf` |
| Chapter 9 illustrations | Six local SVG diagrams embedded in the chapter | `course/subjects/01-foundation-mathematics/images/` |
| Chapter 9 illustrated PDF | Generated and published by GitHub Actions; 29 pages | `course/subjects/01-foundation-mathematics/lessons/009-basic-percentages.pdf` |
| Chapter 8 illustrations | Seven local SVG diagrams embedded in the chapter | `course/subjects/01-foundation-mathematics/images/` |
| Chapter 8 illustrated PDF | Generated and published by GitHub Actions; 34 pages | `course/subjects/01-foundation-mathematics/lessons/008-decimals.pdf` |
| Chapter 7 illustrations | Seven local SVG diagrams embedded in the chapter | `course/subjects/01-foundation-mathematics/images/` |
| Chapter 7 illustrated PDF | Generated and published by GitHub Actions; 31 pages | `course/subjects/01-foundation-mathematics/lessons/007-fractions.pdf` |
| Chapter 6 illustrations | Four local SVG diagrams embedded in the chapter | `course/subjects/01-foundation-mathematics/images/` |
| Chapter 6 illustrated PDF | Generated and published by GitHub Actions; 31 pages | `course/subjects/01-foundation-mathematics/lessons/006-multiplication-tables.pdf` |
| Chapter 5 illustrations | Five local SVG diagrams embedded in the chapter | `course/subjects/01-foundation-mathematics/images/` |
| Chapter 5 illustrated PDF | Generated and published by GitHub Actions; 26 pages | `course/subjects/01-foundation-mathematics/lessons/005-division.pdf` |
| Chapter 4 illustrated PDF | Generated and published; 26 pages | `course/subjects/01-foundation-mathematics/lessons/004-multiplication.pdf` |
| Course status | Written | `progress/COURSE-STATUS.md` |

“Drafted” means content exists. It does not mean every chapter has already passed a full independent educational and numerical audit. The subtraction worked examples, exercise calculations and answer key were checked when drafted; a wider subject-matter and pedagogical audit is still pending.

### 12.3 Immediate next actions

1. Book 9 – Topic-Wise Question Bank is in progress. Mathematics and Numerical Ability is complete with eight verified sets (200 questions); Advanced Mathematics has two published sets (Introduction to Algebra and Algebraic Operations, 50 questions). Total: ten sets and 250 original questions.
2. Continue with **Advanced Mathematics – Linear Equations, Set 001** (Subject 06, Lesson 003 – Chapter 44).
3. Read the source lesson and its separate answer key before writing the set. Follow the existing Book 9 outline and five-level question standard.
4. Check all 25 question IDs, options, calculations, answer mappings and source links. Update the collection index, central Question Bank index, course home, progress file and this guide after publication.
5. Keep the missing Chapter 110 PDF publication and outstanding page-by-page PDF visual reviews on the separate quality checklist.

### 12.4 Later Book 1 sequence

After decimals and percentages, continue in this order:

- Chapter 10 – Basic Ratios
- Chapter 11 – Basic Calculations
- Chapter 12 – Positive and Negative Numbers
- Chapter 13 – BODMAS
- Then Book 1 Basic Science (Chapters 14–22)
- Then Book 1 Basic English (Chapters 23–28)
- Then Book 1 Basic Reasoning (Chapters 29–33)

Maintain the sequence and update status as work is completed.

---

## 13. Git and publishing workflow

The intended remote repository is [`https://github.com/AshfaqAIML/Station-Master`](https://github.com/AshfaqAIML/Station-Master), with `main` as the default branch.

Before any Git operation:

1. Inspect the current branch and working tree.
2. Review existing changes and do not overwrite unrelated work.
3. Stage only the intended project files.
4. Use a descriptive commit message, for example: `docs(book-01): add subtraction chapter and answer key`.
5. Verify the resulting commit hash and changed files.
6. If pushing, verify the remote branch reflects the commit.

**Historical connection note:** A later connection check confirmed repository write access, and the course chapters and documentation have been published successfully through the connected GitHub account. Continue to verify every commit and generated workflow output before reporting publication. Do not request or place a personal access token in project files or memory.

---

## 14. Project completion definition

The project is complete only when all of the following are true:

- The current official syllabus and applicable rules have been checked against the latest primary sources.
- Every required topic has a complete, beginner-friendly lesson sequence.
- All four foundation parts are complete.
- All subject textbooks are complete.
- Solved examples and practice cover every chapter.
- Topic-wise question banks exist and are checked.
- Chapter tests, subject tests, mixed tests, and full-length CBT mocks exist.
- CBAT preparation accurately reflects official guidance and clearly separates supplementary practice.
- Answer keys and numerical solutions have been independently checked.
- Revision material and a practical final study strategy exist.
- A complete syllabus and quality audit has found no unresolved critical gaps.
- Progress documentation is accurate.
- Any claimed publication or GitHub push is independently verified.

A large number of pages does not by itself mean the course is complete. Completeness is determined by coverage, teaching quality, assessment, accuracy, and verification.

---

## 15. Key supporting documents

Use these files alongside this README:

- [Project standards](PROJECT-STANDARDS.md) – detailed teaching, writing, and completion rules.
- [Official syllabus analysis](OFFICIAL-SYLLABUS-ANALYSIS.md) – the recorded syllabus map and distinctions between official, foundation, and supplementary areas.
- [Complete course architecture](COURSE-ARCHITECTURE.md) – book-by-book structure and dependencies.
- [Book 1 – Foundations](../course/subjects/01-foundation-mathematics/README.md) – foundation parts and chapter links.
- [Course status](../progress/COURSE-STATUS.md) – live progress and next task.

---

## Final instruction

**Continue the course; do not restart the planning process.** The project setup, syllabus map, and 11-book architecture have already been drafted. The next content deliverable is **Book 9 – Mathematics and Numerical Ability, Percentage – Set 001**, with 25 original questions, a separate explained answer key, independent checks and progress updates. Keep explanations very simple, start from zero, show every step, use enough solved examples and exercises, and verify the answers before moving on.

## PDF publishing requirement

Every full lesson must have an illustrated PDF beside its Markdown source in the same `lessons/` folder. The PDF must be generated directly from the Markdown and its local images, not re-authored separately. The chapter Markdown footer and subject index should link to the PDF. A GitHub Actions workflow rebuilds PDFs on relevant Markdown or image changes. Once every lesson in a subject is a full chapter, the workflow also merges the individual chapter PDFs in numerical order into one combined PDF under that subject's `editions/` folder. Placeholder lessons must never be included in a completed subject PDF.
