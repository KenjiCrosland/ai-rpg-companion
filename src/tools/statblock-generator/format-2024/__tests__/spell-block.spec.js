/**
 * THE SPELL BLOCK FORM, THE RULES; THE SRD SPELL LIST; THE BREATH MENU (the spell block order, 8 December;
 * scripts/smoke-evidence/HANDOFF-spell-block-report-2026-12-07.md, the order's section 8, tests 1 to 8). Storage, fields
 * and numbers; no sentence of ours is compared except as the writer wrote it.
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import SRD24 from '@/data/srd52-monsters.json';
import SRD_SPELLS from '@/data/srd-spells.json';
import PRICES from '@/data/spell-damage.json';
import { readRow, writeRow, rowContext, ensureRowIds, inlineForPage, canonicalSpellFields, writeFieldRows } from '../row-fields.mjs';
import { newSpellState, fieldsOfSpellState, previewSpellBlock, applySpellBlock, spellNote, hasSpellBlock } from '../spell-edit.mjs';
import { balanceCheck } from '../balance-check.mjs';
import { bestThreeRounds } from '../spell-damage.mjs';
import { dprAfterDataOrder2024, dprAfterHomebrewOrder, recordedAfterHomebrewOrder } from './srd-data-orders.mjs'; // the 2014 and 2024 data orders of 15 December

const clone = (x) => JSON.parse(JSON.stringify(x));
const ROOT = path.resolve(__dirname, '../../../../..');
const PINNED = JSON.parse(fs.readFileSync(path.join(ROOT, 'tests/fixtures/statblock-recorded-sheets.json'), 'utf8'));
const pitfiend = () => clone(PINNED.pitfiend.sheet);
const iress = () => clone(PINNED.iress.sheet);
const SRD = (Array.isArray(SRD24) ? SRD24 : Object.values(SRD24)).filter((m) => m.sections);
const REC = path.resolve(__dirname, '../../reskin/__tests__/fixtures/recordings');
const BEFORE = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/dpr-before-spell-block-2026-12-07.json'), 'utf8'));
const edOf = (s) => (s.sections ? '2024' : '2014');
const dprOf = (s) => balanceCheck(s, { edition: edOf(s) }).stats.find((x) => x.key === 'dpr').value;
const rowsOf = (s) => (s.sections ? s.sections.Actions : s.actions);
const textOf = (r) => r.text ?? r.description;
const block = (ability, groups) => canonicalSpellFields({ ability, groups });

// a later order moved one recorded sheet: 2014's legendary attacks written as text are counted (8 December,
// scripts/smoke-evidence/HANDOFF-2014-legendary-attacks-report-2026-12-08.md)
const LATER_MOVES = { 'baseline-2026-11-25/19-ancient-gold-dragon.json': 146 };
// STAGE 6 PART B (11 December) moved 114 sheets on purpose: a row the page's reader reads is priced by its fields
// (scripts/smoke-evidence/HANDOFF-generator-fields-part-b-report-2026-12-11.md). They read the figures it names.
const PART_B = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/dpr-moves-read-rows-2026-12-11.json'), 'utf8'));
// STAGE 6 PART E (11 December) moved five more on purpose: a Multiattack that swaps in another attack is priced
// (scripts/smoke-evidence/HANDOFF-generator-fields-part-e-report-2026-12-11.md)
const PART_E = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/dpr-moves-swap-2026-12-11.json'), 'utf8'));

describe('1. the SRD spell list', () => {
  test('319 spells in 2014 and 339 in 2024', () => {
    const n = (e) => SRD_SPELLS.spells.filter((s) => s.levels[e] != null).length;
    expect([n('2014'), n('2024')]).toEqual([319, 339]);
  });
  test('rebuilding it from the saved API answers reproduces the file exactly', () => {
    expect(() => execFileSync(process.execPath, [path.join(ROOT, 'scripts/build-srd-spells.mjs'), '--check'], { stdio: 'pipe' })).not.toThrow();
  });
  test('every spell the price table names is on the list, and the table wins on whether it deals damage', () => {
    const by = new Map(SRD_SPELLS.spells.map((s) => [s.name.toLowerCase(), s]));
    expect(Object.keys(PRICES.spells).filter((n) => !by.has(n.toLowerCase()))).toEqual([]);
    expect(Object.keys(PRICES.spells).filter((n) => by.get(n.toLowerCase()).damage !== true)).toEqual([]);
    expect(PRICES._meta.not_damage.filter((n) => by.get(n.toLowerCase())?.damage !== false)).toEqual([]);
  });
});

describe('2. fields written and read back to the same fields, in both editions', () => {
  const cases = [
    ['one group, one spell', block('CHA', [{ uses: 0, spells: ['Fireball'] }])],
    ['four groups, many spells', block('INT', [{ uses: 0, spells: ['Mage Hand', 'Detect Magic', 'Light'] }, { uses: 3, spells: ['Shield'] }, { uses: 2, spells: ['Web', 'Fireball'] }, { uses: 1, spells: ['Cone of Cold', 'Shadow Lash'] }])],
  ];
  for (const [ed, make] of [['2024', pitfiend], ['2014', iress]]) {
    test.each(cases)(`${ed}: %s`, (_, fields) => {
      const s = make();
      ensureRowIds(s);
      const ctx = rowContext(s, { edition: ed, inline: inlineForPage(s) });
      const text = writeRow({ name: 'Spellcasting', fields }, ctx);
      expect(readRow({ name: 'Spellcasting', [s.sections ? 'text' : 'description']: text }, 'Actions', ctx)?.fields).toEqual(fields);
    });
  }
  test('a block not in the form\'s own order stays text', () => {
    const s = pitfiend(); const ctx = rowContext(ensureRowIds(s), { edition: '2024', inline: inlineForPage(s) });
    const text = writeRow({ name: 'Spellcasting', fields: block('CHA', [{ uses: 0, spells: ['Fireball', 'Light'] }]) }, ctx).replace('*Fireball*, *Light*', '*Light*, *Fireball*');
    expect(readRow({ name: 'Spellcasting', text }, 'Actions', ctx)).toBeNull();
  });
});

describe('3. the DC and the bonus to hit are the sheet\'s', () => {
  test('the Pit Fiend on Charisma: DC 21, +13; Charisma 26 makes them 22 and +14', () => {
    const s = pitfiend();
    const fields = block('CHA', [{ uses: 0, spells: ['Fireball'] }]);
    expect(previewSpellBlock(s, fields).text).toContain('(spell save DC 21, +13 to hit with spell attacks)');
    s.stats.CHA = 26;
    expect(previewSpellBlock(s, fields).text).toContain('(spell save DC 22, +14 to hit with spell attacks)');
  });
});

describe('4. Done adds one row named Spellcasting at the end of Actions; the preview is what Done makes', () => {
  for (const [ed, make] of [['2024', pitfiend], ['2014', iress]]) {
    test(ed, () => {
      const s = make();
      const fields = fieldsOfSpellState({ ...newSpellState(s), groups: [{ uses: 0, spells: ['Fireball'] }] });
      const count = rowsOf(s).length;
      const preview = previewSpellBlock(s, fields);
      expect(hasSpellBlock(s)).toBe(false);
      const row = applySpellBlock(s, fields);
      writeFieldRows(s, ed, inlineForPage(s));
      expect(rowsOf(s)).toHaveLength(count + 1);
      expect(rowsOf(s).at(-1)).toBe(row);
      expect(row.name).toBe('Spellcasting');
      expect(row.id).toMatch(/^r\d+$/);
      expect(row.fields.kind).toBe('spellcasting');
      expect(hasSpellBlock(s)).toBe(true);
      const shape = (x) => rowsOf(x).map((r) => ({ id: r.id, name: r.name, text: textOf(r) }));
      expect(shape(preview.sheet)).toEqual(shape(s));
    });
  }
});

// THE PIT FIEND WITHOUT ITS MULTIATTACK (stage 6 Part B, 11 December): its typed Multiattack now reads 113, above any of
// these spells, so on the whole sheet the spells would not count and the test would prove nothing. Without it the
// routine is its best attack, 43, as the Multiattack read before, and the figures are those of 7 December.
const noMulti = () => { const s = pitfiend(); s.sections.Actions = s.sections.Actions.filter((e) => !/^Multiattack/.test(e.name)); return s; };
describe('5. a form-made block reads what the same lines read typed by hand', () => {
  test.each([
    ['the Pit Fiend, at will Fireball', noMulti, block('CHA', [{ uses: 0, spells: ['Fireball'] }]), 56],
    ['the Pit Fiend, at will Detect Magic, 1/Day each Cone of Cold and Fireball', noMulti, block('CHA', [{ uses: 0, spells: ['Detect Magic'] }, { uses: 1, spells: ['Cone of Cold', 'Fireball'] }]), 57],
    ['Captain Iress Vane, at will Fireball, 1/day each Cone of Cold', iress, block('CHA', [{ uses: 0, spells: ['Fireball'] }, { uses: 1, spells: ['Cone of Cold'] }]), 66],
  ])('%s: %i', (_, make, fields, dpr) => {
    const s = make();
    applySpellBlock(s, fields);
    writeFieldRows(s, edOf(s), inlineForPage(s));
    expect(dprOf(s)).toBe(dpr);
    delete rowsOf(s).at(-1).fields; // the same sentence as text
    expect(dprOf(s)).toBe(dpr);
  });
});

describe('6. an SRD spell that deals no damage is not listed as not counted', () => {
  test('"2/Day Each: Hold Person, Shadow Lash, Web" on the Pit Fiend lists Shadow Lash only', () => {
    expect(previewSpellBlock(pitfiend(), block('CHA', [{ uses: 2, spells: ['Hold Person', 'Shadow Lash', 'Web'] }])).notCounted).toEqual(['Shadow Lash']);
  });
  test('the chips say what the check reads', () => {
    const s = pitfiend();
    // Eldritch Blast has a figure since the homebrew order's part K (27 December); Hunter's Mark deals damage and is left
    // unpriced on purpose (it adds to the caster's hits), so it stands for "deals damage, not priced"
    expect(['Hold Person', 'Shadow Lash', 'Eldritch Blast', "Hunter's Mark", 'Fireball'].map((n) => spellNote(s, n).counted)).toEqual([true, false, true, false, true]);
  });
});

describe('7. damage per round is unchanged on every sheet in the data', () => {
  test('SRD 2024 and both forties read what they read before the order', () => {
    const now = { srd: Object.fromEntries(SRD.map((m) => [m.name, dprOf(clone(m))])), recorded: {} };
    for (const key of Object.keys(BEFORE.recorded)) now.recorded[key] = dprOf(JSON.parse(fs.readFileSync(path.join(REC, key), 'utf8')).sheet);
    expect(now).toEqual({ srd: dprAfterHomebrewOrder('2024', dprAfterDataOrder2024({ ...BEFORE.srd, ...PART_B.srd2024, ...PART_E.srd2024 })), recorded: recordedAfterHomebrewOrder({ ...BEFORE.recorded, ...LATER_MOVES, ...PART_B.recorded }) });
  });
});

describe('8. the breath menu', () => {
  test('the Adult Red Dragon rewritten as a menu reads 130, as it does printed; its options are not rounds of their own', () => {
    const d = clone(SRD.find((m) => m.name === 'Adult Red Dragon'));
    expect(dprOf(d)).toBe(130);
    const acts = d.sections.Actions; const i = acts.findIndex((e) => /^Fire Breath/.test(e.name));
    acts.splice(i, 1, { name: 'Breath Weapon (Recharge 5-6)', text: 'The dragon uses one of the following breath weapons.' },
      { name: 'Fire Breath', text: acts[i].text },
      { name: 'Sleep Breath', text: '*Constitution Saving Throw*: DC 21, each creature in a 60-foot Cone. *Failure:* The target has the Unconscious condition until the end of its next turn.' });
    expect(dprOf(d)).toBe(130);
    expect(bestThreeRounds(d, '2024').candidates.some((r) => r.label === 'Fire Breath')).toBe(false);
  });
});

describe('9. every chip says what the check does (the spell block layout order, section 4)', () => {
  // each SRD spell and one made-up name, alone in an at will block: a chip says "counted" exactly when the check does not
  // list the spell as not counted, and a chip with no figure leaves damage per round where it was
  for (const [ed, make] of [['2024', pitfiend], ['2014', iress]]) {
    test(ed, () => {
      const sheet = make(); const base = dprOf(sheet); const wrong = [];
      for (const name of [...SRD_SPELLS.spells.map((s) => s.name), 'Shadow Lash']) {
        const note = spellNote(sheet, name);
        const p = previewSpellBlock(sheet, block('CHA', [{ uses: 0, spells: [note.name ?? name] }]));
        const listed = p.notCounted.includes(note.name ?? name);
        if (note.counted === listed) wrong.push(`${name}: "${note.text}", listed ${listed}`);
        if (!/ (one target|an area)$/.test(note.text) && dprOf(p.sheet) !== base) wrong.push(`${name}: "${note.text}", damage per round moved`);
      }
      expect(wrong).toEqual([]);
    });
  }
});
