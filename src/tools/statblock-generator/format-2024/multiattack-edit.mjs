/**
 * THE MULTIATTACK IN EDIT MODE (action forms, stage 1: scripts/smoke-evidence/HANDOFF-action-forms-stage-1-report-2026-12-04.md).
 *
 * Plain functions both cards call on their edit copy, in either page shape: the 2024 sheet (`sections`) or the 2014
 * page sheet (`actions[]` with `description`). The form component (`MultiattackForm.vue`) and the cards hold no rules
 * of their own; they call these.
 *
 * Ids are given only when the GM saves a form (`applyMultiattack`): entering and leaving edit mode without one writes
 * none. Reading for display works on a copy.
 */
import { ensureRowIds, readRow, rowContext, inlineForPage, writeFieldRows, bareName, rowsOfSheet } from './row-fields.mjs';
import { attackRowsOf } from '../reskin/damage-read.mjs';
import { fromLegacyModel } from './generate.mjs';

const clone = (x) => JSON.parse(JSON.stringify(x));
export const isMultiattackRow = (r) => /^Multiattack$/i.test(bareName(r?.name));
export const editionOfSheet = (sheet) => (sheet?.sections ? '2024' : '2014');
/** a sheet's Actions list, in either page shape (made empty when it has none) */
export const actionsOf = (sheet) => (sheet.sections ? (sheet.sections.Actions ??= []) : (sheet.actions ??= []));
const textOf = (r) => String(r?.text ?? r?.description ?? '');
const pageCtx = (sheet, inline) => rowContext(sheet, { edition: editionOfSheet(sheet), inline: inline ?? inlineForPage(sheet) });

/**
 * WHAT THE MULTIATTACK ROW IS (section 3 of the order), read on a copy:
 *   none   — the sheet has no Multiattack;
 *   fields — it carries fields (a form wrote it);
 *   read   — no fields, but its sentence is one the reader reads: `fields` holds what it found;
 *   unread — no fields, and the reader does not read it (`reason`).
 * `ids` are the copy's: they are the ids `applyMultiattack` gives the real sheet, which has the same rows.
 */
export function multiattackState(sheet) {
  const copy = clone(sheet);
  ensureRowIds(copy);
  const rows = actionsOf(copy);
  const index = rows.findIndex(isMultiattackRow);
  if (index < 0) return { state: 'none', index: -1 };
  const row = rows[index];
  if (row.fields?.kind === 'multiattack') return { state: 'fields', index, fields: row.fields, text: textOf(row) };
  const res = readRow({ ...row, text: textOf(row) }, 'Actions', pageCtx(copy));
  if (res?.fields) return { state: 'read', index, fields: res.fields, text: textOf(row) };
  return { state: 'unread', index, reason: res?.unread ?? null, text: textOf(row) };
}

/** the attack rows a line can use, with their damage: the Actions section's attack rows */
export function attackChoices(sheet) {
  const copy = clone(sheet);
  ensureRowIds(copy);
  const model = copy.sections ? copy : fromLegacyModel(copy);
  return attackRowsOf(model).filter((r) => r.sec === 'Actions' && r.e.id).map((r) => ({ id: r.e.id, name: bareName(r.e.name), avg: Math.round(r.avg) }));
}
/** the other Actions rows "replace one attack with" and "also uses" can name */
export function otherActionChoices(sheet) {
  const copy = clone(sheet);
  ensureRowIds(copy);
  return actionsOf(copy).filter((r) => !isMultiattackRow(r) && r.id && String(r.name ?? '').trim()).map((r) => ({ id: r.id, name: bareName(r.name) }));
}

/**
 * THE SPELLS "TO CAST" CAN NAME (the three-notes order, 15 December): null when the row is not the sheet's Spellcasting
 * row (no "to cast" then); the block's spells when the spell form made it; [] for a block written as text (the GM types).
 */
export function castChoices(sheet, id) {
  if (!id) return null;
  const copy = clone(sheet);
  ensureRowIds(copy);
  const r = actionsOf(copy).find((x) => x.id === id);
  if (!r || !/^Spellcasting$/i.test(bareName(r.name))) return null;
  return r.fields?.kind === 'spellcasting' ? (r.fields.groups ?? []).flatMap((g) => g.spells ?? []) : [];
}

/**
 * Saves a form onto the sheet: ids, the Multiattack's fields (a new row at the top of Actions when there is none), the
 * monster's name in sentences when the GM gave one, and every field row's sentence. Mutates and returns the row.
 */
export function applyMultiattack(sheet, fields, { inline = null } = {}) {
  if (inline) sheet.inline = inline;
  const rows = actionsOf(sheet);
  // the rows the form pointed at get their ids BEFORE a new row goes in at the top: the form read them off a copy of this
  // sheet without it, so inserting first would shift every later id by one (the dragon's "makes two Multiattack attacks")
  ensureRowIds(sheet);
  let row = rows.find(isMultiattackRow);
  if (!row) { row = sheet.sections ? { name: 'Multiattack', text: '' } : { name: 'Multiattack', description: '' }; rows.unshift(row); }
  ensureRowIds(sheet);
  row.fields = clone(fields);
  delete row.ability;
  writeFieldRows(sheet, editionOfSheet(sheet), inlineForPage(sheet));
  return row;
}

