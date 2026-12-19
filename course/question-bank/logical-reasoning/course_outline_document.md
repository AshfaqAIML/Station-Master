# Course Outline Document – Binary Logic

**Book:** 9 – Complete Topic-Wise Question Bank  
**Collection:** Subject 09 – Logical Reasoning  
**Source:** Lesson 002 – Chapter 78, Binary Logic  
**Set:** Set 001 – 25 original MCQs

## Source inspection and authority

The complete source lesson `course/subjects/09-logical-reasoning/lessons/002-binary-logic.md` and its separate answer key `course/subjects/09-logical-reasoning/answer-keys/002-binary-logic-answer-key.md` were inspected. The Subject 09 README, nine-lesson sequence, existing Logical Reasoning question-bank README, collection outline, central Question Bank README and Book 9 master outline were also inspected. Chapter 78 is the authoritative teaching scope; use its terminology and truth-table conventions.

The source teaches binary truth values (T/F and 1/0), logical variables, NOT, AND, inclusive OR, XOR, conditional implication, “if”, “only if” and “if and only if”, truth tables, compound expressions, brackets and operation order, De Morgan’s laws, symbols, worked examples and common mistakes.

## Purpose

Assess whether learners can accurately represent and evaluate binary logical statements, translate conditional wording, construct or interpret truth-table rows, and evaluate compound expressions without reversing implications or confusing inclusive OR with XOR.

## Authoritative topic scope

1. Binary values: true (T/1) and false (F/0); letters P, Q and R represent statements.
2. NOT: reverse the truth value.
3. AND: true only when both inputs are true.
4. Inclusive OR: true when at least one input is true, including the both-true row.
5. XOR: true when exactly one input is true.
6. Conditional P → Q: false only when P is true and Q is false.
7. Translation: “if P then Q” and “P only if Q” both mean P → Q; preserve direction.
8. Biconditional P ↔ Q: true when both inputs have the same truth value.
9. Truth-table combinations: two variables have four rows; three have eight; n independent variables have 2ⁿ rows.
10. Compound expressions: calculate brackets and intermediate operations in the source lesson’s stated order.
11. De Morgan’s laws: NOT (P AND Q) = (NOT P) OR (NOT Q); NOT (P OR Q) = (NOT P) AND (NOT Q).
12. Distinguish formal implication from causation; do not infer a causal relationship from P → Q.

## Difficulty blueprint

| Level | Questions | Intended demand |
|---|---:|---|
| 1 – Very Easy | 5 | Recognise values and direct NOT/AND/OR rules. |
| 2 – Easy | 5 | Apply XOR, conditional and equivalence truth-table rules. |
| 3 – Moderate | 5 | Translate conditional wording and evaluate two-step expressions. |
| 4 – Difficult | 5 | Evaluate grouped three-variable expressions and apply De Morgan’s laws. |
| 5 – Examination Level | 5 | Combine operations, distinguish implication direction, and reason carefully about truth-table rows and logical equivalence. |

## Item architecture

- IDs: LR-BL-L1-001 through LR-BL-L5-005.
- 25 original single-answer MCQs; exactly five questions at each level.
- Four options A–D per question and exactly one defensible correct answer.
- Use T/F consistently; explain any use of 1/0.
- Avoid ambiguous everyday “or”; explicitly say inclusive OR unless testing XOR.
- State all variable values needed to evaluate an expression.
- Do not add causal assumptions to conditional statements.
- Do not introduce operations or rules beyond Chapter 78.

## Answer-key requirements

Keep the explained answer key in a separate file. Each explanation must show the applicable truth-table rule or intermediate evaluation. For translations, identify the antecedent and consequent and preserve the direction. For De Morgan items, explain the change from AND to OR or OR to AND and the negation of each component.

## Validation checklist

1. Confirm 25 unique IDs and five questions per level.
2. Confirm four options A–D for every item.
3. Confirm exactly one correct answer per item.
4. Recompute every truth value independently.
5. Check conditional P → Q is false only for T,F.
6. Check inclusive OR versus XOR.
7. Check biconditional is true for matching inputs.
8. Check implication direction in “only if” translations.
9. Verify brackets and intermediate operations in compound expressions.
10. Verify both De Morgan transformations.
11. Match every answer letter and explanation to the learner file.
12. Use readable symbols and no raw LaTeX commands.
13. Label the set as original practice, not official RRB questions or verified PYQs.

## Publication files

- Learner set: `questions/binary-logic-set-001.md`
- Explained answer key: `answer-keys/binary-logic-set-001-answer-key.md`

## Next topic

Lesson 003 – Syllogism (Chapter 79) is next in the Subject 09 sequence. Inspect its complete lesson and separate answer key before planning and drafting its question set.
