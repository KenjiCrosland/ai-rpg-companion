/**
 * THE MAKER, M0.2 (plans/PLAN-statblock-maker-2026-12-11.md): an archetype body as a sheet, with no model call.
 *   node --import ./scripts/alias-loader.mjs scripts/measure-maker-bodies.mjs
 * Each of the 24 bodies in `LINES` (reskin/route.mjs) at CR 1, 5, 10 and 15: the template `pickDonor` takes, scaled by
 * `scaleDonor`, run through the page's balance check. Prints the template and the CR it was authored at, AC, HP, damage
 * per round with its verdict, the rows, and the blanks the generator would normally fill from the concept.
 * (The generator itself refuses such a sheet: `generateReskin` with the model answering nothing fails on purpose,
 * "unrenamed entry: Melee Attack", so the maker scales the body directly.)
 */
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const R = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const { pickDonor, scaleDonor } = await import(path.join(R, 'src/tools/statblock-generator/reskin/scale.mjs'));
const { balanceCheck } = await import(path.join(R, 'src/tools/statblock-generator/format-2024/balance-check.mjs'));
const { LINES } = await import(path.join(R, 'src/tools/statblock-generator/reskin/route.mjs'));
const quiet = console.log; console.log = () => {}; console.warn = () => {};
const out = []; const tokenKinds = {}; let ok = 0, n = 0;
for (const line of LINES) for (const cr of [1, 5, 10, 15]) {
  n += 1;
  try {
    const donor = pickDonor(cr, line.style ?? null, line.family);
    const m = scaleDonor(donor, cr, {});
    const text = JSON.stringify(m.sections ?? {});
    const tokens = text.match(/\{\{?[A-Za-z_]+\}?\}|\[[a-z_]+\]/g) ?? [];
    for (const t of tokens) tokenKinds[t] = (tokenKinds[t] ?? 0) + 1;
    let c = null; try { c = balanceCheck(m, { edition: '2024' }); } catch (e) { c = null; }
    const st = (k) => c?.stats.find((s) => s.key === k);
    if (c) ok += 1;
    out.push(`${line.id.padEnd(20)} CR ${String(cr).padStart(2)}: template ${donor.id ?? donor.name} (authored CR ${donor.cr}), AC ${m.ac}, HP ${m.hp}, dpr ${st('dpr')?.value} [${st('dpr')?.verdict}], rows ${Object.values(m.sections ?? {}).flat().length}, blanks ${tokens.length}`);
  } catch (e) { out.push(`${line.id.padEnd(20)} CR ${String(cr).padStart(2)}: FAILED ${String(e?.message ?? e).slice(0, 100)}`); }
}
console.log = quiet;
console.log(out.join('\n')); console.log(`\nchecked ${ok} of ${n}; blank kinds: ${JSON.stringify(tokenKinds)}`);
