/**
 * THE TWO SRD MONSTER FILES, CHECKED AGAINST PRINT (the 2014 and 2024 data orders, 15 December 2026;
 * plans/HANDOFF-srd2014-data-order-2026-12-15.md, plans/HANDOFF-srd2024-data-order-2026-12-15.md).
 * Both files were compared field by field with the official SRD PDFs (scripts/srd-check/) and corrected as text. These
 * are the closed facts that can be held without the PDF in the repo: shape, arithmetic, and the corrections by field.
 */
import SRD14 from '@/data/srd-monsters.json';
import SRD24 from '@/data/srd52-monsters.json';
import { sizesOf } from '@/tools/statblock-generator/reskin/templates.mjs';

const avg = (formula) => {
  const m = /^(\d+)d(\d+)(?:\s*([+-])\s*(\d+))?$/.exec(String(formula).trim());
  return m ? Math.floor((Number(m[1]) * (Number(m[2]) + 1)) / 2) + (m[3] === '-' ? -1 : 1) * Number(m[4] ?? 0) : null;
};
const m14 = (name) => SRD14.find((m) => m.name === name);
const m24 = (name) => SRD24.find((m) => m.name === name);
const rows24 = (m) => Object.values(m.sections ?? {}).flat();

describe('SRD 5.1 (src/data/srd-monsters.json)', () => {
  test('317 monsters, none of the ten Monster Manual monsters that are not SRD 5.1', () => {
    expect(SRD14).toHaveLength(317);
    for (const n of ['Allosaurus', 'Ankylosaurus', 'Banshee', 'Cyclops', 'Flameskull', 'Nothic', 'Pteranodon', 'Spectator', 'Twig Blight', 'Yeti']) expect(m14(n)).toBeUndefined();
  });
  test('every monster carries the fields the app reads, and its hit points are its dice', () => {
    const need = ['name', 'type_and_alignment', 'armor_class', 'hit_points', 'speed', 'str', 'dex', 'con', 'int', 'wis', 'cha', 'attributes', 'saving_throws', 'skills', 'damage_vulnerabilities', 'damage_resistances', 'damage_immunities', 'condition_immunities', 'senses', 'languages', 'challenge_rating', 'abilities', 'actions', 'legendary_actions'];
    for (const m of SRD14) {
      expect([m.name, need.filter((k) => !(k in m))]).toEqual([m.name, []]);
      const hp = /^(\d+)\s*\(([^)]+)\)/.exec(m.hit_points);
      expect([m.name, hp && avg(hp[2])]).toEqual([m.name, hp && Number(hp[1])]);
    }
  });
  test('the twelve monsters print gives reactions have them, by name, and no one else does', () => {
    const want = { 'Bandit Captain': ['Parry'], Gladiator: ['Parry'], Knight: ['Parry'], Noble: ['Parry'], Marilith: ['Parry'], Erinyes: ['Parry'], 'Black Pudding': ['Split'], 'Ochre Jelly': ['Split'], 'Chain Devil': ['Unnerving Mask'], 'Shield Guardian': ['Shield'], Shrieker: ['Shriek'], 'Stone Giant': ['Rock Catching'] };
    expect(Object.fromEntries(SRD14.filter((m) => m.reactions?.length).map((m) => [m.name, m.reactions.map((r) => r.name)]))).toEqual(want);
  });
  test('the rows the file had lost are back, and no row carries markup left over from a web page', () => {
    expect(m14('Gold Dragon Wyrmling').actions.map((r) => r.name)).toEqual(['Bite', 'Breath Weapons (Recharge 5–6)', 'Fire Breath', 'Weakening Breath']);
    expect(m14('Pit Fiend').abilities.map((r) => r.name)).toEqual(['Fear Aura', 'Magic Resistance', 'Magic Weapons', 'Innate Spellcasting']);
    expect(m14('Pseudodragon').abilities.map((r) => r.name)).toContain('Keen Senses');
    expect(m14('Lamia').actions.map((r) => r.name)).toContain('Dagger');
    expect(m14('Stone Giant').actions.map((r) => r.name)).toContain('Greatclub');
    expect(m14('Horned Devil').hit_points).toBe('178 (17d10 + 85)');
    const all = SRD14.flatMap((m) => [...m.abilities, ...m.actions, ...(m.reactions ?? []), ...m.legendary_actions].map((r) => [m.name, r]));
    expect(all.filter(([, r]) => /<\/?[a-z]+>|\*\*\*|\*Melee or \*Ranged/.test(r.description) || /\.$/.test(r.name)).map(([n, r]) => `${n}/${r.name}`)).toEqual([]);
  });
});

