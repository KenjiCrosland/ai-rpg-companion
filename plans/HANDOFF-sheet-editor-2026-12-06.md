# Work order: the sheet editor, a single-column edit form (Fable to Opus, 6 December)

Read first: `parchment.md` and `src/parchment/CLAUDE.md` (tokens only), `plans/PROPOSAL-action-forms-2026-12-03.md`
(sections 6 to 8), and board 1 of the mockup, "The sheet in edit mode"
(`https://claude.ai/artifact/KKqNhPDkQuyXYCBjXBwH36`, read it with the Artifact tool). Board 1 is the layout the
owner approved. Where this order and board 1 disagree, this order wins, and section 3.4 lists every such place.

Two names from here on, the owner's correction of 6 December ("action form is a bad name for it because the form
also edits the stats, languages, abilities"):

- **the sheet editor**: the whole sheet in edit mode;
- **row forms**: the dialogs that build one row (the Multiattack today; attack, save and spell list later).

## 0. What the owner has ruled (6 December)

1. **Edit mode is a single-column form.** "I thought we were going to do single column form." Board 1 showed it on
   4 December and he approved it; Fable then told him the top of that board was only an approximation, so stage 1
   kept the two-column card. That was Fable's error. This reverses the standing rule in
   `src/tools/statblock-generator/CLAUDE.md` that "the card never becomes a separate form".
2. **The grey block under the Actions heading is clutter** ("the info is elsewhere?"). It goes.
3. **The "Read from the text…" note under a Multiattack is clutter.** "Maybe the edit by hand is a switch within
   the modal?" Hand editing moves into the dialog.
4. A 2014 choice of attacks is **read** with or without "in any combination" and **never written** with those
   words. Built already; nothing to do.
5. No Re-roll on a row a form wrote: agreed. The small grey ✕ that removes a Multiattack: fine as it is.

## 1. What a GM gets

- Press Edit and the sheet becomes one column of labelled fields, top to bottom, in the order the sheet prints.
  Nothing sits side by side except short fields that read as one line (section 3.2).
- The page no longer jumps when a row grows, because there is no second column to rebalance.
- The same editor on a 2024 sheet and a 2014 sheet.
- Fewer repeated numbers: the balance bar above the sheet and the Balance check panel carry the readings; the
  Actions section no longer repeats them.
- One place to edit a Multiattack: the dialog, by form or by hand.

View mode does not change. The finished card, its one- or two-column preference, the exports and the edition tabs
are as they are.

## 2. What is true today (measured 6 December)

- **Two edit modes.** `src/components/Statblock2024.vue` (1,075 lines) and `src/components/Statblock.vue` (1,325
  lines) each carry their own in-place edit mode: template, state, styles, and their own copy of the Multiattack
  wiring (`ma`, `maShown`, `maHand`, `maOpen`, `openMa`, `onMaSave`, `onMaRemove`, `onMaDropConfirm`).
- **Both keep two columns while editing.** 2024: `.sb24-container.two_columns .sb24-body { column-count: 2 }`.
  2014: `&.two_columns { grid-template-columns: 1fr 1fr }`.
- **What each edits.**
  - 2024 (`edited.*`): name, size, type, alignment, ac, hp, hp_formula, speed, the CR select (`edit-cr`), the six
    `stats`, the detail lines (`DETAIL_FIELDS`: skills, vulnerabilities, resistances, immunities, gear, senses,
    languages), and every row of every section (name, text).
  - 2014 (`editedMonster.*`): name, type_and_alignment, armor_class, hit_points, speed, the CR control, the six
    scores (`stat.base`), saving_throws, skills, damage_vulnerabilities, damage_resistances, damage_immunities,
    condition_immunities, senses, languages, and every row of abilities, actions and the other row lists (name,
    description).
