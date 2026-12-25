# Lesson 9 – Probability

**Chapter:** 50  
**Subject:** [Advanced Mathematics and Applications](../README.md)  
**Course:** [RRB Station Master – Complete Study Course](../../../README.md)  
**Lesson:** 009 of 010  
**Level:** Beginner to examination level  
**Status:** Drafted – separate answer key and original SVG diagrams included.

## What you will learn

After completing this lesson, you should be able to:

- explain probability in simple words;
- identify an experiment, outcome, sample space and event;
- write sample spaces for coins and dice;
- calculate the probability of simple events;
- recognise impossible, certain and complementary events;
- solve questions about mutually exclusive and independent events;
- use a simple tree diagram for two-stage experiments;
- distinguish theoretical probability from experimental probability.

## Before you begin

In everyday life, we often talk about the chance of something happening:

- There may be a chance of rain tomorrow.
- A bus may arrive late.
- A student may answer a question correctly.
- A coin may show heads when it is tossed.

**Probability** is the branch of mathematics that measures how likely an event is to happen.

An event with a high probability is more likely to happen. An event with a low probability is less likely to happen. Probability does not always tell us exactly what will happen in one attempt; it measures the chance.

---

# Part A – Basic ideas

## 1. Random experiment

An **experiment** is an action or process that gives an outcome.

A **random experiment** is an experiment whose exact result cannot be known with certainty before it is performed, even though the possible results are known.

Examples:

- Tossing a coin.
- Rolling a standard six-sided die.
- Selecting one ball from a bag without looking.
- Recording whether a bus arrives before or after a stated time.

If you toss a coin, you know that the result will be heads or tails, but you cannot be certain which one will occur.

## 2. Outcome

An **outcome** is one possible result of an experiment.

When a standard coin is tossed:

- Heads (H) is one outcome.
- Tails (T) is another outcome.

When a standard die is rolled, the possible outcomes are 1, 2, 3, 4, 5 and 6.

## 3. Sample space

The **sample space** is the set of all possible outcomes of a random experiment. It is often represented by the letter S.

For one coin toss:

\[
S={H,T}
\]

For one roll of a standard die:

\[
S={1,2,3,4,5,6}
\]

The number of outcomes in a sample space is written as n(S).

For a single coin toss, n(S) = 2. For a single die roll, n(S) = 6.

![Sample space of a coin toss](../images/probability-coin-outcomes.svg)

## 4. Event

An **event** is an outcome or a group of outcomes that we are interested in.

Suppose a die is rolled. The event of getting an even number is:

\[
A={2,4,6}
\]

The event of getting a number greater than 4 is:

\[
B={5,6}
\]

An event is made up of outcomes from the sample space. The number of outcomes that satisfy the event is called the number of favourable outcomes.

For event A above, there are three favourable outcomes: 2, 4 and 6.

![Events shown as selected outcomes](../images/probability-event-subset.svg)

## 5. Equally likely outcomes

Outcomes are **equally likely** when each has the same chance of occurring.

For a fair coin, heads and tails are equally likely. For a fair standard die, each of the six faces is equally likely.

The word **fair** matters. A coin or die that is damaged or specially designed may not give equally likely outcomes.

The simple formula in the next section is used when the possible outcomes are equally likely.

---

# Part B – Calculating probability

## 6. The basic probability formula

When all outcomes are equally likely:

\[
P(E)=\frac{\text{Number of favourable outcomes}}{\text{Total number of outcomes}}
\]

Here, P(E) means the probability of event E.

Remember these two terms:

- **Favourable outcomes:** results that make the event happen.
- **Total outcomes:** all possible results in the sample space.

### Example

A fair die is rolled. Find the probability of getting an even number.

Sample space:

\[
S={1,2,3,4,5,6}
\]

Even numbers:

\[
E={2,4,6}
\]

Favourable outcomes = 3. Total outcomes = 6.

\[
P(E)=\frac{3}{6}=\frac{1}{2}
\]

Therefore, the probability is **1/2**.

## 7. Probability is always between 0 and 1

For any event E:

\[
0\leq P(E)\leq 1
\]

A probability cannot be negative and cannot be greater than 1.

![Probability scale from impossible to certain](../images/probability-scale.svg)

### Impossible event

An **impossible event** cannot happen.

Its probability is:

\[
P(E)=0
\]

Example: getting 8 when rolling a standard six-sided die.

### Certain event

A **certain event** must happen.

Its probability is:

