/**
 * THE BALANCE CHECK ON PASTED HOMEBREW (plans/HANDOFF-balance-check-homebrew-order-2026-12-27.md). Four stat blocks GMs
 * pasted into the maker (`fixtures/homebrew/`, kept with Kenji's leave), pasted through the page's own parser and read by
 * the page's own check, plus rows we write in the same wordings. Each test names the part of the order it holds.
 */
import fs from 'node:fs';
import path from 'node:path';
import { parseStatblockText } from '@/tools/statblock-converter/statblock-text-parser.mjs';
import { namesFromMarks } from '@/tools/statblock-converter/paste-names.mjs';
import { balanceCheck } from '../balance-check.mjs';
import { spellFacts, spellUses, spellDamage } from '../spell-damage.mjs';
import { spellNote } from '../spell-edit.mjs';
import { gateFromName } from '../../reskin/damage-read.mjs';
import { damageLeftOutText, defenseLeavesOutText, declaredLine } from '../../components/balance-words.mjs';
import { sheetFromSrd } from '@/tools/statblock-maker/templates/srd-pick.mjs';
import { readRow, rowContext, ensureRowIds } from '../row-fields.mjs';
import { fromLegacyModel } from '../generate.mjs';
import SPELLS from '@/data/spell-damage.json';
import SRD_SPELLS from '@/data/srd-spells.json';

const FIX = path.join(__dirname, 'fixtures/homebrew');
const paste = (file) => parseStatblockText(fs.readFileSync(path.join(FIX, file), 'utf8'));
const rowNames = (r, sec) => (r.model.sections?.[sec] ?? []).map((e) => e.name);
const checkOf = (r) => balanceCheck(JSON.parse(JSON.stringify(r.model)), { edition: r.edition });
const stat = (b, k) => b.stats.find((s) => s.key === k);

let quiet;
beforeAll(() => { quiet = [jest.spyOn(console, 'log').mockImplementation(() => {}), jest.spyOn(console, 'warn').mockImplementation(() => {})]; });
afterAll(() => quiet.forEach((s) => s.mockRestore()));

describe('C: a markdown paste names its rows by its own marks', () => {
  test('the wizard: every marked row is its own row, and nothing is unplaced', () => {
    const r = paste('overly-prepared-wizard.md');
    expect(rowNames(r, 'Actions')).toEqual(['Spellcasting', "Venomous Bite - Syluné's Viper (requires remaining THP from spell)"]);
    expect(rowNames(r, 'Bonus Actions')).toEqual(["Energy Blast (6/Day) - Elminster's Effulgent Spheres", 'Misty Step (3/Day)', "Syluné's Viper (1/Day)"]);
    expect(rowNames(r, 'Reactions')).toEqual(["Absorb Energy (6/Day) - Elminster's Effulgent Spheres", 'Protective Magic (3/Day)']);
    expect(r.unplaced).toEqual([]);
  });
  test('a list item is never a name; a bold label with no full stop is never a name', () => {
    expect(namesFromMarks(['>- **Armor Class** 20', '>***Fist.*** *Melee Attack Roll:* +10', '- **At Will:** *Light*', '>**Shove:** Strength saving throw'].join('\n')))
      .toEqual(['Fist', 'Shove']);
  });
  test('a formatted copy\'s names still win over the marks', () => {
    const text = fs.readFileSync(path.join(FIX, 'overly-prepared-wizard.md'), 'utf8');
    const r = parseStatblockText(text, { names: ['Spellcasting', 'Misty Step (3/Day)', 'Protective Magic (3/Day)'] });
    expect(rowNames(r, 'Bonus Actions')).toEqual(['Misty Step (3/Day)']);
  });
});

// ---------------------------------------------------------------- the reported sheets, read through the page's check
const dprOf = (b) => stat(b, 'dpr');
const labels = (b) => b.damageWorking.rounds.map((r) => r.label);
const tagKinds = (b, entry) => (b.rowTags.find((t) => t.loc.entry === entry)?.tags ?? []).map((t) => t.kind);
const sheet24 = (sections, cr = 9) => ({ name: 'T', cr, hp: 120, ac: 15, stats: { STR: 16, DEX: 16, CON: 14, INT: 10, WIS: 10, CHA: 10 }, sections });
const fist = { name: 'Fist', text: '*Melee Attack Roll:* +7, reach 5 ft. *Hit:* 11 (1d10 + 6) Bludgeoning damage.' };

