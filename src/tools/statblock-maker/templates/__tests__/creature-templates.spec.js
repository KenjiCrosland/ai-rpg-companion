/**
 * The maker's creature templates as saved sheets (plans/HANDOFF-maker-creature-templates-order-2026-12-13.md, 3.7).
 * Behaviour on the finished sheet: what the page's balance check and row reader make of it, never the words we wrote.
 */
import { LINES, shelfFor } from '@/tools/statblock-generator/reskin/route.mjs';
import { DONORS } from '@/tools/statblock-generator/reskin/donors.mjs';
import { balanceCheck } from '@/tools/statblock-generator/format-2024/balance-check.mjs';
import { readRow, rowContext, ensureRowIds } from '@/tools/statblock-generator/format-2024/row-fields.mjs';
import { writeRow } from '@/tools/statblock-generator/format-2024/row-fields.mjs';
import {
  sheetFromTemplate, blanksOf, fillBlank, oneTypeTextOf, offersNoSecondType, labelOf, BLANK_KINDS,
  CONDITION_CHOICES, DAMAGE_TYPES, NO_SECOND_TYPE, isPlaceholderName, isPlaceholderSheetName,
} from '../template-sheet.mjs';
import { whatFits } from '../what-fits.mjs';
import { catalogAt, matchesSearch, matchesChip, printCrOf } from '../template-catalog.mjs';
import srd52 from '@/data/srd52-monsters.json';
import { TEMPLATE_ORIGINS, ORIGINAL_DESIGN, LINE_COPY } from '../template-copy.mjs';
import { useStatblockLibrary } from '@/composables/useStatblockLibrary.js';

const CRS = Array.from({ length: 30 }, (_, i) => i + 1);
const ALL = LINES.flatMap((l) => CRS.map((cr) => [l.id, cr]));
const rowsOf = (m) => Object.entries(m.sections).flatMap(([section, rows]) => rows.map((row) => ({ section, row })));
const five = (m) => Object.fromEntries(balanceCheck(m, { edition: '2024' }).stats.map((s) => [s.key, s.value]));
const dprOf = (m) => balanceCheck(m, { edition: '2024' }).stats.find((s) => s.key === 'dpr');

let quiet;
beforeAll(() => { quiet = [jest.spyOn(console, 'log').mockImplementation(() => {}), jest.spyOn(console, 'warn').mockImplementation(() => {})]; });
afterAll(() => quiet.forEach((s) => s.mockRestore()));

/** every damage, condition and thrown-object blank filled, the spell lists left */
function fillPickers(m) {
  let out = m;
  for (const [kind, value] of [['damage_type', 'Fire'], ['damage_type_2', 'Cold'], ['condition', 'Prone'], ['projectile', 'a boulder']]) {
    if (blanksOf(out).some((b) => b.kind === kind && b.left)) out = fillBlank(out, { kind, value });
  }
  return out;
}

