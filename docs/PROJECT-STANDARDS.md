# Project Standards – RRB Station Master Study Course

## Project objective

Create a complete course that takes a student from weak or zero prior knowledge to examination readiness for the RRB Station Master recruitment examination.

The course must read like a professional textbook series, not disconnected short notes. Do not assume that the learner already understands Mathematics, Science, English comprehension, or Reasoning.

## Teaching rules

1. Use very simple, clear English.
2. Explain every difficult word in ordinary language.
3. Begin each topic with the basic idea.
4. Do not skip prerequisite concepts.
5. Explain why a formula works before asking the learner to use it.
6. Show easy examples before difficult examples.
7. Show every step in numerical solutions.
8. Explain the reason for each step.
9. Use tables and diagrams when they improve understanding.
10. Connect abstract ideas to everyday examples.
11. Increase difficulty gradually.
12. Include practice after teaching each topic.
13. Do not replace complete lessons with short definitions.
14. Avoid unnecessarily advanced language.

## Required course components

- Beginner foundation lessons
- Detailed subject-wise textbooks
- Solved examples
- Topic-wise exercises
- Multiple-choice questions
- Examination-style practice questions
- Chapter-end tests
- Subject-wise tests
- Mixed practice tests
- Full-length CBT mock examinations
- Separate CBAT preparation
- Revision notes and formula sheets
- Final examination strategy
- Independent quality and syllabus audit

## Standard chapter structure

Every chapter should include, as appropriate:

1. Chapter introduction
2. Learning objectives
3. Prerequisite knowledge
4. Simple explanation of the basic idea
5. Important terms and meanings
6. Detailed concept explanation
7. Everyday examples
8. Step-by-step solved examples
9. Intermediate examples
10. Examination-style examples
11. Common mistakes
12. Chapter summary
13. Practice exercises
14. Answer key in a separate section or file
15. Chapter-end test

## Subject-specific requirements

### Mathematics

- Explain mathematical symbols and terms.
- Explain the reason behind formulas.
- Align digits by place value in column methods.
- Show every calculation step.
- Teach the normal method before shortcuts.
- Verify numerical answers independently.

### Mathematical notation and rendering

