# Chapter 72 – Venn Diagrams

**Course:** [RRB Station Master – Complete Study Course](../../../README.md)  
**Subject:** [Data Analysis and Interpretation](../README.md)  
**Lesson:** 009 of 013  
**Level:** Core CBT Subject  
**Status:** Drafted; illustrated PDF build triggered after publication.

## Learning objectives

By the end of this chapter, you should be able to explain sets and membership, identify the universal set, read two-set and three-set Venn diagrams, calculate union, intersection and complement, distinguish “only”, “neither”, “exactly one” and “at least one”, solve survey questions using inclusion–exclusion, and check that all regions add to the given total.

## 1. What is a set?

A **set** is a clearly described collection of different objects. Examples include the days in a week, students who study Mathematics, or even numbers below 10. Sets are usually named with capital letters such as A, B and C. The objects inside them are called **elements** or **members**.

For example, A = {2, 4, 6, 8} and B = {1, 2, 3, 4}. The number 2 is a member of both sets. The symbol ∈ means “is a member of”; ∉ means “is not a member of”.

A set does not count an element twice. If a student belongs to both A and B, that student remains one person in the overall survey.

## 2. Universal set and Venn diagrams

The **universal set**, usually written as U, contains every item being considered in a particular question. In a survey of 60 students, U is the set of all 60 students. A student outside both circles still belongs to U; that student simply does not belong to either named group.

A **Venn diagram** is a picture showing relationships between sets. A rectangle commonly represents the universal set, while circles or ovals show named sets. Where two circles overlap, the common area represents members belonging to both sets.

![Universal set and membership](../images/universal-set-and-membership.svg)

*Figure 1. The rectangle is the universal set. The circles identify two groups.*

Read a Venn diagram as follows:

- Inside circle A: members of A.
- Inside circle B: members of B.
- In the overlapping part: members of both A and B.
- Inside the rectangle but outside both circles: members of neither A nor B.

The word **neither** means outside every named set in the question, but still inside the universal set.

## 3. Important symbols and meanings

| Symbol | Read as | Meaning |
|---|---|---|
| U | Universal set | The complete group under consideration |
| ∈ | Belongs to | An item is a member of a set |
| ∉ | Does not belong to | An item is not a member of a set |
| A ∪ B | A union B | In A, in B, or in both |
| A ∩ B | A intersection B | In both A and B |
| A′ or Aᶜ | Complement of A | In U but not in A |
| ∅ | Empty set | A set with no members |
| n(A) | Number in A | The count or size of set A |
| A ⊆ B | A is a subset of B | Every member of A is also in B |

For counting questions, n(A) means the number of members in A. If 24 students study Mathematics, then n(A) = 24 when A represents the Mathematics group.

## 4. Union: members in at least one set

The **union** of A and B is written as A ∪ B. It includes everyone who belongs to A, B, or both. The phrase **at least one** is a strong clue for union.

Use the formula:

<code>n(A ∪ B) = n(A) + n(B) − n(A ∩ B)</code>

Why do we subtract the intersection? When n(A) and n(B) are added, common members are counted twice. Subtract the overlap once to count each person once.

![Union of two sets](../images/union-of-two-sets.svg)

*Figure 2. The union includes every part of both circles.*

**Example:** 18 students play cricket, 14 play football and 6 play both. The number who play at least one game is 18 + 14 − 6 = **26**.

## 5. Intersection: members common to both sets

The **intersection** is written as A ∩ B. It contains only those members who belong to both sets.

![Intersection of two sets](../images/intersection-of-two-sets.svg)

*Figure 3. Only the overlapping region represents A ∩ B.*

Look for wording such as “both A and B”, “common to the two groups”, “A as well as B”, or “members who belong to each group”. The intersection is counted once in the union formula because it was included in both set totals.

## 6. Only A, only B and exactly one

These expressions are not interchangeable:

- **Only A** means in A but not in B.
- **Only B** means in B but not in A.
- **Exactly one** means in only A or only B, but not in both.
- **At least one** means in A, B, or both.

For two sets:

<code>Only A = n(A) − n(A ∩ B)</code>

<code>Only B = n(B) − n(A ∩ B)</code>

<code>Exactly one = n(A) + n(B) − 2 × n(A ∩ B)</code>

For “exactly one”, remove the common region from A and also from B. That is why the intersection is subtracted twice from the sum of the set totals.

![Two-set Venn regions](../images/two-set-venn-regions.svg)

*Figure 4. The four regions are A only, both, B only and neither.*

