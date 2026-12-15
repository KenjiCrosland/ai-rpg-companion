/**
 * A NEW LEGENDARY ACTION BY FORM (the legendary actions order, 8 December;
 * scripts/smoke-evidence/HANDOFF-legendary-actions-report-2026-12-08.md).
 *
 * "Use an attack": a legendary row pointing at one of the monster's attacks, in the fields stage 0 defined
 * ({ kind: 'use-attack', count: 1, row, before }), written by the writer in each edition's wording. Its limit is the
 * edition's own, as print uses it (scripts/measure-reaction-legendary-rows.mjs): 2024 "once a round" (`row.once`, 18 of
 * SRD 2024's 82 rows; never a cost), 2014 a cost in the name, "(Costs 2 Actions)" (37 of SRD 2014's 93; never once a
 * round). The cost is read from the name, always (`costOf` in reskin/damage-read.mjs). For a NEW row only.
 */
import { ensureRowIds, rowsOfSheet, bareName, inlineForPage, rowsOfSection } from './row-fields.mjs';
import { applyAttack, previewAttack, editionOfSheet } from './attack-edit.mjs';
import { attackChoices } from './multiattack-edit.mjs';
import { sustainedOf } from '../reskin/damage-read.mjs';
import { fromLegacyModel } from './generate.mjs';

const clone = (x) => JSON.parse(JSON.stringify(x));
export const LEGENDARY = 'Legendary Actions';
const textOf = (r) => String(r?.text ?? r?.description ?? '');

/** the attacks a legendary action can use: the sheet's attack rows in Actions, each with its damage */
export const useAttackChoices = (sheet) => attackChoices(sheet);
/** the row's name as print writes it: 2014 carries a cost above 1, "Tail Swipe (Costs 2 Actions)" */
export function legendaryName(name, cost, edition) {
  const n = String(name ?? '').trim();
  return edition === '2014' && Number(cost) > 1 ? `${n} (Costs ${Number(cost)} Actions)` : n;
}
/** a new form: the first attack, no name (print never names the action after the attack), cost 1, not once a round */
export const newUseAttackState = (sheet) => ({ row: useAttackChoices(sheet)[0]?.id ?? '', name: '', before: '', cost: 1, once: false });

/** why the form cannot be written yet, or '' */
export function useAttackProblem(sheet, st) {
  const name = String(st.name ?? '').trim();
  if (!useAttackChoices(sheet).some((c) => c.id === st.row)) return 'Choose the attack it uses.';
  if (!name) return 'Give the legendary action a name.';
  // A NAME IS REFUSED ONLY WITHIN LEGENDARY ACTIONS (Kenji, 15 December: "if I want to use 'sabre' I can't name it
  // sabre?"). Print 2014 names 4 of 93 legendary actions after the attack they use (the Lich's Paralyzing Touch); the
  // check, the linter and a CR change read such a sheet correctly (measured in the three-notes order).
  if (rowsOfSection(sheet, LEGENDARY).some((r) => bareName(r.name).toLowerCase() === bareName(name).toLowerCase())) return 'Another legendary action already has this name.';
  return '';
}
/** what Done stores: the name with its cost (2014), the fields, and "once a round" (2024) */
export function useAttackValue(sheet, st) {
  const edition = editionOfSheet(sheet);
  return {
    name: legendaryName(st.name, st.cost, edition),
    fields: { kind: 'use-attack', count: 1, row: st.row, before: String(st.before ?? '').trim() },
    once: edition === '2024' && !!st.once,
  };
}
/** what Done would make, on a copy: the head sentence and the sheet the balance line reads */
export const previewLegendary = (sheet, value) => previewAttack(sheet, LEGENDARY, null, value);
/** Done (mutates the sheet): the row at the end of Legendary Actions, with its fields, name and id */
export const applyLegendary = (sheet, value, opts = {}) => applyAttack(sheet, LEGENDARY, null, value, opts);

/**
 * HOW THE CHECK COUNTS THIS ROW (board 7's "Counted three times a round"): the strongest legendary action is counted, as
 * often as the uses allow. { counted: true, times, amount } when this row is that one; { counted: false, by } when
 * another deals more.
 */
export function legendaryCount(sheet, rowName) {
  const ed = editionOfSheet(sheet);
  let best = null;
  try { const model = sheet.sections ? sheet : fromLegacyModel(sheet); best = sustainedOf(model, ed).legendary; } catch { best = null; }
  if (!best) return null;
  if (bareName(best.e?.name) === bareName(rowName)) return { counted: true, times: best.times, amount: Math.round(best.avg) };
  return { counted: false, by: best.name, amount: Math.round(best.avg) };
}
export { ensureRowIds, inlineForPage, textOf, clone };
