/**
 * A MULTIATTACK THAT USES SPELLCASTING NAMES THE SPELL (the three-notes order, 15 December 2026; Kenji: "usually the
 * multiattack replacement is limited to a specific spell"). Print's three sentences, written by the form's writer and read
 * back by its reader: the Adult Black Dragon's swap "to cast *Acid Arrow* (level 3 version)", the Oni's swap with no spell,
 * the Dryad's "and it can use Spellcasting to cast *Charm Monster*".
 */
import SRD24 from '@/data/srd52-monsters.json';
import { readRow, writeRow, rowContext, ensureRowIds } from '../row-fields.mjs';

const clone = (x) => JSON.parse(JSON.stringify(x));
const sheetOf = (name) => { const m = ensureRowIds(clone(SRD24.find((x) => x.name === name))); return { m, ctx: rowContext(m, { edition: '2024' }) }; };
const rowNamed = (m, n) => m.sections.Actions.find((r) => r.name.replace(/ \(.*\)$/, '') === n);
const multi = (m) => m.sections.Actions.find((r) => r.name === 'Multiattack');
const roundTrip = (m, ctx, fields) => { const text = writeRow({ name: 'Multiattack', fields }, ctx); return { text, back: readRow({ name: 'Multiattack', text }, 'Actions', ctx)?.fields }; };

describe('a Multiattack that uses Spellcasting', () => {
  test('the Adult Black Dragon: print\'s sentence reads, the spell and its note kept, and writes back exactly', () => {
    const { m, ctx } = sheetOf('Adult Black Dragon');
    const row = multi(m);
    const { fields } = readRow(row, 'Actions', ctx);
    expect(fields.replace).toBe(rowNamed(m, 'Spellcasting').id);
    expect(fields.replaceCast).toBe('*Acid Arrow* (level 3 version)');
    expect(writeRow({ ...row, fields }, ctx)).toBe(row.text);
  });
  test('the Oni\'s swap names no spell, and none is added', () => {
    const { m, ctx } = sheetOf('Oni');
    const f = { kind: 'multiattack', lines: [{ count: 2, rows: [rowNamed(m, 'Claw').id] }], replace: rowNamed(m, 'Spellcasting').id, also: null };
    const { text, back } = roundTrip(m, ctx, f);
    expect(text).toMatch(/It can replace one attack with a use of Spellcasting\.$/);
    expect(back).toEqual(f);
  });
  test('the Dryad\'s "and it can use Spellcasting to cast" reads back to the spell', () => {
    const { m, ctx } = sheetOf('Dryad');
    const f = { kind: 'multiattack', lines: [{ count: 1, rows: [rowNamed(m, 'Vine Lash').id] }], replace: null, also: rowNamed(m, 'Spellcasting').id, alsoCast: 'Charm Monster' };
    const { text, back } = roundTrip(m, ctx, f);
    expect(text).toMatch(/, and it can use Spellcasting to cast \*Charm Monster\*\.$/);
    expect(back).toEqual({ ...f, alsoCast: '*Charm Monster*' });
  });
  test('a spell typed with a note keeps the note as typed, the spell\'s name in italics', () => {
    const { m, ctx } = sheetOf('Adult Black Dragon');
    const f = { kind: 'multiattack', lines: [{ count: 3, rows: [rowNamed(m, 'Rend').id] }], replace: rowNamed(m, 'Spellcasting').id, also: null, replaceCast: 'Acid Arrow (level 3 version)' };
    expect(roundTrip(m, ctx, f).text).toBe(multi(m).text);
  });
  test('a spell named on a row that is not Spellcasting is not written', () => {
    const { m, ctx } = sheetOf('Adult Black Dragon');
    const breath = m.sections.Actions.find((r) => /Breath/.test(r.name));
    const f = { kind: 'multiattack', lines: [{ count: 3, rows: [rowNamed(m, 'Rend').id] }], replace: breath.id, also: null, replaceCast: 'Fireball' };
    expect(roundTrip(m, ctx, f).text).not.toMatch(/to cast/);
  });
  test('a Multiattack with no spell named is written as before', () => {
    const { m, ctx } = sheetOf('Glabrezu');
    const f = { kind: 'multiattack', lines: [{ count: 2, rows: [rowNamed(m, 'Pincer').id] }], replace: null, also: rowNamed(m, 'Pummel').id };
    expect(roundTrip(m, ctx, f).text).toBe('The glabrezu makes two Pincer attacks and uses Pummel.');
  });
});