describe('A: damage from Bonus Actions that attack', () => {
  test('the monk: its bonus "makes three of Fist, Grapple or Shove" is three Fists in every round (22 + 33)', () => {
    const b = checkOf(paste('tranquil-monk.md'));
    expect(dprOf(b).value).toBe(55);
    expect(tagKinds(b, 'Flurry')).toContain('bonus');
  });
  test('an attack row in Bonus Actions is added to every round; a limited one to the rounds its limit allows', () => {
    const tail = { name: 'Tail Lash', text: '*Melee Attack Roll:* +7, reach 10 ft. *Hit:* 9 (2d4 + 4) Bludgeoning damage.' };
    expect(dprOf(balanceCheck(sheet24({ Actions: [fist], 'Bonus Actions': [tail] }), { edition: '2024' })).value).toBe(11 + 9);
    const once = { ...tail, name: 'Tail Lash (1/Day)' };
    expect(dprOf(balanceCheck(sheet24({ Actions: [fist], 'Bonus Actions': [once] }), { edition: '2024' })).value).toBe(Math.round((11 * 3 + 9) / 3));
  });
});

describe('B: the action is chosen from Actions', () => {
  test('an attack under Reactions is never the round\'s action', () => {
    const riposte = { name: 'Riposte', text: '*Melee Attack Roll:* +7, reach 5 ft. *Hit:* 40 (8d8 + 4) Slashing damage.' };
    expect(dprOf(balanceCheck(sheet24({ Actions: [fist], Reactions: [riposte] }), { edition: '2024' })).value).toBe(11);
  });
});

describe('question 2: a save in Actions the Save form does not fit', () => {
  test('the emu: Radiant Flames is a round it takes instead of its Beak (22, two targets), read from its sentence', () => {
    const b = checkOf(paste('yellow-emu.md'));
    expect(dprOf(b).value).toBe(44);
    expect(labels(b)).toEqual(['Radiant Flames', 'Radiant Flames', 'Radiant Flames']);
    expect(b.rowTags.find((t) => t.loc.entry === 'Radiant Flames').tags.find((t) => t.kind === 'ability').fromText).toBe(true);
  });
  test('the emu: its Wing Flap, a bonus action save in 2014 words, is not counted and is named at the number, with its death burst', () => {
    const b = checkOf(paste('yellow-emu.md'));
    expect(dprOf(b).leftOut.rows).toEqual(['Fiery Rejuvanation', 'Wing Flap']);
    expect(damageLeftOutText(dprOf(b))).toBe('Not counted: Fiery Rejuvanation and Wing Flap. Edit the sheet to say what each counts as.');
  });
  test('a GM who says it counts as 0 takes it out, and the check says nothing more of it', () => {
    const r = paste('yellow-emu.md');
    r.model.sections.Actions.find((e) => e.name === 'Radiant Flames').declared = { damage: 0, area: true, often: 'round' };
    const b = checkOf(r);
    expect(dprOf(b).value).toBe(11);
    expect(tagKinds(b, 'Radiant Flames')).toEqual([]);
    expect(declaredLine({ avg: 0, area: false, often: 'round' }, null)).toEqual({ lead: 'You said ', bold: 'not to count this', tail: ' in damage per round.' });
  });
});

describe('E and L: the number says what it left out', () => {
  test('a caster with one priced and one unpriced damage spell names the unpriced one, whatever the verdict', () => {
    const cast = { name: 'Spellcasting', text: 'The mage casts one of the following spells (spell save DC 15):\n- **At Will:** *Fire Bolt*\n- **1/Day:** *Hunter\'s Mark*, *Fireball*' };
    const d = dprOf(balanceCheck(sheet24({ Actions: [fist, cast] }, 5), { edition: '2024' }));
    expect(d.leftOut.spells).toEqual(["Hunter's Mark"]);
    expect(damageLeftOutText(d)).toBe("Spells not counted (not priced in the SRD table): Hunter's Mark.");
  });
});

