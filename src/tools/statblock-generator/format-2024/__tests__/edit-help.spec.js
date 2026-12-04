/**
 * EDIT MODE HELPS (plans/HANDOFF-check-badges-and-edit-help-2026-12-02.md, Part E; test categories 6 and 7).
 * Pure functions, return values only.
 */
import fs from 'node:fs';
import path from 'node:path';
import { clampScore, hpFixes, inferAbilities, relinkText, readAttack, parseHpLine, formatHpLine, fixDamageAverages, applySheetFix, placeOf2014 } from '../edit-help.mjs';
import { lintStatblock, avgDice } from '../lint.mjs';
import { fromLegacyModel } from '../generate.mjs';

const ruleHit = (sheet, rule) => lintStatblock(sheet, { edition: '2024' }).findings.some((f) => f.rule === rule);

describe('an ability score', () => {
  test('is a whole number from 1 to 30: no negative or zero score, nothing past 30', () => {
    expect([-4, 0, '', 'x', 1, 7.6, 30, 45].map(clampScore)).toEqual([1, 1, 1, 1, 1, 8, 30, 30]);
  });
});

describe('hit points and their dice (category 6)', () => {
  test('the dice fix is the nearest count of the sheet\'s own die, with the Constitution modifier per die; the other keeps the dice', () => {
    // the owner's case: a CR 1/4 creature raised to 50 hit points on 6d6 + 6
    expect(hpFixes({ hp: 50, formula: '6d6 + 6', conMod: 1 })).toEqual({ dice: { hp: 49, formula: '11d6 + 11' }, keep: { hp: 27, formula: '6d6 + 6' } });
    expect(hpFixes({ hp: 50, formula: '6d6', conMod: 0 }).dice).toEqual({ hp: 49, formula: '14d6' });
    expect(hpFixes({ hp: 40, formula: '9d8 - 9', conMod: -1 }).dice).toEqual({ hp: 38, formula: '11d8 - 11' });
  });
  test('after either fix the sheet has no hp-formula finding', () => {
    const sheet = { name: 'T', cr: 0.25, hp: 50, hp_formula: '6d6 + 6', ac: 13, pb: 2, stats: { STR: 10, DEX: 10, CON: 12, INT: 10, WIS: 10, CHA: 10 }, sections: {} };
    expect(ruleHit(sheet, 'hp-formula')).toBe(true);
    const f = hpFixes({ hp: sheet.hp, formula: sheet.hp_formula, conMod: 1 });
    for (const fix of [f.dice, f.keep]) expect(ruleHit({ ...sheet, hp: fix.hp, hp_formula: fix.formula }, 'hp-formula')).toBe(false);
  });
  test('nothing is offered when the dice already agree, or the formula cannot be read', () => {
    expect(hpFixes({ hp: 27, formula: '6d6 + 6', conMod: 1 })).toBeNull();
    expect(hpFixes({ hp: 50, formula: 'lots', conMod: 1 })).toBeNull();
    expect(hpFixes({ hp: 50, formula: null, conMod: 1 })).toBeNull();
  });
  test('the 2014 card\'s one field reads and writes back in its own format', () => {
    expect(parseHpLine('110 (15d8 + 45)')).toEqual({ hp: 110, formula: '15d8 + 45' });
    expect(formatHpLine({ hp: 112, formula: '15d8 + 45' })).toBe('112 (15d8 + 45)');
    expect(parseHpLine('7')).toEqual({ hp: 7, formula: null });
  });
});

