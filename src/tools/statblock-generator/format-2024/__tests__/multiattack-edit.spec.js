/**
 * THE MULTIATTACK IN EDIT MODE, THE LOGIC BOTH CARDS CALL (scripts/smoke-evidence/HANDOFF-action-forms-stage-1-report-2026-12-04.md
 * to 7). Behaviour and storage; the only sentences compared are the writer's own output against itself.
 */
import fs from 'node:fs';
import path from 'node:path';
import { multiattackState, attackChoices, applyMultiattack, previewMultiattack, removeMultiattack, refreshSentences, pointersTo, dropPointer, actionsOf, setMultiattackText, readMultiattackText } from '../multiattack-edit.mjs';
import { inlineForPage, inlineOf, writeRow, rowContext, rowsOfSheet } from '../row-fields.mjs';
import { convertEdition } from '../generate.mjs';
import { balanceCheck } from '../balance-check.mjs';

const clone = (x) => JSON.parse(JSON.stringify(x));
const PINNED = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../../../../tests/fixtures/statblock-recorded-sheets.json'), 'utf8'));
const sheet = (k) => clone(PINNED[k].sheet);
const multi = (s) => actionsOf(s).find((r) => /^Multiattack$/.test(r.name));
const hasIds = (s) => rowsOfSheet(s).some((r) => r.id) || s.row_seq != null;

describe('the three states of the row (section 3)', () => {
  test('a Multiattack the reader reads is "read", one it cannot is "unread", a sheet with none is "none"', () => {
    expect(multiattackState(sheet('dragon')).state).toBe('read');
    expect(multiattackState(sheet('zolga')).state).toBe('read');
    expect(multiattackState(sheet('hydra')).state).toBe('unread'); // "as many Bite attacks as it has heads": no line holds it
    const none = sheet('dragon'); removeMultiattack(none);
    expect(multiattackState(none)).toMatchObject({ state: 'none', index: -1 });
  });
  test('reading it gives the sheet no ids and no fields: only saving a form does', () => {
    const s = sheet('dragon');
    multiattackState(s); attackChoices(s);
    expect(hasIds(s)).toBe(false);
    expect(multi(s).fields).toBeUndefined();
    applyMultiattack(s, multiattackState(s).fields);
    expect(hasIds(s)).toBe(true);
    expect(multiattackState(s).state).toBe('fields');
  });
});

describe('a choice of attacks on a 2014 sheet (section 12.3, the owner, 6 December)', () => {
  test('"makes three attacks, using Rapier, Kick, or Pistol." reads as one choice line, priced at three times the best', () => {
    const s = sheet('iress');
    const st = multiattackState(s);
    expect(st.state).toBe('read');
    expect(st.fields.lines).toHaveLength(1);
    expect(st.fields.lines[0]).toMatchObject({ count: 3 });
    expect(st.fields.lines[0].rows).toHaveLength(3);
    applyMultiattack(s, st.fields);
    const best = Math.max(...attackChoices(s).map((c) => c.avg));
    expect(balanceCheck(s, { edition: '2014' }).damageWorking.rounds.find((r) => r.kind === 'attacks').value).toBe(3 * best);
  });
  test('what the writer writes for it reads back to the same fields, and "in any combination" reads the same', () => {
    const s = sheet('iress');
    const { fields } = multiattackState(s);
    const ownSentence = multi(s).description;
    applyMultiattack(s, fields);
    // the sheet's own sentence, but for print's lower-case attack names (the owner's ruling)
    expect(multi(s).description.toLowerCase()).toBe(ownSentence.toLowerCase());
    expect(multiattackState({ ...clone(s), actions: s.actions.map((r) => (r.name === 'Multiattack' ? { name: r.name, description: r.description } : r)) }).fields).toEqual(fields);
    const withWords = clone(s);
    const m = withWords.actions.find((r) => r.name === 'Multiattack');
    delete m.fields; m.description = m.description.replace(/\.$/, ' in any combination.');
    expect(multiattackState(withWords).fields).toEqual(fields);
  });
});

