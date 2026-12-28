/**
 * AN ATTACK ROW IN THE SHEET EDITOR, THE LOGIC (scripts/smoke-evidence/HANDOFF-attack-form-report-2026-12-06.md).
 * Storage and numbers only; the only sentences compared are the writer's own output against itself.
 */
import fs from 'node:fs';
import path from 'node:path';
import { attackStates, formStateOf, fieldsOfState, alsoForBox, alsoFromBox, attackProblem, applyAttack, setAttackText, previewAttack, newAttackFields, ATTACK_SECTIONS } from '../attack-edit.mjs';
import { readRow, rowContext, ensureRowIds, inlineOf, writeRow, inlineForPage, ACTION_SECTIONS } from '../row-fields.mjs';
import { PRINT_2014_RAW, legacyToBlock } from '../../reskin/print-2014.mjs';
import { fromLegacyModel } from '../generate.mjs';

const ROOT = path.resolve(__dirname, '../../../../..');
const clone = (x) => JSON.parse(JSON.stringify(x));
const srd = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/srd52-monsters.json'), 'utf8'));
const REC = path.join(ROOT, 'src/tools/statblock-generator/reskin/__tests__/fixtures/recordings');
const PINNED = JSON.parse(fs.readFileSync(path.join(ROOT, 'tests/fixtures/statblock-recorded-sheets.json'), 'utf8'));
const pinned = (k) => clone(PINNED[k].sheet);
const SOURCES = {
  'SRD 2024': (Array.isArray(srd) ? srd : Object.values(srd)).filter((m) => m.sections).map((m) => ({ ed: '2024', sheet: m })),
  'SRD 2014': PRINT_2014_RAW.map((x) => ({ ed: '2014', sheet: legacyToBlock(x) })).filter((s) => Number.isFinite(s.sheet.cr) && s.sheet.hp > 0),
  Forties: ['gm40-2026-11-25', 'baseline-2026-11-25'].flatMap((d) => fs.readdirSync(path.join(REC, d)).sort().map((f) => {
    const s = JSON.parse(fs.readFileSync(path.join(REC, d, f), 'utf8')).sheet; if (!s) return null;
    return s.sections ? { ed: '2024', sheet: s } : { ed: '2014', sheet: { ...fromLegacyModel(s), inline: s.inline } };
  }).filter(Boolean)),
};
// every attack the reader reads, with its fields and its text, the way the measurement script counts them
const READ = Object.fromEntries(Object.entries(SOURCES).map(([label, list]) => [label, list.flatMap(({ ed, sheet: saved }) => {
  const sheet = ensureRowIds(clone(saved));
  const ctx = rowContext(sheet, { edition: ed, inline: sheet.inline ?? inlineOf(sheet) });
  return ACTION_SECTIONS.flatMap((sec) => (sheet.sections?.[sec] ?? []).map((row) => ({ row, res: readRow(row, sec, ctx), ctx })))
    .filter(({ res }) => res?.fields?.kind === 'attack');
})]));

describe('1. every attack the reader reads survives the form untouched', () => {
  test('the counts are pinned (the order, section 2)', () => {
    // SRD 2014 450 → 441 with the 2014 data order (15 December): twelve attacks of the ten non-SRD monsters out; the Gold
    // Dragon Wyrmling's Bite, the Lamia's Dagger and the Stone Giant's Greatclub in
    // SRD 2024 376 → 378 with the 2024 data order (15 December): the Bat's Bite reads, and the Octopus's Tentacles
    // SRD 2014 441 → 442 with the Multiattack gaps order (28 December): the Lamia's Claws, its stray Dagger text taken out, reads
    expect([READ['SRD 2024'].length, READ['SRD 2014'].length, READ.Forties.length]).toEqual([378, 442, 113]);
  });
  test.each(Object.keys(SOURCES))('%s: fields → form → fields, and the writer prints what it printed', (label) => {
    for (const { row, res, ctx } of READ[label]) {
      const back = fieldsOfState(formStateOf({ name: row.name, fields: res.fields }));
      expect(back).toEqual(res.fields);
      expect(writeRow({ ...row, fields: back }, ctx)).toBe(writeRow({ ...row, fields: res.fields }, ctx));
    }
  });
});

describe('2. "anything else"', () => {
  test('plain text is a new sentence; a leading comma continues the sentence; empty prints the full stop', () => {
    expect(alsoFromBox('The target is Grappled.', true)).toBe('. The target is Grappled.');
    expect(alsoFromBox(', and the target is Prone.', true)).toBe(', and the target is Prone.');
    expect(alsoFromBox('', true)).toBe('');
  });
  test('every read attack\'s text after the damage comes back exactly', () => {
    for (const label of Object.keys(SOURCES)) for (const { res } of READ[label]) {
      const has = res.fields.damage.length > 0;
      expect(alsoFromBox(alsoForBox(res.fields.also, has), has)).toBe(res.fields.also);
    }
  });
});

