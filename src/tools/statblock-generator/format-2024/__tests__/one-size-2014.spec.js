/**
 * A 2014 SHEET HAS ONE SIZE (the final pass, 15 December 2026). SRD 5.1 never prints two; SRD 5.2.1 prints "Medium or
 * Small" on 36 monsters. Turned to 2014, such a sheet's line read "Medium or Small humanoid, neutral", which read back as
 * size Medium and type "Or Small Humanoid". It takes the first of the two.
 */
import SRD24 from '@/data/srd52-monsters.json';
import { toLegacyModel, fromLegacyModel } from '../generate.mjs';

const clone = (x) => JSON.parse(JSON.stringify(x));

describe('a 2024 "Medium or Small" monster in 2014 rules', () => {
  test.each(['Bandit Captain', 'Vampire Familiar', 'Werewolf', 'Mage'])('%s: one size on the line, and its own type read back', (name) => {
    const m = SRD24.find((x) => x.name === name);
    expect(m.size).toBe('Medium or Small');
    const legacy = toLegacyModel(clone(m));
    expect(legacy.type_and_alignment.startsWith('Medium ')).toBe(true);
    expect(legacy.type_and_alignment).not.toMatch(/ or Small/);
    const back = fromLegacyModel(legacy);
    expect([back.size, back.type]).toEqual(['Medium', m.type]);
  });
  test('every monster with one size keeps it', () => {
    for (const m of SRD24.filter((x) => !/ or /.test(x.size) && x.sections)) expect([m.name, toLegacyModel(clone(m)).type_and_alignment.split(' ')[0]]).toEqual([m.name, m.size]);
  });
});
