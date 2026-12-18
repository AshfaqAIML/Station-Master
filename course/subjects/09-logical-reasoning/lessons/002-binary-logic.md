# Chapter 78 – Binary Logic

**Course:** [RRB Station Master – Complete Study Course](../../../README.md)  
**Subject:** [Logical Reasoning](../README.md)  
**Lesson:** 002 of 009  
**Level:** Core CBT Subject  
**Status:** Drafted; illustrated PDF build triggered after publication.

## Learning objectives

After studying this chapter, you should be able to:

- Explain what binary logic means.
- Recognise the two truth values: true and false.
- Represent true and false using 1 and 0.
- Understand NOT, AND, OR and exclusive OR.
- Read simple conditional statements such as “if P, then Q”.
- Understand “if and only if”.
- Construct and read basic truth tables.
- Evaluate expressions containing more than one logical operation.
- Use brackets and the correct order of operations.
- Solve simple examination-style binary logic questions.

## 1. What is binary logic?

**Binary logic** is a system that uses only two possible values:

- **True (T):** The statement is true.
- **False (F):** The statement is false.

In many computer and logic examples, these values are also written as:

| Logical value | Binary value |
|---|---:|
| True (T) | 1 |
| False (F) | 0 |

The word *binary* means “made of two parts” or “having two possible states”.

For example, a simple switch may be described as ON or OFF. In a basic model, ON can be represented by 1 and OFF by 0. Similarly, a statement can be represented by its truth value.

![Binary logic has two values](../images/binary-two-values.svg)

*Figure 1. Binary logic uses two truth values: true and false.*

A logical statement is not made true just because we write 1 beside it. The 1 or 0 is only a symbol used to represent its truth value.

## 2. What is a logical variable?

A **logical variable** is a letter used to represent a statement.

For example:

- P: “The train is on time.”
- Q: “The station gate is open.”
- R: “The signal is green.”

Each variable has a truth value, either T or F.

We use letters because they make long statements easier to handle. Instead of writing the full sentence every time, we can write P, Q or R.

Example:

If P is true, we write:

**P = T**

If Q is false, we write:

**Q = F**

![Logical variables](../images/logical-variables.svg)

*Figure 2. Letters represent statements, and each statement is assigned a truth value.*

When a question gives the truth values of P and Q, use those values. Do not change them based on what you believe is usually true in real life.

## 3. The NOT operation – opposite truth value

The word **NOT** reverses a truth value.

- NOT True = False.
- NOT False = True.

We write NOT P as **¬P** or sometimes **~P**.

| P | NOT P (¬P) |
|---|---|
| True | False |
| False | True |

For example:

P: “The station is open.”

NOT P: “The station is not open.”

If P is true, NOT P is false. If P is false, NOT P is true.

![NOT operation](../images/binary-not-operation.svg)

*Figure 3. NOT changes true to false and false to true.*

Do not confuse NOT P with a new fact about the opposite situation. It simply reverses the truth value of the statement represented by P.

## 4. The AND operation – both conditions must be true

The logical operation **AND** combines two statements. The result is true only when both statements are true.

We write:

**P AND Q**, or **P ∧ Q**.

| P | Q | P AND Q |
|---|---|---|
| True | True | True |
| True | False | False |
| False | True | False |
| False | False | False |

Example:

- P: The train has arrived.
- Q: The platform is ready.

P AND Q means: “The train has arrived AND the platform is ready.”

This combined statement is true only when both parts are true.

![AND operation](../images/binary-and-operation.svg)

*Figure 4. AND is true only when both input statements are true.*

A simple memory tip: **AND means both.**

If even one part is false, the combined AND statement is false.

## 5. The OR operation – at least one condition is true

The logical operation **OR** is true when at least one of its two statements is true.

We write:

**P OR Q**, or **P ∨ Q**.

In standard logic, OR is usually *inclusive OR*. That means it is also true when both statements are true.

| P | Q | P OR Q |
|---|---|---|
| True | True | True |
| True | False | True |
| False | True | True |
| False | False | False |

Example:

- P: The passenger has a season ticket.
- Q: The passenger has a valid single ticket.

P OR Q is true if the passenger has either one, or has both. It is false only if both statements are false.

![OR operation](../images/binary-or-operation.svg)

*Figure 5. Inclusive OR is true when one or both input statements are true.*

A simple memory tip: **OR means at least one.**

### Inclusive OR and everyday wording

In everyday conversation, someone may use “or” to suggest one choice but not both. Standard logical OR does not automatically mean that. Unless the question says “but not both” or “exactly one”, use inclusive OR.

## 6. Exclusive OR – exactly one is true

**Exclusive OR**, usually written **XOR** or **P ⊕ Q**, is true when exactly one input is true.

