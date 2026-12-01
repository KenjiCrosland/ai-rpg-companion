/**
 * A REQUEST IS NOT MARKED DONE UNTIL A CALL SAYS THE SHEET DOES IT (work order of 8 December,
 * plans/HANDOFF-a-credit-is-checked-by-a-call-2026-12-08.md).
 *
 * A typed request is marked done when a row is written for it, and 16 of 88 on the two forties were
 * marked done by a row that does not do them ("a lantern that shows the truth" → a cone that
 * frightens). A credited request never reached the catch-up call. The judge's question is now asked
 * before the catch-up call; a "no" on a credited request reopens it. The row stays on the sheet.
 */
import { generateReskin, renameKeysOf, creditsToReopen, creditCheckable, rowTiesRequest, buildLedger, catchUpList } from '../generate.mjs';
import { pickDonor, scaleDonor } from '../scale.mjs';

// THE SHIELD-WALL FRAME (r8-authored-quality.spec.js), with the sort answering "on the sheet" for the
// first request: a credit made before the catch-up call, which is a path the check must cover.
const stub = (cr, style, archetype, over = {}) => {
  const scaled = scaleDonor(pickDonor(cr, style, archetype), cr, { mechanics: [] });
  const renames = {}; renameKeysOf(scaled).forEach((k, i) => { renames[k] = `Named Row${i}`; });
  const typed = Object.values(scaled.sections).flat().filter((e) => e.text.includes('{damage_type}') && !e.rules).map((e) => renames[e.name] ?? e.name);
  return JSON.stringify({ name: 'Shieldwall Warlord', type: 'Humanoid', size: 'Medium', alignment: 'Lawful Evil', senses: 'darkvision 60 ft.', languages: 'Common', renames, damage_types: Object.fromEntries(typed.map((n) => [n, 'Slashing'])), conditions: { condition_minor: 'Prone' }, melee_rider: 'none', ...over });
};
const CONCEPT = 'a hobgoblin warlord in lacquered plate who fights from a shield wall and steps into the gap where a soldier beside her falls';
const ASK1 = 'fights from a shield wall'; const ASK2 = 'steps into the gap where a soldier beside her falls';
const CLAUSES = { clauses: [{ text: ASK1, kind: 'mechanical' }, { text: ASK2, kind: 'mechanical' }] };
const JUDGE = 'A game master typed a monster and a generator built the statblock below';
const SORT = 'A game master typed a monster and the sheet below was built from it';
const REPAIR = 'You are repairing the ABILITIES';
const WALL = { clause: ASK1, name: 'Wall of Lacquer', trigger: 'While an ally is within 5 feet of the warlord', effect: 'the warlord has a +2 bonus to AC', imposes: null, condition_relation: 'none', acts: null, mechanics: 1, quantities: 1, passive_effect: 'protection' };

