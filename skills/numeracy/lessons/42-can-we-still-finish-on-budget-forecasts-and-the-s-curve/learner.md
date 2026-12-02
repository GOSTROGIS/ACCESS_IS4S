---
title: Can we still finish on budget? Forecasts and the S-curve
summary: Build a time-phased budget and its S-curve, plot earned value and actual cost each week, flag the cost variance against the company's warning bands, choose the forecast that fits the cause of an overrun, and test whether the rest of the job can still land on budget.
level: 3
time: 90 min
components: Identify the task that will require you to use numeracy; Identify the mathematical information; Make connections between related pieces of mathematical information; Apply mathematical operations and tools you will need to answer the question; Interpret and evaluate the information; Share the mathematical information, results and implications
---

# Can we still finish on budget? Forecasts and the S-curve

## Why this matters on the job

[Lesson 29](../29-is-the-job-on-budget/learner.html) answered "are we on budget today?". The next question from the boss is "where will we finish?". The answer depends on **why** the job is over. A crew that is slower on every wall will keep losing money. A crane that broke down once will not break down every week. A good forecast names the cause, and the S-curve shows the whole story on one page.

## Key ideas

**Time-phased budget.** Spread the budget over the weeks when the work is planned. Add it up week by week to get the cumulative planned value (PV). Plotted on a graph, a job's running total usually makes an **S-curve**: a slow start (set-up, layout), a steep middle (the main work, the biggest crews) and a slow finish (trim, deficiencies, clean-up).

**Each Friday** the foreman plots the running totals of earned value (EV) and actual cost (AC) on the same graph.

- EV below PV: behind schedule.
- AC above EV: over budget. **Cost variance is EV against AC**, not PV against AC.

**Cost variance as a percent.** CV % = (EV − AC) ÷ EV × 100. Divide by EV, the budget for the work done. Each company sets **warning bands** for CV %. Riverbend Decks (fictional) uses these. They are this company's numbers (job data).

| Band | CV % |
|---|---|
| Green | from −5% to +5% |
| Yellow | more than 5% and up to 10%, either way |
| Red | more than 10%, either way |

A big under-run (a large plus) is a signal too: maybe work was missed, or costs have not been posted yet.

**Three forecasts at completion (EAC).** Pick the one that fits the cause.

| The cause | Forecast | Formula |
|---|---|---|
| The overrun will keep going (the crew is slower than the estimate on every unit) | Keeps going | EAC = BAC ÷ CPI |
| It was a one-time event (a breakdown, a storm day) and the rest will go to plan | One-time | EAC = AC + (BAC − EV) |
| Nobody trusts the old estimate any more, so the crew re-prices the rest | Re-priced | EAC = AC + new estimate to complete |

Then the variance at completion: VAC = BAC − EAC. Use the CPI straight from the calculator.

**To-complete index (TCPI).** How efficient must the rest of the work be to land on the original budget?

TCPI = (BAC − EV) ÷ (BAC − AC)

The top is the work left, in budget dollars. The bottom is the money left. A TCPI above 1 means every dollar from now on has to earn more than a dollar of work. Each company sets a limit (job data). Riverbend's rule: a TCPI above 1.10 is not realistic, so the foreman asks for a change request or tells the owner the forecast.

### Worked example: a two-storey deck

Riverbend Decks (fictional) builds a two-storey deck with a budget (BAC) of $40,000 over 8 weeks.

| Week | Planned that week | PV, running total | EV, running total | AC, running total |
|---|---:|---:|---:|---:|
| 1 | $2,000 | $2,000 | $2,000 | $2,000 |
| 2 | $4,000 | $6,000 | $5,500 | $5,800 |
| 3 | $7,000 | $13,000 | $12,000 | $12,900 |
| 4 | $9,000 | $22,000 | $19,500 | $21,000 |
| 5 | $8,000 | $30,000 | $27,000 | $29,500 |
| 6 | $6,000 | $36,000 | | |
| 7 | $3,000 | $39,000 | | |
| 8 | $1,000 | $40,000 | | |

