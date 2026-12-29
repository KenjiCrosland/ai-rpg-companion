/**
 * A MULTIATTACK IS THE SUM OF ITS PARTS (plans/HANDOFF-multiattack-routine-read-order-2026-12-28.md). A Multiattack the
 * form's reader cannot read is priced, on the page's copy only, part by part.
 */
import { balanceCheck } from '../balance-check.mjs';
import { readRowsView } from '../spell-damage.mjs';
import { fromLegacyModel } from '../generate.mjs';
import { readRow, rowContext, ensureRowIds } from '../row-fields.mjs';
import { routineLinesForPricing } from '../routine-read.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { parseStatblockText } from '@/tools/statblock-converter/statblock-text-parser.mjs';
import { sheetFromSrd } from '@/tools/statblock-maker/templates/srd-pick.mjs';

let quiet;
beforeAll(() => { quiet = [jest.spyOn(console, 'log').mockImplementation(() => {}), jest.spyOn(console, 'warn').mockImplementation(() => {})]; });
afterAll(() => quiet.forEach((s) => s.mockRestore()));

const checkOf = (s, ed) => balanceCheck(JSON.parse(JSON.stringify(s)), { edition: ed });
/** the Multiattack's round as the page prices it */
const routineRound = (s, ed) => {
  const r = checkOf(s, ed).damageWorking.rounds.find((x) => x.kind === 'attacks' && /^Multiattack/.test(x.label));
  // the routine's own attacks: legendary damage rides on every round and is not part of the Multiattack
  return r ? r.rows.filter((x) => x.part !== 'legendary').reduce((a, x) => a + x.amount, 0) : null;
};
const rowsOf = (s) => (s.sections ? s.sections.Actions : s.actions);

describe('each monster: the routine its text states', () => {
  // [edition, monster, the sum its Multiattack states, read off the rows by hand: one hit is the figure before the dice and
  // any "plus" damage on a hit, never damage that needs a condition such as being swallowed]
  const CASES = [
    ['2014', 'Tarrasque', 148], //       bite 36 + 2 claws × 28 + horns 32 + tail 24
    ['2014', 'Tyrannosaurus Rex', 53], // bite 33 + tail 20
    ['2014', 'Wyvern', 46], //           bite 11 + stinger 11 + 24 poison
    ['2014', 'Purple Worm', 83], //      bite 22 + tail stinger 19 + 42 poison
    ['2014', 'Nalfeshnee', 62], //       bite 32 + 2 claws × 15
    ['2014', 'Behir', 56], //            bite 22 + constrict 17 + 17
    ['2014', 'Werewolf', 13], //         bite 6 + claws 7 (better than its spear's 5)
    ['2014', 'Centaur', 20], //          pike 9 + hooves 11, better than 2 longbow × 6
    ['2014', 'Roper', 22], //            4 tendrils (no damage) + bite 22
    ['2024', 'Tarrasque', 120], //       Bite 36 + 3 × Claw 28 (better than Tail 23)
    ['2024', 'Barbed Devil', 34], //     2 × Hurl Flame 17, better than Claws 10 + Tail 14
    ['2024', 'Medusa', 39], //           2 × Claw 10 + Snake Hair 5 + 14, better than 3 × Poison Ray 11
    // the gaps order (28 December): "only one of which can be a bite", and the SRD 5.1 file's Lamia corrected
    ['2014', 'Vampire', 25], //          bite 17 + unarmed strike 8, not two bites
    ['2014', 'Vampire Spawn', 21], //    bite 13 + claws 8
    ['2014', 'Wererat', 10], //          two shortswords × 5 (its bite, 4, is the weaker)
    ['2014', 'Wereboar', 20], //         tusks 10 + maul 10
    ['2014', 'Lamia', 19], //            claws 14 + dagger 5 (the file's Claws no longer carries the Dagger's text)
    ['2014', 'Barbed Devil', 22], //     tail 10 + 2 claws × 6, better than its later "use Hurl Flame twice" (2 × 10)
  ];
  test.each(CASES)('%s %s: %i', (ed, name, sum) => {
    expect(routineRound(sheetFromSrd(name, ed), ed)).toBe(sum);
  });
});

