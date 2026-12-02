---
title: Count finished units with burn-up and burndown charts
summary: Count finished units each day, keep a running total, forecast the finish from the real average, show a scope change on a burn-up chart, and track a punch list down to zero.
level: 2-3
time: 75 min
components: Identify the task that will require you to use numeracy; Identify the mathematical information; Make connections between related pieces of mathematical information; Apply mathematical operations and tools you will need to answer the question; Interpret and evaluate the information; Share the mathematical information, results and implications
---

# Count finished units with burn-up and burndown charts

## Why this matters on the job

"How far along are you?" A foreman who answers "about 60 percent" is guessing. A foreman who answers "210 of 360 sheets are taped, we finish about 42 a day, so we need 4 more days" is giving a number the super can plan with. Counting finished units each afternoon takes two minutes. It turns a feeling into a forecast, and it shows the moment the owner adds work.

This lesson counts units, not dollars. Lessons [41](../41-how-much-progress-can-you-claim/learner.html) and [42](../42-can-we-still-finish-on-budget-forecasts-and-the-s-curve/learner.html) turn the same idea into money. The cards in Done on a job board ([Collaboration lesson 16](../../../collaboration/lessons/16-run-the-job-board-and-the-daily-stand-up/learner.html)) are a count you can plot.

## Key ideas

**Count finished units, not effort.** A sheet is finished when it is taped, mudded and sanded, not when it is half done. Pick a unit you can count: drywall sheets, pipe hangers, anchors, welded posts, ceiling tiles.

**Running total.** Add each day's count to the total so far. The running total never goes down.

**Burn-up chart.** Two lines on one graph:

- the **finished** line: the running total, rising day by day
- the **total scope** line: flat, at the number of units in the job

The gap between the two lines is the work left. When the owner adds work, the scope line **jumps up**. The finished line does not change, but the gap gets bigger.

**Forecast the finish from real days.**

1. Average per day = units finished so far ÷ days worked
2. Units left = total scope − units finished
3. Days left = units left ÷ average per day, **rounded up** (a part day is still a day on site)
4. Finish day = days worked + days left

Use the crew's real average, not the rate in the estimate. The real average already includes the slow days.

**Burndown chart.** The same idea in reverse: start with all the items and count **down** to zero. It suits a list that only shrinks, like a punch list (deficiency list) before handover. Each afternoon, count the open items.

- Items left = items at the start − items closed so far
- Average closed per day = items closed so far ÷ days worked
- Days needed = items left ÷ average, rounded up
- On time if days needed is **not more than** the working days to handover

**A count beats a colour.** "Nearly done, green" tells the super nothing. "24 items left, we close about 10 a day, done in 3 days, handover is in 3 days" can be checked. [Communication lesson 13](../../../communication/lessons/13-progress-update-against-the-schedule/learner.html) uses counts like these in a progress update.

### Worked example: taping 12 suites

A taping crew for Stonebridge Builders (fictional) has 360 sheets to finish across 12 suites, 30 sheets a suite. At the end of each afternoon the foreman counts finished sheets.

| End of day | Finished that day | Running total |
|---|---:|---:|
| 1 | 42 | 42 |
| 2 | 38 | 80 |
| 3 | 45 | 125 |
| 4 | 40 | 165 |
| 5 | 45 | 210 |

1. Average per day: 210 ÷ 5 = **42 sheets a day**.
2. Sheets left: 360 − 210 = **150**.
3. Days left: 150 ÷ 42 = 3.57… Round up: **4 days**.
4. Finish: end of day 5 + 4 = **end of day 9**.

On day 5 the owner adds 2 suites, 60 more sheets. The scope line jumps from 360 to 420.

5. Sheets left: 420 − 210 = **210**.
6. Days left: 210 ÷ 42 = **5 days**. Finish: 5 + 5 = **end of day 10**.

The crew did not slow down. The finish moved because the job got bigger, and the chart shows that at a glance.

