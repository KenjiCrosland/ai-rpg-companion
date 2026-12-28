/**
 * DAMAGE PER ROUND COUNTS A SAVE THE MONSTER CAN USE EVERY ROUND (the unlimited-saves order, 7 December;
 * scripts/smoke-evidence/HANDOFF-unlimited-saves-report-2026-12-07.md, the order's section 5, tests 1 to 6).
 * Numbers only. The "before" figures were written on the code before the change.
 */
import fs from 'node:fs';
import path from 'node:path';
import SRD24 from '@/data/srd52-monsters.json';
import { balanceCheck } from '../balance-check.mjs';
import { bestThreeRounds } from '../spell-damage.mjs';
import { writeFieldRows, inlineForPage } from '../row-fields.mjs';
import { applySave } from '../save-edit.mjs';
import { multiattackState, applyMultiattack } from '../multiattack-edit.mjs';
import { dprAfterDataOrder2024, dprAfterHomebrewOrder, recordedAfterHomebrewOrder } from './srd-data-orders.mjs'; // the 2014 and 2024 data orders of 15 December

const clone = (x) => JSON.parse(JSON.stringify(x));
const ROOT = path.resolve(__dirname, '../../../../..');
const BEFORE = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/dpr-before-unlimited-saves-2026-12-07.json'), 'utf8'));
const SRD = (Array.isArray(SRD24) ? SRD24 : Object.values(SRD24)).filter((m) => m.sections);
const REC = path.resolve(__dirname, '../../reskin/__tests__/fixtures/recordings');
const PINNED = JSON.parse(fs.readFileSync(path.join(ROOT, 'tests/fixtures/statblock-recorded-sheets.json'), 'utf8'));
const pitfiend = () => clone(PINNED.pitfiend.sheet);
const dprOf = (s, ed = s.sections ? '2024' : '2014') => balanceCheck(s, { edition: ed }).stats.find((x) => x.key === 'dpr').value;

/** the order's section 2: these move, to these figures, and nothing else does */
const MOVES_SRD = { Behir: 83, 'Chain Devil': 31, Marilith: 117, Vampire: 94, 'Vampire Spawn': 31, 'Giant Constrictor Snake': 24 };
const MOVES_RECORDED = { 'gm40-2026-11-25/33-weeping-icon.json': 55 };

// a later order moved one recorded sheet: 2014's legendary attacks written as text are counted (8 December,
// scripts/smoke-evidence/HANDOFF-2014-legendary-attacks-report-2026-12-08.md)
const LATER_MOVES = { 'baseline-2026-11-25/19-ancient-gold-dragon.json': 146 };
// STAGE 6 PART B (11 December) moved 114 sheets on purpose: a row the page's reader reads is priced by its fields
// (scripts/smoke-evidence/HANDOFF-generator-fields-part-b-report-2026-12-11.md). They read the figures it names.
const PART_B = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/dpr-moves-read-rows-2026-12-11.json'), 'utf8'));
// STAGE 6 PART E (11 December) moved five more on purpose: a Multiattack that swaps in another attack is priced
// (scripts/smoke-evidence/HANDOFF-generator-fields-part-e-report-2026-12-11.md)
const PART_E = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/dpr-moves-swap-2026-12-11.json'), 'utf8'));

describe('1 to 3. only the sheets the order names move', () => {
  test('1. SRD 2024: the six read their new figures; the other 323 read what they read before', () => {
    const now = Object.fromEntries(SRD.map((m) => [m.name, dprOf(clone(m), '2024')]));
    expect(now).toEqual(dprAfterHomebrewOrder('2024', dprAfterDataOrder2024({ ...BEFORE.srd, ...MOVES_SRD, ...PART_B.srd2024, ...PART_E.srd2024 })));
  });
  test('2. the recorded sheets of both forties: the Weeping Icon reads 55; the other 79 read what they read before', () => {
    const now = {};
    for (const key of Object.keys(BEFORE.recorded)) {
      const s = JSON.parse(fs.readFileSync(path.join(REC, key), 'utf8')).sheet;
      now[key] = dprOf(s);
    }
    expect(now).toEqual(recordedAfterHomebrewOrder({ ...BEFORE.recorded, ...MOVES_RECORDED, ...LATER_MOVES, ...PART_B.recorded }));
  });
  test.each([['Elephant', 30], ['Mammoth', 36], ['Gorgon', 18]])('3. %s keeps %i: its Trample needs a Prone target, a limit the fields do not hold', (name, dpr) => {
    expect(dprOf(clone(SRD.find((m) => m.name === name)), '2024')).toBe(dpr);
  });
});

