/**
 * A DAMAGING NAME IS PAID IN DAMAGE (work order of 13 December, Part 1,
 * plans/HANDOFF-damage-for-a-damaging-name-and-the-hot-print-rows-2026-12-13.md).
 *
 * The owner, on his heron's "Impaling Lunge": "my biggest problem with impaling lunge is the name sounds
 * like it should provide damage", then "can we just add a little damage to anything that has a damaging
 * name?". Where the name says damage (the audit answers `says_damage`, quoting the word), the row deals
 * none, and the Multiattack offers it in an attack's place, the row is paid R1's price: half of one whole
 * hit of the biggest attack it replaces, save for half. Anything else takes the rename path. Behaviour
 * tests on the finished sheet; none reads the prompt.
 */
import { generateReskin, renameKeysOf, nameCheckFacts, wholeHit } from '../generate.mjs';
import { pickDonor, scaleDonor } from '../scale.mjs';
import { toLegacyModel } from '../../format-2024/generate.mjs';

const stub = (over = {}, archetype = 'defender', style = null, cr = 6) => {
  const scaled = scaleDonor(pickDonor(cr, style, archetype), cr, { mechanics: [] });
  const renames = {}; renameKeysOf(scaled).forEach((k, i) => { renames[k] = `Named Row${i}`; });
  const typed = Object.values(scaled.sections).flat().filter((e) => e.text.includes('{damage_type}') && !e.rules).map((e) => renames[e.name] ?? e.name);
  return JSON.stringify({ name: 'Archive Heron', type: 'Construct', size: 'Medium', alignment: 'Neutral', senses: 'darkvision 60 ft.', languages: 'Common', renames, damage_types: Object.fromEntries(typed.map((n) => [n, 'Slashing'])), conditions: { condition_minor: 'Prone' }, projectile: 'brass shot', melee_rider: 'none', ...over });
};
// the owner's row, verbatim: "Impaling Lunge (Recharge 5-6). Dexterity Saving Throw: DC 14, each creature in a
// 30-foot-long, 5-foot-wide Line. Failure: The target has the Restrained condition until the end of its next turn."
const LUNGE = { name: 'Impaling Lunge', stat: 'Dexterity', target: 'each creature in a 30-foot-long, 5-foot-wide Line', damage: false, type: null, condition: 'Restrained', movement: null, success: 'none', recharge: true };
const run = async ({ saves = [LUNGE], names = [], archetype = 'defender', style = null, cr = 6 } = {}) => {
  const concept = 'a clockwork heron that pins thieves in the shallows'; const ask = 'pins thieves in the shallows';
  const lines = []; const orig = console.log; console.log = (...a) => lines.push(a.join(' '));
  let m;
  try {
    m = await generateReskin({ archetype, style, concept, userConcept: concept, cr, path: { path: 'homebrew', by: 'call' } }, async (prompt) => {
      if (prompt.startsWith('You are repairing')) return JSON.stringify({ attacks: [], saves: saves.map((s) => ({ clause: ask, ...s })), reactions: [], crossRef: null, unplaced: [], traits: [] });
      if (prompt.startsWith('You are inventing the SIGNATURE ability')) return JSON.stringify({});
      if (prompt.startsWith('You are auditing')) return JSON.stringify({ findings: [], names });
      return stub({ clauses: [{ text: ask, kind: 'mechanical' }] }, archetype, style, cr);
    });
  } finally { console.log = orig; }
  const rows = Object.values(m.sections).flat();
  const row = (n) => rows.find((e) => String(e.name).replace(/ \(.*\)$/, '') === n);
  const multi = rows.find((e) => /^Multiattack/.test(e.name));
  // the biggest whole hit the Multiattack offers, read off the finished sheet
  const offeredHit = Math.max(0, ...rows.filter((e) => /Attack Roll/.test(e.text ?? '') && new RegExp(`\\b${String(e.name).replace(/ \(.*\)$/, '')}\\b`).test(multi?.text ?? '')).map((e) => wholeHit(e.text)));
  return { m, rows, row, multi: multi?.text ?? '', offeredHit, trace: lines.join('\n') };
};
const yes = (entry, word, type = null, extra = {}) => ({ entry, promises: 'condition', condition: 'Restrained', rename: null, says_damage: 'yes', damage_word: word, damage_type: type, ...extra });
const paidAmount = (row) => Number((/\*?Failure:\*?\s*(\d+) \(\d+d\d+(?: \+ \d+)?\) \w+ damage/.exec(row?.text ?? '') ?? [])[1] ?? NaN);

