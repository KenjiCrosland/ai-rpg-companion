/**
 * THREE FIXES FROM THE OWNER'S SPOT CHECKS AND THE CLOSING CRITIC READ (13 December,
 * plans/HANDOFF-missing-from-this-sheet-wording-2026-12-13.md, Parts 2 to 4).
 *
 * - The no-healing-until-a-long-rest disease needs CR 3 (print: the Mummy, CR 3). The cult mook at CR 1/4 carried it.
 * - A sentence a GM reads is never cut mid-word: the Headless Horseman's reaction shipped "…until it finishes a Lon."
 * - A reaction set off by the creature's own act does not aim a save at "the triggering creature" (the horseman).
 *
 * Behaviour tests on the finished sheet where the pipeline can reach the case, and on return values where it is
 * the reader itself. None reads a prompt.
 */
import { generateReskin, renameKeysOf } from '../generate.mjs';
import { pickDonor, scaleDonor } from '../scale.mjs';
import { templatesFor } from '../templates.mjs';
import { wholeSentences, parseAuthorResponse } from '../author.mjs';

const ASK = 'it marks the creatures it hits';
const concept = `a headless horseman; ${ASK}`;
const stub = (cr, archetype = 'skirmisher') => {
  const scaled = scaleDonor(pickDonor(cr, null, archetype), cr, { mechanics: [] });
  const renames = {}; renameKeysOf(scaled).forEach((k, i) => { renames[k] = `Named Row${i}`; });
  const typed = Object.values(scaled.sections).flat().filter((e) => e.text.includes('{damage_type}') && !e.rules).map((e) => renames[e.name] ?? e.name);
  return JSON.stringify({ name: 'Headless Horseman', type: 'Undead', size: 'Medium', alignment: 'Chaotic Evil', senses: 'darkvision 60 ft.', languages: 'Common', renames,
    damage_types: Object.fromEntries(typed.map((n) => [n, 'Slashing'])), conditions: { condition_minor: 'Prone' }, melee_rider: 'none', projectile: 'stone', clauses: [{ text: ASK, kind: 'mechanical' }] });
};
// the catch-up writer returns this one reaction, on every ask
const run = async (reaction, cr = 9) => {
  const lines = []; const orig = console.log; console.log = (...x) => lines.push(x.join(' '));
  let m;
  try {
    m = await generateReskin({ archetype: 'skirmisher', concept, userConcept: concept, cr, path: { path: 'homebrew', by: 'call' } }, async (p) => {
      if (p.startsWith('You are repairing')) return JSON.stringify({ attacks: [], saves: [], traits: [], reactions: [{ clause: ASK, ...reaction }], crossRef: null, unplaced: [] });
      if (p.startsWith('You are inventing the SIGNATURE ability')) return JSON.stringify({});
      if (p.startsWith('You are auditing')) return JSON.stringify({ findings: [] });
      return stub(cr);
    });
  } finally { console.log = orig; }
  const rows = Object.values(m.sections).flat();
  return { m, reactions: m.sections.Reactions ?? [], text: rows.map((e) => e.text).join('\n'), trace: lines.join('\n') };
};
const QUARRY = { name: 'The Quarry Remembers', trigger: 'The headless horseman hits a creature with an attack.', mechanics: 1, quantities: 1,
  save: { stat: 'Wisdom', target: 'the triggering creature', condition: 'Frightened', movement: null, success: 'The creature is not Frightened, but the headless horseman still knows its direction and distance until it finishes a Long Rest.' } };

describe('a sentence a GM reads is never cut mid-word', () => {
  test('the horseman\'s Success sentence (126 characters) ships whole', async () => {
    const r = await run({ ...QUARRY, save: { ...QUARRY.save, trigger_by: 'another', target: 'the triggering creature' } });
    expect(r.text).toMatch(/until it finishes a Long Rest\./);
    expect(r.text).not.toMatch(/a Lon\./);
  }, 30000);
  test('past the cap, only whole sentences are kept; a single sentence longer than the cap is dropped', () => {
    const one = 'The creature is not Frightened.'; const long = `${'word '.repeat(40).trim()}.`;
    expect(wholeSentences(`${one} ${long}`, 160)).toBe(one);
    expect(wholeSentences(long, 160)).toBe('');
    expect(wholeSentences(one, 160)).toBe(one);
  });
});

describe("a reaction set off by the creature's own act", () => {
  test('the horseman\'s reaction, answered "itself", is not shipped aiming its save at the triggering creature', async () => {
    const r = await run({ ...QUARRY, save: { ...QUARRY.save, trigger_by: 'itself' } });
    expect(r.reactions.some((e) => /the triggering creature/.test(e.text) && /headless horseman hits/i.test(e.text))).toBe(false);
  }, 30000);
  test('the reason sent back names a strike or a rider', () => {
    const p = parseAuthorResponse(JSON.stringify({ reactions: [{ clause: ASK, ...QUARRY, save: { ...QUARRY.save, trigger_by: 'itself' } }] }), {});
    expect(p.reactions).toHaveLength(0);
    expect(p.refused.find((x) => x.name === QUARRY.name)?.why).toMatch(/strike|rider/);
  });
  test('controls: set off by another creature, an area save on its own act, and no answer at all are kept', () => {
    const keep = (save) => parseAuthorResponse(JSON.stringify({ reactions: [{ clause: ASK, ...QUARRY, save: { ...QUARRY.save, ...save } }] }), {}).reactions.length;
    expect(keep({ trigger_by: 'another' })).toBe(1);
    expect(keep({ trigger_by: 'itself', target: 'each creature within 10 feet' })).toBe(1);
    expect(keep({})).toBe(1); // unanswered: the exception does not happen
  });
});

describe('the no-healing disease needs CR 3', () => {
  test('below CR 3 the disease is not on any menu; at CR 3 and up it is', () => {
    for (const archetype of ['skirmisher', 'brute', 'lurker']) {
      expect(templatesFor({ archetype, cr: 0.25, sections: {}, section: 'rider' }).map((t) => t.id)).not.toContain('contagion');
      expect(templatesFor({ archetype, cr: 2, sections: {}, section: 'rider' }).map((t) => t.id)).not.toContain('contagion');
      expect(templatesFor({ archetype, cr: 3, sections: {}, section: 'rider' }).map((t) => t.id)).toContain('contagion');
    }
  });
});
