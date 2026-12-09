"""Level 1, B3 cylinder contents and draw limit: oxygen contents proportional to gauge pressure
(244 ft3 at 2200 psi, 1100 psi gives 122 ft3) and the acetylene draw limit of one seventh per hour
(300 ft3 cylinder, 42.9 ft3/h, a 60 ft3/h tip needs two cylinders, illustrative).
After the Millwright Level 2 Oxyacetylene module."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level1/figs')

f = Fig('b3-draw', 'Cylinder contents and the acetylene draw limit', 400)
f.text(360, 26, 'Oxygen contents and acetylene draw limit', 19, 'middle', 'bold')

# oxygen panel: line of contents vs pressure
X0, Y0, W, H = 70, 300, 240, 200
f.line(X0, Y0, X0 + W, Y0, stroke=INK, sw=1.5)
f.line(X0, Y0, X0, Y0 - H, stroke=INK, sw=1.5)
f.line(X0, Y0, X0 + W, Y0 - H, stroke=BLUE, sw=3)
f.line(X0 + W / 2, Y0, X0 + W / 2, Y0 - H / 2, stroke=RED, sw=1)
f.line(X0, Y0 - H / 2, X0 + W / 2, Y0 - H / 2, stroke=RED, sw=1)
f.circle(X0 + W / 2, Y0 - H / 2, 5, fill=RED, stroke=RED)
f.text(X0 + W / 2, Y0 + 18, '1100', 11, 'middle', 'bold', fill=RED)
f.text(X0 + W, Y0 + 18, '2200 psi', 11, 'middle')
f.text(X0 - 6, Y0 - H / 2 + 4, '122', 11, 'end', 'bold', fill=RED)
f.text(X0 - 6, Y0 - H + 4, '244 ft³', 11, 'end')
f.text(X0 + W / 2, 70, 'Oxygen: contents follow the gauge', 13, 'middle', 'bold')
f.text(X0 + W / 2, 340, '244 x 1100 ÷ 2200 = 122 ft³ (read at 70 °F)', 12, 'middle', 'bold', fill=BLUE)

# acetylene panel
f.line(380, 60, 380, 370, stroke=MUTED, sw=1)


def cyl(x, label, fillc):
    f.rect(x - 22, 130, 44, 130, fill=fillc, stroke=INK, r=12)
    f.rect(x - 8, 116, 16, 16, fill=MUTED, stroke=INK, r=3)
    f.text(x, 280, label, 11, 'middle', 'bold')


f.text(545, 70, 'Acetylene: 1/7 of contents per hour', 13, 'middle', 'bold')
cyl(450, '1 cylinder', '#FAE8E9')
f.text(450, 300, 'limit 42.9 ft³/h', 11, 'middle')
f.text(450, 318, 'tip wants 60: too much', 11, 'middle', 'bold', fill=RED)
cyl(590, '', '#FFF8E6')
cyl(650, '', '#FFF8E6')
f.line(590, 116, 650, 116, stroke=INK, sw=3)
f.text(620, 280, '2 cylinders on a manifold', 11, 'middle', 'bold')
f.text(620, 300, '30 ft³/h each', 11, 'middle')
f.text(620, 318, 'inside the limit', 11, 'middle', 'bold', fill=BLUE)
f.text(545, 350, '300 ÷ 7 = 42.9 ft³/h per cylinder', 12, 'middle', 'bold', fill=BLUE)
f.text(360, 394, 'After the Millwright Level 2 Oxyacetylene module. Acetylene cylinder and tip sizes illustrative.', 11, 'middle', fill=MUTED)
f.save()
