# ACCESS IS4S skill lessons: how a lesson is built

Each of the IS4S Skills for Success has a lessons folder:

```
skills/<skill>/lessons/
  01-<topic>/
    learner.md      what the learner reads and does
    instructor.md   the ACCESS lesson plan for the session
    answers.md      answers and what a good response looks like
```

`python3 source/site/build_pages.py` turns every `.md` file into a page beside it (`learner.html`, `instructor.html`, `answers.html`) and lists the lessons on the skill page in number order. Only the three Markdown files are written by hand.

## Front matter

`learner.md` starts with this block. The build reads it for the skill page and the lesson pages.

```
---
title: Skimming and scanning a safety bulletin
summary: Find what you need in a workplace document fast, without reading every word.
level: 1-2
time: 60 min
components: Find information; Understand information
rebuilds: A - Reading/Teachers Guide_Skimming & Scanning to Find Information_Accident Inventigation Guide.doc; A - Reading/ES reading intro/ES reading lesson ik.docx
---
```

- `title`: plain words, no colon titles.
- `summary`: one sentence, shown on the skill page.
- `level`: Skills for Success complexity level, 1, 2 or 3, or a range such as `1-2`.
- `time`: the session length the instructor plan adds up to.
- `components`: the Skills for Success components the lesson works on, worded as on the Government of Canada page "Skill components and proficiency levels" (https://www.canada.ca/en/services/jobs/training/initiatives/skills-success/learning-steps.html), separated by semicolons.
- `rebuilds`: the original ESAF lessons the lesson replaces, as their paths inside the instructor's WORK folder on the ACCESS intranet (for example `A - Reading/grammar/conditional lesson ik.docx`), separated by semicolons. The originals are not published here. Leave it out for a lesson with no older version.

`instructor.md` and `answers.md` have no front matter. They start with `# ` and the lesson title.

## learner.md

1. Why this matters on the job: two to four sentences tied to a real trade or workplace task in BC.
2. Key ideas, short and in plain language, with one worked example.
3. Practice: numbered tasks. Each task names its complexity level, for example `**Task 3** (level 2)`. Leave writing space as a blank line of underscores only where a learner writes by hand.
4. Check yourself: three to five questions the learner can answer without the instructor.

## instructor.md (the ACCESS lesson plan)

The blocks come in this order, each with its time:

1. **Opening**: welcome and a hook or short story, the session number and total length.
2. **Objective**: what learners will be able to do, mapped to the components in the front matter.
3. **Pre-assessment**: two questions.
4. **Learning tasks**: a table with the columns `Step | Instructor activities | Learner activities | Resources | Time`. Steps are numbered 1.1, 1.2 … 2.1 …, and each instructor step has a learner activity with the same number. The times add up to the `time` in the front matter.
5. **Post-assessment**: three questions.
6. **Summary**: "During this session we covered:" and a short list.
7. **Sources**: every fact, rule, form number, price, version or screen name the lesson states, with the page it came from and the date it was checked (for example `checked 2026-11-06`).

## answers.md

One section per practice task and check-yourself question: the answer, the steps that lead to it, and the complexity level. For open tasks (a role play, a letter, a plan), the points a good response covers.

## Rules for every lesson

- **True and current.** Every fact is checked against a current official or primary source before it goes in, and listed under Sources in `instructor.md`. Forms, rates, laws, app menus and screen names change: check them now, not from memory. If a fact cannot be checked, leave it out.
- **ACCESS material is reused, others' is not.** The ESAF lessons (the files named in `rebuilds`) were written by ACCESS staff and may be reused and adapted, wording included. Material from anyone else (books, websites, manuals, published exercises, other organizations' documents) is used for topics only: write new text, link to the official page, and quote at most a sentence or two with its source.
- **Practice documents.** When a task needs a workplace document, write an original one for a clearly fictional employer, or send learners to the official public page (for example worksafebc.com, canada.ca, bclaws.gov.bc.ca) with the address written out.
- **No logos or icons copied** from apps or companies. Name the app and link to its official help page.
- **Plain language, Canadian spelling**, short sentences, BC context, trades and workplace examples. Respectful of Indigenous learners: cultural content is attributed to the Nation, person or source it comes from, never invented or generalized.
- **No filler or draft wording**: no "this is a draft", no "to be added", no placeholder text.
- **Order of operations is BEDMAS** wherever it comes up.
- One topic per lesson. Join old lessons that cover the same ground into one lesson.

## Dynamic practice

A lesson can add questions with new numbers each time. Put one raw HTML line in `learner.md`, with a blank line above and below it:

```
<div class="practice" data-gen="numeracy-pert-duration" data-count="4" data-level="1-3"></div>
```

- `data-gen`: the generator id. It starts with the skill folder name (`numeracy-`, `problem-solving-` and so on).
- `data-count`: how many questions, 1 to 20.
- `data-level`: one level, or a range such as `1-3` that rises from the first question to the last.
- `data-form` (optional): one form of a generator that has several, such as `classify` or `order`.
- `data-title` (optional): a heading in place of the generator's own title.

