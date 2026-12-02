# Capstone project, plan a small job from start to close-out

This is a complete model job file for the Sandpiper Community Hall ramp. Every number was worked in Python and checked. A crew's file can use other words, other risks and other activity names and still be Job-ready, as long as it covers the same points and its numbers carry from one stage to the next.

## Stage 1: the job sheet

### Task 1 (level 2-3)

> **Job sheet: Sandpiper Community Hall, new front ramp and landing**
> Riverbend Decks, planning team. Contract price $35,750.00 plus GST.
>
> **Customer:** Sandpiper Community Hall committee, 220 Ferncliff Road. Rosa Delgado, chair, speaks for the hall.
>
> **Included:**
> 1. Remove the old ramp and landing and haul the material away.
> 2. Concrete piers and a pressure-treated frame, as on the drawing.
> 3. A landing 1.8 m by 1.8 m at the front door.
> 4. A ramp rising 0.80 m in two runs of 4.8 m at 1 in 12, with a level rest landing 1.5 m long and as wide as the ramp between them, ending on the level front walk, as on the drawing.
> 5. Decking with a non-slip surface on the ramp and landing.
> 6. Galvanized steel guards and handrails on both sides, powder-coated black (railing sub).
> 7. The city building permit and the inspection.
>
> **Left out:** painting the hall's front wall (hall volunteers), new lights at the front door (the hall's electrician), any work inside the hall.
>
> **Deliverables:** 1.1 Old ramp removed, 1.2 Footings and frame, 1.3 Decking and landing surface, 1.4 Guards and handrails. Plus 1.5 Running the job: permit, notices, meetings, inspection and close-out.
>
> **Finish date:** done by Friday, May 21, 2027. Start Monday, May 3, 2027. **Budget limit:** $40,000.00 plus GST, changes included.
>
> **Top three risks:**
> 1. Rot behind the old landing, found when it comes off.
> 2. People who need a step-free entrance arrive at a closed front door.
> 3. Rain on the day of the pier pour.
>
> **Who signs off:** Rosa Delgado accepts the work and approves changes. Dev Sandhu, the payment certifier, issues the certificate of completion.

Points a good job sheet covers: every included line can be checked by looking, measuring or testing, the left-out items say who does them, the dates and the budget limit match the contract, and the risks belong to this hall.

## Stage 2: break it down and share it out

### Task 2 (level 2-3)

```
1       Sandpiper Hall ramp and landing
1.1       Old ramp removed
            Set up the site and protect the door
            Demolish the old ramp and landing
            Haul the old material away
1.2       Footings and frame
            Lay out the piers
            Dig and pour the pier footings
            Build the frame (posts, beams, joists)
1.3       Decking and landing surface
            Lay the decking
            Add the non-slip surface
            Trim and stain the edge boards
1.4       Guards and handrails (railing sub)
            Approve the shop drawings
            Make the railings in the sub's shop
            Install the railings
1.5       Running the job
            Get the permit and book the inspection
            Send the notices
            Pass the final inspection
            Close out: deficiency list, certificate, debrief
```

**100 percent check.** Everything in the contract has a home, including the permit, the inspection, the haul-away and the close-out. Nothing extra: the wall painting and the door lights are left out, so they are not in the tree. Each piece is in one place: the railing install is under 1.4 only, not also under 1.3.

### Task 3 (level 2)

| Task | Rosa | Planning team | Marcus | Carpenters | Lena | Railing sub |
|---|---|---|---|---|---|---|
| 1 Permit and inspection | I | A | C | | R | |
| 2 Demolish the old ramp | I | I | A | R | | |
| 3 Approve a change to the price | A/R | C | C | | I | |
| 4 Frame and decking | I | I | A | R | | |
| 5 Guards and handrails | I | A | C | | | R |
| 6 Tell the hall users | C | A/R | I | | | |

Each row has exactly one A and at least one R. Rosa is A/R on the change because approving is hers to do. The planning team is C because it prices and writes the change request. Other answers are right if they keep the two rules and the person who answers for the task is the one who can make the final call.

## Stage 3: schedule and estimate

### Task 4 (level 2-3)

a) Forward pass (day 0 rule, as in [Numeracy lesson 20](../../../numeracy/lessons/20-forward-and-backward-pass/learner.html)):