/** a 2024 sheet with three attacks and a Multiattack written as given */
const sheet = (multi, extra = []) => ({
  name: 'Testbeast', size: 'Large', type: 'Monstrosity', alignment: 'Unaligned', ac: 15, hp: 100, hp_formula: '13d10 + 26', speed: '40 ft.', cr: 5, cr_str: '5', xp: 1800, pb: 3,
  stats: { STR: 18, DEX: 12, CON: 14, INT: 3, WIS: 12, CHA: 6 },
  sections: { Actions: [
    { name: 'Multiattack', text: multi },
    { name: 'Bite', text: '*Melee Attack Roll:* +7, reach 5 ft. 20 (3d10 + 4) Piercing damage.' },
    { name: 'Claw', text: '*Melee Attack Roll:* +7, reach 5 ft. 8 (1d8 + 4) Slashing damage.' },
    { name: 'Tail Stinger', text: '*Melee Attack Roll:* +7, reach 10 ft. 10 (1d12 + 4) Piercing damage.' },
    ...extra,
  ] },
});

describe('a trailing or leading sentence does not block the read', () => {
  test('"While flying, …" after the routine, and "uses X if it can." before it', () => {
    const plain = routineRound(sheet('The testbeast makes one Bite attack and two Claw attacks.'), '2024');
    expect(plain).toBe(36);
    expect(routineRound(sheet('The testbeast makes one Bite attack and two Claw attacks. While flying, it can use its claws in place of one other attack.'), '2024')).toBe(36);
    expect(routineRound(sheet('The testbeast roars if it can. It then makes one Bite attack and two Claw attacks.'), '2024')).toBe(36);
  });
  test('"stinger" names the one attack whose name holds it ("Tail Stinger")', () => {
    expect(routineRound(sheet('The testbeast makes one Bite attack and one stinger attack. It can\'t make both against one target.'), '2024')).toBe(30);
  });
});

describe('an alternative in a later sentence (the gaps order, part 1)', () => {
  const BOMB = { name: 'Bomb', text: '*Ranged Attack Roll:* +6, range 20/60 ft. 21 (6d6) Fire damage.' };
  const FIRST = 'The testbeast makes three attacks: one with its bite and two with its claws.'; // 20 + 2 × 8 = 36
  test('"Alternatively, it makes two bomb attacks." is the better routine: 42', () => {
    expect(routineRound(sheet(`${FIRST} Alternatively, it makes two bomb attacks.`, [BOMB]), '2024')).toBe(42);
  });
  test('"…it can use its Bomb twice." and "…it can throw two bombs." read the same', () => {
    expect(routineRound(sheet(`${FIRST} Alternatively, it can use its Bomb twice.`, [BOMB]), '2024')).toBe(42);
    expect(routineRound(sheet(`${FIRST} Alternatively, it can throw two bombs.`, [BOMB]), '2024')).toBe(42);
  });
  test('a weaker alternative leaves the first routine: 36', () => {
    expect(routineRound(sheet(`${FIRST} Alternatively, it makes two tail stinger attacks.`), '2024')).toBe(36);
  });
  test('an alternative that names a save, or nothing on the sheet, leaves the first routine: 36', () => {
    const JET = { name: 'Scalding Jet', text: '*Dexterity Saving Throw:* DC 14, one creature within 30 feet. *Failure:* 21 (6d6) Fire damage.' };
    expect(routineRound(sheet(`${FIRST} Alternatively, it can use Scalding Jet twice.`, [JET]), '2024')).toBe(36);
    expect(routineRound(sheet(`${FIRST} Alternatively, it can sing two songs.`), '2024')).toBe(36);
  });
});

describe('"only one of which can be X" (the gaps order, part 2)', () => {
  test('two attacks, only one a bite: the bite and the best other', () => {
    expect(routineRound(sheet('The testbeast makes two attacks, only one of which can be a bite attack.'), '2024')).toBe(30); // 20 + 10
  });
  test('an X that is not an attack on the sheet leaves the read unread', () => {
    const v = readRowsView(JSON.parse(JSON.stringify(sheet('The testbeast makes two attacks, only one of which can be a gore attack.'))), '2024');
    expect(v.sections.Actions[0].fields ?? null).toBeNull();
  });
});