\[
P(E)=1
\]

Example: getting a number from 1 to 6 when rolling a standard six-sided die.

### Other events

A probability between 0 and 1 means the event is possible, but not certain.

For example, the probability of getting a 4 on a fair die is 1/6.

## 8. Finding the probability of a number on a die

A standard die has six faces:

\[
S={1,2,3,4,5,6}
\]

Each face has probability 1/6.

Examples:

- Getting 1: 1/6.
- Getting an odd number: 3/6 = 1/2.
- Getting a number greater than 4: 2/6 = 1/3.
- Getting a number less than 7: 6/6 = 1.

![Sample space of a standard die](../images/probability-dice-sample-space.svg)

## 9. Probability with two coins

When two fair coins are tossed together, list all possible ordered outcomes:

\[
S={HH,HT,TH,TT}
\]

There are four equally likely outcomes.

- Two heads: {HH}, so probability = 1/4.
- Exactly one head: {HT, TH}, so probability = 2/4 = 1/2.
- At least one head: {HH, HT, TH}, so probability = 3/4.
- No heads: {TT}, so probability = 1/4.

**Important:** HT and TH are different outcomes because the first and second coin positions are different. Do not combine them into one outcome.

## 10. Probability with two dice

When two standard dice are rolled, each die has six possible results. If we record the first and second die separately, there are:

\[
6\times6=36
\]

equally likely ordered outcomes.

For a total of 7, the favourable pairs are:

\[
(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)
\]

There are 6 favourable outcomes.

\[
P(\text{total of 7})=\frac{6}{36}=\frac{1}{6}
\]

Do not count only the possible totals 2, 3, 4, ..., 12 as if they were equally likely. Different totals can be formed in different numbers of ways.

## 11. Probability using a group of objects

Suppose a bag contains 3 red balls and 2 blue balls. One ball is selected at random.

Total balls = 3 + 2 = 5.

\[
P(\text{red})=\frac{3}{5}
\]

\[
P(\text{blue})=\frac{2}{5}
\]

The selected ball is only one of the five balls, so each ball is treated as equally likely to be selected.

If the question asks for the probability of selecting a red ball, count the red balls as favourable outcomes and all balls as total outcomes.

---

# Part C – Complementary events

## 12. What is a complementary event?

The **complement** of an event means that the event does not happen.

If E is the event of getting a 6 on a die, then its complement means not getting a 6.

The two possibilities together cover every outcome:

- E happens.
- E does not happen.

Their probabilities add up to 1.

\[
P(E)+P(\text{not }E)=1
\]

Therefore:

\[
P(\text{not }E)=1-P(E)
\]

The event “not E” is often written as E′ or Eᶜ.

![An event and its complement](../images/probability-complement.svg)

### Example

The probability of getting a 6 on a fair die is 1/6. Find the probability of not getting a 6.

\[
P(\text{not 6})=1-\frac{1}{6}
=\frac{5}{6}
\]

This method is especially useful when finding the probability of an event not happening is easier than counting all the outcomes where it does not happen.

## 13. At least one and none

The phrase **at least one** means one or more.

For example, when two coins are tossed, “at least one head” includes:

\[
HH, HT, TH
\]

It is often easier to use the complement:

\[
P(\text{at least one head})
=1-P(\text{no heads})
\]

\[
=1-P(TT)=1-\frac14=\frac34
\]

Likewise, “none” means that the event does not happen at all.

Read the wording carefully:

- Exactly one means one and only one.
- At least one means one or more.
- At most one means zero or one.
- None means zero.

---

# Part D – Combining events

## 14. Mutually exclusive events

Two events are **mutually exclusive** if they cannot happen at the same time in one trial.

For one roll of a die:

- A = getting an even number = {2, 4, 6}.
- B = getting an odd number = {1, 3, 5}.

The same die result cannot be both even and odd. Therefore, A and B are mutually exclusive.

For mutually exclusive events:

\[
P(A\text{ or }B)=P(A)+P(B)
\]

### Example

Find the probability of getting 1 or 6 on a fair die.

\[
P(1\text{ or }6)=\frac16+\frac16=\frac26=\frac13
\]

![Mutually exclusive events](../images/probability-mutually-exclusive-events.svg)

## 15. Events that overlap

Not all events are mutually exclusive.

For one die roll:

- A = getting a number less than 4 = {1, 2, 3}.
- B = getting an even number = {2, 4, 6}.

Both events can happen together when the result is 2. Their overlap must not be counted twice.

