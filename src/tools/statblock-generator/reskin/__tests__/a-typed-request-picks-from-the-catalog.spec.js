/**
 * A TYPED REQUEST PICKS FROM THE CATALOG BEFORE ANYTHING IS INVENTED
 * (plans/HANDOFF-typed-requests-pick-from-the-catalog-2026-12-03.md).
 *
 * The two signature seats invent an ability and then ask whether a template matches the invention,
 * so the right template was sometimes never offered and sometimes declined because the invention
 * had grown extras. One call now names a template for each of the GM's requests from the whole
 * legal catalog; one it calls exact is put to the template step as a second judge, and on a refusal
 * the seat is fitted from its invented idea exactly as before.
 */
import { generateReskin } from '../generate.mjs';
import { buildPickPrompt, validatePick, validatePickResponse, seatPicks } from '../pick-from-catalog.mjs';

const PICK_HEAD = 'A game master typed a monster. The numbered requests below are things they typed';
const FIT_HEAD = "A monster's signature ability has been described in plain words";
const keysOf = (p, field) => { const i = p.indexOf(`"${field}": {`); if (i < 0) return []; return [...p.slice(i + field.length + 5, p.indexOf('}', i)).matchAll(/"([^"]+)":\s*"</g)].map((m) => m[1]); };
const EMPTY = { attacks: [], saves: [], traits: [], strikes: [], riders: [], auras: [], reactions: [], crossRef: null, unplaced: [] };
const menuIds = (p) => [...p.matchAll(/^- ([a-z0-9:-]+) \[/gm)].map((m) => m[1]);

/**
 * A homebrew brute whose naming call marks `requests` mechanical. The idea call anchors the action
 * seat to `actionAnchor` and the trait seat to `traitAnchor` (1-based request numbers, or null).
 * `pick(requests)` answers the pick call (or throws); `accept(prompt)` says whether the template step
 * takes the one template it is shown. Every other template-step prompt is refused.
 */
const build = async ({ requests, actionAnchor = null, traitAnchor = null, pick = () => ({ picks: [] }), accept = () => true, override = () => null }) => {
  const concept = `a fey knight who ${requests.join(' and ')}`;
  let cached = null; const asked = { pick: [], fit: [], seat: [] };
  const sheet = await generateReskin({
    mechanics: [], archetype: 'brute', concept, userConcept: concept, cr: 5, fixedName: 'Fey Knight',
    path: { path: 'homebrew', print_body: null, relation: null, class: null },
  }, async (p0) => {
    const p = typeof p0 === 'string' ? p0 : JSON.stringify(p0);
    { const o = override(p); if (o != null) return o; }
    if (p.startsWith(PICK_HEAD)) { asked.pick.push(p); return JSON.stringify(pick(requests)); }
    if (p.startsWith('A game master typed a monster and the sheet')) return JSON.stringify({ sorted: [] });
    if (p.startsWith('You are repairing the ABILITIES')) { (asked.repair ??= []).push(p); return JSON.stringify(EMPTY); }
    if (/"hold_shape": \{"shape"/.test(p)) return JSON.stringify({ shoots: { yes: false, because: '' }, is_a_swarm: { yes: false, because: '' }, hold_shape: { shape: 'none', because: '' }, casts: { yes: false, because: '' } });
    if (p.startsWith('You are inventing the SIGNATURE ability')) {
      return JSON.stringify({
        action: { idea: 'It cuts a ring of silver light around itself.', section: 'action', trigger: 'save', effect: 'damage', family: 'brute', ...(actionAnchor ? { clause: actionAnchor } : {}) },
        trait: { idea: 'Its hide is thick and hard to cut through.', section: 'trait', trigger: 'always', effect: 'defense', family: 'brute', ...(traitAnchor ? { clause: traitAnchor } : {}) },
      });
    }
    if (p.startsWith(FIT_HEAD)) {
      asked.fit.push(p);
      const ids = menuIds(p);
      if (ids.length === 1 && accept(p)) return JSON.stringify({ template: ids[0], because: 'the request', asked: '', name: 'Silver Step' });
      return JSON.stringify({ template: null, declined_because: 'no_fit', closest: null, missing: 'nothing offered' });
    }
    if (p.startsWith('You are writing ONE ability')) { asked.seat.push(p); return JSON.stringify(EMPTY); }
    const rk = keysOf(p, 'renames');
    if (rk.length || !cached) {
      cached = JSON.stringify({ name: 'Fey Knight', type: 'Fey', size: 'Medium', alignment: 'Neutral', senses: '', languages: '',
        renames: Object.fromEntries(rk.map((k, i) => [k, /Melee Attack/.test(k) ? 'Claw' : `Named Row${i}`])), damage_types: { Claw: 'Slashing' },
        conditions: { condition_minor: 'Prone' }, melee_rider: 'none', wildcard: '', lacks: [],
        clauses: requests.map((text) => ({ text, kind: 'mechanical', when: 'unsaid', how_often: 'unsaid', shape: 'unsaid', mechanic: 'unsaid' })) });
    }
    return cached;
  });
  return { sheet, asked };
};
const rows = (m) => Object.entries(m.sections ?? {}).flatMap(([sec, es]) => es.map((e) => ({ sec, ...e })));
const TELEPORT = 'can teleport short distances';
const SCARY = 'is scary when low on health';
const HITS = 'hits like a falling oak';
const blinkFor = (n) => () => ({ picks: [{ request: n, template: 'blink', fit: 'exact' }] });
const none = (requests) => ({ picks: requests.map((_, i) => ({ request: i + 1, template: 'none', fit: 'none' })) });

describe('the prompt and the validator', () => {
  const p = buildPickPrompt({ name: 'X', cr: 5, type: 'Fey', typed: 'a fox', rows: [{ sec: 'Actions', name: 'Bite', text: 'Melee Attack Roll: +5' }], requests: ['steals hats', 'runs'], menuLines: ['- blink [Bonus Actions, Recharge 4-6]: The creature teleports.', '- disarm [Actions]: …'] });
  test('lists the requests by number and the templates, and carries no invented idea', () => {
    expect(p.startsWith(PICK_HEAD)).toBe(true);
    expect(p).toMatch(/^1\. "steals hats"$/m); expect(p).toMatch(/^2\. "runs"$/m);
    expect(menuIds(p)).toEqual(['blink', 'disarm']);
    expect(p).toMatch(/^- Bite \[Actions\]: /m);
    expect(p).not.toMatch(/THE IDEA/);
  });
  const v = (picks, requests = ['a', 'b']) => validatePick(JSON.stringify({ picks }), { requests, templateIds: ['blink', 'disarm'] });
  test('only an exact pick of a shown template for a shown request is kept', () => {
    expect(v([{ request: 1, template: 'blink', fit: 'exact' }]).kept).toEqual([{ n: 1, request: 'a', template: 'blink' }]);
    expect(v([{ request: 1, template: 'swallow', fit: 'exact' }]).kept).toEqual([]); // not shown
    expect(v([{ request: 3, template: 'blink', fit: 'exact' }]).kept).toEqual([]); // no such request
    expect(v([{ request: 1, template: 'blink', fit: 'partial' }]).kept).toEqual([]);
    expect(v([{ request: 1, template: 'none', fit: 'none' }]).kept).toEqual([]);
    expect(validatePick('not json', { requests: ['a'], templateIds: ['blink'] }).kept).toEqual([]);
    expect(validatePickResponse('{"picks":[]}')).toBe(true); expect(validatePickResponse('{"x":1}')).toBe(false);
  });
  test('a template named for two requests is kept once, for the earliest', () => {
    expect(v([{ request: 2, template: 'blink', fit: 'exact' }, { request: 1, template: 'blink', fit: 'exact' }]).kept).toEqual([{ n: 1, request: 'a', template: 'blink' }]);
  });
  test('a seat takes the pick for its own request, then a seat answering none, never one answering another', () => {
    const seats = (a, t) => [{ seat: 'action', anchor: a, carries: ['action', 'bonus_action', 'reaction', 'rider'] }, { seat: 'trait', anchor: t, carries: ['trait', 'reaction'] }];
    const sec = () => 'reaction';
    expect(Object.keys(seatPicks([{ n: 1, request: 'a', template: 'x' }], seats('b', 'a'), sec).bySeat)).toEqual(['trait']);
    expect(Object.keys(seatPicks([{ n: 1, request: 'a', template: 'x' }], seats('b', null), sec).bySeat)).toEqual(['trait']);
    expect(seatPicks([{ n: 1, request: 'a', template: 'x' }], seats('b', 'c'), sec).bySeat).toEqual({});
    expect(seatPicks([{ n: 1, request: 'a', template: 'x' }], seats(null, null), () => 'bonus_action').bySeat.action).toBeTruthy(); // the trait seat places no bonus action
    expect(seatPicks([{ n: 1, request: 'a', template: 'x' }], [seats(null, null)[1]], () => 'bonus_action').bySeat).toEqual({});
  });
});

describe('through the pipeline', () => {
  test('no typed request, no pick call', async () => {
    const { asked } = await build({ requests: [] });
    expect(asked.pick).toHaveLength(0);
  });

  test('a failed pick call builds the sheet as a pick of nothing does', async () => {
    const a = await build({ requests: [TELEPORT, SCARY], actionAnchor: 1, pick: () => { throw new Error('down'); } });
    const b = await build({ requests: [TELEPORT, SCARY], actionAnchor: 1, pick: none });
    expect(a.asked.pick).toHaveLength(1);
    expect(JSON.stringify(a.sheet.sections)).toBe(JSON.stringify(b.sheet.sections));
    expect(a.asked.fit).toEqual(b.asked.fit);
  });

  test('an exact pick lands in the seat anchored to its request, bound to it', async () => {
    const { sheet, asked } = await build({ requests: [TELEPORT, SCARY], actionAnchor: 1, pick: blinkFor(1) });
    const one = asked.fit.find((p) => menuIds(p).length === 1);
    expect(menuIds(one)).toEqual(['blink']);
    expect(one).toMatch(new RegExp(`THE IDEA \\(bonus_action / [a-z_]+ / movement\\): ${TELEPORT}`));
    const r = rows(sheet).find((e) => e.template === 'blink');
    expect(r).toMatchObject({ sec: 'Bonus Actions', picked: true, clauseBy: 'pick', clause: TELEPORT });
    expect(r.clauseId).toBeTruthy();
    expect(sheet.generation.ledger.find((e) => e.clause === TELEPORT)).toMatchObject({ status: 'answered', boundBy: 'pick' });
  });

  test('with no seat anchored to the request, the pick takes a seat anchored to none', async () => {
    const { sheet } = await build({ requests: [TELEPORT, SCARY], pick: blinkFor(1) });
    expect(rows(sheet).find((e) => e.template === 'blink')).toMatchObject({ picked: true });
  });

  // CHANGED 9 DECEMBER (plans/HANDOFF-the-catalog-before-the-catch-up-writer-2026-12-09.md, Part 3):
  // a pick no seat could take is no longer dropped. It is not tried in a seat (as before), and it is
  // placed at the catch-up point, where the request would otherwise go to the freehand writer.
  test('a pick is not tried in a seat that answers another request; it is placed at the catch-up point instead', async () => {
    const { sheet, asked } = await build({ requests: [TELEPORT, SCARY, HITS], actionAnchor: 2, traitAnchor: 3, pick: blinkFor(1) });
    expect(asked.fit.some((p) => menuIds(p).length === 1 && menuIds(p)[0] === 'blink')).toBe(false);
    expect(rows(sheet).filter((e) => e.picked).map((e) => e.template)).toEqual(['blink']);
    expect(sheet.generation.ledger.find((e) => e.clause === TELEPORT)).toMatchObject({ status: 'answered', boundBy: 'pick' });
  });

  // CHANGED 9 DECEMBER (Part 3): the seat is still fitted exactly as without a pick; what changes is
  // that the request, still owed after the seats, is then answered from the catalog at the catch-up point.
  test('when the template step refuses the pick, the seat is fitted exactly as without one', async () => {
    const a = await build({ requests: [TELEPORT, SCARY], actionAnchor: 1, pick: blinkFor(1), accept: () => false });
    const b = await build({ requests: [TELEPORT, SCARY], actionAnchor: 1, pick: none, accept: () => false });
    expect(a.asked.fit.filter((p) => menuIds(p).length === 1 && menuIds(p)[0] === 'blink')).toHaveLength(1);
    expect(a.asked.fit.filter((p) => !(menuIds(p).length === 1 && menuIds(p)[0] === 'blink'))).toEqual(b.asked.fit);
    expect(a.asked.seat).toEqual(b.asked.seat); // a refused pick never reaches the freehand writer
    const seatRows = (m) => rows(m).filter((e) => !e.picked).map((e) => `${e.sec}/${e.name}`).sort();
    expect(seatRows(a.sheet)).toEqual(seatRows(b.sheet)); // every row the seats wrote is the same
    expect(rows(a.sheet).filter((e) => e.picked).map((e) => e.template)).toEqual(['blink']); // and the request is answered from the catalog
  });

  test('a picked rider the weld would refuse leaves the seat to its invented idea, as without a pick', async () => {
    const PULL = 'charges and knocks its prey back';
    const hook = () => ({ picks: [{ request: 1, template: 'charge-push', fit: 'exact' }] });
    const a = await build({ requests: [PULL, SCARY], actionAnchor: 1, pick: hook, accept: (p) => menuIds(p)[0] === 'charge-push' });
    const b = await build({ requests: [PULL, SCARY], actionAnchor: 1, pick: none, accept: (p) => menuIds(p)[0] === 'charge-push' });
    expect(a.asked.fit.filter((p) => menuIds(p).length === 1 && menuIds(p)[0] === 'charge-push')).toHaveLength(1); // it was tried
    expect(rows(a.sheet).some((e) => e.picked)).toBe(false);
    expect(a.asked.fit.filter((p) => !(menuIds(p).length === 1 && menuIds(p)[0] === 'charge-push'))).toEqual(b.asked.fit);
    expect(JSON.stringify(a.sheet.sections)).toBe(JSON.stringify(b.sheet.sections));
  });

  test('interpose is offered to the pick on a body without the warden style, and not to an ordinary seat', async () => {
    const { asked } = await build({ requests: [TELEPORT, SCARY], pick: none, accept: () => false });
    expect(menuIds(asked.pick[0])).toContain('interpose');
    expect(asked.fit.length).toBeGreaterThan(0);
    for (const p of asked.fit) expect(menuIds(p)).not.toContain('interpose');
  });
});

// PART 3 OF THE WORK ORDER OF 9 DECEMBER: a pick the seats could not take is placed at the catch-up
// point, before the freehand catch-up writer is asked. Exact or partial (the owner's D1).
describe('a pick the seats could not take is placed before the catch-up call writes', () => {
  const blinkFit = (fit) => () => ({ picks: [{ request: 1, template: 'blink', fit }] });
  const catchUpAsked = (asked, text) => (asked.repair ?? []).some((p) => p.includes(text));
  test('an exact pick no seat took: placed, tied by pick, and the catch-up call is not asked for it', async () => {
    const { sheet, asked } = await build({ requests: [TELEPORT, SCARY, HITS], actionAnchor: 2, traitAnchor: 3, pick: blinkFit('exact') });
    const row = rows(sheet).find((e) => e.template === 'blink');
    expect(row).toMatchObject({ clause: TELEPORT, clauseBy: 'pick', picked: true });
    expect(catchUpAsked(asked, TELEPORT)).toBe(false);
  });
  test('a partial pick: placed, and tied as pick-partial so the scoreboard can tell it apart', async () => {
    const { sheet } = await build({ requests: [TELEPORT, SCARY, HITS], actionAnchor: 2, traitAnchor: 3, pick: blinkFit('partial') });
    const row = rows(sheet).find((e) => e.template === 'blink');
    expect(row).toMatchObject({ clause: TELEPORT, clauseBy: 'pick-partial', pickedPartial: true });
    expect(sheet.generation.ledger.find((e) => e.clause === TELEPORT)).toMatchObject({ status: 'answered', boundBy: 'pick-partial' });
  });
  test('with no pick, or a pick of none, the request goes to the catch-up call as before', async () => {
    for (const pick of [none, () => ({ picks: [] })]) {
      const { sheet, asked } = await build({ requests: [TELEPORT, SCARY, HITS], actionAnchor: 2, traitAnchor: 3, pick });
      expect(rows(sheet).some((e) => e.template === 'blink')).toBe(false);
      expect(catchUpAsked(asked, TELEPORT)).toBe(true);
    }
  });
  test('a template already on the sheet is not placed twice; the request goes to the catch-up call, and the trace says why', async () => {
    // blink is placed for the first request; the second request's pick names blink too (partial)
    const lines = []; const orig = console.log; console.log = (...a) => lines.push(a.join(' '));
    let out;
    try { out = await build({ requests: [TELEPORT, SCARY, HITS], actionAnchor: 3, traitAnchor: 3, pick: () => ({ picks: [{ request: 1, template: 'blink', fit: 'exact' }, { request: 2, template: 'blink', fit: 'partial' }] }) }); } finally { console.log = orig; }
    expect(rows(out.sheet).filter((e) => e.template === 'blink')).toHaveLength(1);
    expect(lines.join('\n')).toMatch(/pick at the catch-up point: "is scary when low on health" -> blink \(partial\) — not placed: the template is already on the sheet/);
    expect((out.asked.repair ?? []).some((p) => p.includes(SCARY))).toBe(true);
  });
  test('a pick the call called "none" fit is never placed, even if it names a template', async () => {
    const { sheet } = await build({ requests: [TELEPORT, SCARY, HITS], actionAnchor: 2, traitAnchor: 3, pick: blinkFit('none') });
    expect(rows(sheet).some((e) => e.template === 'blink')).toBe(false);
  });
  test('a partial pick for a request some row already answers is never used', async () => {
    // the sort credits the request to a row already on the sheet: it never reaches the catch-up point
    const credit = (p) => (p.startsWith('A game master typed a monster and the sheet') ? JSON.stringify({ sorted: [{ n: 1, is: 'on_sheet', row: 'Claw', why: 'stub' }, { n: 2, is: 'needs_row', row: '', why: 'stub' }] }) : null);
    const { sheet } = await build({ requests: [TELEPORT, SCARY], pick: blinkFit('partial'), override: credit });
    expect(rows(sheet).some((e) => e.template === 'blink')).toBe(false);
    expect(sheet.generation.ledger.find((e) => e.clause === TELEPORT)).toMatchObject({ status: 'answered', boundBy: 'sort' });
  });
});

// ONE RECHARGE A SHEET (9 December). The first forty after the placement landed shipped the familiar's
// Blink Step (Recharge 4-6) beside its Fifty-Year Purging (Recharge 5-6): print fields two on 0 of 329
// blocks and the checker FAILs it. The placement reads the rows' own gates; no word is read.
describe('one Recharge a sheet, at the catch-up point', () => {
  const traced = async (picks) => {
    const lines = []; const orig = console.log; console.log = (...a) => lines.push(a.join(' '));
    let out;
    try { out = await build({ requests: [TELEPORT, SCARY, HITS], actionAnchor: 3, traitAnchor: 3, pick: () => ({ picks }) }); } finally { console.log = orig; }
    return { ...out, trace: lines.join('\n'), gated: rows(out.sheet).filter((e) => /\(Recharge [\d–-]+\)$/.test(e.name)) };
  };
  test('a second Recharge template is refused, the request goes to the catch-up call, and the trace says why', async () => {
    const { sheet, asked, trace, gated } = await traced([{ request: 1, template: 'blink', fit: 'exact' }, { request: 2, template: 'ground-burst', fit: 'exact' }]);
    expect(rows(sheet).some((e) => e.template === 'blink')).toBe(true);
    expect(rows(sheet).some((e) => e.template === 'ground-burst')).toBe(false);
    expect(gated).toHaveLength(1);
    expect(trace).toMatch(/"is scary when low on health" -> ground-burst \(exact\) — not placed: the sheet already carries a Recharge ability/);
    expect((asked.repair ?? []).some((p) => p.includes(SCARY))).toBe(true);
  });
  test('control: with no Recharge on the sheet, the same template is placed', async () => {
    const { sheet, gated } = await traced([{ request: 2, template: 'ground-burst', fit: 'exact' }]);
    expect(rows(sheet).some((e) => e.template === 'ground-burst')).toBe(true);
    expect(gated).toHaveLength(1);
  });
});

// ONE AURA A SHEET, AT THE CATCH-UP POINT (work order of 10 December, Part 3). The catalog already
// withheld a second aura from a sheet with one, but nothing declared that a fear or gaze aura IS one,
// so the Scroll-Fed Familiar got Vile Appearance (gaze-aura) beside its Fear Aura. The five aura
// templates now declare their family; the placement's "still legal" check reads it off the live sheet.
// (This frame's pick menu offers fear-aura and truth-aura, not gaze-aura, so the pair is fear and truth.)
import { templatesFor, sheetEngines } from '../templates.mjs';
describe('one aura a sheet', () => {
  const traced = async (picks) => {
    const lines = []; const orig = console.log; console.log = (...a) => lines.push(a.join(' '));
    let out;
    try { out = await build({ requests: [TELEPORT, SCARY, HITS], actionAnchor: 3, traitAnchor: 3, pick: () => ({ picks }) }); } finally { console.log = orig; }
    return { ...out, trace: lines.join('\n') };
  };
  test('a truth aura is refused beside a fear aura the placement just put down, and the request goes to the catch-up call', async () => {
    const { sheet, asked, trace } = await traced([{ request: 1, template: 'fear-aura', fit: 'exact' }, { request: 2, template: 'truth-aura', fit: 'exact' }]);
    expect(rows(sheet).some((e) => e.template === 'fear-aura')).toBe(true);
    expect(rows(sheet).some((e) => e.template === 'truth-aura')).toBe(false);
    expect(trace).toMatch(/"is scary when low on health" -> truth-aura \(exact\) — not placed: the sheet as it now stands does not allow it/);
    expect((asked.repair ?? []).some((p) => p.includes(SCARY))).toBe(true);
  });
  test('control: with no aura on the sheet, the truth aura is placed', async () => {
    const { sheet } = await traced([{ request: 2, template: 'truth-aura', fit: 'exact' }]);
    expect(rows(sheet).some((e) => e.template === 'truth-aura')).toBe(true);
  });
  test('each of the five aura templates now declares the family the exclusion reads', () => {
    for (const id of ['energy-aura', 'noxious-aura', 'truth-aura', 'gaze-aura', 'fear-aura']) expect(sheetEngines({ Traits: [{ name: 'X', template: id, text: '' }] }).has('aura')).toBe(true);
  });
});
