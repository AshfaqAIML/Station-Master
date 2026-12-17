# Chapter 45 – Arithmetic Progression

**Course:** [RRB Station Master – Complete Study Course](../../../README.md)  
**Subject:** [Advanced Mathematics and Applications](../README.md)  
**Lesson:** 004 of 010  
**Level:** Beginner to examination preparation  
**Previous lesson:** [Chapter 44 – Linear Equations](003-linear-equations.md)  
**Separate answer key:** [Chapter 45 – Answer Key](../answer-keys/004-arithmetic-progression-answer-key.md)

## What you will learn

Look at this pattern: 2, 5, 8, 11, 14, ... Each new number is 3 more than the number before it. This is an **arithmetic progression**, often called an **AP**.

An AP is a sequence in which the difference between one term and the next term is always the same.

In this chapter, you will learn:
- what a sequence and an arithmetic progression mean;
- how to identify the first term and common difference;
- how to find missing and next terms;
- how to use the formula for the nth term;
- how to find which term contains a given number;
- how to calculate the sum of the first n terms;
- how to solve simple daily-life problems based on AP.

## What is a sequence?

A **sequence** is a list of numbers written in a particular order according to a rule.

Examples:
- 2, 4, 6, 8, 10, ...
- 5, 10, 15, 20, ...
- 20, 18, 16, 14, ...
- 1, 4, 9, 16, 25, ...

Each number in a sequence is called a **term**. Its position is important. The first number is the first term, the second number is the second term, and so on.

For example, in 3, 6, 9, 12, 15:
- First term = 3.
- Second term = 6.
- Third term = 9.
- Fourth term = 12.
- Fifth term = 15.

The dots (...) mean that the pattern continues.

## What is an arithmetic progression?

An **arithmetic progression (AP)** is a sequence in which the difference between consecutive terms is always the same.

Consider:

4, 7, 10, 13, 16, ...

Find the difference between consecutive terms:

- 7 − 4 = 3
- 10 − 7 = 3
- 13 − 10 = 3
- 16 − 13 = 3

The difference is always 3. Therefore, this is an AP.

Now consider 2, 5, 9, 12, ...

The differences are 3, 4 and 3. They are not equal, so this is **not** an AP.

![An arithmetic progression increases by the same difference at every step.](../images/ap-common-difference.svg)

## Important words in an AP

| Word | Easy meaning | Example in 4, 7, 10, 13, ... |
|---|---|---|
| Sequence | Numbers written in order | 4, 7, 10, 13 |
| Term | One number in the sequence | 10 |
| First term | The first number | 4 |
| Common difference | Fixed difference between consecutive terms | 3 |
| nth term | Term at position n | Tₙ |
| Number of terms | How many terms are included | 4 terms shown |
| Last term | Final term in a finite sequence | 13 |

## First term and common difference

The first term is represented by **a**.

The common difference is represented by **d**.

For the AP 5, 8, 11, 14, 17, ...:

- First term, a = 5.
- Common difference, d = 8 − 5 = 3.

The common difference is found by subtracting the previous term from the next term:

**d = next term − previous term**

### Common difference can be positive, negative or zero

- **Positive:** 3, 6, 9, 12, ... has d = +3. The terms increase.
- **Negative:** 25, 20, 15, 10, ... has d = −5. The terms decrease.
- **Zero:** 7, 7, 7, 7, ... has d = 0. The terms stay the same.

![Positive, negative and zero common differences.](../images/ap-types-of-difference.svg)

## How to identify an AP

1. Subtract the first term from the second.
2. Subtract the second term from the third.
3. Continue with the remaining pairs.
4. Compare the differences.

If every difference is equal, the sequence is an AP.

Example: Is 6, 10, 14, 18, 22 an AP?

The differences are 4, 4, 4 and 4.

**Answer: Yes. It is an AP with a = 6 and d = 4.**

## Writing terms when a and d are known

Suppose the first term a = 3 and the common difference d = 4.

Start with 3 and add 4 each time:

- First term = 3
- Second term = 7
- Third term = 11
- Fourth term = 15
- Fifth term = 19

The AP is **3, 7, 11, 15, 19, ...**

If d is negative, subtract its positive amount each time.

## Finding missing terms

A missing term can be found by keeping the common difference the same.

Example:

4, __, 10, 13, ...

The difference from 10 to 13 is 3. The missing term is 4 + 3 = 7.

The completed AP is 4, 7, 10, 13.

### Inserting arithmetic means

An **arithmetic mean** is a number placed between two numbers so that the resulting sequence has equal differences.

Suppose you must insert two arithmetic means between 4 and 13:

4, __, __, 13

There are three equal gaps. Therefore:

