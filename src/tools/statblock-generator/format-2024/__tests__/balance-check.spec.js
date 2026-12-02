/**
 * THE BALANCE CHECK (Release 1 of the maker brief, 13 December; the owner's expected-values brief, 2 December).
 * Return values and data only; the page's wording is reviewed by hand. The categories are the brief's: source
 * selection, values, bands, SRD calibration, the generated sample.
 */
import fs from 'node:fs';
import path from 'node:path';
import EXPECTED from '@/data/expected-values.json';
import { balanceCheck, ARITHMETIC_RULES, positionOf, offsetOf } from '../balance-check.mjs';
import { buildExpectedValues, bandFor, readMonster, CR_KEYS, RICH_MIN, STATS } from '../expected-values.mjs';
import { PRINT_2014, PRINT_2014_RAW } from '../../reskin/print-2014.mjs';

const SRD52 = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../../../data/srd52-monsters.json'), 'utf8'));
const print2024 = (Array.isArray(SRD52) ? SRD52 : (SRD52.monsters ?? Object.values(SRD52))).filter((m) => m.sections);
const type2014 = new Map(PRINT_2014_RAW.map((m) => [m.name, m.type_and_alignment]));
// a 2014 published monster in the page's own 2014 shape (the shape a 2014 sheet is saved in)
const as2014Page = (x) => ({ ...x, attributes: `STR ${x.str} (+0), DEX ${x.dex} (+0), CON ${x.con} (+0), INT ${x.int} (+0), WIS ${x.wis} (+0), CHA ${x.cha} (+0)`, type_and_alignment: `${x.size} ${x.type}, ${x.alignment}` });
const median = (xs) => { const s = xs.slice().sort((a, b) => a - b); return s[Math.round(0.5 * (s.length - 1))]; };
const crKey = (v) => CR_KEYS.find((k) => (k.includes('/') ? Number(k.split('/')[0]) / Number(k.split('/')[1]) : Number(k)) === Number(v));
// counted here from the raw data, not through the module: CR and creature type only
const nonBeasts = {
  2024: print2024.filter((m) => !/\bbeasts?\b/i.test(m.type)).map((m) => ({ name: m.name, cr: crKey(m.cr) })),
  2014: PRINT_2014.filter((b) => !/\bbeasts?\b/i.test(type2014.get(b.name))).map((b) => ({ name: b.name, cr: crKey(b.cr) })),
};

describe('the expected-values file', () => {
  test('rebuilding it from the two corpora reproduces the file exactly', () => {
    const rebuilt = buildExpectedValues({ print2024Raw: print2024, print2014Blocks: PRINT_2014, type2014 });
    expect(JSON.parse(JSON.stringify(rebuilt))).toEqual(EXPECTED);
  });
  test.each(['2024', '2014'])('%s: source selection — the SRD at a CR with enough non-beasts, the card below, and the count matches the data', (ed) => {
    for (const cr of CR_KEYS) {
      const e = EXPECTED[ed].by_cr[cr];
      const n = nonBeasts[ed].filter((m) => m.cr === cr).length;
      expect([cr, e.n]).toEqual([cr, n]);
      expect([cr, e.source]).toEqual([cr, n >= RICH_MIN ? 'srd' : 'card']);
      expect(e.monsters).toHaveLength(n);
    }
  });
  test('the owner\'s line: CR 8 and CR 9 take the card in both editions, so CR 9\'s attack bonus no longer sits above CR 10\'s', () => {
    expect(RICH_MIN).toBe(10);
    for (const ed of ['2024', '2014']) {
      expect(EXPECTED[ed].by_cr['9'].source).toBe('card');
      expect(EXPECTED[ed].by_cr['8'].source).toBe('card');
      expect(EXPECTED[ed].by_cr['9'].typical.atk).toBeLessThanOrEqual(EXPECTED[ed].by_cr['10'].typical.atk);
    }
  });
  test('values at a sparse CR are the card\'s, as transcribed from the two posts', () => {
    const t = (ed, cr) => EXPECTED[ed].by_cr[cr].typical;
    // 2024 v2 card (the owner's transcription, 2 December)
    expect(t('2024', '0')).toEqual({ ac: 13, hp: 3, atk: 2, dc: 9 });
    expect(t('2024', '12')).toEqual({ ac: 18, hp: 195, atk: 10, dc: 17 });
    expect(t('2024', '26')).toEqual({ ac: 23, hp: 615, atk: 17, dc: 24 });
    // 2018 card: HP three times damage; CR 0 takes the smallest listed damage, 1 (the owner's ruling)
    expect(t('2014', '0')).toEqual({ ac: 13, hp: 3, atk: 4, dc: 11 });
    expect(t('2014', '1/8')).toEqual({ ac: 13, hp: 9, atk: 4, dc: 11 });
    expect(t('2014', '12')).toEqual({ ac: 17, hp: 180, atk: 10, dc: 17 });
  });
  test.each(['2024', '2014'])('%s: values at a rich CR are the medians of its SRD monsters', (ed) => {
    const read = ed === '2024' ? print2024.map((m) => readMonster(m, m.type)) : PRINT_2014.map((b) => readMonster(b, type2014.get(b.name)));
    for (const cr of EXPECTED[ed].rich_crs) {
      const pool = read.filter((m) => m.cr === cr && !/\bbeasts?\b/i.test(m.type));
      for (const s of STATS) {
        const xs = pool.map((m) => m[s]).filter((x) => x != null);
        expect([cr, s, EXPECTED[ed].by_cr[cr].typical[s]]).toEqual([cr, s, xs.length >= 3 ? median(xs) : null]);
      }
    }
  });
  test.each(['2024', '2014'])('%s: bands — typical sits inside its band with room on both sides, at every CR', (ed) => {
    const w = EXPECTED[ed].widths;
    expect(w.hp.low).toBeLessThan(1); expect(w.hp.high).toBeGreaterThan(1);
    for (const s of ['ac', 'atk', 'dc']) { expect(w[s].low).toBeLessThan(0); expect(w[s].high).toBeGreaterThan(0); }
    for (const cr of CR_KEYS) for (const s of STATS) {
      const t = EXPECTED[ed].by_cr[cr].typical[s]; if (t == null) continue;
      const b = bandFor(s, t, w[s]);
      expect(b.low).toBeLessThan(t); expect(b.high).toBeGreaterThan(t);
    }
  });
});

