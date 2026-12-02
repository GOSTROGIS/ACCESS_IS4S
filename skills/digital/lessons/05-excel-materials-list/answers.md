# Build a materials list in Excel

## Task 1 (level 1)

Answer: (a) B1, (b) D4, (c) B5.

Steps: find the column letter first, then the row number. `Qty` is in column B, row 1. The adhesive price is in column D, row 4. The drywall quantity is in column B, row 5.

## Task 2 (level 1)

Answer: cells A1 to D8 match the practice table, E1 says `Line total`, and the file is saved as `materials-list_riverbend_[initials]_v1.xlsx`.

Check: `Drywall, 1/2 in, 4x8 sheet` shows as typed and was not turned into a date. The quantities and prices are typed as plain numbers, with no units or dollar signs in the cells.

## Task 3 (level 2)

Answer: E2 `=B2*D2` = 230.40, E3 = 75.00, E4 = 87.00, E5 = 540.00.

Steps: 48 × 4.80 = 230.40. 6 × 12.50 = 75.00. 12 × 7.25 = 87.00. 30 × 18.00 = 540.00. After dragging the fill handle, E3 holds `=B3*D3`, E4 `=B4*D4`, E5 `=B5*D5`.

## Task 4 (level 2)

Answer: `=SUM(E2:E5)`, which gives 932.40.

Steps: 230.40 + 75.00 + 87.00 + 540.00 = 932.40. This matches pre-assessment question 1.

## Task 5 (level 2)

Answer: `=AVERAGE(D2:D5)` gives 10.6375, which is $10.64 to the nearest cent.

Steps: 4.80 + 12.50 + 7.25 + 18.00 = 42.55. There are 4 prices. 42.55 ÷ 4 = 10.6375.

## Task 6 (level 2)

| Formula | Excel's answer | Why |
|---|---|---|
| `=48*4.80+6*12.50` | 305.40 | Multiplication first: 48 × 4.80 = 230.40 and 6 × 12.50 = 75.00. Then add: 305.40. |
| `=(48+6)*4.80` | 259.20 | Brackets first: 48 + 6 = 54. Then 54 × 4.80 = 259.20. |
| `=E6*1.1` | 1025.64 | 932.40 × 1.1 = 1025.64. Multiplying by 1.1 adds 10%. |

A good response shows a prediction for each before typing, even if a prediction was wrong, and explains any difference with BEDMAS.

## Task 7 (level 1)

Answer: D2:D7 and E2:E8 show dollar signs and two decimals, for example $4.80 and $932.40. No cell shows `#####`.

## Task 8 (level 2)

Answer: E2, E6 and E8 changed by themselves.

- E2: 52 × 4.80 = $249.60
- E6: 249.60 + 75.00 + 87.00 + 540.00 = $951.60
- E8: 951.60 × 1.1 = $1,046.76

D7 (average unit price) stayed $10.64, because it uses prices, and no price changed. Saved as `v2` with `v1` kept.

## Check yourself

1. An equal sign, `=`.
2. `tube`.
3. 14. BEDMAS: multiplication before addition, so 3 × 4 = 12 first, then 2 + 12 = 14. To get 20 you would write `=(2+3)*4`.
4. It adds every number from B2 down to B5.
5. A formula recalculates when a quantity or price changes. A typed answer stays the same and becomes wrong without anyone noticing.

## Task 9 (level 1)

Answer: a second sheet named `Job history` with the headings in row 1, the four jobs in rows 2 to 5, `Total` in A6 and `Correction factor` in A7, saved as `v3` with `v2` kept.

## Task 10 (level 2)

Ratios (actual ÷ estimated):

- E2: 36 ÷ 32 = 1.125, shown as 1.13
- E3: 54 ÷ 48 = 1.125, shown as 1.13
- E4: 18 ÷ 16 = 1.125, shown as 1.13
- E5: 26 ÷ 24 = 1.0833…, shown as 1.08

