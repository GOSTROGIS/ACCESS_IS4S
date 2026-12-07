"""Make reference.docx: the Word styles the textbook DOCX is built with."""
from docx import Document
from docx.shared import Pt, RGBColor, Inches
from docx.enum.style import WD_STYLE_TYPE
from docx.oxml.ns import qn
from docx.oxml import OxmlElement
import sys

d = Document(sys.argv[1])
INK, RED, BLUE = RGBColor(0x1A, 0x15, 0x12), RGBColor(0xB5, 0x14, 0x1B), RGBColor(0x16, 0x33, 0x8C)
for sec in d.sections:
    sec.page_width, sec.page_height = Inches(8.5), Inches(11)
    sec.left_margin = sec.right_margin = Inches(0.9)
    sec.top_margin = sec.bottom_margin = Inches(0.85)

def font(st, size=None, bold=None, color=None, name='Arial'):
    st.font.name = name
    rpr = st.element.get_or_add_rPr()
    rf = rpr.find(qn('w:rFonts'))
    if rf is None:
        rf = OxmlElement('w:rFonts'); rpr.append(rf)
    for k in ('w:ascii', 'w:hAnsi', 'w:cs', 'w:eastAsia'):
        rf.set(qn(k), name)
    for k in ('w:asciiTheme', 'w:hAnsiTheme', 'w:cstheme', 'w:eastAsiaTheme'):
        if rf.get(qn(k)) is not None:
            del rf.attrib[qn(k)]
    if size: st.font.size = Pt(size)
    if bold is not None: st.font.bold = bold
    if color is not None: st.font.color.rgb = color

BYNAME = {s.name: s for s in d.styles}
class _S:
    def __getitem__(self, k): return BYNAME[k]
    def __iter__(self): return iter(d.styles)
    def add_style(self, *a): return d.styles.add_style(*a)
S = _S()
for name in ('Normal', 'Body Text', 'First Paragraph', 'Compact'):
    if name in [s.name for s in S]:
        font(S[name], 11, color=INK)
        S[name].paragraph_format.space_after = Pt(6)
font(S['Title'], 28, True, RED)
if 'Subtitle' in [s.name for s in S]: font(S['Subtitle'], 16, False, INK)
for lvl, size, col in ((1, 22, RED), (2, 16, INK), (3, 13, INK), (4, 12, INK)):
    st = S[f'Heading {lvl}']
    font(st, size, True, col)
    pf = st.paragraph_format
    pf.space_before, pf.space_after, pf.keep_with_next = Pt(18 if lvl < 3 else 12), Pt(6), True
    if lvl == 1:
        pf.page_break_before = True
for name in ('Image Caption', 'Caption', 'Table Caption'):
    if name in [s.name for s in S]:
        font(S[name], 10, False, RGBColor(0x62, 0x5D, 0x58)); S[name].font.italic = True

def shade(st, fill, border):
    ppr = st.element.get_or_add_pPr()
    shd = OxmlElement('w:shd'); shd.set(qn('w:val'), 'clear'); shd.set(qn('w:color'), 'auto'); shd.set(qn('w:fill'), fill)
    bdr = OxmlElement('w:pBdr')
    side = OxmlElement('w:left'); side.set(qn('w:val'), 'single'); side.set(qn('w:sz'), '24'); side.set(qn('w:space'), '8'); side.set(qn('w:color'), border)
    bdr.append(side)
    ppr.append(bdr); ppr.append(shd)

BOXES = {'Box Objectives': ('FFF8E6', 'FFBC00'), 'Box Key Terms': ('F4F5F6', '4A4E54'), 'Box Example': ('EEF5F3', '286864'),
         'Box Safety': ('FAE8E9', 'D2181F'), 'Box Tip': ('E8F3EA', '1D5E2C'), 'Box Exam': ('FFF8E6', 'BF8D00'),
         'Box Check': ('F7F4F1', '16338C'), 'Box Answers': ('F4F5F6', 'CFC8C1')}
for name, (fill, border) in BOXES.items():
    st = S.add_style(name, WD_STYLE_TYPE.PARAGRAPH)
    st.base_style = S['Normal']
    font(st, 10.5, color=INK)
    st.paragraph_format.left_indent = Inches(0.15)
    st.paragraph_format.right_indent = Inches(0.1)
    st.paragraph_format.space_after = Pt(4)
    shade(st, fill, border)
d.save(sys.argv[2])
print('reference.docx written')
