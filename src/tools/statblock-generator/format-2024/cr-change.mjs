/**
 * A CR CHANGE WHILE EDITING (3 December, plans/HANDOFF-edit-mode-round-two-2026-12-03.md, Part C). The owner: "sometimes
 * we are lowering or increasing cr to see if the numbers match that different cr". A new CR moves what follows from
 * proficiency, and only that:
 *   - proficiency bonus (`pbFor`) and XP (`cr-to-xp.json`);
 *   - every attack bonus and save DC written in a form the readers already parse (`ATTACK_BONUS_RX`, `SAVE_DC_RXS`,
 *     and print's Spellcasting header: "spell save DC N", "+N to hit with spell attacks"), by the change in proficiency.
 *     A bonus a row carries beyond its ability (a +1 weapon) is kept, because the row moves by the change;
 *   - skills and (2014) saving throws that are built on proficiency: modifier + proficiency, or modifier + twice
 *     proficiency for a skill (expertise). One that fits neither stays as typed. The 2024 card derives its saves.
 * Never hit points, armor class, damage dice or ability scores: those are the GM's, and the check then judges them at
 * the new CR. A row the readers cannot place (an escape DC, a DC in prose) is left alone and not counted.
 *
 * ROUND TRIP: changing CR and changing it back returns the sheet exactly. Every number moves by the change in
 * proficiency times a whole multiple fixed for the edit session (`memo`): a skill is classified once, at the
 * proficiency it was typed against, and keeps that class while its line is the one this module wrote. The sheet's own
 * CR, XP and proficiency are remembered at the first change, so going back restores them as they were written (a
 * hand-edited 2014 sheet may carry a proficiency that disagrees with its CR; going back keeps it, it does not fix it).
 */
import CR_TO_XP from '@/data/cr-to-xp.json';
import { pbFor } from '../chassis/chassis.mjs';
import { ATTACK_BONUS_RX, SAVE_DC_RXS } from './lint.mjs';
import { SKILL_ABILITY } from './generate.mjs';
import { modOf } from './edit-help.mjs';

export const crValueOf = (key) => (String(key).includes('/') ? Number(key.split('/')[0]) / Number(key.split('/')[1]) : Number(key));
/** every CR in the XP table, lowest first (JavaScript lists "1".."30" before "1/8" in an object, so sort by value) */
export const CR_KEYS = Object.keys(CR_TO_XP).sort((a, b) => crValueOf(a) - crValueOf(b));
/** a CR as written ("1/2", 0.5, "9 (5,000 XP)") → its key in the XP table, or null */
export function crKeyOf(cr) {
  const head = String(cr ?? '').trim().split(/\s/)[0];
  if (CR_KEYS.includes(head)) return head;
  const v = Number(head);
  return Number.isFinite(v) ? CR_KEYS.find((k) => crValueOf(k) === v) ?? null : null;
}
export const pbAt = (key) => pbFor(crValueOf(key));
export const xpAt = (key) => CR_TO_XP[key];
const signedNum = (n) => (n < 0 ? `-${-n}` : `+${n}`);

// the attack bonus form, with a sign so a bonus moved below zero can be moved back (`ATTACK_BONUS_RX` reads "+N")
const ATTACK_SIGNED = new RegExp(`(${ATTACK_BONUS_RX.source.replace('\\+(\\d+)', ')([+-])(\\d+)')}`, 'g');
const SPELL_ATTACK = /([+-])(\d+)( to hit with spell attacks)/gi;
const SPELL_DC = /(spell save DC )(\d+)/gi;

/**
 * One row's text with its attack bonuses and save DCs moved by `delta`.
 * @returns { text, attacks, dcs } — how many of each moved (0 when delta is 0)
 */
export function moveRowText(text, delta) {
  const t = String(text ?? '');
  if (!delta) return { text: t, attacks: 0, dcs: 0 };
  // collect every number to move as a span on the ORIGINAL text, so two forms never move one number twice
  const spans = [];
  const add = (start, len, value, kind, signed) => { if (!spans.some((s) => s.start === start)) spans.push({ start, len, value, kind, signed }); };
  for (const m of t.matchAll(ATTACK_SIGNED)) add(m.index + m[1].length, m[2].length + m[3].length, (m[2] === '-' ? -1 : 1) * Number(m[3]), 'attack', true);
  for (const m of t.matchAll(SPELL_ATTACK)) add(m.index, m[1].length + m[2].length, (m[1] === '-' ? -1 : 1) * Number(m[2]), 'attack', true);
  for (const m of t.matchAll(SPELL_DC)) add(m.index + m[1].length, m[2].length, Number(m[2]), 'dc', false);
  for (const re of SAVE_DC_RXS) {
    for (const m of t.matchAll(new RegExp(re.source, re.flags.includes('g') ? re.flags : `${re.flags}g`))) {
      const at = m.index + m[0].indexOf(m[1], m[0].search(/DC/i)); // the number after "DC"
      add(at, m[1].length, Number(m[1]), 'dc', false);
    }
  }
  spans.sort((a, b) => b.start - a.start);
  let out = t;
  for (const s of spans) {
    const v = s.value + delta;
    out = out.slice(0, s.start) + (s.signed ? signedNum(v) : String(v)) + out.slice(s.start + s.len);
  }
  return { text: out, attacks: spans.filter((s) => s.kind === 'attack').length, dcs: spans.filter((s) => s.kind === 'dc').length };
}

