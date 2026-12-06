#!/usr/bin/env node
/**
 * DOES A SAVED SHEET SURVIVE A TRIP THROUGH THE OTHER EDITION'S SHAPE AND BACK? (scripts/smoke-evidence/HANDOFF-sheet-editor-report-2026-12-06.md,
 * section 2.) Every recorded sheet of both forties, their cached other editions, and the pinned sheets. Counted only
 * on what a GM can edit: the top fields and each row's section, name and text, whatever order the rows come back in.
 * Usage: node --import ./scripts/alias-loader.mjs scripts/measure-sheet-shape-roundtrip.mjs "$PWD"
 */
import fs from 'node:fs'; import path from 'node:path';
const ROOT = process.argv[2];
const { toLegacyModel, fromLegacyModel } = await import(path.join(ROOT, 'src/tools/statblock-generator/format-2024/generate.mjs'));
const REC = path.join(ROOT, 'src/tools/statblock-generator/reskin/__tests__/fixtures/recordings');
const sheets = [];
for (const d of ['gm40-2026-11-25', 'baseline-2026-11-25']) for (const f of fs.readdirSync(path.join(REC, d)).sort()) {
  const s = JSON.parse(fs.readFileSync(path.join(REC, d, f), 'utf8')).sheet; if (!s) continue; sheets.push(s); if (s.other_edition) sheets.push(s.other_edition);
}
for (const v of Object.values(JSON.parse(fs.readFileSync(path.join(ROOT, 'tests/fixtures/statblock-recorded-sheets.json'), 'utf8')))) sheets.push(v.sheet);
const rows24 = (m) => Object.entries(m.sections || {}).flatMap(([sec, rows]) => (rows || []).map((r) => `${sec}|${r.name}|${r.text}`)).sort();
const LISTS14 = ['abilities', 'actions', 'bonus_actions', 'reactions', 'legendary_actions', 'lair_actions'];
const rows14 = (m) => LISTS14.flatMap((k) => (Array.isArray(m[k]) ? m[k] : []).map((r) => `${k}|${r.name}|${r.description}`)).sort();
const TOP24 = ['name','size','type','alignment','ac','hp','hp_formula','speed','cr','stats','skills','vulnerabilities','resistances','immunities','gear','senses','languages'];
const TOP14 = ['name','type_and_alignment','armor_class','hit_points','speed','challenge_rating','attributes','saving_throws','skills','damage_vulnerabilities','damage_resistances','damage_immunities','condition_immunities','senses','languages'];
const tally = { 24: { n: 0, rows: 0, top: 0, same: 0, keys: {} }, 14: { n: 0, rows: 0, top: 0, same: 0, keys: {} } }; const ex = [];
for (const s of sheets) {
  const is24 = !!s.sections; const t = tally[is24 ? 24 : 14]; t.n++;
  const a = JSON.parse(JSON.stringify(s)); const b = is24 ? fromLegacyModel(toLegacyModel(a)) : toLegacyModel(fromLegacyModel(a));
  const R = is24 ? rows24 : rows14; const A = R(s), B = R(b);
  const rowDiff = A.length !== B.length || A.some((x, i) => x !== B[i]);
  const topDiff = (is24 ? TOP24 : TOP14).filter((k) => JSON.stringify(s[k]) !== JSON.stringify(b[k]));
  if (rowDiff) { t.rows++; if (ex.length < 4) { const i = A.findIndex((x, j) => x !== B[j]); ex.push(`${is24 ? 2024 : 2014} ${s.name}\n   was: ${String(A[i]).slice(0, 150)}\n   now: ${String(B[i]).slice(0, 150)}`); } }
  if (topDiff.length) { t.top++; topDiff.forEach((k) => (t.keys[k] = (t.keys[k] || 0) + 1)); }
  if (!rowDiff && !topDiff.length) t.same++;
}
for (const e of [2014, 2024]) { const t = tally[e % 100]; console.log(`${e} sheets ${t.n}: every editable field and row the same ${t.same}; a row differs ${t.rows}; a top field differs ${t.top} ${JSON.stringify(t.keys)}`); }
console.log(ex.join('\n'));
