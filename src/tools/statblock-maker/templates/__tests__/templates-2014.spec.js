/**
 * CREATURE TEMPLATES IN 2014 RULES (the 2014 templates order, 15 December 2026;
 * plans/HANDOFF-maker-2014-templates-order-2026-12-15.md). The guard: every card at every CR, opened in 2014 rules, is a
 * 2014 sheet in 2014 wording on the engine's 2014 numbers, read by the 2014 check no worse than its 2024 twin is read by
 * the 2024 check. A new card or row that the grammar pass cannot finish, with no hand-written 2014 sentence, fails it.
 * Behaviour on finished sheets only; no test reads a sentence we wrote.
 */
import { sheetFromTemplate, fillBlank, blanksOf, editionOfTemplate, healTemplateNames, CONDITION_CHOICES } from '../template-sheet.mjs';
import { CONDITIONS } from '@/tools/statblock-generator/reskin/facts.mjs';
import { premade2014, PREMADE_2014 } from '../template-2014.mjs';
import { pickDonor, scaleDonor } from '@/tools/statblock-generator/reskin/scale.mjs';
import { LINES } from '@/tools/statblock-generator/reskin/route.mjs';
import { fromLegacyModel } from '@/tools/statblock-generator/format-2024/generate.mjs';
import { lintStatblock } from '@/tools/statblock-generator/format-2024/lint.mjs';
import { balanceCheck } from '@/tools/statblock-generator/format-2024/balance-check.mjs';
import { changeCr2014 } from '@/tools/statblock-generator/format-2024/cr-change.mjs';
import { whatFits } from '../what-fits.mjs';
import { novasOf } from '@/tools/statblock-generator/reskin/damage-read.mjs';

const CRS = Array.from({ length: 30 }, (_, i) => i + 1);
const bare = (n) => String(n ?? '').replace(/ \(.*$/, '');
const rows14 = (s) => [...(s.abilities ?? []), ...(s.actions ?? []), ...(s.reactions ?? []), ...(s.legendary_actions ?? [])];
const side = (v) => (v === 'far-below' ? 'below' : v === 'far-above' ? 'above' : v);
// a 2024 label left in a 2014 row (the 2024 attack and save labels, 2024's condition grammar, 2024's area word)
const LABEL_2024 = /Attack Roll:|Saving Throw\*|\*Failure|\*Success|has the \w+ condition|Emanation/;

let quiet;
beforeAll(() => { quiet = [jest.spyOn(console, 'log').mockImplementation(() => {}), jest.spyOn(console, 'warn').mockImplementation(() => {})]; });
afterAll(() => quiet.forEach((s) => s.mockRestore()));

// AT THE EDGE OF THE REBUILT 2014 DAMAGE BAND (27 December). The homebrew order's rebuild narrowed the 2014 band and
// left five 2014 cards just past an edge their 2024 twins are inside; the upcast order's rebuild (the same day) widened
// it to 0.56–1.38 of typical and four are inside again. One remains, its damage unchanged: 148 against 146.6.
// LEFT AS IT IS (Kenji gave Fable the call, 27 December): it is 1% past an edge that moved twice in one day as the reads
// improved, and a template's scaling is the generator's engine (`scaleDonor`), not worth touching for a point. Look again
// only if it is still outside after the reads have settled; never widen this list to make a rebuild pass.
// KENJI'S RULING (28 December: "what's wrong with an aspect being slightly over if overall is fine?"): accepted. Every one of
// these cards still reads "on target" overall. From the Multiattack routine order: with the published Multiattacks read right, the 2014
// damage band narrowed (high edge 1.38 → 1.33 of typical; CR 5 typical 29 → 26), and these 2014 template cards now read
// just over on damage where their 2024 twins read inside. The cards did not change; the band did.
// The gaps order, later the same night: the 2014 CR 4 damage typical fell 24 → 22 (the Lamia's Claws corrected in the SRD 5.1
// file), and the 2014 defender at CR 4 now reads "runs a little hot" overall. Kenji: "accept it".
const BAND_NARROWED_2014 = ['brute-charger at CR 5', 'skirmisher at CR 8', 'skirmisher-mounted at CR 5', 'skirmisher-mounted at CR 8',
  'skirmisher-hurler at CR 5', 'skirmisher-hurler at CR 8', 'skirmisher-winged at CR 5', 'skirmisher-winged at CR 8', 'dragon at CR 5',
  'dragon at CR 8', 'dragon at CR 15', 'dragon at CR 16'].map((w) => `${w} dpr`);
const AT_THE_EDGE_2014 = new Set(['caster-warpriest at CR 17 dpr', ...BAND_NARROWED_2014]);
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
        if (AT_THE_EDGE_2014.has(`${where} ${k}`)) continue;
        const a = side(stat(b24, k).verdict); const b = side(stat(b14, k).verdict);
        expect([where, k, a === 'in' ? b === 'in' : b === 'in' || b === a]).toEqual([where, k, true]);
      }
    }
  });
});