describe("the owner's Impaling Lunge is paid in damage", () => {
  test('half of the biggest hit the Multiattack offers, in Piercing, Restrained kept, Recharge kept, still offered "if available"', async () => {
    const r = await run({ names: [yes('Impaling Lunge', 'Impaling', 'Piercing', { promises: 'damage', condition: null })] });
    const lunge = r.row('Impaling Lunge');
    expect(lunge.name).toBe('Impaling Lunge (Recharge 5-6)');
    expect(lunge.text).toMatch(/\*Failure:\* \d+ \(\d+d\d+(?: \+ \d+)?\) Piercing damage, and the target has the Restrained condition until the end of its next turn\./);
    expect(lunge.text).toMatch(/\*Success:\* Half damage only\./);
    expect(r.offeredHit).toBeGreaterThan(0);
    expect(paidAmount(lunge)).toBe(Math.max(1, Math.round(r.offeredHit / 2)));
    expect(r.multi).toMatch(/replace one attack with a use of Impaling Lunge if available/);
    expect(r.trace).toMatch(/name check paid: "Impaling Lunge" — the name says damage \("Impaling"\)/);
  }, 30000);

  test('"Skewering Hold": the name promises Restrained, truly, and also says damage — it is paid', async () => {
    const r = await run({ saves: [{ ...LUNGE, name: 'Skewering Hold', recharge: false, target: 'one creature within 5 feet' }], names: [yes('Skewering Hold', 'Skewering', 'Piercing')] });
    const hold = r.row('Skewering Hold');
    expect(paidAmount(hold)).toBe(Math.max(1, Math.round(r.offeredHit / 2)));
    expect(hold.text).toMatch(/Piercing damage, and the target has the Restrained condition/);
  }, 30000);

  test('no damage type answered: the replaced attack\'s own type', async () => {
    const r = await run({ names: [yes('Impaling Lunge', 'Impaling', null)] });
    expect(r.row('Impaling Lunge').text).toMatch(/\*Failure:\* \d+ \(\d+d\d+(?: \+ \d+)?\) Slashing damage, and the target/);
    expect(r.trace).toMatch(/the call gave no type; the attack's own/);
  }, 30000);

  test('the 2014 sheet carries the same damage (the deterministic shape the 2014 card falls back to)', async () => {
    const r = await run({ names: [yes('Impaling Lunge', 'Impaling', 'Piercing')] });
    const legacy = toLegacyModel(r.m);
    const row2014 = (legacy.actions ?? []).find((e) => /^Impaling Lunge/.test(e.name));
    const n = paidAmount(r.row('Impaling Lunge'));
    expect(row2014?.description).toMatch(new RegExp(`${n} \\(\\d+d\\d+(?: \\+ \\d+)?\\) Piercing damage`));
  }, 30000);
});

describe('controls: nothing is paid unless every fact holds', () => {
  test('a quoted word that is not in the name: the "yes" is ignored, and traced', async () => {
    const r = await run({ names: [yes('Impaling Lunge', 'Spear', 'Piercing')] });
    expect(paidAmount(r.row('Impaling Lunge'))).toBeNaN();
    expect(r.trace).toMatch(/name check yes ignored: "Impaling Lunge" — says_damage "yes" with "Spear", which is not a word of the name/);
  }, 30000);
  test('"no" is never paid', async () => {
    const r = await run({ names: [yes('Impaling Lunge', null, null, { says_damage: 'no' })] });
    expect(paidAmount(r.row('Impaling Lunge'))).toBeNaN();
  }, 30000);
  test('a row that already deals damage is not paid again', async () => {
    const r = await run({ saves: [{ ...LUNGE, damage: true, type: 'Piercing' }], names: [yes('Impaling Lunge', 'Impaling', 'Piercing')] });
    expect(r.trace).not.toMatch(/name check paid/);
  }, 30000);
  test('a reply recorded before this change (no says_damage) is not paid; it keeps last round\'s rename path', async () => {
    const r = await run({ names: [{ entry: 'Impaling Lunge', promises: 'damage', condition: null, rename: 'Snaring Line' }] });
    expect(r.trace).not.toMatch(/name check paid/);
    expect(r.row('Snaring Line')).toBeDefined();
  }, 30000);
});

// A SHEET THAT ALREADY HAS A LIMITED SAVE WITH DAMAGE is not paid (print never fields two): the row is renamed
// instead, and a rename that keeps the word that said damage is refused. The hurler body at CR 6 carries its
// own "Hurled Burst (Recharge 5-6)", a damaging save, beside its Multiattack.
describe('Remedy B: where it cannot be paid, it is renamed', () => {
  const AT_WILL = { ...LUNGE, recharge: false, target: 'one creature within 5 feet' };
  const onHurler = (names) => run({ archetype: 'skirmisher', style: 'hurler', saves: [AT_WILL], names });
  test('another limited save with damage stands: not paid, renamed', async () => {
    const r = await onHurler([yes('Impaling Lunge', 'Impaling', 'Piercing', { rename: 'Snaring Line' })]);
    expect(r.trace).toMatch(/name check not paid: "Impaling Lunge" — "[^"]+" is already a limited save with damage; it takes the rename path/);
    expect(r.row('Snaring Line')).toBeDefined();
    expect(paidAmount(r.row('Snaring Line'))).toBeNaN();
  }, 30000);
  test('a body with no Multiattack: nothing offers it in an attack\'s place, so it is not paid but renamed', async () => {
    const r = await run({ cr: 2, saves: [{ ...LUNGE, recharge: false, target: 'one creature within 5 feet' }], names: [yes('Impaling Lunge', 'Impaling', 'Piercing', { rename: 'Snaring Line' })] });
    expect(r.multi).toBe('');
    expect(r.trace).toMatch(/name check not paid: "Impaling Lunge" — the Multiattack does not offer it; it takes the rename path/);
    expect(r.row('Snaring Line')).toBeDefined();
    expect(paidAmount(r.row('Snaring Line'))).toBeNaN();
  }, 30000);
  test('a rename that keeps the word that said damage is refused', async () => {
    const r = await onHurler([yes('Impaling Lunge', 'Impaling', 'Piercing', { rename: 'Impaling Snare' })]);
    expect(r.row('Impaling Snare')).toBeUndefined();
    expect(r.row('Impaling Lunge')).toBeDefined();
    expect(r.trace).toMatch(/name check rename refused — "Impaling Snare" keeps "Impaling", the word that said damage/);
  }, 30000);
});

// THE TWO FACTS, on the rows the 12 December runs read wrong (each row's text as recorded)
describe('the facts the engine confirms with', () => {
  test('"Boiler Vent": Temporary Hit Point dice are not damage — it deals none', () => {
    const row = { name: 'Boiler Vent (2/Day)', text: 'The warden targets itself or one creature it can see within 60 feet. The target gains 11 (2d10) Temporary Hit Points, and its AC increases by 2 until the end of the warden\'s next turn.' };
    expect(nameCheckFacts(row).dealsNoDamage).toBe(true);
  });
  test('"Splintering Blow": a trait that fires when the creature hits rides that hit — it is not "no damage"', () => {
    const row = { name: 'Splintering Blow', text: 'When the dock enforcer hits a creature wielding a shield or wearing heavy armor, the target\'s Speed is reduced by 10 feet until the end of its next turn as it struggles under the blow.' };
    expect(nameCheckFacts(row).dealsNoDamage).toBe(false);
  });
  test('"Welded Shut": a row about a grapple the creature already holds does not "lack" Grappled', () => {
    const row = { name: 'Welded Shut', text: 'While the hound has a creature Grappled with Iron Jaws, that creature cannot end the Grappled condition by any means other than a successful escape check, and the condition persists even if the hound has the Incapacitated condition.' };
    expect(nameCheckFacts(row, 'Grappled').conditionMissing).toBe(false);
  });
  test('"Rooted Harvest" lacks Restrained (control: a real condition mismatch is still confirmed)', () => {
    const row = { name: 'Rooted Harvest', text: 'A creature ends its turn within 15 feet of the pumpkin king, creeping tendrils stab the creature and it must succeed on a Strength (DC 15) save or have its Speed reduced to 0 until the start of its next turn.' };
    expect(nameCheckFacts(row, 'Restrained').conditionMissing).toBe(true);
  });
  test('a row that makes an attack deals damage (control from 12 December)', () => {
    expect(nameCheckFacts({ text: 'The hollow king makes one Grave Bolt attack.' }).dealsNoDamage).toBe(false);
  });
});
