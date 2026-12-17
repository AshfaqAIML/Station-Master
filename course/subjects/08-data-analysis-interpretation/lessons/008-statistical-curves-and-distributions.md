# Chapter 71 – Statistical Curves and Distributions

**Subject:** Data Analysis and Interpretation  
**Lesson:** 008 of 013  
**Level:** Beginner to RRB Station Master CBT  
**Previous lesson:** [Chapter 70 – Scatter Plots](007-scatter-plots.md)  
**Next lesson:** [Lesson 009 – Venn Diagrams](009-venn-diagrams.md)  
**Separate answer key:** [Chapter 71 – Statistical Curves and Distributions](../answer-keys/008-statistical-curves-and-distributions-answer-key.md)  
**Illustrated PDF:** [Read or print this chapter](008-statistical-curves-and-distributions.pdf)

## What you will learn

A statistical distribution describes how observations are spread across possible values or groups. A frequency table, histogram, frequency polygon or frequency curve helps us understand that spread.

After this chapter, you should be able to explain frequency and class intervals, read a frequency table, calculate class midpoints and cumulative frequencies, interpret histograms and frequency polygons, recognise common distribution shapes, compare concentration and spread, and describe what a graph supports without making claims that the data does not justify.

## Syllabus alignment

RRB Station Master CEN 08/2026 includes Data Analysis and Interpretation within the Basic Science, Mathematical and Analytical Capability section. Statistical curves and distributions appear in the notification's illustrative list of data-interpretation topics. This chapter develops introductory skills for reading and comparing distributions; the chapter title is a teaching unit, not a separately numbered official syllabus heading.

## 1. What is a statistical distribution?

Imagine that 20 students take a test. Instead of looking at every mark separately, we may want to know:
- how many students scored between 0 and 10;
- how many scored between 10 and 20;
- which mark range had the most students; and
- whether most marks were near the centre or spread widely.

A **statistical distribution** describes how observations are distributed across values or categories. It tells us where observations are concentrated and how frequently different values occur.

A distribution can be shown in several ways:
- a frequency table;
- a histogram;
- a frequency polygon; or
- a frequency curve.

![A distribution shown as grouped frequencies](../images/frequency-distribution-table.svg)

## 2. Important terms

| Term | Simple meaning |
|---|---|
| Observation | One recorded value or measurement |
| Frequency | The number of times a value or group occurs |
| Frequency distribution | A summary showing values or groups with their frequencies |
| Class interval | A range used to group numerical observations |
| Lower class limit | The smallest stated value at the start of a class |
| Upper class limit | The largest stated boundary used to describe a class |
| Class width | The size of a class interval |
| Class midpoint | The centre of a class interval |
| Relative frequency | A class frequency divided by the total frequency |
| Cumulative frequency | A running total of frequencies |
| Modal class | The class interval with the highest frequency |
| Histogram | A graph using adjoining rectangles to represent grouped numerical frequencies |
| Frequency polygon | A line graph made by joining points at class midpoints |
| Frequency curve | A smooth curve that represents the general shape of a frequency distribution |
| Symmetric distribution | A distribution with broadly balanced sides around its centre |
| Skewness | The extent and direction of asymmetry in a distribution |
| Outlier | A value unusually far from most observations |
| Peak | A high point or region where observations are concentrated |

## 3. Frequency and frequency tables

**Frequency** is simply a count. If 7 students score between 60 and 70 marks, the frequency of that class is 7.

Consider this example:

| Marks | Number of students (frequency) |
|---|---:|
| 0–10 | 2 |
| 10–20 | 4 |
| 20–30 | 8 |
| 30–40 | 4 |
| 40–50 | 2 |
| **Total** | **20** |

The total frequency is the sum of all class frequencies:

\[
N=2+4+8+4+2=20
\]

This means there are 20 students in the dataset.

![A frequency distribution table with totals](../images/frequency-table-total.svg)

### Avoid double-counting at class boundaries

For calculation and interpretation, it is helpful to define continuous classes clearly. In this chapter, the table above can be read as:
- 0 ≤ mark < 10;
- 10 ≤ mark < 20;
- 20 ≤ mark < 30;
- 30 ≤ mark < 40; and
- 40 ≤ mark ≤ 50.

