/**
 * THE SHEET EDITOR'S FIELDS, PER EDITION (scripts/smoke-evidence/HANDOFF-sheet-editor-report-2026-12-06.md).
 *
 * The sheet editor (`components/SheetEditor.vue`) edits a saved sheet IN ITS OWN SHAPE: a 2024 sheet (`sections`,
 * `stats`, `ac`, `hp`) or a 2014 page sheet (`abilities` / `actions` / `legendary_actions` of { name, description },
 * `attributes` "STR 16 (+3), …", `armor_class` and `hit_points` lines). It never converts between them: through the other
 * shape and back, most saved sheets do not come back the same (scripts/measure-sheet-shape-roundtrip.mjs).
 *
 * This module holds, per edition, what the editor shows (its fields, the row sections) and the plain functions it calls
 * on its edit state: open a sheet, the live sheet the balance check reads, a CR change, the hit point fix, and the
 * sheet Save stores. The fields are the ones each card's in-place edit mode had; none is added and none is lost.
 *
 * AN UNEDITED SHEET SAVES BACK IDENTICAL. A number that follows from another (a save from its score, initiative from
 * Dexterity, the 2014 ability line from the scores, a field's floor) is worked out again only when what it comes from
 * has changed, and keeps whatever it carried beyond the rule (expertise in a save, proficiency in initiative).
 */
import { modOf, pbForCr } from './row-numbers.mjs';
import { clampScore, FLOOR, floorLeading, parseHpLine, formatHpLine, hpFixes, placeOf2014 } from './edit-help.mjs';
import { changeCr2024, changeCr2014, CR_KEYS, pbAt, crKeyOf, crOption2014, moveAbilityList, perceptionOf, followPassive } from './cr-change.mjs';
import { crLine2024 } from './cr-line.mjs';
import { DAMAGE_TYPES, CONDITIONS } from '../reskin/facts.mjs';

const clone = (x) => JSON.parse(JSON.stringify(x));
export const STAT_KEYS = ['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA'];
export const editionOf = (sheet) => (sheet?.sections ? '2024' : '2014');
// a 2014 line the card left out when the sheet had none ("None" is the 2014 page's empty)
const present = (v) => v != null && String(v).trim() !== '' && String(v).trim() !== 'None';

// ---------------------------------------------------------------- what the editor shows

/**
 * THE FIELDS, laid out as board 1 of the mockup (the sheet editor report, section 10): the name as the form's title; size, type and
 * alignment as one italic line under it; armor class, hit points, speed and CR on one line; the six scores; the detail
 * lines two across. A field reads and writes `sheet[key]`.
 *   kind: text | number (a whole number with a floor) | line (a 2014 text line whose leading number has a floor)
 *         | hp (2024: hit points and their dice, one phrase) | cr (the challenge rating select)
 *   `optional`: a detail line hidden while the sheet has nothing in it (see `shownAtOpen`)
 *   `testid` / `aria`: the names tests and the balance check's jumps already use
 */
const NAME = { key: 'name', label: 'Name', kind: 'text', testid: 'edit-name' };
// the detail lines. An `optional` line is hidden while empty and added with its own small button (the styling pass,
// the sheet editor report, section 11); the others always show.
// skills and senses are picked lines (Kenji, 14 December, "as drawn": format-2024/pick-lines.mjs), always shown; a 2014
// sheet's saving throws are the buttons under its scores, so its Saving throws line is no longer typed
const PICKED = new Set(['skills', 'senses']);
const DETAILS_2024 = [['skills', 'Skills', false], ['senses', 'Senses', false], ['languages', 'Languages', false],
  ['resistances', 'Resistances', true], ['immunities', 'Immunities', true], ['vulnerabilities', 'Vulnerabilities', true],
  ['gear', 'Gear', true]]
  .map(([key, label, optional]) => ({ key, label, kind: PICKED.has(key) ? key : 'text', optional }));
const DETAILS_2014 = [['skills', 'Skills', false], ['senses', 'Senses', false], ['languages', 'Languages', false],
  ['damage_vulnerabilities', 'Damage vulnerabilities', true],
  ['damage_resistances', 'Damage resistances', true], ['damage_immunities', 'Damage immunities', true],
  ['condition_immunities', 'Condition immunities', true]]
  .map(([key, label, optional]) => ({ key, label, kind: PICKED.has(key) ? key : 'text', optional }));
/** the speed line, on its own line under the vitals (the board: it needs the width its chips take) */
const SPEED = { key: 'speed', label: 'Speed', kind: 'speed' };