It is false when both inputs are true or both are false.

| P | Q | P XOR Q |
|---|---|---|
| True | True | False |
| True | False | True |
| False | True | True |
| False | False | False |

Example:

A form asks the applicant to select exactly one of two options: “Morning batch” or “Evening batch”. In this question, selecting both is not allowed. This is an exclusive choice.

![Exclusive OR](../images/binary-xor-operation.svg)

*Figure 6. XOR is true when exactly one input is true.*

Remember the difference:

- OR: one or both are true.
- XOR: exactly one is true.

## 7. Conditional logic – IF P, THEN Q

A **conditional statement** connects a condition with a result.

“If P, then Q” is written:

**P → Q**

- P is called the **condition** or antecedent.
- Q is called the **result** or consequent.

Example:

“If the signal is red, then the train must stop.”

- P: The signal is red.
- Q: The train must stop.

The conditional P → Q is false only when P is true and Q is false.

| P | Q | P → Q |
|---|---|---|
| True | True | True |
| True | False | False |
| False | True | True |
| False | False | True |

Why are the last two rows true? The rule only promises what happens when P is true. When P is false, the rule has not been broken, regardless of whether Q is true or false.

![Conditional operation](../images/binary-conditional-operation.svg)

*Figure 7. A conditional is false only when its condition is true but its promised result is false.*

### Important warning

In formal logic, P → Q does not automatically mean that P causes Q. It expresses a logical condition. Do not add a cause-and-effect meaning unless the question provides one.

## 8. “If”, “only if” and “if and only if”

These phrases can be confusing. Read them carefully.

### If P, then Q

This means **P → Q**.

Example: “If a candidate passes, the candidate receives a certificate.”

Passing is the condition. Receiving a certificate is the result.

### P only if Q

This also means **P → Q**.

Example: “A train may enter the platform only if the signal is clear.”

The train may enter only when the signal is clear. A clear signal is a necessary condition for entry.

### P if and only if Q

This means that P and Q have the same truth value. It is written **P ↔ Q**.

It combines both directions:

- If P, then Q.
- If Q, then P.

The statement is true when both sides are true or both sides are false.

| P | Q | P if and only if Q |
|---|---|---|
| True | True | True |
| True | False | False |
| False | True | False |
| False | False | True |

![If only if and if and only if](../images/binary-if-only-if.svg)

*Figure 8. “If and only if” requires the two statements to agree in both directions.*

Do not treat “P only if Q” as “Q only if P”. The order matters.

## 9. Truth tables

A **truth table** lists all possible truth-value combinations of the input statements and shows the result of a logical operation.

For two variables P and Q, there are four possible combinations:

1. P = T, Q = T
2. P = T, Q = F
3. P = F, Q = T
4. P = F, Q = F

For three independent variables, there are eight possible combinations. In general, for n independent variables, the number of rows is **2ⁿ**.

| Number of variables | Number of rows |
|---:|---:|
| 1 | 2 |
| 2 | 4 |
| 3 | 8 |
| 4 | 16 |

![Two-variable truth table combinations](../images/binary-truth-table-rows.svg)

*Figure 9. Two logical variables create four possible truth-value combinations.*

### How to build a truth table

1. Write the variables.
2. List every possible combination of truth values.
3. Work out the operation one row at a time.
4. Check that no combination has been missed.

For two variables, use the same four rows every time. This prevents accidental omissions.

## 10. Combining more than one operation

A logical expression may contain more than one operation.

For example:

**(P AND Q) OR R**

First calculate P AND Q. Then apply OR to that result and R.

Suppose:

- P = True
- Q = False
- R = True

Step 1: P AND Q = True AND False = False.

Step 2: False OR True = True.

Therefore, the full expression is **True**.

![Order of logical operations](../images/binary-operation-order.svg)

*Figure 10. Calculate the operation inside brackets first, then continue.*

### A useful order

For basic expressions in this course, use this order:

1. Brackets first.
2. NOT.
3. AND.
4. OR.
5. Conditional and equivalence operations after the smaller parts have been evaluated, unless brackets show a different grouping.

When an expression is complex, add brackets rather than relying on memory.

## 11. De Morgan’s laws – reversing combined statements

De Morgan’s laws explain how NOT changes an AND or OR expression.

The two rules are:

- **NOT (P AND Q) = (NOT P) OR (NOT Q)**
- **NOT (P OR Q) = (NOT P) AND (NOT Q)**

In symbols:

- ¬(P ∧ Q) = ¬P ∨ ¬Q
- ¬(P ∨ Q) = ¬P ∧ ¬Q

Example:

P: The gate is open.  
Q: The signal is green.

“Not both the gate is open and the signal is green” means at least one of those statements is false. It does not mean that both are false.