const ABBR = { STR: 'STR', DEX: 'DEX', CON: 'CON', INT: 'INT', WIS: 'WIS', CHA: 'CHA', STRENGTH: 'STR', DEXTERITY: 'DEX', CONSTITUTION: 'CON', INTELLIGENCE: 'INT', WISDOM: 'WIS', CHARISMA: 'CHA' };
const SKILL_BY_LOWER = Object.fromEntries(Object.entries(SKILL_ABILITY).map(([k, v]) => [k.toLowerCase(), v]));
const ITEM = /([A-Za-z][A-Za-z ]*?)(\s*)([+-])(\s*)(\d+)/g;
/** the ability behind a list item's name: a skill (the closed table) or a saving throw (an ability's name) */
const abilityOf = (name, kind) => (kind === 'skills' ? SKILL_BY_LOWER[name.trim().toLowerCase()] : ABBR[name.trim().toUpperCase()]) ?? null;

/**
 * A "Name +N, Name +N" line (skills, or 2014 saving throws) moved by `delta`. Each item's multiple of proficiency is
 * fixed once (k: 1 proficient, 2 expertise, 0 neither) and kept in `memo` while the line is the one written here.
 */
function moveList(line, delta, { kind, scores, pb, memo }) {
  const text = String(line ?? '');
  if (!text.trim()) return { text, moved: 0 };
  if (!memo[kind] || memo[kind].text !== text) {
    const k = [];
    for (const m of text.matchAll(ITEM)) {
      const ab = abilityOf(m[1], kind); const v = (m[3] === '-' ? -1 : 1) * Number(m[5]);
      const mod = ab && scores[ab] != null ? modOf(scores[ab]) : null;
      k.push(mod == null ? 0 : v === mod + pb ? 1 : kind === 'skills' && v === mod + 2 * pb ? 2 : 0);
    }
    memo[kind] = { text, k };
  }
  let i = 0; let moved = 0;
  const out = text.replace(ITEM, (m0, name, sp1, sign, sp2, n) => {
    const k = memo[kind].k[i++] ?? 0;
    if (!k || !delta) return m0;
    moved += 1;
    const v = (sign === '-' ? -1 : 1) * Number(n) + k * delta;
    return `${name}${sp1}${v < 0 ? '-' : '+'}${sp2}${Math.abs(v)}`; // the GM's own spacing kept
  });
  memo[kind].text = out;
  return { text: out, moved };
}

/**
 * A skills line, or a 2014 saving throws line, after one ability's modifier moved by `delta`: every item that uses that
 * ability (the closed skill table, or the ability's own name) moves by it, keeping whatever it carried beyond the
 * modifier (proficiency once or twice, or the GM's own number) and the GM's spacing. Other items, and names the table
 * does not have, are left as written (plans/HANDOFF-maker-known-bugs-order-2026-12-14.md, item 2).
 */
export function moveAbilityList(line, kind, stat, delta) {
  if (line == null || !delta) return line;
  return String(line).replace(ITEM, (m0, name, sp1, sign, sp2, n) => {
    if (abilityOf(name, kind) !== stat) return m0;
    const v = (sign === '-' ? -1 : 1) * Number(n) + delta;
    return `${name}${sp1}${v < 0 ? '-' : '+'}${sp2}${Math.abs(v)}`;
  });
}

/** the Perception bonus a skills line gives, or the Wisdom modifier when it has no Perception (print's passive rule) */
export function perceptionOf(skills, wisMod) {
  for (const m of String(skills ?? '').matchAll(ITEM)) {
    if (m[1].trim().toLowerCase() === 'perception') return (m[3] === '-' ? -1 : 1) * Number(m[5]);
  }
  return wisMod;
}

const PASSIVE = /(passive perception\s+)(\d+)/i;
/**
 * A senses line with its Passive Perception moved from 10 + `from` to 10 + `to`, when it was 10 + `from` (print's rule,
 * 329 of 329). A number that was something else was set by the GM and is left alone.
 */
export function followPassive(senses, from, to) {
  if (senses == null || from === to) return senses;
  const m = PASSIVE.exec(String(senses));
  if (!m || Number(m[2]) !== 10 + from) return senses;
  return String(senses).replace(PASSIVE, (x, label) => `${label}${10 + to}`);
}

/**
 * THE 2024 SHEET at a new CR. `sheet` is the card's edit copy (sections of { name, text }); `memo` lives for the edit.
 * @returns { sheet, summary: { cr, pbFrom, pbTo, attacks, dcs, skills } } — a new object; the input is not changed
 */
