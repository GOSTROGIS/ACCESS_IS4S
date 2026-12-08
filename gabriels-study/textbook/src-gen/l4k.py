"""Level 4, Line K figures. Values are the worked examples and cited tables in 06-k.md."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level4/figs')


def box(f, x, y, w, h, t, sub=None, fill=PANEL, stroke=INK):
    f.rect(x, y, w, h, fill=fill, stroke=stroke, r=4)
    f.text(x + w / 2, y + h / 2 + (0 if sub else 5), t, 11, 'middle', 'bold')
    if sub:
        f.text(x + w / 2, y + h / 2 + 16, sub, 9, 'middle', fill=MUTED)


# pressure test
f = Fig('k3-test', 'Stage 1 pressure test assembly and gauge range rule', 420)
f.text(360, 28, 'Stage 1 pressure test (before appliances)', 19, 'middle', 'bold')
f.line(120, 200, 600, 200, stroke=INK, sw=6)
f.line(380, 200, 380, 320, stroke=INK, sw=6)
for x, y in [(600, 200), (380, 320)]:
    f.rect(x - 4, y - 10, 16, 20, fill=RED, stroke=INK, r=2)
f.text(610, 185, 'capped', 10, 'start', fill=RED)
f.text(395, 330, 'capped', 10, 'start', fill=RED)
f.circle(160, 130, 40, fill='#FFFFFF', stroke=INK)
f.text(160, 128, '15 psi', 12, 'middle', 'bold')
f.text(160, 145, '0 to 30 psi', 9, 'middle')
f.line(160, 170, 160, 200, stroke=INK, sw=3)
f.rect(150, 176, 20, 10, fill=GOLD, stroke=INK, r=1)
f.text(180, 186, 'gauge shut-off', 9, 'start')
box(f, 30, 230, 100, 50, 'air or N₂', 'never oxygen')
f.line(80, 230, 130, 200, stroke=BLUE, sw=2, arrow=True)
f.rect(430, 240, 270, 150, fill=TINT, stroke=GOLD, r=4)
for i, t in enumerate(['Gauge rules (SkilledTradesBC):', 'at least 3 in (75 mm) dial', 'range over 115%, not over 300% of test', '15 psi test: over 17.25, not over 45', 'increments 2 psig or 2% of range max', 'test pressure in middle third']):
    f.text(445, 265 + i * 22, t, 11, 'start', 'bold' if i == 0 else None)
f.text(360, 408, 'Test pressure and duration from the B149.1 table for the system pressure, size and length.', 10, 'middle', fill=MUTED)
f.save()

# orifice
f = Fig('k3-orifice', 'Burner orifice sizing worked example', 420)
f.text(360, 28, 'Orifice sizing (worked example 1)', 19, 'middle', 'bold')
S = 1000  # px per inch
cx, cy = 200, 210
for d, c, lab, dy in [(0.086, LINE, '#44  0.0860 in', -95), (0.0840, GOLD, 'required 0.0840 in', 0), (0.082, BLUE, '#45  0.0820 in', 95)]:
    f.circle(cx, cy + dy, d * S / 2, fill=c, stroke=INK)
    f.text(cx + 80, cy + dy + 5, lab, 12, 'start', 'bold')
f.text(cx, 370, 'drawn greatly enlarged, same scale', 10, 'middle', fill=MUTED)
f.rect(400, 80, 300, 260, fill=TINT, stroke=GOLD, r=4)
for i, t in enumerate(['80 000 Btu/h, 4 burners, NG', 'Q = 20 ft³/h per orifice', 'K = 0.9, ΔP = 3.5 in. w.c., Sg 0.6', 'A = Q ÷ (1658.5 K) × √(Sg ÷ ΔP)', 'A = 0.005548 in²', 'D = √(A ÷ 0.7854) = 0.0840 in', 'between #45 and #44: use the', 'manufacturer table, then clock']):
    f.text(415, 108 + i * 28, t, 12, 'start', 'bold' if i in (3, 5) else None)
f.text(360, 400, 'Orifice flow formula from the SkilledTradesBC gas text. Example values.', 10, 'middle', fill=MUTED)
f.save()

# purge thresholds
f = Fig('k3-purge', 'Inert gas purge thresholds by pipe size', 420)
f.text(360, 28, 'Inert gas purge required above these lengths', 19, 'middle', 'bold')
rows = [('2-1/2 to under 3 in', 50), ('3 to under 4 in', 30), ('4 to under 6 in', 15), ('6 to under 8 in', 10), ('over 8 in', 0)]
for i, (n, L) in enumerate(rows):
    y = 80 + i * 58
    f.text(200, y + 24, n, 12, 'end', 'bold')
    if L:
        f.rect(215, y, L * 9, 36, fill=BLUE, stroke=INK, r=0)
        f.text(225 + L * 9, y + 24, '%d ft' % L, 12, 'start', 'bold')
    else:
        f.rect(215, y, 450, 36, fill=RED, stroke=INK, r=0)
        f.text(440, y + 24, 'any length', 12, 'middle', 'bold', fill='#FFFFFF')
f.text(360, 392, 'B149.1-20 Table 6.4 as reproduced by Enbridge Gas. Use the edition in force.', 10, 'middle', fill=MUTED)
f.save()

# analyzer
f = Fig('k5-analyzer', 'Flue gas sampling point and readings', 420)
f.text(360, 28, 'Combustion analysis (worked example 4)', 19, 'middle', 'bold')
box(f, 60, 220, 160, 160, 'appliance', 'heat exchanger')
f.rect(125, 120, 30, 100, fill=LINE, stroke=INK, r=0)
f.rect(110, 95, 60, 25, fill=LINE, stroke=INK, r=2)
f.text(180, 102, 'draft hood:', 10, 'start')
f.text(180, 116, 'dilution air enters', 10, 'start')
f.rect(125, 40, 30, 55, fill=LINE, stroke=INK, r=0)
f.line(155, 160, 330, 160, stroke=RED, sw=3)
f.circle(140, 160, 6, fill=RED, stroke=INK)
f.text(230, 240, 'sample here: after the heat', 10, 'start', 'bold', fill=RED)
f.text(230, 254, 'exchanger, before dilution air', 10, 'start', 'bold', fill=RED)
f.rect(330, 110, 140, 110, fill='#0b1a10', stroke=INK, r=6)
for i, t in enumerate(['O₂  6.0 %', 'CO  40 ppm', 'COaf 56 ppm']):
    f.text(400, 145 + i * 28, t, 14, 'middle', 'bold', fill='#7dff9a')
f.rect(490, 100, 220, 220, fill=TINT, stroke=GOLD, r=4)
for i, t in enumerate(['CO air free:', 'CO × 20.9 ÷ (20.9 − O₂)', '40 × 20.9 ÷ 14.9 = 56.1', '', 'Start analyzer in clean air', 'Select the fuel', 'Compare with the', "manufacturer's values"]):
    f.text(505, 125 + i * 24, t, 11, 'start', 'bold' if i in (0, 2) else None)
f.save()
fig.sheet(['k3-test', 'k3-orifice', 'k3-purge', 'k5-analyzer'], '/tmp/l4k.png', 2)
