/**
 * THE ROW NOTES IN PLAIN WORDS (3 December, scripts/smoke-evidence/HANDOFF-row-notes-plain-words-report-2026-12-03.md, test categories 1 and 2).
 * Each note carries the figures its tag holds, and the damage sum is the read's own rounds. The sentences are
 * reviewed by hand; these tests check the numbers and names in them, not their wording.
 */
import fs from 'node:fs';
import path from 'node:path';
import { balanceCheck } from '../format-2024/balance-check.mjs';
import { damageOf } from '../format-2024/expected-values.mjs';
import { fromLegacyModel } from '../format-2024/generate.mjs';
import { tagText, damageSum } from '../components/balance-words.mjs';
import { PRINT_2014, PRINT_2014_RAW } from '../reskin/print-2014.mjs';

const SRD52 = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../../data/srd52-monsters.json'), 'utf8'));
const print2024 = (Array.isArray(SRD52) ? SRD52 : Object.values(SRD52)).filter((m) => m.sections);
const as2014Page = (x) => ({ ...x, attributes: `STR ${x.str} (+0), DEX ${x.dex} (+0), CON ${x.con} (+0), INT ${x.int} (+0), WIS ${x.wis} (+0), CHA ${x.cha} (+0)`, type_and_alignment: `${x.size} ${x.type}, ${x.alignment}` });
const print2014 = PRINT_2014_RAW.filter((x) => PRINT_2014.some((b) => b.name === x.name)).map(as2014Page);
const REC = path.resolve(__dirname, '../reskin/__tests__/fixtures/recordings');
const forties = ['gm40-2026-11-25', 'baseline-2026-11-25'].flatMap((d) => fs.readdirSync(path.join(REC, d)).map((f) => JSON.parse(fs.readFileSync(path.join(REC, d, f), 'utf8')).sheet).filter(Boolean));
const ALL = { '2024 SRD': () => print2024.map((s) => ['2024', s]), '2014 SRD': () => print2014.map((s) => ['2014', s]), 'the forties': () => forties.map((s) => [s.sections ? '2024' : '2014', s]) };
const r = Math.round;

// the figures a note must show: the attack bonus and save DC from the check's own stats (not the tag's copy of them),
// the rest from the tag the readers built
const figures = (t, res) => {
  const stat = (k) => res.stats.find((x) => x.key === k).value;
  switch (t.kind) {
    case 'sets-atk': return [`+${stat('atk')}`, ...(t.others ? [String(t.others)] : [])];
    case 'sets-dc': return [`(${stat('dc')})`, ...(t.others ? [String(t.others)] : [])];
    case 'multiattack': return [String(r(t.perRound)), ...(t.rounds < 3 ? [String(t.rounds)] : [])];
    case 'priced': return t.routine ? [String(t.count), String(r(t.each))] : [String(r(t.perRound)), ...(t.rounds < 3 ? [String(t.rounds)] : [])];
    case 'named': return [t.pricedAs];
    case 'rays': case 'replace': case 'legendary': return [String(r(t.perRound))];
    case 'ability': return [String(r(t.values[0].value)), ...(t.rounds < 3 ? [String(t.rounds)] : [])];
    case 'spells': return t.values.map((v) => `${v.label} (${r(v.value)}`);
    case 'not-counted': return t.reason === 'weaker-attack' && t.stronger ? [t.stronger] : [];
    default: return [];
  }
};

describe('1. every note carries its numbers', () => {
  test.each(Object.keys(ALL))('%s', (which) => {
    let notes = 0; const missing = [];
    for (const [ed, s] of ALL[which]()) {
      const res = balanceCheck(s, { edition: ed });
      for (const { loc, tags } of res.rowTags) for (const t of tags) {
        const text = tagText(t).text; notes += 1;
        if (!text) missing.push(`${s.name} / ${loc.entry}: ${t.kind} has no note`);
        for (const f of figures(t, res)) if (!text.includes(f)) missing.push(`${s.name} / ${loc.entry}: ${t.kind} lacks ${f}`);
      }
    }
    expect(missing).toEqual([]);
    expect(notes).toBeGreaterThan(which === 'the forties' ? 200 : 500);
  });
  test('a note is never a tooltip: no tag gives one', () => {
    for (const [ed, s] of [...ALL['2024 SRD'](), ...ALL['the forties']()]) {
      for (const { tags } of balanceCheck(s, { edition: ed }).rowTags) for (const t of tags) expect(tagText(t).title).toBeUndefined();
    }
  });
});

describe('2. the damage sum is the read\'s own rounds', () => {
  test.each(Object.keys(ALL))('%s: every round, in order, with its label and its amount less what is added to every round; none on a sheet with no damage', (which) => {
    const wrong = [];
    for (const [ed, s] of ALL[which]()) {
      const res = balanceCheck(s, { edition: ed }); const w = res.damageWorking; const sum = damageSum(w);
      if (!w || w.rounds.every((x) => !x.value)) { if (sum) wrong.push(`${s.name}: a sum with no damage`); continue; }
      if (!sum) { wrong.push(`${s.name}: no sum`); continue; }
      // legendary damage and a bonus-action save are added to every round and named once at the end (the unlimited-saves order)
      const every = (part) => r((w.rounds[0].rows ?? []).filter((x) => x.part === part).reduce((a, x) => a + x.amount, 0));
      const leg = every('legendary') + every('bonus');
      let at = 0;
      for (const x of w.rounds) {
        const piece = `${x.label}: ${r(x.value) - leg}`;
        const i = sum.indexOf(piece, at);
        if (i < 0) { if (!(sum.indexOf(piece) >= 0 && w.rounds.every((y) => y.label === x.label && y.value === x.value))) wrong.push(`${s.name}: "${piece}" not in order in "${sum}"`); } else at = i + 1;
      }
      for (const part of ['legendary', 'bonus']) if (every(part) && !sum.includes(String(every(part)))) wrong.push(`${s.name}: ${part} ${every(part)} not named`);
    }
    expect(wrong).toEqual([]);
  });
  test('an attacks round is named for the Multiattack when there is one, else for the attack it was priced on', () => {
    let withMulti = 0; let without = 0;
    for (const [ed, s] of [...ALL['2024 SRD'](), ...ALL['2014 SRD']()]) {
      const m = s.sections ? s : fromLegacyModel(s);
      const b = damageOf(m, ed).best; const st = b.sustained;
      for (const x of b.rounds.filter((y) => y.kind === 'attacks')) {
        if (st.multiRow) { withMulti += 1; expect([s.name, x.label]).toEqual([s.name, st.multiRow.e.name]); } else if (st.used) { without += 1; expect([s.name, x.label]).toEqual([s.name, st.used.name]); }
      }
    }
    expect(withMulti).toBeGreaterThan(200);
    expect(without).toBeGreaterThan(200);
  });
});