/** the sentence a draft would print, without touching the sheet */
export function previewMultiattack(sheet, fields, { inline = null } = {}) {
  const copy = clone(sheet);
  const row = applyMultiattack(copy, fields, { inline });
  return { text: textOf(row), sheet: copy };
}

export function removeMultiattack(sheet) {
  const rows = actionsOf(sheet);
  const i = rows.findIndex(isMultiattackRow);
  if (i >= 0) rows.splice(i, 1);
}

/**
 * THE MULTIATTACK WRITTEN BY HAND (the sheet editor's switch in the dialog, scripts/smoke-evidence/HANDOFF-sheet-editor-report-2026-12-06.md,
 * section 5). The sentence is the truth again: the row keeps its id and loses its fields. A sheet with none gets one at
 * the top of Actions, as the form adds it.
 */
export function setMultiattackText(sheet, text) {
  const rows = actionsOf(sheet);
  let row = rows.find(isMultiattackRow);
  if (!row) { row = { name: 'Multiattack' }; rows.unshift(row); }
  row[sheet.sections ? 'text' : 'description'] = String(text ?? '').trim();
  delete row.fields;
  return row;
}

/**
 * The sheet as it would be with this sentence as its Multiattack, on a copy: what the dialog prices the by-hand side
 * on, and what it reads back when the GM switches to the form. The copy's rows get their ids BEFORE a new row goes in,
 * so they keep the ids the form already knows (as `applyMultiattack` does).
 */
export function withMultiattackText(sheet, text) {
  const copy = ensureRowIds(clone(sheet));
  const rows = actionsOf(copy);
  let row = rows.find(isMultiattackRow);
  if (!row) { row = { name: 'Multiattack' }; rows.unshift(row); }
  row[copy.sections ? 'text' : 'description'] = String(text ?? '').trim();
  delete row.fields;
  return copy;
}

/** the fields the form would start from for this sentence, or null when the reader does not read it */
export function readMultiattackText(sheet, text) {
  const st = multiattackState(withMultiattackText(sheet, text));
  return st.state === 'read' ? st.fields : null;
}

/** after a rename: every row with fields is written again (its price does not change) */
export const refreshSentences = (sheet) => writeFieldRows(sheet, editionOfSheet(sheet), inlineForPage(sheet));

/**
 * WHAT REMOVING A ROW WOULD DO TO THE MULTIATTACK (section 6): null when the Multiattack does not point at it; else
 * { multiattack: its name, empties: true when the routine would be left with no lines }.
 */
export function pointersTo(sheet, row) {
  if (!row?.id) return null;
  // a legendary action that uses this attack (the legendary actions order, section 4): removed with it
  const legendary = legendaryOf(sheet).filter((r) => r.fields?.kind === 'use-attack' && r.fields.row === row.id).map((r) => bareName(r.name));
  const multi = actionsOf(sheet).find(isMultiattackRow);
  const f = multi?.fields;
  const inMulti = f?.kind === 'multiattack' && ((f.lines ?? []).some((l) => l.rows.includes(row.id)) || f.replace === row.id || f.also === row.id);
  if (!inMulti && !legendary.length) return null;
  const left = inMulti ? (f.lines ?? []).map((l) => l.rows.filter((id) => id !== row.id)).filter((rs) => rs.length) : null;
  return { ...(inMulti ? { multiattack: multi.name, empties: !left.length } : {}), legendary };
}
/** a sheet's Legendary Actions rows, in either page shape */
export const legendaryOf = (sheet) => (sheet.sections ? (sheet.sections['Legendary Actions'] ?? []) : (sheet.legendary_actions ?? []));

/**
 * Takes a row out of the Multiattack before the row is removed: its lines lose it (an emptied line is dropped), and a
 * replace or "also uses" naming it is cleared. A routine left with no lines is removed. Returns 'removed' | 'kept'.
 */
export function dropPointer(sheet, row) {
  if (!row?.id) return 'kept';
  // a legendary action that uses the attack goes with it: its sentence would name an attack that is gone
  const leg = legendaryOf(sheet);
  for (let i = leg.length - 1; i >= 0; i -= 1) if (leg[i].fields?.kind === 'use-attack' && leg[i].fields.row === row.id) leg.splice(i, 1);
  const multi = actionsOf(sheet).find(isMultiattackRow);
  const f = multi?.fields;
  if (f?.kind !== 'multiattack') return 'kept';
  f.lines = (f.lines ?? []).map((l) => ({ ...l, rows: l.rows.filter((id) => id !== row.id) })).filter((l) => l.rows.length);
  if (f.replace === row.id) f.replace = null;
  if (f.also === row.id) f.also = null;
  if (!f.lines.length) { removeMultiattack(sheet); return 'removed'; }
  refreshSentences(sheet);
  return 'kept';
}

/** every row of the sheet, for a card that needs to find one by object */
export const allRowsOf = rowsOfSheet;
