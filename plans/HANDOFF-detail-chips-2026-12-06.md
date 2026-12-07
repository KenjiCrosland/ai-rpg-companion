# Work order: chips for resistances and immunities (Fable to Opus, 6 December)

Read first: `parchment.md` and `src/parchment/CLAUDE.md`; board 8 of the mockup, "The sheet editor, tightened"
(`project/EditorTight.dc.html` on `https://claude.ai/artifact/KKqNhPDkQuyXYCBjXBwH36`, read with the Artifact tool):
its Resistances and Immunities rows are the drawing; and `format-2024/sheet-edit.mjs`, which holds the editor's fields.

## 0. What the owner has ruled (6 December)

- "should we have auto suggest? like for resistances and immunities" — yes.
- "are resistances and immunities added as chips?" — Fable drew them on board 8; the owner: "looks good".
- Size, type and alignment already suggest as the GM types (built in the styling pass). This order is the list fields.

## 1. What a GM gets

In the sheet editor, the lines that are lists of damage types and conditions become chip fields:

- each item is a chip with a small ✕ that removes it;
- an "Add…" slot at the end takes typing, and suggests from print's lists;
- anything can still be typed: "Charmed (with Mind Blank)" becomes a chip too.

The fields:

| Edition | Field | Suggests |
|---|---|---|
| 2024 | Resistances, Vulnerabilities | damage types |
| 2024 | Immunities | damage types and conditions |
| 2014 | Damage resistances, Damage immunities, Damage vulnerabilities | damage types |
| 2014 | Condition immunities | conditions |

Everything else in the editor stays as it is. Skills, senses, languages and gear stay text boxes.

## 2. What is true today (measured 6 December)

`node --import ./scripts/alias-loader.mjs scripts/measure-detail-lists.mjs "$PWD"`: it splits each line on `;` into
groups and each group on `,` into items, trims, and joins back with `, ` and `; `.

| Sheets | Lines | Join back exactly | Alphabetical in each group | Case |
|---|---|---|---|---|
| SRD 2024 resistances / immunities / vulnerabilities | 69 / 147 / 15 | all | all | every item capitalised |
| generated 2024 (same three) | 13 / 39 / 2 | all | all | capitalised |
| generated 2014 damage resistances / damage immunities / condition immunities | 5 / 14 / 12 | all | all but 1 | lower case (one line capitalised) |

- **A 2024 Immunities line has two groups when it has both**: damage types, then `; `, then conditions
  ("Fire, Poison; Poisoned"). 75 of SRD 2024's 147 do; in all 75 the second group is only conditions. Another 22 are
  conditions alone, in one group ("Frightened").
- Items off both lists: 3 of 231 SRD lines, each a condition with a rider ("Charmed (with Mind Blank)").
- **The lists exist twice and agree**: `DAMAGE_TYPES` (13) and `CONDITIONS` (15) in `format-2024/row-fields.mjs` and
  again in `reskin/facts.mjs`. Do not add a third copy. If it is a one-line change, make one import the other and say
  so in the report; if not, leave both and use `row-fields.mjs`'s.
- The sheet stores each of these as one line of text. That does not change.
- An optional line with nothing in it is hidden behind its own "+ …" button (the styling pass).

## 3. Part A: reading a line into items, and writing it back

Plain functions in `sheet-edit.mjs` (or a small module beside it), tested without a page.

- **Read**: groups by `;`, items by `,`, trimmed. Nothing is guessed about what an item means.
- **A line is a chip field only if writing back what was read gives the same line.** Otherwise it stays a text box, as
  now. Today every line passes; the rule is for a hand-typed line with odd punctuation.
- **Write** (only after the GM adds or removes an item):
  - an existing item keeps its group and its place;
  - a new **damage type** goes in the damage group, in alphabetical place;
  - a new **condition**: on a 2024 Immunities line it goes in the condition group (after the `; `), in alphabetical
    place, and the group is made if the line had none; on a 2014 Condition immunities line it is the only group;
  - a new item **on neither list** goes at the end of the line, as typed;
  - an empty group is dropped, with its `;`.
- **Spelling and case**: an item that matches a list entry, whatever its case, is stored in the list's spelling, in
  the edition's case: capitalised on a 2024 sheet, lower case on a 2014 sheet. An item on neither list is stored as
  typed.