The general addition rule is:

\[
P(A\text{ or }B)=P(A)+P(B)-P(A\text{ and }B)
\]

In this example:

\[
P(A\text{ or }B)=\frac36+\frac36-\frac16
=\frac56
\]

For mutually exclusive events, the overlap is zero, so the shorter addition rule applies.

## 16. Independent events

Two events are **independent** when the result of one event does not change the probability of the other event.

For example:

- Tossing a fair coin.
- Rolling a fair die.

The coin result does not change the die result.

For two independent events:

\[
P(A\text{ and }B)=P(A)\times P(B)
\]

### Example

Find the probability of getting heads on a fair coin and an even number on a fair die.

\[
P(\text{heads})=\frac12
\]

\[
P(\text{even})=\frac36=\frac12
\]

Since the events are independent:

\[
P(\text{heads and even})=\frac12\times\frac12
=\frac14
\]

![Tree diagram for two independent trials](../images/probability-tree-diagram.svg)

## 17. With replacement and without replacement

These phrases are important in questions involving objects selected from a group.

**With replacement** means the selected object is put back before the next selection. The total number of objects stays the same, so the probabilities do not change.

**Without replacement** means the selected object is not put back. The total number of objects decreases, so the next probability may change.

### Example

A bag contains 3 red and 2 blue balls. Two balls are selected.

With replacement:

\[
P(\text{red then red})=\frac35\times\frac35
=\frac{9}{25}
\]

Without replacement:

\[
P(\text{red then red})=\frac35\times\frac24
=\frac{6}{20}=\frac{3}{10}
\]

The events in the second example are dependent because the first selection changes what remains in the bag.

---

# Part E – Theoretical and experimental probability

## 18. Theoretical probability

**Theoretical probability** is calculated using the possible outcomes and a mathematical model.

For a fair coin:

\[
P(H)=\frac12
\]

This is the expected probability before performing the tosses.

## 19. Experimental probability

**Experimental probability** is calculated from what actually happened during an experiment.

\[
\text{Experimental probability}
=\frac{\text{Number of \1 the event occurred}}
{\text{Total number of trials}}
\]

### Example

A coin is tossed 50 times and heads appears 28 times.

\[
P(\text{heads, experimental})=\frac{28}{50}=0.56
\]

The theoretical probability is 0.5, while the experimental probability in this set of trials is 0.56.

The two values do not have to be exactly equal in a small experiment. As the number of fair, independent trials becomes larger, the experimental proportion often gets closer to the theoretical probability. This is a general tendency, not a promise about every short sequence.

![Theoretical and experimental probability](../images/probability-theoretical-experimental.svg)

---

# Part F – Simple tree diagrams

## 20. Reading a tree diagram

A **tree diagram** shows the possible paths of a multi-stage experiment.

For each stage:

- Draw one branch for each possible result.
- Write the probability beside each branch.
- Multiply probabilities along a complete path when the relevant trials are independent, or when the probability on each branch already accounts for the earlier result.

For two independent coin tosses, each toss has two branches: H with probability 1/2 and T with probability 1/2.

The probability of HT is:

\[
\frac12\times\frac12=\frac14
\]

The four complete paths are HH, HT, TH and TT. Each has probability 1/4.

**Check:** The probabilities of all complete paths in a full tree should add up to 1.

---

# Part G – Worked examples

## 21. Solved examples

### Example 1 – A single coin

A fair coin is tossed. Find the probability of tails.

Favourable outcomes = 1; total outcomes = 2.

\[
P(T)=\frac12
\]

### Example 2 – A single die

Find the probability of getting 5.

\[
P(5)=\frac16
\]

### Example 3 – An odd number

Find the probability of getting an odd number on a fair die.

Odd outcomes = {1, 3, 5}.

\[
P(\text{odd})=\frac36=\frac12
\]

### Example 4 – A number greater than 3

Find the probability of getting a number greater than 3.

Favourable outcomes = {4, 5, 6}.

\[
P(>3)=\frac36=\frac12
\]

### Example 5 – A number less than 1

A standard die is rolled. Find the probability of getting a number less than 1.

No outcome satisfies the event.

\[
P(E)=0
\]

It is an impossible event.

### Example 6 – A number from 1 to 6

Find the probability of getting a number from 1 to 6 on a standard die.

All six outcomes satisfy the event.

\[
P(E)=\frac66=1
\]

It is a certain event.

### Example 7 – Two heads

