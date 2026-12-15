/**
 * A PUBLISHED MONSTER, PICKED AND OPENED (the maker's fourth start; plans/HANDOFF-maker-published-monster-order-2026-12-15.md).
 * The GM finds an SRD monster by name, type, size or CR and opens a copy to rework. No model call.
 *  - 2024: the 330 monsters of `srd52-monsters.json`; 2014: the 317 of `srd-monsters.json` (via `PRINT_2014_RAW`).
 *  - Search: every word typed must match something a row shows (name, type, size, CR). On the NAME only, a word also
 *    matches when it is a near miss (one letter wrong, missing, extra or two swapped; two for a word of seven letters or
 *    more). Names are a closed list: this matches a typo against them, it reads no meaning.
 * Both data files are already in the maker's page bundle (the editor, linter and checker import them), so nothing here
 * is loaded on demand: a dynamic import would save nothing (measured 15 December).
 */
import SRD24 from '@/data/srd52-monsters.json';
import { PRINT_2014_RAW, exact2014Printing, crNum2014 } from '@/tools/statblock-generator/reskin/print-2014.mjs';
import { TYPES } from '@/tools/statblock-generator/reskin/facts.mjs';
import { crLine2024 } from '@/tools/statblock-generator/format-2024/cr-line.mjs';
import { ensureRowIds } from '@/tools/statblock-generator/format-2024/row-fields.mjs';

const clone = (x) => JSON.parse(JSON.stringify(x));
const lower = (s) => String(s ?? '').toLowerCase();

/** the 2014 line's creature type, one of `TYPES`: "Medium swarm of Tiny beasts, unaligned" → Beast */
function type2014(line) {
  const head = lower(String(line ?? '').split(',')[0]);
  return TYPES.find((t) => new RegExp(`\\b${lower(t)}s?\\b`).test(head)) ?? '';
}

/** one row per monster: what the list shows and the search reads */
function rowsOf(edition) {
  if (edition === '2014') {
    return PRINT_2014_RAW.map((x) => {
      const head = String(x.type_and_alignment ?? '').split(',')[0].trim();
      return {
        name: x.name, edition, cr: crNum2014(x.challenge_rating), crText: String(x.challenge_rating ?? '').split(' ')[0],
        size: head.split(' ')[0], type: type2014(x.type_and_alignment), kind: head,
        ac: Number.parseInt(x.armor_class, 10), hp: Number.parseInt(x.hit_points, 10),
      };
    });
  }
  return SRD24.filter((m) => m.sections).map((m) => ({
    name: m.name, edition, cr: Number(m.cr), crText: String(m.cr_str),
    size: m.size, type: m.type, kind: `${m.size} ${m.type}${m.subtype ? ` (${m.subtype})` : ''}`,
    ac: m.ac, hp: m.hp,
  }));
}
const ROWS = { 2024: null, 2014: null };
/** every monster of an edition, sorted by CR, then name */
export function srdRows(edition = '2024') {
  ROWS[edition] ??= rowsOf(edition).sort((a, b) => a.cr - b.cr || a.name.localeCompare(b.name));
  return ROWS[edition];
}

/** edit distance with a swap of two neighbours counting as one (Damerau, restricted) */
export function editDistance(a, b) {
  const m = a.length; const n = b.length;
  const d = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
  for (let j = 1; j <= n; j += 1) d[0][j] = j;
  for (let i = 1; i <= m; i += 1) {
    for (let j = 1; j <= n; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[m][n];
}
/** how many letters wrong a typed word may have against a name word: 1, or 2 for a word of seven letters or more */
const allowance = (word) => (word.length >= 7 ? 2 : word.length >= 4 ? 1 : 0);
const nameWords = (name) => lower(name).split(/[^a-z0-9']+/).filter(Boolean);

/** does one typed word match a row (exact parts first; the near miss on the name only) */
function wordMatches(row, word) {
  if (/^\d+(?:\/\d+)?$/.test(word)) return row.crText === word;
  if (lower(row.name).includes(word) || lower(row.kind).includes(word) || lower(row.type) === word) return true;
  const allow = allowance(word);
  return allow > 0 && nameWords(row.name).some((w) => Math.abs(w.length - word.length) <= allow && editDistance(w, word) <= allow);
}

/**
 * The rows matching what was typed and the two filters, in list order: with a query, the exact name first, then names
 * that start with it, then the rest; each group by CR, then name.
 * @param edition '2024' | '2014'
 * @param { query, cr: the CR as written ("1/2") or '' for any, type: one of `TYPES` or '' for all }
 */
export function searchSrd(edition, { query = '', cr = '', type = '' } = {}) {
  const words = lower(query).split(/\s+/).filter(Boolean);
  const q = words.join(' ');
  const rank = (r) => (lower(r.name) === q ? 0 : lower(r.name).startsWith(q) ? 1 : 2);
  const out = srdRows(edition).filter((r) => (!cr || r.crText === cr) && (!type || r.type === type) && words.every((w) => wordMatches(r, w)));
  return q ? [...out].sort((a, b) => rank(a) - rank(b) || a.cr - b.cr || a.name.localeCompare(b.name)) : out;
}

/** the CRs an edition's monsters have, in order, as written ("0", "1/8", …) */
export function srdCrs(edition = '2024') {
  return [...new Set(srdRows(edition).map((r) => r.crText))].sort((a, b) => crNum2014(a) - crNum2014(b));
}
/** the creature types an edition has monsters of, in `TYPES` order, with how many */
export function srdTypeCounts(edition = '2024') {
  const rows = srdRows(edition);
  return TYPES.map((t) => ({ type: t, count: rows.filter((r) => r.type === t).length })).filter((x) => x.count);
}

/** the file's own bookkeeping, never part of a sheet */
const BOOKKEEPING = ['source_file', 'flags', 'derived'];
/**
 * A copy of a published monster as a sheet the maker saves and opens: its printed name, its rows with ids, the CR line
 * (2024), `origin: { kind: 'srd', edition, name }`. A 2014 one is the 5.1 printing the generator serves by name, without
 * its `generation` record (it was not generated).
 */
export function sheetFromSrd(name, edition = '2024') {
  if (edition === '2014') {
    const x = exact2014Printing(name);
    if (!x) throw new Error(`no SRD 5.1 monster named "${name}"`);
    delete x.generation;
    return { ...ensureRowIds(x), origin: { kind: 'srd', edition: '2014', name: x.name } };
  }
  const m = SRD24.find((x) => x.name === name);
  if (!m) throw new Error(`no SRD 5.2.1 monster named "${name}"`);
  const sheet = clone(m);
  for (const k of BOOKKEEPING) delete sheet[k];
  sheet.format = '2024';
  sheet.challenge_rating = crLine2024(sheet);
  return { ...ensureRowIds(sheet), origin: { kind: 'srd', edition: '2024', name: m.name } };
}

/** the line above the sheet bar on a published monster's copy */
export const srdOriginLine = (origin) => `From the ${origin.edition === '2014' ? 'SRD 5.1' : 'SRD 5.2.1'} · ${origin.name}`;