- **No duplicates**: an item already on the line (whatever its case) is not added again.
- **Add then remove gives back the same line**, so it is not an unsaved change.
- A line the GM never touches is never rewritten (the editor's rule: an unedited sheet saves back identical).

## 4. Part B: the chip field

A new design-system part, `src/parchment/ParChipInput.vue`, with its entry in `src/parchment/CLAUDE.md` and
`index.mjs`. It will be reused (languages, a save form's conditions), so it knows nothing about monsters: it takes a
list of strings and a list of suggestions, and emits the new list.

Looks, from board 8 (tokens, not its hex values): the field has the form family's box; each chip is a small box on the
card's cream with a tan edge, 26 px high, serif 14 px, its ✕ an icon button; the "Add…" slot has no box of its own and
takes the rest of the line; chips wrap. The sheet editor then tightens it like its other fields.

Behaviour:

- **Enter or a comma** in the slot adds what was typed as a chip and clears the slot. Enter there does nothing else
  (it must not save the sheet or press another button). An empty slot adds nothing.
- **Choosing a suggestion** adds it. Use the browser's own `<datalist>` if it can do this without a further keypress;
  if it cannot, say what a GM has to press in the report.
- **Leaving the slot with text in it adds it.** A GM who types "Fire" and presses Save changes must not lose it.
- **Pasting "Fire, Cold"** adds two chips.
- **✕ removes its chip** and puts focus in the slot.
- No Backspace-deletes-the-last-chip: a chip goes only by its ✕.
- Names for a screen reader: the group is named by the field's label; each ✕ says what it removes; the slot says what
  it adds to. Every control is reachable by Tab.

## 5. Part C: in the editor

- The seven fields in section 1 render as chip fields when their line passes section 3's test, and as the text box
  otherwise. Their `edit-<key>` test id stays on the control that takes typing (the slot, or the text box).
- A hidden line's "+ …" button shows the chip field and puts focus in its slot.
- The balance check does not read these lines today. Nothing changes there.

## 6. Tests

No test reads wording we wrote. Each new test is proven by removing its subject.

**Unit, reading and writing**
1. Every such line on SRD 2024 and on the 119 saved sheets reads and writes back to itself (pin the count).
2. On "Fire, Poison; Poisoned": adding Cold gives "Cold, Fire, Poison; Poisoned"; adding Charmed gives
   "Fire, Poison; Charmed, Poisoned"; removing Poisoned gives "Fire, Poison".
3. On "Frightened" (conditions only): adding Fire gives "Fire; Frightened".
4. A 2014 line stores lower case; a 2024 line stores capitals; "fire" typed on a 2024 sheet is stored "Fire".
5. An item on neither list goes at the end, as typed. A duplicate is not added. Add then remove gives the line back.
6. A line that does not write back to itself is not a chip field.

**Unit, the component**
7. Enter and comma add; leaving the slot adds; paste adds each item; ✕ removes and focuses the slot; an empty slot adds
   nothing; every control has a name.

**End to end** (mocked), on a pinned 2024 sheet and a pinned 2014 sheet
8. Add an item by typing and Enter, save, reload: the stored line is the one section 3 says.
9. Type an item, do not press Enter, press the bar's Save changes: it is stored.
10. Remove a chip, save: stored without it; nothing else on the sheet changed.
11. A hidden line's button shows the chip field with focus in its slot.
12. The editor's existing tests stay green, the 119-sheet identity among them.

## 7. Not in this order

- Chips for languages, skills, senses or gear.
- Any change to how the sheet stores these lines, to view mode, to exports, or to the balance check.
- Reading resistances or immunities into the balance check.
- The attack form (next).

## 8. How it is judged

- Unit, `npm run build`, `npm run test:e2e:mocked`: green, with counts. No replay: nothing here touches generation.
- One picture in the report: board 8's Resistances and Immunities rows beside the built ones at 760 wide, and a phone
  shot of a line with enough chips to wrap.
- The report says where the lists are imported from, and what choosing a suggestion takes on the keyboard.

## 9. Stop and report instead of pressing on if

- a saved line does not read and write back to itself;
- choosing a suggestion cannot add a chip without a custom dropdown (say what it would take, do not build one);
- the chip field needs a change to another design-system part;
- anything seems to need a word list beyond the two closed lists named here.

The owner commits. Do not commit, and do not run a smoke while editing `src/`.

## 10. One fix-up after Fable's read (6 December)

**A line is a chip field only when every item on it is on that field's closed list.** Section 3 said "only if writing
back what was read gives the same line". That test passes lines it should not:

- Print 2014 writes "Lightning, Thunder; Bludgeoning, Piercing, and Slashing from Nonmagical Attacks". It reads and
  writes back exactly, so it would open as chips, the last one "and Slashing from Nonmagical Attacks". Adding Cold
  would store "Bludgeoning, Cold, Piercing, and Slashing from Nonmagical Attacks", which says something the GM did not
  mean. **58 of the 302 list lines on SRD 2014's monsters** carry "and" or a semicolon. None is on a generated sheet
  today, but a sheet built on a print body or brought in through the converter can carry one.
- The fix needs no word rule: check each item against the field's own list (damage types, conditions, or both for a
  2024 Immunities line), whatever its case. Any item off the list, and the line stays a text box for that edit.
- Cost, measured on SRD 2024 and the generated sheets: **5 of 316 lines** stay text boxes
  ("Psychic; Charmed (with Mind Blank)", "Damage type chosen for the Draconic Origin trait below", and three like
  them).
- A GM can still type anything into a chip field's slot. A line they add free text to opens as a text box the next time
  the sheet is edited. Say so in the report; do not hide it.

Tests: the "is it a chip line" unit test gains the print 2014 line above (not a chip line) and
"Psychic; Charmed (with Mind Blank)" (not a chip line); test 1 pins how many of the 322 saved lines are chip lines
under the new rule. Proven by putting the old rule back.

**Not a fix-up, still open:** accepting a suggestion with the keyboard. Fable tried it under automation in a visible
browser window; the browser's own suggestion list does not open there, so it is neither confirmed nor ruled out. It
needs the owner's hand check (report, section 2).
