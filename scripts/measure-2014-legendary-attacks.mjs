#!/usr/bin/env node
/**
 * WHAT WOULD COUNTING 2014'S LEGENDARY ATTACKS DO? (the 2014 legendary attacks order, 8 December.) On a 2014 sheet a
 * legendary action written "The dragon makes a tail attack." is not counted in damage per round: the text read looks
 * for 2024's "makes one Tail attack". The reader reads the 2014 sentence already. This prices every legendary row the
 * reader reads as "use an attack" the way a form-made row is priced (the attack it names, as often as three uses and
 * its cost allow), takes the strongest legendary option as the check does, and lists every sheet whose damage per
 * round would move. Legendary damage is added to every round, so the figure moves by exactly the difference.
 * Usage: node --import ./scripts/alias-loader.mjs scripts/measure-2014-legendary-attacks.mjs "$PWD"
 */
import fs from 'node:fs'; import path from 'node:path';
const R = process.argv[2];
const { readRow, rowContext, inlineOf, ensureRowIds } = await import(path.join(R, 'src/tools/statblock-generator/format-2024/row-fields.mjs'));
const { PRINT_2014_RAW, legacyToBlock } = await import(path.join(R, 'src/tools/statblock-generator/reskin/print-2014.mjs'));
const { fromLegacyModel } = await import(path.join(R, 'src/tools/statblock-generator/format-2024/generate.mjs'));
const { sustainedOf, attackRowsOf } = await import(path.join(R, 'src/tools/statblock-generator/reskin/damage-read.mjs'));
const { balanceCheck, judgeValue } = await import(path.join(R, 'src/tools/statblock-generator/format-2024/balance-check.mjs'));
const EXPECTED = JSON.parse(fs.readFileSync(path.join(R, 'src/data/expected-values.json'), 'utf8'));
const srd = JSON.parse(fs.readFileSync(path.join(R, 'src/data/srd52-monsters.json'), 'utf8'));
const REC = path.join(R, 'src/tools/statblock-generator/reskin/__tests__/fixtures/recordings');
const rec = (d) => fs.readdirSync(path.join(REC, d)).sort().map((f) => ({ f, s: JSON.parse(fs.readFileSync(path.join(REC, d, f), 'utf8')).sheet })).filter((x) => x.s);
const sources = {
  'SRD 2014': PRINT_2014_RAW.map((x) => ({ ed: '2014', page: legacyToBlock(x), model: legacyToBlock(x) })).filter((s) => Number.isFinite(s.model.cr) && s.model.hp > 0),
  'SRD 2024': (Array.isArray(srd) ? srd : Object.values(srd)).filter((m) => m.sections).map((m) => ({ ed: '2024', page: m, model: m })),
  'GM forty': rec('gm40-2026-11-25').map(({ s }) => ({ ed: s.sections ? '2024' : '2014', page: s, model: s.sections ? s : { ...fromLegacyModel(s), inline: s.inline } })),
  'Canary forty': rec('baseline-2026-11-25').map(({ s }) => ({ ed: s.sections ? '2024' : '2014', page: s, model: s.sections ? s : { ...fromLegacyModel(s), inline: s.inline } })),
};
for (const [label, list] of Object.entries(sources)) {
  let sheets = 0; const moved = []; const verdicts = {}; const crs = {};
  for (const { ed, page, model: saved } of list) {
    const model = ensureRowIds(JSON.parse(JSON.stringify(saved)));
    const ls = (model.sections?.['Legendary Actions'] ?? []).filter((e) => !/^Legendary Action Uses/.test(e.name ?? ''));
    if (!ls.length) continue; sheets++;
    const ctx = rowContext(model, { edition: ed, inline: model.inline ?? inlineOf(model) });
    const atk = attackRowsOf(model);
    const now = sustainedOf(model, ed).legendary;
    let best = now?.avg ?? 0; let by = now?.name ?? 'none';
    for (const row of ls) {
      if (row.fields) continue;
      const r = readRow(row, 'Legendary Actions', ctx);
      if (r?.fields?.kind !== 'use-attack') continue;
      const a = atk.find((x) => x.e.id === r.fields.row); if (!a) continue;
      const avg = a.avg * r.fields.count * (r.once ? 1 : Math.max(1, Math.floor(3 / (r.cost || 1))));
      if (avg > best) { best = avg; by = row.name; }
    }
    const rise = best - (now?.avg ?? 0); if (!rise) continue;
    let d; try { d = balanceCheck(ed === '2014' && !page.sections ? page : model, { edition: ed }).stats.find((s) => s.key === 'dpr'); } catch { continue; }
    const after = Math.round(d.value + rise);
    const j = judgeValue(ed === '2014' && !page.sections ? page : model, 'dpr', after, { edition: ed });
    bump(verdicts, `${d.verdict} → ${j.verdict}`); bump(crs, String(model.cr));
    moved.push(`${model.name} (CR ${model.cr}): ${d.value} → ${after} · typical ${Math.round(d.band?.typical ?? 0)} · ${d.verdict} → ${j.verdict} · ${now?.name ?? 'none'} ${now?.avg ?? 0} → ${by} ${best}`);
  }
  console.log(`\n${label}: ${sheets} sheets with legendary actions · damage per round would move on ${moved.length} · verdicts ${JSON.stringify(verdicts)}`);
  for (const m of moved) console.log('   ' + m);
  if (label === 'SRD 2014') console.log(`   CRs of the moved sheets: ${Object.keys(crs).sort((a, b) => a - b).join(', ')} · CRs whose typical figures come from SRD 2014 (rich): ${EXPECTED['2014'].rich_crs.join(', ')}`);
}
function bump(o, k) { o[k] = (o[k] || 0) + 1; }
