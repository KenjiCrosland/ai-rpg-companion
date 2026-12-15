/**
 * CREATURE TEMPLATES IN 2014 RULES (the 2014 templates order, 15 December 2026;
 * plans/HANDOFF-maker-2014-templates-order-2026-12-15.md). The guard: every card at every CR, opened in 2014 rules, is a
 * 2014 sheet in 2014 wording on the engine's 2014 numbers, read by the 2014 check no worse than its 2024 twin is read by
 * the 2024 check. A new card or row that the grammar pass cannot finish, with no hand-written 2014 sentence, fails it.
 * Behaviour on finished sheets only; no test reads a sentence we wrote.
 */
import { sheetFromTemplate, fillBlank, blanksOf, editionOfTemplate, healTemplateNames } from '../template-sheet.mjs';
import { premade2014, PREMADE_2014 } from '../template-2014.mjs';
import { pickDonor, scaleDonor } from '@/tools/statblock-generator/reskin/scale.mjs';
import { LINES } from '@/tools/statblock-generator/reskin/route.mjs';
import { fromLegacyModel } from '@/tools/statblock-generator/format-2024/generate.mjs';
import { lintStatblock } from '@/tools/statblock-generator/format-2024/lint.mjs';
import { balanceCheck } from '@/tools/statblock-generator/format-2024/balance-check.mjs';
import { changeCr2014 } from '@/tools/statblock-generator/format-2024/cr-change.mjs';
import { whatFits } from '../what-fits.mjs';