describe('saving the form (section 4)', () => {
  test('writes the fields and the writer\'s sentence, and points at the sheet\'s own rows', () => {
    const s = sheet('pitfiend');
    const f = multiattackState(s).fields;
    const row = applyMultiattack(s, f);
    expect(row.fields).toEqual(f);
    expect(row.text).toBe(writeRow(row, rowContext(s, { edition: '2024', inline: s.inline })));
    const names = f.lines.flatMap((l) => l.rows).map((id) => rowsOfSheet(s).find((r) => r.id === id)?.name);
    expect(names).toEqual(['Bite', 'Devilish Claw', 'Fiery Mace']);
  });
  test('on a sheet with no Multiattack, a new row goes at the top of Actions', () => {
    const s = sheet('dragon'); removeMultiattack(s);
    const rend = attackChoices(s).find((c) => c.name === 'Rend');
    applyMultiattack(s, { kind: 'multiattack', lines: [{ count: 2, rows: [rend.id] }], replace: null, also: null });
    expect(actionsOf(s)[0].name).toBe('Multiattack');
    expect(actionsOf(s).filter((r) => r.name === 'Multiattack')).toHaveLength(1);
  });
  test('a new Multiattack on a sheet with no ids points at the attacks the GM picked, on both editions', () => {
    for (const k of ['dragon', 'zolga', 'pitfiend']) {
      const s = sheet(k); removeMultiattack(s);
      const picks = attackChoices(s);
      const pick = picks[picks.length - 1];
      applyMultiattack(s, { kind: 'multiattack', lines: [{ count: 2, rows: [pick.id] }], replace: null, also: null });
      const pointed = rowsOfSheet(s).find((r) => r.id === multi(s).fields.lines[0].rows[0]);
      expect([k, pointed?.name]).toEqual([k, pick.name]);
    }
  });
  test('the preview is what saving writes, and leaves the sheet as it was', () => {
    const s = sheet('pitfiend'); const before = JSON.stringify(s);
    const f = multiattackState(s).fields;
    const { text } = previewMultiattack(s, f);
    expect(JSON.stringify(s)).toBe(before);
    expect(applyMultiattack(s, f).text).toBe(text);
  });
  test('the page prices the saved routine line by line: the recorded Pit Fiend reads 113, typed or made by the form', () => {
    const s = sheet('pitfiend');
    const dpr = (x) => balanceCheck(x, { edition: '2024' }).stats.find((st) => st.key === 'dpr').value;
    // typed, it read 43 until stage 6 Part B (11 December: "one" read as the count, times the best attack); the page now
    // prices the fields its reader reads, so the typed routine reads as the form-made one
    expect(dpr(s)).toBe(113);
    applyMultiattack(s, multiattackState(s).fields);
    expect(dpr(s)).toBe(18 + 2 * 26 + 43); // Bite, two Devilish Claws, Fiery Mace, from the sheet's own rows
  });
});

describe('keeping the sentence true (section 6)', () => {
  test('a rename rewrites the sentence and not the price', () => {
    const s = sheet('pitfiend'); applyMultiattack(s, multiattackState(s).fields);
    const dpr = (x) => balanceCheck(x, { edition: '2024' }).stats.find((st) => st.key === 'dpr').value;
    const price = dpr(s);
    actionsOf(s).find((r) => r.name === 'Devilish Claw').name = 'Hellclaw';
    refreshSentences(s);
    expect(multi(s).text).toBe(writeRow(multi(s), rowContext(s, { edition: '2024', inline: s.inline })));
    expect(multi(s).text).toContain('Hellclaw');
    expect(dpr(s)).toBe(price);
  });
  test('removing an attack the routine uses takes its line out; removing the last takes the routine with it', () => {
    const s = sheet('pitfiend'); applyMultiattack(s, multiattackState(s).fields);
    const row = (n) => actionsOf(s).find((r) => r.name === n);
    expect(pointersTo(s, row('Devilish Claw'))).toMatchObject({ empties: false });
    expect(dropPointer(s, row('Devilish Claw'))).toBe('kept');
    expect(multi(s).fields.lines).toHaveLength(2);
    expect(multi(s).text).not.toContain('Devilish Claw');
    expect(dropPointer(s, row('Bite'))).toBe('kept');
    expect(pointersTo(s, row('Fiery Mace'))).toMatchObject({ empties: true });
    expect(dropPointer(s, row('Fiery Mace'))).toBe('removed');
    expect(multi(s)).toBeUndefined();
  });
  test('a row the routine does not use asks nothing', () => {
    const s = sheet('pitfiend'); applyMultiattack(s, multiattackState(s).fields);
    const other = actionsOf(s).find((r) => !/Multiattack|Bite|Devilish Claw|Fiery Mace/.test(r.name) && r.id && r.id !== multi(s).fields.replace);
    expect(pointersTo(s, other)).toBeNull();
  });
});

