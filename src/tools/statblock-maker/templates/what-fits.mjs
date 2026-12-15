/**
 * WHAT FITS IN THE SIGNATURE SLOT (the maker, M3; plans/HANDOFF-maker-creature-templates-order-2026-12-13.md, 3.6).
 * The most damage a GM's signature ability can add before the page's balance check reads the sheet's damage per round
 * over its band, found by trial with the check itself (never worked out from the band by arithmetic): the ability is
 * tried as a declared row (stage 5), the GM's own way of telling the check what a row deals.
 *  - everyRound: a Bonus Actions row that deals it every round, to one creature;
 *  - recharge: an Actions row on Recharge 5-6, to one creature;
 *  - rechargeArea: the same to each creature in an area.
 * "Fits" is "does not read over": a sheet already below its band has room up to the top of it. All three are 0 when
 * the sheet already reads over.
 */
import { balanceCheck } from '@/tools/statblock-generator/format-2024/balance-check.mjs';

const CEILING = 4000;
const SHAPES = {
  everyRound: { section: 'Bonus Actions', name: 'Signature', declared: (x) => ({ damage: x, area: false, often: 'round' }) },
  recharge: { section: 'Actions', name: 'Signature (Recharge 5-6)', declared: (x) => ({ damage: x, area: false }) },
  rechargeArea: { section: 'Actions', name: 'Signature (Recharge 5-6)', declared: (x) => ({ damage: x, area: true }) },
};

const over = (sheet, edition) => balanceCheck(sheet, { edition }).stats.find((s) => s.key === 'dpr')?.verdict === 'above';

/** the sheet with one more row, the original untouched; a 2014 sheet folds a bonus action into its traits, as it is written */
function withRow(sheet, { section, name, declared }) {
  const copy = JSON.parse(JSON.stringify(sheet));
  if (!copy.sections && (copy.actions || copy.abilities)) {
    if (section === 'Bonus Actions') (copy.abilities ??= []).push({ name: `${name} (Bonus Action)`, description: '', declared });
    else (copy.actions ??= []).push({ name, description: '', declared });
    return copy;
  }
  copy.sections ??= {};
  (copy.sections[section] ??= []).push({ name, text: '', declared });
  return copy;
}

/** the largest whole x for which `fits(x)`; `fits` is true at 0 and false from some x on */
function largest(fits) {
  let lo = 0; let hi = 1;
  while (hi <= CEILING && fits(hi)) { lo = hi; hi *= 2; }
  if (hi > CEILING) return CEILING;
  while (hi - lo > 1) { const mid = Math.floor((lo + hi) / 2); if (fits(mid)) lo = mid; else hi = mid; }
  return lo;
}

/**
 * @param sheet a 2024 sheet (sections)
 * @returns { everyRound, recharge, rechargeArea } whole damage figures (per creature for the area)
 */
export function whatFits(sheet, edition = sheet?.sections ? '2024' : '2014') {
  if (over(sheet, edition)) return { everyRound: 0, recharge: 0, rechargeArea: 0 };
  const out = {};
  for (const [key, shape] of Object.entries(SHAPES)) {
    out[key] = largest((x) => !over(withRow(sheet, { section: shape.section, name: shape.name, declared: shape.declared(x) }), edition));
  }
  return out;
}
