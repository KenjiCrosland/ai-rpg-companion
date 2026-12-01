/**
 * A WEAPON DOES NOT GRAPPLE (owner, 9 December).
 *
 * The owner's sheet: "Lead Pipe. Melee Attack Roll: +6, reach 5 ft. 13 (3d6 + 3) Bludgeoning damage
 * plus 7 (2d6) Poison damage. If the target is a Large or smaller creature, it has the Grappled
 * condition (escape DC 14). While Grappled, the target has the Restrained condition." — "A lead pipe
 * doesn't grapple … swap grapple with prone." Print agrees: 0 of 94 printed weapon attack rows grapple.
 */
import fs from 'node:fs';
import path from 'node:path';
import { aWeaponDoesNotGrapple } from '../generate.mjs';
import { weaponFor } from '../weapons.mjs';

const PIPE = '*Melee Attack Roll:* +6, reach 5 ft. 13 (3d6 + 3) Bludgeoning damage plus 7 (2d6) Poison damage. If the target is a Large or smaller creature, it has the Grappled condition (escape DC 14). While Grappled, the target has the Restrained condition.';
const run = (rows) => { const lines = []; aWeaponDoesNotGrapple({ Actions: rows }, (...a) => lines.push(a.join(' '))); return lines.join('\n'); };

describe('a weapon does not grapple', () => {
  test("the owner's Lead Pipe: the hold becomes Prone, the Restrained goes, the weapon stays", () => {
    const pipe = { name: 'Lead Pipe', weapon: 'club', imposes: ['Grappled', 'Restrained'], text: PIPE };
    const t = run([pipe]);
    expect(pipe.name).toBe('Lead Pipe');
    expect(pipe.text).toBe('*Melee Attack Roll:* +6, reach 5 ft. 13 (3d6 + 3) Bludgeoning damage plus 7 (2d6) Poison damage. If the target is a Large or smaller creature, it has the Prone condition.');
    expect(pipe.imposes).toEqual(['Prone']);
    expect(t).toMatch(/a weapon does not grapple: "Lead Pipe" is a club; its hold becomes Prone/);
  });

  test('jaws keep their hold: a row with no weapon is not touched', () => {
    const jaws = { name: 'Bite', imposes: ['Grappled', 'Restrained'], text: PIPE };
    run([jaws]);
    expect(jaws.text).toBe(PIPE);
  });

  test('when another row needs a grappled target, the hold stays and the trace says why', () => {
    const pipe = { name: 'Lead Pipe', weapon: 'club', imposes: ['Grappled'], text: PIPE };
    const entomb = { name: 'Entomb', requiresCondition: 'Grappled', text: 'The lurker entombs one Medium or smaller creature it is grappling.' };
    const t = run([pipe, entomb]);
    expect(pipe.text).toBe(PIPE);
    expect(t).toMatch(/weapon keeps its hold: "Lead Pipe" .* "Entomb" needs a creature it is grappling/);
  });

  test('a grab written in a form the pass does not know is left and traced, never half-rewritten', () => {
    const odd = { name: 'Lead Pipe', weapon: 'club', text: '*Melee Attack Roll:* +6, reach 5 ft. 13 (3d6 + 3) Bludgeoning damage, and the pipe hooks the target, which has the Grappled condition until it escapes.' };
    const before = odd.text;
    expect(run([odd])).toMatch(/grapples in a sentence this pass does not rewrite/);
    expect(odd.text).toBe(before);
  });

  test('print: no printed attack row named for a weapon grapples (0 of 94)', () => {
    const d = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../../../data/srd52-monsters.json'), 'utf8'));
    const ms = Array.isArray(d) ? d : (d.monsters ?? Object.values(d));
    const rows = ms.flatMap((m) => Object.values(m.sections ?? {}).flat()).filter((e) => /Attack Roll/.test(e?.text ?? '') && weaponFor(e.name));
    expect(rows.length).toBe(94);
    expect(rows.filter((e) => /Grappled condition/.test(e.text))).toEqual([]);
  });
});

