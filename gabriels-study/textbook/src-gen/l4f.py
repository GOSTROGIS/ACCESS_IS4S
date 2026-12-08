"""Level 4, Line F figures. Properties from CoolProp. Values are the worked examples in 04-f.md."""
import math
from pathlib import Path
import CoolProp.CoolProp as CP
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level4/figs')
K = 273.15


def box(f, x, y, w, h, t, sub=None, fill=PANEL, stroke=INK):
    f.rect(x, y, w, h, fill=fill, stroke=stroke, r=4)
    f.text(x + w / 2, y + h / 2 + (0 if sub else 5), t, 11, 'middle', 'bold')
    if sub:
        f.text(x + w / 2, y + h / 2 + 16, sub, 9, 'middle', fill=MUTED)


# cascade
f = Fig('f2-cascade', 'A CO2 and ammonia cascade system with its pressures and ratios', 430)
f.text(360, 28, 'Cascade: CO₂ low stage, ammonia high stage (example 2)', 19, 'middle', 'bold')
f.rect(30, 60, 300, 280, fill='#F0F4FF', stroke=BLUE, r=6)
f.text(180, 82, 'LOW STAGE  CO₂', 13, 'middle', 'bold', fill=BLUE)
f.rect(390, 60, 300, 280, fill='#FFF5F5', stroke=RED, r=6)
f.text(540, 82, 'HIGH STAGE  ammonia', 13, 'middle', 'bold', fill=RED)
box(f, 290, 170, 140, 70, 'cascade HX', 'CO₂ condenses at −5 °C', fill=GOLD)
box(f, 60, 270, 140, 50, 'evaporator −40 °C', '1004.5 kPa abs', fill='#FFFFFF')
box(f, 60, 110, 140, 50, 'compressor', 'to 3045.9 kPa abs', fill='#FFFFFF')
box(f, 520, 270, 150, 50, 'NH₃ evaporates −10 °C', '290.6 kPa abs', fill='#FFFFFF')
box(f, 520, 110, 150, 50, 'condenser 35 °C', '1350 kPa abs', fill='#FFFFFF')
f.line(130, 270, 130, 160, stroke=BLUE, sw=3, arrow=True)
f.line(200, 135, 290, 190, stroke=BLUE, sw=3, arrow=True)
f.line(290, 225, 200, 295, stroke=BLUE, sw=3, arrow=True)
f.line(430, 190, 520, 135, stroke=RED, sw=3, arrow=True)
f.line(595, 160, 595, 270, stroke=RED, sw=3, arrow=True)
f.line(520, 295, 430, 225, stroke=RED, sw=3, arrow=True)
f.rect(30, 355, 660, 65, fill=TINT, stroke=GOLD, r=4)
f.text(45, 378, 'Single NH₃ stage −40 to 35 °C: 1350 / 71.6 = 18.9 (and 71.6 kPa abs is a vacuum)', 12, 'start', 'bold')
f.text(45, 400, 'Cascade: CO₂ 3045.9 / 1004.5 = 3.03, NH₃ 1350 / 290.6 = 4.65. Start the high stage first.', 12)
f.text(45, 416, 'Pressures from CoolProp. Example design.', 10, fill=MUTED)
f.save()

