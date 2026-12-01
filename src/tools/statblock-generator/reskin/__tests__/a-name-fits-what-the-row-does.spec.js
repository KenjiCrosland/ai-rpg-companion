/**
 * A NAME FITS WHAT THE ROW DOES (work order of 12 December, Part 1,
 * plans/HANDOFF-names-fit-and-the-swap-2026-12-12.md).
 *
 * The owner's heron: "Impaling Lunge (Recharge 5-6). Dexterity Saving Throw: DC 14, each creature in a
 * 30-foot-long, 5-foot-wide Line. Failure: The target has the Restrained condition until the end of its
 * next turn." — "my biggest problem with impaling lunge is the name sounds like it should provide
 * damage". The audit answers what each model-named row's NAME promises; the engine confirms a mismatch
 * from the row's own facts and only then does a rename land. These are behaviour tests on the finished
 * sheet; none reads the prompt.
 */
import { generateReskin, renameKeysOf } from '../generate.mjs';
import { pickDonor, scaleDonor } from '../scale.mjs';

const stub = (over = {}) => {
  const scaled = scaleDonor(pickDonor(6, null, 'defender'), 6, { mechanics: [] });
  const renames = {}; renameKeysOf(scaled).forEach((k, i) => { renames[k] = `Named Row${i}`; });
  const typed = Object.values(scaled.sections).flat().filter((e) => e.text.includes('{damage_type}') && !e.rules).map((e) => renames[e.name] ?? e.name);
  return JSON.stringify({ name: 'Archive Heron', type: 'Construct', size: 'Medium', alignment: 'Neutral', senses: 'darkvision 60 ft.', languages: 'Common', renames, damage_types: Object.fromEntries(typed.map((n) => [n, 'Piercing'])), conditions: { condition_minor: 'Prone' }, melee_rider: 'none', ...over });
};
const LUNGE = { name: 'Impaling Lunge', stat: 'Dexterity', target: 'each creature in a 30-foot-long, 5-foot-wide Line', damage: false, type: null, condition: 'Restrained', movement: null, success: 'none', recharge: true };
const run = async ({ concept = 'a clockwork heron that pins thieves in the shallows', ask = 'pins thieves in the shallows', saves = [LUNGE], names = [], over = {} } = {}) => {
  const lines = []; const orig = console.log; console.log = (...a) => lines.push(a.join(' '));
  let m;
  try {
    m = await generateReskin({ archetype: 'defender', concept, userConcept: concept, cr: 6, path: { path: 'homebrew', by: 'call' } }, async (prompt) => {
      if (prompt.startsWith('You are repairing')) return JSON.stringify({ attacks: [], saves: saves.map((s) => ({ clause: ask, ...s })), reactions: [], crossRef: null, unplaced: [], traits: [] });
      if (prompt.startsWith('You are inventing the SIGNATURE ability')) return JSON.stringify({});
      if (prompt.startsWith('You are auditing')) return JSON.stringify({ findings: [], names });
      return stub({ clauses: [{ text: ask, kind: 'mechanical' }], ...over });
    });
  } finally { console.log = orig; }
  const rows = Object.values(m.sections).flat();
  return { rows, row: (n) => rows.find((e) => String(e.name).replace(/ \(.*\)$/, '') === n), multi: rows.find((e) => /^Multiattack/.test(e.name))?.text ?? '', trace: lines.join('\n') };
};

