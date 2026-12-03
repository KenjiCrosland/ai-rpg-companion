/**
 * EDIT MODE HELPS (the owner, 2 December: plans/HANDOFF-check-badges-and-edit-help-2026-12-02.md, Part E).
 *
 * Pure functions both cards call: the 2024 card over its own rows, the 2014 card over its name/description rows.
 * Each card only places the messages and writes a result back into its own fields.
 *
 *  - hpFixes: when hit points and their dice disagree, the two one-click fixes.
 *  - inferAbilities: which ability each attack row is built on, from arithmetic.
 *  - relinkText: an attack row's numbers after its ability's modifier changes.
 *
 * Nothing here reads what an attack is called or what its text says. The inference reads numbers (the attack bonus,
 * the flat damage bonus, the ability scores, the proficiency bonus), the attack form's own "Melee" or "Ranged", and
 * whether the sheet has a row named Spellcasting.
 */
import { avgDice, ATTACK_BONUS_RX } from './lint.mjs';

export const ABILITIES = ['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA'];
const PHYSICAL = ['STR', 'DEX'];
export const modOf = (score) => Math.floor((Number(score) - 10) / 2);
/** an ability score as the rules allow it: a whole number from 1 to 30 (the owner, 2 December: no negative scores) */
export const clampScore = (v) => Math.min(30, Math.max(1, Math.round(Number(v)) || 1));
/**
 * THE FLOORS OF THE NUMBER FIELDS (3 December, the owner: "there should be no negative values in number fields"). Armor
 * class and hit points are at least 1; ability scores are `clampScore`; proficiency bonus is derived from CR, never typed.
 */
export const FLOOR = { ac: 1, hp: 1 };
/** a number field's value held at its floor; an empty field stays empty while the GM types (Save fills it) */
export const holdFloor = (v, floor) => (v === '' || v == null || !Number.isFinite(Number(v)) ? v : Math.max(floor, Math.round(Number(v))));
/** a 2014 text line's leading number held at its floor: "-5 (splint)" → "1 (splint)". The rest of the line is the GM's
 *  (a minus inside the dice, "3d8 - 3", is legal). */
export const floorLeading = (line, floor) => String(line ?? '').replace(/^(\s*)([-−]\s*)?(\d+)/, (m, sp, minus, n) => `${sp}${Math.max(floor, minus ? -Number(n) : Number(n))}`);
/** a number input refuses a sign or an exponent at the keyboard, so a negative is never typed */
export const blockSignKeys = (ev) => { if (['-', '+', 'e', 'E'].includes(ev.key)) ev.preventDefault(); };
const signed = (n) => (n < 0 ? ` - ${-n}` : n > 0 ? ` + ${n}` : '');

// ---------------------------------------------------------------- hit points and their dice

const FORMULA_RX = /^\s*(\d+)\s*d\s*(\d+)\s*(?:([+-])\s*(\d+))?\s*$/i;

/**
 * The two fixes for hit points that disagree with their dice, or null when there is nothing to fix or the formula
 * cannot be read (the card keeps the message and offers nothing).
 *  - dice: the nearest count of the sheet's own die, with the current Constitution modifier per die, to the typed
 *    hit points; hit points become that formula's average (the label shows it before the click).
 *  - keep: the dice stay; hit points become their average.
 */
export function hpFixes({ hp, formula, conMod = 0 }) {
  const m = FORMULA_RX.exec(String(formula ?? ''));
  const want = Number(hp);
  if (!m || !Number.isFinite(want) || want < 1) return null;
  const die = Number(m[2]);
  const current = avgDice(String(formula));
  if (current === null || current === want) return null;
  let best = null;
  for (let n = 1; n <= 400; n += 1) {
    const f = `${n}d${die}${signed(n * conMod)}`;
    const avg = avgDice(f);
    if (avg === null || avg < 1) continue;
    const d = Math.abs(avg - want);
    if (!best || d < best.d) best = { d, formula: f, hp: avg };
    if (avg > want) break;
  }
  return {
    dice: best ? { hp: best.hp, formula: best.formula } : null,
    keep: { hp: current, formula: String(formula).trim() },
  };
}

/** the 2014 card's one field: "110 (15d8 + 45)" */
export const parseHpLine = (line) => {
  const m = /^\s*(\d+)\s*(?:\(([^)]*)\))?/.exec(String(line ?? ''));
  return m ? { hp: Number(m[1]), formula: m[2] ? m[2].trim() : null } : null;
};
export const formatHpLine = ({ hp, formula }) => (formula ? `${hp} (${formula})` : String(hp));

