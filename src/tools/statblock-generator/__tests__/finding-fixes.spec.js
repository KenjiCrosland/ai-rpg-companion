/**
 * ONE-CLICK FIXES FOR THE OTHER ARITHMETIC FINDINGS (plans/HANDOFF-maker-paste-messy-block-order-2026-12-14.md, part 6;
 * Kenji's yes, 14 December): a saving throw, the initiative score, the proficiency bonus and XP. Behaviour on the sheet
 * the balance check reads, in both editions; no test reads the buttons' words.
 */
import fs from 'node:fs';
import path from 'node:path';
import { openEdit, finishEdit, liveSheet, findingFixes, applyFindingFix, sheetWithFix, setScore } from '../format-2024/sheet-edit.mjs';
import { balanceCheck } from '../format-2024/balance-check.mjs';
import { toLegacyModel } from '../format-2024/generate.mjs';

const clone = (x) => JSON.parse(JSON.stringify(x));
const SRD = JSON.parse(fs.readFileSync(path.join(__dirname, '../../../data/srd52-monsters.json'), 'utf8'));
const findings = (m, ed) => balanceCheck(clone(m), { edition: ed }).arithmetic;
let quiet;
beforeAll(() => { quiet = [jest.spyOn(console, 'log').mockImplementation(() => {}), jest.spyOn(console, 'warn').mockImplementation(() => {})]; });
afterAll(() => quiet.forEach((s) => s.mockRestore()));

/** an SRD monster with a wrong save, a wrong PB and a wrong XP (and, in 2024, a wrong initiative score) */
function broken(ed) {
  const m = clone(SRD.find((x) => x.name === 'Knight'));
  m.saves.STR = m.saves.STR + 9; m.pb = m.pb + 1; m.xp = 1; m.initiative_score = m.initiative_score + 5;
  if (ed === '2024') return m;
  const l = toLegacyModel(m);
  l.saving_throws = 'STR +12, CON +4'; l.proficiency_bonus = '+3'; l.challenge_rating = l.challenge_rating.replace(/\([\d,]+ XP\)/, '(1 XP)');
  return l;
}

describe('the fix buttons beside a finding', () => {
  for (const ed of ['2024', '2014']) {
    test(`${ed}: every offered fix clears its own finding, and nothing is applied until it is chosen`, () => {
      const m = broken(ed);
      const all = findings(m, ed);
      expect(all.map((f) => f.rule).sort()).toEqual(expect.arrayContaining(['pb', 'saves', 'xp']));
      const fixes = findingFixes(openEdit(clone(m)), all);
      all.forEach((f, i) => {
        if (!['saves', 'pb', 'xp', 'initiative'].includes(f.rule)) return;
        expect([f.rule, fixes[i].length > 0]).toEqual([f.rule, true]);
        for (const x of fixes[i]) {
          const after = findings(sheetWithFix(m, x.fix), ed);
          expect(after.some((a) => a.rule === f.rule && a.message === f.message)).toBe(false);
        }
      });
      expect(findings(finishEdit(openEdit(clone(m))), ed)).toEqual(all); // opening and saving fixes nothing
    });
  }

  test('a saving throw offers both right answers: the modifier, and the modifier plus the proficiency bonus', () => {
    const m = broken('2024');
    const st = openEdit(clone(m));
    const all = findings(m, '2024');
    const i = all.findIndex((f) => f.rule === 'saves');
    const mod = Math.floor((m.stats.STR - 10) / 2);
    const values = findingFixes(st, all)[i].map((x) => sheetWithFix(m, x.fix).saves.STR);
    expect(values).toEqual([mod, mod + m.pb]);
  });

  test('a fixed 2024 save follows its score afterwards, as every save does', () => {
    const m = broken('2024');
    const st = openEdit(clone(m));
    const all = findings(m, '2024');
    const fix = findingFixes(st, all)[all.findIndex((f) => f.rule === 'saves')].find((x) => x.fix.prof);
    applyFindingFix(st, fix.fix);
    setScore(st, 'STR', m.stats.STR + 4);
    const live = liveSheet(st);
    expect(live.saves.STR).toBe(Math.floor((m.stats.STR + 4 - 10) / 2) + live.pb);
  });

  test('initiative: the only fix sets the score to 10 plus the bonus; the bonus is never moved toward Dexterity', () => {
    const m = broken('2024');
    m.initiative_bonus = Math.floor((m.stats.DEX - 10) / 2) + 6; // well above the DEX modifier, as print allows
    const all = findings(m, '2024');
    const i = all.findIndex((f) => f.rule === 'initiative');
    const fixes = findingFixes(openEdit(clone(m)), all)[i];
    expect(fixes).toHaveLength(1);
    const after = sheetWithFix(m, fixes[0].fix);
    expect([after.initiative_bonus, after.initiative_score]).toEqual([m.initiative_bonus, 10 + m.initiative_bonus]);
  });

  test('a fix counts as an unsaved change', () => {
    const m = broken('2024');
    const st = openEdit(clone(m));
    const before = JSON.stringify(finishEdit(st));
    const all = findings(m, '2024');
    applyFindingFix(st, findingFixes(st, all)[all.findIndex((f) => f.rule === 'saves')][0].fix);
    expect(JSON.stringify(finishEdit(st))).not.toBe(before);
  });
});

// ADVANTAGE ON INITIATIVE (plans/HANDOFF-maker-initiative-order-2026-12-14.md, part 1): the SRD adds 5 to the score
// (5.2.1, p. 184); print's Gray Ooze -2 (13) and Invisible Stalker +7 (22) use it.
describe('initiative with Advantage', () => {
  for (const name of ['Gray Ooze', 'Invisible Stalker']) {
    test(`${name}, with print's numbers, raises no initiative finding`, () => {
      const m = clone(SRD.find((x) => x.name === name));
      expect(m.initiative_score).toBe(15 + m.initiative_bonus); // our data holds print's numbers
      expect(findings(m, '2024').filter((f) => f.rule === 'initiative')).toEqual([]);
    });
  }
  test('a score that is neither 10 nor 15 above its bonus is still flagged, with its one fix', () => {
    const m = clone(SRD.find((x) => x.name === 'Gray Ooze'));
    m.initiative_score = m.initiative_bonus + 12;
    const all = findings(m, '2024');
    const i = all.findIndex((f) => f.rule === 'initiative');
    expect(i).toBeGreaterThanOrEqual(0);
    const fixes = findingFixes(openEdit(clone(m)), all)[i];
    expect(fixes).toHaveLength(1);
    expect(sheetWithFix(m, fixes[0].fix).initiative_score).toBe(10 + m.initiative_bonus);
  });
});