describe('F: a row is read in the wording it is written in', () => {
  test('2014\'s "makes three claw attacks and one bite attack" is priced attack by attack (the Xorn: 3 × 6 + 13)', () => {
    const b = balanceCheck(sheetFromSrd('Xorn', '2014'), { edition: '2014' });
    expect(dprOf(b).value).toBe(31);
  });
});

describe('G: a limit in a name, in any letter case, anywhere in the name', () => {
  test.each([['Ash Breath (recharge 6)', 'Recharge 6'], ['Bend Luck (3/day)', '3/Day'], ["Energy Blast (6/Day) - Elminster's Effulgent Spheres", '6/Day']])('%s reads as %s', (name, gate) => {
    expect(gateFromName({ name })).toBe(gate);
  });
});

describe('H: an attack without print\'s label', () => {
  test('"+8 to hit, reach 5 ft., one target. Hit: …" is an attack: its damage and its bonus are read', () => {
    const slam = { name: 'Slam', text: '+8 to hit, reach 5 ft., one target. Hit: 7 (1d8 + 3) damage plus 28 (8d6) fire damage.' };
    const b = balanceCheck(sheet24({ Actions: [slam] }, 11), { edition: '2024' });
    expect([dprOf(b).value, stat(b, 'atk').value]).toEqual([35, 8]);
  });
});

describe('I: the save DC', () => {
  test('the monk\'s "Strength or Dexterity saving throw, DC 18" and the wizard\'s "spell save DC 14"', () => {
    expect(stat(checkOf(paste('tranquil-monk.md')), 'dc').value).toBe(18);
    expect(stat(checkOf(paste('overly-prepared-wizard.md')), 'dc').value).toBe(14);
  });
  test('a published caster: the Mage reads its spell save DC, 14', () => {
    expect(stat(balanceCheck(sheetFromSrd('Mage', '2024'), { edition: '2024' }), 'dc').value).toBe(14);
  });
});

describe('J and K: every spellcasting row, and the spell table', () => {
  test('the archfey: its second Spellcasting row is read, and its legendary "makes one weapon attack" counts (N)', () => {
    const b = checkOf(paste('archfey.md'));
    // its Moonbeam, a spell of the second row, cast with its 8th-, 7th- and 6th-level slots (the upcast order, 27 December:
    // 8d10, 7d10, 6d10 to two targets, each with three longbow shots from its legendary Attack); 72 before that order
    expect(labels(b)).toEqual(['Moonbeam at level 8', 'Moonbeam at level 7', 'Moonbeam at level 6']);
    expect(tagKinds(b, 'Attack')).toContain('legendary');
    expect(dprOf(b)).toMatchObject({ value: 95, verdict: 'above' });
  });
  test('a published 2014 "Innate Spellcasting" row is read: the Oni\'s Cone of Cold', () => {
    expect(labels(balanceCheck(sheetFromSrd('Oni', '2014'), { edition: '2014' }))).toContain('Cone of Cold');
  });
  test('every SRD spell that deals damage has a figure or a reason it has none', () => {
    const reasons = new Set(Object.entries(SPELLS._meta.unpriced).filter(([k]) => k !== '_note').flatMap(([, v]) => v).map((n) => n.replace(/ \(\d{4}\)$/, '')));
    for (const ed of ['2014', '2024']) {
      const unpriced = SRD_SPELLS.spells.filter((s) => s.levels[ed] != null && spellFacts(s.name, ed, 10).damage === 'unpriced').map((s) => s.name);
      expect([ed, unpriced.filter((n) => !reasons.has(n))]).toEqual([ed, []]);
    }
  });
});

describe('D: a counted row says it is counted', () => {
  test('the 2014 Adult Brass Dragon\'s Fire Breath, priced through "Breath Weapons", is tagged as counted', () => {
    const b = balanceCheck(sheetFromSrd('Adult Brass Dragon', '2014'), { edition: '2014' });
    expect(tagKinds(b, 'Fire Breath')).toEqual(['ability']);
  });
});

