/**
 * DAMAGE PER ROUND, THE BEST THREE ROUNDS (the owner, 2 December). Return values only.
 */
import fs from 'node:fs';
import path from 'node:path';
import SPELLS from '@/data/spell-damage.json';
import { bestThreeRounds, spellUses, spellDamage, cantripDice } from '../spell-damage.mjs';
import { sustainedOf, novasOf, allRows } from '../../reskin/damage-read.mjs';
import { PRINT_2014 } from '../../reskin/print-2014.mjs';

const SRD52 = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../../../data/srd52-monsters.json'), 'utf8'));
const print2024 = (Array.isArray(SRD52) ? SRD52 : (SRD52.monsters ?? Object.values(SRD52))).filter((m) => m.sections);

describe('the spell table', () => {
  test('the hand corrections to the API hold: both parts of a two-part spell, every ray and dart, per edition', () => {
    const t = SPELLS.spells;
    expect([t['Flame Strike']['2014'], t['Flame Strike']['2024']]).toEqual([28, 35]); // 4d6 + 4d6; 5d6 + 5d6
    expect([t['Ice Storm']['2014'], t['Ice Storm']['2024']]).toEqual([23, 25]); // 2d8 + 4d6; 2d10 + 4d6
    expect(t['Ice Knife']['2024']).toBe(12.5); // 1d10 + 2d6
    expect(t['Scorching Ray']['2024']).toBe(21); // three rays of 2d6
    expect(t['Magic Missile']['2014']).toBe(10.5); // three darts of 1d4 + 1
    expect([t['Inflict Wounds']['2014'], t['Inflict Wounds']['2024']]).toEqual([16.5, 11]);
    expect(t.Sleep).toBeUndefined(); // a hit point pool, not damage
  });
  test('a spell missing from one edition\'s SRD takes the other edition\'s figure; an unknown name is null', () => {
    expect(spellDamage('Mind Spike', '2014', 9).avg).toBe(13.5);
    expect(spellDamage('Detect Magic', '2014', 9)).toBeNull();
  });
  test('a cantrip gains a die at caster levels 5, 11 and 17', () => {
    expect([1, 4, 5, 10, 11, 17, 20].map(cantripDice)).toEqual([1, 1, 2, 2, 3, 4, 4]);
    expect(spellDamage('fire bolt', '2014', 9).avg).toBe(11);
  });
});

describe('the uses a Spellcasting row gives', () => {
  test('2014 slot lines: each level\'s slots go to its best spell, cast at its own level', () => {
    const mage = PRINT_2014.find((m) => m.name === 'Mage');
    const row = allRows(mage).find(({ e }) => /^Spellcasting/.test(e.name)).e.text;
    const u = spellUses(row, '2014', 9).uses;
    expect(u.find((x) => x.slot === 5)).toMatchObject({ name: 'Cone of Cold', uses: 1 });
    expect(u.find((x) => x.slot === 3)).toMatchObject({ name: 'Fireball', uses: 3 });
    expect(u.find((x) => x.slot === 4)).toMatchObject({ name: 'Fireball', uses: 3 }); // Ice Storm (23) is weaker than a Fireball (28)
    expect(u.find((x) => x.name === 'Fire Bolt')).toMatchObject({ uses: Infinity, avg: 11 });
  });
  test('2024 lines: "each" gives every spell its uses, a line without "each" is one pool, at will is unlimited', () => {
    const text = 'At Will: *Fire Bolt*, *Mage Hand*\n2/Day Each: *Fireball*, *Lightning Bolt*\n1/Day: *Cone of Cold*, *Shatter*';
    const u = spellUses(text, '2024', 6).uses;
    expect(u.filter((x) => x.name === 'Fireball' || x.name === 'Lightning Bolt').map((x) => x.uses)).toEqual([2, 2]);
    expect(u.filter((x) => x.uses === 1).map((x) => x.name)).toEqual(['Cone of Cold']);
    // a priced spell is never listed as not counted; since 8 December an SRD spell that deals no damage is not either
    // (Mage Hand; the spell block order, src/data/srd-spells.json), and a name the SRD does not have still is
    expect(spellUses(text, '2024', 6).unpriced).toEqual([]);
    expect(spellUses(`${text}\n3/Day Each: *Shadow Lash*`, '2024', 6).unpriced).toEqual(['Shadow Lash']);
  });
});