This convention means a value of exactly 20 belongs to the 20–30 class, not to both 10–20 and 20–30.

When a real question gives a different boundary convention, follow the question's instructions.

## 4. Class intervals, class width and midpoint

A **class interval** groups a range of observations.

For the class 20–30:
- lower limit = 20;
- upper boundary = 30;
- class width = 30 − 20 = 10;
- class midpoint = (20 + 30) ÷ 2 = 25.

### Formula for class width

For equal-width classes:

\[
\text{Class width}=\text{Upper boundary}-\text{Lower boundary}
\]

### Formula for class midpoint

\[
\text{Class midpoint}=\frac{\text{Lower boundary}+\text{Upper boundary}}{2}
\]

![Class interval, width and midpoint](../images/class-interval-frequency.svg)

The midpoint is useful when drawing a frequency polygon and when making an approximate calculation from grouped data. It does not mean every observation in the class has exactly that value.

## 5. Relative frequency and percentage frequency

A frequency count tells us how many observations belong to a class. Relative frequency tells us what fraction of the complete dataset belongs to that class.

\[
\text{Relative frequency}=\frac{\text{Class frequency}}{\text{Total frequency}}
\]

To express it as a percentage:

\[
\text{Percentage frequency}=\frac{\text{Class frequency}}{\text{Total frequency}}\times100
\]

For example, if 8 out of 20 students belong to a class:

\[
\frac{8}{20}=0.4=40\%
\]

The relative frequencies of all classes add to 1, and their percentage frequencies add to 100%, apart from small rounding differences.

## 6. Cumulative frequency

**Cumulative frequency** is a running total. Start with the first class frequency and keep adding the next class frequency.

| Marks | Frequency | Cumulative frequency |
|---|---:|---:|
| 0–10 | 2 | 2 |
| 10–20 | 4 | 6 |
| 20–30 | 8 | 14 |
| 30–40 | 4 | 18 |
| 40–50 | 2 | 20 |

The final cumulative frequency must equal the total number of observations.

![Building a cumulative frequency column](../images/cumulative-frequency.svg)

Cumulative frequency can help answer questions such as “How many students scored below 30?” Under the class convention above, the cumulative total through the 20–30 class is 14 observations below 30.

## 7. Histograms

A **histogram** represents the frequency distribution of numerical data grouped into intervals. It uses adjoining rectangles:
- the horizontal axis shows class intervals;
- the vertical axis shows frequency, or frequency density when class widths are unequal; and
- each rectangle represents a class.

![Anatomy of a histogram](../images/histogram-anatomy.svg)

### Why do histogram bars touch?

The classes represent adjoining numerical intervals on a continuous scale. Therefore, histogram rectangles normally touch.

This is different from a conventional bar graph, where categories are separate and bars are commonly drawn with gaps.

### Reading a histogram

To read a histogram:
1. read the title and units;
2. identify the interval boundaries on the horizontal axis;
3. read the vertical scale;
4. locate the rectangle for the required class;
5. compare the heights or frequency densities appropriately; and
6. check whether the class widths are equal before comparing heights as counts.

![A histogram with equal-width classes](../images/histogram-equal-intervals.svg)

### Unequal class widths

When class intervals have different widths, rectangle area represents frequency. The height should therefore represent **frequency density**, not simply the raw frequency.

\[
\text{Frequency density}=\frac{\text{Frequency}}{\text{Class width}}
\]

For example, a class with frequency 12 and width 6 has frequency density 2. A class with frequency 10 and width 5 also has density 2. Their histogram rectangles have equal height, but their areas reflect their different frequencies.

At introductory level, always check whether the class widths are equal before interpreting histogram heights as frequency counts.

![Why histogram frequency density matters for unequal intervals](../images/histogram-unequal-intervals.svg)

## 8. Frequency polygons

A **frequency polygon** is made by plotting one point for each class at its midpoint and at the class frequency, then joining the points with straight line segments.

For the distribution:

| Class | Midpoint | Frequency |
|---|---:|---:|
| 0–10 | 5 | 2 |
| 10–20 | 15 | 4 |
| 20–30 | 25 | 8 |
| 30–40 | 35 | 4 |
| 40–50 | 45 | 2 |

The points are:
(5, 2), (15, 4), (25, 8), (35, 4) and (45, 2).

