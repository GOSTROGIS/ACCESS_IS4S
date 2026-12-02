# Capstone project, set out and price a garage foundation

This is a complete model job file for 48 Juniper Row. Every number was worked in Python and checked. A learner's file can look different and still be Job-ready, as long as the numbers, the working and the checks are right.

## Stage 1: read the plan

### Task 1 (level 2)

a) The grid lines are **5 m** apart (2000, 2005, 2010, 2015 and 1000 to 1030 in steps of 5). North is shown by the **north arrow**, which points up the page. Do not assume north is up on any other plan.

b) East lot line: 2015 − 2013 = **2.0 m**. West lot line: 2009 − 2000 = **9.0 m**. Front lot line: 1008 − 1000 = **8.0 m**.

c) The **BM** is a nail in the power pole with a known **elevation**, 100.900. It gives heights. **CP1** is the lot corner pin with known **coordinates**, N 1000.000 E 2000.000. It gives positions.

d) On the scale bar, 10 m is as long as the distance from the 0 tick to the 10 m tick. The driveway, from the garage door to the curb, is 8 tenths of that length, so about **8 m**. That matches the 8.0 m in the notes. Build from the written number, not from the plan.

### Task 2 (level 2)

a) Along E 2010: rise = 100.710 − 100.410 = 0.300 m. Run = 1015 − 1005 = 10.0 m. Grade = 0.300 ÷ 10.0 × 100 = **3.0%**, falling **south**, toward the street.

b) Across N 1010: rise = 100.610 − 100.510 = 0.100 m. Run = 2015 − 2005 = 10.0 m. Grade = 0.100 ÷ 10.0 × 100 = **1.0%**, falling **east**.

c) The ground is lower to the south and to the east, so rain runs **south-east**, toward the street and the east lot line. The back corners of the pad are on ground higher than 100.500 (the spot elevations on N 1015, from E 2005 to E 2015, run from 100.760 down to 100.660, and the level book in Stage 2 confirms B 100.705 and C 100.665), so the pad is **cut into the slope at the back**. Water coming down the lot will run toward the back wall of the garage. The crew should ask how the drawings lead that water around the garage before the backfill is placed, and keep the trench from filling with rain.

### Task 3 (level 2-3)

a) Fall = 100.750 − 100.270 = **0.480 m**. Grade = 0.480 ÷ 8.0 × 100 = **6.0%**. 1 in n: 8.0 ÷ 0.480 = 16.67, so **1 in 16.67**.

b) The garage floor is higher than the curb, so water on the driveway runs **away from the garage**, to the street. For the owner: "Your garage floor sits 48 cm above the curb, so rain on the driveway runs down to the street, not into the garage."

## Stage 2: levels and square

### Task 4 (level 2-3)

| Point | BS | HI | IS | FS | Elevation |
|---|---|---|---|---|---|
| BM | 0.612 | 101.512 | | | 100.900 |
| TP1 | 1.260 | 101.750 | | 1.022 | 100.490 |
| A | | | 1.240 | | 100.510 |
| B | | | 1.045 | | 100.705 |
| C | | | 1.085 | | 100.665 |
| D | | | | 1.280 | 100.470 |

Working:

1. HI 1 = 100.900 + 0.612 = 101.512
2. TP1 = 101.512 − 1.022 = 100.490
3. HI 2 = 100.490 + 1.260 = 101.750
4. A = 101.750 − 1.240 = 100.510. B = 101.750 − 1.045 = 100.705. C = 101.750 − 1.085 = 100.665. D = 101.750 − 1.280 = 100.470.

**Arithmetic check along BM, TP1, D.** Sum of BS = 0.612 + 1.260 = 1.872. Sum of FS on TP1 and D = 1.022 + 1.280 = 2.302. 1.872 − 2.302 = **−0.430**. D − BM = 100.470 − 100.900 = **−0.430**. They match.

Intermediate sights worked a second time: for example, B: 101.750 − 1.045 = 100.705, and back again, 100.705 + 1.045 = 101.750, the HI. All three agree.

### Task 5 (level 2)

a) Ground − pad (100.500):

| Corner | Ground | Ground − 100.500 | Cut or fill |
|---|---:|---:|---|
| A | 100.510 | +0.010 | **cut 10 mm** |
| B | 100.705 | +0.205 | **cut 205 mm** |
| C | 100.665 | +0.165 | **cut 165 mm** |
| D | 100.470 | −0.030 | **fill 30 mm** |

b) Rod reading = HI − design elevation, with HI 101.750.

- Pad stake at 100.500: 101.750 − 100.500 = **1.250**
- Top of footing at 99.550: 101.750 − 99.550 = **2.200**
- Top of wall at 100.750: 101.750 − 100.750 = **1.000**

