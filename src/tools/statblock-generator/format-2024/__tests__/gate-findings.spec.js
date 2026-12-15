/**
 * WHAT THE MAKER'S RELEASE GATE FOUND (plans/HANDOFF-maker-release-gate-order-2026-12-14.md, 2.5), as unit tests on the
 * finished sheet: a pasted 2014 block's saving throws written in print's case ("Con +9") are read by the balance check,
 * flagged when wrong, and fixed by their button in the line's own case.
 * (Before 15 Dec 2026 the 2014-to-2024 conversion read only "CON +8", so "Con +8" was never checked.)
 */
import { balanceCheck } from '../balance-check.mjs';
import { openEdit, finishEdit, findingFixes, applyFindingFix } from '../sheet-edit.mjs';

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
