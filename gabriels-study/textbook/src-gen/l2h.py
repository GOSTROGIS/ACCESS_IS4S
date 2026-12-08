"""Level 2, Line H figures."""
import sys, math
from pathlib import Path
sys.path.insert(0, '/tmp/tb')
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level2/figs')
COP = '#B5651D'

# H2 piping practice
f = Fig('h2-piping-practice', 'Low temperature piping practice: slope, traps, supports, seismic bracing, insulation and labels', 470)
f.text(360, 28, 'Running the lines for a freezer', 20, 'middle', 'bold')
f.rect(30, 60, 200, 250, fill='#DDE8FF', stroke=INK, sw=4); f.text(130, 84, 'freezer', 14, 'middle', 'bold', BLUE)
f.rect(60, 100, 140, 50, fill='#FFFFFF', stroke=BLUE); f.text(130, 130, 'evaporator', 12, 'middle', 'bold')
# suction leaving evap, trap, riser up to roof unit
f.path('M 200 120 L 260 120 L 260 330 Q 260 350 280 350 Q 300 350 300 330 L 300 90 L 640 110', stroke=BLUE, sw=7)
f.path('M 200 120 L 260 120 L 260 330 Q 260 350 280 350 Q 300 350 300 330 L 300 90 L 640 110', stroke='#1A1512', sw=1, dash='2 6')
f.text(320, 200, 'riser: size for', 12, 'start', 'bold', BLUE); f.text(320, 216, 'oil return velocity', 12, 'start', 'bold', BLUE)
f.text(282, 376, 'trap at the', 11, 'middle'); f.text(282, 390, 'riser foot', 11, 'middle')
f.text(470, 68, 'horizontal: slopes down toward compressor', 12, 'middle', 'bold')
f.rect(640, 70, 60, 80, fill=TINT, stroke=GOLD); f.text(670, 116, 'CU', 13, 'middle', 'bold')
for x in (380, 470, 560):
    y = 90 + (x - 300) / 340 * 20
    f.line(x, y - 26, x, y - 6, stroke=MUTED, sw=3)
    f.rect(x - 10, y - 8, 20, 16, fill='none', stroke=INK, sw=2, r=2)
f.line(470, 80, 430, 52, stroke=RED, sw=2); f.text(426, 50, 'seismic brace', 11, 'end', 'bold', RED)
f.text(560, 140, 'supports at specified spacing', 11, 'middle')
f.rect(480, 160, 110, 22, fill='#FFFFFF', stroke=INK, r=3); f.text(535, 175, 'SUCTION  R-448A', 10, 'middle', 'bold')
f.line(596, 171, 630, 171, stroke=INK, sw=2, arrow=True)
f.text(535, 198, 'label with contents and flow', 11, 'middle')
f.rect(30, 400, 670, 60, fill=TINT, stroke=GOLD)
f.lines(44, 422, ['Insulate the whole suction line with closed cell insulation, seal every joint, and keep insulation continuous', 'through supports so the line does not sweat or frost. Drain lines inside a freezer are heat traced and pitched.'], 12)
f.save()

# H2 velocity guide
f = Fig('h2-velocities', 'Typical design velocity ranges for refrigerant lines', 360)
f.text(360, 28, 'Line velocities: the design window', 20, 'middle', 'bold')
X0, W = 220, 460
def vx(fpm): return X0 + fpm / 4500 * W
for fpm in range(0, 4501, 500):
    f.line(vx(fpm), 60, vx(fpm), 290, stroke='#EFEAE4', sw=1)
    f.text(vx(fpm), 306, str(fpm), 10, 'middle', fill=MUTED)
f.text(X0 + W / 2, 326, 'feet per minute (divide by 197 for m/s)', 12, 'middle')
bars = [('Suction riser', 1000, 4000, BLUE, 'oil must be lifted'),
        ('Horizontal suction', 500, 4000, BLUE, 'oil carried along'),
        ('Discharge line', 500, 3500, RED, 'noise above the top'),
        ('Liquid line', 100, 300, GOLD, 'hammer and flashing')]
for i, (lab, lo, hi, col, note) in enumerate(bars):
    y = 80 + i * 52
    f.text(X0 - 10, y + 16, lab, 13, 'end', 'bold')
    f.rect(vx(lo), y, vx(hi) - vx(lo), 24, fill=col, stroke=INK, r=4)
    f.text(vx(hi) + 8, y + 16, note, 11, 'start', fill=MUTED)
f.text(360, 350, 'Typical guide values only. Size lines from the manufacturer tables, which also limit pressure drop.', 12, 'middle', fill=MUTED)
f.save()

# H2 evacuation and decay
f = Fig('h2-evacuation', 'Evacuation to a target vacuum followed by a standing decay test', 400)
f.text(360, 28, 'Evacuation and decay test', 20, 'middle', 'bold')
X0, Y0, W, H = 90, 330, 560, 260
f.line(X0, Y0, X0 + W, Y0); f.line(X0, Y0, X0, Y0 - H)
f.text(X0 + W / 2, Y0 + 34, 'time', 13, 'middle'); f.text(X0 + 4, Y0 - H - 10, 'microns (log scale)', 12, 'start')
def my(mic): return Y0 - (math.log10(mic) - 2) / (math.log10(20000) - 2) * H
for mic in (100, 500, 1000, 5000, 20000):
    f.line(X0, my(mic), X0 + W, my(mic), stroke='#EFEAE4', sw=1); f.text(X0 - 6, my(mic) + 4, str(mic), 10, 'end', fill=MUTED)
