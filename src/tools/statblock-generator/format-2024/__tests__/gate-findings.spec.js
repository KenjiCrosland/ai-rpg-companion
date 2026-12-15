/**
 * WHAT THE MAKER'S RELEASE GATE FOUND (plans/HANDOFF-maker-release-gate-order-2026-12-14.md, 2.5), as unit tests on the
 * finished sheet: a pasted 2014 block's saving throws written in print's case ("Con +9") are read by the balance check,
 * flagged when wrong, and fixed by their button in the line's own case.
 * (Before 15 Dec 2026 the 2014-to-2024 conversion read only "CON +8", so "Con +8" was never checked.)
 */
import { balanceCheck } from '../balance-check.mjs';
import { openEdit, finishEdit, findingFixes, applyFindingFix, saveOf, setSaveProficient } from '../sheet-edit.mjs';
import { readSaveLine } from '../save-line-2014.mjs';
import { parseStatblockText } from '@/tools/statblock-converter/statblock-text-parser.mjs';

let quiet;
beforeAll(() => { quiet = [jest.spyOn(console, 'log').mockImplementation(() => {}), jest.spyOn(console, 'warn').mockImplementation(() => {})]; });
afterAll(() => quiet.forEach((s) => s.mockRestore()));

// invented (tests/fixtures/gate/mire-warden-2014-messy.txt): CR 5, PB +3; CON 16 (+3), WIS 12 (+1). CON +8 is none of
// the modifier (+3), it plus PB (+6) or plus twice PB (+9)
const warden = () => ({
  name: 'Mire Warden', format: '2014', type_and_alignment: 'Large construct (guardian, peat), lawful neutral',
  armor_class: '15 (natural armor)', hit_points: '85 (10d10 + 30)', speed: '30 ft.',
  attributes: 'STR 18 (+4), DEX 12 (+1), CON 16 (+3), INT 6 (-2), WIS 12 (+1), CHA 8 (-1)',
  saving_throws: 'Con +8, Wis +4', skills: 'Perception +4', senses: 'darkvision 60 ft., passive Perception 14',
  languages: "understands Common but can't speak", challenge_rating: '5 (1,800 XP)', proficiency_bonus: '+3',
  abilities: [], actions: [{ name: 'Slam', description: 'Melee Weapon Attack: +7 to hit, reach 5 ft., one target. Hit: 13 (2d8 + 4) bludgeoning damage.' }],
});
const findings = (m) => balanceCheck(JSON.parse(JSON.stringify(m)), { edition: '2014' }).arithmetic;

test('a wrong save in print\'s case is flagged, and only the wrong one', () => {
  expect(findings(warden()).filter((f) => f.rule === 'saves').map((f) => f.message.slice(0, 8))).toEqual(['CON save']);
});
test('its button sets it in the line\'s own case', () => {
  const m = warden(); const st = openEdit(m);
  const fix = findingFixes(st, findings(m)).flat().find((x) => x.id === 'save-prof-CON');
  applyFindingFix(st, fix.fix);
  expect(finishEdit(st).saving_throws).toBe('Con +6, Wis +4');
});
test('the same line in capitals reads the same', () => {
  expect(findings({ ...warden(), saving_throws: 'CON +8, WIS +4' }).filter((f) => f.rule === 'saves').map((f) => f.message.slice(0, 8))).toEqual(['CON save']);
});

describe('one reader of a 2014 saves line (the gate follow-ups order, item 1)', () => {
  const spelled = () => ({ ...warden(), saving_throws: 'Constitution +6, Wisdom +4' });
  test('spelled out: the checkboxes read CON and WIS ticked', () => {
    const st = openEdit(spelled());
    expect([saveOf(st, 'CON'), saveOf(st, 'WIS').pressed]).toEqual([{ value: 6, pressed: true, rules: true }, true]);
  });
  test('spelled out: the balance check flags "Constitution +8", and its fix writes the line\'s own words', () => {
    const m = { ...warden(), saving_throws: 'Constitution +8, Wisdom +4' };
    expect(findings(m).filter((f) => f.rule === 'saves').map((f) => f.message.slice(0, 8))).toEqual(['CON save']);
    const st = openEdit(m);
    applyFindingFix(st, findingFixes(st, findings(m)).flat().find((x) => x.id === 'save-prof-CON').fix);
    expect(finishEdit(st).saving_throws).toBe('Constitution +6, Wisdom +4');
  });
  test('spelled out: DEX ticked keeps all three, spelled out', () => {
    const st = openEdit(spelled());
    setSaveProficient(st, 'DEX', true);
    expect(finishEdit(st).saving_throws).toBe('Dexterity +4, Constitution +6, Wisdom +4');
  });
  test('"Strength +4" is read as STR, never as a stray word', () => {
    expect(readSaveLine('Strength +4, Str +5, STR +6')).toEqual({ STR: 6 });
    expect(readSaveLine('Wis −1')).toEqual({ WIS: -1 });
  });
});

describe('a 2014 paste names the initiative it cannot keep (the gate follow-ups order, item 2)', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const text = fs.readFileSync(path.join(__dirname, '../../../../../tests/fixtures/gate/mire-warden-2014-messy.txt'), 'utf8');
  test('the Mire Warden: "Initiative +1 (11)" is named as left out, not among the passages to place; a 2024 paste keeps its initiative', () => {
    const r = parseStatblockText(text);
    expect([r.edition, r.leftOut, r.unplaced]).toEqual(['2014', ['Initiative +1 (11)'], []]);
    const r24 = parseStatblockText('Bog Imp\nTiny Fiend, Neutral Evil\nAC 13    Initiative +3 (13)\nHP 10 (3d4 + 3)\nSpeed 20 ft.\nCR 1 (XP 200; PB +2)');
    expect([r24.edition, r24.leftOut, r24.model.initiative_bonus]).toEqual(['2024', [], 3]);
  });
});