describe('the monster\'s name in a sentence (section 5)', () => {
  test('the page never names a sheet by a word list: with no inline and no "<subject> makes", it is "the creature"', () => {
    const s = sheet('dragon');
    delete s.inline;
    multi(s).text = 'Three bites, then it is done.';
    actionsOf(s).push({ name: 'Glare', text: 'The wyrm targets one creature it can see within 30 feet.' });
    expect(inlineOf(s)).toBe('the wyrm'); // what the measurement's word list would say: the test can tell them apart
    expect(inlineForPage(s)).toBe('the creature');
    const rend = attackChoices(s).find((c) => c.name === 'Rend');
    expect(applyMultiattack(s, { kind: 'multiattack', lines: [{ count: 3, rows: [rend.id] }], replace: null, also: null }).text).toMatch(/^The creature makes/);
  });
  test('the subject of the Multiattack\'s own "… makes" sentence is the page\'s first guess, and the GM\'s answer is saved', () => {
    const s = sheet('golddragon');
    expect(s.inline).toBeUndefined();
    expect(inlineForPage(s)).toBe('the dragon'); // "The dragon can use its Frightful Presence. It then makes …"
    applyMultiattack(s, multiattackState(s).fields, { inline: 'the wyrm' });
    expect(s.inline).toBe('the wyrm');
    expect(multi(s).description).toMatch(/^The wyrm /);
  });
});

describe('the other edition (section 7): a row with fields is written, never converted by a model', () => {
  // the model "converts" every row by echoing it, and rewrites the Multiattack into nonsense
  const fakeModel = async (prompt) => {
    const json = /ENTRIES TO CONVERT \(grouped by section\):\n([\s\S]*?)\n\nReturn ONLY/.exec(prompt)?.[1];
    if (!json) return '{}';
    const entries = JSON.parse(json);
    for (const es of Object.values(entries)) for (const e of es) if (/^Multiattack/.test(e.name)) e.text = 'A MODEL WROTE THIS.';
    return JSON.stringify(entries);
  };
  test('2024 to 2014: the Multiattack keeps its id and fields and carries the 2014 writer\'s sentence', async () => {
    const s = sheet('pitfiend'); applyMultiattack(s, multiattackState(s).fields);
    const out = await convertEdition(s, fakeModel, { degraded: true });
    const row = out.actions.find((r) => r.name === 'Multiattack');
    expect(row.id).toBe(multi(s).id);
    expect(row.fields).toEqual(multi(s).fields);
    expect(row.description).not.toMatch(/MODEL/);
    expect(row.description).toBe(writeRow(row, rowContext(out, { edition: '2014', inline: s.inline })));
  });
  test('2014 to 2024: the same, the other way', async () => {
    const s = sheet('zolga'); applyMultiattack(s, multiattackState(s).fields);
    const out = await convertEdition(s, fakeModel, { degraded: true });
    const row = out.sections.Actions.find((r) => r.name === 'Multiattack');
    expect(row.fields).toEqual(multi(s).fields);
    expect(row.text).not.toMatch(/MODEL/);
    expect(row.text).toBe(writeRow(row, rowContext(out, { edition: '2024', inline: s.inline })));
  });
});

describe('the Multiattack written by hand (the sheet editor, section 5)', () => {
  test('saving by hand stores the text, keeps the row id and removes the fields', () => {
    for (const k of ['pitfiend', 'zolga']) {
      const s = sheet(k);
      const row = applyMultiattack(s, multiattackState(s).fields);
      const id = row.id;
      setMultiattackText(s, 'It bites twice.');
      expect(multi(s).id).toBe(id);
      expect(multi(s).fields).toBeUndefined();
      expect(multi(s).text ?? multi(s).description).toBe('It bites twice.');
      expect(multiattackState(s).state).toBe('unread');
    }
  });
  test('a sheet with none gets one row, at the top of Actions', () => {
    const s = sheet('dragon'); removeMultiattack(s);
    setMultiattackText(s, 'It bites twice.');
    expect(actionsOf(s)[0].name).toBe('Multiattack');
    expect(actionsOf(s).filter((r) => r.name === 'Multiattack')).toHaveLength(1);
  });
  test('a sentence the reader reads comes back as the fields it says, pointing at the sheet\'s own rows', () => {
    const s = sheet('pitfiend');
    const { fields, text } = multiattackState(s);
    expect(readMultiattackText(s, text)).toEqual(fields);
    expect(readMultiattackText(s, 'It does something strange.')).toBeNull();
    // on a sheet with no Multiattack, the ids read are the ones the form's choices carry
    const none = sheet('pitfiend'); removeMultiattack(none);
    const read = readMultiattackText(none, text);
    const named = (id) => attackChoices(none).find((c) => c.id === id)?.name;
    expect(read.lines.flatMap((l) => l.rows).map(named)).toEqual(['Bite', 'Devilish Claw', 'Fiery Mace']);
  });
});
