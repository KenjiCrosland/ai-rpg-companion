/**
 * WHICH ROW EACH NUMBER CAME FROM (3 December, plans/HANDOFF-edit-mode-feedback-2026-12-03.md, section 9). The readers
 * say which rows hold the attack bonus, the save DC and the damage; the page only words them. Values and places only:
 * no test reads the page's wording.
 */
import fs from 'node:fs';
import path from 'node:path';
import { balanceCheck } from '../balance-check.mjs';
import { attackBonusRowsOf, saveDcRowsOf } from '../lint.mjs';
import { damageOf } from '../expected-values.mjs';
import { fromLegacyModel } from '../generate.mjs';
import { PRINT_2014, PRINT_2014_RAW } from '../../reskin/print-2014.mjs';

const SRD52 = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../../../data/srd52-monsters.json'), 'utf8'));
const print2024 = (Array.isArray(SRD52) ? SRD52 : (SRD52.monsters ?? Object.values(SRD52))).filter((m) => m.sections);
const as2014Page = (x) => ({ ...x, attributes: `STR ${x.str} (+0), DEX ${x.dex} (+0), CON ${x.con} (+0), INT ${x.int} (+0), WIS ${x.wis} (+0), CHA ${x.cha} (+0)`, type_and_alignment: `${x.size} ${x.type}, ${x.alignment}` });
const print2014 = PRINT_2014_RAW.filter((x) => PRINT_2014.some((b) => b.name === x.name)).map(as2014Page);
const REC = path.resolve(__dirname, '../../reskin/__tests__/fixtures/recordings');
const forties = ['gm40-2026-11-25', 'baseline-2026-11-25'].flatMap((d) => fs.readdirSync(path.join(REC, d)).map((f) => JSON.parse(fs.readFileSync(path.join(REC, d, f), 'utf8')).sheet).filter(Boolean));

const modelOf = (sheet) => (sheet.sections ? sheet : fromLegacyModel(sheet));
const editionOf = (sheet) => (sheet.sections ? '2024' : '2014');
const SRD = { 2024: print2024, 2014: print2014 };
const entryAt = (model, loc) => (model.sections?.[loc.section] ?? []).find((e) => e.name === loc.entry);
// a row's position in the sheet, sections in order then entries in order
const orderOf = (model) => { const o = new Map(); let i = 0; for (const [sec, es] of Object.entries(model.sections ?? {})) for (const e of es ?? []) o.set(`${sec}\u0000${e.name}`, i++); return o; };
const k = (loc) => `${loc.section}\u0000${loc.entry}`;

describe('1. the rows named hold the number', () => {
  test.each(['2024', '2014'])('%s SRD: attack bonus rows hold the bonus, save DC rows hold the DC, and every place is a row on the sheet', (ed) => {
    let atkSheets = 0; let dcSheets = 0;
    for (const sheet of SRD[ed]) {
      const m = modelOf(sheet);
      const atk = attackBonusRowsOf(m); const dc = saveDcRowsOf(m);
      if (atk.value != null) {
        atkSheets += 1;
        expect([sheet.name, atk.rows.length > 0]).toEqual([sheet.name, true]);
        for (const loc of atk.rows) expect([sheet.name, loc.entry, new RegExp(`\\+${atk.value}\\b`).test(entryAt(m, loc)?.text ?? '')]).toEqual([sheet.name, loc.entry, true]);
      } else expect(atk.rows).toEqual([]);
      if (dc.value != null) {
        dcSheets += 1;
        expect([sheet.name, dc.rows.length > 0]).toEqual([sheet.name, true]);
        for (const loc of dc.rows) expect([sheet.name, loc.entry, new RegExp(`DC ${dc.value}\\b`).test(entryAt(m, loc)?.text ?? '')]).toEqual([sheet.name, loc.entry, true]);
      } else expect(dc.rows).toEqual([]);
    }
    expect(atkSheets).toBeGreaterThan(250);
    expect(dcSheets).toBeGreaterThan(100);
  });
  test.each(['2024', '2014'])('%s SRD: the amounts on each of the best three rounds\' rows add up to the round, and the rounds to the damage', (ed) => {
    for (const sheet of SRD[ed]) {
      const m = modelOf(sheet);
      const d = damageOf(m, ed);
      for (const r of d.rounds) {
        expect([sheet.name, r.label, Math.abs(r.rows.reduce((a, x) => a + x.amount, 0) - r.value) < 1e-6]).toEqual([sheet.name, r.label, true]);
        for (const x of r.rows) expect([sheet.name, x.loc.entry, !!entryAt(m, x.loc)]).toEqual([sheet.name, x.loc.entry, true]);
      }
      expect(Math.abs(d.rounds.reduce((a, r) => a + r.value, 0) / 3 - d.dpr) < 1e-6).toBe(true);
    }
  });
});

