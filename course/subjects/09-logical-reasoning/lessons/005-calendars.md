# Chapter 81 – Calendars

**Course:** [RRB Station Master – Complete Study Course](../../../README.md)  
**Subject:** [Logical Reasoning](../README.md)  
**Lesson:** 005 of 009  
**Level:** Core CBT Subject  
**Status:** Full beginner-friendly lesson drafted; separate answer key and original diagrams included.

## What you will learn

By the end of this chapter, you should be able to:

- Recall the number of days in each month.
- Identify common years and leap years.
- Calculate the odd days in a year, month or group of years.
- Work out the weekday for a given date.
- Find the day before or after a given weekday.
- Count the days between two dates.
- Solve questions about repeated weekdays in a year and the 400-year calendar cycle.

## 1. What is a calendar?

A **calendar** is a system used to arrange days, weeks, months and years. It helps us know the date and the day of the week.

A calendar has three important parts:

- **Day:** one complete day, measured from one midnight to the next.
- **Week:** a group of seven days.
- **Year:** a period of 12 months in the ordinary Gregorian calendar.

The days of the week follow this fixed order:

Sunday → Monday → Tuesday → Wednesday → Thursday → Friday → Saturday → Sunday.

After Saturday, the sequence starts again from Sunday. This repeating cycle is the basic idea behind calendar questions.

![Calendar week cycle](../images/calendar-week-cycle.svg)

*Figure 1. The seven weekdays repeat in the same order.*

## 2. Know the days in each month

A normal year has 12 months. Most months have either 30 or 31 days. February is shorter.

| Month | Days in a common year | Days in a leap year |
|---|---:|---:|
| January | 31 | 31 |
| February | 28 | 29 |
| March | 31 | 31 |
| April | 30 | 30 |
| May | 31 | 31 |
| June | 30 | 30 |
| July | 31 | 31 |
| August | 31 | 31 |
| September | 30 | 30 |
| October | 31 | 31 |
| November | 30 | 30 |
| December | 31 | 31 |
| **Total** | **365** | **366** |

![Days in the months](../images/calendar-month-days.svg)

*Figure 2. February changes from 28 to 29 days in a leap year.*

### An easy way to remember the month lengths

You can use your knuckles:

1. Make a fist.
2. Count each raised knuckle and each dip as one month, starting with January.
3. A raised knuckle represents 31 days.
4. A dip represents 30 days, except February, which has 28 or 29 days.
5. After July, start again at the first knuckle for August.

January and August both land on raised knuckles and have 31 days.

## 3. Common years and leap years

A **common year** has 365 days.

A **leap year** has 366 days. Its extra day is 29 February.

Why is an extra day needed? The time taken by Earth to travel around the Sun is not exactly 365 days. The calendar uses an adjustment so that dates do not slowly move away from the seasons.

### The Gregorian leap-year rule

Use these steps:

- If a year is divisible by 400, it is a leap year.
- Otherwise, if it is divisible by 100, it is not a leap year.
- Otherwise, if it is divisible by 4, it is a leap year.
- If none of these conditions apply, it is a common year.

![Leap-year decision rule](../images/calendar-leap-year-rule.svg)

*Figure 3. Apply the century rule before accepting divisibility by four.*

Examples:

| Year | Check | Result |
|---:|---|---|
| 2024 | Divisible by 4, not by 100 | Leap year |
| 2025 | Not divisible by 4 | Common year |
| 1900 | Divisible by 100, not by 400 | Common year |
| 2000 | Divisible by 400 | Leap year |
| 2100 | Divisible by 100, not by 400 | Common year |
| 2400 | Divisible by 400 | Leap year |

**Important:** Do not say that every year divisible by four is a leap year. The century exception is often tested.

## 4. Understand odd days

An **odd day** is a day left over after making as many complete weeks as possible.

A complete week has seven days. If a period has 10 days:

10 = 7 + 3

