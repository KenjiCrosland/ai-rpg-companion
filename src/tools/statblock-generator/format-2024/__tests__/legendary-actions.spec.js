/**
 * NEW LEGENDARY ACTIONS BY FORM (the legendary actions order, 8 December;
 * scripts/smoke-evidence/HANDOFF-legendary-actions-report-2026-12-08.md, the order's section 7, tests 1 to 7).
 * Storage, fields and numbers; no sentence of ours is compared except as the writer wrote it.
 */
import fs from 'node:fs';
import path from 'node:path';
import SRD24 from '@/data/srd52-monsters.json';
import { readRow, rowContext, inlineForPage, writeFieldRows } from '../row-fields.mjs';
import { useAttackChoices, newUseAttackState, useAttackProblem, useAttackValue, previewLegendary, applyLegendary, legendaryName } from '../legendary-edit.mjs';
import { newSaveState, fieldsOfSaveState, nameOfSaveState, previewSave } from '../save-edit.mjs';
import { pointersTo, dropPointer } from '../multiattack-edit.mjs';
import { balanceCheck } from '../balance-check.mjs';
import { dprAfterDataOrder2024, dprAfterHomebrewOrder, recordedAfterHomebrewOrder } from './srd-data-orders.mjs'; // the 2014 and 2024 data orders of 15 December

const clone = (x) => JSON.parse(JSON.stringify(x));
const ROOT = path.resolve(__dirname, '../../../../..');
const PINNED = JSON.parse(fs.readFileSync(path.join(ROOT, 'tests/fixtures/statblock-recorded-sheets.json'), 'utf8'));
const pitfiend = () => clone(PINNED.pitfiend.sheet);
const iress = () => clone(PINNED.iress.sheet);
const SRD = (Array.isArray(SRD24) ? SRD24 : Object.values(SRD24)).filter((m) => m.sections);
const REC = path.resolve(__dirname, '../../reskin/__tests__/fixtures/recordings');
const BEFORE = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/dpr-before-legendary-actions-2026-12-08.json'), 'utf8'));
const edOf = (s) => (s.sections ? '2024' : '2014');
const dprOf = (s) => balanceCheck(s, { edition: edOf(s) }).stats.find((x) => x.key === 'dpr').value;
const legOf = (s) => (s.sections ? s.sections['Legendary Actions'] ?? [] : s.legendary_actions ?? []);
/** the form's state on an attack, by its name */
const stateOn = (s, attack, over = {}) => ({ ...newUseAttackState(s), row: useAttackChoices(s).find((c) => c.name === attack).id, name: 'Lunge', ...over });

// a later order moved one recorded sheet: 2014's legendary attacks written as text are counted (8 December,
// scripts/smoke-evidence/HANDOFF-2014-legendary-attacks-report-2026-12-08.md)
const LATER_MOVES = { 'baseline-2026-11-25/19-ancient-gold-dragon.json': 146 };
// STAGE 6 PART B (11 December) moved 114 sheets on purpose: a row the page's reader reads is priced by its fields
// (scripts/smoke-evidence/HANDOFF-generator-fields-part-b-report-2026-12-11.md). They read the figures it names.
const PART_B = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/dpr-moves-read-rows-2026-12-11.json'), 'utf8'));
// STAGE 6 PART E (11 December) moved five more on purpose: a Multiattack that swaps in another attack is priced
// (scripts/smoke-evidence/HANDOFF-generator-fields-part-e-report-2026-12-11.md)
const PART_E = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/dpr-moves-swap-2026-12-11.json'), 'utf8'));