- **One editor cannot work by converting the sheet.** `toLegacyModel` and `fromLegacyModel` are lossy both ways.
  Counting only what a GM can edit (the top fields, and each row's section, name and text, in any order), through
  the other shape and back:
  - 2014 sheets: **27 of 38** come back the same. The armor text changes on 11 ("15 (leather)" became
    "15 (chain shirt)"); no row changes.
  - 2024 sheets: **6 of 81** come back the same. A row changes on 37 (a Multiattack loses "in any combination";
    a spell list loses its bullets), senses on 58, speed on 11, languages on 6, skills on 3.
  `node --import ./scripts/alias-loader.mjs scripts/measure-sheet-shape-roundtrip.mjs "$PWD"`.
  So the editor edits each sheet **in its own shape** (section 3.3).
- **Only the statblock generator edits a card.** The NPC, encounter, dungeon and converter pages mount the cards
  with `readonly`. Six files mount them in all.
- **The same three numbers show in three places while editing**: the bar above the sheet (`SheetBar`, live), the
  Balance check panel (`BalanceDetails`, which also carries the "three best rounds" line), and the block under
  the Actions heading (`actions-line`).
- **What the page calls on a card**: `startEdit`, `saveEdit`, `cancelEdit`, `isEditing`, `hasUnsavedChanges`,
  `focusStat` (exposed), and the emits `update-monster`, `live-check`, `cr-change` among others.
- **Tests.** Five end-to-end files drive the statblock edit mode: `statblock-edit-help`, `statblock-edit-feedback`,
  `statblock-edit-guard`, `statblock-multiattack-form`, `statblock-relaunch`.

## 3. Part A: the sheet editor

### 3.1 One component, mounted by both cards

- A new `src/tools/statblock-generator/components/SheetEditor.vue`. While a card is editing, the card renders the
  editor in place of its body. The card keeps everything it exposes and emits today, so `StatblockGenerator.vue`
  and `SheetBar` need no new wiring.
- The cards' own edit templates, edit state and edit styles are **deleted**, not left beside the editor. The
  Multiattack wiring exists once, in the editor.
- The editor works on a copy of the sheet, as the cards do today (a deep copy: the 2014 card's shallow copy was a
  bug fixed in stage 1). Save stores it through the card's existing save path; Cancel discards it.

### 3.2 The layout (board 1)

- One column, at most 760 px wide, centred in the space the card had. Top to bottom, in print order:
  name; size, type and alignment; armor class; hit points; speed; challenge rating; the six ability scores;
  the detail lines; then each row section in the order the edition prints them.
- Every field has a visible label above it (`ParField`). Use the system's form parts; no new input styles.
- **The only things that share a line**, because each reads as one phrase:
  - armor class and hit points; speed and challenge rating (two across; one across on a phone);
  - the six ability scores (six across; three across on a phone), each with its modifier and save beneath it as
    today, recomputed live;
  - within a row: its name, Re-roll and ✕.
- A row section is a heading, its rows, and "+ Add to <section>" as today. A row is its name, then its text box at
  the full width of the column.
- The notes under armor class and hit points (`field-line-ac`, `field-line-hp`), the hit point formula finding,
  the tags under a row (`row-tags-*`), per-row findings and `unplaced-findings` all stay, each where its field is.
- While editing, the one- or two-column preference has no effect. Hide or disable its control; say which in the
  report.

### 3.3 Each sheet is edited in its own shape

- A small module beside the editor (say `format-2024/sheet-edit.mjs`) lists, per edition, the fields the editor
  shows: for each, its label, its kind (text, number, select, score), and how to read it from and write it to a
  sheet of that edition. The row lists come from the helpers stage 0 and 1 already have (`rowsOfSheet`,
  `actionsOf`, `editionOfSheet`).
- The two field lists are the ones in section 2. Nothing a GM can edit today may be missing, and nothing new is
  added. A 2024 sheet does not gain the 2014 card's separate condition-immunity line, or the reverse.
- The editor never calls `toLegacyModel` or `fromLegacyModel`.

### 3.4 Where this order departs from board 1

Board 1 drew later stages and two things the owner has since ruled out. Build none of these:

| Board 1 shows | Build |
|---|---|
| Edit buttons on attack and save rows; "+ Add attack", "+ Add save", "+ Add spell block", "+ Other" | Not yet (stages after this). Rows other than the Multiattack stay name, text box, Re-roll, ✕, with "+ Add to <section>". |
| "Quick attack. Finish it…", "Say how much damage it counts as" | Not yet. |
| "Read from the text. Press Edit to check the fields." under a row | Never (ruling 3). |
| "Damage per round 34: Bite 14 + 2 × Claw 10" under the Actions heading | Never (ruling 2). |
| A stepper for challenge rating | Keep today's control (`edit-cr`) and its behaviour. |

Every control keeps today's behaviour and, where it has one, today's test id. This order changes the layout and
where the code lives, not what a field does.

## 4. Part B: the block under Actions goes

- Remove `actions-line` and its lines (`actions-line-atk`, `-dc`, `-dpr`, `-sum`, `-caveat`) and their styles.
- The Balance check's attack bonus, save DC and damage links (`focusStat`) now scroll to and focus the **Actions
  heading**. Armor class and hit points still go to their fields.
- A sheet with no action rows showed "not enough info yet" here. The bar and the panel already show a stat with no
  value; confirm that they do on such a sheet and say what they show in the report. If neither says anything,
  stop and report (section 9).
- The "spells are not counted" caveat showed here too. Confirm the panel carries it (`SPELLS_NOT_COUNTED` is
  imported there); if it does not, add it to the panel, not back to the sheet.

## 5. Part C: the Multiattack dialog, by form or by hand

- On the sheet a Multiattack is always the same row: its sentence, Edit and ✕. No note, no link, no text box.
  That is true whether a form wrote it, the page read it, or the page cannot read it.
- Edit opens the dialog. At its top, a two-way switch (`ParTabToggle`): the form, or writing by hand.
  - **Form side**: as built. Filled from the fields, or from the reading when the page can read the sentence.
    When it cannot (the Hydra's heads), the form side is empty and ready to build from scratch.
  - **By-hand side**: one text box holding the sentence, with the same live balance line beneath, priced from the
    sentence as the page reads it.
- **Which side opens**: the form when the row has fields or can be read; by hand when it cannot be read.
- **Saving by hand** stores the text and removes the row's `fields`. The text is the truth again, the owner's
  one-way "make freehand" from 4 December. The row keeps its `id`.
- **Saving the form** is as built.
- **Switching sides loses nothing until Save.** Going from the form to by hand shows the sentence the form would
  write. Going from by hand to the form shows the reading of the text now in the box if the page can read it,
  and otherwise the form as it was.
- A new sheet with no Multiattack opens on the form side, as today.
- Remove `MultiattackRow`'s note and its "Edit the text by hand instead" link, the cards' `maHand` state, and the
  text box the card kept for an unread Multiattack.
- Later row forms take the same switch. Build it so the attack form can reuse it.

## 6. Tests

No test asserts a sentence we wrote. Each new test is proven by removing its subject (say which line you removed
and that the test went red).

**Unit**
1. For every recorded sheet of both forties, their cached other editions and the pinned sheets (119 sheets):
   opening it in the editor's copy and saving with no edit stores a sheet deep-equal to the one opened.
2. For every field in each edition's list: writing a value and reading it back returns that value, and no other
   field of the sheet changes.
3. Saving by hand removes `fields`, keeps `id`, and stores the text typed.

**End to end** (mocked; 1440 wide and a phone width)
4. In edit mode every field and every section heading has the same left edge, and no two sections overlap
   vertically. This is the single-column check; it must fail on today's two-column edit mode.
5. On a pinned 2024 sheet and a pinned 2014 sheet: edit one top field, one score and one row, save, reload; the
   three edits are stored and nothing else changed.
6. Clicking the panel's damage link in edit mode focuses the Actions heading.
7. The dialog: a read Multiattack opens on the form; the Hydra opens by hand; a by-hand save reaches the stored
   sheet with no `fields`; switching sides and cancelling changes nothing.
8. The five existing statblock edit files pass. Where one asserted `actions-line`, `ma-hand` or `ma-read-note`,
   rewrite it to the new behaviour and list the rewrite in the report.

## 7. Not in this order

- The attack, save and spell list forms, the quick attack, and declared damage on a freehand row.
- Any change to view mode, the exports, generation, or the balance check's arithmetic.
- New fields, or moving a field between editions.
- The generator form on the left of the page.
- Updating the mockup. Fable will do that if the owner wants it.

## 8. How it is judged

- `npx jest src/tools/statblock-generator src/util src/components src/parchment --maxWorkers=2 --silent`,
  `npm run build`, `npm run test:e2e:mocked`: all green, with the counts in the report.
- Both forties replay exactly (GM 39 of 39, canary 38 of 38). This order must not change a generated sheet.
- A parity table in the report: every thing edit mode did before this order, and where it is now. One row per
  field, control, note and button, for each edition. An item with nowhere to go is a stop.
- Lines of edit-mode code before and after, both cards and the editor together. The total should fall.
- Screenshots in the report's folder: a 2024 sheet and a 2014 sheet in the editor at 1440 wide and at phone
  width, and the dialog on each side of the switch.
- Update `src/tools/statblock-generator/CLAUDE.md`: the in-place rule is replaced by this one.

## 9. Stop and report instead of pressing on if

- a field or control from section 2 has no place in the single column, or needs a second column to be usable;
- a sheet does not save back identical with no edit (test 1), for any of the 119;
- the bar and the panel say nothing useful on a sheet with no action rows;
- the editor seems to need the sheet converted to the other shape;
- anything seems to need a word list or a regular expression to decide what a GM meant.

The owner commits. Do not commit, and do not run a smoke while editing `src/`.

## 10. Fix-ups after the owner's first look: the top of the form must match board 1 (Fable, 6 December)

The owner, with a screenshot of board 1: "it doesn't look like the mockup."

**This is the order's fault, not the build's.** Section 3.2 listed a stricter layout than board 1 drew (one field a
line, armor class paired only with hit points, every detail line full width, a labelled Name field), and Opus built
section 3.2. The owner approved board 1. Where 3.2 and board 1 disagree about the top of the form, **board 1 now
wins**; section 3.4's table still stands (nothing from later stages, no notes, no readings under Actions).

Read board 1's markup for the exact sizes (`project/Main.dc.html` in the canvas). Use tokens, not its hex values.

### 10.1 The header

- **Name**: one input with no visible label (keep `aria-label="Name"` and `edit-name`), 28 px, weight 600, burgundy
  (`--par-color-title`), the full width.
- **Size, type and alignment**: one italic line under the name, in secondary text colour, no visible labels.
  - 2014: the one input it already is.
  - 2024: the sheet stores three values, so three inputs side by side on that one line (size, type, alignment, each
    with its `aria-label`), reading as one line. **Do not make it one box that is split back into three**: that is
    reading meaning out of text.
- A 2 px burgundy rule under the header, then the fields.

### 10.2 One line: AC, hit points, speed, CR

- Four fields on one line, in that order: AC (about 80 px), hit points (about 90 px), speed (takes the rest), CR
  (about 150 px). Labels as the board has them: "AC", "Hit points", "Speed", "CR". The line wraps when it cannot fit.
- Each balance note stays under its own input, as now.
- **Hit point dice stay editable.** The board shows them as a note; the sheet needs them typed. 2024: the dice input
  sits beside the hit point number inside the hit points field, as built. 2014: its one line, as built, and so wider
  than 90 px.
- **CR**: each option reads "5 (PB +3)", as the board has it, on both editions, and the "Proficiency bonus" line under
  the select goes. The option's value does not change (`changeCr` reads it). XP is not shown while editing.

### 10.3 The six scores

- In a tinted panel (the board's `#F8F2E3`; use the nearest surface token), six across, three across on a phone.
- No "Ability scores" heading; the legend stays for screen readers only.
- The 2024 initiative note stays, small, at the foot of the panel.

### 10.4 The detail lines, two across

- Two fields a line, one a line on a phone. Order:
  - 2024: Skills, Senses; Languages, Gear; Vulnerabilities, Resistances; Immunities.
  - 2014: Skills, Senses; Languages, Saving throws; then the damage and condition lines the sheet has.
- The board's single "Resistances and immunities" box is not the sheet's data. Keep the separate fields.

### 10.5 Sections and rows

- **Section heading**: the system's small label, as the board has it (sans, 11 px, weight 600, wide tracking,
  uppercase, burgundy), not a large small-caps title. It keeps `section-<id>` and its focus ring.
- **A row**: a thin divider above each row (`--par-color-divider`), 12 px of padding, no divider or gap between the
  heading and the first row beyond that. Name input, then Re-roll and ✕ at 30 px high; the ✕ is the board's icon
  button (the same one `MultiattackRow` uses). Text box two rows high.
- **"+ Add to …"**: the board's dashed lapis button. Check `ParAddNewButton` first; if it is full-width only, say so in
  the report and use the nearest thing the system has.
- Re-roll all stays on the heading's line, where the card had it.

### 10.6 Tests and judging

- The single-column test (test 4) changes with the layout: every **line** and section heading still shares one left
  edge and no two lines overlap. Add: at 1440 wide, AC, hit points, speed and CR share one top; at phone width every
  field starts on the same left edge.
- No test reads a label or a note.
- Unit, build and `npm run test:e2e:mocked` green. The forties need no replay: nothing here touches generation.
- New screenshots over the old ones in `scripts/smoke-evidence/sheet-editor-2026-12-06/`, and one of board 1 beside
  the built editor's top at 760 wide in the report, so the match can be judged by eye.
- Stop and report if a field cannot fit its line at 760 wide without clipping, or if matching the board would need a
  new input style the system does not have.

## 11. The styling pass: build board 8 (Fable, 6 December)

The owner, on the built editor: "styling isn't as tight as it could be… needs more differentiation between the form
parts. looks washed out." He then went through a new board with Fable, change by change, and approved it ("looks much
more crisp", "looks good").

**Board 8 is the target**: "8 · The sheet editor, tightened", `project/EditorTight.dc.html` on the canvas
(`https://claude.ai/artifact/KKqNhPDkQuyXYCBjXBwH36`). Read its markup with the Artifact tool and take sizes, weights
and spacing from it. This section was checked against that markup line by line; **where the two disagree, board 8
wins, except for the departures in 11.8.** Board 8 hard-codes colours; use tokens, the nearest where there is no exact
one, and list the mapping in the report.

Why it looked washed out (all three came from board 1, which the build matched): section headings were the same
11 px label as field labels; field borders were hairlines on a half-transparent fill; a row's name had no weight.

### 11.1 The card and its fields

- The card: a 1 px border in the stronger tan (`--par-color-border-strong`) and a soft shadow.
- Every field inside the editor: a full 1 px border in the deeper tan (`--par-color-border-deep`), a solid fill (the
  board's `#F7F1E3`; `--par-color-callout-bg-light` is the nearest token), 36 px high, 15 px text. This is a local
  override in the editor's own styles. Do not change `ParInput`, `ParSelect` or `ParTextarea` themselves.
- Field labels: 11 px, weight 600.
- Notes under fields (the balance notes, a row's tags): sans, 12 px, upright, secondary text colour. The balance notes
  keep their wording and their tone colours outside the band.
- More space between the form's parts (22 px) than inside one.

### 11.2 The header

- Name: 28 px, weight 700, burgundy, 48 px high, no visible label (it is the form's title).
- **Size, type and alignment get visible labels** (the owner: "generally best practice is to have a label yeah?"). 2024:
  three labelled fields on one line, size the narrowest. 2014: one labelled field, "Size, type and alignment". Text
  italic.
- **Suggestions as the GM types** on the three 2024 fields, by the browser's own `<datalist>` (the `list` attribute
  falls through `ParInput` to its input). Free text stays allowed.
  - Sizes and creature types: `SIZES` and `TYPES` in `reskin/facts.mjs`. Reuse them; do not copy them.
  - Alignments: the distinct `alignment` values of `src/data/srd52-monsters.json`, written out once as a closed list
    beside those two (10 today). A closed fact from print, not a word rule.
  - No suggestions on the 2014 line: it is three values in one box.
- The 2 px burgundy rule under the header stays.

### 11.3 AC, hit points, speed, CR

- One line on the plain card, **not** in the tinted panel (the owner asked for the scores to be set apart from these).
- Widths in the board's proportions: AC narrow, hit points a short number with its dice box, CR just wide enough for
  "20 (PB +6)", speed the rest. Nothing clipped at 760 wide on either edition; the 2014 text lines stay as wide as they
  need.

### 11.4 The ability scores

- Alone in a tinted panel (`--par-color-callout-bg`) with a 1 px border, 16 px padding.
- A visible heading, "Ability scores": serif small caps, 18 px, weight 700, burgundy.
- Score labels 12 px, weight 700. Score inputs 44 px high, 20 px text, weight 600, the card's cream fill so they stand
  out of the tint.
- Under each score, two centred lines: "mod +8", then "save +8" (2014: the mod line only). 13.5 px, darker than a note,
  **the numbers bold**. The owner: "mod save is too faint".
- Initiative (2024) at the foot of the panel in the same style, its bonus bold.

### 11.5 The detail lines

- Two across, as built.
- **Empty optional lines are hidden** (the owner asked what the empty Gear box was; no generated sheet has gear).
  - 2024: Skills, Senses and Languages always show. Resistances, Immunities, Vulnerabilities and Gear show when the
    sheet has them.
  - 2014: Senses and Languages always show. The other six show when the sheet has them, as now.
- **For each hidden line, a small dashed button after the fields: "+ Gear", "+ Vulnerabilities".** Pressing one shows
  that field, empty, and puts focus in it. (Board 8 draws one button naming them all; one button a line needs no menu.)
  This lets a 2014 sheet add a line it lacks, which the old card could not; the keys are the ones the 2014 card
  already prints.
- A line added and left empty stores nothing: the saved sheet has no such key, and it is not an unsaved change.
- A line the sheet had, emptied by the GM, stays on screen for this edit.

### 11.6 Sections and rows

- Section heading: serif small caps, 20 px, weight 700, burgundy, with a 2 px rule under it
  (`--par-color-border-deep`). Re-roll all sits on the heading's line, outlined burgundy. It keeps `section-<id>` and
  its focus ring.
- No divider above a section's first row (the heading's rule does that); a 1 px divider above every later row, a step
  darker than now.
- A row's name: 16 px, weight 600. Re-roll quiet, the icon ✕, a text box two rows high: as built.
- "Built on": its label is a note; its select is 30 px high.
- The dashed "+ Add" buttons: 34 px high.
- Footer: Cancel quiet, Save changes filled burgundy, above a divider.

### 11.7 Not in this section

- **Chips for resistances and immunities.** Board 8 draws them and the owner approved them, as their own order after
  this one. Here those lines stay text boxes.
- Any change to the Multiattack dialog, to view mode, or to what a field stores (but for 11.5's empty added line).

### 11.8 Departures from board 8

| Board 8 | Build |
|---|---|
| Chips in Resistances and Immunities | Text boxes (11.7) |
| One "+ Add a line: Gear, Vulnerabilities" button | One small button a line (11.5) |
| Hex colours | Tokens |
| "typical 21" under AC | The real note, "typical 21 · on typical" |
| A 2024 sheet only | 2014 follows the same rules with its own fields |

### 11.9 Tests and judging

- Test 1 still holds for all 119 sheets (a sheet saved with no edit is stored unchanged).
- New, unit: a line added and left empty stores no key and is not an unsaved change; a line added and filled is stored
  under its key, on both editions.
- New, end to end: every text input, select and text box in the editor has a label element or an accessible name (count
  the ones with neither: zero); a hidden line's button shows its field and focuses it; at 760 wide no field on the AC
  line is clipped (its scroll width is no more than its client width) on the pinned 2024 and 2014 sheets.
- The single-column tests keep passing. No test reads a label's or a note's wording.
- Unit, build and `npm run test:e2e:mocked` green. No replay.
- **One picture in the report: board 8 and the built editor at 760 wide, side by side**, top to the end of the first
  section. New screenshots over the old ones in `scripts/smoke-evidence/sheet-editor-2026-12-06/`.
- Stop and report if matching board 8 needs a change to a design-system component, or if a field cannot fit its line
  at 760 wide.

## 12. Three small gaps left after the styling pass (Fable's read, 6 December)

Found by setting `board8-beside-built.png` against the code. All three are places the build is still fainter or looser
than board 8.

1. **Text boxes are a row too tall.** `ParTextarea` has `min-height: 8rem`, which overrides the two rows the editor
   asks for. In the editor's own textarea rule, set `min-height: 0`. Do not change `ParTextarea`.
2. **The buttons are still washed out.** `ParCardButton`'s `affirmative` and `muted` variants rest on the palest
   border (`--par-color-border`). Inside the editor only:
   - "Re-roll all" (and "Generate"): a burgundy border at rest (`--par-color-title`), as board 8 draws it.
   - A row's "Re-roll", and the footer's Cancel: the deeper tan border (`--par-color-border-deep`) and secondary text
     colour, matching the ✕ beside them.
   Do not change `ParCardButton`.
3. **Only if the owner says yes: load Source Serif 4 at weight 700**, in `src/App.vue` and `wordpress/functions.php`
   (add `0,700` and `1,700` to the weights), update the comment in `tokens.css` that lists the weights, and set the
   editor's name and its two heading styles back to 700 as board 8 has them. Measured: 39 `.vue` files already ask for
   weight 700 or bold, the printed 2024 card's name and section titles among them, and get a browser-made bold today.

Judging: the single-column and section 11 tests stay green; retake `board8-beside-built.png`; unit, build and
`npm run test:e2e:mocked` green. No new tests: these are appearance only.