export const FIELDS = {
  '2024': {
    name: NAME,
    kind: [{ key: 'size', label: 'Size', kind: 'text' }, { key: 'type', label: 'Type', kind: 'text' }, { key: 'alignment', label: 'Alignment', kind: 'text' }],
    vitals: [
      { key: 'ac', label: 'AC', kind: 'number', floor: FLOOR.ac, stat: 'ac', testid: 'edit-ac', aria: 'Armor Class' },
      { key: 'hp', label: 'Hit points', kind: 'hp', floor: FLOOR.hp, stat: 'hp', testid: 'edit-hp', aria: 'Hit Points' },
      { key: 'cr', label: 'CR', kind: 'cr', testid: 'edit-cr' },
    ],
    motion: [SPEED],
    details: DETAILS_2024,
  },
  '2014': {
    name: NAME,
    kind: [{ key: 'type_and_alignment', label: 'Size, type and alignment', kind: 'text' }],
    vitals: [
      { key: 'armor_class', label: 'AC', kind: 'line', floor: FLOOR.ac, stat: 'ac', testid: 'edit-ac', aria: 'Armor Class' },
      { key: 'hit_points', label: 'Hit points', kind: 'line', floor: FLOOR.hp, stat: 'hp', testid: 'edit-hp-line', aria: 'Hit Points' },
      { key: 'challenge_rating', label: 'CR', kind: 'cr', testid: 'edit-cr' },
    ],
    motion: [SPEED],
    details: DETAILS_2014,
  },
};
/** a field shows when the editor opens unless it is an optional line the sheet has nothing in ("None" is 2014's empty) */
export const shownAtOpen = (f, open) => !f.optional || present(open?.[f.key]);
/** every field of an edition, in form order */
export const fieldsOf = (edition) => [FIELDS[edition].name, ...FIELDS[edition].kind, ...FIELDS[edition].vitals, ...FIELDS[edition].motion, ...FIELDS[edition].details];

/**
 * THE ROW SECTIONS each edition prints, in order. `id` names the section on the balance check and in test ids; `key` is
 * where its rows live on the sheet. 2014 folds bonus actions and reactions into its traits (`abilities`) with a
 * "(Bonus Action)" or "(Reaction)" name, as print does.
 *   reroll: the entry re-roll's kind · rerollAll: the whole-section re-roll's kind (none: no such button)
 *   generateWhenEmpty: the whole-section button shows on an empty section too (the 2014 card's "Generate")
 *   clearAll: a "Remove all" button (the 2014 card's legendary actions) · emptyNote: the 2014 card's legendary note
 */
export const SECTIONS = {
  '2024': [
    { id: 'Traits', key: 'Traits', reroll: 'ability', rerollAll: 'abilities' },
    { id: 'Actions', key: 'Actions', reroll: 'action', rerollAll: 'actions' },
    { id: 'Bonus Actions', key: 'Bonus Actions', reroll: 'bonus' },
    { id: 'Reactions', key: 'Reactions', reroll: 'reaction' },
    { id: 'Legendary Actions', key: 'Legendary Actions', reroll: 'legendary', rerollAll: 'legendary' },
  ],
  '2014': [
    { id: 'Traits', key: 'abilities', reroll: 'ability', rerollAll: 'abilities', generateWhenEmpty: true },
    { id: 'Actions', key: 'actions', reroll: 'action', rerollAll: 'actions', generateWhenEmpty: true },
    { id: 'Legendary Actions', key: 'legendary_actions', reroll: 'legendary', rerollAll: 'legendary', generateWhenEmpty: true, clearAll: true, emptyNote: true },
  ],
};

/** the key that holds a row's sentence */
export const textKey = (edition) => (edition === '2024' ? 'text' : 'description');
/** a new row, as each card added one */
export const newRow = (edition) => (edition === '2024' ? { name: 'New Ability', text: 'Describe it here.' } : { name: '', description: '' });
/** a re-rolled row, from what `rerollEntry` returns: 2024 keeps the template it came from (step 9b) */
export const rowFromReroll = (edition, r) => (edition === '2024'
  ? { name: r.name, text: r.description, ...(r.template ? { template: r.template, boundKeys: r.boundKeys ?? [] } : {}) }
  : r);
/** a re-rolled section, from what `rerollSection` returns */
export const rowsFromReroll = (edition, entries) => (edition === '2024' ? entries.map((e) => ({ name: e.name, text: e.description })) : entries);

// ---------------------------------------------------------------- the edit state

