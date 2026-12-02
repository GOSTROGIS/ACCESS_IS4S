---
title: Build a materials list in Excel
summary: Enter a job's materials in Excel, work out line totals with formulas, add them with SUM, find an average and watch the totals update when a quantity changes.
level: 1-2
time: 90 min
components: Use common digital tools to complete tasks; Use digital information
rebuilds: A - Computer Use/Computer Skills/Lesson Plan Computer Skills- Excel part 1.docx; A - Computer Use/Computer Skills/Lesson Plan Computer Skills- Excel part 2.docx; A - Computer Use/Computer Skills/Lesson Plan Computer Skills- Excel part 3.docx
---

# Build a materials list in Excel

Steps checked in Excel for Microsoft 365 on Windows 11, 2026-11-06. Excel for the web and Mac use the same formulas.

## Why this matters on the job

Estimators, foremen and small contractors price jobs in Excel. A materials list with formulas does the arithmetic for you and, more importantly, redoes it every time a quantity or price changes. A list where the totals were typed in by hand is wrong the moment the order changes, and nobody can tell.

## Key ideas

### The parts of a worksheet

- A **cell** is one box. It holds a number, text or a formula.
- **Columns** have letters (A, B, C). **Rows** have numbers (1, 2, 3).
- A **cell reference** is the column letter then the row number. B3 is column B, row 3.
- The **formula bar** at the top shows what is really in the selected cell, including any formula.
- **Sheet tabs** at the bottom switch between worksheets in the same file (the workbook).

### Formulas

Every formula starts with an equal sign (`=`). After it come numbers or cell references joined by operators:

| Operator | Meaning | Example |
|---|---|---|
| `+` | add | `=B2+B3` |
| `-` | subtract | `=E6-E2` |
| `*` | multiply | `=B2*D2` |
| `/` | divide | `=E6/4` |

Excel has no SUBTRACT function. Use the minus sign.

Press Enter to finish a formula. The cell shows the answer and the formula bar shows the formula.

### Order of operations: BEDMAS

Excel follows BEDMAS: **B**rackets first, then **E**xponents, then **D**ivision and **M**ultiplication from left to right, then **A**ddition and **S**ubtraction from left to right.

- `=5+2*3` gives 11. Excel multiplies 2 × 3 = 6 first, then adds 5.
- `=(5+2)*3` gives 21. The brackets make Excel add 5 + 2 = 7 first, then multiply by 3.

If you want something done first, put it in brackets.

### Functions: SUM and AVERAGE

A function is a built-in formula. A range like `E2:E5` means every cell from E2 down to E5.

- `=SUM(E2:E5)` adds E2, E3, E4 and E5.
- `=AVERAGE(D2:D5)` adds D2 to D5 and divides by how many numbers there are (4).

**AutoSum** builds a SUM for you: select the empty cell under a column of numbers, then select **AutoSum** on the **Home** tab (it is also on the **Formulas** tab), and press Enter.

### Copy a formula with the fill handle

Select a cell with a formula. The small square at its bottom-right corner is the **fill handle**. Drag it down, and Excel copies the formula, changing the row numbers to match. `=B2*D2` in row 2 becomes `=B3*D3` in row 3.

### Show money as money

Select the cells, then on the **Home** tab, in the **Number** group, choose **Accounting Number Format**. For the Currency format with other choices, press Ctrl + 1 and pick **Currency**. If a cell shows `#####`, the column is too narrow for the number. Make the column wider.

Do not type fractions like 1/2 into a number cell. Excel may turn them into a date. Use decimals (0.5) for numbers.

### Worked example

Line total for the studs: in E2, type `=B2*D2` and press Enter. Excel shows 230.4, because 48 × 4.80 = 230.40. Now change B2 from 48 to 50. E2 changes to 240 by itself. That is the point of a formula. Restore B2 to 48 before starting the practice tasks.

## Practice

The prices below are practice numbers for this lesson, not current store prices. The job is for the fictional Riverbend Builders.

| | A | B | C | D | E |
|---|---|---|---|---|---|
| 1 | Item | Qty | Unit | Unit price | Line total |
| 2 | 2x4 stud, 8 ft | 48 | each | 4.80 | |
| 3 | Drywall screws, box of 100 | 6 | box | 12.50 | |
| 4 | Construction adhesive | 12 | tube | 7.25 | |
| 5 | Drywall, 1/2 in, 4x8 sheet | 30 | sheet | 18.00 | |
| 6 | Total | | | | |
| 7 | Average unit price | | | | |
| 8 | Total with 10% contingency | | | | |

