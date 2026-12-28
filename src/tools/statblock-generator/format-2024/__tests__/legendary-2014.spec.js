/**
 * DAMAGE PER ROUND COUNTS 2014'S LEGENDARY ATTACKS (the 2014 legendary attacks order, 8 December;
 * scripts/smoke-evidence/HANDOFF-2014-legendary-attacks-report-2026-12-08.md, the order's section 5, tests 1 to 6).
 * Numbers only. The "before" figures were written on the code before the change.
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import SRD24 from '@/data/srd52-monsters.json';
import EXPECTED from '@/data/expected-values.json';
import { PRINT_2014_RAW, legacyToBlock } from '../../reskin/print-2014.mjs';
import { balanceCheck } from '../balance-check.mjs';
import { writeFieldRows, inlineForPage } from '../row-fields.mjs';
import { useAttackChoices, newUseAttackState, useAttackValue, applyLegendary } from '../legendary-edit.mjs';
import { dprAfterDataOrder2014, evAfterDataOrder2014, dprAfterDataOrder2024, dprAfterHomebrewOrder, recordedAfterHomebrewOrder, evAfterHomebrewOrder } from './srd-data-orders.mjs'; // the 2014 and 2024 data orders of 15 December

const clone = (x) => JSON.parse(JSON.stringify(x));
const ROOT = path.resolve(__dirname, '../../../../..');
const BEFORE = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/dpr-before-2014-legendary-2026-12-08.json'), 'utf8'));
const PINNED = JSON.parse(fs.readFileSync(path.join(ROOT, 'tests/fixtures/statblock-recorded-sheets.json'), 'utf8'));
const REC = path.resolve(__dirname, '../../reskin/__tests__/fixtures/recordings');
const SRD = (Array.isArray(SRD24) ? SRD24 : Object.values(SRD24)).filter((m) => m.sections);
const dprOf = (s, ed) => balanceCheck(s, { edition: ed }).stats.find((x) => x.key === 'dpr').value;

/** the order's section 2: these move, to these figures, and nothing else does */
const MOVES_2014 = {
  Aboleth: 81, 'Adult Black Dragon': 123, 'Adult Blue Dragon': 138, 'Adult Brass Dragon': 109, 'Adult Bronze Dragon': 128,
  'Adult Copper Dragon': 115, 'Adult Gold Dragon': 133, 'Adult Green Dragon': 130, 'Adult Red Dragon': 145, 'Adult Silver Dragon': 128,
  'Adult White Dragon': 123, 'Ancient Black Dragon': 152, 'Ancient Blue Dragon': 175, 'Ancient Brass Dragon': 126, 'Ancient Bronze Dragon': 153,
  'Ancient Copper Dragon': 131, 'Ancient Gold Dragon': 146, 'Ancient Green Dragon': 160, 'Ancient Red Dragon': 188, 'Ancient Silver Dragon': 144,
  'Ancient White Dragon': 155, Androsphinx: 107, Gynosphinx: 65,
};
const MOVES_RECORDED = { 'baseline-2026-11-25/19-ancient-gold-dragon.json': 146 };
// STAGE 6 PART B (11 December) moved 114 sheets on purpose: a row the page's reader reads is priced by its fields
// (scripts/smoke-evidence/HANDOFF-generator-fields-part-b-report-2026-12-11.md). They read the figures it names.
const PART_B = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/dpr-moves-read-rows-2026-12-11.json'), 'utf8'));
// STAGE 6 PART E (11 December) moved five more on purpose: a Multiattack that swaps in another attack is priced
// (scripts/smoke-evidence/HANDOFF-generator-fields-part-e-report-2026-12-11.md)
const PART_E = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/dpr-moves-swap-2026-12-11.json'), 'utf8'));

