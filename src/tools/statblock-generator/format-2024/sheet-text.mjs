/**
 * A STAT BLOCK AND ITS CHECK, AS TEXT (plans/HANDOFF-share-as-text-order-2026-12-28.md; Kenji, 28 December: "I don't see
 * the usefulness of a breakdown of a stat block that can't be referenced"). The Share menu's "Copy as text".
 *
 *   statblockText(sheet)            what the card shows, in the card's order and with its labels
 *   checkText(sheet, check)         the balance check in the page's own words
 *   shareText(sheet, check, url)    the two, then the maker's address
 *
 * Light marks only, so the text reads as written anywhere and shows as formatting on Reddit and Discord: a bold name and
 * bold section headings, `**Row.**` before each row's text, "- " before the five stats. No tables. A row's text goes in
 * as stored (it already carries light markdown in both editions, and no HTML). A line followed directly by another ends
 * with two spaces: Reddit's markdown box joins single line breaks into one paragraph, and two spaces keep the break.
 *
 * Reads each edition's sheet in its own shape, and only the fields a card shows: nothing a GM typed into the generator
 * (`generation`), no `other_edition`, `origin` or row ids. A field missing or of the wrong kind is left out, never
 * written as "undefined" or "[object Object]". Plain module: no Vue.
 */
import { labelsFor } from '@/components/statblock-labels.mjs';
import { SOURCES } from './expected-values.mjs';
import { legendaryPreamble2014 } from '@/components/legendary-owner.mjs';
import {
  checkLineText, playsLikeText, stripText, show, damageSum, damageLeftOutText, defenseLeavesOutText, factText, cr0Text, sourceText,
  SPELLS_NOT_COUNTED, unpricedSpellsTip,
} from '../components/balance-words.mjs';

const STATS = ['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA'];
const SECTIONS_2024 = ['Traits', 'Actions', 'Bonus Actions', 'Reactions', 'Legendary Actions'];
const signed = (n) => (n >= 0 ? `+${n}` : `${n}`);
const modOf = (score) => Math.floor((score - 10) / 2);
const isNum = (v) => typeof v === 'number' && Number.isFinite(v);
/** a field as the card would print it: a non-empty string, or a finite number; anything else is nothing */
const txt = (v) => (typeof v === 'string' ? v.trim() : isNum(v) ? String(v) : '');
const nameWithStop = (n) => { const s = txt(n); return /[.!?]$/.test(s) ? s : `${s}.`; };

/** lines that follow one another directly: each but the last ends with two spaces, so Reddit keeps the break */
const block = (lines) => lines.filter(Boolean).map((l, i, all) => (i < all.length - 1 ? `${l}  ` : l)).join('\n');
const paragraphs = (parts) => parts.filter(Boolean).join('\n\n');
/** a line break inside a row's text keeps its line on Reddit too: two spaces before it (the words are as stored) */
const keepBreaks = (t) => t.replace(/([^\n])[ \t]*\n(?=[^\n])/g, '$1  \n');
/** one row: its name in bold, then its text as stored */
const rowText = (row, textKey) => {
  const name = txt(row?.name); const text = typeof row?.[textKey] === 'string' ? keepBreaks(row[textKey].trim()) : '';
  if (!name && !text) return '';
  return name ? `**${nameWithStop(name)}**${text ? ` ${text}` : ''}` : text;
};
const rowsOf = (list) => (Array.isArray(list) ? list.filter((r) => r && typeof r === 'object') : []);

// ---------------------------------------------------------------- 2024 (Statblock2024.vue)
const DETAIL_2024 = ['skills', 'vulnerabilities', 'resistances', 'immunities', 'gear', 'senses', 'languages'];

