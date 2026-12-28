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
 * Damage per round (2 December) is the best three rounds of a fight, spells included (`bestThreeRounds`,
 * spell-damage.mjs; the owner's method) and judged like hit points: a ratio band, the card's 6 + 6 × CR (2024) or 5 + 5 × CR (2014) at a sparse CR, 25%
 * more for a sheet with Legendary Actions there.
 *
 * Two corners (the owner, 2 December): CR 0 is never flagged, because nothing there is typical (1 to 13 hit points);
 * and 2014 at CR 21 and up takes the 2024 card's hit points, because the 2018 card's runs a third below print there.
 *
 * `judge` is the one scoring: the page's check calls it on a sheet, and the build calls it on every published
 * monster to store how many have a stat outside typical and still read on target overall.
 */
import { atkValuesOf, dcValuesOf, entriesOf, matched } from './lint.mjs';
import { numbersContext, freeTextOf } from './row-numbers.mjs';
import { UNLABELLED_ATTACK } from '../reskin/damage-read.mjs';
import { bestThreeRounds } from './spell-damage.mjs';
import { card2024, card2014 } from './business-cards.mjs';

export const CR_KEYS = ['0', '1/8', '1/4', '1/2', ...Array.from({ length: 30 }, (_, i) => String(i + 1))];
export const RICH_MIN = 10;
export const MIN_VALUES = 3;
export const STATS = ['hp', 'ac', 'atk', 'dc', 'dpr'];
/** hit points and damage are judged as a ratio of typical; the rest in points */
export const RATIO_STATS = new Set(['hp', 'dpr']);
export const LEGENDARY_DAMAGE = 1.25;
/**
 * ZONE 3, "BEYOND THE BOOKS" (the owner, 2 December: "the rating of under vs over seems too linear? 75 hp is probably
 * doable but 22 is broken in the wrong way"). Past these lines a stat is further from typical than any published monster
 * at CR 1 and up; averaging stops and Overall reads "unbalanced". Ruled from the measured extremes (stored beside them in
 * the data file). Never for damage per round (the read still misreads a few published monsters), never below CR 1.
 */
//
// MOVED 3 December (the owner's decision 1) so the page's sentence "beyond any SRD monster at CR 1 or higher" is true:
// a third of typical hit points caught the 2014 Quasit (32%), and 4 under on save DC caught the 2014 Tarrasque (6 under).
// Hit points now under 30%; save DC more than 6 under, still more than 4 over. No SRD monster at CR 1 or higher is past
// any line in either edition (a test holds it).
export const BEYOND = { hp: { low: 0.3, high: 2.5, unit: 'ratio' }, ac: { under: 8, over: 8 }, atk: { under: 4, over: 4 }, dc: { under: 6, over: 4 } };
export const BEYOND_MIN_CR = 1;
/** a stat's zone 3 direction against its typical, or null */
export function beyondOf(key, value, typical) {
  const line = BEYOND[key];
  if (!line || value == null || typical == null) return null;
  if (line.unit === 'ratio') return value < typical * line.low ? 'far-below' : value > typical * line.high ? 'far-above' : null;
  return value - typical < -line.under ? 'far-below' : value - typical > line.over ? 'far-above' : null;
}
/** the widths the owner ruled instead of the measured ones (2 December) */
export const RULED_WIDTH = { atk: { low: -2, high: 2 }, dc: { low: -2, high: 2 } };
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

// THE CARDS' FORMULAS live in one place, shared with the generator's budget: ./business-cards.mjs (3 December)
export function cardTypical(edition, crKey) {
  const cr = crValue(crKey);
  if (edition === '2024') return card2024(cr);
  const card = card2014(cr);
  // 2014 AT CR 21 AND UP TAKES THE 2024 CARD'S HIT POINTS (the owner, 2 December): three times the 2018 card's damage
  // gives 360 at CR 24, a third under print (the Ancient Red Dragon has 546); the 2024 card's 515 leaves no published
  // monster there outside on hit points.
  return { ...card, hp: cr >= 21 ? card2024(cr).hp : card.hp };
}

/**
 * THE CHECK'S ATTACK BONUS AND SAVE DC (the homebrew order's parts H and I; Kenji's yes of 27 December). The linter's
 * readers (`atkValuesOf`, `dcValuesOf`), which the generator's band rules also use and which therefore stay as they are,
 * plus three forms a pasted sheet writes:
 *   an attack without print's label, "+8 to hit … Hit: 7 (1d8 + 3)" (H), when the row has no labelled bonus;
 *   a caster's "spell save DC 14" (I.1): 31 of 78 SRD casters read no save DC without it (the Mage, the Druid, the Priest);
 *   "Strength or Dexterity saving throw, DC 18" (I.2), read as "Saving Throw: DC 18" is.
 * Typical is built with these same readers (`readMonster`), so a sheet and the monsters it is compared with read alike.
 */
const UNLABELLED_ALL = new RegExp(UNLABELLED_ATTACK.source, 'g');
const CHECK_DC_RXS = [/\bspell save DC (\d+)/gi, /saving throw,\s*DC\s+(\d+)/gi];
const textOfEntry = (entry) => (entry.fields ? freeTextOf(entry.fields) : entry.text);
const checkAtkValuesOf = (entry, ctx) => { const v = atkValuesOf(entry, ctx); return v.length ? v : /^(?:Innate )?Spellcasting\b/i.test(entry.name ?? '') ? [] : matched(textOfEntry(entry), UNLABELLED_ALL); };
const checkDcValuesOf = (entry, ctx) => [...dcValuesOf(entry, ctx), ...CHECK_DC_RXS.flatMap((re) => matched(textOfEntry(entry), re))];
const rowsWith = (monster, value, valuesOf) => { const ctx = numbersContext(monster); return value == null ? [] : entriesOf(monster)
  .filter(({ entry }) => valuesOf(entry, ctx).includes(value)).map(({ section, entry }) => ({ section, entry: entry.name })); };
export const checkAttackBonusOf = (monster) => { const ctx = numbersContext(monster); const all = entriesOf(monster).flatMap(({ entry }) => checkAtkValuesOf(entry, ctx)); return all.length ? Math.max(...all) : null; };
export const checkSaveDcsOf = (monster) => { const ctx = numbersContext(monster); return entriesOf(monster).flatMap(({ entry }) => checkDcValuesOf(entry, ctx)); };
export const checkAttackBonusRowsOf = (monster) => { const value = checkAttackBonusOf(monster); return { value, rows: rowsWith(monster, value, checkAtkValuesOf) }; };
export const checkSaveDcRowsOf = (monster) => { const dcs = checkSaveDcsOf(monster); const value = dcs.length ? Math.max(...dcs) : null; return { value, rows: rowsWith(monster, value, checkDcValuesOf) }; };

/** one published monster, read for the four stats with the readers the check uses */
export const readMonster = (m, type, edition = '2024') => {
  const dcs = checkSaveDcsOf(m);
  const dmg = damageOf(m, edition);
  return { name: m.name, type, cr: crKeyOf(m.cr), hp: Number(m.hp) || null, ac: Number(m.ac) || null, atk: checkAttackBonusOf(m), dc: dcs.length ? Math.max(...dcs) : null, dpr: dmg.dpr, legendary: hasLegendary(m), spellcaster: dmg.spellsUnpriced };
};
/**
 * A SHEET'S DAMAGE PER ROUND FOR THE CHECK, and whether it is a caster none of whose spells the table prices. Such a
 * caster's damage, when it reads below the band, keeps its verdict and is flagged "spells not counted" (3 December): a
 * control spell is not damage, and a damage spell the table lacks is not guessed, so the page says the figure may be
 * low rather than hiding it.
 */
export function damageOf(m, edition = '2024') {
  const b = bestThreeRounds(m, edition);
  return { dpr: b.dpr, rounds: b.rounds, spells: b.spells, spellsUnpriced: b.spells && !b.pricedSpells, best: b };
}
/** a spellcasting row (print's "Spellcasting" or "Innate Spellcasting"): a caster's damage is partly in spells the damage read only partly prices */
export const hasSpellcasting = (m) => Object.values(m?.sections ?? {}).some((es) => (es ?? []).some((e) => /^(?:Innate )?Spellcasting\b/i.test(e?.name ?? '')));
export const hasLegendary = (m) => (m?.sections?.['Legendary Actions'] ?? []).some((e) => !/^Legendary Action Uses/.test(e?.name ?? ''));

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
      if (edition === '2014' && crValue(k) >= 21) by_cr[k].hp_from = '2024-card';
    }
  }
  // CR 0 IS NEVER FLAGGED: its range, every published monster at it (beasts included), for the page's one line
  const zero = monsters.filter((m) => m.cr === '0');
  const span = (s) => { const xs = zero.map((m) => m[s]).filter((x) => x != null); return xs.length ? [Math.min(...xs), Math.max(...xs)] : null; };
  by_cr['0'].unflagged = { n: zero.length, hp: span('hp'), atk: span('atk') };
  // the width, once, from the rich CRs
  const gaps = Object.fromEntries(STATS.map((s) => [s, []]));
  for (const k of rich) for (const m of byCr[k]) for (const s of STATS) {
    const t = by_cr[k].typical[s];
    if (m[s] != null && t != null) gaps[s].push(RATIO_STATS.has(s) ? m[s] / t : m[s] - t);
  }
  const widths = {};
  for (const s of STATS) {
    const lo = q(gaps[s], 0.1); const hi = q(gaps[s], 0.9);
    widths[s] = RATIO_STATS.has(s) ? { low: Math.round(lo * 100) / 100, high: Math.round(hi * 100) / 100, unit: 'ratio', n: gaps[s].length } : { low: lo, high: hi, unit: 'points', n: gaps[s].length };
    // ATTACK BONUS AND SAVE DC ARE NORMAL WITHIN 2 POINTS (the owner's ruling, 2 December). They are whole numbers and
    // about half of all published monsters sit exactly 1 off typical on attack bonus, so the measured ±1 scored each
    // of them as the edge of normal (Overall on target for 63% of published 2014 monsters). The 2018 post gives ±2 for
    // both; the DMG counts 2 points of attack bonus as one step of CR. The measured width stays in the file, named.
    if (RULED_WIDTH[s]) widths[s] = { ...RULED_WIDTH[s], unit: 'points', ruled: true, measured: { low: lo, high: hi, n: gaps[s].length } };
  }
  // ZONE 3: the ruled lines, with the measured published extremes at CR 1 and up beside them as a record
  const atLeast1 = monsters.filter((m) => m.cr && crValue(m.cr) >= BEYOND_MIN_CR);
  const extremes = {};
  for (const s of Object.keys(BEYOND)) {
    const xs = atLeast1.map((m) => { const t = by_cr[m.cr]?.typical?.[s]; return m[s] != null && t != null ? (BEYOND[s].unit === 'ratio' ? m[s] / t : m[s] - t) : null; }).filter((x) => x != null);
    extremes[s] = BEYOND[s].unit === 'ratio' ? { low: Math.round(Math.min(...xs) * 100) / 100, high: Math.round(Math.max(...xs) * 100) / 100, unit: 'ratio' } : { low: Math.min(...xs), high: Math.max(...xs), unit: 'points' };
  }
  const table = { monsters: kept.length, rich_crs: rich, widths, beyond: { lines: BEYOND, ruled: true, min_cr: BEYOND_MIN_CR, measured_extremes: extremes }, by_cr };
  // OUTSIDE IS NOT WRONG (the owner, 2 December): every published monster (beasts included) through the same judge the
  // page uses, for the line under the badges. Judged as the page judges, on damage per round as the page shows it,
  // rounded (stage 6 Part B, 11 December: the Green Dragon Wyrmling's 27.33 sat on the band's edge, so the stored count
  // and the page disagreed by one). The typicals and widths above keep the unrounded figures.
  const asPage = (m) => ({ ...m, dpr: m.dpr == null ? null : Math.round(m.dpr) });
  const scored = monsters.filter((m) => m.cr && m.cr !== '0').map((m) => judge(asPage(m), table, m.cr));
  const outside = scored.filter((j) => j.stats.some((x) => x.verdict === 'above' || x.verdict === 'below'));
  table.srd = {
    count: monsters.length, // every SRD monster in the edition, beasts included: the tooltip's number
    scored: scored.length,
    with_outside: outside.length,
    with_outside_on_target: outside.filter((j) => j.badges.overall?.level === 'on').length,
    overall: tally(scored.map((j) => j.badges.overall?.level ?? 'unknown')),
    defense: tally(scored.map((j) => j.badges.defense?.level ?? 'unknown')),
    offense: tally(scored.map((j) => j.badges.offense?.level ?? 'unknown')),
    unbalanced: monsters.filter((m) => m.cr && m.cr !== '0').map((m) => ({ m, j: judge(asPage(m), table, m.cr) })).filter(({ j }) => j.badges.overall?.level === 'unbalanced')
      .map(({ m, j }) => `${m.name} (${j.badges.overall.stat} far ${j.badges.overall.direction})`).sort(),
  };
  // HOW OFTEN "PLAYS LIKE" GIVES THE BOOK'S CR (the checker order, part 3), for the page's "How we arrived" line: the
  // published monsters above CR 0 with an Overall answer, by how many CR steps it lands from the one printed
  const steps = monsters.filter((m) => m.cr && m.cr !== '0').map((m) => {
    const p = playsLikeOf(asPage(m), table).overall;
    return p == null ? null : Math.abs(CR_KEYS.indexOf(p) - CR_KEYS.indexOf(m.cr));
  }).filter((d) => d != null);
  table.srd.plays_like = { n: steps.length, exact: steps.filter((d) => d === 0).length, within_one: steps.filter((d) => d <= 1).length };
  return table;
}
const tally = (xs) => { const o = {}; for (const x of xs) o[x] = (o[x] ?? 0) + 1; return o; };