describe('a limited row prints its limit, in both editions, and only there (found 15 December; the final pass)', () => {
  // 345 of 720 template sheets printed "Area Nova" for a row the check counted as Recharge 5-6: the GM saw an area attack
  // usable every turn. The limit is in the name, as print and the generator write it, and nowhere else.
  const dpr = (s, ed) => balanceCheck(s, { edition: ed }).stats.find((x) => x.key === 'dpr').value;
  test('every row the template limits carries the limit in its name, every card at every CR, 2024 and 2014; no row keeps a hidden field', () => {
    const missing = [];
    let limited = 0;
    for (const l of LINES) for (const cr of CRS) {
      const scaledRows = Object.values(scaleDonor(pickDonor(cr, l.style ?? null, l.family), cr, {}).sections).flat().filter((r) => !r.wildcard_slot);
      const s24 = sheetFromTemplate(l.id, cr); const s14 = sheetFromTemplate(l.id, cr, { edition: '2014' });
      const rows24 = Object.values(s24.sections).flat();
      expect([l.id, cr, rows24.filter((r) => 'gate' in r).length, rows14(s14).filter((r) => 'gate' in r).length]).toEqual([l.id, cr, 0, 0]);
      for (const r of scaledRows) {
        if (!r.gate || !/Recharge|\/Day/.test(r.gate)) continue;
        limited += 1;
        if (!rows24.some((x) => bare(x.name) === bare(r.name) && x.name.includes(`(${r.gate})`))) missing.push(`2024 ${l.id}@${cr} ${r.name}`);
        if (!rows14(s14).some((x) => bare(x.name).replace(/^Wounded/, 'Bloodied') === bare(r.name).replace(/^Wounded/, 'Bloodied') && x.name.includes(`(${r.gate})`))) missing.push(`2014 ${l.id}@${cr} ${r.name}`);
      }
    }
    expect(limited).toBeGreaterThan(0);
    expect(missing).toEqual([]);
  });
  test('a sheet saved before 15 December (a hidden field, no limit in the name) loads with the limit in the name and no field', () => {
    const fresh = sheetFromTemplate('brute', 20);
    const old = JSON.parse(JSON.stringify(fresh));
    const area = old.sections.Actions.find((r) => r.name.startsWith('Area Nova'));
    area.gate = 'Recharge 5-6'; area.name = 'Area Nova';
    expect(healTemplateNames(old)).toBe(true);
    expect(old).toEqual(fresh);
  });
  test('a GM who then removes the limit from the name keeps the edit: a second load leaves it, and the check reads an every-turn action', () => {
    const sheet = sheetFromTemplate('brute', 20);
    const before = dpr(sheet, '2024');
    sheet.sections.Actions.find((r) => r.name.startsWith('Area Nova')).name = 'Area Nova';
    expect(healTemplateNames(sheet)).toBe(false);
    expect(sheet.sections.Actions.some((r) => r.name === 'Area Nova')).toBe(true);
    // the check no longer reads it as a limited action (its figure moves from the limited reading)
    expect(novasOf(sheet).map((n) => n.name)).not.toContain('Area Nova');
    expect(dpr(sheet, '2024')).not.toBe(before);
  });
});

describe('the condition blank: every condition it offers, in every sentence that holds it', () => {
  // print never times Prone (0 of 55 SRD 5.2.1 rows that knock a target prone); every other choice keeps the duration
  const texts = (s) => (s.sections ? Object.values(s.sections).flat().map((r) => r.text) : rows14(s).map((r) => r.description));
  const TIMED = /until the (?:end|start) of [^.]*?turn/i;
  const sentenceWith = (t, word) => t.split(/(?<=\.)\s+/).find((x) => x.toLowerCase().includes(word)) ?? '';
  // the 2014 check reads each choice's sheet; at five CRs, as each CR writes the same sentences with other numbers
  const LINT_CRS = new Set([1, 5, 10, 20, 30]);
  test('the blank offers every condition but Exhaustion (levels) and Grappled (an escape DC)', () => {
    expect([...CONDITION_CHOICES].sort()).toEqual(CONDITIONS.filter((c) => c !== 'Exhaustion' && c !== 'Grappled').sort());
  });
  test('every card at every CR, both editions: Prone carries no duration; every other choice keeps it; the 2014 sheet reads clean', () => {
    let rowsWithBlank = 0;
    for (const l of LINES) for (const cr of CRS) for (const ed of ['2024', '2014']) {
      const s = sheetFromTemplate(l.id, cr, { edition: ed });
      const at = texts(s).map((t, i) => (t.includes('[condition]') && TIMED.test(t) ? i : -1)).filter((i) => i >= 0);
      if (!at.length) continue;
      rowsWithBlank += at.length;
      for (const c of CONDITION_CHOICES) {
        const filled = fillBlank(s, { kind: 'condition', value: c });
        const out = texts(filled);
        // row by row: the sentence naming the condition has a duration unless it is Prone
        for (const i of at) {
          const sentence = sentenceWith(out[i], c.toLowerCase());
          expect([l.id, cr, ed, i, c, !!sentence, TIMED.test(sentence)]).toEqual([l.id, cr, ed, i, c, true, c !== 'Prone']);
          expect([l.id, cr, ed, i, c, out[i].includes('[condition]')]).toEqual([l.id, cr, ed, i, c, false]);
        }
        if (ed === '2014' && LINT_CRS.has(cr)) {
          const own = lintStatblock(fromLegacyModel(filled), { edition: '2014' }).findings.filter((f) => /in-2014$/.test(f.rule));
          expect([l.id, cr, c, own.map((f) => f.message)]).toEqual([l.id, cr, c, []]);
        }
      }
    }
    expect(rowsWithBlank).toBeGreaterThan(0);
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
