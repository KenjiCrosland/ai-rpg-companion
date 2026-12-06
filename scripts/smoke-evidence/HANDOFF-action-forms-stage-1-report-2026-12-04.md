# Report: action forms, stage 1, the Multiattack form (Opus, 4 December)

Work order: `plans/HANDOFF-action-forms-stage-1-2026-12-04.md` (retired 6 December once built and read; `git show 5d83a140:plans/HANDOFF-action-forms-stage-1-2026-12-04.md`). **Built on both cards. No stop rule tripped.**

## 1. Headline

- **On both cards, in edit mode, the Multiattack is a sentence with Edit and remove.** Edit opens a form in the
  page's modal.
- **The form builds the routine from lines.** A line is a count and an attack picked from the sheet, or a count and
  a choice of several. There are also "It can replace one attack with" and "…and it also uses".
- **While the GM edits, the form shows two things:** the sentence as it will print, and the balance line ("Damage per
  round 43 → 113 · typical 126 · 10% under", "Counted as Bite 18 + 2 × Devilish Claw 26 + Fiery Mace 43").
- **Saving writes fields, and the check prices the routine line by line.** The recorded Pit Fiend goes from 43 to
  113, the same as its printed attacks.
- **The owner's three rulings are in:**
  - a sheet with no name for the monster in sentences is asked for one ("Called in sentences"), never named by a
    word list;
  - removing an attack the routine uses asks first;
  - the writer follows print's wording.
- **Generation is untouched:** both forties replay exactly (section 7).

## 2. What was built

**`format-2024/multiattack-edit.mjs`.** The rules both cards call. They work on either page shape, the 2024
`sections` or the 2014 `actions[]` with `description`.

- `multiattackState` gives the row's state (`none` / `fields` / `read` / `unread`). It works on a copy, so reading
  writes no ids.
- `attackChoices` and `otherActionChoices` list what the dropdowns offer.
- `applyMultiattack` gives the sheet ids, writes the fields and writes every field row's sentence. It is the only
  place ids are given.
- `previewMultiattack`, `removeMultiattack`, `refreshSentences` (after a rename), `pointersTo` and `dropPointer`
  (the delete question).

**Components (`statblock-generator/components/`).** All three load only when edit mode opens.

- `MultiattackForm.vue` is the form. It knows nothing of the modal, so the maker can reuse it. Every sentence and
  figure in it comes from the writer and the page's balance check; it has no rules of its own.
- `MultiattackDialog.vue` puts the form in `ParModal`. Escape, the × and a click outside are Cancel.
- `MultiattackRow.vue` is the row on the card.

**The row states on the card:**

| The row | Shows |
|---|---|
| Has fields | its sentence, Edit, remove |
| Read from the text | its sentence; a note that it was read from the text and should be checked; Edit, remove; "Edit the text by hand instead", which brings back today's text box and a "Back to the form" button |
| Not read | today's name input and text box, unchanged, plus "Build with the form" |

"+ Add multiattack" shows under Actions only while the sheet has no Multiattack.

**`row-fields.mjs`:**

- `rowContext` takes an explicit name for the monster. The page always passes one, so it never reaches the stage 0
  word list (`inlineOf`).
- `inlineForPage` is the page's name: the sheet's `inline`; else the subject of the Multiattack's own "<subject>
  makes …" sentence; else "the creature". The GM confirms it in the form.
- `writeFieldRows` writes every row with fields.
- The 2014 Multiattack reader now reads the two forms the 2014 writer writes: a choice line, and "It can replace one
  attack with…". This keeps reader and writer symmetric. Eight more of our recorded 2014 Multiattacks now read; each
  differs from the stored sentence only by print's lower-case names, per the owner's ruling. The stage 0 counts are
  re-pinned and the measurement file refreshed.
- `numbersContext` reads a 2014 page sheet's `attributes` string. Before this, a 2014 attack row with fields would
  have resolved with no ability modifiers. Multiattacks carry no numbers, so this is a trap fixed early, not a bug
  that shipped.

**The edition conversion (Part E, `convertEdition` in `format-2024/generate.mjs`):**

- Every row with fields gets the writer's sentence for the target edition, and keeps its id and fields. This runs
  right after the model's answer is assembled, and again at the end. The model's version of that row is discarded.
- The phrasing lint does not ask for a rewrite of a row with fields, so no model call is spent on a row about to be
  overwritten, and a writer sentence can never fail the conversion.
- `toLegacyModel` leaves a row with fields alone: no " in any combination" scrub, no 2014 hit-gate.
- What the model is asked is unchanged (stop rule 5).

**The cards:** `Statblock2024.vue` and `Statblock.vue` each render the row states, the add button, the dialog and the
delete question, and re-write the sentence when an Actions row is renamed. Removal goes by the row object, not its
position, because removing the Multiattack moves the rows after it.

## 3. Found and fixed on the way

- **2014 card: the edit copy shared a row's fields with the saved sheet.** Edit mode copied each row with
  `{ ...e }`. On a sheet that already has fields, taking a row out of the routine would have changed the saved sheet
  before Save, and Cancel could not undo it. Rows are now deep-copied. A test saves a form, edits again, takes a row
  out, cancels, and finds the saved routine whole. It fails with the shallow copy.
- **The 2014 writer dropped "It can replace one attack with…" on a one-line routine.** Fixed; the symmetric reader
  now catches it.
- **The count boxes looked empty.** The value was there, but the number field's own arrows filled a 45 px box.
  Widened, with less side padding.
- **Test ids on `ParConfirm` and `ParModal` can't land.** Their root is a `Teleport`, so Vue warns and drops the
  attribute. They were removed; tests use the dialogs' own button ids.

## 4. Where this differs from the order, or needs a decision

1. **No Re-roll on a row with fields** (the order's section 3). The mockup showed Re-roll; it would return a
   sentence, not fields.
2. **The shared `Statblock2024` chunk grew 4.7 kB** (101.96 → 106.70 kB; 30.01 → 31.85 kB gzipped). The form and
   dialog load on their own when edit mode opens: `MultiattackDialog` 9.3 kB and `MultiattackRow` 1.7 kB. The growth
   is the reader itself: each card needs it synchronously to know which state to draw.
3. **The remove button in the form** uses `ParCardButton variant="danger"`, which renders as a quiet grey outline.
   That is the system's own destructive ghost; say if it should be louder.
4. **A near miss:** Captain Iress Vane's "Iress makes three attacks, using Rapier, Kick, or Pistol." is a choice
   without print's "in any combination". It stays unread, as the reader reads print's forms only; "Build with the
   form" makes it in one save. Our engine writes this shape sometimes. Making the generator write print's form is the
   generator stage's job.

## 5. Tests

**`format-2024/__tests__/multiattack-edit.spec.js`, 13 tests:**

- the three states, and that reading gives no ids;
- saving writes the fields and the writer's sentence, and points at the sheet's own rows;
- a new routine goes at the top of Actions;
- the preview is what saving writes;
- the page prices the recorded Pit Fiend at 113, not 43;
- a rename rewrites the sentence and not the price;
- removing an attack takes its line out, and removing the last takes the routine with it;
- a row the routine doesn't use asks nothing;
- the page never names a sheet by the word list (a sheet where the word list would say "the wyrm" gets "the
  creature");
- the GM's answer for the name is saved;
- the conversion keeps the writer's sentence, id and fields in both directions, against a model that rewrites the
  Multiattack.

**`tests/lifecycle/statblock-multiattack-form.spec.js`, 12 tests:**

- on both cards, the form writes the fields and exactly the sentence it previewed;
- the Pit Fiend reads 43, then 113 in the form's balance line and in the full check;
- the three row states, and "by hand";
- add and remove, with exactly one Multiattack;
- a choice line saves as one line with every attack;
- a rename rewrites the sentence and keeps the price; removing a used attack asks, "no" changes nothing, "yes" takes
  the line out;
- the name in sentences is asked for and saved (2014);
- Cancel in the form; Cancel on the card after a saved form; the leave guard asks;
- 2014: Cancel after taking a row out of a saved routine leaves it whole;
- phone: the form opens above the drawer and Save can be pressed;
- entering and leaving edit mode without a change writes no ids and no fields.

**Two more recorded sheets are pinned** in `tests/fixtures/statblock-recorded-sheets.json`: the 2024 Pit Fiend and the
2014 Ancient Gold Dragon, each with its `pinned_from`.

**Mutation proofs: twelve, each red in the test that names it.**

- Logic: reading gives the real sheet ids; saving writes no sentence; an emptied line is kept; the page names the
  monster by the word list; the conversion keeps the model's sentence; no pricing by lines.
- Cards: removing a used attack asks nothing; "Add multiattack" always shows; the 2014 card's shallow copy; a rename
  does not rewrite the sentence; a read row not shown as a sentence; the 2014 card drops the GM's name.

## 6. Screenshots

In `/private/tmp/claude-501/-Users-kenjicrosland-Projects-ai-rpg-companion/81630fb7-abdb-409b-8d7b-eb8330b0e950/scratchpad/af/shots/`:

- `1-2024-row-read.png` and `7-2014-row-read.png`: a row read from the text;
- `2-2024-form-laptop.png`: the form on a laptop;
- `3-2024-row-fields.png`: a row with fields, the card around it;
- `4-2024-delete-question.png`: the delete question;
- `5-2014-row-unread.png`: an unread row with "Build with the form";
- `6-2014-form-from-unread.png`: the form built from an unread row;
- `8-2014-form-phone-ask-name.png` and `9-2014-form-phone-bottom.png`: the form on a phone, asking for the name.

## 7. How it was judged

- Unit suite (`src/tools/statblock-generator src/util src/components src/parchment`): 337 suites, 6,735 passed, 26
  skipped, none failed.
- `npm run build`: clean.
- `npm run test:e2e:mocked`: 135 passed, before the 2014 Cancel test was added. The new spec alone: 12 of 12 after
  the last style changes.
- Both forties replay exactly: see the line below.
  **GM 39 of 39, canary 38 of 38**, the same skips as before (1 and 2 not replayable). The new spec passed 12 of 12
  again in the same run.

## 8. Section 12: the owner's three notes (Opus, 6 December)

### 8.1 The two picks sit level

The "optional" tags are gone from both fields; the "Nothing" choice already says it. The row's two cells align to the
bottom, so a label that wraps at some width can never lower its dropdown. A test checks the two dropdowns' tops at
1440 and 1100 wide; it goes red with the old layout.

### 8.2 The description is always shown

"Description / special instructions" (3 rows) and "Creature is a spellcaster" sit in the form with no fold. "Add
details", `showDetails` and their styles are gone.

Where Generate lands, measured before and after:

| | Before | After |
|---|---|---|
| Laptop, 1440 × 900 | bottom at 678 px: on the first screen | bottom at 808 px: **still on the first screen** |
| Phone, 400 × 860 | bottom at 893 px: already below the first screen | bottom at 1023 px: below it |

The two relaunch tests that pressed "Add details" are rewritten, not deleted:

- one now checks the description is visible without a click, then generates;
- the other still proves that what the GM types reaches the request.

Screenshots: `gen-before-laptop.png`, `gen-after-laptop.png`, `gen-before-phone.png` and `gen-after-phone.png`, in
the stage 1 shots folder.

### 8.3 A choice of attacks reads on a 2014 sheet

- **The 2014 reader** reads "<subject> makes N attacks, using A, B, or C." as one choice line, with or without "in any
  combination", when every name is an attack on the sheet. It still reads stage 1's "…with its a or b in any
  combination".
- **The 2014 writer** writes a choice the way our 2014 sheets say it: "Iress makes three attacks, using rapier, kick,
  or pistol." Names are in lower case, per the owner's ruling.

Results:

- **Captain Iress Vane** reads as one line of three attacks, priced at three times the best (63). The writer gives back
  her own sentence apart from the lower-case names. Both are tested.
- **Corpus counts:** all 10 recorded 2014 choice Multiattacks now read, and each differs only by the lower-case names.
  One published 2014 row also reads: the Chain Devil's "makes two attacks with its chains", as two Chain attacks.
  Its numbers are the same; it is written "makes two chain attacks". Still no number changes anywhere. The stage 0
  counts are re-pinned and the measurement file refreshed.
- **A new "not read" case:** the end-to-end "not read" case is now the recorded 2014 Hydra, pinned in
  `tests/fixtures/statblock-recorded-sheets.json`. Its "makes as many Bite attacks as it has heads" is a form no line
  can hold.

**Recorded Multiattacks the reader still does not read** (for stage 1's list):

- "if available" after a replace: Mordraxis Fenn, Dunegorge;
- a replace naming two choices or a spell: Yx'theral, the Hollow King, the recorded Adult Red Dragon;
- 2024's "makes two Halberd or Longbow attacks" form on a 2014 sheet: Sergeant Dunmore;
- "…and uses Bite": the Vampire;
- the Hydra's heads.

### 8.4 Tests and proofs

- `multiattack-edit.spec.js` is 15 tests: the choice form reads and prices, and the writer reads back.
- `statblock-multiattack-form.spec.js` is 14 tests: the two picks sit level.
- The two relaunch tests are rewritten.
- **Mutation proofs: four, each red.** The reader taking only the old choice form; the writer writing stage 1's
  choice sentence; the picks aligned to the top with "optional"; the description folded away again.

### 8.5 How it was judged

- Unit suite: 337 suites, 6,737 passed, 26 skipped, none failed.
- `npm run build`: clean.
- `npm run test:e2e:mocked`: 138 passed.
- **The new alignment test failed once in the full suite**, before it was fixed:
  - The cause was the test, not the layout. The dialog loads on demand and animates open, and the test read the two
    dropdowns one after the other, before they settled.
  - Measured settled, the two dropdowns sit at the same top at both widths.
  - The test now waits for both, reads both in one call, and polls. It passed three runs in a row, and its mutation
    still goes red.
- **Both forties replay exactly:** GM 39 of 39, canary 38 of 38.
