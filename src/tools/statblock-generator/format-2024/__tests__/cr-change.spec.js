/**
 * A CR CHANGE WHILE EDITING (3 December, plans/HANDOFF-edit-mode-round-two-2026-12-03.md, test categories 4 and 5):
 * what moves and by how much, what never moves, and the round trip over every SRD monster and the recorded forties.
 * Values only; no test reads the page's wording.
 */
import fs from 'node:fs';
import path from 'node:path';
import CR_TO_XP from '@/data/cr-to-xp.json';
import { changeCr2024, changeCr2014, moveRowText, crKeyOf, pbAt, CR_KEYS } from '../cr-change.mjs';
import { pbFor } from '../../chassis/chassis.mjs';
import { modOf } from '../edit-help.mjs';
import { PRINT_2014, PRINT_2014_RAW } from '../../reskin/print-2014.mjs';

const SRD52 = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../../../data/srd52-monsters.json'), 'utf8'));
const print2024 = (Array.isArray(SRD52) ? SRD52 : (SRD52.monsters ?? Object.values(SRD52))).filter((m) => m.sections);
const print2014 = PRINT_2014_RAW.filter((x) => PRINT_2014.some((b) => b.name === x.name));
const REC = path.resolve(__dirname, '../../reskin/__tests__/fixtures/recordings');
const forties = ['gm40-2026-11-25', 'baseline-2026-11-25'].flatMap((d) => fs.readdirSync(path.join(REC, d)).map((f) => JSON.parse(fs.readFileSync(path.join(REC, d, f), 'utf8')).sheet).filter(Boolean));

// every attack bonus and save DC on a set of texts, in order (the forms the module moves)
const numbersOf = (texts) => texts.flatMap((t) => [...String(t).matchAll(/Attack(?: Roll)?:\*{0,2}\s*([+-]\d+)|([+-]\d+) to hit with spell attacks|spell save DC (\d+)|Saving Throw\*?:?\*?\s*DC\s+(\d+)|DC\s+(\d+)\s+\w+ saving throw/gi)]
  .map((m) => ({ kind: m[1] || m[2] ? 'attack' : 'dc', v: Number(m[1] ?? m[2] ?? m[3] ?? m[4] ?? m[5]) })));
// every damage expression "N (XdY + Z)", which a CR change never touches
const damageOf = (texts) => texts.flatMap((t) => String(t).match(/\d+ \(\d+d\d+(?:\s*[+-]\s*\d+)?\)/g) ?? []);
const texts2024 = (m) => Object.values(m.sections ?? {}).flat().map((e) => e.text);
const texts2014 = (m) => ['abilities', 'actions', 'legendary_actions', 'reactions'].flatMap((g) => (m[g] ?? []).map((e) => e.description));

describe('4. a CR change moves exactly what it should', () => {
  test('2024: proficiency and XP from the tables; every attack bonus and save DC by the change; proficient saves and skills follow; nothing else', () => {
    const mage = print2024.find((m) => m.name === 'Mage'); // CR 6, proficiency +3
    const { sheet, summary } = changeCr2024(mage, '13', {});
    expect([sheet.pb, sheet.xp, sheet.cr_str, sheet.cr]).toEqual([pbFor(13), CR_TO_XP['13'], '13', 13]);
    const d = pbFor(13) - 3;
    const before = numbersOf(texts2024(mage)); const after = numbersOf(texts2024(sheet));
    expect(after).toEqual(before.map((x) => ({ ...x, v: x.v + d })));
    expect([summary.attacks, summary.dcs]).toEqual([before.filter((x) => x.kind === 'attack').length, before.filter((x) => x.kind === 'dc').length]);
    for (const [ab, v] of Object.entries(mage.saves)) expect([ab, sheet.saves[ab]]).toEqual([ab, v === modOf(mage.stats[ab]) + 3 ? v + d : v]);
    expect(sheet.skills).toBe('Arcana +8, History +8, Perception +6'); // INT +3 and WIS +1, each proficient
    expect([sheet.hp, sheet.ac, sheet.hp_formula, sheet.stats]).toEqual([mage.hp, mage.ac, mage.hp_formula, mage.stats]);
    expect(damageOf(texts2024(sheet))).toEqual(damageOf(texts2024(mage)));
  });
  test('2014: the saving throw and skill lines follow, proficiency is rewritten, damage and scores do not move', () => {
    const mage = print2014.find((m) => m.name === 'Mage'); // CR 6, proficiency +3, INT 17 WIS 12
    const { sheet, summary } = changeCr2014(mage, '1/2', {});
    const d = pbAt('1/2') - 3;
    expect([sheet.proficiency_bonus, crKeyOf(sheet.challenge_rating)]).toEqual([`+${pbAt('1/2')}`, '1/2']);
    expect(numbersOf(texts2014(sheet))).toEqual(numbersOf(texts2014(mage)).map((x) => ({ ...x, v: x.v + d })));
    expect([sheet.saving_throws, sheet.skills]).toEqual(['INT +5, WIS +3', 'Arcana +5, History +5']);
    expect([summary.saves, summary.skills]).toEqual([2, 2]);
    expect(damageOf(texts2014(sheet))).toEqual(damageOf(texts2014(mage)));
    expect([sheet.armor_class, sheet.hit_points, sheet.attributes]).toEqual([mage.armor_class, mage.hit_points, mage.attributes]);
  });
  test('a +1 weapon keeps its +1; an escape DC and a DC in prose are left alone and not counted; a skill that fits neither stays', () => {
    const row = '*Melee Attack Roll:* +7, reach 5 ft. 9 (1d8 + 5) Slashing damage. The target is Grappled (escape DC 14). It must make a DC 12 check.';
    expect(moveRowText(row, 2)).toEqual({ text: row.replace('+7', '+9'), attacks: 1, dcs: 0 });
    const sheet = { ...print2024.find((m) => m.name === 'Mage'), skills: 'Arcana +5, Stealth +9' }; // +5 fits neither for INT +3 at +3
    expect(changeCr2024(sheet, '13', {}).sheet.skills).toBe('Arcana +5, Stealth +9');
  });
  test('when proficiency does not change (CR 5 to 7 is +3 both), no number on the sheet moves', () => {
    const cr5 = print2024.find((m) => m.cr === 5 && Object.values(m.sections).flat().some((e) => /Attack Roll/.test(e.text)));
    const { sheet, summary } = changeCr2024(cr5, '7', {});
    expect([summary.pbFrom, summary.pbTo, summary.attacks, summary.dcs]).toEqual([3, 3, 0, 0]);
    expect(sheet.sections).toEqual(cr5.sections);
  });
});

