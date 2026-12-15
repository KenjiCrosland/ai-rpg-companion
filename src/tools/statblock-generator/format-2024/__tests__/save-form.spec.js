/**
 * THE SAVE FORM, THE RULES (scripts/smoke-evidence/HANDOFF-save-form-report-2026-12-06.md, the order's section 7, tests 1 to 6). Storage, fields and
 * numbers; the only sentences compared are print's own and the writer's own sentences from before this order.
 */
import fs from 'node:fs';
import path from 'node:path';
import SRD24 from '@/data/srd52-monsters.json';
import { readRow, writeRow, rowContext, ensureRowIds, inlineOf, inlineForPage, writeFieldRows, endsFor, CONDITION_ENDS, ACTION_SECTIONS } from '../row-fields.mjs';
import { PRINT_2014_RAW, legacyToBlock } from '../../reskin/print-2014.mjs';
import { fromLegacyModel } from '../generate.mjs';
import { newSaveState, fieldsOfSaveState, nameOfSaveState, saveStateOf, saveProblem, previewSave, applySave, defaultDcAbility, SAVE_GATES, SAVE_SHAPES } from '../save-edit.mjs';
import { balanceCheck } from '../balance-check.mjs';

const clone = (x) => JSON.parse(JSON.stringify(x));
const ROOT = path.resolve(__dirname, '../../../../..');
const PINNED = JSON.parse(fs.readFileSync(path.join(ROOT, 'tests/fixtures/statblock-recorded-sheets.json'), 'utf8'));
const pitfiend = () => clone(PINNED.pitfiend.sheet);
const iress = () => clone(PINNED.iress.sheet);
const SRD = (Array.isArray(SRD24) ? SRD24 : Object.values(SRD24)).filter((m) => m.sections);
const collapse = (t) => String(t).replace(/\s+/g, ' ').trim();
const edOf = (sheet) => (sheet.sections ? '2024' : '2014');
const ctxOf = (sheet) => rowContext(ensureRowIds(sheet), { edition: edOf(sheet), inline: inlineForPage(sheet) });
const dprOf = (sheet) => balanceCheck(sheet).stats.find((s) => s.key === 'dpr').value;

/** a save's fields, everything the form can say */
const save = (over = {}) => ({
  kind: 'save', save: 'DEX', dc: { ability: 'CON' }, who: { type: 'area', shape: 'Cone', size: 30, tail: '' },
  damage: [{ n: 6, die: 6, flat: 0, type: 'Poison' }], half: true, condition: null, failureAlso: '', success: '', ...over,
});
/**
 * an ability whose DC no other ability gives on this sheet: the reader records a DC two abilities give as a plain
 * number (the Pit Fiend's Constitution and Charisma are both 24), so a DC built on it reads back as itself
 */
function aloneAbility(sheet) {
  const { stats, pb } = ctxOf(sheet);
  const dc = (k) => 8 + pb + Math.floor((stats[k] - 10) / 2);
  return Object.keys(stats).find((k) => Object.keys(stats).filter((j) => dc(j) === dc(k)).length === 1);
}
/** written, then read back, on the sheet */
function roundTrip(sheet, fields) {
  const ctx = ctxOf(sheet);
  const row = { name: 'Test Save', fields: clone(fields) };
  const text = writeRow(row, ctx);
  const back = readRow({ name: 'Test Save', [sheet.sections ? 'text' : 'description']: text }, 'Actions', ctx);
  return { text, back };
}

describe('1. every ending, written and read back to the same fields, in both editions', () => {
  const ENDS = CONDITION_ENDS.filter((e) => e !== 'escape' && e !== 'none');
  const cases = [];
  for (const [ed, sheet] of [['2024', pitfiend], ['2014', iress]]) {
    for (const ends of ENDS) for (const damage of [true, false]) for (const also of [false, true]) cases.push([ed, sheet, { name: 'Restrained', ends }, damage, also]);
    for (const damage of [true, false]) for (const also of [false, true]) {
      cases.push([ed, sheet, { name: 'Prone', ends: 'none' }, damage, also]);
      cases.push([ed, sheet, { name: 'Grappled', ends: 'escape', escape: 13 }, damage, also]);
    }
  }
  test.each(cases)('%s: %p %j, damage %s, free text %s', (ed, make, condition, damage, also) => {
    const sheet = make();
    const free = also ? (ed === '2014' ? { also: ' The webbing can be burned away.' } : { failureAlso: ' The webbing can be burned away.' }) : {};
    const fields = save({ dc: { ability: aloneAbility(sheet) }, condition, ...(damage ? {} : { damage: [], half: false }), ...free, ...(ed === '2014' ? { also: free.also ?? '' } : {}) });
    const { back } = roundTrip(sheet, fields);
    expect(back?.fields).toEqual(fields);
  });
  test('the endings the form offers are the ones the rules allow (Prone none, Grappled an escape DC; 2014 neither Grappled nor "repeats the save")', () => {
    expect(endsFor('Prone', '2024')).toEqual(['none']);
    expect(endsFor('Grappled', '2024')).toEqual(['escape']);
    expect(endsFor('Grappled', '2014')).toEqual([]);
    expect(endsFor('Frightened', '2024')).toContain('save-ends');
    expect(endsFor('Frightened', '2014')).not.toContain('save-ends');
  });
});

