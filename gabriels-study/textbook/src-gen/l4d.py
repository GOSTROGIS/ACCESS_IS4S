"""Level 4, Line D figures. Content from the 2024 Red Seal Occupational Standard, task A-3."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level4/figs')

f = Fig('d1-people', 'The people a mechanic communicates with and what each needs', 420)
f.text(360, 28, 'Who you communicate with on a job', 19, 'middle', 'bold')
f.circle(360, 220, 62, fill=GOLD)
f.text(360, 215, 'you', 16, 'middle', 'bold')
f.text(360, 235, 'the mechanic', 11, 'middle')
ppl = [(130, 90, 'Client', 'what is wrong, cost, when'), (590, 90, 'Other trades', 'who does what, where, when'),
       (90, 230, 'Supplier', 'exact part and model'), (630, 230, 'Manufacturer rep', 'readings and conditions'),
       (150, 360, 'Engineer', 'design specifications'), (570, 360, 'Inspector (AHJ)', 'code and permit compliance')]
for x, y, t, s in ppl:
    f.line(360 + (x - 360) * 0.33, 220 + (y - 220) * 0.33, x + (360 - x) * 0.25, y + (220 - y) * 0.25, stroke=LINE, sw=3)
    f.rect(x - 85, y - 30, 170, 60, fill='#FFFFFF', stroke=INK, r=6)
    f.text(x, y - 6, t, 13, 'middle', 'bold')
    f.text(x, y + 14, s, 10, 'middle', fill=MUTED)
f.text(360, 408, 'Listen actively, ask open then closed questions, and give feedback that is specific.', 12, 'middle')
f.save()

f = Fig('d2-mentoring', 'The RSOS mentoring steps from objective to full independence', 360)
f.text(360, 28, 'Mentoring a skill (RSOS A-3.02)', 19, 'middle', 'bold')
steps = [('Objective', 'what and why'), ('Demonstrate', 'explain, show'), ('Guided', 'mentor beside'),
         ('Limited independence', 'mentor near'), ('Full independence', 'mentor checks')]
for i, (t, s) in enumerate(steps):
    x = 30 + i * 136
    y = 215 - i * 36
    f.rect(x, y, 124, 360 - 70 - y, fill=GOLD if i > 1 else PANEL, stroke=INK, r=4)
    f.text(x + 62, y + 24, t, 11 if len(t) > 12 else 13, 'middle', 'bold')
    f.text(x + 62, y + 42, s, 10, 'middle', fill=MUTED)
f.line(40, 305, 690, 305, stroke=BLUE, sw=2, arrow=True)
f.text(365, 325, 'encouragement, feedback and follow-up at every step', 12, 'middle', 'bold', fill=BLUE)
f.text(365, 345, 'Practice is set up so it is safe. Questions are always welcome.', 11, 'middle', fill=MUTED)
f.save()
fig.sheet(['d1-people', 'd2-mentoring'], '/tmp/l4d.png', 1)