// ---------------------------------------------------------------- an attack row's numbers

const FIRST_DAMAGE_RX = /(\d+)\s*\((\d+)d(\d+)\s*(?:([+-])\s*(\d+))?\)/;

/**
 * An attack row's numbers, read off its own form, or null when it is not an attack row.
 * `form` is the attack form's own word: "Melee", "Ranged", or both ("Melee or Ranged").
 */
export function readAttack(text) {
  const t = String(text ?? '');
  const atk = new RegExp(ATTACK_BONUS_RX.source).exec(t);
  if (!atk) return null;
  const before = t.slice(0, atk.index + atk[0].length);
  const melee = /\bMelee\b/.test(before); const ranged = /\bRanged\b/.test(before);
  const rest = t.slice(atk.index + atk[0].length);
  const d = FIRST_DAMAGE_RX.exec(rest);
  const flat = d ? (d[4] ? (d[4] === '-' ? -1 : 1) * Number(d[5]) : 0) : null;
  return { atk: Number(atk[1]), form: melee && ranged ? 'both' : ranged ? 'ranged' : 'melee', flat, hasDamage: !!d };
}

/** the abilities whose modifier explains a row: attack bonus = modifier + proficiency bonus, and the flat damage bonus = the same modifier */
const fitsOf = (a, scores, pb) => ABILITIES.filter((k) => scores[k] != null && modOf(scores[k]) + pb === a.atk && (a.flat == null || modOf(scores[k]) === a.flat));

/**
 * ONE ABILITY FROM A SET OF CANDIDATES, by the ladder measured on the 80 recorded sheets (2 December):
 *   one candidate; then Constitution dropped (never an attack ability); then, on a sheet with no Spellcasting row,
 *   a mental candidate yields to a physical one; then Strength against Dexterity by the attack form (any melee row
 *   is Strength, all ranged is Dexterity). Anything still tied is the user's to pick.
 * Returns { ability, step } or { ability: null, candidates }.
 */
function settle(cands, rows, hasSpellcasting) {
  if (cands.length === 1) return { ability: cands[0], step: 'one' };
  if (!cands.length) return { ability: null, candidates: [] };
  let c = cands.filter((k) => k !== 'CON');
  if (c.length === 1) return { ability: c[0], step: 'not-con' };
  const phys = c.filter((k) => PHYSICAL.includes(k));
  if (!hasSpellcasting && phys.length) c = phys;
  if (c.length === 1) return { ability: c[0], step: 'physical' };
  if (c.length === 2 && c.includes('STR') && c.includes('DEX')) {
    const allRanged = rows.every((r) => r.form === 'ranged');
    return { ability: allRanged ? 'DEX' : 'STR', step: 'form' };
  }
  return { ability: null, candidates: c };
}

/**
 * WHICH ABILITY EACH ATTACK ROW IS BUILT ON (Part E3).
 * @param rows [{ id, text, recorded? }] — `recorded` is the ability the saved sheet records for the row, which wins
 * @param scores { STR, DEX, CON, INT, WIS, CHA } as numbers
 * @returns Map id → { ability, step, candidates? }; rows that are not attack rows are absent
 */
export function inferAbilities({ rows, scores, pb, hasSpellcasting = false }) {
  const out = new Map();
  const attacks = rows.map((r) => ({ ...r, a: readAttack(r.text) })).filter((r) => r.a);
  for (const r of attacks) if (ABILITIES.includes(r.recorded) || r.recorded === 'none') out.set(r.id, { ability: r.recorded === 'none' ? null : r.recorded, step: 'recorded', none: r.recorded === 'none' });
  const open = attacks.filter((r) => !out.has(r.id)).map((r) => ({ ...r, fits: fitsOf(r.a, scores, pb), form: r.a.form }));
  if (!open.length) return out;
  // the sheet first: the abilities that explain every row at once
  const common = ABILITIES.filter((k) => open.every((r) => r.fits.includes(k)));
  if (common.length) {
    const s = settle(common, open, hasSpellcasting);
    if (s.ability) { for (const r of open) out.set(r.id, { ability: s.ability, step: `sheet:${s.step}` }); return out; }
  }
  // a mixed sheet, or a sheet-level tie: row by row
  for (const r of open) {
    const s = settle(r.fits, [r], hasSpellcasting);
    out.set(r.id, s.ability ? { ability: s.ability, step: `row:${s.step}` } : { ability: null, step: 'tied', candidates: s.candidates });
  }
  return out;
}