<div class="figure-art">
<svg viewBox="0 0 640 360" width="100%" role="img" aria-labelledby="n36-bu-title" xmlns="http://www.w3.org/2000/svg" font-family="Arial, Helvetica, sans-serif" style="max-width:600px">
<title id="n36-bu-title">Burn-up chart for the taping job. The finished-sheets line rises from 0 to 210 over days 1 to 5. The total scope line is flat at 360, then jumps to 420 after day 5. A dashed forecast line runs from 210 on day 5 to 420 on day 10.</title>
<rect x="0" y="0" width="640" height="360" fill="#ffffff"/>
<line x1="70" y1="300.0" x2="610" y2="300.0" stroke="#e0e0e0" stroke-width="1"/>
<text x="64" y="304.0" font-size="12" text-anchor="end" fill="#555555">0</text>
<line x1="70" y1="270.0" x2="610" y2="270.0" stroke="#e0e0e0" stroke-width="1"/>
<text x="64" y="274.0" font-size="12" text-anchor="end" fill="#555555">50</text>
<line x1="70" y1="240.0" x2="610" y2="240.0" stroke="#e0e0e0" stroke-width="1"/>
<text x="64" y="244.0" font-size="12" text-anchor="end" fill="#555555">100</text>
<line x1="70" y1="210.0" x2="610" y2="210.0" stroke="#e0e0e0" stroke-width="1"/>
<text x="64" y="214.0" font-size="12" text-anchor="end" fill="#555555">150</text>
<line x1="70" y1="180.0" x2="610" y2="180.0" stroke="#e0e0e0" stroke-width="1"/>
<text x="64" y="184.0" font-size="12" text-anchor="end" fill="#555555">200</text>
<line x1="70" y1="150.0" x2="610" y2="150.0" stroke="#e0e0e0" stroke-width="1"/>
<text x="64" y="154.0" font-size="12" text-anchor="end" fill="#555555">250</text>
<line x1="70" y1="120.0" x2="610" y2="120.0" stroke="#e0e0e0" stroke-width="1"/>
<text x="64" y="124.0" font-size="12" text-anchor="end" fill="#555555">300</text>
<line x1="70" y1="90.0" x2="610" y2="90.0" stroke="#e0e0e0" stroke-width="1"/>
<text x="64" y="94.0" font-size="12" text-anchor="end" fill="#555555">350</text>
<line x1="70" y1="60.0" x2="610" y2="60.0" stroke="#e0e0e0" stroke-width="1"/>
<text x="64" y="64.0" font-size="12" text-anchor="end" fill="#555555">400</text>
<line x1="70" y1="30.0" x2="610" y2="30.0" stroke="#e0e0e0" stroke-width="1"/>
<text x="64" y="34.0" font-size="12" text-anchor="end" fill="#555555">450</text>
<line x1="70.0" y1="30" x2="70.0" y2="300" stroke="#e0e0e0" stroke-width="1"/>
<text x="70.0" y="316" font-size="12" text-anchor="middle" fill="#555555">0</text>
<line x1="124.0" y1="30" x2="124.0" y2="300" stroke="#e0e0e0" stroke-width="1"/>
<text x="124.0" y="316" font-size="12" text-anchor="middle" fill="#555555">1</text>
<line x1="178.0" y1="30" x2="178.0" y2="300" stroke="#e0e0e0" stroke-width="1"/>
<text x="178.0" y="316" font-size="12" text-anchor="middle" fill="#555555">2</text>
<line x1="232.0" y1="30" x2="232.0" y2="300" stroke="#e0e0e0" stroke-width="1"/>
<text x="232.0" y="316" font-size="12" text-anchor="middle" fill="#555555">3</text>
<line x1="286.0" y1="30" x2="286.0" y2="300" stroke="#e0e0e0" stroke-width="1"/>
<text x="286.0" y="316" font-size="12" text-anchor="middle" fill="#555555">4</text>
<line x1="340.0" y1="30" x2="340.0" y2="300" stroke="#e0e0e0" stroke-width="1"/>
<text x="340.0" y="316" font-size="12" text-anchor="middle" fill="#555555">5</text>
<line x1="394.0" y1="30" x2="394.0" y2="300" stroke="#e0e0e0" stroke-width="1"/>
<text x="394.0" y="316" font-size="12" text-anchor="middle" fill="#555555">6</text>
<line x1="448.0" y1="30" x2="448.0" y2="300" stroke="#e0e0e0" stroke-width="1"/>
<text x="448.0" y="316" font-size="12" text-anchor="middle" fill="#555555">7</text>
<line x1="502.0" y1="30" x2="502.0" y2="300" stroke="#e0e0e0" stroke-width="1"/>
<text x="502.0" y="316" font-size="12" text-anchor="middle" fill="#555555">8</text>
<line x1="556.0" y1="30" x2="556.0" y2="300" stroke="#e0e0e0" stroke-width="1"/>
<text x="556.0" y="316" font-size="12" text-anchor="middle" fill="#555555">9</text>
<line x1="610.0" y1="30" x2="610.0" y2="300" stroke="#e0e0e0" stroke-width="1"/>
<text x="610.0" y="316" font-size="12" text-anchor="middle" fill="#555555">10</text>
<text x="340.0" y="340" font-size="13" text-anchor="middle" fill="#222222">End of working day</text>
<text x="18" y="165.0" font-size="13" text-anchor="middle" fill="#222222" transform="rotate(-90 18 165.0)">Sheets finished</text>
<polyline points="70.0,84.0 340.0,84.0 340.0,48.0 610.0,48.0" fill="none" stroke="#1f5fa8" stroke-width="3"/>
<text x="76.0" y="78.0" font-size="12" fill="#1f5fa8">Total scope 360</text>
<text x="346.0" y="42.0" font-size="12" fill="#1f5fa8">Scope 420 after 2 suites added</text>
<polyline points="70.0,300.0 124.0,274.8 178.0,252.0 232.0,225.0 286.0,201.0 340.0,174.0" fill="none" stroke="#a3271d" stroke-width="3"/>
<circle cx="124.0" cy="274.8" r="4" fill="#a3271d"/>
<circle cx="178.0" cy="252.0" r="4" fill="#a3271d"/>
<circle cx="232.0" cy="225.0" r="4" fill="#a3271d"/>
<circle cx="286.0" cy="201.0" r="4" fill="#a3271d"/>
<circle cx="340.0" cy="174.0" r="4" fill="#a3271d"/>
<line x1="340.0" y1="174.0" x2="610.0" y2="48.0" stroke="#a3271d" stroke-width="2" stroke-dasharray="6 5"/>
<text x="132.0" y="292.8" font-size="12" fill="#a3271d" text-anchor="start">Finished, running total</text>
<text x="552.0" y="91.2" font-size="12" fill="#a3271d" text-anchor="end">Forecast at 42 a day</text>
</svg>
</div>

