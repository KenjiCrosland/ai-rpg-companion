/**
 * THE MAKER, M3 (plans/HANDOFF-maker-creature-templates-order-2026-12-13.md): a creature template as a saved sheet, measured.
 *   node --import ./scripts/alias-loader.mjs scripts/measure-maker-templates.mjs
 * Every one of the 24 lines in `LINES` (reskin/route.mjs) at every CR from 1 to 30: `pickDonor`, `scaleDonor`, then the
 * sheet the order describes (the signature slot dropped, hit points pinned to the hit dice at Medium, each blank stored as
 * a bracket label), run through the page's balance check. Prints the facts the order rests on. A PROTOTYPE to measure
 * with, not the product module: the order's Part 1 builds that, and this script should then read it instead.
 */
import path from 'node:path';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const R = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const at = (p) => path.join(R, p);
const say = console.log; console.log = () => {}; console.warn = () => {};
const { pickDonor, scaleDonor } = await import(at('src/tools/statblock-generator/reskin/scale.mjs'));
const { LINES } = await import(at('src/tools/statblock-generator/reskin/route.mjs'));
const { DONORS } = await import(at('src/tools/statblock-generator/reskin/donors.mjs'));
const { balanceCheck } = await import(at('src/tools/statblock-generator/format-2024/balance-check.mjs'));
const { hpFormulaFor } = await import(at('src/tools/statblock-generator/format-2024/dice.mjs'));
const CRS = JSON.parse(readFileSync(at('src/data/challengeRatings.json'), 'utf8'));

export const BLANKS = { '{damage_type}': '[damage type]', '{damage_type_2}': '[second damage type]', '{condition_minor}': '[condition]', '{projectile}': '[thrown object]', '{spell_at_will}': '[at-will spells]', '{spell_daily}': '[daily spells]' };
const avgOf = (f) => { const m = /(\d+)d(\d+)(?: ([+-]) (\d+))?/.exec(f); return Math.floor(Number(m[1]) * (Number(m[2]) + 1) / 2 + (m[3] ? (m[3] === '-' ? -1 : 1) * Number(m[4]) : 0)); };

/** the prototype: `label` false keeps the engine's tokens, `pin` false keeps the scaled hit points and the template's own hit dice */
export function prototypeSheet(line, cr, { label = true, pin = true, size = 'Medium' } = {}) {
  const donor = pickDonor(cr, line.style ?? null, line.family);
  const s = scaleDonor(donor, cr, {});
  const mods = Object.fromEntries(Object.entries(s.stats).map(([k, v]) => [k, Math.floor((v - 10) / 2)]));
  const sections = {}; const counts = { slot: 0, twins: 0 };
  for (const [sec, rows] of Object.entries(s.sections)) {
    const kept = [];
    for (const r of rows) {
      if (r.wildcard_slot) { counts.slot += 1; continue; }
      if (r.text_noRider) counts.twins += 1;
      let text = r.text; if (label) for (const [t, b] of Object.entries(BLANKS)) text = text.replaceAll(t, b);
      kept.push({ name: r.name, text, ...(r.gate ? { gate: r.gate } : {}) });
    }
    if (kept.length) sections[sec] = kept;
  }
  const hpFormula = pin ? hpFormulaFor(s.hp, size, mods.CON) : s.hp_formula;
  const xp = CRS[String(cr)]?.XP ?? 0;
  const sheet = { name: '', format: '2024', cr, cr_str: String(cr), xp, challenge_rating: `${cr} (XP ${xp.toLocaleString('en-US')}; PB +${s.pb})`, size, type: '', alignment: 'Unaligned',
    ac: s.ac, hp: pin ? avgOf(hpFormula) : s.hp, hp_formula: hpFormula, pb: s.pb, speed: s.speed, stats: { ...s.stats },
    saves: Object.fromEntries(Object.entries(mods).map(([k, v]) => [k, s.saves.includes(k) ? v + s.pb : v])), skills: s.skills,
    senses: `Passive Perception ${10 + mods.WIS}`, languages: 'None', initiative_bonus: mods.DEX, initiative_score: 10 + mods.DEX, sections,
    origin: { line: line.id, template: donor.id, authored_cr: donor.cr, scaled_cr: cr } };
  return { sheet, donor, scaled: s, counts };
}