## 7. Complement and neither

The **complement** of A, written A′ or Aᶜ, means every member of U who is not in A.

<code>n(A′) = n(U) − n(A)</code>

“Neither A nor B” means the members outside both circles. First calculate the union, then subtract it from the universal total:

<code>Neither = n(U) − n(A ∪ B)</code>

![Complement of a set](../images/complement-of-a-set.svg)

*Figure 5. The shaded area is outside A but remains inside U.*

Do not confuse “not in A” with “neither A nor B”. Someone who belongs to B but not A is part of A′, but is not in the neither region.

## 8. Disjoint sets

Two sets are **disjoint** when they have no members in common. Their intersection is empty:

<code>A ∩ B = ∅</code>

For disjoint sets:

<code>n(A ∪ B) = n(A) + n(B)</code>

For example, the even roll numbers and odd roll numbers in a class are disjoint. No roll number is both even and odd.

![Disjoint sets](../images/disjoint-sets.svg)

*Figure 6. Disjoint circles do not overlap.*

Only call sets disjoint when the question or data confirms that their intersection is zero. A rough sketch with separate circles does not prove that the real groups have no common members.

## 9. The two-set counting method

For numerical questions, use this order:

1. Write down the universal total.
2. Record n(A), n(B) and the common number n(A ∩ B).
3. Place the common number in the overlap first.
4. Subtract it from n(A) to find only A.
5. Subtract it from n(B) to find only B.
6. Add the three inside regions to find the union.
7. Subtract the union from the universal total to find neither.
8. Check that all four regions add to the universal total.

![Two-set counting from the centre outward](../images/two-set-counting-inside-out.svg)

*Figure 7. Put the overlap in first; then calculate the outside regions.*

**Worked survey:** In a class of 50 students, 28 study Mathematics, 21 study Science and 9 study both.

- Both = 9.
- Only Mathematics = 28 − 9 = 19.
- Only Science = 21 − 9 = 12.
- At least one = 19 + 9 + 12 = 40.
- Neither = 50 − 40 = 10.

Check: 19 + 9 + 12 + 10 = 50. The regions account for the complete class.

## 10. Three-set Venn diagrams

A three-set Venn diagram represents A, B and C. It has seven regions inside the circles: A only, B only, C only, A and B but not C, A and C but not B, B and C but not A, and A, B and C together. There is also a region outside all three circles but inside U, representing members belonging to none of the three sets.

![Three-set Venn regions](../images/three-set-venn-regions.svg)

*Figure 8. A three-set Venn diagram contains seven inside regions and one outside region.*

### Read the wording carefully

The statement “A and B” usually means the inclusive intersection A ∩ B. It includes members who may also belong to C. But “A and B only” excludes anyone in C.

For example, if 12 people belong to A and B, including 4 who also belong to C:

<code>A and B only = 12 − 4 = 8</code>

In standard set notation, n(A ∩ B) includes every member common to A and B, including members also in C. Do not mistake a pairwise intersection for a pair-only region.

## 11. Three-set counting: work from the centre outward

For a three-set problem, use this safe order:

1. Put the number in all three sets into the centre.
2. Find each pair-only region by subtracting the centre from the corresponding pairwise intersection.
3. Find A only, B only and C only by subtracting the overlap regions from each set total.
4. Add all seven inside regions to get the union.
5. Subtract the union from n(U) to find none.

![Three-set counting from the centre outward](../images/three-set-counting-inside-out.svg)

*Figure 9. Complete the centre first, then pair-only regions, then single-only regions.*

### Three-set inclusion–exclusion formula

When the question gives set totals and inclusive pairwise intersections, use:

<code>n(A ∪ B ∪ C) = n(A) + n(B) + n(C) − n(A ∩ B) − n(A ∩ C) − n(B ∩ C) + n(A ∩ B ∩ C)</code>

The logic is:

- Add the three set totals.
- Subtract each pairwise overlap because it was counted twice.
- Add the triple overlap once because the previous subtraction removed it too many times.

![Three-set inclusion exclusion](../images/three-set-inclusion-exclusion.svg)

*Figure 10. The formula corrects repeated counting of common members.*

This formula gives the number in **at least one** of the three sets. If the universal total is also known:

<code>None = n(U) − n(A ∪ B ∪ C)</code>

## 12. Reading a survey question

Survey questions often use everyday labels instead of A, B and C. For example, A may represent people who drink tea and B people who drink coffee.