const CRS = Array.from({ length: 30 }, (_, i) => i + 1);
const bare = (n) => String(n ?? '').replace(/ \(.*$/, '');
const rows14 = (s) => [...(s.abilities ?? []), ...(s.actions ?? []), ...(s.reactions ?? []), ...(s.legendary_actions ?? [])];
const side = (v) => (v === 'far-below' ? 'below' : v === 'far-above' ? 'above' : v);
// a 2024 label left in a 2014 row (the 2024 attack and save labels, 2024's condition grammar, 2024's area word)
const LABEL_2024 = /Attack Roll:|Saving Throw\*|\*Failure|\*Success|has the \w+ condition|Emanation/;

let quiet;
beforeAll(() => { quiet = [jest.spyOn(console, 'log').mockImplementation(() => {}), jest.spyOn(console, 'warn').mockImplementation(() => {})]; });
afterAll(() => quiet.forEach((s) => s.mockRestore()));

describe('every card at every CR, in 2014 rules', () => {
  test.each(LINES.map((l) => [l.id]))('%s, CR 1 to 30', (lineId) => {
    const line = LINES.find((l) => l.id === lineId);
    for (const cr of CRS) {
      const s14 = sheetFromTemplate(lineId, cr, { edition: '2014' });
      const s24 = sheetFromTemplate(lineId, cr);
      const where = `${lineId} at CR ${cr}`;
      // a 2014 sheet: the 2014 page shape, marked as a 2014 template
      expect([where, s14.format, !!s14.sections, editionOfTemplate(s14)]).toEqual([where, '2014', false, '2014']);
      // its wording: no 2014 finding the 2024 twin does not also raise (row names, which the GM renames, set aside that way)
      const k24 = new Set(lintStatblock(s24, { edition: '2024' }).findings.map((f) => `${f.rule}|${bare(f.loc?.entry)}`));
      const own = lintStatblock(fromLegacyModel(s14), { edition: '2014' }).findings.filter((f) => !k24.has(`${f.rule}|${bare(f.loc?.entry)}`));
      expect([where, own.map((f) => f.message)]).toEqual([where, []]);
      expect([where, rows14(s14).filter((r) => LABEL_2024.test(r.description)).map((r) => r.name)]).toEqual([where, []]);
      // its numbers: the engine's 2014 scaling, not the 2024 twin's
      const scaled = scaleDonor(pickDonor(cr, line.style ?? null, line.family), cr, { edition: '2014' });
      const b14 = balanceCheck(s14, { edition: '2014' });
      const stat = (b, k) => b.stats.find((x) => x.key === k);
      expect([where, Number.parseInt(s14.armor_class, 10), stat(b14, 'atk').value]).toEqual([where, scaled.ac, scaled.atk]);
      expect([where, Math.abs(Number.parseInt(s14.hit_points, 10) - scaled.hp) <= Math.max(6, scaled.hp * 0.05)]).toEqual([where, true]);
      // no arithmetic finding, and no verdict worse than the 2024 twin's: in where it is in, else in or the same side
      expect([where, b14.arithmetic]).toEqual([where, []]);
      const b24 = balanceCheck(s24, { edition: '2024' });
      for (const k of ['hp', 'ac', 'atk', 'dc', 'dpr']) {
        const a = side(stat(b24, k).verdict); const b = side(stat(b14, k).verdict);
        expect([where, k, a === 'in' ? b === 'in' : b === 'in' || b === a]).toEqual([where, k, true]);
      }
    }
  });
});

describe('a limited row prints its limit, in both editions (found by this order, 15 December)', () => {
  // 345 of 720 template sheets printed "Area Nova" for a row the check counted as Recharge 5-6: the GM saw an area attack
  // usable every turn. The limit is in the name now, as print and the generator write it.
  test('every row with a recorded limit carries it in its name, every card at every CR, 2024 and 2014', () => {
    const missing = [];
    let limited = 0;
    for (const l of LINES) for (const cr of CRS) {
      const s24 = sheetFromTemplate(l.id, cr);
      for (const r of Object.values(s24.sections).flat()) if (r.gate) { limited += 1; if (!String(r.name).includes(`(${r.gate})`) && !/\(/.test(r.name)) missing.push(`${l.id}@${cr} ${r.name}`); }
      const s14 = sheetFromTemplate(l.id, cr, { edition: '2014' });
      const names14 = rows14(s14).map((r) => r.name);
      for (const r of Object.values(s24.sections).flat()) if (r.gate && /Recharge|\/Day/.test(r.gate) && !names14.some((n) => n.startsWith(bare(r.name)) && n.includes(`(${r.gate})`))) missing.push(`2014 ${l.id}@${cr} ${r.name}`);
    }
    expect(limited).toBeGreaterThan(0);
    expect(missing).toEqual([]);
  });
  test('a saved template sheet from before gets its limits on load, and nothing else changes', () => {
    const fresh = sheetFromTemplate('brute', 20);
    const old = JSON.parse(JSON.stringify(fresh));
    for (const r of Object.values(old.sections).flat()) if (r.gate) r.name = r.name.replace(/ \([^)]*\)$/, '');
    expect(Object.values(old.sections).flat().some((r) => r.name === 'Area Nova')).toBe(true);
    expect(healTemplateNames(old)).toBe(true);
    expect(old).toEqual(fresh);
    expect(healTemplateNames(old)).toBe(false);
  });
});

describe('the hand-written 2014 sentences', () => {
  test('each one carries every number of its 2024 sentence, in a sentence the 2014 check reads clean', () => {
    for (const [from, to] of Object.entries(PREMADE_2014)) {
      const slots = (from.match(/#/g) ?? []).length;
      const used = new Set([...to.matchAll(/\{(\d+)\}/g)].map((m) => Number(m[1])));
      expect([from.slice(0, 40), [...used].sort((a, b) => a - b)]).toEqual([from.slice(0, 40), Array.from({ length: slots }, (_, i) => i)]);
      const sample = from.replace(/#/g, () => '7');
      expect(premade2014(sample)).not.toMatch(/\{\d+\}/);
    }
  });
});

describe('a 2014 template in the editor', () => {
  const s = () => sheetFromTemplate('brute-grappler', 8, { edition: '2014' });
  test('its blanks are found and filled in 2014 prose', () => {
    const sheet = s();
    const kinds = blanksOf(sheet).map((b) => b.kind);
    expect(kinds).toContain('damage_type');
    const filled = fillBlank(sheet, { kind: 'damage_type', value: 'Fire' });
    expect(blanksOf(filled).find((b) => b.kind === 'damage_type')?.left ?? 0).toBe(0);
    expect(rows14(filled).some((r) => /fire damage/.test(r.description))).toBe(true);
    expect(rows14(filled).some((r) => /Fire damage/.test(r.description))).toBe(false);
  });
  test('"No second type" swaps a row to its one-type 2014 sentence', () => {
    const sheet = s();
    const out = fillBlank(sheet, { kind: 'damage_type_2', value: 'none' });
    expect(rows14(out).some((r) => r.description.includes('[second damage type]'))).toBe(false);
    expect(rows14(out).filter((r) => /Melee Weapon Attack/.test(r.description)).length).toBeGreaterThan(0);
  });
  // the fix buttons sit beside an arithmetic finding only; the guard above holds that a fresh 2014 sheet has none at any CR
  test('a CR change and back is no change', () => {
    const sheet = s();
    const memo = {};
    const { sheet: there } = changeCr2014(sheet, '12', memo);
    expect(there.challenge_rating).not.toBe(sheet.challenge_rating);
    const { sheet: back } = changeCr2014(there, '8', memo);
    for (const k of ['challenge_rating', 'proficiency_bonus', 'saving_throws', 'skills', 'senses', 'armor_class', 'hit_points']) expect([k, back[k]]).toEqual([k, sheet[k]]);
    expect(rows14(back).map((r) => r.description)).toEqual(rows14(sheet).map((r) => r.description));
  });
  test('the signature slot reads the 2014 check: some room on a fresh sheet', () => {
    const fits = whatFits(s());
    expect(fits.everyRound).toBeGreaterThan(0);
    expect(fits.rechargeArea).toBeGreaterThan(0);
  });
});
