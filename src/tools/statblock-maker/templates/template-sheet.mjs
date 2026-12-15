/**
 * A CREATURE TEMPLATE AS A SAVED SHEET (the maker, M3, Part 1; plans/HANDOFF-maker-creature-templates-order-2026-12-13.md,
 * sections 3.1 to 3.4). The maker's third start: a GM picks one of the 24 lines of `LINES` (reskin/route.mjs) at a CR
 * and gets a 2024 sheet with no model call. The engine's own picker and scaler build the numbers (`pickDonor`,
 * `scaleDonor`); the generator itself is never used, since it refuses placeholder names on purpose, and nothing here
 * imports `reskin/generate.mjs`.
 *
 * What the sheet carries that a generated one does not:
 *  - BLANKS: the six things the generator would fill from a concept, left in the row's text as bracket labels the GM
 *    fills from pickers ("[damage type]"). What the text box shows is what is stored, and an unfilled blank exports as
 *    readable words. The six labels are a closed list we wrote, not a reading of what a GM meant.
 *  - `origin`: which line and template it came from, the CR it was authored at and scaled to, the per-hit damage the
 *    attack form starts from, and whether the signature slot and the "About this template" note are still open.
 *
 * Everything else is rebuilt from `origin` when needed (the sheet as it arrived: the same line and CR give the same
 * sheet, byte for byte), so nothing about the template is stored twice.
 */
import { pickDonor, scaleDonor } from '@/tools/statblock-generator/reskin/scale.mjs';
import { LINES } from '@/tools/statblock-generator/reskin/route.mjs';
import { hpFormulaFor } from '@/tools/statblock-generator/format-2024/dice.mjs';
import { DAMAGE_TYPES, ensureRowIds, rowContext, spellcastingLead } from '@/tools/statblock-generator/format-2024/row-fields.mjs';
import { modOf } from '@/tools/statblock-generator/format-2024/row-numbers.mjs';
import { crLine2024 } from '@/tools/statblock-generator/format-2024/cr-line.mjs';
import challengeRatings from '@/data/challengeRatings.json';
import { LINE_COPY, FAMILY_NAMES } from './template-copy.mjs';

/**
 * THE NAME A TEMPLATE'S SHEET ARRIVES WITH (agreed by Kenji, 13 December; plans/HANDOFF-maker-audit-fixes-order-2026-12-13.md,
 * item 3): "Unnamed " and the card's name ("Unnamed Grappler"); a family's own plain line takes the family's name
 * ("Unnamed Brute"). Every other tool lists a monster by its name, and links between tools are keyed on it, so a sheet
 * is never saved nameless. 24 lines, 24 names.
 */
export function workingNameOf(lineId) {
  const line = LINES.find((l) => l.id === lineId);
  if (!line) throw new Error(`no creature template line "${lineId}"`);
  return `Unnamed ${line.id === line.family ? FAMILY_NAMES[line.family] : LINE_COPY[line.id].name}`;
}

/** the engine's token → the label stored on the sheet; one kind per token */
export const BLANK_KINDS = [
  { kind: 'damage_type', token: '{damage_type}', label: '[damage type]' },
  { kind: 'damage_type_2', token: '{damage_type_2}', label: '[second damage type]' },
  { kind: 'condition', token: '{condition_minor}', label: '[condition]' },
  { kind: 'projectile', token: '{projectile}', label: '[thrown object]' },
  { kind: 'spell_at_will', token: '{spell_at_will}', label: '[at-will spells]' },
  { kind: 'spell_daily', token: '{spell_daily}', label: '[daily spells]' },
];
const KIND = Object.fromEntries(BLANK_KINDS.map((b) => [b.kind, b]));
export const labelOf = (kind) => KIND[kind]?.label ?? null;

/**
 * The four conditions a template's condition blank offers: the generator's `CONDITION_MENUS.condition_minor`, authored
 * here so the maker never loads the generator. A unit test holds the two lists equal.
 */
export const CONDITION_CHOICES = ['Prone', 'Poisoned', 'Deafened', 'Frightened'];
export { DAMAGE_TYPES };
/** the second damage picker's first choice: the row swaps to its one-type version */
export const NO_SECOND_TYPE = 'none';

/** the engine's row keys that stay with the engine: never written onto a saved row */
const SAVED_ROW_KEYS = ['name', 'text', 'gate'];
const SPELL_ABILITY_ORDER = ['INT', 'WIS', 'CHA'];
const ABILITY_BY_WORD = { intelligence: 'INT', wisdom: 'WIS', charisma: 'CHA' };
const CREATURE = 'the creature';