That period contains one full week and **3 odd days**.

To find odd days, divide the total number of days by 7 and keep only the remainder.

![Meaning of odd days](../images/calendar-odd-days.svg)

*Figure 4. Odd days are the remainder after complete groups of seven days.*

Examples:

- 7 days = 1 week and 0 odd days.
- 8 days = 1 week and 1 odd day.
- 14 days = 2 weeks and 0 odd days.
- 17 days = 2 weeks and 3 odd days.
- 31 days = 4 weeks and 3 odd days.

Odd days are useful because the weekday moves forward by exactly one place for each odd day.

## 5. Odd days in a year

A common year has 365 days:

365 = 52 × 7 + 1

So a common year has **1 odd day**.

A leap year has 366 days:

366 = 52 × 7 + 2

So a leap year has **2 odd days**.

![Common and leap year odd days](../images/calendar-year-odd-days.svg)

*Figure 5. A common year moves the next year's starting weekday by one day; a leap year moves it by two.*

This gives a very useful rule:

- If a year starts on Monday and it is a common year, the next year starts on Tuesday.
- If a year starts on Monday and it is a leap year, the next year starts on Wednesday.

The extra leap day causes the two-day movement.

## 6. Odd days in months

The same method works for months. Divide the number of days in a month by 7 and keep the remainder.

| Month length | Calculation | Odd days |
|---:|---:|---:|
| 31 days | 31 ÷ 7 leaves 3 | 3 |
| 30 days | 30 ÷ 7 leaves 2 | 2 |
| 29 days | 29 ÷ 7 leaves 1 | 1 |
| 28 days | 28 ÷ 7 leaves 0 | 0 |

February has zero odd days in a common year and one odd day in a leap year.

![Month odd-days table](../images/calendar-month-odd-days.svg)

*Figure 6. Use the month length to find its odd-day remainder.*

When finding a date's weekday from the first day of the year, add the odd days in the **completed months before the date**, then add the number of days before the date within its month.

Do not add the full number of days in the current month. For a date on the 1st, the number of completed days in that month is zero.

## 7. Move forward or backward through weekdays

The weekday cycle repeats every seven days. Therefore, for a number of days, first find its remainder after division by 7.

Example: What day is 45 days after Wednesday?

45 ÷ 7 leaves a remainder of 3.

Move three places forward:

- Thursday: 1
- Friday: 2
- Saturday: 3

So the answer is **Saturday**.

For days before a given weekday, move backward by the remainder.

Example: What day was 18 days before Friday?

18 ÷ 7 leaves a remainder of 4.

Move four places backward:

- Thursday: 1
- Wednesday: 2
- Tuesday: 3
- Monday: 4

So the answer is **Monday**.

![Moving through weekday names](../images/calendar-weekday-movement.svg)

*Figure 7. Use the remainder to move forward or backward through the week.*

**Counting rule:** When a question says “after 10 days”, do not count the starting day as day one. Add 10 days. If it says “including today”, the counting rule is different, so read the wording carefully.

## 8. Find a weekday using a known date

A calendar calculation becomes easier when you start from a date whose weekday is known.

For this chapter, use this reference date:

**1 January 2000 was a Saturday.**

Use the weekday numbers below:

| Weekday | Number |
|---|---:|
| Sunday | 0 |
| Monday | 1 |
| Tuesday | 2 |
| Wednesday | 3 |
| Thursday | 4 |
| Friday | 5 |
| Saturday | 6 |

To find a target date:

1. Start at 1 January 2000, which was Saturday.
2. Count the complete years between the reference date and the target date.
3. Add one day for each common year and two days for each leap year when moving forward. Subtract them when moving backward.
4. Add the completed months in the target year.
5. Add the days before the target date in its month.
6. Divide the total movement by 7 and use the remainder to move through the weekday names.

If your target date is before 1 January 2000, count backward. If it is after that date, count forward.

