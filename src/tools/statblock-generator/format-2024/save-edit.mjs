/**
 * A NEW SAVING-THROW ROW (the Save form, scripts/smoke-evidence/HANDOFF-save-form-report-2026-12-06.md).
 *
 * Plain functions the editor and the Save form call, in either page shape: the 2024 sheet (`sections`, rows with
 * `text`) or the 2014 page sheet (`actions[]` with `description`). The form edits the `save` fields stage 0 defined,
 * with the endings, the escape DC and the free text after a condition the order added (`row-fields.mjs`); the
 * sentence is written from them by the writer. The form is for a NEW row only: after Done the row is edited directly,
 * as every row but the Multiattack is (the owner, 6 December).
 *
 * How often a save can be used lives in the row's name, as print writes it ("Fire Breath (Recharge 5-6)"): the name is
 * the one place a gate is kept (`gateFromName`), so the form writes it there and adds no field.
 */
import { ensureRowIds, rowContext, inlineForPage, readRow, bareName, rowsOfSheet, ACTION_SECTIONS, endsFor, FORM_CONDITIONS, sphereTail, emanationTail } from './row-fields.mjs';
import { numbersOf, modOf, ABILITY_KEYS } from './row-numbers.mjs';
import { applyAttack, previewAttack, editionOfSheet, ATTACK_SECTIONS } from './attack-edit.mjs';

const clone = (x) => JSON.parse(JSON.stringify(x));
const num = (v) => Number(v) || 0;

/** where a save can be added: the sections "+ Add attack" has (legendary saves wait for the legendary form) */
export const SAVE_SECTIONS = ATTACK_SECTIONS;
/**
 * How often, as print writes it in the name ('' is no limit). Print writes a hyphen: "(Recharge 5-6)". A maker offers
 * every limit print uses (Kenji, 15 December): to 5/Day, and the recharge on a rest, which 2014 print writes "Recharges"
 * (×10) and 2024 "Recharge" (the Cloaker). The check prices a daily limit as its number of uses (at most 3), and the
 * rest's recharge as one, as a 1/Day (`gateFromName`, `reskin/damage-read.mjs`).
 */
const SAVE_GATES_SHARED = ['', 'Recharge 4-6', 'Recharge 5-6', 'Recharge 6', '1/Day', '2/Day', '3/Day', '4/Day', '5/Day'];
export const SAVE_GATES = {
  '2024': [...SAVE_GATES_SHARED, 'Recharge after a Short or Long Rest'],
  '2014': [...SAVE_GATES_SHARED, 'Recharges after a Short or Long Rest'],
};
/**
 * The shapes of an area the form offers (print 2024: Cone 42, Line 24, Sphere 7, Emanation 6; Cube 0, Cylinder 1): every
 * one the rules have (Kenji, 15 December). A Cylinder has a radius and a height and is centered as a Sphere is. 2014
 * writes an Emanation as "each creature within 60 feet of the cloaker", the same as "each creature within", so its form
 * offers that one only.
 */
export const SAVE_SHAPES = {
  '2024': ['Cone', 'Cube', 'Cylinder', 'Emanation', 'Line', 'Sphere', 'within'],
  '2014': ['Cone', 'Cube', 'Cylinder', 'Line', 'Sphere', 'within'],
};

const LEGACY = { Actions: 'actions', 'Bonus Actions': 'bonus_actions', Reactions: 'reactions', 'Legendary Actions': 'legendary_actions' };
const rowsIn = (sheet, section) => (sheet.sections ? (sheet.sections[section] ?? []) : (sheet[LEGACY[section]] ?? []));
const ctxOf = (sheet) => rowContext(sheet, { edition: editionOfSheet(sheet), inline: inlineForPage(sheet) });

/**
 * THE ABILITY A NEW SAVE'S DC IS BUILT ON: the one the sheet's other saves use, when they all fit one and it is the
 * same; else the highest of the six scores.
 */
export function defaultDcAbility(sheet) {
  const copy = ensureRowIds(clone(sheet));
  const ctx = ctxOf(copy);
  const used = new Set();
  for (const sec of ACTION_SECTIONS) {
    for (const row of rowsIn(copy, sec)) {
      const f = row.fields ? row.fields : readRow(row, sec, ctx)?.fields;
      if (f?.kind === 'save') used.add(f.dc?.ability ?? 'a number');
    }
  }
  if (used.size === 1 && !used.has('a number')) return [...used][0];
  const stats = ctx.stats ?? {};
  return ABILITY_KEYS.reduce((best, k) => (num(stats[k]) > num(stats[best]) ? k : best), ABILITY_KEYS[0]);
}

/** the DC, the proficiency bonus and the ability's modifier, as the writer works them out */
export function saveNumbers(sheet, fields) {
  const ctx = ctxOf(sheet);
  const n = numbersOf(fields, ctx);
  const ability = fields.dc?.ability;
  const mod = ability && ctx.stats?.[ability] != null ? modOf(ctx.stats[ability]) : null;
  return { dc: n.dc, pb: ctx.pb, mod, damage: n.damage, avg: n.avg };
}

