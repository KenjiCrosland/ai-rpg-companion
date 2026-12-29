/**
 * ACTION ROWS AS FIELDS, STAGE 0 (scripts/smoke-evidence/HANDOFF-action-forms-stage-0-report-2026-12-04.md, section 6).
 * The fields are the truth; the sentence is written from them; the balance check reads the fields.
 * Behaviour only: the only wording these tests compare is print's own (a published row read and written back).
 */
import fs from 'node:fs';
import path from 'node:path';
import SRD24 from '@/data/srd52-monsters.json';
import { readRow, writeRow, rowContext, ensureRowIds, readSheet, ACTION_SECTIONS } from '../row-fields.mjs';
import { PRINT_2014_RAW, legacyToBlock } from '../../reskin/print-2014.mjs';
import { toLegacyModel, fromLegacyModel } from '../generate.mjs';
import { sustainedOf, attackRowsOf, novasOf } from '../../reskin/damage-read.mjs';
import { maxAttackBonusOf, saveDcsOf } from '../lint.mjs';
import { balanceCheck } from '../balance-check.mjs';

const clone = (x) => JSON.parse(JSON.stringify(x)); // jsdom has no structuredClone
const SRD_2024 = (Array.isArray(SRD24) ? SRD24 : Object.values(SRD24)).filter((m) => m.sections);
const SRD_2014 = PRINT_2014_RAW.map(legacyToBlock).filter((b) => Number.isFinite(b.cr) && b.hp > 0);
const PINNED = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../../../../tests/fixtures/statblock-recorded-sheets.json'), 'utf8'));
const REC = path.resolve(__dirname, '../../reskin/__tests__/fixtures/recordings');
const FORTIES = ['gm40-2026-11-25', 'baseline-2026-11-25'].flatMap((d) => fs.readdirSync(path.join(REC, d)).sort().map((f) => JSON.parse(fs.readFileSync(path.join(REC, d, f), 'utf8')).sheet).filter(Boolean))
  .map((s) => (s.sections ? { edition: '2024', sheet: s } : { edition: '2014', sheet: { ...fromLegacyModel(s), inline: s.inline } }));

const m24 = (name) => clone(SRD_2024.find((m) => m.name === name));
const m14 = (name) => legacyToBlock(PRINT_2014_RAW.find((m) => m.name === name));
/** a published row read into fields and written back */
function roundTrip(monster, edition, section, rowName) {
  ensureRowIds(monster);
  const ctx = rowContext(monster, { edition });
  const row = monster.sections[section].find((e) => e.name === rowName);
  const res = readRow(row, section, ctx);
  return { orig: row.text, res, out: res?.fields ? writeRow({ ...row, ...res }, ctx) : null, ctx };
}
const collapse = (t) => String(t).replace(/\s+/g, ' ').trim();
const numbersIn = (t) => (String(t).replace(/[−–]/g, '-').match(/\d+/g) ?? []).map(Number).sort((a, b) => a - b).join(',');