**Task 1** (level 1) Write the cell reference for: (a) the word `Qty`, (b) the price of construction adhesive, (c) the quantity of drywall sheets.

(a) ______  (b) ______  (c) ______

**Task 2** (level 1) Open a blank workbook. Type the table above into cells A1 to D8, leaving column E empty except for the heading. Save it as `materials-list_riverbend_[initials]_v1.xlsx` in your Riverbend job folder.

**Task 3** (level 2) In E2, enter a formula for the line total of the studs. Use the fill handle to copy it down to E5. Write the four line totals.

E2 ______  E3 ______  E4 ______  E5 ______

**Task 4** (level 2) In E6, use **AutoSum** to total the four line totals. Write the formula Excel made and the answer.

______________________________

**Task 5** (level 2) In D7, use AVERAGE to find the average unit price of the four items. Write the answer to the nearest cent.

______

**Task 6** (level 2) BEDMAS check. Before you type each formula into an empty cell, write what you think the answer is. Then type it and compare.

| Formula | Your prediction | Excel's answer |
|---|---|---|
| `=48*4.80+6*12.50` | | |
| `=(48+6)*4.80` | | |
| `=E6*1.1` | | |

Put `=E6*1.1` into E8 when you are done.

**Task 7** (level 1) Format D2:D7 and E2:E8 as money with **Accounting Number Format**. If you see `#####`, widen the column.

**Task 8** (level 2) The foreman adds four more studs. First save a copy as `v2` and confirm it is open. Change B2 from 48 to 52. Which cells changed by themselves? Write their new values. Save as `v2`.

______________________________________________________________

## Check yourself

1. What must every Excel formula start with?
2. What is in cell C4 of the practice table?
3. Does `=2+3*4` give 20 or 14? Why?
4. What does `=SUM(B2:B5)` do?
5. Why use a formula for a line total instead of typing the answer?

## A job-cost history sheet

An estimate says how many hours a job should take. The timesheets say how many it did take. A company that writes both down after every job can see whether its estimates run short, and by how much. [Numeracy 38](../../../numeracy/lessons/38-ballpark-budget-or-firm-price-estimate-ranges/learner.html) uses this to correct a new estimate. Here you build the sheet in Excel.

### The sheet

Add a second sheet to your workbook: right-click the sheet tab at the bottom, or select the **+** beside it, then rename it `Job history`. The hours below are Riverbend Builders' own records for this practice (job data, not an industry figure).

| | A | B | C | D | E | F |
|---|---|---|---|---|---|---|
| 1 | Job | Item | Estimated hours | Actual hours | Ratio | Note |
| 2 | R-301 | Garage wall framing | 32 | 36 | | |
| 3 | R-305 | Basement walls, framing and drywall | 48 | 54 | | Drywall delivery late 1 day |
| 4 | R-308 | Deck stairs | 16 | 18 | | |
| 5 | R-312 | Shed framing | 24 | 26 | | |
| 6 | Total | | | | | |
| 7 | Correction factor | | | | | |

- **Ratio** for one job = actual hours ÷ estimated hours. In E2: `=D2/C2`. A ratio above 1 means the job took longer than estimated.
- **Totals** use SUM, as in the materials list: `=SUM(C2:C5)` and `=SUM(D2:D5)`.
- **Correction factor** = total actual hours ÷ total estimated hours. In C7: `=D6/C6`.
- The **Note** column says why a job ran long or short. A late delivery is not the crew's speed, and the note keeps that in view.

Use the totals for the factor, not an average of the ratios. A big job then counts for more than a small one.

### Using the factor

New estimate × correction factor = corrected estimate. If Riverbend's factor is 1.1 and a new wall is estimated at 30 hours, the corrected estimate is 30 × 1.1 = 33 hours. A factor from past jobs only fits a new job that is like them. A job that adds a crane, a permit or a long drive needs its own thinking.

**Task 9** (level 1) Add the `Job history` sheet and type rows 1 to 7 as shown, leaving columns E and C7 empty. Save as `v3`.

