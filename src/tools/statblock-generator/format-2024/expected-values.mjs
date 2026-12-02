/**
 * WHAT IS EXPECTED AT THIS CR (the owner's balance-check brief, 2 December; replaces the 13 December pooled bands).
 *
 * The page reads the frozen result, `src/data/expected-values.json`. `scripts/build-expected-values.mjs` writes it
 * from `buildExpectedValues`, and a test rebuilds it and compares, so the file cannot drift from the method.
 *
 * The rule, per edition and per CR, one source for every stat:
 *  - RICH: 10 or more SRD monsters at the CR, beasts left out (the owner's line, 2 December; 8 made CR 9 rest on
 *    8 monsters whose median attack bonus, +10, sat above CR 10's +9, so the expected value fell as CR rose).
 *    Typical is the median of those monsters.
 *  - SPARSE: fewer than 10. Typical is the edition's Blog of Holding business card. The monsters that do exist
 *    are kept by name, as examples only.
 * No CR borrows monsters from its neighbours.
 *
 * The band's width is measured once, at the rich CRs: every rich-CR monster against its own CR's median, the 10th
 * and 90th percentile of those gaps (hit points as a ratio, the rest in points). The same width applies at every
 * CR, so a CR 26 sheet is judged as strictly as a CR 5 one.
 *
 * Damage per round is not here yet: the check cannot read it (Release 2).
 */
import { maxAttackBonusOf, saveDcsOf } from './lint.mjs';

export const CR_KEYS = ['0', '1/8', '1/4', '1/2', ...Array.from({ length: 30 }, (_, i) => String(i + 1))];
export const RICH_MIN = 10;
export const MIN_VALUES = 3;
export const STATS = ['hp', 'ac', 'atk', 'dc'];
export const crValue = (k) => (k.includes('/') ? Number(k.split('/')[0]) / Number(k.split('/')[1]) : Number(k));
const crKeyOf = (v) => CR_KEYS.find((k) => crValue(k) === Number(v)) ?? null;
const q = (xs, p) => { const s = xs.slice().sort((a, b) => a - b); return s[Math.round(p * (s.length - 1))]; };
const isBeast = (type) => /\bbeasts?\b/i.test(String(type ?? ''));

export const SOURCES = {
  2024: {
    srd: 'SRD 5.2.1 by Wizards of the Coast LLC (CC BY 4.0)',
    card: { title: '2024 Monster Manual on a Business Card (v2)', by: 'Blog of Holding', url: 'https://www.blogofholding.com/?p=8469', license: 'CC BY 4.0' },
  },
  2014: {
    srd: 'SRD 5.1 by Wizards of the Coast LLC (CC BY 4.0)',
    card: { title: '5e Monster Manual on a Business Card', by: 'Blog of Holding', url: 'https://www.blogofholding.com/?p=7338', license: null },
  },
};

/**
 * THE CARDS' FORMULAS. 2024: the v2 card as the owner and Fable transcribed it (2 December): a table below CR 2,
 * then AC 14 + CR/3, HP 15 + 15 × CR (315 + 50 per CR above 20), attack 4 + CR/2, DC 11 + CR/2. 2014: the 2018 post's
 * text: AC 13 + CR/3, attack 4 + CR/2, DC 11 + CR/2, HP three times the CR's average damage (1, 3, 5, 8 below CR 1,
 * CR 0 taking the smallest, the owner's ruling; 5 + 5 × CR to CR 7; 5 × CR above). Neither card says how to round:
 * AC to the nearest, attack and DC down (the card's own rows below CR 2 agree).
 */
const CARD_2024_LOW = {
  '0': { ac: 13, hp: 3, atk: 2, dc: 9 },
  '1/8': { ac: 13, hp: 9, atk: 3, dc: 10 },
  '1/4': { ac: 13, hp: 15, atk: 3, dc: 10 },
  '1/2': { ac: 14, hp: 24, atk: 4, dc: 11 },
  '1': { ac: 14, hp: 30, atk: 4, dc: 11 },
};
const DAMAGE_2014_LOW = { '0': 1, '1/8': 3, '1/4': 5, '1/2': 8 };
export function cardTypical(edition, crKey) {
  const cr = crValue(crKey);
  if (edition === '2024') {
    if (CARD_2024_LOW[crKey]) return { ...CARD_2024_LOW[crKey] };
    return { ac: Math.round(14 + cr / 3), hp: cr <= 20 ? 15 + 15 * cr : 315 + 50 * (cr - 20), atk: 4 + Math.floor(cr / 2), dc: 11 + Math.floor(cr / 2) };
  }
  const damage = DAMAGE_2014_LOW[crKey] ?? (cr <= 7 ? 5 + 5 * cr : 5 * cr);
  return { ac: Math.round(13 + cr / 3), hp: 3 * damage, atk: 4 + Math.floor(cr / 2), dc: 11 + Math.floor(cr / 2) };
}