describe('1. round trip on pinned published rows', () => {
  // [monster, section, row, what it covers]
  const EXACT_2024 = [
    ['Adult Red Dragon', 'Actions', 'Rend', 'two damage lines'],
    ['Adult Red Dragon', 'Legendary Actions', 'Pounce', 'use an attack, with words before it'],
    ['Aboleth', 'Actions', 'Tentacle', 'a grapple, kept in the free text'],
    ['Archmage', 'Actions', 'Arcane Burst', 'melee or ranged'],
    ['Assassin', 'Actions', 'Light Crossbow', 'ranged'],
    ['Awakened Shrub', 'Actions', 'Rake', 'flat damage, no dice'],
    ['Assassin', 'Actions', 'Multiattack', 'a choice line'],
    ['Behir', 'Actions', 'Multiattack', '"and uses"'],
    ['Pit Fiend', 'Actions', 'Multiattack', 'three lines'],
    ['Ice Devil', 'Actions', 'Multiattack', '"replace one attack with a Tail attack"'],
  ];
  test.each(EXACT_2024)('2024 %s: %s (%s) comes back exactly', (name, section, row) => {
    const { out, orig } = roundTrip(m24(name), '2024', section, row);
    expect(out).toBe(orig);
  });
  // print writes two spaces after *Failure:* and *Success:*; the writer one. Every other character comes back.
  const SAVES_2024 = [
    ['Adult Red Dragon', 'Actions', 'Fire Breath (Recharge 5-6)', 'a cone, half on a success'],
    ['Adult Black Dragon', 'Actions', 'Acid Breath (Recharge 5-6)', 'a line'],
    ['Adult Bronze Dragon', 'Legendary Actions', 'Thunderclap', 'damage and a condition'],
    ['Adult Black Dragon', 'Legendary Actions', 'Cloud of Insects', 'once a round'],
    ['Aboleth', 'Actions', 'Dominate Mind (2/Day)', 'one creature it can see'],
    ['Cloaker', 'Bonus Actions', 'Moan', 'an emanation'],
  ];
  test.each(SAVES_2024)('2024 %s: %s (%s) comes back but for print\'s double spaces', (name, section, row) => {
    const { out, orig } = roundTrip(m24(name), '2024', section, row);
    expect(collapse(out)).toBe(collapse(orig));
  });
  const EXACT_2014 = [
    ['Adult Red Dragon', 'Actions', 'Bite', 'two damage lines'],
    ['Adult Red Dragon', 'Actions', 'Multiattack', '"can use its Frightful Presence", one bite and two claws'],
    ['Adult Red Dragon', 'Legendary Actions', 'Tail Attack', '"makes a tail attack"'],
    ['Aboleth', 'Actions', 'Multiattack', 'one line'],
    ['Pit Fiend', 'Actions', 'Multiattack', 'four parts'],
    ['Ankheg', 'Actions', 'Bite', 'a grapple, kept in the free text'],
    ['Ape', 'Actions', 'Rock', 'ranged'],
    ['Badger', 'Actions', 'Bite', 'flat damage, no dice'],
    ['Specter', 'Actions', 'Life Drain', 'a spell attack'], // the Banshee stood here until the 2014 data order (15 December) took it out: not SRD 5.1
    ['Bat', 'Actions', 'Bite', '"one creature"'],
  ];
  test.each(EXACT_2014)('2014 %s: %s (%s) comes back exactly', (name, section, row) => {
    const { out, orig } = roundTrip(m14(name), '2014', section, row);
    expect(out).toBe(orig);
  });
});

/** every action row of a source, read and written back */
function corpus(sources) {
  const t = { read: 0, exact: 0, spacing: 0, differs: 0, unread: 0, numberDiffs: [], readBack: [], otherEdition: { written: 0, numberDiffs: [] } };
  for (const { sheet, edition } of sources) {
    const s = clone(sheet); ensureRowIds(s);
    const ctx = rowContext(s, { edition });
    const other = { ...ctx, edition: edition === '2014' ? '2024' : '2014' };
    for (const section of ACTION_SECTIONS) for (const row of s.sections?.[section] ?? []) {
      const res = readRow(row, section, ctx);
      if (!res) continue;
      if (res.unread) { t.unread += 1; continue; }
      t.read += 1;
      const out = writeRow({ ...row, ...res }, ctx);
      if (out === row.text) t.exact += 1; else if (collapse(String(out).replace(/\*/g, '').replace(/[−–]/g, '-')) === collapse(row.text.replace(/\*/g, '').replace(/[−–]/g, '-'))) t.spacing += 1; else t.differs += 1;
      if (numbersIn(out) !== numbersIn(row.text)) t.numberDiffs.push(row.name);
      // the writer's sentence reads back to the same fields (the ability is re-inferred from the text, so left out)
      const back = readRow({ ...row, text: out }, section, ctx);
      const bare = (f) => JSON.stringify(f, (k, v) => (k === 'ability' ? undefined : v));
      if (!back?.fields || bare(back.fields) !== bare(res.fields)) t.readBack.push(row.name);
      const theirs = writeRow({ ...row, ...res }, other);
      if (theirs != null) { t.otherEdition.written += 1; if (numbersIn(theirs) !== numbersIn(out)) t.otherEdition.numberDiffs.push(row.name); }
    }
  }
  return t;
}