| ID | Dur | ES | EF | LS | LF | TF |
|---|---:|---:|---:|---:|---:|---:|
| A | 1 | 0 | 1 | 0 | 1 | 0 |
| B | 1 | 1 | 2 | 1 | 2 | 0 |
| C | 1 | 2 | 3 | 2 | 3 | 0 |
| E | 2 | 5 | 7 | 5 | 7 | 0 |
| F | 2 | 7 | 9 | 7 | 9 | 0 |
| G | 6 | 1 | 7 | 3 | 9 | 2 |
| H | 1 | 9 | 10 | 9 | 10 | 0 |
| I | 1 | 10 | 11 | 10 | 11 | 0 |

- E: C EF 3 + lag 2 = 5. H is a merge of F (EF 9) and G (EF 7): take the largest, 9.
- Backward pass: I LF 11. H LF 10. F LF 9, G LF 9. E LF 7. C LF = E LS 5 − lag 2 = 3. B LF 2. A LF = the smaller of B LS 1 and G LS 3 = 1.

b) Critical path **A, B, C, E, F, H, I** (the 2 cure days sit between C and E). The job takes **11 working days**.

c) G has **2 days** of total float. The railings can be up to 2 days late without moving the finish. A third day late moves the whole job.

d) Day 11 is **Monday, May 17, 2027** (days 1 to 5 are May 3 to 7, days 6 to 10 are May 10 to 14). Working days left after day 11, up to and including the deadline: May 18, 19, 20 and 21, so **4 working days**.

### Task 5 (level 2-3)

a) PERT = (16 + 4 × 24 + 44) ÷ 6. Inside the brackets, multiply first: 4 × 24 = 96. Add: 16 + 96 + 44 = 156. Divide: 156 ÷ 6 = **26 crew-hours**.

b) Total = 16 + 26 + 24 + 32 + 32 + 16 = **146 crew-hours**. Cost = 146 × $52.00 = **$7,592.00**.

c) **Yes.** 150 − 146 = **4 hours** inside, worth 4 × $52.00 = $208.00. That is thin: the demolition worst case alone is 18 hours over its PERT average.

## Stage 4: risks, people and quotes

### Task 6 (level 2-3)

| No. | Risk (cause, event, effect) | L | I | Score | Response | Owner | Warning sign |
|---|---|---:|---:|---:|---|---|---|
| R1 | The old landing has sat against the hall wall for years, so the wall framing behind it may be rotten, and the new landing cannot be fastened until it is fixed, which adds cost and days. | 2 | 3 | **6** | Reduce: tell Rosa before day 1 that this may be found, and have a change price and a quick signing plan ready. | Planning team | Soft wood or dark stains when the ledger comes off on day 2 |
| R2 | The front ramp is the step-free entrance, so a person who needs it may arrive at a closed front door and be unable to get in, or try to cross the site. | 2 | 3 | **6** | Reduce: notice a week ahead, signs at the front pointing to the back kitchen door, fencing across the work. | Marcus | Anyone at the fence asking how to get in |
| R3 | Rain is common in early May, so the pier pour on day 3 may be put off, and the whole critical path slides. | 2 | 2 | **4** | Reduce: check the forecast on day 2, book the concrete for the morning, have tarps on site. | Marcus | Forecast over 60% rain the evening before |
| R4 | The city books inspections ahead, so the final inspection may not happen on day 11, and close-out waits. | 2 | 2 | **4** | Reduce: book on day 8. | Lena | No confirmed time by day 9 |
| R5 | The railings are made off site, so they may arrive late, and the install and inspection slip. | 1 | 3 | **3** | Share: the install date goes in writing in the scope email. Reduce: call the shop on day 5. | Planning team | Shop drawings not approved by day 2 |
| R6 | The seniors' lunch runs Tuesdays and Thursdays, 11:00 to 2:00, so the demolition on day 2 (a Tuesday) may disturb it, and the hall gets complaints. | 3 | 1 | **3** | Reduce: do the noisiest demolition before 11:00 or after 2:00. | Marcus | Lunch volunteers arriving at 10:30 |

Ranked: R1 and R2 (6), R3 and R4 (4), R5 and R6 (3). R1 and R2 are high: watch them every day. A risk that could hurt someone, such as R2, is also a safety matter, so the crew reports an unsafe condition right away and does not wait for a meeting ([Problem-solving lesson 12](../12-rate-job-risks-in-a-risk-register/learner.html)).