![De Morgan laws](../images/binary-de-morgan.svg)

*Figure 11. When NOT is applied to a bracket, AND changes to OR, and OR changes to AND.*

These laws are useful for checking expressions, but practise the basic truth tables first.

## 12. Common logical symbols

| Symbol | Name | Meaning |
|---|---|---|
| T | True | The statement is true |
| F | False | The statement is false |
| 1 | Binary true | Represents true |
| 0 | Binary false | Represents false |
| ¬ | NOT | Reverses a truth value |
| ∧ | AND | Both statements must be true |
| ∨ | OR | At least one statement is true |
| ⊕ | XOR | Exactly one statement is true |
| → | Conditional | If P, then Q |
| ↔ | Biconditional | P if and only if Q |

![Binary logic symbols](../images/binary-logic-symbols.svg)

*Figure 12. Learn the symbols and their meanings before solving combined expressions.*

## 13. A step-by-step method for binary logic questions

1. Identify each logical variable.
2. Write the truth value of every variable.
3. Identify the operation or symbol.
4. Use the correct truth-table rule.
5. Evaluate brackets first.
6. Complete NOT, AND and OR in order.
7. Check the final truth value.

Do not try to solve a long expression in one mental step. Write the intermediate result.

## 14. Twenty fully worked examples

### Example 1 – Represent a true statement

P means “A week has seven days.” What is its truth value?

**Solution:** The statement is true, so **P = T = 1**.

### Example 2 – Represent a false statement

Q means “A triangle has four sides.” What is its truth value?

**Solution:** A triangle has three sides. The statement is false, so **Q = F = 0**.

### Example 3 – Apply NOT to true

If P = T, find NOT P.

**Solution:** NOT reverses the truth value. NOT T = **F**.

### Example 4 – Apply NOT to false

If Q = F, find NOT Q.

**Solution:** NOT reverses false to true. NOT F = **T**.

### Example 5 – Evaluate AND

P = T and Q = T. Find P AND Q.

**Solution:** Both values are true. Therefore, **P AND Q = T**.

### Example 6 – AND with one false input

P = T and Q = F. Find P AND Q.

**Solution:** AND requires both inputs to be true. One input is false, so the result is **F**.

### Example 7 – Evaluate inclusive OR

P = F and Q = T. Find P OR Q.

**Solution:** At least one input is true. Therefore, **P OR Q = T**.

### Example 8 – OR when both inputs are false

P = F and Q = F. Find P OR Q.

**Solution:** Neither input is true. Therefore, **P OR Q = F**.

### Example 9 – Evaluate XOR

P = T and Q = F. Find P XOR Q.

**Solution:** Exactly one input is true. Therefore, **P XOR Q = T**.

### Example 10 – XOR when both are true

P = T and Q = T. Find P XOR Q.

**Solution:** XOR requires exactly one true input. Both are true, so **P XOR Q = F**.

### Example 11 – Evaluate a conditional

P = T and Q = F. Find P → Q.

**Solution:** A conditional is false when P is true and Q is false. Therefore, **P → Q = F**.

### Example 12 – Conditional with a false condition

P = F and Q = F. Find P → Q.

**Solution:** When P is false, the conditional is true in formal logic. Therefore, **P → Q = T**.

### Example 13 – Evaluate equivalence

P = T and Q = T. Find P ↔ Q.

**Solution:** Both values are the same. Therefore, **P ↔ Q = T**.

### Example 14 – Equivalence with different values

P = T and Q = F. Find P ↔ Q.

**Solution:** The values are different. Therefore, **P ↔ Q = F**.

### Example 15 – Evaluate NOT P OR Q

P = T and Q = F. Find (NOT P) OR Q.

**Solution:** NOT P = F. Then F OR F = **F**.

### Example 16 – Use brackets and AND before OR

P = T, Q = F and R = T. Find (P AND Q) OR R.

**Solution:** First, P AND Q = T AND F = F. Next, F OR T = **T**.

### Example 17 – Use brackets in the other position

P = T, Q = F and R = T. Find P AND (Q OR R).

**Solution:** First, Q OR R = F OR T = T. Next, T AND T = **T**.

### Example 18 – Apply De Morgan’s law

P = T and Q = F. Find NOT (P AND Q).

**Solution:** P AND Q = T AND F = F. NOT F = **T**.

### Example 19 – Translate “only if”

P means “The train enters the platform.” Q means “The signal is clear.” Write “The train enters the platform only if the signal is clear.”

**Solution:** “P only if Q” is **P → Q**. The signal being clear is a required condition for entry.

### Example 20 – Evaluate a combined expression

P = T, Q = F and R = T. Find (P XOR Q) AND R.