d = (13 − 4) ÷ 3 = 3.

Add 3 each time:

4, 7, 10, 13.

**The two arithmetic means are 7 and 10.**

![Inserting equal steps between two given numbers.](../images/ap-inserting-means.svg)

## The nth term of an AP

The nth term means the term at a particular position:
- T₁ = first term.
- T₂ = second term.
- T₃ = third term.
- T₁₀ = tenth term.
- Tₙ = term at position n.

The formula is:

**Tₙ = a + (n − 1)d**

Where:
- Tₙ = term at position n;
- a = first term;
- n = position of the required term;
- d = common difference.

### Why does the formula use n − 1?

Look at 5, 8, 11, 14, 17, ...

The first term is 5.
- To reach the second term, add d once: 5 + 1d.
- To reach the third term, add d twice: 5 + 2d.
- To reach the fourth term, add d three times: 5 + 3d.

Therefore, to reach the nth term, add the common difference (n − 1) times:

**Tₙ = a + (n − 1)d**

![How the nth-term formula counts equal steps after the first term.](../images/ap-nth-term-formula.svg)

### Use the correct position

For the 10th term, put n = 10, not 9. The formula already contains n − 1.

For a = 5 and d = 3:

T₁₀ = 5 + (10 − 1) × 3  
= 5 + 27  
= **32**.

## Finding which term contains a given number

Use Tₙ = a + (n − 1)d. Put the given number in place of Tₙ and solve for n.

Example: In 4, 7, 10, 13, ..., which term is 31?

a = 4, d = 3 and Tₙ = 31.

31 = 4 + (n − 1) × 3  
27 = 3(n − 1)  
9 = n − 1  
n = 10.

**Answer: 31 is the 10th term.**

If n is a positive whole number, the number is a term in the AP. Otherwise, it is not at a position in that sequence.

## Finding the first term or common difference

The nth-term formula can be rearranged to find missing information.

Example: The 6th term is 25 and d = 4. Find a.

T₆ = a + 5d  
25 = a + 5 × 4  
25 = a + 20  
**a = 5.**

If two terms and their positions are known, subtract their equations to find d.

Example: T₄ = 17 and T₉ = 37.

a + 3d = 17  
a + 8d = 37

Subtract the first equation from the second:

5d = 20, so d = 4.

Now a + 3(4) = 17, so a = 5.

**Answer: a = 5 and d = 4.**

## Sum of the first n terms

The **sum** of an AP means adding its terms.

For example:

2 + 4 + 6 + 8 + 10 = 30.

Instead of adding each term one by one, use a formula.

### Formula when a and d are known

**Sₙ = n/2 [2a + (n − 1)d]**

Where:
- Sₙ = sum of the first n terms;
- n = number of terms;
- a = first term;
- d = common difference.

### Formula when the first and last terms are known

**Sₙ = n/2 (a + l)**

Here l means the last term.

Both formulas give the same result. Use the formula for which you have the information.

### Understand the idea of pairing

Consider 2 + 4 + 6 + 8 + 10.

Pair the first and last terms:

2 + 10 = 12

The next pair is:

4 + 8 = 12

The middle term is 6.

Total = 12 + 12 + 6 = 30.

This pairing idea explains why the sum formula uses the average of the first and last terms multiplied by the number of terms.

![Pairing the first and last terms gives equal totals for each pair.](../images/ap-sum-pairing.svg)

**Remember:** In the sum formula, n is the number of terms you are adding. For the sum of the first 10 terms, use n = 10.

## Solved examples

### Example 1 – Find the next term

Find the next term in 2, 5, 8, 11, ...

The common difference is 5 − 2 = 3.

Next term = 11 + 3.

**Answer: 14.**

### Example 2 – Find the next term in a decreasing AP

Find the next term in 20, 16, 12, 8, ...

d = 16 − 20 = −4.

Next term = 8 − 4.

**Answer: 4.**

### Example 3 – Identify a and d

For 7, 13, 19, 25, ...:

First term a = 7.

Common difference d = 13 − 7 = 6.

**Answer: a = 7, d = 6.**

### Example 4 – Check whether a sequence is an AP

Is 4, 7, 10, 13, ... an AP?

The differences are 3, 3 and 3.

**Answer: Yes, d = 3.**

### Example 5 – Check a sequence that is not an AP

Is 2, 5, 9, 12, ... an AP?

The differences are 3, 4 and 3. They are not equal.

**Answer: No, it is not an AP.**

### Example 6 – Write the first five terms

Find the first five terms when a = 6 and d = 3.

Start with 6 and add 3 each time.

**Answer: 6, 9, 12, 15, 18.**