# absorption
f = Fig('f2-absorption', 'Single effect lithium bromide absorption chiller', 430)
f.text(360, 28, 'Lithium bromide absorption chiller', 19, 'middle', 'bold')
f.rect(60, 60, 600, 120, fill='#FFF5F5', stroke=INK, r=30)
f.text(360, 80, 'upper shell', 11, 'middle', fill=MUTED)
box(f, 100, 95, 220, 70, 'generator', 'heat boils water out of the solution', fill='#FFFFFF', stroke=RED)
box(f, 400, 95, 220, 70, 'condenser', 'tower water condenses the vapour', fill='#FFFFFF', stroke=BLUE)
f.rect(60, 210, 600, 130, fill='#F0F4FF', stroke=INK, r=30)
f.text(360, 230, 'lower shell (deep vacuum)', 11, 'middle', fill=MUTED)
box(f, 400, 245, 220, 75, 'evaporator', 'water boils near 4 °C at 0.84 kPa', fill='#FFFFFF', stroke=BLUE)
box(f, 100, 245, 220, 75, 'absorber', 'strong LiBr absorbs the vapour', fill='#FFFFFF', stroke=GOLD)
f.line(510, 165, 510, 245, stroke=BLUE, sw=3, arrow=True)
f.text(520, 205, 'refrigerant water', 10, 'start', fill=BLUE)
f.line(400, 282, 320, 282, stroke=BLUE, sw=2, arrow=True, dash='5 4')
f.line(150, 245, 150, 165, stroke=GOLD, sw=3, arrow=True)
f.text(145, 225, 'pump: weak up', 10, 'end', fill=GOLD)
f.line(270, 165, 270, 245, stroke=RED, sw=3, arrow=True)
f.text(280, 222, 'strong down', 10, 'start', fill=RED)
f.rect(165, 186, 95, 16, fill=LINE, stroke=INK, r=2)
f.text(212, 198, 'solution HX', 9, 'middle')
box(f, 300, 350, 120, 40, 'purge', 'non-condensables out')
f.text(360, 412, 'Crystallization: solution too strong or too cold, most often from cold cooling water. Controls limit heat input.', 11, 'middle')
f.text(360, 426, 'From Carrier 16JB and York literature.', 10, 'middle', fill=MUTED)
f.save()

# ammonia
f = Fig('f2-ammonia', 'Ammonia liquid recirculation system with oil pot', 430)
f.text(360, 28, 'Ammonia liquid recirculation (pumped) system', 19, 'middle', 'bold')
box(f, 40, 60, 140, 60, 'compressor', 'with oil separator')
box(f, 290, 60, 140, 60, 'condenser', 'purger at drain')
box(f, 540, 60, 140, 60, 'receiver', 'high pressure liquid')
box(f, 290, 200, 160, 90, 'pump recirculator', 'separator, surge', fill=GOLD)
box(f, 40, 200, 140, 90, 'evaporators', 'fed 3 to 1')
box(f, 300, 330, 80, 40, 'pump')
f.rect(410, 330, 60, 60, fill=MUTED, stroke=INK, r=4)
f.text(440, 365, 'oil pot', 10, 'middle', 'bold', fill='#FFFFFF')
f.line(180, 90, 290, 90, stroke=RED, sw=3, arrow=True)
f.line(430, 90, 540, 90, stroke=RED, sw=3, arrow=True)
f.line(610, 120, 610, 245, stroke=RED, sw=3)
f.line(610, 245, 450, 245, stroke=RED, sw=3, arrow=True)
f.text(620, 180, 'float / expansion', 10, 'start')
f.line(340, 290, 340, 330, stroke=BLUE, sw=3, arrow=True)
f.line(300, 350, 110, 350, stroke=BLUE, sw=3)
f.line(110, 350, 110, 290, stroke=BLUE, sw=3, arrow=True)
f.line(180, 230, 290, 230, stroke=GOLD, sw=3, arrow=True)
f.text(235, 222, 'wet return', 10, 'middle')
f.line(330, 200, 110, 120, stroke=BLUE, sw=3, arrow=True)
f.text(215, 150, 'dry vapour to compressor', 10, 'middle', fill=BLUE)
f.line(420, 290, 430, 330, stroke=INK, sw=2)
f.rect(40, 395, 640, 30, fill=TINT, stroke=GOLD, r=4)
f.text(360, 415, 'Oil is not miscible with ammonia and is heavier: it settles in the oil pot. Drain by procedure, valve in series with a self-closing valve.', 10, 'middle')
f.save()

