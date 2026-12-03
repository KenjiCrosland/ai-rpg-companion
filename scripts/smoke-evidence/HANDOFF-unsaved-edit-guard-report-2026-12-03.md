# Report: leaving a sheet while editing it (Opus, 3 December)

Work order: `plans/HANDOFF-unsaved-edit-guard-2026-12-03.md` (Fable, from the owner's bug report; retired with this
report). The owner chose three buttons and said go. **Built on both cards. No stop rule tripped.** Page only: both
forties replay exactly (section 6).

## 1. Headline

- **The overwrite is gone.** Selecting another sheet while editing no longer lets Save write one sheet's edit over
  another, on either card or across editions.
- **Nothing changed: it just switches.** Edit mode ends and the other sheet opens, as the owner asked. A change that
  was undone (a CR change and back, a number typed and typed back) counts as nothing changed.
- **Something changed: it asks.** "Save your changes?" with Save and continue, Discard changes, and Keep editing.
  Keep editing is the safe answer: Escape and a click outside mean it.
- **A backstop in each card.** If the selected sheet ever changes under a card that is editing, by a path the page's
  guard does not know, the card leaves edit mode without saving. It never keeps one sheet's edit beside another.
- **Closing or reloading the tab** with unsaved changes brings up the browser's own leave prompt.

## 2. What was built

- **Each card knows whether it has unsaved changes** (`hasUnsavedChanges`, exposed with `cancelEdit`). It compares
  the edit copy with a snapshot taken when edit mode began, after the card adds its own working fields. An emptied
  field counts as never filled. An attack row's `_link` counts only as Save does: the ability the GM picked, never
  the notes and flashes the card keeps while editing.
- **One page guard** (`leaveEditThen`, `StatblockGenerator.vue`), on every way out of the sheet being edited:

  | Way out | Guarded |
  |---|---|
  | A library row (another sheet) | yes; a click on the sheet already being edited does nothing |
  | "+ New monster statblock" (in a folder and at the foot) | yes |
  | The 2014 / 2024 edition tabs | yes |
  | Generate (the form) and Regenerate (its panel) | yes |
  | Data options (backup / restore can replace the library) | yes |
  | Delete all statblocks | yes |
  | Use in encounter, Create NPC, a linked NPC (leave for another tool) | yes |
  | Move to folder, Delete (card footer) | yes; both are hidden while editing, guarded anyway |
  | Convert to the other edition | not needed: only shown in preview, never while editing |
  | Closing or reloading the tab | the browser's leave prompt, while there are unsaved changes |
  | The "Current Tool" switcher in the dev page | not covered: it is outside this tool (production loads each tool as its own page, where the leave prompt applies) |

- **The dialog** is `ParConfirm` with a new optional third action (`altLabel`, emits `alt`). Its three buttons now
  carry test ids. Save and continue goes through the card's own Save, so the floors and derived numbers apply, and
  saves to the sheet that was being edited before the page moves on.
- **The backstop:** both cards take an `editKey` (the folder and position of the selected sheet). A new key while
  editing ends edit mode without saving. A new object for the same key (the page saving, a background update) does
  not.
- **Found and fixed on the way (2014 card):**
  - Cancel left the ability scores as edited; it now reloads everything from the saved sheet (`loadFrom`).
  - A change to the sheet object while editing replaced the edit copy, silently dropping the GM's work; it now waits
    until edit mode ends.

## 3. Where this differs from the order

- **The order said there is no Cancel in edit mode.** There is one, in each card's footer ("Cancel"); the guard uses
  the same functions.
- **Delete and Move to folder are hidden while editing,** so they are not ways out today. They go through the guard
  anyway.
- **Every dialog was hidden behind the phone drawer.** `ParModal` sat at z-index 1000, under the generator layout's
  phone drawer (1001) and its menu (1002), so on a phone the dialog opened behind the library (the same was true of
  "Delete all statblocks"). It now sits at 2000: above every drawer and overlay, below the toast (9999). A phone
  test presses Save and continue there; it fails at the old layer.
- **A 2014-card crash during the build, caught before it shipped:** the card's `defineExpose` named
  `hasUnsavedChanges` before it was declared, which stopped every 2014 sheet rendering. The end-to-end tests caught
  it; the expose now sits after the declaration, with a comment saying why.

## 4. Tests

- **`tests/lifecycle/statblock-edit-guard.spec.js`** (new, 16):
  - 1: for 2024 → 2024, 2014 → 2014 and 2024 → 2014, each answer: Save and continue saves the edited sheet under its
    own name and leaves the other exactly as stored; Discard leaves both as stored and shows the other; Keep editing
    keeps the selection and the edit, and a later Save writes the right sheet.
  - 2: no dialog when nothing changed (it switches, edit mode ends, storage untouched); no dialog after a change that
    was undone; a click on the sheet being edited does nothing.
  - 4: the edition tab, "+ New" and Regenerate each ask first, and nothing has changed while the dialog is up.
  - 5: the backstop on each card, with the guard bypassed: edit mode ends and nothing is written.
  - phone: the dialog opens above the library drawer and Save and continue can be pressed there.
- **`src/components/__tests__/unsaved-changes.spec.js`** (new, 7), category 3: on both cards, false on entering
  edit mode; true after a field, hit points, an ability score, a row's text and CR, and false once each is undone;
  adding or removing a row and picking an attack's ability are changes; false after Save; the 2014 Cancel restores
  the scores; a new sheet key ends edit mode and the same key with a new object does not.
- **Mutations, each red in the test that names it:**
  - **today's code** (the three files and the dialog as at `a0c63613`): all nine tests in category 1 fail;
  - the guard never asking; each card's backstop removed; every edit counting as a change; the edition tab
    unguarded; a click on the sheet being edited asking; all of `_link` counting; the 2014 Cancel leaving the scores;
    the 2024 card never reporting a change; the modal back at its old layer (the phone test).

## 5. Screenshots

In `/private/tmp/claude-501/-Users-kenjicrosland-Projects-ai-rpg-companion/81630fb7-abdb-409b-8d7b-eb8330b0e950/scratchpad/shots9/`:
`guard-dialog.png` (laptop), `guard-dialog-phone.png` (phone).

## 6. How it was judged

- Unit suite (`src/tools/statblock-generator src/util src/components src/parchment`): 334 suites, 6,668 passed, 26
  skipped, none failed.
- `npm run build`: clean.
- `npm run test:e2e:mocked`: 119 passed (103 before, 16 added).
- **Both forties replay exactly:** GM 39 of 39, canary 38 of 38 (the same skips as before). The replays ran before the
  `ParModal` layer change and the comment repointing below, which are CSS and comments only.
- **Bundle:** the shared `Statblock2024` chunk is 103.5 kB at `7c318c7f` and 104.0 kB now.
