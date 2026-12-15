/**
 * THE NUMBERS THAT FOLLOW THEIR SOURCES (plans/HANDOFF-maker-known-bugs-order-2026-12-14.md, items 1 and 2): a 2024
 * sheet's written CR line follows its CR, XP and proficiency bonus; skills, a 2014 saving throws line and Passive
 * Perception follow the scores and the CR. Behaviour on the stored sheet, in both editions; no test reads our wording.
 */
import fs from 'node:fs';
import path from 'node:path';
import { openEdit, finishEdit, setScore, scoreOf, changeCr, findingFixes, applyFindingFix } from '../sheet-edit.mjs';
import { toLegacyModel } from '../generate.mjs';
import { balanceCheck } from '../balance-check.mjs';
import { blankSheet } from '@/tools/statblock-maker/templates/blank-sheet.mjs';
import { sheetFromTemplate } from '@/tools/statblock-maker/templates/template-sheet.mjs';
import challengeRatings from '@/data/challengeRatings.json';

const clone = (x) => JSON.parse(JSON.stringify(x));
const SRD = JSON.parse(fs.readFileSync(path.join(__dirname, '../../../../data/srd52-monsters.json'), 'utf8'));
const srd = (name) => clone(SRD.find((x) => x.name === name));
let quiet;
beforeAll(() => { quiet = [jest.spyOn(console, 'log').mockImplementation(() => {}), jest.spyOn(console, 'warn').mockImplementation(() => {})]; });
afterAll(() => quiet.forEach((s) => s.mockRestore()));

/** the CR, XP and PB a 2024 line says, read as numbers */
const lineSays = (line) => {
  const m = /^(\S+) \(XP ([\d,]+); PB \+(\d+)\)$/.exec(String(line));
  return m && { cr: m[1], xp: Number(m[2].replace(/,/g, '')), pb: Number(m[3]) };
};
const crNumbers = (key) => ({ cr: key, xp: challengeRatings[key].XP, pb: challengeRatings[key].proficiency_bonus });
const item = (line, name) => Number(new RegExp(`${name}\\s*([+-]\\d+)`, 'i').exec(String(line))?.[1]);
const passive = (senses) => Number(/passive perception\s+(\d+)/i.exec(String(senses))?.[1]);
const byScores = (st, changes) => { for (const [k, d] of Object.entries(changes)) setScore(st, k, scoreOf(st, k) + d); };

describe('item 1: the 2024 CR line follows the CR', () => {
  test('a blank 2024 sheet carries the line, and it says CR 0', () => {
    expect(lineSays(blankSheet('2024').challenge_rating)).toEqual(crNumbers('0'));
  });

  for (const key of ['1/8', '8', '20']) {
    test(`a template at CR 5 moved to CR ${key} in the editor stores a line that says CR ${key}`, () => {
      const st = openEdit(sheetFromTemplate('brute', 5));
      changeCr(st, key);
      const out = finishEdit(st);
      expect([out.cr_str, lineSays(out.challenge_rating)]).toEqual([key, crNumbers(key)]);
    });
    test(`a blank sheet moved to CR ${key} stores a line that says CR ${key}`, () => {
      const st = openEdit(blankSheet('2024'));
      changeCr(st, key);
      expect(lineSays(finishEdit(st).challenge_rating)).toEqual(crNumbers(key));
    });
  }

  test('the XP and PB fix buttons move the line with the numbers they set', () => {
    const m = srd('Knight'); m.pb += 1; m.xp = 1; m.challenge_rating = 'stale';
    const st = openEdit(m);
    const fixes = findingFixes(st, balanceCheck(clone(m), { edition: '2024' }).arithmetic).flat();
    for (const id of ['pb', 'xp']) applyFindingFix(st, fixes.find((f) => f.id === id).fix);
    const out = finishEdit(st);
    expect(lineSays(out.challenge_rating)).toEqual({ cr: out.cr_str, xp: out.xp, pb: out.pb });
    expect([out.xp, out.pb]).toEqual([crNumbers(out.cr_str).xp, crNumbers(out.cr_str).pb]);
  });

  test('a CR moved and back, and a sheet opened and saved with no change, keep the line they opened with', () => {
    const t = sheetFromTemplate('brute', 5);
    const st = openEdit(t); changeCr(st, '8'); changeCr(st, '5');
    expect(finishEdit(st)).toEqual(t);
    const stale = { ...t, challenge_rating: 'as opened' };
    expect(finishEdit(openEdit(stale)).challenge_rating).toBe('as opened');
  });
});

