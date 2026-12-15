/**
 * A NEW SPELL BLOCK (the spell block order, 8 December; scripts/smoke-evidence/HANDOFF-spell-block-report-2026-12-07.md).
 *
 * Plain functions the editor and the spell block form call, in either page shape. The form edits the 'spellcasting'
 * fields (`row-fields.mjs`); the sentence is written from them by the writer. For a NEW block only: after Done the row
 * is edited directly, and the check reads it from its text, as it reads every Spellcasting row.
 */
import { ensureRowIds, rowContext, inlineForPage, rowsOfSheet, bareName, canonicalSpellFields, spellcastingLead, SPELL_ABILITIES, writeFieldRows } from './row-fields.mjs';
import { numbersOf, modOf } from './row-numbers.mjs';
import { applyAttack, editionOfSheet } from './attack-edit.mjs';
import { spellFacts, srdSpellsOf, spellUses } from './spell-damage.mjs';

const clone = (x) => JSON.parse(JSON.stringify(x));
const ctxOf = (sheet) => rowContext(sheet, { edition: editionOfSheet(sheet), inline: inlineForPage(sheet) });
const textOf = (r) => String(r?.text ?? r?.description ?? '');

/** the groups in the order they print: at will, then 3, 2 and 1 a day, each */
export const SPELL_USES = [0, 3, 2, 1];
export const usesLabel = (uses) => (uses ? `${uses}/Day each` : 'At will');
/** the four "how often" buttons, in board 10's order, and their words */
export const HOW_OFTEN = [0, 1, 2, 3];
export const howLabel = (uses) => (uses ? `${uses}/Day` : 'At will');

/** whether the sheet already has a Spellcasting row: the button is shown only when it has none */
export const hasSpellBlock = (sheet) => rowsOfSheet(sheet).some((r) => /^(Innate )?Spellcasting$/i.test(bareName(r.name)));

/** the casting ability a new block starts on: the highest of the three */
export function defaultSpellAbility(sheet) {
  const { stats } = ctxOf(sheet);
  return SPELL_ABILITIES.reduce((best, k) => (Number(stats?.[k] ?? 0) > Number(stats?.[best] ?? 0) ? k : best), SPELL_ABILITIES[0]);
}
/** the spell save DC and bonus to hit an ability gives, and its modifier */
export function spellNumbers(sheet, ability) {
  const ctx = ctxOf(sheet);
  const n = numbersOf({ kind: 'spellcasting', ability }, ctx);
  return { ...n, pb: ctx.pb, mod: ctx.stats?.[ability] != null ? modOf(ctx.stats[ability]) : 0 };
}
/** the caster level the check prices a cantrip at, for this sheet (its CR, as the check does when the row names none) */
const casterLevelOf = (sheet) => Math.max(1, Math.round(Number(sheet?.cr ?? String(sheet?.challenge_rating ?? '').split(' ')[0]) || 1));

/**
 * A NEW BLOCK (board 10, option A): the highest casting ability, no spell, and "how often" on At will. `how` is the
 * group the next spell goes in; it stays chosen after a spell is added. A group exists only while it has a spell.
 */
export const newSpellState = (sheet) => ({ ability: defaultSpellAbility(sheet), groups: [], how: 0 });
export const fieldsOfSpellState = (st) => canonicalSpellFields({ ability: st.ability, groups: st.groups });
/** the form state a block's fields stand for (switching back from writing by hand); `how` is kept by the caller */
export const spellStateOf = (fields, how = 0) => (fields?.kind === 'spellcasting' ? { ability: fields.ability, groups: clone(fields.groups), how } : null);
/** the opening sentence alone, with its DC and bonus: the panel's head while the block has no spell */
export const spellLeadOf = (sheet, ability) => spellcastingLead({ ability }, ctxOf(sheet));

/**
 * WHAT A SPELL'S CHIP SAYS, by the check's own read (`spellFacts`): "no damage", "9, one target", "22, an area",
 * "deals damage, not priced", or "typed by hand, not counted". `counted` is whether the check prices it.
 */
export function spellNote(sheet, name) {
  const f = spellFacts(name, editionOfSheet(sheet), casterLevelOf(sheet));
  if (!f.srd) return { text: 'typed by hand, not counted', counted: false, srd: false };
  if (f.damage === 'none') return { text: 'no damage', counted: true, srd: true, level: f.level, name: f.name };
  if (f.damage === 'unpriced') return { text: 'deals damage, not priced', counted: false, srd: true, level: f.level, name: f.name };
  return { text: `${Math.floor(f.avg)}, ${f.area ? 'an area' : 'one target'}`, counted: true, srd: true, level: f.level, name: f.name };
}

/**
 * THE LIST UNDER "ADD A SPELL": the edition's SRD spells whose name starts with what was typed, then those that
 * contain it, each with its note; a spell already in the block is marked. A level (0 for cantrips) or a school narrows
 * it; with either set and nothing typed, it is every spell that fits, to browse. At most `limit` when only typed.
 */
export function spellMatches(sheet, typed, inBlock = [], { level = null, school = '', limit = 8 } = {}) {
  const q = String(typed ?? '').trim().toLowerCase();
  const filtered = level != null || !!school;
  if (!q && !filtered) return [];
  const all = srdSpellsOf(editionOfSheet(sheet)).filter((s) => (level == null || s.level === level) && (!school || s.school === school));
  const starts = all.filter((s) => s.name.toLowerCase().startsWith(q));
  const contains = q ? all.filter((s) => !s.name.toLowerCase().startsWith(q) && s.name.toLowerCase().includes(q)) : [];
  const here = new Set(inBlock.map((n) => n.toLowerCase()));
  const out = [...starts, ...contains];
  return (filtered ? out : out.slice(0, limit)).map((s) => ({ ...s, note: spellNote(sheet, s.name).text, here: here.has(s.name.toLowerCase()) }));
}
/** the schools of magic an edition's SRD spells have, in order */
export const spellSchools = (edition) => [...new Set(srdSpellsOf(edition).map((s) => s.school))].sort();
/** a spell's level and school as a list line shows them: "Cantrip · Evocation", "Level 3 · Evocation" */
export const levelSchoolLabel = (s) => `${s.level ? `Level ${s.level}` : 'Cantrip'} · ${s.school}`;
/** a typed name as the block stores it: the SRD's own spelling when it is an SRD spell, else as typed */
export const spellName = (sheet, typed) => spellNote(sheet, typed).name ?? String(typed).trim();

/** why the block cannot be written yet, or '' */
export function spellProblem(st) {
  if (!SPELL_ABILITIES.includes(st.ability)) return 'Choose the ability it casts with.';
  if (!st.groups.some((g) => g.spells.length)) return 'Add at least one spell.';
  return '';
}

/** the new row: named Spellcasting, at the end of Actions */
export const SPELL_ROW = 'Spellcasting';
/** what Done would make, on a copy: the head sentence, the sheet the balance line reads, and the spells not counted */
export function previewSpellBlock(sheet, fields) {
  const copy = ensureRowIds(clone(sheet));
  const row = applyAttack(copy, 'Actions', null, { name: SPELL_ROW, fields }, { write: true });
  const ed = editionOfSheet(copy);
  const notCounted = spellUses(textOf(row), ed, casterLevelOf(copy)).unpriced;
  return { text: textOf(row), sheet: copy, notCounted };
}
/** Done (mutates the sheet): the row at the end of Actions, with its fields, its name and an id */
export const applySpellBlock = (sheet, fields, opts = {}) => applyAttack(sheet, 'Actions', null, { name: SPELL_ROW, fields }, opts);
export { writeFieldRows };
