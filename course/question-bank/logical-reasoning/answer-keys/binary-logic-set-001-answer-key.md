# Binary Logic – Set 001: Explained Answer Key

**Book:** 9 – Complete Topic-Wise Question Bank  
**Subject:** 09 – Logical Reasoning  
**Source:** Lesson 002 – Chapter 78, Binary Logic  
**Related learner set:** [Binary Logic – Set 001](../questions/binary-logic-set-001.md)

Attempt the learner set before reading these explanations. These are original practice questions, not official RRB questions or verified PYQs.

## Level 1 – Very Easy

### LR-BL-L1-001

**Correct option: B**

False is represented by 0 in the chapter’s binary convention; true is represented by 1.

### LR-BL-L1-002

**Correct option: B**

NOT reverses the truth value. The opposite of F is T.

### LR-BL-L1-003

**Correct option: B**

AND is true only when both inputs are true. Both P and Q are T.

### LR-BL-L1-004

**Correct option: B**

Inclusive OR is false only when both inputs are false. Here both are F.

### LR-BL-L1-005

**Correct option: B**

Inclusive OR is true when at least one input is true. With both inputs T, the result is T.

## Level 2 – Easy

### LR-BL-L2-001

**Correct option: B**

XOR is true only when exactly one input is true. Both inputs are true, so XOR is false.

### LR-BL-L2-002

**Correct option: B**

Exactly one of P and Q is true, so XOR is true.

### LR-BL-L2-003

**Correct option: B**

A conditional P → Q is true when P is false, regardless of Q. Thus F → F is T.

### LR-BL-L2-004

**Correct option: B**

A biconditional is true only when both inputs have the same value. T and F differ.

### LR-BL-L2-005

**Correct option: B**

The T,T row makes P → Q true; the only false row is T,F.

## Level 3 – Moderate

### LR-BL-L3-001

**Correct option: B**

“P only if Q” translates as P → Q. P is the statement before “only if”; Q is the necessary condition.

### LR-BL-L3-002

**Correct option: B**

The wording gives Q as the condition and P as the result, so the expression is Q → P.

### LR-BL-L3-003

**Correct option: B**

First P AND Q = T AND F = F. Then F OR R = F OR T = T.

### LR-BL-L3-004

**Correct option: B**

NOT P = F. Then F OR Q = F OR F = F.

### LR-BL-L3-005

**Correct option: B**

First Q AND R = T AND F = F. Then P OR F = F OR F = F.

## Level 4 – Difficult

### LR-BL-L4-001

**Correct option: B**

P OR Q = F OR F = F. Negating F gives T.

### LR-BL-L4-002

**Correct option: B**

P AND Q = T AND F = F. Negating F gives T.

### LR-BL-L4-003

**Correct option: B**

P → Q = T → F = F. Then F OR R = F OR F = F.

### LR-BL-L4-004

**Correct option: B**

Q AND R = T AND T = T. P ↔ T becomes F ↔ T, which is false because the values differ.

### LR-BL-L4-005

**Correct option: C**

For n independent variables, the truth table has 2ⁿ rows. With three variables, 2³ = 8.

## Level 5 – Examination Level

### LR-BL-L5-001

**Correct option: B**

P XOR Q = T because exactly one is true. NOT R = F; F OR P = T. Finally T AND T = T.

### LR-BL-L5-002

**Correct option: B**

“P only if Q” is P → Q. With P = T and Q = F, this is the single false row of the conditional truth table.

### LR-BL-L5-003

**Correct option: B**

P → Q = F for T,F. NOT P = F, so NOT P OR Q = F OR F = F. A biconditional of F and F is true because the values match.

### LR-BL-L5-004

**Correct option: B**

De Morgan’s law changes OR to AND and negates each component: NOT (P OR Q) = (NOT P) AND (NOT Q).

### LR-BL-L5-005

**Correct option: B**

Q OR R = T OR T = T. Then P AND T = F AND T = F.

## Independent validation notes

- NOT reverses T and F.
- AND is true only for T,T; inclusive OR is false only for F,F.
- XOR is true only for T,F and F,T.
- P → Q is false only for T,F; P ↔ Q is true when the values match.
- “P only if Q” preserves the direction P → Q.
- Three independent variables produce eight truth-table rows.
- Both De Morgan transformations were checked against the source lesson.
- All compound expressions were evaluated from their innermost bracketed parts.