c) **Yes.** Corner A (N 1008, E 2009): on grid line E 2010 the ground goes from 100.410 at N 1005 to 100.560 at N 1010, which is 0.150 in 5 m. N 1008 is 3 m of the 5, so 100.410 + 3 ÷ 5 × 0.150 = 100.500. A is 1 m west of E 2010, and the ground rises 0.010 a metre to the west, so 100.500 + 0.010 = **100.510**, the same as the level book. A check that the corner is between its two nearest spot elevations, and on the right side of each, is also a fair answer.

### Task 6 (level 2-3)

a) A to B: ΔN = 1014.500 − 1008.000 = 6.500, ΔE = 0, so **6.500 m**. B to C: ΔE = 2013.000 − 2009.000 = 4.000, so **4.000 m**. C to D: **6.500 m**. D to A: **4.000 m**.

b) A to C: ΔN = 6.500, ΔE = 4.000. √(6.500² + 4.000²) = √(42.25 + 16.00) = √58.25 = **7.632 m**. B to D: ΔN = −6.500, ΔE = 4.000, so also **7.632 m**. They match. Opposite sides equal and diagonals equal mean every corner is 90°: the design is square.

c) 7.645 − 7.619 = 0.026, so the diagonals differ by **26 mm**. The layout is **not square**. The longer diagonal is A to C, so corners A and C are less than 90°. **Push A and C toward each other** and measure again. When it is right, both diagonals read **7.632 m**. Check the sides again after moving the stakes.

d) ΔN = 1008.000 − 1000.000 = +8.000. ΔE = 2009.000 − 2000.000 = +9.000. Distance = √(8² + 9²) = √145 = **12.042 m**. β = tan⁻¹(9 ÷ 8) = 48.37°. ΔN and ΔE are both plus, so the line runs north-east: bearing N 48.37° E, **azimuth 48.37°** (about 48°22').

### Task 7 (level 2)

A Job-ready set-out sketch has:

- a title ("48 Juniper Row, garage set-out" and the date), a north arrow, the scale (one square = 1 m) and the drawer's name
- the four corners A, B, C and D, each with its coordinates and its cut or fill (cut 10, cut 205, cut 165, fill 30)
- the BM (100.900) and TP1 (100.490)
- 2.0 m from the pad to the east lot line, 8.0 m to the front lot line, and the design diagonal 7.632 m
- a legend or a label for every item

Model assumption log:

| Assumption | Why | How it is checked |
|---|---|---|
| The BM nail has not moved since the drawing was made. | The whole level book hangs on it. | Close the level run back on the BM, or check a second BM, before setting the pad. |
| CP1 is the true lot corner pin. | The pad is 2.0 m from the east lot line on the plan. | Measure from a second lot pin, or ask the surveyor, before the corner stakes are set. |

For the Site sketch and layout rubric, Part 1 (five points: Routes does not apply, because the set-out sketch has no routes) and two lines of Part 2 apply: Fixed limits kept (the pad stays 2.0 m inside the east lot line and 8.0 m from the front lot line) and Assumption log. Leave the other Part 2 lines out.

## Stage 3: take-off and price

### Task 8 (level 2)

a) **In:** footing concrete, wall concrete, wall forms, slab concrete, gravel, poly, footing bars. **Out:** digging the trench and backfill (unless the owner takes Task 11), cut and fill of the pad, wall bars and anchor bolts (another sheet), the building permit.

b) Front wall: 800 + 2 400 + 800 = 4 000. Back wall: 4 000. They match. Both sides: 6 500. They match.

c) Outside perimeter = 2 × (6.5 + 4.0) = 2 × 10.5 = **21.0 m**. No recesses. Centreline = 21.0 − 4 × 0.2 = 21.0 − 0.8 = **20.2 m**.

### Task 9 (level 2-3)

Quantity sheet, 48 Juniper Row garage foundation, sheet 1 of 2. Estimator and checker initials on the header. P_out 21.0 m, P_c 20.2 m.

| Item | No. | L (m) | W (m) | D or H (m) | Quantity | Unit |
|---|---:|---:|---:|---:|---:|---|
| Footing concrete | 1 | 20.200 | 0.500 | 0.200 | 2.02 | m³ |
| Wall concrete | 1 | 20.200 | 0.200 | 1.200 | 4.85 | m³ |
| Wall forms | 2 | 20.200 | | 1.200 | 48.48 | m² |
| Slab concrete | 1 | area 21.96 m² | | 0.100 | 2.20 | m³ |
| Gravel | 1 | area 21.96 m² | | 0.150 | 3.29 | m³ |
| Poly, 10% for laps | 1 | area 21.96 m² × 1.10 | | | 24.16 | m² |
| 15M bars | | | | | 60.65 m, 95.2 | kg |

