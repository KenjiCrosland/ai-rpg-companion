/**
 * THE SHEET EDITOR'S EDIT STATE (scripts/smoke-evidence/HANDOFF-sheet-editor-report-2026-12-06.md). Storage only: what a
 * sheet stores after the editor opens it, a field is written, or a CR moves. No test reads wording we wrote.
 */
import fs from 'node:fs';
import path from 'node:path';
import { openEdit, finishEdit, liveSheet, FIELDS, fieldsOf, shownAtOpen, SECTIONS, rowsOf, textKey, scoreKeys, scoreOf, setScore, changeCr, crValue, editSignature, hpFix, applyHpFix } from '../sheet-edit.mjs';
import { modOf } from '../row-numbers.mjs';

const ROOT = path.resolve(__dirname, '../../../../..');
const REC = path.join(ROOT, 'src/tools/statblock-generator/reskin/__tests__/fixtures/recordings');
const clone = (x) => JSON.parse(JSON.stringify(x));

// every recorded sheet of both forties, their cached other editions, and the pinned sheets (119)
const SHEETS = [];
for (const d of ['gm40-2026-11-25', 'baseline-2026-11-25']) for (const f of fs.readdirSync(path.join(REC, d)).sort()) {
  const s = JSON.parse(fs.readFileSync(path.join(REC, d, f), 'utf8')).sheet;
  if (!s) continue;
  SHEETS.push([`${d.slice(0, 4)} ${f.slice(0, 2)} ${s.name}`, s]);
  if (s.other_edition) SHEETS.push([`${d.slice(0, 4)} ${f.slice(0, 2)} ${s.name} (other edition)`, s.other_edition]);
}
const PINNED = JSON.parse(fs.readFileSync(path.join(ROOT, 'tests/fixtures/statblock-recorded-sheets.json'), 'utf8'));
for (const [k, v] of Object.entries(PINNED)) SHEETS.push([`pinned ${k}`, v.sheet]);
const pinned = (k) => clone(PINNED[k].sheet);

describe('a sheet opened and saved with no edit stores what was opened (test 1)', () => {
  test('there are 119 sheets, of both editions', () => {
    expect(SHEETS).toHaveLength(119);
    expect(SHEETS.some(([, s]) => s.sections)).toBe(true);
    expect(SHEETS.some(([, s]) => !s.sections)).toBe(true);
  });
  test.each(SHEETS)('%s', (_, sheet) => {
    expect(finishEdit(openEdit(sheet))).toEqual(sheet);
  });
});

// a value for a field that is not the sheet's own
const otherValue = (f, now) => {
  if (f.kind === 'number' || f.kind === 'hp') return (Number(now) || 10) + 3;
  if (f.kind === 'line') return String(now ?? '').replace(/^\s*\d+/, (n) => String(Number(n) + 3));
  return `${now ?? ''} (edited)`;
};
const strip = (s, key) => { const c = clone(s); delete c[key]; return c; };

describe('each field writes its own value and nothing else (test 2)', () => {
  for (const [ed, sheet] of [['2024', pinned('dragon')], ['2014', pinned('iress')]]) {
    const fields = fieldsOf(ed).filter((f) => f.kind !== 'cr' && shownAtOpen(f, sheet));
    test.each(fields.map((f) => [f.key, f]))(`${ed}: %s`, (key, f) => {
      const st = openEdit(sheet);
      const value = otherValue(f, st.draft[key]);
      st.draft[key] = value;
      const out = finishEdit(st);
      expect(out[key]).toEqual(value);
      expect(strip(out, key)).toEqual(strip(sheet, key));
    });
  }
  test('2024: a score moves its own save and modifier and nothing else', () => {
    const sheet = pinned('dragon');
    const st = openEdit(sheet);
    setScore(st, 'INT', sheet.stats.INT + 4);
    const out = finishEdit(st);
    expect(out.stats.INT).toBe(sheet.stats.INT + 4);
    expect(out.saves.INT - sheet.saves.INT).toBe(modOf(sheet.stats.INT + 4) - modOf(sheet.stats.INT));
    const rest = (s) => { const c = clone(s); delete c.stats.INT; delete c.saves.INT; return c; };
    expect(rest(out)).toEqual(rest(sheet));
  });
  test('2014: a score rewrites the ability line and the save and skills that use it, and nothing else', () => {
    const sheet = pinned('iress');
    const st = openEdit(sheet);
    setScore(st, 'CHA', 1);
    const out = finishEdit(st);
    expect(out.attributes).toContain('CHA 1 (-5)');
    // CHA 18 (+4) to 1 (-5): the CHA save and Persuasion move by -9 (the known-bugs order, item 2); CON and Athletics stay
    expect([out.saving_throws, out.skills]).toEqual(['CON +7, CHA -1', 'Athletics +7, Persuasion -1']);
    const rest = (x) => { const c = clone(x); for (const k of ['attributes', 'saving_throws', 'skills']) delete c[k]; return c; };
    expect(rest(out)).toEqual(rest(sheet));
  });
  test('a row edit stores the text typed, in the section it was typed in', () => {
    for (const k of ['dragon', 'iress']) {
      const sheet = pinned(k);
      const st = openEdit(sheet);
      const sec = SECTIONS[st.edition][1]; // Actions
      const row = rowsOf(st, sec)[1];
      row[textKey(st.edition)] = 'A new sentence.';
      const out = finishEdit(st);
      const list = st.edition === '2024' ? out.sections.Actions : out.actions;
      expect(list[1][textKey(st.edition)]).toBe('A new sentence.');
    }
  });
});

