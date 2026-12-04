/**
 * THE SCOREBOARD JUDGE (work order of 7 December, plans/HANDOFF-the-scoreboard-is-judged-by-a-call-2026-12-07.md).
 *
 * A measuring instrument in the test harness: one call per finished sheet says whether each typed
 * request is done (yes / part / no). These tests hold its prompt to the measured one, hold the
 * engine's checks on its answer, and hold the tape and the lint report to it.
 */
import fs from 'node:fs';
import path from 'node:path';
import { buildJudgePrompt, validateJudge, judgeInput, requestsToJudge, judgedCounts, bareRowName } from '../../../../../scripts/lib/judge.mjs';
import { familyOf } from '../../../../../scripts/lib/tape.mjs';
import { ledgerSection } from '../../../../../scripts/lib/ledger-report.mjs';

const EVIDENCE = path.resolve(__dirname, '../../../../../scripts/smoke-evidence');
const asks = JSON.parse(fs.readFileSync(path.join(EVIDENCE, 'PROBE-ledger-judge-asks-2026-12-07.json'), 'utf8'));
const answers = JSON.parse(fs.readFileSync(path.join(EVIDENCE, 'PROBE-ledger-judge-answers-2026-12-07.json'), 'utf8')).results;

// A FIXTURE SHEET, built the way the harness builds the judge's input from a finished sheet
const sheet = {
  name: 'Grumm', cr: '6', size: 'Large', type: 'Giant', ac: '15', hp: '119', speed: '30 ft.', senses: 'darkvision 60 ft.', languages: 'Giant',
  sections: {
    Actions: [{ name: 'Spear', text: '*Melee or Ranged Attack Roll:* +7, reach 5 ft. 13 (2d8 + 4) Piercing damage.' }],
    'Bonus Actions': [{ name: 'Totem of Striking (2/Day)', text: 'Grumm regains 19 (3d12) Hit Points.' }],
  },
  generation: { ledger: [
    { clause: 'troll shaman', status: 'header' },
    { clause: 'totem that gives allies +2 to hit', status: 'answered', boundBy: 'anchor', row: 'Spear' },
    { clause: 'AC 15', kind: 'fact', status: 'answered' },
    { clause: 'is a troll', status: 'not_a_row' },
    { clause: 'spear', status: 'open', reason: 'never-written' },
  ] },
};