| Wording in a question | Region or operation |
|---|---|
| Tea or coffee, or both | A ∪ B |
| Tea and coffee | A ∩ B |
| Tea only | A but not B |
| Coffee only | B but not A |
| Neither tea nor coffee | Outside A and B |
| Exactly one of tea and coffee | A only + B only |
| At least one of three activities | A ∪ B ∪ C |
| All three activities | A ∩ B ∩ C |

![Tea and coffee survey example](../images/survey-example-venn.svg)

*Figure 11. Translate a survey into four separate regions before answering.*

The words “or”, “both”, “only”, “neither”, “exactly” and “at least” determine which regions are included. Read them before choosing a formula.

## 13. Twenty fully worked examples

### Example 1 – Identify the universal set

A survey is conducted among 80 passengers on a train. Set A represents passengers carrying a laptop and set B represents passengers carrying a tablet. What is the universal set?

**Solution:** The universal set is all 80 passengers included in the survey. A passenger outside both circles is still part of the 80 passengers.

### Example 2 – Read set membership

A = {2, 4, 6, 8} and B = {1, 2, 3, 4}. Which numbers belong to both sets?

**Solution:** The common elements are 2 and 4. Therefore, A ∩ B = {2, 4} and n(A ∩ B) = 2.

### Example 3 – Find only A

In a group, 32 people belong to A and 11 belong to both A and B. Find the number in A only.

**Solution:** Only A = 32 − 11 = **21**.

### Example 4 – Find only B

In the same survey, 27 people belong to B and 11 belong to both groups. Find B only.

**Solution:** Only B = 27 − 11 = **16**.

### Example 5 – Find the union

There are 25 members in A, 19 in B and 7 in both. Find the number in at least one set.

**Solution:** Union = 25 + 19 − 7 = **37**.

### Example 6 – Find the intersection from the union

A has 40 members, B has 28 and their union has 55. Find the number in both.

**Solution:** Intersection = 40 + 28 − 55 = **13**.

### Example 7 – Find neither group

In a survey of 70 people, 34 belong to A, 29 to B and 12 to both. Find neither.

**Solution:** Union = 34 + 29 − 12 = 51. Neither = 70 − 51 = **19**.

### Example 8 – Find exactly one set

There are 36 members in A, 24 in B and 10 in both. How many belong to exactly one set?

**Solution:** Only A = 36 − 10 = 26. Only B = 24 − 10 = 14. Exactly one = 26 + 14 = **40**.

### Example 9 – Find the overlap from neither

A survey has 90 people. A contains 52, B contains 38 and 15 belong to neither. Find the intersection.

**Solution:** Union = 90 − 15 = 75. Intersection = 52 + 38 − 75 = **15**.

### Example 10 – Use the total to find a missing value

In a group of 60 candidates, 38 study English, 29 study Mathematics and 8 study neither. Find the number studying both.

**Solution:** Union = 60 − 8 = 52. Both = 38 + 29 − 52 = **15**.

### Example 11 – Complete all four two-set regions

In a class of 100 students, 55 like tea, 42 like coffee and 20 like both. Find every region.

**Solution:**

- Tea only = 55 − 20 = 35.
- Both = 20.
- Coffee only = 42 − 20 = 22.
- Union = 35 + 20 + 22 = 77.
- Neither = 100 − 77 = 23.

Check: 35 + 20 + 22 + 23 = **100**.

### Example 12 – Disjoint groups

There are 18 members in set A and 23 in set B. The two sets are disjoint. Find their union.

**Solution:** Their intersection is zero. Union = 18 + 23 − 0 = **41**.

### Example 13 – Find a complement

There are 75 books in a collection. Set A contains the 29 history books. How many books are not history books?

**Solution:** A′ = 75 − 29 = **46**.

### Example 14 – Complete three-set regions

A survey gives n(A) = 40, n(B) = 35, n(C) = 30, n(A ∩ B) = 18, n(A ∩ C) = 16, n(B ∩ C) = 14 and n(A ∩ B ∩ C) = 8. Find the seven inside regions and the union.

**Solution:**

First place 8 in the centre.

- A and B only = 18 − 8 = 10.
- A and C only = 16 − 8 = 8.
- B and C only = 14 − 8 = 6.
- A only = 40 − 10 − 8 − 8 = 14.
- B only = 35 − 10 − 6 − 8 = 11.
- C only = 30 − 8 − 6 − 8 = 8.

Union = 14 + 11 + 8 + 10 + 8 + 6 + 8 = **65**.