const lineOf = (lineId) => {
  const line = LINES.find((l) => l.id === lineId);
  if (!line) throw new Error(`no creature template line "${lineId}"`);
  return line;
};
const clone = (x) => JSON.parse(JSON.stringify(x));
const avgOfFormula = (f) => {
  const m = /^(\d+)d(\d+)(?: ([+-]) (\d+))?$/.exec(String(f).trim());
  return m ? Math.floor(Number(m[1]) * ((Number(m[2]) + 1) / 2)) + (m[3] === '-' ? -1 : 1) * Number(m[4] ?? 0) : null;
};
const labelled = (text) => BLANK_KINDS.reduce((t, b) => t.split(b.token).join(b.label), String(text ?? ''));

/** the spellcasting ability a template's block is written on: the highest of INT, WIS, CHA (ties to the template's own) */
function spellAbilityOf(stats, text) {
  const own = ABILITY_BY_WORD[(/using (Intelligence|Wisdom|Charisma) as the spellcasting ability/.exec(text)?.[1] ?? '').toLowerCase()];
  const order = own ? [own, ...SPELL_ABILITY_ORDER.filter((a) => a !== own)] : SPELL_ABILITY_ORDER;
  return order.reduce((best, a) => (Number(stats[a] ?? 10) > Number(stats[best] ?? 10) ? a : best), order[0]);
}

/**
 * A template's Spellcasting row, in the page's own form (section 3.4): the lead the editor's spell form writes, on the
 * highest mental score, then the two lists as blanks. Its DC and spell attack bonus are that ability's, so the sheet
 * has no spell DC finding and the spell form can take the row once its lists are chosen.
 */
function spellcastingText(sheet, text) {
  const ability = spellAbilityOf(sheet.stats, text);
  const lead = spellcastingLead({ kind: 'spellcasting', ability }, rowContext(sheet, { edition: '2024', inline: CREATURE }));
  return `${lead}\n\n- **At Will:** ${labelOf('spell_at_will')}\n- **1/Day Each:** ${labelOf('spell_daily')}`;
}

/** the template behind a line at a CR, scaled; with no other option the generator would pass */
function scaledTemplate(lineId, cr) {
  const line = lineOf(lineId);
  const donor = pickDonor(cr, line.style ?? null, line.family);
  return { line, donor, scaled: scaleDonor(donor, cr, {}) };
}

/**
 * The saved 2024 sheet for a line at a CR, with no model call.
 * @param lineId an id of `LINES` ("brute-grappler")
 * @param cr a whole CR from 1 to 30
 */
export function sheetFromTemplate(lineId, cr) {
  if (!Number.isInteger(cr) || cr < 1 || cr > 30) throw new Error(`a creature template is built at a CR from 1 to 30, not ${cr}`);
  const { line, donor, scaled } = scaledTemplate(lineId, cr);
  const mods = Object.fromEntries(Object.entries(scaled.stats).map(([k, v]) => [k, modOf(v)]));
  const size = 'Medium';
  // hit points pinned to the hit dice, as the generator does: a sheet must arrive with no arithmetic finding
  const hpFormula = hpFormulaFor(scaled.hp, size, mods.CON);
  const xp = challengeRatings[String(cr)]?.XP ?? 0;
  const perception = /Perception \+(\d+)/.exec(String(scaled.skills ?? ''));
  const sections = {};
  for (const [sec, rows] of Object.entries(scaled.sections ?? {})) {
    const kept = (rows ?? []).filter((r) => !r.wildcard_slot)
      .map((r) => Object.fromEntries(SAVED_ROW_KEYS.filter((k) => r[k] != null).map((k) => [k, k === 'text' ? labelled(r[k]) : r[k]])));
    if (kept.length) sections[sec] = kept;
  }
  const sheet = {
    name: workingNameOf(lineId),
    format: '2024',
    cr,
    cr_str: String(cr),
    xp,
    challenge_rating: crLine2024({ cr_str: String(cr), xp, pb: scaled.pb }),
    size,
    type: '',
    alignment: 'Unaligned',
    ac: scaled.ac,
    hp: avgOfFormula(hpFormula),
    hp_formula: hpFormula,
    pb: scaled.pb,
    speed: scaled.speed,
    stats: { ...scaled.stats },
    saves: Object.fromEntries(Object.entries(mods).map(([k, v]) => [k, (scaled.saves ?? []).includes(k) ? v + scaled.pb : v])),
    ...(scaled.skills ? { skills: scaled.skills } : {}),
    senses: `Passive Perception ${10 + (perception ? Number(perception[1]) : mods.WIS)}`,
    languages: 'None',
    initiative_bonus: mods.DEX,
    initiative_score: 10 + mods.DEX,
    sections,
    origin: { kind: 'template', line: line.id, template: donor.id, authored_cr: donor.cr, scaled_cr: cr, per_hit: scaled.per_hit ?? null, slot: 'open', note: 'open' },
  };
  for (const rows of Object.values(sections)) {
    for (const r of rows) if (/^Spellcasting\b/.test(r.name) && r.text.includes(labelOf('spell_at_will'))) r.text = spellcastingText(sheet, r.text);
  }
  return ensureRowIds(sheet);
}

