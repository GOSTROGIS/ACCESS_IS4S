---
title: Crews moving through units with a line-of-balance chart
summary: Plan trades that move through repeated units, draw each trade as a sloped line on a units-and-days grid, find where a faster crew would catch a slower one, set a buffer, work out each trade's start day so no crew waits, and see how a bigger crew moves the finish.
level: 3
time: 90 min
components: Identify the task that will require you to use numeracy; Identify the mathematical information; Make connections between related pieces of mathematical information; Apply mathematical operations and tools you will need to answer the question; Interpret and evaluate the information; Share the mathematical information, results and implications
---

# Crews moving through units with a line-of-balance chart

## Why this matters on the job

On a row of townhouses, a floor of hotel rooms or a run of identical suites, the same trades go through unit after unit in the same order. If the insulation crew starts too early, it catches up to the framers and stands around. If the drywall crew is slow, every trade behind it waits. A line-of-balance chart shows each crew as one sloped line, so the super can see where crews will bump into each other and set each start day so the work flows.

This lesson builds on the logic in [lesson 19](../19-network-diagrams-and-logic/learner.html) and the crew loading in [Digital lesson 18](../../../digital/lessons/18-crew-hours-histogram-in-excel/learner.html).

## Key ideas

**The grid.** Days go across the bottom. Units go up the side. A trade that takes the same number of days on each unit is a straight sloped line. A **steep** line is a **fast** trade (many units in a few days). A **flat** line is a **slow** trade.

**Day numbers.** As in lessons [19](../19-network-diagrams-and-logic/learner.html) to [21](../21-float-and-the-critical-path/learner.html), a day number is "working days finished so far". The first trade starts on day 0. A trade that takes t days a unit and starts on day S finishes unit 1 at day S + t, unit 2 at day S + 2t, and unit i at day S + i × t.

**The buffer.** A few days between one trade finishing a unit and the next trade starting it: time for an inspection, a clean-up, or a small slip. The buffer is a company rule (job data).

**The rule for a following trade.** The following trade (B) may start unit i only when the trade in front (A) has finished unit i and the buffer has passed.

- **B is slower than A, or the same speed.** B falls further behind A with every unit, so the tightest unit is **unit 1**. B's start = A's finish of unit 1 + buffer.
- **B is faster than A.** B catches up with every unit, so the tightest unit is the **last one**. B's start = A's finish of the last unit + buffer − (number of units − 1) × B's days a unit.
- B's finish = B's start + number of units × B's days a unit.

Starting B on the right day means it runs straight through every unit without stopping. A crew that has to stop and wait costs money and often leaves for another job.

**Crew size and speed.** Days a unit = worker-days a unit ÷ workers in the crew. A crew that takes 3 days a unit with 2 workers needs 3 × 2 = 6 worker-days a unit. With 3 workers it takes 6 ÷ 3 = 2 days a unit.

### Worked example: 8 townhouse units

Stonebridge Builders (fictional) is building 8 identical townhouse units. Days per unit are the crews' own numbers (job data). The buffer is 1 day.

| Trade | Crew | Days a unit |
|---|---|---:|
| Framing | 4 framers | 3 |
| Insulation | 2 installers | 1 |
| Drywall | 2 boarders | 3 |

1. **Framing** starts on day 0. It finishes unit 1 at day 3, unit 2 at day 6, and unit 8 at day 8 × 3 = **24**.
2. **Insulation is faster** (1 day against 3), so the last unit is the tightest. Start = 24 + 1 − (8 − 1) × 1 = 24 + 1 − 7 = **day 18**. Finish = 18 + 8 × 1 = **day 26**. Check unit 8: insulation starts it on day 18 + 7 = 25, which is framing's finish of 24 plus the 1-day buffer. Check unit 1: it starts on day 18, long after framing finished it on day 3.
3. If insulation started as soon as it could on unit 1 (day 3 + 1 = 4), it would want unit 2 on day 5, but framing finishes unit 2 only on day 6. The crew would stop and wait at almost every unit.
4. **Drywall is slower** than insulation (3 days against 1), so unit 1 is the tightest. Insulation finishes unit 1 on day 18 + 1 = 19. Drywall start = 19 + 1 = **day 20**. Finish = 20 + 8 × 3 = **day 44**.
5. **A bigger drywall crew.** 2 boarders at 3 days a unit is 6 worker-days a unit. With 3 boarders: 6 ÷ 3 = 2 days a unit. Drywall is still slower than insulation, so it still starts on day 20 and finishes on day 20 + 8 × 2 = **day 36**, 8 days sooner.

