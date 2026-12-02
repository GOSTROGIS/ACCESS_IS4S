---
title: Chart crew hours and level the crew in Excel
summary: Add up the crew needed each day of a deck job, flag the days that need more people than you have, chart it as a resource histogram, and move a task inside its float to fix an over-booked day.
level: 2-3
time: 60 min
components: Use common digital tools to complete tasks; Use digital information
---

# Chart crew hours and level the crew in Excel

Chart steps checked against Microsoft Support pages for Excel for Microsoft 365 on Windows, 2026-11-08. This lesson uses the Riverbend Decks job from Numeracy lessons [19](../../../numeracy/lessons/19-network-diagrams-and-logic/learner.html), [20](../../../numeracy/lessons/20-forward-and-backward-pass/learner.html) and [21](../../../numeracy/lessons/21-float-and-the-critical-path/learner.html), and the IF function from [Lesson 17](../17-excel-if-vlookup-and-pmt/learner.html).

## Why this matters on the job

A schedule can look fine on paper and still need five carpenters on a day when the company has four. A foreman who spots that the week before can move a task, borrow a helper or warn the client. A foreman who spots it on the day loses the day. A resource histogram is a column chart of how many people the job needs each day. One glance shows the peaks.

## Key ideas

### The crew loading table

Open [deck-crew-loading.xlsx](deck-crew-loading.xlsx). Riverbend Decks is fictional. The crew sizes are job data for this practice file.

- Each **row** is a working day of the deck job, Day 1 to Day 13.
- Columns E to M are the activities A to I from the deck schedule. A number in a cell means that activity has that many people on that day.
- Column B will hold the **crew on site**: the total people needed that day.
- Column C holds the **crew available**: Riverbend Decks has 4 people.
- Column D will say **OVER** or **OK**.

Days 3 and 4 are empty. That is the fictional schedule's 2-day lag after the footing pour (FS+2 in Numeracy 19). It is not a rule for when real concrete is ready to load; use the job specifications and responsible supervisor's direction.

The activities sit on their early start days from the forward pass in Numeracy 20. An activity that starts at ES 1 is worked on working day 2.

### Person-days and person-hours

One person working one day is one **person-day**. On this job a working day is 8 hours, so person-hours = person-days × 8. Labour cost is usually worked out from person-hours.

### A resource histogram is a column chart

To chart it, select the Day labels and the Crew on site numbers (A1:B14), then **Insert** > **Recommended Charts**. Pick a **Clustered Column** chart (look on the **All Charts** tab if it is not shown) and select **OK**. Each column is one day. The taller the column, the more people that day.

Excel also has a chart type called **Histogram**, under **Insert** > **Insert Statistic Chart**. Do not use it here. That chart sorts numbers into ranges and counts how many fall in each range. A crew histogram just shows one column per day, so use a column chart.

### Levelling with float

Total float is how many days an activity can slip without making the job finish late (Numeracy 21). In the deck job:

| Activity | Total float |
|---|---|
| F Cut stair stringers | 9 days |
| G Build stairs | 1 day |
| A, B, C, D, E, H, I | 0 days (critical) |

**Levelling** means moving activities that have float to days with fewer people, so no day needs more than the crew you have. A critical activity cannot move without making the job late.

### Worked example

Day 1 has only activity A, with 2 people. In B2, `=SUM(E2:M2)` gives 2. In D2, `=IF(B2>C2,"OVER","OK")` gives OK, because 2 is not greater than 4. Copy both formulas down to row 14 with the fill handle.

## Practice

Save a copy of the file as `deck-crew_[initials]_v1.xlsx`.

**Task 1** (level 1) Read the table before you type anything. On which days does activity C, Posts and beams, have people? How many people? Why are Days 3 and 4 empty?

______________________________________________________________

**Task 2** (level 2) Enter the SUM in B2 and the IF in D2 and copy them down to row 14. Which days say OVER, and how many people does each of those days need?

______________________________________________________________

**Task 3** (level 2) In row 15, add up each activity column and column B with SUM. In B16 find the peak crew with MAX. In B17 find the person-hours. Write the total person-days, the peak and the person-hours.

______________________________________________________________

**Task 4** (level 2) Select A1:B14 and insert a Clustered Column chart. Give it the title `Deck crew per day`. Which two columns stick up above the others?

**Task 5** (level 2) Day 2 is over because B Pour footings (3 people) and F Cut stair stringers (2 people) are both on Day 2. F has 9 days of float. Save a copy as `v2` before editing and confirm it is open. Move F's 2 people from Day 2 to Day 3: clear J3 and type 2 in J4. What happens to D3, D4 and the chart? Did the job get longer? Save as `v2`.

