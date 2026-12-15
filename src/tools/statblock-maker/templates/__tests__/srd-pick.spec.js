/**
 * PICK A PUBLISHED MONSTER (plans/HANDOFF-maker-published-monster-order-2026-12-15.md): the search, the two filters, and
 * every monster of both editions opened as a sheet. Names, types and CRs come from our SRD data; no sentence we wrote is
 * asserted.
 */
import SRD24 from '@/data/srd52-monsters.json';
import SRD14 from '@/data/srd-monsters.json';
import { searchSrd, srdRows, srdCrs, srdTypeCounts, sheetFromSrd, editDistance } from '../srd-pick.mjs';
import { balanceCheck } from '@/tools/statblock-generator/format-2024/balance-check.mjs';
import { openEdit, finishEdit } from '@/tools/statblock-generator/format-2024/sheet-edit.mjs';
import { convertToImprovedInitiative } from '@/util/convertToImprovedInitiative.mjs';
import { convertToFoundryVTT } from '@/util/convertToFoundryVTT.mjs';
import { statblockToMarkdown } from '@/util/convertToMarkdown.mjs';
import { renderStatblock2024Homebrewery } from '@/tools/statblock-generator/format-2024/render.mjs';

const names = (rows) => rows.map((r) => r.name);
let quiet;
beforeAll(() => { quiet = [jest.spyOn(console, 'log').mockImplementation(() => {}), jest.spyOn(console, 'warn').mockImplementation(() => {})]; });
afterAll(() => quiet.forEach((s) => s.mockRestore()));

describe('the search', () => {
  test('a name finds its monster first', () => {
    expect(names(searchSrd('2024', { query: 'owlbear' }))[0]).toBe('Owlbear');
    expect(names(searchSrd('2024', { query: 'ancient red dragon' }))).toEqual(['Ancient Red Dragon']);
  });
  test.each([
    ['one letter wrong', 'basalisk', 'Basilisk'],
    ['two letters swapped', 'owlbaer', 'Owlbear'],
    ['a letter missing', 'gargyle', 'Gargoyle'],
    ['two letters wrong on a long word', 'manticare', 'Manticore'],
  ])('a near miss on a name: %s ("%s")', (_, typed, want) => {
    expect(names(searchSrd('2024', { query: typed }))).toContain(want);
  });
  test('a short word must match exactly: no near miss under four letters', () => {
    expect(names(searchSrd('2024', { query: 'rat' }))).toContain('Rat');
    expect(names(searchSrd('2024', { query: 'rab' }))).not.toContain('Rat');
  });
  test('words match the type, the size and the CR, all together', () => {
    const huge = searchSrd('2024', { query: 'huge dragon' });
    expect(huge.length).toBeGreaterThan(0);
    for (const r of huge) expect([r.name, r.size, r.type]).toEqual([r.name, 'Huge', 'Dragon']);
    const u5 = searchSrd('2024', { query: 'undead 5' });
    expect(u5.length).toBeGreaterThan(0);
    for (const r of u5) expect([r.name, r.type, r.crText]).toEqual([r.name, 'Undead', '5']);
    expect(searchSrd('2024', { query: '1/2' }).every((r) => r.crText === '1/2')).toBe(true);
  });
  test('a word that matches nothing lists nothing', () => {
    expect(searchSrd('2024', { query: 'zzqx' })).toEqual([]);
    expect(searchSrd('2024', { query: 'owlbear 20' })).toEqual([]);
  });
  test('the list is by CR, then name; with a query, the exact name and names starting with it come first', () => {
    const all = srdRows('2024');
    for (let i = 1; i < all.length; i += 1) expect(all[i - 1].cr < all[i].cr || (all[i - 1].cr === all[i].cr && all[i - 1].name.localeCompare(all[i].name) <= 0)).toBe(true);
    const wolf = names(searchSrd('2024', { query: 'wolf' }));
    expect(wolf[0]).toBe('Wolf');
    expect(wolf.indexOf('Werewolf')).toBeGreaterThan(wolf.indexOf('Wolf'));
  });
  test('edit distance counts a swap of two neighbours as one', () => {
    expect([editDistance('owlbear', 'owlbaer'), editDistance('kitten', 'sitting'), editDistance('a', 'a')]).toEqual([1, 3, 0]);
  });
});