/** a new save, before the GM has typed anything: a Dexterity save in a 15-foot cone, one damage line waiting for a type */
export function newSaveState(sheet) {
  const ability = defaultDcAbility(sheet);
  const st = {
    name: '', gate: '', who: 'area', shape: 'Cone', size: 15, width: 5, height: 40, range: 60, save: 'DEX', dcOn: ability, dcValue: 0,
    damage: [{ n: 2, die: 6, type: '' }], half: true, condition: '', ends: '', escape: 0, also: '',
  };
  st.dcValue = saveNumbers(sheet, fieldsOfSaveState(st, sheet)).dc;
  st.escape = st.dcValue;
  return st;
}

/** the row's name as print writes it: "Web Spit (Recharge 5-6)" */
export const nameOfSaveState = (st) => `${String(st.name ?? '').trim()}${st.gate ? ` (${st.gate})` : ''}`;

/** the condition a state stands for, its ending one the condition allows (`endsFor`) */
function conditionOf(st, edition) {
  if (!st.condition) return null;
  if (st.condition === 'Grappled') return { name: 'Grappled', ends: 'escape', escape: num(st.escape) };
  const ends = endsFor(st.condition, edition);
  return { name: st.condition, ends: ends.includes(st.ends) ? st.ends : ends[0] };
}

/**
 * THE FIELDS A FORM STATE STANDS FOR (what Done stores). "Anything else" is written as its own sentence at the end of
 * the failure: in 2024 it is the failure's free text (`failureAlso`); in 2014 the sentence after the save (`also`),
 * where 2014 print puts such sentences. Formatting only: nothing in it is read.
 */
export function fieldsOfSaveState(st, sheet) {
  const edition = editionOfSheet(sheet);
  const inline = inlineForPage(sheet);
  let who;
  if (st.who === 'one') who = { type: 'one', range: num(st.range), sees: true, tail: '' };
  else if (st.shape === 'within') who = { type: 'within', range: num(st.size), tail: '' };
  else if (st.shape === 'Line') who = { type: 'area', shape: 'Line', size: num(st.size), width: num(st.width), tail: '' };
  else if (st.shape === 'Sphere') who = { type: 'area', shape: 'Sphere', size: num(st.size), radius: true, tail: sphereTail(inline, num(st.range)) };
  else if (st.shape === 'Cylinder') who = { type: 'area', shape: 'Cylinder', size: num(st.size), radius: true, height: num(st.height), tail: sphereTail(inline, num(st.range)) };
  else if (st.shape === 'Emanation') who = { type: 'area', shape: 'Emanation', size: num(st.size), tail: emanationTail(inline) };
  else who = { type: 'area', shape: st.shape, size: num(st.size), tail: '' };
  const damage = st.damage.map((d) => ({ n: num(d.n), die: num(d.die), flat: 0, type: d.type || null }));
  const condition = conditionOf(st, edition);
  const box = String(st.also ?? '').trim();
  let failureAlso = ''; let also = '';
  if (box && edition === '2014') also = ` ${box}`;
  else if (box && condition) failureAlso = ` ${box}`;
  else if (box && damage.length) failureAlso = /^[.,;:]/.test(box) ? box : `. ${box}`;
  else failureAlso = box;
  return {
    kind: 'save', save: st.save, dc: st.dcOn === 'value' ? { value: num(st.dcValue) } : { ability: st.dcOn }, who, damage,
    half: damage.length ? !!st.half : false, condition, failureAlso, success: '', ...(edition === '2014' ? { also } : {}),
  };
}

/**
 * THE FORM STATE A ROW'S FIELDS STAND FOR, or null when the form cannot show them (switching back from writing by hand:
 * the form is then left as it was). Only what `fieldsOfSaveState` writes comes back.
 */
