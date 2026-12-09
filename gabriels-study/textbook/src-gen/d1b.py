"""Level 1, D1 memo figure. Structure from Power Engineering 4th Class, Part A, Book 1, chapter 24.
The memo itself is an illustrative HVAC example written for this book."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level1/figs')

MEMO = [
    ('head', ['MEMORANDUM']),
    ('to', ['TO:        Building operators, Tower B']),
    ('from', ['FROM:    J. Martin, Service Technician']),
    ('date', ['DATE:     March 3']),
    ('subj', ['SUBJECT: SHUTDOWN OF ROOFTOP UNIT 3', '                FOR COMPRESSOR REPLACEMENT']),
    ('begin', ['Rooftop unit 3 will be shut down on Thursday from', '8:00 a.m. to about 2:00 p.m. to replace its compressor.', 'The second floor will have no cooling in that time.']),
    ('mid', ['1. The unit will be locked out at its disconnect.', '2. Please do not reset its controls at the panel.', '3. I will confirm by phone when it is running again.']),
    ('close', ['Please call me at extension 214 with any questions.']),
    ('sig', ['JM']),
    ('cc', ['cc: A. Lee, Facilities Manager']),
]
NOTES = {
    'to': ('TO, FROM, DATE', 'who, from whom, when'),
    'subj': ('SUBJECT', 'what, and that action is coming'),
    'begin': ('Beginning', 'main message: who, what, when'),
    'mid': ('Middle', 'details, numbered because order matters'),
    'close': ('Closing', 'invite questions, give a contact'),
    'sig': ('Initials', 'you stand behind it'),
    'cc': ('cc', 'informed, no action needed'),
}

f = Fig('d1-memo', 'The parts of a memo, with an illustrative HVAC example', 560)
f.text(360, 28, 'Anatomy of a work memo', 19, 'middle', 'bold')
y = 74
anchors = {}
for key, rows in MEMO:
    if key in ('begin', 'mid'):
        y += 10
    if key in ('close', 'sig', 'cc'):
        y += 24
    top = y - 14
    for r in rows:
        f.text(40, y, r, 15 if key == 'head' else 12, 'start', 'bold' if key in ('head', 'subj') else 'normal')
        y += 19
    anchors[key] = (top + y - 19) / 2
    if key == 'subj':
        f.line(36, y - 4, 424, y - 4, stroke=LINE, sw=1)
        y += 6
f.rect(20, 44, 420, y - 34, fill='none', stroke=INK, r=4)
H = y + 20
for key, (title, sub) in NOTES.items():
    ay = anchors[key]
    if key == 'to':
        ay = (anchors['to'] + anchors['date']) / 2
    col = RED if key == 'subj' else BLUE
    f.line(426, ay, 470, ay, stroke=col, sw=1.5)
    f.circle(426, ay, 3, fill=col, stroke=col)
    f.text(478, ay - 2, title, 13, 'start', 'bold', fill=col)
    f.text(478, ay + 14, sub, 11, 'start', fill=MUTED)
f.h = H + 24
f.text(360, H + 8, 'Illustrative example. One subject, main message first, short and numbered where order matters.', 11, 'middle', fill=MUTED)
f.save()