describe('SRD 5.2.1 (src/data/srd52-monsters.json)', () => {
  test('330 monsters, the Octopus among them; every one\'s hit points are its dice', () => {
    expect(SRD24).toHaveLength(330);
    expect(m24('Octopus')).toMatchObject({ size: 'Small', cr_str: '0', xp: 10, hp: 3, hp_formula: '1d6' });
    for (const m of SRD24) expect([m.name, avg(m.hp_formula)]).toEqual([m.name, m.hp]);
  });
  test('sizes are print\'s: 25 Tiny, 36 "Medium or Small"', () => {
    expect(SRD24.filter((m) => m.size === 'Tiny')).toHaveLength(25);
    expect(SRD24.filter((m) => m.size === 'Medium or Small')).toHaveLength(36);
    expect(new Set(SRD24.map((m) => m.size))).toEqual(new Set(['Tiny', 'Small', 'Medium', 'Medium or Small', 'Large', 'Huge', 'Gargantuan']));
  });
  test('every size line reads to print\'s sizes, the first being the one the engine takes when it must choose', () => {
    for (const m of SRD24) expect([m.name, sizesOf(m.size).length > 0]).toEqual([m.name, true]);
    expect(sizesOf('Medium or Small')).toEqual(['Medium', 'Small']);
    expect(sizesOf('Tiny')).toEqual(['Tiny']);
  });
  test('a CR 0 monster is worth 10 experience, except the two print gives 0', () => {
    const zero = SRD24.filter((m) => m.cr_str === '0');
    expect(zero.filter((m) => m.xp !== 10).map((m) => [m.name, m.xp]).sort()).toEqual([['Seahorse', 0], ['Shrieker Fungus', 0]]);
  });
  test('the single values the PDF settled', () => {
    expect(m24('Clay Golem').speed).toBe('30 ft.');
    expect(m24('Djinni').alignment).toBe('Neutral');
    expect(m24('Horned Devil').resistances).toBe('Cold');
    expect(m24('Rakshasa').vulnerabilities).toMatch(/^Piercing damage from weapons wielded by creatures under the effect of a Bless spell$/);
    expect(m24('Mastiff').saves.WIS).toBe(3);
    expect(m24('Swarm of Rats').saves.DEX).toBe(2);
    expect(m24('Panther').skills).toBe('Perception +4, Stealth +7');
    expect(rows24(m24('Awakened Tree')).find((r) => r.name === 'Slam').text).toContain('14 (3d6 + 4)');
    expect(rows24(m24('Axe Beak')).find((r) => r.name === 'Beak').text).toContain('6 (1d8 + 2)');
    for (const [n, sub] of [['Archmage', 'Wizard'], ['Mage', 'Wizard'], ['Druid', 'Druid'], ['Priest', 'Cleric'], ['Priest Acolyte', 'Cleric'], ['Mummy Lord', 'Cleric'], ['Werewolf', 'Lycanthrope']]) expect([n, m24(n).subtype]).toEqual([n, sub]);
  });
  test('24 monsters have reactions; the three hags have Coven Magic; no row says "DM"', () => {
    expect(SRD24.filter((m) => m.sections.Reactions?.length)).toHaveLength(24);
    for (const n of ['Green Hag', 'Night Hag', 'Sea Hag']) expect([n, m24(n).sections.Traits.map((r) => r.name)]).toEqual([n, expect.arrayContaining(['Coven Magic'])]);
    expect(SRD24.flatMap((m) => rows24(m).filter((r) => /\bDM\b/.test(r.text)).map((r) => `${m.name}/${r.name}`))).toEqual([]);
  });
});