Totals: C6 `=SUM(C2:C5)` = 32 + 48 + 16 + 24 = 120 hours. D6 `=SUM(D2:D5)` = 36 + 54 + 18 + 26 = 134 hours.

Correction factor: C7 `=D6/C6` = 134 ÷ 120 = 1.1166…, shown as 1.12.

Level 2 because the learner builds three kinds of formulas and has to keep the factor (totals) apart from the ratios (one job each).

## Task 11 (level 2)

New row: R-318, estimated 40, actual 42, ratio 42 ÷ 40 = 1.05.

(a) The Total row moves to row 7 and the factor to row 8. With the ranges changed to `=SUM(C2:C6)` and `=SUM(D2:D6)`, the totals become 120 + 40 = 160 estimated hours and 134 + 42 = 176 actual hours. The factor in C8 (`=D7/C7`) is 176 ÷ 160 = **1.10**.

(b) 30 × 1.1 = **33 hours**.

Check: if the factor still shows 1.12, the SUM ranges still stop at row 5. Change them to end at row 6.

## Task 12 (level 2-3)

Open project. A good workbook on the practice yard (map scale 1:200) has these rows. Condition, dates, materials seen and photo names come from the learner's own check, so the values below show the kind of entry, not the only answer.

| ID | Item | Recorded as | Size | Why this way | Check how often |
|---|---|---|---|---|---|
| FL-1 | Chain-link fence | Line | 130 m in all: west 28, north 40, east 28, south 17 + 17 | Long and thin. Its width is far too small to draw at 1:200. | Monthly, and after any machine or truck touches it |
| G-1 | Rolling gate | Line | 6 m wide | 6 m is 30 mm on the map and only about 0.5 mm thick: longer than 4 mm and 2 mm or less wide, so a line | Weekly while the yard is in use, and when it sticks |
| LP-1 to LP-3 | Light pole | Point | Height from the tag, or ask the landlord | One spot, too small to show its shape | Monthly after dark, to see that it works |
| CB-1, CB-2 | Catch basin | Point | 0.6 m square grate | 0.6 m is 3 mm each way on the map, 4 mm or less, so one spot. Area is also fair, since it is just over 2 mm. | Before and after heavy rain, and each fall |
| PK-1 | Parking stall area | Area | 20 m × 6 m = 120 m², 8 stalls of 2.5 m | 100 mm × 30 mm on the map, wide enough to draw its outline | Twice a year: surface, potholes, line paint |
| FH-1 | Fire hydrant | Point | Height and width from a tape, without touching it if it is tagged | One spot | Weekly, to see that nothing is parked or stored in front of it |

Sizes from the grid: the yard is 20 squares × 14 squares of 2 m, so 40 m × 28 m. The fence is 28 + 40 + 28 + 17 + 17 = 130 m, because the 6 m gate takes 40 − 6 = 34 m of the south side, split 17 m each side. The parking area is 10 squares × 3 squares = 20 m × 6 m.

The other columns:

- **Made of**: what the learner saw, for example "galvanized chain-link on steel posts", "steel rolling gate", "cast iron grate", "asphalt with painted lines".
- **Condition 1-4**: a number for every row that matches the photo or sketch. A 4 is reported to the instructor the same day.
- **Date checked**: the real date, written the same way in every row.
- **Looked after by**: Riverbend Civil, the landlord, or the city or utility. "Ask the landlord" is a good answer when the learner does not know.

Part d: after sorting by `Condition 1-4`, Largest to Smallest, the highest numbers are at the top and every row still has its own ID, size and photo name (a sort that left one column behind would mix them up).

Part e, an example: "CB-2 needs work first. The grate is blocked with gravel (condition 3), and water will pond by the shop the next time it rains."

Level 2 for the table and the sort. Level 3 for choosing point, line or area for the scale and judging the condition and check frequency.
