/**
 * "IT CAN REPLACE ONE ATTACK WITH A TAIL ATTACK", PRICED (stage 6, Part E; the owner's yes of 11 December;
 * scripts/smoke-evidence/HANDOFF-generator-fields-part-e-report-2026-12-11.md). The routine is the better of its attacks as
 * written and the same with its weakest single attack swapped for the one the Multiattack names. Numbers and tags only.
 * The "before" figures were written on the code before the change.
 */
import fs from 'node:fs';
import path from 'node:path';
import SRD24 from '@/data/srd52-monsters.json';
import { PRINT_2014_RAW, legacyToBlock } from '../../reskin/print-2014.mjs';
import { balanceCheck } from '../balance-check.mjs';
import { readSheet, ensureRowIds } from '../row-fields.mjs';
import { multiattackState, applyMultiattack } from '../multiattack-edit.mjs';
import { dprAfterDataOrder2014, dprAfterDataOrder2024, dprAfterHomebrewOrder, recordedAfterHomebrewOrder } from './srd-data-orders.mjs'; // the 2014 and 2024 data orders of 15 December

const clone = (x) => JSON.parse(JSON.stringify(x));
const BEFORE = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/dpr-before-swap-2026-12-11.json'), 'utf8'));
const MOVES = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/dpr-moves-swap-2026-12-11.json'), 'utf8'));
const REC = path.resolve(__dirname, '../../reskin/__tests__/fixtures/recordings');
const SRD = (Array.isArray(SRD24) ? SRD24 : Object.values(SRD24)).filter((m) => m.sections);
const edOf = (s) => (s.sections ? '2024' : '2014');
const dprOf = (s, ed = edOf(s)) => balanceCheck(s, { edition: ed }).stats.find((x) => x.key === 'dpr').value;
const srd = (name) => clone(SRD.find((m) => m.name === name));
const tagsOf = (s, entry) => balanceCheck(s, { edition: edOf(s) }).rowTags.find((t) => t.loc.entry === entry)?.tags ?? [];

describe('1. exactly the five sheets the measurement named move, to its figures', () => {
  test('SRD 2014, SRD 2024 and the 80 recorded sheets: the Ice Devil 81, the Werebear 31, the Wererat 14, the Weretiger and Werewolf 23; nothing else moves', () => {
    const now = { srd2014: {}, srd2024: {}, recorded: {} };
    for (const x of PRINT_2014_RAW) { const b = legacyToBlock(x); if (Number.isFinite(b.cr) && b.hp > 0) now.srd2014[x.name] = dprOf(b, '2014'); }
    for (const m of SRD) now.srd2024[m.name] = dprOf(clone(m), '2024');
    for (const key of Object.keys(BEFORE.recorded)) now.recorded[key] = dprOf(JSON.parse(fs.readFileSync(path.join(REC, key), 'utf8')).sheet);
    expect(now).toEqual({ srd2014: dprAfterHomebrewOrder('2014', dprAfterDataOrder2014(BEFORE.srd2014)), srd2024: dprAfterHomebrewOrder('2024', dprAfterDataOrder2024({ ...BEFORE.srd2024, ...MOVES.srd2024 })), recorded: recordedAfterHomebrewOrder(BEFORE.recorded) });
    expect(MOVES.srd2024).toEqual({ 'Ice Devil': 81, Werebear: 31, Wererat: 14, Weretiger: 23, Werewolf: 23 });
  });
});

describe('2. the Ice Devil: two Ice Spears and its Tail, 24 + 24 + 33', () => {
  test('typed, read into fields, and with its Multiattack made by the form, it reads 81', () => {
    const typed = srd('Ice Devil');
    const read = ensureRowIds(clone(typed)); readSheet(read, { edition: '2024', write: false });
    const form = clone(typed); applyMultiattack(form, multiattackState(form).fields);
    expect([dprOf(typed), dprOf(read), dprOf(form)]).toEqual([81, 81, 81]);
  });
  test('the Tail\'s note says what the swap adds; the Ice Spear is priced as written, three of them', () => {
    const s = srd('Ice Devil');
    expect(tagsOf(s, 'Tail').find((t) => t.kind === 'swap')).toMatchObject({ perRound: 9 });
    expect(tagsOf(s, 'Ice Spear').find((t) => t.kind === 'priced')).toMatchObject({ count: 3, each: 24 });
  });
});

describe('3. a swap that adds nothing changes nothing', () => {
  test.each(['Dragon Turtle', 'Roc', 'Wereboar'])('%s: the attack it swaps in is no stronger; it reads as before, with no swap note', (name) => {
    const s = srd(name);
    expect(dprOf(s)).toBe(BEFORE.srd2024[name]);
    const all = balanceCheck(s, { edition: '2024' }).rowTags.flatMap((t) => t.tags.map((x) => x.kind));
    expect(all).not.toContain('swap');
  });
});

describe('4. the weakest attack is the one swapped out', () => {
  test('the Pit Fiend\'s mixed routine (Bite 18, two Devilish Claws 26, Fiery Mace 43) swapping in a 60 swaps out the Bite: 113 + 42', () => {
    // no SRD monster's swap has a mixed routine (each of the five makes one kind of attack), so this one is built here
    const PINNED = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../../../../tests/fixtures/statblock-recorded-sheets.json'), 'utf8'));
    const s = clone(PINNED.pitfiend.sheet);
    s.sections.Actions.push({ name: 'Hellfire Lash', text: '*Melee Attack Roll:* +14, reach 10 ft. 60 (11d10) Fire damage.' });
    ensureRowIds(s);
    const lash = s.sections.Actions.at(-1);
    applyMultiattack(s, { ...multiattackState(s).fields, replace: lash.id });
    expect(dprOf(s)).toBe(113 + (60 - 18));
  });
});
