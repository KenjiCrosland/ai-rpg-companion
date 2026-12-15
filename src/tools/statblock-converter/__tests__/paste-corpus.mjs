/**
 * THE PASTE CORPUS (the maker's paste order, Part B): every block the paste parser is measured and tested on, each with
 * a stable id. The three sources of scripts/measure-maker-paste.mjs (SRD 2024 in two layouts from scripts/srd-source,
 * and SRD 2014 as printed) and each layout of paste-layouts.mjs over our own SRD data. Shared by the snapshot script and
 * the unit test, so both read exactly the same blocks.
 */
import fs from 'node:fs';
import crypto from 'node:crypto';
import path from 'node:path';
import { PRINT_2014_RAW, legacyToBlock } from '@/tools/statblock-generator/reskin/print-2014.mjs';
import * as L from '../paste-layouts.mjs';

const unmark = (t) => t.replace(/^#+ /gm, '').replace(/\*\*\*([^*]+)\*\*\*/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\*([^*]+)\*/g, '$1')
  .replace(/^- /gm, '').replace(/^\|\s*-.*$/gm, '').replace(/^\|\s*STAT.*$/gm, '')
  .replace(/^\|\s*(STR|DEX|CON|INT|WIS|CHA)\s*\|\s*(\d+)\s*\|\s*([+-−–]?\d+)\s*\|\s*([+-−–]?\d+)\s*\|.*$/gm, '$1 $2 $3 $4');
const unmark2 = (t) => t.replace(/^#+ /gm, '').replace(/^\|\s*:?-.*$/gm, '').replace(/^\|\s*\|\s*MOD.*$/gm, '')
  .replace(/\*\*\*([^*]+)\*\*\*/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\*([^*]+)\*/g, '$1')
  .replace(/^\|(.*)\|\s*$/gm, (m0, row) => row.split('|').map((c) => c.trim()).filter(Boolean).join(' '));
const modS = (s) => { const m = Math.floor((s - 10) / 2); return m >= 0 ? `+${m}` : `${m}`; };
const line = (label, v) => (String(v ?? '').trim() ? `${label} ${String(v).trim()}` : null);
const render14 = (x) => [
  x.name, x.type_and_alignment, line('Armor Class', x.armor_class), line('Hit Points', x.hit_points), line('Speed', x.speed),
  ['str', 'dex', 'con', 'int', 'wis', 'cha'].map((k) => `${k.toUpperCase()} ${x[k]} (${modS(x[k])})`).join(' '),
  line('Saving Throws', x.saving_throws), line('Skills', x.skills), line('Damage Vulnerabilities', x.damage_vulnerabilities),
  line('Damage Resistances', x.damage_resistances), line('Damage Immunities', x.damage_immunities), line('Condition Immunities', x.condition_immunities),
  line('Senses', x.senses), line('Languages', x.languages), line('Challenge', x.challenge_rating),
  ...(x.abilities ?? []).map((e) => `${e.name}. ${e.description}`),
  ...(x.actions?.length ? ['Actions', ...x.actions.map((e) => `${e.name}. ${e.description}`)] : []),
  ...(x.reactions?.length ? ['Reactions', ...x.reactions.map((e) => `${e.name}. ${e.description}`)] : []),
  ...(x.legendary_actions?.length ? ['Legendary Actions', ...x.legendary_actions.map((e) => `${e.name}. ${e.description}`)] : []),
].filter(Boolean).join('\n');

/** every block: { id, kind, ed, text, source (our data, or null), names? } */
export function pasteCorpus(root) {
  const srd = JSON.parse(fs.readFileSync(path.join(root, 'src/data/srd52-monsters.json'), 'utf8'));
  const byName = new Map((Array.isArray(srd) ? srd : Object.values(srd)).filter((m) => m.sections).map((m) => [m.name, m]));
  const src = (f) => fs.readFileSync(path.join(root, 'scripts/srd-source', f), 'utf8');
  const out = [];
  ['springbov-12_MonstersA-Z.md', 'springbov-13_Animals.md'].flatMap((f) => src(f).split(/\n(?=## )/).slice(1))
    .map((b) => ({ name: /^## (.+)$/m.exec(b)?.[1]?.trim(), text: unmark(b) })).filter((b) => byName.has(b.name))
    .forEach((b) => out.push({ id: `srcA:${b.name}`, kind: 'source A', ed: '2024', text: b.text, source: byName.get(b.name) }));
  src('oldmanumby-monsters-A-Z.md').split(/\n(?=# )/).map((b) => ({ name: /^# (.+)$/m.exec(b)?.[1]?.trim(), text: unmark2(b) }))
    .filter((b) => byName.has(b.name)).forEach((b, i) => out.push({ id: `srcB:${b.name}:${i}`, kind: 'source B', ed: '2024', text: b.text, source: byName.get(b.name) }));
  const raw14 = PRINT_2014_RAW.filter((x) => Number.isFinite(legacyToBlock(x).cr) && legacyToBlock(x).hp > 0);
  raw14.forEach((x) => out.push({ id: `print14:${x.name}`, kind: 'printed 2014', ed: '2014', text: render14(x), source: legacyToBlock(x) }));
  const srd24 = [...byName.values()];
  for (const [kind, f, list, ed] of [
    ['D&D Beyond 2024', L.ddb2024, srd24, '2024'], ['open5e 2024', L.open5e2024, srd24, '2024'], ['Homebrewery 2024', L.homebrewery2024, srd24, '2024'],
    ['D&D Beyond 2014', L.ddb2014, raw14, '2014'], ['printed 2014 tab table', L.printed2014, raw14, '2014'], ['d20srd', L.d20srd2014, raw14, '2014'],
    ['Roll20', L.roll20_2014, raw14, '2014'], ['Homebrewery 2014', L.homebrewery2014, raw14, '2014'], ['Homebrewery blockquote', L.homebreweryQuote2014, raw14, '2014'],
  ]) list.forEach((m) => out.push({ id: `${kind}:${m.name}`, kind, ed, text: f(m), source: ed === '2014' ? legacyToBlock(m) : m }));
  // the 5e.tools and PDF layouts (14 December); the PDF's labels are split on every other monster, whole on the rest
  for (const [kind, f, list, ed] of [
    ['5e.tools 2024', L.fiveEtools2024, srd24, '2024'], ['5e.tools 2014', L.fiveEtools2014, raw14, '2014'],
    ['PDF 2024', (m, i) => L.pdf2024(m, { split: i % 2 === 0 }), srd24, '2024'], ['PDF 2014', L.pdf2014, raw14, '2014'],
  ]) list.forEach((m, i) => out.push({ id: `${kind}:${m.name}`, kind, ed, text: f(m, i), source: ed === '2014' ? legacyToBlock(m) : m }));
  L.HOMEBREW.forEach((h) => out.push({ id: `homebrew:${h.name}`, kind: 'homebrew', ed: null, text: h.text, source: null, rows: h.rows, html: L.homebrewHtml(h) }));
  return out;
}

/** what a parse read, in a comparable form */
export function readOf(r) {
  const m = r.model ?? {};
  const rows = m.sections
    ? Object.fromEntries(Object.entries(m.sections).map(([k, v]) => [k, (v ?? []).map((e) => `${e.name}|${e.text}`)]))
    : Object.fromEntries(['abilities', 'actions', 'bonus_actions', 'reactions', 'legendary_actions'].filter((k) => m[k]?.length).map((k) => [k, m[k].map((e) => `${e.name}|${e.description}`)]));
  return { edition: r.edition, name: m.name, ac: m.ac ?? m.armor_class, hp: m.hp ?? m.hit_points, cr: m.cr ?? m.challenge_rating, stats: m.stats ?? m.attributes, rows };
}

/** a short fingerprint of what a parse read: two parses read the same exactly when their fingerprints match */
export const fingerprintOf = (r) => crypto.createHash('sha1').update(JSON.stringify(readOf(r))).digest('hex').slice(0, 12);
