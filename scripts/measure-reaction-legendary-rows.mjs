#!/usr/bin/env node
/**
 * WHAT DO REACTIONS AND LEGENDARY ACTIONS LOOK LIKE, AND WHAT DOES THE READER MAKE OF THEM? (the reactions and
 * legendary actions order, 8 December.) Every Reactions and Legendary Actions row of SRD 2024, SRD 2014 and the
 * recorded sheets of both forties: how it is written, what the reader reads it as, its cost and "once a round", how
 * many uses a round the sheet states, and what damage per round counts of it today. Measurement only.
 * Usage: node --import ./scripts/alias-loader.mjs scripts/measure-reaction-legendary-rows.mjs "$PWD"
 */
import fs from 'node:fs'; import path from 'node:path';
const R = process.argv[2];
const { readRow, rowContext, inlineOf, ensureRowIds } = await import(path.join(R, 'src/tools/statblock-generator/format-2024/row-fields.mjs'));
const { PRINT_2014_RAW, legacyToBlock } = await import(path.join(R, 'src/tools/statblock-generator/reskin/print-2014.mjs'));
const { fromLegacyModel } = await import(path.join(R, 'src/tools/statblock-generator/format-2024/generate.mjs'));
const { sustainedOf } = await import(path.join(R, 'src/tools/statblock-generator/reskin/damage-read.mjs'));
const srd = JSON.parse(fs.readFileSync(path.join(R, 'src/data/srd52-monsters.json'), 'utf8'));
const REC = path.join(R, 'src/tools/statblock-generator/reskin/__tests__/fixtures/recordings');
const rec = ['gm40-2026-11-25', 'baseline-2026-11-25'].flatMap((d) => fs.readdirSync(path.join(REC, d)).sort().map((f) => JSON.parse(fs.readFileSync(path.join(REC, d, f), 'utf8')).sheet).filter(Boolean));
const sources = {
  'SRD 2024': (Array.isArray(srd) ? srd : Object.values(srd)).filter((m) => m.sections).map((m) => ({ ed: '2024', sheet: m, raw: m })),
  'SRD 2014': PRINT_2014_RAW.map((x) => ({ ed: '2014', sheet: legacyToBlock(x), raw: x })).filter((s) => Number.isFinite(s.sheet.cr) && s.sheet.hp > 0),
  'Forties, 2024 sheets': rec.filter((s) => s.sections).map((s) => ({ ed: '2024', sheet: s, raw: s })),
  'Forties, 2014 sheets': rec.filter((s) => !s.sections).map((s) => ({ ed: '2014', sheet: { ...fromLegacyModel(s), inline: s.inline }, raw: s })),
};
const bump = (o, k) => { o[k] = (o[k] || 0) + 1; };
const show = (o) => Object.entries(o).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}`).join(' · ') || 'none';
for (const [label, list] of Object.entries(sources)) {
  const rx = { rows: 0, sheets: 0, form: {}, kind: {}, dice: 0, rawKeys: {} };
  const lg = { rows: 0, sheets: 0, kind: {}, cost: {}, once: 0, uses: {}, before: 0, counted: {}, samplesUnread: [] };
  for (const { ed, sheet: saved, raw } of list) {
    const sheet = ensureRowIds(JSON.parse(JSON.stringify(saved)));
    const ctx = rowContext(sheet, { edition: ed, inline: sheet.inline ?? inlineOf(sheet) });
    const rs = sheet.sections?.Reactions ?? [];
    if (rs.length) rx.sheets++;
    for (const row of rs) {
      rx.rows++; const t = String(row.text ?? '');
      bump(rx.form, /Trigger:/.test(t) && /Response:/.test(t) ? 'Trigger … Response …' : 'a plain sentence');
      if (/\d+ \(\d+d\d+/.test(t)) rx.dice++;
      const r = readRow(row, 'Reactions', ctx);
      bump(rx.kind, r?.fields ? `read: ${r.fields.kind}` : r?.unread ? `unread: ${r.unread.split(':')[0]}` : (/Attack Roll|Attack:/.test(t) ? 'attack words, not read' : /saving throw/i.test(t) ? 'a save in its text, not a save row' : 'other (no attack, no save)'));
    }
    const ls = (sheet.sections?.['Legendary Actions'] ?? []).filter((e) => !/^Legendary Action Uses/.test(e.name ?? ''));
    if (!ls.length) continue;
    lg.sheets++; bump(lg.uses, String(sheet.legendary_uses ?? raw.legendary_uses ?? 'not stated'));
    let s = null; try { s = sustainedOf(sheet, ed); } catch { s = null; }
    bump(lg.counted, s?.legendary?.avg ? 'a legendary action is counted' : 'none deals counted damage');
    for (const row of ls) {
      lg.rows++; const t = String(row.text ?? '');
      const cost = /\(Costs (\d+) Actions?\)/i.exec(row.name ?? ''); bump(lg.cost, cost ? `costs ${cost[1]}` : 'costs 1');
      const r = readRow(row, 'Legendary Actions', ctx);
      if (r?.once) lg.once++;
      if (r?.fields?.kind === 'use-attack' && r.fields.before) lg.before++;
      const k = r?.fields ? `read: ${r.fields.kind}` : r?.unread ? `unread: ${r.unread.split(':')[0]}` : (/\d+ \(\d+d\d+/.test(t) ? 'dice, not read' : 'other (no attack, no save, no dice)');
      bump(lg.kind, k);
      if (!r?.fields && /\d+ \(\d+d\d+|makes|attack/i.test(t) && lg.samplesUnread.length < 6) lg.samplesUnread.push(`[${sheet.name}] ${row.name}: ${t.slice(0, 170)}`);
    }
  }
  console.log(`\n${label} (${list.length} sheets)`);
  console.log(`  REACTIONS: ${rx.rows} rows on ${rx.sheets} sheets · written as: ${show(rx.form)} · with damage dice: ${rx.dice}`);
  console.log(`     what the reader makes of them: ${show(rx.kind)}`);
  console.log(`  LEGENDARY: ${lg.rows} rows on ${lg.sheets} sheets · uses a round: ${show(lg.uses)} · ${show(lg.cost)} · once a round: ${lg.once} · "use an attack" with words before it: ${lg.before}`);
  console.log(`     what the reader makes of them: ${show(lg.kind)}`);
  console.log(`     damage per round today: ${show(lg.counted)}`);
  for (const x of lg.samplesUnread) console.log('     not read, e.g.', x);
}
// where a 2014 page sheet keeps reactions and bonus actions
const keys = {}; for (const s of rec.filter((x) => !x.sections)) for (const k of ['reactions', 'bonus_actions', 'legendary_actions', 'legendary_description']) if (Array.isArray(s[k]) ? s[k].length : s[k]) bump(keys, k);
console.log('\n2014 page sheets (recorded) with each list:', show(keys), `of ${rec.filter((x) => !x.sections).length}`);
