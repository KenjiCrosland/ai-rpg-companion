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
