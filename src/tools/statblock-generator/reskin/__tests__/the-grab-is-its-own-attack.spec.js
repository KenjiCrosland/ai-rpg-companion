/**
 * THE GRAB IS ITS OWN ATTACK, NEVER A WEAPON'S (work order of 11 December,
 * plans/HANDOFF-the-grab-is-its-own-attack-2026-12-11.md; the owner: "a lead pipe doesn't grapple",
 * "I don't think a scythe can grapple").
 *
 * Print: of 68 monsters with a weapon attack, one also grabs, the Bugbear Warrior, and its grab is a
 * separate row ("Grab") beside its Light Hammer. The hold reached a weapon at three places; each is
 * closed where it happens. Part D (a part that stands down) was held back from this landing: on the
 * Titan Hollow-Scythe it left two grabbing attacks (see the report).
 */
import { generateReskin, renameKeysOf, riderLandingOn, isWeaponRow } from '../generate.mjs';
import { pickDonor, scaleDonor } from '../scale.mjs';

const holds = (e) => /Grappled condition/.test(e?.text ?? '');
const bare = (n) => String(n ?? '').replace(/ \(.*\)$/, '');
const run = async ({ cr = 5, style = null, archetype = 'brute', concept, slotNames, weapons = {}, damage_types = {}, clauses = [], path = { path: 'homebrew', by: 'call' } }) => {
  const scaled = scaleDonor(pickDonor(cr, style, archetype), cr, { mechanics: [] });
  const keys = renameKeysOf(scaled);
  const renames = Object.fromEntries(keys.map((k, i) => [k, slotNames[k] ?? `Named Row${i}`]));
  const typed = Object.values(scaled.sections).flat().filter((e) => e.text.includes('{damage_type}') && !e.rules).map((e) => renames[e.name] ?? e.name);
  const answer = JSON.stringify({ name: 'Test Creature', type: 'Humanoid', size: 'Medium', alignment: 'Neutral', senses: 'Passive Perception 10', languages: 'Common', renames, weapons, damage_types: { ...Object.fromEntries(typed.map((n) => [n, 'Bludgeoning'])), ...damage_types }, conditions: { condition_minor: 'Prone' }, melee_rider: 'none', clauses });
  const lines = []; const orig = console.log; console.log = (...a) => lines.push(a.join(' '));
  let m;
  try {
    m = await generateReskin({ archetype, style, concept, userConcept: concept, cr, path }, async (prompt) => {
      if (prompt.startsWith('You are inventing the SIGNATURE ability')) return JSON.stringify({});
      if (prompt.startsWith('You are auditing')) return JSON.stringify({ findings: [] });
      if (prompt.startsWith('A game master typed a monster and the sheet')) return JSON.stringify({ sorted: [] });
      if (prompt.startsWith('You are repairing')) return JSON.stringify({ attacks: [], saves: [], reactions: [], traits: [], crossRef: null, unplaced: [] });
      return answer;
    });
  } finally { console.log = orig; }
  const rows = Object.values(m.sections).flat();
  return { m, rows, attack: (n) => rows.find((e) => bare(e.name) === n && /Attack Roll/.test(e.text ?? '')), trace: lines.join('\n') };
};

