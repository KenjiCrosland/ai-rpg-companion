/**
 * "COPY AS TEXT": THE STAT BLOCK AND ITS CHECK (plans/HANDOFF-share-as-text-order-2026-12-28.md, part 5). The copy says
 * what the card shows, the check in the page's own numbers, and nothing a card does not show.
 */
import fs from 'node:fs';
import path from 'node:path';
import { statblockText, checkText, shareText } from '../sheet-text.mjs';
import { balanceCheck } from '../balance-check.mjs';
import { playsLikeText, show } from '../../components/balance-words.mjs';
import { parseStatblockText } from '@/tools/statblock-converter/statblock-text-parser.mjs';
import { sheetFromSrd, srdRows } from '@/tools/statblock-maker/templates/srd-pick.mjs';
import { sheetFromTemplate } from '@/tools/statblock-maker/templates/template-sheet.mjs';
import { LINES } from '@/tools/statblock-generator/reskin/route.mjs';

let quiet;
beforeAll(() => { quiet = [jest.spyOn(console, 'log').mockImplementation(() => {}), jest.spyOn(console, 'warn').mockImplementation(() => {})]; });
afterAll(() => quiet.forEach((s) => s.mockRestore()));

const FIX = path.join(__dirname, 'fixtures/homebrew');
const FIXTURES = ['tranquil-monk.md', 'yellow-emu.md', 'overly-prepared-wizard.md', 'archfey.md'];
const paste = (f) => parseStatblockText(fs.readFileSync(path.join(FIX, f), 'utf8'));
const URL_ = 'https://cros.land/dnd-5e-stat-block-maker/';
const editionOf = (s) => (s.sections ? '2024' : '2014');
const checkOf = (s) => balanceCheck(JSON.parse(JSON.stringify(s)), { edition: editionOf(s) });
const copyOf = (s) => shareText(s, checkOf(s), URL_);
/** the copy as a reader sees it: the two spaces that keep a line break on Reddit are not part of the words */
const plain = (t) => t.replace(/ {2}\n/g, '\n');

/** every sheet the maker can hold, by where it came from */
function everySheet() {
  const out = [];
  for (const ed of ['2024', '2014']) for (const { name } of srdRows(ed)) out.push([`SRD ${ed} ${name}`, sheetFromSrd(name, ed)]);
  for (const f of FIXTURES) out.push([`paste ${f}`, paste(f).model]);
  for (const ed of ['2024', '2014']) for (const l of LINES) for (const cr of [1, 5, 12, 20]) {
    out.push([`template ${ed} ${l.id} CR ${cr}`, sheetFromTemplate(l.id, cr, { edition: ed })]);
  }
  return out;
}
const ROWS_2014 = ['abilities', 'actions', 'bonus_actions', 'reactions', 'legendary_actions'];
const rowsOf = (s) => (s.sections ? Object.values(s.sections).flat().map((r) => [r.name, r.text]) : ROWS_2014.flatMap((k) => s[k] ?? []).map((r) => [r.name, r.description]));
/** the header values each card prints when they are there */
function headerValues(s) {
  if (s.sections) {
    return ['name', 'size', 'type', 'subtype', 'alignment', 'ac', 'hp', 'hp_formula', 'speed', 'skills', 'vulnerabilities', 'resistances', 'immunities', 'gear',
      'senses', 'languages'].map((k) => s[k]).concat([s.cr_str ?? s.cr]);
  }
  return ['name', 'type_and_alignment', 'armor_class', 'hit_points', 'speed', 'skills', 'saving_throws', 'damage_vulnerabilities', 'damage_resistances',
    'damage_immunities', 'condition_immunities', 'senses', 'languages', 'challenge_rating', 'proficiency_bonus'].map((k) => s[k]).filter((v) => v !== 'None');
}
const JUNK = /undefined|null|NaN|\[object Object\]/;
/** an expected text: "⏎" marks a line that ends with the two spaces Reddit needs to keep the break */
const brk = (t) => t.replace(/⏎\n/g, '  \n');

