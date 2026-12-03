"""Adds the tool tray (Steel Trades practical TT-01, Metal Fabricator Intake 140) to Shape Canvas.

- The engine gets the 'tool-tray' and 'j-hook' solids (tool-tray-shape.js, j-hook-shape.js). The tool tray from tool-tray-shape.js: 3D model, flat pattern with sizes A to N,
  and the worked calculations by the shop rule (inside legs up to 3/8") in mm and inches (nearest 1/16"). The same engine text goes into the
  vendor copy used by the book and exam builds.
- Break into basic shapes: a net panel may list 'parts', so a gable end breaks into a rectangle and a trapezoid
  while its fold lines stay right. New panel names: Base, Side wall, Hem, Gable end.
- 3D view: a Spin switch turns a solid on its own. A shared link (#sc=) can start it with s[i].x.spin = true.

Run from the repo root: python3 source/hub/fab140/patch_tool_tray.py
It changes nothing that is already there.
"""
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parents[3]
PAGE = ROOT / 'skills/numeracy/shape-canvas/index.html'
VENDOR = ROOT / 'source/canvas/src/vendor/shapes-engine.js'
HERE = pathlib.Path(__file__).parent
BLOCKS = [('  /* ---- tool tray:', (HERE / 'tool-tray-shape.js').read_text(encoding='utf-8')),
          ('  /* ---- J-hook:', (HERE / 'j-hook-shape.js').read_text(encoding='utf-8'))]
ANCHOR = '  function capGeo(p) {'


def sub(s, old, new):
    if s.count(old) != 1:
        sys.exit('expected one match for: ' + old[:80])
    return s.replace(old, new)


def add_shape(s):
    """Each shape block sits just before ANCHOR, in BLOCKS order. A block already there is replaced."""
    for mark, _ in BLOCKS:
        start = s.find(mark)
        if start >= 0:
            s = s[:start] + s[s.index(ANCHOR, start):]
    return sub(s, ANCHOR, ''.join(text for _, text in BLOCKS) + ANCHOR)


ROLES_OLD = "  var ROLE = { lat: 'Side', base: 'End', top: 'Top', bottom: 'Base', wall: 'Side wall', hem: 'Hem', gable: 'Gable end' };"
ROLES = ("  var ROLE = { lat: 'Side', base: 'End', top: 'Top', bottom: 'Base', wall: 'Side wall', hem: 'Hem', gable: 'Gable end',\n"
         "    lip: 'Lip', 'top-leg': 'Top leg', upright: 'Upright leg', roll: 'Roll' };")


def pieces(s):
    if 'function flatPanels(' in s:
        return s.replace(ROLES_OLD, ROLES)
    s = sub(s, "  var ROLE = { lat: 'Side', base: 'End', top: 'Top' };",
            ROLES + "\n"
            "  /* a panel may list parts: the basic shapes it is made of (a gable end is a rectangle and a trapezoid).\n"
            "     The net keeps the whole panel, so its fold lines stay right; the pieces are the parts. */\n"
            "  function flatPanels(list) {\n"
            "    var out = [];\n"
            "    list.forEach(function (pn) {\n"
            "      if (pn.parts && pn.parts.length) pn.parts.forEach(function (pts) { out.push({ pts: pts, role: pn.role }); });\n"
            "      else out.push(pn);\n"
            "    });\n"
            "    return out;\n"
            "  }")
    s = sub(s, "    var nb = S._net(id, params, RES);\n    var types = kinds && kinds.length === nb.panels.length ? kinds.slice() : null;",
            "    var nb = S._net(id, params, RES), panels = flatPanels(nb.panels);\n    var types = kinds && kinds.length === panels.length ? kinds.slice() : null;")
    s = sub(s, "      var per = nb.panels.map(function () { return []; });\n      sets.forEach(function (q) {\n        var n2 = S._net(id, q, RES);\n        if (n2.panels.length !== nb.panels.length) return;\n        n2.panels.forEach(function (pn, i) { per[i].push(typeOf(pn.pts)); });",
            "      var per = panels.map(function () { return []; });\n      sets.forEach(function (q) {\n        var n2 = flatPanels(S._net(id, q, RES).panels);\n        if (n2.length !== panels.length) return;\n        n2.forEach(function (pn, i) { per[i].push(typeOf(pn.pts)); });")
    s = sub(s, "    var list = nb.panels.map(function (pn, i) {\n      var type = types[i]",
            "    var list = panels.map(function (pn, i) {\n      var type = types[i]")
    return s