describe('an attack row and its ability (category 7)', () => {
  const row = (atk, flat, form = 'Melee') => `*${form} Attack Roll:* +${atk}, reach 5 ft. ${avgDice(`1d8 + ${flat}`)} (1d8 + ${flat}) Slashing damage.`;
  const scores = (o) => ({ STR: 10, DEX: 10, CON: 10, INT: 10, WIS: 10, CHA: 10, ...o });
  const infer = (rows, s, opts = {}) => inferAbilities({ rows: rows.map((text, i) => ({ id: i, ...(typeof text === 'string' ? { text } : text) })), scores: scores(s), pb: 2, ...opts });
  test('one ability explains every row', () => {
    expect(infer([row(6, 4)], { STR: 18 }).get(0)).toMatchObject({ ability: 'STR', step: 'sheet:one' });
  });
  test('Constitution is dropped: it is never an attack ability', () => {
    expect(infer([row(5, 3)], { STR: 16, CON: 16 }).get(0)).toMatchObject({ ability: 'STR', step: 'sheet:not-con' });
  });
  test('Strength against Dexterity by the attack form: any melee row is Strength, all ranged is Dexterity', () => {
    expect(infer([row(4, 2), row(4, 2, 'Ranged')], { STR: 14, DEX: 14 }).get(0)).toMatchObject({ ability: 'STR', step: 'sheet:form' });
    expect(infer([row(4, 2, 'Ranged')], { STR: 14, DEX: 14 }).get(0)).toMatchObject({ ability: 'DEX', step: 'sheet:form' });
  });
  test('physical against mental: the physical one without a Spellcasting row; still the user\'s to pick with one', () => {
    expect(infer([row(5, 3)], { STR: 16, CHA: 16 }).get(0)).toMatchObject({ ability: 'STR', step: 'sheet:physical' });
    expect(infer([row(5, 3)], { STR: 16, CHA: 16 }, { hasSpellcasting: true }).get(0)).toEqual({ ability: null, step: 'tied', candidates: ['STR', 'CHA'] });
  });
  test('a mixed sheet is decided row by row', () => {
    const r = infer([row(5, 3), row(4, 2, 'Ranged')], { STR: 16, DEX: 14 });
    expect([r.get(0).ability, r.get(1).ability]).toEqual(['STR', 'DEX']);
    expect(r.get(0).step).toBe('row:one');
  });
  test('a recorded ability wins over inference, and "none" is kept', () => {
    expect(infer([{ text: row(6, 4), recorded: 'DEX' }], { STR: 18 }).get(0)).toMatchObject({ ability: 'DEX', step: 'recorded' });
    expect(infer([{ text: row(6, 4), recorded: 'none' }], { STR: 18 }).get(0)).toMatchObject({ ability: null, none: true });
  });
  test('a row that is not an attack row is not linked', () => {
    expect(infer(['The creature roars.'], { STR: 18 }).size).toBe(0);
  });

  test('after a score change a linked row\'s three numbers follow the new modifier, and the row has no arithmetic finding', () => {
    const text = row(5, 3);
    const r = relinkText(text, { fromMod: 3, toMod: 4, pb: 2 });
    expect(readAttack(r.text)).toMatchObject({ atk: 6, flat: 4 });
    expect(r.note).toEqual({ atk: [5, 6], avg: [7, 8] });
    const sheet = { name: 'T', cr: 2, hp: 45, ac: 13, pb: 2, stats: { STR: 18, DEX: 10, CON: 10, INT: 10, WIS: 10, CHA: 10 }, sections: { Actions: [{ name: 'Claw', text: r.text }] } };
    expect(ruleHit(sheet, 'damage-dice')).toBe(false);
  });
  test('a bonus beyond the ability (a +1 weapon) is kept; a row linked for the first time takes the ability alone', () => {
    expect(readAttack(relinkText(row(6, 4), { fromMod: 3, toMod: 4, pb: 2 }).text)).toMatchObject({ atk: 7, flat: 5 });
    expect(readAttack(relinkText(row(9, 9), { fromMod: null, toMod: 2, pb: 3 }).text)).toMatchObject({ atk: 5, flat: 2 });
  });
  test('the same on a 2014 row, in its own form', () => {
    const t = '*Melee Weapon Attack:* +5 to hit, reach 5 ft., one target. *Hit:* 7 (1d8 + 3) slashing damage.';
    const r = relinkText(t, { fromMod: 3, toMod: 2, pb: 2 });
    expect(r.text).toBe('*Melee Weapon Attack:* +4 to hit, reach 5 ft., one target. *Hit:* 6 (1d8 + 2) slashing damage.');
  });
  test('a row without the attack form is left alone (null), so the card says so', () => {
    expect(relinkText('The creature bites.', { fromMod: 3, toMod: 4, pb: 2 })).toBeNull();
  });

  describe('on the 80 recorded sheets', () => {
    const REC = path.resolve(__dirname, '../../reskin/__tests__/fixtures/recordings');
    const sheets = ['gm40-2026-11-25', 'baseline-2026-11-25'].flatMap((d) => fs.readdirSync(path.join(REC, d)).map((f) => JSON.parse(fs.readFileSync(path.join(REC, d, f), 'utf8')).sheet).filter(Boolean)).map((s) => (s.sections ? s : fromLegacyModel(s)));
    const rowsOf = (m) => Object.entries(m.sections ?? {}).flatMap(([sec, es]) => (es ?? []).map((e) => ({ id: `${sec}/${e.name}`, text: e.text })));
    // re-measured on the forties re-recorded on the business cards (4 December): 117 of 120, 3 left
    test('the measured counts: every sheet has attack rows, 117 of 120 rows are linked, 3 are left to the user', () => {
      let rows = 0; let tied = 0; let withAttacks = 0;
      for (const m of sheets) {
        const res = inferAbilities({ rows: rowsOf(m), scores: m.stats ?? {}, pb: Number(m.pb) || 2, hasSpellcasting: rowsOf(m).some((r) => /\/Spellcasting/.test(r.id)) });
        if (res.size) withAttacks += 1;
        for (const v of res.values()) { rows += 1; if (!v.ability) tied += 1; }
      }
      expect({ sheets: sheets.length, withAttacks, rows, tied }).toEqual({ sheets: 80, withAttacks: 80, rows: 120, tied: 3 });
    });
    test('every attack row moved up a modifier and back returns its exact text', () => {
      let n = 0;
      for (const m of sheets) for (const r of rowsOf(m)) {
        if (!readAttack(r.text)) continue;
        n += 1;
        const up = relinkText(r.text, { fromMod: 3, toMod: 4, pb: 2 });
        expect(relinkText(up.text, { fromMod: 4, toMod: 3, pb: 2 }).text).toBe(r.text);
      }
      expect(n).toBe(120);
    });
  });
});