const parseAttributes = (attributes) => String(attributes ?? '').split(',').filter((a) => a.trim()).map((attr) => {
  const [stat, base] = attr.trim().split(' ');
  const match = String(base ?? '').match(/\d+/);
  return { stat: stat || '', base: match ? parseInt(match[0], 10) : 10 };
});
const writeAttributes = (scores) => scores.map(({ stat, base }) => {
  const b = clampScore(base); const m = modOf(b);
  return `${stat} ${b} (${m >= 0 ? '+' : ''}${m})`;
}).join(', ');

/**
 * Opens a saved sheet for editing: `draft` is a deep copy every field writes to (with an empty row list for each
 * section, so rows can be added to it); `open` is the sheet as opened, for what changed; a 2014 sheet's scores are held
 * as numbers beside it (its `attributes` is a line of text).
 */
export function openEdit(sheet) {
  const edition = editionOf(sheet);
  const draft = clone(sheet);
  if (edition === '2024') {
    draft.sections ??= {};
    for (const s of SECTIONS['2024']) draft.sections[s.key] ??= [];
    draft.stats ??= {};
  } else {
    for (const s of SECTIONS['2014']) draft[s.key] ??= [];
  }
  return { edition, open: clone(sheet), draft, scores: edition === '2014' ? parseAttributes(sheet.attributes) : null, memo: {} };
}

/** the rows of one section of the edit copy */
export const rowsOf = (st, section) => (st.edition === '2024' ? (st.draft.sections[section.key] ??= []) : (st.draft[section.key] ??= []));
export const setRows = (st, section, rows) => { if (st.edition === '2024') st.draft.sections[section.key] = rows; else st.draft[section.key] = rows; };

/** the six ability scores, by key, in the sheet's own order */
export const scoreKeys = (st) => (st.edition === '2024' ? STAT_KEYS : st.scores.map((x) => x.stat));
export const scoreOf = (st, stat) => (st.edition === '2024' ? st.draft.stats[stat] : st.scores.find((x) => x.stat === stat)?.base);
/** a score box holding a number (while the GM types, it can hold "" or a part of one) */
const isScore = (v) => v !== '' && v != null && Number.isFinite(Number(v));
/**
 * A SCORE TYPED. While its box holds no number, nothing that follows it moves: the last number is held (`st.held`) and
 * the modifier, the saves, the skills and Passive Perception read that (the picks fix order, item 4). When the box holds
 * a number again, everything moves by the whole change. What an emptied box becomes when the GM leaves it is the
 * page's own rule, unchanged.
 */
export function setScore(st, stat, value) {
  const modWas = scoreMod(st, stat);
  const percWas = perceptionOf(st.draft.skills, scoreMod(st, 'WIS'));
  const before = scoreOf(st, stat);
  if (isScore(value)) { if (st.held) delete st.held[stat]; } else if (isScore(before)) { st.held ??= {}; st.held[stat] = Number(before); }
  if (st.edition === '2024') st.draft.stats[stat] = value;
  else { const x = st.scores.find((s) => s.stat === stat); if (x) x.base = value; }
  if (isScore(value)) followScore(st, stat, scoreMod(st, stat) - modWas, percWas);
}
/**
 * THE SKILLS LINE, SET (the picked line: a skill added, removed, switched to expertise or typed over): Passive
 * Perception follows Perception when it was 10 plus it (print's rule), as it does for a score or a CR change.
 */
export function setSkills(st, line) {
  const wis = scoreMod(st, 'WIS');
  const was = perceptionOf(st.draft.skills, wis);
  st.draft.skills = line;
  if (st.draft.senses != null) st.draft.senses = followPassive(st.draft.senses, was, perceptionOf(line, wis));
}
/**
 * THE LINES THAT FOLLOW A SCORE, moved in the edit copy so the fields show what Save stores (the known-bugs order, item
 * 2): the skills that use it, a 2014 saving throw for it (2024 saves follow in `derive2024`), and Passive Perception
 * when it was 10 plus Perception. Moved by the change in the modifier, so a score changed and back is no change.
 */
function followScore(st, stat, delta, percWas) {
  if (!delta) return;
  const d = st.draft;
  if (d.skills != null) d.skills = moveAbilityList(d.skills, 'skills', stat, delta);
  if (st.edition === '2014' && d.saving_throws != null) d.saving_throws = moveAbilityList(d.saving_throws, 'saves', stat, delta);
  if (d.senses != null) d.senses = followPassive(d.senses, percWas, perceptionOf(d.skills, scoreMod(st, 'WIS')));
}
/** a score's modifier, as the sheet would save it */
/** a score as the sheet reads it: the box's number, or the number held while the box is empty */
export const scoreNow = (st, stat) => { const v = scoreOf(st, stat); return isScore(v) ? v : (st.held?.[stat] ?? v); };
export const scoreMod = (st, stat) => modOf(clampScore(scoreNow(st, stat) ?? 10));

