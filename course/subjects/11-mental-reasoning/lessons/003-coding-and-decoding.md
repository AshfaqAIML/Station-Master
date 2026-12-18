# Chapter 96 – Coding and Decoding

> **Status: Full lesson published on `main`; page-by-page visual review pending.**

**Course:** [RRB Station Master – Complete Study Course](../../../README.md)  
**Subject:** [Mental Reasoning](../README.md)  
**Lesson:** 003 of 005  
**Chapter:** 96  
**Level:** Core CBT Subject

## Learning objectives

By the end of this lesson, you should be able to explain coding and decoding in simple language; identify how letters, numbers and words have been changed; use alphabet positions; apply forward, backward and reverse-alphabet rules; solve mixed and alternating codes; read simple code-language questions; and reverse an encoding rule to decode a message.

## What are coding and decoding?

**Coding** means changing a letter, word, number or message according to a rule. **Decoding** means using the rule to understand the original message.

Think of a simple example. If every letter is replaced by the next letter in the alphabet, CAT becomes DBU:

- C moves one place forward to D.
- A moves one place forward to B.
- T moves one place forward to U.

To decode DBU, move each letter one place backward and recover CAT.

![From original message to code and back](../images/coding-basic-process.svg)

A code is not a random guess. It has a rule, sometimes called a **key**. Your task is to find the key and apply it in the correct direction.

## Important words

| Term | Simple meaning |
|---|---|
| Code | A changed form of a message |
| Coding | Changing a message according to a rule |
| Decoding | Recovering the original message |
| Rule or key | The instruction used to change the message |
| Original message | The letters or words before coding |
| Coded message | The result after applying the rule |
| Alphabet position | A letter's place in the alphabet, such as A=1 |
| Shift | Moving a letter forward or backward |
| Substitution | Replacing one letter or symbol with another |
| Rearrangement | Changing the order of letters or words |

## The alphabet is your main tool

Many questions use the normal alphabet:

| Letter | Position | Letter | Position |
|---|---:|---|---:|
| A | 1 | N | 14 |
| B | 2 | O | 15 |
| C | 3 | P | 16 |
| D | 4 | Q | 17 |
| E | 5 | R | 18 |
| F | 6 | S | 19 |
| G | 7 | T | 20 |
| H | 8 | U | 21 |
| I | 9 | V | 22 |
| J | 10 | W | 23 |
| K | 11 | X | 24 |
| L | 12 | Y | 25 |
| M | 13 | Z | 26 |

![Alphabet positions from A to Z](../images/coding-letter-positions.svg)

Remember two points:

- Moving **forward** means moving from A towards Z.
- Moving **backward** means moving from Z towards A.

### When the alphabet ends

Some rules continue from the beginning after reaching Z. For example, one place forward from Z is A. One place backward from A is Z.

![Alphabet wrap-around rule](../images/coding-alphabet-wrap.svg)

Do not continue to a new symbol after Z unless the question explicitly gives another rule. For ordinary alphabet-shift questions, the sequence usually cycles through the 26 letters.

## Letter-shift codes

A letter-shift code moves every letter the same number of places.

### Forward movement

Example: If each letter moves one place forward:

**CAT → DBU**

Use the same movement for every letter. Do not move the first letter forward by one and the next by two unless the question says so.

![One-place forward letter shift](../images/coding-caesar-shift.svg)

### Backward movement

Example: Move each letter two places backward:

- M becomes K.
- A moves back to Y because the alphabet wraps backwards.
- T becomes R.
- H becomes F.

So **MATH → KYRF**.

### Reverse-alphabet code

In this method, letters are paired from opposite ends of the alphabet:

| Original | Code | Original | Code |
|---|---|---|---|
| A | Z | N | M |
| B | Y | O | L |
| C | X | P | K |
| D | W | Q | J |
| E | V | R | I |
| F | U | S | H |
| G | T | T | G |
| H | S | U | F |
| I | R | V | E |
| J | Q | W | D |
| K | P | X | C |
| L | O | Y | B |
| M | N | Z | A |