function text2024(m) {
  const L = labelsFor(m.language);
  const stats = m.stats && typeof m.stats === 'object' ? m.stats : {};
  const saves = m.saves && typeof m.saves === 'object' ? m.saves : {};
  const subtype = txt(m.subtype) ? ` (${txt(m.subtype)})` : '';
  const subtitle = [`${txt(m.size)} ${txt(m.type)}${subtype}`.trim(), txt(m.alignment)].filter(Boolean).join(', ');

  const initBonus = isNum(m.initiative_bonus) ? m.initiative_bonus : isNum(stats.DEX) ? modOf(stats.DEX) : null;
  const initScore = isNum(m.initiative_score) ? m.initiative_score : initBonus != null ? 10 + initBonus : null;
  const ac = txt(m.ac) ? `${L.ac} ${txt(m.ac)}` : '';
  const init = initBonus != null ? `${L.initiative} ${signed(initBonus)} (${initScore})` : '';
  const hp = txt(m.hp) ? `${L.hp} ${txt(m.hp)}${txt(m.hp_formula) ? ` (${txt(m.hp_formula)})` : ''}` : '';
  const speed = txt(m.speed) ? `${L.speed} ${txt(m.speed)}` : '';

  const scores = STATS.filter((s) => isNum(stats[s])).map((s) => `${L.abilities[s] ?? s} ${stats[s]} (${signed(modOf(stats[s]))})`).join(' · ');
  // the card shows a save for every ability; the text names only those that differ from the modifier
  const savesLine = STATS.filter((s) => isNum(stats[s]) && isNum(saves[s]) && saves[s] !== modOf(stats[s]))
    .map((s) => `${L.abilities[s] ?? s} ${signed(saves[s])}`).join(', ');
  // Languages always shows; its empty form is "None" (as on the card)
  const details = DETAIL_2024.map((f) => (txt(m[f]) ? `${L[f]}: ${txt(m[f])}` : f === 'languages' ? `${L[f]}: ${L.none}` : ''));
  const cr = txt(m.cr_str) || txt(m.cr);
  const crLine = cr ? `${L.cr} ${cr}${isNum(m.xp) || isNum(m.pb) ? ` (${[isNum(m.xp) ? `${L.xp} ${m.xp.toLocaleString('en-US')}` : '', `${L.pb} ${signed(isNum(m.pb) ? m.pb : 2)}`].filter(Boolean).join('; ')})` : ''}` : '';

  const sections = m.sections && typeof m.sections === 'object' ? m.sections : {};
  const body = SECTIONS_2024.map((name) => {
    const rows = rowsOf(sections[name]).map((r) => rowText(r, 'text')).filter(Boolean);
    if (!rows.length) return '';
    const uses = name === 'Legendary Actions' && isNum(m.legendary_uses) ? `*${L.legendaryUses.replace('{n}', String(m.legendary_uses))}*` : '';
    return paragraphs([`**${L.sections[name] ?? name}**`, uses, ...rows]);
  });

  return paragraphs([
    block([txt(m.name) ? `**${txt(m.name)}**` : '', subtitle]),
    block([[ac, init].filter(Boolean).join(' · '), hp, speed]),
    block([scores, savesLine ? `Saves: ${savesLine}` : '', ...details, crLine]),
    ...body,
  ]);
}

// ---------------------------------------------------------------- 2014 (Statblock.vue)
const OPTIONAL_2014 = [['skills', 'Skills'], ['saving_throws', 'Saving Throws'], ['damage_vulnerabilities', 'Damage Vulnerabilities'],
  ['damage_resistances', 'Damage Resistances'], ['damage_immunities', 'Damage Immunities'], ['condition_immunities', 'Condition Immunities']];
const present2014 = (v) => !!txt(v) && txt(v) !== 'None';

/** the six scores as the card reads them, off the ability line ("STR 16 (+3), …"); the six numbers when there is none */
function scores2014(m) {
  const fromLine = txt(m.attributes).split(',').map((a) => a.trim()).filter(Boolean).map((a) => {
    const [stat, base] = a.split(' '); const n = /\d+/.exec(String(base ?? ''));
    return stat ? { stat, base: n ? parseInt(n[0], 10) : 10 } : null;
  }).filter(Boolean);
  const list = fromLine.length ? fromLine : STATS.filter((s) => isNum(m[s.toLowerCase()])).map((s) => ({ stat: s, base: m[s.toLowerCase()] }));
  return list.map(({ stat, base }) => `${stat} ${base} (${signed(modOf(base))})`).join(' · ');
}