def spin(s):
    if "data-act=\"spin\"" in s:
        return s
    s = sub(s, "        '<label class=\"chk\"><input type=\"checkbox\" data-act=\"hidden\"' + (o.hidden !== false ? ' checked' : '') + '> Show hidden edges (dashed)</label>';",
            "        '<label class=\"chk\"><input type=\"checkbox\" data-act=\"hidden\"' + (o.hidden !== false ? ' checked' : '') + '> Show hidden edges (dashed)</label>' +\n"
            "        '<label class=\"chk\"><input type=\"checkbox\" data-act=\"spin\"' + (o.spin ? ' checked' : '') + '> Spin: turn it on its own (drag it to stop and look)</label>';")
    s = sub(s, "      case 'hidden': o.hidden = el.checked; V.render(); SC.I.commit(); break;",
            "      case 'hidden': o.hidden = el.checked; V.render(); SC.I.commit(); break;\n"
            "      case 'spin': if (el.checked) o.spin = true; else delete o.spin; SC.I.commit(); spinStart(); break;")
    s = sub(s, "  function panels(opts) {\n    var tab = curTab();",
            "  /* Spin: solids with o.spin turn about 30° a second. A drag on the solid (orbit) stops it, so it stays where it was let go. */\n"
            "  var spinRaf = 0, spinLast = 0;\n"
            "  function spinTick(ts) {\n"
            "    spinRaf = 0;\n"
            "    var list = M.objs().filter(function (q) { return q.type === 'shape' && q.spin; });\n"
            "    if (!list.length) { spinLast = 0; return; }\n"
            "    if (S.drag && S.drag.kind === 'orbit') { var od = M.obj(S.sel[0]); if (od) delete od.spin; }\n"
            "    var dt = spinLast ? Math.min(100, ts - spinLast) : 16;\n"
            "    spinLast = ts;\n"
            "    list.forEach(function (q) { if (!q.spin) return; var y = (q.yaw == null ? -32 : q.yaw) + dt * 0.03; q.yaw = y > 180 ? y - 360 : y; });\n"
            "    V.render();\n"
            "    var r = $('yaw'), sel = S.sel.length === 1 ? M.obj(S.sel[0]) : null;\n"
            "    if (r && sel && sel.spin) { r.value = Math.round(sel.yaw); var out = document.querySelector('[data-out=\"yaw\"]'); if (out) out.textContent = Math.round(sel.yaw) + '°'; }\n"
            "    spinRaf = W.requestAnimationFrame(spinTick);\n"
            "  }\n"
            "  function spinStart() { if (!spinRaf && W.requestAnimationFrame) spinRaf = W.requestAnimationFrame(spinTick); }\n"
            "  function panels(opts) {\n    spinStart();\n    var tab = curTab();")
    s = sub(s, "    if (solid && x.cap === true) o.cap = true;",
            "    if (solid && x.cap === true) o.cap = true;\n    if (solid && x.spin === true) o.spin = true;")
    return s


def main():
    s = PAGE.read_text(encoding='utf-8')
    s = spin(pieces(add_shape(s)))
    PAGE.write_text(s, encoding='utf-8')
    v = VENDOR.read_text(encoding='utf-8')
    VENDOR.write_text(add_shape(v), encoding='utf-8')
    eng = s.split('<script id="js-shapes-engine">')[1].split('</script>')[0]
    if eng.strip() != VENDOR.read_text(encoding='utf-8').strip():
        sys.exit('the vendor engine no longer matches the Shape Canvas engine')
    print('Shape Canvas: tool tray, net parts and Spin in place')


if __name__ == '__main__':
    main()
