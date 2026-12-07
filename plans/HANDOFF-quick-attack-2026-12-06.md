# Work order: a quick attack inside the Multiattack form (Fable to Opus, 6 December)

Read first: `parchment.md`; `plans/PROPOSAL-action-forms-2026-12-03.md`, section 5; board 3 of the mockup, "Multiattack
form, adding a quick attack" (`project/Multiattack.dc.html` on `https://claude.ai/artifact/KKqNhPDkQuyXYCBjXBwH36`, read
with the Artifact tool); and the Attack form's report (`scripts/smoke-evidence/HANDOFF-attack-form-report-2026-12-06.md`).

This order was checked against board 3's markup line by line. Board 3 draws the stage 1 dialog; the form now opens in
place (board 9) and takes board 8's look. Section 5 lists every place this order departs from board 3.

## 0. What the owner has ruled

- 4 December: the Multiattack points at attack rows on the sheet, "with a quick attack for one that does not exist
  yet". It moved out of stage 1 to follow the Attack form, which is now built.
- 6 December: row forms open in place; one form is open at a time. Notes on the sheet such as "Read from the text" are
  clutter.

## 1. What a GM gets

While building a Multiattack, a GM who wants an attack the sheet does not have yet can make one without leaving the
form: pick **"New attack…"** in a line's list, give it a name, its dice and its damage type, press **Add it**. The
line now points at it, the sentence above names it, and the balance line counts it. Pressing Done puts a real attack
row on the sheet.

## 2. What is true today (measured 6 December)

- **One form is open at a time**, so today a GM in the Multiattack form who needs a new attack must close the form,
  press "+ Add attack", finish that form, and open the Multiattack again.
- **When a sheet has no attack to pick**, the Multiattack form shows only "There are no attacks on this sheet to pick
  yet" (`ma-no-attacks`). 2 of SRD 2024's 329 monsters have none; none of the 80 generated sheets. It is the normal
  state of an empty sheet in the maker.
- **The Multiattack panel works on a copy** of the editor's sheet and emits what Done should store
  (`MultiattackPanel`, `MultiattackForm`); the editor applies it (`onPanelApply`, `applyMultiattack`).
- **A new attack is made by `applyAttack(sheet, 'Actions', null, { name, fields })`** (`format-2024/attack-edit.mjs`):
  it gives the sheet's rows their ids, then adds the row at the end of Actions. `newAttackFields(sheet)` gives the
  defaults: melee, the better of Strength and Dexterity, reach 5 ft. `attackProblem` refuses an empty name and a name
  another row has.
- Row ids are deterministic: the same steps on a copy and on the editor's sheet give the same ids. The form's picks
  rely on this already.

## 3. Part A: the quick attack in the form

- **Every line's attack list ends with "New attack…"**. Choosing it shows, under that line:
  - Name;
  - Damage: number of dice, die (d4 to d12), and the flat number shown as it works out ("+ 8 (Strength)");
  - Damage type, from the 13 damage types, with nothing chosen at first;
  - **Add it**, and a way to back out that puts the line's list back as it was.
- **Add it** makes the attack **inside the form only**: the line now points at it, it appears in every line's list and
  in a choice line's ticks with its damage, the head sentence names it, and the balance line counts it. Nothing is on
  the sheet yet.
- Add it waits for a name and a damage type, and refuses another row's name or another quick attack's (use
  `attackProblem`; say why in the same place the form already says why a form cannot be written).
- **Everything else is filled from the monster** (`newAttackFields`): melee, the better of Strength and Dexterity,
  reach 5 ft., one damage line that follows the ability. On a 2014 sheet: a weapon attack, one target.
- **A sheet with no attack to pick**: the form opens with one line already on "New attack…", in place of the
  "no attacks" message. The message goes.
- More than one quick attack can be added in one visit.

## 4. Part B: Done, Cancel and the sheet

- **Done** adds each quick attack **that a line, a choice, or "replace one attack with" still points at** to the end of
  Actions, as a real attack row with fields and an id, then applies the Multiattack pointing at them. A quick attack
  nothing points at any more is dropped: no stray rows.
- The order on the sheet is the order they were added in the form.
- **Cancel** (and Escape) leaves the sheet as it was: no attack, no Multiattack change.
- **The sheet's Save changes with the form open** behaves as it does today: a form that can be written is applied, quick
  attacks included.
- **Write it by hand**: switching to it and back keeps the quick attacks made so far. Saving by hand adds none (the
  sentence is the truth; an attack it names that is not on the sheet is the GM's to add).
- After Done, each new attack is an ordinary attack row: its sentence, Edit, ✕ (no Re-roll: a form wrote it). Edit opens
  the Attack form to change its reach, add a rider, and so on.
- The ids the form shows must be the ids the sheet ends up with. Build the form's working sheet and the editor's apply
  from the same function, and test that they agree on a sheet with no ids and on one that has them.

## 5. Departures from board 3

| Board 3 | Build |
|---|---|
| The quick attack asks for a name and dice only | It also asks for a damage type. The writer cannot print an attack without one, and the Attack form's rule is that a type is chosen, never guessed. |
| "The card marks it 'finish this attack' until you open it" | No mark. With a type it is a complete attack, and the owner ruled notes of this kind off the sheet. |
| A dialog with "As it will print", "Save Multiattack" and a close button | The panel in place: the head sentence, Done, Cancel (board 9). |
| Board 3's own colours and sizes | Board 8's look, as the rest of the editor. |
| The quick attack's die list shows 6, 8, 10 | d4 to d12, as the Attack form. |

## 6. Tests

No test reads wording we wrote. Each new test is proven by removing its subject.

**Unit**
1. On a 2024 and a 2014 pinned sheet, each with no ids and again after a form has given it ids: a routine with one
   quick attack, applied, leaves one new attack row at the end of Actions with fields and an id, and the Multiattack's
   line points at that row.
2. The sheet the form previews and the sheet after Done have the same rows, ids and sentences.
3. A quick attack nothing points at is not added. Two quick attacks, both used, are both added, in the order made.
4. A quick attack cannot be added without a name or a type, or with a name already on the sheet or already used by
   another quick attack.
5. On a sheet with no attack rows, a routine built only from quick attacks applies, and the page prices it (the
   count times the new attack's average).

**End to end** (mocked; the Pit Fiend and Captain Iress Vane)
6. Pick "New attack…", fill it, Add it, Done, save, reload: the stored sheet has the new attack with fields, the
   Multiattack's fields point at its id, and the panel's balance line moved when it was added.
7. Add a quick attack, then Cancel: nothing is stored and the sheet has no new row.
8. A sheet with every attack removed opens the Multiattack form on a quick attack; building one and pressing Done
   leaves a Multiattack and one attack.
9. The existing Multiattack, Attack form and sheet editor tests stay green.

## 7. Not in this order

- Reach, range, kind, a second damage line or a rider on the quick attack: that is what the Attack form is for.
- A quick attack from the Save form or anywhere else.
- Any change to the reader, the writer, the field shape, generation or the balance check's arithmetic.

## 8. How it is judged

- Unit, `npm run build`, `npm run test:e2e:mocked`: green, with counts. No replay: nothing here touches generation.
- A picture of board 3's quick attack beside the built one at the editor's width, and a phone shot.
- The report lists every departure from board 3 beyond section 5, and why.

## 9. Stop and report instead of pressing on if

- the ids the form shows and the ids the sheet ends up with can differ in any case;
- the quick attack seems to need a field the Attack form does not have;
- anything seems to need a word list or a pattern to decide what a GM meant.

The owner commits. Do not commit, and do not run a smoke while editing `src/`.