describe('item 2: skills and Passive Perception follow the scores and the CR (print\'s Assassin)', () => {
  const editions = { 2024: () => srd('Assassin'), 2014: () => toLegacyModel(srd('Assassin')) };
  for (const [ed, make] of Object.entries(editions)) {
    test(`${ed}: DEX and WIS raised by 4 move the skills that use them and Passive Perception`, () => {
      const st = openEdit(make()); byScores(st, { DEX: 4, WIS: 4 });
      const out = finishEdit(st);
      expect([item(out.skills, 'Acrobatics'), item(out.skills, 'Perception'), item(out.skills, 'Stealth'), passive(out.senses)]).toEqual([9, 8, 12, 18]);
    });
    test(`${ed}: CR 17 moves Passive Perception with Perception`, () => {
      const st = openEdit(make()); changeCr(st, '17');
      const out = finishEdit(st);
      expect([item(out.skills, 'Perception'), passive(out.senses)]).toEqual([12, 22]);
    });
    test(`${ed}: scores and CR changed, then each changed back, is the sheet as opened`, () => {
      const m = make(); const st = openEdit(m);
      byScores(st, { DEX: 4, WIS: 4 }); changeCr(st, '17'); byScores(st, { WIS: -4, DEX: -4 }); changeCr(st, '8');
      expect(finishEdit(st)).toEqual(m);
    });
    test(`${ed}: expertise (twice PB) is kept through a score change and a CR change`, () => {
      const st = openEdit(make()); byScores(st, { DEX: 2 }); changeCr(st, '17');
      const out = finishEdit(st);
      const pb = 6; const dexMod = Math.floor(((ed === '2024' ? out.stats.DEX : 20) - 10) / 2);
      expect(item(out.skills, 'Stealth')).toBe(dexMod + 2 * pb);
    });
  }

  test('2014: a score change moves that ability\'s saving throw and no other', () => {
    const st = openEdit(toLegacyModel(srd('Assassin'))); byScores(st, { DEX: 4, CON: 4 });
    const out = finishEdit(st);
    expect([item(out.saving_throws, 'DEX'), item(out.saving_throws, 'INT')]).toEqual([9, 6]);
  });

  test('a Passive Perception that was not 10 plus Perception when opened keeps its number', () => {
    const m = srd('Assassin'); m.senses = 'Passive Perception 13';
    const st = openEdit(m); byScores(st, { WIS: 4 }); changeCr(st, '17');
    expect(passive(finishEdit(st).senses)).toBe(13);
  });

  test('a sheet with no Perception skill: Passive Perception follows the Wisdom modifier', () => {
    const m = srd('Ogre');
    expect(passive(m.senses)).toBe(10 + Math.floor((m.stats.WIS - 10) / 2));
    const st = openEdit(m); byScores(st, { WIS: 6 });
    expect(passive(finishEdit(st).senses)).toBe(passive(m.senses) + 3);
  });

  test('a skill name the table does not have is left as written, and nothing is lost from the line', () => {
    const m = srd('Assassin'); m.skills = 'Acrobatics +7, Thieves Tools +5, Stealth +10';
    const st = openEdit(m); byScores(st, { DEX: 4 });
    expect(finishEdit(st).skills).toBe('Acrobatics +9, Thieves Tools +5, Stealth +12');
  });
});

describe('print\'s sheets are untouched by opening and saving', () => {
  test('every SRD 5.2 monster, opened and saved with no change, comes back as it was', () => {
    const differ = SRD.filter((m) => JSON.stringify(finishEdit(openEdit(clone(m)))) !== JSON.stringify(m)).map((m) => m.name);
    expect(differ).toEqual([]);
  });
});

describe('item 3: the SRD data', () => {
  test('no speed line holds a placeholder, and the five read as print does', () => {
    expect(SRD.filter((m) => String(m.speed).includes('?')).map((m) => m.name)).toEqual([]);
    expect(Object.fromEntries(['Werebear', 'Wereboar', 'Weretiger', 'Werewolf', 'Swarm of Insects'].map((n) => [n, srd(n).speed]))).toEqual({
      Werebear: '30 ft., 40 ft. (bear form only), Climb 30 ft. (bear form only)',
      Wereboar: '30 ft., 40 ft. (boar form only)',
      Weretiger: '30 ft., 40 ft. (tiger form only)',
      Werewolf: '30 ft., 40 ft. (wolf form only)',
      'Swarm of Insects': "20 ft., Climb or Fly 20 ft. (GM's choice)",
    });
  });
});
