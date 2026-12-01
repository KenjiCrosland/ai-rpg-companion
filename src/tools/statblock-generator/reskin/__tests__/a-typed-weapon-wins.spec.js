/**
 * A WEAPON THE GM TYPED WINS (owner's ruling, 9 December; work order
 * plans/HANDOFF-a-typed-weapon-wins-2026-12-10.md, Part 1).
 *
 * A weapon the weapons table holds already survived print's rename. One it does not hold did not:
 * Warden Halvek's "Key-Ring" ("Fights with a ring of keys") and a dock enforcer's "Lead Pipe" were
 * both renamed to the Gladiator's Spear, then to a class's Longsword. Two receipts now keep the name:
 * the row answers a typed request the naming call shaped as an attack, or the row's whole name is
 * quoted from the GM's own words.
 */
import { generateReskin, renameKeysOf } from '../generate.mjs';
import { pickDonor, scaleDonor } from '../scale.mjs';

const FIGHTER = { path: 'class_npc', by: 'call', print_body: null, relation: null, class: 'fighter', species: null, receipt: 'enforcer' };
const SORT = 'A game master typed a monster and the sheet below was built from it';

const build = async ({ concept, rowName, weapon = 'none', clauses = [], sorted = null }) => {
  const scaled = scaleDonor(pickDonor(5, null, 'defender'), 5, { mechanics: [] });
  const keys = renameKeysOf(scaled);
  const melee = keys.find((k) => /Melee Attack/.test(k));
  const renames = Object.fromEntries(keys.map((k, i) => [k, k === melee ? rowName : `Named Row${i}`]));
  const typed = Object.values(scaled.sections).flat().filter((e) => e.text.includes('{damage_type}') && !e.rules).map((e) => renames[e.name] ?? e.name);
  const answer = JSON.stringify({ name: 'Wharf Ledger', type: 'Humanoid', size: 'Medium', alignment: 'Neutral', senses: 'Passive Perception 10', languages: 'Common', renames, weapons: { [rowName]: weapon }, damage_types: Object.fromEntries(typed.map((n) => [n, 'Bludgeoning'])), conditions: { condition_minor: 'Prone' }, melee_rider: 'none', clauses });
  const lines = []; const orig = console.log; console.log = (...a) => lines.push(a.join(' '));
  let m;
  try {
    m = await generateReskin({ archetype: 'defender', concept, userConcept: concept, cr: 5, path: FIGHTER }, async (prompt) => {
      if (prompt.startsWith(SORT)) return JSON.stringify(sorted ?? { sorted: [] });
      if (prompt.startsWith('You are inventing the SIGNATURE ability')) return JSON.stringify({});
      if (prompt.startsWith('You are auditing')) return JSON.stringify({ findings: [] });
      return answer;
    });
  } finally { console.log = orig; }
  const attacks = Object.values(m.sections).flat().filter((e) => /Attack Roll/.test(e.text ?? '')).map((e) => String(e.name).replace(/ \(.*\)$/, ''));
  return { m, attacks, trace: lines.join('\n') };
};

