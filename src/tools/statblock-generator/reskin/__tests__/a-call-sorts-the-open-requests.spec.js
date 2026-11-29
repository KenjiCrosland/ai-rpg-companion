/**
 * A CALL SORTS THE TYPED REQUESTS THAT HAVE NO ROW (plans/HANDOFF-a-call-sorts-the-open-requests-2026-12-01.md).
 *
 * Which typed requests the catch-up ("repair") call is handed used to be a four-letter word match
 * against the sheet's row names and catalog text, plus the first two in typed order. A request
 * sharing a word start with any row was treated as answered and never handed on, and the two places
 * were spent on whatever came first. Now a request is open when no row is tied to it, and a call
 * sorts the open ones: already on the sheet, not something a row can do, or needs a row.
 */
import { generateReskin } from '../generate.mjs';
import { validateSort, validateSortResponse, buildSortPrompt } from '../sort-asks.mjs';

const keysOf = (p, field) => { const i = p.indexOf(`"${field}": {`); if (i < 0) return []; return [...p.slice(i + field.length + 5, p.indexOf('}', i)).matchAll(/"([^"]+)":\s*"</g)].map((m) => m[1]); };
const EMPTY = { attacks: [], saves: [], traits: [], strikes: [], riders: [], auras: [], reactions: [], crossRef: null, unplaced: [] };
const SORT_HEAD = 'A game master typed a monster and the sheet below was built from it';
const REPAIR_HEAD = 'You are repairing the ABILITIES';

/**
 * A homebrew sheet whose typed phrases the naming call marks mechanical and no seat answers.
 * `sort(requests, prompt)` returns the sort call's verdicts by request text, or throws.
 * `rename` renames the chassis's melee row, so its NAME can share a word with a request.
 */
