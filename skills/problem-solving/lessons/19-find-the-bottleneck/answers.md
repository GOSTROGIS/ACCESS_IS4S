# Find the bottleneck

## Task 1 (level 2)

- a. Cut makes 12 an hour and fit takes 10, so the pile grows by 12 − 10 = 2 an hour. 2 × 8 = **16 posts**.
- b. **Prime.** It can do 15 an hour but gets only 6 an hour from weld (grind passes on what weld sends). It works 6 ÷ 15 = 0.4 of the time, so it waits most of the day. Grind also waits: it works 6 ÷ 10 = 0.6 of the time.
- c. 6 × 10 = **60 posts**.

## Task 2 (level 2)

- a. Grind goes to 10 × 1.5 = 15 an hour. Weld is still slowest at 6. Output 6 × 8 = **48**. No gain. Bottleneck: **weld**.
- b. Weld goes to 6 × 1.5 = 9 an hour. Check every rate: cut 12, fit 10, weld 9, grind 10, prime 15. Weld is still slowest. Output 9 × 8 = **72**. Bottleneck: **weld**.
- c. Weld goes to 6 × 2 = 12 an hour. Now fit and grind are slowest at 10. Output 10 × 8 = **80**, not 96. Bottleneck: **fit and grind**, tied.

## Task 3 (level 3)

Minutes for one post through the first four stations: 5 + 6 + 10 + 6 = 27.

- a. Batches of 24: 24 × 27 = **648 minutes**, which is 10 hours 48 minutes. Priming gets nothing on the first 8-hour shift.
- b. Batches of 4: 4 × 27 = **108 minutes**, which is 1 hour 48 minutes.
- c. Any one of: a mistake (a bad weld, a wrong length) is found after 4 posts, not 24. Less floor space is taken up by piles. The painter has work early in the day.

## Task 4 (level 3)

- a. One at a time: first job done at **3 hours**. All three: 3 × 3 = 9 hours of work plus 2 switches × 15 min = 30 min, so **9.5 hours**.
- b. Rotating: 9 one-hour blocks and **8 switches**. Job 1 finishes at the end of the 7th block, after 6 switches: 7 + 6 × 0.25 = **8.5 hours**. All three: 9 + 8 × 0.25 = **11 hours**.
- c. **One at a time** gets the first job to a client at 3 hours, not 8.5. Finish times are 3, 6.25 and 9.5 hours one at a time, against 8.5, 9.75 and 11 hours rotating. **Every client** gets their job sooner with one at a time.

## Task 5 (level 3)

a.

| | Week 1 | Week 2 | Week 3 | Week 4 |
|---|---:|---:|---:|---:|
| All workers (supply 7) | 3 + 2 = 5 | 4 + 3 = 7 | 4 + 3 = 7 | 2 + 1 = 3 |
| Ticketed workers (supply 2) | 1 + 0 = 1 | 1 + 1 = 2 | 2 + 1 = **3** | 0 + 1 = 1 |

The shop is short **1 ticketed worker in week 3**.

b. No. Headcount is never over 7. The shortage is only in the ticketed pool, so the ticket is the bottleneck.

c. Move beam welding (2 workers, 1 ticketed) from week 3 to week 4, which is inside its 1 week of float.

- Week 3: all workers 7 − 2 = **5**, ticketed 3 − 1 = **2**
- Week 4: all workers 3 + 2 = **5**, ticketed 1 + 1 = **2**

Both weeks are within 7 workers and 2 ticketed workers. **Fixed.**

d. Send a second worker to get the ticket before week 3. Or tell Job 2's client a later start. (Also accepted: ask whether a ticketed worker can be borrowed or hired for that week.)

## Task 6 (level 3)

a. Cost per day ÷ days: A 400 ÷ 4 = **100**, B 300 ÷ 1 = **300**, C 1,000 ÷ 2 = **500**. Order: **C, B, A**.

b. C finishes on day 2, B on day 3, A on day 7.

2 × 1,000 + 3 × 300 + 7 × 400 = 2,000 + 900 + 2,800 = **$5,700**

c.

- Shortest first, B, C, A: B day 1, C day 3, A day 7. 1 × 300 + 3 × 1,000 + 7 × 400 = 300 + 3,000 + 2,800 = **$6,100**
- Most expensive day first, C, A, B: C day 2, A day 6, B day 7. 2 × 1,000 + 6 × 400 + 7 × 300 = 2,000 + 2,400 + 2,100 = **$6,500**

**C, B, A** is cheapest, at $5,700.

## Check yourself

1. The slowest step in a line of work. It decides how fast the whole line ships. (Level 1)
2. Parts still have to go through the bottleneck, which has not changed. (Level 2)
3. Every rate again, because another step may now be the slowest. (Level 2)
4. Every switch costs set-up time, and each job is spread out, so each one finishes later. (Level 2)
5. Only a few workers hold a ticket the work requires, so the ticketed pool runs short even though headcount is fine. (Level 3)
