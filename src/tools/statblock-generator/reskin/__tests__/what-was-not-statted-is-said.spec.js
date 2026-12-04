/**
 * WHAT WAS NOT STATTED IS SAID (work order of 13 December, Part 1, as amended by Fable after the first replay,
 * plans/HANDOFF-say-what-was-not-statted-and-size-2026-12-13.md).
 *
 * The engine's own records — the ledger, the credit check's verdicts, the absences that took nothing — decide
 * which of the GM's requests the card names. Return values of the list builder, then the builder on the
 * recorded sheets the critic read. No test reads copy or a prompt.
 */
import fs from 'node:fs';
import path from 'node:path';
import { notStattedFrom, NOT_STATTED_MAX } from '../generate.mjs';

const C = (text, over = {}) => ({ text, kind: 'mechanical', head: false, polarity: null, ...over });
const open = (clause) => ({ clause, status: 'open' });
const answered = (clause, row) => ({ clause, status: 'answered', row });

describe('the list builder', () => {
  test('a request no ability answers is listed as not statted, with the GM\'s words exactly', () => {
    const out = notStattedFrom({ ledger: [open('kicks barrels')], clauses: [C('kicks barrels')] });
    expect(out).toEqual([{ request: 'kicks barrels', from: 'open', missing: null }]);
  });
  test('a "part" from the check is listed as may-not-match; the check\'s words are kept but are not the request', () => {
    const out = notStattedFrom({ ledger: [answered('swings on ropes', 'Quarterdeck Footing')], clauses: [C('swings on ropes')],
      credit: [{ request: 'swings on ropes', verdict: 'part', missing: 'climbing rigging, not swinging on ropes', rows: ['Quarterdeck Footing'] }] });
    expect(out).toEqual([{ request: 'swings on ropes', from: 'part', missing: 'climbing rigging, not swinging on ropes' }]);
  });
  test('a "part" whose answering ability was written after the check is not listed', () => {
    const out = notStattedFrom({ ledger: [answered('the shark is a ghost', 'Ghost in the Current')], clauses: [C('the shark is a ghost')],
      credit: [{ request: 'the shark is a ghost', verdict: 'part', missing: 'x', rows: [] }] });
    expect(out).toEqual([]);
  });
  test('an absence that took nothing, and that the check judged not done with a reason, is listed as not statted', () => {
    const out = notStattedFrom({ lacks: ["Can't leave the river"], clauses: [C("Can't leave the river", { polarity: 'lacks' })],
      credit: [{ request: "Can't leave the river", verdict: 'no', missing: 'no restriction against leaving the river; it has a 60 ft. fly speed', rows: [] }] });
    expect(out).toEqual([{ request: "Can't leave the river", from: 'lack', missing: 'no restriction against leaving the river; it has a 60 ft. fly speed' }]);
  });
  // the canary forty: "no magic at all" on a templar with no magic took nothing because the sheet honoured it
  test.each([
    ['the check said "no" with the reason "none"', [{ request: 'no magic at all', verdict: 'no', missing: 'none', rows: [] }]],
    ['the check never judged it', []],
    ['the check passed it', [{ request: 'no magic at all', verdict: 'yes', missing: '', rows: [] }]],
  ])('an absence that took nothing is not listed when %s', (_, credit) => {
    expect(notStattedFrom({ lacks: ['no magic at all'], clauses: [C('no magic at all', { polarity: 'lacks' })], credit })).toEqual([]);
  });
  test('never listed: a "yes", the head, a descriptive clause, a lack still in the ledger, a typed fact', () => {
    const out = notStattedFrom({
      ledger: [open('a'), open('b'), open('c'), open('d'), { clause: 'e', status: 'open', kind: 'fact' }],
      clauses: [C('a'), C('b', { head: true }), C('c', { kind: 'descriptive' }), C('d', { polarity: 'lacks' }), C('e')],
      credit: [{ request: 'a', verdict: 'yes', rows: [] }],
    });
    expect(out).toEqual([]);
  });
  test('four at most, open and absent before partial', () => {
    const parts = ['p1', 'p2', 'p3'];
    const out = notStattedFrom({
      ledger: [...parts.map((p) => answered(p, 'Row')), open('o1'), open('o2')],
      clauses: [...parts, 'o1', 'o2'].map((t) => C(t)),
      credit: [...parts.map((p) => ({ request: p, verdict: 'part', missing: '', rows: ['Row'] })), { request: 'l1', verdict: 'no', missing: 'it can still do it', rows: [] }],
      lacks: ['l1'],
    });
    expect(out).toHaveLength(NOT_STATTED_MAX);
    expect(out.map((x) => x.from)).toEqual(['open', 'open', 'lack', 'part']);
  });
});

// THE BUILDER ON THE RECORDED SHEETS (the GM forty as re-recorded on 13 December). Each sheet's tape saves the
// engine's own records; the builder is run on them, so the test reads what the engine knew, not what it printed.
// PINNED (3 December): the generator order re-records the forties, which puts other monsters behind these prefixes;
// the sheets as committed before that are kept in fixtures/sheets, and the tests read them
const PINNED_DIR = path.resolve(__dirname, 'fixtures/sheets');
const recorded = (prefix) => {
  const f = fs.readdirSync(PINNED_DIR).find((x) => x.startsWith(`gm40-${prefix}`));
  const s = JSON.parse(fs.readFileSync(path.join(PINNED_DIR, f), 'utf8')).sheet;
  const g = s.generation ?? s.other_edition?.generation ?? {};
  return { g, built: notStattedFrom({ ledger: g.ledger ?? [], credit: g.credit_check ?? [], clauses: g.clauses ?? [], lacks: g.lacks_took_nothing ?? [] }) };
};

describe('the sheets the critic read', () => {
  // RE-ROLLED ON 13 DECEMBER: the check said "no" ("no theft or object-stealing ability"), and the catalog then placed
  // "Light Fingers", which steals. A request answered after the check is not named.
  test('s06, the pixie thief: answered after the check by "Light Fingers", so it is not named', () => {
    const { built, g } = recorded('06-');
    expect((g.credit_check ?? []).find((x) => x.request === 'steals one thing and runs')?.verdict).toBe('no');
    expect((g.ledger ?? []).find((x) => x.clause === 'steals one thing and runs')?.row).toBe('Light Fingers');
    expect(built.map((x) => x.request)).not.toContain('steals one thing and runs');
    expect(g.not_statted).toEqual(built); // what was saved is what the builder makes from the records
  });
  test('s31, the invisible hunter: its request is named', () => {
    expect(recorded('31-').built.map((x) => x.request)).toContain('invisible hunter with a shoulder cannon');
  });
  test('s20, the Lady: "Can\'t leave the river" is named, as an absence that took nothing', () => {
    expect(recorded('20-').built).toContainEqual(expect.objectContaining({ request: "Can't leave the river", from: 'lack' }));
  });
  test('s04, Tobias Crane, who got everything he asked for: nothing is named', () => {
    expect(recorded('04-').built).toEqual([]);
  });
});
