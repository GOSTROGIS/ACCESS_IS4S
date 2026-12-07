# Gabriel's HVAC textbook, Level 1: authoring spec

Reader: a BC Refrigeration and Air Conditioning Mechanic apprentice studying for the Level 1
Standardized Level Exam (no code book), and Gabriel, an instructor. The book is pedagogical,
verbose and visual: it teaches, it does not just list. Original writing only. Never copy
sentences from any textbook (Althouse, Dossat, CSA and so on). Explain in your own words.

## Source of truth for scope
/tmp/tb/level1_outline.json: every Level 1 competency with objectives, learning tasks and
content bullets from the SkilledTradesBC program outline. Every learning task and every
content bullet of your competencies must be taught somewhere in your section.

## Accuracy (Gabriel's rule: never fabricate, always verify)
- Canadian and BC practice. Metric and imperial both where the trade uses both.
- Do not invent code clause numbers, table numbers, numeric code limits or regulation section
  numbers. If you state a code or regulation fact, be certain or verify it with web search.
  The Exa and Parallel search tools work. WebSearch may be blocked by a hook.
  Otherwise describe the concept and tell the reader to check the current code.
- Compute every worked example and practice answer in python. Show units at every step.
- Verify refrigerant facts (PT values, safety groups, GWP, ODP) before stating them.

## Files you write
- Markdown: /home/claude/access_is4s/gabriels-study/textbook/level1/src/<file>.md
  (file names are assigned in your task). Pandoc markdown.
- Figures: /home/claude/access_is4s/gabriels-study/textbook/level1/figs/<compid>-<slug>.svg
  for example e1-series-circuit.svg. Lowercase, hyphens.

## Markdown structure (exactly)
Each competency is one level-2 section. A level-1 heading appears only once per chapter,
for the line title, and only in the file that starts the chapter (your task says which).

```
# Line E · Apply electrical concepts {#line-e}

Short chapter introduction (2 to 4 paragraphs).

## E1 · Use the principles of electricity and electronics {#e1}

::: {.objectives}
**After this section you can:**

- objective in plain words
:::

::: {.keyterms}
**Key terms:** conductor, insulator, ohm
:::

### Topic heading {#e1-topic}

Teaching text. Short paragraphs. Build from basics. Analogies welcome.

![Caption that teaches: what to look at in the figure.](../figs/e1-series-circuit.svg){#fig:e1-series width=90%}

::: {.example}
**Worked example 1.** Problem statement.

Step 1 ...  
Step 2 ... with math $R_T = R_1 + R_2 = 10\ \Omega + 20\ \Omega = 30\ \Omega$

**Answer:** ...
:::

::: {.safety}
**Safety.** ...
:::

::: {.tip}
**Field tip.** ...
:::

::: {.exam}
**Exam focus.** What the exam tends to test here and the classic trap.
:::

::: {.check}
**Check your understanding**

1. Question?
2. Question?
:::

::: {.answers}
**Answers:** 1. ... 2. ...
:::
```

Rules:
- Use the box classes only as shown: objectives, keyterms, example, safety, tip, exam, check, answers.
- Math: pandoc TeX math in $...$ (inline) or $$...$$ (display). Keep the LaTeX simple
  (\frac, \times, \Delta, \Omega, ^, _, \sqrt, \text{}).
- Tables: pipe tables with a header row, at most 6 columns.
- No raw HTML. No semicolons and no em or en dashes anywhere, in body text, captions, SVG text
  or comments (a write hook rejects them). Use commas, periods, colons or "to" for ranges.
  The hook may also reject some words and suggest plainer ones: just take its suggestion.
- Ids: {#e1}, {#e1-ohms-law}, figures {#fig:e1-...}. All unique.
- Length: about 900 to 2,500 words per competency by weight (exam questions and task count).
  Heavy ones (C1, C8, E1 to E4, H1, H2) can run longer.
- Each competency: objectives, key terms, teaching sections covering every learning task,
  at least 2 figures (heavy competencies 4 to 8), worked examples wherever there is math,
  safety notes where relevant, an exam focus box, 4 to 8 check questions with answers.

## Figure (SVG) style, strict
- Hand-written SVG 1.1: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 H" width="720" height="H">`
  with H from 240 to 560. First child is a `<title>`. No external images, no scripts, no filters,
  font-family="Arial, Helvetica, sans-serif" only.
- First drawn element: `<rect width="720" height="H" fill="#FFFFFF"/>`.
- Colours: ink #1A1512, muted #625D58, grid and outline #CFC8C1, panel fills #F7F4F1 or #FFF8E6,
  accent gold #FFBC00, red #D2181F (high pressure, hot, danger, L1), blue #16338C (low
  pressure, cold), green #1D5E2C (ground, OK).
  Refrigerant pipes: discharge solid red, liquid red dashed (stroke-dasharray 14 6), suction
  solid blue, after the metering device blue dashed (10 5). Arrows show flow direction.
- Label text 13 to 16 px. Headings inside the art 18 to 20 px bold. Never below 12 px.
  Keep text inside the viewBox with no overlaps.
- Electrical schematics: ladder diagrams with the L1 rail at left and the L2 or N rail at right,
  horizontal rungs, loads at the right end of a rung (circle with a letter: M motor, CR coil,
  etc.), switches and contacts to the left, NO contacts as two short parallel bars, NC with a
  diagonal slash, resistors as zigzags, fuses as small rectangles, transformers as two coils,
  the ground symbol. Label every component. North American (NEMA and CSA style) symbols.
- Cutaways and equipment: simple flat shapes with leader-line labels, clean and readable.
- After writing each SVG, render it: `rsvg-convert -w 1440 file.svg -o /tmp/<name>.png` and look at
  the PNG with the Read tool. Fix overlaps or clipped text. Do this for every figure.

## Build check
After writing run: cd /home/claude/access_is4s/gabriels-study/textbook && python3 build.py --check
It validates markdown and figure links. Fix every error it reports for your files.
Do not edit build.py, other authors' files, or anything outside your assigned files and
figures. Do not commit.
