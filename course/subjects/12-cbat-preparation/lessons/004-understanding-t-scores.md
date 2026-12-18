# Chapter 102 – Understanding T-Scores

**Course:** [RRB Station Master – Complete Study Course](../../../README.md)  
**Subject:** [Computer Based Aptitude Test (CBAT) Preparation](../README.md)  
**Lesson:** 004 of 012  
**Level:** Separate Aptitude Stage  
**Official reference:** RDSO – Frequently Asked Questions on Aptitude Tests  
**Status:** Drafted – full teaching content published; visual quality review remains separate.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain the difference between a raw score and a T-score.
- Understand mean and standard deviation in simple language.
- Use the RDSO T-score formula step by step.
- Interpret T = 50, T = 60, T = 40 and the qualifying threshold T = 42.
- Understand why a seemingly high raw score can convert to a T-score below 42.
- Recognise that T-scores can be outside the usual 20-to-80 range, including negative values.
- Explain why five Station Master aptitude tests can generate six scores.
- Understand RDSO's illustrative method for converting a composite T-score to a score out of 30.
- Check each required test score separately instead of relying only on an average.

## Important terms

| Term | Simple meaning |
|---|---|
| Raw score | The direct score a candidate obtains in one test before conversion. |
| Mean | The arithmetic average of scores in that test group. |
| Standard deviation (SD) | A measure of how spread out the scores are around the mean. |
| T-score | A standardised score calculated from a raw score, mean and standard deviation. |
| Standard score | A score expressed on a common scale so relative results can be compared. |
| Norms | Reference statistics or standards used to interpret test performance. |
| Z-value | The number of standard deviations a raw score is above or below the mean. |
| Test battery | The complete set of tests used in an aptitude assessment. |
| Composite T-score | A combined score formed from the relevant test scores according to the prescribed method. |
| Qualifying threshold | The minimum required score to pass a specified test or component. |
| Weightage | The proportion of marks assigned to a stage in the final merit calculation. |

## What is a raw score?

A raw score is the direct result obtained in a particular test before it is converted into a standardised score.

For example, imagine a practice exercise has 30 questions and a learner answers 21 correctly. If the exercise awards one point for every correct response and no other scoring rule applies, the raw score is 21.

The raw score gives you the direct number. However, by itself it does not tell you how that result compares with the performance of the candidates who appeared in that particular test.

A score of 21 may be well above the mean in one test and below the mean in another. This is why RDSO uses the mean and standard deviation to convert a raw score into a T-score.

![Raw score to T-score](../images/001-t-score-formula.svg)

## Mean: the average score

The mean is the average of a group of scores.

**Formula:**

Mean = Sum of all scores / Number of scores

Example: five learners obtain 10, 12, 14, 16 and 18.

Sum = 10 + 12 + 14 + 16 + 18 = 70

Number of learners = 5

Mean = 70 / 5 = 14

The mean is 14. A score of 14 is exactly at the average of this small example group.

In actual CBAT scoring, the relevant test mean is derived from the data of candidates who appeared in that test. A candidate cannot reliably calculate the official mean from a small coaching practice set.

![Mean and centre](../images/002-mean-and-centre.svg)

## Standard deviation: how spread out are the scores?

The standard deviation tells us how closely scores are grouped around the mean.

- A **small SD** means that scores are relatively close to the mean.
- A **large SD** means that scores are more spread out.

Suppose two practice groups both have a mean of 50.

- Group A scores are mostly between 47 and 53.
- Group B scores are spread between 25 and 75.

The average is the same, but the spread is not. The standard deviation captures this spread mathematically.

For the CBAT T-score formula, use the standard deviation belonging to the particular test. Do not use a mean from one test and an SD from another.

![Standard deviation](../images/003-standard-deviation.svg)

## RDSO formula for calculating a T-score

RDSO gives the following formula:

[
T = 50 + 10left(rac{x-	ext{Mean}}{SD}ight)
]

Where:

- (T) = calculated T-score.
- (x) = candidate's raw score in that test.
- Mean = average score of candidates in that test.
- SD = standard deviation of the scores in that test.

The expression inside the brackets is the candidate's standardised distance from the mean. It is commonly called a z-value.

The formula first expresses the raw score in standard-deviation units. It then multiplies that value by 10 and adds 50.

![T-score reference points](../images/004-t-score-scale.svg)

### A useful way to remember the formula

**Subtract → Divide → Multiply → Add**

1. Subtract the mean from the raw score.
2. Divide the difference by the standard deviation.
3. Multiply the result by 10.
4. Add 50.

Always calculate the bracketed fraction first. Use brackets on a calculator to avoid an order-of-operations error.