### Example 7 – Insert two arithmetic means

Insert two arithmetic means between 4 and 13.

There are three equal gaps:

d = (13 − 4)/3 = 3.

The terms are 4, 7, 10, 13.

**Answer: 7 and 10.**

### Example 8 – Find the 6th term

Find the 6th term of 3, 7, 11, 15, ...

a = 3, d = 4 and n = 6.

T₆ = 3 + (6 − 1) × 4  
= 3 + 20.

**Answer: 23.**

### Example 9 – Find the 10th term

Find the 10th term of 5, 8, 11, 14, ...

a = 5, d = 3 and n = 10.

T₁₀ = 5 + (10 − 1) × 3  
= 5 + 27.

**Answer: 32.**

### Example 10 – Find a term in a decreasing AP

Find the 8th term of 30, 25, 20, 15, ...

a = 30, d = −5 and n = 8.

T₈ = 30 + (8 − 1) × (−5)  
= 30 − 35.

**Answer: −5.**

### Example 11 – Find which term is 31

In 4, 7, 10, 13, ..., which term is 31?

31 = 4 + (n − 1) × 3  
27 = 3(n − 1)  
9 = n − 1.

**Answer: n = 10.**

### Example 12 – Find the common difference

The first term is 6 and the 7th term is 30. Find d.

T₇ = a + 6d

30 = 6 + 6d  
24 = 6d.

**Answer: d = 4.**

### Example 13 – Find the first term

The 5th term is 22 and d = 4. Find a.

T₅ = a + 4d

22 = a + 16.

**Answer: a = 6.**

### Example 14 – Find the 25th positive even number

The positive even numbers form 2, 4, 6, 8, ...

a = 2, d = 2 and n = 25.

T₂₅ = 2 + 24 × 2  
= 50.

**Answer: 50.**

### Example 15 – Find the sum of the first 10 terms

Find the sum of 2, 4, 6, 8, ... for 10 terms.

a = 2, d = 2 and n = 10.

S₁₀ = 10/2 [2(2) + 9 × 2]  
= 5(4 + 18)  
= 5 × 22.

**Answer: 110.**

### Example 16 – Find the sum using the last term

Find the sum of the first 12 terms of 5, 8, 11, ...

First find the 12th term:

T₁₂ = 5 + 11 × 3 = 38.

Now:

S₁₂ = 12/2 (5 + 38)  
= 6 × 43.

**Answer: 258.**

### Example 17 – Sum of the first 20 positive even numbers

The sequence is 2, 4, 6, ..., 40.

a = 2, l = 40 and n = 20.

S₂₀ = 20/2 (2 + 40)  
= 10 × 42.

**Answer: 420.**

### Example 18 – Sum of the first 20 natural numbers

The sequence is 1, 2, 3, ..., 20.

a = 1, l = 20 and n = 20.

S₂₀ = 20/2 (1 + 20)  
= 10 × 21.

**Answer: 210.**

### Example 19 – Weekly savings

A person saves ₹200 in the first week. The saving increases by ₹100 every week. Find the total saving over 10 weeks.

The savings form an AP: 200, 300, 400, ...

a = 200, d = 100 and n = 10.

T₁₀ = 200 + 9 × 100 = ₹1,100.

S₁₀ = 10/2 (200 + 1,100)  
= 5 × 1,300.

**Answer: ₹6,500.**

### Example 20 – Find a and d from two terms

The 4th term is 17 and the 9th term is 37. Find the first term and common difference.

a + 3d = 17  
a + 8d = 37

Subtract:

5d = 20, so d = 4.

Put d = 4 into the first equation:

a + 12 = 17.

**Answer: a = 5 and d = 4.**

## Common mistakes to avoid

1. **Subtracting in the wrong direction:** d = next term − previous term.
2. **Assuming every sequence is an AP:** check all consecutive differences.
3. **Ignoring a negative common difference:** a decreasing AP has negative d.
4. **Using n instead of n − 1:** Tₙ = a + (n − 1)d.
5. **Confusing term number with term value:** the fourth term in 3, 6, 9, 12 is 12; its position is 4.
6. **Counting gaps incorrectly when inserting means:** inserting two means creates three equal gaps.
7. **Using the wrong n in a sum:** n is the number of terms being added.
8. **Confusing Tₙ and Sₙ:** Tₙ gives one term; Sₙ gives the total of the first n terms.
9. **Using the wrong last term:** l must be the actual final term in the AP.
10. **Accepting a fractional position as a term number:** n must be a positive whole number.

## Quick revision table

