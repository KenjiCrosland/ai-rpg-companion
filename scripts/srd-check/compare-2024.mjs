// Our 2024 SRD file against the official SRD 5.2.1 PDF (the authority), field by field.
import fs from 'node:fs';
const [, , oursPath, blocksPath] = process.argv;
const O = JSON.parse(fs.readFileSync(oursPath, 'utf8')); const B = JSON.parse(fs.readFileSync(blocksPath, 'utf8'));
const n = (s) => String(s ?? '').toLowerCase().replace(/[^a-z]/g, '');
const byName = new Map(B.map((b) => [n(b.name), b]));
const loose = (s) => String(s ?? '').toLowerCase().replace(/[’‘]/g, "'").replace(/[−–]/g, '-').replace(/-\s+/g, '').replace(/\s+/g, ' ').replace(/\s*;\s*/g, '; ').trim();
const flat = (s) => String(s ?? '').toLowerCase().replace(/[^a-z0-9]/g, '');
const diff = {}; const add = (k, m, ours, pdf) => { (diff[k] ??= []).push(`${m.name}: ours "${ours}" | PDF "${pdf}"`); };
const caseOnly = {};
let checked = 0; const rowMiss = []; const headDiff = []; let rows = 0;
for (const m of O) {
  const b = byName.get(n(m.name)); if (!b) continue; checked += 1;
  const f = b.fields;
  // size, type, alignment
  const sl = /^(.+?) ([A-Z][a-z]+(?: \([^)]*\))?), (.+)$/.exec(b.sizeLine);
  const ourType = m.type + (m.subtype ? ` (${m.subtype})` : '');
  if (!sl) add('sizeLine unread', m, '', b.sizeLine);
  else {
    if (loose(m.size) !== loose(sl[1])) add('size', m, m.size, sl[1]);
    if (loose(ourType) !== loose(sl[2])) add('type', m, ourType, sl[2]);
    if (loose(m.alignment) !== loose(sl[3])) add('alignment', m, m.alignment, sl[3]);
  }
  const ac = /^(\d+)\s+Initiative ([+−-]\d+) \((\d+)\)/.exec(f.AC ?? '');
  if (!ac) add('AC line unread', m, '', f.AC);
  else {
    if (m.ac !== Number(ac[1])) add('ac', m, m.ac, ac[1]);
    if (m.initiative_bonus !== Number(ac[2].replace('−', '-'))) add('initiative bonus', m, m.initiative_bonus, ac[2]);
    if (m.initiative_score !== Number(ac[3])) add('initiative score', m, m.initiative_score, ac[3]);
  }
  const hp = /^(\d+)\s*\((.+)\)/.exec(f.HP ?? '');
  if (!hp) add('HP line unread', m, '', f.HP);
  else {
    if (m.hp !== Number(hp[1])) add('hp', m, m.hp, hp[1]);
    if (flat(m.hp_formula) !== flat(hp[2])) add('hp formula', m, m.hp_formula, hp[2]);
  }
  for (const [k, label] of [['speed', 'Speed'], ['skills', 'Skills'], ['gear', 'Gear'], ['senses', 'Senses'], ['languages', 'Languages'], ['resistances', 'Resistances'], ['vulnerabilities', 'Vulnerabilities'], ['immunities', 'Immunities']]) {
    const ours = m[k] ?? ''; const pdf = f[label] ?? '';
    if (flat(ours) === flat(pdf)) { if (String(ours).replace(/\s+/g, ' ').replace(/[’]/g, "'") !== String(pdf).replace(/-\s+/g, '').replace(/\s+/g, ' ').replace(/[’]/g, "'").replace(/−/g, '-') && ours.toLowerCase() !== pdf.toLowerCase()) { /* spacing only */ } if (ours !== pdf && ours.toLowerCase().replace(/[^a-z0-9]/g, '') === pdf.toLowerCase().replace(/[^a-z0-9]/g, '') && ours.replace(/[^A-Za-z]/g, '') !== pdf.replace(/[^A-Za-z]/g, '')) (caseOnly[k] ??= []).push(m.name); continue; }
    add(k, m, ours, pdf);
  }
  for (const s of ['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA']) {
    if (m.stats?.[s] !== b.stats[s]) add('score', m, `${s} ${m.stats?.[s]}`, `${s} ${b.stats[s]}`);
    if (m.saves?.[s] !== b.saves[s]) add('save', m, `${s} ${m.saves?.[s]}`, `${s} ${b.saves[s]}`);
  }
  const cr = /^(\S+) \(XP ([\d,]+)(?:, or ([\d,]+) in lair)?; PB ([+−-]\d+)\)/.exec(f.CR ?? '');
  if (!cr) add('CR line unread', m, m.cr_str, f.CR);
  else {
    if (String(m.cr_str) !== cr[1]) add('cr', m, m.cr_str, cr[1]);
    if (m.xp !== Number(cr[2].replace(/,/g, ''))) add('xp', m, m.xp, cr[2]);
    if (m.pb !== Number(cr[4].replace('−', '-'))) add('pb', m, m.pb, cr[4]);
  }
  // section headings
  const oh = Object.keys(m.sections ?? {}).filter((k) => m.sections[k].length).sort().join(', '); const ph = [...new Set(b.heads)].sort().join(', ');
  if (oh !== ph) headDiff.push(`${m.name}: ours [${oh}] | PDF [${ph}]`);
  // every row of ours, name and text, found whole in the PDF block
  const stream = flat(b.lines.join(' '));
  for (const [sec, rs] of Object.entries(m.sections ?? {})) for (const r of rs) {
    rows += 1;
    const nameOk = stream.includes(flat(r.name)); const textFlat = flat(r.text);
    const textOk = stream.includes(textFlat) || stream.replace(/hit/g, '').includes(textFlat.replace(/hit/g, ''));
    if (!nameOk || !textOk) rowMiss.push({ monster: m.name, sec, row: r.name, nameOk, textOk, text: r.text });
  }
}
console.log(`checked ${checked} of ${O.length} monsters against their PDF block; rows ${rows}`);
for (const [k, v] of Object.entries(diff)) { console.log(`\n${k}: ${v.length}`); for (const x of v.slice(0, 40)) console.log('   ' + x.slice(0, 260)); }
console.log('\ncase only:', Object.entries(caseOnly).map(([k, v]) => `${k} ${v.length}`).join(', '));
console.log(`\nsection headings differ: ${headDiff.length}`); for (const x of headDiff.slice(0, 30)) console.log('   ' + x);
console.log(`\nrows of ours not found whole in the PDF block: ${rowMiss.length} (name missing ${rowMiss.filter((r) => !r.nameOk).length})`);
if (process.argv[4]) fs.writeFileSync(process.argv[4], JSON.stringify(rowMiss, null, 1));
for (const r of rowMiss.slice(0, 25)) console.log(`   ${r.monster} / ${r.sec} / ${r.row}${r.nameOk ? '' : ' [NAME]'}: ${r.text.slice(0, 150)}`);
