"""Level 1, E4 figure: setting a low pressure control from R-134a saturation data.
Saturation pressures are dew point values from CoolProp 8.1.0, converted to gauge by subtracting 101.325 kPa.
Box range and the 10 K evaporator difference are illustrative example values."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level1/figs')

PT = [(-15, 62.6), (-14, 69.5), (-13, 76.6), (-12, 83.9), (-11, 91.5), (-10, 99.3), (-9, 107.3), (-8, 115.6),
      (-7, 124.2), (-6, 133.0), (-5, 142.0), (-4, 151.4), (-3, 161.0), (-2, 170.8), (-1, 181.0), (0, 191.5),
      (1, 202.2), (2, 213.3), (3, 224.7), (4, 236.3), (5, 248.3), (6, 260.7), (7, 273.3), (8, 286.3),
      (9, 299.6), (10, 313.3)]

f = Fig('e4-pt-setting', 'Setting a low pressure control from R-134a saturation pressures', 525)
f.text(360, 28, 'Low pressure control used as a temperature control (R-134a)', 18, 'middle', 'bold')

X0, X1, Y0, Y1 = 110, 640, 440, 70
X = lambda t: X0 + (t + 15) * (X1 - X0) / 25
Y = lambda p: Y0 - p * (Y0 - Y1) / 320

f.rect(X(1), Y1, X(4) - X(1), Y0 - Y1, fill=TINT, stroke='none')
f.text((X(1) + X(4)) / 2, Y1 + 16, 'box air', 11, 'middle', 'bold', fill=MUTED)
f.text((X(1) + X(4)) / 2, Y1 + 30, '1 to 4 °C', 11, 'middle', fill=MUTED)

for p in range(0, 321, 40):
    f.line(X0, Y(p), X1, Y(p), stroke=LINE, sw=1)
    f.text(X0 - 8, Y(p) + 4, str(p), 11, 'end', fill=MUTED)
for t in range(-15, 11, 5):
    f.line(X(t), Y0, X(t), Y0 + 5, stroke=INK, sw=1)
    f.text(X(t), Y0 + 20, f'{t}', 11, 'middle', fill=MUTED)
f.line(X0, Y0, X1, Y0, stroke=INK, sw=1.5)
f.line(X0, Y0, X0, Y1, stroke=INK, sw=1.5)
f.text((X0 + X1) / 2, Y0 + 42, 'Saturation temperature, °C', 13, 'middle', 'bold')
f.text(40, (Y0 + Y1) / 2, 'kPa gauge', 13, 'middle', 'bold')

d = 'M ' + ' L '.join(f'{X(t):.1f} {Y(p):.1f}' for t, p in PT)
f.path(d, stroke=BLUE, sw=3, fill='none')
f.text(X(7) + 4, Y(150), 'R-134a', 13, 'start', 'bold', fill=BLUE)

# cut in at the warmest box temperature, cut out at the evaporator temperature
f.line(X(4), Y(236.3), X0, Y(236.3), stroke=GREEN, sw=2, dash='6 4')
f.circle(X(4), Y(236.3), 7, fill=GREEN)
f.text(X0 + 8, Y(236.3) - 8, 'cut in 236 kPa', 13, 'start', 'bold', fill=GREEN)
f.line(X(-9), Y(107.3), X0, Y(107.3), stroke=RED, sw=2, dash='6 4')
f.line(X(-9), Y(107.3), X(-9), Y0, stroke=RED, sw=1.5, dash='4 4')
f.circle(X(-9), Y(107.3), 7, fill=RED)
f.text(X0 + 8, Y(107.3) - 8, 'cut out 107 kPa', 13, 'start', 'bold', fill=RED)

f.arrow(X(1), Y(40), X(-9), Y(40), stroke=INK, sw=1.5)
f.text((X(1) + X(-9)) / 2, Y(40) - 8, '10 K colder than the box', 12, 'middle', 'bold')

f.text(X(4) + 10, Y(236.3) + 22, 'off: the coil warms to', 11, 'start', fill=MUTED)
f.text(X(4) + 10, Y(236.3) + 36, 'box air, pressure rises', 11, 'start', fill=MUTED)
f.text(X(-9) + 10, Y(107.3) + 22, 'running: the coil boils', 11, 'start', fill=MUTED)
f.text(X(-9) + 10, Y(107.3) + 36, 'about 10 K below the box', 11, 'start', fill=MUTED)
f.text(360, 515, 'Differential 236 − 107 = 129 kPa. Box range and the 10 K value are illustrative.', 12, 'middle', fill=MUTED)
f.save()