describe('balanceCheck on values', () => {
  const sheet = (over = {}) => ({ name: 'Test', cr: 4, hp: 80, ac: 15, sections: { Actions: [{ name: 'Claw', text: '*Melee Attack Roll:* +6, reach 5 ft. 10 (2d6 + 3) Slashing damage.' }, { name: 'Roar', text: '*Wisdom Saving Throw:* DC 13, each creature within 30 feet. *Failure:* The target has the Frightened condition.' }] }, ...over });
  const stat = (r, key) => r.stats.find((s) => s.key === key);
  const hpBand = bandFor('hp', EXPECTED['2024'].by_cr['4'].typical.hp, EXPECTED['2024'].widths.hp);
  test('a value inside its band is in; below and above are read against the CR\'s own band', () => {
    expect(stat(balanceCheck(sheet()), 'hp').verdict).toBe('in');
    expect(stat(balanceCheck(sheet({ hp: hpBand.low - 1 })), 'hp').verdict).toBe('below');
    expect(stat(balanceCheck(sheet({ hp: hpBand.high + 1 })), 'hp').verdict).toBe('above');
  });
  test('the source is the SRD at a rich CR and the card at a sparse one, with the count', () => {
    expect(balanceCheck(sheet()).source).toMatchObject({ kind: 'srd', n: EXPECTED['2024'].by_cr['4'].n });
    const sparse = balanceCheck(sheet({ cr: 12 }));
    expect(sparse.source).toMatchObject({ kind: 'card', n: EXPECTED['2024'].by_cr['12'].n });
    expect(stat(sparse, 'atk').band.typical).toBe(10);
  });
  test('the attack bonus and the save DC are read off the rows', () => {
    const r = balanceCheck(sheet());
    expect(stat(r, 'atk').value).toBe(6);
    expect(stat(r, 'dc').value).toBe(13);
  });
  test('a sheet with no saving throw reads "none" for the DC, never a failure', () => {
    const r = balanceCheck(sheet({ sections: { Actions: [{ name: 'Claw', text: '*Melee Attack Roll:* +6, reach 5 ft. 10 (2d6 + 3) Slashing damage.' }] } }));
    expect(stat(r, 'dc').verdict).toBe('none');
    expect(r.counts.below + r.counts.above).toBe(0);
  });
  test('a value that cannot be read, or a CR that cannot be read, is "unknown", never a failure', () => {
    expect(stat(balanceCheck(sheet({ hp: null })), 'hp').verdict).toBe('unknown');
    const r = balanceCheck(sheet({ cr: 99 }));
    expect(r.source).toBeNull();
    expect(r.stats.every((s) => s.verdict === 'unknown' || s.verdict === 'none')).toBe(true);
  });
  test('typical sits at the centre of the bar, each half scaled on its own, and a value past the band sits at the edge', () => {
    const band = { low: 15, typical: 17, high: 18 };
    expect(positionOf(17, band)).toBe(0.5);
    expect(positionOf(15, band)).toBe(0);
    expect(positionOf(16, band)).toBe(0.25);
    expect(positionOf(18, band)).toBe(1);
    expect(positionOf(19, band)).toBe(1);
    expect(positionOf(12, band)).toBe(0);
    expect(positionOf(18, { low: 13, typical: 18, high: 18 })).toBe(0.5);
    expect(positionOf(19, { low: 13, typical: 18, high: 18 })).toBe(1);
  });
  test('the offset from typical is a percent for hit points and points for the rest', () => {
    expect(offsetOf('hp', 165, { low: 138, typical: 172, high: 220 })).toEqual({ amount: 4, unit: 'percent', direction: 'under' });
    expect(offsetOf('ac', 19, { low: 15, typical: 17, high: 18 })).toEqual({ amount: 2, unit: 'points', direction: 'over' });
    expect(offsetOf('dc', 17, { low: 16, typical: 17, high: 18 })).toEqual({ amount: 0, unit: 'points', direction: 'at' });
  });
  test('each judged stat on a sheet carries its position and offset against its CR\'s typical', () => {
    const hp = stat(balanceCheck(sheet({ hp: hpBand.typical })), 'hp');
    expect(hp.band.typical).toBe(EXPECTED['2024'].by_cr['4'].typical.hp);
    expect(hp.position).toBe(0.5);
    expect(hp.offset.direction).toBe('at');
    const dc = stat(balanceCheck(sheet({ sections: { Actions: [{ name: 'Claw', text: '*Melee Attack Roll:* +6, reach 5 ft. 10 (2d6 + 3) Slashing damage.' }] } })), 'dc');
    expect(dc.position).toBeNull();
    expect(dc.offset).toBeNull();
  });
  test('a 2014 sheet is judged against the 2014 values', () => {
    const x = PRINT_2014_RAW.find((m) => m.name === 'Owlbear');
    const r = balanceCheck(as2014Page(x));
    expect(r.edition).toBe('2014');
    expect(r.source.n).toBe(EXPECTED['2014'].by_cr[r.cr].n);
  });
});

