/**
 * QUICK ATTACKS INSIDE THE MULTIATTACK FORM, THE LOGIC (scripts/smoke-evidence/HANDOFF-quick-attack-report-2026-12-06.md,
 * section 8, tests 1 to 5). Storage, ids and numbers only.
 */
import fs from 'node:fs';
import path from 'node:path';
import { addQuickAttacks, applyMultiattackWithQuick, previewMultiattackWithQuick, quickAttackFields, attackProblem, attackStates } from '../attack-edit.mjs';
import { attackChoices, multiattackState, actionsOf, removeMultiattack, applyMultiattack, isMultiattackRow } from '../multiattack-edit.mjs';
import { rowsOfSheet } from '../row-fields.mjs';
import { balanceCheck } from '../balance-check.mjs';

const ROOT = path.resolve(__dirname, '../../../../..');
const PINNED = JSON.parse(fs.readFileSync(path.join(ROOT, 'tests/fixtures/statblock-recorded-sheets.json'), 'utf8'));
const clone = (x) => JSON.parse(JSON.stringify(x));
const pinned = (k) => clone(PINNED[k].sheet);
const textOf = (r) => r?.text ?? r?.description;
const dpr = (s) => balanceCheck(s, { edition: s.sections ? '2024' : '2014' }).stats.find((x) => x.key === 'dpr').value;
// what the form does: its quick attacks get ids from the sheet with all of them added
function formQuick(sheet, made) {
  const working = clone(sheet);
  const ids = addQuickAttacks(working, made);
  return { quick: made.map((q, i) => ({ ...q, id: ids[i] })), working };
}
// a sheet that has been through a form already, so its rows carry ids
function withIds(sheet) { applyMultiattack(sheet, multiattackState(sheet).fields); return sheet; }

describe('1. one quick attack, applied, is one new attack row the Multiattack points at', () => {
  for (const k of ['pitfiend', 'iress']) for (const ids of [false, true]) {
    test(`${k}, ${ids ? 'with' : 'without'} row ids`, () => {
      const s = ids ? withIds(pinned(k)) : pinned(k);
      const n = actionsOf(s).length;
      const { quick } = formQuick(s, [{ name: 'Tail Lash', fields: quickAttackFields(s, { n: 2, die: 8, type: 'Bludgeoning' }) }]);
      const fields = { kind: 'multiattack', lines: [{ count: 2, rows: [quick[0].id] }], replace: null, also: null };
      applyMultiattackWithQuick(s, fields, quick);
      const rows = actionsOf(s);
      expect(rows).toHaveLength(n + 1); // both sheets have a Multiattack already: one new row, the attack
      const tail = rows.find((r) => r.name === 'Tail Lash');
      expect(rows[rows.length - 1]).toBe(tail); // at the end of Actions
      expect(tail.fields.kind).toBe('attack');
      expect(tail.id).toBe(quick[0].id); // the id the form showed
      expect(rows.find(isMultiattackRow).fields.lines[0].rows).toEqual([tail.id]);
    });
  }
});

describe('2. the preview and Done make the same sheet', () => {
  test('same rows, ids and sentences', () => {
    const s = pinned('pitfiend');
    const { quick } = formQuick(s, [{ name: 'Tail Lash', fields: quickAttackFields(s, { n: 2, die: 8, type: 'Bludgeoning' }) }]);
    const fields = { kind: 'multiattack', lines: [{ count: 1, rows: [quick[0].id] }], replace: null, also: null };
    const preview = previewMultiattackWithQuick(s, fields, quick);
    applyMultiattackWithQuick(s, fields, quick);
    const sig = (x) => rowsOfSheet(x).map((r) => [r.id, r.name, textOf(r)]);
    expect(sig(preview.sheet)).toEqual(sig(s));
  });
});

describe('3. only the quick attacks the routine uses are added, in the order made', () => {
  test('one unused is dropped; two used are added in order, and the routine points at their real ids', () => {
    const s = pinned('pitfiend');
    const made = ['Tail Lash', 'Horn', 'Wing'].map((name) => ({ name, fields: quickAttackFields(s, { n: 1, die: 6, type: 'Bludgeoning' }) }));
    const { quick } = formQuick(s, made);
    const fields = { kind: 'multiattack', lines: [{ count: 1, rows: [quick[2].id] }], replace: quick[0].id, also: null };
    applyMultiattackWithQuick(s, fields, quick);
    const names = actionsOf(s).map((r) => r.name);
    expect(names.slice(-2)).toEqual(['Tail Lash', 'Wing']);
    expect(names).not.toContain('Horn');
    const ma = actionsOf(s).find(isMultiattackRow).fields;
    const byId = (id) => actionsOf(s).find((r) => r.id === id)?.name;
    expect([byId(ma.lines[0].rows[0]), byId(ma.replace)]).toEqual(['Wing', 'Tail Lash']);
  });
});

describe('4. a quick attack that cannot be added yet', () => {
  test('no name, no type, a name on the sheet, or a name another quick attack has', () => {
    const s = pinned('pitfiend');
    const ok = quickAttackFields(s, { n: 1, die: 6, type: 'Bludgeoning' });
    expect(attackProblem(s, { name: '', fields: ok })).not.toBe('');
    expect(attackProblem(s, { name: 'Tail', fields: quickAttackFields(s, { n: 1, die: 6, type: '' }) })).not.toBe('');
    expect(attackProblem(s, { name: 'Bite', fields: ok })).not.toBe('');
    const { working } = formQuick(s, [{ name: 'Tail', fields: ok }]);
    expect(attackProblem(working, { name: 'tail', fields: ok })).not.toBe('');
    expect(attackProblem(working, { name: 'Horn', fields: ok })).toBe('');
  });
});

describe('5. a sheet with no attack rows: a routine of quick attacks only', () => {
  test('applies, and the page prices it as the count times the new attack\'s average', () => {
    const s = pinned('pitfiend');
    removeMultiattack(s);
    const states = attackStates(s, 'Actions');
    s.sections.Actions = s.sections.Actions.filter((r, i) => !states[i]);
    expect(attackChoices(s)).toHaveLength(0);
    const { quick, working } = formQuick(s, [{ name: 'Tail Lash', fields: quickAttackFields(s, { n: 2, die: 8, type: 'Bludgeoning' }) }]);
    const avg = attackChoices(working).find((c) => c.id === quick[0].id).avg;
    applyMultiattackWithQuick(s, { kind: 'multiattack', lines: [{ count: 3, rows: [quick[0].id] }], replace: null, also: null }, quick);
    expect(actionsOf(s).filter(isMultiattackRow)).toHaveLength(1);
    expect(dpr(s)).toBe(3 * avg);
  });
});