Example: **BAD → YZW**.

![Reverse alphabet pairs](../images/coding-reverse-alphabet.svg)

This is a different rule from moving every letter one place or two places. First identify which kind of change is being used.

## Number codes

Some questions replace letters with their alphabet positions. This is often called the position code.

Example: **DOG → 4-15-7**

- D is the 4th letter.
- O is the 15th letter.
- G is the 7th letter.

![Convert letters into number positions](../images/coding-number-codes.svg)

A question may also ask for the total value of a word. In that case, add the letter positions.

Example: **CAT = 3 + 1 + 20 = 24**.

Do not confuse a list of positions with their total:

- Position code for CAT: **3-1-20**.
- Sum of positions for CAT: **24**.

The question must tell you which operation to use.

### Codes made by changing digits

A numerical code may add, subtract or rearrange digits. Apply the operation to each digit only when the instruction says to do so.

Example: If 3 is added to every digit, 246 becomes 579.

![Digit-by-digit number code](../images/coding-digit-rules.svg)

## Rearrangement codes

Not every code changes the identity of a letter. Some questions simply change the order.

### Reversing the letters

Example: **TABLE → ELBAT**.

Read the word from the final letter to the first letter.

### Reversing word order

Example: **BLUE SKY → SKY BLUE**.

Here the two words change places, but the spelling inside each word stays the same.

### Swapping the first and last letters

Example: **TRAIN → NRAIT**.

The first letter T and the last letter N exchange places. The middle letters R, A and I remain in their original positions.

![Common word rearrangements](../images/coding-word-rearrangement.svg)

### Arranging letters alphabetically

Example: **TRAIN → AINRT**.

Write the letters in alphabetical order: A, I, N, R, T. This is a rearrangement, not a letter-shift code.

## Alternating and mixed rules

Some questions use more than one rule. You may need to apply a different change to letters in odd and even positions.

Example: Use +1, -1, +1, -1 to code BAD:

- First letter B moves +1 to C.
- Second letter A moves -1 to Z.
- Third letter D moves +1 to E.

The code is **CZE**.

![Alternating letter shifts](../images/coding-alternating-shifts.svg)

A mixed rule may also ask you to do two operations in order. For example, first move every letter one place forward and then reverse the complete result. The order matters. Reversing first and shifting second may give a different result from shifting first and reversing second.

## Code-language questions

In a code-language question, a few sentences are shown in an unfamiliar language. You must match the repeated English words with the repeated code parts.

Example:

- "mi ta ko" means "good boys play".
- "ta la se" means "boys like games".

The English word **boys** appears in both sentences. The code **ta** also appears in both coded groups. Therefore, **ta means boys**.

![Find the shared word and shared code](../images/coding-language-clues.svg)

Use these steps:

1. Compare the English sentences and find a repeated word.
2. Compare their coded groups and find a repeated code.
3. Match the repeated word to the repeated code.
4. Remove that pair from both statements.
5. Use other statements to identify any remaining words.
6. Do not guess a word if the available statements do not provide enough information.

**Important:** A repeated word can identify a repeated code, but it does not always reveal the order of all the remaining words. Use the information actually given.

## How to decode a message

Decoding means undoing the coding process.

- If the code moved letters forward, move them backward by the same number.
- If the code moved letters backward, move them forward by the same number.
- If the code reversed a word, reverse it again.
- If the code swapped first and last letters, swap them back.
- If the code changed digits, undo that digit operation.
- If there were several steps, undo them in the reverse order.

Example: If the original word was moved one place forward and became UFTU, move each coded letter one place backward to recover **TEST**.

![Steps for decoding a message](../images/coding-decode-steps.svg)

## Worked examples

These examples include both coding and decoding. Read the rule carefully before writing the answer.

### Worked example 01 – Forward shift by one

**Question:** CAT is coded as DBU. How is DOG coded?  
**Answer:** **EPH**

**Explanation:** Move each letter one place forward: D becomes E, O becomes P and G becomes H.