<div class="figure-art" style="overflow-x:auto" tabindex="0" role="region" aria-label="Line-of-balance chart, scrolls sideways">
<svg viewBox="0 0 660 380" width="100%" role="img" aria-labelledby="n43-lob-title" xmlns="http://www.w3.org/2000/svg" font-family="Arial, Helvetica, sans-serif" style="min-width:520px">
<title id="n43-lob-title">Line-of-balance chart for 8 townhouse units. Framing runs from day 0 to day 24. Insulation starts on day 18 and finishes on day 26. Drywall starts on day 20 and finishes on day 44. The insulation line is steeper than framing and only comes close to it at unit 8.</title>
<rect x="0" y="0" width="660" height="380" fill="#ffffff"/>
<line x1="70" y1="300.0" x2="630" y2="300.0" stroke="#e0e0e0" stroke-width="1"/>
<text x="64" y="304.0" font-size="12" text-anchor="end" fill="#555555">0</text>
<line x1="70" y1="266.2" x2="630" y2="266.2" stroke="#e0e0e0" stroke-width="1"/>
<text x="64" y="270.2" font-size="12" text-anchor="end" fill="#555555">1</text>
<line x1="70" y1="232.5" x2="630" y2="232.5" stroke="#e0e0e0" stroke-width="1"/>
<text x="64" y="236.5" font-size="12" text-anchor="end" fill="#555555">2</text>
<line x1="70" y1="198.8" x2="630" y2="198.8" stroke="#e0e0e0" stroke-width="1"/>
<text x="64" y="202.8" font-size="12" text-anchor="end" fill="#555555">3</text>
<line x1="70" y1="165.0" x2="630" y2="165.0" stroke="#e0e0e0" stroke-width="1"/>
<text x="64" y="169.0" font-size="12" text-anchor="end" fill="#555555">4</text>
<line x1="70" y1="131.2" x2="630" y2="131.2" stroke="#e0e0e0" stroke-width="1"/>
<text x="64" y="135.2" font-size="12" text-anchor="end" fill="#555555">5</text>
<line x1="70" y1="97.5" x2="630" y2="97.5" stroke="#e0e0e0" stroke-width="1"/>
<text x="64" y="101.5" font-size="12" text-anchor="end" fill="#555555">6</text>
<line x1="70" y1="63.8" x2="630" y2="63.8" stroke="#e0e0e0" stroke-width="1"/>
<text x="64" y="67.8" font-size="12" text-anchor="end" fill="#555555">7</text>
<line x1="70" y1="30.0" x2="630" y2="30.0" stroke="#e0e0e0" stroke-width="1"/>
<text x="64" y="34.0" font-size="12" text-anchor="end" fill="#555555">8</text>
<line x1="70.0" y1="30" x2="70.0" y2="300" stroke="#e0e0e0" stroke-width="1"/>
<text x="70.0" y="316" font-size="12" text-anchor="middle" fill="#555555">0</text>
<line x1="94.3" y1="30" x2="94.3" y2="300" stroke="#e0e0e0" stroke-width="1"/>
<line x1="118.7" y1="30" x2="118.7" y2="300" stroke="#e0e0e0" stroke-width="1"/>
<text x="118.7" y="316" font-size="12" text-anchor="middle" fill="#555555">4</text>
<line x1="143.0" y1="30" x2="143.0" y2="300" stroke="#e0e0e0" stroke-width="1"/>
<line x1="167.4" y1="30" x2="167.4" y2="300" stroke="#e0e0e0" stroke-width="1"/>
<text x="167.4" y="316" font-size="12" text-anchor="middle" fill="#555555">8</text>
<line x1="191.7" y1="30" x2="191.7" y2="300" stroke="#e0e0e0" stroke-width="1"/>
<line x1="216.1" y1="30" x2="216.1" y2="300" stroke="#e0e0e0" stroke-width="1"/>
<text x="216.1" y="316" font-size="12" text-anchor="middle" fill="#555555">12</text>
<line x1="240.4" y1="30" x2="240.4" y2="300" stroke="#e0e0e0" stroke-width="1"/>
<line x1="264.8" y1="30" x2="264.8" y2="300" stroke="#e0e0e0" stroke-width="1"/>
<text x="264.8" y="316" font-size="12" text-anchor="middle" fill="#555555">16</text>
<line x1="289.1" y1="30" x2="289.1" y2="300" stroke="#e0e0e0" stroke-width="1"/>
<line x1="313.5" y1="30" x2="313.5" y2="300" stroke="#e0e0e0" stroke-width="1"/>
<text x="313.5" y="316" font-size="12" text-anchor="middle" fill="#555555">20</text>
<line x1="337.8" y1="30" x2="337.8" y2="300" stroke="#e0e0e0" stroke-width="1"/>
<line x1="362.2" y1="30" x2="362.2" y2="300" stroke="#e0e0e0" stroke-width="1"/>
<text x="362.2" y="316" font-size="12" text-anchor="middle" fill="#555555">24</text>
<line x1="386.5" y1="30" x2="386.5" y2="300" stroke="#e0e0e0" stroke-width="1"/>
<line x1="410.9" y1="30" x2="410.9" y2="300" stroke="#e0e0e0" stroke-width="1"/>
<text x="410.9" y="316" font-size="12" text-anchor="middle" fill="#555555">28</text>
<line x1="435.2" y1="30" x2="435.2" y2="300" stroke="#e0e0e0" stroke-width="1"/>
<line x1="459.6" y1="30" x2="459.6" y2="300" stroke="#e0e0e0" stroke-width="1"/>
<text x="459.6" y="316" font-size="12" text-anchor="middle" fill="#555555">32</text>
<line x1="483.9" y1="30" x2="483.9" y2="300" stroke="#e0e0e0" stroke-width="1"/>
<line x1="508.3" y1="30" x2="508.3" y2="300" stroke="#e0e0e0" stroke-width="1"/>
<text x="508.3" y="316" font-size="12" text-anchor="middle" fill="#555555">36</text>
<line x1="532.6" y1="30" x2="532.6" y2="300" stroke="#e0e0e0" stroke-width="1"/>
<line x1="557.0" y1="30" x2="557.0" y2="300" stroke="#e0e0e0" stroke-width="1"/>
<text x="557.0" y="316" font-size="12" text-anchor="middle" fill="#555555">40</text>
<line x1="581.3" y1="30" x2="581.3" y2="300" stroke="#e0e0e0" stroke-width="1"/>
<line x1="605.7" y1="30" x2="605.7" y2="300" stroke="#e0e0e0" stroke-width="1"/>
<text x="605.7" y="316" font-size="12" text-anchor="middle" fill="#555555">44</text>
<line x1="630.0" y1="30" x2="630.0" y2="300" stroke="#e0e0e0" stroke-width="1"/>
<text x="350.0" y="340" font-size="13" text-anchor="middle" fill="#222222">Working day (end of day)</text>
<text x="18" y="165.0" font-size="13" text-anchor="middle" fill="#222222" transform="rotate(-90 18 165.0)">Units finished</text>
<line x1="70.0" y1="300.0" x2="362.2" y2="30.0" stroke="#1f5fa8" stroke-width="3"/>
<text x="130.9" y="178.5" font-size="12" fill="#1f5fa8">Framing, 3 days a unit</text>
<line x1="289.1" y1="300.0" x2="386.5" y2="30.0" stroke="#2e7d32" stroke-width="3" stroke-dasharray="7 4"/>
<text x="392.6" y="43.5" font-size="12" fill="#2e7d32">Insulation, 1 day a unit</text>
<line x1="313.5" y1="300.0" x2="605.7" y2="30.0" stroke="#a3271d" stroke-width="3" stroke-dasharray="2 3"/>
<text x="471.7" y="198.8" font-size="12" fill="#a3271d">Drywall, 3 days a unit</text>
</svg>
</div>