pump = [(X0 + t * 5, my(max(250, 20000 * math.exp(-t / 14)))) for t in range(0, 64)]
f.path('M ' + ' L '.join(f'{a:.1f} {b:.1f}' for a, b in pump), stroke=INK, sw=3)
xi = pump[-1][0]
f.line(xi, 60, xi, Y0, stroke=MUTED, sw=1, dash='4 3'); f.text(xi, 54, 'isolate pump', 11, 'middle', 'bold')
good = [(xi + t * 4, my(250 + 220 * (1 - math.exp(-t / 10)))) for t in range(0, 61)]
bad = [(xi + t * 4, my(250 + 60 * t)) for t in range(0, 61)]
wet = [(xi + t * 4, my(250 + 2200 * (1 - math.exp(-t / 12)))) for t in range(0, 61)]
f.path('M ' + ' L '.join(f'{a:.1f} {b:.1f}' for a, b in good), stroke=GREEN, sw=3)
f.path('M ' + ' L '.join(f'{a:.1f} {b:.1f}' for a, b in wet), stroke=GOLD, sw=3)
f.path('M ' + ' L '.join(f'{a:.1f} {b:.1f}' for a, b in bad), stroke=RED, sw=3)
f.text(good[-1][0] - 4, good[-1][1] + 18, 'levels off low: tight and dry', 11, 'end', 'bold', GREEN)
f.text(wet[-1][0] - 4, wet[-1][1] - 8, 'levels off high: moisture', 11, 'end', 'bold', '#8A6400')
f.text(bad[-1][0] - 4, bad[-1][1] - 8, 'keeps rising: a leak', 11, 'end', 'bold', RED)
f.text(360, 384, 'Example shapes. Target and hold time come from the manufacturer and the job specification.', 12, 'middle', fill=MUTED)
f.save()

# H2 glide: zeotropic vs azeotropic
f = Fig('h2-glide', 'Temperature glide of a zeotropic blend compared with an azeotrope in the evaporator', 400)
f.text(360, 28, 'Zeotropic glide: why charge as liquid', 20, 'middle', 'bold')
f.rect(30, 56, 320, 230, fill=PANEL)
f.text(190, 82, 'Azeotrope (R-507A)', 15, 'middle', 'bold')
f.line(60, 180, 320, 180, stroke=BLUE, sw=5)
f.text(190, 170, 'boils at one temperature', 12, 'middle', 'bold', BLUE)
f.text(190, 210, 'about -21 °C at 300 kPa abs', 12, 'middle')
f.text(190, 250, 'Behaves like a single refrigerant.', 12, 'middle')
f.rect(370, 56, 320, 230, fill=TINT, stroke=GOLD)
f.text(530, 82, 'Zeotrope (R-448A)', 15, 'middle', 'bold')
f.line(400, 220, 660, 165, stroke=RED, sw=5)
f.text(400, 240, 'bubble point', 12, 'start', 'bold', BLUE); f.text(400, 256, '-31.1 °C', 12, 'start')
f.text(660, 154, 'dew point  -24.7 °C', 12, 'end', 'bold', RED)
f.text(530, 112, 'at 200 kPa abs: glide about 6 K', 12, 'middle', 'bold')
f.rect(30, 300, 660, 90, fill='#FFFFFF', stroke=LINE)
f.lines(44, 322, ['Charge zeotropes as LIQUID from the cylinder, so the blend enters at its proper composition.',
                  'Meter liquid slowly into the suction side through a restrictor, or into the liquid line.',
                  'Superheat: use the DEW point.  Subcooling: use the BUBBLE point.', 'Glide values calculated with CoolProp. Use the manufacturer PT chart on the job.'], 12)
f.save()

# H3 field wiring terminal board
f = Fig('h3-field-wiring', 'Field wiring between a freezer evaporator, the defrost control and the condensing unit', 440)
f.text(360, 28, 'Field wiring a walk-in freezer', 20, 'middle', 'bold')
blocks = [(40, 'Evaporator', ['fans', 'defrost heaters', 'DTFD switch', 'drain heat trace']),
          (280, 'Defrost control', ['N (normal) out', 'D (defrost) out', 'termination in', 'clock / schedule']),
          (520, 'Condensing unit', ['contactor', 'HP / LP / oil', 'LLSV supply', 'crankcase heat'])]
for x, h, rows in blocks:
    f.rect(x, 60, 180, 200, fill=PANEL)
    f.text(x + 90, 86, h, 14, 'middle', 'bold')
    for i, r in enumerate(rows):
        y = 116 + i * 34
        f.rect(x + 14, y - 14, 20, 20, fill='#FFFFFF', stroke=INK, r=2); f.text(x + 24, y + 1, str(i + 1), 10, 'middle', 'bold')
        f.text(x + 42, y + 1, r, 12)
for y, col in ((116, BLUE), (150, RED), (184, GOLD)):
    f.line(220, y, 294, y, stroke=col, sw=3); f.line(460, y, 534, y, stroke=col, sw=3)
f.text(257, 108, 'labelled', 10, 'middle'); f.text(497, 108, 'labelled', 10, 'middle')
f.rect(40, 280, 660, 140, fill='#FFFFFF', stroke=LINE)
f.lines(56, 304, ['Before power on: check every termination against the diagram and tug test it.',
                  'Check the load of each circuit against the control contact ratings (line or pilot duty).',
                  'Heaters and heat trace on their own fused circuit as the diagram shows.',
                  'Class 2 control wiring kept apart from power wiring.',
                  'Label both ends of every wire with its terminal number.'], 12, gap=22)
f.save()
print('ok')