describe('M and O: what the check does not weigh', () => {
  test('the wizard: Defense names its resistance line and its reactions, from fields', () => {
    const b = checkOf(paste('overly-prepared-wizard.md'));
    expect(b.defenseLeftOut).toEqual({ resistances: 'Fire (Fire Shield)', immunities: null, reactions: ["Absorb Energy (6/Day) - Elminster's Effulgent Spheres", 'Protective Magic (3/Day)'] });
    expect(defenseLeavesOutText(b.defenseLeftOut)).toBe("Defense compares hit points and armor class only: this sheet's resistances (Fire (Fire Shield)) and reactions (Absorb Energy (6/Day) - Elminster's Effulgent Spheres, Protective Magic (3/Day)) are not weighed.");
  });
  test('defense notes change no number: hit points, armor class and their verdicts are those of the same sheet without them', () => {
    const r = paste('overly-prepared-wizard.md'); const bare = JSON.parse(JSON.stringify(r.model));
    delete bare.resistances; bare.sections.Reactions = [];
    const a = checkOf(r); const c = checkOf({ ...r, model: bare });
    expect(['hp', 'ac'].map((k) => [stat(a, k).value, stat(a, k).verdict])).toEqual(['hp', 'ac'].map((k) => [stat(c, k).value, stat(c, k).verdict]));
    expect(a.badges.defense).toEqual(c.badges.defense);
  });
});

// ---------------------------------------------------------------- the upcast order (27 December)
describe('upcast A: a "(level N version)" note is priced at that level', () => {
  test('the 2024 Mage\'s "Fireball (level 4 version)" is Fireball at level 4: 31.5, two targets', () => {
    const b = balanceCheck(sheetFromSrd('Mage', '2024'), { edition: '2024' });
    expect(labels(b)).toContain('Fireball at level 4');
    expect(b.damageWorking.rounds.find((r) => r.label === 'Fireball at level 4').value).toBe(63);
  });
  test('the 2024 Archmage\'s notes: Cone of Cold at level 9 (54) and Lightning Bolt at level 7 (42)', () => {
    const row = Object.values(sheetFromSrd('Archmage', '2024').sections).flat().find((e) => /^Spellcasting/.test(e.name));
    const uses = spellUses(row.text, '2024', 18).uses.map((u) => [u.name, u.avg, u.at]);
    expect(uses).toEqual(expect.arrayContaining([['Cone of Cold', 54, 9], ['Lightning Bolt', 42, 7]]));
  });
  test('the wizard fixture\'s "Fireball (level 4 version)" reads as cast at level 4', () => {
    expect(labels(checkOf(paste('overly-prepared-wizard.md')))).toContain('Fireball at level 4');
  });
  test('a level at or below the spell\'s own, and a spell whose text does not scale, gain nothing', () => {
    expect(spellDamage('Fireball', '2014', 10, 2).avg).toBe(28);
    expect(spellDamage('Prismatic Spray', '2014', 10, 9)).toEqual({ name: 'Prismatic Spray', avg: 35, area: true, level: 7 });
  });
  test('the spell form\'s chip agrees with the check: the note kept with the name, the spell priced at it', () => {
    const s = sheetFromSrd('Mage', '2024');
    expect(spellNote(s, 'Fireball (level 4 version)')).toMatchObject({ text: '31, an area', counted: true, name: 'Fireball (level 4 version)' });
    expect(spellNote(s, 'Fireball')).toMatchObject({ text: '28, an area', name: 'Fireball' });
  });
});

describe('upcast B: a spell slot spent on a lower spell casts it at the slot\'s level', () => {
  test('a 2014 caster whose best spell is Fireball spends its 5th-level slot on Fireball at level 5 (35, two targets)', () => {
    const cast = { name: 'Spellcasting', description: 'The mage is a 9th-level spellcaster. It has the following wizard spells prepared:\n3rd level (2 slots): fireball\n5th level (1 slot): hold monster' };
    const sheet = { name: 'T', type_and_alignment: 'Medium humanoid, any', armor_class: '12', hit_points: '40 (9d8)', speed: '30 ft.', attributes: 'STR 9, DEX 14, CON 11, INT 17, WIS 12, CHA 11', challenge_rating: '6 (2,300 XP)', abilities: [cast], actions: [{ name: 'Dagger', description: '*Melee Weapon Attack:* +5 to hit, reach 5 ft., one target. *Hit:* 4 (1d4 + 2) piercing damage.' }] };
    const b = balanceCheck(sheet, { edition: '2014' });
    expect(b.damageWorking.rounds.map((r) => [r.label, r.value])).toEqual([['Fireball at level 5', 70], ['Fireball', 56], ['Fireball', 56]]);
  });
});