describe('the best three rounds', () => {
  test('the 2014 Mage: Cone of Cold, then two Fireballs, each area spell counting two targets', () => {
    const b = bestThreeRounds(PRINT_2014.find((m) => m.name === 'Mage'), '2014');
    // its 4th-level slots cast Fireball at level 4 since the upcast order (27 December): 31.5, two targets
    expect(b.rounds.map((r) => [r.label, r.value])).toEqual([['Cone of Cold', 72], ['Fireball at level 4', 63], ['Fireball at level 4', 63]]);
    expect(b.dpr).toBeCloseTo(66, 2); // (72 + 63 + 63) / 3
  });
  test('legendary damage is added to every round: a spell round and a breath round each carry it exactly', () => {
    const lich = PRINT_2014.find((m) => m.name === 'Lich');
    const leg = sustainedOf(lich).legendary.avg;
    expect(leg).toBeGreaterThan(0);
    for (const r of bestThreeRounds(lich, '2014').rounds.filter((x) => x.kind === 'spell')) {
      const [, name, at] = /^(.*?)(?: at level (\d+))?$/.exec(r.label); // "Fireball at level 9": cast at that level (the upcast order)
      const d = spellDamage(name, '2014', 18, at ? Number(at) : null);
      expect([r.label, r.value]).toEqual([r.label, d.avg * (d.area ? 2 : 1) + leg]);
    }
    const dragon = print2024.find((m) => m.name === 'Adult White Dragon');
    const breath = novasOf(dragon)[0]; const dleg = sustainedOf(dragon).legendary.avg;
    const round = bestThreeRounds(dragon, '2024').rounds.find((r) => r.kind === 'ability');
    expect(round.value).toBe(breath.avg * (breath.area ? 2 : 1) + dleg);
  });
  test('a monster with no spells, no legendary actions and at most one limited ability reads as the offense read always did', () => {
    // (a legendary monster reads higher now: its legendary damage is added to a breath round too, where the old read let
    // the breath replace it — legendary actions happen on other creatures' turns either way)
    let n = 0; const pageOnly = [];
    const legendary = (x) => (x.sections['Legendary Actions'] ?? []).length > 0;
    for (const m of print2024.filter((x) => !allRows(x).some(({ e }) => /^Spellcasting/.test(e.name ?? '')) && novasOf(x).length <= 1 && !legendary(x))) {
      n += 1;
      // the old offense read prices sentences: compared without stage 6 Part B's reading of rows into fields (11 December)
      const b = bestThreeRounds(m, '2024', { readRows: false });
      // THE PAGE'S OWN READS (the homebrew order, 27 December): a bonus action that attacks (part A) and a save in Actions
      // priced from its sentence (question 2) are added by the page's read only, as bonus-action saves are; the engine's
      // read is unchanged. Named here, so the list stays the truth.
      if ((b.sustained.bonusAttacks ?? []).length || (b.sustained.unlimited?.alone ?? []).some((a) => a.fromText)) {
        if (Math.round(b.dpr) !== Math.round(sustainedOf(m).dmg)) pageOnly.push(m.name);
        continue;
      }
      expect([m.name, Math.round(b.dpr)]).toEqual([m.name, Math.round(sustainedOf(m).dmg)]);
    }
    expect(n).toBeGreaterThan(200);
    expect(pageOnly.sort()).toEqual(['Bulette', 'Constrictor Snake', 'Gelatinous Cube', 'Giant Hyena', 'Gnoll Warrior', 'Otyugh']);
  });
});