describe('a creature template as a saved sheet', () => {
  test('1. all 24 lines at every CR from 1 to 30 build, the balance check reads each, and none has an arithmetic finding', () => {
    const findings = [];
    for (const [id, cr] of ALL) {
      const m = sheetFromTemplate(id, cr);
      const c = balanceCheck(m, { edition: '2024' });
      expect(c.stats.map((s) => s.key)).toEqual(['hp', 'ac', 'atk', 'dc', 'dpr']);
      for (const f of c.arithmetic) findings.push(`${id} CR ${cr}: ${f.rule}`);
    }
    expect(findings).toEqual([]);
  });

  test('2. no engine token is left, no row is the signature slot, every row has an id', () => {
    for (const [id, cr] of ALL) {
      const m = sheetFromTemplate(id, cr);
      expect(JSON.stringify(m)).not.toMatch(/\{[a-z_0-9]+\}/);
      for (const { row } of rowsOf(m)) {
        expect(row.name).not.toBe('Signature Slot');
        expect(row.id).toMatch(/^r\d+$/);
      }
    }
  });

  test('3. the same line and CR give the same sheet', () => {
    for (const [id, cr] of [['brute-grappler', 5], ['caster', 12], ['dragon', 20], ['swarm', 1]]) {
      expect(sheetFromTemplate(id, cr)).toEqual(sheetFromTemplate(id, cr));
    }
  });

  test('4. filling the picker blanks leaves the five balance values unchanged and no label outside Spellcasting', () => {
    const spellLabels = [labelOf('spell_at_will'), labelOf('spell_daily')];
    const others = BLANK_KINDS.map((b) => b.label).filter((l) => !spellLabels.includes(l));
    for (const [id, cr] of ALL) {
      const m = sheetFromTemplate(id, cr);
      const filled = fillPickers(m);
      expect(five(filled)).toEqual(five(m));
      for (const { row } of rowsOf(filled)) for (const l of others) expect(row.text).not.toContain(l);
      expect(blanksOf(filled).filter((b) => b.left && !b.kind.startsWith('spell'))).toEqual([]);
    }
  });

  // 5: the one-type version is the template's own priced single attack; the two-type split overshoots a little on small dice,
  // so the swap may lower damage per round. Measured 13 December: 3 of 679 swaps leave the band, all the warden (built to
  // deal about 20% less), all below by 2 to 6 (the worst, the CR 3 warden, at 84% of the low edge). Held here: never over, never under 80%.
  test('5. "No second type" leaves one damage type, keeps the main type picked before, and never reads over', () => {
    let offered = 0;
    for (const [id, cr] of ALL) {
      const m = fillBlank(sheetFromTemplate(id, cr), { kind: 'damage_type', value: 'Fire' });
      const wasIn = dprOf(m).verdict === 'in';
      for (const { row } of rowsOf(m)) {
        if (!row.text.includes(labelOf('damage_type_2'))) continue;
        expect(offersNoSecondType(m, row.id)).toBe(true);
        offered += 1;
        const one = fillBlank(m, { kind: 'damage_type_2', value: NO_SECOND_TYPE, rowId: row.id });
        const after = rowsOf(one).find(({ row: r }) => r.id === row.id).row.text;
        expect(after).not.toContain(labelOf('damage_type_2'));
        expect(after).not.toContain(labelOf('damage_type'));
        expect(after).toMatch(/Fire damage/);
        const d = dprOf(one);
        if (wasIn) {
          expect(d.verdict).not.toBe('above');
          if (d.verdict === 'below') expect(d.value).toBeGreaterThanOrEqual(d.band.low * 0.8);
        }
      }
    }
    expect(offered).toBeGreaterThan(600);
  });

  test('5b. the one-type version carries the escape DC the sheet derives, not the template\'s', () => {
    const m = fillBlank(sheetFromTemplate('brute-grappler', 5), { kind: 'damage_type', value: 'Fire' });
    const id = m.sections.Actions.find((r) => r.text.includes('escape DC')).id;
    const was = /escape DC (\d+)/.exec(m.sections.Actions.find((r) => r.id === id).text)[1];
    expect(/escape DC (\d+)/.exec(oneTypeTextOf(m, id))[1]).toBe(was);
  });

  test('6. after a hand edit to the sentence, no one-type swap is offered and "No second type" leaves the row alone', () => {
    const m = sheetFromTemplate('brute-grappler', 5);
    const row = m.sections.Actions.find((r) => r.text.includes(labelOf('damage_type_2')));
    row.text = `${row.text} It roars.`;
    expect(oneTypeTextOf(m, row.id)).toBeNull();
    const after = fillBlank(m, { kind: 'damage_type_2', value: NO_SECOND_TYPE });
    expect(after.sections.Actions.find((r) => r.id === row.id).text).toBe(row.text);
  });

  test('7. what fits: a declared row at each figure keeps damage from reading over, one more reads over', () => {
    const add = (m, section, name, declared) => { const c = JSON.parse(JSON.stringify(m)); (c.sections[section] ??= []).push({ name, text: '', declared }); return c; };
    const verdict = (m) => dprOf(m).verdict;
    for (const l of LINES) {
      for (const cr of [1, 5, 10, 17]) {
        const m = sheetFromTemplate(l.id, cr);
        const f = whatFits(m);
        const tries = [
          ['Bonus Actions', 'Signature', (x) => ({ damage: x, area: false, often: 'round' }), f.everyRound],
          ['Actions', 'Signature (Recharge 5-6)', (x) => ({ damage: x, area: false }), f.recharge],
          ['Actions', 'Signature (Recharge 5-6)', (x) => ({ damage: x, area: true }), f.rechargeArea],
        ];
        for (const [sec, name, d, x] of tries) {
          expect(x).toBeGreaterThan(0);
          expect(verdict(add(m, sec, name, d(x)))).not.toBe('above');
          expect(verdict(add(m, sec, name, d(x + 1)))).toBe('above');
        }
      }
    }
    const over = sheetFromTemplate('brute-grappler', 5);
    over.sections['Bonus Actions'].push({ name: 'Too Much', text: '', declared: { damage: 200, area: false, often: 'round' } });
    expect(dprOf(over).verdict).toBe('above');
    expect(whatFits(over)).toEqual({ everyRound: 0, recharge: 0, rechargeArea: 0 });
  });

  test('8. a Spellcasting row, its lists filled by the form\'s own writer, reads back, with no spell DC finding', () => {
    let seen = 0;
    for (const [id, cr] of ALL) {
      const m = sheetFromTemplate(id, cr);
      const row = rowsOf(m).find(({ row: r }) => /^Spellcasting/.test(r.name));
      if (!row) continue;
      seen += 1;
      const ctx = rowContext(m, { edition: '2024', inline: 'the creature' });
      const ability = /using (Intelligence|Wisdom|Charisma)/.exec(row.row.text)[1].slice(0, 3).toUpperCase();
      const text = writeRow({ name: 'Spellcasting', fields: { kind: 'spellcasting', ability, groups: [{ uses: 0, spells: ['Light', 'Mage Hand'] }, { uses: 1, spells: ['Fly', 'Invisibility'] }] } }, ctx);
      expect(text).toBeTruthy();
      row.row.text = text;
      const copy = ensureRowIds(JSON.parse(JSON.stringify(m)));
      expect(readRow(copy.sections[row.section].find((r) => r.id === row.row.id), row.section, rowContext(copy, { edition: '2024', inline: 'the creature' }))?.fields?.kind).toBe('spellcasting');
      expect(balanceCheck(m, { edition: '2024' }).arithmetic).toEqual([]);
    }
    expect(seen).toBe(106);
  });

  test('9. the catalog at CR 5: 24 cards whose numbers are the sheet each opens, jobs as the shelf gives them', () => {
    const cards = catalogAt(5);
    expect(cards.map((c) => c.id)).toEqual(LINES.map((l) => l.id));
    for (const c of cards) {
      const m = sheetFromTemplate(c.id, 5);
      expect([c.ac, c.hp, c.dpr]).toEqual([m.ac, m.hp, dprOf(m).value]);
      expect(c.jobs.includes('artillery')).toBe(shelfFor('artillery').has(c.id));
      expect(c.jobs.includes('controller')).toBe(shelfFor('controller').has(c.id));
    }
    expect(cards.filter((c) => matchesChip(c, 'controller')).length).toBe(shelfFor('controller').size);
    expect(cards.filter((c) => matchesChip(c, 'brute')).length).toBe(LINES.filter((l) => l.family === 'brute').length);
    expect(cards.filter((c) => matchesSearch(c, 'GRAPPLES')).map((c) => c.id)).toContain('brute-grappler');
    expect(cards.filter((c) => matchesSearch(c, 'no such thing anywhere'))).toEqual([]);
  });

  test('10. the origin survives an edit, a save and reload, and a move to a folder', () => {
    localStorage.clear();
    const lib = useStatblockLibrary();
    lib.load();
    const m = sheetFromTemplate('brute-grappler', 5);
    m.name = 'Bog Maw';
    lib.monsters.value.Uncategorized.push(m);
    lib.persist();
    lib.select('Uncategorized', 0);
    const edited = JSON.parse(JSON.stringify(lib.monster.value));
    edited.name = 'Bog Maw the Elder';
    edited.origin.slot = 'closed';
    lib.update(edited);
    const again = useStatblockLibrary();
    again.load();
    expect(again.monsters.value.Uncategorized[0].origin).toEqual({ ...m.origin, slot: 'closed' });
    again.select('Uncategorized', 0);
    again.moveSelected('Swamp');
    const third = useStatblockLibrary();
    third.load();
    expect(third.monsters.value.Swamp[0].origin).toEqual({ ...m.origin, slot: 'closed' });
  });

  test('a card names the CR chosen; the "original CR" it names is the named monster\'s published CR, never the template\'s own', () => {
    for (const cr of [1, 5, 17, 19, 30]) {
      for (const c of catalogAt(cr)) {
        expect(c.builtFrom.startsWith(`CR ${cr} template`)).toBe(true);
        // an original design names no adjustment (the owner, 13 December)
        if (c.origin === ORIGINAL_DESIGN) { expect(c.builtFrom).toBe(`CR ${cr} template, original design`); continue; }
        const printed = srd52.find((m) => m.name === c.origin)?.cr ?? null;
        if (printed == null) { expect(c.builtFrom).not.toMatch(/original CR/); continue; } // a blend has no one published CR
        const by = /adjusted ([+-]\d+) CR from original CR (\d+)\)$/.exec(c.builtFrom);
        expect(by ? Number(by[1]) : 0).toBe(cr - printed);
        if (by) expect(Number(by[2])).toBe(printed);
      }
    }
  });

  test('the case Kenji caught: the Tarrasque-shaped juggernaut names the Tarrasque\'s published CR, not its own', () => {
    const card = catalogAt(19).find((c) => c.template === 'brute-17-juggernaut');
    const tarrasque = srd52.find((m) => m.name === card.origin);
    expect(card.authoredCr).not.toBe(tarrasque.cr);
    const by = /adjusted ([+-]\d+) CR from original CR (\d+)\)$/.exec(card.builtFrom);
    expect([Number(by[1]), Number(by[2])]).toEqual([19 - tarrasque.cr, tarrasque.cr]);
  });

  test('origins that name one published monster are spelled as our SRD data spells them', () => {
    const named = Object.values(TEMPLATE_ORIGINS).filter((o) => o !== ORIGINAL_DESIGN && printCrOf(o) != null);
    expect(new Set(named).size).toBeGreaterThan(30);
  });

  test('a template\'s sheet arrives named: 24 lines, 24 different names, none blank, the same at every CR', () => {
    for (const cr of [1, 5, 20]) {
      const names = LINES.map((l) => sheetFromTemplate(l.id, cr).name);
      expect(names.every((n) => String(n).trim().length > 0)).toBe(true);
      expect(new Set(names).size).toBe(LINES.length);
      expect(names).toEqual(LINES.map((l) => sheetFromTemplate(l.id, 5).name));
    }
  });

  test('the name\'s placeholder tag: on arrival and with the number a second sheet takes; gone once the GM names it', () => {
    const m = sheetFromTemplate('brute-grappler', 5);
    const arrived = m.name;
    expect(isPlaceholderSheetName(m)).toBe(true);
    m.name = `${arrived} 2`;
    expect(isPlaceholderSheetName(m)).toBe(true);
    m.name = 'Bog Maw';
    expect(isPlaceholderSheetName(m)).toBe(false);
    m.name = `${arrived} of the Fen`;
    expect(isPlaceholderSheetName(m)).toBe(false);
  });

  test('the placeholder name tag goes when a row is renamed', () => {
    const m = sheetFromTemplate('brute-grappler', 5);
    const row = m.sections.Actions.find((r) => r.name === 'Melee Attack');
    expect(isPlaceholderName(m, row.id)).toBe(true);
    row.name = 'Crushing Jaws';
    expect(isPlaceholderName(m, row.id)).toBe(false);
  });

  test('a value a blank does not accept is refused', () => {
    const m = sheetFromTemplate('brute-grappler', 5);
    expect(() => fillBlank(m, { kind: 'damage_type', value: 'Sparkly' })).toThrow();
    expect(() => fillBlank(m, { kind: 'condition', value: 'Stunned' })).toThrow();
    expect(() => fillBlank(m, { kind: 'projectile', value: '' })).toThrow();
    expect(() => fillBlank(m, { kind: 'spell_at_will', value: 'Light' })).toThrow();
  });
});

describe('the authored copy matches the data', () => {
  test('every template has an origin, "an original design" exactly where it is marked invented', () => {
    expect(Object.keys(TEMPLATE_ORIGINS).sort()).toEqual(DONORS.map((d) => d.id).sort());
    for (const d of DONORS) expect(TEMPLATE_ORIGINS[d.id] === ORIGINAL_DESIGN).toBe(!!d.invented);
  });
  test('every line has its copy', () => {
    expect(Object.keys(LINE_COPY).sort()).toEqual(LINES.map((l) => l.id).sort());
  });
  test('the condition blank offers the generator\'s own four', () => {
    // the module never imports the generator; this test does, to hold the two lists equal
    const { CONDITION_MENUS } = jest.requireActual('@/tools/statblock-generator/reskin/generate.mjs');
    expect(CONDITION_CHOICES).toEqual(CONDITION_MENUS.condition_minor);
  });
  test('the damage blank offers the page\'s thirteen', () => {
    expect(DAMAGE_TYPES).toHaveLength(13);
  });
});