/** the proficiency bonus now: the 2024 `pb`; the 2014 "+3" line, else the CR's */
export const pbOf = (st) => (st.edition === '2024'
  ? Number(st.draft.pb) || 2
  : Number(String(st.draft.proficiency_bonus ?? '').replace(/[^\d-]/g, '')) || pbForCr(st.draft.challenge_rating));
/** where a row sits on the balance check (its tags and findings) */
export const placeOf = (st, section, row) => (st.edition === '2024' ? { section: section.id, entry: row?.name } : placeOf2014(section.id, row));

/** does the sheet cast spells (the attack link's question): the 2024 sheet anywhere, the 2014 traits */
export const hasSpellcasting = (st) => (st.edition === '2024'
  ? SECTIONS['2024'].some((s) => (st.draft.sections[s.key] ?? []).some((e) => /^Spellcasting/i.test(e.name ?? '')))
  : (st.draft.abilities ?? []).some((e) => /^Spellcasting/i.test(e.name ?? '')));

// ---------------------------------------------------------------- the live sheet, and the sheet Save stores

const changed = (a, b) => JSON.stringify(a) !== JSON.stringify(b);
const wholeAtLeast = (v, floor, fallback) => Math.max(floor, Math.round(Number(v) || fallback));

function derive2024(d, open, fixes = null) {
  if (changed(d.ac, open.ac)) d.ac = wholeAtLeast(d.ac, FLOOR.ac, 10);
  if (changed(d.hp, open.hp)) d.hp = wholeAtLeast(d.hp, FLOOR.hp, 1);
  const was = open.stats ?? {};
  for (const s of STAT_KEYS) if (d.stats[s] !== undefined && changed(d.stats[s], was[s])) d.stats[s] = clampScore(Number(d.stats[s]) || 10);
  // a save follows its score and the proficiency bonus, and keeps whatever it carried beyond them (the card's rule:
  // proficient when the save was above the modifier when editing began). On an unedited sheet this gives back each
  // save as it was.
  const pbNow = Number(d.pb) || 2; const pbWas = Number(open.pb) || 2;
  // a sheet opened with no saves (an imported file) reads as every save at its modifier when it opened
  const openSaves = open.saves ?? Object.fromEntries(STAT_KEYS.map((k) => [k, modOf(was[k] ?? 10)]));
  if (d.saves) for (const s of Object.keys(d.saves)) {
    // a save the GM set with a fix button: its modifier, or its modifier and the proficiency bonus, and it follows both
    const fix = fixes?.saves?.[s];
    if (fix && d.stats[s] != null) { d.saves[s] = modOf(d.stats[s]) + (fix === 'prof' ? pbNow : 0); continue; }
    if (was[s] == null || d.stats[s] == null || openSaves[s] == null) continue;
    const modWas = modOf(was[s]);
    const prof = openSaves[s] > modWas;
    const extra = openSaves[s] - (modWas + (prof ? pbWas : 0));
    d.saves[s] = modOf(d.stats[s]) + (prof ? pbNow : 0) + extra;
  }
  // initiative follows Dexterity, keeping any proficiency it carried
  if (d.stats.DEX != null && was.DEX != null && changed(d.stats.DEX, was.DEX)) {
    const delta = modOf(d.stats.DEX) - modOf(was.DEX);
    if (open.initiative_bonus != null) d.initiative_bonus = open.initiative_bonus + delta;
    if (open.initiative_score != null) d.initiative_score = open.initiative_score + delta;
  }
  // the initiative score set with its fix button: 10 plus the bonus, whatever the bonus is (it need not be the DEX modifier)
  if (fixes?.initiative) d.initiative_score = 10 + (d.initiative_bonus ?? modOf(d.stats.DEX ?? 10));
  // the written CR line follows the CR, XP and proficiency bonus it is made from (a CR change, the XP and PB fixes); an
  // unchanged sheet keeps the line it opened with
  if (changed(d.cr_str, open.cr_str) || changed(d.xp, open.xp) || changed(d.pb, open.pb)) {
    d.challenge_rating = crLine2024({ ...d, cr_str: d.cr_str ?? crKeyOf(d.cr) });
  }
}

