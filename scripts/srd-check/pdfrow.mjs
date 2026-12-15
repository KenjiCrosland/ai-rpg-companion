// A row's text out of a PDF block: from "Name." to the start of the next row of ours (or a heading), lines joined.
export function joinLines(lines) {
  let out = '';
  for (const l of lines) {
    if (!out) { out = l; continue; }
    if (/[a-z]-$/.test(out) && /^[a-z]/.test(l)) out = out.slice(0, -1) + l; else out += ' ' + l;
  }
  return out.replace(/\s+/g, ' ').trim();
}
const HEAD = /^(Traits|Actions|Bonus Actions|Reactions|Legendary Actions)$/;
export function pdfRow(block, rowName, nextNames) {
  const L = block.lines.filter((l) => !/System R\s*eference D\s*ocument/.test(l));
  const start = L.findIndex((l) => l.startsWith(`${rowName}. `) || l.startsWith(`${rowName} (`) && l.includes('). '));
  if (start < 0) return null;
  let end = L.length;
  for (let j = start + 1; j < L.length; j += 1) {
    if (HEAD.test(L[j]) || /^Legendary Action Uses/.test(L[j])) { end = j; break; }
    if (nextNames.some((nm) => L[j].startsWith(`${nm}.`) || L[j].startsWith(`${nm} (`))) { end = j; break; }
  }
  const text = joinLines(L.slice(start, end));
  return text.slice(text.indexOf('.', rowName.length - 1) + 1).trim();
}