describe('nothing the card shows is missing', () => {
  const sheets = everySheet();
  test(`${sheets.length} sheets: every row's name and text, and every header value, are in the copy`, () => {
    const misses = [];
    for (const [label, s] of sheets) {
      const t = plain(copyOf(s));
      for (const [name, text] of rowsOf(s)) {
        if (String(name ?? '').trim() && !t.includes(String(name).trim())) misses.push(`${label}: row name "${name}"`);
        if (String(text ?? '').trim() && !t.includes(String(text).trim())) misses.push(`${label}: the text of "${name}"`);
      }
      for (const v of headerValues(s)) if (v != null && String(v).trim() && !t.includes(String(v).trim())) misses.push(`${label}: "${v}"`);
    }
    expect(misses).toEqual([]);
  }, 120000);
  test('no copy writes "undefined", "null", "NaN" or "[object Object]"', () => {
    const junk = sheets.filter(([, s]) => JUNK.test(copyOf(s))).map(([label]) => label);
    expect(junk).toEqual([]);
  }, 120000);
});

describe('the check half is the page\'s own', () => {
  test.each([...FIXTURES.map((f) => [f, () => paste(f).model]), ['Owlbear 2024', () => sheetFromSrd('Owlbear', '2024')], ['Lich 2014', () => sheetFromSrd('Lich', '2014')]])(
    '%s: each stat\'s value and typical, and what it plays like', (_, make) => {
      const s = make(); const check = checkOf(s); const t = checkText(s, check);
      for (const st of check.stats.filter((x) => x.value != null && x.verdict !== 'none')) {
        expect(t).toContain(`- ${st.label}: ${show(st, st.value)} (typical ${show(st, st.band.typical)}`);
      }
      expect(t).toContain(playsLikeText(check));
    },
  );
  test('a sheet whose CR cannot be read gets the stat block and the bar\'s one line', () => {
    const s = { ...sheetFromSrd('Owlbear', '2024'), cr: 'abc', cr_str: 'abc', challenge_rating: 'abc' };
    const t = copyOf(s);
    expect(t).toContain('**Owlbear**');
    expect(t).toContain('The CR could not be read, so balance was not checked.');
    expect(t).not.toMatch(/- Hit points/);
  });
  test('the copy leaves out the editor\'s instruction "Edit the sheet to say what each counts as."', () => {
    const t = copyOf(paste('yellow-emu.md').model);
    expect(t).toContain('Not counted: Fiery Rejuvanation and Wing Flap.');
    expect(t).not.toMatch(/Edit the sheet/);
  });
});

