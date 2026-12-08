"""Level 2, Line I figures."""
import sys
from pathlib import Path
sys.path.insert(0, '/tmp/tb')
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level2/figs')

# I1 combustion of methane, by volume
f = Fig('i1-combustion-volumes', 'One volume of natural gas needs about ten volumes of air and makes carbon dioxide, water vapour and nitrogen', 420)
f.text(360, 28, 'Burning 1 m³ of natural gas (methane)', 20, 'middle', 'bold')
def stack(x, y, n, col, lab, w=40, h=22):
    for i in range(n):
        f.rect(x, y - (i + 1) * h, w, h - 2, fill=col, stroke=INK, sw=1, r=2)
    f.text(x + w / 2, y + 18, lab, 12, 'middle', 'bold')
stack(40, 330, 1, GOLD, '1 CH4')
f.text(110, 260, '+', 28, 'middle', 'bold')
stack(140, 330, 2, '#DDE8FF', '2 O2')
stack(190, 330, 8, PANEL, '7.5 N2')
f.text(165, 360, 'about 9.5 volumes of air', 12, 'middle', fill=MUTED)
f.line(270, 260, 350, 260, stroke=RED, sw=4, arrow=True); f.text(310, 248, 'flame', 13, 'middle', 'bold', RED)
stack(380, 330, 1, '#B5B5B5', '1 CO2')
stack(440, 330, 2, '#9FD0F0', '2 H2O')
stack(500, 330, 8, PANEL, '7.5 N2')
f.text(560, 320, '+ heat', 16, 'start', 'bold', RED)
f.rect(30, 374, 660, 36, fill=TINT, stroke=GOLD)
f.text(360, 397, 'CH4 + 2 O2  gives  CO2 + 2 H2O + heat.  Air is about 21% oxygen, so 2 / 0.21 = 9.5 volumes of air.', 13, 'middle')
f.save()

# I1 flames
f = Fig('i1-flames', 'Complete and incomplete combustion and what the flame shows', 400)
f.text(360, 28, 'Reading the flame', 20, 'middle', 'bold')
for i, (h, col, rows) in enumerate([
        ('Complete', '#4D7BD6', ['Enough air, well mixed.', 'Sharp blue inner cone,', 'quiet and stable.', 'Products: CO2, water vapour,', 'nitrogen, excess oxygen.']),
        ('Incomplete', '#E8A020', ['Too little air, poor mixing,', 'a cold surface, or flue', 'gases drawn back in.', 'Lazy yellow flame, soot,', 'carbon monoxide (CO).'])]):
    x = 30 + i * 345
    f.rect(x, 50, 330, 330)
    f.text(x + 165, 78, h + ' combustion', 16, 'middle', 'bold', RED if i else BLUE)
    cx = x + 165
    f.rect(cx - 50, 220, 100, 16, fill=MUTED, stroke=INK, r=2)
    if i == 0:
        f.path(f'M {cx-30} 220 Q {cx-20} 150 {cx} 120 Q {cx+20} 150 {cx+30} 220 Z', stroke=col, fill='#DDE8FF', sw=2)
        f.path(f'M {cx-14} 220 Q {cx-6} 180 {cx} 165 Q {cx+6} 180 {cx+14} 220 Z', stroke=BLUE, fill=col, sw=1)
    else:
        f.path(f'M {cx-40} 220 Q {cx-50} 140 {cx-10} 96 Q {cx+40} 130 {cx+40} 220 Z', stroke=col, fill='#FFEBB2', sw=2)
        for k in range(4):
            f.circle(cx - 20 + k * 14, 118 - k * 5, 4, fill=INK, stroke=INK, sw=1)
    f.lines(x + 20, 270, rows, 13)
f.save()

# I2 natural draft
f = Fig('i2-natural-draft', 'Natural draft: a column of hot flue gas is lighter than the same column of outdoor air', 440)
f.text(360, 28, 'Natural draft and stack effect', 20, 'middle', 'bold')
f.rect(300, 60, 60, 290, fill='#FAE8E9', stroke=INK, sw=3)
for y in range(320, 80, -40):
    f.line(330, y, 330, y - 26, stroke=RED, sw=3, arrow=True)
f.text(330, 52, 'hot, light flue gas rises', 12, 'middle', 'bold', RED)
f.rect(240, 350, 180, 60, fill=PANEL, stroke=INK); f.text(330, 384, 'appliance', 13, 'middle', 'bold')
f.line(120, 400, 236, 390, stroke=BLUE, sw=3, arrow=True); f.text(120, 420, 'combustion air', 12, 'middle', fill=BLUE)
f.rect(85, 60, 90, 290, fill='#DDE8FF', stroke=MUTED, sw=1, dash='5 4')
f.text(130, 210, 'same height', 12, 'middle'); f.text(130, 226, 'of cold', 12, 'middle'); f.text(130, 242, 'outdoor air', 12, 'middle')
f.line(380, 60, 380, 350, stroke=INK, sw=1, arrow=True); f.line(380, 350, 380, 60, stroke=INK, sw=1, arrow=True)
f.text(388, 210, 'h', 15, 'start', 'bold')
f.rect(440, 80, 250, 270, fill=TINT, stroke=GOLD)
f.lines(456, 108, ['Draft = h x g x', '(outdoor density - flue density)', '', 'Taller chimney: more draft', 'Hotter flue gas: more draft', 'Colder outdoors: more draft', '', 'Mechanical draft uses a fan', 'when natural draft is not', 'enough or not wanted.'], 13)
f.save()

