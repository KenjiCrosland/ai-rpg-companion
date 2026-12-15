// Our 2014 SRD file against the official SRD 5.1 PDF, field by field.
import fs from 'node:fs';
const [, , oursPath, blocksPath, missOut] = process.argv;
const O = JSON.parse(fs.readFileSync(oursPath, 'utf8')); const B = JSON.parse(fs.readFileSync(blocksPath, 'utf8'));
const n = (s) => String(s ?? '').toLowerCase().replace(/[^a-z0-9]/g, '');
const byName = new Map(B.map((b) => [n(b.name), b]));
const alias = { [n('Elf, Drow')]: 'drow' };
const find = (m) => byName.get(n(m.name)) ?? byName.get(alias[n(m.name)]);
const flat = (s) => String(s ?? '').toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9]/g, '');
const diff = {}; const add = (k, m, ours, pdf) => { (diff[k] ??= []).push(`${m.name}: ours "${ours}" | PDF "${pdf}"`); };
let checked = 0; const notFound = []; const rowMiss = []; let rows = 0; const caseOnly = {};
const FIELDS = [['type_and_alignment', null], ['armor_class', 'Armor Class'], ['hit_points', 'Hit Points'], ['speed', 'Speed'], ['saving_throws', 'Saving Throws'], ['skills', 'Skills'], ['damage_vulnerabilities', 'Damage Vulnerabilities'], ['damage_resistances', 'Damage Resistances'], ['damage_immunities', 'Damage Immunities'], ['condition_immunities', 'Condition Immunities'], ['senses', 'Senses'], ['languages', 'Languages'], ['challenge_rating', 'Challenge']];
for (const m of O) {
  const b = find(m); if (!b) { notFound.push(m.name); continue; } checked += 1;
  for (const [k, label] of FIELDS) {
    let ours = String(m[k] ?? '').trim(); let pdf = (label ? b.fields[label] : b.sizeLine) ?? '';
    if (k === 'challenge_rating') { pdf = pdf.replace(/\s*\(.*$/, ''); ours = ours.replace(/\s*\(.*$/, ''); }
    if (flat(ours) === flat(pdf)) continue;
    add(k, m, ours, pdf);
  }
  const st = ['str', 'dex', 'con', 'int', 'wis', 'cha'].map((s) => m[s]);
  if (st.join() !== b.stats.join()) add('scores', m, st.join(' '), b.stats.join(' '));
  const oh = [m.actions?.length && 'Actions', m.reactions?.length && 'Reactions', m.legendary_actions?.length && 'Legendary Actions'].filter(Boolean).sort().join(', ');
  const ph = [...new Set(b.heads)].sort().join(', ');
  if (oh !== ph) (diff.headings ??= []).push(`${m.name}: ours [${oh}] | PDF [${ph}]`);
  const stream = flat(b.lines.join(' '));
  for (const [sec, rs] of [['abilities', m.abilities], ['actions', m.actions], ['reactions', m.reactions], ['legendary_actions', m.legendary_actions]]) for (const r of rs ?? []) {
    rows += 1; const nameOk = stream.includes(flat(r.name)); const textOk = stream.includes(flat(r.description));
    if (!nameOk || !textOk) rowMiss.push({ monster: m.name, sec, row: r.name, nameOk, textOk, text: r.description });
  }
}
console.log(`checked ${checked} of ${O.length}; not in the PDF: ${notFound.join(', ')}; rows ${rows}`);
for (const [k, v] of Object.entries(diff)) { console.log(`\n${k}: ${v.length}`); for (const x of v) console.log('   ' + x.slice(0, 240)); }
console.log(`\nrows of ours not found whole in the PDF block: ${rowMiss.length} (name missing ${rowMiss.filter((r) => !r.nameOk).length})`);
if (missOut) fs.writeFileSync(missOut, JSON.stringify(rowMiss, null, 1));