### Example 15 – Use three-set inclusion–exclusion

Given n(A) = 32, n(B) = 28, n(C) = 25, n(A ∩ B) = 12, n(A ∩ C) = 10, n(B ∩ C) = 9 and n(A ∩ B ∩ C) = 5, find the union.

**Solution:**

Union = 32 + 28 + 25 − 12 − 10 − 9 + 5  
= 85 − 31 + 5  
= **59**.

### Example 16 – Find exactly two of three sets

Use the data in Example 15. Find the number belonging to exactly two sets.

**Solution:** The pair-only regions are AB only = 12 − 5 = 7, AC only = 10 − 5 = 5, and BC only = 9 − 5 = 4. Exactly two = 7 + 5 + 4 = **16**. The 5 people in all three sets are not included.

### Example 17 – Find exactly one of three sets

Continue with Example 15. Find the number belonging to exactly one set.

**Solution:**

- A only = 32 − 7 − 5 − 5 = 15.
- B only = 28 − 7 − 4 − 5 = 12.
- C only = 25 − 5 − 4 − 5 = 11.

Exactly one = 15 + 12 + 11 = **38**.

### Example 18 – Find none of three sets

The universal group contains 70 people. Use Example 15, where the union is 59. Find those in none of the sets.

**Solution:** None = 70 − 59 = **11**.

### Example 19 – Find at most one set

Using Example 15 and a universal total of 70, how many belong to at most one set?

**Solution:** “At most one” means zero or one. Exactly one = 38 and none = 11. Therefore, at most one = 38 + 11 = **49**.

### Example 20 – Interpret a two-set survey completely

A survey of 100 people shows that 62 use a bus, 48 use a train and 20 use both. Find only bus, only train, at least one and neither.

**Solution:**

- Bus only = 62 − 20 = 42.
- Train only = 48 − 20 = 28.
- At least one = 42 + 20 + 28 = 90.
- Neither = 100 − 90 = **10**.

Check: 42 + 20 + 28 + 10 = 100.

## 14. Common mistakes to avoid

1. **Adding both set totals without subtracting the overlap.** Common members would be counted twice.
2. **Treating “only A” as n(A).** Subtract the common region from n(A).
3. **Confusing “at least one” with “exactly one”.** At least one includes the overlap; exactly one excludes it.
4. **Using “neither” as the complement of A alone.** Neither A nor B is outside both sets.
5. **Subtracting the triple overlap incorrectly.** For three sets, first place the centre, then calculate pair-only regions.
6. **Assuming pairwise intersection means pair-only.** n(A ∩ B) includes members also in C.
7. **Forgetting the universal total.** Every region, including the outside region, must add to n(U).
8. **Counting a person twice.** Every individual belongs to exactly one region of a correctly completed Venn diagram.

## 15. A reliable examination method

![Venn diagram problem-solving checklist](../images/venn-solving-method.svg)

*Figure 12. A repeatable method for translating words into regions and checking the total.*

Use this short routine: identify the universal total; identify each set total and common count; underline “only”, “both”, “neither”, “exactly”, “at least” and “all”; place the most central overlap first; calculate the remaining regions; add the regions and compare with the universal total; answer the exact wording asked.

## 16. Chapter summary

- A set is a collection of members; U is the complete group being considered.
- A ∪ B means in A or B or both. A ∩ B means in both.
- Only A = n(A) − n(A ∩ B); only B is calculated in the same way.
- Neither = universal total − union.
- Exactly one of two sets = only A + only B.
- For three sets, complete the centre first, then pair-only and single-only regions.
- The inclusion–exclusion formulas prevent repeated counting.
- Always check that all inside and outside regions add to the universal total.

## Practice Set A – Two-set fundamentals

Try the questions before opening the [separate answer key](../answer-keys/009-venn-diagrams-answer-key.md).

1. Set A has 25 members, set B has 17 and 8 belong to both. Find the union.
2. A has 42 members, B has 29 and the union is 60. Find the intersection.
3. A survey has 70 people and the union is 52. Find neither.
4. A has 35 members and 12 belong to both A and B. Find A only.
5. B has 31 members and 12 belong to both. Find B only and exactly one, if A has 35 members.
6. In a group of 90, A contains 50, B contains 38 and 15 belong to both. Find neither.
7. A group contains 55 people. A contains 30, B contains 26 and 9 belong to neither. Find the intersection.
8. A contains 13 and B contains 16. If the sets are disjoint, find the union.
9. In a survey of 120 people, A contains 65, B contains 58 and 23 belong to both. Find the union and neither.
10. A-only is 14, the intersection is 9 and B-only is 11. Find the union and the number belonging to exactly one set.

