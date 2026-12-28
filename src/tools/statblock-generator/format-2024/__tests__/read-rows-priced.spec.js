/**
 * A ROW THE PAGE'S READER READS IS PRICED BY ITS FIELDS (stage 6, Part B; the owner's yes of 11 December;
 * scripts/smoke-evidence/HANDOFF-generator-fields-part-b-report-2026-12-11.md, scripts/smoke-evidence/HANDOFF-generator-fills-fields-order-2026-12-11.md
 * section 6, tests 1 to 4). Numbers only. The "before" figures were written on the code before the change; the moves
 * are Part A's table (scripts/smoke-evidence/HANDOFF-generator-fields-part-a-report-2026-12-11.md, section 6) less the five
 * monsters whose Multiattack swaps in another attack.
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import SRD24 from '@/data/srd52-monsters.json';
import EXPECTED from '@/data/expected-values.json';
import { PRINT_2014_RAW, legacyToBlock } from '../../reskin/print-2014.mjs';
import { balanceCheck } from '../balance-check.mjs';
import { bestThreeRounds } from '../spell-damage.mjs';
import { readSheet, ensureRowIds } from '../row-fields.mjs';
import { multiattackState, applyMultiattack } from '../multiattack-edit.mjs';
import { dprAfterDataOrder2014, evAfterDataOrder2014, dprAfterDataOrder2024, dprAfterHomebrewOrder, recordedAfterHomebrewOrder, evAfterHomebrewOrder } from './srd-data-orders.mjs'; // the 2014 and 2024 data orders of 15 December

const clone = (x) => JSON.parse(JSON.stringify(x));
const ROOT = path.resolve(__dirname, '../../../../..');
const BEFORE = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/dpr-before-read-rows-2026-12-11.json'), 'utf8'));
const MOVES = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/dpr-moves-read-rows-2026-12-11.json'), 'utf8'));
// STAGE 6 PART E (11 December) moved five more on purpose: a Multiattack that swaps in another attack is priced
// (scripts/smoke-evidence/HANDOFF-generator-fields-part-e-report-2026-12-11.md)
const PART_E = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/dpr-moves-swap-2026-12-11.json'), 'utf8'));
const PINNED = JSON.parse(fs.readFileSync(path.join(ROOT, 'tests/fixtures/statblock-recorded-sheets.json'), 'utf8'));
const REC = path.resolve(__dirname, '../../reskin/__tests__/fixtures/recordings');
const SRD = (Array.isArray(SRD24) ? SRD24 : Object.values(SRD24)).filter((m) => m.sections);
const edOf = (s) => (s.sections ? '2024' : '2014');
const dprOf = (s, ed = edOf(s)) => balanceCheck(s, { edition: ed }).stats.find((x) => x.key === 'dpr').value;
const srd = (name) => clone(SRD.find((m) => m.name === name));
// print 2014 in the page's own 2014 shape (as balance-check.spec.js builds it): the Multiattack form reads 2014 sheets there
const as2014Page = (x) => ({ ...x, attributes: `STR ${x.str} (+0), DEX ${x.dex} (+0), CON ${x.con} (+0), INT ${x.int} (+0), WIS ${x.wis} (+0), CHA ${x.cha} (+0)`, type_and_alignment: `${x.size} ${x.type}, ${x.alignment}` });

describe('1. exactly the sheets Part A named move, to its figures', () => {
  test('SRD 2014, SRD 2024 and the 80 recorded sheets: 77, 34 and 3 move; every other sheet reads what it read before', () => {
    const now = { srd2014: {}, srd2024: {}, recorded: {} };
    for (const x of PRINT_2014_RAW) { const b = legacyToBlock(x); if (Number.isFinite(b.cr) && b.hp > 0) now.srd2014[x.name] = dprOf(b, '2014'); }
    for (const m of SRD) now.srd2024[m.name] = dprOf(clone(m), '2024');
    for (const key of Object.keys(BEFORE.recorded)) now.recorded[key] = dprOf(JSON.parse(fs.readFileSync(path.join(REC, key), 'utf8')).sheet);
    expect(now).toEqual({
      srd2014: dprAfterHomebrewOrder('2014', dprAfterDataOrder2014({ ...BEFORE.srd2014, ...MOVES.srd2014 })), srd2024: dprAfterHomebrewOrder('2024', dprAfterDataOrder2024({ ...BEFORE.srd2024, ...MOVES.srd2024, ...PART_E.srd2024 })), recorded: recordedAfterHomebrewOrder({ ...BEFORE.recorded, ...MOVES.recorded }),
    });
    expect([MOVES.srd2014, MOVES.srd2024, MOVES.recorded].map((o) => Object.keys(o).length)).toEqual([77, 34, 3]);
    for (const k of ['srd2014', 'srd2024', 'recorded']) for (const n of Object.keys(MOVES[k])) expect([k, n, MOVES[k][n]]).not.toEqual([k, n, BEFORE[k][n]]);
  });
});

describe('2. typed, read and form-made read the same', () => {
  test('the recorded Pit Fiend reads 113 as saved, 113 with its rows read into fields, and 113 with its Multiattack made by the form', () => {
    const saved = clone(PINNED.pitfiend.sheet);
    const read = ensureRowIds(clone(saved)); readSheet(read, { edition: '2024', write: false });
    const form = clone(saved); applyMultiattack(form, multiattackState(form).fields);
    expect([dprOf(saved), dprOf(read), dprOf(form)]).toEqual([113, 113, 113]);
  });
  test('2014: the Troll\'s "one with its bite and two with its claws" reads the same typed, read into fields, and made by the form', () => {
    const typed = legacyToBlock(PRINT_2014_RAW.find((m) => m.name === 'Troll'));
    const read = ensureRowIds(clone(typed)); readSheet(read, { edition: '2014', write: false });
    const page = as2014Page(clone(PRINT_2014_RAW.find((m) => m.name === 'Troll')));
    const form = clone(page); applyMultiattack(form, multiattackState(form).fields);
    const got = [dprOf(typed, '2014'), dprOf(read, '2014'), dprOf(page, '2014'), dprOf(form, '2014')];
    expect(new Set(got).size).toBe(1);
    expect(got[0]).toBe(MOVES.srd2014.Troll); // and it is a sheet that moved: three bites before
  });
});

describe('3. what is priced as before', () => {
  // the D&D Beyond homebrew order (27 December): the sentence read counts the heads the Hydra's trait states, 10 → 50; the
  // claim here, that reading rows into fields changes nothing for a Multiattack the reader does not read, stands
  test('a Multiattack the reader does not read: the Hydra\'s "as many Bite attacks as it has heads" reads the same with or without fields', () => {
    expect(dprOf(srd('Hydra'))).toBe(50);
    expect(Math.round(bestThreeRounds(srd('Hydra'), '2024').dpr)).toBe(Math.round(bestThreeRounds(srd('Hydra'), '2024', { readRows: false }).dpr));
  });
  // Part B left these five as they were; Part E (the same day) prices the swap, and they read its figures
  test.each(['Ice Devil', 'Werebear', 'Wererat', 'Weretiger', 'Werewolf'])('%s: a Multiattack that swaps in another attack reads Part E\'s figure', (name) => {
    expect(dprOf(srd(name))).toBe(PART_E.srd2024[name]);
  });
  test('a row with stored fields keeps its fields\' price, even when its sentence says otherwise', () => {
    const s = clone(PINNED.pitfiend.sheet);
    const form = clone(s); applyMultiattack(form, multiattackState(form).fields);
    const ma = form.sections.Actions.find((e) => /^Multiattack/.test(e.name));
    ma.text = 'The pit fiend makes four Bite attacks.'; // a sentence that disagrees with the fields; the fields are the truth
    expect(dprOf(form)).toBe(113);
  });
});

describe('4. the typical figures and band widths', () => {
  test('the expected-values file is what the corpora build', () => {
    const before = evAfterHomebrewOrder(evAfterDataOrder2014(JSON.parse(execFileSync('git', ['show', '55e6c030:src/data/expected-values.json'], { cwd: ROOT }).toString())));
    const dpr = (f, ed) => Object.fromEntries(Object.entries(f[ed].by_cr).filter(([, v]) => v.source === 'srd').map(([k, v]) => [k, v.typical.dpr]));
    // damage per round's typical moves at three 2024 CRs and nowhere in 2014
    const changed = (ed) => Object.entries(dpr(EXPECTED, ed)).filter(([k, v]) => v !== dpr(before, ed)[k]).map(([k, v]) => [k, dpr(before, ed)[k], v]);
    // (Part B alone moved CR 2 to 16 and the high edge to 1.40; with Part E's five priced, CR 2 is 15 again and the edge 1.42)
    expect(changed('2024')).toEqual([['5', 33, 34], ['6', 40, 45]]);
    expect(changed('2014')).toEqual([]);
    // the homebrew order (27 December) rebuilt typical with its new reads: 2024 0.69–1.42 → 0.65–1.40, 2014 0.60–1.40 → 0.59–1.35
    // 0.65 → 0.67 with the Multiattack routine order (28 December): the misread routines had widened the band
    expect(EXPECTED['2024'].widths.dpr).toMatchObject({ low: 0.67, high: 1.4 });
    // 0.59–1.35 → 0.56–1.38 with the upcast order (27 December), as published casters read their slots at the slot's level
    // high 1.38 → 1.33 with the Multiattack routine order (28 December)
    // low 0.56 → 0.60 with the Multiattack gaps order (28 December): the Vampire, Vampire Spawn and Lamia no longer read high
    expect(EXPECTED['2014'].widths.dpr).toMatchObject({ low: 0.6, high: 1.33 }); // low 0.56 → 0.6 with the 2014 data order (15 December)
    // no other stat's typical or width moved
    const rest = (f, ed) => JSON.stringify([Object.fromEntries(Object.entries(f[ed].widths).filter(([k]) => k !== 'dpr')),
      Object.fromEntries(Object.entries(f[ed].by_cr).map(([k, v]) => [k, Object.fromEntries(Object.entries(v.typical ?? {}).filter(([s]) => s !== 'dpr'))]))]);
    for (const ed of ['2024', '2014']) expect(rest(EXPECTED, ed)).toBe(rest(before, ed));
  });
});

describe('5. the notes', () => {
  test('the Pit Fiend\'s attacks each carry their own amount; none is "counted at another attack\'s damage"', () => {
    const tags = balanceCheck(clone(PINNED.pitfiend.sheet), { edition: '2024' }).rowTags;
    const parts = Object.fromEntries(tags.map((t) => [t.loc.entry, t.tags.map((x) => x.kind)]));
    expect(Object.values(parts).flat()).not.toContain('named');
    const priced = tags.flatMap((t) => t.tags.filter((x) => x.kind === 'priced').map((x) => [t.loc.entry, x.count, x.each]));
    expect(priced).toEqual(expect.arrayContaining([['Devilish Claw', 2, 26], ['Fiery Mace', 1, 43]]));
  });
});