<div class="figure-art">
<svg viewBox="0 0 640 380" width="100%" role="img" aria-labelledby="n42-s-title" xmlns="http://www.w3.org/2000/svg" font-family="Arial, Helvetica, sans-serif" style="max-width:600px">
<title id="n42-s-title">S-curve for the two-storey deck. Cumulative planned value rises slowly, then steeply, then slowly to 40,000 dollars at week 8. Earned value and actual cost are plotted to week 5, with actual cost above earned value from week 2.</title>
<rect x="0" y="0" width="640" height="380" fill="#ffffff"/>
<line x1="80" y1="310.0" x2="610" y2="310.0" stroke="#e0e0e0" stroke-width="1"/>
<text x="74" y="314.0" font-size="12" text-anchor="end" fill="#555555">$0</text>
<line x1="80" y1="275.0" x2="610" y2="275.0" stroke="#e0e0e0" stroke-width="1"/>
<text x="74" y="279.0" font-size="12" text-anchor="end" fill="#555555">$5,000</text>
<line x1="80" y1="240.0" x2="610" y2="240.0" stroke="#e0e0e0" stroke-width="1"/>
<text x="74" y="244.0" font-size="12" text-anchor="end" fill="#555555">$10,000</text>
<line x1="80" y1="205.0" x2="610" y2="205.0" stroke="#e0e0e0" stroke-width="1"/>
<text x="74" y="209.0" font-size="12" text-anchor="end" fill="#555555">$15,000</text>
<line x1="80" y1="170.0" x2="610" y2="170.0" stroke="#e0e0e0" stroke-width="1"/>
<text x="74" y="174.0" font-size="12" text-anchor="end" fill="#555555">$20,000</text>
<line x1="80" y1="135.0" x2="610" y2="135.0" stroke="#e0e0e0" stroke-width="1"/>
<text x="74" y="139.0" font-size="12" text-anchor="end" fill="#555555">$25,000</text>
<line x1="80" y1="100.0" x2="610" y2="100.0" stroke="#e0e0e0" stroke-width="1"/>
<text x="74" y="104.0" font-size="12" text-anchor="end" fill="#555555">$30,000</text>
<line x1="80" y1="65.0" x2="610" y2="65.0" stroke="#e0e0e0" stroke-width="1"/>
<text x="74" y="69.0" font-size="12" text-anchor="end" fill="#555555">$35,000</text>
<line x1="80" y1="30.0" x2="610" y2="30.0" stroke="#e0e0e0" stroke-width="1"/>
<text x="74" y="34.0" font-size="12" text-anchor="end" fill="#555555">$40,000</text>
<line x1="80.0" y1="30" x2="80.0" y2="310" stroke="#e0e0e0" stroke-width="1"/>
<text x="80.0" y="326" font-size="12" text-anchor="middle" fill="#555555">0</text>
<line x1="146.2" y1="30" x2="146.2" y2="310" stroke="#e0e0e0" stroke-width="1"/>
<text x="146.2" y="326" font-size="12" text-anchor="middle" fill="#555555">1</text>
<line x1="212.5" y1="30" x2="212.5" y2="310" stroke="#e0e0e0" stroke-width="1"/>
<text x="212.5" y="326" font-size="12" text-anchor="middle" fill="#555555">2</text>
<line x1="278.8" y1="30" x2="278.8" y2="310" stroke="#e0e0e0" stroke-width="1"/>
<text x="278.8" y="326" font-size="12" text-anchor="middle" fill="#555555">3</text>
<line x1="345.0" y1="30" x2="345.0" y2="310" stroke="#e0e0e0" stroke-width="1"/>
<text x="345.0" y="326" font-size="12" text-anchor="middle" fill="#555555">4</text>
<line x1="411.2" y1="30" x2="411.2" y2="310" stroke="#e0e0e0" stroke-width="1"/>
<text x="411.2" y="326" font-size="12" text-anchor="middle" fill="#555555">5</text>
<line x1="477.5" y1="30" x2="477.5" y2="310" stroke="#e0e0e0" stroke-width="1"/>
<text x="477.5" y="326" font-size="12" text-anchor="middle" fill="#555555">6</text>
<line x1="543.8" y1="30" x2="543.8" y2="310" stroke="#e0e0e0" stroke-width="1"/>
<text x="543.8" y="326" font-size="12" text-anchor="middle" fill="#555555">7</text>
<line x1="610.0" y1="30" x2="610.0" y2="310" stroke="#e0e0e0" stroke-width="1"/>
<text x="610.0" y="326" font-size="12" text-anchor="middle" fill="#555555">8</text>
<text x="345.0" y="350" font-size="13" text-anchor="middle" fill="#222222">End of week</text>
<polyline points="80.0,310.0 146.2,296.0 212.5,268.0 278.8,219.0 345.0,156.0 411.2,100.0 477.5,58.0 543.8,37.0 610.0,30.0" fill="none" stroke="#1f5fa8" stroke-width="3"/>
<circle cx="146.2" cy="296.0" r="3.5" fill="#1f5fa8"/>
<circle cx="212.5" cy="268.0" r="3.5" fill="#1f5fa8"/>
<circle cx="278.8" cy="219.0" r="3.5" fill="#1f5fa8"/>
<circle cx="345.0" cy="156.0" r="3.5" fill="#1f5fa8"/>
<circle cx="411.2" cy="100.0" r="3.5" fill="#1f5fa8"/>
<circle cx="477.5" cy="58.0" r="3.5" fill="#1f5fa8"/>
<circle cx="543.8" cy="37.0" r="3.5" fill="#1f5fa8"/>
<circle cx="610.0" cy="30.0" r="3.5" fill="#1f5fa8"/>
<polyline points="80.0,310.0 146.2,296.0 212.5,271.5 278.8,226.0 345.0,173.5 411.2,121.0" fill="none" stroke="#2e7d32" stroke-width="3" stroke-dasharray="7 4"/>
<circle cx="146.2" cy="296.0" r="3.5" fill="#2e7d32"/>
<circle cx="212.5" cy="271.5" r="3.5" fill="#2e7d32"/>
<circle cx="278.8" cy="226.0" r="3.5" fill="#2e7d32"/>
<circle cx="345.0" cy="173.5" r="3.5" fill="#2e7d32"/>
<circle cx="411.2" cy="121.0" r="3.5" fill="#2e7d32"/>
<polyline points="80.0,310.0 146.2,296.0 212.5,269.4 278.8,219.7 345.0,163.0 411.2,103.5" fill="none" stroke="#a3271d" stroke-width="3" stroke-dasharray="2 3"/>
<circle cx="146.2" cy="296.0" r="3.5" fill="#a3271d"/>
<circle cx="212.5" cy="269.4" r="3.5" fill="#a3271d"/>
<circle cx="278.8" cy="219.7" r="3.5" fill="#a3271d"/>
<circle cx="345.0" cy="163.0" r="3.5" fill="#a3271d"/>
<circle cx="411.2" cy="103.5" r="3.5" fill="#a3271d"/>
<line x1="92" y1="40" x2="122" y2="40" stroke="#1f5fa8" stroke-width="3"/>
<text x="130" y="44" font-size="12" fill="#222222">Planned value (PV), running total</text>
<line x1="92" y1="60" x2="122" y2="60" stroke="#2e7d32" stroke-width="3" stroke-dasharray="7 4"/>
<text x="130" y="64" font-size="12" fill="#222222">Earned value (EV), running total</text>
<line x1="92" y1="80" x2="122" y2="80" stroke="#a3271d" stroke-width="3" stroke-dasharray="2 3"/>
<text x="130" y="84" font-size="12" fill="#222222">Actual cost (AC), running total</text>
</svg>
</div>

