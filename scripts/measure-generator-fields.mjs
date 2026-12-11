/**
 * ACTION FORMS, STAGE 6, MEASURED FIRST (11 December): what happens if a generated sheet's rows carry fields.
 *   node --import ./scripts/alias-loader.mjs scripts/measure-generator-fields.mjs
 * On the 80 recorded sheets of both forties (the generator's own output), every row under Actions, Bonus Actions,
 * Reactions and Legendary Actions is read by the page's reader (`readRow`), and where it reads, written back.
 *   A. rows: read (by kind) / recognised but not fitted (by reason) / not a form's row;
 *   B. of the rows read: the writer's sentence is the generator's exactly / the same but for markup and spacing / differs;
 *   C. rows that came from a template (`row.template`) against rows that did not: how many of each read;
 *   D. damage per round on each sheet as saved, and with fields on every row that reads (sentences untouched): the
 *      sheets that move, and those whose verdict changes.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readRow, writeRow, rowContext, ensureRowIds, readSheet, ACTION_SECTIONS, bareName } from '../src/tools/statblock-generator/format-2024/row-fields.mjs';
import { fromLegacyModel } from '../src/tools/statblock-generator/format-2024/generate.mjs';
import { balanceCheck } from '../src/tools/statblock-generator/format-2024/balance-check.mjs';

const R = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const REC = path.join(R, 'src/tools/statblock-generator/reskin/__tests__/fixtures/recordings');
const clone = (x) => JSON.parse(JSON.stringify(x));
const norm = (t) => String(t ?? '').replace(/\*+/g, '').replace(/[−–]/g, '-').replace(/\s+/g, ' ').trim();
const sheets = ['gm40-2026-11-25', 'baseline-2026-11-25'].flatMap((d) => fs.readdirSync(path.join(REC, d)).sort().map((f) => {
  const s = JSON.parse(fs.readFileSync(path.join(REC, d, f), 'utf8')).sheet; if (!s) return null;
  const is14 = !s.sections;
  return { key: `${d.slice(0, 4)}/${f.replace('.json', '')}`, edition: is14 ? '2014' : '2024', raw: s, model: is14 ? { ...fromLegacyModel(s), inline: s.inline } : clone(s) };
}).filter(Boolean));

const kinds = {}; const reasons = {}; const trip = { exact: 0, markup: 0, differs: 0 }; const differs = [];
const tpl = { template: { read: 0, unread: 0, none: 0 }, free: { read: 0, unread: 0, none: 0 } };
let rows = 0; let none = 0; let unread = 0;
const perEdition = { '2024': { rows: 0, read: 0 }, '2014': { rows: 0, read: 0 } };
for (const s of sheets) {
  const m = ensureRowIds(clone(s.model)); const ctx = rowContext(m, { edition: s.edition });
  const order = (r) => (/^Multiattack$/i.test(bareName(r.name)) ? 1 : 0);
  for (const section of ACTION_SECTIONS) for (const row of [...(m.sections[section] ?? [])].sort((a, b) => order(a) - order(b))) {
    if (/^Legendary Action Uses/.test(row.name ?? '')) continue;
    rows += 1; perEdition[s.edition].rows += 1;
    const from = row.template ? 'template' : 'free';
    let res = null; try { res = readRow(row, section, ctx); } catch { res = null; }
    if (!res) { none += 1; tpl[from].none += 1; continue; }
    if (res.unread) { unread += 1; tpl[from].unread += 1; const k = res.unread.replace(/"[^"]*"/g, '"…"'); reasons[k] = (reasons[k] ?? 0) + 1; continue; }
    kinds[res.fields.kind] = (kinds[res.fields.kind] ?? 0) + 1; tpl[from].read += 1; perEdition[s.edition].read += 1;
    const next = { ...row, fields: res.fields, ...(res.cost != null ? { cost: res.cost } : {}), ...(res.once ? { once: true } : {}), ...(res.trigger ? { trigger: res.trigger } : {}) };
    const out = writeRow(next, ctx);
    Object.assign(row, next);
    if (out === row.text) trip.exact += 1; else if (norm(out) === norm(row.text)) trip.markup += 1; else { trip.differs += 1; if (differs.length < 8) differs.push(`${s.key} / ${row.name}\n       was: ${String(row.text).slice(0, 150)}\n       now: ${String(out).slice(0, 150)}`); }
  }
}
console.log(`A. ${rows} rows on ${sheets.length} recorded sheets (2024: ${perEdition['2024'].rows}, of which ${perEdition['2024'].read} read; 2014: ${perEdition['2014'].rows}, ${perEdition['2014'].read} read)`);
console.log(`   read: ${Object.values(kinds).reduce((a, b) => a + b, 0)}  ${JSON.stringify(kinds)}`);
console.log(`   recognised but not fitted: ${unread}`);
for (const [k, n] of Object.entries(reasons).sort((a, b) => b[1] - a[1])) console.log(`      ${String(n).padStart(3)}  ${k}`);
console.log(`   not a form's row (Parry, Teleport, a heal): ${none}`);
console.log(`B. of the rows read, the writer's sentence: exact ${trip.exact} · same but for markup or spacing ${trip.markup} · differs ${trip.differs}`);
for (const d of differs) console.log(`     ${d}`);
console.log(`C. rows from a template: ${JSON.stringify(tpl.template)} · rows with no template: ${JSON.stringify(tpl.free)}`);

const moved = []; let verdicts = 0;
for (const s of sheets) {
  const stat = (sheet) => balanceCheck(sheet, { edition: s.edition }).stats.find((x) => x.key === 'dpr');
  const before = stat(clone(s.raw));
  const withFields = clone(s.model); try { readSheet(withFields, { edition: s.edition, write: false }); } catch { /* keep */ }
  const after = stat(withFields);
  if (before.value !== after.value) { moved.push(`${s.key} ${s.raw.name}: ${before.value} → ${after.value} (typical ${before.band?.typical ?? '—'}; ${before.verdict} → ${after.verdict})`); if (before.verdict !== after.verdict) verdicts += 1; }
}
console.log(`D. damage per round with fields on every row that reads: ${moved.length} of ${sheets.length} sheets move, ${verdicts} change verdict`);
for (const x of moved) console.log(`     ${x}`);
