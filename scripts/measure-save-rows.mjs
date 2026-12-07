#!/usr/bin/env node
/**
 * WHAT DO PRINT'S SAVE ROWS LOOK LIKE, AND WHAT CAN THE SAVE FORM SAY? (the Save form order, 6 December.) Every row of
 * SRD 2024 and the recorded 2024 sheets of both forties that opens "… Saving Throw: DC": where it sits, how often it
 * can be used (the gate in its name), who it targets, how a condition it imposes ends, and what the reader turns into
 * fields. Print's own sentences are counted here; nothing in the product reads these patterns.
 * Usage: node --import ./scripts/alias-loader.mjs scripts/measure-save-rows.mjs "$PWD"
 */
import fs from 'node:fs'; import path from 'node:path';
const R = process.argv[2];
const { readRow, rowContext, inlineOf, ensureRowIds } = await import(path.join(R, 'src/tools/statblock-generator/format-2024/row-fields.mjs'));
const srd = JSON.parse(fs.readFileSync(path.join(R, 'src/data/srd52-monsters.json'), 'utf8'));
const REC = path.join(R, 'src/tools/statblock-generator/reskin/__tests__/fixtures/recordings');
const sources = {
  'SRD 2024': (Array.isArray(srd) ? srd : Object.values(srd)).filter((m) => m.sections).map((m) => m),
  'Forties (2024 sheets)': ['gm40-2026-11-25', 'baseline-2026-11-25'].flatMap((d) => fs.readdirSync(path.join(REC, d)).sort().map((f) => JSON.parse(fs.readFileSync(path.join(REC, d, f), 'utf8')).sheet).filter((s) => s?.sections)),
};
const LOOKS = /^\*{0,3}(Strength|Dexterity|Constitution|Intelligence|Wisdom|Charisma) Saving Throw\*{0,3}:?\*{0,3} DC/;
const bump = (o, k) => { o[k] = (o[k] || 0) + 1; };
const show = (o) => Object.entries(o).sort((a, b) => b[1] - a[1]).map(([k, n]) => `${k} ${n}`).join(' · ') || 'none';
for (const [label, list] of Object.entries(sources)) {
  let looks = 0, read = 0;
  const sec = {}, gate = {}, who = {}, ends = {}, why = {}, t = { dmg0: 0, dmg1: 0, dmg2: 0, half: 0, success: 0, failureAlso: 0, cond: 0, dcAbility: 0, dcValue: 0, tail: 0 };
  const endSamples = {}; const atWill = { rows: 0, names: [], inMulti: 0, sheets: new Set(), noAttack: 0 }; const escDc = { same: 0, differs: 0 };
  for (const saved of list) {
    const sheet = ensureRowIds(JSON.parse(JSON.stringify(saved)));
    const ctx = rowContext(sheet, { edition: '2024', inline: sheet.inline ?? inlineOf(sheet) });
    for (const [s, rows] of Object.entries(sheet.sections)) for (const row of rows ?? []) {
      const text = String(row.text ?? '');
      if (!LOOKS.test(text)) continue; looks++;
      bump(sec, s);
      const g = /\(([^)]*)\)\s*$/.exec(String(row.name ?? ''));
      bump(gate, !g ? 'no gate' : /^Recharge/i.test(g[1]) ? g[1].replace(/[-–]/, '–') : /\/Day/i.test(g[1]) ? g[1].replace(/,.*$/, '') : /Costs/i.test(g[1]) ? 'Costs N Actions' : `other: ${g[1]}`);
      // how each imposed condition ends, in print's own words (counted over every save row, read or not)
      for (const m of text.matchAll(/has the (\w+) condition([^.]*)\./g)) {
        const tail = m[2].trim().replace(new RegExp(String(ctx.inline).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), 'the monster').replace(/\d+/g, 'N');
        const k = tail || '(no end stated)';
        bump(ends, k); (endSamples[k] ??= new Set()).add(m[1]);
      }
      // the escape DC print gives a Grappled target, against the row's own DC
      const own = Number(/ DC (\d+)/.exec(text)?.[1]); for (const m of text.matchAll(/escape DC (\d+)/g)) escDc[Number(m[1]) === own ? 'same' : 'differs']++;
      // an Actions save with damage and no gate in its name: is it counted in damage per round today?
      if (s === 'Actions' && !g && /\d+ \(\d+d\d+/.test(text)) {
        atWill.rows++; atWill.sheets.add(sheet.name); if (atWill.names.length < 12) atWill.names.push(`${sheet.name}: ${row.name}`);
        const multi = (sheet.sections.Actions ?? []).find((x) => /^Multiattack/.test(x.name ?? ''));
        if (multi && String(multi.text).includes(String(row.name))) atWill.inMulti++;
        if (!(sheet.sections.Actions ?? []).some((x) => /Attack Roll:/.test(String(x.text ?? '')))) atWill.noAttack++;
      }
      const r = readRow(row, s, ctx);
      if (r?.fields?.kind === 'save') {
        read++; const f = r.fields;
        bump(who, f.who.type === 'area' ? f.who.shape : f.who.type === 'within' ? 'each creature within' : 'one creature');
        if (f.who.tail) t.tail++;
        t[f.damage.length >= 2 ? 'dmg2' : `dmg${f.damage.length}`]++;
        if (f.half) t.half++; if (f.success) t.success++; if (f.failureAlso) t.failureAlso++; if (f.condition) t.cond++;
        if (f.dc.ability) t.dcAbility++; else t.dcValue++;
      } else bump(why, r?.unread ?? `read as ${r?.fields?.kind ?? 'nothing'}`);
    }
  }
  console.log(`\n${label}: ${looks} rows open like a save · read into fields ${read} (${Math.round((read / looks) * 100)}%)`);
  console.log('   where:', show(sec));
  console.log('   gate in the name:', show(gate));
  console.log('   of the read, who:', show(who), `· words after the area or range ${t.tail}`);
  console.log(`   of the read: no damage ${t.dmg0} · one damage line ${t.dmg1} · two or more ${t.dmg2} · half on a success ${t.half} · another success text ${t.success} · a condition in a field ${t.cond} · free text after the failure ${t.failureAlso} · DC fits one ability ${t.dcAbility} · DC a number ${t.dcValue}`);
  console.log('   how an imposed condition ends (all save rows):');
  for (const [k, n] of Object.entries(ends).sort((a, b) => b[1] - a[1])) console.log(`      ${String(n).padStart(3)}  ${k}   [${[...endSamples[k]].join(', ')}]`);
  console.log(`   escape DC against the row's own DC: the same ${escDc.same} · different ${escDc.differs}`);
  console.log(`   Actions saves with damage and no gate in the name: ${atWill.rows} rows on ${atWill.sheets.size} sheets · named in the sheet's Multiattack ${atWill.inMulti} · on a sheet with no attack roll in Actions ${atWill.noAttack}`);
  console.log('      e.g.', atWill.names.join(' | '));
  console.log('   not read:', show(why));
}