**Solution:** P XOR Q = T because exactly one of P and Q is true. Then T AND R = T AND T = **T**.

## 15. Common mistakes to avoid

1. **Thinking OR means exactly one.** Standard OR is true when one or both inputs are true.
2. **Confusing OR with XOR.** XOR requires exactly one true input.
3. **Forgetting that AND needs both.** One false input makes an AND expression false.
4. **Reversing a conditional.** P → Q is not automatically the same as Q → P.
5. **Thinking a false condition breaks a conditional.** P → Q is true when P is false in the standard truth table.
6. **Ignoring brackets.** Always calculate the grouped part first.
7. **Applying NOT to only one part by mistake.** Read exactly which statement or bracket the NOT symbol covers.
8. **Mixing truth and binary symbols.** T corresponds to 1; F corresponds to 0.
9. **Skipping a truth-table row.** Two variables have four combinations; three have eight.
10. **Rushing combined expressions.** Write each intermediate result.

## 16. Chapter summary

- Binary logic uses two values: true and false.
- True can be represented by 1; false can be represented by 0.
- NOT reverses a truth value.
- AND is true only when both inputs are true.
- Inclusive OR is true when at least one input is true.
- XOR is true when exactly one input is true.
- A conditional P → Q is false only when P is true and Q is false.
- Equivalence P ↔ Q is true when both values match.
- A truth table lists every possible combination.
- Two independent variables have four combinations; three have eight.
- Brackets help determine the order of operations.
- De Morgan’s laws connect NOT with AND and OR.

## Practice Set A – Basic truth values and operations

Use the standard truth-table rules. Write T or F as the answer.

1. If P = T, what is NOT P?
2. If P = F, what is NOT P?
3. P = T and Q = T. Find P AND Q.
4. P = T and Q = F. Find P AND Q.
5. P = F and Q = T. Find P OR Q.
6. P = F and Q = F. Find P OR Q.
7. P = T and Q = F. Find P XOR Q.
8. P = T and Q = F. Find P → Q.
9. P = F and Q = T. Find P → Q.
10. P = T and Q = F. Find P ↔ Q.

## Practice Set B – Combined logical expressions

Use the following values for all questions:

- P = T
- Q = F
- R = T

Find the truth value of each expression.

1. P AND Q
2. P OR Q
3. NOT Q
4. P → Q
5. Q → P
6. (NOT P) OR Q
7. (P AND Q) OR R
8. P AND (Q OR R)
9. P ↔ R
10. (P XOR Q) AND R

## Chapter-end test – Multiple-choice questions

Choose one correct answer for each question.

1. Binary logic normally uses:
   - A. Three values
   - B. Two values
   - C. Four values
   - D. Ten values

2. Which operation is true only when both inputs are true?
   - A. OR
   - B. XOR
   - C. AND
   - D. NOT

3. In standard inclusive OR, the result is true when:
   - A. Both inputs are false
   - B. At least one input is true
   - C. Exactly one input is false
   - D. The inputs are always different

4. XOR is true when:
   - A. Both inputs are true
   - B. Both inputs are false
   - C. Exactly one input is true
   - D. The inputs have the same value

5. If P = T, then NOT P is:
   - A. T
   - B. F
   - C. 1
   - D. Both T and F

6. A conditional P → Q is false when:
   - A. P = T and Q = F
   - B. P = F and Q = T
   - C. P = F and Q = F
   - D. P = T and Q = T

7. If P = F and Q = F, what is P → Q?
   - A. F
   - B. T
   - C. Undefined
   - D. Both values

8. P ↔ Q is true when:
   - A. P and Q have different values
   - B. P and Q have the same values
   - C. P is always true
   - D. Q is always false

9. “P only if Q” is represented by:
   - A. Q → P
   - B. P ∧ Q
   - C. P → Q
   - D. P XOR Q

10. P = T and Q = F. What is P OR Q?
    - A. T
    - B. F
    - C. Undefined
    - D. Cannot be calculated

11. P = T and Q = F. What is P AND NOT Q?
    - A. F
    - B. T
    - C. Both
    - D. Undefined

12. When P = F, the conditional P → Q is:
    - A. Always false
    - B. Always true, whatever Q is
    - C. Equal to NOT Q
    - D. Impossible to evaluate

13. P = F and Q = F. What is NOT (P OR Q)?
    - A. F
    - B. T
    - C. Undefined
    - D. Equal to P OR Q

14. How many rows are needed for a truth table with two independent variables?
    - A. 2
    - B. 3
    - C. 4
    - D. 8

15. In a simple binary representation, false is written as:
    - A. 1
    - B. 2
    - C. 0
    - D. 10

**Study reminder:** Learn the truth tables first. Then evaluate combined expressions one operation at a time.