describe('the form', () => {
  // "offense CR 4" since the uses-a-row order (28 December): the 2024 CR 4 damage typical rose 26 → 28; the Owlbear's own
  // damage, 28, is unchanged
  test('the 2024 Owlbear, exactly', () => {
    expect(copyOf(sheetFromSrd('Owlbear', '2024'))).toBe(brk(`**Owlbear**⏎
Large Monstrosity, Unaligned

AC 13 · Initiative +1 (11)⏎
HP 59 (7d10 + 21)⏎
Speed 40 ft., Climb 40 ft.

STR 20 (+5) · DEX 12 (+1) · CON 17 (+3) · INT 3 (-4) · WIS 12 (+1) · CHA 7 (-2)⏎
Skills: Perception +5⏎
Senses: darkvision 60 ft.; Passive Perception 15⏎
Languages: None⏎
CR 3 (XP 700; PB +2)

**Actions**

**Multiattack.** The owlbear makes two Rend attacks.

**Rend.** *Melee Attack Roll:* +7, reach 5 ft. 14 (2d8 + 5) Slashing damage.

**Balance check**

Balance at CR 3: on target⏎
Plays like its CR (defense CR 2, offense CR 4)

- Hit points: 59 (typical 65, 9% under)
- Armor class: 13 (typical 15, 2 under)
- Attack bonus: +7 (typical +5, 2 over)
- Damage per round: 28 (typical 24, 17% over)

Every round, Multiattack: 28.⏎
Compared with 22 SRD monsters at CR 3.

Checked with Kenji's Stat Block Maker: https://cros.land/dnd-5e-stat-block-maker/`));
  });
  test('the archfey (a pasted 2014 sheet), exactly', () => {
    expect(copyOf(paste('archfey.md').model)).toBe(brk(fs.readFileSync(path.join(FIX, 'archfey.copy.txt'), 'utf8')));
  });
  test('2024 saves: one line naming those that differ from the modifier, and none when none do', () => {
    expect(statblockText(sheetFromSrd('Lich', '2024'))).toMatch(/\nSaves: DEX \+10, CON \+10, INT \+12, WIS \+9 {2}\n/);
    expect(statblockText(sheetFromSrd('Owlbear', '2024'))).not.toMatch(/Saves:/);
  });
  test('a line break inside a row keeps its line: two spaces before it, the words as stored', () => {
    const s = { ...sheetFromSrd('Owlbear', '2024') };
    s.sections = { Actions: [{ name: 'Spellcasting', text: 'It casts:\nAt will: light\n1/day: sleep' }] };
    expect(statblockText(s)).toContain('**Spellcasting.** It casts:  \nAt will: light  \n1/day: sleep');
  });
  test('a 2014 row kept in reactions or bonus actions (the Save form can put one there) is in the copy, under its heading', () => {
    const s = { ...sheetFromSrd('Owlbear', '2014'), reactions: [{ name: 'Snap Back', description: 'When hit, it bites.' }], bonus_actions: [{ name: 'Lunge', description: 'It moves 10 feet.' }] };
    const t = statblockText(s);
    expect(t).toContain('**Bonus Actions**\n\n**Lunge.** It moves 10 feet.');
    expect(t).toContain('**Reactions**\n\n**Snap Back.** When hit, it bites.');
  });
  test('the 2014 legendary preamble is the card\'s sentence', () => {
    expect(statblockText(sheetFromSrd('Lich', '2014'))).toContain("**Legendary Actions**\n\nThe lich can take 3 legendary actions, choosing from the options below. Only one legendary action option can be used at a time and only at the end of another creature's turn. The lich regains spent legendary actions at the start of its turn.");
  });
});

describe('what a copy must not carry, and what it survives', () => {
  test('nothing a GM typed into the generator, no other edition, origin or row ids', () => {
    const s = { ...sheetFromSrd('Owlbear', '2024'), generation: { userConcept: 'my secret campaign villain' }, other_edition: { name: 'Other Owlbear' }, origin: { kind: 'srd', name: 'origin-marker' } };
    s.sections = { Actions: s.sections.Actions.map((r, i) => ({ ...r, id: `row-id-${i}` })) };
    const t = copyOf(s);
    expect(t).not.toMatch(/secret campaign|Other Owlbear|origin-marker|row-id-/);
  });
  test('a field of the wrong kind is left out, never written as junk', () => {
    const BAD = ['', 5, true, { a: 'b' }, { a: 1 }, ['x'], null];
    const junk = [];
    for (const ed of ['2024', '2014']) for (const name of ['Owlbear', 'Lich']) {
      const src = sheetFromSrd(name, ed);
      for (const k of Object.keys(src)) for (const bad of BAD) {
        const s = { ...JSON.parse(JSON.stringify(src)), [k]: bad };
        let t; try { t = statblockText(s); } catch (e) { junk.push(`${ed} ${name} ${k}=${JSON.stringify(bad)}: threw ${e.message}`); continue; }
        if (JUNK.test(t)) junk.push(`${ed} ${name} ${k}=${JSON.stringify(bad)}`);
      }
    }
    expect(junk).toEqual([]);
  });
});
