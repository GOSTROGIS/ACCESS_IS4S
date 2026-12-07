-- HTML: answers become a click-to-reveal block, other boxes keep their class for styling.
function Div(el)
  if el.classes:includes('answers') then
    local open = pandoc.RawBlock('html', '<details class="box answers"><summary>Show answers</summary>')
    local close = pandoc.RawBlock('html', '</details>')
    local out = {open}
    for _, b in ipairs(el.content) do table.insert(out, b) end
    table.insert(out, close)
    return out
  end
  for _, c in ipairs({'objectives','keyterms','example','safety','tip','exam','check'}) do
    if el.classes:includes(c) then el.classes:insert('box') return el end
  end
end