/** one published monster, read for the four stats with the readers the check uses */
export const readMonster = (m, type) => {
  const dcs = saveDcsOf(m);
  return { name: m.name, type, cr: crKeyOf(m.cr), hp: Number(m.hp) || null, ac: Number(m.ac) || null, atk: maxAttackBonusOf(m), dc: dcs.length ? Math.max(...dcs) : null };
};

function editionTable(edition, monsters) {
  const kept = monsters.filter((m) => m.cr && !isBeast(m.type));
  const byCr = Object.fromEntries(CR_KEYS.map((k) => [k, kept.filter((m) => m.cr === k)]));
  const rich = CR_KEYS.filter((k) => byCr[k].length >= RICH_MIN);
  const by_cr = {};
  for (const k of CR_KEYS) {
    const pool = byCr[k];
    const names = pool.map((m) => m.name).sort();
    if (rich.includes(k)) {
      const typical = {};
      for (const s of STATS) { const xs = pool.map((m) => m[s]).filter((x) => x != null); typical[s] = xs.length >= MIN_VALUES ? q(xs, 0.5) : null; }
      by_cr[k] = { source: 'srd', n: pool.length, monsters: names, typical };
    } else {
      by_cr[k] = { source: 'card', n: pool.length, monsters: names, typical: cardTypical(edition, k) };
    }
  }
  // the width, once, from the rich CRs
  const gaps = Object.fromEntries(STATS.map((s) => [s, []]));
  for (const k of rich) for (const m of byCr[k]) for (const s of STATS) {
    const t = by_cr[k].typical[s];
    if (m[s] != null && t != null) gaps[s].push(s === 'hp' ? m[s] / t : m[s] - t);
  }
  const widths = {};
  for (const s of STATS) {
    const lo = q(gaps[s], 0.1); const hi = q(gaps[s], 0.9);
    widths[s] = s === 'hp' ? { low: Math.round(lo * 100) / 100, high: Math.round(hi * 100) / 100, unit: 'ratio', n: gaps[s].length } : { low: lo, high: hi, unit: 'points', n: gaps[s].length };
  }
  return { monsters: kept.length, rich_crs: rich, widths, by_cr };
}

/** The whole file, from the two corpora as passed in (so the test and the script build it the same way). */
export function buildExpectedValues({ print2024Raw, print2014Blocks, type2014 }) {
  const p24 = print2024Raw.filter((m) => m.sections).map((m) => readMonster(m, m.type));
  const p14 = print2014Blocks.map((b) => readMonster(b, type2014.get(b.name)));
  return {
    _meta: {
      purpose: 'Frozen numbers for the balance check: what is typical at each CR, where it came from, and how wide the band is. The page reads this and never parses SRD text.',
      rule: `A CR with ${RICH_MIN} or more SRD monsters (beasts left out) takes their median; a CR with fewer takes the edition's Blog of Holding business card. No CR borrows from its neighbours (the owner, 2 December).`,
      widths: 'Measured once per edition at the rich CRs: every monster against its own CR\'s median, the 10th and 90th percentile of the gaps. Hit points as a ratio of typical, the rest in points. Applied at every CR.',
      sources: SOURCES,
      built_by: 'scripts/build-expected-values.mjs (src/tools/statblock-generator/format-2024/expected-values.mjs)',
    },
    2024: editionTable('2024', p24),
    2014: editionTable('2014', p14),
  };
}

/** A stat's band around a typical value, by the edition's measured width. */
export function bandFor(key, typical, width) {
  if (typical == null || !width) return null;
  return key === 'hp'
    ? { low: Math.round(typical * width.low), typical, high: Math.round(typical * width.high) }
    : { low: typical + width.low, typical, high: typical + width.high };
}