function text2014(m) {
  const line = (label, v) => (txt(v) ? `${label}: ${txt(v)}` : '');
  const body = [
    paragraphs(rowsOf(m.abilities).map((r) => rowText(r, 'description'))), // the card gives the traits no heading
    ...[['actions', 'Actions'], ['bonus_actions', 'Bonus Actions'], ['reactions', 'Reactions']].map(([k, heading]) => {
      const rows = rowsOf(m[k]).map((r) => rowText(r, 'description')).filter(Boolean);
      return rows.length ? paragraphs([`**${heading}**`, ...rows]) : '';
    }),
    (() => {
      const rows = rowsOf(m.legendary_actions).map((r) => rowText(r, 'description')).filter(Boolean);
      return rows.length ? paragraphs(['**Legendary Actions**', legendaryPreamble2014(m), ...rows]) : '';
    })(),
  ];
  return paragraphs([
    block([txt(m.name) ? `**${txt(m.name)}**` : '', txt(m.type_and_alignment)]),
    block([line('Armor Class', m.armor_class), line('Hit Points', m.hit_points), line('Speed', m.speed)]),
    block([
      scores2014(m),
      ...OPTIONAL_2014.map(([f, label]) => (present2014(m[f]) ? `${label}: ${txt(m[f])}` : '')),
      line('Senses', m.senses), line('Languages', m.languages), line('Challenge', m.challenge_rating), line('Proficiency Bonus', m.proficiency_bonus),
    ]),
    ...body,
  ]);
}

export function statblockText(sheet) {
  if (!sheet || typeof sheet !== 'object') return '';
  return sheet.sections ? text2024(sheet) : text2014(sheet);
}

// ---------------------------------------------------------------- the check
/** one stat: "- Hit points: 117 (typical 150, 22% under)"; "(typical 16)" alone when it is on typical */
function statLine(s, unflagged) {
  const reading = stripText(s, unflagged);
  const typical = s.band?.typical != null ? `typical ${show(s, s.band.typical)}` : '';
  const inside = [typical, reading === 'on typical' && typical ? '' : reading].filter(Boolean).join(', ');
  return `- ${s.label}: ${show(s, s.value)}${inside ? ` (${inside})` : ''}`;
}

export function checkText(sheet, check) {
  if (!check) return '';
  const head = '**Balance check**';
  if (!check.source) return paragraphs([head, checkLineText(check)]);
  const ed = check.edition ?? (sheet?.sections ? '2024' : '2014');
  const roughly = ed === '2014' ? 'roughly ' : '';
  const pl = check.playsLike ?? {};
  const sides = [pl.defense ? `defense ${roughly}CR ${pl.defense}` : '', pl.offense ? `offense ${roughly}CR ${pl.offense}` : ''].filter(Boolean).join(', ');
  const lead = playsLikeText(check);
  const unflagged = !!check.unflagged;
  const stats = (check.stats ?? []).filter((s) => s.value != null && s.verdict !== 'none').map((s) => statLine(s, unflagged));
  const dpr = (check.stats ?? []).find((s) => s.key === 'dpr');
  const notes = [
    ...(check.arithmetic === null ? ['The arithmetic could not be read on this sheet.'] : (check.arithmetic ?? []).map(factText)),
    cr0Text(check),
    damageSum(check.damageWorking),
    dpr?.spellsNotCounted ? [SPELLS_NOT_COUNTED, unpricedSpellsTip(dpr)].filter(Boolean).join(' ') : '',
    dpr ? damageLeftOutText(dpr, { editHint: false }) : '',
    defenseLeavesOutText(check.defenseLeftOut, { onlyNamed: true }),
    sourceText(check, SOURCES[ed]?.card),
  ];
  return paragraphs([
    head,
    block([checkLineText(check), lead ? `${lead}${sides ? ` (${sides})` : ''}` : '']),
    stats.join('\n'),
    block(notes),
  ]);
}

export function shareText(sheet, check, url) {
  return paragraphs([statblockText(sheet), checkText(sheet, check), url ? `Checked with Kenji's Stat Block Maker: ${url}` : '']);
}
