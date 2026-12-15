/**
 * @jest-environment jsdom
 */
/**
 * THE SHARED LIBRARY (the maker plan, M1; plans/PLAN-statblock-maker-2026-12-11.md): the library logic moved out of the
 * generator page, unchanged in what it does. Storage and state only.
 */
import { useStatblockLibrary, getFirstNumber } from '../useStatblockLibrary.js';

const count = { count: 3, firstAt: 1765400000000 };
const stored = () => JSON.parse(localStorage.getItem('monsters'));
const seed = (lib) => localStorage.setItem('monsters', JSON.stringify(lib));
const goblin = { name: 'Goblin', challenge_rating: '1/4 (50 XP)' };
const ogre = { name: 'Ogre', challenge_rating: '2 (450 XP)' };
const owlbear = { name: 'Owlbear', challenge_rating: '3 (700 XP)' };

beforeEach(() => localStorage.clear());

describe('load', () => {
  test('reads the library; the daily count is never a folder; Uncategorized is always there', () => {
    seed({ Raiders: [ogre], _q: count });
    const lib = useStatblockLibrary(); lib.load();
    expect(lib.folderNames.value).toEqual(['Raiders', 'Uncategorized']);
    expect(Object.keys(lib.filteredMonsters.value)).toEqual(['Raiders', 'Uncategorized']);
  });
  test('a 2024 block saved without a CR line gets one, in memory', () => {
    seed({ Uncategorized: [{ name: 'Heron', cr_str: '4', xp: 1100, pb: 2 }] });
    const lib = useStatblockLibrary(); lib.load();
    expect(lib.monsters.value.Uncategorized[0].challenge_rating).toBe('4 (XP 1,100; PB +2)');
  });
  test('nothing stored, or something that is not a library: an empty Uncategorized', () => {
    const lib = useStatblockLibrary(); lib.load();
    expect(lib.monsters.value).toEqual({ Uncategorized: [] });
    localStorage.setItem('monsters', '{not json'); lib.load();
    expect(lib.monsters.value).toEqual({ Uncategorized: [] });
  });
});

describe('the 2024 CR line on load (plans/HANDOFF-maker-known-bugs-order-2026-12-14.md, item 1)', () => {
  const at8 = { name: 'Moved Brute', format: '2024', sections: {}, cr: 8, cr_str: '8', xp: 3900, pb: 3, challenge_rating: '5 (XP 1,800; PB +3)' };
  const at6 = { name: 'Six', format: '2024', sections: {}, cr: 6, cr_str: '6', xp: 2300, pb: 3, challenge_rating: '6 (XP 2,300; PB +3)' };
  test('a stored 2024 sheet whose line a CR change left behind lists and sorts by its own CR', () => {
    seed({ Uncategorized: [at8, at6] });
    const lib = useStatblockLibrary(); lib.load();
    const [first, second] = lib.sortByCR('Uncategorized');
    expect([first.name, getFirstNumber(second.challenge_rating)]).toEqual(['Six', '8']);
  });
  test('a 2014 sheet\'s line is its only CR and is left as stored', () => {
    seed({ Uncategorized: [{ name: 'Old', format: '2014', challenge_rating: '3 (700 XP)' }] });
    const lib = useStatblockLibrary(); lib.load();
    expect(lib.filteredMonsters.value.Uncategorized[0].challenge_rating).toBe('3 (700 XP)');
  });
});