describe('the filters', () => {
  test.each(['2024', '2014'])('%s: every monster is listed, typed, and counted once by type; the CRs are the data\'s', (ed) => {
    const all = srdRows(ed);
    expect(all.length).toBe(ed === '2024' ? SRD24.length : SRD14.length);
    expect(all.filter((r) => !r.type)).toEqual([]);
    expect(srdTypeCounts(ed).reduce((n, t) => n + t.count, 0)).toBe(all.length);
    for (const { type, count } of srdTypeCounts(ed)) expect([type, searchSrd(ed, { type }).length]).toEqual([type, count]);
    const crs = srdCrs(ed);
    expect(new Set(crs)).toEqual(new Set(all.map((r) => r.crText)));
    for (const cr of crs) expect(searchSrd(ed, { cr }).every((r) => r.crText === cr)).toBe(true);
  });
  test('a filter and a query together', () => {
    const out = searchSrd('2024', { query: 'dragon', cr: '17', type: 'Dragon' });
    expect(out.length).toBeGreaterThan(0);
    for (const r of out) expect([r.crText, r.type]).toEqual(['17', 'Dragon']);
  });
});

describe('every monster of both editions, opened', () => {
  test.each(['2024', '2014'])('%s: a sheet with its rows, read by the check with no arithmetic finding, no bookkeeping, no generation record, and all exports run', (ed) => {
    for (const { name } of srdRows(ed)) {
      const s = sheetFromSrd(name, ed);
      expect([name, s.name, s.origin]).toEqual([name, name, { kind: 'srd', edition: ed, name }]);
      expect([name, 'source_file' in s, 'flags' in s, 'derived' in s, 'generation' in s]).toEqual([name, false, false, false, false]);
      const rows = s.sections ? Object.values(s.sections).flat() : [...s.abilities, ...s.actions, ...(s.legendary_actions ?? [])];
      expect([name, rows.length > 0, rows.every((r) => /^r\d+$/.test(r.id))]).toEqual([name, true, true]);
      expect([name, ed === '2024' ? /^\S+ \(XP [\d,]+; PB \+\d\)$/.test(s.challenge_rating) : !!s.challenge_rating]).toEqual([name, true]);
      expect([name, balanceCheck(s, { edition: ed }).arithmetic]).toEqual([name, []]);
      expect(() => convertToImprovedInitiative(JSON.parse(JSON.stringify(s)))).not.toThrow();
      expect(() => convertToFoundryVTT(JSON.parse(JSON.stringify(s)))).not.toThrow();
      expect(() => (ed === '2024' ? renderStatblock2024Homebrewery(s) : statblockToMarkdown(s, 'one'))).not.toThrow();
    }
  });
  test.each(['2024', '2014'])('%s: entering the editor and saving with no change keeps the same sheet, for every monster', (ed) => {
    const differ = srdRows(ed).map((r) => sheetFromSrd(r.name, ed)).filter((s) => JSON.stringify(finishEdit(openEdit(JSON.parse(JSON.stringify(s))))) !== JSON.stringify(s)).map((s) => s.name);
    expect(differ).toEqual([]);
  });
  test('the copy is a copy: changing it leaves the data as it is', () => {
    const s = sheetFromSrd('Owlbear', '2024');
    s.sections.Actions[0].text = 'changed';
    expect(SRD24.find((m) => m.name === 'Owlbear').sections.Actions[0].text).not.toBe('changed');
    const t = sheetFromSrd('Owlbear', '2014');
    t.actions[0].description = 'changed';
    expect(SRD14.find((m) => m.name === 'Owlbear').actions[0].description).not.toBe('changed');
  });
});