**Task 10** (level 2) In E2, enter the ratio formula and copy it down to E5 with the fill handle. Format E2:E5 to 2 decimal places. In C6 and D6, total the hours with SUM. In C7, find the correction factor. Write the four ratios, the two totals and the factor to 2 decimal places.

______________________________________________________________

**Task 11** (level 2) This lesson's job is now finished. Insert a row above row 6 (right-click the row 6 number, then **Insert**). Add the job to it: job R-318, item `Interior walls, framing and drywall`, estimated 40 hours, actual 42 hours. Copy the ratio formula into the new row. The totals are now in row 7. Click C7 and D7 and change each SUM so it covers rows 2 to 6, for example `=SUM(C2:C6)`. (a) What is the new correction factor? (b) The next job is estimated at 30 hours. In an empty cell, multiply it by the factor cell. What is the corrected estimate?

______________________________________________________________


## Record what is in the yard (project, two sessions)

This is a longer project, run over two class sessions. It uses the sorting and naming from this lesson and [Lesson 1](../01-files-and-folders/learner.html) on a list you build yourself. Measuring on a map is also in [Lesson 9](../09-maps-and-site-location/learner.html).

Riverbend Civil (a fictional site services company) is taking over a yard on a new lease. Before the lease starts, the crew records what is in the yard and what shape it is in. If a gate is already bent or a catch basin is already blocked, the record shows it was like that before Riverbend moved in. The record is a sorted Excel table with a photo or sketch of each item.

### Point, line or area

On a map, every item is recorded one of three ways:

- **Point**: one spot, for an item too small to show its shape at the map's scale. A light pole, a fire hydrant.
- **Line**: a path with a length, for something long and thin. A fence, a curb, a pipe.
- **Area**: an outline, for something wide enough to show its shape. A parking area, a slab.

The scale decides. Riverbend Civil wants a yard map at 1:200, so 1 m on the ground is 5 mm on the map. A catch basin grate 0.6 m across is 3 mm on the map: record it as a point. On a 1:5 000 map of the whole neighbourhood, even a 6 m gate shrinks to about 1 mm and becomes a point.

Work out the item's size on the map, then use this guide:

| On the map, the item is | Record it as |
|---|---|
| 4 mm or less each way | Point |
| Longer than 4 mm, and 2 mm or less wide | Line |
| Longer than 4 mm, and wider than 2 mm | Area |

Close to these sizes, two answers can be fair. Say why you chose yours.

### Five things to note for each item

1. What it is made of.
2. Its size: a length for a line, length × width for an area, a height or width for a point.
3. Its condition, on Riverbend Civil's own scale: 1 good as new, 2 some wear, 3 needs repair soon, 4 broken or unsafe, report today.
4. The date checked.
5. Who looks after it: Riverbend Civil, the landlord, or the city or utility that owns it. If you do not know, write "ask the landlord".

Then one sentence on why you recorded it as a point, line or area, and how often it should be checked.

### Safety first

Walk the yard only with your instructor, on foot, away from moving machines. Look, do not fix. Do not open a catch basin or touch a hydrant. Photos show the item, not people's faces or vehicle plates.

### The practice yard

If you cannot walk a real yard, use this plan. Count the grid squares for sizes.

