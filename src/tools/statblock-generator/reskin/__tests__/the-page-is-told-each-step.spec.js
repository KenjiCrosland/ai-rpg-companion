/**
 * THE PAGE IS TOLD EACH STEP (Release 1 of the maker brief, Part D; the owner: "let's take the opportunity to do
 * more loading messages… currently 2014 does nothing"). The engine reports the steps it really takes, through
 * `onProgress`; the page turns them into words. Return values only: no test reads the words.
 */
import { generateReskin, renameKeysOf } from '../generate.mjs';
import { pickDonor, scaleDonor } from '../scale.mjs';

const stub = (cr, clauses) => {
  const scaled = scaleDonor(pickDonor(cr, null, 'defender'), cr, { mechanics: [] });
  const renames = {}; renameKeysOf(scaled).forEach((k, i) => { renames[k] = `Named Row${i}`; });
  const typed = Object.values(scaled.sections).flat().filter((e) => e.text.includes('{damage_type}') && !e.rules).map((e) => renames[e.name] ?? e.name);
  return JSON.stringify({ name: 'Archive Heron', type: 'Construct', size: 'Medium', alignment: 'Neutral', senses: 'darkvision 60 ft.', languages: 'Common', renames,
    damage_types: Object.fromEntries(typed.map((n) => [n, 'Piercing'])), conditions: { condition_minor: 'Prone' }, melee_rider: 'none', projectile: 'stone', clauses });
};
const stagesOf = async (concept, clauses) => {
  const seen = [];
  const orig = console.log; console.log = () => {};
  try {
    await generateReskin({ archetype: 'defender', concept, userConcept: concept, cr: 6, path: { path: 'homebrew', by: 'call' },
      onProgress: (p) => seen.push(p.phase === 'status' ? p.stage : p.phase) }, async (p) => {
      if (p.startsWith('You are repairing')) return JSON.stringify({ attacks: [], saves: [], reactions: [], traits: [], crossRef: null, unplaced: [] });
      if (p.startsWith('You are inventing the SIGNATURE ability')) return JSON.stringify({});
      if (p.startsWith('You are auditing')) return JSON.stringify({ findings: [] });
      if (p.startsWith('A game master typed a monster and the sheet')) return JSON.stringify({ sorted: [] });
      if (p.startsWith('A game master typed a monster and a generator built')) return JSON.stringify({ judged: [] });
      return stub(6, clauses);
    });
  } finally { console.log = orig; }
  return seen;
};

describe('the steps a generation reports', () => {
  test('a request with something to check: numbers, writing, checking it against the ask, then the audit — in order, none twice', async () => {
    const seen = await stagesOf('a clockwork heron that pins thieves in the shallows', [{ text: 'pins thieves in the shallows', kind: 'mechanical' }]);
    expect(seen).toEqual(['chassis', 'writing', 'asks', 'audit']);
  }, 30000);
  test('a request with nothing to check against: the "checking against what you asked" step is not reported', async () => {
    const seen = await stagesOf('a clockwork heron', []);
    expect(seen).not.toContain('asks');
    expect(seen).toEqual(['chassis', 'writing', 'audit']);
  }, 30000);
});