Two fair coins are tossed. Find the probability of getting two heads.

Sample space = {HH, HT, TH, TT}.

\[
P(HH)=\frac14
\]

### Example 8 – Exactly one head

Two fair coins are tossed. Find the probability of exactly one head.

Favourable outcomes = {HT, TH}.

\[
P(\text{exactly one head})=\frac24=\frac12
\]

### Example 9 – At least one head

Two fair coins are tossed. Find the probability of at least one head.

Use the complement of getting no heads:

\[
P(\text{at least one H})=1-\frac14=\frac34
\]

### Example 10 – A multiple of 3

A fair die is rolled. Find the probability of a multiple of 3.

Favourable outcomes = {3, 6}.

\[
P(E)=\frac26=\frac13
\]

### Example 11 – A number from 1 to 10

One integer is selected at random from 1 to 10. Find the probability that it is a multiple of 3.

Favourable outcomes = {3, 6, 9}.

\[
P(E)=\frac3{10}
\]

### Example 12 – Coloured balls

A bag contains 4 red, 3 blue and 3 green balls. Find the probability of selecting a blue ball.

Total balls = 4 + 3 + 3 = 10.

\[
P(\text{blue})=\frac3{10}
\]

### Example 13 – Not selecting a red ball

Using the same bag, find the probability of not selecting a red ball.

\[
P(\text{not red})=1-\frac4{10}
=\frac6{10}=\frac35
\]

### Example 14 – Mutually exclusive events

A die is rolled. Find the probability of getting 2 or 5.

These events cannot happen together in one roll.

\[
P(2\text{ or }5)=\frac16+\frac16=\frac13
\]

### Example 15 – Overlapping events

A die is rolled. Find the probability of getting an odd number or a number greater than 4.

Odd = {1, 3, 5}. Greater than 4 = {5, 6}. The overlap is {5}.

\[
P(A\text{ or }B)=\frac36+\frac26-\frac16
=\frac46=\frac23
\]

### Example 16 – Independent trials

A coin is tossed and a die is rolled. Find the probability of tails and a 3.

\[
P(T\text{ and }3)=\frac12\times\frac16=\frac1{12}
\]

### Example 17 – Two dice total 7

Two fair dice are rolled. Find the probability that their total is 7.

There are 36 ordered outcomes and 6 favourable pairs.

\[
P(\text{total }7)=\frac6{36}=\frac16
\]

### Example 18 – Two dice total 12

Two fair dice are rolled. Find the probability that their total is 12.

Only (6, 6) gives a total of 12.

\[
P(\text{total }12)=\frac1{36}
\]

### Example 19 – Experimental probability

A machine produces 200 items. Twelve are found to be defective. Find the experimental probability that an item from this production group is defective.

\[
P(\text{defective})=\frac{12}{200}=\frac3{50}=0.06
\]

### Example 20 – Two selections without replacement

A bag contains 5 green and 3 yellow balls. Two balls are selected one after another without replacement. Find the probability that both are green.

First green = 5/8. After one green is taken, 4 green remain out of 7 balls.

\[
P(\text{both green})=\frac58\times\frac47
=\frac{20}{56}=\frac5{14}
\]

---

# Part H – Quick revision

## 22. Important formulas

