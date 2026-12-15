// Rows the PDF block has that ours does not: every line in a block's body that opens "Name." or "Name (…)." and is not one of our row names.
import fs from 'node:fs';
const [, , oursPath, blocksPath, dbPath] = process.argv;
const O = JSON.parse(fs.readFileSync(oursPath, 'utf8')); const B = JSON.parse(fs.readFileSync(blocksPath, 'utf8')); const D = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
const n = (s) => String(s ?? '').toLowerCase().replace(/[^a-z0-9]/g, ''); const byName = new Map(B.map((b) => [n(b.name), b]));
const HEAD = /^(Traits|Actions|Bonus Actions|Reactions|Legendary Actions)$/;
let extra = 0; let nameDiff = 0;
for (const m of O) {
  const b = byName.get(n(m.name)); const ours = new Set(Object.values(m.sections).flat().map((r) => n(r.name)));
  const oursBase = new Set(Object.values(m.sections).flat().map((r) => n(r.name.replace(/\s*\(.*$/, ''))));
  let body = false; const found = [];
  for (const t of b.lines) {
    if (HEAD.test(t)) { body = true; continue; } if (!body) continue;
    const x = /^([A-Z][A-Za-z’'\-]*(?: (?:[A-Z][A-Za-z’'\-]*|of|the|and|in|to|with|or))*(?: \([^)]*\))?)\. (?=[A-Z])/.exec(t);
    if (x && x[1].split(' ').length <= 7) found.push(x[1]);
  }
  for (const f of found) {
    if (ours.has(n(f))) continue;
    if (oursBase.has(n(f.replace(/\s*\(.*$/, '')))) { nameDiff += 1; const mine = Object.values(m.sections).flat().find((r) => n(r.name.replace(/\s*\(.*$/, '')) === n(f.replace(/\s*\(.*$/, ''))); console.log(`NAME  ${m.name}: ours "${mine.name}" | PDF "${f}"`); continue; }
    extra += 1; console.log(`EXTRA ${m.name}: PDF has "${f}"`);
  }
}
console.log(`\nrows in the PDF not in ours: ${extra} | same row, different name: ${nameDiff}`);
// second reading: the open database's row names
const dn = new Map(D.map((x) => [n(x.name), x])); let dd = 0; let both = 0;
for (const m of O) { const d = dn.get(n(m.name)); if (!d) continue; both += 1; const mine = new Set(Object.values(m.sections).flat().map((r) => n(r.name.replace(/\s*\(.*$/, '')))); const theirs = [...(d.special_abilities ?? []), ...(d.actions ?? []), ...(d.bonus_actions ?? []), ...(d.reactions ?? []), ...(d.legendary_actions ?? [])].map((r) => r.name); const miss = theirs.filter((t) => !mine.has(n(t.replace(/\s*\(.*$/, '')))); if (miss.length) { dd += 1; console.log(`DB    ${m.name}: database has ${JSON.stringify(miss)}`); } }
console.log(`database: matched ${both}; monsters where it names a row ours lacks: ${dd}`);