describe('2. print pins: the new endings read from print and write back as print wrote them', () => {
  const PINS = [
    ['Cloaker', 'Bonus Actions', 'Moan', 'end-of-your-next-turn'],
    ['Dust Mephit', 'Actions', 'Blinding Breath (Recharge 6)', 'end-of-your-next-turn'],
    ['Doppelganger', 'Actions', 'Unsettling Visage (Recharge 6)', 'save-ends'],
  ];
  test.each(PINS)('%s: %s %s', (monster, section, name, ends) => {
    const m = clone(SRD.find((x) => x.name === monster));
    const ctx = rowContext(ensureRowIds(m), { edition: '2024', inline: inlineOf(m) });
    const row = m.sections[section].find((e) => e.name === name);
    const res = readRow(row, section, ctx);
    expect(res.fields.condition.ends).toBe(ends);
    expect(collapse(writeRow({ ...row, ...res }, ctx))).toBe(collapse(row.text));
  });
  test('Grappled: the condition clause a form writes is the Bugbear Stalker\'s', () => {
    const m = clone(SRD.find((x) => x.name === 'Bugbear Stalker'));
    const print = /\*Failure:\*\s+(.+)$/.exec(m.sections['Bonus Actions'].find((e) => e.name === 'Quick Grapple').text)[1];
    const { text } = roundTrip(pitfiend(), save({ damage: [], half: false, condition: { name: 'Grappled', ends: 'escape', escape: 13 } }));
    expect(text.endsWith(`*Failure:* ${print}`)).toBe(true);
  });
});

describe('3. every save row the reader read before this order still reads and writes back the same sentence', () => {
  const before = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/save-rows-before-2026-12-06.json'), 'utf8')).rows;
  const REC = path.resolve(__dirname, '../../reskin/__tests__/fixtures/recordings');
  const sheetOf = (src) => {
    if (src === 'srd24') return null;
    const s = JSON.parse(fs.readFileSync(path.join(REC, src), 'utf8')).sheet;
    return s.sections ? s : { ...fromLegacyModel(s), inline: s.inline };
  };
  const SRD14 = PRINT_2014_RAW.map(legacyToBlock);
  test(`all ${before.length} of them`, () => {
    const found = []; const cache = new Map();
    for (const r of before) {
      const key = `${r.src}|${r.monster}`;
      if (!cache.has(key)) {
        const sheet = clone(r.src === 'srd24' ? SRD.find((m) => m.name === r.monster) : r.src === 'srd14' ? SRD14.find((m) => m.name === r.monster) : sheetOf(r.src));
        cache.set(key, { sheet, ctx: rowContext(ensureRowIds(sheet), { edition: r.ed, inline: sheet.inline ?? inlineOf(sheet) }) });
      }
      const { sheet, ctx } = cache.get(key);
      const row = sheet.sections[r.sec].find((e) => e.name === r.name);
      const res = readRow(row, r.sec, ctx);
      found.push(res?.fields?.kind === 'save' ? writeRow({ ...row, ...res }, ctx) : null);
    }
    expect(found).toEqual(before.map((r) => r.written));
  });
});