Working:

- Footing: 20.2 × 0.5 × 0.2 = **2.02 m³**
- Wall: 20.2 × 0.2 × 1.2 = **4.848 m³**
- Forms, both faces: 2 × 1.2 × 20.2 = **48.48 m²**
- Outside area: 6.5 × 4.0 = 26.00 m². Wall area: 20.2 × 0.2 = 4.04 m². Inside area: 26.00 − 4.04 = **21.96 m²**. Check: (6.5 − 0.4) × (4.0 − 0.4) = 6.1 × 3.6 = 21.96 m². They agree.
- Slab: 21.96 × 0.1 = **2.196 m³**. Gravel: 21.96 × 0.15 = **3.294 m³**. Poly: 21.96 × 1.10 = **24.156 m²**, about 24.16 m².
- Cross bars: 20.2 ÷ 0.4 = 50.5, round up to **51** (closed loop, no plus 1). Length each: 500 − 2 × 75 = 350 mm. 51 × 0.35 = **17.85 m**.
- Long bars: 2 bars of 12 m give 24 m, enough for 20.2 m plus 2 laps of 0.6 m = **21.4 m** a run. One bar is not enough (12 m is less than 20.2 m). Two runs: 2 × 21.4 = **42.8 m**.
- Total 15M: 17.85 + 42.8 = **60.65 m**. Mass: 60.65 × 1.570 = 95.2205, about **95.2 kg**.

Orders (round once, at the end, and only up):

| Item | Working | Order |
|---|---|---|
| Footing concrete | 2.02 × 1.05 = 2.121 | **2.5 m³** |
| Wall concrete | 4.848 × 1.05 = 5.0904 | **5.5 m³** |
| Slab concrete | 2.196 × 1.05 = 2.3058 | **2.5 m³** |
| Gravel | 3.294 | **4 m³** |
| Poly | 24.16 m² is less than 75 m² | **1 roll** |
| Forms | 48.48 m² | **49 m²** |
| 15M bars | 95.2 kg | **95.2 kg**, cut to length: 42.8 m of long bars (each run from two pieces with two 600 mm laps) and 51 cross bars at 350 mm |

Concrete in all: 2.5 + 5.5 + 2.5 = **10.5 m³**.

### Task 10 (level 2-3)

Price sheet, 48 Juniper Row garage foundation, sheet 2 of 2. Quantities from sheet 1.

| Line | Working | Amount |
|---|---|---:|
| Concrete | 10.5 m³ × $260.00 | $2,730.00 |
| Gravel | 4 m³ × $52.00 | $208.00 |
| Poly | 1 roll × $96.00 | $96.00 |
| 15M bars | 95.2 kg × $2.50 | $238.00 |
| Wall forms | 49 m² × $8.00 | $392.00 |
| Labour | 80 h × $52.00 | $4,160.00 |
| Equipment | $120.00 + $650.00 | $770.00 |
| **Direct cost** | | **$8,594.00** |
| Overhead 10% | $8,594.00 × 0.10 | $859.40 |
| **Total cost** | $8,594.00 + $859.40 | **$9,453.40** |
| **Price, 20% markup** | $9,453.40 × 1.20 | **$11,344.08** |
| GST 5% | $11,344.08 × 0.05 = $567.204 | $567.20 |
| **Total the owner pays** | $11,344.08 + $567.20 | **$11,911.28** |

- Profit: $11,344.08 − $9,453.40 = **$1,890.68**
- Margin: $1,890.68 ÷ $11,344.08 × 100 = **16.67%** (the 20% markup is a 16.67% margin, as in [lesson 22](../22-markup-margin-and-pricing-a-job/learner.html))
- Sense check: $11,344.08 ÷ 10.5 m³ is about $1,080 for each cubic metre of concrete placed. Labour is about half the direct cost, which fits a small pour with a lot of forming.

What it means: "The owner pays $11,911.28 with GST for the foundation as drawn. The GST goes to the Canada Revenue Agency, so the company's price for the work is $11,344.08."

### Task 11 (level 3, optional)

a) Trench volume = 20.2 × 1.0 × 1.15 = **23.23 m³**. Hours = 23.23 ÷ 6 = 3.87, rounded up to the next half hour = **4.0 hours**.

b) Owning and operating cost, with the tracks taken off the price ([lesson 26](../26-what-a-machine-or-crew-costs-per-hour/learner.html)):