![A frequency polygon drawn through class midpoints](../images/frequency-polygon.svg)

The horizontal coordinate is the class midpoint, not the class's lower limit or upper limit. The vertical coordinate is the frequency.

A frequency polygon makes it easier to compare the general shapes of two or more distributions on the same axes.

## 9. Frequency curves

A **frequency curve** is a smooth curve that represents the general shape of a frequency distribution. It is drawn to follow the overall pattern rather than joining every point with sharp corners.

A curve can make the central concentration, tails and overall shape easier to see.

![A smooth frequency curve](../images/frequency-curve.svg)

A frequency curve is a visual summary. It does not mean that every possible value was observed, nor does it guarantee that the underlying data follows a particular mathematical formula.

## 10. Symmetric and bell-shaped distributions

A distribution is approximately **symmetric** when its left and right sides have similar shapes around the centre.

A common example is a bell-shaped or approximately normal distribution:
- most observations are near the centre;
- fewer observations occur far from the centre;
- the two sides are broadly balanced; and
- the peak is near the centre.

![An approximately symmetric bell-shaped distribution](../images/bell-shaped-normal-distribution.svg)

In an ideal normal distribution, the mean, median and mode coincide at the centre. Real datasets may only be approximately symmetric, and their three measures need not be exactly equal.

Do not assume a dataset is normal simply because it has a central peak. Look at the overall shape and the context.

## 11. Positively skewed distribution

A distribution is **positively skewed**, also called right-skewed, when its longer tail extends towards larger values on the right.

Most observations may be grouped at lower or middle values, while a smaller number of unusually high values stretch the right tail.

Examples can include income distributions, where a small number of very high values may extend the upper tail.

![A positively skewed distribution with a long right tail](../images/positively-skewed-distribution.svg)

In a typical single-peaked positively skewed distribution:

\[
\text{Mean}>\text{Median}>\text{Mode}
\]

This is a common pattern, not an infallible rule for every dataset.

## 12. Negatively skewed distribution

A distribution is **negatively skewed**, also called left-skewed, when its longer tail extends towards smaller values on the left.

Most observations may be grouped at higher values, while a smaller number of unusually low values stretch the left tail.

![A negatively skewed distribution with a long left tail](../images/negatively-skewed-distribution.svg)

In a typical single-peaked negatively skewed distribution:

\[
\text{Mean}<\text{Median}<\text{Mode}
\]

Remember the tail direction:
- right tail → positive skew;
- left tail → negative skew.

## 13. Uniform distribution

A distribution is approximately **uniform** when values or classes occur at roughly similar frequencies across the range.

A uniform pattern does not have one sharply dominant central peak.

![An approximately uniform distribution](../images/uniform-distribution.svg)

Real data rarely has exactly equal frequencies in every class. The word “uniform” usually describes a broadly even pattern, not perfect equality.

## 14. Bimodal distribution

A **mode** is the value or region occurring most frequently. A distribution with two distinct high peaks is called **bimodal**.

Two peaks may indicate that the data combines two groups with different patterns. For example, the heights of a mixed group of younger and older children may form two concentrations.

![A bimodal distribution with two peaks](../images/bimodal-distribution.svg)

Do not immediately assume that two peaks represent two known groups. Check the labels and background information before explaining why the peaks occur.

A distribution can also have more than two peaks. Such a pattern is called multimodal.

## 15. Compare distributions carefully

When comparing two frequency distributions, ask:
- Which distribution has the higher central concentration?
- Which has the greater spread?
- Are the shapes symmetric or skewed?
- Does one have a single peak or multiple peaks?
- Are there isolated or unusual values?
- Are the class intervals, units and scales comparable?

![Comparison of symmetric, right-skewed and uniform distribution shapes](../images/comparing-distribution-shapes.svg)

![A step-by-step method for interpreting statistical distributions](../images/distribution-interpretation-method.svg)

A taller peak does not always mean a larger total. It may simply mean that more observations fall into a narrower class. Check the total frequencies and class widths before drawing a conclusion.

## 16. Worked examples – from basic to examination level

### Example 1 – Find the total frequency

**Question:** Five classes have frequencies 3, 5, 8, 6 and 2. Find the total number of observations.

**Solution:**

\[
N=3+5+8+6+2=24
\]