1. The running total of PV first passes half the budget ($20,000) in **week 4**.
2. CV % by week: week 1 is 0%. Week 2: ($5,500 − $5,800) ÷ $5,500 × 100 = **−5.5%**, the first **yellow**. Week 3: −7.5%. Week 4: −7.7%. Week 5: ($27,000 − $29,500) ÷ $27,000 × 100 = **−9.3%**, still yellow but close to red.
3. At week 5: SV = $27,000 − $30,000 = −$3,000. CPI = $27,000 ÷ $29,500 = 0.915… SPI = $27,000 ÷ $30,000 = 0.90.
4. The foreman's note: "The joist hangers on the upper level take longer on every bay than the estimate allowed, and the rest of the upper level is the same." The cause **keeps going**: EAC = $40,000 ÷ 0.915… = $40,000 × $29,500 ÷ $27,000 = **$43,704**. VAC = $40,000 − $43,704 = **−$3,704**.
5. Had the cause been one crane breakdown, the forecast would be $29,500 + ($40,000 − $27,000) = **$42,500**. Had the crew re-priced the rest at $14,200, it would be $29,500 + $14,200 = **$43,700**.
6. TCPI = ($40,000 − $27,000) ÷ ($40,000 − $29,500) = $13,000 ÷ $10,500 = **1.24**. Above 1.10, so it is not realistic. The foreman tells the boss now, and the boss talks to the owner about the forecast or a change.