describe('4. Done adds one row at the end of its section, and the preview is what Done makes', () => {
  for (const [ed, make] of [['2024', pitfiend], ['2014', iress]]) {
    test(ed, () => {
      const sheet = make();
      const st = { ...newSaveState(sheet), name: 'Web Spit', gate: 'Recharge 5-6', damage: [{ n: 6, die: 6, type: 'Poison' }], condition: 'Restrained', ends: 'end-of-its-next-turn' };
      const v = { name: nameOfSaveState(st), fields: fieldsOfSaveState(st, sheet) };
      const rowsOf = (s) => (s.sections ? s.sections.Actions : s.actions);
      const count = rowsOf(sheet).length;
      const preview = previewSave(sheet, 'Actions', v);
      const done = applySave(sheet, 'Actions', v);
      writeFieldRows(sheet, ed, inlineForPage(sheet));
      expect(rowsOf(sheet)).toHaveLength(count + 1);
      expect(rowsOf(sheet).at(-1)).toBe(done);
      expect(done.name).toBe('Web Spit (Recharge 5-6)');
      expect(done.id).toMatch(/^r\d+$/);
      expect(done.fields.kind).toBe('save');
      const shape = (s) => rowsOf(s).map((r) => ({ id: r.id, name: r.name, text: r.text ?? r.description }));
      expect(shape(preview.sheet)).toEqual(shape(sheet));
    });
  }
  test('the form state a written save stands for comes back from its fields', () => {
    const sheet = pitfiend();
    const st = { ...newSaveState(sheet), name: 'Visage', shape: 'Sphere', size: 20, range: 90, damage: [], condition: 'Frightened', ends: 'save-ends', also: 'After 1 minute, it succeeds automatically.' };
    const fields = fieldsOfSaveState(st, sheet);
    expect(fieldsOfSaveState(saveStateOf({ name: nameOfSaveState(st), fields }, sheet), sheet)).toEqual(fields);
  });
  test('a new save\'s DC is built on the ability the sheet\'s saves agree on, else the highest score', () => {
    const sheet = pitfiend();
    // its own saves taken out, so the sheet's saves are the ones this test adds
    const ctx = ctxOf(sheet);
    for (const sec of ACTION_SECTIONS) sheet.sections[sec] = (sheet.sections[sec] ?? []).filter((r) => readRow(r, sec, ctx)?.fields?.kind !== 'save' && !readRow(r, sec, ctx)?.unread?.startsWith('save'));
    expect(defaultDcAbility(sheet)).toBe('STR'); // no save: the highest score, Strength 26
    applySave(sheet, 'Actions', { name: 'Gaze', fields: save({ dc: { ability: 'WIS' } }) });
    expect(defaultDcAbility(sheet)).toBe('WIS'); // one save, on Wisdom
    applySave(sheet, 'Actions', { name: 'Glare', fields: save({ dc: { ability: 'INT' } }) });
    expect(defaultDcAbility(sheet)).toBe('STR'); // two that disagree: the highest score again
  });
});

describe('5. a save that cannot be written yet', () => {
  const sheet = pitfiend();
  const ok = { ...newSaveState(sheet), name: 'Gout', damage: [{ n: 3, die: 6, type: 'Fire' }] };
  test('a complete one can', () => expect(saveProblem(sheet, ok)).toBe(''));
  test.each([
    ['no name', { name: '  ' }],
    ['a name already on the sheet', { name: sheet.sections.Actions.find((r) => r.name !== 'Multiattack').name.replace(/ \(.*\)$/, '') }],
    ['no effect at all', { damage: [], condition: '', also: '' }],
    ['a damage line with no type', { damage: [{ n: 3, die: 6, type: '' }] }],
    ['Grappled with no escape DC', { condition: 'Grappled', escape: 0 }],
  ])('%s', (_, over) => expect(saveProblem(sheet, { ...ok, ...over })).not.toBe(''));
  // in Legendary Actions only another legendary action refuses a name (the three-notes order, 15 December)
  test('a legendary save may take an action\'s name, but not another legendary action\'s', () => {
    const action = sheet.sections.Actions.find((r) => r.name !== 'Multiattack').name.replace(/ \(.*\)$/, '');
    expect(saveProblem(sheet, { ...ok, name: action }, { section: 'Legendary Actions' })).toBe('');
    const t = pitfiend();
    applySave(t, 'Legendary Actions', { name: 'Gout', fields: fieldsOfSaveState(ok, t) });
    expect(saveProblem(t, ok, { section: 'Legendary Actions' })).not.toBe('');
  });
});