describe('the prompt is the measured one', () => {
  test("character for character, the prompt the measured probe built (generated from the probe at 2c408794)", () => {
    const { prompts } = JSON.parse(fs.readFileSync(path.resolve(__dirname, 'fixtures/judge-prompt-as-measured.json'), 'utf8'));
    expect(prompts.length).toBe(2);
    for (const { sheet: id, prompt } of prompts) expect(buildJudgePrompt(asks.find((a) => a.sheet === id))).toBe(prompt);
  });
  test('and the harness built exactly that prompt for every judge call recorded on the two forties', () => {
    const REC = path.resolve(__dirname, 'fixtures/recordings');
    let n = 0;
    for (const run of ['gm40-2026-11-25', 'baseline-2026-11-25']) for (const f of fs.readdirSync(path.join(REC, run)).filter((x) => x.endsWith('.json'))) {
      const r = JSON.parse(fs.readFileSync(path.join(REC, run, f), 'utf8'));
      // the LAST judge call: the engine's credit check (8 December) asks the same question earlier, mid-pipeline
      const call = [...r.calls].reverse().find((c) => familyOf(c.prompt) === 'judge'); if (!call) continue;
      const e = r.input;
      expect(buildJudgePrompt(judgeInput(r.sheet, `${e.name ? `name: ${e.name} | ` : ''}${e.concept ?? e.description ?? ''}${e.role ? ` | role: ${e.role}` : ''}`))).toBe(call.prompt);
      n += 1;
    }
    expect(n).toBe(51); // the forties re-recorded on the business cards (4 December): 51 sheets carry a judge call
  });
  test("for every one of the probe's 52 sheets, character for character (the probe imports this one copy)", () => {
    // The committed asks file holds the inputs the probe built its prompts from; the committed answers
    // came back to exactly these prompts. A prompt that drifts would no longer be the one measured.
    expect(asks).toHaveLength(52);
    for (const a of asks) {
      const p = buildJudgePrompt(a);
      expect(p.startsWith('A game master typed a monster and a generator built the statblock below.')).toBe(true);
      expect(p).toContain(`THE GM TYPED: "${String(a.input).replace(/"/g, "'")}"`);
      for (const [k, q] of a.requests.entries()) expect(p).toContain(`${k + 1}. "${String(q.text).replace(/"/g, "'")}"`);
    }
  });
  test('its examples are not requests from the measured set', () => {
    const p = buildJudgePrompt(asks[0]);
    const examples = [...p.matchAll(/\("([^"]+)", "([^"]+)"(?:, "([^"]+)")?\)/g)].flatMap((m) => m.slice(1).filter(Boolean));
    expect(examples.length).toBeGreaterThan(3);
    const measured = new Set(asks.flatMap((a) => a.requests.map((q) => q.text.toLowerCase())));
    for (const e of examples) expect(measured.has(e.toLowerCase())).toBe(false);
  });
  test('the input is read off a finished sheet the way the probe read it', () => {
    const inp = judgeInput(sheet, 'name: Grumm | troll shaman');
    expect(inp.requests.map((q) => q.text)).toEqual(['totem that gives allies +2 to hit', 'spear']); // not the header, the fact, or not-a-row
    expect(inp.rows.map((r) => `${r.sec}/${r.name}`)).toEqual(['Actions/Spear', 'Bonus Actions/Totem of Striking (2/Day)']);
    expect(judgeInput({ ...sheet, generation: { ledger: [{ clause: 'x', status: 'header' }] } }, '')).toBeNull(); // nothing to judge, no call
  });
});

describe("the engine's checks on the judge's answer", () => {
  const requests = requestsToJudge(sheet.generation.ledger);
  const rowNames = ['Spear', 'Totem of Striking (2/Day)'];
  const v = (judged) => validateJudge(JSON.stringify({ judged }), { requests, rowNames });
  test('a verdict outside the three is no verdict', () => {
    expect(v([{ request: 1, verdict: 'maybe', row: 'Spear' }, { request: 2, verdict: 'yes', row: 'Spear' }]).map((j) => j.verdict)).toEqual([null, 'yes']);
  });
  test('a row not on the sheet is no row; the verdict stands', () => {
    const [a] = v([{ request: 1, verdict: 'part', row: 'Totem of War' }]);
    expect(a.verdict).toBe('part');
    expect(a.row).toBeNull();
  });
  test('a row with a section tag or a use limit that IS on the sheet is that row', () => {
    expect(v([{ request: 1, verdict: 'yes', row: 'Spear [Actions]' }])[0].row).toBe('Spear');
    expect(v([{ request: 1, verdict: 'yes', row: 'Totem of Striking (2/Day) [Bonus Actions]' }])[0].row).toBe('Totem of Striking');
    expect(bareRowName('Shadow Step (2/Day) [Bonus Actions]')).toBe('Shadow Step');
  });
  test('a skipped request has no verdict', () => {
    expect(v([{ request: 2, verdict: 'no', row: 'none' }]).map((j) => j.verdict)).toEqual([null, 'no']);
  });
  test('an unreadable answer is no verdict for every request', () => {
    const got = validateJudge('{"judged": [ oops', { requests, rowNames });
    expect(got.map((j) => j.verdict)).toEqual([null, null]);
    expect(judgedCounts(got)).toEqual({ yes: 0, part: 0, no: 0, none: 2 });
  });
  test("the model's envelope is opened, as the tape stores it", () => {
    const env = JSON.stringify({ choices: [{ message: { content: '```json\n{"judged":[{"request":1,"verdict":"no","row":"none","missing":"no totem"}]}\n```' } }] });
    expect(validateJudge(env, { requests, rowNames })[0]).toEqual({ request: 'totem that gives allies +2 to hit', verdict: 'no', row: null, missing: 'no totem' });
  });
  test("the probe's recorded answers validate as the probe scored them", () => {
    const a = asks.find((x) => x.sheet === 'gm25');
    const r = answers.find((x) => x.sheet === 'gm25' && x.roll === 1);
    expect(r).toBeDefined();
    const raw = JSON.stringify({ judged: r.judged.map((j, k) => ({ request: k + 1, verdict: j.verdict, row: j.row ?? 'none', missing: j.missing })) });
    expect(validateJudge(raw, { requests: a.requests, rowNames: a.rows.map((x) => x.name) }).map((j) => j.verdict)).toEqual(r.judged.map((j) => j.verdict));
  });
});

describe('the tape names the call', () => {
  test('its prompt is the judge family', () => {
    expect(familyOf(buildJudgePrompt(asks[0]))).toBe('judge');
  });
  test("and the pick's and the sort's prompts, which open alike, are not", () => {
    expect(familyOf('A game master typed a monster. The numbered requests below are things they typed that no row answers.')).toBe('pick');
    expect(familyOf('A game master typed a monster and the sheet below was built from it. Sort these.')).toBe('sort');
  });
});

describe('the lint report prints both scoreboards', () => {
  const ledger = [
    { clause: 'spear', status: 'answered', boundBy: 'anchor', row: 'Spear' },
    { clause: 'totem that gives allies +2', status: 'answered', boundBy: 'anchor', row: 'Spear' },
    { clause: 'heals another troll', status: 'open', reason: 'never-written' },
  ];
  const judged = [
    { request: 'spear', verdict: 'yes', row: 'Spear', missing: '' },
    { request: 'totem that gives allies +2', verdict: 'no', row: null, missing: 'no totem and no bonus for allies' },
    { request: 'heals another troll', verdict: 'no', row: null, missing: 'no heal for another troll' },
  ];
  test('with judged data: the judged scoreboard, the engine\'s, and every disagreement with its "missing" line', () => {
    const t = ledgerSection([{ name: 'Grumm', ledger, judged }]);
    expect(t).toMatch(/## The scoreboard, judged by the call\n\n\*\*3 request\(s\) across 1 sheet\(s\): 1 yes, 0 part, 2 no\.\*\*/);
    expect(t).toMatch(/## The ledger — typed asks that reached the sheet/);
    expect(t.indexOf('judged by the call')).toBeLessThan(t.indexOf('## The ledger — typed asks'));
    expect(t).toMatch(/Grumm[^\n]*"totem that gives allies \+2"[^\n]*engine answered[^\n]*judge no[^\n]*no totem and no bonus for allies/);
    expect(t).not.toMatch(/"spear"[^\n]*engine answered[^\n]*judge yes/); // they agree: not listed
    expect(t).not.toMatch(/"heals another troll"[^\n]*judge no/);          // open and no agree: not listed
  });
  test('the engine\'s "mismatch" pairs with the judge\'s "part", not its "no" (Fable\'s mutation, 7 December)', () => {
    const led = [{ clause: 'pulls 10 ft', status: 'mismatch', boundBy: 'anchor', row: 'Hooked Tendril' }, { clause: 'kicks barrels', status: 'mismatch', boundBy: 'anchor', row: 'Kick' }];
    const t = ledgerSection([{ name: 'Vine', ledger: led, judged: [{ request: 'pulls 10 ft', verdict: 'part', row: 'Hooked Tendril', missing: '20 ft, not 10' }, { request: 'kicks barrels', verdict: 'no', row: null, missing: 'no barrels' }] }]);
    expect(t).not.toMatch(/"pulls 10 ft"/);                                  // agree: not listed
    expect(t).toMatch(/"kicks barrels" — engine mismatch \(Kick\), judge no — no barrels/); // disagree: listed
  });
  test("without judged data: the engine's alone, as before", () => {
    const t = ledgerSection([{ name: 'Grumm', ledger, judged: null }]);
    expect(t).toMatch(/## The ledger — typed asks that reached the sheet/);
    expect(t).not.toMatch(/judged by the call/i);
  });
});