### Tools for this lesson

- A calculator and graph paper.
- [Lesson 17, Time math for schedules](../17-time-math-for-schedules/learner.html), for turning working days into dates.
- [Communication lesson 13, Progress update against the schedule](../../../communication/lessons/13-progress-update-against-the-schedule/learner.html).

## Practice

**Task 1** (level 1-2). Coastline Steel Works (fictional) is welding 96 handrail posts. The shop counts finished posts each afternoon: 11, 13, 12, 10, 14, 12. Make a table with the day, the count and the running total.

______________________________________________

**Task 2** (level 2). Use Task 1, after 6 days.

a) What is the average number of posts finished per day?  
b) How many posts are left?  
c) How many more days does the shop need? On what day does it finish?

______________________________________________

**Task 3** (level 2-3). At the end of day 6 the customer adds a second stair, 18 more posts.

a) What is the new total scope?  
b) How many posts are left now?  
c) Using the same average, how many more days does the shop need? On what day does it finish?  
d) Draw the burn-up chart for days 0 to 10 on graph paper: the scope line, the finished line and a dashed forecast line.

______________________________________________

**Task 4** (level 2). Quorvale Mechanical (fictional) starts its punch list with 90 open items. It closes 14, 10, 12, 9 and 15 items on the first 5 days. Handover is in 2 working days.

a) How many items are left?  
b) What is the average closed per day?  
c) How many days does the crew need? Is it on time for handover?  
d) A learner divides 90 by the average. What is wrong with that?

______________________________________________

**Task 5** (level 3). On the Task 4 job, the lead hand's status line at the morning meeting says: "Punch list nearly done, green." Write a one-line update that gives the count, the rate, the days needed and what the crew needs to make handover.

______________________________________________

## Check yourself

1. Why count finished units instead of saying a percent?
2. A crew has finished 120 of 200 units in 4 days. What is the average per day?
3. Using question 2, how many more days does it need?
4. On a burn-up chart, what happens when the owner adds work?
5. Why round days left up, not down?

## Practice online

Forecast a finish from daily counts on a burn-up chart, then check whether a punch list will be closed by handover.

<div class="practice" data-gen="numeracy-burnup-forecast" data-count="4" data-level="2-3"></div>

<div class="practice" data-gen="numeracy-punch-list-burndown" data-count="3" data-level="2"></div>