function derive2014(d, st) {
  if (changed(d.armor_class, st.open.armor_class)) d.armor_class = floorLeading(d.armor_class, FLOOR.ac);
  if (changed(d.hit_points, st.open.hit_points)) d.hit_points = floorLeading(d.hit_points, FLOOR.hp);
  if (changed(st.scores, parseAttributes(st.open.attributes))) d.attributes = writeAttributes(st.scores);
}

/** the edit copy as the sheet it would save, before empty rows are dropped: what the balance check reads while editing */
export function liveSheet(st) {
  const d = clone(st.draft);
  if (st.edition === '2024') {
    for (const [k, v] of Object.entries(st.held ?? {})) if (!isScore(d.stats[k])) d.stats[k] = v;
    derive2024(d, st.open, st.fixes);
  } else {
    const scores = st.scores.map((x) => (st.held?.[x.stat] != null && !isScore(x.base) ? { ...x, base: st.held[x.stat] } : x));
    derive2014(d, { ...st, scores });
  }
  return d;
}

/**
 * THE SHEET SAVE STORES. A row with no name or no text is dropped; a row's working state (`_link`) is dropped, keeping
 * only the GM's own choice of ability; a section emptied by the edit is dropped unless the sheet had it when opened.
 */
export function finishEdit(st) {
  const m = liveSheet(st);
  const tk = textKey(st.edition);
  for (const sec of SECTIONS[st.edition]) {
    const holder = st.edition === '2024' ? m.sections : m;
    const rows = (holder[sec.key] ?? []).filter((e) => String(e?.name ?? '').trim() && String(e?.[tk] ?? '').trim());
    for (const e of rows) {
      if (e._link?.userSet) e.ability = e._link.ability ?? 'none';
      delete e._link;
    }
    const had = st.edition === '2024' ? sec.key in (st.open.sections ?? {}) : sec.key in st.open;
    if (rows.length || had) holder[sec.key] = rows; else delete holder[sec.key];
  }
  // an optional line added in this edit and left empty stores nothing (the sheet editor report, section 11)
  for (const f of fieldsOf(st.edition)) if (f.optional && !(f.key in st.open) && !String(m[f.key] ?? '').trim()) delete m[f.key];
  return m;
}

/**
 * WHETHER ANYTHING CHANGED: the edit state against itself when editing began. An emptied field counts as never filled,
 * and a row's working state counts only as the GM's own choice of ability, so typing something and taking it out again,
 * or a CR change and back, is not a change.
 */
export const editSignature = (st) => JSON.stringify({ d: st.draft, s: st.scores, f: st.fixes },
  (k, v) => (k === '_link' ? (v?.userSet ? (v.ability ?? 'none') : undefined) : v === '' ? undefined : v));

// ---------------------------------------------------------------- challenge rating

/** the challenge rating select's options, "5 (PB +3)" as board 1 has them (XP is not shown while editing), and its value now */
export const crOptions = (edition) => CR_KEYS.map((k) => ({ value: edition === '2024' ? k : crOption2014(k), label: `${k} (PB +${pbAt(k)})` }));
export function crValue(st) {
  if (st.edition === '2024') return crKeyOf(st.draft.cr_str ?? st.draft.cr);
  const k = crKeyOf(st.draft.challenge_rating);
  return k ? crOption2014(k) : st.draft.challenge_rating;
}

/**
 * A CR CHANGE (format-2024/cr-change.mjs): proficiency and the numbers that follow from it move on the rows, the save and
 * skill lines; never hit points, armor class or damage. The memo makes changing back exact. Returns the summary the
 * page words as its toast, or null for an option it does not know.
 */
export function changeCr(st, value) {
  const key = crKeyOf(value);
  if (!key) return null;
  if (st.edition === '2024') {
    const { sheet, summary } = changeCr2024(st.draft, key, st.memo);
    st.draft = sheet;
    return summary;
  }
  const scores = Object.fromEntries(st.scores.map((x) => [x.stat, clampScore(scoreNow(st, x.stat))]));
  const { sheet, summary } = changeCr2014(st.draft, key, st.memo, scores);
  st.draft = sheet;
  return summary;
}

// ---------------------------------------------------------------- hit points and their dice

