/**
 * THE BALANCE CHECK (Release 1 of the maker brief, 13 December; the owner's expected-values brief, 2 December).
 * Return values and data only; the page's wording is reviewed by hand. The categories are the brief's: source
 * selection, values, bands, SRD calibration, the generated sample.
 */
import fs from 'node:fs';
import path from 'node:path';
import EXPECTED from '@/data/expected-values.json';
import { balanceCheck, ARITHMETIC_RULES, positionOf, offsetOf } from '../balance-check.mjs';
import { buildExpectedValues, bandFor, readMonster, judge, scoreOf, levelOf, beyondOf, CR_KEYS, RICH_MIN, STATS, LEGENDARY_DAMAGE } from '../expected-values.mjs';
import { lintStatblock } from '../lint.mjs';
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
    expect(t('2024', '0')).toEqual({ ac: 13, hp: 3, atk: 2, dc: 9, dpr: 1 });
    expect(t('2024', '12')).toEqual({ ac: 18, hp: 195, atk: 10, dc: 17, dpr: 78 });
    expect(t('2024', '26')).toEqual({ ac: 23, hp: 615, atk: 17, dc: 24, dpr: 162 });
    // 2018 card: HP three times damage; CR 0 takes the smallest listed damage, 1 (the owner's ruling)
    expect(t('2014', '0')).toEqual({ ac: 13, hp: 3, atk: 4, dc: 11, dpr: 1 });
    expect(t('2014', '1/8')).toEqual({ ac: 13, hp: 9, atk: 4, dc: 11, dpr: 3 });
    expect(t('2014', '12')).toEqual({ ac: 17, hp: 180, atk: 10, dc: 17, dpr: 60 });
    // 2014 at CR 21 and up takes the 2024 card's hit points (the owner, 2 December); the rest stays the 2018 card
    expect(t('2014', '24')).toEqual({ ac: 21, hp: 515, atk: 16, dc: 23, dpr: 120 });
    expect(EXPECTED['2014'].by_cr['24'].hp_from).toBe('2024-card');
    expect(EXPECTED['2014'].by_cr['20'].hp_from).toBeUndefined();
  });
  test.each(['2024', '2014'])('%s: values at a rich CR are the medians of its SRD monsters', (ed) => {
    const read = ed === '2024' ? print2024.map((m) => readMonster(m, m.type, '2024')) : PRINT_2014.map((b) => readMonster(b, type2014.get(b.name), '2014'));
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
    for (const s of ['hp', 'dpr']) { expect(w[s].unit).toBe('ratio'); expect(w[s].low).toBeLessThan(1); expect(w[s].high).toBeGreaterThan(1); }
    // the owner's ruling: attack bonus and save DC are normal within 2 points; the measured width is kept, named
    for (const s of ['atk', 'dc']) { expect([w[s].low, w[s].high, w[s].ruled]).toEqual([-2, 2, true]); expect(w[s].measured.n).toBeGreaterThan(50); }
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
    expect(r.stats.filter((x) => x.verdict === 'below' || x.verdict === 'above').map((x) => x.key)).not.toContain('dc');
    expect(r.badges.offense).not.toBeNull(); // accuracy is the attack bonus alone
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

describe('the scoring: Defense, Offense, Overall', () => {
  const T = EXPECTED['2024']; const cr = '5'; const typ = T.by_cr[cr].typical;
  const band = (k, t = typ[k]) => bandFor(k, t, T.widths[k]);
  const at = (where) => Object.fromEntries(STATS.map((k) => [k, where(k, band(k))]));
  test('a sheet on typical everywhere scores 0 and reads on target', () => {
    const j = judge({ ...at((k, b) => b.typical), legendary: false }, T, cr);
    for (const b of ['defense', 'offense', 'overall']) expect(j.badges[b]).toEqual({ score: 0, level: 'on' });
  });
  test('a sheet at the top of every band scores +1 and reads "runs hot" (over), on both halves and overall', () => {
    const j = judge({ ...at((k, b) => b.high), legendary: false }, T, cr);
    for (const x of j.stats) expect([x.key, x.verdict, x.score]).toEqual([x.key, 'in', 1]);
    for (const b of ['defense', 'offense', 'overall']) expect(j.badges[b].level).toBe('over');
  });
  test('a glass cannon (offense high, defense low by the same amount) reads on target overall', () => {
    const v = { hp: band('hp').low, ac: band('ac').low, atk: band('atk').high, dc: band('dc').high, dpr: band('dpr').high, legendary: false };
    const j = judge(v, T, cr);
    expect(j.badges.defense.level).toBe('under');
    expect(j.badges.offense.level).toBe('over');
    expect(j.badges.overall).toEqual({ score: 0, level: 'on' });
  });
  test('the levels: up to 0.5 on target, under 1 slightly, 1 and beyond under or over', () => {
    expect([0, 0.5, -0.5, 0.51, -0.99, 1, -1, 2.5].map(levelOf)).toEqual(['on', 'on', 'on', 'slightly-over', 'slightly-under', 'over', 'under', 'over']);
    expect(scoreOf(17, { low: 15, typical: 17, high: 19 })).toBe(0);
    expect(scoreOf(21, { low: 15, typical: 17, high: 19 })).toBe(2); // not clamped: outside the band scores beyond 1
  });
  test('a badge whose stats cannot all be read is null; Overall needs both', () => {
    const j = judge({ ...at((k, b) => b.typical), dpr: null, legendary: false }, T, cr);
    expect(j.badges.offense).toBeNull();
    expect(j.badges.overall).toBeNull();
    expect(j.badges.defense).toEqual({ score: 0, level: 'on' });
  });
  test('a legendary sheet at a sparse CR is judged against 25% more damage; at a rich CR, against the median', () => {
    const sparse = (legendary) => judge({ hp: 195, ac: 18, atk: 10, dc: 17, dpr: 78, legendary }, T, '12').stats.find((x) => x.key === 'dpr').band.typical;
    expect(sparse(false)).toBe(78);
    expect(sparse(true)).toBe(78 * LEGENDARY_DAMAGE);
    const rich = (legendary) => judge({ ...at((k, b) => b.typical), legendary }, T, cr).stats.find((x) => x.key === 'dpr').band.typical;
    expect(rich(true)).toBe(rich(false));
  });
});

describe('a caster whose damage reads far under', () => {
  const at6 = (sections) => balanceCheck({ name: 'T', cr: 6, hp: 120, ac: 15, sections }, { edition: '2024' });
  const dagger = { name: 'Dagger', text: '*Melee Attack Roll:* +5, reach 5 ft. 4 (1d4 + 2) Piercing damage.' };
  // THE CASTER CAVEAT (3 December, the owner: "Go with a"): the verdict stands, flagged; it used to be "not enough info"
  test('a caster none of whose spells is priced, reading under, keeps "below" with the flag, and Offense and Overall are judged; without the Spellcasting row the same verdict has no flag', () => {
    const caster = at6({ Actions: [dagger, { name: 'Spellcasting', text: 'The mage casts one of the following spells.' }] });
    const dpr = caster.stats.find((x) => x.key === 'dpr');
    expect([dpr.verdict, dpr.spellsNotCounted]).toEqual(['below', true]);
    expect(caster.badges.offense).not.toBeNull();
    expect(caster.badges.overall).not.toBeNull();
    const fighter = at6({ Actions: [dagger] }).stats.find((x) => x.key === 'dpr');
    expect([fighter.verdict, fighter.spellsNotCounted]).toEqual(['below', undefined]);
  });
  test('no flag on a caster inside or above the band, nor on a caster whose spells are priced', () => {
    const hard = { name: 'Greatsword', text: '*Melee Attack Roll:* +7, reach 5 ft. 40 (8d6 + 12) Slashing damage.' };
    const spell = { name: 'Spellcasting', text: 'The mage casts one of the following spells.' };
    expect(at6({ Actions: [hard, spell] }).stats.find((x) => x.key === 'dpr').spellsNotCounted).toBeUndefined();
    const priced = balanceCheck(as2014Page(PRINT_2014_RAW.find((m) => m.name === 'Mage')), { edition: '2014' }).stats.find((x) => x.key === 'dpr');
    expect(priced.spellsNotCounted).toBeUndefined();
  });
  test('the flag carries the spells the read could not price, by name', () => {
    const caster = at6({ Actions: [dagger, { name: 'Spellcasting', text: 'The mage casts one of the following spells:\n- **At Will:** *Lightning Lure*, *Unseen Servant*' }] });
    const dpr = caster.stats.find((x) => x.key === 'dpr');
    expect(dpr.spellsNotCounted).toBe(true);
    expect(dpr.unpricedSpells.length).toBeGreaterThan(0);
  });
  test('the three SRD monsters that gain a verdict, with their Overall levels (Fable\'s measurement of 3 December)', () => {
    const at = (ed, name) => balanceCheck(ed === '2024' ? print2024.find((m) => m.name === name) : as2014Page(PRINT_2014_RAW.find((m) => m.name === name)), { edition: ed });
    const got = [['2024', 'Couatl'], ['2024', 'Glabrezu'], ['2014', 'Gynosphinx']].map(([ed, n]) => { const r = at(ed, n); return [n, r.stats.find((x) => x.key === 'dpr').spellsNotCounted, r.badges.offense?.level, r.badges.overall?.level]; });
    // 8 December: the Gynosphinx's legendary Claw Attack is counted (the 2014 legendary attacks order), so its damage reads
    // inside the band (26 → 65, typical 69) and the caveat for a caster reading under no longer applies
    // 11 December (stage 6 Part B): the Couatl's damage is unchanged (11), but the 2024 band's low edge moved 0.62 → 0.69
    // of typical with the rebuilt widths, so its Offense reads slightly under
    // 27 December (the homebrew order): the 2024 damage band's low edge moved 0.69 → 0.65 of typical with the rebuilt
    // widths, and the Couatl's Offense reads on target again (its damage, 11, is unchanged)
    // 28 December (the uses-a-row order): the Glabrezu's "and uses Pummel or Spellcasting" adds Pummel (32 → 47, typical
    // 60), so the caveat for a caster reading under no longer applies to it; the 2024 CR 4 damage typical rose 26 → 28 with
    // the Succubus's move, and the Couatl's Offense reads slightly under again (its damage, 11, is unchanged; Overall holds)
    expect(got).toEqual([['Couatl', true, 'slightly-under', 'on'], ['Glabrezu', undefined, 'on', 'on'], ['Gynosphinx', undefined, 'on', 'on']]);
  });
  test('a caster whose spells are priced is judged on its best three rounds, and the page gets the rounds that made it', () => {
    const r14 = balanceCheck(as2014Page(PRINT_2014_RAW.find((m) => m.name === 'Mage')), { edition: '2014' });
    // 61 → 66 with the upcast order (27 December): its 4th-level slots cast Fireball at level 4
    expect(r14.stats.find((x) => x.key === 'dpr')).toMatchObject({ value: 66 });
    expect(r14.stats.find((x) => x.key === 'dpr').verdict).not.toBe('unknown');
    expect(r14.damageWorking.rounds.map((r) => r.label)).toEqual(['Cone of Cold', 'Fireball at level 4', 'Fireball at level 4']);
    const r24 = balanceCheck(print2024.find((m) => m.name === 'Mage'), { edition: '2024' });
    expect(r24.badges.overall.level).toBe('on');
  });
  test('one stat far out (beyond twice its band, short of zone 3) sets its side alone: 70 hit points at 2024 CR 10', () => {
    const T = EXPECTED['2024']; const t = T.by_cr['10'].typical; const b = (k) => bandFor(k, t[k], T.widths[k]);
    const j = judge({ hp: 70, ac: b('ac').high, atk: t.atk, dc: null, dpr: t.dpr, legendary: false }, T, '10');
    expect(j.stats.find((x) => x.key === 'hp')).toMatchObject({ verdict: 'below' }); // 70 of 165 is above a third: not zone 3
    expect(j.stats.find((x) => x.key === 'hp').score).toBeLessThan(-2);
    expect(j.badges.defense.level).toBe('under');
    expect(j.badges.overall.level).toBe('under');
    // a stat just outside its band does not take over: it is averaged, as before
    const near = judge({ hp: Math.floor(b('hp').low) - 1, ac: b('ac').high, atk: t.atk, dc: null, dpr: t.dpr, legendary: false }, T, '10');
    expect(near.badges.defense.level).toBe('on');
  });
});

describe('zone 3, "beyond the books" (the owner, 2 December)', () => {
  test('the lines, by value: just inside is not zone 3, just past is, both directions', () => {
    const t = 105;
    expect([beyondOf('hp', 32, t), beyondOf('hp', 31, t)]).toEqual([null, 'far-below']); // 30% of 105 is 31.5
    expect([beyondOf('hp', 262, t), beyondOf('hp', 263, t)]).toEqual([null, 'far-above']); // two and a half times is 262.5
    expect([beyondOf('ac', 23, 15), beyondOf('ac', 24, 15), beyondOf('ac', 7, 15), beyondOf('ac', 6, 15)]).toEqual([null, 'far-above', null, 'far-below']);
    expect([beyondOf('atk', 11, 7), beyondOf('atk', 12, 7), beyondOf('atk', 3, 7), beyondOf('atk', 2, 7)]).toEqual([null, 'far-above', null, 'far-below']);
    // save DC: more than 4 over, more than 6 under (the owner's decision 1, 3 December: the Tarrasque is 6 under)
    expect([beyondOf('dc', 19, 15), beyondOf('dc', 20, 15), beyondOf('dc', 9, 15), beyondOf('dc', 8, 15)]).toEqual([null, 'far-above', null, 'far-below']);
  });
  const T24 = EXPECTED['2024']; const T14 = EXPECTED['2014'];
  const typicalAt = (T, cr) => ({ ...T.by_cr[cr].typical, legendary: false });
  test('the limits: damage per round is never zone 3; below CR 1 nothing is; CR 0 still flags nothing', () => {
    const v = typicalAt(T24, '5');
    expect(judge({ ...v, dpr: v.dpr * 10 }, T24, '5').stats.find((x) => x.key === 'dpr').verdict).toBe('above');
    expect(judge({ ...v, dpr: v.dpr / 10 }, T24, '5').badges.overall.level).not.toBe('unbalanced');
    const half = typicalAt(T24, '1/2');
    expect(judge({ ...half, hp: Math.round(half.hp * 0.15) }, T24, '1/2').stats.find((x) => x.key === 'hp').verdict).toBe('below');
    expect(judge({ ...typicalAt(T24, '0'), hp: 1 }, T24, '0').badges.overall).toBeNull();
  });
  test('one zone 3 stat makes Overall unbalanced and names it, however good the other side is', () => {
    const v = typicalAt(T24, '5'); const b = (k) => bandFor(k, v[k], T24.widths[k]);
    const j = judge({ ...v, hp: 20, atk: b('atk').high, dc: b('dc').high, dpr: b('dpr').high }, T24, '5');
    expect(j.badges.defense).toMatchObject({ level: 'far-under', stat: 'hp' });
    expect(j.badges.overall).toMatchObject({ level: 'unbalanced', stat: 'hp', direction: 'under' });
    expect(j.badges.offense.level).toBe('over'); // the other side keeps its own reading
  });
  test('with zone 3 stats on both sides, Overall names the one furthest out in band widths', () => {
    const v = typicalAt(T24, '5');
    const j = judge({ ...v, hp: 31, atk: v.atk + 9 }, T24, '5'); // hit points just past the line; attack 9 over, 4.5 band widths
    expect(j.badges.defense.level).toBe('far-under');
    expect(j.badges.offense.level).toBe('far-over');
    expect(j.badges.overall).toMatchObject({ level: 'unbalanced', stat: 'atk', direction: 'over' });
  });
  test('the owner\'s ladder: a 2014 CR 10 sheet (typical 150 hit points, armor class 2 over, the rest typical)', () => {
    const v = { ...typicalAt(T14, '10'), ac: T14.by_cr['10'].typical.ac + 2 };
    const read = (hp) => { const j = judge({ ...v, hp }, T14, '10'); return [hp, j.badges.defense.level, j.badges.overall.level]; };
    expect([75, 55, 40, 22].map(read)).toEqual([[75, 'on', 'on'], [55, 'slightly-under', 'on'], [40, 'far-under', 'unbalanced'], [22, 'far-under', 'unbalanced']]);
  });
  test.each(['2024', '2014'])('%s: no SRD monster at CR 1 or higher is in zone 3 (so the page\'s sentence is true), and the full SRD count is stored', (ed) => {
    expect(EXPECTED[ed].srd.unbalanced).toEqual([]);
    expect(EXPECTED[ed].srd.count).toBe({ 2024: 330, 2014: 317 }[ed]); // the data orders of 15 December: 2024 gains the Octopus; 2014 loses ten non-SRD monsters
    expect(EXPECTED[ed].beyond.measured_extremes.hp.low).toBeGreaterThan(0);
  });
});

describe('the two corners', () => {
  test('a CR 0 sheet flags nothing and has no badges, and carries the published range', () => {
    const r = balanceCheck({ name: 'Mote', cr: 0, hp: 40, ac: 25, sections: { Actions: [{ name: 'Zap', text: '*Melee Attack Roll:* +12, reach 5 ft. 30 (5d10 + 2) Force damage.' }] } });
    expect(r.counts.below + r.counts.above).toBe(0);
    expect(r.badges).toEqual({ defense: null, offense: null, overall: null });
    expect(r.unflagged.hp).toEqual(EXPECTED['2024'].by_cr['0'].unflagged.hp);
    expect(r.stats.find((x) => x.key === 'hp').offset.direction).toBe('over'); // the rows still say where it sits
  });
  test('a 2014 CR 24 sheet is judged against the 2024 card\'s hit points, and says so', () => {
    const x = PRINT_2014_RAW.find((m) => m.name === 'Ancient Red Dragon');
    const r = balanceCheck(as2014Page(x));
    expect(r.stats.find((s) => s.key === 'hp').band.typical).toBe(515);
    expect(r.source.hpFrom).toBe('2024-card');
  });
});

describe('a finding carries its place and its number', () => {
  test('an hp-formula finding carries the formula\'s average; an entry-scoped finding carries its section and entry', () => {
    const r = balanceCheck({ name: 'Test', cr: 4, hp: 50, hp_formula: '13d8 + 26', ac: 15, stats: { STR: 16, DEX: 12, CON: 14, INT: 6, WIS: 10, CHA: 8 }, pb: 2,
      sections: { Actions: [{ name: 'Claw', text: '*Melee Attack Roll:* +5, reach 5 ft. 20 (2d6 + 3) Slashing damage.' }] } });
    const hp = r.arithmetic.find((a) => a.rule === 'hp-formula');
    expect(hp.expected).toBe(84);
    const dice = r.arithmetic.find((a) => a.rule === 'damage-dice');
    expect(dice.loc).toEqual({ section: 'Actions', entry: 'Claw' }); // the linter names the entry
    expect(dice.expected).toBe(10);
  });
});

describe('SRD calibration: published monsters through the check', () => {
  const inside = (r) => !r.counts.below && !r.counts.above;
  const shares = (rs) => {
    const rich = rs.filter((r) => r.source?.kind === 'srd');
    return { rich: rich.length, richInside: rich.filter(inside).length, all: rs.length, allInside: rs.filter(inside).length };
  };
  const overallTally = (rs) => { const o = {}; for (const r of rs) { if (r.cr === '0') continue; const l = r.badges.overall?.level ?? 'unknown'; o[l] = (o[l] ?? 0) + 1; } return o; };
  const pages = {
    2024: () => print2024.map((s) => balanceCheck(s, { edition: '2024' })),
    2014: () => PRINT_2014_RAW.filter((x) => PRINT_2014.some((b) => b.name === x.name)).map(as2014Page).map((s) => balanceCheck(s, { edition: '2014' })),
  };
  test.each(['2024', '2014'])('%s: the measured shares, and no official monster has an arithmetic finding', (ed) => {
    const rs = pages[ed]();
    expect(shares(rs)).toEqual(CALIBRATION[ed]);
    expect(rs.flatMap((r) => r.arithmetic ?? ['unreadable'])).toEqual([]);
  });
  test.each(['2024', '2014'])('%s: Overall is on target for at least 7 in 10 published monsters, and the page agrees with the stored counts', (ed) => {
    const t = overallTally(pages[ed]());
    expect(t).toEqual(EXPECTED[ed].srd.overall);
    const n = Object.values(t).reduce((a, b) => a + b, 0);
    expect(t.on / n).toBeGreaterThanOrEqual(0.7);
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

// Measured on 2 December, pasted from the first run (the brief: "report the share that do"); re-measured the same day with
// damage per round as a fifth stat and the ruled ±2 for attack bonus and save DC. "Inside" is inside the band on every
// judged stat; rich counts every published monster at a rich CR, beasts included (a beast sheet is judged
// too). 2014 sparse is low because the generator's 2014 path builds to the DMG table, not the 2018 card.
// allInside moved 217 → 216 (2024) and 183 → 182 (2014) on 3 December: a caster whose spells are not priced and whose
// damage reads under now reads "under" with a caveat, not "not enough info" (Glabrezu; Gynosphinx)
// allInside 216 → 217 and richInside 135 → 136 (2024) on 7 December: damage per round counts a save the Multiattack uses
// (scripts/smoke-evidence/HANDOFF-unlimited-saves-report-2026-12-07.md), and the Vampire Spawn reads inside the band
// allInside 182 → 183 (2014) on 8 December: 2014's legendary attacks written as text are counted (the 2014 legendary
// attacks order); the Androsphinx and Gynosphinx come up into the band, the Adult White Dragon goes over it
// On 11 December (stage 6 Part B; scripts/smoke-evidence/HANDOFF-generator-fields-part-b-report-2026-12-11.md): a row the
// page's reader reads is priced by its fields, so a typed "one with its bite and two with its claws" is priced attack by
// attack. 2014 allInside 183 → 190 and richInside 104 → 108 (its over-read mixed routines come down into the band);
// 2024 richInside 136 → 135 (the band's low edge moved 0.62 → 0.69 of typical with the rebuilt widths)
// 11 December, later (stage 6 Part E: a Multiattack that swaps in another attack is priced): 2024 allInside 217 → 216 and
// richInside 135 → 134. CR 2's typical damage goes back from 16 to 15 (the Wererat reads 14), so the Merrow and the
// Saber-Toothed Tiger (22) step just outside the band and the Sea Hag (11) steps inside
// 15 December (the 2014 data order): the SRD 5.1 file corrected from the PDF and its ten non-SRD monsters taken out.
// 2014 all 327 → 317 and allInside 190 → 178; rich 202 → 183 and richInside 108 → 94, because CR 6 fell to nine
// non-beasts (the Cyclops was one of the ten) and takes the business card now, and the corrected sheets (the Gold
// Dragon Wyrmling had no actions, the Horned Devil 148 hit points, twelve monsters no reactions) read their print figures
// 15 December (the 2024 data order): the Octopus added, at CR 0 and inside: 2024 all 329 → 330, allInside 216 → 217
// 27 December (the homebrew order, typical rebuilt): 2024 inside 217 → 225 (rich 134 → 141), as spell save DCs, bonus-action
// attacks and every spellcasting row are read; 2014 178 → 170 (rich 94 → 89), its damage band's high edge 1.40 → 1.35 of
// typical and seven 2014 monsters reading more damage (scripts/smoke-evidence/HANDOFF-balance-check-homebrew-report-2026-12-27.md)
// 27 December (the upcast order, typical rebuilt again): 2014 inside 170 → 180 (rich 89 → 96), its damage band back to
// 0.56–1.38 of typical as published casters read their slots at the slot's level
// 2024 allInside 226 since the uses-a-row order (28 December)
const CALIBRATION = { 2024: { all: 330, allInside: 226, rich: 224, richInside: 140 }, 2014: { all: 317, allInside: 170, rich: 183, richInside: 90 } };
// 28 December, last (the legendary attacks and Roll20 order): the Tarrasques, Mummy Lord, Vampire and Kraken priced with their
// legendary attacks; inside every band 2024 223 → 225, 2014 169 → 170.
// 28 December, later (the Multiattack gaps order): 2014 rich CRs inside every band 89 → 90.
// 28 December (the Multiattack routine order): a Multiattack priced by its parts. The misread Wyvern, Tarrasque and the rest
// had widened the damage band; read right, the band narrows (2014 high edge 1.38 → 1.33 of typical, 2024 low 0.65 → 0.67,
// 2014 CR 5 typical 29 → 26), so more published monsters sit just over it: 2024 225 → 223 of 330, 2014 180 → 169 of 317.
// Re-measured 4 December on the forties re-recorded with the generator on the business cards: 2014 card 7 → 8 of 14 and
// 2014 srd 17 → 18 of 20. The six 2014 sheets still outside at card CRs are not built to the budget: three casters whose
// spell lists read above, two print bodies (Hydra, Stone Giant) on print's own numbers, and an ooze at AC 10.
// 11 December (stage 6 Part B): 2024 card 19 → 20 of 23 (the Pit Fiend's typed Multiattack reads 113, inside its band);
// 2014 srd 18 → 17 of 20 (the 2014 band's high edge moved 1.45 → 1.40 of typical with the rebuilt widths)
// 15 December (the 2014 data order): 2014 CR 6 takes the business card (nine SRD 5.1 non-beasts there now), so four
// recorded 2014 sheets at CR 6 are judged on the card, all four inside: 2014 card 8 → 12 of 14 → 18, 2014 srd 17 of 20 →
// 14 of 16; the 2014 sheets inside overall go 25 → 26 of 34
// 27 December (the homebrew order): 2014 srd 14 → 13 of 16, the recorded 2014 Owlbear (28 damage at CR 3, unchanged) now
// just above the rebuilt band (high edge 28 → 27)
const GENERATED_SAMPLE = { '2014 card': [12, 18], '2014 srd': [13, 16], '2024 card': [20, 23], '2024 srd': [19, 23] };