describe('2. the corpus law: no read row changes a number', () => {
  // the counts measured on 4 December (scripts/smoke-evidence/MEASURE-action-forms-roundtrip-2026-12-04.md)
  const MEASURED = {
    // 8 December: print's Spellcasting rows written exactly as the spell block form writes them read too, and write back
    // exactly (8 rows: read 649 → 657, exact 536 → 544; the spell block order)
    // 15 December (the 2024 data order): the Bat's Bite (print's "+4,", not "+4 to hit,") and the Octopus's Tentacles
    // read; eight Spellcasting rows (six dragons, the Green Hag, the Mummy Lord) carry print's notes now ("(level 5
    // version)") and so are no longer the spell form's own list: they stay text, word for word
    // and the three-notes order (15 December): a Multiattack that swaps an attack for "a use of Spellcasting to cast X"
    // reads, so the nine single-spell swaps (eight dragons, the Cloud Giant) read and write back exactly
    'SRD 2024': { read: 660, exact: 547, spacing: 111, differs: 2, unread: 111 },
    // 6 December: the 2014 choice form reads; the Chain Devil's "makes two attacks with its chains" now reads as two
    // Chain attacks (same numbers, written "makes two chain attacks")
    // 15 December (the 2014 data order): the ten non-SRD monsters' rows out (13 exact, 1 spacing, 7 unread); the Gold
    // Dragon Wyrmling's Bite, the Lamia's Dagger and the Stone Giant's Greatclub in (exact); the source's "*Melee or
    // *Ranged Weapon Attack:**" typo corrected, so 8 rows come back exact instead of differing only in spacing; the two
    // breaths, two reactions and two swarms' "Bites" (renamed from "Bite.") in, unread as before
    // 550 → 552 read with the Multiattack gaps order (28 December): the Lamia's Claws and the Stone Giant's Multiattack, each
    // with the next row's stray text taken out of the SRD 5.1 file, read and come back exactly
    // unread 277 → 278 with the legendary attacks and Roll20 order (28 December): the 2014 Vampire's "Bite (Costs 2 Actions)",
    // its cost now in its name, is a "use an attack" the form cannot point at (the attack row is named "Bite. (Bat or Vampire
    // Form Only)"); the page's pricing read finds it
    'SRD 2014': { read: 552, exact: 538, spacing: 10, differs: 4, unread: 278 },
    // stage 1 (4 December): the 2014 Multiattack reader reads the writer's "replace one attack with" tail: 8 more
    // recorded rows read, each differing only by print's lower-case attack names (the owner's ruling: follow print)
    // 6 December: the 10 recorded 2014 choice Multiattacks ("makes three attacks, using Rapier, Kick, or Pistol.") read;
    // each differs only by print's lower-case names
    // the three-notes order (15 December): two recorded Multiattacks that cast a spell read: the Hollow King's back exactly,
    // the 2014 Adult Red Dragon's with "rend" in the 2014 writer's lower case, numbers unchanged
    Forties: { read: 227, exact: 141, spacing: 54, differs: 32, unread: 46 },
  };
  const SOURCES = {
    'SRD 2024': SRD_2024.map((m) => ({ sheet: m, edition: '2024' })),
    'SRD 2014': SRD_2014.map((m) => ({ sheet: m, edition: '2014' })),
    Forties: FORTIES,
  };
  test.each(Object.keys(SOURCES))('%s: every read row comes back with the same numbers, in its own edition and the other, and reads back to the same fields', (src) => {
    const t = corpus(SOURCES[src]);
    expect(t.numberDiffs).toEqual([]);
    expect(t.readBack).toEqual([]);
    expect(t.otherEdition.written).toBe(t.read);
    expect(t.otherEdition.numberDiffs).toEqual([]);
    const { read, exact, spacing, differs, unread } = t;
    expect({ read, exact, spacing, differs, unread }).toEqual(MEASURED[src]);
  });
});