![Reference date method](../images/calendar-reference-date.svg)

*Figure 8. A known reference date gives a fixed starting point for weekday calculations.*

### A shorter method when 1 January is already known

Once you know the weekday of 1 January in a year, you do not need to count all the earlier years again.

Add the odd days of the months that have already finished, then add **date − 1**.

For example, if 1 January is Monday, then 8 January is also Monday because seven days have passed. The date number itself is not the number of days to add; add one less than the date.

## 9. Use a month's odd days to find a date

Suppose 1 January 2024 was Monday. Find the weekday on 15 August 2024.

The completed months before August are January to July.

This is a leap year, so February has 29 days.

- January: 31 days → 3 odd days.
- February: 29 days → 1 odd day.
- March: 31 days → 3 odd days.
- April: 30 days → 2 odd days.
- May: 31 days → 3 odd days.
- June: 30 days → 2 odd days.
- July: 31 days → 3 odd days.

Total month odd days = 3 + 1 + 3 + 2 + 3 + 2 + 3 = 17.

The days before 15 August = 15 − 1 = 14.

Total movement = 17 + 14 = 31 days.

31 divided by 7 leaves 3 odd days. Move three days forward from Monday:

Tuesday → Wednesday → Thursday.

Therefore, **15 August 2024 was Thursday**.

![Find a date using month odd days](../images/calendar-date-calculation.svg)

*Figure 9. Add completed-month remainders and the days before the target date.*

## 10. Count the days between two dates

To find the number of days that have passed from one date to another, do not count the starting date again.

Example: How many days pass from 10 March to 25 March in the same year?

25 − 10 = **15 days**.

For dates in different months:

1. Count the remaining days in the starting month after the starting date.
2. Add the complete months in between.
3. Add the days in the ending month up to the ending date.
4. Check whether February has 28 or 29 days.

A useful check: From 28 February 2024 to 1 March 2024, two days pass: 29 February and then 1 March.

![Counting days between two dates](../images/calendar-date-interval.svg)

*Figure 10. Count forward from the starting date; include the ending date as the last elapsed day.*

### Elapsed days and inclusive counting

These two questions are different:

- **How many days pass from 10 March to 15 March?** Five days pass.
- **How many dates are included from 10 March through 15 March?** Six dates are included.

For elapsed time, subtract the starting date from the ending date. For inclusive counting, include both the starting and ending dates.

## 11. How many times can a weekday occur in a year?

A common year has 365 days:

365 = 52 weeks + 1 day.

So every weekday occurs at least 52 times. The weekday on 1 January occurs one extra time, making it 53 times.

For example, if a common year starts on Sunday, it has 53 Sundays.

A leap year has 366 days:

366 = 52 weeks + 2 days.

So the weekday on 1 January and the next weekday each occur 53 times.

For example, if a leap year starts on Monday, it has 53 Mondays and 53 Tuesdays.

![Weekday counts in common and leap years](../images/calendar-weekday-counts.svg)

*Figure 11. A common year has one extra weekday; a leap year has two.*

This rule is useful for questions asking how many Sundays, Mondays or other weekdays can appear in a particular year.

## 12. The 400-year calendar cycle

The Gregorian calendar follows a repeating pattern over 400 years.

In 400 years:

- There are 100 groups of four years.
- Normally, each group contributes one leap year.
- Three century years (100, 200 and 300 within the cycle) are not leap years.
- The 400th year is a leap year.

So the total number of leap years is:

100 − 3 = **97 leap years**.

Total days in 400 years:

400 × 365 + 97 = 146,097 days.

146,097 ÷ 7 = 20,871 complete weeks, with **0 odd days**.

![The 400-year Gregorian cycle](../images/calendar-400-year-cycle.svg)

*Figure 12. The 400-year cycle contains 97 leap years and ends on the same weekday pattern.*

