/**
 * PICK IT, DON'T TYPE IT (Kenji, 14 December, "as drawn": the board "Sheet editor: pick saving throws, skills, senses
 * and speeds" on the mockups canvas). The skills, senses and speed lines read into items the editor shows as chips,
 * and written back. Where print's rules fix a number (a skill: its modifier plus the proficiency bonus, once or twice,
 * on 423 of print's 426) the GM picks the thing and the number is worked out; where it is free (a sense's range, a
 * speed) the GM picks the thing and steps the number. Any number can still be typed.
 *
 * Every name here comes from a closed list of the rules (the 18 skills, the four special senses, the four speed modes);
 * nothing is guessed about what free text means. A part a chip cannot hold is kept as text, shown and editable, never
 * dropped; an item the GM did not touch is written back exactly as it was read.
 */
import { SKILL_ABILITY } from './generate.mjs';

const signed = (n) => (n < 0 ? `-${-n}` : `+${n}`);
const modOf = (score) => Math.floor((Number(score) - 10) / 2);
const cap = (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
/** a line's parts, split at commas (and semicolons when asked) outside brackets */
function partsOf(line, seps = ',') {
  const out = []; let cur = ''; let depth = 0;
  for (const ch of String(line ?? '')) {
    if (ch === '(') depth += 1;
    if (ch === ')') depth = Math.max(0, depth - 1);
    if (depth === 0 && seps.includes(ch)) { out.push(cur); cur = ''; continue; }
    cur += ch;
  }
  out.push(cur);
  return out.map((p) => p.trim()).filter(Boolean);
}
const isEmpty = (line) => !String(line ?? '').trim() || String(line).trim() === 'None';

// ---------------------------------------------------------------- skills

export const SKILL_NAMES = Object.keys(SKILL_ABILITY);
const SKILL_BY_LOWER = Object.fromEntries(SKILL_NAMES.map((n) => [n.toLowerCase(), n]));
const SKILL_ITEM = /^([A-Za-z][A-Za-z' ]*?)\s*([+-])\s*(\d+)$/;

/** a skills line as items: { name, value, ability, src } for a skill of the table, { text, src } for anything else */
export function readSkills(line) {
  if (isEmpty(line)) return [];
  return partsOf(line).map((src) => {
    const m = SKILL_ITEM.exec(src);
    const name = m && SKILL_BY_LOWER[m[1].trim().toLowerCase()];
    return name ? { name, value: (m[2] === '-' ? -1 : 1) * Number(m[3]), ability: SKILL_ABILITY[name], src } : { text: src, src };
  });
}
export const writeSkills = (items) => items.map((i) => (i.src ?? (i.name ? `${i.name} ${signed(i.value)}` : i.text))).join(', ');

/** how a skill stands: 1 proficient, 2 expertise, or null when its number is neither (kept, and marked) */
export function skillLevel(item, scores, pb) {
  if (!item?.name) return null;
  const mod = modOf(scores?.[item.ability] ?? 10);
  return item.value === mod + pb ? 1 : item.value === mod + 2 * pb ? 2 : null;
}
/** the numbers a skill could have by the rules: proficient and expertise */
export const skillRuleValues = (name, scores, pb) => {
  const mod = modOf(scores?.[SKILL_ABILITY[name]] ?? 10);
  return [mod + pb, mod + 2 * pb];
};

/** the skills not on the line whose name (or a word of it) starts with what was typed, each with the bonus it would get */
export function skillOptions(line, typed, scores, pb) {
  const q = String(typed ?? '').trim().toLowerCase();
  if (!q) return [];
  const have = new Set(readSkills(line).filter((i) => i.name).map((i) => i.name));
  // a name that starts with what was typed first, then one with a later word that does; each alphabetical
  const rank = (n) => (n.toLowerCase().startsWith(q) ? 0 : 1);
  return SKILL_NAMES.filter((n) => !have.has(n) && n.toLowerCase().split(' ').some((w) => w.startsWith(q)))
    .sort((a, b) => rank(a) - rank(b) || a.localeCompare(b))
    .map((name) => ({ name, ability: SKILL_ABILITY[name], value: skillRuleValues(name, scores, pb)[0] }));
}
/** a skill added, proficient, in print's alphabetical place among the skills */
export function addSkill(line, name, scores, pb) {
  const items = readSkills(line);
  if (!SKILL_ABILITY[name] || items.some((i) => i.name === name)) return line;
  const item = { name, value: skillRuleValues(name, scores, pb)[0], ability: SKILL_ABILITY[name] };
  const at = items.findIndex((i) => i.name && i.name.localeCompare(name) > 0);
  items.splice(at < 0 ? items.length : at, 0, item);
  return writeSkills(items);
}
/** a skill switched between proficient and expertise (from any other number, to expertise) */
export function toggleExpertise(line, name, scores, pb) {
  const items = readSkills(line);
  const i = items.findIndex((x) => x.name === name);
  if (i < 0) return line;
  const [prof, exp] = skillRuleValues(name, scores, pb);
  items[i] = { ...items[i], value: skillLevel(items[i], scores, pb) === 2 ? prof : exp, src: undefined };
  return writeSkills(items);
}
export function setSkillValue(line, name, value) {
  const items = readSkills(line);
  const i = items.findIndex((x) => x.name === name);
  const v = Math.round(Number(value));
  if (i < 0 || !Number.isFinite(v)) return line;
  items[i] = { ...items[i], value: v, src: undefined };
  return writeSkills(items);
}
/** one item taken off the line (a skill by name, or a kept part by its position) */
export const removeSkillAt = (line, index) => writeSkills(readSkills(line).filter((_, j) => j !== index));

// ---------------------------------------------------------------- senses

export const SENSES = ['blindsight', 'darkvision', 'tremorsense', 'truesight'];
/** a new sense's range: print's commonest for it (srd52-monsters.json, 14 December) */
export const SENSE_DEFAULT = { blindsight: 60, darkvision: 60, tremorsense: 60, truesight: 120 };
/** the ranges the − and + step through (print's ranges); a typed range is kept as typed */
export const SENSE_STEPS = [10, 30, 60, 90, 120, 150];
const SENSE_ITEM = /^(blindsight|darkvision|tremorsense|truesight)\s+(\d+)\s*ft\.?\s*(.*)$/i;
const PASSIVE = /^(passive perception)\s+(\d+)$/i;

/**
 * A senses line: { items: [{ sense, word, range, note, src } | { text, src }], passive: { label, value } | null, sep }.
 * `word` is the sense as written ("darkvision" or "Darkvision"); `sep` is what stood before Passive Perception.
 */
export function readSenses(line) {
  const text = isEmpty(line) ? '' : String(line);
  const passiveAt = text.search(/passive perception/i);
  let sep = null;
  if (passiveAt > 0) sep = /;\s*$/.test(text.slice(0, passiveAt)) ? '; ' : ', ';
  const items = []; let passive = null;
  for (const src of partsOf(text, ',;')) {
    const p = PASSIVE.exec(src);
    if (p) { passive = { label: p[1], value: Number(p[2]) }; continue; }
    const m = SENSE_ITEM.exec(src);
    items.push(m ? { sense: m[1].toLowerCase(), word: m[1], range: Number(m[2]), note: m[3], src } : { text: src, src });
  }
  return { items, passive, sep };
}
const senseText = (i) => i.src ?? (i.sense ? `${i.word} ${i.range} ft.${i.note ? ` ${i.note}` : ''}` : i.text);
/** written back: the senses, then Passive Perception after the separator it had ("; " in 2024, ", " in 2014 when new) */
export function writeSenses({ items, passive, sep }, edition) {
  const head = items.map(senseText).join(', ');
  if (!passive) return head;
  const tail = `${passive.label} ${passive.value}`;
  return head ? `${head}${sep ?? (edition === '2014' ? ', ' : '; ')}${tail}` : tail;
}
/** a new sense is written in the case the line's senses already use; lower case on a line with none (our data's way) */
const wordFor = (sense, items) => {
  const first = items.find((i) => i.sense);
  return first && first.word[0] === first.word[0].toUpperCase() ? cap(sense) : sense;
};
/** the senses not on the line that start with what was typed; "da 120" sets the range in one go */
export function senseOptions(line, typed) {
  const m = /^\s*([a-z]+)\s*(\d+)?\s*(?:ft\.?)?\s*$/i.exec(String(typed ?? ''));
  if (!m) return [];
  const have = new Set(readSenses(line).items.filter((i) => i.sense).map((i) => i.sense));
  return SENSES.filter((s) => !have.has(s) && s.startsWith(m[1].toLowerCase()))
    .map((sense) => ({ name: sense, range: m[2] ? Number(m[2]) : SENSE_DEFAULT[sense] }));
}
export function addSense(line, sense, range, edition) {
  const r = readSenses(line);
  if (!SENSES.includes(sense) || r.items.some((i) => i.sense === sense)) return line;
  r.items.push({ sense, word: wordFor(sense, r.items), range: Math.max(5, Math.round(Number(range) || SENSE_DEFAULT[sense])), note: '' });
  return writeSenses(r, edition);
}
export function setSenseRange(line, index, range, edition) {
  const r = readSenses(line);
  const v = Math.round(Number(range));
  if (!r.items[index]?.sense || !Number.isFinite(v) || v < 0) return line;
  r.items[index] = { ...r.items[index], range: v, src: undefined };
  return writeSenses(r, edition);
}
export const removeSenseAt = (line, index, edition) => {
  const r = readSenses(line);
  return writeSenses({ ...r, items: r.items.filter((_, j) => j !== index) }, edition);
};
/** a range one of print's steps up or down from where it is (a typed range off the steps goes to the next step) */
export function stepRange(range, dir, steps = SENSE_STEPS) {
  const v = Number(range) || 0;
  if (dir > 0) return steps.find((s) => s > v) ?? v + 30;
  return [...steps].reverse().find((s) => s < v) ?? Math.max(0, v - 30);
}
/** Passive Perception, as the sheet holds it; with none, print's rule: 10 plus Perception, or the Wisdom modifier */
export function passiveOf(senses, skills, wis) {
  const p = readSenses(senses).passive;
  if (p) return p.value;
  const per = readSkills(skills).find((i) => i.name === 'Perception');
  return 10 + (per ? per.value : modOf(wis ?? 10));
}

// ---------------------------------------------------------------- speed

export const MODES = ['burrow', 'climb', 'fly', 'swim'];
/** a new speed's number: print's commonest for the mode (srd52-monsters.json, 14 December) */
export const MODE_DEFAULT = { burrow: 30, climb: 30, fly: 80, swim: 40 };
export const SPEED_STEP = 10;
const WALK = /^(\d+)\s*ft\.?\s*(.*)$/i;
const MODE = /^(burrow|climb|fly|swim)\s+(\d+)\s*ft\.?\s*(.*)$/i;
const HOVER = /\s*\(hover\)/i;

/** a speed line as items: { mode: 'walk' | 'fly' …, word, value, hover, note, src } or { text, src } */
export function readSpeed(line) {
  return partsOf(isEmpty(line) ? '' : line).map((src) => {
    const w = WALK.exec(src);
    if (w) return { mode: 'walk', value: Number(w[1]), hover: false, note: w[2], src };
    const m = MODE.exec(src);
    if (m) return { mode: m[1].toLowerCase(), word: m[1], value: Number(m[2]), hover: HOVER.test(m[3]), note: m[3].replace(HOVER, '').trim(), src };
    return { text: src, src };
  });
}
const speedText = (i) => {
  if (i.src) return i.src;
  if (i.text != null) return i.text;
  const tail = `${i.hover ? ' (hover)' : ''}${i.note ? ` ${i.note}` : ''}`;
  return i.mode === 'walk' ? `${i.value} ft.${tail}` : `${i.word} ${i.value} ft.${tail}`;
};
export const writeSpeed = (items) => items.map(speedText).join(', ');
/** the line with its walking speed first: a line without one gets "30 ft." in front (the board: Walk is always there) */
export function withWalk(line) {
  const items = readSpeed(line);
  return items[0]?.mode === 'walk' ? line : writeSpeed([{ mode: 'walk', value: 30, hover: false, note: '' }, ...items]);
}
/** a new mode is written in the case the line's modes already use; else 2024 capitalised, 2014 lower case (print's ways) */
const modeWordFor = (mode, items, edition) => {
  const first = items.find((i) => i.word);
  if (first) return first.word[0] === first.word[0].toUpperCase() ? cap(mode) : mode;
  return edition === '2014' ? mode : cap(mode);
};
export function speedOptions(line, typed) {
  const m = /^\s*([a-z]+)\s*(\d+)?\s*(?:ft\.?)?\s*$/i.exec(String(typed ?? ''));
  if (!m) return [];
  const have = new Set(readSpeed(line).map((i) => i.mode).filter(Boolean));
  return MODES.filter((s) => !have.has(s) && s.startsWith(m[1].toLowerCase()))
    .map((mode) => ({ name: mode, value: m[2] ? Number(m[2]) : MODE_DEFAULT[mode] }));
}
/** a mode added after the walking speed, among the modes in alphabetical order (print 2024's order) */
export function addMode(line, mode, value, edition) {
  const items = readSpeed(withWalk(line));
  if (!MODES.includes(mode) || items.some((i) => i.mode === mode)) return line;
  const item = { mode, word: modeWordFor(mode, items, edition), value: Math.max(0, Math.round(Number(value) || MODE_DEFAULT[mode])), hover: false, note: '' };
  const at = items.findIndex((i, j) => j > 0 && i.mode && i.mode !== 'walk' && i.mode.localeCompare(mode) > 0);
  items.splice(at < 0 ? items.length : at, 0, item);
  return writeSpeed(items);
}
export function setSpeedValue(line, index, value) {
  const items = readSpeed(line);
  const v = Math.round(Number(value));
  if (!items[index]?.mode || !Number.isFinite(v) || v < 0) return line;
  items[index] = { ...items[index], value: v, src: undefined };
  return writeSpeed(items);
}
export function toggleHover(line, index) {
  const items = readSpeed(line);
  if (items[index]?.mode !== 'fly') return line;
  items[index] = { ...items[index], hover: !items[index].hover, src: undefined };
  return writeSpeed(items);
}
export const removeSpeedAt = (line, index) => writeSpeed(readSpeed(line).filter((_, j) => j !== index || j === 0));
/** a speed one step (10 ft.) up or down */
export const stepSpeed = (value, dir) => Math.max(0, (Number(value) || 0) + dir * SPEED_STEP);

// ---------------------------------------------------------------- text no list has (the picks fix order, item 1)

/**
 * WHAT THE GM TYPED, ADDED AS WRITTEN, when it is nothing the list offers: "Thieves' Tools +5", "Devil's Sight
 * 120 ft.", "40 ft. (wolf form only)". The line is read again with it, so a part typed in a chip's shape becomes that
 * chip ("Arcana +5" the Arcana chip, "40 ft. (wolf form only)" a second walking speed with its note) and anything else
 * is kept as text. Nothing is guessed about what it means. Skills and speed take it at the end, senses before Passive
 * Perception; a part already on the line (the same skill, sense or mode, or the same text) is not added twice.
 */
export function addText(line, kind, typed, edition) {
  const text = String(typed ?? '').trim();
  if (!text) return line;
  const same = (a, b) => String(a).trim().toLowerCase() === String(b).trim().toLowerCase();
  if (kind === 'senses') {
    const r = readSenses(line);
    const fresh = readSenses(text).items.filter((n) => !r.items.some((o) => (n.sense ? o.sense === n.sense : same(o.src ?? o.text, n.text))));
    if (!fresh.length) return line;
    return writeSenses({ ...r, items: [...r.items, ...fresh.map((n) => ({ ...n, src: n.src.trim() }))] }, edition);
  }
  if (kind === 'skills') {
    const items = readSkills(line);
    const fresh = readSkills(text).filter((n) => !items.some((o) => (n.name ? o.name === n.name : same(o.src ?? o.text, n.text))));
    return fresh.length ? writeSkills([...items, ...fresh]) : line;
  }
  const items = readSpeed(line);
  const fresh = readSpeed(text).filter((n) => !items.some((o) => (n.mode && n.mode !== 'walk' ? o.mode === n.mode : same(o.src ?? o.text, n.src))));
  return fresh.length ? writeSpeed([...items, ...fresh]) : line;
}