The build adds `brand/practice.js` to the page head when the page has a practice block. The engine loads the generator bank for the skill from `brand/practice/<skill>.js`, so the lesson needs nothing else. Learners get Check, New numbers, Show answer (the worked steps) and New set. Progress is kept in the learner's browser only.

**Generator contract.** A bank file calls `IS4SPractice.register({ id, skill, title, level, levels, forms, make })`. `make(rng, level, opts)` returns one item. `rng()` gives a number from 0 up to 1, with the helpers `rng.int(a, b)`, `rng.pick(list)`, `rng.dec(a, b, dp)`, `rng.step(a, b, s)`, `rng.shuffle(list)`, `rng.sample(list, n)` and `rng.chance(p)`. Use only `rng` for chance, so the same seed always gives the same item. Every item has `type`, `prompt` (HTML, may hold a small table or inline SVG), `steps` (the worked solution, each a `[label, working]` pair), `answerText` and `feedback` (known wrong answers, each with the `hint` to show).

| Type | Fields | Known wrong answer |
|---|---|---|
| `number` | `answer`, `dp`, `tol`, `unit`, `units` (unit words a learner may type) | `{ value, hint }` |
| `choice` | `options`, `answer` (index), `shuffle` | `{ choice, hint }` |
| `multi` | `options`, `answer` (list of indexes) | `{ choice, hint }` chosen, `{ missing, hint }` left out |
| `order` | `items`, written in the right order | `{ pair: [a, b], hint }` when b is put before a |
| `match` | `left`, `right`, `answer` (index into `right` per line) | `{ left, right, hint }` |
| `classify` | `cards`, `buckets`, `answer` (bucket per card) | `{ card, bucket, hint }` |
| `table` | `head`, `rows`, blank cells as `{ answer, dp, tol, unit, units }` | `{ cell, value, hint }` |

**Optional fields.** An item that does not use them is generated exactly as before.

| Field | On | Shape | What it does |
|---|---|---|---|
| `accept` | `number` items and table blank cells | a list of numbers, or of `{ value, tol, note }` | Each value is also right, within its own `tol` or the item's. A `note` is shown under "Right." when that value is typed, for example "You used the rounded CPI. That route is right too." A known wrong answer with the same value is dropped. The key stays `answer`. |
| `ranks` | `order` items | one number per step, in the order `items` is written, never falling, such as `[0, 1, 1, 2]` | Steps with the same rank may change places. A right answer, and Show answer, name them: "‘Rough in the plumbing’ and ‘Hang the HVAC ducts’ can go in either order." A `pair` hint between two steps of the same rank is dropped. Use at least two ranks. |
| `answer` as a list | `classify` cards | per card, a bucket index or a list of bucket indexes, such as `[0, [1, 2], 2]` | Any listed bucket is right for that card. The key, and the default answer text, use the first one listed. A right answer and Show answer name the card and its places. A known wrong answer for a listed bucket is dropped. |
| `level` | any item from `make()` | 1, 2 or 3 | The level the item really is. The question header shows it. Without it, the header shows the level asked for (moved to the nearest level the generator has). |

**Keeping a formula on one line.** On a phone, a formula such as (O + 4M + P) ÷ 6 must not break in the middle. The engine finds short formulas in the prompt, the worked steps and the hints (terms joined by ×, ÷, +, −, -, * or / with a space each side) and keeps each on one line. A line may still break at = signs and before an operator in a formula longer than 24 characters. Text in tables and in order steps is left alone. To mark a formula by hand, write `IS4SPractice.util.nw('(O + 4M + P) ÷ 6')`, which gives `<span class="px-nw">…</span>`. Keep a marked formula to 24 characters or fewer.

**How the page draws long content.**

- Match and classify questions use a drop-down list per line. When any choice is longer than 28 characters, or the screen is narrower than 480 px, the question shows one group of radio buttons per line instead, with the line's text as the group's name. Answers, checking and saved progress are the same either way, and a choice is kept if the screen width changes.
- A table that does not fit its box scrolls sideways inside it. A line above it then says so, and the box takes keyboard focus so the arrow keys scroll it. Numbers in a practice table are never split across lines.
- A chart (an `<svg>` with a `viewBox`, inside `<div class="figure-art">`) scales to the width of its box, but not so far that its smallest text is under 10 px. Then it scrolls like a wide table. To fit a 375 px phone, the smallest text needs a font size of about one thirtieth of the viewBox width or more (21 in a 640-wide viewBox), or a narrower viewBox. The box is 305 px wide on a 375 px screen.

**Typed answers the engine reads.** A minus amount of money may be typed -$20, −$20.00, $-20 or -20 dollars. A percent answer typed as its decimal (0.7 for 70%) gets "You typed a decimal. As a percent that is 70%." instead of "Not yet". If an item has no hint of its own for the value typed, the engine adds one for a missing or extra minus sign, and says what to fix for a comma decimal (37,8) or a space in a big number (2 950). An item whose answer is in percentage points may list `pp` in `units`.

Numbers in text go through `IS4SPractice.util.trim` or `money` so no long decimals show. Order of operations in steps is BEDMAS. All jobs and companies in practice items are fictional, and the same rules as the rest of the lesson apply: no copied text, no placeholder wording.