describe("the owner's Impaling Lunge", () => {
  test('a name that promises damage on a row with no damage is renamed, on a row that answers a typed request, and the Multiattack cites the new name', async () => {
    const r = await run({ names: [{ entry: 'Impaling Lunge', promises: 'damage', condition: null, rename: 'Snaring Line' }] });
    expect(r.row('Impaling Lunge')).toBeUndefined();
    const sn = r.row('Snaring Line');
    expect(sn?.name).toBe('Snaring Line (Recharge 5-6)');
    expect(sn.clauseId).toBeTruthy(); // the row answers the GM's typed request: the narrow loosening
    expect(r.multi).toMatch(/Snaring Line/);
    expect(r.multi).not.toMatch(/Impaling Lunge/);
    expect(r.trace).toMatch(/name check: "Impaling Lunge" promises damage — confirmed mismatch: the row deals no damage; rename offered: "Snaring Line"/);
    expect(r.trace).toMatch(/name check renamed: "Impaling Lunge \(Recharge 5-6\)" -> "Snaring Line \(Recharge 5-6\)"/);
  }, 30000);

  // ("Petrifying" itself is caught earlier by the name-claims keyword pass, so it never reaches this check;
  // the case here is one only a reader can judge: "Spellbind" promises Charmed.)
  test('a name that promises a condition the row does not impose is renamed ("Spellbind Line" on a row that restrains)', async () => {
    const r = await run({ saves: [{ ...LUNGE, name: 'Spellbind Line' }], names: [{ entry: 'Spellbind Line', promises: 'condition', condition: 'Charmed', rename: 'Binding Line' }] });
    expect(r.row('Spellbind Line')).toBeUndefined();
    expect(r.row('Binding Line')).toBeDefined();
    expect(r.trace).toMatch(/"Spellbind Line" promises condition \(Charmed\) — confirmed mismatch: the row imposes no Charmed/);
  }, 30000);
});

