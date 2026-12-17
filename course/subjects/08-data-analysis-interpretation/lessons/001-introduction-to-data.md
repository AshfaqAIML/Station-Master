# Chapter 64 – Introduction to Data

**Subject:** Data Analysis and Interpretation  
**Lesson:** 001 of 013  
**Level:** Beginner to RRB Station Master CBT  
**Next lesson:** [Lesson 002 – Reading Text-Based Data](002-reading-text-based-data.md)  
**Separate answer key:** [Chapter 64 – Introduction to Data](../answer-keys/001-introduction-to-data-answer-key.md)  
**Illustrated PDF:** [Read or print this chapter](001-introduction-to-data.pdf)

## What you will learn

A railway station may record train arrivals, delays, passenger counts and platform numbers. A school records attendance. A shop records sales. These recorded facts are called **data**. Data becomes useful when we organise it, examine it and use it to answer a clear question.

This lesson introduces the basic language of data analysis before you study text, tables, charts, graphs and multi-source interpretation in the following lessons.

After studying this chapter, you should be able to:

- explain data, information, observations, variables and values;
- identify records, datasets and fields;
- distinguish raw data from organised information;
- recognise categorical and numerical data;
- distinguish discrete values from continuous measurements;
- understand populations, samples and data sources;
- recognise common data-quality problems;
- identify missing values, zero values, duplicates and inconsistent labels;
- check units, dates, groups and context before comparing figures;
- describe the basic data-analysis process;
- avoid unsupported conclusions when information is incomplete.

## Syllabus alignment

RRB Station Master CEN 08/2026, Para 15.1, includes **Data Analysis and Interpretation (30 marks)** under the 60-mark Basic Science, Mathematical and Analytical Capability section. It describes multi-source analysis and inference from text, tabular data and graphical representations. Examples named include charts, graphs, scatter plots, pie charts, statistical curves or distributions, Venn diagrams, data sufficiency and data arrangement.

The notification says its topic list is illustrative and not necessarily exhaustive. This chapter teaches foundation vocabulary and preparation skills for those topics. **“Introduction to Data” is a foundation lesson in this course, not a separately named heading in the notification.**