______________________________________________________________

**Task 6** (level 3) Day 11 is still over. G Build stairs (2 people) and H Railings (3 people) are both on Day 11. G has 1 day of float, so try moving G to Day 12. What happens? Then explain why this over-booking cannot be fixed with float alone, and write two choices the foreman has, with what each one costs.

______________________________________________________________

**Task 7** (level 2) Did levelling in Task 5 change the total person-days or the person-hours? Why or why not?

______________________________________________________________

## Check yourself

1. What does one column in a resource histogram show?
2. Why should you not use Excel's Histogram chart type for a crew chart?
3. Which activities can you move to level the crew without making the job late?
4. A job has 34 person-days and an 8-hour day. How many person-hours is that?
5. What does `=IF(B5>C5,"OVER","OK")` show when B5 is 4 and C5 is 4?

## A skills matrix, and the names of the two moves

### Who can lead each task

A crew chart says how many people a day needs. It does not say **who**. A **skills matrix** does: workers down the side, tasks across the top, and a number in each cell for how well that person can do that task.

| Level | Meaning |
|---|---|
| 0 | Cannot do it yet |
| 1 | Learning: works on it with someone beside them |
| 2 | Can do it, with a check by someone else |
| 3 | Can do it alone, and can teach it |

Add a second sheet to your deck file and name it `Skills`. Riverbend Decks' matrix (fictional, job data):

| | A | B | C | D | E | F | G |
|---|---|---|---|---|---|---|---|
| 1 | Worker | C Posts and beams | D Joists | E Decking | G Build stairs | H Railings | Fall protection ticket |
| 2 | Dana | 3 | 3 | 2 | 1 | 2 | Yes |
| 3 | Marcus | 2 | 2 | 3 | 0 | 1 | No |
| 4 | Priya | 1 | 2 | 2 | 3 | 1 | No |
| 5 | Tyler | 0 | 1 | 1 | 1 | 0 | No |
| 6 | Rae | 2 | 1 | 2 | 2 | 3 | No |
| 7 | Can lead (2 or 3) | | | | | | |

This company's rules for this job:

- Each task has one **lead** at level 2 or 3.
- The lead on H Railings must hold the fall protection ticket, because the deck is high. Which tickets a task needs comes from your employer's safe work procedures, not from this chart.
- A lead cannot lead two tasks on the same day. G and H are both on Day 11.
- Where possible, pair Tyler, the pre-apprentice, with a level 3 lead on a task where he is level 1. A level 3 can teach.

In B7, `=COUNTIF(B2:B6,">=2")` counts how many workers are at level 2 or more for that task. A task with only one possible lead is a risk: if that person is away, the task stops.

### Smoothing and levelling

Task 5 moved F inside its float, and the finish date stayed on Day 13. Task 6 found that float was not enough, so the choices were a later finish or a bigger crew. Schedulers give these two moves different names:

- **Smoothing:** move work inside its float to even out the crew. The finish date does not move.
- **Levelling:** keep the crew within what you have, even if the finish date moves. Adding people instead is a different choice, with its own cost.

**Task 8** (level 2) Build the `Skills` sheet. Enter the COUNTIF in B7 and copy it across to F7. Write the five counts. Which task's count hides a problem, and why?

______________________________________________________________

**Task 9** (level 2) Choose a lead for each of the five tasks using the rules above. Then say which task Tyler joins and who he learns from.

______________________________________________________________

**Task 10** (level 3) Rae is the best railing builder on the crew. What would let Rae lead H Railings on the next job, and why would that make the crew stronger?

______________________________________________________________

**Check yourself 6.** The foreman moves G to Day 13, so Day 11 is no longer over, and the deck finishes on Day 14 instead of Day 13. Is that smoothing or levelling?

## Practice online

Pick a lead for each task from a skills matrix, following the company's rules. New crews every time.

<div class="practice" data-gen="digital-skill-matrix-assign" data-count="3" data-level="2"></div>

## More practice online

Pick the chart that fits the data: column, line, pie, flow chart or a table. Use this rule:

- **Column chart**: compare amounts.
- **Line chart**: one reading changing over time.
- **Pie chart**: shares of one whole.
- **Flow chart**: steps in order.
- **Table**: exact numbers to read or copy.

Bar, pie and line graphs are taught in [Numeracy lesson 6](../../../numeracy/lessons/06-wage-charts/learner.html). New situations every time.

<div class="practice" data-gen="digital-chart-pick" data-count="4" data-level="1-2"></div>