describe('Part A: the body\'s grabbing slot is never named for a weapon', () => {
  test('a name the call answered a weapon for: Grab holds, the weapon does not, the Multiattack names both', async () => {
    const r = await run({ style: 'grappler', concept: 'a dock enforcer with a lead pipe', slotNames: { 'Melee Attack': 'Lead Pipe' }, weapons: { 'Lead Pipe': 'club' } });
    expect(holds(r.attack('Grab'))).toBe(true);
    expect(r.attack('Lead Pipe')).toBeDefined();
    expect(holds(r.attack('Lead Pipe'))).toBe(false);
    expect(r.rows.find((e) => /^Multiattack/.test(e.name)).text).toMatch(/Lead Pipe/);
    expect(r.rows.find((e) => /^Multiattack/.test(e.name)).text).toMatch(/Grab/);
    expect(r.trace).toMatch(/the grab is its own attack: "Lead Pipe" is a weapon/);
  }, 30000);
  test("a weapon the GM typed as a part (the executioner's axe): Grab holds and survives \"one weapon, one rule set\"", async () => {
    const concept = "an executioner with a headsman's axe";
    const r = await run({ style: 'grappler', concept, slotNames: { 'Melee Attack': 'Chopping Block' }, weapons: { 'Chopping Block': 'none' }, clauses: [{ text: concept, kind: 'mechanical', shape: 'attack' }] });
    const axe = r.rows.find((e) => /Axe/.test(e.name) && /Attack Roll/.test(e.text));
    expect(axe).toBeDefined();
    expect(holds(axe)).toBe(false);
    expect(holds(r.attack('Grab'))).toBe(true);
    expect(r.trace).not.toMatch(/chassis row off: Actions\/"Grab"/);
  }, 30000);
  test('control: a slot the call named for a body part and answered "none" for is untouched', async () => {
    // and a body-part PART on the slot keeps it too: "crushing jaws" lands as "Crushing Jaws", still holding
    const j = await run({ style: 'grappler', concept: 'a swamp hound with crushing jaws', slotNames: { 'Melee Attack': 'Bite' }, weapons: { Bite: 'none' } });
    expect(holds(j.attack('Crushing Jaws'))).toBe(true);
    expect(j.attack('Grab')).toBeUndefined();
    const r = await run({ style: 'grappler', concept: 'a swamp hound', slotNames: { 'Melee Attack': 'Bite' }, weapons: { Bite: 'none' } });
    expect(r.attack('Grab')).toBeUndefined();
    expect(holds(r.attack('Bite'))).toBe(true);
  }, 30000);
  test("a trap lurker's Grasping Limb named for a weapon becomes Grab", async () => {
    const scaled = scaleDonor(pickDonor(5, 'trap', 'lurker'), 5, { mechanics: [] });
    const holdKey = Object.values(scaled.sections).flat().find((e) => [].concat(e.imposes ?? []).includes('Grappled') && /Attack Roll/.test(e.text))?.name;
    expect(holdKey).toBeDefined();
    const r = await run({ style: 'trap', archetype: 'lurker', concept: 'a bandit who waits in the rafters with a fishing hook', slotNames: { [holdKey]: 'Fishing Hook' }, weapons: { 'Fishing Hook': 'a fishing hook' } });
    expect(holds(r.attack('Grab'))).toBe(true);
    expect(holds(r.attack('Fishing Hook'))).toBe(false);
  }, 30000);
});

describe('Part B: a rider that grabs does not ride a weapon', () => {
  const scythe = { name: 'Scythe', weapon: 'scythe', weaponAnswer: 'weapon', text: '*Melee Attack Roll:* +7, reach 10 ft. 15 (2d10 + 4) Slashing damage.' };
  const claw = { name: 'Claw', text: '*Melee Attack Roll:* +7, reach 5 ft. 11 (2d6 + 4) Slashing damage.' };
  test('snatch with a weapon as the only melee row has no host', () => {
    expect(riderLandingOn({ template: 'snatch', section: 'Rider' }, { sections: { Actions: [scythe] }, isWeapon: (e) => isWeaponRow(e) }).host).toBeUndefined();
  });
  test('with a non-weapon melee row beside it, snatch rides that row', () => {
    expect(riderLandingOn({ template: 'snatch', section: 'Rider' }, { sections: { Actions: [scythe, claw] }, isWeapon: (e) => isWeaponRow(e) }).host?.name).toBe('Claw');
  });
  test('a rider that does not grab still rides the weapon', () => {
    expect(riderLandingOn({ template: 'slowing-strike', section: 'Rider' }, { sections: { Actions: [scythe] }, isWeapon: (e) => isWeaponRow(e) }).host?.name).toBe('Scythe');
  });
});

describe('Part C: the class-weapon pass does not re-arm a row that grabs', () => {
  const BUGBEAR = { path: 'class_npc', by: 'call', print_body: 'Bugbear Warrior', relation: 'is', class: 'barbarian', species: null, receipt: 'barbarian' };
  test("the bugbear barbarian chief keeps print's Grab, and the class's weapon goes to his other row", async () => {
    const r = await run({ archetype: 'defender', concept: 'bugbear barbarian chief', slotNames: { 'Melee Attack': 'Greataxe', 'Hybrid Attack': 'Javelin' }, weapons: { Greataxe: 'greataxe', Javelin: 'javelin' }, path: BUGBEAR });
    expect(holds(r.attack('Grab'))).toBe(true);
    expect(r.rows.filter((e) => /Attack Roll/.test(e.text) && e.name !== 'Grab').some(holds)).toBe(false);
    expect(r.trace).toMatch(/class weapon: Actions\/"Grab" keeps its own name — it grapples/);
    expect(r.trace).toMatch(/class weapon: Actions\/"Light Hammer" -> "Greataxe"/);
  }, 30000);
});