/** a 30d6 cone, half on a success, restraining; and the same as a one-target bite */
const cone = (n = 30) => ({ kind: 'save', save: 'DEX', dc: { value: 20 }, who: { type: 'area', shape: 'Cone', size: 60, tail: '' }, damage: [{ n, die: 6, flat: 0, type: 'Fire' }], half: true, condition: { name: 'Restrained', ends: 'end-of-its-next-turn' }, failureAlso: ' It also burns.', success: '' });
const bite = () => ({ kind: 'save', save: 'CON', dc: { value: 20 }, who: { type: 'one', range: 5, sees: true, tail: '' }, damage: [{ n: 4, die: 10, flat: 0, type: 'Necrotic' }], half: false, condition: null, failureAlso: '', success: '' });
function withSave(section, name, fields) {
  const s = pitfiend();
  const row = applySave(s, section, { name, fields });
  writeFieldRows(s, '2024', inlineForPage(s));
  return { s, row };
}

// the pinned Pit Fiend read 43 as saved until stage 6 Part B (11 December): its typed Multiattack is now priced by the
// fields the reader reads, 113, as the form-made one always was (scripts/smoke-evidence/HANDOFF-generator-fields-part-b-report-2026-12-11.md)
const AS_SAVED = 113;
describe('4. the pinned Pit Fiend (113 as saved)', () => {
  test('a 30d6 cone in Actions with no limit reads 210 with its fields, and 210 again with them removed (read from text)', () => {
    const { s, row } = withSave('Actions', 'Gout', cone());
    expect(dprOf(s)).toBe(210);
    delete row.fields;
    expect(dprOf(s)).toBe(210);
  });
  test('a 40d6 cone in Bonus Actions with no limit is added to every round: 113 + 280', () => {
    expect(dprOf(withSave('Bonus Actions', 'Flare', cone(40)).s)).toBe(AS_SAVED + 280);
  });
  test('the same row with "(Recharge 5-6)" is one round of its own, as a Recharge row is: (280 + 113 + 113) / 3', () => {
    expect(dprOf(withSave('Bonus Actions', 'Flare (Recharge 5-6)', cone(40)).s)).toBe(Math.round((280 + 2 * AS_SAVED) / 3));
  });
  test('the same sentence with "that has the Prone condition" after its target is not counted', () => {
    const { s, row } = withSave('Bonus Actions', 'Flare', cone(40));
    delete row.fields;
    row.text = row.text.replace('in a 60-foot Cone.', 'in a 60-foot Cone that has the Prone condition.');
    expect(dprOf(s)).toBe(AS_SAVED);
  });
});

/**
 * the Pit Fiend's Multiattack, with its "…and uses" pointing at the row. Given fields, the routine is priced by its lines:
 * 113, where its sentence alone read 43 (the stage 1 finding)
 */
const ROUTINE = 113;
function usedBy(name, fields) {
  const { s, row } = withSave('Actions', name, fields);
  const ma = multiattackState(s);
  applyMultiattack(s, { ...ma.fields, also: row.id });
  writeFieldRows(s, '2024', inlineForPage(s));
  return { s, row };
}

describe('5 and 6. a save the Multiattack uses', () => {
  test('5. "…and uses" a save with no limit adds it to each attack round: 113 + 22', () => {
    const { s } = usedBy('Necrotic Bite', bite());
    const best = bestThreeRounds(s, '2024');
    expect(best.rounds.filter((r) => r.kind === 'attacks').map((r) => Math.round(r.value))).toEqual([ROUTINE + 22, ROUTINE + 22, ROUTINE + 22]);
    expect(dprOf(s)).toBe(ROUTINE + 22);
  });
  test('5. "…and uses" a save with a Recharge adds nothing to the attack round: it is a round of its own', () => {
    const { s } = usedBy('Necrotic Bite (Recharge 5-6)', bite());
    const best = bestThreeRounds(s, '2024');
    expect(best.candidates.filter((r) => r.kind === 'attacks').map((r) => Math.round(r.value))).toEqual([ROUTINE, ROUTINE, ROUTINE]);
  });
  test('6. a save the Multiattack uses is not also offered as a round of its own', () => {
    const { s } = usedBy('Gout', cone());
    const best = bestThreeRounds(s, '2024');
    expect(best.candidates.some((r) => r.label === 'Gout')).toBe(false);
    expect(best.rounds.every((r) => r.kind === 'attacks' && Math.round(r.value) === ROUTINE + 210)).toBe(true);
  });
});