/** The whole file, from the two corpora as passed in (so the test and the script build it the same way). */
export function buildExpectedValues({ print2024Raw, print2014Blocks, type2014 }) {
  const p24 = print2024Raw.filter((m) => m.sections).map((m) => readMonster(m, m.type, '2024'));
  const p14 = print2014Blocks.map((b) => readMonster(b, type2014.get(b.name), '2014'));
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

/**
 * WHAT CR A SHEET PLAYS LIKE (the checker order, part 3; Kenji, 27 December). For each side, the CR whose typical values
 * the sheet's own numbers sit closest to, by the check's own scoring: `judge` at every CR from 1/8 to 30, the CR whose
 * Defense, Offense or Overall score is nearest zero. CR 0 is left out (nothing is flagged there); a tie takes the lower
 * CR; a side with no score has no answer. It needs no listed CR. Measured on the SRD monsters above CR 0: Overall within
 * one step of the book's CR for 94% (2024) and 81% (2014); the build records the edition's own figures (`plays_like`).
 * @returns { defense, offense, overall } CR keys, each or null
 */
export function playsLikeOf(values, table) {
  const out = { defense: null, offense: null, overall: null };
  if (!table) return out;
  const best = { defense: Infinity, offense: Infinity, overall: Infinity };
  for (const cr of CR_KEYS) {
    if (cr === '0' || !table.by_cr?.[cr]) continue;
    const { badges } = judge(values, table, cr);
    for (const side of Object.keys(out)) {
      const s = badges?.[side]?.score;
      if (s == null || !Number.isFinite(s)) continue;
      if (Math.abs(s) < best[side]) { best[side] = Math.abs(s); out[side] = cr; }
    }
  }
  return out;
}

/**
 * A stat's band around a typical value, by the edition's measured width. A ratio band keeps its ends unrounded:
 * at CR 0 typical damage is 1, and rounding 1 × 0.62 and 1 × 1.42 would close the band onto typical.
 */
export function bandFor(key, typical, width) {
  if (typical == null || !width) return null;
  return RATIO_STATS.has(key)
    ? { low: typical * width.low, typical, high: typical * width.high }
    : { low: typical + width.low, typical, high: typical + width.high };
}

/**
 * HOW FAR FROM TYPICAL, ON THE BAR'S OWN SCALE: 0 at typical, -1 at the band's low end, +1 at its high end, beyond
 * those outside the band (not clamped). The same two half-scales as the bar's dot.
 */
export function scoreOf(value, band) {
  if (value == null || !band) return null;
  const { low, typical: t, high } = band;
  return value >= t ? (value - t) / (high - t) : (value - t) / (t - low);
}
const mean = (xs) => { const ys = xs.filter((x) => x != null); return ys.length ? ys.reduce((a, b) => a + b, 0) / ys.length : null; };
/**
 * the closed list the page words: up to 0.5 on target; under 1 slightly; 1 and beyond (the top of every band) under or
 * over. Zone 3 adds 'far-under' / 'far-over' for a side and 'unbalanced' for Overall (`judge`), never from a score.
 */
export const levelOf = (score) => (score == null ? null : Math.abs(score) <= 0.5 ? 'on' : Math.abs(score) < 1 ? (score < 0 ? 'slightly-under' : 'slightly-over') : (score < 0 ? 'under' : 'over'));
const badge = (score) => (score == null ? null : { score, level: levelOf(score) });
/**
 * A SIDE IS THE MEAN OF ITS STATS, UNLESS ONE IS FAR OUT (the owner, 2 December: "The farther away it gets from band
 * the more it should indicate an unbalanced creature"). A CR 10 sheet with 22 hit points read defense "slightly under"
 * because an armor class above typical was averaged against it. A stat more than twice its band's width from typical
 * (a score beyond 2) now sets its side alone. Measured on published monsters: Overall on target 85% (2024) and 73%
 * (2014), against 87% and 75% with a plain mean; letting any stat outside its band take over fell to 67% and 55%.
 */
export const FAR_OUT = 2;
export function sideOf(zs) {
  const ys = zs.filter((x) => x != null);
  const far = ys.filter((x) => Math.abs(x) > FAR_OUT).sort((a, b) => Math.abs(b) - Math.abs(a));
  return far.length ? far[0] : mean(ys);
}

/**
 * THE ONE SCORING (the owner's brief, 2 December). Defense is hit points and armor class; offense is damage per round
 * and accuracy (attack bonus and save DC, whichever the sheet has); overall is the two together. A badge whose stats
 * cannot all be read is null ("not enough info yet"); overall needs both. CR 0 flags nothing and has no badges.
 *
 * @param values { hp, ac, atk, dc, dpr, legendary } — null where the sheet has none or it cannot be read
 * @param table one edition of expected-values.json
 */
export function judge(values, table, crKey) {
  const entry = crKey ? table?.by_cr?.[crKey] ?? null : null;
  const unflagged = !!entry?.unflagged;
  const stats = STATS.map((key) => {
    let typical = entry?.typical?.[key] ?? null;
    // a legendary sheet at a sparse CR is judged against 25% more damage (the owner's ruling, 2 December)
    if (key === 'dpr' && typical != null && entry.source === 'card' && values.legendary) typical *= LEGENDARY_DAMAGE;
    const band = entry ? bandFor(key, typical, table.widths[key]) : null;
    const value = values[key] ?? null;
    let verdict = value == null || !band ? null : unflagged ? 'in' : value < band.low ? 'below' : value > band.high ? 'above' : 'in';
    if (verdict && !unflagged && crValue(crKey) >= BEYOND_MIN_CR) verdict = beyondOf(key, value, typical) ?? verdict;
    // A CASTER NONE OF WHOSE SPELLS THE TABLE PRICES, READING UNDER, KEEPS ITS VERDICT WITH A CAVEAT (the owner, 3
    // December, reversing the 2 December "not enough info"): its spells may add damage the read does not count, and the
    // page says so; Offense and Overall are judged as for any sheet. Raising a caster's CR used to blank its Offense.
    const spellsNotCounted = key === 'dpr' && verdict === 'below' && !!values.spellcaster;
    return { key, value, band, verdict, score: verdict ? scoreOf(value, band) : null, ...(spellsNotCounted ? { spellsNotCounted } : {}) };
  });
  const z = Object.fromEntries(stats.map((x) => [x.key, x.score]));
  const defense = z.hp != null && z.ac != null ? sideOf([z.hp, z.ac]) : null;
  const accuracy = mean([z.atk, z.dc]);
  const offense = z.dpr != null && accuracy != null ? sideOf([z.dpr, accuracy]) : null;
  const overall = defense != null && offense != null ? mean([defense, offense]) : null;
  const badges = unflagged || !entry ? { defense: null, offense: null, overall: null } : { defense: badge(defense), offense: badge(offense), overall: badge(overall) };
  // ZONE 3 OVERRIDES: a side with a stat beyond the books reads far under or far over; Overall reads unbalanced and names
  // the stat furthest out (in band widths). It is a level, not a score on the soft-to-hot line.
  if (!unflagged && entry) {
    const beyond = stats.filter((x) => x.verdict === 'far-below' || x.verdict === 'far-above').sort((a, b) => Math.abs(b.score) - Math.abs(a.score));
    const far = (keys) => beyond.find((x) => keys.includes(x.key));
    const mark = (b, x) => (x ? { ...(b ?? { score: x.score }), level: x.verdict === 'far-below' ? 'far-under' : 'far-over', stat: x.key } : b);
    badges.defense = mark(badges.defense, far(['hp', 'ac']));
    badges.offense = mark(badges.offense, far(['atk', 'dc']));
    if (beyond.length) badges.overall = { ...(badges.overall ?? { score: beyond[0].score }), level: 'unbalanced', stat: beyond[0].key, direction: beyond[0].verdict === 'far-below' ? 'under' : 'over' };
  }
  return { entry, unflagged, stats, badges };
}