# CO2 P-h
f = Fig('f2-co2', 'CO2 transcritical and subcritical cycles on the P-h chart', 440)
f.text(360, 28, 'CO₂ on the P-h chart (CoolProp)', 19, 'middle', 'bold')
X0, X1, Y0, Y1 = 90, 680, 400, 60
hmin, hmax, pmin, pmax = 60, 520, 450, 12000
lx = lambda h: X0 + (h - hmin) / (hmax - hmin) * (X1 - X0)
ly = lambda p: Y0 - (math.log(p) - math.log(pmin)) / (math.log(pmax) - math.log(pmin)) * (Y0 - Y1)
f.rect(X0, Y1, X1 - X0, Y0 - Y1, fill='#FFFFFF', stroke=LINE, r=0)
liq, vap = [], []
for t in [x / 2 for x in range(-112, 62)]:
    P = CP.PropsSI('P', 'T', t + K, 'Q', 0, 'CO2') / 1000
    liq.append((lx(CP.PropsSI('H', 'T', t + K, 'Q', 0, 'CO2') / 1000), ly(P)))
    vap.append((lx(CP.PropsSI('H', 'T', t + K, 'Q', 1, 'CO2') / 1000), ly(P)))
hc = CP.PropsSI('H', 'T', CP.PropsSI('Tcrit', 'CO2') - 0.05, 'Q', 0, 'CO2') / 1000
pts = liq + [(lx(hc), ly(7377))] + vap[::-1]
f.path('M' + ' L'.join('%.1f %.1f' % p for p in pts), stroke=INK, sw=2)
f.circle(lx(hc), ly(7377), 5, fill=RED, stroke=RED)
f.text(lx(hc) - 10, ly(7377) - 8, 'critical point 31.0 °C, 7377 kPa', 10, 'end', 'bold', fill=RED)
f.line(X0, ly(518), X1, ly(518), stroke=MUTED, sw=1, dash='4 4')
f.text(X1 - 4, ly(518) - 5, 'triple point 518 kPa abs: charge vapour until above', 10, 'end', fill=MUTED)
pe = 3045.9
he = CP.PropsSI('H', 'P', pe * 1000, 'Q', 1, 'CO2') / 1000 + 10
s1 = CP.PropsSI('S', 'P', pe * 1000, 'H', he * 1000, 'CO2')
h2 = CP.PropsSI('H', 'P', 9e6, 'S', s1, 'CO2') / 1000 / 0.7 + he * (1 - 1 / 0.7)
h3 = CP.PropsSI('H', 'P', 9e6, 'T', 35 + K, 'CO2') / 1000
f.path('M%.1f %.1f L%.1f %.1f L%.1f %.1f L%.1f %.1f Z' % (lx(he), ly(pe), lx(h2), ly(9000), lx(h3), ly(9000), lx(h3), ly(pe)), stroke=RED, sw=3)
f.text(lx((h2 + h3) / 2) + 40, ly(9000) - 8, 'gas cooler at 9000 kPa: transcritical', 11, 'middle', 'bold', fill=RED)
pc = 5000
hs = CP.PropsSI('H', 'P', pc * 1000, 'Q', 0, 'CO2') / 1000
s2 = CP.PropsSI('H', 'P', pc * 1000, 'S', s1, 'CO2') / 1000
f.path('M%.1f %.1f L%.1f %.1f L%.1f %.1f L%.1f %.1f' % (lx(he), ly(pe), lx(s2), ly(pc), lx(hs), ly(pc), lx(hs), ly(pe)), stroke=BLUE, sw=2, dash='6 4')
f.text(lx(hs) - 6, ly(pc) - 6, 'cold day: condenses, subcritical', 10, 'end', 'bold', fill=BLUE)
f.text(lx(he) - 4, ly(pe) + 16, 'evaporator −5 °C, 3045.9 kPa', 10, 'middle')
f.text((X0 + X1) / 2, Y0 + 22, 'enthalpy, kJ/kg', 11, 'middle')
f.text(X0 - 8, Y1 + 10, 'kPa abs (log)', 10, 'end')
f.text((X0 + X1) / 2, 432, 'Ratio 9000 / 3045.9 = 2.95. Simplified cycles, example values.', 10, 'middle', fill=MUTED)
f.save()
fig.sheet(['f2-cascade', 'f2-absorption', 'f2-ammonia', 'f2-co2'], '/tmp/l4f.png', 2)
