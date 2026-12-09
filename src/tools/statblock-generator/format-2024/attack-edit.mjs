/**
 * AN ATTACK ROW IN THE SHEET EDITOR (scripts/smoke-evidence/HANDOFF-attack-form-report-2026-12-06.md).
 *
 * Plain functions the editor and the Attack form call, in either page shape: the 2024 sheet (`sections`, rows with
 * `text`) or the 2014 page sheet (`actions[]` with `description`). Which rows are attack rows is the reader's answer
 * (`readRow`), never a word list. The form edits the `attack` fields stage 0 defined; the sentence is written from them
 * by the writer (`writeFieldRows`). No field is added here.
 *
 * Ids are given only when the GM applies a form (`applyAttack`), as for the Multiattack: reading for display works on a
 * copy.
 */
import { ensureRowIds, readRow, rowContext, inlineForPage, writeFieldRows, bareName, rowsOfSheet } from './row-fields.mjs';
import { numbersOf, modOf } from './row-numbers.mjs';
import { isMultiattackRow, applyMultiattack } from './multiattack-edit.mjs';

const clone = (x) => JSON.parse(JSON.stringify(x));
const textOf = (r) => String(r?.text ?? r?.description ?? '');
export const editionOfSheet = (sheet) => (sheet?.sections ? '2024' : '2014');

/** the sections an attack row can sit in, and where their rows live on each page shape */
export const ATTACK_SECTIONS = { '2024': ['Actions', 'Bonus Actions'], '2014': ['Actions'] };
const LEGACY_LIST = { Actions: 'actions', 'Bonus Actions': 'bonus_actions', Reactions: 'reactions', 'Legendary Actions': 'legendary_actions' };
const rowsIn = (sheet, section) => (sheet.sections ? (sheet.sections[section] ??= []) : LEGACY_LIST[section] ? (sheet[LEGACY_LIST[section]] ??= []) : []);

/**
 * WHAT EACH ROW OF A SECTION IS, read on a copy (the attack form report, section 3): for each row, by its place,
 *   { state: 'fields', fields }   a form wrote it;
 *   { state: 'read', fields }     no fields, but the reader reads it as an attack;
 *   { state: 'unread', reason }   the attack reader recognised it and could not fit it (its reason is the reader's own);
 *   null                          not an attack row (an ordinary row, or the Multiattack).
 * The fields read carry the copy's ids; `applyAttack` gives the real sheet the same ids.
 */
export function attackStates(sheet, section) {
  const copy = ensureRowIds(clone(sheet));
  const edition = editionOfSheet(copy);
  if (!ATTACK_SECTIONS[edition].includes(section)) return rowsIn(copy, section).map(() => null);
  const ctx = rowContext(copy, { edition, inline: inlineForPage(copy) });
  return rowsIn(copy, section).map((row) => {
    if (isMultiattackRow(row)) return null;
    if (row.fields?.kind === 'attack') return { state: 'fields', fields: row.fields };
    if (row.fields) return null;
    const res = readRow({ ...row, text: textOf(row) }, section, ctx);
    if (res?.fields?.kind === 'attack') return { state: 'read', fields: res.fields };
    // the reader's own reason codes: an attack it recognised and could not fit
    if (res?.unread && /^attack\b/.test(res.unread)) return { state: 'unread', reason: res.unread };
    return null;
  });
}

/** the ability scores and proficiency the writer works the numbers out from */
const numbersCtx = (sheet) => rowContext(sheet, { edition: editionOfSheet(sheet), inline: inlineForPage(sheet) });

/**
 * A NEW ATTACK (the attack form report, section 1): melee, built on the better of Strength and Dexterity, reach 5 ft., one damage
 * line of 1d6 with no type chosen (the form waits for one).
 */
export function newAttackFields(sheet) {
  const { stats } = numbersCtx(sheet);
  const ability = Number(stats?.DEX ?? 10) > Number(stats?.STR ?? 10) ? 'DEX' : 'STR';
  const fields = { kind: 'attack', form: 'melee', ability, bonus: 0, damage: [{ n: 1, die: 6, flat: 'ability', type: null }], also: '', reach: 5 };
  if (editionOfSheet(sheet) === '2014') { fields.weapon = 'weapon'; fields.target = 'one target'; }
  return fields;
}