**Answer:** **24 observations**.

### Example 2 – Find relative frequency

**Question:** A class contains 6 observations out of a total of 30. Find its relative frequency and percentage frequency.

**Solution:**

\[
\text{Relative frequency}=\frac{6}{30}=0.2
\]

\[
\text{Percentage frequency}=0.2\times100=20\%
\]

**Answer:** Relative frequency = **0.2**; percentage frequency = **20%**.

### Example 3 – Find a class width

**Question:** Find the width of the class interval 40–50.

**Solution:**

\[
50-40=10
\]

**Answer:** The class width is **10**.

### Example 4 – Find a class midpoint

**Question:** Find the midpoint of the interval 20–30.

**Solution:**

\[
\frac{20+30}{2}=25
\]

**Answer:** **25**.

### Example 5 – Calculate cumulative frequency

**Question:** The frequencies of four consecutive classes are 2, 5, 7 and 6. Find the cumulative frequency after each class.

**Solution:**

- First class: 2
- Second class: 2 + 5 = 7
- Third class: 7 + 7 = 14
- Fourth class: 14 + 6 = 20

**Answer:** **2, 7, 14, 20**.

### Example 6 – Identify the modal class

**Question:** The class frequencies are:

| Class | Frequency |
|---|---:|
| 0–10 | 4 |
| 10–20 | 7 |
| 20–30 | 12 |
| 30–40 | 9 |

Which is the modal class?

**Solution:** The highest frequency is 12, which belongs to 20–30.

**Answer:** **20–30** is the modal class.

### Example 7 – Identify the histogram

**Question:** A graph shows adjoining rectangles. The horizontal axis contains intervals of test scores and the vertical axis shows the number of students. What type of graph is it?

**Solution:** Adjoining rectangles representing numerical class intervals and frequencies identify a histogram.

**Answer:** A **histogram**.

### Example 8 – Distinguish a histogram from a bar graph

**Question:** Why do histogram bars generally touch, while bars in a conventional categorical bar graph usually have gaps?

**Solution:** Histogram intervals are adjoining parts of a numerical scale. Bar-graph categories are separate categories.

**Answer:** Histograms show continuous grouped intervals; ordinary bar graphs show distinct categories.

### Example 9 – Find the points of a frequency polygon

**Question:** The classes 0–10, 10–20 and 20–30 have frequencies 3, 7 and 5. Write the midpoint-frequency points.

**Solution:**

Midpoints are 5, 15 and 25.

**Answer:** **(5, 3), (15, 7), (25, 5)**.

### Example 10 – Identify a symmetric distribution

**Question:** A frequency curve rises towards a central peak and falls in a broadly similar way on both sides. What type of shape does it suggest?

**Solution:** The two sides are approximately balanced around the centre.

**Answer:** An approximately **symmetric distribution**.

### Example 11 – Identify positive skew

**Question:** Most observations occur at lower values, but a few very high values extend the right-hand tail. Name the distribution.

**Solution:** The longer tail is on the right.

**Answer:** A **positively skewed or right-skewed distribution**.

### Example 12 – Identify negative skew

**Question:** Most observations occur at higher values, but a few very low values extend the left-hand tail. Name the distribution.

**Solution:** The longer tail is on the left.

**Answer:** A **negatively skewed or left-skewed distribution**.

### Example 13 – Find the percentage in a class

**Question:** A class has 9 observations out of 45. What percentage of observations belongs to it?

**Solution:**

\[
\frac{9}{45}\times100=20\%
\]

**Answer:** **20%**.

### Example 14 – Find a missing frequency

**Question:** A frequency table has four classes with frequencies 5, 8, x and 7. The total is 30. Find x.

**Solution:**

\[
5+8+x+7=30
\]

\[
x=30-20=10
\]

**Answer:** The missing frequency is **10**.

### Example 15 – Calculate frequency density

**Question:** A class has frequency 18 and class width 6. Find its frequency density.

**Solution:**

\[
\text{Frequency density}=\frac{18}{6}=3
\]

**Answer:** **3 observations per unit of class width**.

### Example 16 – Compare two class frequencies

**Question:** Class A contains 12 observations and Class B contains 8 observations. How many more observations are in A, and what is the ratio A:B?

**Solution:**