**Rule:** Move every letter forward by one.

### Worked example 02 – Backward shift with alphabet wrap

**Question:** MATH is coded by moving every letter one place backwards. What is the code?  
**Answer:** **LZSG**

**Explanation:** M becomes L, A moves back to Z, T becomes S and H becomes G.

**Rule:** Move each letter one place backward; after A, continue from Z.

### Worked example 03 – Reverse-alphabet code

**Question:** Using the reverse alphabet, code BAD.  
**Answer:** **YZW**

**Explanation:** Pair the alphabet from opposite ends: A with Z, B with Y, C with X and so on. B becomes Y, A becomes Z and D becomes W.

**Rule:** Replace every letter with its opposite alphabet partner.

### Worked example 04 – Letter positions

**Question:** Write FISH using alphabet positions.  
**Answer:** **6-9-19-8**

**Explanation:** F is the sixth letter, I the ninth, S the nineteenth and H the eighth.

**Rule:** Replace each letter with its position from A=1 to Z=26.

### Worked example 05 – Sum of letter positions

**Question:** Find the value of CAT when the value of a word is the sum of its letter positions.  
**Answer:** **24**

**Explanation:** C=3, A=1 and T=20. Add them: 3 + 1 + 20 = 24.

**Rule:** Add the alphabet positions of all letters.

### Worked example 06 – Forward shift by two

**Question:** If every letter moves two places forward, code MIND.  
**Answer:** **OKPF**

**Explanation:** M becomes O, I becomes K, N becomes P and D becomes F.

**Rule:** Move every letter two places forward.

### Worked example 07 – Alternating forward and backward shifts

**Question:** Code BAD using +1, -1, +1, beginning with the first letter.  
**Answer:** **CZE**

**Explanation:** B moves forward to C. A moves backward to Z. D moves forward to E.

**Rule:** Use +1, then -1, and repeat.

### Worked example 08 – Reverse word order

**Question:** A two-word phrase BLUE SKY is coded by reversing the order of its words. What is the code?  
**Answer:** **SKY BLUE**

**Explanation:** The letters within each word stay the same. Only the order of the two words changes.

**Rule:** Reverse the order of the words, not their letters.

### Worked example 09 – Reverse the letters in a word

**Question:** How is TABLE coded when its letters are written in reverse order?  
**Answer:** **ELBAT**

**Explanation:** Read the original letters from the end to the beginning: E, L, B, A, T.

**Rule:** Reverse the complete letter order.

### Worked example 10 – Reverse, then shift forward one

**Question:** A code is made by reversing a word and then moving every letter one place forward. Code STAR.  
**Answer:** **SBUT**

**Explanation:** Reverse STAR to RATS. Shift forward: R to S, A to B, T to U and S to T. The result is SBUT.

**Rule:** Reverse first; apply the forward shift second.

### Worked example 11 – Alternating shifts by position

**Question:** Code CODE using +2, -1, +2, -1, starting at the first letter.  
**Answer:** **ENFD**

**Explanation:** C moves +2 to E; O moves -1 to N; D moves +2 to F; E moves -1 to D.

**Rule:** Apply +2 and -1 alternately.

### Worked example 12 – Swap the first and last letters

**Question:** A code swaps the first and last letters but keeps all middle letters in place. Code TRAIN.  
**Answer:** **NRAIT**

**Explanation:** Move the first letter T to the last position and the final letter N to the first. R, A and I stay in the middle.

**Rule:** Exchange only the first and last letters.

### Worked example 13 – Add three to each digit

**Question:** A number code adds 3 to every digit. Code 246.  
**Answer:** **579**

**Explanation:** 2 becomes 5, 4 becomes 7 and 6 becomes 9.

**Rule:** Add 3 separately to each digit.

### Worked example 14 – Alphabet-position number code

**Question:** Write DOG as alphabet positions separated by hyphens.  
**Answer:** **4-15-7**

**Explanation:** D is position 4, O is position 15 and G is position 7.

**Rule:** Write the position of each letter in order.