/** the two one-click fixes for hit points that do not match their dice, or null */
export function hpFix(st) {
  const conMod = scoreMod(st, 'CON');
  if (st.edition === '2024') return hpFixes({ hp: st.draft.hp, formula: st.draft.hp_formula, conMod });
  const line = parseHpLine(st.draft.hit_points);
  return line ? hpFixes({ hp: line.hp, formula: line.formula, conMod }) : null;
}
export function applyHpFix(st, { hp, formula }) {
  if (st.edition === '2024') { st.draft.hp = hp; st.draft.hp_formula = formula; return; }
  st.draft.hit_points = formatHpLine({ hp, formula });
}

// ---------------------------------------------------------------- the other arithmetic findings: one-click fixes
// (plans/HANDOFF-maker-paste-messy-block-order-2026-12-14.md, part 6; Kenji's yes, 14 December). Beside a finding, never
// applied on their own, no "fix all": a homebrew block may break the arithmetic on purpose. A saving throw offers both
// right answers, its modifier and its modifier plus the proficiency bonus. Initiative's only rule is its score = 10 + its
// bonus; the bonus need not be the DEX modifier, and no fix offers it.

/**
 * A 2014 saving throws line as { DEX: 7, … } (any case: our data writes "DEX +7", a pasted print block "Dex +7"), and
 * written back in the case the line used ("DEX" when it had none).
 */
const SAVE_ITEM = /\b(STR|DEX|CON|INT|WIS|CHA)\s*([+-]\s*\d+)/gi;
const readSaves2014 = (line) => Object.fromEntries([...String(line ?? '').matchAll(SAVE_ITEM)].map((m) => [m[1].toUpperCase(), Number(m[2].replace(/\s/g, ''))]));
function writeSaves2014(list, was) {
  const first = SAVE_ITEM.exec(String(was ?? '')); SAVE_ITEM.lastIndex = 0;
  const label = first && first[1] !== first[1].toUpperCase() ? (k) => k[0] + k.slice(1).toLowerCase() : (k) => k;
  return STAT_KEYS.filter((k) => list[k] != null).map((k) => `${label(k)} ${signedNum(list[k])}`).join(', ');
}
const signedNum = (n) => (n >= 0 ? `+${n}` : `${n}`);
/** the saving throws the linter flags (not the modifier, nor with the bonus once or twice), in the order it checks them */
function flaggedSaves(st) {
  const live = liveSheet(st);
  const pb = pbOf(st);
  const saves = st.edition === '2024' ? (live.saves ?? {}) : (() => {
    const out = Object.fromEntries(STAT_KEYS.map((k) => [k, scoreMod(st, k)]));
    Object.assign(out, readSaves2014(live.saving_throws));
    return out;
  })();
  const out = [];
  for (const [ab, save] of Object.entries(saves)) {
    const score = st.edition === '2024' ? live.stats?.[ab] : scoreOf(st, ab);
    if (typeof score !== 'number') continue;
    const mod = modOf(score);
    if (![mod, mod + pb, mod + 2 * pb].includes(save)) out.push({ ab, mod, prof: mod + pb });
  }
  return out;
}

/**
 * The fix buttons for each finding, in the findings' order: [[{ id, label, fix }], …]. A saving throw finding is matched
 * to the save the linter checked in the same place; one that does not match gets no button.
 */
export function findingFixes(st, findings) {
  const saves = flaggedSaves(st);
  let k = 0;
  return (findings ?? []).map((f) => {
    if (f.rule === 'saves') {
      const at = saves[k]; k += 1;
      if (!at || !String(f.message ?? '').startsWith(`${at.ab} save`)) return [];
      return [
        { id: `save-mod-${at.ab}`, label: `Set ${at.ab} save to ${signedNum(at.mod)}`, fix: { kind: 'save', ab: at.ab, prof: false } },
        { id: `save-prof-${at.ab}`, label: `Set ${at.ab} save to ${signedNum(at.prof)} (proficient)`, fix: { kind: 'save', ab: at.ab, prof: true } },
      ];
    }
    if (f.rule === 'initiative' && st.edition === '2024' && f.expected != null) return [{ id: 'initiative', label: `Set the initiative score to ${f.expected}`, fix: { kind: 'initiative' } }];
    if (f.rule === 'pb' && f.expected != null) return [{ id: 'pb', label: `Set proficiency bonus to +${f.expected}`, fix: { kind: 'pb', value: f.expected } }];
    if (f.rule === 'xp' && f.expected != null) return [{ id: 'xp', label: `Set XP to ${Number(f.expected).toLocaleString('en-US')}`, fix: { kind: 'xp', value: f.expected } }];
    return [];
  });
}

