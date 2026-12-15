/**
 * PICK IT, DON'T TYPE IT (Kenji, 14 December, "as drawn"): the skills, senses and speed lines read into items and written
 * back, the save buttons, and Passive Perception. Behaviour on the stored line and sheet; no test reads our wording.
 */
import fs from 'node:fs';
import path from 'node:path';
import * as P from '../pick-lines.mjs';
import { openEdit, finishEdit, liveSheet, setScore, scoreOf, changeCr, saveOf, setSaveProficient, setSkills, editSignature } from '../sheet-edit.mjs';
import { toLegacyModel } from '../generate.mjs';

const clone = (x) => JSON.parse(JSON.stringify(x));
const ROOT = path.resolve(__dirname, '../../../../..');
const SRD = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/srd52-monsters.json'), 'utf8'));
const PINNED = Object.values(JSON.parse(fs.readFileSync(path.join(ROOT, 'tests/fixtures/statblock-recorded-sheets.json'), 'utf8'))).map((v) => v.sheet);
const srd = (n) => clone(SRD.find((m) => m.name === n));
let quiet;
beforeAll(() => { quiet = [jest.spyOn(console, 'log').mockImplementation(() => {}), jest.spyOn(console, 'warn').mockImplementation(() => {})]; });
afterAll(() => quiet.forEach((s) => s.mockRestore()));

const ASSASSIN = { STR: 11, DEX: 18, CON: 14, INT: 16, WIS: 11, CHA: 10 }; // PB +3

describe('every real line reads and writes back unchanged', () => {
  test('the SRD in 2024 and 2014, and the recorded sheets: skills, senses and speed (1,770 lines)', () => {
    const sheets = [...SRD, ...SRD.map((m) => toLegacyModel(clone(m))), ...PINNED];
    const differ = [];
    let n = 0;
    for (const s of sheets) {
      const ed = s.sections ? '2024' : '2014';
      for (const [k, back] of [['skills', (v) => P.writeSkills(P.readSkills(v))], ['senses', (v) => P.writeSenses(P.readSenses(v), ed)], ['speed', (v) => P.writeSpeed(P.readSpeed(v))]]) {
        if (s[k] == null || s[k] === '' || s[k] === 'None') continue;
        n += 1;
        if (back(s[k]) !== s[k]) differ.push(`${s.name} ${k}`);
      }
    }
    expect([n, differ]).toEqual([1770, []]); // 1,764 → 1,770 with the 2024 data order (15 December)
  });
});

describe('skills', () => {
  test('typing offers only skills not on the line, each with the bonus it would get; Enter adds it proficient, in alphabetical place', () => {
    const line = 'Acrobatics +7, Perception +6, Stealth +10';
    expect(P.skillOptions(line, 'per', ASSASSIN, 3).map((o) => [o.name, o.value])).toEqual([['Performance', 3], ['Persuasion', 3]]);
    expect(P.skillOptions(line, 'hand', ASSASSIN, 3).map((o) => o.name)).toEqual(['Animal Handling', 'Sleight of Hand']);
    expect(P.skillOptions('', 'in', ASSASSIN, 3).map((o) => o.name)).toEqual(['Insight', 'Intimidation', 'Investigation']);
    expect(P.addSkill(line, 'Insight', ASSASSIN, 3)).toBe('Acrobatics +7, Insight +3, Perception +6, Stealth +10');
  });
  test('expertise switches between the modifier plus PB and plus twice PB; a typed number is kept and marked', () => {
    let line = P.addSkill('', 'Stealth', ASSASSIN, 3);
    expect([line, P.skillLevel(P.readSkills(line)[0], ASSASSIN, 3)]).toEqual(['Stealth +7', 1]);
    line = P.toggleExpertise(line, 'Stealth', ASSASSIN, 3);
    expect([line, P.skillLevel(P.readSkills(line)[0], ASSASSIN, 3)]).toEqual(['Stealth +10', 2]);
    line = P.setSkillValue(line, 'Stealth', 9);
    expect([line, P.skillLevel(P.readSkills(line)[0], ASSASSIN, 3)]).toEqual(['Stealth +9', null]);
    expect(P.toggleExpertise(line, 'Stealth', ASSASSIN, 3)).toBe('Stealth +10');
  });
  test('removing one keeps the others exactly as written, and a part no chip holds is kept as text', () => {
    const line = 'Acrobatics+7, Thieves Tools +5, Stealth +10';
    expect(P.readSkills(line).map((i) => i.name ?? `text:${i.text}`)).toEqual(['Acrobatics', 'text:Thieves Tools +5', 'Stealth']);
    expect(P.removeSkillAt(line, 2)).toBe('Acrobatics+7, Thieves Tools +5');
  });
});

