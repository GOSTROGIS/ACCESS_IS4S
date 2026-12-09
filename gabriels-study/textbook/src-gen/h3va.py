"""Level 1, H3 figure: checking a 24 V control transformer against its connected load.
I = VA / E from Herman, Industrial Motor Control, chapter 6. The 85 to 110 percent coil voltage window is the NEMA figure
quoted in Herman, chapter 5. Coil VA values and the 40 VA rating are illustrative, read the nameplates on the job."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level1/figs')
f = Fig('h3-transformer-va', 'Adding up the 24 V control load against the transformer rating', 440)
f.text(360, 28, 'Is the 24 V transformer big enough?', 18, 'middle', 'bold')

# transformer
f.rect(20, 50, 190, 170, fill='#FFFFFF', stroke=LINE, r=4)
f.rect(55, 80, 120, 80, fill='#D9D4CE', stroke=INK, sw=2, r=4)
f.text(115, 110, 'Class 2', 13, 'middle', 'bold')
f.text(115, 128, 'transformer', 13, 'middle', 'bold')
f.text(115, 148, '120 V to 24 V', 12, 'middle')
f.text(115, 186, 'nameplate 40 VA', 13, 'middle', 'bold', fill=BLUE)
f.text(115, 205, 'I max = 40 ÷ 24 = 1.67 A', 12, 'middle', fill=BLUE)

# loads table
f.rect(230, 50, 470, 170, fill='#FFFFFF', stroke=LINE, r=4)
f.text(250, 74, 'Connected 24 V load (sealed VA, illustrative)', 13, 'start', 'bold')
rows = [('Compressor contactor coil', '7 VA'), ('Indoor fan relay coil', '4 VA'),
        ('Reversing valve solenoid', '9 VA'), ('Thermostat', '2 VA')]
y = 100
for name, va in rows:
    f.text(250, y, name, 12, 'start'); f.text(680, y, va, 12, 'end', 'bold')
    f.line(250, y + 7, 680, y + 7, stroke=LINE, sw=1)
    y += 24
f.text(250, y + 6, 'Total', 13, 'start', 'bold'); f.text(680, y + 6, '22 VA', 13, 'end', 'bold', fill=RED)

# capacity bar
f.rect(20, 236, 680, 92, fill=PANEL, stroke=LINE, r=4)
f.text(40, 260, 'Load compared with the rating', 13, 'start', 'bold')
x0, w = 40, 560
f.rect(x0, 272, w, 26, fill='#FFFFFF', stroke=INK, sw=1.5)
f.rect(x0, 272, w * 22 / 40, 26, fill=GOLD, stroke='none')
f.text(x0 + w * 22 / 40 - 6, 290, '22 VA', 12, 'end', 'bold')
f.text(x0 + w - 6, 290, '40 VA', 12, 'end', 'bold', fill=BLUE)
f.text(x0 + w + 10, 290, '55 %', 13, 'start', 'bold', fill=GREEN)
f.text(40, 316, 'Load current = 22 ÷ 24 = 0.92 A, under the 1.67 A the transformer can supply', 12, 'start', fill=MUTED)

# coil voltage window
f.rect(20, 340, 680, 92, fill='#FFFFFF', stroke=LINE, r=4)
f.text(40, 364, 'Voltage at the coil under load (NEMA 85 to 110 % of rated)', 13, 'start', 'bold')
f.line(60, 398, 660, 398, stroke=INK, sw=2)
lo, hi = 60 + 600 * (20.4 - 18) / 10, 60 + 600 * (26.4 - 18) / 10
f.rect(lo, 388, hi - lo, 20, fill=TINT, stroke=GREEN, sw=1.5)
for v in (18, 20, 22, 24, 26, 28):
    xx = 60 + 600 * (v - 18) / 10
    f.line(xx, 394, xx, 402, stroke=INK, sw=1.5); f.text(xx, 422, f'{v} V', 11, 'middle', fill=MUTED)
f.text(lo, 382, '20.4 V', 11, 'middle', 'bold', fill=GREEN)
f.text(hi, 382, '26.4 V', 11, 'middle', 'bold', fill=GREEN)
f.text((lo + hi) / 2, 382, 'coil seals properly', 11, 'middle', fill=GREEN)
f.save()