1. Salvage: $64,000.00 × 0.30 = $19,200.00
2. Depreciation: ($64,000.00 − $2,400.00 − $19,200.00) ÷ 5,000 = $42,400.00 ÷ 5,000 = $8.48 an hour
3. Fixed costs: $5,600.00 ÷ 800 = $7.00 an hour
4. Owning cost: $8.48 + $7.00 = **$15.48 an hour**
5. Fuel: 4 × $1.90 = $7.60 an hour. Tracks: $2,400.00 ÷ 1,200 = $2.00 an hour. Repairs: $3.50 an hour.
6. Operating cost: $7.60 + $2.00 + $3.50 = **$13.10 an hour**
7. Machine: $15.48 + $13.10 = **$28.58 an hour**. With the operator: $28.58 + $46.00 = **$74.58 an hour**.

c) Digging: 4.0 × $74.58 = $298.32, plus moving the machine $150.00 = **$448.32** of direct cost.

| Line | Working | Amount |
|---|---|---:|
| Direct cost | $8,594.00 + $448.32 | $9,042.32 |
| Overhead 10% | $9,042.32 × 0.10 = $904.232 | $904.23 |
| Total cost | $9,042.32 + $904.23 | $9,946.55 |
| **Price, 20% markup** | $9,946.55 × 1.20 | **$11,935.86** |
| GST 5% | $11,935.86 × 0.05 = $596.793 | $596.79 |
| **Total with GST** | | **$12,532.65** |

That is $12,532.65 − $11,911.28 = **$621.37 more** with GST ($591.78 more before GST). A learner who forgets to take the tracks off the price gets depreciation of $8.96 and a machine cost of $29.06 an hour. That is Getting there on Answer, not Not yet, because the method is the one lesson 26 teaches first.

## Stage 4: tell the owner and the crew

### Task 12 (level 2-3)

Model memo:

> **To:** Pat Brandt, owner, 48 Juniper Row
> **From:** (learner's name), Estimator, Cedar Flats Builders
> **Date:** (the day it is written)
> **Subject:** Garage foundation price, $11,911.28 with GST
>
> Our price to build the garage foundation is $11,344.08 plus GST of $567.20, a total of $11,911.28. It covers the footing, the frost wall and the slab as shown on your foundation plan and section.
>
> **Scope.** Strip footing 500 × 200 mm with 15M bars, frost wall 200 mm thick and 1 200 mm high all round (under the door opening too), forms, gravel 150 mm, poly, and a 100 mm slab placed and finished. Concrete ordered: 10.5 m³.
>
> **Assumptions.**
> 1. The top of the slab is at 100.750, measured from the benchmark nail in the power pole (100.900).
> 2. The pad is cut or filled to 100.500 by others before we start. At the back corners that is up to 205 mm of cut.
> 3. The garage is 4.0 m by 6.5 m to the outside of the wall, 2.0 m from the east lot line.
> 4. The concrete truck and pump can reach the pad from the driveway.
>
> **Not included.** The building permit, the pad cut and fill, digging the footing trench and backfill, wall bars and anchor bolts. We can dig the trench with our own machine for $591.78 more plus GST, $621.37 with GST.
>
> **This price is good for 30 days** from the date above, because concrete and bar prices change.
>
> **Next step.** Please sign and return the quote by (a date one week out) if you would like us to book the concrete. Questions: call me at the office.

Points a good memo covers: the price and what it covers in the first two lines, the numbers matching the price sheet, at least three assumptions taken from the drawings, the exclusions, how long the price is good for, and one next step with a date. "Good for 30 days" is the company's own rule here, not a law.

### Task 13 (level 2-3)

A Job-ready stand-up, finished inside three minutes and using at least half of that time:

1. "This is the Juniper Row garage. The lot falls 3% to the street, so the back of the pad is in cut and the heights matter."
2. "From the setup at HI 101.750: A is cut 10, B cut 205, C cut 165, D fill 30. Set the pad stakes to a rod reading of 1.250, the top of footing to 2.200 and the top of wall to 1.000."
3. "Concrete: footing 2.5 m³, wall 5.5 m³ with the pump, slab 2.5 m³. Footing first, then the wall, then the slab."
4. "Risk: rain filling the trench at the back, where we are in cut. We cover the trench and pump it out before the footing pour."
5. Check question: "What does the rod read on top of the footing form?" (2.200). Close: "Corner stakes tomorrow at 7:00. Diagonals both 7.632 before anyone digs."

Score it on the Short talk rubric. The slide or the sketch counts as "What you show".

## Check yourself

1. **B is higher.** A bigger rod reading means a lower point. D reads 1.280, more than B at 1.045, so D is lower and B is higher (100.705 against 100.470).
2. **No.** Equal diagonals are the test. 26 mm apart means two corners are under 90°.
3. **The centreline perimeter.** The outside perimeter counts the corners twice and the inside misses them.
4. **5.5 m³.** Always round up to the supplier's step.
5. **No.** GST is added after the price and passed on to the Canada Revenue Agency.