Because there are zero odd days in 400 years, the Gregorian calendar's weekday pattern repeats after a complete 400-year cycle.

Do not apply this rule to a calendar system that uses different leap-year rules.

## 13. Twenty fully worked examples

### Example 1 – Weeks and odd days in a common year

**Question:** How many complete weeks and odd days are in 365 days?

**Solution:**

365 = 52 × 7 + 1.

There are 52 complete weeks and 1 day left over.

**Answer: 52 weeks and 1 odd day.**

### Example 2 – Weeks and odd days in a leap year

**Question:** How many complete weeks and odd days are in 366 days?

**Solution:**

366 = 52 × 7 + 2.

There are 52 complete weeks and 2 days left over.

**Answer: 52 weeks and 2 odd days.**

### Example 3 – Check whether 2024 is a leap year

**Question:** Is 2024 a leap year?

**Solution:**

2024 is divisible by 4. It is not a century year, so it follows the ordinary divisible-by-four rule.

**Answer: Yes, 2024 is a leap year.**

### Example 4 – Check a century year

**Question:** Are 1900 and 2000 leap years?

**Solution:**

- 1900 is divisible by 100 but not by 400. It is a common year.
- 2000 is divisible by 400. It is a leap year.

**Answer: 1900 is not a leap year; 2000 is a leap year.**

### Example 5 – Find odd days in a 31-day month

**Question:** How many odd days are in a month of 31 days?

**Solution:**

31 = 28 + 3.

Four complete weeks contain 28 days. Three days remain.

**Answer: 3 odd days.**

### Example 6 – Find odd days in February

**Question:** How many odd days does February have in a common year and in a leap year?

**Solution:**

- Common-year February: 28 = 4 × 7, so 0 odd days.
- Leap-year February: 29 = 4 × 7 + 1, so 1 odd day.

**Answer: 0 in a common year and 1 in a leap year.**

### Example 7 – Move forward by 45 days

**Question:** What day is 45 days after Wednesday?

**Solution:**

45 ÷ 7 leaves 3.

Move three days forward from Wednesday: Thursday, Friday, Saturday.

**Answer: Saturday.**

### Example 8 – Move backward by 18 days

**Question:** What day was 18 days before Friday?

**Solution:**

18 ÷ 7 leaves 4.

Move four days backward from Friday: Thursday, Wednesday, Tuesday, Monday.

**Answer: Monday.**

### Example 9 – First day of 2024

**Question:** What day was 1 January 2024?

**Solution:**

The reference date is 1 January 2000, a Saturday. From the start of 2000 to the start of 2024 there are 24 complete years. Those years contain six leap years (2000, 2004, 2008, 2012, 2016 and 2020).

Total days = 24 × 365 + 6 = 8,766.

8,766 ÷ 7 leaves 2.

Move two days forward from Saturday: Sunday, Monday.

**Answer: Monday.**

### Example 10 – First day after a leap year

**Question:** If 1 January 2024 was Monday, what day was 1 January 2025?

**Solution:**

2024 is a leap year, so it has 2 odd days. Move two days forward from Monday: Tuesday, Wednesday.

**Answer: Wednesday.**

### Example 11 – First day of 1900

**Question:** What day was 1 January 1900?

**Solution:**

From 1 January 1900 to 1 January 2000 there are 100 years. The period contains 24 leap years because 1900 itself is not a leap year.

Total days = 100 × 365 + 24 = 36,524.

36,524 ÷ 7 leaves 5.

The reference date, 1 January 2000, was Saturday. Move five days backward: Friday, Thursday, Wednesday, Tuesday, Monday.

**Answer: Monday.**

### Example 12 – Independence Day of India

**Question:** What day of the week was 15 August 1947?

**Solution:**

Use 1 January 2000 as the reference date (Saturday).

From 1 January 1947 to 1 January 2000 there are 53 years and 13 leap days:

53 × 365 + 13 = 19,358 days.