describe('5. the round trip: up and back returns the same sheet', () => {
  const targets = (key) => ['1/4', '5', '13', '30'].filter((t) => t !== key);
  test.each([
    ['2024 SRD', () => print2024, changeCr2024, (m) => crKeyOf(m.cr_str ?? m.cr)],
    ['2014 SRD', () => print2014, changeCr2014, (m) => crKeyOf(m.challenge_rating)],
    ['the forties', () => forties, (m, k, memo) => (m.sections ? changeCr2024 : changeCr2014)(m, k, memo), (m) => crKeyOf(m.sections ? (m.cr_str ?? m.cr) : m.challenge_rating)],
  ])('%s, to four CRs and back', (which, sheets, change, keyOf) => {
    let n = 0; const failed = [];
    for (const m of sheets()) {
      const key = keyOf(m); if (!key) continue;
      for (const t of targets(key)) {
        const memo = {};
        const there = change(m, t, memo).sheet;
        const back = change(there, key, memo).sheet;
        n += 1;
        if (JSON.stringify(back) !== JSON.stringify(m)) failed.push(`${m.name} via ${t}`);
      }
    }
    expect(failed).toEqual([]);
    expect(n).toBeGreaterThan(which === 'the forties' ? 200 : 900);
  });
  test('two changes in a row and back (CR 13, then 1/2, then the original) return the same sheet', () => {
    for (const m of print2024.slice(0, 120)) {
      const key = crKeyOf(m.cr_str ?? m.cr); const memo = {};
      const a = changeCr2024(m, '13', memo).sheet; const b = changeCr2024(a, '1/2', memo).sheet;
      expect([m.name, JSON.stringify(changeCr2024(b, key, memo).sheet) === JSON.stringify(m)]).toEqual([m.name, true]);
    }
  });
  test('every CR in the table has a proficiency and XP', () => {
    for (const k of CR_KEYS) { expect(pbAt(k)).toBeGreaterThanOrEqual(2); expect(CR_TO_XP[k]).toBeGreaterThan(0); }
  });
});

test('the CR list runs lowest first: 0, 1/8, 1/4, 1/2, 1 … 30', () => {
  expect(CR_KEYS.slice(0, 6)).toEqual(['0', '1/8', '1/4', '1/2', '1', '2']);
  expect(CR_KEYS.at(-1)).toBe('30');
});

// THE CASE THAT STARTED THE CASTER CAVEAT (3 December): raising a caster's CR used to blank its Offense
test('moved to CR 18, no sheet whose Offense was readable at its own CR loses it (both SRDs and the forties)', async () => {
  const { balanceCheck } = await import('../balance-check.mjs');
  const lost = []; let n = 0;
  const sheets = [...print2024.map((s) => ['2024', s]), ...print2014.map((s) => ['2014', s]), ...forties.map((s) => [s.sections ? '2024' : '2014', s])];
  for (const [ed, s] of sheets) {
    const key = crKeyOf(s.sections ? (s.cr_str ?? s.cr) : s.challenge_rating);
    if (!key || key === '18') continue;
    if (!balanceCheck(s, { edition: ed }).badges.offense) continue;
    n += 1;
    const moved = (s.sections ? changeCr2024 : changeCr2014)(s, '18', {}).sheet;
    if (!balanceCheck(moved, { edition: ed }).badges.offense) lost.push(`${s.name} (CR ${key})`);
  }
  expect(lost).toEqual([]);
  expect(n).toBeGreaterThan(600);
});