describe('2. ties come back in sheet order, the same every time', () => {
  // measured 3 December with these readers. The order's 52 and 41 save DC ties also counted a Spellcasting row's "spell
  // save DC" (and one skill check DC); the save DC stat has never read those, so neither does the row that sets it.
  // 2014 re-measured 15 December (the 2014 data order): atk 143 → 141 (the Allosaurus and Cyclops out); dc 32 → 33 (the
  // Banshee out; the Gold Dragon Wyrmling's two breaths and the Pit Fiend's restored Innate Spellcasting in)
  const TIES = { 2024: { atk: 71, dc: 37 }, 2014: { atk: 141, dc: 33 } };
  test.each(['2024', '2014'])('%s SRD: tied rows are in sheet order, a second read is identical, and the tie counts are pinned', (ed) => {
    const ties = { atk: 0, dc: 0 };
    for (const sheet of SRD[ed]) {
      const m = modelOf(sheet); const o = orderOf(m);
      for (const [key, read] of [['atk', attackBonusRowsOf], ['dc', saveDcRowsOf]]) {
        const { rows } = read(m);
        if (rows.length > 1) ties[key] += 1;
        const at = rows.map((loc) => o.get(k(loc)));
        expect([sheet.name, at]).toEqual([sheet.name, at.slice().sort((a, b) => a - b)]);
        expect(read(m).rows).toEqual(rows);
      }
    }
    expect(ties).toEqual(TIES[ed]);
  });
});

describe('3. nothing to point at', () => {
  const plain = {
    name: 'Grove Sentinel', size: 'Large', type: 'Plant', alignment: 'Unaligned', cr: '2', ac: 13, hp: 45, hp_formula: '6d10 + 12',
    speed: '20 ft.', str: 16, dex: 10, con: 14, int: 3, wis: 12, cha: 6,
    sections: { Traits: [{ name: 'Stillness', text: 'While the sentinel is motionless, it is indistinguishable from an ordinary tree.' }], Actions: [{ name: 'Rustle', text: 'The sentinel shakes its branches. Each creature within 10 feet of it hears the sound.' }] },
  };
  test('a sheet with no attacks and no saves returns no places, tags no row, and its attack bonus and save DC cannot be read', () => {
    expect(attackBonusRowsOf(plain)).toEqual({ value: null, rows: [] });
    expect(saveDcRowsOf(plain)).toEqual({ value: null, rows: [] });
    const r = balanceCheck(plain, { edition: '2024' });
    for (const key of ['atk', 'dc']) expect([key, r.stats.find((s) => s.key === key).offset, r.stats.find((s) => s.key === key).rows]).toEqual([key, null, []]);
    // a sheet that deals no damage deals 0: a fact, judged as one, with no row behind it
    expect(r.stats.find((s) => s.key === 'dpr').value).toBe(0);
    expect(r.damageWorking.rounds.flatMap((x) => x.rows)).toEqual([]);
    expect(r.rowTags).toEqual([]);
  });
});

describe('4. "not counted" is never on a row in the figure', () => {
  // every row in the damage figure, from the read itself (not from the tags): the rows behind the best three rounds,
  // and when an attacks round is among them, every row the attack routine was read from. (An attack routine that lost
  // all three rounds to spells or abilities is a weaker option: not in the figure, and "not counted" is true of it.)
  const inFigure = (m, ed) => {
    const b = damageOf(m, ed).best; const s = b.sustained; const at = (r) => ({ section: r.sec, entry: r.e.name });
    const rows = b.rounds.flatMap((r) => r.rows.map((x) => x.loc));
    if (b.rounds.some((r) => r.kind === 'attacks')) {
      rows.push(...(s.named ?? []).map(at), ...(s.auraRows ?? []).map(at));
      for (const r of [s.multiRow, s.used, s.rayRow, s.replaceRow]) if (r?.e) rows.push(at(r));
    }
    if (s.legendary?.avg) rows.push(at(s.legendary));
    return new Set(rows.filter((loc) => loc?.entry).map(k));
  };
  const sheets = { '2024 SRD': () => SRD['2024'], '2014 SRD': () => SRD['2014'], 'the forties': () => forties };
  test.each(Object.keys(sheets))('%s', (which) => {
    let notCounted = 0;
    for (const sheet of sheets[which]()) {
      const ed = editionOf(sheet); const m = modelOf(sheet);
      const r = balanceCheck(sheet, { edition: ed });
      const named = inFigure(m, ed);
      for (const { loc, tags } of r.rowTags) {
        if (!tags.some((t) => t.kind === 'not-counted')) continue;
        notCounted += 1;
        expect([sheet.name, loc.entry, named.has(k(loc))]).toEqual([sheet.name, loc.entry, false]);
        expect([sheet.name, loc.entry, tags.map((t) => t.kind).filter((x) => !['sets-atk', 'sets-dc'].includes(x))]).toEqual([sheet.name, loc.entry, ['not-counted']]);
      }
    }
    expect(notCounted).toBeGreaterThan(0);
  });
});