From 1 January 1947 to 15 August 1947 there are 226 days.

So the number of days from 15 August 1947 to 1 January 2000 is:

19,358 − 226 = 19,132 days.

19,132 ÷ 7 leaves 1.

Move one day backward from Saturday.

**Answer: Friday.**

### Example 13 – Republic Day of India

**Question:** What day of the week was 26 January 1950?

**Solution:**

From 1 January 1950 to 1 January 2000 there are 50 years and 12 leap days:

50 × 365 + 12 = 18,262 days.

26 January is 25 days after 1 January. Therefore, the gap from 26 January 1950 to 1 January 2000 is:

18,262 − 25 = 18,237 days.

18,237 ÷ 7 leaves 2.

Move two days backward from Saturday: Friday, Thursday.

**Answer: Thursday.**

### Example 14 – Weekday on leap day

**Question:** What day was 29 February 2024?

**Solution:**

1 January 2024 was Monday. January has 31 days, giving 3 odd days. The 28 days before 29 February contain 4 complete weeks.

Move three days forward from Monday: Tuesday, Wednesday, Thursday.

**Answer: Thursday.**

### Example 15 – A date in August 2024

**Question:** What day was 15 August 2024?

**Solution:**

1 January 2024 was Monday. The odd days in January through July total 17. Add the 14 days before 15 August:

17 + 14 = 31 days.

31 ÷ 7 leaves 3. Move three days forward from Monday.

**Answer: Thursday.**

### Example 16 – Count across leap February

**Question:** How many days pass from 28 February 2024 to 1 March 2024?

**Solution:**

2024 is a leap year, so February has 29 days.

The dates after 28 February up to 1 March are 29 February and 1 March.

**Answer: 2 days.**

### Example 17 – Count within one month

**Question:** How many days pass from 10 March 2025 to 25 March 2025?

**Solution:**

Both dates are in March. Subtract the starting date from the ending date:

25 − 10 = 15.

**Answer: 15 days.**

### Example 18 – Number of Sundays in a common year

**Question:** A common year starts on Sunday. How many Sundays does it have?

**Solution:**

A common year has 52 complete weeks and 1 odd day. Each weekday occurs 52 times, and the first weekday occurs one additional time.

Since the year begins on Sunday, Sunday occurs 53 times.

**Answer: 53 Sundays.**

### Example 19 – Odd days in four ordinary years

**Question:** Find the odd days in a four-year group containing three common years and one leap year.

**Solution:**

Three common years contribute 3 × 1 = 3 odd days. One leap year contributes 2 odd days.

Total = 3 + 2 = 5.

**Answer: 5 odd days.**

### Example 20 – Odd days in 400 years

**Question:** How many odd days are there in 400 Gregorian years?

**Solution:**

There are 97 leap years in 400 years.

Total days = 400 × 365 + 97 = 146,097.

146,097 is exactly 20,871 weeks.

**Answer: 0 odd days.**

## 14. Common mistakes to avoid

1. **Calling every year divisible by four a leap year:** Check the century rule.
2. **Forgetting February:** It has 28 days in a common year and 29 in a leap year.
3. **Counting the starting date twice:** For elapsed days, do not count the starting date as a full day passed.
4. **Adding seven days as a new weekday:** Seven days later is the same weekday.
5. **Using the wrong direction:** For dates before the reference date, move backward.
6. **Adding the target date instead of date minus one:** The 1st day of a month has zero completed days before it.
7. **Ignoring leap February:** Check the year before counting dates in February.
8. **Confusing elapsed and inclusive counting:** “From the 10th through the 15th” includes six dates, but only five days pass.
9. **Treating a year as exactly 52 weeks:** A common year has 1 extra day and a leap year has 2.
10. **Applying Gregorian rules to every calendar:** Use the rules stated in the question.

![Calendar solving checklist](../images/calendar-solving-checklist.svg)