/**
 * AN ATTACK ROW AFTER ITS ABILITY'S MODIFIER CHANGES (Part E3). Only three numbers move: the attack bonus, the flat
 * bonus inside the first damage expression, and the average in front of it. A bonus the row carries beyond its ability
 * (a +1 weapon) is kept: the row moves by the change in modifier. With no previous ability (`fromMod` null, a row the
 * user links for the first time) the numbers are set from the new ability alone.
 * @returns { text, note: { atk: [from, to], avg: [from, to] } } or null when the row does not have the attack form
 */
export function relinkText(text, { fromMod = null, toMod, pb }) {
  const t = String(text ?? '');
  const a = readAttack(t);
  if (!a || !Number.isFinite(toMod)) return null;
  const atkRx = new RegExp(ATTACK_BONUS_RX.source);
  const atkMatch = atkRx.exec(t);
  const newAtk = fromMod == null ? toMod + pb : a.atk + (toMod - fromMod);
  const head = t.slice(0, atkMatch.index) + atkMatch[0].replace(/\+\d+$/, `+${newAtk}`);
  let rest = t.slice(atkMatch.index + atkMatch[0].length);
  let avgNote = null;
  const d = FIRST_DAMAGE_RX.exec(rest);
  if (d) {
    const oldFlat = d[4] ? (d[4] === '-' ? -1 : 1) * Number(d[5]) : 0;
    const newFlat = fromMod == null ? toMod : oldFlat + (toMod - fromMod);
    const expr = `${d[2]}d${d[3]}${signed(newFlat)}`;
    const avg = avgDice(expr);
    if (avg === null) return null;
    rest = rest.slice(0, d.index) + `${avg} (${expr})` + rest.slice(d.index + d[0].length);
    avgNote = [Number(d[1]), avg];
  }
  return { text: head + rest, note: { atk: [a.atk, newAtk], avg: avgNote } };
}

// ---------------------------------------------------------------- a printed average that disagrees with its dice

/** every "N (dice)" in a row whose N is not its dice's average, set to the average (the linter's `damage-dice` rule, fixed) */
export const fixDamageAverages = (text) => String(text ?? '').replace(/(\d+)(\s*\()(\d+d\d+(?:\s*[+-]\s*\d+)?)\)/g, (m0, n, mid, expr) => {
  const avg = avgDice(expr);
  return avg === null || avg === Number(n) ? m0 : `${avg}${mid}${expr})`;
});

// ---------------------------------------------------------------- a fix applied to a saved sheet, in either shape

const FOLD = /^(.*)\s+\((Bonus Action|Reaction)\)$/;
/** where a 2014 row lands after `fromLegacyModel`: abilities are Traits, or Bonus Actions / Reactions with the suffix dropped */
export function placeOf2014(group, row) {
  if (group !== 'Traits') return { section: group, entry: row?.name };
  const fold = FOLD.exec(row?.name ?? '');
  return fold ? { section: fold[2] === 'Reaction' ? 'Reactions' : 'Bonus Actions', entry: fold[1] } : { section: 'Traits', entry: row?.name };
}
const GROUPS_2014 = [['Traits', 'abilities'], ['Actions', 'actions'], ['Legendary Actions', 'legendary_actions']];

/**
 * A FIX FROM THE SHEET BAR, applied to the sheet as saved (the 2024 shape, or the 2014 page shape). Returns a new sheet,
 * or null when the fix has nothing to act on.
 *  - { kind: 'hp', hp, formula }: hit points and their dice
 *  - { kind: 'damage', loc: { section, entry } }: the row's printed averages set to their dice
 */
export function applySheetFix(sheet, fix) {
  if (!sheet || !fix) return null;
  const s = JSON.parse(JSON.stringify(sheet));
  if (fix.kind === 'hp') {
    if (s.sections) { s.hp = fix.hp; s.hp_formula = fix.formula; } else s.hit_points = formatHpLine(fix);
    return s;
  }
  if (fix.kind === 'damage' && fix.loc) {
    if (s.sections) {
      const e = (s.sections[fix.loc.section] ?? []).find((x) => x.name === fix.loc.entry);
      if (!e) return null;
      e.text = fixDamageAverages(e.text);
      return s;
    }
    for (const [group, key] of GROUPS_2014) {
      const e = (s[key] ?? []).find((x) => { const at = placeOf2014(group, x); return at.section === fix.loc.section && at.entry === fix.loc.entry; });
      if (e) { e.description = fixDamageAverages(e.description); return s; }
    }
  }
  return null;
}
