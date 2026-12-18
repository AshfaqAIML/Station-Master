# Chapter 78 – Binary Logic: Answer Key

**Course:** [RRB Station Master – Complete Study Course](../../../README.md)  
**Subject:** [Logical Reasoning](../README.md)  
**Lesson:** 002 of 009  
**Related lesson:** [Chapter 78 – Binary Logic](../lessons/002-binary-logic.md)

Attempt both practice sets and the chapter-end test before reading these explanations.

## Practice Set A – Basic truth values and operations

### 1. NOT P when P = T

**F.** NOT reverses true to false.

### 2. NOT P when P = F

**T.** NOT reverses false to true.

### 3. AND when P = T and Q = T

**T.** AND requires both inputs to be true. Both are true.

### 4. AND when P = T and Q = F

**F.** One input is false, so the AND result is false.

### 5. OR when P = F and Q = T

**T.** At least one input is true.

### 6. OR when both inputs are false

**F.** Inclusive OR is false only when both inputs are false.

### 7. XOR when P = T and Q = F

**T.** Exactly one input is true.

### 8. Conditional when P = T and Q = F

**F.** This is the only false row of P → Q: the condition is true but the promised result is false.

### 9. Conditional when P = F and Q = T

**T.** When P is false, the conditional is true in standard logic.

### 10. Equivalence when P = T and Q = F

**F.** Equivalence is true only when both inputs have the same value.

## Practice Set B – Combined logical expressions

Given P = T, Q = F and R = T.

### 1. P AND Q

T AND F = **F**.

### 2. P OR Q

T OR F = **T** because at least one input is true.

### 3. NOT Q

NOT F = **T**.

### 4. P → Q

T → F = **F**. The condition is true but its result is false.

### 5. Q → P

F → T = **T**. A conditional with a false first part is true in standard logic.

### 6. (NOT P) OR Q

NOT P = F. Then F OR F = **F**.

### 7. (P AND Q) OR R

P AND Q = T AND F = F. Then F OR T = **T**.

### 8. P AND (Q OR R)

Q OR R = F OR T = T. Then T AND T = **T**.

### 9. P ↔ R

T ↔ T = **T** because the two values match.

### 10. (P XOR Q) AND R

P XOR Q = T because exactly one is true. Then T AND T = **T**.

## Chapter-end test – Multiple-choice answers

| Q. | Correct option | Answer | Explanation |
|---:|:---:|---|---|
| 1 | B | Two values | Binary logic uses true and false. |
| 2 | C | AND | AND is true only when both inputs are true. |
| 3 | B | At least one input is true | Inclusive OR allows one or both inputs to be true. |
| 4 | C | Exactly one input is true | XOR is false when both inputs match. |
| 5 | B | F | NOT reverses true to false. |
| 6 | A | P = T and Q = F | A conditional fails only when its condition is true and the result is false. |
| 7 | B | T | A conditional with a false condition is true in the standard truth table. |
| 8 | B | Same values | Equivalence is true for T,T and F,F. |
| 9 | C | P → Q | “P only if Q” means that P requires Q. |
| 10 | A | T | Inclusive OR is true because P is true. |
| 11 | B | T | NOT Q = T; T AND T = T. |
| 12 | B | Always true, whatever Q is | The conditional has no false condition to violate when P is false. |
| 13 | B | T | P OR Q = F; NOT F = T. |
| 14 | C | 4 | Two variables have 2² = 4 possible combinations. |
| 15 | C | 0 | In the simple binary representation, false is 0 and true is 1. |

## Independent checks

- NOT reverses both truth values: NOT T = F and NOT F = T.
- AND is true only for the T,T row.
- Inclusive OR is false only for the F,F row.
- XOR is true only for T,F and F,T.
- P → Q is false only for T,F.
- P ↔ Q is true only for T,T and F,F.
- Two independent variables have 2² = 4 possible rows.
- Three independent variables have 2³ = 8 possible rows.

**Study reminder:** Write the input values first, use the correct truth table, and evaluate each bracketed part before the full expression.