describe('the read fails safe: the number stays exactly as it was', () => {
  const asBefore = (multi, extra) => {
    const s = sheet(multi, extra);
    const v = readRowsView(JSON.parse(JSON.stringify(s)), '2024');
    return { fields: v.sections.Actions[0].fields ?? null, round: routineRound(s, '2024') };
  };
  test('a part naming an attack that is not on the sheet', () => {
    const r = asBefore('The testbeast makes one Bite attack and one Gore attack. It can\'t make both against one target.');
    expect(r.fields).toBeNull();
  });
  test('a 2014 total its parts do not add up to', () => {
    expect(routineLinesForPricing('The testbeast makes three attacks: one with its bite and one with its claw.', ensureRowIds(sheet('x')).sections.Actions.slice(1).map((e) => ({ e, avg: 1 })))).toBeNull();
  });
  test('a word two attacks hold ("tail" in "Tail Stinger" and "Tail Spike")', () => {
    const r = asBefore('The testbeast makes one Bite attack and one tail attack. It can\'t make both against one target.', [{ name: 'Tail Spike', text: '*Ranged Attack Roll:* +7, range 100/200 ft. 7 (1d8 + 3) Piercing damage.' }]);
    expect(r.fields).toBeNull();
  });
});

describe('the form and the saved sheet are untouched', () => {
  test.each([['2014', 'Wyvern'], ['2014', 'Tarrasque'], ['2014', 'Roper'], ['2024', 'Tarrasque'], ['2024', 'Barbed Devil']])('%s %s: the form still does not read it, and the saved row gets no lines', (ed, name) => {
    const s = sheetFromSrd(name, ed);
    const m = ensureRowIds(JSON.parse(JSON.stringify(s.sections ? s : fromLegacyModel(s))));
    const multi = m.sections.Actions.find((r) => /^Multiattack/.test(r.name));
    expect(readRow(multi, 'Actions', rowContext(m, { edition: ed }))?.fields ?? null).toBeNull();
    const before = JSON.stringify(s);
    checkOf(s, ed);
    expect(JSON.stringify(s)).toBe(before);
    expect(rowsOf(s).find((r) => /^Multiattack/.test(r.name)).fields).toBeUndefined();
  });
});

/** what a sheet's legendary actions add to every round, as the page prices them */
const legendaryOf = (s, ed) => Math.max(0, ...checkOf(s, ed).damageWorking.rounds.flatMap((r) => r.rows.filter((x) => x.part === 'legendary').map((x) => x.amount)));

describe('a legendary action that makes an attack with a choice (the legendary attacks and Roll20 order)', () => {
  // [edition, monster, what its legendary actions add a round, by hand: three uses a round, a cost-2 action once]
  const CASES = [
    ['2014', 'Tarrasque', 84], // "makes one claw attack or tail attack": 3 claws × 28 (its Chomp, cost 2, one bite 36, is less)
    ['2024', 'Tarrasque', 84], // "…and it makes one Claw or Tail attack": 3 Claws × 28
    ['2014', 'Vampire', 24], //   "makes one unarmed strike": 3 × 8, better than one bite at cost 2 (17)
    ['2024', 'Mummy Lord', 75], // "makes one Rotting Fist or Channel Negative Energy attack": 3 × Channel Negative Energy 25
    ['2014', 'Kraken', 60], //    "makes one tentacle attack or uses its Fling": 3 tentacles × 20, better than its Ink Cloud (16)
  ];
  test.each(CASES)('%s %s: %i a round', (ed, name, sum) => {
    expect(legendaryOf(sheetFromSrd(name, ed), ed)).toBe(sum);
  });
  const withLegendary = (text) => {
    const s = sheet('The testbeast makes one Bite attack and two Claw attacks.');
    s.sections['Legendary Actions'] = [{ name: 'Strike', text }];
    return s;
  };
  test('one that names no attack on the sheet, or two attacks, is left as it is priced today', () => {
    for (const text of ['The testbeast makes one gore attack.', 'The testbeast makes one bite attack and one claw attack.']) {
      const v = readRowsView(JSON.parse(JSON.stringify(withLegendary(text))), '2024');
      expect([text, v.sections['Legendary Actions'][0].fields ?? null]).toEqual([text, null]);
    }
  });
  test('"…or uses its X" where X is not an attack offers no attack: the attack before it is priced', () => {
    expect(legendaryOf(withLegendary('The testbeast makes one bite attack or uses its Roar.'), '2024')).toBe(60); // 3 bites × 20
  });
  test.each([['2014', 'Tarrasque'], ['2024', 'Tarrasque'], ['2014', 'Vampire'], ['2024', 'Mummy Lord']])('%s %s: the form still does not read its legendary attack, and the saved sheet is unchanged', (ed, name) => {
    const s = sheetFromSrd(name, ed);
    const m = ensureRowIds(JSON.parse(JSON.stringify(s.sections ? s : fromLegacyModel(s))));
    const ctx = rowContext(m, { edition: ed });
    const leg = m.sections['Legendary Actions'].filter((r) => /makes one/.test(r.text) && !/Costs/.test(r.name));
    expect(leg.length).toBeGreaterThan(0);
    for (const r of leg) expect([r.name, readRow(r, 'Legendary Actions', ctx)?.fields?.kind ?? null]).toEqual([r.name, null]);
    const before = JSON.stringify(s);
    checkOf(s, ed);
    expect(JSON.stringify(s)).toBe(before);
  });
});