/** true for a sheet the maker built from a creature template */
export const isTemplateSheet = (sheet) => sheet?.origin?.kind === 'template';

const arrivals = new Map();
/** the sheet as it arrived (rebuilt from its origin; null when the sheet is not a template's) */
export function arrivalOf(sheet) {
  if (!isTemplateSheet(sheet)) return null;
  const key = `${sheet.origin.line}@${sheet.origin.scaled_cr}`;
  if (!arrivals.has(key)) {
    try { arrivals.set(key, sheetFromTemplate(sheet.origin.line, sheet.origin.scaled_cr)); } catch { arrivals.set(key, null); }
  }
  return arrivals.get(key);
}
const rowsWithSection = (sheet) => Object.entries(sheet?.sections ?? {}).flatMap(([section, rows]) => (rows ?? []).map((row) => ({ section, row })));
const rowById = (sheet, id) => rowsWithSection(sheet).find(({ row }) => row.id === id) ?? null;

/**
 * the sheet's name is still the one it arrived with: the working name, or that name with the number the page added for
 * a second sheet in the same folder ("Unnamed Grappler 2"): the "placeholder name" tag beside the name box
 */
export function isPlaceholderSheetName(sheet) {
  const was = arrivalOf(sheet)?.name;
  const now = String(sheet?.name ?? '').trim();
  if (!was) return false;
  return now === was || (now.startsWith(`${was} `) && /^\d+$/.test(now.slice(was.length + 1)));
}

/** a row's name is still the template's: the "placeholder name" tag */
export function isPlaceholderName(sheet, rowId) {
  const was = rowById(arrivalOf(sheet), rowId)?.row;
  const now = rowById(sheet, rowId)?.row;
  return !!(was && now && String(now.name).trim() === String(was.name).trim());
}

// ---------------------------------------------------------------- the one-type twin of a second damage type
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const choice = (values) => values.map(esc).join('|');
/** what may stand where each label stood in the arrival text, captured by kind */
const FILLS = {
  damage_type: choice(DAMAGE_TYPES),
  damage_type_2: choice(DAMAGE_TYPES),
  condition: choice(CONDITION_CHOICES),
  projectile: '[^\\n]+?',
  spell_at_will: '[^\\n]+?',
  spell_daily: '[^\\n]+?',
};
/** the arrival text as a pattern: each label is itself or a fill of its kind; returns the kinds in capture order */
function arrivalPattern(text) {
  const kinds = [];
  let src = '';
  let rest = text;
  for (;;) {
    let at = -1; let hit = null;
    for (const b of BLANK_KINDS) { const i = rest.indexOf(b.label); if (i !== -1 && (at === -1 || i < at)) { at = i; hit = b; } }
    if (!hit) { src += esc(rest); break; }
    src += `${esc(rest.slice(0, at))}(${esc(hit.label)}|${FILLS[hit.kind]})`;
    kinds.push(hit.kind);
    rest = rest.slice(at + hit.label.length);
  }
  return { re: new RegExp(`^${src}$`), kinds };
}

/**
 * The one-type version of a row with a second damage type: the template's twin sentence (one damage type, bigger dice,
 * the same total), with the blanks the GM has already filled carried over. Null when the row has no twin, or when its
 * sentence is no longer its arrival sentence with only blanks filled (the GM has edited it, and a swap would lose
 * their words).
 */
export function oneTypeTextOf(sheet, rowId) {
  const arrival = arrivalOf(sheet);
  const at = rowById(arrival, rowId);
  const now = rowById(sheet, rowId);
  if (!at || !now || !at.row.text.includes(labelOf('damage_type_2'))) return null;
  const { scaled } = scaledTemplate(sheet.origin.line, sheet.origin.scaled_cr);
  const rows = scaled.sections?.[at.section]?.filter((r) => !r.wildcard_slot) ?? [];
  const index = arrival.sections[at.section].indexOf(at.row);
  const twin = rows[index]?.text_noRider;
  if (!twin) return null;
  const { re, kinds } = arrivalPattern(at.row.text);
  const m = re.exec(String(now.row.text));
  if (!m) return null;
  const filled = {};
  kinds.forEach((k, i) => { if (m[i + 1] !== labelOf(k) && filled[k] == null) filled[k] = m[i + 1]; });
  let text = labelled(twin);
  for (const [k, v] of Object.entries(filled)) if (k !== 'damage_type_2') text = text.split(labelOf(k)).join(v);
  return text;
}

