/**
 * A ROW THE CHECK CAN'T READ, AND WHAT THE GM SAYS IT COUNTS AS (action forms, stage 5;
 * scripts/smoke-evidence/HANDOFF-declared-damage-report-2026-12-09.md; board 11 of the mockup). Pure: the box's state, whether it can be stored,
 * the value stored on the row, and the sheet with it in place for the box's balance line. The damage read honours it
 * (`declaredOf` in reskin/damage-read.mjs); nothing here reads the row's words to decide what it counts as. The printed
 * figures in its text are shown as a hint, and the first one starts the number box.
 */
import { gateOf, declaredOf, avgOf } from '../reskin/damage-read.mjs';
import { liveSheet, rowsOf } from './sheet-edit.mjs';

/** every damage figure printed in a row's text, as printed: "21 (6d6)" */
export const printedFigures = (text) => String(text ?? '').match(/\d+ \(\d+d\d+(?: [+-] \d+)?\)/g) ?? [];

/**
 * The limit in a row's name, as the check reads it ("Recharge 5-6", "2/Day"), or null. `place` is where the check puts
 * the row (`placeOf`): on a 2014 sheet a trait's name may carry "(Bonus Action)", which the check strips first; the
 * recorded `gate` crosses to the check on a 2024 sheet only.
 */
export const limitOf = (row, place, edition) => gateOf({ gate: edition === '2024' ? row?.gate : undefined, name: place?.entry ?? row?.name });

/** what is stored on the row and valid where it sits, as the damage read sees it */
export const storedDeclaration = (row, place) => declaredOf(row, place?.section);

/** the box's starting state: what is stored, else the first printed figure, one target, every round */
export function newDeclareState(row, place) {
  const d = storedDeclaration(row, place);
  if (d) return { damage: String(d.avg), area: d.area, often: d.often };
  const first = avgOf(row?.text ?? row?.description ?? '');
  return { damage: first ? String(first) : '', area: false, often: 'round' };
}

/** the number the box holds, or null when it is not a whole number of 0 or more (0: do not count the row) */
export function declaredDamage(state) {
  const t = String(state?.damage ?? '').trim();
  if (!/^\d+$/.test(t)) return null;
  const n = Number(t);
  return n >= 0 ? n : null;
}

/** the value stored on the row, or null when the box cannot be stored. `often` is stored only when the GM was asked */
export function declareValue(state, limit) {
  const damage = declaredDamage(state);
  if (damage == null) return null;
  return { damage, area: !!state.area, ...(limit ? {} : { often: state.often === 'once' ? 'once' : 'round' }) };
}

/** the live sheet with `value` on the row at `index` of `section` (or the declaration taken off, for null): the box's "after" */
export function sheetWithDeclared(st, section, index, value) {
  const live = liveSheet(st);
  const row = rowsOf({ edition: st.edition, draft: live }, section)[index];
  if (row) { if (value) row.declared = value; else delete row.declared; }
  return live;
}

/** store it on the row, or take it off */
export const applyDeclared = (row, value) => { row.declared = value; };
export const removeDeclared = (row) => { delete row.declared; };