describe('audit F1: the left-out line names damage only', () => {
  test('shorthand damage is still named: a damage type with no "damage" after it; healing beside it is not', () => {
    const b = balanceCheck(sheet24({ Actions: [fist], Traits: [
      { name: 'Scorching Aura', text: 'A creature that starts its turn here takes 22 (5d8) fire and must make DC 16 Con save or drop what it holds.' },
      { name: 'Mending', text: 'It regains 11 (2d8 + 2) hit points at the start of its turn.' },
    ] }), { edition: '2024' });
    expect(dprOf(b).leftOut.rows).toEqual(['Scorching Aura']);
  });
  test('the 2014 Unicorn names its Charge, not its Healing Touch, which heals', () => {
    const d = dprOf(balanceCheck(sheetFromSrd('Unicorn', '2014'), { edition: '2014' }));
    expect(d.leftOut.rows).toEqual(['Charge']);
  });
});

// ---------------------------------------------------------------- the D&D Beyond homebrew order (27 December)
describe('ddb 1: "as many attacks as it has heads" counts the heads the sheet states', () => {
  test.each(['2024', '2014'])('the published Hydra (%s): five Bites, 50 a round', (ed) => {
    expect(dprOf(balanceCheck(sheetFromSrd('Hydra', ed), { edition: ed })).value).toBe(50);
  });
  const claw = { name: 'Claw', text: '*Melee Attack Roll:* +7, reach 5 ft. *Hit:* 11 (2d6 + 4) Slashing damage.' };
  const multi = { name: 'Multiattack', text: 'The beast makes as many Claw attacks as it has heads.' };
  test('three stated heads: three Claws; no stated count: one, as before', () => {
    const heads = { name: 'Many Heads', text: 'The beast has three heads. While it has more than one head, it has Advantage on saving throws.' };
    expect(dprOf(balanceCheck(sheet24({ Traits: [heads], Actions: [multi, claw] }), { edition: '2024' })).value).toBe(33);
    expect(dprOf(balanceCheck(sheet24({ Actions: [multi, claw] }), { edition: '2024' })).value).toBe(11);
  });
});

describe('ddb 2: a formatted copy\'s names are normalised as the text is', () => {
  test('"Sonic Blast (Recharge 5–6)" with an en dash is read, gated, and not listed as unread', () => {
    const text = ['Sonic Wyrm', 'Large Monstrosity, Unaligned', 'Armor Class 15', 'Hit Points 90 (12d10 + 24)', 'Speed 30 ft.',
      'STR 18 (+4) DEX 12 (+1) CON 14 (+2) INT 3 (-4) WIS 12 (+1) CHA 6 (-2)', 'Challenge 6 (2,300 XP)', 'Actions',
      'Bite. Melee Weapon Attack: +7 to hit, reach 5 ft., one target. Hit: 13 (2d8 + 4) piercing damage.',
      'Sonic Blast (Recharge 5–6). Each creature within 30 feet must make a DC 14 Constitution saving throw, taking 27 (6d8) thunder damage on a failed save, or half as much on a successful one.'].join('\n');
    const r = parseStatblockText(text, { names: ['Bite', 'Sonic Blast (Recharge 5–6)'] });
    expect(r.unread).toEqual([]);
    expect(r.model.actions.map((e) => e.name)).toEqual(['Bite', 'Sonic Blast (Recharge 5-6)']);
    expect(gateFromName(r.model.actions[1])).toBe('Recharge 5-6');
  });
});