<div class="figure-art">
<svg viewBox="0 0 600 470" width="100%" role="img" aria-labelledby="dg05-yard-title" xmlns="http://www.w3.org/2000/svg" font-family="Arial, Helvetica, sans-serif">
<title id="dg05-yard-title">Riverbend Civil practice yard on a grid of 2 m squares, 40 m wide and 28 m deep: a chain-link fence on all four sides with a 6 m rolling gate in the south side, three light poles, two catch basins, a parking stall area of 8 stalls and a fire hydrant inside the gate.</title>
<rect x="0" y="0" width="600" height="470" fill="#ffffff"/>
<line x1="40" y1="50" x2="40" y2="386" stroke="#e3ded4" stroke-width="1"/>
<line x1="64" y1="50" x2="64" y2="386" stroke="#e3ded4" stroke-width="1"/>
<line x1="88" y1="50" x2="88" y2="386" stroke="#e3ded4" stroke-width="1"/>
<line x1="112" y1="50" x2="112" y2="386" stroke="#e3ded4" stroke-width="1"/>
<line x1="136" y1="50" x2="136" y2="386" stroke="#e3ded4" stroke-width="1"/>
<line x1="160" y1="50" x2="160" y2="386" stroke="#e3ded4" stroke-width="1"/>
<line x1="184" y1="50" x2="184" y2="386" stroke="#e3ded4" stroke-width="1"/>
<line x1="208" y1="50" x2="208" y2="386" stroke="#e3ded4" stroke-width="1"/>
<line x1="232" y1="50" x2="232" y2="386" stroke="#e3ded4" stroke-width="1"/>
<line x1="256" y1="50" x2="256" y2="386" stroke="#e3ded4" stroke-width="1"/>
<line x1="280" y1="50" x2="280" y2="386" stroke="#e3ded4" stroke-width="1"/>
<line x1="304" y1="50" x2="304" y2="386" stroke="#e3ded4" stroke-width="1"/>
<line x1="328" y1="50" x2="328" y2="386" stroke="#e3ded4" stroke-width="1"/>
<line x1="352" y1="50" x2="352" y2="386" stroke="#e3ded4" stroke-width="1"/>
<line x1="376" y1="50" x2="376" y2="386" stroke="#e3ded4" stroke-width="1"/>
<line x1="400" y1="50" x2="400" y2="386" stroke="#e3ded4" stroke-width="1"/>
<line x1="424" y1="50" x2="424" y2="386" stroke="#e3ded4" stroke-width="1"/>
<line x1="448" y1="50" x2="448" y2="386" stroke="#e3ded4" stroke-width="1"/>
<line x1="472" y1="50" x2="472" y2="386" stroke="#e3ded4" stroke-width="1"/>
<line x1="496" y1="50" x2="496" y2="386" stroke="#e3ded4" stroke-width="1"/>
<line x1="520" y1="50" x2="520" y2="386" stroke="#e3ded4" stroke-width="1"/>
<line x1="40" y1="50" x2="520" y2="50" stroke="#e3ded4" stroke-width="1"/>
<line x1="40" y1="74" x2="520" y2="74" stroke="#e3ded4" stroke-width="1"/>
<line x1="40" y1="98" x2="520" y2="98" stroke="#e3ded4" stroke-width="1"/>
<line x1="40" y1="122" x2="520" y2="122" stroke="#e3ded4" stroke-width="1"/>
<line x1="40" y1="146" x2="520" y2="146" stroke="#e3ded4" stroke-width="1"/>
<line x1="40" y1="170" x2="520" y2="170" stroke="#e3ded4" stroke-width="1"/>
<line x1="40" y1="194" x2="520" y2="194" stroke="#e3ded4" stroke-width="1"/>
<line x1="40" y1="218" x2="520" y2="218" stroke="#e3ded4" stroke-width="1"/>
<line x1="40" y1="242" x2="520" y2="242" stroke="#e3ded4" stroke-width="1"/>
<line x1="40" y1="266" x2="520" y2="266" stroke="#e3ded4" stroke-width="1"/>
<line x1="40" y1="290" x2="520" y2="290" stroke="#e3ded4" stroke-width="1"/>
<line x1="40" y1="314" x2="520" y2="314" stroke="#e3ded4" stroke-width="1"/>
<line x1="40" y1="338" x2="520" y2="338" stroke="#e3ded4" stroke-width="1"/>
<line x1="40" y1="362" x2="520" y2="362" stroke="#e3ded4" stroke-width="1"/>
<line x1="40" y1="386" x2="520" y2="386" stroke="#e3ded4" stroke-width="1"/>
<polyline points="244,386 40,386 40,50 520,50 520,386 316,386" fill="none" stroke="#2f5d8a" stroke-width="4"/>
<line x1="244" y1="386" x2="316" y2="386" stroke="#b85c00" stroke-width="6" stroke-dasharray="10 6"/>
<text x="280" y="412" font-size="18" text-anchor="middle" fill="#b85c00" font-weight="bold">Gate, 6 m</text>
<text x="280" y="38" font-size="18" text-anchor="middle" fill="#2f5d8a" font-weight="bold">Chain-link fence</text>
<rect x="64" y="86" width="240" height="72" fill="#d8ecd5" stroke="#2e6b34" stroke-width="2"/>
<line x1="94" y1="86" x2="94" y2="158" stroke="#2e6b34" stroke-width="1.5"/>
<line x1="124" y1="86" x2="124" y2="158" stroke="#2e6b34" stroke-width="1.5"/>
<line x1="154" y1="86" x2="154" y2="158" stroke="#2e6b34" stroke-width="1.5"/>
<line x1="184" y1="86" x2="184" y2="158" stroke="#2e6b34" stroke-width="1.5"/>
<line x1="214" y1="86" x2="214" y2="158" stroke="#2e6b34" stroke-width="1.5"/>
<line x1="244" y1="86" x2="244" y2="158" stroke="#2e6b34" stroke-width="1.5"/>
<line x1="274" y1="86" x2="274" y2="158" stroke="#2e6b34" stroke-width="1.5"/>
<text x="184" y="184" font-size="18" text-anchor="middle" fill="#2e6b34" font-weight="bold">Parking, 8 stalls</text>
<circle cx="496" cy="74" r="7" fill="#222222"/>
<text x="496" y="62" font-size="16" text-anchor="middle" fill="#222222">LP</text>
<circle cx="64" cy="362" r="7" fill="#222222"/>
<text x="64" y="350" font-size="16" text-anchor="middle" fill="#222222">LP</text>
<circle cx="496" cy="362" r="7" fill="#222222"/>
<text x="496" y="350" font-size="16" text-anchor="middle" fill="#222222">LP</text>
<rect x="177" y="259" width="14" height="14" fill="#ffffff" stroke="#222222" stroke-width="2"/>
<text x="184" y="254" font-size="16" text-anchor="middle" fill="#222222">CB</text>
<rect x="393" y="235" width="14" height="14" fill="#ffffff" stroke="#222222" stroke-width="2"/>
<text x="400" y="230" font-size="16" text-anchor="middle" fill="#222222">CB</text>
<circle cx="364" cy="362" r="8" fill="#b3261e"/>
<text x="378" y="368" font-size="16" fill="#b3261e">FH</text>
<line x1="560" y1="130" x2="560" y2="80" stroke="#222222" stroke-width="3"/><path d="M551,96 L560,76 L569,96 z" fill="#222222"/>
<text x="560" y="68" font-size="20" text-anchor="middle" font-weight="bold" fill="#222222">N</text>
<text x="40" y="455" font-size="16" fill="#6b6b6b">Grid: 2 m squares. LP light pole, CB catch basin, FH fire hydrant.</text>
</svg>
</div>