// IN THE PIPELINE: the pass runs on the finished sheet. The grappler chassis with its jaws row renamed
// "Lead Pipe" and declared a club by the naming call, as on the owner's sheet. In this stub frame the
// chassis's Swallow survives (its removal for a "grip" hold needs the invent call's body verdicts, which
// the stub does not give), so the pass must keep the hold and say why. The swap itself is the unit test
// above, on the owner's own row.
import { generateReskin, renameKeysOf } from '../generate.mjs';
import { pickDonor, scaleDonor } from '../scale.mjs';
describe('in the pipeline', () => {
  test('the pass reaches the finished sheet: the Lead Pipe is checked, and here Swallow keeps the hold', async () => {
    const scaled = scaleDonor(pickDonor(5, 'grappler', 'brute'), 5, { mechanics: [] });
    const keys = renameKeysOf(scaled);
    const melee = keys.find((k) => /Melee Attack/.test(k)) ?? keys[0];
    const renames = Object.fromEntries(keys.map((k, i) => [k, k === melee ? 'Lead Pipe' : `Named Row${i}`]));
    const answer = JSON.stringify({ name: 'Dock Enforcer', type: 'Humanoid', size: 'Medium', alignment: 'Neutral Evil', senses: 'Passive Perception 10', languages: 'Common', renames, weapons: { 'Lead Pipe': 'club' }, damage_types: { 'Lead Pipe': 'Bludgeoning' }, conditions: { condition_minor: 'Prone' }, melee_rider: 'none', clauses: [] });
    const lines = []; const orig = console.log; console.log = (...a) => lines.push(a.join(' '));
    try {
      await generateReskin({ archetype: 'brute', style: 'grappler', concept: 'a dock enforcer with a lead pipe', userConcept: 'a dock enforcer with a lead pipe', cr: 5, path: { path: 'homebrew', by: 'call' } }, async (prompt) => {
        if (prompt.startsWith('You are inventing the SIGNATURE ability')) return JSON.stringify({});
        if (prompt.startsWith('You are auditing')) return JSON.stringify({ findings: [] });
        return answer;
      });
    } finally { console.log = orig; }
    expect(lines.join('\n')).toMatch(/weapon keeps its hold: "Lead Pipe" is a club and grapples, but "Swallow" needs a creature it is grappling/);
  }, 30000);
});

// OFF THE WEAPONS TABLE (owner, 10 December): "Scythe. Melee Attack Roll: +9, reach 10 ft. 18 (3d8 + 5)
// Slashing damage plus 14 (4d6) Necrotic damage. If the target is a Large or smaller creature, it has
// the Grappled condition (escape DC 17). While Grappled, the target has the Restrained condition." —
// "I don't think a scythe can grapple." A scythe is not on the weapons table, so the first fix, which
// asked the table, never saw it. The pass now asks the naming call's own answer first.
import { weaponAnswerKind } from '../weapons.mjs';
const SCYTHE = '*Melee Attack Roll:* +9, reach 10 ft. 18 (3d8 + 5) Slashing damage plus 14 (4d6) Necrotic damage. If the target is a Large or smaller creature, it has the Grappled condition (escape DC 17). While Grappled, the target has the Restrained condition.';
const runC = (rows, clauses = []) => { const lines = []; aWeaponDoesNotGrapple({ Actions: rows }, (...a) => lines.push(a.join(' ')), clauses); return lines.join('\n'); };