### Worked example 15 – Find a shared word in code language

**Question:** 'mi ta ko' means 'good boys play' and 'ta la se' means 'boys like games'. Which code means 'boys'?  
**Answer:** **ta**

**Explanation:** The word 'boys' appears in both English phrases. The code 'ta' is the only code repeated in both coded phrases.

**Rule:** Match the one repeated word with the one repeated code.

### Worked example 16 – Infer a phrase from coded statements

**Question:** 'lo pa mi su' means 'fresh fruit tastes sweet'; 'pa si nu' means 'fruit is healthy'. What is the code for 'fruit'?  
**Answer:** **pa**

**Explanation:** The English word 'fruit' appears in both statements. The code 'pa' also appears in both coded groups.

**Rule:** The shared code represents the shared word.

### Worked example 17 – Arrange letters alphabetically

**Question:** A word is coded by putting its letters in alphabetical order. Code TRAIN.  
**Answer:** **AINRT**

**Explanation:** The letters in alphabetical order are A, I, N, R and T.

**Rule:** Sort the letters from A to Z.

### Worked example 18 – Swap adjacent pairs

**Question:** A code swaps letters in adjacent pairs: AB becomes BA, CD becomes DC, and so on. Code ABCDEFGH.  
**Answer:** **BADCFEHG**

**Explanation:** Swap positions 1 and 2, then 3 and 4, then 5 and 6, then 7 and 8.

**Rule:** Exchange each neighbouring pair.

### Worked example 19 – Shift forward then reverse

**Question:** To code a word, first move every letter one place forward, then reverse the result. Code GAME.  
**Answer:** **FNBH**

**Explanation:** Move GAME forward to HBNF. Reverse HBNF to FNBH.

**Rule:** Shift first; reverse the complete result second.

### Worked example 20 – Decode a forward-shift code

**Question:** A word was coded by moving every letter one place forward. Decode UFTU.  
**Answer:** **TEST**

**Explanation:** To decode, reverse the operation: move each coded letter one place backward. U becomes T, F becomes E, T becomes S and U becomes T.

**Rule:** Undo the encoding rule in reverse.

## A final checking method

Before selecting an answer, ask yourself:

- Did I identify the correct rule?
- Did I apply it to every letter or digit?
- Did I handle A/Z wrap-around correctly?
- Did I preserve the order of letters when the rule does not rearrange them?
- If two operations were used, did I apply them in the correct order?
- Does the same rule explain the complete example?

![Check the code before answering](../images/coding-rule-validation.svg)

## Common mistakes

- **Moving letters in the wrong direction:** Check whether the code moves forward or backward.
- **Forgetting wrap-around:** One place backwards from A is Z; one place forwards from Z is A.
- **Mixing position codes and total values:** 3-1-20 and 24 are two different representations of CAT.
- **Reversing the wrong thing:** Reversing the order of words is different from reversing the letters inside each word.
- **Changing only some letters:** Apply the rule to every required position.
- **Applying mixed rules in the wrong order:** Follow the exact sequence of operations.
- **Guessing a code-language mapping:** Use repeated words and repeated code parts as evidence.
- **Using an unstated rule:** Do not add an extra operation that the question has not introduced.

## Practice Set A – Letter and number coding

Solve each question. Write the operation used beside the answer.

1. CAT is coded as DBU by moving each letter one place forward. Code DOG.
2. Move every letter one place backward. Code LAMP.
3. Use reverse-alphabet pairs to code BAD.
4. Write FISH using A=1, B=2, ..., Z=26.
5. Find the sum of the letter positions of BAT.
6. Move every letter of MIND two places forward.
7. Use +1, -1, +1, -1 to code MATH.
8. Reverse the order of the words in GREEN LIGHT.
9. Add 3 to every digit. Code 246.
10. 'zo ki pa' means 'birds can fly' and 'ki mu se' means 'can sing loudly'. What is the code for 'can'?

## Practice Set B – Mixed codes and decoding

Solve each question and explain how you found the rule.

