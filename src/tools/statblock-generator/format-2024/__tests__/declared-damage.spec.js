/**
 * A ROW THE CHECK CAN'T READ, AND WHAT THE GM SAYS IT COUNTS AS (action forms, stage 5; the order's section 10, tests 1
 * to 9; scripts/smoke-evidence/HANDOFF-declared-damage-report-2026-12-09.md). Numbers and tags only; no copy is read.
 * The "before" figures were written on the code before the change.
 */
import fs from 'node:fs';
import path from 'node:path';
import SRD24 from '@/data/srd52-monsters.json';
import { PRINT_2014_RAW, legacyToBlock } from '../../reskin/print-2014.mjs';
import { balanceCheck } from '../balance-check.mjs';
import { writeFieldRows, inlineForPage, ensureRowIds } from '../row-fields.mjs';
import { applySave } from '../save-edit.mjs';
import { multiattackState, applyMultiattack } from '../multiattack-edit.mjs';
import { fromLegacyModel, toLegacyModel } from '../generate.mjs';
import { sustainedOf } from '../../reskin/damage-read.mjs';
import { dprAfterDataOrder2014, evAfterDataOrder2014, dprAfterDataOrder2024, dprAfterHomebrewOrder, recordedAfterHomebrewOrder } from './srd-data-orders.mjs'; // the 2014 and 2024 data orders of 15 December

const clone = (x) => JSON.parse(JSON.stringify(x));
const ROOT = path.resolve(__dirname, '../../../../..');
const BEFORE = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/dpr-before-declared-2026-12-09.json'), 'utf8'));
const PINNED = JSON.parse(fs.readFileSync(path.join(ROOT, 'tests/fixtures/statblock-recorded-sheets.json'), 'utf8'));
const REC = path.resolve(__dirname, '../../reskin/__tests__/fixtures/recordings');
// STAGE 6 PART B (11 December) moved 114 sheets on purpose: a row the page's reader reads is priced by its fields
// (scripts/smoke-evidence/HANDOFF-generator-fields-part-b-report-2026-12-11.md). They read the figures it names.
const PART_B = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/dpr-moves-read-rows-2026-12-11.json'), 'utf8'));
// STAGE 6 PART E (11 December) moved five more on purpose: a Multiattack that swaps in another attack is priced
// (scripts/smoke-evidence/HANDOFF-generator-fields-part-e-report-2026-12-11.md)
const PART_E = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/dpr-moves-swap-2026-12-11.json'), 'utf8'));
const SRD = (Array.isArray(SRD24) ? SRD24 : Object.values(SRD24)).filter((m) => m.sections);
const SRD14 = PRINT_2014_RAW.map((x) => [x.name, legacyToBlock(x)]).filter(([, b]) => Number.isFinite(b.cr) && b.hp > 0);
const edOf = (s) => (s.sections ? '2024' : '2014');
const dprOf = (s, ed = edOf(s)) => balanceCheck(s, { edition: ed }).stats.find((x) => x.key === 'dpr').value;
const rowsIn = (s, section) => (s.sections ? (s.sections[section] ??= []) : (s[{ Actions: 'actions', Traits: 'abilities' }[section]] ??= []));
const tk = (s) => (s.sections ? 'text' : 'description');

/** a save the Save form makes: 40d6 (140) in a 60-foot Cone, or 30d10 (165) to one creature: each beats the pinned sheets' attack
 * rounds (the Pit Fiend's reads 113 since stage 6 Part B; it read 43, and these were 20d6 and 12d10) */
const cone = () => ({ kind: 'save', save: 'DEX', dc: { value: 15 }, who: { type: 'area', shape: 'Cone', size: 60, tail: '' }, damage: [{ n: 40, die: 6, flat: 0, type: 'Fire' }], half: true, condition: null, failureAlso: '', success: '' });
const bite = () => ({ kind: 'save', save: 'CON', dc: { value: 15 }, who: { type: 'one', range: 5, sees: true, tail: '' }, damage: [{ n: 30, die: 10, flat: 0, type: 'Necrotic' }], half: false, condition: null, failureAlso: '', success: '' });
/** the sheet with a Save-form row */
function withSave(sheet, section, name, fields) {
  const s = clone(sheet);
  applySave(s, section, { name, fields });
  writeFieldRows(s, edOf(s), inlineForPage(s));
  return s;
}
/** the sheet with a row of text no read fits, and what the GM said it counts as */
function withDeclared(sheet, section, name, declared, text = 'The creature looses something no form holds: 21 (6d6) Fire damage, as the GM decides.') {
  const s = clone(sheet);
  rowsIn(s, section).push({ name, [tk(s)]: text, declared });
  return s;
}
const pitfiend = PINNED.pitfiend.sheet;
const iress = PINNED.iress.sheet;