const build = async ({ concept, mechanical, sort, rename = null, name = 'Reed Lady' }) => {
  let cached = null; const asked = { sort: [], repair: [] };
  const sheet = await generateReskin({
    mechanics: [], archetype: 'brute', concept, userConcept: concept, cr: 5, fixedName: name,
    path: { path: 'homebrew', print_body: null, relation: null, class: null },
  }, async (p0) => {
    const p = typeof p0 === 'string' ? p0 : JSON.stringify(p0);
    if (p.startsWith(SORT_HEAD)) {
      asked.sort.push(p);
      const reqs = [...p.matchAll(/^(\d+)\. "(.*)"$/gm)].map((m) => m[2]);
      return JSON.stringify({ sorted: reqs.map((r, i) => ({ n: i + 1, ...sort(r) })) });
    }
    if (p.startsWith(REPAIR_HEAD)) { asked.repair.push(p); return JSON.stringify(EMPTY); }
    if (/"hold_shape": \{"shape"/.test(p)) return JSON.stringify({ shoots: { yes: false, because: '' }, is_a_swarm: { yes: false, because: '' }, hold_shape: { shape: 'none', because: '' }, casts: { yes: false, because: '', implied_by_kind: false } });
    if (p.startsWith('You are inventing the SIGNATURE ability')) return JSON.stringify({ action: { idea: 'It fights the way its kind fights.', section: 'action', trigger: 'on_action', effect: 'damage', family: 'brute' } });
    if (p.startsWith("A monster's signature ability has been described in plain words")) return JSON.stringify({ template: null, declined_because: 'no_fit', closest: null, missing: 'nothing in the catalog' });
    if (p.startsWith('You are writing ONE ability')) return JSON.stringify(EMPTY);
    const rk = keysOf(p, 'renames');
    if (rk.length || !cached) {
      cached = JSON.stringify({ name, type: 'Fey', size: 'Medium', alignment: 'Neutral', senses: '', languages: '',
        renames: Object.fromEntries(rk.map((k, i) => [k, /Melee Attack/.test(k) ? (rename ?? 'Claw') : `Named Row${i}`])), damage_types: { [rename ?? 'Claw']: 'Slashing' },
        conditions: { condition_minor: 'Prone' }, melee_rider: 'none', wildcard: '', lacks: [],
        clauses: mechanical.map((text) => ({ text, kind: 'mechanical', when: 'unsaid', how_often: 'unsaid', shape: 'unsaid', mechanic: 'unsaid' })) });
    }
    return cached;
  });
  return { sheet, asked };
};
const handed = (asked) => asked.repair.join('\n');
const rows = (m) => Object.values(m.sections ?? {}).flat().filter((e) => e?.name);

describe('the validator', () => {
  const rowsS = [{ sec: 'Traits', name: 'Snarling Commands', text: 'While Bloodied…' }];
  const v = (sorted, requests = ['a', 'b']) => validateSort(JSON.stringify({ sorted }), { rows: rowsS, requests });
  test('on_sheet stands when the named row is on the sheet, any case, without its bracketed suffix', () => {
    expect(v([{ n: 1, is: 'on_sheet', row: 'snarling commands (2/Day)' }])[0]).toMatchObject({ is: 'on_sheet', row: 'Snarling Commands', by: 'call' });
  });
  test('on_sheet naming a row that is not there is a request that needs a row', () => {
    expect(v([{ n: 1, is: 'on_sheet', row: 'Howling Fury' }])[0]).toMatchObject({ is: 'needs_row', by: 'default' });
  });
  test('not_a_row and needs_row stand as answered', () => {
    const out = v([{ n: 1, is: 'not_a_row' }, { n: 2, is: 'needs_row' }]);
    expect(out.map((x) => x.is)).toEqual(['not_a_row', 'needs_row']);
  });
  test('a missing number, an unknown verdict, or an unreadable answer needs a row', () => {
    expect(v([{ n: 2, is: 'maybe' }]).map((x) => [x.is, x.by])).toEqual([['needs_row', 'default'], ['needs_row', 'default']]);
    expect(validateSort('not json', { rows: rowsS, requests: ['a'] })[0].is).toBe('needs_row');
    expect(validateSortResponse('{"name":"x"}')).toBe(false);
    expect(validateSortResponse('{"sorted":[]}')).toBe(true);
  });
  test('the prompt lists the requests by number and carries no example', () => {
    const p = buildSortPrompt({ name: 'X', cr: 3, typed: 'a fox', rows: rowsS, requests: ['steals hats', 'a fox'] });
    expect(p.startsWith(SORT_HEAD)).toBe(true);
    expect(p).toMatch(/^1\. "steals hats"$/m); expect(p).toMatch(/^2\. "a fox"$/m);
  });
});

describe('through the pipeline', () => {
  const LADY = 'A reed spirit. It takes the shape of whoever the victim misses most.';
  test('a request that shares a word with a row is still handed on: the word match decides nothing', async () => {
    // the chassis's melee row is renamed "Shape Lash": under the word match, "shape" claimed the request
    const { asked } = await build({ concept: LADY, mechanical: ['It takes the shape of whoever the victim misses most'], rename: 'Shape Lash', sort: () => ({ is: 'needs_row' }) });
    expect(asked.sort).toHaveLength(1);
    expect(handed(asked)).toMatch(/takes the shape of whoever the victim misses most/);
  });
  test('"already on the sheet" ties that row to the request; the catch-up call is not handed it and the ledger reads it answered', async () => {
    const { sheet, asked } = await build({ concept: 'A gnoll warlord. He fights harder when bloodied.', mechanical: ['He fights harder when bloodied'], sort: () => ({ is: 'on_sheet', row: 'Claw' }) });
    expect(asked.sort.join('')).toMatch(/fights harder when bloodied/);
    expect(handed(asked)).not.toMatch(/fights harder when bloodied/);
    const tied = rows(sheet).find((e) => (e.sortedAnswers ?? []).includes('He fights harder when bloodied'));
    expect(tied?.name).toBe('Claw');
    expect(tied.clause).toBeUndefined(); // the credit adds the request's id, never the row's own clause, which a later pass may still fill
    expect(sheet.generation.ledger.find((e) => e.clause === 'He fights harder when bloodied')).toMatchObject({ status: 'answered' });
  });
  test('one row already on the sheet can answer two requests, and the ledger reads both answered', async () => {
    const { sheet } = await build({ concept: 'A gnoll warlord. He fights harder when bloodied. He never gives ground.', mechanical: ['He fights harder when bloodied', 'He never gives ground'], sort: () => ({ is: 'on_sheet', row: 'Claw' }) });
    // "He never gives ground" keys no stock row, so only the sort's credit answers it
    expect(sheet.generation.ledger.find((e) => e.clause === 'He never gives ground')).toMatchObject({ status: 'answered', row: 'Claw', boundBy: 'sort' });
    expect(sheet.generation.ledger.find((e) => e.clause === 'He fights harder when bloodied')).toMatchObject({ status: 'answered' });
  });
  test('"not a row" takes no place: the real request typed after it is handed on', async () => {
    const cat = 'A tower familiar. It is a cat. I need the thing in the library. It teleports short distances.';
    const { sheet, asked } = await build({ concept: cat, mechanical: ['It is a cat', 'I need the thing in the library', 'It teleports short distances'],
      sort: (r) => ({ is: /teleports/.test(r) ? 'needs_row' : 'not_a_row' }) });
    expect(handed(asked)).toMatch(/teleports short distances/);
    expect(handed(asked)).not.toMatch(/is a cat|the thing in the library/);
    expect(sheet.generation.ledger.filter((e) => e.status === 'not_a_row').map((e) => e.clause)).toEqual(expect.arrayContaining(['It is a cat']));
  });
  test('a failed sort hands on every unanswered request, the first two, as before', async () => {
    const { asked } = await build({ concept: 'A sea thing. It swims fast. It spits ink. It has a crew.', mechanical: ['It swims fast', 'It spits ink', 'It has a crew'], sort: () => { throw new Error('timeout'); } });
    const h = handed(asked);
    expect(h).toMatch(/swims fast/); expect(h).toMatch(/spits ink/); expect(h).not.toMatch(/has a crew/);
  });
  test('more than two needing a row: two are handed on, the rest read not-reached on the ledger', async () => {
    const { sheet, asked } = await build({ concept: 'A pirate thing. It parries blows. It spits ink. It swings on ropes.', mechanical: ['It parries blows', 'It spits ink', 'It swings on ropes'], sort: () => ({ is: 'needs_row' }) });
    expect(handed(asked)).not.toMatch(/swings on ropes/);
    expect(sheet.generation.ledger.find((e) => e.clause === 'It swings on ropes')).toMatchObject({ status: 'open', reason: 'not-reached' });
  });
  test('a sheet with nothing unanswered makes no sort call', async () => {
    const { asked } = await build({ concept: 'A plain brute.', mechanical: [], sort: () => ({ is: 'needs_row' }) });
    expect(asked.sort).toHaveLength(0);
  });
});