describe('senses', () => {
  test('"da" offers Darkvision at print\'s commonest range; "da 120" sets it; added in the line\'s own case before Passive Perception', () => {
    expect(P.senseOptions('Passive Perception 10', 'da').map((o) => [o.name, o.range])).toEqual([['darkvision', 60]]);
    expect(P.senseOptions('Passive Perception 10', 'da 120').map((o) => o.range)).toEqual([120]);
    expect(P.addSense('Passive Perception 10', 'darkvision', 120, '2024')).toBe('darkvision 120 ft.; Passive Perception 10');
    expect(P.addSense('Darkvision 60 ft.; Passive Perception 12', 'blindsight', 10, '2024')).toBe('Darkvision 60 ft., Blindsight 10 ft.; Passive Perception 12');
    expect(P.addSense('passive Perception 10', 'darkvision', 60, '2014')).toBe('darkvision 60 ft., passive Perception 10');
  });
  test('− and + step through print\'s ranges; a typed range is kept; a note stays on its sense', () => {
    expect([P.stepRange(60, 1), P.stepRange(60, -1), P.stepRange(150, 1), P.stepRange(45, 1)]).toEqual([90, 30, 180, 60]);
    const line = 'darkvision 120 ft. (unimpeded by magical darkness); Passive Perception 13';
    expect(P.setSenseRange(line, 0, 150, '2024')).toBe('darkvision 150 ft. (unimpeded by magical darkness); Passive Perception 13');
    expect(P.removeSenseAt(line, 0, '2024')).toBe('Passive Perception 13');
  });
});

describe('speed', () => {
  test('a mode is added after walking, among the modes alphabetically, at print\'s commonest number, in the edition\'s case', () => {
    expect(P.addMode('30 ft.', 'fly', 80, '2024')).toBe('30 ft., Fly 80 ft.');
    expect(P.addMode('30 ft., Fly 80 ft.', 'climb', 30, '2024')).toBe('30 ft., Climb 30 ft., Fly 80 ft.');
    expect(P.addMode('30 ft.', 'swim', 40, '2014')).toBe('30 ft., swim 40 ft.');
    expect(P.addMode('', 'fly', 60, '2024')).toBe('30 ft., Fly 60 ft.');
  });
  test('hover on Fly, steps of 10 ft., walking cannot be removed, a part no chip holds is kept', () => {
    expect(P.toggleHover('30 ft., Fly 60 ft.', 1)).toBe('30 ft., Fly 60 ft. (hover)');
    expect(P.toggleHover('30 ft., Fly 60 ft. (hover)', 1)).toBe('30 ft., Fly 60 ft.');
    expect(P.setSpeedValue('30 ft., Fly 60 ft. (hover)', 1, P.stepSpeed(60, 1))).toBe('30 ft., Fly 70 ft. (hover)');
    expect(P.removeSpeedAt('30 ft., Fly 60 ft.', 0)).toBe('30 ft., Fly 60 ft.');
    expect(P.readSpeed("20 ft., Climb or Fly 20 ft. (GM's choice)").map((i) => i.mode ?? 'text')).toEqual(['walk', 'text']);
  });
});

describe('the save buttons', () => {
  for (const ed of ['2024', '2014']) {
    const make = () => (ed === '2024' ? srd('Assassin') : toLegacyModel(srd('Assassin')));
    test(`${ed}: pressed shows proficient saves; pressing WIS makes it the modifier plus PB, and it follows the score and the CR`, () => {
      const st = openEdit(make());
      expect(['DEX', 'INT', 'WIS'].map((k) => saveOf(st, k).pressed)).toEqual([true, true, false]);
      setSaveProficient(st, 'WIS', true);
      expect(saveOf(st, 'WIS')).toEqual({ value: 3, pressed: true, rules: true });
      setScore(st, 'WIS', scoreOf(st, 'WIS') + 5); // 11 to 16: the modifier 0 to +3
      changeCr(st, '13'); // PB +3 to +5
      expect(saveOf(st, 'WIS').value).toBe(8);
    });
    test(`${ed}: let go, a save is its modifier; pressed and let go again is no change`, () => {
      const m = make(); const st = openEdit(m);
      setSaveProficient(st, 'DEX', false);
      expect(saveOf(st, 'DEX')).toEqual({ value: 4, pressed: false, rules: true });
      setSaveProficient(st, 'DEX', true);
      expect(finishEdit(st)).toEqual(m);
      expect(editSignature(st)).toBe(editSignature(openEdit(m)));
    });
  }
  test('2014: a pasted line in print\'s case ("Int +6") keeps its saves and its case when another is pressed', () => {
    const m = toLegacyModel(srd('Assassin')); m.saving_throws = 'Dex +7, Int +6';
    const st = openEdit(m); setSaveProficient(st, 'WIS', true);
    expect(finishEdit(st).saving_throws).toBe('Dex +7, Int +6, Wis +3');
  });
  test('a save off the rules is pressed, kept, and marked', () => {
    const m = srd('Assassin'); m.saves.DEX = 12;
    expect(saveOf(openEdit(m), 'DEX')).toEqual({ value: 12, pressed: true, rules: false });
  });
});