describe('1. written and read back to the same fields, in both editions', () => {
  const cases = [
    ['2024', pitfiend, 'Fiery Mace', {}], ['2024', pitfiend, 'Fiery Mace', { before: 'moves up to half its Speed, and it' }], ['2024', pitfiend, 'Bite', { once: true }],
    ['2014', iress, 'Rapier', {}], ['2014', iress, 'Rapier', { before: 'moves up to half its Speed, and it' }], ['2014', iress, 'Kick', { cost: 2 }], ['2014', iress, 'Kick', { cost: 3 }],
  ];
  test.each(cases)('%s: %s %j', (ed, make, attack, over) => {
    const s = make(); const v = useAttackValue(s, stateOn(s, attack, over));
    const p = previewLegendary(s, v); const row = legOf(p.sheet).at(-1);
    const back = readRow({ ...row, text: row.text ?? row.description }, 'Legendary Actions', rowContext(p.sheet, { edition: ed, inline: inlineForPage(p.sheet) }));
    expect(back.fields).toEqual(v.fields);
    expect(!!back.once).toBe(!!v.once);
    expect(back.cost).toBe(over.cost ?? 1);
  });
});

describe('1b. a 2024 save once a round, as print writes it', () => {
  test('its sentence ends under print\'s "*Failure or Success*:" label, and it reads back to the same fields', () => {
    const s = pitfiend();
    const st = { ...newSaveState(s), name: 'Gust', who: 'one', range: 30, damage: [{ n: 6, die: 6, type: 'Fire' }], half: true };
    const fields = fieldsOfSaveState(st, s);
    const p = previewSave(s, 'Legendary Actions', { name: 'Gust', fields, once: true });
    const row = legOf(p.sheet).at(-1);
    expect(row.text).toMatch(/\*Success:\* Half damage\. \*Failure or Success\*: The pit fiend can't take this action again until the start of its next turn\.$/);
    const back = readRow(row, 'Legendary Actions', rowContext(p.sheet, { edition: '2024', inline: inlineForPage(p.sheet) }));
    expect(back.fields).toEqual(fields);
    expect(back.once).toBe(true);
  });
});

describe('2. Done adds one row at the end of Legendary Actions; the preview is what Done makes', () => {
  for (const [ed, make, attack] of [['2024', pitfiend, 'Fiery Mace'], ['2014', iress, 'Rapier']]) {
    test(ed, () => {
      const s = make(); const v = useAttackValue(s, stateOn(s, attack));
      const count = legOf(s).length; const preview = previewLegendary(s, v);
      const row = applyLegendary(s, v); writeFieldRows(s, ed, inlineForPage(s));
      expect(legOf(s)).toHaveLength(count + 1);
      expect(legOf(s).at(-1)).toBe(row);
      expect(row.id).toMatch(/^r\d+$/);
      expect(row.fields.kind).toBe('use-attack');
      const shape = (x) => legOf(x).map((r) => ({ id: r.id, name: r.name, text: r.text ?? r.description, once: !!r.once }));
      expect(shape(preview.sheet)).toEqual(shape(s));
    });
  }
});

// the Pit Fiend's figures are 70 higher since stage 6 Part B (11 December): its typed Multiattack reads 113 where it read
// 43 (scripts/smoke-evidence/HANDOFF-generator-fields-part-b-report-2026-12-11.md); the legendary rows add what they added
describe('3. the panel\'s numbers (the order\'s section 5)', () => {
  test.each([
    ['the Pit Fiend uses Fiery Mace', pitfiend, 'Fiery Mace', {}, 172 + 70],
    ['…once a round', pitfiend, 'Fiery Mace', { once: true }, 86 + 70],
    ['Captain Iress Vane uses Rapier', iress, 'Rapier', {}, 126],
    ['…costing 2', iress, 'Rapier', { cost: 2 }, 84],
  ])('%s: %i', (_, make, attack, over, dpr) => {
    const s = make();
    expect(dprOf(previewLegendary(s, useAttackValue(s, stateOn(s, attack, over))).sheet)).toBe(dpr);
  });
  const gust = (s) => ({ ...newSaveState(s), name: 'Gust', who: 'one', range: 30, damage: [{ n: 6, die: 6, type: 'Fire' }], half: false });
  test.each([
    ['a 6d6 save on the Pit Fiend', pitfiend, {}, 106 + 70], ['…once a round', pitfiend, { once: true }, 64 + 70],
    ['a 6d6 save on Iress', iress, {}, 126], ['…costing 2', iress, { cost: 2 }, 84],
  ])('%s: %i', (_, make, lim, dpr) => {
    const s = make(); const st = gust(s);
    const name = legendaryName(nameOfSaveState(st), lim.cost ?? 1, edOf(s));
    expect(dprOf(previewSave(s, 'Legendary Actions', { name, fields: fieldsOfSaveState(st, s), once: !!lim.once }).sheet)).toBe(dpr);
  });
});

describe('4. the cost is the name\'s', () => {
  test('a fields row named "(Costs 2 Actions)" with no stored cost reads as cost 2; renamed without it, cost 1', () => {
    const s = iress();
    const row = applyLegendary(s, useAttackValue(s, stateOn(s, 'Rapier', { cost: 2 })));
    writeFieldRows(s, '2014', inlineForPage(s));
    expect(row.cost).toBeUndefined();
    expect(dprOf(s)).toBe(84);
    row.name = 'Lunge';
    expect(dprOf(s)).toBe(126);
  });
});

describe('5. a form that cannot be written yet', () => {
  const s = pitfiend();
  test('a complete one can', () => expect(useAttackProblem(s, stateOn(s, 'Bite'))).toBe(''));
  test.each([
    ['no name', { name: ' ' }],
    ['no attack chosen', { row: '' }],
  ])('%s', (_, over) => expect(useAttackProblem(s, { ...stateOn(s, 'Bite'), ...over })).not.toBe(''));
  // Kenji, 15 December: "if I want to use 'sabre' I can't name it sabre?" A name is refused only by another legendary
  // action; print 2014 names 4 of 93 after the attack they use (the Lich's Paralyzing Touch)
  test('the name of the attack it uses, or of another action, can be its name', () => {
    expect(useAttackProblem(s, stateOn(s, 'Bite', { name: 'Bite' }))).toBe('');
    expect(useAttackProblem(s, stateOn(s, 'Bite', { name: 'Fiery Mace' }))).toBe('');
  });
  test('a second legendary action may not take the first one\'s name', () => {
    const t = pitfiend();
    applyLegendary(t, useAttackValue(t, stateOn(t, 'Bite', { name: 'Bite' })));
    expect(useAttackProblem(t, stateOn(t, 'Bite', { name: 'Bite' }))).not.toBe('');
  });
});

describe('6. removing an attack a legendary action uses', () => {
  for (const [ed, make, attack] of [['2024', pitfiend, 'Fiery Mace'], ['2014', iress, 'Rapier']]) {
    test(ed, () => {
      const s = make();
      applyLegendary(s, useAttackValue(s, stateOn(s, attack)));
      const rows = s.sections ? s.sections.Actions : s.actions;
      const target = rows.find((r) => r.name === attack);
      const info = pointersTo(s, target);
      expect(info.legendary).toEqual(['Lunge']);
      dropPointer(s, target);
      expect(legOf(s).some((r) => r.name === 'Lunge')).toBe(false);
    });
  }
});

describe('7. damage per round is unchanged on every sheet in the data', () => {
  test('SRD 2024 and both forties read what they read before the order', () => {
    const now = { srd: Object.fromEntries(SRD.map((m) => [m.name, dprOf(clone(m))])), recorded: {} };
    for (const key of Object.keys(BEFORE.recorded)) now.recorded[key] = dprOf(JSON.parse(fs.readFileSync(path.join(REC, key), 'utf8')).sheet);
    expect(now).toEqual({ srd: dprAfterHomebrewOrder('2024', dprAfterDataOrder2024({ ...BEFORE.srd, ...PART_B.srd2024, ...PART_E.srd2024 })), recorded: recordedAfterHomebrewOrder({ ...BEFORE.recorded, ...LATER_MOVES, ...PART_B.recorded }) });
  });
});