Difference:

\[
12-8=4
\]

Ratio:

\[
12:8=3:2
\]

**Answer:** A contains **4 more observations**; the ratio is **3:2**.

### Example 17 – Find an approximate mean from grouped data

**Question:** A grouped dataset has the following classes:

| Class | Frequency | Midpoint |
|---|---:|---:|
| 0–10 | 2 | 5 |
| 10–20 | 4 | 15 |
| 20–30 | 4 | 25 |

Estimate the mean using class midpoints.

**Solution:**

Multiply each midpoint by its frequency:

\[
(5\times2)+(15\times4)+(25\times4)=10+60+100=170
\]

Total frequency:

\[
N=2+4+4=10
\]

Estimated mean:

\[
\bar{x}\approx\frac{170}{10}=17
\]

**Answer:** The estimated mean is **17**. It is approximate because the individual observations are not known; class midpoints are used as representatives.

### Example 18 – Read cumulative frequency

**Question:** The cumulative frequencies are 4, 11, 19 and 25. How many observations fall in the third class alone?

**Solution:** Subtract the cumulative frequency before the third class from the cumulative frequency at the third class.

\[
19-11=8
\]

**Answer:** **8 observations**.

### Example 19 – Interpret a bimodal pattern

**Question:** A distribution curve shows two clearly separated peaks. What is the shape called, and what might it indicate?

**Solution:** Two peaks indicate a bimodal distribution. It may mean the dataset contains two groups with different concentrations.

**Answer:** It is **bimodal**. The groups should be investigated using the data context; the curve alone does not identify them.

### Example 20 – Combined examination-style interpretation

**Question:** A test result is grouped as follows:

| Marks | Frequency |
|---|---:|
| 0–10 | 2 |
| 10–20 | 4 |
| 20–30 | 8 |
| 30–40 | 4 |
| 40–50 | 2 |
| **Total** | **20** |

Answer:
1. How many students took the test?
2. Which is the modal class?
3. What is the cumulative frequency up to the 20–30 class?
4. What percentage scored in the 20–30 class?
5. What general shape does the frequency distribution suggest?

**Solution:**

1. Total = 2 + 4 + 8 + 4 + 2 = **20 students**.
2. The highest frequency is 8, so the modal class is **20–30**.
3. Cumulative frequency = 2 + 4 + 8 = **14**.
4. Percentage = 8/20 × 100 = **40%**.
5. The frequencies rise towards the middle and fall in a balanced way on either side. This suggests an approximately **symmetric, single-peaked distribution**.

## 17. Common mistakes and how to avoid them

| Common mistake | Why it is wrong | Correct approach |
|---|---|---|
| Treating frequency as a percentage | Frequency is a count | Divide by total and multiply by 100 for a percentage |
| Forgetting to add all frequencies | The sample total becomes wrong | Check the total frequency |
| Confusing class width with class midpoint | They describe different things | Width is a difference; midpoint is an average of boundaries |
| Using lower class limits for a frequency polygon | Points belong at class midpoints | Calculate each midpoint |
| Leaving gaps between histogram bars | Adjacent intervals represent continuous numerical data | Let adjoining histogram rectangles touch |
| Comparing heights when class widths differ | Unequal widths need frequency density | Check widths and use density when needed |
| Calling every central peak normal | Many shapes have a peak | Inspect symmetry and overall shape |
| Calling left skew negative because values are negative | Skew describes the tail direction | Negative skew means a longer left tail |
| Assuming two peaks prove two groups | A graph does not identify their causes | Check labels and context |
| Treating grouped mean as exact | Midpoints approximate individual values | State that the estimate is approximate |

## 18. Practice set A – Concept check

Attempt these questions without opening the answer key.

1. What does frequency mean?
2. What is a frequency distribution?
3. What is a class interval?
4. How is class width calculated?
5. How is a class midpoint calculated?
6. What is cumulative frequency?
7. What is a modal class?
8. Why do histogram bars normally touch?
9. What is the difference between a histogram and a frequency polygon?
10. What does a right-skewed distribution look like?

## 19. Practice set B – Applied questions

The marks of 20 learners are grouped below. Read each interval as including its lower boundary but excluding its upper boundary.

