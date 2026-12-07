-- DOCX: each box is drawn with its own paragraph style from reference.docx.
local styles = {objectives='Box Objectives', keyterms='Box Key Terms', example='Box Example',
  safety='Box Safety', tip='Box Tip', exam='Box Exam', check='Box Check', answers='Box Answers'}
function Div(el)
  for cls, st in pairs(styles) do
    if el.classes:includes(cls) then
      el.attributes['custom-style'] = st
      return el
    end
  end
end