export function changeCr2024(sheet, crKey, memo = {}) {
  const m = JSON.parse(JSON.stringify(sheet));
  const pbFrom = Number(m.pb) || pbAt(crKeyOf(m.cr_str ?? m.cr) ?? '1');
  memo.orig ??= { key: crKeyOf(m.cr_str ?? m.cr), pb: pbFrom, fields: { cr: m.cr, cr_str: m.cr_str, xp: m.xp, pb: m.pb } };
  const back = memo.orig.key === crKey;
  const pbTo = back ? memo.orig.pb : pbAt(crKey); const delta = pbTo - pbFrom;
  let attacks = 0; let dcs = 0;
  for (const es of Object.values(m.sections ?? {})) for (const e of es ?? []) {
    const r = moveRowText(e.text, delta); e.text = r.text; attacks += r.attacks; dcs += r.dcs;
  }
  const wis = modOf(m.stats?.WIS ?? 10);
  const percFrom = perceptionOf(m.skills, wis);
  const sk = moveList(m.skills, delta, { kind: 'skills', scores: m.stats ?? {}, pb: pbFrom, memo });
  if (m.skills != null) m.skills = sk.text;
  if (m.senses != null) m.senses = followPassive(m.senses, percFrom, perceptionOf(m.skills, wis));
  // proficient saves (the card derives them from its proficient set and `pb` as well; this keeps the pure sheet true)
  if (m.saves && delta) {
    const sig = JSON.stringify(m.saves);
    if (!memo.saves24 || memo.saves24.sig !== sig) memo.saves24 = { k: Object.fromEntries(Object.entries(m.saves).map(([ab, v]) => [ab, m.stats?.[ab] != null && v === modOf(m.stats[ab]) + pbFrom ? 1 : 0])) };
    for (const [ab, k] of Object.entries(memo.saves24.k)) if (k) m.saves[ab] += delta;
    memo.saves24.sig = JSON.stringify(m.saves);
  }
  m.cr = crValueOf(crKey); m.cr_str = crKey; m.xp = xpAt(crKey); m.pb = pbTo;
  if (back) for (const [f, v] of Object.entries(memo.orig.fields)) { if (v === undefined) delete m[f]; else m[f] = v; }
  return { sheet: m, summary: { cr: crKey, pbFrom, pbTo, attacks, dcs, skills: sk.moved } };
}

const scoresOf2014 = (attributes) => Object.fromEntries([...String(attributes ?? '').matchAll(/\b(STR|DEX|CON|INT|WIS|CHA)\s+(\d+)/g)].map((x) => [x[1], Number(x[2])]));
/** the 2014 dropdown's value for a CR: "9 (5,000 XP)" */
export const crOption2014 = (key) => `${key} (${xpAt(key).toLocaleString('en-US')} XP)`;

/**
 * THE 2014 SHEET at a new CR (the legacy page shape: abilities / actions / legendary_actions of { name, description },
 * `challenge_rating`, `proficiency_bonus` "+3", `saving_throws` and `skills` lines). `scores` are the card's live
 * ability scores ({ STR: 16, ... }) when the card holds them outside the sheet.
 */
export function changeCr2014(sheet, crKey, memo = {}, scores = null) {
  const m = JSON.parse(JSON.stringify(sheet));
  const pbFrom = Number(String(m.proficiency_bonus ?? '').replace(/[^\d-]/g, '')) || pbAt(crKeyOf(m.challenge_rating) ?? '1');
  memo.orig ??= { key: crKeyOf(m.challenge_rating), pb: pbFrom, fields: { challenge_rating: m.challenge_rating, proficiency_bonus: m.proficiency_bonus } };
  const back = memo.orig.key === crKey;
  const pbTo = back ? memo.orig.pb : pbAt(crKey); const delta = pbTo - pbFrom;
  const sc = scores ?? scoresOf2014(m.attributes);
  let attacks = 0; let dcs = 0;
  for (const group of ['abilities', 'actions', 'legendary_actions', 'reactions']) for (const e of m[group] ?? []) {
    const r = moveRowText(e.description, delta); e.description = r.text; attacks += r.attacks; dcs += r.dcs;
  }
  const sv = moveList(m.saving_throws, delta, { kind: 'saves', scores: sc, pb: pbFrom, memo });
  if (m.saving_throws != null) m.saving_throws = sv.text;
  const wis = modOf(sc.WIS ?? 10);
  const percFrom = perceptionOf(m.skills, wis);
  const sk = moveList(m.skills, delta, { kind: 'skills', scores: sc, pb: pbFrom, memo });
  if (m.skills != null) m.skills = sk.text;
  if (m.senses != null) m.senses = followPassive(m.senses, percFrom, perceptionOf(m.skills, wis));
  m.challenge_rating = crOption2014(crKey); m.proficiency_bonus = `+${pbTo}`;
  if (back) for (const [f, v] of Object.entries(memo.orig.fields)) { if (v === undefined) delete m[f]; else m[f] = v; }
  return { sheet: m, summary: { cr: crKey, pbFrom, pbTo, attacks, dcs, skills: sk.moved, saves: sv.moved } };
}
