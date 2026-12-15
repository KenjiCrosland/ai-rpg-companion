/**
 * THE LIST LINES AS CHIPS (scripts/smoke-evidence/HANDOFF-detail-chips-report-2026-12-06.md): resistances, immunities,
 * vulnerabilities and condition immunities read into items and written back as print writes them. Storage only.
 */
import fs from 'node:fs';
import path from 'node:path';
import { readList, writeList, isChipLine, listItems, addListItem, removeListItem, LIST_FIELDS, listSuggestions } from '../sheet-edit.mjs';

const ROOT = path.resolve(__dirname, '../../../../..');
const REC = path.join(ROOT, 'src/tools/statblock-generator/reskin/__tests__/fixtures/recordings');
const srd = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/srd52-monsters.json'), 'utf8'));
const SHEETS = (Array.isArray(srd) ? srd : Object.values(srd)).filter((m) => m.sections);
for (const d of ['gm40-2026-11-25', 'baseline-2026-11-25']) for (const f of fs.readdirSync(path.join(REC, d))) {
  const s = JSON.parse(fs.readFileSync(path.join(REC, d, f), 'utf8')).sheet;
  if (!s) continue;
  SHEETS.push(s);
  if (s.other_edition) SHEETS.push(s.other_edition);
}
for (const v of Object.values(JSON.parse(fs.readFileSync(path.join(ROOT, 'tests/fixtures/statblock-recorded-sheets.json'), 'utf8')))) SHEETS.push(v.sheet);
const LINES = SHEETS.flatMap((s) => Object.keys(LIST_FIELDS[s.sections ? '2024' : '2014']).map((k) => s[k]).filter((v) => v && v !== 'None'));
// each saved line with its field's kind, for the chip-line rule
const FIELD_LINES = SHEETS.flatMap((s) => Object.entries(LIST_FIELDS[s.sections ? '2024' : '2014']).map(([k, kind]) => [s[k], kind]).filter(([v]) => v && v !== 'None'));

const ed24 = { edition: '2024', kind: 'both' };
const ed14 = (kind) => ({ edition: '2014', kind });

describe('1. every saved line reads and writes back to itself', () => {
  test('the count is pinned, and every one writes back to itself', () => {
    expect(LINES.length).toBe(323); // SRD 2024, both forties with their cached other editions, the pinned sheets (323: the Horned Devil's Cold resistance, 15 December)
    for (const l of LINES) expect(writeList(readList(l))).toBe(l);
  });
  test('317 of them are chip lines; the 6 that hold an item off the field\'s list stay text boxes (section 10)', () => {
    const not = FIELD_LINES.filter(([v, kind]) => !isChipLine(v, kind)).map(([v]) => v);
    expect(FIELD_LINES.length - not.length).toBe(317);
    expect(not).toHaveLength(6); // the sixth: the Rakshasa's vulnerability, print's whole qualified line since the 2024 data order (15 December)
    expect(not).toContain('Psychic; Charmed (with Mind Blank)');
  });
});

describe('2 and 3. an item goes where print puts it', () => {
  test('on "Fire, Poison; Poisoned": a damage type joins the damage types, a condition the conditions', () => {
    expect(addListItem('Fire, Poison; Poisoned', 'Cold', ed24)).toBe('Cold, Fire, Poison; Poisoned');
    expect(addListItem('Fire, Poison; Poisoned', 'Charmed', ed24)).toBe('Fire, Poison; Charmed, Poisoned');
    expect(removeListItem('Fire, Poison; Poisoned', 'Poisoned')).toBe('Fire, Poison');
  });
  test('a line of conditions only: a damage type goes in front of it, as its own group', () => {
    expect(addListItem('Frightened', 'Fire', ed24)).toBe('Fire; Frightened');
    expect(addListItem('Fire, Poison', 'Charmed', ed24)).toBe('Fire, Poison; Charmed');
    expect(addListItem('', 'Poisoned', ed24)).toBe('Poisoned');
  });
});

describe('4. spelling and case', () => {
  test('a 2024 line stores the list\'s capitals; a 2014 line lower case; "fire" typed on a 2024 sheet is "Fire"', () => {
    expect(addListItem('Cold', 'fire', { edition: '2024', kind: 'damage' })).toBe('Cold, Fire');
    expect(addListItem('cold', 'Fire', ed14('damage'))).toBe('cold, fire');
    expect(addListItem('charmed', 'POISONED', ed14('conditions'))).toBe('charmed, poisoned');
  });
  test('suggestions come in the edition\'s case', () => {
    expect(listSuggestions('2024', 'damage')).toContain('Fire');
    expect(listSuggestions('2014', 'conditions')).toContain('frightened');
    expect(listSuggestions('2024', 'both')).toEqual(expect.arrayContaining(['Fire', 'Poisoned']));
  });
});

describe('5. items off the lists, duplicates, and undo', () => {
  test('an item on neither list goes at the end, as typed', () => {
    expect(addListItem('Fire; Poisoned', 'Charmed (with Mind Blank)', ed24)).toBe('Fire; Poisoned, Charmed (with Mind Blank)');
    expect(addListItem('cold', 'Damage from silvered weapons', ed14('damage'))).toBe('cold, Damage from silvered weapons');
    // a condition typed on a field that suggests only damage types is free text there
    expect(addListItem('Cold', 'Poisoned', { edition: '2024', kind: 'damage' })).toBe('Cold, Poisoned');
  });
  test('an item already on the line, whatever its case, is not added again', () => {
    expect(addListItem('Fire, Poison; Poisoned', 'poison', ed24)).toBe('Fire, Poison; Poisoned');
  });
  test('add then remove gives every saved line back', () => {
    let tried = 0;
    for (const l of LINES) for (const item of ['Thunder', 'Stunned', 'Something odd']) {
      if (listItems(l).some((x) => x.toLowerCase() === item.toLowerCase())) continue; // already there: adding is a no-op
      tried += 1;
      expect(removeListItem(addListItem(l, item, ed24), item)).toBe(l);
    }
    expect(tried).toBeGreaterThan(900);
  });
});

describe('6. a line that does not write back to itself is not a chip line', () => {
  test('odd punctuation stays a text box', () => {
    expect(isChipLine('Fire,Poison', 'damage')).toBe(false);
    expect(isChipLine('Fire, Poison;', 'damage')).toBe(false);
    expect(isChipLine('Fire, Poison', 'damage')).toBe(true);
    expect(isChipLine(undefined, 'damage')).toBe(true);
    expect(isChipLine('', 'conditions')).toBe(true);
    expect(listItems('Fire, Poison; Poisoned')).toEqual(['Fire', 'Poison', 'Poisoned']);
  });
  test('a line holding an item off the field\'s list stays a text box, though it writes back to itself (section 10)', () => {
    const print2014 = 'Lightning, Thunder; Bludgeoning, Piercing, and Slashing from Nonmagical Attacks';
    expect(writeList(readList(print2014))).toBe(print2014);
    expect(isChipLine(print2014, 'damage')).toBe(false);
    expect(isChipLine('Psychic; Charmed (with Mind Blank)', 'both')).toBe(false);
    // the item must be on THIS field's list: a condition on a damage line is off it; any case is on it
    expect(isChipLine('Cold, Poisoned', 'damage')).toBe(false);
    expect(isChipLine('cold, fire', 'damage')).toBe(true);
    expect(isChipLine('Fire, Poison; Poisoned', 'both')).toBe(true);
  });
});