## Worked calculation using the RDSO example

RDSO gives this example:

- Candidate's raw score = 20
- Mean = 14
- Standard deviation = 3

**Step 1: Subtract the mean.**

20 - 14 = 6

**Step 2: Divide by standard deviation.**

6 / 3 = 2

**Step 3: Multiply by 10.**

2 x 10 = 20

**Step 4: Add 50.**

50 + 20 = 70

<text> </text>

[
T=50+10left(rac{20-14}{3}ight)=70
]

The T-score is **70**. This is also the worked calculation shown in the RDSO FAQ.

![Worked calculation](../images/005-worked-calculation.svg)

## What do common T-scores mean?

The T-score is centred on 50.

| Candidate's position | T-score | Meaning |
|---|---:|---|
| At the mean | 50 | The raw score equals the test mean. |
| One SD above the mean | 60 | The candidate is one standard deviation above the mean. |
| One SD below the mean | 40 | The candidate is one standard deviation below the mean. |
| 0.8 SD below the mean | 42 | This is the minimum aptitude qualifying threshold stated by RDSO. |
| Two SD above the mean | 70 | The candidate is two standard deviations above the mean. |

This is a standardised comparison, not a percentage scale. T = 60 does not mean 60% correct, and T = 42 does not mean 42 correct answers.

## Why can a high raw score still produce T = 40?

RDSO gives an example in its FAQ:

- Total questions in the illustrative test = 100
- Mean = 85
- Standard deviation = 10
- Candidate's raw score = 75

Calculation:

75 - 85 = -10

-10 / 10 = -1

T = 50 + 10 x (-1) = 40

The raw score of 75 may look high when considered alone. But the mean of the test group is 85, so the candidate is one standard deviation below the mean.

The converted T-score is 40, below the minimum qualifying value of 42. This example shows why raw marks alone cannot determine CBAT qualification.

![High raw score below the mean](../images/006-below-mean-example.svg)

## Understanding the T-score 42 threshold

RDSO states that a candidate must secure a T-score of **at least 42 in each test** to qualify the aptitude assessment.

Rearrange the formula:

[
rac{x-	ext{Mean}}{SD}=rac{T-50}{10}
]

For T = 42:

[
rac{x-	ext{Mean}}{SD}=rac{42-50}{10}=-0.8
]

This means T = 42 is 0.8 standard deviations below the test mean.

The requirement is **42 or above**, not exactly 42. A score of 42 meets the stated minimum; a score of 41 does not.

Most T-scores may fall between 20 and 80, as RDSO explains, but the formula does not impose those as absolute limits.

![Threshold 42](../images/007-threshold-42.svg)

## Why different tests need their own mean and SD

Suppose a candidate gets a raw score of 20 in two different tests.

- Test A: Mean = 14 and SD = 3. T = 70.
- Test B: Mean = 18 and SD = 4. T = 55.

The raw score is the same, but its position relative to the group is different.

That is why the mean and standard deviation must relate to the particular test. Do not assume that the same raw score always produces the same T-score.

![Different tests and different norms](../images/008-different-tests.svg)

## Can a T-score be negative?

Yes. The T-score formula does not have a zero lower limit.

RDSO explains this with an example:

- Raw score = 0
- Mean = 40
- SD = 5

Calculation:

(0 - 40) / 5 = -8

T = 50 + 10 x (-8) = -30

The result is -30. This is mathematically possible even though such a score would be unusual.

A T-score is not a percentage. It is a transformed statistical value, and it is not automatically restricted to the range 0 to 100.

![Negative T-score](../images/009-negative-t-score.svg)

## Five tests but six scores: an important RDSO detail

RDSO's FAQ explains that the Station Master / Traffic Assistant aptitude battery consists of five different tests but generates six scores.

Why?

- Tests 1 to 4 generate one score each.
- Test 5 assesses two different dimensions of personality.
- Those two dimensions generate two separate scores.

Therefore, the total is five tests but six scores.

RDSO also says that both personality dimensions in Test 5 must meet the minimum T-score requirement. If any one of the required attributes has a T-score below 42, the candidate is declared unsuitable in that test.

This distinction matters: do not assume that the fifth test produces just one score or that the two dimensions can compensate for each other.

![Five tests and six scores](../images/010-five-tests-six-scores.svg)

## Composite score and the score out of 30

RDSO provides an illustrative calculation for a five-test aptitude battery. In that example:

- Composite T-score = 300
- Maximum T-score = 80 x 5 = 400
- Aptitude-test weightage = 30

The composite score out of 30 is:

[
	ext{Composite score}=rac{300}{400}	imes30=22.5
]