### Tools for this lesson

- A calculator, graph paper and a ruler.
- [Lesson 19, Network diagrams and logic](../19-network-diagrams-and-logic/learner.html).
- [Digital lesson 18, Crew hours histogram in Excel](../../../digital/lessons/18-crew-hours-histogram-in-excel/learner.html).

## Practice

**Task 1** (level 3). Cedar Flats Builders (fictional) is building 6 identical garden suites. Framing takes 2 days a unit and starts on day 0.

a) Make a table of the day framing finishes each unit, 1 to 6.  
b) Draw the framing line on a grid with days 0 to 30 across and units 0 to 6 up.

______________________________________________

**Task 2** (level 3). Roofing follows framing at 1 day a unit, with a 1-day buffer.

a) Is roofing faster or slower than framing? Which unit is the tightest?  
b) Find roofing's start day and finish day.  
c) Check units 1 and 6: does roofing start each one at least 1 day after framing finishes it?  
d) Draw the roofing line on your grid.

______________________________________________

**Task 3** (level 3). Siding follows roofing. The siding crew of 2 takes 3 days a unit. The buffer after roofing is 2 days (the roofer's clean-up and a site check).

a) Is siding faster or slower than roofing? Which unit is the tightest?  
b) Find siding's start day and finish day.  
c) Draw the siding line on your grid.

______________________________________________

**Task 4** (level 3). The owner wants the suites finished sooner. The siding company can send a bigger crew.

a) How many worker-days a unit does siding take?  
b) With 3 workers, how many days a unit? Find the new finish day.  
c) With 6 workers, how many days a unit? Find siding's start day and finish day. (Check whether siding is still slower than roofing.)  
d) How many days does each bigger crew save?

______________________________________________

**Task 5** (level 3). A new foreman starts roofing on day 3, one day after framing finishes unit 1.

a) On what day would roofing want to start unit 2? When can it really start unit 2?  
b) What happens to the roofing crew for the rest of the job?  
c) Write two sentences to the foreman explaining why day 8 is the better start.

______________________________________________

______________________________________________

## Check yourself

1. On a line-of-balance chart, is a fast trade a steep line or a flat line?
2. A following trade is slower. Which unit decides its start day?
3. A following trade is faster. Which unit decides its start day?
4. A crew of 2 takes 4 days a unit. How many days a unit with 4 workers?
5. Why is it bad for a crew to start a run of units too early?

## Practice online

Find a following trade's start and finish day on a line-of-balance chart, with new units, speeds and buffers each time.

<div class="practice" data-gen="numeracy-line-of-balance" data-count="4" data-level="3"></div>