## Practice Set B – Mixed and three-set questions

1. In a survey of 80 people, 47 like tea, 39 like coffee and 18 like both. Find the number who like neither.
2. In a group of 60, A contains 32, B contains 29 and 14 belong to both. Find the union and neither.
3. Set B contains 23 members, of whom 8 also belong to A. Find B only.
4. In a group of 100, A contains 72, B contains 49 and 31 belong to both. Find neither.
5. For three sets, the inclusive intersections AB, AC and BC are 11, 9 and 8. The triple intersection is 4. Find the three pair-only regions and the number in exactly two sets.
6. A = 30, B = 25, C = 20; inclusive intersections AB = 10, AC = 8, BC = 6; all three = 4. Find the union and, in a universe of 65, the number in none.
7. Use Question 6 to find the number in exactly two sets.
8. Use Question 6 to find the number in exactly one set.
9. A = 24, B = 22, C = 18; AB = 9, AC = 7, BC = 6; all three = 3. Find the union and, in a universe of 50, the number in none.
10. The seven inside regions are: A only 12, B only 9, C only 7, AB only 3, AC only 4, BC only 2 and all three 5. Find the union, exactly one, exactly two and at least two.

## Chapter-end test – Multiple-choice questions

Choose the one correct answer for each question.

1. If n(A) = 12, n(B) = 9 and n(A ∩ B) = 4, then n(A ∪ B) is:
   - A. 13
   - B. 17
   - C. 21
   - D. 25

2. There are 40 members in U and 29 in A ∪ B. The number in neither set is:
   - A. 9
   - B. 10
   - C. 11
   - D. 12

3. The symbol A ∩ B represents:
   - A. Members in A only
   - B. Members in B only
   - C. Members common to A and B
   - D. Members outside A and B

4. If A has 31 members and 12 are common to A and B, A only is:
   - A. 12
   - B. 19
   - C. 31
   - D. 43

5. If two sets are disjoint, their intersection contains:
   - A. Every member of U
   - B. Only the members of A
   - C. No members
   - D. All members of B

6. The complement of A includes:
   - A. Members of A only
   - B. All members of U that are not in A
   - C. Only the intersection of A and B
   - D. Members outside U

7. In a Venn diagram, the rectangle most commonly represents:
   - A. The intersection
   - B. The complement
   - C. The universal set
   - D. The empty set

8. Which is the correct formula for two sets?
   - A. n(A ∪ B) = n(A) + n(B)
   - B. n(A ∪ B) = n(A) + n(B) − n(A ∩ B)
   - C. n(A ∪ B) = n(A) − n(B)
   - D. n(A ∪ B) = n(A ∩ B)

9. If A has 20 members, B has 15 and 5 are common, how many belong to exactly one set?
   - A. 25
   - B. 30
   - C. 35
   - D. 40

10. If n(A ∩ B) = 13 and n(A ∩ B ∩ C) = 4, the number in A and B only is:
    - A. 4
    - B. 9
    - C. 13
    - D. 17

11. Which formula gives the union of three sets?
    - A. Add all three totals only.
    - B. Add the three totals, subtract the three pair intersections, then add the triple intersection.
    - C. Subtract the triple intersection from all three totals.
    - D. Add the pair intersections to the three totals.

12. In standard notation, n(A ∩ B) for three sets includes:
    - A. A and B members only, excluding C
    - B. Members in A and B, including those also in C
    - C. Members in C only
    - D. Members outside the circles

13. The centre of a three-set Venn diagram represents:
    - A. None of the sets
    - B. Exactly one set
    - C. All three sets together
    - D. Exactly two sets

14. If A ∪ B = U, then the number in neither A nor B is:
    - A. n(A)
    - B. n(B)
    - C. n(U)
    - D. Zero

15. What is the safest order for filling a three-set Venn diagram when the triple and inclusive pair intersections are given?
    - A. Single-only regions first
    - B. Outside region first
    - C. Triple intersection, pair-only regions, then single-only regions
    - D. Union first and all other regions ignored

## Answer key and explanations

Open the [separate answer key for Chapter 72](../answer-keys/009-venn-diagrams-answer-key.md). It contains worked answers for both 10-question practice sets and explanations for all 15 multiple-choice questions.

**Next lesson:** Chapter 73 – Data Sufficiency (Lesson 010).