### Tools for this lesson

- A calculator and graph paper.
- [Lesson 29, Is the job on budget?](../29-is-the-job-on-budget/learner.html)
- [Lesson 30, Scrap, rework and control charts](../30-scrap-rework-and-control-charts/learner.html), where a limit also tells you when to act.
- [Lesson 33, Read between the lines](../33-read-between-the-lines-interpolation/learner.html), for reading a value off a graph between two points.

## Practice

**Task 1** (level 3). Stonebridge Builders (fictional) plans a garage with a budget of $60,000 over 8 weeks. Planned spend each week: $3,000, $6,000, $9,000, $13,000, $11,000, $9,000, $6,000, $3,000.

a) Make the running total of PV for weeks 1 to 8. Check that week 8 equals the budget.  
b) In which week does the running total first pass half the budget?  
c) Plot the PV running total on graph paper. Does it make an S-shape?

______________________________________________

**Task 2** (level 3). These are the garage's running totals so far. Use the Riverbend warning bands.

| Week | EV, running total | AC, running total |
|---|---:|---:|
| 1 | $3,000 | $2,900 |
| 2 | $8,400 | $8,700 |
| 3 | $16,200 | $17,600 |
| 4 | $27,000 | $29,600 |

a) Find CV and CV % for each week, to one decimal place.  
b) Give each week its band. In which week does the first yellow flag show?  
c) Add EV and AC to your Task 1 graph.  
d) A learner finds week 4's CV as PV − AC = $31,000 − $29,600 = $1,400 and says the job is under budget. What went wrong?

______________________________________________

**Task 3** (level 3). At the end of week 4 the super writes: "We lost two days in week 3 when the rented lift broke down. Since then the crew has worked at the planned pace."

a) Find SV, CPI and SPI at week 4. Round the indexes to two decimal places.  
b) Which forecast fits the cause? Find that EAC and its VAC.  
c) Find the keeps-going EAC too. How much higher is it?  
d) Why would it be wrong to report the keeps-going forecast here?

______________________________________________

**Task 4** (level 3). Use the garage at week 4.

a) Find the TCPI to two decimal places.  
b) Using Riverbend's limit of 1.10, is landing on the $60,000 budget realistic?  
c) Compare with the deck in the worked example. Which job needs a talk with the owner?

______________________________________________

**Task 5** (level 3). Write a three-sentence update to the garage owner at week 4: where the cost stands, why, and the forecast at the finish.

______________________________________________

______________________________________________

## Check yourself

1. Why does a job's running total of planned spend often look like an S?
2. Which two lines show the cost variance?
3. EV is $20,000 and AC is $21,500. What is CV %, and what band is it in with Riverbend's bands?
4. A storm closed the site for three days, once. Which forecast fits?
5. What does a TCPI of 1.25 tell the foreman?

## Practice online

Read S-curves, flag cost variance against warning bands, pick the forecast that fits the cause, and test the to-complete index.

<div class="practice" data-gen="numeracy-scurve-read" data-count="3" data-level="2-3"></div>

<div class="practice" data-gen="numeracy-variance-flag" data-form="cv-band" data-count="3" data-level="2"></div>

<div class="practice" data-gen="numeracy-ev-forecast" data-count="4" data-level="3"></div>

<div class="practice" data-gen="numeracy-tcpi-realistic" data-count="3" data-level="3"></div>
