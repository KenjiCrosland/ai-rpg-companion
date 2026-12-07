# Report: row forms open in place, and the Attack form (Opus, 6 December)

Work order: `plans/HANDOFF-attack-form-2026-12-06.md` (retired 6 December once built and read; `git show 6c965a80:plans/HANDOFF-attack-form-2026-12-06.md`). **Built. No stop rule tripped.**
Pictures: `scripts/smoke-evidence/attack-form-2026-12-06/` (`board9-beside-built.png`, `board2-beside-built.png`, and a
phone shot of each panel).

## 1. Headline

- **Every row form opens in place** (board 9). The Multiattack's dialog is gone: Edit turns the row into a panel under
  its own sentence, with the other rows in view and the balance bar pinned above. One panel at a time; the rest of the
  editor is `inert` (readable, dimmed, not pressable) until Done or Cancel.
- **Attack rows are their sentence with Edit**, like the Multiattack. Which rows are attack rows is the reader's
  answer. Edit opens the **Attack form** (board 2): name; melee, ranged or either; the ability it is built on (all six,
  or None); an extra bonus; reach or range; up to three damage lines; anything else. The sentence is written from the
  fields in the edition's own wording, updating in the panel's head as the GM types.
- **"+ Add attack"** under Actions (and Bonus Actions on a 2024 sheet).
- **No field was added**, and the reader and writer are unchanged. **Every attack the reader reads, on SRD 2024, SRD 2014
  and both forties (376, 450 and 113 rows), survives the form untouched**: the same fields back, the same sentence.
- Found and fixed on the way: a template ref inside a `v-for` is a list in Vue, so the editor first could not see the
  open panel. That would have made the bar's Save refuse to save whenever a form was open. A unit test caught it.

## 2. How the panel behaves

- **Head**: the row's sentence as it will print, or why it cannot be written yet ("Give the attack a name.").
- **Form / Write it by hand**, as before. An attack's by-hand side also has a Name box (the form's name is on the form
  side). Switching to the hand side shows the sentence the form would write; back to the form reads the typed sentence
  when the page can.
- **Balance line**: damage per round before and after, from the page's own check; the Multiattack keeps "Counted as".
- **Foot**: Remove (an existing row), Cancel, **Done**. Escape is Cancel. Focus goes into the panel's first field on
  open, and back to the row's Edit (or to "+ Add attack") on close.
- **The sheet's Save with a panel open** (the bar, the editor's foot is inert, or the page's "leave this sheet?"
  question): a form that can be written is applied and the sheet saved; one that cannot stops the save, the panel stays,
  focus goes to it. The leave question's Save now stays on the sheet in that case (the page used to go on regardless).
- **An open panel with a change counts as an unsaved change**; opening and cancelling does not.

## 3. Attack rows on the sheet

- An attack row shows its sentence (print's italics rendered), Edit, Re-roll (not on a row a form wrote: the 4 December
  ruling) and ✕; its findings and tags stay under it. No name box, no text box, no "Built on" select on the sheet.
- A row read from text, not saved through the form, still follows its ability score as before (it keeps its working
  link, not shown). A row with fields is written again from its fields after a score change, a CR change, a rename, or
  a form applied anywhere, so its attack bonus and the damage that follows its ability move, and a change and back
  gives the same sentence.
- An attack the attack reader recognised and could not fit (the Pit Fiend's Bite: damage in its free text) is an attack
  row; Edit opens it by hand. The check for that reads the reader's own reason code (`/^attack\b/` on `unread`), not the
  GM's words.
- Ordinary rows (traits, spellcasting, Oathburn) keep their name box and text box.

## 4. Where the build departs from the boards, beyond the order's section 7

- **A Name box on the attack's by-hand side** (board 9 draws the Multiattack, which has a fixed name). Without it an
  unreadable attack could not be renamed.
- **The flat damage number** on the first line shows what it works out to and says "follows Strength"; typing a number
  fixes it, and "Follow Strength" puts it back. Board 2 showed the flat number as text only.
- **"no dice"** in the die list, for a flat "1 Piercing damage" (18 such lines on SRD 2024).
- **The panel is not a dialog**, so it has no × button; Cancel and Escape close it.

**A phone fix after the first pictures**: on a 400 px screen a damage line broke between its "+" and its flat number.
The dice, die and flat boxes are narrower now and share one line ("4 d6 + 8"); the type and ✕ wrap under them
(`phone-attack-panel.png`, retaken).

## 5. Numbers

- Unit (`npx jest src/tools/statblock-generator src/util src/components src/parchment --maxWorkers=2 --silent`):
  **6,929 passed**, 26 skipped, 341 suites.
- `npm run build`: clean. The editor's chunk is now 73.3 kB (22.6 kB gzipped), up from 40.3: the Attack form and both
  panels load with the editor (the Multiattack dialog used to load on first use). The editor itself still loads only
  when a sheet is edited.
- `npm run test:e2e:mocked`: **168 passed** (10 new).
- Replays: GM forty **39 of 39 reproduced exactly** (1 skipped), canary **38 of 38** (2 skipped). No generated sheet
  changed.

## 6. Tests

**New**
- `format-2024/__tests__/attack-edit.spec.js` (13): tests 1 to 5. Test 1 pins 376 / 450 / 113 and checks every one:
  fields → form → fields equal, and the writer's sentence equal.
- `tests/lifecycle/statblock-attack-form.spec.js` (10): tests 6 (laptop and phone), Escape, 7 (2024 and 2014), 8, 9
  (2024 and 2014), 10, 11.
- `unsaved-changes.spec.js`: an attack changed in its form is a change before Done and after; opening and cancelling
  is not.

**Proven by removing the subject** (each went red):

| Test | Removed | Result |
|---|---|---|
| 6, the rest of the editor waits | `inert` on everything else | red |
| 8, the bar's Save with a form open | the apply-first step in `save` | red |
| 1, a read attack survives the form | the form keeping the ability (always None) | 3 red |
| 2, "anything else" | the sentence break added back | 5 red |
| 11, leaving with a changed form asks | an open form counting as a change | red |

**Rewritten** (each used what this order moves):
- `statblock-edit-help.spec.js` (2024 and 2014): the ability is checked and changed in the Attack form, not a select on
  the sheet; "the attack follows its score" reads the row's sentence (the note under the select is gone); the stored
  choice is `fields.ability`, not `ability`.
- `statblock-edit-feedback.spec.js`, the CR change and back: rows are read as text boxes and attack sentences.
- `statblock-multiattack-form.spec.js`: the rename goes through the Attack form; rows are found by `data-row-name`.
- `statblock-sheet-editor.spec.js`, test 5: the row edited is a trait (an attack row has no text box).
- `unsaved-changes.spec.js`: the 2014 fixture gains a trait so it has a text box; the "Built on" test is the Attack
  form test above.

## 7. For Fable and the owner

- **The Multiattack's tests kept their ids** (`ma-form`, `ma-save` is Done, `ma-cancel`, `ma-side`, `ma-hand-*`,
  `ma-balance`, `ma-preview` is the head). Its stage 1 report's screenshots of the dialog are now history.
- **The editor's chunk grew by 33 kB.** If that matters, the two panels can load on first use as the dialog did; it
  costs a moment's wait the first time Edit is pressed.
- Re-roll on attack rows follows board 1 (read rows keep it, form-written rows do not), as the order asked; Fable
  flagged it for the owner's ruling.

Suggested commit message:

```
statblock: row forms open in place, and the Attack form — attack rows show their sentence with Edit; "+ Add attack"; the Multiattack leaves its dialog

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
```