describe('SRD calibration: published monsters through the check', () => {
  const inside = (r) => !r.counts.below && !r.counts.above;
  const shares = (rs) => {
    const rich = rs.filter((r) => r.source?.kind === 'srd');
    return { rich: rich.length, richInside: rich.filter(inside).length, all: rs.length, allInside: rs.filter(inside).length };
  };
  test('2024: the measured shares, and no official monster has an arithmetic finding', () => {
    const rs = print2024.map((s) => balanceCheck(s, { edition: '2024' }));
    expect(shares(rs)).toEqual(CALIBRATION_2024);
    expect(rs.flatMap((r) => r.arithmetic ?? ['unreadable'])).toEqual([]);
  });
  test('2014: the measured shares, and no official monster has an arithmetic finding', () => {
    const rs = PRINT_2014_RAW.filter((x) => PRINT_2014.some((b) => b.name === x.name)).map(as2014Page).map((s) => balanceCheck(s, { edition: '2014' }));
    expect(shares(rs)).toEqual(CALIBRATION_2014);
    expect(rs.flatMap((r) => r.arithmetic ?? ['unreadable'])).toEqual([]);
  });
  test('the arithmetic rules are rules the linter has', () => {
    const src = fs.readFileSync(path.resolve(__dirname, '../lint.mjs'), 'utf8');
    for (const id of ARITHMETIC_RULES) expect(src).toMatch(new RegExp(`push\\('${id}'`));
  });
});

describe('the generated sample (the recorded forties)', () => {
  const REC = path.resolve(__dirname, '../../reskin/__tests__/fixtures/recordings');
  const sheets = ['gm40-2026-11-25', 'baseline-2026-11-25'].flatMap((d) => fs.readdirSync(path.join(REC, d)).map((f) => JSON.parse(fs.readFileSync(path.join(REC, d, f), 'utf8')).sheet).filter(Boolean));
  test('every sheet checks without an error, and no sheet with an attack roll reads its attack bonus as unknown', () => {
    for (const s of sheets) {
      const r = balanceCheck(s);
      const text = JSON.stringify(s.sections ?? s.actions ?? '');
      if (/Attack(?: Roll)?:\*?\s*\+\d/.test(text)) expect(r.stats.find((x) => x.key === 'atk').verdict).not.toBe('unknown');
      expect(r.arithmetic).not.toBeNull();
    }
    expect(sheets.length).toBeGreaterThan(70);
  });
  test('the measured share inside on every stat, at rich and sparse CRs', () => {
    const tally = {};
    for (const r of sheets.map((s) => balanceCheck(s))) {
      const k = `${r.edition} ${r.source?.kind ?? 'none'}`;
      tally[k] = tally[k] ?? [0, 0]; tally[k][1] += 1; if (!r.counts.below && !r.counts.above) tally[k][0] += 1;
    }
    expect(tally).toEqual(GENERATED_SAMPLE);
  });
});

// Measured on 2 December, pasted from the first run (the brief: "report the share that do"). "Inside" is inside the
// band on every judged stat; rich counts every published monster at a rich CR, beasts included (a beast sheet is judged
// too). 2014 sparse is low because the generator's 2014 path builds to the DMG table, not the 2018 card.
const CALIBRATION_2024 = { all: 329, allInside: 194, rich: 224, richInside: 139 };
const CALIBRATION_2014 = { all: 327, allInside: 171, rich: 202, richInside: 118 };
const GENERATED_SAMPLE = { '2014 card': [5, 14], '2014 srd': [16, 20], '2024 card': [20, 23], '2024 srd': [17, 23] };