### Task 7 (level 2)

| Who | What they need to know | By when | How | Who sends it |
|---|---|---|---|---|
| Rosa Delgado | The schedule, the top risks, how a change is approved | Monday, April 26 | Interactive: a meeting at the hall | Planning team |
| Hall users (lunch program, classes, renters) | Front door closed May 3 to May 21, step-free entry at the back kitchen door | Monday, April 26 | Push: the notice by email and on the door | Planning team, through Rosa |
| Neighbours on Ferncliff Road | Concrete truck on day 3, work hours | Friday, April 30 | Push: a notice at each door | Planning team |
| City building inspector | The final inspection booking | Day 8, for day 11 | Interactive: the city's booking line | Lena |
| Railing sub | Shop drawings, the install day | Friday, April 23 | Push and interactive: the scope email, then a call | Planning team |
| Riverbend crew | The schedule, the hall's hours, the quiet times for the lunch | Day 1, 8:00 am | Interactive: the morning huddle | Marcus |

### Task 8 (level 2)

> **Sandpiper Community Hall: new front ramp, May 3 to May 21**
>
> **What:** Riverbend Decks is taking out the old front ramp and landing and building new ones.
>
> **When:** Monday, May 3 to Friday, May 21, 2027, weekdays from 8:00 am to 4:30 pm. The concrete truck comes on Wednesday, May 5, in the morning.
>
> **Where:** the front door of the hall, 220 Ferncliff Road. The front door is closed for the whole time.
>
> **What you will notice:** fencing at the front, saw and hammer noise, and a concrete truck on the street on May 5.
>
> **What you may need to do:** please use the back kitchen door. It has a level threshold, so it is the step-free way in. Signs at the front show the way. Please keep children and pets away from the fencing.
>
> **Who to call:** Marcus, site lead, Riverbend Decks, (the company's site phone number).
>
> Thank you for your patience while we build a safer ramp.

The Notice to neighbours or users add-on row checks what, where, when, how long and who to call. A notice with "next week" or "the office" in place of dates and a name is Getting there.

### Task 9 (level 3)

a) Levelling sheet:

| Scope item | P | Q | R | Allowance |
|---|---|---|---|---:|
| Stamped shop drawings | In | In | **Out** | $600 |
| Guards and handrails | In | In | In | $8,200 |
| Galvanizing | In | In | In | $1,100 |
| Black powder coat | **Out** | In | In | $900 |
| Delivery | In | **Out** | **Out** | $250 |
| Installation | In | In | In | $1,600 |

- **P:** 11,900 + 900 = **$12,800**
- **Q:** 12,350 + 250 = **$12,600**
- **R:** 10,700 + 600 + 250 = **$11,550**

b) All three are no more than $13,000 and all can meet day 9, so **all three pass the musts**.

- P: 40 × 3 + 25 × 5 + 20 × 4 + 15 × 5 = 120 + 125 + 80 + 75 = **400**
- Q: 40 × 4 + 25 × 4 + 20 × 5 + 15 × 4 = 160 + 100 + 100 + 60 = **420**
- R: 40 × 5 + 25 × 2 + 20 × 3 + 15 × 1 = 200 + 50 + 60 + 15 = **325**

Choose **Q, Coastline Steel Works**, by 20 points over P. R is lowest in price but has no safety record or past work Riverbend can check. That is a risk to manage, not a judgment of its people.

c) **No.** The Saturday install is an option. Level on the same scope first, then decide on the option with its own numbers.

### Task 10 (level 2-3)

> **Subject:** Sandpiper Hall ramp railings: please confirm scope and install date by April 23
>
> Hi (name at Coastline Steel Works),
>
> We are going ahead with your quote of $12,350.00 plus GST for the guards and handrails at Sandpiper Community Hall, 220 Ferncliff Road. Please confirm the scope below in writing by Friday, April 23.
>
> **In your price:** stamped shop drawings, galvanized guards and handrails on both sides of the ramp and landing, black powder coat, and installation.
>
> **Left out of your quote:** delivery to site. Please send a written price for delivery by April 23. If you would rather not deliver, we will arrange it.
>
> **Dates:** we need the shop drawings by Tuesday, May 4 (day 2). Install is Friday, May 14 (day 10). The railings must be ready by Thursday, May 13.
>
> We are not taking the Saturday install option.
>
> Thanks,
> (Name), Riverbend Decks planning team