describe('the fixes on a saved sheet, from the sheet bar', () => {
  test('a printed average is set to its dice', () => {
    expect(fixDamageAverages('20 (2d6 + 3) Slashing damage plus 7 (2d6) Fire damage')).toBe('10 (2d6 + 3) Slashing damage plus 7 (2d6) Fire damage');
  });
  test('hit points land in each shape\'s own fields', () => {
    expect(applySheetFix({ sections: {}, hp: 50, hp_formula: '6d6' }, { kind: 'hp', hp: 21, formula: '6d6' })).toMatchObject({ hp: 21, hp_formula: '6d6' });
    expect(applySheetFix({ hit_points: '110 (15d8 + 45)' }, { kind: 'hp', hp: 112, formula: '15d8 + 45' }).hit_points).toBe('112 (15d8 + 45)');
  });
  test('a damage fix finds its row by the finding\'s place, in either shape, and leaves the sheet it was given untouched', () => {
    const s24 = { sections: { Actions: [{ name: 'Claw', text: '*Melee Attack Roll:* +5, reach 5 ft. 20 (2d6 + 3) Slashing damage.' }] } };
    expect(applySheetFix(s24, { kind: 'damage', loc: { section: 'Actions', entry: 'Claw' } }).sections.Actions[0].text).toContain('10 (2d6 + 3)');
    expect(s24.sections.Actions[0].text).toContain('20 (2d6 + 3)');
    const s14 = { abilities: [{ name: 'Pounce (Bonus Action)', description: 'Hit: 20 (2d6 + 3) slashing damage.' }], actions: [] };
    expect(placeOf2014('Traits', s14.abilities[0])).toEqual({ section: 'Bonus Actions', entry: 'Pounce' });
    expect(applySheetFix(s14, { kind: 'damage', loc: { section: 'Bonus Actions', entry: 'Pounce' } }).abilities[0].description).toContain('10 (2d6 + 3)');
    expect(applySheetFix(s14, { kind: 'damage', loc: { section: 'Actions', entry: 'Nope' } })).toBeNull();
  });
});
