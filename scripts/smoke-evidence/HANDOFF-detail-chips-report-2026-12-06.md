# Report: chips for resistances and immunities (Opus, 6 December)

Work order: `plans/HANDOFF-detail-chips-2026-12-06.md` (retired 6 December once built and read; `git show 37a3b4cf:plans/HANDOFF-detail-chips-2026-12-06.md`). **Built. No stop rule tripped.**
Pictures: `scripts/smoke-evidence/detail-chips-2026-12-06/` (`board8-rows-beside-built.png`, `phone-chips-wrap.png`).

## 1. Headline

- In the sheet editor, Resistances, Immunities and Vulnerabilities (2024) and the three damage lines and Condition
  immunities (2014) are chip fields: each item a chip with a ✕, an "Add…" slot that suggests from print's lists, free
  text still allowed.
- The sheet still stores one line of text. A new item goes where print puts it: alphabetical, damage types before
  conditions on a 2024 Immunities line, in the edition's case. A line the GM does not touch is never rewritten.
- A new design-system part, `ParChipInput`, knows nothing about monsters, so languages and a save form's conditions
  can use it later.

## 2. What the GM does

- **Type and press Enter, or type a comma**: the item becomes a chip. Enter in the slot does nothing else.
- **Pick a suggestion with the mouse**: it is added at once.
- **Type and then leave the slot** (Tab, a click elsewhere, or the bar's Save changes): what was typed is added. A GM who
  types "Fire" and presses Save does not lose it.
- **Paste "Fire, Cold"**: two chips.
- **✕** removes its chip and puts the cursor back in the slot. Backspace never removes a chip.
- An item already on the line, in any case, is not added twice.
- **A hidden line** ("+ Vulnerabilities") opens as chips with the cursor in its slot.

**Choosing a suggestion from the keyboard is not verified.** The browser draws the suggestion list itself, and
Playwright cannot open it. The component adds a suggestion the moment the browser fills it in, by its own event, and
that path is unit-tested. What I could not check is whether pressing Enter to accept a highlighted suggestion also
reaches the field as an Enter key first, which would add the half-typed word ("Fi") as well. **To check by hand in Chrome
and Safari:** in Resistances type "Fi", press the down arrow, press Enter; there should be one chip, "Fire". If a stray
"Fi" chip appears, the fix is small (ignore an Enter whose text is the start of a suggestion while the list is open), but
I did not build it blind.

## 3. Where items go (`format-2024/sheet-edit.mjs`)

- A line reads into groups by ";" and items by ",". It is shown as chips only if writing back what was read gives the
  line itself; otherwise it stays a text box for this edit (none of today's lines).
- **A damage type** joins the damage group, in alphabetical place; **a condition** on a 2024 Immunities line joins the
  condition group after the "; " (made if there was none); on a 2014 line, the only group. Items already there keep their
  places.
- Which group is which on a 2024 Immunities line: two groups are damage then conditions; one group is the condition group
  when every item in it is a condition (print's "Frightened"). Membership is checked against the closed lists only.
- **Case**: an item matching a list entry is stored in the list's spelling, capitalised on a 2024 sheet and lower case on
  a 2014 sheet. **An item on neither list** goes at the end, as typed. A 2014 "None" counts as empty.
- **Removing** an item drops an emptied group with its "; ".
- The lists: `DAMAGE_TYPES` and `CONDITIONS` were defined twice. `format-2024/row-fields.mjs` now imports and re-exports
  them from `reskin/facts.mjs`; one copy, no other change (352 format tests green).

## 4. Numbers

- Unit (`npx jest src/tools/statblock-generator src/util src/components src/parchment --maxWorkers=2 --silent`):
  **6,913 passed**, 26 skipped, 340 suites (19 new).
- `npm run build`: clean. The editor chunk is 40.3 kB (13.7 kB gzipped), up 5.1 kB with the chip field.
- `npm run test:e2e:mocked`: **157 passed** (5 new).
- No replay: nothing here touches generation.

## 5. Tests

**New**
- `format-2024/__tests__/detail-lists.spec.js` (9): test 1, every such line on SRD 2024, both forties with their other
  editions and the pinned sheets (322 lines) reads and writes back to itself; tests 2 to 6 as the order lists them,
  including add-then-remove giving 900-plus lines back.
- `src/parchment/ParChipInput.spec.js` (10): test 7.
- `tests/lifecycle/statblock-detail-chips.spec.js` (5): tests 8 to 11, on the Pit Fiend (2024) and Madame Zolga (2014).

**Proven by removing the subject** (each went red):

| Test | Removed | Result |
|---|---|---|
| Enter does nothing else | `preventDefault` | 1 red |
| leaving the slot adds | the blur handler | unit 1 red; end to end 1 red |
| ✕ puts focus in the slot | the focus call | 1 red |
| a chosen suggestion is added | the suggestion branch | 1 red |
| no duplicates | the case-blind check | 1 red |
| items go where print puts them | the editor appending to the end | 2 red |

Two of my own test mistakes, fixed before the numbers above: the pinned line count was a guess (322, not 334), and the
add-then-remove test added items some lines already had. And two chip tests first typed words that are suggestions,
which Vue's test helper delivers in a way the component treats as a chosen suggestion, so they never reached Enter; they
now type "Thunder", which is not on the test's suggestion list.

## 6. For Fable and the owner

- `ParChipInput` must not sit inside a `ParField`: its `<label>` would wrap the chips' ✕ buttons, and a click on a
  chip's text would press its ✕. The editor gives a chip field its own `<label for>` pointing at the slot. This is in
  the catalog entry.
- The suggestion list is the browser's own; it looks like each browser's autocomplete, not like the chips.

Suggested commit message:

```
statblock: chips for resistances and immunities in the sheet editor — ParChipInput, items placed as print writes them

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
```

## 10. Section 10 built: a chip line holds only items from its field's list (Opus, 6 December)

- `isChipLine(line, kind)` now asks two things: the line writes back to itself, **and** every item on it is on the
  field's closed list (damage types, conditions, or both for a 2024 Immunities line), in any case. The editor passes
  each field's kind. No word rule: the check is membership in the two closed lists.
- Print 2014's "Lightning, Thunder; Bludgeoning, Piercing, and Slashing from Nonmagical Attacks" now opens as a text
  box, as do the 58 lines like it on SRD 2014's monsters. A condition on a damage line ("Cold, Poisoned") is off that
  field's list, so that line is a text box too.
- **Cost, measured: 317 of the 322 saved lines are chip lines; 5 stay text boxes** ("Psychic; Charmed (with Mind
  Blank)" twice, "psychic, charmed (with mind blank)", "Charmed (except from its vampire master)", "Damage type chosen
  for the Draconic Origin trait below").
- **What a GM will notice:** the slot still takes any text, so a GM who adds free text ("Silvered weapons") sees it as a
  chip in this edit, and the line opens as a text box the next time the sheet is edited.

**Numbers**: unit 6,915 passed (2 new); build clean; `npm run test:e2e:mocked` 158 passed (1 new: a print-2014-style
line opens as a text box and is stored as typed).

**Proven by putting the old rule back**: both new unit tests went red.

**Still open**: accepting a suggestion with the keyboard (section 2) needs the owner's hand check.

Suggested commit message (the whole order):

```
statblock: chips for resistances and immunities in the sheet editor — ParChipInput, items placed as print writes them; a line off the lists stays a text box

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
```
