/**
 * The maker's blank sheet (plans/HANDOFF-maker-blank-sheet-order-2026-12-14.md): in either edition's own shape, it opens
 * and saves back identical, raises no arithmetic finding and flags nothing at CR 0.
 */
import { blankSheet } from '../blank-sheet.mjs';
import { openEdit, finishEdit, editionOf } from '@/tools/statblock-generator/format-2024/sheet-edit.mjs';
import { balanceCheck } from '@/tools/statblock-generator/format-2024/balance-check.mjs';

const clone = (x) => JSON.parse(JSON.stringify(x));
let quiet;
beforeAll(() => { quiet = [jest.spyOn(console, 'log').mockImplementation(() => {}), jest.spyOn(console, 'warn').mockImplementation(() => {})]; });
afterAll(() => quiet.forEach((s) => s.mockRestore()));

describe('the blank sheet', () => {
  for (const ed of ['2024', '2014']) {
    test(`${ed}: its own edition's shape, no abilities, CR 0`, () => {
      const m = blankSheet(ed);
      expect(editionOf(m)).toBe(ed);
      expect(m.origin).toEqual({ kind: 'blank' });
      const rows = ed === '2024' ? Object.values(m.sections).flat() : [...(m.abilities ?? []), ...(m.actions ?? [])];
      expect(rows).toEqual([]);
    });
    test(`${ed}: opened and saved untouched, it comes back identical`, () => {
      const m = blankSheet(ed);
      expect(finishEdit(openEdit(clone(m)))).toEqual(m);
    });
    test(`${ed}: the balance check raises no arithmetic finding and flags nothing at CR 0`, () => {
      const c = balanceCheck(clone(blankSheet(ed)), { edition: ed });
      expect(c.arithmetic).toEqual([]);
      expect(Number(c.cr)).toBe(0);
      expect(c.unflagged).toBeTruthy();
    });
  }
  test('2014: the type line has no stray space when there is no creature type', () => {
    expect(blankSheet('2014').type_and_alignment).not.toMatch(/\s,/);
  });
});
