#!/usr/bin/env node
/**
 * WHAT DO PRINT'S SPELLCASTING ROWS LOOK LIKE? (the spell block order, 7 December.) Every row of SRD 2024 and SRD 2014
 * named "Spellcasting" or "Innate Spellcasting": where it sits, the sentence it opens with, how its lines are labelled,
 * what is written beside a spell's name, and how many of its spells the page's spell table knows. Measurement only.
 * Usage: node --import ./scripts/alias-loader.mjs scripts/measure-spell-rows.mjs "$PWD"
 */
import fs from 'node:fs'; import path from 'node:path';
const R = process.argv[2];
const { PRINT_2014_RAW, legacyToBlock } = await import(path.join(R, 'src/tools/statblock-generator/reskin/print-2014.mjs'));
const { spellUses } = await import(path.join(R, 'src/tools/statblock-generator/format-2024/spell-damage.mjs'));
const TABLE = JSON.parse(fs.readFileSync(path.join(R, 'src/data/spell-damage.json'), 'utf8'));
const known = new Set([...Object.keys(TABLE.spells), ...TABLE._meta.not_damage].map((n) => n.toLowerCase()));
const srd = JSON.parse(fs.readFileSync(path.join(R, 'src/data/srd52-monsters.json'), 'utf8'));
const sources = {
  'SRD 2024': (Array.isArray(srd) ? srd : Object.values(srd)).filter((m) => m.sections).map((m) => ({ ed: '2024', sheet: m })),
  'SRD 2014': PRINT_2014_RAW.map((x) => ({ ed: '2014', sheet: legacyToBlock(x) })).filter((s) => Number.isFinite(s.sheet.cr) && s.sheet.hp > 0),
};
const bump = (o, k) => { o[k] = (o[k] || 0) + 1; };
const show = (o, n = 12) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, n).map(([k, v]) => `${k} ${v}`).join(' · ');
for (const [label, list] of Object.entries(sources)) {
  let rows = 0; const where = {}, leads = {}, labels = {}, notes = {}, abilities = {}; const names = new Map(); let lines = 0; let extraSentences = 0; const samples = [];
  for (const { ed, sheet } of list) for (const [sec, es] of Object.entries(sheet.sections ?? {})) for (const e of es ?? []) {
    if (!/^(Innate )?Spellcasting/i.test(e.name ?? '')) continue;
    rows++; bump(where, `${sec}: ${String(e.name).replace(/ \(.*\)$/, '')}`);
    const text = String(e.text ?? '');
    const [lead, ...rest] = text.split('\n');
    const inline = /^(?:The |)([A-Za-z' -]+?) (?:casts|is an?|can innately)/.exec(lead)?.[1] ?? '?';
    // the opening sentence with the monster, the ability and the numbers taken out
    const shape = (inline === '?' ? lead : lead.replace(new RegExp(inline.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), 'X')).replace(/Intelligence|Wisdom|Charisma/g, 'ABILITY').replace(/\d+(?:st|nd|rd|th)-level/g, 'Nth-level').replace(/[+-]?\d+/g, 'N').replace(/\*/g, '');
    bump(leads, shape); if (samples.length < 2) samples.push(`[${sheet.name}] ${text.slice(0, 420).replace(/\n/g, ' ⏎ ')}`);
    bump(abilities, /Intelligence|Wisdom|Charisma/.exec(lead)?.[0] ?? 'none named');
    for (const raw of rest) {
      const at = raw.indexOf(':'); if (at < 0) { if (raw.trim()) extraSentences++; continue; }
      lines++; bump(labels, raw.slice(0, at).replace(/\*/g, '').replace(/\d+/g, 'N').trim());
      for (const part of raw.slice(at + 1).split(',')) {
        const note = /\(([^)]*)\)/.exec(part)?.[1]; if (note) bump(notes, note.replace(/\d+/g, 'N'));
        const n = part.replace(/[*.]/g, '').replace(/\(.*?\)/g, '').trim(); if (n.length > 2) names.set(n.toLowerCase(), (names.get(n.toLowerCase()) ?? 0) + 1);
      }
    }
  }
  const all = [...names.keys()];
  console.log(`\n${label}: ${rows} spellcasting rows · ${lines} spell lines · ${all.length} different spells named (the page's table knows ${all.filter((n) => known.has(n)).length} of them)`);
  console.log('   where:', show(where));
  console.log('   ability:', show(abilities));
  console.log('   line labels:', show(labels, 16));
  console.log('   written beside a spell:', show(notes, 10));
  console.log(`   lines after the list that are not a spell line: ${extraSentences}`);
  console.log('   the opening sentence, by shape:'); for (const [k, v] of Object.entries(leads).sort((a, b) => b[1] - a[1]).slice(0, 5)) console.log(`     ${String(v).padStart(3)}  ${k.slice(0, 300)}`);
  for (const s of samples) console.log('   e.g.', s);
}