So the example gives **22.5 out of 30**.

The important point is that this is RDSO's illustration of the composite-score calculation. The same FAQ separately explains why five tests generate six scores, because Test 5 has two personality dimensions. Use the applicable CEN, current RDSO instructions and official scorecard for the prescribed calculation; do not invent a formula by adding or averaging values in a different way.

![Composite score example](../images/011-composite-score.svg)

## Every required test must qualify

The minimum T-score condition is applied to every required test or score component.

Imagine a candidate has these illustrative values:

| Required score | T-score | Status |
|---|---:|---|
| Test 1 | 60 | Meets threshold |
| Test 2 | 55 | Meets threshold |
| Test 3 | 41 | Below threshold |
| Test 4 | 58 | Meets threshold |
| Test 5 – dimension A | 63 | Meets threshold |
| Test 5 – dimension B | 52 | Meets threshold |

The candidate has one score below 42. A high T-score in the other components cannot compensate for it. RDSO's FAQ says the candidate must qualify each test and both personality dimensions of Test 5.

![Every score must qualify](../images/012-every-test-must-pass.svg)

## Common mistakes to avoid

- Treating a T-score as a percentage.
- Using the mean from one test and the SD from another.
- Forgetting to subtract the mean before dividing.
- Dividing by the wrong value or missing brackets on a calculator.
- Assuming T = 50 is the maximum.
- Assuming T-scores cannot be negative.
- Thinking a raw score that looks high must qualify.
- Treating 42 as an overall average rather than a per-test requirement.
- Assuming the fifth test generates only one score.
- Assuming a high score in one test can cancel a result below 42 in another.
- Treating RDSO's illustrative composite calculation as permission to calculate an official result without the official data and instructions.

## Official references

