/**
 * A LIMITED ACTION WITH NO DAMAGE CAN REPLACE ONE ATTACK (work order of 12 December, Part 2,
 * plans/HANDOFF-names-fit-and-the-swap-2026-12-12.md).
 *
 * The owner's heron: "Impaling Lunge (Recharge 5-6)" restrained a line for no damage and cost the whole
 * action, a worse turn than its Multiattack. The replacement clause refused any action with a use
 * limit, so that a nova is never a cheap swap; an action with no damage dice is no nova. Measured: 50
 * such rows cost the whole action on 1,012 saved sheets since 20 November.
 */
import { generateReskin, renameKeysOf } from '../generate.mjs';
import { pickDonor, scaleDonor } from '../scale.mjs';

const stub = (over = {}) => {
  const scaled = scaleDonor(pickDonor(6, null, 'defender'), 6, { mechanics: [] });
  const renames = {}; renameKeysOf(scaled).forEach((k, i) => { renames[k] = `Named Row${i}`; });
  const typed = Object.values(scaled.sections).flat().filter((e) => e.text.includes('{damage_type}') && !e.rules).map((e) => renames[e.name] ?? e.name);
  return JSON.stringify({ name: 'Shieldwall Warlord', type: 'Humanoid', size: 'Medium', alignment: 'Lawful Evil', senses: 'darkvision 60 ft.', languages: 'Common', renames, damage_types: Object.fromEntries(typed.map((n) => [n, 'Slashing'])), conditions: { condition_minor: 'Prone' }, melee_rider: 'none', ...over });
};
const CONCEPT = 'a hobgoblin warlord in lacquered plate who locks a foe behind her shield';
const ASK = 'locks a foe behind her shield';
const save = (over) => ({ clause: ASK, name: 'Shield Lock', stat: 'Strength', target: 'one creature within 5 feet', damage: false, type: null, condition: 'Restrained', movement: null, success: 'none', recharge: true, ...over });
const run = async (saves) => {
  const lines = []; const orig = console.log; console.log = (...a) => lines.push(a.join(' '));
  let m;
  try {
    m = await generateReskin({ archetype: 'defender', concept: CONCEPT, userConcept: CONCEPT, cr: 6, path: { path: 'homebrew', by: 'call' } }, async (prompt) => {
      if (prompt.startsWith('You are repairing')) return JSON.stringify({ attacks: [], saves, reactions: [], crossRef: null, unplaced: [], traits: [] });
      if (prompt.startsWith('You are inventing the SIGNATURE ability')) return JSON.stringify({});
      if (prompt.startsWith('You are auditing')) return JSON.stringify({ findings: [] });
      return stub({ clauses: [{ text: ASK, kind: 'mechanical' }] });
    });
  } finally { console.log = orig; }
  const acts = m.sections.Actions ?? [];
  return { acts, multi: acts.find((e) => /^Multiattack/.test(e.name))?.text ?? '', lock: acts.find((e) => /^Shield Lock/.test(e.name)), trace: lines.join('\n') };
};

describe('a limited save action with no damage is offered in the Multiattack', () => {
  test('the Recharge Restrained save keeps its Recharge and replaces one attack "if available"', async () => {
    const r = await run([save()]);
    expect(r.lock?.name).toBe('Shield Lock (Recharge 5-6)');
    expect(r.lock.text).not.toMatch(/\d+ \(\d+d\d+/);
    expect(r.multi).toMatch(/replace one attack with a use of Shield Lock if available/);
  }, 30000);
  test('control: the same action with damage dice is not offered (a nova is never a cheap swap)', async () => {
    const r = await run([save({ damage: true, type: 'Bludgeoning' })]);
    expect(r.lock?.name).toMatch(/\(Recharge 5-6\)/);
    expect(r.lock.text).toMatch(/\d+ \(\d+d\d+/);
    expect(r.multi).not.toMatch(/Shield Lock/);
  }, 30000);
});
