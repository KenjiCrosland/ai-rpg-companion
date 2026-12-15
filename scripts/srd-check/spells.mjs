// Turn a PDF Spellcasting row into our file's markup, keeping print's notes and order.
const LABEL = /(At Will|\d+\/Day(?: Each)?):\s*/g;
const splitTop = (s) => { const out = []; let d = 0; let cur = ''; for (const c of s) { if (c === '(') d += 1; if (c === ')') d -= 1; if (c === ',' && d === 0) { out.push(cur); cur = ''; } else cur += c; } out.push(cur); return out.map((x) => x.trim()).filter(Boolean); };
export function renderSpells(pdfText, ourSpellNames, log) {
  const first = pdfText.search(/(At Will|\d+\/Day(?: Each)?):/);
  if (first < 0) return null;
  const lead = pdfText.slice(0, first).trim().replace(/’/g, "'");
  const parts = []; let m; LABEL.lastIndex = first; const marks = [];
  while ((m = LABEL.exec(pdfText))) marks.push({ label: m[1], at: m.index, end: LABEL.lastIndex });
  const known = [...ourSpellNames].sort((a, b) => b.length - a.length);
  const seen = [];
  marks.forEach((k, i) => {
    const body = pdfText.slice(k.end, marks[i + 1]?.at ?? pdfText.length).replace(/’/g, "'");
    const items = splitTop(body).map((it) => {
      const name = known.find((nm) => it.toLowerCase().startsWith(nm.toLowerCase()));
      if (!name) { log(`spell in print not in ours: "${it}"`); return null; }
      seen.push(name);
      let rest = it.slice(name.length).trim(); let note = '';
      if (rest.startsWith('(')) { let d = 0; let j = 0; for (; j < rest.length; j += 1) { if (rest[j] === '(') d += 1; if (rest[j] === ')') { d -= 1; if (d === 0) break; } } note = rest.slice(0, j + 1).replace(/’/g, "'"); rest = rest.slice(j + 1).trim(); }
      if (rest) log(`dropped after ${name}: "${rest}"`);
      return note ? `*${name}* ${note}` : `*${name}*`;
    }).filter(Boolean);
    parts.push(`- **${k.label}:** ${items.join(', ')}`);
  });
  for (const nm of ourSpellNames) if (!seen.includes(nm)) log(`spell in ours not in print: ${nm}`);
  return `${lead}\n\n${parts.join('\n')}`;
}
export const spellNamesOf = (text) => [...String(text).replace(/\*\*[^*]+\*\*/g, '').matchAll(/\*([^*]+)\*/g)].map((x) => x[1].trim()).filter(Boolean);