describe('3. a form that cannot be applied yet', () => {
  test('a new attack waits for a name and a damage type, and refuses another row\'s name', () => {
    const s = pinned('pitfiend');
    const fields = newAttackFields(s);
    expect(attackProblem(s, { name: '', fields })).not.toBe('');
    expect(attackProblem(s, { name: 'Tail', fields })).not.toBe(''); // no damage type chosen
    const typed = { ...fields, damage: [{ ...fields.damage[0], type: 'Bludgeoning' }] };
    expect(attackProblem(s, { name: 'Tail', fields: typed })).toBe('');
    expect(attackProblem(s, { name: 'bite', fields: typed })).not.toBe('');
    // editing a row may keep its own name
    const bite = s.sections.Actions.find((r) => r.name === 'Bite');
    expect(attackProblem(s, { name: 'Bite', fields: typed }, bite)).toBe('');
  });
});

describe('4. applying, by hand, and the states', () => {
  for (const [k, sec] of [['pitfiend', 'Actions'], ['iress', 'Actions']]) {
    test(`${k}: applying gives the row fields and an id and writes the sheet's sentence; by hand keeps the id and drops the fields`, () => {
      const s = pinned(k);
      const states = attackStates(s, sec);
      const i = states.findIndex((x) => x?.state === 'read');
      expect(i).toBeGreaterThanOrEqual(0);
      const rows = s.sections ? s.sections[sec] : s.actions;
      const row = rows[i];
      const before = JSON.stringify(s);
      const preview = previewAttack(s, sec, row, { name: row.name, fields: states[i].fields });
      expect(JSON.stringify(s)).toBe(before); // the preview leaves the sheet as it was
      applyAttack(s, sec, row, { name: row.name, fields: states[i].fields }, { write: true });
      expect(row.id).toBeTruthy();
      expect(row.fields).toEqual(states[i].fields);
      expect(row.text ?? row.description).toBe(preview.text);
      expect(attackStates(s, sec)[i].state).toBe('fields');
      const id = row.id;
      setAttackText(s, sec, row, { name: row.name, text: 'It hits hard.' });
      expect([row.id, row.fields, row.text ?? row.description]).toEqual([id, undefined, 'It hits hard.']);
    });
  }
  test('a new attack goes at the end of its section; an ordinary row and the Multiattack are not attack rows', () => {
    const s = pinned('pitfiend');
    const n = s.sections.Actions.length;
    const fields = { ...newAttackFields(s), damage: [{ n: 2, die: 8, flat: 'ability', type: 'Slashing' }] };
    applyAttack(s, 'Actions', null, { name: 'Tail', fields }, { write: true });
    expect(s.sections.Actions).toHaveLength(n + 1);
    expect(s.sections.Actions[n].name).toBe('Tail');
    expect(s.sections.Actions[n].text).toMatch(/Attack Roll/);
    const st = attackStates(s, 'Actions');
    expect(st[0]).toBeNull(); // the Multiattack
    expect(st[n].state).toBe('fields');
  });
  test('reading gives the sheet no ids and no fields', () => {
    const s = pinned('dragon');
    attackStates(s, 'Actions');
    expect(s.row_seq).toBeUndefined();
    expect(Object.values(s.sections).flat().some((r) => r.id || r.fields)).toBe(false);
  });
  test('a 2014 sheet has attack rows only in Actions; a 2024 sheet in Bonus Actions too', () => {
    expect(ATTACK_SECTIONS['2014']).toEqual(['Actions']);
    expect(ATTACK_SECTIONS['2024']).toEqual(['Actions', 'Bonus Actions']);
  });
});

describe('5. a score change moves an attack with fields: its bonus and its first damage line, not its typed numbers', () => {
  test('Strength up two on the Pit Fiend: the Fiery Mace is +1 to hit and +1 damage on its first line only', () => {
    const s = pinned('pitfiend');
    const i = s.sections.Actions.findIndex((r) => r.name === 'Fiery Mace');
    const st = attackStates(s, 'Actions')[i];
    applyAttack(s, 'Actions', s.sections.Actions[i], { name: 'Fiery Mace', fields: st.fields }, { write: true });
    const before = s.sections.Actions[i].text;
    s.stats.STR += 2;
    const ctx = rowContext(s, { edition: '2024', inline: inlineForPage(s) });
    const after = writeRow(s.sections.Actions[i], ctx);
    expect(before).toMatch(/\+14, reach 10 ft\. 22 \(4d6 \+ 8\) Force damage plus 21 \(6d6\) Fire damage/);
    expect(after).toMatch(/\+15, reach 10 ft\. 23 \(4d6 \+ 9\) Force damage plus 21 \(6d6\) Fire damage/);
  });
});