describe('1. no stored sheet moves', () => {
  test('SRD 2014, SRD 2024 and the recorded sheets of both forties read what they read before, and none carries a declaration', () => {
    const now = { srd2014: {}, srd2024: {}, recorded: {} };
    let carrying = 0;
    const rowsWithIt = (s) => [...Object.values(s.sections ?? {}), s.abilities, s.actions, s.legendary_actions].flat().filter((e) => e && 'declared' in e).length;
    for (const [name, b] of SRD14) { now.srd2014[name] = dprOf(b, '2014'); carrying += rowsWithIt(b); }
    for (const m of SRD) { now.srd2024[m.name] = dprOf(clone(m)); carrying += rowsWithIt(m); }
    for (const key of Object.keys(BEFORE.recorded)) {
      const s = JSON.parse(fs.readFileSync(path.join(REC, key), 'utf8')).sheet;
      now.recorded[key] = dprOf(s);
      carrying += rowsWithIt(s);
    }
    expect(now).toEqual({ srd2014: dprAfterHomebrewOrder('2014', dprAfterDataOrder2014({ ...BEFORE.srd2014, ...PART_B.srd2014 })), srd2024: dprAfterHomebrewOrder('2024', dprAfterDataOrder2024({ ...BEFORE.srd2024, ...PART_B.srd2024, ...PART_E.srd2024 })), recorded: recordedAfterHomebrewOrder({ ...BEFORE.recorded, ...PART_B.recorded }) });
    expect(carrying).toBe(0);
  });
});

describe('2. a declared row prices as a form-made save does', () => {
  const CASES = [
    ['2024', pitfiend, 'Actions', 'Flare (Recharge 5-6)'],
    ['2024', pitfiend, 'Actions', 'Flare (2/Day)'],
    ['2024', pitfiend, 'Actions', 'Flare'],
    ['2024', pitfiend, 'Bonus Actions', 'Flare'],
    ['2024', pitfiend, 'Bonus Actions', 'Flare (Recharge 5-6)'],
    ['2014', iress, 'Actions', 'Flare (Recharge 5-6)'],
    ['2014', iress, 'Actions', 'Flare (2/Day)'],
    ['2014', iress, 'Actions', 'Flare'],
  ];
  test.each(CASES)('%s, %s: %s in %s, an area and one target', (ed, sheet, section, name) => {
    for (const [fields, declared] of [[cone(), { damage: 140, area: true }], [bite(), { damage: 165, area: false }]]) {
      const form = dprOf(withSave(sheet, section, name, fields));
      const said = dprOf(withDeclared(sheet, section, name, declared));
      expect(said).toBe(form);
      expect(said).not.toBe(dprOf(clone(sheet))); // the case is one that counts
    }
  });
});

