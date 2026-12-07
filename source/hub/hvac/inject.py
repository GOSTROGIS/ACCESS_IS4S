"""Put the HVAC Trades Math tab into the Numeracy Hub.

Builds one self-contained page from hvac.html, inlining its stylesheets (the Construction Operations base.css, hvac.css) and its script (hvac.js). It then writes three things into
skills/numeracy/hub/index.html, replacing any earlier copy each time it runs, so these files are the source of truth:
  - the page, as <script type="application/json" id="src-hvac"> after the Construction Operations page, encoded like the other
    tabs (JSON, raw UTF-8, "</" written as "<\\/")
  - the tab button in the Trades row, after the Construction Operations button
  - the tab panel, after the Construction Operations panel

Run from anywhere:  python3 source/hub/hvac/inject.py
"""
import json
import pathlib
import re

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[2]
HUB = ROOT / "skills" / "numeracy" / "hub" / "index.html"

INLINE = [
    ('<link rel="stylesheet" href="../conops/base.css">', "style", HERE.parent / "conops" / "base.css"),
    ('<link rel="stylesheet" href="hvac.css">', "style", HERE / "hvac.css"),
    ('<script src="hvac.js"></script>', "script", HERE / "hvac.js"),
]

TAB = ('<button type="button" class="tab" role="tab" id="t-hvac" aria-controls="p-hvac" aria-selected="false" '
       'tabindex="-1" title="HVAC Trades Math: the refrigeration mechanic formula sheet, worked">'
       'HVAC Trades Math</button>')
PANEL = ('<section class="panel" id="p-hvac" role="tabpanel" aria-labelledby="t-hvac" hidden>\n'
         '  <p class="frame-wait">Loading HVAC Trades Math…</p>\n'
         '  <iframe class="hub-frame" title="HVAC Trades Math" data-src="src-hvac" loading="eager"></iframe>\n'
         '</section>')

OLD_BLOCK = r'\n?<script type="application/json" id="src-hvac">.*?</script>'
OLD_TAB = r'\n\s*<button type="button" class="tab" role="tab" id="t-hvac"[^>]*>.*?</button>'
OLD_PANEL = r'\n?<section class="panel" id="p-hvac".*?</section>'


def page():
    html = (HERE / "hvac.html").read_text(encoding="utf8")
    for tag, kind, path in INLINE:
        assert html.count(tag) == 1, tag
        html = html.replace(tag, "<%s>\n%s\n</%s>" % (kind, path.read_text(encoding="utf8"), kind))
    return html


def insert_after(text, pattern, insert, what):
    m = re.search(pattern, text, re.S)
    assert m, what + " not found"
    return text[:m.end()] + insert + text[m.end():]


def main():
    hub = HUB.read_text(encoding="utf8")
    for old in (OLD_BLOCK, OLD_TAB, OLD_PANEL):
        hub = re.sub(old, "", hub, flags=re.S)
    block = ('<script type="application/json" id="src-hvac">'
             + json.dumps(page(), ensure_ascii=False).replace("</", "<\\/") + "</script>")
    hub = insert_after(hub, r'<script type="application/json" id="src-conops">.*?</script>', "\n" + block, "Construction Operations page")
    hub = insert_after(hub, r'<button type="button" class="tab" role="tab" id="t-conops"[^>]*>.*?</button>', "\n      " + TAB, "Construction Operations tab button")
    hub = insert_after(hub, r'<section class="panel" id="p-conops".*?</section>', "\n" + PANEL, "Construction Operations panel")
    HUB.write_text(hub, encoding="utf8")
    print("HVAC Trades Math tab written:", len(block), "bytes in src-hvac")


if __name__ == "__main__":
    main()