**Task 12** (level 2-3, optional project, two sessions)

a) Set up a workbook named like `yard-record_riverbend-civil_2026-11-09_v1.xlsx` (use the date you start). On the first row put these headings: `ID`, `Item`, `Recorded as`, `Made of`, `Size`, `Condition 1-4`, `Date checked`, `Looked after by`, `Photo or sketch`, `Why this way`, `Check how often`.
b) Add one row for each kind of item: fence line, gate, light pole, catch basin, parking stall area and fire hydrant. Where there are several of one kind, give each its own ID, such as LP-1, LP-2.
c) Take a photo or draw a sketch of each item. Name each file with its ID, such as `CB-1.jpg`, and write the file name in the `Photo or sketch` column.
d) Keep the table sortable: one header row, no merged cells, no blank rows ([Digital lesson 4](../04-word-table-pdf/learner.html)). Select a cell in the table, then **Data** > **Sort**. Sort by `Condition 1-4`, order **Largest to Smallest**. The items that need work now come to the top.
e) Under the table, write two sentences for the landlord: which item needs work first, and why.

______________________________________________________________

## Practice online

Decide whether a site item is a point, a line or an area at the map's scale. New items every time.

<div class="practice" data-gen="digital-point-line-or-area" data-count="4" data-level="1-2"></div>

## How your work is checked

Task 12 is checked on four lines. Each item is recorded as the right point, line or area for the map scale. All five details are filled in. The condition and check frequency make sense. The sheet sorts and is named the way [Lesson 1](../01-files-and-folders/learner.html) teaches. Your instructor also ticks the values you recorded on a recorded-values sheet. The four levels (Not yet, Getting there, Job-ready, Stands out) are explained on the [rubrics page](../../../rubrics/index.html).
