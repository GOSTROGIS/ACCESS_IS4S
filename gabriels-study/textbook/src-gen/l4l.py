"""Level 4, Line L figures. Values are the worked examples and cited sources in 07-l.md."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level4/figs')


def box(f, x, y, w, h, t, sub=None, fill=PANEL, stroke=INK):
    f.rect(x, y, w, h, fill=fill, stroke=stroke, r=4)
    f.text(x + w / 2, y + h / 2 + (0 if sub else 5), t, 11, 'middle', 'bold')
    if sub:
        f.text(x + w / 2, y + h / 2 + 16, sub, 9, 'middle', fill=MUTED)


# hydronic loop
f = Fig('l2-hydronic', 'Hydronic loop with its service points', 430)
f.text(360, 28, 'Hydronic loop service points (worked examples 1 and 2)', 18, 'middle', 'bold')
f.rect(80, 90, 560, 230, fill='none', stroke=RED, r=0)
f.line(80, 320, 640, 320, stroke=BLUE, sw=4)
f.line(80, 90, 640, 90, stroke=RED, sw=4)
box(f, 30, 150, 100, 110, 'boiler', '200 MBH')
box(f, 590, 150, 100, 110, 'load', 'terminal units')
f.circle(300, 90, 20, fill=GOLD, stroke=INK)
f.text(300, 95, 'P', 12, 'middle', 'bold')
f.circle(255, 65, 12, fill='#FFFFFF', stroke=INK); f.text(255, 69, '12', 9, 'middle')
f.circle(345, 65, 12, fill='#FFFFFF', stroke=INK); f.text(345, 69, '20', 9, 'middle')
f.text(300, 48, 'pump: 8 psi × 2.31 = 18.5 ft', 11, 'middle', 'bold')
f.rect(190, 82, 26, 16, fill=LINE, stroke=INK, r=2); f.text(203, 118, 'strainer', 10, 'middle')
f.rect(400, 76, 24, 28, fill='#FFFFFF', stroke=INK, r=4); f.text(412, 118, 'air eliminator', 10, 'middle')
f.circle(180, 360, 24, fill=LINE, stroke=INK); f.line(180, 336, 180, 320, stroke=INK, sw=2)
f.text(215, 365, 'expansion tank (pre-charge)', 10, 'start')
f.rect(470, 335, 30, 20, fill=BLUE, stroke=INK, r=2); f.line(485, 335, 485, 320, stroke=INK, sw=2)
f.text(510, 350, 'fill valve + backflow preventer', 10, 'start')
f.rect(120, 70, 16, 20, fill=RED, stroke=INK, r=2); f.text(128, 62, 'relief valve', 10, 'middle')
f.text(360, 140, 'supply', 11, 'middle', 'bold', fill=RED)
f.text(360, 310, 'return', 11, 'middle', 'bold', fill=BLUE)
f.rect(230, 170, 260, 100, fill=TINT, stroke=GOLD, r=4)
f.text(360, 195, 'gpm = Btu/h ÷ (500 × Δt)', 12, 'middle', 'bold')
f.text(360, 220, 'design: 200 000 ÷ (500 × 20) = 20 gpm', 11, 'middle')
f.text(360, 245, 'measured Δt 30 °F: 13.3 gpm, low flow', 11, 'middle', fill=RED)
f.text(360, 418, 'Formula and head conversion from Bell and Gossett. Example values.', 10, 'middle', fill=MUTED)
f.save()

# tower balance
f = Fig('l2-tower', 'Cooling tower water balance', 430)
f.text(360, 28, 'Cooling tower water balance (worked example 3)', 18, 'middle', 'bold')
f.path('M220 120 L500 120 L540 330 L180 330 Z', stroke=INK, sw=2, fill=LINE)
f.rect(250, 190, 220, 60, fill='#FFFFFF', stroke=MUTED, r=0)
f.text(360, 225, 'fill', 11, 'middle', 'bold')
f.rect(180, 330, 360, 40, fill=BLUE, stroke=INK, r=0)
f.text(360, 356, 'basin', 11, 'middle', 'bold', fill='#FFFFFF')
f.line(360, 115, 360, 60, stroke=MUTED, sw=3, arrow=True)
f.text(370, 75, 'evaporation 5 gpm (1% per 10 °F range)', 11, 'start', 'bold')
f.line(470, 125, 560, 105, stroke=MUTED, sw=1, arrow=True, dash='4 3')
f.text(565, 108, 'drift (eliminators)', 10, 'start')
f.line(80, 160, 220, 160, stroke=RED, sw=3, arrow=True)
f.text(40, 150, 'hot 500 gpm in', 11, 'start', 'bold', fill=RED)
f.line(180, 380, 60, 380, stroke=BLUE, sw=3, arrow=True)
f.text(40, 400, 'cooled 10 °F, out', 11, 'start', 'bold', fill=BLUE)
f.line(540, 345, 660, 345, stroke=GOLD, sw=3, arrow=True)
f.text(560, 335, 'blowdown 1.67 gpm', 11, 'start', 'bold')
f.line(660, 300, 545, 300, stroke=BLUE, sw=3, arrow=True)
f.text(560, 290, 'make-up 6.67 gpm', 11, 'start', 'bold')
f.text(360, 418, 'Blowdown = evaporation ÷ (cycles − 1) = 5 ÷ 3. Make-up = 5 + 1.67. DOE and EPA guides. Example values.', 10, 'middle', fill=MUTED)
f.save()

# Legionella response
f = Fig('l2-legionella', 'Vancouver Legionella pneumophila response for cooling towers', 430)
f.text(360, 28, 'Legionella pneumophila response (City of Vancouver)', 18, 'middle', 'bold')
cols = [('under 10 CFU/mL', '#E8F3EA', ['report online within 5 days', 'continue operations', 'keep records 24 months']),
        ('10 to 1000 CFU/mL', TINT, ['report within 24 hours', 'find the cause, adjust', 'online treatment within 24 h', 'offline clean and disinfect', 'within 7 days, then re-sample']),
        ('over 1000 CFU/mL', '#FAE8E9', ['report immediately to City', 'and medical health officer', 'stop aerosol production', 'online treatment immediately', 'offline clean and disinfect', 'promptly, then re-sample'])]
for i, (h, c, lines) in enumerate(cols):
    x = 30 + i * 230
    f.rect(x, 60, 210, 320, fill=c, stroke=INK, r=6)
    f.text(x + 105, 90, h, 13, 'middle', 'bold')
    for j, t in enumerate(lines):
        f.text(x + 15, 130 + j * 32, t, 11, 'start')
f.text(360, 405, 'Re-sample 48 h to 5 days after cleaning. Test at start-up and monthly. Check the rules where you work.', 10, 'middle', fill=MUTED)
f.save()
fig.sheet(['l2-hydronic', 'l2-tower', 'l2-legionella'], '/tmp/l4l.png', 2)