// ON A PRINTED BODY PART A STANDS DOWN (feature run, 11 December). "A dock enforcer with a lead pipe who
// grabs people by the collar" stood on the Gladiator by the fighter class path: Part A made Grab and a
// Lead Pipe, then print's rename turned Grab into the Spear without its hold and dropped the Lead Pipe
// as a row beyond print's count. The sheet ended with a Longsword and nothing that grabs.
describe('Part A on a printed body', () => {
  const FIGHTER = { path: 'class_npc', by: 'call', print_body: null, relation: null, class: 'fighter', species: null, receipt: 'enforcer' };
  test('the fighter path on the Gladiator: Part A does not run, and the typed Lead Pipe is still kept by its quote', async () => {
    const r = await run({ style: 'grappler', concept: 'a dock enforcer with a lead pipe who grabs people by the collar', slotNames: { 'Melee Attack': 'Lead Pipe' }, weapons: { 'Lead Pipe': 'club' }, path: FIGHTER });
    expect(r.trace).toMatch(/class body: the fighter stands on the Gladiator/);
    expect(r.trace).not.toMatch(/the grab is its own attack/);
    expect(r.attack('Lead Pipe')).toBeDefined();
  }, 30000);
});

describe('Part D: a part stands down when the naming call already named that thing', () => {
  const concept = 'a troll with claws like scythes';
  test('"Like Scythes" never ships: the call\'s "Scytheclaw" stands, and still answers the request', async () => {
    const r = await run({ concept, slotNames: { 'Melee Attack': 'Scytheclaw' }, weapons: { Scytheclaw: 'none' }, clauses: [{ text: concept, kind: 'mechanical', shape: 'attack' }] });
    expect(r.attack('Like Scythes')).toBeUndefined();
    expect(r.attack('Scytheclaw')).toBeDefined();
    expect(r.trace).toMatch(/named part stands down: "Like Scythes" — the naming call already named this "Scytheclaw"/);
    expect(r.attack('Scytheclaw').answersAlso).toContain(concept);
  }, 30000);
  test('control: the call answered a weapon for the slot, so the part is not withdrawn', async () => {
    const r = await run({ concept, slotNames: { 'Melee Attack': 'Scytheclaw' }, weapons: { Scytheclaw: 'glaive' }, clauses: [{ text: concept, kind: 'mechanical', shape: 'attack' }] });
    expect(r.trace).not.toMatch(/named part stands down/);
  }, 30000);
  test('control: a part whose noun no call name contains still lands (a net beside a "Scytheclaw")', async () => {
    const c2 = 'a troll with claws like scythes who throws nets';
    const r = await run({ concept: c2, slotNames: { 'Melee Attack': 'Scytheclaw' }, weapons: { Scytheclaw: 'none' }, clauses: [{ text: c2, kind: 'mechanical', shape: 'attack' }] });
    expect(r.rows.some((e) => /\bNet\b/.test(bare(e.name)) && /Attack Roll/.test(e.text))).toBe(true); // the parts pass names it "Throws Net"
  }, 30000);
});

// THE TITAN (canary s24), first replay: the Scythe part stood down, and the Spitting Maw part then
// took the freed slot, so the call's "Scythe-Arms" was overwritten all the same. A slot whose call
// name stood is reserved; the next part clones.
describe('Part D: the slot whose call name stood is reserved', () => {
  test('"four scythe-arms, a spitting maw": Scythe-Arms keeps its slot and the Spitting Maw lands beside it', async () => {
    const concept = 'A Large insectile horror. It has four scythe-arms, a spitting maw, and a shell that sheds acid.';
    const r = await run({ cr: 9, style: 'grappler', concept, slotNames: { 'Melee Attack': 'Scythe-Arms' }, weapons: { 'Scythe-Arms': 'none' }, clauses: [{ text: 'It has four scythe-arms', kind: 'mechanical', shape: 'attack' }, { text: 'a spitting maw', kind: 'mechanical', shape: 'attack' }] });
    expect(r.attack('Scythe-Arms')).toBeDefined();
    expect(r.attack('Spitting Maw')).toBeDefined();
    // ONE ROW HOLDS (work order of 12 December, Part 3): the body's slot keeps the grab, the maw does not
    expect(holds(r.attack('Scythe-Arms'))).toBe(true);
    expect(holds(r.attack('Spitting Maw'))).toBe(false);
    expect(r.trace).toMatch(/one row holds: "Spitting Maw" keeps no grab of its own/);
    // and the request the stood-down part carried is answered by the row whose name stood, in the ledger
    expect((r.m.generation?.ledger ?? []).find((e) => e.clause === 'It has four scythe-arms')).toMatchObject({ status: 'answered', row: 'Scythe-Arms' });
  }, 30000);
  test('control: with no other grabbing attack on the sheet, the maw keeps its own grab', async () => {
    const r = await run({ concept: 'a swamp lurker with a spitting maw', slotNames: { 'Melee Attack': 'Claw' }, weapons: { Claw: 'none' }, clauses: [{ text: 'a spitting maw', kind: 'mechanical', shape: 'attack' }] });
    expect(holds(r.attack('Spitting Maw'))).toBe(true);
  }, 30000);
});
