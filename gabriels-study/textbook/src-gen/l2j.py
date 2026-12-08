"""Level 2, Line J figures."""
import sys, math
from pathlib import Path
sys.path.insert(0, '/tmp/tb')
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level2/figs')
STEEL = '#4A4E54'

# J3 layout for longest length method
f = Fig('j3-longest-length', 'A gas piping layout sized by the longest length method', 420)
f.text(360, 28, 'Longest length method: one layout', 20, 'middle', 'bold')
f.rect(30, 170, 60, 50, fill=GOLD, stroke=INK); f.text(60, 200, 'meter', 12, 'middle', 'bold')
def run(x1, y1, x2, y2, lab, load, size):
    f.line(x1, y1, x2, y2, stroke=STEEL, sw=6)
    mx, my = (x1 + x2) / 2, (y1 + y2) / 2
    f.rect(mx - 46, my - 40 if y1 == y2 else my - 18, 92, 34, fill='#FFFFFF', stroke=LINE, r=4)
    yy = my - 26 if y1 == y2 else my - 4
    f.text(mx, yy, lab, 11, 'middle', 'bold'); f.text(mx, yy + 14, f'{load} ft³/h  {size}', 10, 'middle', fill=RED)
run(90, 195, 230, 195, 'A  10 ft', 205, '1 in')
run(230, 195, 230, 320, 'B  15 ft', 100, '3/4 in')
run(230, 195, 450, 195, 'C  20 ft', 105, '3/4 in')
run(450, 195, 450, 320, 'D  10 ft', 40, '1/2 in')
run(450, 195, 600, 195, 'E  5 ft', 65, '1/2 in')
f.rect(190, 320, 80, 50, fill=PANEL, stroke=INK); f.text(230, 342, 'furnace', 11, 'middle', 'bold'); f.text(230, 358, '100 MBH', 11, 'middle')
f.rect(410, 320, 80, 50, fill=PANEL, stroke=INK); f.text(450, 342, 'water htr', 11, 'middle', 'bold'); f.text(450, 358, '40 MBH', 11, 'middle')
f.rect(600, 170, 80, 50, fill=PANEL, stroke=INK); f.text(640, 192, 'range', 11, 'middle', 'bold'); f.text(640, 208, '65 MBH', 11, 'middle')
f.rect(30, 56, 660, 70, fill=TINT, stroke=GOLD)
f.lines(44, 80, ['Longest run, meter to the farthest outlet: A + C + D = 10 + 20 + 10 = 40 ft.',
                 'Size EVERY section from the 40 ft column, using the load that section carries.'], 13)
f.text(360, 404, 'Example layout. Sizes from the example capacity table in the text, natural gas, 0.5 in. w.c. drop.', 12, 'middle', fill=MUTED)
f.save()

# J3 capacity chart computed from the low pressure formula
f = Fig('j3-capacity-chart', 'Capacity of schedule 40 steel pipe for natural gas against length, from a published low pressure formula', 420)
f.text(360, 28, 'Pipe capacity falls as length grows', 20, 'middle', 'bold')
X0, Y0, W, H = 90, 350, 530, 290
def Q(D, L, dH=0.5, Cr=0.6094): return 2313 * D ** 2.623 * (dH / (Cr * L)) ** 0.541
def px(L): return X0 + (L - 10) / 90 * W
def py(q): return Y0 - (math.log10(q) - math.log10(40)) / (math.log10(1500) - math.log10(40)) * H
f.line(X0, Y0, X0 + W, Y0); f.line(X0, Y0, X0, Y0 - H)
for L in (10, 20, 40, 60, 80, 100):
    f.text(px(L), Y0 + 16, str(L), 11, 'middle', fill=MUTED)
for q in (50, 100, 200, 500, 1000):
    f.line(X0, py(q), X0 + W, py(q), stroke='#EFEAE4', sw=1); f.text(X0 - 6, py(q) + 4, str(q), 11, 'end', fill=MUTED)
f.text(X0 + W / 2, Y0 + 38, 'length, ft', 13, 'middle'); f.text(X0 + 4, Y0 - H - 8, 'ft³/h (log scale)', 12, 'start')
for (lab, d), col in zip((('1/2 in', 0.622), ('3/4 in', 0.824), ('1 in', 1.049), ('1-1/4 in', 1.380)), (RED, GOLD, BLUE, INK)):
    pts = [(px(L), py(Q(d, L))) for L in range(10, 101, 2)]
    f.path('M ' + ' L '.join(f'{a:.1f} {b:.1f}' for a, b in pts), stroke=col, sw=3)
    f.text(pts[-1][0] + 6, pts[-1][1] + 4, lab, 12, 'start', 'bold', col)
f.text(360, 404, 'Computed for a 0.5 in. w.c. drop. On the job use the B149.1 table for the gas, pressure and drop.', 12, 'middle', fill=MUTED)
f.save()

# J9 direct vs indirect fired
f = Fig('j9-direct-indirect', 'Direct fired, indirect fired and direct vent appliances compared', 400)
f.text(360, 28, 'Direct fired, indirect fired and direct vent', 20, 'middle', 'bold')
cards = [('Direct fired', ['Burner sits in the', 'airstream. Products of', 'combustion go into the', 'heated space with the air.', 'Make-up air heaters for', 'well ventilated spaces.']),
         ('Indirect fired', ['A heat exchanger keeps', 'the products separate.', 'They leave by a vent.', 'Furnaces, unit heaters,', 'rooftop units, boilers.', 'Heat exchanger must be sound.']),
         ('Direct vent', ['Sealed combustion. Air', 'comes from outdoors and', 'products go outdoors', 'through its own pipes.', 'No room air used, so not', 'affected by house pressure.'])]
for i, (h, rows) in enumerate(cards):
    x = 24 + i * 228
    f.rect(x, 50, 216, 336, fill=PANEL if i != 1 else TINT)
    f.text(x + 108, 76, h, 16, 'middle', 'bold', RED)
    cx = x + 108
    f.rect(cx - 60, 110, 120, 80, fill='#FFFFFF', stroke=INK)
    if i == 0:
        f.line(cx - 90, 145, cx + 90, 145, stroke=BLUE, sw=3, arrow=True)
        f.path(f'M {cx-10} 160 Q {cx} 130 {cx+10} 160 Z', stroke=RED, fill='#FFEBB2', sw=2)
        f.text(cx, 206, 'air and products together', 10, 'middle')
    elif i == 1:
        f.rect(cx - 30, 120, 60, 50, fill='#FAE8E9', stroke=RED)
        f.line(cx - 90, 182, cx + 90, 182, stroke=BLUE, sw=3, arrow=True)
        f.line(cx, 120, cx, 92, stroke=RED, sw=3, arrow=True)
        f.text(cx, 206, 'products to the vent', 10, 'middle')
    else:
        f.line(cx + 40, 110, cx + 40, 88, stroke=RED, sw=3, arrow=True)
        f.line(cx - 40, 88, cx - 40, 110, stroke=BLUE, sw=3, arrow=True)
        f.text(cx, 206, 'both pipes to outdoors', 10, 'middle')
    f.lines(x + 14, 236, rows, 12, gap=20)
f.save()
print('ok')