describe('3. the fields win where they and the text disagree', () => {
  const withFields = () => { const m = m24('Adult Red Dragon'); readSheet(m, { edition: '2024' }); return m; };
  const row = (m, sec, name) => m.sections[sec].find((e) => e.name === name);
  test('an attack: its bonus and damage are the fields\', not the sentence\'s', () => {
    const m = withFields();
    row(m, 'Actions', 'Rend').text = '*Melee Attack Roll:* +30, reach 10 ft. 99 (20d10 + 8) Slashing damage.';
    expect(maxAttackBonusOf(m)).toBe(14);
    expect(attackRowsOf(m).find((r) => r.name === 'Rend').avg).toBe(18);
    row(m, 'Actions', 'Rend').fields.damage[0].n = 3; // 3d10 + 8 = 24, plus 5
    expect(attackRowsOf(m).find((r) => r.name === 'Rend').avg).toBe(29);
  });
  test('a save: its DC and damage are the fields\', not the sentence\'s', () => {
    const m = withFields();
    const breath = row(m, 'Actions', 'Fire Breath (Recharge 5-6)');
    breath.fields.dc = { value: 25 };
    breath.fields.damage[0].n = 20; // 70 (20d6)
    expect(Math.max(...saveDcsOf(m))).toBe(25);
    expect(novasOf(m).find((n) => n.name === 'Fire Breath').avg).toBe(70);
  });
  test('a legendary "use an attack" counts the attack it points at, as often as its cost and once allow', () => {
    const m = withFields();
    const pounce = row(m, 'Legendary Actions', 'Pounce');
    expect(sustainedOf(m).legendary.avg).toBe(18 * 3);
    pounce.once = true;
    expect(sustainedOf(m).legendary.avg).toBe(18);
  });
});

describe('4. a Multiattack is priced by its lines', () => {
  const sheet = () => {
    const s = { name: 'Test Beast', inline: 'the beast', cr: 5, pb: 3, stats: { STR: 16, DEX: 14, CON: 14, INT: 3, WIS: 12, CHA: 6 }, sections: { Actions: [
      { name: 'Multiattack', text: '' },
      { name: 'Bite', text: '', fields: { kind: 'attack', form: 'melee', ability: 'STR', bonus: 0, reach: 5, damage: [{ n: 2, die: 10, flat: 'ability', type: 'Piercing' }], also: '' } }, // 14
      { name: 'Claw', text: '', fields: { kind: 'attack', form: 'melee', ability: 'STR', bonus: 0, reach: 5, damage: [{ n: 1, die: 6, flat: 'ability', type: 'Slashing' }], also: '' } }, // 6
    ] } };
    ensureRowIds(s);
    const [multi, bite, claw] = s.sections.Actions;
    return { s, multi, bite, claw };
  };
  const routine = (s) => sustainedOf(s).sustained;
  test('one Bite and two Claws is Bite + 2 × Claw, not three Bites', () => {
    const { s, multi, bite, claw } = sheet();
    multi.fields = { kind: 'multiattack', lines: [{ count: 1, rows: [bite.id] }, { count: 2, rows: [claw.id] }], replace: null, also: null };
    expect(routine(s)).toBe(14 + 2 * 6);
  });
  test('a choice line is its count times the best attack it allows', () => {
    const { s, multi, bite, claw } = sheet();
    multi.fields = { kind: 'multiattack', lines: [{ count: 2, rows: [claw.id, bite.id] }], replace: null, also: null };
    expect(routine(s)).toBe(2 * 14);
  });
  test('renaming an attack changes the written sentence, not the price', () => {
    const { s, multi, bite, claw } = sheet();
    multi.fields = { kind: 'multiattack', lines: [{ count: 1, rows: [bite.id] }, { count: 2, rows: [claw.id] }], replace: null, also: null };
    const before = routine(s);
    expect(writeRow(multi, rowContext(s, { edition: '2024' }))).toBe('The beast makes one Bite attack and two Claw attacks.');
    claw.name = 'Talon';
    expect(writeRow(multi, rowContext(s, { edition: '2024' }))).toBe('The beast makes one Bite attack and two Talon attacks.');
    expect(routine(s)).toBe(before);
  });
  test('the page names each attack with its own amount, and they add up to the round', () => {
    const m = m14('Adult Red Dragon'); readSheet(m, { edition: '2014' });
    const r = balanceCheck(m, { edition: '2014' });
    const attackRound = r.damageWorking.rounds.find((x) => x.kind === 'attacks');
    const amounts = Object.fromEntries(attackRound.rows.map((x) => [x.loc.entry, Math.round(x.amount)]));
    expect(amounts).toMatchObject({ Bite: 26, Claw: 30, 'Tail Attack': 51 }); // one bite, two claws; the tail three times
    expect(attackRound.rows.reduce((a, x) => a + x.amount, 0)).toBeCloseTo(attackRound.value, 5);
  });
});