describe('1 to 3. only the sheets the order names move', () => {
  test('1. SRD 2014: the 23 read their new figures; the other 304 read what they read before', () => {
    const now = {};
    for (const x of PRINT_2014_RAW) { const b = legacyToBlock(x); if (!Number.isFinite(b.cr) || !(b.hp > 0)) continue; now[x.name] = dprOf(b, '2014'); }
    expect(now).toEqual(dprAfterHomebrewOrder('2014', dprAfterDataOrder2014({ ...BEFORE.srd2014, ...MOVES_2014, ...PART_B.srd2014 })));
  });
  test('2. SRD 2024: every monster reads what it read before', () => {
    expect(Object.fromEntries(SRD.map((m) => [m.name, dprOf(clone(m), '2024')]))).toEqual(dprAfterHomebrewOrder('2024', dprAfterDataOrder2024({ ...BEFORE.srd2024, ...PART_B.srd2024, ...PART_E.srd2024 })));
  });
  test('3. the recorded sheets: the canary forty\'s Ancient Gold Dragon reads 146; the other 79 read what they read before', () => {
    const now = {};
    for (const key of Object.keys(BEFORE.recorded)) { const s = JSON.parse(fs.readFileSync(path.join(REC, key), 'utf8')).sheet; now[key] = dprOf(s, s.sections ? '2024' : '2014'); }
    expect(now).toEqual(recordedAfterHomebrewOrder({ ...BEFORE.recorded, ...MOVES_RECORDED, ...PART_B.recorded }));
  });
});

describe('4. a form-made row and the same row typed by hand read the same', () => {
  test.each([['uses Rapier', 1, 126], ['uses Rapier, costing 2', 2, 84]])('Captain Iress Vane %s: %i both ways', (_, cost, dpr) => {
    const s = clone(PINNED.iress.sheet);
    const row = applyLegendary(s, useAttackValue(s, { ...newUseAttackState(s), row: useAttackChoices(s).find((c) => c.name === 'Rapier').id, name: 'Lunge', cost }));
    writeFieldRows(s, '2014', inlineForPage(s));
    expect(dprOf(s, '2014')).toBe(dpr);
    delete row.fields; // the same sentence, typed by hand
    expect(dprOf(s, '2014')).toBe(dpr);
  });
});

describe('5. a legendary row the reader does not read is priced as before', () => {
  test('print 2014\'s Wing Attack (a save with its area in a free sentence) is still the dragon\'s legendary option once its Tail Attack is gone', () => {
    const raw = clone(PRINT_2014_RAW.find((m) => m.name === 'Adult Red Dragon'));
    raw.legendary_actions = raw.legendary_actions.filter((e) => !/^Tail Attack/.test(e.name));
    // 109 until stage 6 Part B (11 December): the routine, "one with its bite and two with its claws", is now priced
    // attack by attack where it was read as three bites; the Wing Attack is still the legendary option it was
    expect(dprOf(legacyToBlock(raw), '2014')).toBe(94);
  });
});

describe('6. the typical figures and band widths do not move', () => {
  // damage per round's typicals and width moved on purpose with stage 6 Part B (11 December; pinned in
  // read-rows-priced.spec.js): this order's claim is about everything else
  test('the expected-values file is what the corpora build, and its typicals and widths are those of the day before (damage per round aside, since stage 6 Part B)', () => {
    const before = evAfterHomebrewOrder(evAfterDataOrder2014(JSON.parse(execFileSync('git', ['show', '9237ec47:src/data/expected-values.json'], { cwd: ROOT }).toString())));
    const noDpr = (o) => Object.fromEntries(Object.entries(o).filter(([k]) => k !== 'dpr'));
    for (const ed of ['2014', '2024']) {
      expect(noDpr(EXPECTED[ed].widths)).toEqual(noDpr(before[ed].widths));
      const typ = (f) => Object.fromEntries(Object.entries(f[ed].by_cr).map(([k, v]) => [k, v.typical && noDpr(v.typical)]));
      expect(typ(EXPECTED)).toEqual(typ(before));
    }
  });
});
