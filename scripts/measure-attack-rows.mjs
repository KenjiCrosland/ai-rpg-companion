#!/usr/bin/env node
/**
 * HOW MANY ATTACK ROWS DOES THE READER TURN INTO FIELDS? (scripts/smoke-evidence/HANDOFF-attack-form-report-2026-12-06.md.) Every row
 * of SRD 2024, SRD 2014 and the recorded sheets of both forties that opens like an attack ("… Attack Roll:" or
 * "… Weapon/Spell Attack:"): read into fields or not (by reason), and what the read ones carry.
 * Usage: node --import ./scripts/alias-loader.mjs scripts/measure-attack-rows.mjs "$PWD"
 */
import fs from 'node:fs'; import path from 'node:path';
const R = process.argv[2];
const { readRow, rowContext, inlineOf, ensureRowIds, ACTION_SECTIONS } = await import(path.join(R, 'src/tools/statblock-generator/format-2024/row-fields.mjs'));
const { PRINT_2014_RAW, legacyToBlock } = await import(path.join(R, 'src/tools/statblock-generator/reskin/print-2014.mjs'));
const { fromLegacyModel } = await import(path.join(R, 'src/tools/statblock-generator/format-2024/generate.mjs'));
const srd = JSON.parse(fs.readFileSync(path.join(R, 'src/data/srd52-monsters.json'), 'utf8'));
const REC = path.join(R, 'src/tools/statblock-generator/reskin/__tests__/fixtures/recordings');
const sources = {
  'SRD 2024': (Array.isArray(srd) ? srd : Object.values(srd)).filter((m) => m.sections).map((m) => ({ ed: '2024', sheet: m })),
  'SRD 2014': PRINT_2014_RAW.map((x) => ({ ed: '2014', sheet: legacyToBlock(x) })).filter((s) => Number.isFinite(s.sheet.cr) && s.sheet.hp > 0),
  Forties: ['gm40-2026-11-25', 'baseline-2026-11-25'].flatMap((d) => fs.readdirSync(path.join(REC, d)).sort().map((f) => {
    const s = JSON.parse(fs.readFileSync(path.join(REC, d, f), 'utf8')).sheet; if (!s) return null;
    return s.sections ? { ed: '2024', sheet: s } : { ed: '2014', sheet: { ...fromLegacyModel(s), inline: s.inline } };
  }).filter(Boolean)),
};
const LOOKS = /^\*{0,3}(Melee|Ranged)[^:]{0,40}(Attack Roll|Weapon Attack|Spell Attack):/;
for (const [label, list] of Object.entries(sources)) {
  let looks = 0, read = 0; const why = {}; const lead = {}; const bonuses = {}; const dice = {}; const t = { also: 0, two: 0, three: 0, noDamage: 0, noAbility: 0, bonus: 0, melee: 0, ranged: 0, either: 0 };
  for (const { ed, sheet: saved } of list) {
    // a copy with row ids: the reader works out each attack's ability across the whole sheet, by row id
    const sheet = ensureRowIds(JSON.parse(JSON.stringify(saved)));
    const ctx = rowContext(sheet, { edition: ed, inline: sheet.inline ?? inlineOf(sheet) });
    for (const sec of ACTION_SECTIONS) for (const row of sheet.sections?.[sec] ?? []) {
      if (!LOOKS.test(String(row.text ?? ''))) continue; looks++;
      const r = readRow(row, sec, ctx);
      if (r?.fields?.kind === 'attack') { read++; const f = r.fields; t[f.form]++; if (f.also) t.also++; if (f.damage.length === 2) t.two++; if (f.damage.length > 2) t.three++; if (!f.damage.length) t.noDamage++; if (!f.ability) t.noAbility++; if (f.bonus) { t.bonus++; bonuses[f.bonus] = (bonuses[f.bonus] || 0) + 1; } if (f.also) { const k = f.damage.length ? JSON.stringify(f.also.slice(0, 2)) : 'no damage: the whole text'; lead[k] = (lead[k] || 0) + 1; } for (const d of f.damage) { const k = d.n ? `d${d.die}` : 'no dice'; dice[k] = (dice[k] || 0) + 1; if (typeof d.flat === 'number' && d.flat && d.n) dice['dice with a typed flat number'] = (dice['dice with a typed flat number'] || 0) + 1; } }
      else { const k = r?.unread ?? `read as ${r?.fields?.kind ?? 'nothing'}`; why[k] = (why[k] || 0) + 1; }
    }
  }
  const pct = (n) => `${n} (${Math.round((n / read) * 100)}%)`;
  console.log(`${label}: ${looks} rows open like an attack · read into fields ${read} (${Math.round((read / looks) * 100)}%)`);
  console.log(`   of the read: melee ${pct(t.melee)} · ranged ${pct(t.ranged)} · either ${pct(t.either)} · text after the damage ${pct(t.also)} · two damage lines ${pct(t.two)} · three or more ${t.three} · no damage ${pct(t.noDamage)} · no ability fits ${pct(t.noAbility)} · a bonus beyond ability and proficiency ${pct(t.bonus)}`);
  console.log('   how the text after the damage begins:', JSON.stringify(lead), '· bonuses:', JSON.stringify(bonuses));
  console.log('   damage lines by die:', JSON.stringify(dice));
  console.log('   not read:', Object.entries(why).sort((a, b) => b[1] - a[1]).map(([k, n]) => `${k} (${n})`).join(' | ') || 'none');
}