Official reference: [CEN 08/2026 – Station Master, Para 15.1, printed page 20](https://rrb.indianrailways.gov.in/-/image/1793016771817CEN_08_2026_StationMaster.pdf/examsDocuments).

## 1. Important words

| Word | Easy meaning |
|---|---|
| Data | Recorded facts, numbers, words or observations |
| Datum | One single item of data |
| Dataset | A collection of related data |
| Observation | One recorded case, event or item |
| Variable | A feature that can have different values |
| Value | The recorded result for a variable |
| Record | All values recorded for one case or item |
| Field | One type of information stored in a record |
| Information | Data organised or interpreted to answer a question |
| Population | The complete group that we want to study |
| Sample | A smaller part selected from a population |
| Source | The place or method from which data is obtained |
| Frequency | The number of times a value or category appears |
| Category | A group or label used to classify data |
| Unit | A standard used to measure a quantity, such as minutes or kilometres |
| Raw data | Data in the form in which it was first collected |
| Processed data | Data that has been checked, organised, calculated or summarised |
| Missing value | A value that was not recorded or is unavailable |
| Duplicate | A record or entry repeated when it should appear only once |
| Inference | A conclusion drawn from available evidence |
| Bias | A systematic influence that makes data or a sample unbalanced |

## 2. What is data?

**Data** means recorded facts, observations, numbers, measurements, labels or statements.

Consider these entries:

12, 15, 10, 13

They are four numbers. By themselves, they do not tell us what was measured. They could be minutes, kilometres, passengers in a small group or something else.

Now add a description:

> The numbers show the delay, in minutes, of four train services.

The values now have meaning. We know the subject, variable and unit.

Data can be:

- a number, such as 25;
- a measurement, such as 4.5 km;
- a label, such as Platform 2;
- a date, such as 17 December 2026;
- a written response, such as “service delayed”;
- a count, such as 120 passengers.

![Examples of different kinds of data](../images/data-examples.svg)

### Is data always numerical?

No. Data may be numerical or non-numerical.

| Train ID | Platform | Delay (minutes) | Status |
|---|---|---:|---|
| T101 | Platform 1 | 0 | On time |
| T102 | Platform 3 | 8 | Delayed |
| T103 | Platform 2 | 4 | Delayed |

The train ID, platform and status are labels. Delay is a numerical measurement. All of them are data.

## 3. Data, information and knowledge

These terms are related but are not identical.

**Data** is the recorded material. It may not be organised or explained.

**Information** is data arranged or processed so that it answers a question.

**Knowledge** is the understanding developed by using information, experience and reasoning.

Example:

- Data: 0, 5, 10, 5.
- Information: Four services had delays of 0, 5, 10 and 5 minutes. Their average delay was 5 minutes.
- Knowledge: In this small group, the average delay was 5 minutes. More information is needed before deciding whether this is typical of all services.

![From raw data to useful information](../images/data-information-process.svg)

A calculation can turn data into useful information, but it does not automatically prove why something happened.

## 4. Datasets, observations, records and variables

A **dataset** is a collection of related data.

Suppose a station records details of four train services:

| Train service | Arrival delay (minutes) | Platform |
|---|---:|---|
| T101 | 4 | 2 |
| T102 | 0 | 1 |
| T103 | 7 | 3 |
| T104 | 4 | 2 |

In this dataset:

- There are **four observations**: T101, T102, T103 and T104.
- Each train service is one **record**.
- There are **three variables**: train service, arrival delay and platform.
- The value for T103's arrival delay is **7 minutes**.
- There are 4 records and 3 fields, giving 12 recorded cells if every field is filled.

![Rows, columns, records and variables](../images/dataset-rows-columns.svg)

### Rows and columns

In a simple table:

- A **row** normally represents one observation or record.
- A **column** normally represents one variable or field.
- A **cell** contains one value for a particular record and variable.
- A **heading** tells us what the column contains.

Imagine a table contains the value 25 but no heading. We cannot know whether it means 25 minutes, 25 passengers, 25 kilometres or something else.

A good dataset should identify its variables clearly. Units should be shown whenever a measurement is recorded.

## 5. Types of data

One important distinction is between **categorical data** and **numerical data**.

### Categorical data

Categorical data places observations into groups or labels.

Examples:

- train status: on time, delayed or cancelled;
- payment method: cash, card or online;
- platform: 1, 2, 3 or 4;
- passenger type: adult, child or senior.

A category may be written using words or numbers. A platform number is usually a label, not a measured quantity. Platform 4 is not twice Platform 2.

### Numerical data

Numerical data represents counts or measurements.

Examples:

- number of passengers: 240;
- delay: 8 minutes;
- distance: 12.5 km;
- temperature: 28 °C.

Numerical values can be used in calculations when their meaning and units are clear.

![Categorical and numerical data compared](../images/categorical-numerical-data.svg)

### Discrete data

**Discrete data** consists of separate countable values. It commonly comes from counting.

Examples: number of trains, passengers, platforms or complaints.

A passenger count is normally a whole number. We do not normally record 12.4 passengers.

### Continuous data

**Continuous data** is measured and can take any value within a range, depending on the precision of the measuring instrument.

Examples include distance, time, temperature and weight. A journey time may be 4.7 minutes, not only 4 or 5 minutes.

A continuous measurement may be rounded when it is recorded. For example, a measured time of 4.7 minutes may be written as 5 minutes.

![Discrete counts and continuous measurements](../images/discrete-continuous-data.svg)

| Data type | Meaning | Example |
|---|---|---|
| Categorical | Group or label | Train status |
| Numerical | Count or measurement | Delay in minutes |
| Discrete | Countable separate values | Number of passengers |
| Continuous | Measured values within a range | Journey time |

## 6. Population and sample

A **population** is the complete group that we want to study. A **sample** is a smaller group selected from the population.

A railway administration wants to study the arrival delays of all 1,200 train services recorded during a month. It selects 60 services for detailed checking.

- Population: all 1,200 train services.
- Sample: 60 selected train services.

A sample can save time and effort, but it should represent the population fairly.

![Population and sample relationship](../images/population-and-sample.svg)

### Representative samples

A **representative sample** reflects important features of the population.

Suppose a station operates services during morning, afternoon, evening and night shifts. A sample taken only from morning services may not represent the entire day.

A better method would select services from different shifts or use a fair selection method across all services.

### Sampling bias

**Sampling bias** occurs when the method of choosing a sample gives some members of a population an unfairly high or low chance of being selected.

Example: A survey about passenger satisfaction is conducted only among passengers who voluntarily visit a feedback desk. Their views may differ from passengers who do not visit the desk.

A larger sample can reduce some kinds of uncertainty, but a biased sample can still give a misleading result.

## 7. Sources of data

A **data source** is the place or method from which data is obtained.

### Primary data

**Primary data** is collected directly by the person or organisation carrying out the study for its own purpose.

Examples include counting passengers, interviewing passengers, measuring service delays, conducting a survey or observing platform occupancy.

### Secondary data

**Secondary data** has already been collected by someone else or for another purpose and is then used in a new study.

Examples include a published railway report, an official annual report, a government statistical publication, an existing research article or a previously prepared dataset.

![Primary and secondary data sources](../images/primary-secondary-sources.svg)

Primary data can be designed for a particular study, but collecting it may take time and money. Secondary data may be easier to obtain, but we should check who collected it, when, why and how it was measured.

## 8. Raw data and organised data

**Raw data** is data in the form in which it was first collected. It may be unsorted, repeated, incomplete or difficult to read.

Suppose the recorded delays are:

7, 0, 4, 4, 10, 0

Organised in increasing order:

0, 0, 4, 4, 7, 10

We can also count how often each value occurs:

| Delay (minutes) | Frequency |
|---:|---:|
| 0 | 2 |
| 4 | 2 |
| 7 | 1 |
| 10 | 1 |
| **Total records** | **6** |

The **frequency** of a value is the number of times it appears.

![Raw entries organised into a frequency table](../images/raw-to-organised-data.svg)

Organising raw data helps us identify common values and compare groups. The next lessons show how to read and organise information in text, tables and graphs.

## 9. Data quality: can we trust the data?

Data analysis is useful only when the data is suitable for the question. Before making a conclusion, check its quality.

### Accuracy

**Accuracy** means how close a recorded value is to the correct or accepted value.

Example: If a distance is 10 km, recording it as 10 km is more accurate than recording it as 100 km.

### Completeness

**Completeness** means that the required information is present.

A record with no arrival time may be incomplete when the study is about arrival delays.

### Consistency

**Consistency** means that the same rules, names, formats and units are used throughout the dataset.

Writing the same status as “Delayed”, “delay” and “Late” can cause difficulty when counting categories. The labels may need to be checked and standardised.

### Validity

**Validity** means that the value follows the allowed rules and makes sense for the variable.

A passenger count of −12 is usually invalid because a count cannot be negative.

### Timeliness

**Timeliness** means that data is recent enough for the purpose. Last year's passenger count may not describe the current month accurately.

### Relevance

**Relevance** means that the data helps answer the question being studied. The colour of a train may not be relevant when the question is about average arrival delay.

![Six checks for data quality](../images/data-quality-checklist.svg)

### Missing value is not the same as zero

- **Zero** is a recorded value that means none or no measured amount.
- **Missing value** means that the value was not recorded, is unknown or is unavailable.

| Train | Number of complaints |
|---|---:|
| T101 | 0 |
| T102 | 3 |
| T103 | Not recorded |

T101 has zero complaints in the record. T103 has no recorded complaint value. Do not silently replace “Not recorded” with zero.

### Duplicate records

A **duplicate** is an entry that appears more than once when it should appear only once.

If the same train service appears twice in a list of unique services, the total count may be too high. Before deleting a repeated record, check whether it is truly a duplicate. Two services may have similar details but still be different services.

## 10. Context, units and time periods

A number should not be interpreted alone. Always identify its context.

Before comparing values, ask:

1. What is being measured or counted?
2. Which group or location does it describe?
3. What unit is used?
4. What time period does it cover?
5. Is it a total, average, percentage or single observation?
6. Are both values based on the same definition?

### Units must match

Suppose one report gives a distance as 2 km and another gives it as 1,500 m.

\[
2\text{ km}=2,000\text{ m}
\]

So 2 km is greater than 1,500 m. Convert values to the same unit before comparing or combining them.

### Time periods must match

One station report gives 300 passengers for one hour. Another gives 500 passengers for a full day. These values cannot be compared directly as if they cover the same length of time.

![Check data context before comparing values](../images/data-context-check.svg)

“On-time arrival” may also be defined using a particular permitted delay. A report using a different definition may not be directly comparable. Identify differences before combining values.

## 11. Data analysis: the basic process

**Data analysis** is the process of examining data to answer a question or understand a situation.

A simple process is:

1. **Ask a question:** Decide what you want to find out.
2. **Identify the data:** Decide which values, records or sources are needed.
3. **Collect or obtain data:** Use a suitable source.
4. **Check data quality:** Look for missing, invalid, repeated or inconsistent entries.
5. **Organise data:** Arrange it in a useful form, such as a list or table.
6. **Analyse data:** Count, compare, calculate or look for patterns.
7. **Interpret results:** Explain what the results mean in the given context.
8. **Check the conclusion:** Make sure the evidence supports the statement.
9. **Communicate clearly:** Present the result with its units, period and limits.

### A simple railway example

Question: What was the average arrival delay of the four services in this small dataset?

| Train | Delay (minutes) |
|---|---:|
| T101 | 4 |
| T102 | 0 |
| T103 | 8 |
| T104 | 4 |

Total delay:

\[
4+0+8+4=16\text{ minutes}
\]

Number of services: 4.

Average delay:

\[
\frac{16}{4}=\boxed{4\text{ minutes}}
\]

A careful conclusion is:

> The average recorded arrival delay for these four services was 4 minutes.

An unsafe conclusion would be:

> All trains at this station are delayed by 4 minutes.

The data covers only four services. It does not prove that every service has the same delay or that this average represents all services.

## 12. Data, evidence and inference

An **inference** is a conclusion drawn from the available evidence. A good inference must be supported by the data. It should not add facts that were never recorded.

| Day | Number of passengers |
|---|---:|
| Monday | 900 |
| Tuesday | 1,000 |
| Wednesday | 1,100 |

Supported statement:

> The recorded passenger count increased on each of these three days.

Unsupported statement:

> Passenger counts will continue to increase every day next week.

The table contains only three days. It does not provide enough evidence to predict the whole of next week with certainty.

### Correlation does not prove causation

If two values change together, they may be related. However, this alone does not prove that one caused the other.

For example, passenger numbers and the number of trains may both increase during a holiday period. This does not by itself prove that adding trains caused all of the increase in passengers. Other factors may also be involved.

Learn to distinguish what the data directly shows, what can reasonably be inferred and what would require additional evidence.

## 13. Combining information from more than one source

The official syllabus describes multi-source data analysis. A question may require information from more than one form or source.

For example:

- a paragraph may state the number of services operated;
- a table may show the number of delayed services;
- a chart may show the distribution across different time periods.

To answer correctly:

1. Identify which source contains each required value.
2. Check that the values refer to the same place, group and time period.
3. Check the unit and definition.
4. Combine only the values that can validly be compared.
5. State the conclusion supported by the combined evidence.

This lesson introduces the habit of checking sources. Detailed text interpretation and multi-source questions are taught later in Lessons 002 and 012.

## 14. Common mistakes to avoid

- **Data always means numbers:** Data can be numbers, labels, words, dates, measurements or observations.
- **A row and a column mean the same thing:** A row normally represents a record; a column represents a variable.
- **Platform 4 is twice Platform 2:** Platform numbers are labels, not measurable quantities.
- **Every numerical variable is continuous:** Counts are usually discrete; measurements such as time can be continuous.
- **A sample is always representative:** A sample can be biased if its selection method is unfair or incomplete.
- **Missing values mean zero:** Missing means unknown or unrecorded; zero is an actual recorded value.
- **Two repeated rows must always be deleted:** Check whether they refer to the same event.
- **A larger number is always better:** Meaning depends on the variable. A larger delay may be undesirable.
- **Two figures can be compared because they are both numbers:** Check units, time periods, groups and definitions first.
- **A result proves its cause:** A pattern or association does not by itself prove cause and effect.
- **A small dataset describes an entire population:** Check the number of observations and how the sample was selected.
- **An average describes every individual value:** An average is a summary; individual values may be higher or lower.

## 15. Quick revision table

| Topic | Remember |
|---|---|
| Data | Recorded facts, values or observations |
| Dataset | A collection of related data |
| Observation | One recorded case |
| Variable | A feature that can take different values |
| Record | Values describing one case |
| Field | One variable in a record |
| Information | Organised or interpreted data |
| Categorical data | Labels or groups |
| Numerical data | Counts or measurements |
| Discrete data | Separate countable values |
| Continuous data | Measured values within a range |
| Population | The entire group of interest |
| Sample | A selected part of the population |
| Primary data | Collected directly for the study |
| Secondary data | Previously collected data used again |
| Raw data | Data as initially collected |
| Frequency | Number of appearances |
| Missing value | Unknown or unavailable value |
| Duplicate | Repeated entry that should appear once |
| Inference | A conclusion drawn from evidence |
| Bias | A systematic imbalance in the data or selection |

## 16. Worked examples

Each example shows the reasoning as well as the answer.

### Example 1 – Identify a dataset

A station records delays of 2, 0, 5 and 3 minutes for four services. What is the dataset?

The four recorded delay values form a dataset:

\[
\boxed{2,\ 0,\ 5,\ 3\text{ minutes}}
\]

There are four observations, and the variable is arrival delay.

### Example 2 – Count records and variables

A table contains four train-service rows and three columns: Train ID, delay and platform. How many records and variables does it contain?

Each row is one record (4 records). Each column is one variable (3 variables).

\[
\boxed{4\text{ records and }3\text{ variables}}
\]

There are 4 × 3 = 12 cells if all fields are filled.

### Example 3 – Identify a value

For train T103, the recorded delay is 7 minutes. Identify the variable and its value.

- Variable: arrival delay.
- Value: 7 minutes.

The train ID identifies the record. The number 7 is the value recorded for the delay variable.

### Example 4 – Classify categorical data

A dataset records train status as “On time”, “Delayed” and “Cancelled”. What type of data is this?

These are labels or groups, not numerical measurements.

**Answer: Categorical data.**

### Example 5 – Classify numerical data

A dataset records the number of passengers boarding each service. What type of data is this?

Passenger numbers are counts represented by numbers.

**Answer: Numerical, discrete data.**

### Example 6 – Distinguish discrete and continuous data

A report records the number of passengers as 250 and the journey time as 4.6 hours. Classify both.

- Passenger count: discrete, because passengers are counted in separate whole units.
- Journey time: continuous, because time is measured and can take fractional values.

### Example 7 – Identify the population and sample

A study examines 800 services operated in one month. It selects 40 services for detailed checking.

- Population = 800 services.
- Sample = 40 selected services.

\[
\frac{40}{800}\times100=\boxed{5\%}
\]

The sample is 5% of the population.

### Example 8 – Identify a primary data source

A researcher counts the number of passengers entering a station on a particular day. Is this primary or secondary data?

The researcher is collecting the observations directly for the study.

**Answer: Primary data.**

### Example 9 – Identify a secondary data source

A student uses an already published annual railway report to compare passenger numbers. Is this primary or secondary data?

The report was collected and published earlier, and the student is using it for a new purpose.

**Answer: Secondary data.**

### Example 10 – Find the frequency

The recorded delays are 0, 5, 0, 3, 5, 0. How many times does a delay of 0 minutes appear?

The value 0 appears three times.

\[
\boxed{\text{Frequency of 0}=3}
\]

### Example 11 – Organise raw data

Organise 7, 0, 4, 4, 10, 0 in increasing order.

\[
\boxed{0,\ 0,\ 4,\ 4,\ 7,\ 10}
\]

This is sorted data and can now be used to prepare a frequency table.

### Example 12 – Calculate a simple average

Four services have delays of 4, 0, 8 and 4 minutes. Find the average delay.

\[
\text{Total}=4+0+8+4=16
\]

\[
\text{Average}=\frac{16}{4}
=\boxed{4\text{ minutes}}
\]

This average describes these four observations only.

### Example 13 – Compare values in the same unit

One report gives a distance of 2 km. Another gives 1,500 m. Which distance is greater?

\[
2\text{ km}=2,000\text{ m}
\]

Compare 2,000 m and 1,500 m.

\[
\boxed{2\text{ km is greater by }500\text{ m}}
\]

### Example 14 – Distinguish zero from missing information

A complaint table shows 0 for one station and “Not recorded” for another. Can both be treated as zero?

No. Zero means the record reports no complaints. “Not recorded” means the value is unavailable.

**Answer:** Keep the two situations separate.

### Example 15 – Identify a duplicate

A list of unique train IDs contains T101, T102, T103, T102 and T104. Which ID appears more than once?

T102 appears twice. If the list is intended to contain one record per train service and both entries refer to the same service, one is a duplicate. Check the record details before removing it.

### Example 16 – Check category consistency

A dataset contains these status labels: “Delayed”, “Late”, “On time”, “Delayed”. What should be checked before counting each category?

Check whether “Late” and “Delayed” have the same intended meaning. If they do, apply one consistent label. Do not combine categories automatically if their definitions are different.

### Example 17 – Check time periods

Station A records 300 passengers in one hour. Station B records 500 passengers in a full day. Which station has more passengers per hour?

The information is not sufficient to compare hourly rates because Station B's value covers a full day and no hourly breakdown is supplied.

**Answer:** We cannot determine which station has more passengers per hour from these figures alone.

### Example 18 – Find a percentage from a count

A sample contains 40 services, of which 36 arrived on time. What percentage of the sample arrived on time?

\[
\frac{36}{40}\times100=\boxed{90\%}
\]

The result applies to this sample.

### Example 19 – Recognise sampling bias

A survey asks only passengers who visit a complaint desk whether they are satisfied. Is this a fair sample of all passengers?

Not necessarily. Passengers visiting a complaint desk may have different experiences from other passengers.

**Answer:** The method may create sampling bias.

### Example 20 – Draw a supported conclusion

A table shows passenger counts of 900 on Monday, 1,000 on Tuesday and 1,100 on Wednesday. What can we safely conclude?

The recorded count increased each day across these three days. We cannot conclude from these three values alone that the count will continue rising on Thursday or throughout the next month.

## 17. Practice set A – Basic understanding

Answer in your own words. Do not open the answer key until you have attempted all questions.

1. What is data?
2. What is a dataset?
3. What is the difference between an observation and a variable?
4. In a table, what does a row normally represent?
5. What is categorical data? Give one example.
6. What is numerical data? Give one example.
7. What is the difference between discrete and continuous data?
8. Define population and sample.
9. What is the difference between primary and secondary data?
10. Why is a missing value different from zero?

## 18. Practice set B – Apply the ideas

Show your steps where a calculation is needed.

1. A list contains 5, 3, 5, 0, 2, 5. How many observations are present?
2. In the same list, what is the frequency of the value 5?
3. A dataset has 7 records and 4 variables. How many cells are there if every variable is recorded for every record?
4. A study includes 500 services and checks 25 of them. What percentage of the population is in the sample?
5. A distance is recorded as 3 km. Convert it into metres.
6. Four delays are 2, 4, 6 and 8 minutes. Find their average.
7. Out of 80 services, 60 are recorded as on time. What percentage is on time?
8. A report shows 0 complaints for one location and no entry for another. Which location has a missing value?
9. A researcher directly interviews 100 passengers. Is the resulting data primary or secondary?
10. A survey asks only passengers waiting at one platform about the whole station. State one possible problem with the sample.

## Chapter-end test

Choose the one best answer for each question. Each question has one correct option.

1. Data is best described as:
   - A. only large numbers
   - B. recorded facts, values or observations
   - C. only information shown in a graph
   - D. a final conclusion

2. A collection of related data is called:
   - A. dataset
   - B. variable
   - C. sample only
   - D. inference

3. In a simple data table, a row normally represents:
   - A. a variable
   - B. a unit
   - C. a record or observation
   - D. a title

4. Which of the following is categorical data?
   - A. Journey time in minutes
   - B. Distance in kilometres
   - C. Number of passengers
   - D. Train status: delayed or on time

5. Which of the following is normally discrete data?
   - A. Temperature
   - B. Number of passengers
   - C. Journey duration
   - D. Distance travelled

6. Which of the following is normally continuous data?
   - A. Number of trains
   - B. Number of platforms
   - C. Time taken for a journey
   - D. Number of complaints

7. The complete group that a study wants to examine is the:
   - A. sample
   - B. population
   - C. frequency
   - D. variable

8. A smaller group selected from a population is called:
   - A. sample
   - B. field
   - C. source
   - D. category

9. A researcher directly counts passengers for a new study. This is:
   - A. secondary data
   - B. a duplicate record
   - C. primary data
   - D. missing data

10. A value that was not recorded is:
    - A. always zero
    - B. a missing value
    - C. a frequency
    - D. a population

11. The number of times a value appears is its:
    - A. unit
    - B. variable
    - C. frequency
    - D. sample

12. Which action helps check whether two values can be compared fairly?
    - A. Ignore their units
    - B. Compare the numbers only
    - C. Check their units and time periods
    - D. Remove the smaller value

13. A sample that leaves out important groups may suffer from:
    - A. sampling bias
    - B. perfect accuracy
    - C. greater completeness
    - D. zero error

14. Which statement is a supported inference from a table showing passenger counts of 100, 120 and 140 over three days?
    - A. The count will always increase.
    - B. The count increased on each of the three recorded days.
    - C. The station will be full next week.
    - D. The increase was definitely caused by a new timetable.

15. The RRB CEN 08/2026 places Data Analysis and Interpretation under which CBT section?
    - A. Logical Capability
    - B. Mental Reasoning
    - C. Basic Science, Mathematical and Analytical Capability
    - D. CBAT only

---

**End of Chapter 64 – Introduction to Data.**
