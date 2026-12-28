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
import { spellFacts } from '../spell-damage.mjs';
import { gateFromName } from '../../reskin/damage-read.mjs';
import { damageLeftOutText, defenseLeavesOutText, declaredLine } from '../../components/balance-words.mjs';
import { sheetFromSrd } from '@/tools/statblock-maker/templates/srd-pick.mjs';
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
  test('the archfey: its second Spellcasting row is read (Prismatic Spray, Moonbeam), and its legendary "makes one weapon attack" counts (N)', () => {
    const b = checkOf(paste('archfey.md'));
    expect(labels(b)).toEqual(['Prismatic Spray', 'Prismatic Spray', 'Moonbeam']);
    expect(tagKinds(b, 'Attack')).toContain('legendary');
    expect(dprOf(b)).toMatchObject({ value: 72, verdict: 'in' });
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