- [RDSO – Frequently Asked Questions on Aptitude Tests (PDF)](https://rdso.indianrailways.gov.in/uploads/File/FAQ%20.pdf) – Questions 4 to 8 explain the T-score formula, composite score, negative values, the 42 criterion and the five-tests/six-scores structure.
- [RDSO – Assistant Station Master aptitude guidance (PDF)](https://rdso.indianrailways.gov.in/works/uploads/File/ASM_guidline.pdf) – background guidance; consult current RRB instructions for the actual recruitment cycle.
- [RRB official portal](https://rrb.indianrailways.gov.in/) – check the CEN, corrigenda and official instructions for your post and cycle.

## Worked examples

These are original educational calculations. They are not official candidate results or predictions of an actual CBAT score.

### Example 1

**Question:** A test has a candidate raw score of 20, mean 14 and standard deviation 3. Calculate the T-score.

**Answer:** 70.

**Explanation:** T = 50 + 10 x ((20 - 14) / 3) = 50 + 10 x 2 = 70. This is the worked example shown in the RDSO FAQ.

**Method:** Subtract the mean from the raw score, divide by the standard deviation, multiply by 10, then add 50.

### Example 2

**Question:** A candidate scores exactly the test mean. What is the T-score?

**Answer:** 50.

**Explanation:** When x equals the mean, x - mean is zero. So T = 50 + 10 x 0 = 50.

**Method:** A score exactly at the group mean maps to T-score 50.

### Example 3

**Question:** Raw score 18, mean 15, standard deviation 3. Find T.

**Answer:** 60.

**Explanation:** The difference is 3; 3 / 3 = 1. T = 50 + 10 = 60.

**Method:** The candidate is one standard deviation above the mean.

### Example 4

**Question:** Raw score 12, mean 15, standard deviation 3. Find T.

**Answer:** 40.

**Explanation:** The difference is -3; -3 / 3 = -1. T = 50 - 10 = 40.

**Method:** A result one standard deviation below the mean maps to 40.

### Example 5

**Question:** Raw score 75, mean 85, standard deviation 10. What is T?

**Answer:** 40.

**Explanation:** T = 50 + 10 x ((75 - 85) / 10) = 50 - 10 = 40. This is an RDSO illustration of a high-looking raw score that falls below the qualifying T-score.

**Method:** Compare the score with the mean before judging whether the raw number is good.

### Example 6

**Question:** Raw score 80, mean 70, standard deviation 10. Calculate T.

**Answer:** 60.

**Explanation:** (80 - 70) / 10 = 1. Therefore T = 50 + 10 = 60.

**Method:** A candidate one standard deviation above the mean gets T = 60.

### Example 7

**Question:** Raw score 46, mean 50, standard deviation 5. Calculate T.

**Answer:** 42.

**Explanation:** (46 - 50) / 5 = -0.8. T = 50 + 10 x (-0.8) = 42.

**Method:** A T-score of 42 corresponds to 0.8 standard deviations below the mean.

### Example 8

**Question:** Mean is 60 and standard deviation is 5. What raw score corresponds exactly to T = 42?

**Answer:** 56.

**Explanation:** T = 42 means (x - 60) / 5 = -0.8. Therefore x - 60 = -4 and x = 56.

**Method:** Rearrange the formula: x = mean + ((T - 50) / 10) x SD.

### Example 9

**Question:** Raw score 16, mean 12, standard deviation 2. Find T.

**Answer:** 70.

**Explanation:** (16 - 12) / 2 = 2. T = 50 + 10 x 2 = 70.

**Method:** Two standard deviations above the mean maps to T = 70.

### Example 10

**Question:** Raw score 9, mean 12, standard deviation 3. Find T.

**Answer:** 40.

**Explanation:** (9 - 12) / 3 = -1. T = 50 - 10 = 40.

**Method:** A result one standard deviation below the mean maps to 40.

### Example 11

**Question:** The candidate score is 55, mean 50 and standard deviation 10. Find T.

**Answer:** 55.

**Explanation:** (55 - 50) / 10 = 0.5. T = 50 + 5 = 55.

**Method:** Half a standard deviation above the mean adds 5 T-score points.

### Example 12

**Question:** The candidate score is 45, mean 50 and standard deviation 10. Find T.

**Answer:** 45.

**Explanation:** (45 - 50) / 10 = -0.5. T = 50 - 5 = 45.

**Method:** Half a standard deviation below the mean subtracts 5 points.

### Example 13

**Question:** Two different tests both have raw score 20. Can you assume their T-scores are equal?

**Answer:** No.

**Explanation:** Each test has its own mean and standard deviation. The same raw score can have different relative positions in different test groups.

**Method:** Never compare raw scores from different tests without their respective statistics.

### Example 14

**Question:** A candidate's raw score stays at 70, but the test mean is 60 and SD is 10. Then in another comparison, the mean is 70 and SD is 10. What are the T-scores?

**Answer:** 60 in the first case; 50 in the second.

**Explanation:** First: 50 + 10 x (10/10) = 60. Second: the candidate is exactly at the mean, so T = 50.

**Method:** A T-score depends on the reference distribution, not just the raw score.

### Example 15

**Question:** A test mean is 40 and SD is 5. A candidate scores 0. Calculate T.

**Answer:** -30.

**Explanation:** (0 - 40) / 5 = -8. T = 50 + 10 x (-8) = -30. RDSO notes that a T-score can be negative.

**Method:** The formula is not capped at zero; a very low relative score can produce a negative T-score.

### Example 16

**Question:** A candidate has T-scores 60, 50, 70, 40 and 80 in five test components. What is their sum?

**Answer:** 300.

**Explanation:** 60 + 50 + 70 + 40 + 80 = 300.

**Method:** Add the component T-scores carefully.

### Example 17

**Question:** In RDSO's five-test composite-score illustration, the summed T-score is 300 and the maximum is 400. Convert it to a score out of 30.

**Answer:** 22.5 out of 30.

**Explanation:** (300 / 400) x 30 = 22.5. This illustrates how the aptitude component can be represented on a 30-point scale.

**Method:** Divide obtained composite by maximum composite, then multiply by the available weightage.

### Example 18

**Question:** A candidate has T-scores 50, 60, 45, 55 and 70 across five tests. Under the same illustrative 5-test calculation, what is the score out of 30?

**Answer:** 21 out of 30.

**Explanation:** The sum is 280. Maximum is 400. (280 / 400) x 30 = 21.

**Method:** Add all five values, divide by 400, then multiply by 30.

### Example 19

**Question:** A person obtains T-score 41 in one required test and 65 in the remaining tests. Does the high score compensate for 41?

**Answer:** No.

**Explanation:** RDSO's stated suitability rule requires at least 42 in each test. A higher score in another test does not cancel a failed component.

**Method:** Check every required score separately against the threshold.

### Example 20

**Question:** A T-score is 42. Does that mean 42 percent of questions were correct?

**Answer:** No.

**Explanation:** It is a standard score based on the test mean and standard deviation, not a raw percentage or number correct.

**Method:** Always distinguish raw score, percentage and T-score.

## Practice Set A

Attempt these before opening the separate answer key. Show the formula and each calculation step.

1. Write the RDSO T-score formula and define each symbol.
2. What T-score corresponds to a raw score exactly equal to the mean?
3. Raw score 24, mean 20, SD 4. Find T.
4. Raw score 18, mean 20, SD 4. Find T.
5. Mean 30, SD 5. What raw score gives T = 60?
6. Mean 50, SD 10. What raw score gives T = 42?
7. Why can the same raw score produce different T-scores on two tests?
8. What does T = 60 mean in standard deviation terms?
9. Can a T-score be negative?
10. What is the minimum qualifying T-score stated by RDSO for each required aptitude test?

## Practice Set B

Use these questions to check whether you can apply the formula in new situations.

1. Raw score 32, mean 28, SD 2. Calculate T.
2. Raw score 11, mean 14, SD 3. Calculate T.
3. A test has mean 70 and SD 5. What raw score corresponds to T = 50?
4. A test has mean 80 and SD 10. Find raw score for T = 65.
5. Candidate T-scores are 55, 65, 60, 45 and 50. Find their sum.
6. Using a five-test maximum composite of 400, convert 280 to an aptitude component out of 30.
7. Why should the mean and SD be taken from the relevant test group rather than guessed?
8. If SD were zero, could the formula be used normally?
9. A candidate has T = 43 in four tests and T = 41 in the fifth. Is every test qualified?
10. Does T = 80 represent a maximum possible T-score?

## Chapter-end test

Choose one correct answer for each question. These original MCQs are for revision and are not official RRB questions.

1. Which formula is given by RDSO for converting raw score into a T-score?

A. T = 50 + 10 x ((x - Mean) / SD)
B. T = x / Mean x 100
C. T = Mean + SD
D. T = 42 + x

2. In the formula, what does x represent?

A. The maximum possible score
B. The candidate's score in that test
C. The number of candidates
D. The composite score

3. Which two statistical values are needed with the candidate's raw score?

A. Median and mode
B. Maximum and minimum
C. Mean and standard deviation
D. Percentage and rank

4. What T-score corresponds to a candidate exactly at the test mean?

A. 40
B. 42
C. 60
D. 50

5. A candidate is one standard deviation above the mean. What is the T-score?

A. 60
B. 55
C. 50
D. 40

6. A candidate is one standard deviation below the mean. What is the T-score?

A. 70
B. 40
C. 50
D. 60

7. Raw score 20, mean 14 and SD 3. What is T?

A. 50
B. 60
C. 70
D. 80

8. Raw score 75, mean 85 and SD 10. What is T?

A. 50
B. 45
C. 42
D. 40

9. What does a T-score of 42 mean?

A. The standardised result is 0.8 SD below the test mean
B. 42 percent correct
C. 42 questions correct
D. The candidate ranked 42nd

10. Can T-scores be negative under the RDSO formula?

A. No, T-scores start at zero
B. Yes, the formula does not impose a lower limit of zero
C. Only if a candidate skips every question
D. Only for one category

11. Why can identical raw scores lead to different T-scores in two tests?

A. The formula changes randomly
B. The candidate's age is different
C. Each test has its own mean and standard deviation
D. The T-score is a percentage

12. What is the stated minimum qualification requirement in each aptitude test?

A. At least 30
B. At least 40
C. At least 50
D. At least 42

13. RDSO describes five tests but six generated scores. Why?

A. Test 5 measures two personality dimensions and produces two separate scores
B. One score is a bonus
C. The sixth score is the CBT score
D. Two tests are counted twice

14. Using RDSO's five-test illustration, a composite sum is 300 out of 400. What is the score out of 30?

A. 20
B. 22.5
C. 25
D. 30

15. A candidate has T = 41 in one required score and 70 in all others. What is the qualification outcome for the battery?

A. The 70s cancel the 41
B. The average decides automatically
C. The candidate fails the each-test threshold
D. The candidate qualifies because the total is high

## Quick revision

- Raw score is the direct score; T-score is a standardised score.
- Mean is the average. SD measures the spread of scores.
- RDSO formula: T = 50 + 10 x ((raw score - mean) / SD).
- T = 50 at the mean; T = 60 is one SD above; T = 40 is one SD below.
- T = 42 is 0.8 SD below the mean.
- A T-score is not a percentage and can be negative.
- Each test uses its own mean and standard deviation.
- RDSO describes five Station Master aptitude tests producing six scores because Test 5 generates two personality-dimension scores.
- Every required score must reach at least 42.
- RDSO's five-test illustration converts 300 out of 400 to 22.5 out of 30.
- Use official test data and the applicable CEN / RDSO instructions for actual score interpretation.

## Self-check

Before moving on, calculate a T-score from a raw score, mean and standard deviation without looking at the worked example. Then explain why a score of 42 is not 42 percent and why every required test score must meet the qualifying threshold.

**Next:** Chapter 103 – Understanding the Official Test Structure.
