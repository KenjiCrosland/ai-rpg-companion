# Report: what a messy homebrew paste showed

**For:** Fable, auditing; then Kenji. **From:** Opus, 14 December 2026. **Order:**
`plans/HANDOFF-maker-paste-messy-block-order-2026-12-14.md` (parts 4 to 6: Kenji's yes, 14 December). Not committed.
Kenji's block stays in Fable's scratch folder; the tests use invented blocks in its shapes.

## What changed

- **Part 1, Initiative on the AC line** (`statblock-text-parser.mjs`): read wherever it stands on its line, with or without
  a colon after the label (source A writes "Initiative: +3 (13)", as every other label the parser reads allows).
- **Part 2, a bracketed type with commas**: the type line splits at the first comma outside brackets.
- **Part 3, unplaced text**: `parseEntries` collects the lines it placed in no ability (before a section's first
  recognised name); the parser returns them as `unplaced: [{ section, text }]`. The paste screen
  (`PasteStart.vue`) names each passage by its first five words and its section, says how many, and the button reads
  "Open in editor and fill it in".
- **Part 4**: "Mythic Actions" added to `AFTER_THE_BLOCK`.
- **Part 5**: the name is saved in Unicode's compatibility form (`normalize('NFKC')`); the pasted text on the sheet is
  as pasted.
- **Part 6, fix buttons** (`format-2024/sheet-edit.mjs`): `findingFixes(st, findings)` gives each finding its buttons,
  `applyFindingFix(st, fix)` applies one to the edit state in the sheet's own shape, `sheetWithFix(sheet, fix)` gives the
  saved sheet with one applied. A saving throw: "Set STR save to +10" and "… +19 (proficient)". Initiative: "Set the
  initiative score to N" (2024 only; never the DEX modifier). PB and XP: one each, from the CR. Shown beside the
  finding in the editor (`SheetEditor.vue`) and in the balance check's details in view mode (`BalanceDetails.vue`), as
  the hit point and damage fixes are.

## Two departures, and why

- **A 2024 save is held as a fix beside the draft, not written into it.** The editor never edits a 2024 save directly;
  `derive2024` works each save out again from its score on every read, so a value written into the draft was overwritten.
  The fix is kept in `st.fixes` and the derivation honours it, so the save also follows its score afterwards. Writing it
  into the draft and "keeping a save the GM changed" would have frozen saves after any CR change (a CR change writes
  proficient saves into the draft). The edit signature includes `st.fixes`, so a fix counts as an unsaved change.
- **View mode applies the fix, it does not send the GM to the editor.** The order said the details "keep sending the GM
  to the editor, as they do for the hit point and damage findings"; they do not: those fixes apply in view mode. The new
  ones do the same, through the editor's own fix (open, apply, save), so both places give the same sheet.

## Measured

| | Before | After |
|---|---|---|
| Initiative read as our data has it: D&D Beyond 2024 / PDF 2024 / source A | 219 / 219 / 219 of 329 | **329 / 329 / 329** |
| … source B | 125 of 229 | 197 of 229 (see below) |
| Kenji's block: initiative, type, alignment | +10 (20), "Humanoid (Barbarian", the rest of the bracket | **+16 (26), the whole bracket, Chaotic Good** |
| Kenji's block: what the paste screen says | everything read | **"Mythic Actions" not read; 4 passages not placed** |
| Every existing block's fingerprint (5,149) | | none moved |

**Our SRD data has the wrong initiative for 27 monsters.** Source B's 32 misses are where it disagrees with our data,
and source B is right: the SRD 5.2.1 PDF prints the Lich at +17 (27), the Adult Red Dragon +12 (22), the Vampire +14
(24), the Aboleth +7 (17); `srd52-monsters.json` has +7, +4, +8 and +3 (it came from source A, which has the same
errors). Not fixed here: it is data, and nothing in the balance check reads initiative. It also means Fable's count for
part 6 ("219 equal the DEX modifier … 25 none") was taken from this data; the rule it supports (initiative need not
match DEX) only gets stronger with print's numbers.

**Unplaced text, per layout, now reported** (it was dropped silently before): 1 block in each clean 2024 layout (the
Flesh Golem's first trait, "Aversion to Fire": the name pattern does not take "to"), 3 or 4 in the 2014 layouts (the
Kraken's "Tentacle Attack or Fling", the 2014 Swarm of Bats' "Bite.."), every open5e block, 2 of the 14 real homebrew
pages with their declared names (4 as plain text). Making the name pattern take "to" or "or" would widen its small-word
list; not done.

## Tests and proofs

`paste-fixes.spec.js`, 7 new: Initiative on the AC line; initiative per layout (the targets above); the bracketed type;
unplaced passages by section with the abilities around them read; unplaced count per clean layout; Mythic Actions; the
ornamental name, with an accented and a runic name kept. `finding-fixes.spec.js`, 6 new: in both editions every offered
fix clears its finding and opening-and-saving fixes nothing; the two save answers; a fixed save follows its score;
initiative's one fix leaves the bonus alone; a fix is an unsaved change. End to end: `maker-paste.spec.js` (an invented
block in the messy shapes: unplaced named, initiative and type kept, the proficient save fixed from the details) and
`statblock-sheet-editor.spec.js` (a wrong save fixed in the editor, stored on Save). Mutation proofs, each red: part 1,
2, 3, 4, 5, the save fix in the derivation, the initiative fix in the derivation.

By eye: Kenji's block on the paste screen; the details and the editor showing "Set STR save to +10" and "+19
(proficient)" (its CON +19 is not flagged: modifier plus PB).

## Cadence

Jest subset **7,309 passed**; build clean; `npm run test:e2e:mocked` **250 passed**. No generation code (the linter is
untouched); no replay.