| Marks | Frequency |
|---|---:|
| 0–10 | 2 |
| 10–20 | 4 |
| 20–30 | 8 |
| 30–40 | 4 |
| 40–50 | 2 |
| **Total** | **20** |

Answer all questions:

1. What is the total number of learners?
2. What is the frequency of the 10–20 class?
3. Which class is the modal class?
4. How many learners scored below 30?
5. How many learners scored 30 or above?
6. What is the midpoint of the modal class?
7. What is the approximate range covered by the grouped classes?
8. What is the highest point of the frequency polygon, expressed as midpoint and frequency?
9. What percentage of learners scored from 20 to below 30?
10. If two more learners are added to the 30–40 class, what will its new frequency be?

## Chapter-end test – Multiple-choice questions

Choose one correct answer for each question.

**1.** What does frequency mean?  
A. A class width  
B. A count of observations  
C. A class midpoint  
D. A graph title

**2.** What is the class width of 20–30?  
A. 5  
B. 8  
C. 10  
D. 20

**3.** What is the midpoint of 30–50?  
A. 30  
B. 35  
C. 40  
D. 50

**4.** A frequency table has frequencies 3, 4 and 8. What is the total?  
A. 12  
B. 14  
C. 15  
D. 16

**5.** Which graph normally uses adjoining rectangles for continuous class intervals?  
A. Pie chart  
B. Histogram  
C. Venn diagram  
D. Scatter plot

**6.** Where are the points of a frequency polygon plotted?  
A. At class midpoints and frequencies  
B. At the lower limits only  
C. At the upper limits only  
D. At the total frequency only

**7.** What is cumulative frequency?  
A. The largest class width  
B. A running total of frequencies  
C. The class midpoint  
D. The highest observation

**8.** Which class is modal?  
A. The class with the smallest frequency  
B. The class with zero frequency  
C. The class with the highest frequency  
D. The first class in the table

**9.** A distribution with a longer tail towards higher values is:  
A. Negatively skewed  
B. Positively skewed  
C. Uniform by definition  
D. Always symmetric

**10.** A distribution with a longer tail towards lower values is:  
A. Positively skewed  
B. Uniform  
C. Negatively skewed  
D. Necessarily bimodal

**11.** A distribution with two distinct peaks is called:  
A. Uniform  
B. Symmetric  
C. Unimodal  
D. Bimodal

**12.** A broadly even frequency pattern across its range is described as:  
A. Uniform  
B. Positively skewed  
C. Negatively skewed  
D. Outlying

**13.** A class has frequency 12 and width 4. Its frequency density is:  
A. 2  
B. 3  
C. 4  
D. 8

**14.** The frequencies are 2, 5 and 4. What is the cumulative frequency after the third class?  
A. 7  
B. 9  
C. 11  
D. 12

**15.** Why is a grouped-data mean approximate when class midpoints are used?  
A. All observations are equal  
B. Individual observations within each class are unknown  
C. Frequencies are always percentages  
D. A midpoint is the upper class boundary

## 20. Chapter summary

- A statistical distribution shows how observations are spread across values or groups.
- Frequency is the count of observations in a value or class.
- Class width is the upper boundary minus the lower boundary.
- Class midpoint is the average of the two class boundaries.
- Relative frequency is class frequency divided by total frequency.
- Cumulative frequency is a running total.
- A histogram uses adjoining rectangles for grouped numerical intervals.
- A frequency polygon joins points plotted at class midpoints and frequencies.
- A frequency curve is a smooth representation of the distribution's overall shape.
- Symmetric distributions have broadly balanced sides; skewed distributions have a longer tail.
- A right tail indicates positive skew; a left tail indicates negative skew.
- Uniform distributions are broadly even; bimodal distributions have two peaks.
- For unequal histogram class widths, use frequency density when interpreting rectangle heights.
- A grouped-data mean based on midpoints is an estimate, not necessarily the exact mean.

## 21. Answer key and publication note

The separate answer key contains explanations for Practice Set A, worked calculations for Practice Set B, and the checked answers to all 15 multiple-choice questions.

**Open:** [Chapter 71 – Statistical Curves and Distributions: Separate Answer Key](../answer-keys/008-statistical-curves-and-distributions-answer-key.md)

**Study reminder:** Attempt both practice sets and the chapter-end test before opening the answer key.