*Figure 13. A short checklist helps prevent common calendar mistakes.*

## 15. Chapter summary

- A week contains seven days.
- A common year has 365 days; a leap year has 366.
- February has 28 days in a common year and 29 in a leap year.
- A Gregorian leap year is divisible by 400, or divisible by 4 but not by 100.
- Odd days are the remainder after dividing days by 7.
- A common year has 1 odd day; a leap year has 2.
- A 31-day month has 3 odd days; a 30-day month has 2.
- February has 0 odd days in a common year and 1 in a leap year.
- Use the remainder to move forward or backward through weekdays.
- The date 1 January 2000 was Saturday and can be used as a reference.
- For a date in a known year, add completed-month odd days and date minus one.
- A common year has one weekday 53 times; a leap year has two consecutive weekdays 53 times.
- The Gregorian calendar has 97 leap years and zero odd days in a 400-year cycle.

## Practice Set A – Calendar foundations

Answer each question. Show the rule or calculation.

1. Is 2024 a leap year?
2. Is 1900 a leap year?
3. How many odd days are in a common year?
4. How many odd days are in a leap year?
5. What day was 1 January 2024?
6. What day was 15 August 1947?
7. What day was 26 January 1950?
8. What day was 1 January 2025?
9. What day is 60 days after Friday?
10. How many days pass from 10 March 2025 to 25 March 2025?

## Practice Set B – Mixed calendar reasoning

1. Is 2000 a leap year?
2. Is 2100 a leap year?
3. What day was 1 January 1900?
4. What day was 29 February 2024?
5. What day was 15 August 2024?
6. What day is 100 days after Tuesday?
7. What day was 1 January 2026?
8. What day was 31 December 2024?
9. How many odd days are in January and February together in a leap year?
10. How many days pass from 28 February 2024 to 1 March 2024?

## Chapter-end test – Multiple-choice questions

Choose one correct answer for each question.

1. How many days are in a common year?
   - A. 364
   - B. 365
   - C. 366
   - D. 367

2. Which statement correctly describes a Gregorian leap year?
   - A. Every year divisible by 4, without exception
   - B. Every year divisible by 100
   - C. A year divisible by 400, or divisible by 4 but not by 100
   - D. Every year ending in zero

3. Which of these is not a leap year?
   - A. 1996
   - B. 2000
   - C. 2024
   - D. 1900

4. Which of these is a leap year?
   - A. 1700
   - B. 1800
   - C. 2000
   - D. 2100

5. How many days are in February of a leap year?
   - A. 27
   - B. 28
   - C. 29
   - D. 30

6. How many odd days are in a 31-day month?
   - A. 1
   - B. 2
   - C. 3
   - D. 4

7. What day was 1 January 2024?
   - A. Sunday
   - B. Monday
   - C. Tuesday
   - D. Wednesday

8. What day is 10 days after Wednesday?
   - A. Thursday
   - B. Friday
   - C. Saturday
   - D. Sunday

9. How many odd days are there in 400 Gregorian years?
   - A. 0
   - B. 1
   - C. 2
   - D. 5

10. What day was 26 January 1950?
    - A. Tuesday
    - B. Wednesday
    - C. Thursday
    - D. Friday

11. How many odd days are in a common year?
    - A. 0
    - B. 1
    - C. 2
    - D. 3

12. How many odd days are in a 30-day month?
    - A. 1
    - B. 2
    - C. 3
    - D. 4

13. What day comes one day before Sunday?
    - A. Thursday
    - B. Friday
    - C. Saturday
    - D. Monday

14. How many days does a leap year contain?
    - A. 364
    - B. 365
    - C. 366
    - D. 367

15. What day was 1 January 2025?
    - A. Monday
    - B. Tuesday
    - C. Wednesday
    - D. Thursday

**Study reminder:** First check the year and month lengths. Then count odd days carefully and move through the seven-day cycle.