const statsOf = (m) => balanceCheck(m, { edition: '2024' });
const line5 = LINES.find((l) => l.id === 'brute-grappler');
const out = [];
let checked = 0; const arithRaw = {}; const arithPinned = {}; const blanks = {}; const perSheet = []; let sameAsTokens = 0; let secondRows = 0; let secondNoTwin = 0; let slots = 0;
const dprOut = []; const reached = new Set();
for (const line of LINES) for (let cr = 1; cr <= 30; cr += 1) {
  const { sheet, donor, scaled, counts } = prototypeSheet(line, cr);
  reached.add(donor.id); slots += counts.slot;
  const c = statsOf(sheet); if (c) checked += 1;
  for (const f of c.arithmetic) arithPinned[f.rule] = (arithPinned[f.rule] ?? 0) + 1;
  for (const f of statsOf(prototypeSheet(line, cr, { pin: false }).sheet).arithmetic) arithRaw[f.rule] = (arithRaw[f.rule] ?? 0) + 1;
  const key = (x) => x.stats.map((st) => `${st.key}:${st.value}`).join(' ');
  if (key(c) === key(statsOf(prototypeSheet(line, cr, { label: false }).sheet))) sameAsTokens += 1;
  let n = 0;
  for (const rows of Object.values(scaled.sections)) for (const r of rows) {
    if (r.wildcard_slot) continue;
    for (const t of Object.keys(BLANKS)) { const k = r.text.split(t).length - 1; if (k) { blanks[BLANKS[t]] = (blanks[BLANKS[t]] ?? 0) + k; n += k; } }
    if (r.text.includes('{damage_type_2}')) { secondRows += 1; if (!r.text_noRider) secondNoTwin += 1; }
  }
  perSheet.push(n);
  const dpr = c.stats.find((st) => st.key === 'dpr'); if (dpr.verdict !== 'in') dprOut.push(`${line.id} CR ${cr} ${dpr.verdict} (${dpr.value} against ${dpr.band.typical})`);
}
perSheet.sort((a, b) => a - b);
// what fits in the signature slot, by trial with the page's own check, on the CR 5 grappler
const g = prototypeSheet(line5, 5).sheet;
const dprOf = (m) => statsOf(m).stats.find((st) => st.key === 'dpr');
const withRow = (sec, row) => { const m = JSON.parse(JSON.stringify(g)); (m.sections[sec] ??= []).push(row); return m; };
const most = (mk) => { let best = 0; for (let x = 1; x <= 600; x += 1) { if (dprOf(mk(x)).verdict === 'in') best = x; else break; } return best; };
const fits = {
  everyRound: most((x) => withRow('Bonus Actions', { name: 'Yours', text: 'x', declared: { damage: x, area: false, often: 'round' } })),
  recharge: most((x) => withRow('Actions', { name: 'Yours (Recharge 5-6)', text: 'x', declared: { damage: x, area: false } })),
  rechargeArea: most((x) => withRow('Actions', { name: 'Yours (Recharge 5-6)', text: 'x', declared: { damage: x, area: true } })),
};
console.log = say;
console.log(`templates: ${DONORS.length}; the catalog reaches ${reached.size} of them across 24 lines x CR 1 to 30`);
console.log(`sheets the balance check reads: ${checked} of ${24 * 30}`);
console.log(`arithmetic findings with the template's own hit points and dice: ${JSON.stringify(arithRaw)}`);
console.log(`arithmetic findings with hit points pinned to the hit dice (Medium): ${JSON.stringify(arithPinned)}`);
console.log(`signature slot rows dropped: ${slots} (one per sheet)`);
console.log(`blanks outside the signature slot, by kind: ${JSON.stringify(blanks)}; per sheet min ${perSheet[0]}, median ${perSheet[perSheet.length >> 1]}, max ${perSheet[perSheet.length - 1]}`);
console.log(`rows with a second damage type: ${secondRows}; of those with no one-type twin: ${secondNoTwin}`);
console.log(`bracket labels read the same as the engine's tokens: ${sameAsTokens} of ${24 * 30}`);
console.log(`damage per round outside the band: ${dprOut.length} of ${24 * 30}${dprOut.length ? `\n  ${dprOut.join('\n  ')}` : ''}`);
const d = dprOf(g);
console.log(`CR 5 grappler: AC ${g.ac}, HP ${g.hp} (${g.hp_formula}), damage ${d.value} against ${d.band.typical}, band top ${d.band.high.toFixed(2)}`);
console.log(`what fits its signature slot: ${fits.everyRound} more every round; ${fits.recharge} on a Recharge to one creature; ${fits.rechargeArea} to each creature in an area`);