describe('5. ids', () => {
  test('given once, unique, unchanged by a second call or a rename', () => {
    const m = m24('Adult Red Dragon');
    ensureRowIds(m);
    const ids = Object.values(m.sections).flat().map((e) => e.id);
    expect(ids.every((id) => /^r\d+$/.test(id))).toBe(true);
    expect(new Set(ids).size).toBe(ids.length);
    const snap = JSON.stringify(m);
    ensureRowIds(m);
    expect(JSON.stringify(m)).toBe(snap);
    m.sections.Actions[1].name = 'Savage Rend';
    ensureRowIds(m);
    expect(Object.values(m.sections).flat().map((e) => e.id)).toEqual(ids);
  });
  test('never given again: the newest row\'s id does not come back after it is deleted', () => {
    const m = m24('Adult Red Dragon');
    ensureRowIds(m);
    const rows = Object.entries(m.sections).flatMap(([sec, es]) => es.map((e) => ({ sec, e })));
    const newest = rows.sort((a, b) => Number(b.e.id.slice(1)) - Number(a.e.id.slice(1)))[0];
    m.sections[newest.sec] = m.sections[newest.sec].filter((e) => e !== newest.e);
    m.sections.Actions.push({ name: 'New Row', text: 'Text.' });
    ensureRowIds(m);
    expect(m.sections.Actions.at(-1).id).not.toBe(newest.e.id);
  });
  test('a copied row with the same id is given its own', () => {
    const m = m24('Adult Red Dragon');
    ensureRowIds(m);
    m.sections.Actions.push({ ...m.sections.Actions[1] });
    ensureRowIds(m);
    const ids = Object.values(m.sections).flat().map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
  test('ids, fields and a legendary row\'s keys survive both legacy conversions', () => {
    const m = clone(PINNED.dragon.sheet);
    readSheet(m, { edition: '2024' });
    // the conversion may put sections back in another order; each row is compared by its id
    const keys = (s) => Object.values(s.sections).flat().map((e) => [e.id, e.name, JSON.stringify(e.fields ?? null), e.cost ?? null, e.once ?? null]).sort((a, b) => String(a[0]).localeCompare(String(b[0])));
    const back = fromLegacyModel(toLegacyModel(m));
    expect(keys(back)).toEqual(keys(m));
    expect(back.row_seq).toBe(m.row_seq);
  });
});

describe('6. a row without fields reads as it always has', () => {
  // the balance check's own calibration pins (balance-check.spec.js) hold the published figures; this holds that giving
  // ids, the only thing stage 0 could put on a stored sheet, changes no figure on any sheet
  const figures = (sheet, edition) => { const r = balanceCheck(sheet, { edition }); return r.stats.map((x) => x.value); };
  test.each([['SRD 2024', SRD_2024.map((m) => ({ sheet: m, edition: '2024' }))], ['the recorded sheets', FORTIES]])('%s: ids alone change no figure', (label, list) => {
    for (const { sheet, edition } of list) {
      const withIds = ensureRowIds(clone(sheet));
      expect([sheet.name, figures(withIds, edition)]).toEqual([sheet.name, figures(sheet, edition)]);
    }
  });
});