| Topic | Formula |
|---|---|
| Classical probability | \(P(E)=\frac{n(E)}{n(S)}\) |
| Probability range | \(0\leq P(E)\leq1\) |
| Impossible event | (P(E)=0) |
| Certain event | (P(E)=1) |
| Complement | (P(E')=1-P(E)) |
| Mutually exclusive events | \(P(A\text{ or }B)=P(A)+P(B)\) |
| General addition rule | \(P(A\text{ or }B)=P(A)+P(B)-P(A\text{ and }B)\) |
| Independent events | \(P(A\text{ and }B)=P(A)\times P(B)\) |
| Experimental probability | Event frequency ÷ total trials |

## 23. Common mistakes to avoid

- Do not use the classical formula unless the outcomes are equally likely.
- Do not count HT and TH as the same outcome when two coin positions are recorded.
- Do not treat the 11 possible totals of two dice as equally likely.
- Do not add probabilities for overlapping events without subtracting their common part.
- Do not multiply probabilities automatically. Check whether the events are independent or use the correct branch probabilities.
- In a question without replacement, reduce the total number of objects after the first selection.
- Keep probability between 0 and 1.
- Simplify fractions where possible.
- Read words such as exactly, at least, at most and not carefully.

---

# Part I – Practice set A

Try these questions without looking at the answer key.

1. A fair coin is tossed. What is the probability of getting heads?
2. A fair die is rolled. What is the probability of getting a number less than 3?
3. A fair coin is tossed. What is the probability of getting tails?
4. Two fair coins are tossed. What is the probability of getting exactly one head?
5. A fair die is rolled. What is the probability of getting a multiple of 3?
6. A bag contains 4 red and 6 white balls. What is the probability of selecting a red ball?
7. If P(A) = 0.72, find P(not A).
8. In 200 trials, an event occurs 40 times. Find its experimental probability.
9. A fair die is rolled. A = {1, 2, 3} and B = {3, 4, 5}. Find P(A or B).
10. What is the probability of a certain event?

# Part J – Practice set B

1. Two fair dice are rolled. Find the probability that both show 6.
2. Two fair coins are tossed. Find the probability of getting two tails.
3. A fair die is rolled. Find the probability of getting a prime number.
4. A bag contains 5 green and 3 yellow balls. Find the probability of selecting a yellow ball.
5. A card is selected from a standard pack of 52 cards, replaced, and another card is selected. Find the probability that both cards are red.
6. A fair coin is tossed and a fair die is rolled. Find the probability of getting heads and an even number.
7. If P(A) = 3/8, find the probability that A does not happen.
8. An event occurs 27 times in 90 trials. Find its experimental probability.
9. Two fair dice are rolled. Find the probability that their total is 9.
10. Two fair coins are tossed. Find the probability of getting at least one head.

---

## Chapter-end test

Choose the correct option. Each question has only one correct answer.

**1. Probability is a measure of:**

A. Distance  
B. Likelihood of an event  
C. Area  
D. Speed

**2. The sample space of one fair coin toss is:**

A. {1, 2}  
B. {H, T}  
C. {HH, TT}  
D. {0, 1, 2}

**3. The number of outcomes when a standard die is rolled is:**

A. 2  
B. 4  
C. 6  
D. 8

**4. The probability of an impossible event is:**

A. 0  
B. 1/2  
C. 1  
D. 2

**5. The probability of a certain event is:**

A. 0  
B. 1/4  
C. 1/2  
D. 1

**6. The probability of getting an even number on a fair die is:**

A. 1/6  
B. 1/3  
C. 1/2  
D. 2/3

**7. The probability of getting a number greater than 6 on a standard die is:**

A. 0  
B. 1/6  
C. 1/2  
D. 1

**8. Two fair coins are tossed. The probability of two heads is:**

A. 1/2  
B. 1/3  
C. 1/4  
D. 3/4

**9. If P(A) = 0.35, then P(not A) is:**

A. 0.35  
B. 0.55  
C. 0.65  
D. 1.35

**10. Events that cannot happen together in one trial are called:**

A. Independent  
B. Mutually exclusive  
C. Certain  
D. Experimental

**11. For two independent events, the probability that both occur is found by:**

A. Adding their probabilities  
B. Subtracting their probabilities  
C. Multiplying their probabilities  
D. Dividing their probabilities

**12. A standard die is rolled. The probability of getting 1 or 6 is:**

A. 1/6  
B. 1/3  
C. 1/2  
D. 2/3

**13. Experimental probability is based on:**

A. Actual observations or trials  
B. Only a formula for equally likely outcomes  
C. The largest possible outcome  
D. Guesswork

**14. When two dice are rolled, the number of equally likely ordered outcomes is:**

A. 6  
B. 12  
C. 24  
D. 36

**15. A ball is selected, replaced, and another ball is selected. Replacing the first ball means:**

A. The total number of balls decreases  
B. The first ball is put back before the next selection  
C. The second ball cannot match the first  
D. The two selections must be different

---

## Answer key

The complete explanations for Practice Set A, Practice Set B and the chapter-end test are provided in the separate answer-key file:

[Open Lesson 009 – Probability Answer Key](../answer-keys/009-probability-answer-key.md)

## Lesson completion checklist

Before moving to the next lesson, make sure that you can:

- [ ] explain experiment, outcome, sample space and event;
- [ ] calculate simple probabilities using favourable and total outcomes;
- [ ] use the complement rule;
- [ ] distinguish mutually exclusive and independent events;
- [ ] solve basic two-stage probability questions;
- [ ] explain theoretical and experimental probability;
- [ ] complete both practice sets and the chapter-end test.

**Next lesson:** Lesson 010 – Statistics.