describe('3 to 7. how a declared row counts', () => {
  const azer = () => clone(SRD.find((m) => m.name === 'Azer Sentinel'));
  test('3. Azer Sentinel: Fire Aura declared 5 to an area, every round, is added on top: 11 becomes 21', () => {
    const s = azer();
    expect(dprOf(s)).toBe(11);
    s.sections.Traits.find((e) => e.name === 'Fire Aura').declared = { damage: 5, area: true };
    expect(dprOf(s)).toBe(21);
  });
  test('4. once a fight equals the same row with "(1/Day)" in its name and no `often`', () => {
    for (const section of ['Actions', 'Bonus Actions', 'Traits']) {
      const once = dprOf(withDeclared(pitfiend, section, 'Flare', { damage: 60, area: true, often: 'once' }));
      const daily = dprOf(withDeclared(pitfiend, section, 'Flare (1/Day)', { damage: 60, area: true }));
      expect(once).toBe(daily);
      expect(once).not.toBe(dprOf(withDeclared(pitfiend, section, 'Flare', { damage: 60, area: true, often: 'round' })));
    }
  });
  test('5. the name leads: the same declaration renamed from a Recharge to 2/Day to no limit gives three figures, each its case in test 2', () => {
    const got = ['Flare (Recharge 5-6)', 'Flare (2/Day)', 'Flare'].map((name) => {
      const s = withDeclared(pitfiend, 'Actions', 'Flare (Recharge 5-6)', { damage: 140, area: true }); // the cone's 140; made with a limit in the name: no `often`
      rowsIn(s, 'Actions').at(-1).name = name;
      return dprOf(s);
    });
    expect(new Set(got).size).toBe(3);
    expect(got).toEqual(['Flare (Recharge 5-6)', 'Flare (2/Day)'].map((n) => dprOf(withSave(pitfiend, 'Actions', n, cone())))
      .concat(dprOf(withSave(pitfiend, 'Actions', 'Flare', cone()))));
  });
  test('6a. counted once: a declared trait whose text then reads as an aura keeps its figure', () => {
    const s = azer();
    const aura = s.sections.Traits.find((e) => e.name === 'Fire Aura');
    aura.declared = { damage: 5, area: true };
    const said = dprOf(s);
    aura.text = 'A creature that starts its turn within 5 feet of the azer takes 5 (1d10) Fire damage.';
    expect(dprOf(s)).toBe(said);
    delete aura.declared; // the aura read counts it once the declaration is gone: the change of text is one a read sees
    expect(dprOf(s)).not.toBe(11);
  });
  test('6b. counted once: a declared action the Multiattack is then made to use keeps its figure', () => {
    // a save the reader reads from its words: without the declaration, the Multiattack's "and uses" would count it
    const s = withDeclared(pitfiend, 'Actions', 'Brand', { damage: 40, area: false },
      '*Constitution Saving Throw*: DC 21, one creature the pit fiend can see within 60 feet. *Failure:* 22 (4d10) Fire damage.');
    ensureRowIds(s);
    const fields = multiattackState(s).fields;
    applyMultiattack(s, fields); // the routine with fields, as the form stores it, before and after
    writeFieldRows(s, '2024', inlineForPage(s));
    const said = dprOf(s);
    const brand = rowsIn(s, 'Actions').at(-1);
    applyMultiattack(s, { ...fields, also: brand.id });
    writeFieldRows(s, '2024', inlineForPage(s));
    expect(rowsIn(s, 'Actions').find((e) => /^Multiattack/.test(e.name)).text).toMatch(/Brand/);
    expect(dprOf(s)).toBe(said);
  });
  test('7. the text does not set how often: "the first time it is Bloodied in a fight" with no `often` prices as every round', () => {
    const text = 'The first time the creature is Bloodied in a fight, each creature near it takes 100 (40d4) Fire damage.';
    const bloodied = dprOf(withDeclared(pitfiend, 'Traits', 'Bloodied Burst', { damage: 100, area: true }, text));
    expect(bloodied).toBe(dprOf(withDeclared(pitfiend, 'Traits', 'Bloodied Burst', { damage: 100, area: true, often: 'round' })));
    expect(bloodied).not.toBe(dprOf(withDeclared(pitfiend, 'Traits', 'Bloodied Burst', { damage: 100, area: true, often: 'once' }, text)));
  });
  test('a declaration that is not a whole number of 1 or more is no declaration', () => {
    for (const damage of [0, -3, 2.5, '7', null]) {
      expect(dprOf(withDeclared(pitfiend, 'Traits', 'Fire Aura', { damage, area: true }))).toBe(dprOf(clone(pitfiend)));
    }
  });
  test('a declaration in Reactions or Legendary Actions, or on the Multiattack, is not honoured', () => {
    const base = dprOf(clone(pitfiend));
    expect(dprOf(withDeclared(pitfiend, 'Reactions', 'Burn', { damage: 50, area: true }))).toBe(base);
    const s = clone(pitfiend);
    rowsIn(s, 'Actions').find((e) => /^Multiattack/.test(e.name)).declared = { damage: 500, area: true };
    expect(dprOf(s)).toBe(base);
  });
});

/**
 * THE REMAINING SKIPS (stage 6 order, Part 0 item 2; Fable's review of 9 December): a declared row is read by nothing
 * but its declaration. Each case compares the row as written with the same row whose words no read fits; with the
 * skip in place the two read the same, and each read (the eye-ray table, the spell block, an option under a limited
 * breath) would count the row as written once more.
 */
