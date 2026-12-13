/**
 * THE MAKER, M3 (plans/HANDOFF-maker-creature-templates-order-2026-12-13.md): creature templates as saved sheets, measured.
 *   node --import ./scripts/alias-loader.mjs scripts/measure-maker-templates.mjs
 * Every one of the 24 lines in `LINES` (reskin/route.mjs) at every CR from 1 to 30, built by the product module
 * (`src/tools/statblock-maker/templates/template-sheet.mjs`) and run through the page's balance check. Prints the facts
 * the order rests on, and what "No second type" does to damage per round.
 */
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const R = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const at = (p) => path.join(R, p);
const say = console.log; console.log = () => {}; console.warn = () => {};
const { LINES } = await import(at('src/tools/statblock-generator/reskin/route.mjs'));
const { DONORS } = await import(at('src/tools/statblock-generator/reskin/donors.mjs'));
const { balanceCheck } = await import(at('src/tools/statblock-generator/format-2024/balance-check.mjs'));
const { sheetFromTemplate, blanksOf, fillBlank, NO_SECOND_TYPE, labelOf } = await import(at('src/tools/statblock-maker/templates/template-sheet.mjs'));
const { whatFits } = await import(at('src/tools/statblock-maker/templates/what-fits.mjs'));

const dprOf = (m) => balanceCheck(m, { edition: '2024' }).stats.find((s) => s.key === 'dpr');
let checked = 0; const arith = {}; const kinds = {}; const perSheet = []; const dprOut = []; const templates = new Set();
let swaps = 0; let swapMoved = 0; const swapOut = [];
for (const line of LINES) for (let cr = 1; cr <= 30; cr += 1) {
  const m = sheetFromTemplate(line.id, cr);
  templates.add(m.origin.template);
  const c = balanceCheck(m, { edition: '2024' }); checked += 1;
  for (const f of c.arithmetic) arith[f.rule] = (arith[f.rule] ?? 0) + 1;
  const bl = blanksOf(m); perSheet.push(bl.reduce((n, b) => n + b.left, 0));
  for (const b of bl) kinds[b.label] = (kinds[b.label] ?? 0) + b.left;
  const d = c.stats.find((s) => s.key === 'dpr'); if (d.verdict !== 'in') dprOut.push(`${line.id} CR ${cr} ${d.verdict} (${d.value} against ${d.band.typical})`);
  const fire = fillBlank(m, { kind: 'damage_type', value: 'Fire' }); const before = dprOf(fire);
  for (const r of Object.values(fire.sections).flat()) {
    if (!r.text.includes(labelOf('damage_type_2'))) continue;
    swaps += 1; const after = dprOf(fillBlank(fire, { kind: 'damage_type_2', value: NO_SECOND_TYPE, rowId: r.id }));
    if (after.value !== before.value) swapMoved += 1;
    if (before.verdict === 'in' && after.verdict !== 'in') swapOut.push(`${line.id} CR ${cr}: ${before.value} -> ${after.value} (${after.verdict}, low edge ${after.band.low.toFixed(1)})`);
  }
}
perSheet.sort((a, b) => a - b);
const g = sheetFromTemplate('brute-grappler', 5); const gd = dprOf(g); const fits = whatFits(g);
console.log = say;
console.log(`templates: ${DONORS.length}; the catalog reaches ${templates.size} of them across 24 lines x CR 1 to 30`);
console.log(`sheets the balance check reads: ${checked} of ${24 * 30}; arithmetic findings: ${JSON.stringify(arith)}`);
console.log(`blanks by kind: ${JSON.stringify(kinds)}; per sheet min ${perSheet[0]}, median ${perSheet[perSheet.length >> 1]}, max ${perSheet[perSheet.length - 1]}`);
console.log(`damage per round outside the band: ${dprOut.length} of ${24 * 30}${dprOut.length ? `\n  ${dprOut.join('\n  ')}` : ''}`);
console.log(`"No second type": ${swaps} rows; damage per round moved on ${swapMoved}; left the band on ${swapOut.length}${swapOut.length ? `\n  ${swapOut.join('\n  ')}` : ''}`);
console.log(`CR 5 grappler: AC ${g.ac}, HP ${g.hp} (${g.hp_formula}), damage ${gd.value} against ${gd.band.typical}, band top ${gd.band.high.toFixed(2)}`);
console.log(`what fits its signature slot: ${fits.everyRound} more every round; ${fits.recharge} on a Recharge to one creature; ${fits.rechargeArea} to each creature in an area`);