1. Use reverse-alphabet pairs to code SUN.
2. Move every letter of TRAIN two places backward.
3. Reverse STAR, then move each letter one place forward.
4. Write COLD as alphabet positions.
5. Find the sum of the letter positions of DOG.
6. 'pi na ko' means 'red tall tree'; 'na su mi' means 'tall green grass'; 'pi re fe' means 'red apples grow'. Find the code for 'tall'.
7. Using the three statements in Question 6, find the code for 'tall tree'.
8. Reverse the letters in FLOWER.
9. Write ACE as alphabet positions.
10. Code PATH using +1, +2, +3, +4 in order.

## Chapter-end test – Multiple choice

Choose one correct option for each question.

1. **Move each letter one place forward. Code CAT.**  
   A. DBU   B. CBU   C. ECV   D. DBT

2. **Move every letter of BOOK two places forward.**  
   A. DQQM   B. DPPM   C. CQQN   D. DQQN

3. **Use reverse-alphabet pairs to code DOG.**  
   A. WLT   B. WLG   C. VMO   D. DLT

4. **Write FISH as alphabet positions.**  
   A. 6-8-19-9   B. 6-9-19-8   C. 5-9-18-8   D. 6-10-19-8

5. **Find the sum of the letter positions of BAT.**  
   A. 22   B. 23   C. 24   D. 25

6. **Use reverse-alphabet pairs to code AZ.**  
   A. AZ   B. ZA   C. BY   D. ZX

7. **Reverse the letters of MATH.**  
   A. HTAM   B. HTMA   C. TAMH   D. MHAT

8. **Move every letter of CODE one place backward.**  
   A. BNCD   B. BNCF   C. CNDE   D. BODE

9. **Use +1, -1, +1, -1 to code ABCD.**  
   A. BADC   B. BCDE   C. ZBDF   D. BACD

10. **Swap only the first and last letters of TRAIN.**  
   A. NRAIT   B. NRIAT   C. TNIAR   D. ARITN

11. **'ka mi zo' means 'cats are playful' and 'mi tu re' means 'are very cute'. What is the code for 'are'?**  
   A. ka   B. mi   C. zo   D. tu

12. **'ka mi zo' means 'cats are playful'; 'mi tu re' means 'are very cute'; 'ka fe nu' means 'cats look calm'. What is the code for 'playful cats'?**  
   A. mi ka   B. zo ka   C. tu re   D. ka tu

13. **Write TRAIN as alphabet positions.**  
   A. 20-18-1-9-14   B. 20-17-1-9-14   C. 19-18-1-9-14   D. 20-18-2-9-14

14. **Move each letter of XYZ one place forward.**  
   A. YZA   B. ABC   C. ZAB   D. XYZ

15. **Reverse CODE, then move every letter one place forward.**  
   A. FEPQ   B. FEPD   C. EDPC   D. DPEF

## Quick revision

| Code type | What changes? | Example |
|---|---|---|
| Forward shift | Each letter moves towards Z | CAT → DBU (+1) |
| Backward shift | Each letter moves towards A | CODE → BNCD (-1) |
| Reverse alphabet | Opposite alphabet partners replace letters | BAD → YZW |
| Letter positions | Letters become their A=1 to Z=26 positions | DOG → 4-15-7 |
| Sum of positions | All positions are added | CAT → 24 |
| Digit operation | Each digit is changed by a stated rule | 246 → 579 (+3) |
| Reversal | Letter order is reversed | TABLE → ELBAT |
| Word order | Words exchange places | BLUE SKY → SKY BLUE |
| Alternating code | Different shifts take turns | +1, -1, +1, -1 |
| Code language | Repeated words match repeated codes | boys → ta |

## Further study

- [Separate answer key with explained answers](../answer-keys/003-coding-and-decoding-answer-key.md)
- [Illustrated 15-page PDF](./003-coding-and-decoding.pdf)
- [Original diagrams index](../images/README.md)

**Study advice:** First write the rule in ordinary words. Then change one letter at a time. For decoding, undo the exact same operations in reverse order.