describe('a weapon off the weapons table does not grapple either', () => {
  test.each([['glaive'], ['scythe'], ['a great scythe']])("the owner's Scythe, the call answering %s: the hold becomes Prone", (answer) => {
    const row = { name: 'Scythe', weapon: 'scythe', weaponAnswer: weaponAnswerKind(answer), imposes: ['Grappled', 'Restrained'], text: SCYTHE };
    const t = runC([row]);
    expect(row.text).toBe('*Melee Attack Roll:* +9, reach 10 ft. 18 (3d8 + 5) Slashing damage plus 14 (4d6) Necrotic damage. If the target is a Large or smaller creature, it has the Prone condition.');
    expect(row.imposes).toEqual(['Prone']);
    expect(t).toMatch(/a weapon does not grapple: "Scythe" is a scythe; its hold becomes Prone/);
  });
  test('the answer is read for its form: a weapon, none, or no answer', () => {
    expect(weaponAnswerKind('pitchfork')).toBe('weapon');
    expect(weaponAnswerKind('none')).toBe('none');
    expect(weaponAnswerKind('None')).toBe('none');
    expect(weaponAnswerKind(undefined)).toBeNull();
    expect(weaponAnswerKind('')).toBeNull();
  });
  test('the call called it a weapon and the row carries no table weapon at all: still Prone', () => {
    const row = { name: 'Pitchfork', weaponAnswer: 'weapon', text: PIPE };
    expect(runC([row])).toMatch(/"Pitchfork" is a weapon \(the call's answer\); its hold becomes Prone/);
    expect(row.text).not.toMatch(/Grappled/);
  });
  test('control: the call answered "none" — the hold stays whatever label a later pass stamped (a chain may hold)', () => {
    const row = { name: 'Chain', weapon: 'chain', weaponAnswer: 'none', text: PIPE };
    expect(runC([row])).toBe('');
    expect(row.text).toBe(PIPE);
  });
  test('control: no answer and no label is a body part, untouched', () => {
    const row = { name: 'Bite', text: PIPE };
    runC([row]);
    expect(row.text).toBe(PIPE);
  });
  test('the GM asked for the hold: a weapon tied to a grapple or snare request keeps it, and the trace says so', () => {
    for (const askMechanic of ['grapple', 'snare']) {
      const ask = { id: 'cl_pin', text: 'pins its victims', kind: 'mechanical', askMechanic };
      const row = { name: 'Pitchfork', weaponAnswer: 'weapon', clause: 'pins its victims', text: PIPE };
      expect(runC([row], [ask])).toMatch(/weapon keeps its hold: "Pitchfork" .* the GM asked for the hold \("pins its victims"\)/);
      expect(row.text).toBe(PIPE);
    }
  });
  test('control: a request with another mechanic does not keep the hold', () => {
    const ask = { id: 'cl_x', text: 'hits hard', kind: 'mechanical', askMechanic: 'damage' };
    const row = { name: 'Scythe', weaponAnswer: 'weapon', weapon: 'scythe', clause: 'hits hard', text: SCYTHE };
    runC([row], [ask]);
    expect(row.text).not.toMatch(/Grappled/);
  });
});

describe('in the pipeline, the call\'s answer reaches the pass', () => {
  test('a row the call answered "pitchfork" (off the table) is seen as a weapon at the end of the sheet', async () => {
    const scaled = scaleDonor(pickDonor(5, 'grappler', 'brute'), 5, { mechanics: [] });
    const keys = renameKeysOf(scaled);
    const melee = keys.find((k) => /Melee Attack/.test(k)) ?? keys[0];
    const renames = Object.fromEntries(keys.map((k, i) => [k, k === melee ? 'Pitchfork' : `Named Row${i}`]));
    const answer = JSON.stringify({ name: 'Row Harrow', type: 'Construct', size: 'Medium', alignment: 'Neutral', senses: 'Passive Perception 10', languages: '', renames, weapons: { Pitchfork: 'pitchfork' }, damage_types: { Pitchfork: 'Piercing' }, conditions: { condition_minor: 'Prone' }, melee_rider: 'none', clauses: [] });
    const lines = []; const orig = console.log; console.log = (...a) => lines.push(a.join(' '));
    try {
      await generateReskin({ archetype: 'brute', style: 'grappler', concept: 'a scarecrow with a pitchfork', userConcept: 'a scarecrow with a pitchfork', cr: 5, path: { path: 'homebrew', by: 'call' } }, async (prompt) => {
        if (prompt.startsWith('You are inventing the SIGNATURE ability')) return JSON.stringify({});
        if (prompt.startsWith('You are auditing')) return JSON.stringify({ findings: [] });
        return answer;
      });
    } finally { console.log = orig; }
    // the stub's Swallow still needs the hold, so it stays; what matters is that the pass saw a weapon
    expect(lines.join('\n')).toMatch(/weapon keeps its hold: "Pitchfork" is a weapon \(the call's answer\) and grapples, but "Swallow" needs a creature it is grappling/);
  }, 30000);
});
