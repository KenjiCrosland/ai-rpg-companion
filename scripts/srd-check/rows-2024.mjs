import fs from 'node:fs';
const [, , oursPath, blocksPath, missPath] = process.argv;
const O = JSON.parse(fs.readFileSync(oursPath, 'utf8')); const B = JSON.parse(fs.readFileSync(blocksPath, 'utf8')); const miss = JSON.parse(fs.readFileSync(missPath, 'utf8'));
const n = (s) => String(s ?? '').toLowerCase().replace(/[^a-z]/g, ''); const byName = new Map(B.map((b) => [n(b.name), b]));
// keep a map from the flat stream back to the readable text
const flatMap = (s) => { const idx = []; let out = ''; for (let i = 0; i < s.length; i += 1) { const c = s[i].toLowerCase(); if (/[a-z0-9]/.test(c)) { out += c; idx.push(i); } } return { out, idx }; };
for (const r of miss) {
  const b = byName.get(n(r.monster)); const raw = b.lines.join(' '); const P = flatMap(raw); const T = flatMap(r.text);
  // where the row starts in the PDF: the row's name then its first words
  const NM = flatMap(r.row).out; let at = -1; let from = 0;
  for (;;) { const k = P.out.indexOf(NM, from); if (k < 0) break; if (P.out.startsWith(T.out.slice(0, 12), k + NM.length)) { at = k + NM.length; break; } from = k + 1; }
  if (at < 0) { console.log(`\n## ${r.monster} / ${r.sec} / ${r.row}: START NOT FOUND\n   ours: ${r.text.slice(0, 200)}`); continue; }
  let i = 0; let j = at; const skips = [];
  // walk both; let the PDF carry an extra "hit" that ours dropped
  while (i < T.out.length && j < P.out.length) {
    if (T.out[i] === P.out[j]) { i += 1; j += 1; continue; }
    if (P.out.startsWith('hit', j) && T.out[i] !== 'h') { j += 3; continue; }
    break;
  }
  if (i >= T.out.length) { console.log(`\n## ${r.monster} / ${r.row}: matches once print's "Hit:" is allowed for`); continue; }
  console.log(`\n## ${r.monster} / ${r.sec} / ${r.row} (matched ${i} of ${T.out.length})`);
  console.log(`   ours: …${r.text.slice(Math.max(0, T.idx[i] - 60), T.idx[i] + 90).replace(/\n/g, ' ⏎ ')}`);
  console.log(`   PDF : …${raw.slice(Math.max(0, P.idx[j] - 60), P.idx[j] + 90)}`);
}
