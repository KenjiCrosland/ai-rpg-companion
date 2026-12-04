/**
 * WHEN THE WRITER SAYS A ROW NEVER HEALS ITS MONSTER, THE ENGINE BELIEVES IT (work order of
 * 7 December, plans/HANDOFF-heal-answer-none-stands-2026-12-07.md).
 *
 * The heal round refused a row whose text mentions regaining Hit Points when the writer had answered
 * `heal_when: "none"`. On the two forties that fired three times and was wrong three times. The three
 * answers are read here from the recordings, as the writers gave them:
 *
 *   Lady in the Reeds — River-Mist Unbinding: "… until she regains Hit Points or finishes a Long Rest"
 *     (nothing is healed; the words end a duration)
 *   Grumm — Totem of Mending: "That ally regains {dmg} hit points" (an ally, not Grumm)
 *   Grumm — Troll Mending: "3/Day, as an action Grumm restores {dmg} Hit Points to another troll"
 *     (the same; the GM typed "3/day he can heal another troll 2d8")
 *
 * An explicit answer now stands. The text reader checks only a MISSING answer.
 */
import fs from 'node:fs';
import path from 'node:path';
import { parseAuthorResponse } from '../author.mjs';
import { traceAskVsRow } from '../generate.mjs';

const REC = path.resolve(__dirname, 'fixtures/recordings/gm40-2026-11-25');
const UNSAID_WHY = /gives the creature Hit Points back and the answer does not say when/;
const OTHER_WHY = /no printed monster heals on/;

// every trait or reaction a writer returned in a recording, with the answer as recorded
const recordedRows = (file) => {
  // a re-record can rename or replace a tape (the generator order, 3 December); the rows quoted below stand in for it
  if (!fs.existsSync(path.join(REC, file))) return [];
  const r = JSON.parse(fs.readFileSync(path.join(REC, file), 'utf8'));
  return r.calls.flatMap((c) => {
    if (!c.prompt.includes('"heal_when": one of')) return [];
    let body = c.response; try { body = JSON.parse(body).choices[0].message.content; } catch { /* a bare answer */ }
    let j; try { j = JSON.parse(/\{[\s\S]*\}/.exec(body)[0]); } catch { return []; }
    return [...(j.traits ?? []).map((x) => ({ kind: 'traits', x })), ...(j.reactions ?? []).map((x) => ({ kind: 'reactions', x }))];
  });
};
// ROWS A LATER RE-RECORD NO LONGER HOLDS, QUOTED (both from the tapes as committed at 828d89cc). Grumm's tape was re-recorded on 8 December after the
// credit check reopened one of its requests, and the catch-up call then wrote a different row; the
// answer these tests are about is copied exactly from the tape as committed at 828d89cc.
const QUOTED = {
  // the Lady's tape was re-recorded on 9 December (the catalog round) and her writer wrote another row
  '20-lady-in-the-reeds.json|River-Mist Unbinding': { kind: 'traits', x: {"clause":"When the lady is first reduced below half her hit points, her body loses its hold on its shape and dissolves into river-mist — she immediately becomes heavily obscured, can squeeze through any gap, and has advantage on Dexterity (Stealth) checks until she regains hit points or takes a long rest; the mist is her, and she drifts out of reach.","name":"River-Mist Unbinding","trigger":"When the lady is first reduced below half her hit points","effect":"The lady dissolves into river-mist: she is heavily obscured, can squeeze through any gap, and has Advantage on Dexterity (Stealth) checks until she regains Hit Points or finishes a Long Rest.","imposes":null,"condition_relation":"none","acts":null,"heals":false,"heal_when":"none","mechanics":1,"quantities":0,"passive_effect":"ability"} },
  // re-recorded again on 13 December (the writers' reply form changed); the answer quoted exactly from the tape as committed at 86ccdc59
  '25-grumm.json|Totem of Mending': {"kind":"reactions","x":{"clause":"Grumm plants his totem and calls a prayer over the wounded of his kin: one ally he can see that is missing hit points regains hit points, and the wounds knit closed with a green flare that ripples out from the totem to every troll standing within its shadow.","name":"Totem of Mending","trigger":"An ally Grumm can see within 30 feet of him is missing hit points and he plants his totem.","response":"That ally regains {dmg} hit points as green light flares from the totem across every troll in its shadow.","imposes":null,"condition_relation":"none","acts":null,"heals":false,"heal_when":"none","mechanics":1,"quantities":1}},
  '25-grumm.json|Troll Mending': { kind: 'traits', x: { clause: '3/day he can heal another troll 2d8', name: 'Troll Mending', trigger: '3/Day, as an action', effect: 'Grumm restores {dmg} Hit Points to another troll within 10 feet of him.', imposes: null, condition_relation: 'none', acts: null, heals: false, heal_when: 'none', mechanics: 1, quantities: 1, passive_effect: 'ability' } },
};
const first = (file, name, hw) => recordedRows(file).find(({ x }) => x.name === name && (hw === undefined || x.heal_when === hw))
  ?? ((q) => (q && (hw === undefined || q.x.heal_when === hw) ? q : undefined))(QUOTED[`${file}|${name}`]);