/** apply one fix to the edit state, in the sheet's own shape */
export function applyFindingFix(st, fix) {
  if (!fix) return;
  if (fix.kind === 'save') {
    if (st.edition === '2024') { st.fixes ??= {}; st.fixes.saves = { ...(st.fixes.saves ?? {}), [fix.ab]: fix.prof ? 'prof' : 'mod' }; return; }
    // 2014: a save equal to its modifier is not listed; a proficient one is
    const list = readSaves2014(st.draft.saving_throws);
    if (fix.prof) list[fix.ab] = scoreMod(st, fix.ab) + pbOf(st); else delete list[fix.ab];
    st.draft.saving_throws = writeSaves2014(list, st.draft.saving_throws);
    return;
  }
  if (fix.kind === 'initiative' && st.edition === '2024') { st.fixes ??= {}; st.fixes.initiative = true; return; }
  if (fix.kind === 'pb') { if (st.edition === '2024') st.draft.pb = fix.value; else st.draft.proficiency_bonus = `+${fix.value}`; return; }
  if (fix.kind === 'xp') {
    if (st.edition === '2024') { st.draft.xp = fix.value; return; }
    const cr = String(st.draft.challenge_rating ?? '');
    const xp = `(${Number(fix.value).toLocaleString('en-US')} XP)`;
    st.draft.challenge_rating = /\([\d,]+\s*XP\)/.test(cr) ? cr.replace(/\([\d,]+\s*XP\)/, xp) : `${cr.trim()} ${xp}`;
  }
}

// ---------------------------------------------------------------- the save buttons (Kenji, 14 December, "as drawn")

/**
 * One saving throw as the button under its score shows it: the number the sheet would save, whether it is pressed
 * (above the modifier: proficient, or a GM's own higher number), and whether it is a rules number (the modifier, or it
 * plus the proficiency bonus once or twice). A number off the rules is kept, and marked.
 */
export function saveOf(st, ab, live = liveSheet(st)) {
  const mod = scoreMod(st, ab);
  let value = mod;
  if (st.edition === '2024') value = live.saves?.[ab] ?? mod;
  else value = readSaves2014(live.saving_throws)[ab] ?? mod;
  const pb = pbOf(st);
  return { value, pressed: value > mod, rules: [mod, mod + pb, mod + 2 * pb].includes(value) };
}
/**
 * The button pressed or let go: proficient (the modifier plus the proficiency bonus) or not (the modifier). The save
 * then follows its score and the CR. A 2024 sheet holds the GM's choice beside the edit (`st.fixes`, as the fix buttons
 * do) and lets it go again when it gives what the sheet had anyway, so pressing twice is no change.
 */
export function setSaveProficient(st, ab, on) {
  // a 2024 sheet with no saves at all (an imported file) gets them, each its modifier, when a save is first ticked
  // (the gate order, 1.1); a sheet opened and saved untouched never gains them
  if (st.edition === '2024' && !st.draft.saves) st.draft.saves = Object.fromEntries(STAT_KEYS.map((k) => [k, scoreMod(st, k)]));
  applyFindingFix(st, { kind: 'save', ab, prof: on });
  if (st.edition !== '2024') return;
  const withChoice = liveSheet(st).saves?.[ab];
  const choice = st.fixes.saves[ab];
  delete st.fixes.saves[ab];
  if (liveSheet(st).saves?.[ab] !== withChoice) st.fixes.saves[ab] = choice;
  if (!Object.keys(st.fixes.saves).length) delete st.fixes.saves;
  if (!Object.keys(st.fixes).length) delete st.fixes;
}

/** a saved sheet with one fix applied, as the editor would save it (the balance check's details offer these in view mode) */
export function sheetWithFix(sheet, fix) {
  const st = openEdit(sheet);
  applyFindingFix(st, fix);
  return finishEdit(st);
}

// ---------------------------------------------------------------- the list lines: resistances, immunities and the rest
// (scripts/smoke-evidence/HANDOFF-detail-chips-report-2026-12-06.md). The sheet stores each as one line of text; the editor shows its items as
// chips. A line is read into groups by ";" and items by ","; nothing is guessed about what an item means. Print's lines
// are alphabetical, a 2024 Immunities line is damage types, then "; ", then conditions, and 2014 writes lower case.

