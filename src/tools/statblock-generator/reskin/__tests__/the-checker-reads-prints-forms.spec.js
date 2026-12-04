/**
 * THE CHECKER READS PRINT'S OWN FORMS (work order of 11 December, Part F,
 * plans/HANDOFF-the-grab-is-its-own-attack-2026-12-11.md).
 *
 * Fable read the 24 FAIL findings on both forties by hand: all three on the canary and three GM sheets
 * were the checker misreading a sentence print itself writes. Each test runs the recorded sheet that
 * carried the false finding. None of these loosens a rule; each fixes a reading.
 */
import fs from 'node:fs';
import path from 'node:path';
import { checkBlock, attackRowsOf } from '../checker.mjs';
import { lintStatblock } from '../../format-2024/lint.mjs';
import { partRows } from '../generate.mjs';

const tape = (dir, prefix) => { const d = path.resolve(__dirname, 'fixtures/recordings', dir); return JSON.parse(fs.readFileSync(path.join(d, fs.readdirSync(d).find((f) => f.startsWith(prefix))), 'utf8')).sheet; };
// PINNED SHEETS (13 December): the forty was re-recorded when the writers' reply form changed, and the re-roll
// replaced the rows these tests are about (Vashka's "The Red Wall", Bramwel's "Servitor Arm Detachment"). The
// sheets as committed before that re-record are kept in fixtures/sheets, and the tests read them.
const pinned = (name) => JSON.parse(fs.readFileSync(path.resolve(__dirname, 'fixtures/sheets', name), 'utf8')).sheet;
const PINNED = { 'baseline-2026-11-25/11': 'canary-11-vampire.json', 'baseline-2026-11-25/17': 'canary-17-pit-fiend.json', 'baseline-2026-11-25/23': 'canary-23-vashka.json', 'gm40-2026-11-25/07': 'gm40-07-bramwel.json', 'gm40-2026-11-25/01': 'gm40-01-old-marta.json', 'gm40-2026-11-25/14': 'gm40-14-mimic.json' };
const sheetOf = (dir, n) => (PINNED[`${dir}/${n}`] ? pinned(PINNED[`${dir}/${n}`]) : tape(dir, n));
const rules = (sheet) => Object.values(checkBlock(sheet).gates).flatMap((g) => g.findings ?? []).filter((f) => f.severity === 'fail').map((f) => f.rule);
const as2024 = (sheet) => (sheet.sections ? sheet : sheet.other_edition);

describe('a save aimed at "the triggering creature" in a row with a trigger has a target', () => {
  test.each([['baseline-2026-11-25', '11', 'Briar Blood'], ['baseline-2026-11-25', '17', 'Sulfurous Reek'], ['baseline-2026-11-25', '23', 'The Red Wall']])('canary %s/%s: %s', (dir, n) => {
    expect(rules(sheetOf(dir, n))).not.toContain('adjudicable-target');
  });
  test('the same sentence with no trigger still has no target', () => {
    const sheet = JSON.parse(JSON.stringify(sheetOf('baseline-2026-11-25', '23')));
    const s = as2024(sheet);
    const r = s.sections.Reactions.find((e) => e.name === 'The Red Wall');
    s.sections.Traits = [...(s.sections.Traits ?? []), { name: 'Loose Wall', text: '*Strength Saving Throw:* DC 15, the triggering creature. *Failure:* The target is pushed up to 5 feet straight away from Vashka.' }];
    expect(r).toBeDefined();
    expect(rules(sheet)).toContain('adjudicable-target');
  });
});

describe('a cited row name may carry punctuation', () => {
  test('Old Marta: "a use of Duck, You Fool" cites the row "Duck, You Fool"', () => {
    expect(rules(sheetOf('gm40-2026-11-25', '01'))).not.toContain('dangling-ref');
  });
});

describe('a citation that runs past a real row name cites that row', () => {
  test('Bramwel: "it can use Cinder Grenade even if it is recharging" cites "Cinder Grenade (Recharge 5-6)"', () => {
    const s = as2024(sheetOf('gm40-2026-11-25', '07'));
    const found = lintStatblock(s, { edition: '2024' }).findings;
    expect(JSON.stringify(found)).not.toMatch(/dangling-use-ref|undefined-attack-ref/);
  });
  test('a citation of a row the sheet does not have still dangles', () => {
    const s = JSON.parse(JSON.stringify(as2024(sheetOf('gm40-2026-11-25', '07'))));
    const t = s.sections.Traits.find((e) => /Servitor Arm/.test(e.name));
    t.text = t.text.replace('Cinder Grenade', 'Ember Mortar');
    expect(JSON.stringify(lintStatblock(s, { edition: '2024' }).findings)).toMatch(/undefined-attack-ref|dangling-use-ref/);
  });
});

describe('an "—or N (dice) … if …—" alternative is one hit', () => {
  test("the Mimic's Bite reads its larger alternative plus its rider, not both alternatives", () => {
    const bite = attackRowsOf(as2024(sheetOf('gm40-2026-11-25', '14'))).find((a) => a.name === 'Bite');
    // the tape as re-recorded 13 December: Part 2 of that order priced print's Bite with the round, so it reads
    // "8 (1d8 + 4) Piercing damage—or 16 (3d8 + 3) Piercing damage if … Grappled—plus 4 (1d8) Acid damage"
    expect(bite.avg).toBe(16 + 4);
    expect(rules(sheetOf('gm40-2026-11-25', '14'))).not.toContain('per-attack-ceiling');
  });
  test("print's own two rows read the larger alternative", () => {
    const d = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../../../data/srd52-monsters.json'), 'utf8'));
    const ms = Array.isArray(d) ? d : (d.monsters ?? Object.values(d));
    const row = (mn, rn) => ({ sections: { Actions: [ms.find((x) => x.name === mn).sections.Actions.find((e) => e.name === rn)] } });
    expect(attackRowsOf(row('Mimic', 'Bite'))[0].avg).toBe(12 + 4);
    expect(attackRowsOf(row('Swarm of Venomous Snakes', 'Bites'))[0].avg).toBe(8 + 10);
  });
});

describe("a part carries the table weapon its name reads", () => {
  test('Tobias: "nets and a hand crossbow" makes a Hand Crossbow stamped hand crossbow, not crossbow', () => {
    const parts = partRows([{ text: 'nets and a hand crossbow', kind: 'mechanical' }]);
    expect(parts.find((p) => p.name === 'Hand Crossbow')?.weapon).toBe('hand crossbow');
  });
});