| Topic | Formula or rule |
|---|---|
| Common difference | d = next term − previous term |
| nth term | Tₙ = a + (n − 1)d |
| Sum of first n terms | Sₙ = n/2 [2a + (n − 1)d] |
| Sum using last term | Sₙ = n/2 (a + l) |
| First term | a |
| Common difference | d |
| Position of required term | n |
| Last term | l |
| AP test | Consecutive differences must be equal |

## Practice exercises

Attempt the questions before checking the separate answer key.

### Exercise A – Understanding an AP

1. Find the next term: 4, 7, 10, 13, ...
2. Find the next term: 18, 14, 10, 6, ...
3. Find the first term and common difference of 9, 15, 21, 27, ...
4. Find the 6th term of 5, 8, 11, 14, ...
5. Is 2, 5, 9, 12, ... an AP? Explain using the differences.
6. Insert two arithmetic means between 6 and 18.
7. Find the 12th term when a = 4 and d = 2.
8. Find the 12th term of 3, 7, 11, 15, ...
9. How many terms are there in 5, 10, 15, ..., 50?
10. Find the common difference of 31, 27, 23, 19, ...

### Exercise B – nth term and sum

1. Find the 20th term of 8, 13, 18, 23, ...
2. Find the 25th term of 100, 95, 90, 85, ...
3. Find the 15th term when a = 7 and d = 3.
4. Find the sum of the first 10 terms of 3, 6, 9, 12, ...
5. Find the sum of the first 12 terms of 2, 5, 8, 11, ...
6. Find the sum of the first 20 positive even numbers.
7. Find the sum of the first 15 natural numbers.
8. The first term is 4 and the common difference is 6. Which term is 58?
9. A person saves ₹150 in the first week and increases the saving by ₹50 each week. Find the total saving over 8 weeks.
10. The 6th term of an AP is 23 and the 11th term is 43. Find the first term and the common difference.

## Chapter-end test

Choose one correct option for each question.

1. Which of the following is an AP?
   - A. 2, 4, 7, 10, ...
   - B. 1, 3, 6, 10, ...
   - C. 5, 8, 11, 14, ...
   - D. 2, 5, 9, 14, ...

2. Find the common difference of 20, 17, 14, 11, ...
   - A. 3
   - B. −3
   - C. 4
   - D. −4

3. Find the next term: 7, 12, 17, 22, ...
   - A. 25
   - B. 27
   - C. 29
   - D. 32

4. The first term of 4, 9, 14, 19, ... is:
   - A. 9
   - B. 14
   - C. 4
   - D. 5

5. Find the third term of 2, 6, 10, 14, ...
   - A. 6
   - B. 8
   - C. 10
   - D. 14

6. Find the 10th term of 1, 4, 7, 10, ...
   - A. 25
   - B. 26
   - C. 28
   - D. 30

7. Which term of 5, 9, 13, 17, ... is 41?
   - A. 9th
   - B. 10th
   - C. 11th
   - D. 12th

8. Find the sum of the first five terms of 2, 4, 6, 8, ...
   - A. 20
   - B. 25
   - C. 30
   - D. 35

9. The common difference of 3, 6, 9, 12, ... is:
   - A. 3
   - B. 4
   - C. 6
   - D. 9

10. The arithmetic mean between 6 and 14 is:
    - A. 8
    - B. 10
    - C. 12
    - D. 20

11. The first term is 7, the common difference is 2. Find the 6th term.
    - A. 15
    - B. 17
    - C. 19
    - D. 21

12. Find the sum of the first 10 natural numbers.
    - A. 55
    - B. 50
    - C. 45
    - D. 65

13. Find the 10th term of 50, 45, 40, 35, ...
    - A. 10
    - B. 15
    - C. 5
    - D. 0

14. Which term of 5, 8, 11, 14, ... is 35?
    - A. 9th
    - B. 11th
    - C. 12th
    - D. 13th

15. If an AP has first term 4 and common difference 0, what is its 8th term?
    - A. 4
    - B. 8
    - C. 0
    - D. 12

## Answers and explanations

The separate [Chapter 45 answer key](../answer-keys/004-arithmetic-progression-answer-key.md) contains worked solutions for both exercises and explanations for all 15 test questions. Attempt the questions first, then check your method.

## Chapter completion checklist

- [ ] I can explain what a sequence and an AP are.
- [ ] I can find the first term and common difference.
- [ ] I can identify an AP by checking consecutive differences.
- [ ] I can insert arithmetic means.
- [ ] I can calculate the nth term.
- [ ] I can find which term contains a given number.
- [ ] I can use both sum formulas.
- [ ] I can solve simple AP word problems.
- [ ] I have attempted both exercises and the chapter-end test.

**Next lesson:** [Chapter 46 – Basic Geometry](005-basic-geometry.md).