/** the list fields of each edition, and which of print's closed lists each suggests from */
export const LIST_FIELDS = {
  '2024': { resistances: 'damage', vulnerabilities: 'damage', immunities: 'both' },
  '2014': { damage_resistances: 'damage', damage_immunities: 'damage', damage_vulnerabilities: 'damage', condition_immunities: 'conditions' },
};
export const listKindOf = (edition, key) => LIST_FIELDS[edition]?.[key] ?? null;
/** the closed list a field's items come from (damage types, conditions, or both for a 2024 Immunities line) */
const namesFor = (kind) => (kind === 'damage' ? DAMAGE_TYPES : kind === 'conditions' ? CONDITIONS : [...DAMAGE_TYPES, ...CONDITIONS]);
/** what the "Add…" slot suggests, in the edition's case */
export function listSuggestions(edition, kind) {
  const names = namesFor(kind);
  return edition === '2014' ? names.map((n) => n.toLowerCase()) : [...names];
}

/** a line as groups of items */
export const readList = (line) => String(line ?? '').split(';').map((g) => g.split(',').map((x) => x.trim()).filter(Boolean)).filter((g) => g.length);
/** groups as a line */
export const writeList = (groups) => groups.filter((g) => g.length).map((g) => g.join(', ')).join('; ');
/**
 * A LINE IS SHOWN AS CHIPS only when writing back what was read gives the line itself AND every item on it is on the
 * field's list, in any case (the chips report, section 10). Print 2014's "Bludgeoning, Piercing, and Slashing from
 * Nonmagical Attacks" passes the first test and fails the second: as chips, its last item would be "and Slashing from
 * Nonmagical Attacks", and an item added would land inside the phrase. Such a line stays a text box. An empty line is a
 * chip line.
 */
export function isChipLine(line, kind) {
  if (line == null || String(line).trim() === '') return true;
  if (writeList(readList(line)) !== String(line)) return false;
  const names = new Set(namesFor(kind).map((n) => n.toLowerCase()));
  return listItems(line).every((x) => names.has(x.toLowerCase()));
}
/** the items of a line, in order */
export const listItems = (line) => readList(line).flat();

const lower = (x) => String(x).toLowerCase();
const inList = (list, item) => list.find((n) => lower(n) === lower(item)) ?? null;
// where a new item goes in a group: before the first item that sorts after it, so the items already there keep their places
const insertSorted = (group, item) => {
  const i = group.findIndex((x) => lower(x).localeCompare(lower(item)) > 0);
  return i < 0 ? [...group, item] : [...group.slice(0, i), item, ...group.slice(i)];
};

/**
 * THE LINE WITH ONE MORE ITEM. A damage type goes in the damage group and a condition, on a 2024 Immunities line, in the
 * condition group after the "; " (made if the line had none), each in alphabetical place, in the list's spelling and the
 * edition's case. An item on neither of the field's lists goes at the end, as typed. An item already there is not added.
 */
export function addListItem(line, item, { edition, kind }) {
  const typed = String(item ?? '').trim();
  if (!typed) return line ?? '';
  const groups = readList(line);
  if (groups.flat().some((x) => lower(x) === lower(typed))) return line ?? '';
  const asEdition = (name) => (edition === '2014' ? lower(name) : name);
  const dmg = kind === 'conditions' ? null : inList(DAMAGE_TYPES, typed);
  const cond = kind === 'damage' ? null : inList(CONDITIONS, typed);
  if (kind === 'both') {
    // which group is which: two groups are damage then conditions; one group is the condition group when every item in
    // it is a condition (print's "Frightened"), else the damage group
    const isConditionGroup = (g) => g.every((x) => inList(CONDITIONS, x));
    let damage = groups.length > 1 ? groups[0] : (groups[0] && !isConditionGroup(groups[0]) ? groups[0] : []);
    let conditions = groups.length > 1 ? groups[1] : (groups[0] && isConditionGroup(groups[0]) ? groups[0] : []);
    const rest = groups.slice(2);
    if (dmg) damage = insertSorted(damage, asEdition(dmg));
    else if (cond) conditions = insertSorted(conditions, asEdition(cond));
    else if (rest.length) rest[rest.length - 1] = [...rest[rest.length - 1], typed];
    else if (conditions.length) conditions = [...conditions, typed];
    else damage = [...damage, typed];
    return writeList([damage, conditions, ...rest]);
  }
  const known = dmg ?? cond;
  if (!groups.length) return writeList([[known ? asEdition(known) : typed]]);
  const last = groups.length - 1;
  if (known) groups[0] = insertSorted(groups[0], asEdition(known));
  else groups[last] = [...groups[last], typed];
  return writeList(groups);
}

/** the line without an item; an emptied group goes, with its "; " */
export const removeListItem = (line, item) => writeList(readList(line).map((g) => g.filter((x) => x !== item)));