# I2 building as a system
f = Fig('i2-building-system', 'Exhaust equipment in a tight house can pull air down a chimney and spill flue gas', 430)
f.text(360, 28, 'The building as a system: negative pressure', 20, 'middle', 'bold')
f.path('M 60 140 L 360 50 L 660 140 L 660 380 L 60 380 Z', stroke=INK, sw=4, fill='#FFFFFF')
f.rect(150, 270, 80, 110, fill=PANEL, stroke=INK); f.text(190, 330, 'furnace', 12, 'middle', 'bold')
f.rect(176, 60, 28, 210, fill='#FAE8E9', stroke=INK, sw=2)
for y in (90, 140, 190):
    f.line(190, y, 190, y + 30, stroke=RED, sw=3, arrow=True)
f.text(214, 120, 'flue gas', 11, 'start', 'bold', RED); f.text(214, 134, 'pulled down', 11, 'start', 'bold', RED)
f.line(190, 270, 260, 270, stroke=RED, sw=3, arrow=True); f.text(270, 262, 'spillage: CO', 12, 'start', 'bold', RED)
for x, lab in ((400, 'range hood'), (500, 'clothes dryer'), (600, 'bath fan')):
    f.rect(x - 34, 200, 68, 40, fill=GOLD, stroke=INK, r=4); f.text(x, 224, lab, 11, 'middle', 'bold')
    f.line(x, 196, x, 150, stroke=BLUE, sw=3, arrow=True)
f.text(500, 140, 'air pushed out', 12, 'middle', 'bold', BLUE)
f.text(470, 320, 'house goes negative', 15, 'middle', 'bold', RED)
f.text(470, 340, 'if no make-up air enters', 12, 'middle')
f.rect(60, 392, 600, 30, fill=TINT, stroke=GOLD)
f.text(360, 412, 'Supply make-up and combustion air, and test for spillage with all exhaust equipment running.', 12, 'middle')
f.save()

# I4 relief devices
f = Fig('i4-relief-devices', 'Pressure relief, temperature and pressure relief, safety valve, vacuum relief and fusible plug', 440)
f.text(360, 28, 'Mechanical safety devices', 20, 'middle', 'bold')
cards = [('Pressure relief', ['Opens when pressure', 'reaches its set point.', 'Hot water boilers,', 'vessels, tanks.']),
         ('T and P relief', ['Opens on high pressure', 'OR high water', 'temperature. Probe sits', 'in the hottest water.']),
         ('Safety valve (PSV)', ['Pops fully open for', 'steam or gas, then', 'closes with a set', 'blowdown.']),
         ('Vacuum relief', ['Lets air in so a', 'tank or heater is not', 'crushed or siphoned', 'when it drains.']),
         ('Fusible plug', ['Metal plug that melts', 'at a set temperature', 'and releases pressure', 'in a fire.'])]
for i, (h, rows) in enumerate(cards):
    x = 18 + i * 140
    f.rect(x, 50, 132, 370, fill=PANEL if i % 2 else TINT)
    f.text(x + 66, 76, h, 12, 'middle', 'bold', RED)
    cx = x + 66
    f.rect(cx - 16, 160, 32, 70, fill='#FFFFFF', stroke=INK, r=4)
    if i in (0, 1, 2):
        f.path(f'M {cx-10} 150 L {cx+10} 150 L {cx+10} 110 L {cx-10} 110 Z', stroke=INK, fill=GOLD, sw=2)
        f.line(cx, 106, cx, 96, stroke=INK, sw=3)
        f.line(cx + 16, 190, cx + 40, 190, stroke=INK, sw=6)
        f.text(cx + 30, 214, 'discharge', 9, 'middle')
    if i == 1:
        f.line(cx, 230, cx, 270, stroke=RED, sw=3); f.text(cx, 284, 'probe', 10, 'middle', 'bold', RED)
    if i == 3:
        f.circle(cx, 140, 16, fill=GOLD, stroke=INK); f.line(cx, 124, cx, 112, stroke=BLUE, sw=2, arrow=False)
        f.text(cx, 104, 'air in', 10, 'middle', 'bold', BLUE)
    if i == 4:
        f.rect(cx - 8, 150, 16, 12, fill='#B5B5B5', stroke=INK, r=2); f.text(cx, 140, 'alloy', 10, 'middle', 'bold')
    f.lines(x + 8, 320, rows, 11, gap=17)
f.save()
print('ok')
