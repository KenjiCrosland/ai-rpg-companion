/**
 * TWO CHECKS THE CATCH-UP CALL LACKED (work order of 9 December, Part 1,
 * plans/HANDOFF-the-catalog-before-the-catch-up-writer-2026-12-09.md).
 *
 * 1. A row that promises a list it does not write. The one-row writer's landing refused it; the
 *    catch-up call's landing did not. One copy now (`promisesUnwrittenList`), used at both.
 * 2. A row the writer says heals must name its amount. The text reader knows "regains", not
 *    "regaining", so "Oath Harvest … regaining Hit Points" shipped with no amount. The writer's own
 *    `heal_when` answer now decides that the row is a heal.
 */
import fs from 'node:fs';
import path from 'node:path';
import { generateReskin, renameKeysOf, promisesUnwrittenList } from '../generate.mjs';
import { parseAuthorResponse } from '../author.mjs';
import { pickDonor, scaleDonor } from '../scale.mjs';

const stub = (cr, style, archetype, over = {}) => {
  const scaled = scaleDonor(pickDonor(cr, style, archetype), cr, { mechanics: [] });
  const renames = {}; renameKeysOf(scaled).forEach((k, i) => { renames[k] = `Named Row${i}`; });
  const typed = Object.values(scaled.sections).flat().filter((e) => e.text.includes('{damage_type}') && !e.rules).map((e) => renames[e.name] ?? e.name);
  return JSON.stringify({ name: 'Shieldwall Warlord', type: 'Humanoid', size: 'Medium', alignment: 'Lawful Evil', senses: 'darkvision 60 ft.', languages: 'Common', renames, damage_types: Object.fromEntries(typed.map((n) => [n, 'Slashing'])), conditions: { condition_minor: 'Prone' }, melee_rider: 'none', ...over });
};
const CONCEPT = 'a hobgoblin warlord in lacquered plate who fights from a shield wall and steps into the gap where a soldier beside her falls';
const ASK = 'steps into the gap where a soldier beside her falls';
const CLAUSES = { clauses: [{ text: 'fights from a shield wall', kind: 'mechanical' }, { text: ASK, kind: 'mechanical' }] };
const catchUp = async (traits) => {
  const lines = []; const orig = console.log; console.log = (...a) => { lines.push(a.join(' ')); };
  let m;
  try {
    m = await generateReskin({ archetype: 'defender', concept: CONCEPT, userConcept: CONCEPT, cr: 6, path: { path: 'homebrew', by: 'call' } }, async (prompt) => {
      if (prompt.startsWith('You are repairing')) return JSON.stringify({ attacks: [], saves: [], reactions: [], crossRef: null, unplaced: [], traits });
      if (prompt.startsWith('You are inventing the SIGNATURE ability')) return JSON.stringify({});
      if (prompt.startsWith('You are auditing')) return JSON.stringify({ findings: [] });
      return stub(6, null, 'defender', CLAUSES);
    });
  } finally { console.log = orig; }
  return { rows: Object.values(m?.sections ?? {}).flat(), trace: lines.join('\n') };
};
const trait = (over) => ({ clause: ASK, name: 'Gap Rite', trigger: null, imposes: null, condition_relation: 'none', acts: null, mechanics: 1, quantities: 0, passive_effect: 'ability', ...over });

describe('a promised list the row does not write, at the catch-up landing', () => {
  test('refused, with the reason in the trace', async () => {
    const { rows, trace } = await catchUp([trait({ effect: 'the warlord can take 3 legendary actions, choosing from the options below' })]);
    expect(rows.find((e) => e.name === 'Gap Rite')).toBeUndefined();
    expect(trace).toMatch(/authored row refused — promises a list it does not write: "Gap Rite"/);
  }, 30000);
  test('a list written out in the row still lands', async () => {
    const { rows } = await catchUp([trait({ effect: 'the warlord chooses one of the following: Acid, Cold, Fire, or Lightning, and her weapon attacks deal that type until the end of her next turn' })]);
    expect(rows.find((e) => e.name === 'Gap Rite')).toBeDefined();
  }, 30000);
  test('one copy: the reader the one-row writer uses is the one the landing uses', () => {
    expect(promisesUnwrittenList('choosing from the options below')).toBe('the options it says to choose from');
    expect(promisesUnwrittenList('one of the following damage types: Acid, Cold, Fire, Lightning, or Poison')).toBeNull();
  });
  // WHAT THIS CHECK DOES NOT CATCH, said plainly (9 December). Madame Zolga's "Card Sharp", as the
  // catch-up call wrote it, says "choosing from the options she has available" — not a phrase the
  // reader knows, and widening it is a word rule. Reported for the owner; this test records the gap
  // so a later fix shows up here.
  test('the recorded Card Sharp row is NOT caught by this reader (a known gap, reported)', () => {
    // the writer's answer, quoted exactly from the tape as committed at 86ccdc59: the forty was re-recorded on 13 December
    // when the writers' reply form changed, and the re-roll no longer writes Card Sharp
    const t = {"clause":"legendary actions: 3","name":"Card Sharp","trigger":null,"effect":"Madame Zolga can take 3 legendary actions, choosing from the options she has available; only one legendary action can be used at a time, and only at the end of another creature's turn, and she regains spent legendary actions at the start of her turn.","imposes":null,"condition_relation":"none","acts":null,"heals":false,"heal_when":"none","mechanics":1,"quantities":0,"passive_effect":"bonus"};
    expect(t.effect).toMatch(/legendary actions/i);
    expect(promisesUnwrittenList(`${t.trigger ?? ''} ${t.effect}`)).toBeNull();
  });
});

describe('a row the writer says heals must name its amount', () => {
  // OATH HARVEST as it shipped on the Pit Fiend, credit-check arms, roll 3
  // (scripts/smoke-evidence/BLOCKS-credit-check-arms-2026-12-08.md), with the writer's answer.
  const oath = { clause: 'collects the oaths of dying knights', name: 'Oath Harvest', trigger: 'When a creature within 60 feet of the pit fiend drops to 0 Hit Points', effect: 'the pit fiend gathers the broken oath of the fallen creature, regaining Hit Points as the vow is torn loose and burned into its cinderscale hide', imposes: null, condition_relation: 'none', acts: null, heals: false, heal_when: 'a_death', mechanics: 1, quantities: 0, passive_effect: 'protection' };
  const why = (x) => parseAuthorResponse(JSON.stringify({ traits: [x] }), {}).refused.find((r) => r.name === x.name)?.why ?? null;
  test('"regaining Hit Points" with no amount, answered a_death: refused for naming no amount', () => {
    expect(why(oath)).toMatch(/heal names no amount or no limit/);
  });
  test('the same row with its amount: kept', () => {
    expect(why({ ...oath, effect: 'the pit fiend regains {dmg} Hit Points as the vow is torn loose', quantities: 1 })).toBeNull();
  });
  test('each of the three heal answers counts as a heal', () => {
    for (const hw of ['its_turn', 'damage_it_takes', 'a_death']) expect(why({ ...oath, heal_when: hw })).toMatch(/heal names no amount/);
  });
  test('with no answer, the text reader stays the fallback (and still misses "regaining", as before)', () => {
    const { heal_when: _gone, ...unanswered } = oath;
    expect(why(unanswered)).toBeNull();
  });
});