Points: a subject that names the job and the action, the point first, the price, what is in, what was left out and who does it, dates from the schedule, and one ask with a date. Scored with the Site document rubric and its Email or text row.

## Stage 5: progress and a change

### Task 11 (level 3)

a) Riverbend's own work, A to C, at the end of day 4:

- Planned value: A, B and C should be done. PV = $900.00 + $1,700.00 + $2,200.00 = **$4,800.00**
- Earned value: A, B and C are done. EV = **$4,800.00**
- Actual cost: $900.00 + $1,880.00 + $2,500.00 = **$5,280.00**
- CPI = EV ÷ AC = 4,800 ÷ 5,280 = **0.91**. Each $1.00 spent has earned about $0.91 of work: over budget by $480.00 (CV = 4,800 − 5,280 = −$480.00).
- SPI = EV ÷ PV = 4,800 ÷ 4,800 = **1.00**. The work is on schedule.

b) Repair R: 2 days, after B and after Rosa signs. Signed at the end of day 4, R has ES 4, EF 6. E is now a merge of C (3 + 2 = 5) and R (6): ES 6, EF 8. Then F 8 to 10, H 10 to 11, I 11 to 12. The job finishes on **day 12, Tuesday, May 18**, one day later than planned. For **each day Rosa waits** to sign, the repair, the frame and everything after it move one more day. The railing install (H) moves from Friday, May 14 to Monday, May 17, so the railing sub must be told.

c) Model update (five parts, about 30 seconds):

> "Rosa, the old ramp is out and the piers are poured, on schedule. When the landing came off on Tuesday we found 2.4 m of the hall's rim board rotten behind it, and the new landing cannot go onto it. If you sign the change today, the repair runs Friday and Monday, and we finish on Tuesday, May 18, one day later than planned and still three working days before the market. Every day the signature waits moves the finish another day. I need your signature on change request CR-01 by 4:00 today. Our own costs are running $480 over on the first three activities, which is ours to carry, not yours."

### Task 12 (level 2-3)

> **Change request CR-01**
> Job: Sandpiper Community Hall, new front ramp. Date: Thursday, May 6, 2027. Requested by: Riverbend Decks (found on site). Written by: (name), planning team.
>
> **Description:** replace 2.4 m of rotten rim board in the hall's front wall, behind the old landing ledger. Take off the siding, replace the rim board, add flashing over the new ledger, and put the siding back.
>
> **Reason:** the rot was hidden behind the old landing and found on May 4 when it came off. The new landing cannot be fastened to rotten wood.
>
> **Scope:** adds the repair above. Nothing is removed.
>
> **Schedule:** adds 2 working days of repair before the frame. Signed today, the job finishes Tuesday, May 18 (day 12), one day later. Each day later to sign moves the finish one more day.
>
> **Cost:**
> Labour: 2 carpenters × 2 days × 8 h = 32 h. 32 × $78.00 = $2,496.00
> Material: $360.00 × 1.15 = $414.00
> Total: $2,496.00 + $414.00 = **$2,910.00** plus GST
> GST: $2,910.00 × 0.05 = $145.50. With GST: **$3,055.50**
>
> **Crew and other trades:** two Riverbend carpenters. The railing install moves from May 14 to May 17. Coastline is told the same day.
>
> **Safety:** the work is behind the fencing at the closed front door. Openings in the wall are covered at the end of each day.
>
> **Budget:** contract $35,750.00 + $2,910.00 = **$38,660.00** plus GST. The hall's limit is $40,000.00 plus GST, so $1,340.00 is left.
>
> **Approval:** Rosa Delgado, chair, Sandpiper Community Hall committee. Signature, date. Approved / Rejected.

## Stage 6: close-out and the talk

### Task 13 (level 3)

a) $180 + $120 + $150 + $260 + $340 = **$1,050**

b) The contract price is $38,660.00, all of it in the first $500,000, so the limit is 3% only: $38,660.00 × 0.03 = **$1,159.80**. $1,050.00 is not more than $1,159.80, so the contract **is substantially performed**. Riverbend can ask the payment certifier for a certificate of completion.

c) **Item 4, the missing non-slip strip at the top of the ramp.** Someone could slip there in the wet. Item 2, the loose handrail bracket, comes next for the same reason, and it goes to the railing sub the same day.