describe('select, sort, new', () => {
  test('selecting sets the sheet and tells the page, with fillForm', () => {
    seed({ Uncategorized: [goblin, ogre] });
    const seen = [];
    const lib = useStatblockLibrary({ onSelected: (m, o) => seen.push([m.name, o]) }); lib.load();
    lib.select('Uncategorized', 1, { fillForm: false });
    expect(lib.monster.value.name).toBe('Ogre');
    expect(seen).toEqual([['Ogre', { folder: 'Uncategorized', index: 1, fillForm: false }]]);
    lib.newSheet('Raiders');
    expect([lib.monster.value, lib.activeMonsterIndex.value, lib.activeFolder.value]).toEqual([null, null, 'Raiders']);
  });
  test('sorting by CR: fractions first, a numeric cr when the line is missing, unknowns last', () => {
    seed({ Uncategorized: [owlbear, { name: 'Mystery' }, goblin, { name: 'Engine', cr: 1 }] });
    const lib = useStatblockLibrary(); lib.load();
    expect(lib.sortByCR('Uncategorized').map((m) => m.name)).toEqual(['Goblin', 'Engine', 'Owlbear', 'Mystery']);
    expect(getFirstNumber('1/4 (50 XP)')).toBe('1/4');
  });
});

describe('writes keep the daily count', () => {
  test('an edit is stored; a rename is reported', () => {
    seed({ Uncategorized: [goblin], _q: count });
    const lib = useStatblockLibrary(); lib.load(); lib.select('Uncategorized', 0);
    expect(lib.update({ ...goblin, other_edition: { name: 'x' } })).toEqual({ renamed: null });
    expect(stored().Uncategorized[0].other_edition).toBeUndefined();
    const r = lib.update({ ...goblin, name: 'Goblin Boss' });
    expect(r.renamed).toMatchObject({ from: 'Goblin', to: 'Goblin Boss' });
    expect(stored()).toEqual({ Uncategorized: [{ ...goblin, name: 'Goblin Boss' }], _q: count });
  });
  test('a move makes the folder, drops the emptied one, re-selects the moved sheet by identity, and keeps the count', () => {
    const twin = { name: 'Goblin', challenge_rating: '1 (200 XP)', tag: 'second' };
    seed({ Uncategorized: [], Old: [goblin, twin], New: [ogre], _q: count });
    const lib = useStatblockLibrary(); lib.load(); lib.select('Old', 1);
    expect(lib.moveSelected('New')).toEqual({ name: 'Goblin', from: 'Old', to: 'New' });
    expect(lib.monster.value.tag).toBe('second'); // the moved one, not the first sheet named like it
    lib.select('Old', 0);
    lib.moveSelected('New');
    expect(stored().Old).toBeUndefined();
    expect(stored().New.map((m) => m.challenge_rating)).toEqual(['1/4 (50 XP)', '1 (200 XP)', '2 (450 XP)']);
    expect(stored()._q).toEqual(count);
  });
  test('deleting the last sheet in a folder drops the folder and returns to Uncategorized', async () => {
    seed({ Uncategorized: [], Raiders: [ogre], _q: count });
    const lib = useStatblockLibrary(); lib.load(); lib.select('Raiders', 0);
    await lib.removeSelected();
    expect(stored()).toEqual({ Uncategorized: [], _q: count });
    expect([lib.monster.value, lib.activeFolder.value]).toEqual([null, 'Uncategorized']);
  });
  test('Delete all empties the library and keeps the count', () => {
    seed({ Uncategorized: [goblin], Raiders: [ogre], _q: count });
    const lib = useStatblockLibrary(); lib.load(); lib.select('Raiders', 0);
    lib.removeAll();
    expect(stored()).toEqual({ _q: count });
    expect(lib.monster.value).toBeNull();
  });
});

describe('a sheet another tool linked to', () => {
  test('its folder first; with no folder, every folder; a name not there opens nothing', () => {
    seed({ Uncategorized: [goblin], Raiders: [ogre] });
    const lib = useStatblockLibrary(); lib.load();
    expect(lib.openLinked({ monster: 'Ogre', folder: 'Raiders' })).toBe(true);
    expect(lib.monster.value.name).toBe('Ogre');
    expect(lib.openLinked({ monster: 'Goblin' })).toBe(true);
    expect(lib.activeFolder.value).toBe('Uncategorized');
    expect(lib.openLinked({ monster: 'Ogre', folder: 'Uncategorized' })).toBe(false);
    expect(lib.openLinked({ monster: 'Lich' })).toBe(false);
  });
});