/** the attack bonus and each damage line's numbers, as the writer will print them */
export const attackNumbers = (sheet, fields) => numbersOf(fields, numbersCtx(sheet));
/** an ability's modifier on this sheet */
export const abilityModOf = (sheet, ability) => { const s = numbersCtx(sheet).stats?.[ability]; return s != null ? modOf(s) : 0; };

/**
 * WHY A FORM CANNOT BE APPLIED YET, or '' when it can (the attack form report, section 6): a name, not another row's; a
 * type on every damage line; dice or a number on every damage line.
 */
export function attackProblem(sheet, { name, fields }, self = null) {
  const n = String(name ?? '').trim();
  if (!n) return 'Give the attack a name.';
  const taken = rowsOfSheet(sheet).some((r) => r !== self && (self?.id == null || r.id !== self.id) && bareName(r.name).toLowerCase() === bareName(n).toLowerCase());
  if (taken) return 'Another row already has this name.';
  if ((fields.damage ?? []).some((d) => !d.type)) return 'Choose a damage type for each damage line.';
  if ((fields.damage ?? []).some((d) => !Number(d.n) && !(d.flat === 'ability' || Number(d.flat)))) return 'Each damage line needs dice or a number.';
  if (fields.form !== 'ranged' && !(Number(fields.reach) > 0)) return 'Give the attack a reach.';
  if (fields.form !== 'melee' && !(Number(fields.range?.[0]) > 0)) return 'Give the attack a range.';
  return '';
}

/**
 * THE SHEET WITH THIS ATTACK APPLIED, on a copy: what the form's head sentence and balance line show. `row` is the row
 * being edited (null for a new attack, which goes at the end of `section`).
 */
export function previewAttack(sheet, section, row, { name, fields, once }) {
  const copy = ensureRowIds(clone(sheet));
  const i = row ? rowsIn(sheet, section).indexOf(row) : -1;
  const target = i >= 0 ? rowsIn(copy, section)[i] : null;
  const applied = applyAttack(copy, section, target, { name, fields, once }, { write: true });
  return { text: textOf(applied), sheet: copy };
}

/**
 * APPLY THE FORM (Done): the row gets its fields, its name and an id; a new row goes at the end of `section`. The ids
 * are given BEFORE a new row goes in, so the ids the form already knows stay true. With `write`, every row with fields
 * is written again here; the editor writes them itself on its live sheet (a 2014 sheet's scores live beside it).
 */
export function applyAttack(sheet, section, row, { name, fields, once }, { write = false } = {}) {
  ensureRowIds(sheet);
  let target = row;
  if (!target) {
    target = sheet.sections ? { name, text: '' } : { name, description: '' };
    rowsIn(sheet, section).push(target);
    ensureRowIds(sheet);
  }
  target.name = String(name).trim();
  target.fields = clone(fields);
  // a legendary row's "once a round" (the writer appends print's sentence for it); its cost is in its name
  if (once) target.once = true; else delete target.once;
  delete target.cost;
  delete target.ability;
  delete target._link;
  if (write) writeFieldRows(sheet, editionOfSheet(sheet), inlineForPage(sheet));
  return target;
}

/** an attack row written by hand: the text is the truth again; the row keeps its id and loses its fields */
export function setAttackText(sheet, section, row, { name, text }) {
  let target = row;
  if (!target) {
    target = { name: '' };
    rowsIn(sheet, section).push(target);
  }
  if (name != null && String(name).trim()) target.name = String(name).trim();
  target[sheet.sections ? 'text' : 'description'] = String(text ?? '').trim();
  delete target.fields;
  return target;
}

// ---------------------------------------------------------------- "anything else": the text after the damage
// The box shows a new sentence without its leading ". "; what is typed comes back as a new sentence, unless it begins
// with a mark (", and the target …") or a space, which is kept as typed. Formatting only: nothing in it is read.
export const alsoForBox = (also, hasDamage) => (hasDamage && /^\. /.test(String(also ?? '')) ? String(also).slice(2) : String(also ?? ''));
export function alsoFromBox(text, hasDamage) {
  const t = String(text ?? '');
  if (!hasDamage || !t) return t;
  return /^[ .,;:]/.test(t) ? t : `. ${t}`;
}

// ---------------------------------------------------------------- the form's state, to and from the fields
/**
 * What the Attack form edits, from a row's fields: every field as a box holds it. Reach and range are both kept while
 * the GM switches between melee and ranged; only the ones the kind uses are written back.
 */