describe('ddb 3: a monster that writes its own name with a capital', () => {
  const legacy = (legendary, multiattack = null) => ({ name: 'Drachimera', type_and_alignment: 'Huge monstrosity, unaligned', armor_class: '17', hit_points: '200 (16d12 + 96)', speed: '30 ft.',
    attributes: 'STR 20, DEX 12, CON 22, INT 3, WIS 14, CHA 10', challenge_rating: '13 (10,000 XP)', abilities: [],
    actions: [...(multiattack ? [{ name: 'Multiattack', description: multiattack }] : []), { name: 'Bite', description: 'Melee Weapon Attack: +8 to hit, reach 10 ft., one target. Hit: 10 (1d10 + 5) piercing damage.' }],
    legendary_actions: legendary ? [{ name: 'Bite Attack', description: legendary }] : [] });
  test('"The Drachimera makes a Bite attack." as a legendary action is one Bite, used three times a round', () => {
    expect(dprOf(balanceCheck(legacy('The Drachimera makes a Bite attack.'), { edition: '2014' })).value).toBe(40);
  });
  test('"The Drachimera makes five Bite attacks." is read into fields', () => {
    const m = ensureRowIds(fromLegacyModel(legacy(null, 'The Drachimera makes five Bite attacks.')));
    expect(readRow(m.sections.Actions[0], 'Actions', rowContext(m, { edition: '2014' }))?.fields).toMatchObject({ kind: 'multiattack', lines: [{ count: 5 }] });
  });
});

// ---------------------------------------------------------------- the small-faults order (27 December)
describe('faults 1: 2014 Contagion deals no damage', () => {
  const caster = (spells) => ({ name: 'Plague Priest', type_and_alignment: 'Medium humanoid, any', armor_class: '13', hit_points: '60 (11d8 + 11)', speed: '30 ft.',
    attributes: 'STR 10, DEX 12, CON 12, INT 10, WIS 17, CHA 12', challenge_rating: '6 (2,300 XP)',
    abilities: [{ name: 'Spellcasting', description: `The priest is a 9th-level spellcaster. It has the following cleric spells prepared:\n${spells}` }],
    actions: [{ name: 'Mace', description: 'Melee Weapon Attack: +3 to hit, reach 5 ft., one target. Hit: 3 (1d6) bludgeoning damage.' }] });
  test('a 2014 caster whose only damage spell is Contagion: no spell round, and nothing named as left out', () => {
    const d = dprOf(balanceCheck(caster('5th level (1 slot): contagion'), { edition: '2014' }));
    expect(d.value).toBe(3);
    expect(d.leftOut ?? null).toBeNull();
  });
  test('on a 2024 sheet Contagion is priced (11d8 Necrotic, 49.5)', () => {
    expect(spellDamage('Contagion', '2024', 9)).toMatchObject({ avg: 49.5 });
    expect(spellDamage('Contagion', '2014', 9)).toBeNull();
  });
});

describe('faults 2: "Recharge 4–6" with an en dash is two uses', () => {
  test('a row named "(Recharge 4–6)" that beats the attacks is in two of the three rounds', () => {
    const blast = { name: 'Blast (Recharge 4–6)', text: '*Dexterity Saving Throw:* DC 14, each creature in a 15-foot Cone. *Failure:* 28 (8d6) Fire damage. *Success:* Half damage.' };
    const b = balanceCheck(sheet24({ Actions: [fist, blast] }, 5), { edition: '2024' });
    expect(gateFromName(blast)).toBe('Recharge 4-6');
    expect(labels(b)).toEqual(['Blast', 'Blast', 'Fist']);
  });
});

describe('faults 3: a legendary action\'s dice count only when they are damage', () => {
  const legendary = (text) => sheet24({ Actions: [fist], 'Legendary Actions': [{ name: 'Mend', text }] });
  test('"regains 11 (2d8 + 2) Hit Points" adds nothing; "takes 11 (2d8 + 2) Fire damage" still adds three uses', () => {
    expect(dprOf(balanceCheck(legendary('The beast regains 11 (2d8 + 2) Hit Points.'), { edition: '2024' })).value).toBe(11);
    expect(dprOf(balanceCheck(legendary('One creature within 10 feet takes 11 (2d8 + 2) Fire damage.'), { edition: '2024' })).value).toBe(11 + 33);
  });
});