describe('6. damage per round: a save the monster can use every round', () => {
  const add = (name, fields) => { const s = pitfiend(); applySave(s, 'Actions', { name, fields }); writeFieldRows(s, '2024', inlineForPage(s)); return s; };
  const cone = save({ dc: { value: 20 }, who: { type: 'area', shape: 'Cone', size: 60, tail: '' }, damage: [{ n: 30, die: 6, flat: 0, type: 'Fire' }], condition: { name: 'Restrained', ends: 'end-of-its-next-turn' }, failureAlso: ' It also burns.' });
  // 43 until stage 6 Part B (11 December): the typed Multiattack is now priced by the fields the reader reads, 113
  // (scripts/smoke-evidence/HANDOFF-generator-fields-part-b-report-2026-12-11.md); the Recharge and 2/Day rounds sit beside it
  test('the pinned Pit Fiend reads 113 as saved', () => expect(dprOf(pitfiend())).toBe(113));
  test.each([['Test Gout', 210], ['Test Gout (Recharge 5-6)', 145], ['Test Gout (2/Day)', 178]])('%s: %i', (name, dpr) => expect(dprOf(add(name, cone))).toBe(dpr));
  test('a save usable every round that is weaker than the attack round leaves the figure where it was', () => {
    expect(dprOf(add('Spit', save({ who: { type: 'one', range: 30, sees: true, tail: '' }, damage: [{ n: 1, die: 4, flat: 0, type: 'Acid' }], half: false })))).toBe(113);
  });
  // (until 7 December a save read from text was not counted; the unlimited-saves order counts it: unlimited-saves.spec.js)
});

describe('7. every limit and every shape the form offers (a maker offers them all; Kenji, 15 December)', () => {
  const rowsOf = (s) => (s.sections ? s.sections.Actions : s.actions);
  for (const [ed, make] of [['2024', pitfiend], ['2014', iress]]) {
    test(`${ed}: each limit and each shape, written by Done and read back from the sentence, is the same form state`, () => {
      const cases = [
        ...SAVE_GATES[ed].map((gate) => ({ gate, shape: 'Cone' })),
        ...SAVE_SHAPES[ed].map((shape) => ({ gate: '', shape })),
      ];
      for (const { gate, shape } of cases) {
        const sheet = make();
        const st = { ...newSaveState(sheet), name: 'Test Blast', gate, shape, size: 20, height: 40, range: 90, damage: [{ n: 4, die: 8, type: 'Fire' }] };
        expect([gate, shape, saveProblem(sheet, st)]).toEqual([gate, shape, '']);
        const done = applySave(sheet, 'Actions', { name: nameOfSaveState(st), fields: fieldsOfSaveState(st, sheet) });
        writeFieldRows(sheet, ed, inlineForPage(sheet));
        // read back from the written sentence alone, as a reopened sheet would
        const text = done.text ?? done.description;
        const back = readRow({ name: done.name, [sheet.sections ? 'text' : 'description']: text }, 'Actions', ctxOf(sheet));
        const again = saveStateOf({ name: done.name, fields: back.fields }, sheet);
        expect([gate, shape, !!again]).toEqual([gate, shape, true]);
        const keep = (x) => ({ gate: x.gate, shape: x.shape, size: Number(x.size), ...(shape === 'Cylinder' ? { height: Number(x.height) } : {}), ...(['Sphere', 'Cylinder'].includes(shape) ? { range: Number(x.range) } : {}) });
        expect([gate, shape, keep(again)]).toEqual([gate, shape, keep(st)]);
        if (shape === 'Cylinder') expect(text).toMatch(/20-foot-radius, 40-foot-high [Cc]ylinder centered on a point .+ within 90 feet/);
        if (shape === 'Cube') expect(text).toMatch(/20-foot [Cc]ube/);
        expect(rowsOf(sheet).at(-1)).toBe(done);
      }
    });
  }
  test('a cylinder needs a height and how far away it is centered', () => {
    const sheet = pitfiend();
    const ok = { ...newSaveState(sheet), name: 'Storm', shape: 'Cylinder', size: 10, height: 40, range: 500, damage: [{ n: 4, die: 8, type: 'Lightning' }] };
    expect(saveProblem(sheet, ok)).toBe('');
    expect(saveProblem(sheet, { ...ok, height: 0 })).not.toBe('');
    expect(saveProblem(sheet, { ...ok, range: 0 })).not.toBe('');
  });
  test('the check prices a daily limit as its uses (at most 3), and the recharge on a rest as one use', () => {
    const add = (name) => { const s = pitfiend(); applySave(s, 'Actions', { name, fields: save({ dc: { value: 20 }, who: { type: 'area', shape: 'Cone', size: 60, tail: '' }, damage: [{ n: 30, die: 6, flat: 0, type: 'Fire' }] }) }); writeFieldRows(s, '2024', inlineForPage(s)); return dprOf(s); };
    expect(add('Test Gout (4/Day)')).toBe(add('Test Gout (3/Day)'));
    expect(add('Test Gout (5/Day)')).toBe(add('Test Gout (3/Day)'));
    expect(add('Test Gout (Recharge after a Short or Long Rest)')).toBe(add('Test Gout (1/Day)'));
    expect(add('Test Gout (3/Day)')).toBeGreaterThan(add('Test Gout (1/Day)'));
  });
});