const run = async (judgeAnswer) => {
  const lines = []; const prompts = []; const orig = console.log; console.log = (...a) => { lines.push(a.join(' ')); };
  let m;
  try {
    m = await generateReskin({ archetype: 'defender', concept: CONCEPT, userConcept: CONCEPT, cr: 6, path: { path: 'homebrew', by: 'call' } }, async (prompt) => {
      prompts.push(prompt);
      if (prompt.startsWith(SORT)) {
        const row = (/THE SHEET'S ABILITIES:\n- ([^[]+) \[/.exec(prompt) ?? [])[1]?.trim() ?? 'Multiattack';
        return JSON.stringify({ sorted: [{ n: 1, is: 'on_sheet', row, why: 'stub' }, { n: 2, is: 'needs_row', row: '', why: 'stub' }] });
      }
      if (prompt.startsWith(JUDGE)) { if (judgeAnswer instanceof Error) throw judgeAnswer; return judgeAnswer; }
      if (prompt.startsWith(REPAIR)) return JSON.stringify({ attacks: [], saves: [], reactions: [], crossRef: null, unplaced: [], traits: prompt.includes(ASK1) ? [WALL] : [] });
      if (prompt.startsWith('You are inventing the SIGNATURE ability')) return JSON.stringify({});
      if (prompt.startsWith('You are auditing')) return JSON.stringify({ findings: [] });
      return stub(6, null, 'defender', CLAUSES);
    });
  } finally { console.log = orig; }
  const rows = Object.values(m?.sections ?? {}).flat();
  const repairPrompt = prompts.find((q) => q.startsWith(REPAIR)) ?? '';
  return { m, rows, trace: lines.join('\n'), judged: prompts.some((q) => q.startsWith(JUDGE)), repairAsked: (t) => new RegExp(`"${t}"|${t}`).test(repairPrompt.split('THE SHEET')[0] ?? repairPrompt) && repairPrompt.includes(t), repairPrompt };
};
const verdicts = (v1) => JSON.stringify({ judged: [{ request: 1, verdict: v1, row: 'none', missing: v1 === 'no' ? 'no shield wall' : '' }, { request: 2, verdict: 'no', row: 'none', missing: 'no gap-stepping' }] });
const credited = (rows) => rows.find((e) => (e.sortedAnswers ?? []).includes(ASK1));
const ledgerFor = (m, t) => (m.generation?.ledger ?? []).find((e) => e.clause === t);

describe('in the pipeline: a credited request the call says is not done is reopened', () => {
  test('"no": the catch-up call is asked for it, the credited row stays, and the ledger ties the catch-up row', async () => {
    const { m, rows, trace, judged, repairPrompt } = await run(verdicts('no'));
    expect(judged).toBe(true);
    const old = credited(rows);
    expect(old).toBeDefined();                                         // the row the sort credited is still on the sheet
    expect(old.creditWithdrawn).toEqual([ASK1]);                       // and no longer answers the request
    expect(trace).toMatch(new RegExp(`credit check reopened: "${ASK1}" — "${old.name.replace(/[()]/g, '.')}" no longer answers it`));
    expect(repairPrompt).toContain(ASK1);                              // the catch-up call was asked for it
    expect(rows.find((e) => e.name === 'Wall of Lacquer')).toBeDefined();
    const e = ledgerFor(m, ASK1);
    expect(e.status).toBe('answered');
    expect(e.row).toBe('Wall of Lacquer');
  }, 30000);

  test.each([['yes'], ['part'], [null]])('"%s": the credit stands and the catch-up call is not asked for it', async (v) => {
    const { rows, repairPrompt, trace } = await run(verdicts(v));
    expect(credited(rows).creditWithdrawn).toBeUndefined();
    expect(repairPrompt).not.toContain(ASK1);
    expect(trace).not.toMatch(/credit check reopened/);
  }, 30000);

  test('an unreadable answer or a failed call changes nothing', async () => {
    for (const ans of ['{"judged": [ oops', new Error('the provider fell over')]) {
      const { rows, repairPrompt } = await run(ans);
      expect(credited(rows).creditWithdrawn).toBeUndefined();
      expect(repairPrompt).not.toContain(ASK1);
    }
  }, 60000);

  test('the sheet is the same whatever the call says, except for what the catch-up call then writes', async () => {
    const names = async (ans) => (await run(ans)).rows.map((e) => e.name).filter((n) => n !== 'Wall of Lacquer').sort();
    const base = await names(verdicts('yes'));
    expect(await names(verdicts('no'))).toEqual(base);               // no row removed or renamed by the check
    expect(await names(new Error('down'))).toEqual(base);
  }, 60000);
});

describe('a reopened request the catch-up call does not answer is open, for its own reason', () => {
  test('ledger: open / judged-not-done, and the withdrawn row is not its answer', () => {
    const rows = [{ name: 'Longsword', text: 'A sword.', clause: ASK1, creditWithdrawn: [ASK1] }];
    const e = buildLedger({ sections: { Actions: rows }, clauses: [{ text: ASK1, kind: 'mechanical' }], sorted: { reopened: [ASK1] } })[0];
    expect(e.status).toBe('open');
    expect(e.reason).toBe('judged-not-done');
  });
  test('without the withdrawal the same row still answers it, as before', () => {
    const e = buildLedger({ sections: { Actions: [{ name: 'Longsword', text: 'A sword.', clause: ASK1 }] }, clauses: [{ text: ASK1, kind: 'mechanical' }] })[0];
    expect(e.status).toBe('answered');
  });
});

describe("the check's decision", () => {
  const c = { text: ASK1, id: 'cl_1', kind: 'mechanical' };
  const no = [{ verdict: 'no', missing: 'no wall' }];
  test('a request the pick placed is not reopened, whatever the call says', () => {
    const rows = [{ name: 'Interpose', clause: ASK1, clauseBy: 'pick', picked: true }];
    const [d] = creditsToReopen({ asks: [c], judged: no, rows });
    expect(d.standsBecause).toMatch(/the pick placed its row/);
    expect(d.rows).toEqual([]);
    expect(creditCheckable(c, rows)).toBe(false);
  });
  test('a lack is not reopened', () => {
    const lack = { ...c, polarity: 'lacks' };
    const [d] = creditsToReopen({ asks: [lack], judged: no, rows: [{ name: 'Sight Weakness', clause: ASK1 }] });
    expect(d.standsBecause).toMatch(/lack/);
  });
  test('a request with no row tied to it is not touched (the sort and the catch-up call already have it)', () => {
    expect(creditsToReopen({ asks: [c], judged: no, rows: [{ name: 'Longsword', clause: 'something else' }] })).toEqual([]);
  });
  test('a credit by id or by the sort is a tie too, and a withdrawn one is not', () => {
    expect(rowTiesRequest({ clauseIds: ['cl_1'] }, c)).toBe(true);
    expect(rowTiesRequest({ answersAlso: [ASK1] }, c)).toBe(true);
    expect(rowTiesRequest({ clause: ASK1, creditWithdrawn: [ASK1] }, c)).toBe(false);
  });
  test('"yes" and "part" are never acted on', () => {
    const rows = [{ name: 'Longsword', clause: ASK1 }];
    for (const verdict of ['yes', 'part', null]) expect(creditsToReopen({ asks: [c], judged: [{ verdict }], rows })).toEqual([]);
  });
});

describe("the catch-up call's list", () => {
  const a = { text: 'a lantern that shows the truth' }; const b = { text: 'swings on ropes' }; const c = { text: 'kicks barrels' }; const d = { text: 'has a crew' };
  const clauseRecord = [a, b, c, d];
  test('a request credited BEFORE the sort and reopened by the check joins the list, after the sort\'s own, in typed order', () => {
    // a and c were tied when their rows were written, so the sort never saw them; b was sorted needs_row
    const list = catchUpList({ toSort: [b, d], verdicts: [{ request: b.text, is: 'needs_row' }, { request: d.text, is: 'not_a_row' }], reopened: [c, a], clauseRecord, tiedTo: () => false });
    expect(list.map((x) => x.text)).toEqual([b.text, a.text, c.text]);
  });
  test('a request the sort credited and the check reopened appears once', () => {
    const list = catchUpList({ toSort: [a], verdicts: [{ request: a.text, is: 'on_sheet' }], reopened: [a], clauseRecord, tiedTo: () => false });
    expect(list.map((x) => x.text)).toEqual([a.text]);
  });
  test('with nothing reopened the list is what the sort alone made, as before', () => {
    const list = catchUpList({ toSort: [a, b], verdicts: [{ request: a.text, is: 'on_sheet' }, { request: b.text, is: 'needs_row' }], reopened: [], clauseRecord, tiedTo: (x) => x === a });
    expect(list.map((x) => x.text)).toEqual([b.text]);
  });
});