export function formStateOf({ name, fields }) {
  const f = fields ?? {};
  const hasDamage = (f.damage ?? []).length > 0;
  return {
    name: name ?? '',
    form: f.form ?? 'melee',
    ability: f.ability ?? '',
    bonus: Number(f.bonus ?? 0),
    reach: f.reach ?? 5,
    range: [f.range?.[0] ?? 30, f.range?.[1] ?? ''],
    damage: (f.damage ?? []).map((d) => ({ n: d.n || 1, die: d.die, noDice: !d.n, flat: d.flat ?? 0, type: d.type ?? '' })),
    also: alsoForBox(f.also, hasDamage),
    ...(f.weapon != null ? { weapon: f.weapon } : {}),
    ...(f.target != null ? { target: f.target } : {}),
  };
}

/** the fields the form's state stands for (what Done stores) */
export function fieldsOfState(st) {
  const damage = st.damage.map((d) => ({ n: d.noDice ? 0 : Number(d.n) || 0, die: d.noDice ? d.die : Number(d.die), flat: d.flat === 'ability' ? 'ability' : Number(d.flat) || 0, type: d.type || null }));
  const fields = { kind: 'attack', form: st.form, ability: st.ability || null, bonus: Number(st.bonus) || 0, damage, also: alsoFromBox(st.also, damage.length > 0) };
  if (st.form !== 'ranged') fields.reach = Number(st.reach);
  if (st.form !== 'melee') fields.range = st.range[1] !== '' && st.range[1] != null ? [Number(st.range[0]), Number(st.range[1])] : [Number(st.range[0])];
  if (st.weapon != null) fields.weapon = st.weapon;
  if (st.target != null) fields.target = st.target;
  return fields;
}

// ---------------------------------------------------------------- quick attacks inside the Multiattack form
// (scripts/smoke-evidence/HANDOFF-quick-attack-report-2026-12-06.md). A quick attack is a real attack row made from a name, dice and a damage
// type, everything else from the monster. The form keeps them as a list ({ id, name, fields }) until Done; ONE function
// below makes the sheet both the form's preview and Done use, so the ids the form shows are the ids the sheet gets.

/**
 * The sheet with every quick attack added at the end of Actions, in the order they were made, on the sheet given
 * (mutated). Returns the id each one got. The form's lists are read off this sheet.
 */
export function addQuickAttacks(sheet, quick) {
  return quick.map((q) => applyAttack(sheet, 'Actions', null, { name: q.name, fields: q.fields }).id);
}

const usedIds = (f) => new Set([...(f.lines ?? []).flatMap((l) => l.rows), f.replace, f.also].filter(Boolean));
const remapFields = (f, map) => ({
  ...f,
  lines: (f.lines ?? []).map((l) => ({ ...l, rows: l.rows.map((id) => map[id] ?? id) })),
  replace: f.replace ? map[f.replace] ?? f.replace : f.replace,
  also: f.also ? map[f.also] ?? f.also : f.also,
});

/**
 * DONE WITH QUICK ATTACKS (mutates the sheet): each quick attack the routine still points at (a line, a choice,
 * "replace", "also uses") is added at the end of Actions, in the order made; one nothing points at is dropped; then the
 * Multiattack is applied, its pointers moved to the new rows' ids. With every quick attack used, each keeps the id the
 * form showed. Returns the Multiattack row.
 */
export function applyMultiattackWithQuick(sheet, fields, quick = [], { inline = null } = {}) {
  const used = usedIds(fields);
  const map = {};
  for (const q of quick) if (used.has(q.id)) map[q.id] = applyAttack(sheet, 'Actions', null, { name: q.name, fields: q.fields }).id;
  return applyMultiattack(sheet, remapFields(fields, map), { inline });
}

/** what Done would make, on a copy: the head sentence and the sheet the balance line reads */
export function previewMultiattackWithQuick(sheet, fields, quick = [], { inline = null } = {}) {
  const copy = clone(sheet);
  const row = applyMultiattackWithQuick(copy, fields, quick, { inline });
  return { text: textOf(row), sheet: copy };
}

/** a quick attack's fields: the monster's defaults (`newAttackFields`) with the GM's dice and damage type */
export function quickAttackFields(sheet, { n, die, type }) {
  const f = newAttackFields(sheet);
  f.damage = [{ n: Math.max(1, Math.floor(Number(n) || 1)), die: Number(die) || 6, flat: 'ability', type: type || null }];
  return f;
}