// ---------------------------------------------------------------- the blanks
const countIn = (text, label) => String(text ?? '').split(label).length - 1;

/**
 * The blanks still on a sheet, by kind, in `BLANK_KINDS` order: `{ kind, label, left, places: [{ section, rowId, count }],
 * filled }`. `filled` is how many of the kind's arrival places are filled, known only while every row that held one on
 * arrival is still on the sheet; else null.
 */
export function blanksOf(sheet) {
  const arrival = arrivalOf(sheet);
  const rows = rowsWithSection(sheet);
  const out = [];
  for (const b of BLANK_KINDS) {
    const places = rows.map(({ section, row }) => ({ section, rowId: row.id, count: countIn(row.text, b.label) })).filter((p) => p.count > 0);
    const left = places.reduce((n, p) => n + p.count, 0);
    let filled = null;
    if (arrival) {
      const was = rowsWithSection(arrival).filter(({ row }) => countIn(row.text, b.label) > 0);
      if (was.length && was.every(({ row }) => rowById(sheet, row.id))) filled = Math.max(0, was.reduce((n, { row }) => n + countIn(row.text, b.label), 0) - left);
      if (!was.length && !left) continue;
    } else if (!left) continue;
    if (!left && !filled) continue;
    out.push({ kind: b.kind, label: b.label, left, places, filled });
  }
  return out;
}
/** how many blanks are left on a sheet, all kinds */
export const blanksLeft = (sheet) => blanksOf(sheet).reduce((n, b) => n + b.left, 0);

/** the values a blank of a kind accepts (the spell lists are chosen through the spell form, not here) */
export function valuesFor(kind) {
  if (kind === 'damage_type') return [...DAMAGE_TYPES];
  if (kind === 'damage_type_2') return [NO_SECOND_TYPE, ...DAMAGE_TYPES];
  if (kind === 'condition') return [...CONDITION_CHOICES];
  return null;
}

/**
 * Fill a blank: a new sheet with the kind's label replaced in one row (`rowId`), or in every row when none is given
 * ("Use for every blank"). For the second damage type, `NO_SECOND_TYPE` swaps each such row to its one-type version
 * (a row with no version to swap to is left as it is). A value the kind does not accept throws.
 */
export function fillBlank(sheet, { kind, value, rowId = null }) {
  const label = labelOf(kind);
  if (!label || kind === 'spell_at_will' || kind === 'spell_daily') throw new Error(`no picker fills a "${kind}" blank`);
  const v = typeof value === 'string' ? value.trim() : '';
  const allowed = valuesFor(kind);
  if (allowed ? !allowed.includes(v) : !v || /[[\]\n]/.test(v)) throw new Error(`"${value}" does not fill a ${label} blank`);
  const out = clone(sheet);
  for (const { row } of rowsWithSection(out)) {
    if (rowId && row.id !== rowId) continue;
    if (!row.text?.includes(label)) continue;
    if (kind === 'damage_type_2' && v === NO_SECOND_TYPE) {
      const twin = oneTypeTextOf(sheet, row.id);
      if (twin != null) row.text = twin;
    } else {
      row.text = row.text.split(label).join(v);
    }
  }
  return out;
}

/** whether "No second type" is offered on a row (it has a version to swap to) */
export const offersNoSecondType = (sheet, rowId) => oneTypeTextOf(sheet, rowId) != null;

/**
 * `fillBlank` on a sheet being edited: the same fill, written back into the sheet's own rows by id, so the editor's
 * working state on each row (its links, its flashes) is kept. Mutates and returns the sheet.
 */
export function fillBlankInPlace(sheet, opts) {
  const next = fillBlank(sheet, opts);
  const texts = new Map(rowsWithSection(next).map(({ row }) => [row.id, row.text]));
  for (const { row } of rowsWithSection(sheet)) if (texts.has(row.id) && texts.get(row.id) !== row.text) row.text = texts.get(row.id);
  return sheet;
}

/** the blank kinds in one row, in `BLANK_KINDS` order */
export const blankKindsIn = (row) => BLANK_KINDS.filter((b) => String(row?.text ?? '').includes(b.label)).map((b) => b.kind);

/** what the page calls each kind of blank */
export const BLANK_NAMES = {
  damage_type: 'Damage type', damage_type_2: 'Second damage type', condition: 'Condition',
  projectile: 'Thrown object', spell_at_will: 'At-will spells', spell_daily: 'Daily spells',
};
