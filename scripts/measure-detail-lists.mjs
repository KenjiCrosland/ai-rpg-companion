#!/usr/bin/env node
/**
 * HOW ARE RESISTANCE AND IMMUNITY LINES WRITTEN? (scripts/smoke-evidence/HANDOFF-detail-chips-report-2026-12-06.md) Every such line
 * on SRD 2024 and on the recorded sheets of both forties: split on ";" into groups and "," into items, joined back.
 * Counts the lines that join back exactly, are alphabetical, their case, and how a 2024 Immunities line groups.
 * Usage: node --import ./scripts/alias-loader.mjs scripts/measure-detail-lists.mjs "$PWD"
 */
import fs from 'node:fs'; import path from 'node:path';
const R = process.argv[2];
const { DAMAGE_TYPES, CONDITIONS } = await import(path.join(R, 'src/tools/statblock-generator/format-2024/row-fields.mjs'));
const F = await import(path.join(R, 'src/tools/statblock-generator/reskin/facts.mjs'));
console.log('two copies of the lists the same:', JSON.stringify([...DAMAGE_TYPES].sort()) === JSON.stringify([...F.DAMAGE_TYPES].sort()), JSON.stringify([...CONDITIONS].sort()) === JSON.stringify([...(F.CONDITIONS ?? [])].sort()), '| counts', DAMAGE_TYPES.length, CONDITIONS.length);
const dmg = new Set(DAMAGE_TYPES.map((x) => x.toLowerCase())), cond = new Set(CONDITIONS.map((x) => x.toLowerCase()));
const srd = JSON.parse(fs.readFileSync(path.join(R, 'src/data/srd52-monsters.json'), 'utf8'));
const all = (Array.isArray(srd) ? srd : Object.values(srd)).filter((m) => m.sections);
const REC = path.join(R, 'src/tools/statblock-generator/reskin/__tests__/fixtures/recordings');
const gen = [];
for (const d of ['gm40-2026-11-25', 'baseline-2026-11-25']) for (const f of fs.readdirSync(path.join(REC, d))) { const s = JSON.parse(fs.readFileSync(path.join(REC, d, f), 'utf8')).sheet; if (s) { gen.push(s); if (s.other_edition) gen.push(s.other_edition); } }
const read = (line) => String(line).split(';').map((g) => g.split(',').map((x) => x.trim()).filter(Boolean));
const write = (groups) => groups.filter((g) => g.length).map((g) => g.join(', ')).join('; ');
const report = (label, sheets, keys) => {
  for (const k of keys) {
    let n = 0, same = 0, alpha = 0, lower = 0, title = 0, twoGroups = 0, g0dmg = 0, g1cond = 0; const bad = [];
    for (const m of sheets) { const v = m[k]; if (!v || v === 'None') continue; n++;
      const g = read(v); if (write(g) === v) same++; else if (bad.length < 2) bad.push(v);
      if (g.every((x) => x.every((it, i) => i === 0 || x[i - 1].toLowerCase() <= it.toLowerCase()))) alpha++;
      const items = g.flat(); if (items.every((x) => x === x.toLowerCase())) lower++; if (items.every((x) => /^[A-Z]/.test(x))) title++;
      if (g.length > 1) { twoGroups++; if (g[1].every((x) => cond.has(x.toLowerCase()) || /^(charmed|exhaustion)/i.test(x))) g1cond++; }
      if (g[0].every((x) => dmg.has(x.toLowerCase())) || g.length === 1) g0dmg++; }
    if (n) console.log(`${label} ${k}: ${n} lines · round trip exact ${same} · alphabetical ${alpha} · all lower case ${lower} · all capitalised ${title} · two groups ${twoGroups} (second all conditions ${g1cond})`, bad.length ? '| not exact: ' + JSON.stringify(bad) : '');
  }
};
report('SRD 2024', all, ['resistances', 'immunities', 'vulnerabilities']);
report('generated 2024', gen.filter((s) => s.sections), ['resistances', 'immunities', 'vulnerabilities']);
report('generated 2014', gen.filter((s) => !s.sections), ['damage_resistances', 'damage_immunities', 'damage_vulnerabilities', 'condition_immunities']);
// a line with one group that mixes conditions and damage types, or a condition-only immunities line
const mixed = all.map((m) => m.immunities).filter(Boolean).filter((v) => { const g = read(v); return g.length === 1 && g[0].some((x) => cond.has(x.toLowerCase())); });
console.log('SRD 2024 immunities with one group holding a condition:', mixed.length, JSON.stringify(mixed.slice(0, 4)));
