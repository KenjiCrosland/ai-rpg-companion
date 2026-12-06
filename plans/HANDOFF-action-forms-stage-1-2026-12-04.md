# Work order: action forms, stage 1, the Multiattack form (Fable to Opus, 4 December)

**Do not start until the owner says go.** Stage 1 of `plans/PROPOSAL-action-forms-2026-12-03.md`. Stage 0 is built
and committed (`b57345a9`); its report is `scripts/smoke-evidence/HANDOFF-action-forms-stage-0-report-2026-12-04.md`.
Read both first.

This is the first stage a GM sees. It fixes the biggest error the balance check has: a Multiattack that mixes
attacks is priced wrong on 22 published 2024 monsters and 58 in 2014.

## 0. What the owner has ruled (4 December)

1. **Follow print's wording** where our engine differs: 2014 attack names in lower case ("makes two claw attacks"),
   and "Half damage." on a save whose failure is damage alone. The writer already does both. The generator's own
   wording is not changed here (section 9).
2. **A saved sheet with no recorded name-in-sentence is never named by a word list.** The page asks (section 5).
3. **Deleting an attack a Multiattack uses asks first** (section 6).
4. The mockup is the design: `https://claude.ai/artifact/KKqNhPDkQuyXYCBjXBwH36`, board 3 (the form) and board 1
   (the row on the card). The Artifact tool reads it. Read `parchment.md` before styling; tokens only.

## 1. What a GM gets

- In edit mode, on both cards, the Multiattack is a sentence with **Edit** and remove. Edit opens a form in a
  modal.
- The form builds the routine from lines. Each line is a count and an attack picked from the sheet's attacks, or a
  count and a choice of several ("any of").
- While they change it, the form shows the sentence as it will print and what it does to damage per round.
- Saving writes the sentence from the fields. From then on the balance check prices the routine line by line.

## 2. What is true today

- `format-2024/row-fields.mjs`: `ensureRowIds`, `readRow`, `writeRow`, `rowContext`, `readSheet`. The Multiattack
  shape is `{ kind: 'multiattack', lines: [{ count, rows: [id, …] }], replace: id | null, also: id | null }`.
- `format-2024/row-numbers.mjs`, `reskin/damage-read.mjs`, `lint.mjs`, `spell-damage.mjs`: the check already reads
  fields first and prices a Multiattack with fields by its lines. Stage 1 writes no pricing code.
- No saved sheet has an id or fields. Nothing in the page calls `row-fields.mjs`.
- Edit mode (`src/components/Statblock2024.vue`, and `Statblock.vue` for 2014): each row is a name input, Re-roll,
  ✕ and a text box; "+ Add to Actions" adds an empty row. The card emits one live balance result (`live-check`)
  from its edit copy. Leaving with unsaved changes is guarded (`hasUnsavedChanges`).
- Any edit deletes the sheet's `other_edition`. Converting to the other edition is a model call that rewrites row
  text (`convertEdition`, `format-2024/generate.mjs`).
- Measured (stage 0): the reader reads 135 of 178 published 2024 Multiattacks and 87 of 144 in 2014, 41 of 76 on
  our recorded sheets. The rest stay as they are.

## 3. Part A: the row on the card, in edit mode

The Multiattack row is shown one of three ways. The other rows do not change in this stage.