- Write equations in ordinary readable mathematical notation wherever possible. Do not expose raw LaTeX commands such as `\\frac`, `\\sqrt`, `\\times` or `\\div` to learners.
- For GitHub-rendered Markdown, use supported math delimiters: single dollar signs for inline mathematics (for example, `$12 / 3 = 4# Project Standards – RRB Station Master Study Course

## Project objective

Create a complete course that takes a student from weak or zero prior knowledge to examination readiness for the RRB Station Master recruitment examination.

The course must read like a professional textbook series, not disconnected short notes. Do not assume that the learner already understands Mathematics, Science, English comprehension, or Reasoning.

## Teaching rules

1. Use very simple, clear English.
2. Explain every difficult word in ordinary language.
3. Begin each topic with the basic idea.
4. Do not skip prerequisite concepts.
5. Explain why a formula works before asking the learner to use it.
6. Show easy examples before difficult examples.
7. Show every step in numerical solutions.
8. Explain the reason for each step.
9. Use tables and diagrams when they improve understanding.
10. Connect abstract ideas to everyday examples.
11. Increase difficulty gradually.
12. Include practice after teaching each topic.
13. Do not replace complete lessons with short definitions.
14. Avoid unnecessarily advanced language.

## Required course components

- Beginner foundation lessons
- Detailed subject-wise textbooks
- Solved examples
- Topic-wise exercises
- Multiple-choice questions
- Examination-style practice questions
- Chapter-end tests
- Subject-wise tests
- Mixed practice tests
- Full-length CBT mock examinations
- Separate CBAT preparation
- Revision notes and formula sheets
- Final examination strategy
- Independent quality and syllabus audit

## Standard chapter structure

Every chapter should include, as appropriate:

1. Chapter introduction
2. Learning objectives
3. Prerequisite knowledge
4. Simple explanation of the basic idea
5. Important terms and meanings
6. Detailed concept explanation
7. Everyday examples
8. Step-by-step solved examples
9. Intermediate examples
10. Examination-style examples
11. Common mistakes
12. Chapter summary
13. Practice exercises
14. Answer key in a separate section or file
15. Chapter-end test

## Subject-specific requirements

### Mathematics

- Explain mathematical symbols and terms.
- Explain the reason behind formulas.
- Align digits by place value in column methods.
- Show every calculation step.
- Teach the normal method before shortcuts.
- Verify numerical answers independently.

) and double dollar signs on separate lines for display mathematics (for example, `$\\frac{12}{3}=4$`).
- Never put a LaTeX expression inside square brackets alone, such as `[ \\frac{12}{3}=4 ]`; this is not a reliable math delimiter and may display as raw text.
- Do not place equations in inline code or fenced code blocks unless the purpose is explicitly to teach source syntax.
- Prefer simple forms when they are equally clear: write `12 ÷ 3 = 4` for a basic division fact; use a rendered fraction when the fraction layout helps understanding.
- Preview mathematical content in GitHub Markdown and in generated PDFs where applicable. Check that fractions, powers, roots, symbols and multi-line working are readable on mobile and desktop.

### Science

- Explain concepts with familiar examples.
- Define units and physical quantities.
- Include labelled diagrams when useful.
- Explain formulas and their applications.
- Include conceptual and numerical questions where appropriate.

### Reasoning

- Explain the thinking process.
- Show how to identify patterns and relationships.
- Demonstrate complete solutions.
- Include different question patterns and traps.

### Reading comprehension

- Start with short, simple passages.
- Explain unfamiliar vocabulary.
- Teach how to identify the main idea and supporting information.
- Explain why an answer is supported by the passage.

### CBAT

- Use official RRB/RDSO material for test structure and qualification rules.
- Clearly separate official test information from supplementary aptitude exercises.
- Do not invent official test batteries or claim that ordinary MCQ mocks replace the actual aptitude test.

## Syllabus accuracy policy

Use the latest applicable official RRB Station Master recruitment notification as the primary source. Check amendments and corrigenda before publishing claims about the current examination pattern. Do not silently treat older NTPC patterns as the current Station Master pattern.

When a topic is included only to build prerequisite knowledge or broaden practice, label it as **foundation** or **supplementary**, not as an explicitly named official syllabus topic.

## Difficulty progression

- Level 1: Very easy – understand the basic concept.
- Level 2: Easy – apply the concept in direct questions.
- Level 3: Moderate – solve questions requiring several steps.
- Level 4: Difficult – handle complex or combined concepts.
- Level 5: Examination level – solve under realistic time conditions.

## Completion standard

A chapter is not complete merely because its text has been drafted. It must include appropriate examples, practice, verified answers, and an assessment. A subject is complete only after a coverage and accuracy audit.


## Illustrated Markdown chapters and reader editions

### Chapter files are the main reading version

- Store every full chapter as a Markdown file in its subject's `lessons/` folder.
- The Markdown file must contain the complete teaching content shown to the learner in the chat: explanations, worked examples, exercises, chapter-end test, navigation and status.
- Do not leave important explanations only in the chat. Publish them in the lesson Markdown file.
- Keep each chapter's answer key in the subject's separate `answer-keys/` folder.

### Use images when they teach something

- Add a visual when it makes a concept easier to understand, such as number lines, labelled diagrams, worked-method illustrations, charts or scientific drawings.
- Store images inside the same subject's local `images/` folder. Prefer editable, crisp SVG diagrams for mathematical and technical illustrations; use PNG or JPEG for genuine photographs where appropriate.
- Embed images directly in the Markdown with a relative path and meaningful alternative text, for example: `![A labelled number line showing the movement from 4 to 7.](../images/addition-number-line.svg)`.
- Add a short caption when it helps the learner understand what the image demonstrates.
- Do not rely on externally hosted image URLs. The lesson and its images should remain available together in the repository.
- Keep diagrams accurate, readable on a mobile screen, uncluttered and consistent in style. Never use a decorative image that distracts from the lesson.

### What GitHub should display

GitHub should render the chapter title, headings, tables, lists, worked code-style calculations and embedded local images as one continuous reading page. Chat-only interactive controls cannot be copied as working controls into ordinary Markdown; convert their content into clear written questions and keep answers in the separate answer key.

### Subject completion edition

When every chapter in a subject has been written and reviewed, create one combined reader edition in the subject's `editions/` folder. It must place the complete chapter contents in the correct order and preserve the embedded images, chapter tests, and chapter navigation. Generate or refresh this combined edition only after the relevant chapters are stable, and clearly label any chapter that still needs review. Do not claim that a subject is complete merely because the combined file exists.


## Chapter PDF publishing

- Every full chapter must be published in two matching formats in the same `lessons/` folder: `.md` and `.pdf`.
- The Markdown file is the canonical editable source. Generate the PDF from that exact Markdown file and its local images; do not manually rewrite or shorten the chapter for PDF.
- Place the PDF beside its Markdown file using the same filename, for example `004-multiplication.md` and `004-multiplication.pdf`.
- Include a visible PDF link in the Markdown chapter and a PDF link in the subject lesson index once the PDF is generated.
- Rebuild the PDF whenever its Markdown lesson or a local image used by that lesson changes.
- When all lessons in a subject are full chapters, automatically merge the chapter PDFs in lesson order into one illustrated subject PDF in `editions/`.
- A subject-level PDF must not be built from placeholder lesson pages. The subject completion audit still applies independently of PDF generation.