describe('controls: nothing changes without a confirmed mismatch', () => {
  test('promises damage on a row that deals damage', async () => {
    const r = await run({ saves: [{ ...LUNGE, damage: true, type: 'Piercing' }], names: [{ entry: 'Impaling Lunge', promises: 'damage', condition: null, rename: 'Snaring Line' }] });
    expect(r.row('Impaling Lunge')).toBeDefined();
    expect(r.trace).toMatch(/"Impaling Lunge" promises damage — no mismatch the engine can confirm/);
  }, 30000);
  test('promises the condition the row does impose', async () => {
    const r = await run({ names: [{ entry: 'Impaling Lunge', promises: 'condition', condition: 'Restrained', rename: 'Snaring Line' }] });
    expect(r.row('Impaling Lunge')).toBeDefined();
  }, 30000);
  test('promises protection: never a confirmed mismatch', async () => {
    const r = await run({ names: [{ entry: 'Impaling Lunge', promises: 'protection', condition: null, rename: 'Snaring Line' }] });
    expect(r.row('Impaling Lunge')).toBeDefined();
  }, 30000);
  test('an answer outside the closed list is ignored', async () => {
    const r = await run({ names: [{ entry: 'Impaling Lunge', promises: 'awesomeness', condition: null, rename: 'Snaring Line' }] });
    expect(r.row('Impaling Lunge')).toBeDefined();
    expect(r.trace).not.toMatch(/name check:/);
  }, 30000);
  test('no answer at all (a reply recorded before this change) changes nothing', async () => {
    const r = await run({ names: [] });
    expect(r.row('Impaling Lunge')).toBeDefined();
  }, 30000);
  test("a rename that drops a word the GM typed is still refused", async () => {
    const concept = 'a clockwork heron whose impaling lunge pins thieves';
    const r = await run({ concept, ask: 'impaling lunge pins thieves', names: [{ entry: 'Impaling Lunge', promises: 'damage', condition: null, rename: 'Snaring Line' }] });
    expect(r.row('Impaling Lunge')).toBeDefined();
    expect(r.trace).toMatch(/audit rename blocked — "Impaling Lunge" -> "Snaring Line" would drop the GM's own word/);
  }, 30000);
  test("a row named from the GM's own words is never listed, so an answer about it is ignored", async () => {
    const concept = 'a clockwork heron with a greatsword';
    const r = await run({ concept, ask: concept, saves: [], over: { clauses: [{ text: concept, kind: 'mechanical', shape: 'attack' }] }, names: [{ entry: 'Greatsword', promises: 'condition', condition: 'Prone', rename: 'Heron Blade' }] });
    expect(r.row('Greatsword')).toBeDefined();
    expect(r.row('Heron Blade')).toBeUndefined();
    expect(r.trace).not.toMatch(/name check: "Greatsword"/); // never listed, so never answered (the rename guard behind it is a second line)
  }, 30000);
});

// THE NARROW LOOSENING, on a row that carries its typed request AT THE AUDIT. A catch-up row is tied to
// its request only after the audit, so the hold never touched it; a SEAT-written row is tied when it is
// written (the heron's "Undertow Wrench" was held this way). The seat writes the owner's row for the
// GM's typed request, and the audit's confirmed rename must land on it.
describe('a seat-written row that answers a typed request', () => {
  const FIT_HEAD = "A monster's signature ability has been described in plain words";
  const ASK = 'pins thieves in the shallows';
  const seatRun = async (names, seatAnswer = { saves: [{ clause: ASK, ...LUNGE }] }) => {
    const concept = `a clockwork heron that ${ASK}`;
    const lines = []; const orig = console.log; console.log = (...a) => lines.push(a.join(' '));
    let m;
    try {
      m = await generateReskin({ archetype: 'defender', concept, userConcept: concept, cr: 6, path: { path: 'homebrew', by: 'call' } }, async (p) => {
        if (p.startsWith('You are inventing the SIGNATURE ability')) return JSON.stringify({ action: { idea: 'It lunges through a line of foes and pins them.', section: 'action', trigger: 'save', effect: 'condition', family: 'controller', clause: 1 } });
        if (p.startsWith(FIT_HEAD)) return JSON.stringify({ template: null, declined_because: 'no_fit', closest: null, missing: 'a line that restrains' });
        if (p.startsWith('You are writing ONE ability')) return JSON.stringify({ attacks: [], saves: [], traits: [], strikes: [], riders: [], auras: [], reactions: [], crossRef: null, unplaced: [], ...seatAnswer });
        if (p.startsWith('You are repairing')) return JSON.stringify({ attacks: [], saves: [], reactions: [], crossRef: null, unplaced: [], traits: [] });
        if (p.startsWith('You are auditing')) return JSON.stringify({ findings: [], names });
        return stub({ clauses: [{ text: ASK, kind: 'mechanical' }] });
      });
    } finally { console.log = orig; }
    const rows = Object.values(m.sections).flat();
    return { row: (n) => rows.find((e) => String(e.name).replace(/ \(.*\)$/, '') === n), trace: lines.join('\n') };
  };
  test('the confirmed rename lands on it (the hold steps aside only for a confirmed mismatch)', async () => {
    const r = await seatRun([{ entry: 'Impaling Lunge', promises: 'damage', condition: null, rename: 'Snaring Line' }]);
    expect(r.trace).toMatch(/seat authored the row: action/);
    expect(r.row('Snaring Line')?.clauseId).toBeTruthy();
    expect(r.row('Impaling Lunge')).toBeUndefined();
  }, 30000);
  // FROM THE FORTY RE-RECORD (12 December): "Quiver's Whitlow" makes one Shortbow attack and frightens on a
  // hit. Its own text has no dice, and the first cut renamed it as if it dealt none. A row that makes an
  // attack deals that attack's damage.
  test('a strike that makes another attack deals damage, so a damage name on it is not a mismatch', async () => {
    const strike = { clause: ASK, name: "Quiver's Whitlow", attack: 'Named Row0', save: 'Wisdom', condition: 'Frightened', movement: null, curse: false };
    const r = await seatRun([{ entry: "Quiver's Whitlow", promises: 'damage', condition: null, rename: "Whitlow's Fright" }], { strikes: [strike] });
    expect(r.row("Quiver's Whitlow")?.text).toMatch(/makes one Named Row0 attack/);
    expect(r.trace).toMatch(/name check: "Quiver's Whitlow" promises damage — no mismatch the engine can confirm/);
    expect(r.row("Whitlow's Fright")).toBeUndefined();
  }, 30000);
});