describe('a weapon the GM typed in a describing phrase keeps its name (the dock enforcer)', () => {
  test('"a dock enforcer with a lead pipe": the Lead Pipe survives print and the class, and the trace says why', async () => {
    const { attacks, trace } = await build({ concept: 'a dock enforcer with a lead pipe', rowName: 'Lead Pipe', weapon: 'mace' });
    expect(attacks).toContain('Lead Pipe');
    expect(attacks).not.toContain('Longsword');
    expect(trace).toMatch(/print canon yields: "Lead Pipe" keeps its name — its name is the GM's own words/);
  }, 30000);
  test('control: the same row, the GM never typing a lead pipe, is renamed as before', async () => {
    const { attacks, trace } = await build({ concept: 'a dock enforcer', rowName: 'Lead Pipe', weapon: 'mace' });
    expect(attacks).not.toContain('Lead Pipe');
    expect(trace).toMatch(/print canon attack: "Lead Pipe" -> /);
  }, 30000);
  test('a part of a word is not a quote: "Pipe" is not in "bagpipes"', async () => {
    const { attacks } = await build({ concept: 'a dock enforcer who plays the bagpipes', rowName: 'Pipe', weapon: 'club' });
    expect(attacks).not.toContain('Pipe');
  }, 30000);
});

describe('a row that answers a typed attack request keeps its name (Warden Halvek)', () => {
  const KEYS = 'Fights with a ring of keys';
  const concept = `a prison warden. ${KEYS}`;
  const credit = { sorted: [{ n: 1, is: 'on_sheet', row: 'Key-Ring', why: 'stub' }] };
  test('tied by the sort to a request shaped as an attack: "Key-Ring" survives', async () => {
    const { attacks, trace } = await build({ concept, rowName: 'Key-Ring', clauses: [{ text: KEYS, kind: 'mechanical', shape: 'attack' }], sorted: credit });
    expect(attacks).toContain('Key-Ring');
    expect(trace).toMatch(/print canon yields: "Key-Ring" keeps its name — it answers the GM's "Fights with a ring of keys"/);
  }, 30000);
  test('control: the same tie on a request with another shape is renamed as before', async () => {
    const { attacks } = await build({ concept, rowName: 'Key-Ring', clauses: [{ text: KEYS, kind: 'mechanical', shape: 'trait' }], sorted: credit });
    expect(attacks).not.toContain('Key-Ring');
  }, 30000);
  test('control: an untied row is renamed as before', async () => {
    const { attacks } = await build({ concept, rowName: 'Key-Ring', clauses: [{ text: KEYS, kind: 'mechanical', shape: 'attack' }], sorted: { sorted: [{ n: 1, is: 'needs_row', row: '', why: 'stub' }] } });
    expect(attacks).not.toContain('Key-Ring');
  }, 30000);
});

// THE RANGED RENAME HAS ITS OWN COPY OF THE CHECK: the same receipt on print's ranged row. The
// Skeleton prints a Shortbow; a skeleton the GM armed with a "Rib Launcher" keeps it.
describe('the ranged rename honours the same receipts', () => {
  const SKELETON = { path: 'twist', by: 'call', print_body: 'Skeleton', relation: 'is', class: null, species: null, receipt: 'a skeleton' };
  const run = async (concept) => {
    const scaled = scaleDonor(pickDonor(2, null, 'skirmisher'), 2, { mechanics: [] });
    const keys = renameKeysOf(scaled);
    const renames = Object.fromEntries(keys.map((k, i) => [k, /Ranged Attack/.test(k) ? 'Rib Launcher' : /Melee Attack/.test(k) ? 'Bone Rake' : `Named Row${i}`]));
    const answer = JSON.stringify({ name: 'Rattle', type: 'Undead', size: 'Medium', alignment: 'Neutral', senses: 'Darkvision 60 ft.', languages: '', renames, weapons: { 'Rib Launcher': 'none', 'Bone Rake': 'none' }, damage_types: { 'Rib Launcher': 'Piercing', 'Bone Rake': 'Slashing' }, conditions: { condition_minor: 'Prone' }, melee_rider: 'none', clauses: [] });
    const lines = []; const orig = console.log; console.log = (...a) => lines.push(a.join(' '));
    let m;
    try {
      m = await generateReskin({ archetype: 'skirmisher', concept, userConcept: concept, cr: 2, path: SKELETON }, async (prompt) => {
        if (prompt.startsWith('You are inventing the SIGNATURE ability')) return JSON.stringify({});
        if (prompt.startsWith('You are auditing')) return JSON.stringify({ findings: [] });
        if (prompt.startsWith(SORT)) return JSON.stringify({ sorted: [] });
        return answer;
      });
    } finally { console.log = orig; }
    return { attacks: Object.values(m.sections).flat().filter((e) => /Attack Roll/.test(e.text ?? '')).map((e) => String(e.name).replace(/ \(.*\)$/, '')), trace: lines.join('\n') };
  };
  test('"a skeleton that fires its rib launcher": the Rib Launcher keeps its name against the printed Shortbow', async () => {
    const { attacks, trace } = await run('a skeleton that fires its rib launcher');
    expect(attacks).toContain('Rib Launcher');
    expect(trace).toMatch(/print canon yields: "Rib Launcher" keeps its name — its name is the GM's own words; the Skeleton's Shortbow prices the row/);
  }, 30000);
  test("control: a skeleton the GM gave no launcher takes print's Shortbow", async () => {
    const { attacks } = await run('a skeleton that guards a crypt');
    expect(attacks).not.toContain('Rib Launcher');
    expect(attacks).toContain('Shortbow');
  }, 30000);
});

// PART 2: THE NAMED-PARTS PASS DOES NOT OVERWRITE A WEAPON THE CALL NAMED. Captain Iress Vane, as
// recorded: the naming call named her slots Rapier and Pistol and answered "pistol"; the parts pass
// read its own noun list ("kick" is on it, "pistol" is not), made Rapier and Kick, and Kick took the
// Pistol's slot. The sheet shipped Rapier and Kick, and no pistol.
describe('the named-parts pass leaves a slot the call armed with a weapon the GM typed', () => {
  const VANE = "name: Captain Iress Vane | Airship captain, half-elf, ex-navy. Rapier and pistol. She's a duelist who uses the terrain, swings on ropes, kicks barrels, that kind of thing.";
  const run = async ({ concept = VANE, hybridName = 'Pistol', hybridWeapon = 'pistol' } = {}) => {
    const scaled = scaleDonor(pickDonor(9, 'leader', 'defender'), 9, { mechanics: [] });
    const renames = Object.fromEntries(renameKeysOf(scaled).map((k, i) => [k, /Melee Attack/.test(k) ? 'Rapier' : /Hybrid Attack/.test(k) ? hybridName : `Named Row${i}`]));
    const answer = JSON.stringify({ name: 'Captain Iress Vane', type: 'Humanoid', size: 'Medium', alignment: 'Lawful Neutral', senses: 'Passive Perception 12', languages: 'Common', renames, weapons: { Rapier: 'rapier', [hybridName]: hybridWeapon }, damage_types: { Rapier: 'Piercing', [hybridName]: 'Piercing' }, conditions: { condition_minor: 'Prone' }, melee_rider: 'none',
      clauses: [{ text: 'Rapier and pistol', kind: 'mechanical', shape: 'attack' }, { text: 'kicks barrels', kind: 'mechanical' }] });
    const lines = []; const orig = console.log; console.log = (...a) => lines.push(a.join(' '));
    let m;
    try {
      m = await generateReskin({ archetype: 'defender', style: 'leader', concept, userConcept: concept, cr: 9, path: { path: 'homebrew', by: 'call' } }, async (prompt) => {
        if (prompt.startsWith('You are inventing the SIGNATURE ability')) return JSON.stringify({});
        if (prompt.startsWith('You are auditing')) return JSON.stringify({ findings: [] });
        if (prompt.startsWith(SORT)) return JSON.stringify({ sorted: [] });
        if (prompt.startsWith('You are repairing')) return JSON.stringify({ attacks: [], saves: [], reactions: [], traits: [], crossRef: null, unplaced: [] });
        return answer;
      });
    } finally { console.log = orig; }
    return { attacks: Object.values(m.sections).flat().filter((e) => /Attack Roll/.test(e.text ?? '')).map((e) => String(e.name).replace(/ \(.*\)$/, '')), trace: lines.join('\n') };
  };
  test('Vane: Rapier, Pistol and Kick all ship, and the trace says the Pistol kept its slot', async () => {
    const { attacks, trace } = await run();
    expect(attacks).toEqual(expect.arrayContaining(['Rapier', 'Pistol', 'Kick']));
    expect(trace).toMatch(/named parts leave a slot: "Pistol" keeps the slot the naming call armed with a pistol/);
    expect(trace).toMatch(/named parts: Rapier \(slot\), Kick \(clone/);
  }, 30000);
  test('control: the call named the slot something the GM did not type as a weapon — Kick takes the slot as before', async () => {
    const { attacks, trace } = await run({ hybridName: 'Rigging Line', hybridWeapon: 'none' });
    expect(attacks).not.toContain('Rigging Line');
    expect(trace).toMatch(/named parts: Rapier \(slot\), Kick \(slot/);
  }, 30000);
  test('control: the call answered "pistol" but the GM never typed one — the slot is free as before', async () => {
    const { trace } = await run({ concept: "name: Captain Iress Vane | Airship captain. Rapier. She's a duelist who kicks barrels." });
    expect(trace).not.toMatch(/named parts leave a slot/);
    expect(trace).toMatch(/named parts: Rapier \(slot\), Kick \(slot/);
  }, 30000);
});

// THE CHECKER READS THE SAME STAMP. A row kept against print's rename is the GM's own weapon, not a
// stray row; without this Warden Halvek's Key-Ring was his third "row outside print" and the
// print-rows check turned FAIL on the sheet the fix had just repaired.
import { ridesOn } from '../checker.mjs';
describe("the checker counts a GM-armed row as the GM's own", () => {
  test('a gmArmed row rides on the user\'s words; the same row without the stamp does not', () => {
    expect(ridesOn({ name: 'Key-Ring', text: 'x', gmArmed: true })).toMatch(/a weapon the user typed/);
    expect(ridesOn({ name: 'Key-Ring', text: 'x' })).toBeNull();
  });
});