describe('Passive Perception follows Perception however the skills change', () => {
  test('adding Perception, typing over it, removing it', () => {
    const m = srd('Ogre'); // no Perception; WIS 7 (-2), Passive Perception 8
    const st = openEdit(m);
    setSkills(st, P.addSkill(st.draft.skills, 'Perception', m.stats, m.pb));
    expect(P.passiveOf(st.draft.senses)).toBe(10 + (-2 + m.pb));
    setSkills(st, P.setSkillValue(st.draft.skills, 'Perception', 9));
    expect(P.passiveOf(st.draft.senses)).toBe(19);
    setSkills(st, P.removeSkillAt(st.draft.skills, P.readSkills(st.draft.skills).findIndex((i) => i.name === 'Perception')));
    expect(P.passiveOf(st.draft.senses)).toBe(8);
    expect(liveSheet(st).senses).toBe(m.senses);
  });
});

describe('the picks fix order (plans/HANDOFF-maker-picks-fixes-order-2026-12-14.md)', () => {
  test('item 1: text no list has is added as written; a part in a chip\'s shape becomes that chip; nothing is added twice', () => {
    expect(P.addText('Arcana +5', 'skills', "Thieves' Tools +5", '2024')).toBe("Arcana +5, Thieves' Tools +5");
    expect(P.readSkills(P.addText('', 'skills', 'History +3', '2024')).map((i) => i.name)).toEqual(['History']);
    expect(P.addText('Arcana +5', 'skills', 'arcana +7', '2024')).toBe('Arcana +5');
    expect(P.addText('Passive Perception 10', 'senses', "Devil's Sight 120 ft.", '2024')).toBe("Devil's Sight 120 ft.; Passive Perception 10");
    expect(P.addText('darkvision 60 ft.; Passive Perception 10', 'senses', 'Darkvision 120 ft.', '2024')).toBe('darkvision 60 ft.; Passive Perception 10');
    // print's Werewolf speed, built from a blank sheet's
    expect(P.addText('30 ft.', 'speed', '40 ft. (wolf form only)', '2024')).toBe('30 ft., 40 ft. (wolf form only)');
    expect(P.addText('30 ft., Fly 60 ft.', 'speed', 'fly 90 ft.', '2024')).toBe('30 ft., Fly 60 ft.');
  });

  for (const ed of ['2024', '2014']) {
    test(`item 4, ${ed}: an empty score box moves nothing; a number moves everything by the whole change`, () => {
      const m = ed === '2024' ? srd('Assassin') : toLegacyModel(srd('Assassin'));
      const st = openEdit(m);
      const look = () => ({ skills: liveSheet(st).skills, senses: liveSheet(st).senses, saves: liveSheet(st).saving_throws ?? JSON.stringify(liveSheet(st).saves), DEX: saveOf(st, 'DEX'), WIS: saveOf(st, 'WIS') });
      const before = look();
      setScore(st, 'DEX', ''); setScore(st, 'WIS', '');
      expect(look()).toEqual(before);
      setScore(st, 'DEX', 22); setScore(st, 'WIS', 15); // DEX 18 to 22 (+2), WIS 11 to 15 (+2)
      const out = finishEdit(st);
      const n = (line, name) => Number(new RegExp(`${name}\\s*([+-]\\d+)`, 'i').exec(line)?.[1]);
      expect([n(out.skills, 'Acrobatics'), n(out.skills, 'Perception'), P.passiveOf(out.senses), saveOf(st, 'DEX').value]).toEqual([9, 8, 18, 9]);
    });
  }
});

describe('the gate order, 1.1: a 2024 sheet with no saves', () => {
  const bare = () => { const m = srd('Assassin'); delete m.saves; return m; };
  test('opened and saved untouched, it is unchanged (no saves added)', () => {
    const m = bare();
    expect(finishEdit(openEdit(m))).toEqual(m);
  });
  test('WIS ticked is the modifier plus PB and reads ticked; it follows the score and the CR; the others are their modifiers', () => {
    const m = bare(); const st = openEdit(m);
    setSaveProficient(st, 'WIS', true);
    expect(saveOf(st, 'WIS')).toEqual({ value: 0 + m.pb, pressed: true, rules: true });
    setScore(st, 'WIS', 16); setScore(st, 'DEX', 20); changeCr(st, '13'); // WIS +3, DEX +5, PB +5
    const out = finishEdit(st);
    expect([out.saves.WIS, out.saves.DEX, out.saves.STR]).toEqual([3 + 5, 5, 0]);
  });
});