describe('a name equal with its spaces removed (the Roll20 order, part 3)', () => {
  test('"one with its tai l" is the tail', () => {
    expect(routineRound(sheet('The testbeast makes three attacks: one with its bite, one with its cl aw and one with its tail stinger.'), '2024')).toBe(38);
  });
  test('when two attacks match without their spaces, neither is chosen', () => {
    const s = sheet('The testbeast makes two attacks: one with its bite and one with its tails pike.', [{ name: 'Tailspike', text: '*Melee Attack Roll:* +7, reach 5 ft. 7 (1d6 + 4) Piercing damage.' }, { name: 'Tail Spike', text: '*Melee Attack Roll:* +7, reach 5 ft. 7 (1d6 + 4) Piercing damage.' }]);
    expect(readRowsView(JSON.parse(JSON.stringify(s)), '2024').sections.Actions[0].fields ?? null).toBeNull();
  });
});

describe('Kenji\'s Roll20 paste of the Tarrasque, end to end (fixtures/roll20-tarrasque-2026-12-28.txt)', () => {
  const text = fs.readFileSync(path.resolve(__dirname, '../../../statblock-converter/__tests__/fixtures/roll20-tarrasque-2026-12-28.txt'), 'utf8');
  test('three legendary actions are read, nothing is left unplaced, and the check reads 148 and 232', () => {
    const r = parseStatblockText(text);
    expect(r.model.legendary_actions.map((x) => x.name)).toEqual(['Attack', 'Move', 'Chomp (Costs 2 Actions)']);
    expect(r.unplaced).toEqual([]);
    expect(routineRound(r.model, r.edition)).toBe(148); // "one with its tai l" read as its tail
    expect(checkOf(r.model, r.edition).stats.find((x) => x.key === 'dpr').value).toBe(232);
  });
});

describe('a sentence whose first "makes" is its alternative\'s (the legendary attacks and Roll20 order)', () => {
  // "One Bite and two Claws or it makes three Psychic Bolts." (a third-party writer's way): the words before it are read too
  const bolt = (dmg) => ({ name: 'Bolt', text: `*Ranged Attack Roll:* +7, range 60 ft. ${dmg} (3d6 + 4) Psychic damage.` });
  test('the first routine counts when it is the better: 36', () => {
    expect(routineRound(sheet('One Bite attack and two Claw attacks or it makes three Bolt attacks.', [bolt(10)]), '2024')).toBe(36); // 20 + 2 × 8
  });
  test('the alternative counts when it is the better: 42', () => {
    expect(routineRound(sheet('One Bite attack and two Claw attacks or it makes three Bolt attacks.', [bolt(14)]), '2024')).toBe(42); // 3 × 14
  });
});
