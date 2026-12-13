/**
 * STAGE 6, PART E, MEASURED FIRST (scripts/smoke-evidence/HANDOFF-generator-fills-fields-order-2026-12-11.md, section 11). No product code.
 *   node --import ./scripts/alias-loader.mjs scripts/measure-swap.mjs
 * The rule: when a Multiattack's fields replace one attack with another ATTACK, the routine is the better of the lines
 * as written and the lines with their weakest single attack swapped for that attack. For SRD 2024, SRD 2014 and the 80
 * recorded sheets: every sheet whose Multiattack (stored or read into fields) has such a swap, its damage per round today,
 * by its fields without the rule, and with the rule.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readSheet, ensureRowIds } from '../src/tools/statblock-generator/format-2024/row-fields.mjs';
import { fromLegacyModel } from '../src/tools/statblock-generator/format-2024/generate.mjs';
import { PRINT_2014 } from '../src/tools/statblock-generator/reskin/print-2014.mjs';
import { bestThreeRounds, FIGHT_ROUNDS } from '../src/tools/statblock-generator/format-2024/spell-damage.mjs';
import { sustainedOf, attackRowsOf } from '../src/tools/statblock-generator/reskin/damage-read.mjs';

const R = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const clone = (x) => JSON.parse(JSON.stringify(x));
const srd = JSON.parse(fs.readFileSync(path.join(R, 'src/data/srd52-monsters.json'), 'utf8'));
const REC = path.join(R, 'src/tools/statblock-generator/reskin/__tests__/fixtures/recordings');
const sources = {
  'SRD 2024': (Array.isArray(srd) ? srd : Object.values(srd)).filter((m) => m.sections).map((m) => ({ who: m.name, ed: '2024', m })),
  'SRD 2014': PRINT_2014.map((b) => ({ who: b.name, ed: '2014', m: b })),
  Recorded: ['gm40-2026-11-25', 'baseline-2026-11-25'].flatMap((d) => fs.readdirSync(path.join(REC, d)).sort().map((f) => {
    const s = JSON.parse(fs.readFileSync(path.join(REC, d, f), 'utf8')).sheet; if (!s) return null;
    const ed = s.sections ? '2024' : '2014';
    return { who: `${d.slice(0, 4)}/${f.replace('.json', '')}`, ed, m: ed === '2014' ? { ...fromLegacyModel(s), inline: s.inline } : s };
  }).filter(Boolean)),
};
let total = 0;
for (const [src, list] of Object.entries(sources)) {
  const rows = [];
  for (const x of list) {
    const v = ensureRowIds(clone(x.m)); readSheet(v, { edition: x.ed, write: false }); // every row the reader reads, swap included
    const multi = (v.sections?.Actions ?? []).find((e) => e.fields?.kind === 'multiattack');
    const swapIn = multi?.fields?.replace ? attackRowsOf(v).find((r) => r.e.id === multi.fields.replace) : null;
    if (!swapIn) continue;
    const s = sustainedOf(v, x.ed);
    if (!s.lines?.length) continue;
    const routine = s.lines.reduce((a, l) => a + l.count * l.each, 0);
    const weakest = Math.min(...s.lines.filter((l) => l.count > 0).map((l) => l.each));
    const gain = Math.max(0, swapIn.avg - weakest);
    // the attack rounds rise by the gain; the best three are chosen again
    const best = bestThreeRounds(clone(v), x.ed, { readRows: false });
    const pool = best.candidates.map((r) => (r.kind === 'attacks' ? r.value + gain : r.value)).sort((a, b) => b - a).slice(0, FIGHT_ROUNDS);
    const withRule = pool.reduce((a, b) => a + b, 0) / FIGHT_ROUNDS;
    const today = bestThreeRounds(clone(x.m), x.ed).dpr;
    rows.push(`| ${x.who} | ${s.lines.map((l) => `${l.count} × ${l.row.name} (${l.each})`).join(' + ')} = ${routine} | ${swapIn.name} (${swapIn.avg}) for the weakest (${weakest}): +${gain} | ${Math.round(today)} | ${Math.round(best.dpr)} | **${Math.round(withRule)}** |`);
  }
  total += rows.length;
  console.log(`\n### ${src}: ${rows.length} sheet(s) with a Multiattack that swaps in another attack\n`);
  if (rows.length) console.log(['| Sheet | The lines | The swap | Today | By its fields | With the rule |', '|---|---|---|---|---|---|', ...rows].join('\n'));
}
console.log(`\n${total} sheet(s) in all`);