describe('counted once, the rest of the reads', () => {
  const NEUTRAL = 'Something happens that no read fits.';
  const pair = (sheet, ed, section, name, declared) => {
    const a = clone(sheet); const b = clone(sheet);
    for (const [s, words] of [[a, null], [b, NEUTRAL]]) {
      const row = s.sections[section].find((e) => e.name === name);
      row.declared = declared;
      if (words) row.text = words;
    }
    return [dprOf(a, ed), dprOf(b, ed)];
  };
  test('the eye-ray table: a declared "fires three rays" row is not read as rays', () => {
    const s = clone(pitfiend);
    s.sections.Actions.push({ name: 'Eye Rays', text: 'The fiend fires three rays at random. 1 — Burning Ray. 36 (8d8) Fire damage. 2 — Freezing Ray. 45 (10d8) Cold damage.' });
    const [asWritten, neutral] = pair(s, '2024', 'Actions', 'Eye Rays', { damage: 20, area: false });
    expect(asWritten).toBe(neutral);
    expect(dprOf(s, '2024')).not.toBe(asWritten); // undeclared, the rays count: the case is one a read sees
  });
  test('the spell block: a declared Spellcasting row is not read for its spells (the Mage, 2024)', () => {
    const mage = clone(SRD.find((m) => m.name === 'Mage'));
    const [asWritten, neutral] = pair(mage, '2024', 'Actions', 'Spellcasting', { damage: 1, area: false });
    expect(asWritten).toBe(neutral);
    expect(dprOf(mage, '2024')).not.toBe(asWritten);
  });
  test('the spell block, in the engine\'s read: a declared Spellcasting row gives no spell nova', () => {
    const mage = clone(SRD.find((m) => m.name === 'Mage'));
    expect(sustainedOf(mage, '2024').nova?.name).toMatch(/Fireball|Cone of Cold/);
    mage.sections.Actions.find((e) => e.name === 'Spellcasting').declared = { damage: 1, area: false };
    expect(sustainedOf(mage, '2024').nova).toBeNull();
  });
  test('an option under a limited breath: a declared option is not priced again through its Breath Weapons row (Adult Brass Dragon, 2014)', () => {
    const brass = legacyToBlock(PRINT_2014_RAW.find((x) => x.name === 'Adult Brass Dragon'));
    const option = brass.sections.Actions.find((e) => /^Fire Breath/.test(e.name)).name;
    const [asWritten, neutral] = pair(brass, '2014', 'Actions', option, { damage: 45, area: true, often: 'once' });
    expect(asWritten).toBe(neutral);
  });
});

describe('8. 2014', () => {
  test('Captain Iress Vane: a declared trait is added to every round, read through the page\'s own path, and the declaration crosses the conversion both ways', () => {
    const s = withDeclared(iress, 'Traits', 'Smoke Bombs', { damage: 7, area: true });
    expect(dprOf(s)).toBe(dprOf(clone(iress)) + 14);
    const model = fromLegacyModel(s);
    expect(model.sections.Traits.at(-1).declared).toEqual({ damage: 7, area: true });
    expect(toLegacyModel(model).abilities.at(-1).declared).toEqual({ damage: 7, area: true });
  });
});

describe('9. the legendary note', () => {
  const legendaryReasons = (sheets) => {
    const out = {};
    for (const s of sheets) for (const rt of balanceCheck(s, { edition: edOf(s) }).rowTags) {
      if (rt.loc.section !== 'Legendary Actions') continue;
      for (const t of rt.tags) if (t.kind === 'not-counted') out[t.reason] = (out[t.reason] ?? 0) + 1;
    }
    return out;
  };
  // 17 and 2 since the small-faults order (27 December): a legendary action's dice count only when they are damage, so the
  // 2024 Unicorn's Shimmering Shield (10 (3d6) Temporary Hit Points) prices at nothing, beside the Aboleth's Psychic Drain
  // 18 and 1 since the uses-a-row order (28 December): the Aboleth's Psychic Drain ("it uses Consume Memories") is priced
  // as that save, 3 × 10, weaker than its Lash
  test('SRD 2024: 18 legendary actions are priced and weaker; one prices at nothing (the Unicorn\'s Shimmering Shield)', () => {
    expect(legendaryReasons(SRD.map(clone))).toEqual({ 'weaker-legendary': 18, unpriced: 1 });
  });
  test('SRD 2014: 21 are priced and weaker; one prices at nothing (the Unicorn\'s Heal Self)', () => {
    // 22 since the homebrew order's part N (27 December): the Unicorn's legendary Hooves ("makes one attack with its
    // hooves") is priced, 3 × 11, and outranks its Heal Self, which the text read priced at its healing dice (11)
    // 21 and 1 since the small-faults order (27 December): its Heal Self ("regains 11 (2d8 + 2) hit points") is healing, not
    // damage, and prices at nothing
    // 21 → 22 with the legendary attacks and Roll20 order (28 December): the 2014 Vampire's Bite (cost 2, one bite) is priced,
    // and weaker than its three unarmed strikes
    expect(legendaryReasons(SRD14.map(([, b]) => b))).toEqual({ 'weaker-legendary': 22, unpriced: 1 });
  });
  test('a weaker legendary action names the one counted', () => {
    const tags = balanceCheck(clone(SRD.find((m) => m.name === 'Adult Black Dragon')), { edition: '2024' }).rowTags;
    const t = tags.find((x) => x.loc.entry === 'Cloud of Insects').tags.find((x) => x.kind === 'not-counted');
    const counted = tags.find((x) => x.tags.some((y) => y.kind === 'legendary'));
    expect(t.reason).toBe('weaker-legendary');
    expect(counted.loc.entry.startsWith(t.stronger)).toBe(true);
  });
});