describe('the derived numbers', () => {
  test('2024: a save keeps what it carried beyond its score and proficiency (expertise) when the score moves', () => {
    const sheet = pinned('dragon');
    const prof = scoreKeys(openEdit(sheet)).find((s) => sheet.saves[s] > modOf(sheet.stats[s]));
    sheet.saves[prof] += 2; // two more than the rule gives
    const st = openEdit(sheet);
    setScore(st, prof, sheet.stats[prof] + 2);
    expect(finishEdit(st).saves[prof]).toBe(modOf(sheet.stats[prof] + 2) + sheet.pb + 2);
  });
  test('2024: a CR change and a score change together give a proficient save the new bonus and the new modifier', () => {
    const sheet = pinned('dragon');
    const prof = STAT_PROF(sheet);
    const st = openEdit(sheet);
    setScore(st, prof, sheet.stats[prof] + 4);
    changeCr(st, '17');
    const out = finishEdit(st);
    expect(out.saves[prof]).toBe(modOf(sheet.stats[prof] + 4) + out.pb);
    expect(out.pb).not.toBe(sheet.pb);
  });
  test('2024: initiative follows Dexterity and keeps the proficiency it carried', () => {
    const sheet = pinned('dragon');
    sheet.initiative_bonus = modOf(sheet.stats.DEX) + 5; sheet.initiative_score = 10 + sheet.initiative_bonus;
    const st = openEdit(sheet);
    setScore(st, 'DEX', sheet.stats.DEX + 4);
    const out = finishEdit(st);
    expect(out.initiative_bonus).toBe(modOf(sheet.stats.DEX + 4) + 5);
    expect(out.initiative_score).toBe(10 + out.initiative_bonus);
  });
  test('a CR change and back stores the sheet as opened, on both editions', () => {
    for (const [k, to] of [['dragon', '17'], ['iress', '1/2']]) {
      const sheet = pinned(k);
      const st = openEdit(sheet);
      const from = crValue(st);
      const before = editSignature(st);
      changeCr(st, to);
      expect(editSignature(st)).not.toBe(before);
      changeCr(st, from);
      expect(editSignature(st)).toBe(before);
      expect(finishEdit(st)).toEqual(sheet);
    }
  });
  test('the live sheet holds the floors Save keeps: armor class and hit points never below 1', () => {
    const st = openEdit(pinned('dragon'));
    st.draft.ac = -5; st.draft.hp = -20;
    expect([liveSheet(st).ac, liveSheet(st).hp]).toEqual([1, 1]);
    const st14 = openEdit(pinned('iress'));
    st14.draft.armor_class = '-5 (splint)';
    expect(liveSheet(st14).armor_class).toBe('1 (splint)');
  });
  test('the hit point fix sets hit points to their dice on both editions', () => {
    const st = openEdit(pinned('dragon'));
    st.draft.hp = 50;
    const fix = hpFix(st);
    applyHpFix(st, fix.dice ?? fix.keep);
    expect(hpFix(st)).toBeNull();
    const st14 = openEdit(pinned('iress'));
    st14.draft.hit_points = '50 (15d8 + 45)';
    const fix14 = hpFix(st14);
    applyHpFix(st14, fix14.dice ?? fix14.keep);
    expect(hpFix(st14)).toBeNull();
  });
  test('an optional line shows at open only when the sheet has something in it, on both editions', () => {
    for (const k of ['dragon', 'iress']) {
      const sheet = pinned(k);
      for (const f of fieldsOf(openEdit(sheet).edition).filter((x) => x.optional)) {
        expect([k, f.key, shownAtOpen(f, sheet)]).toEqual([k, f.key, !!sheet[f.key] && sheet[f.key] !== 'None']);
      }
    }
  });
});

describe('an optional line added in this edit (the sheet editor report, section 11)', () => {
  // a line the pinned sheet does not have, per edition
  const missing = (sheet) => fieldsOf(sheet.sections ? '2024' : '2014').find((f) => f.optional && !(f.key in sheet));
  test('added and left empty: no key is stored and it is not an unsaved change', () => {
    for (const k of ['dragon', 'iress']) {
      const sheet = pinned(k);
      const f = missing(sheet);
      expect(f).toBeTruthy();
      const st = openEdit(sheet);
      const before = editSignature(st);
      st.draft[f.key] = ''; // the GM added the line and typed nothing
      expect(editSignature(st)).toBe(before);
      expect(f.key in finishEdit(st)).toBe(false);
      expect(finishEdit(st)).toEqual(sheet);
    }
  });
  test('added and filled: stored under its key', () => {
    for (const k of ['dragon', 'iress']) {
      const sheet = pinned(k);
      const f = missing(sheet);
      const st = openEdit(sheet);
      st.draft[f.key] = 'Shortsword, Chain Mail';
      expect(finishEdit(st)[f.key]).toBe('Shortsword, Chain Mail');
    }
  });
});

describe('the score accessors read the sheet in its own shape', () => {
  test('2014 scores come from the ability line, in its order', () => {
    const iress = pinned('iress');
    const st = openEdit(iress);
    expect(scoreKeys(st)).toEqual(['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA']);
    for (const k of scoreKeys(st)) expect(iress.attributes).toContain(`${k} ${scoreOf(st, k)} `);
  });
});

function STAT_PROF(sheet) {
  return ['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA'].find((s) => sheet.saves?.[s] > modOf(sheet.stats[s]));
}