**Testing.** `node source/practice/test-practice.cjs` generates 500 items for every level and form of every generator and checks that each is well formed, the keyed answer passes, a wrong answer fails, every known wrong answer gets its hint, numbers are finite, text has no long decimals, and choices are unique. `node source/practice/test-practice.cjs --browser` also builds the site and opens every lesson with a practice block, plus a page with every item type, in Chromium. It answers each question with the keyboard and checks console errors, 375 px width, 44 px targets, dark mode, contrast, reduced motion and blocked storage. At 375 px it also checks that each kept-together formula is on one line, that every table or chart wider than the screen has its scroll note, that chart text is at least 10 px, and that match and classify questions use radio buttons. A page of small test generators tries every optional field above in the browser. The pure tests try each of them too, and check that every value in `accept` passes. Screenshots go to the folder in `PRACTICE_SHOTS`.

## Rubrics

A rubric used by two or more lessons is written once, in `skills/rubrics/`, and lessons link to it. `build_pages.py` turns each `.md` file there into a page beside it, and the hub links the folder from its Tools section.

| File | What it holds |
|---|---|
| `index.md` | What a rubric is, the four levels in plain words, how to check your own work, and a list of the rubrics |
| `site-document.md` | Emails, texts, memos, reports, requests and notices, with add-on rows for email, report, site visit, notice and delay notice |
| `short-talk.md` | Toolbox talks, stand-ups, pitches and presentations, with the slide checklist, the practice round, the self-score and the 2-1-2-1 peer card |
| `math-working.md` | Job math, with a "What it means" line for money and decision tasks and add-on rows for a take-off |
| `crew-work.md` | Crew work, with the plan-and-review card and the peer check |
| `site-sketch.md` | A readable-sketch checklist and a safe-layout rubric |
| `find-and-cite.md` | Answers found in drawings, the Building Code or official pages, with the reference |
| `log-and-reflection.md` | Logs, visit notes and look-backs |
| `capstone.md` | How a capstone is marked: how the learner worked, each piece, and the whole job |
| `instructor.md` | The scoring guide. It is an instructor page, locked by the build like every `instructor.html` |
| `rubrics.css` | Turns each rubric table into one card per line on a phone, using the site colour variables |

Each rubric file starts with `title` and `summary` front matter, then the `# ` title and a hidden link to `rubrics.css`. Then come "Use it for" (links to the lessons and capstones that use it), the rubric table, any add-on rows and floor rule, and "Check your own work first" (the same lines as yes or no questions). A rubric table always has five columns, in this order: what is checked (with its weight), Not yet (1), Getting there (2), Job-ready (3), Stands out (4). Other tables on these pages have four columns or fewer.

**One scale for the whole site.** Not yet (1), Getting there (2), Job-ready (3), Stands out (4). Job-ready is the target. Not observed is recorded apart and never scored. A score is the level times the weight on each line, added up. A rubric score is a class result, never a Skills for Success level.

**In a lesson.** Never copy a shared rubric table into a lesson. When a lesson is marked with a shared rubric:

- At the end of `learner.md`, a section `## How your work is checked`, two or three sentences long: which task is checked, a relative link to the rubric page (`../../../rubrics/<slug>.html`), and the add-on row, if one applies.
- At the end of `instructor.md`, a section `## How this is marked`: the link, the tasks it marks, the add-on row or rows, any line that applies only to this task, a link to the scoring guide (`../../../rubrics/instructor.html`), and the reminder "Score only what you saw. Mark a criterion Not observed when the learner did not get to it, never Not yet."

A rubric used by one lesson only (plus at most a capstone that links to it) is written in full in that lesson's `instructor.md` under `## How this is marked`, on the same scale. When a lesson starts or stops using a shared rubric, update the rubric's "Use it for" list too.

## Check all nine skill sections

After adding lessons or rebuilding the site, run:

```sh
python3 source/lessons/check_curriculum.py
python3 -m unittest discover -s source/lessons -p 'test_*.py'
python3 source/check-links.py skills
python3 source/site/build_downloads.py
python3 source/site/test_downloads.py
```

The curriculum check inspects every lesson directory, including folders the page builder would otherwise skip. It requires all three source and HTML roles, complete metadata, valid levels and duration, an instructor Sources section, links from the skill index, and navigation between lesson roles. It also requires the three core chapters for each of the nine skills. A failure exits nonzero.

Passing these checks confirms structural consistency, not factual accuracy, source currency, learning quality, full accessibility, or correctness of every answer. Review those separately. Core chapter corrections belong in the canonical Business curriculum followed by `source/textbook/sync.py`; locally authored lesson corrections belong in their Markdown sources followed by the site build.

The [systematic review record](REVIEW-SYSTEMATIC-2026-11-10.md) lists per-lesson coverage, corrections and remaining verification. Duplicate task numbers and learner/answer task-number parity are now checked automatically; this does not replace reviewing what an answer says.

The download tests compare every packaged lesson and shared asset with current sources, accounting for offline-link rewriting. They reject stale text or assets even when the links still work. Rebuild the packs after source changes and publish the matching ZIPs with the generated pages.