### Task 14 (level 3)

a) $38,660.00 × 0.10 = **$3,866.00**.

b) Count from the day after June 2.

- Lien deadline: no later than 45 days after June 2 = **Saturday, July 17, 2027**. July 17 is a Saturday. Never plan to file on the last day: file well before it, on a business day, and ask a lawyer how a deadline on a weekend is counted.
- Holdback period: ends at the end of 55 days after June 2 = **Tuesday, July 27, 2027**. The holdback can be paid after that, from Wednesday, July 28, if no claim of lien has been filed. (The *Construction Prompt Payment Act* will change the 55 days to 46 when it comes into force. It was not in force when this capstone was written.)

c) $3,866.00 × 0.05 = **$193.30**, so the holdback invoice is $4,059.30.

d) **No.** The 45 days count from the day the certificate of completion is issued, June 2 (section 20 (1)), not from the day the work passed the 3-2-1 test.

### Task 15 (level 2-3)

> Riverbend Decks
> Tuesday, May 25, 2027
>
> Dev Sandhu, design consultant and payment certifier
> Sandpiper Community Hall, 220 Ferncliff Road
>
> **Re: request for a certificate of completion, front ramp and landing**
>
> Dear Mr. Sandhu,
>
> Riverbend Decks asks you to issue a certificate of completion for the front ramp and landing contract at Sandpiper Community Hall.
>
> The work was finished on Tuesday, May 18. On May 19, you, Rosa Delgado and our site lead walked the ramp and listed five items. They are priced at $1,050 in all. The contract price with change CR-01 is $38,660.00, so the 3-2-1 limit is $1,159.80, and the work left is under it.
>
> You may be concerned that the open items will be forgotten once the certificate is issued. The non-slip strip and the handrail bracket will be done by Friday, May 28, and the rest by Friday, June 4. We will send you photos of each item when it is done.
>
> Please let us know your decision by Friday, June 4, which is 10 days after this request. I am happy to walk the ramp with you again before then.
>
> Sincerely,
> (Name), Riverbend Decks

Points: the request first, the background with dates, the numbers (deficiency total against the limit), the objection answered, and the exact decision and date. The 10 days come from section 7 (3) of the *Builders Lien Act*.

### Task 16 (level 2)

Model debrief:

1. **What did we plan?** 11 working days, finishing Monday, May 17. 146 crew-hours. Railings installed on day 10.
2. **What happened?** 12 working days, finished Tuesday, May 18. The rot repair added 2 days of work, which took up the cure days and one more. A, B and C cost $480 more than planned.
3. **Why were they different?** The rot was hidden behind the old landing. The repair could not start until the change was signed. We found the rot on day 2 but asked Rosa to sign on day 4. Signed on day 2, the repair would have fitted in the two cure days. The concrete had a short-load charge, and the rot debris cost more to haul.
4. **What will we do next time?** On an old landing against a building, pull one board at the pricing visit to look behind the ledger, and put a unit price for rot repair in the contract so a change can be signed the same day. Order concrete in one load where the pour allows it. Tell the customer the day a hidden problem is found, with a price, so the change can be signed the same day.

Peer check: each learner rates themselves and each crewmate on the four lines of the Crew work rubric's peer check. Any Not yet needs one sentence of what was seen.

### Task 17 (level 2-3)

A Job-ready five-minute talk covers: the ramp is finished and passed inspection (the job), CR-01 for $2,910.00 plus GST and one day (what changed and why), the five items on the list and their dates (May 28 and June 4), the certificate on June 2, the lien date July 17 (a Saturday) and the holdback of $3,866.00 plus GST after July 27, and one thing to look after the ramp (sweep leaves off the non-slip surface in the fall). The close is one clear action: "Please have Rosa sign the acceptance form at the walk on June 4." On time, the talk ends inside five minutes and uses at least two and a half of them.

## Check yourself

1. Activities are what the schedule needs. Three under every deliverable makes sure each piece has been thought through to work someone can do, time and check.
2. **1 day late:** no change, it is inside the 2 days of float. **3 days late:** the finish moves 1 day.
3. A quote can leave things out. Once the allowances for the missing items are added, another quote may be lower.
4. **No.** No signature, no start, unless the work is needed right now to make something safe.
5. **No.** The 45 days start on the day the certificate of completion is issued, or under section 20 (2) when there is no certificate.