const refusal = ({ kind, x }) => { const p = parseAuthorResponse(JSON.stringify({ [kind]: [x] }), {}); return p.refused.find((r) => r.name === x.name)?.why ?? null; };

const CASES = [
  ['20-lady-in-the-reeds.json', 'River-Mist Unbinding'],
  ['25-grumm.json', 'Totem of Mending'],
  ['25-grumm.json', 'Troll Mending'],
];

describe('the three honest "none" answers on the forties', () => {
  test.each(CASES)('%s %s: the recording holds the answer "none" on a row whose text mentions Hit Points coming back', (file, name) => {
    const row = first(file, name, 'none');
    expect(row).toBeDefined();
    expect(`${row.x.trigger ?? ''} ${row.x.effect ?? ''} ${row.x.response ?? ''}`).toMatch(/\b(?:regains?|restores?)\b[^.]*hit points/i);
  });

  test.each(CASES)('%s %s: answered "none", it is not refused for the heal question', (file, name) => {
    expect(refusal(first(file, name, 'none')) ?? '').not.toMatch(UNSAID_WHY);
  });

  test.each(CASES)('%s %s: with no answer at all, it is still refused for not saying when', (file, name) => {
    const { kind, x } = first(file, name, 'none');
    const { heal_when: _gone, ...unanswered } = x;
    expect(refusal({ kind, x: unanswered })).toMatch(UNSAID_WHY);
  });

  test('the Lady\'s row is still refused, by the older amount check — this order leaves that check alone', () => {
    expect(refusal(first('20-lady-in-the-reeds.json', 'River-Mist Unbinding', 'none'))).toMatch(/heal names no amount or no limit/);
  });

  // AND THEN AN OLDER RULE TAKES ITS AMOUNT (found while building this order; not fixed here).
  // `stripUnplacedDmg` keeps the {dmg} slot only after a verb on its list — "regains" is on it,
  // "restores" is not — so "Grumm restores {dmg} Hit Points to another troll" loses its amount at
  // the parse and the amount check then refuses it. Widening that list is against the house rule,
  // so the row the GM typed still does not ship; reported for the owner to rank.
  test('Grumm\'s typed ally heal passes the heal question, then loses its amount to the older slot rule', () => {
    const why = refusal(first('25-grumm.json', 'Troll Mending', 'none'));
    expect(why ?? '').not.toMatch(UNSAID_WHY);
    expect(why).toMatch(/heal names no amount or no limit/);
  });

  // THE WRITER'S WRONG SECOND ANSWER, QUOTED. It was asked again only because its honest "none" was
  // refused; with that refusal gone the re-recorded tape no longer holds it. Copied exactly from
  // fixtures/recordings/gm40-2026-11-25/25-grumm.json as committed at 2fa46637.
  const TOTEM_ANSWERED_OTHER = { clause: 'Grumm plants his totem and calls a prayer over the wounded of his kin: one ally he can see that is missing hit points regains hit points, and the wounds knit closed with a green flare that ripples out from the totem to every troll standing within its shadow. The shaman\'s chant does not stop the fight — it restarts it.', name: 'Totem of Mending', trigger: 'An ally Grumm can see within 30 feet of him is missing hit points and he plants his totem.', response: 'That ally regains {dmg} hit points as green light flares from the totem across every troll in its shadow.', imposes: null, condition_relation: 'none', acts: null, heals: false, heal_when: 'other', mechanics: 1, quantities: 1 };
  test('"other" is still refused: the writer\'s second answer on Totem of Mending, as it was recorded', () => {
    expect(refusal({ kind: 'reactions', x: TOTEM_ANSWERED_OTHER })).toMatch(OTHER_WHY);
  });
});

describe('the timing trace does not read a picked row by its wording', () => {
  const clause = { text: 'heals when he kills', askWhen: 'on_hit' };
  const text = 'When the butcher reduces a creature to 0 Hit Points, the butcher regains 7 (2d6) Hit Points.';
  const run = (row) => { const lines = []; traceAskVsRow({ clauseRecord: [clause], sections: { Traits: [row] }, trace: (...a) => lines.push(a.join(' ')) }); return lines.join('\n'); };
  test('placed by the pick: ok, and says so', () => {
    const t = run({ name: 'Bloody Repast', text, clause: clause.text, clauseBy: 'pick', picked: true });
    expect(t).toMatch(/ask vs row ok: "heals when he kills" -> "Bloody Repast" — placed by the pick/);
    expect(t).not.toMatch(/MISMATCH/);
  });
  test('the same wording not placed by the pick is still read, and still a mismatch', () => {
    expect(run({ name: 'Bloody Repast', text, clause: clause.text })).toMatch(/ask vs row MISMATCH: .*trigger: asked on_hit, row reads at_will/);
  });
});
