# Work order: leaving a sheet while editing it (Fable to Opus, 3 December)

**A bug that loses a GM's work. Do this first, before the caster caveat and the generator order.** The owner
reported it and asked for the fix:

> "Bug: the library switch between statblocks doesn't work in edit mode. We need an unsaved changes confirm window.
> if no unsaved changes we can just switch?"

Section 5 has one decision for him (the dialog's buttons); Fable's recommendation is the default if he says go.
Page only: no generation number changes, and both forties must replay exactly.

## 1. What happens today (reproduced 3 December, at `a0c63613`)

Seeded two sheets, edited the first, pressed "Back to library", clicked the second:

| From → to | What the GM sees | What Save changes does |
|---|---|---|
| 2024 → 2024 | still editing; the card shows the **first** sheet's edit copy | **writes the first sheet's edit over the second sheet.** Editing Tobias Crane, selecting the Young Black Dragon and saving left two Tobias Cranes and no dragon |
| 2014 → 2014 | still editing; the fields switch to the second sheet | saves the second sheet unchanged; the edit to the first is silently gone |
| 2024 → 2014 | edit mode ends (a different card mounts) | nothing; the edit is silently gone |

Why:
- `Statblock2024.vue` keeps its own edit copy (`edited`) and never looks at `props.monster` changing. Its Save
  emits `update-monster`, and the page saves that at whatever sheet is selected now.
- `Statblock.vue` has a watcher that reloads its edit copy from the new `props.monster` but leaves `isEditing` on.
- `selectMonster` (`StatblockGenerator.vue`, line 854) changes the selection without asking the card anything.

The overwrite is as old as 2024 inline editing (`6c490184`); it is not from this week's rounds.

## 2. What to build

- **The card says whether it has unsaved changes.** Each card takes a snapshot of its edit copy when edit mode
  starts (after the working fields it adds itself, such as the attack links and the empty sections) and exposes
  `hasUnsavedChanges` beside `isEditing`: the edit copy differs from the snapshot. A CR change and back, or a number
  typed and typed back, is not a change. Each card also exposes a way to leave edit mode without saving
  (`cancelEdit` on 2024; `cancelChanges` on 2014).
- **One guard on the page for every way out of the sheet being edited.** Before the page does any of these while a
  card is editing, it goes through one function:
  - selecting another sheet in the library (every caller of `selectMonster`);
  - the 2014 / 2024 edition tabs;
  - generating or regenerating;
  - deleting the sheet, moving it to a folder, importing data;
  - anything else Opus finds that changes `monster` or unmounts the card. List every one in the report.
- **What the guard does:**
  - not editing: go ahead;
  - editing with no unsaved changes: leave edit mode, go ahead (the owner: "we can just switch");
  - editing with unsaved changes: open the dialog, and go ahead or not by the answer.
- **The dialog** (`ParConfirm`; it has two buttons today, so add an optional third action to it): Save and continue,
  Discard changes, Keep editing. Keep editing is the safe default (Escape and a click outside mean it). Saving goes
  through the card's own Save, so the floors and the derived numbers apply, and only then does the page move on.
- **A backstop in the cards, so this bug cannot come back by another door.** An edit copy is tied to the sheet it was
  made from. If the sheet the card is given changes to a different sheet while it is editing, by any path the guard
  missed, the card leaves edit mode. It must never keep one sheet's edit copy while showing or saving another. Tie
  it to the selection (folder and position, or a key the page passes), not to the object, because the page replaces
  the object when it saves or when a background update lands. Check that no update to the **same** sheet (an image
  arriving, a conversion finishing) throws the GM out of edit mode.
- **Closing or reloading the tab** with unsaved changes: the browser's own leave prompt (`beforeunload`), added
  while there are unsaved changes and removed otherwise.

## 3. Tests

Return values, data and behaviour, never the wording of a string.

1. **No overwrite, ever.** End to end, the three cases in section 1: after editing one sheet, selecting another and
   choosing each of the three answers, both sheets in storage are what they should be. Save and continue saves the
   edited sheet under its own name and leaves the other untouched; Discard leaves both as they were; Keep editing
   leaves the selection and the edit copy where they were.
2. **No dialog when nothing changed.** Enter edit mode, change nothing, select another sheet: it switches, edit mode
   is off, storage is untouched. The same after a change that was undone (a CR change and back).
3. **`hasUnsavedChanges`** on both cards: false on entering edit mode; true after each kind of edit (a field, a row's
   text, a row added or removed, an ability score, CR); false again after undoing it; false after Save.
4. **Every way out is guarded.** One case per path listed in section 2 (edition tab, generate, delete, move): with
   unsaved changes the dialog opens and nothing has changed yet.
5. **The backstop.** With the page's guard taken out, selecting another sheet while editing ends edit mode on both
   cards, and Save cannot write to the other sheet. An update to the same sheet does not end edit mode.
6. Prove each new test by breaking the thing it names. The first mutation is today's code: the tests in 1 must be
   red on `a0c63613`.

## 4. How it is judged

- `npx jest src/tools/statblock-generator src/util src/components --maxWorkers=2 --silent`, `npm run build`,
  `npm run test:e2e:mocked`.
- Both forties replay exactly.
- By hand, with screenshots in the report: the dialog on a laptop and a phone.

## 5. The owner's decision

**The dialog's buttons.** Fable's recommendation: three (Save and continue, Discard changes, Keep editing). The
alternative is two (Discard changes, Keep editing), with the GM pressing Save changes first if they want to keep the
work. Three saves a step and is what the brief's "unsaved changes confirm window" usually means.

## 6. Stop and report instead of pressing on if

1. A way out of the sheet cannot go through the guard (say which, and what it would take).
2. The backstop ends edit mode on an update to the same sheet and you cannot tell the two apart.
3. `hasUnsavedChanges` cannot be made false after an undone change on the 2014 card without a rewrite (ship it as
   "true after any edit" there and report).

## 7. Not in this order

Autosave or drafts; undo; a Cancel button in edit mode (worth asking the owner about: today the only ways out of
edit mode are Save and this dialog); the same guard in the other tools.