export function saveStateOf({ name, fields: f }, sheet) {
  if (f?.kind !== 'save') return null;
  const edition = editionOfSheet(sheet);
  const inline = inlineForPage(sheet);
  const g = /^(.*?)(?: \(([^)]*)\))?$/.exec(String(name ?? '').trim());
  const gate = g[2] ?? '';
  if (!SAVE_GATES[edition].includes(gate)) return null;
  const st = { name: g[1], gate, who: 'area', shape: 'Cone', size: 15, width: 5, height: 40, range: 60, save: f.save, dcOn: f.dc?.ability ?? 'value', dcValue: 0, damage: [], half: !!f.half, condition: '', ends: '', escape: 0, also: '' };
  const w = f.who ?? {};
  const atRange = / within (\d+) feet$/.exec(w.tail ?? '');
  if (w.type === 'one' && w.sees && !w.tail) Object.assign(st, { who: 'one', range: w.range });
  else if (w.type === 'within' && !w.tail) Object.assign(st, { shape: 'within', size: w.range });
  else if (w.type === 'area' && w.shape === 'Line' && !w.tail) Object.assign(st, { shape: 'Line', size: w.size, width: w.width });
  else if (w.type === 'area' && (w.shape === 'Cone' || w.shape === 'Cube') && !w.tail && !w.radius) Object.assign(st, { shape: w.shape, size: w.size });
  else if (w.type === 'area' && w.shape === 'Emanation' && w.tail === emanationTail(inline)) Object.assign(st, { shape: 'Emanation', size: w.size });
  else if (w.type === 'area' && w.shape === 'Sphere' && w.radius && !w.height && atRange && w.tail === sphereTail(inline, atRange[1])) Object.assign(st, { shape: 'Sphere', size: w.size, range: Number(atRange[1]) });
  else if (w.type === 'area' && w.shape === 'Cylinder' && w.radius && w.height && atRange && w.tail === sphereTail(inline, atRange[1])) Object.assign(st, { shape: 'Cylinder', size: w.size, height: w.height, range: Number(atRange[1]) });
  else return null;
  if ((f.damage ?? []).some((d) => !d.n || d.flat)) return null;
  st.damage = (f.damage ?? []).map((d) => ({ n: d.n, die: d.die, type: d.type ?? '' }));
  if (f.condition) {
    if (!FORM_CONDITIONS[edition].includes(f.condition.name)) return null;
    if (!endsFor(f.condition.name, edition).includes(f.condition.ends)) return null;
    Object.assign(st, { condition: f.condition.name, ends: f.condition.ends, escape: f.condition.escape ?? 0 });
  }
  if (f.success) return null;
  if (edition === '2014') {
    if (f.failureAlso) return null;
    st.also = String(f.also ?? '').trim();
  } else {
    if (f.also) return null;
    st.also = String(f.failureAlso ?? '').replace(/^\. /, '').trim();
  }
  st.dcValue = saveNumbers(sheet, f).dc;
  if (!st.escape) st.escape = st.dcValue;
  return st;
}

/**
 * WHY THE FORM CANNOT BE APPLIED YET, or '' when it can: a name no other row has; an area or range in feet; a damage
 * type and dice on every damage line; an escape DC for Grappled; and something that happens on a failed save.
 */
export function saveProblem(sheet, st, { section = null } = {}) {
  const name = String(st.name ?? '').trim();
  if (!name) return 'Give the save a name.';
  // in Legendary Actions a name is refused only by another legendary action (the three-notes order, 15 December); the
  // other sections keep the sheet-wide rule
  if (section === 'Legendary Actions') { if (rowsIn(sheet, section).some((r) => bareName(r.name).toLowerCase() === bareName(name).toLowerCase())) return 'Another legendary action already has this name.'; }
  else if (rowsOfSheet(sheet).some((r) => bareName(r.name).toLowerCase() === bareName(name).toLowerCase())) return 'Another row already has this name.';
  if (st.who === 'one' && !(num(st.range) > 0)) return 'Give the range in feet.';
  if (st.who !== 'one' && !(num(st.size) > 0)) return 'Give the area a size in feet.';
  if (st.who !== 'one' && st.shape === 'Line' && !(num(st.width) > 0)) return 'Give the line a width in feet.';
  if (st.who !== 'one' && st.shape === 'Sphere' && !(num(st.range) > 0)) return 'Give how far away the sphere can be centered.';
  if (st.who !== 'one' && st.shape === 'Cylinder' && !(num(st.height) > 0)) return 'Give the cylinder a height in feet.';
  if (st.who !== 'one' && st.shape === 'Cylinder' && !(num(st.range) > 0)) return 'Give how far away the cylinder can be centered.';
  if (st.dcOn === 'value' && !(num(st.dcValue) > 0)) return 'Type the DC.';
  if (st.damage.some((d) => !(num(d.n) > 0))) return 'Each damage line needs at least one die.';
  if (st.damage.some((d) => !d.type)) return 'Choose a damage type for each damage line.';
  if (st.condition === 'Grappled' && !(num(st.escape) > 0)) return 'Give the escape DC.';
  if (!st.damage.length && !st.condition && !String(st.also ?? '').trim()) return 'Give it damage, a condition, or something else that happens on a failed save.';
  return '';
}

/** what Done would make, on a copy: the head sentence and the sheet the balance lines read */
export const previewSave = (sheet, section, { name, fields, once }) => previewAttack(sheet, section, null, { name, fields, once });

/**
 * DONE (mutates the sheet): the new row goes at the end of `section` with its fields, its name and an id. A save is
 * applied as an attack is (ids first, then the row), so the same function does it.
 */
export const applySave = (sheet, section, { name, fields, once }, opts = {}) => applyAttack(sheet, section, null, { name, fields, once }, opts);