| The row | Shows |
|---|---|
| Has fields | Its sentence as it prints, **Edit**, remove. No name input, no text box, no Re-roll. |
| No fields, and the reader reads it | Its sentence, a note that it was read from the text and should be checked, **Edit**, remove, and a way to edit the text by hand instead (today's text box). |
| No fields, and the reader does not read it | Today's name input and text box, unchanged, plus **Build with the form**, which opens an empty form. |

- Reading happens on the edit copy when edit mode begins. It gives the copy's rows ids (`ensureRowIds`) and tries
  the Multiattack only. **It does not put fields on the row.** Fields are written when the GM saves the form.
- **Add multiattack** shows under Actions only while the sheet has no row named Multiattack. Removing the
  Multiattack brings it back. Today's "+ Add to Actions" stays.
- Re-roll is not offered on a row with fields in this stage (a re-roll returns a sentence, not fields). Say so in
  the report; the owner saw Re-roll on the mockup and may want it back in a later stage.

## 4. Part B: the form

One component that knows nothing of the modal around it (the maker will reuse it), opened in `ParModal`.

- **Lines.** Each line: a count (1 or more) and one attack from a dropdown of the sheet's attack rows, each shown
  with its damage. A line can be removed. "Add a line" adds one.
- **A choice.** "Add a choice" makes a line whose count applies to several attacks ("two attacks, using Scimitar or
  Pistol in any combination"): the GM ticks which.
- **It can replace one attack with:** one optional pick from the sheet's other action rows.
- **…and it also uses:** one optional pick.
- **As it will print:** the sentence from `writeRow` for the sheet's edition, live.
- **The balance line:** damage per round before and after, typical, and the verdict, from `balanceCheck` run on the
  edit copy with the draft fields in place. Use the page's own words for the verdict (`balance-words.mjs`); write
  no second set. Under it, how the round is counted ("Bite 14 + 2 × Claw 10"), from the check's own row parts.
- **Remove Multiattack**, **Cancel**, **Save Multiattack**. Save writes the fields and the sentence onto the edit
  copy's row; it is still the card's Save that stores the sheet. Cancel changes nothing. Escape and a click outside
  are Cancel.
- A sheet with no attack rows: the form says there is nothing to pick yet. The quick attack is not in this stage
  (section 9).
- A row opened from "read from the text" starts with the lines the reader found.
- On a phone the modal is usable: every control reachable, nothing under the keyboard that cannot scroll into view.

## 5. Part C: the monster's name in the sentence

The writer needs the phrase rows use for the monster ("the dragon", "Marta"). The engine records it as `inline`.

- A sheet with `inline` uses it.
- A sheet without one shows one extra field in the form, **Called in sentences**, and saves the answer as the
  sheet's `inline`. Prefill it with the subject of the sheet's own Multiattack sentence when that sentence has the
  form "<subject> makes …", else with "the creature".
- `inlineOf`'s verb list (`row-fields.mjs`) stays for the stage 0 measurement only. **The page does not call it.**
  Give the page a path that never reaches it, and a test that proves it.

## 6. Part D: keeping the sentence true

- **A rename.** When any row the Multiattack points at is renamed in edit mode, the Multiattack's sentence is
  written again. Its price does not change.
- **A deletion.** Removing a row a Multiattack line, its replace or its "also uses" points at asks first, in the
  page's confirm dialog, naming the Multiattack. On yes, the pointer is taken out: an emptied line is dropped, and
  the sentence is written again. A Multiattack left with no lines is removed with it, after the same question.
- **A change to an attack's numbers** changes the balance check through the existing live result. Nothing new.
- **Unsaved changes.** A saved form is a change to the edit copy like any other: the leave guard asks, and Cancel on
  the card restores the row and its fields.

## 7. Part E: the other edition

A row with fields must never have a sentence that a model wrote.

- After `convertEdition`, every row with fields carries the sentence `writeRow` gives for the target edition, and
  keeps its id and fields. The model's version of that row is thrown away.
- `toLegacyModel` strips " in any combination" from row text for the 2014 export. Make sure the writer's 2014
  sentence for a row with fields is what the 2014 sheet stores and shows.
- The blurred preview of a not-yet-converted edition may show either wording; the stored result after Convert is
  the writer's.

## 8. Tests

Behaviour and storage; no test reads wording we wrote. Published sentences may be compared, as in stage 0.

1. **The form writes fields and a sentence.** On both cards: open a sheet whose Multiattack reads, press Edit,
   change a count, save the form, save the card. The stored row has fields with that count, its text is what
   `writeRow` gives, and the stored Damage per round on the check is the line-by-line figure.
2. **A mixed routine is priced right on the page.** A sheet with one Bite and two Claws: after saving the form, the
   page's damage per round is Bite + 2 × Claw. Before, it was three of the best.
3. **The three row states** (section 3): each shows the controls it should; the unreadable one keeps its text box
   and gains the form button; "edit by hand" on a readable row brings the text box back.
4. **Add and remove:** the button shows only without a Multiattack; removing brings it back; two Multiattacks cannot
   be made.
5. **A choice line** saves as one line with several rows and prices at its count times the best.
6. **Rename and delete** (section 6): a rename rewrites the sentence and not the price; a delete asks, and on yes
   the line is gone and the sentence is right; on no, nothing changed.
7. **The name in the sentence** (section 5): a sheet with no `inline` shows the field, saves the answer, and the
   page never calls `inlineOf` (the test fails if it does).
8. **The other edition** (section 7): after Convert, a row with fields has the writer's sentence, its id and its
   fields, in both directions.
9. **Cancel and the guard:** Cancel in the form changes nothing; Cancel on the card after a saved form restores the
   row; leaving with a saved form unsaved asks.
10. **A phone:** the form opens above the drawer and Save can be pressed.
11. **Nothing else moved:** entering and leaving edit mode without a change writes no ids and no fields, and the
    stored sheet is unchanged.
12. A mutation proof for each: the test goes red when its subject is taken out.

## 9. Not in this order

- **The quick attack** ("New attack…" in a line's dropdown). It is a small attack form and lands with stage 2, the
  Attack form. Until then a new attack is added as today.
- Attack, save and spell block forms; "use an attack" under Legendary Actions; freehand's declared damage.
- "Replace one attack with a use of Spellcasting to cast X" (19 published dragons): such a Multiattack is not read
  and stays as it is. It needs the spell list (stage 4).
- A second routine ("or it makes two ranged attacks") and a condition on a routine.
- **The generator's wording.** Our engine still writes capitalised 2014 attack names and "Half damage only." The
  owner's ruling is to follow print; changing what generation writes is a generation change with a re-record, and
  goes with the stage where the generator fills fields.
- Giving ids or fields to sheets nobody edits.

## 10. How it is judged

- `npx jest src/tools/statblock-generator src/util src/components src/parchment --maxWorkers=2 --silent`,
  `npm run build`, `npm run test:e2e:mocked` (read `tests/README.md` first).
- Both forties replay exactly: `SMOKE_TIMEOUT_MS=300000 node scripts/smoke-statblock.mjs --replay <dir>` on
  `gm40-2026-11-25` and `baseline-2026-11-25`, GM 39 of 39, canary 38 of 38. No generation code changes here; if a
  replay moves, stop.
- Screenshots of the form (laptop and phone), the three row states, and the delete question, on both cards.
- The bundle: the shared `Statblock2024` chunk before and after. The form should load with edit mode, not with
  every tool that shows a card.
- A handoff report in `scripts/smoke-evidence/`.

## 11. Stop and report instead of pressing on if

1. Anything seems to need a word list about what a GM meant, or the page would have to call `inlineOf`.
2. A figure changes on a sheet that has no fields, or either forty does not replay exactly.
3. The form cannot hold a Multiattack that stage 0's reader read (a field is missing).
4. The 2014 card cannot give the form what it needs without a second copy of the form.
5. Keeping the writer's sentence through `convertEdition` needs a change to what the model is asked.

## 12. Fix-ups after the owner's first look (Fable, 6 December)

Stage 1 is built (report: `scripts/smoke-evidence/HANDOFF-action-forms-stage-1-report-2026-12-04.md`). The owner
tried it and sent three notes. All are small; do them together.

### 12.1 The two picks in the form sit at different heights

The owner's screenshot: "It can replace one attack with — optional" wraps to two lines, "…and it also uses —
optional" does not, so the left dropdown sits lower than the right one.

- Cause: `.ma-form__row` (`MultiattackForm.vue`) is a grid whose cells align to the top, and the two labels are
  different lengths.
- Fix both causes:
  - drop the "optional" marker on both fields; the "Nothing" choice already says it;
  - align the row's cells to the bottom, so a label that wraps at some width can never offset the controls.
- Test: at 1440 wide and at a width where the two fields still share a row, the two dropdowns have the same top.
  It goes red with today's code.

### 12.2 The description field on the main form is always shown (the owner: yes, 6 December)

The owner: "I'm not sure I like that the lore field in the main form is collapsible." This is "Description / special
instructions" on the generator form, hidden behind "Add details" since Release 1, Part B (`showDetails`,
`StatblockGenerator.vue`). It was folded so Generate sits on the first screen.

The owner said yes to Fable's recommendation:

- The description is always shown, three rows tall. It is where a GM says what they want, so it should not need a
  click to find.
- "Creature is a spellcaster" sits under it, always shown. The "Add details" button and `showDetails` go.
- Measure and report where the Generate button lands at 1440 × 900 and on a phone (400 × 860), before and after. If
  it leaves the first screen on the laptop, say so and stop: the owner chooses between the two.
- The end-to-end tests that press `add-details` are updated to match; none may be deleted.

### 12.3 A choice of attacks is read on a 2014 sheet too (the owner, 6 December)

The owner: "in any combination is a legitimate multiattack format. we should be able to parse it properly. It is a
distinct you have a choice of any attack in any combination."

Measured 6 December:

| | Multiattacks | A choice of attacks |
|---|---|---|
| SRD 2024 | 177 | 36, all "makes N attacks, using A or B in any combination" |
| Recorded 2024 sheets | 44 | 17, the same form. **Read today.** |
| SRD 2014 | 141 | none: 2014 print has no sentence for a choice |
| Recorded 2014 sheets | 31 | 10, as "makes N attacks, using A or B." **None is read today.** |

Our 2014 sheets say the same choice without the last three words: `toLegacyModel` takes " in any combination" out
(`plain()`), and the conversion rules tell the model never to write it in 2014. So a third of our 2014 Multiattacks
are a choice the form does not recognise (Captain Iress Vane's "makes three attacks, using Rapier, Kick, or Pistol.").

- **The 2014 reader reads "<subject> makes N attacks, using A, B, or C." as one choice line,** with or without
  "in any combination", when every name is an attack row on the sheet. This is our engine's own fixed sentence, not a
  guess. It also keeps reading the form stage 1's writer wrote ("…with its a or b in any combination").
- **The 2014 writer writes a choice the way our 2014 sheets do:** "makes two attacks, using shortsword or shortbow."
  Names in lower case, per the owner's ruling to follow print's 2014 casing. It does not add "in any combination":
  neither 2014 print nor our 2014 sheets say it, and the meaning is the same.
- The replace and "also uses" tails read after it as they do after the other forms.
- Tests: Iress Vane's Multiattack now reads as one line with three attacks and prices at three times the best; the
  written sentence reads back to the same fields; the stage 0 corpus counts are re-pinned with the reason. The
  end-to-end test that uses Iress as its "not read" case needs another sheet for that case: pin one whose Multiattack
  the reader still does not read, and say which.
- **Not here:** making generation keep "in any combination" on 2014 sheets. That changes what the engine writes and
  needs a re-record; it goes with the generator stage.

### 12.4 How it is judged

The unit suite, `npm run build`, `npm run test:e2e:mocked`, and a screenshot of each change. Refresh
`scripts/smoke-evidence/MEASURE-action-forms-roundtrip-2026-12-04.md` after 12.3. Replay both forties: 12.3 touches
the reader `convertEdition` now calls, and no generated row has fields, so both must still replay exactly.
