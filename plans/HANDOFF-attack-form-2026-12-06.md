# Work order: row forms open in place, and the Attack form (Fable to Opus, 6 December)

Read first: `parchment.md` and `src/parchment/CLAUDE.md`; `plans/PROPOSAL-action-forms-2026-12-03.md` (sections 3, 4
and 8); and three boards on the canvas (`https://claude.ai/artifact/KKqNhPDkQuyXYCBjXBwH36`, read with the Artifact
tool):

- **board 9**, "A row form open in place, not in a dialog" (`project/RowInPlace.dc.html`): how every row form opens;
- **board 2**, "Attack form" (`project/Attack.dc.html`): the Attack form's fields;
- **board 8**, "The sheet editor, tightened" (`project/EditorTight.dc.html`): the look everything here takes.

This order was checked against boards 9 and 2 line by line. Where they disagree with it, the boards win, **except for
the departures in section 7.**

## 0. What the owner has ruled

- 6 December: "now that we have more room in our form might dropdown be preferred over modal?" Fable drew board 9
  (the form opens under its row); the owner: "good". **This reverses the 4 December ruling that forms open in a
  dialog.** The reason for the dialog was the two-column card, which is gone.
- 4 December, still standing: the fields are the truth and the sentence is written from them; a sentence a form wrote
  is not hand-edited, but any row can be made freehand; follow print's wording; no Re-roll on a row a form wrote; a
  rule about what the GM meant is never a word list.

## 1. What a GM gets

- **Every row form opens in place**: the row becomes a bordered panel under its own sentence, with the other rows
  still in view and the balance bar still pinned above. No dialog.
- **An Attack form.** An attack row shows its sentence with Edit, as the Multiattack does. Edit opens fields for its
  name, melee or ranged, the ability it is built on, an extra bonus, reach or range, its damage lines, and anything
  else it does. The sentence is written from them in the edition's own wording.
- **"+ Add attack"** under Actions.

## 2. What is true today (measured 6 December)

`node --import ./scripts/alias-loader.mjs scripts/measure-attack-rows.mjs "$PWD"`

| | SRD 2024 | SRD 2014 | Both forties |
|---|---|---|---|
| Rows that open like an attack | 422 | 518 | 120 |
| Read into attack fields today | 376 (89%) | 450 (87%) | 113 (94%) |
| Melee / ranged / either | 83 / 12 / 5% | 90 / 9 / 2% | 72 / 20 / 8% |
| Text after the damage | 29% | 17% | 28% |
| Two damage lines | 31% | 13% | 24% |
| No ability explains the bonus | 6% | 9% | 3% |
| A bonus beyond ability and proficiency | 6% (+1 to +7) | 8% (−2 to +8) | 6% (−3 to +5) |

- **Not read** (the row stays as it is today): damage sitting in the text after the first damage (20 / 38 / 5), an
  alternative damage, "or N if used with two hands" (10 / 19 / 1), reach or range that does not fit melee or ranged
  (5 / 0 / 0), and rows the reader takes for something else (11 / 11 / 1).
- **The text after the damage begins ". " or ", "** in all but one of 215 rows: a new sentence, or a continuation.
- **Dice**: d4, d6, d8, d10, d12. 18 / 15 / 0 damage lines have no dice (a flat "1 Piercing damage"); 13 / 25 / 1 have
  dice with a typed flat number that is not the ability's.
- **The reader, the writer and the field shape exist** (stage 0, `format-2024/row-fields.mjs`): `kind: 'attack'` with
  `form`, `ability`, `bonus`, `reach`, `range`, `damage[{ n, die, type, flat }]`, `also`, and on a 2014 sheet `weapon`
  and `target`. The balance check already reads these fields. **This order adds no field.**
- **The Multiattack form** is built, in a dialog (`MultiattackDialog.vue` around `MultiattackForm.vue`). The dialog
  is about 510 px wide inside; the editor's column is about 700.
- **The balance bar is pinned while editing** (`.sheet-bar--editing { position: sticky }`).
- An attack row in the editor today is a name box, a text box, a "Built on" select that follows the ability score
  (`_link`, `relinkText`), its findings and its tags.

## 3. Part A: a row form opens in place (board 9)

Build this first, by moving the Multiattack out of its dialog. The Attack form then uses the same shell.

- **The panel.** Pressing Edit on a row turns it into a bordered panel:
  - a head holding the row's sentence, **updating as the form changes**. This replaces the dialog's "As it will print"
    box. When the form cannot be written yet, the head says why, where the sentence would be;
  - the Form / Write it by hand switch, as built;
  - the form, or the by-hand text box;
  - the balance line ("Damage per round 43 → 113 …"), as built;
  - a foot: Remove on the left; Cancel and **Done** on the right.
- **Done** applies the form to the editor's copy of the sheet and closes the panel. It does not save the sheet.
  **Cancel** closes it and changes nothing. Escape is Cancel.
- **One form at a time, and the rest of the editor waits.** While a panel is open, everything else in the editor
  (other rows, the fields above, the add buttons) cannot be pressed or typed in (the `inert` attribute, with a
  slightly dimmed look), but stays readable. The balance bar and the Balance check panel stay live.
- **The bar's Save changes with a panel open**: if the form can be written, it is applied and the sheet saved; if it
  cannot, nothing is saved and focus goes to the panel, which already says what is missing. The page's
  "leave this sheet?" question treats an open panel with changes as an unsaved change, and its Save choice does the
  same as the bar's.
- **Focus**: into the panel when it opens; back to the row's Edit when it closes.
- **A new row** ("+ Add multiattack", "+ Add attack") opens the panel where the row will go. Cancel leaves no row.
- **Width and phone**: the panel is the editor's column wide. On a phone it is the same panel, stacked.
- Delete `MultiattackDialog.vue`. The editor no longer uses `ParModal`. Keep the test ids the Multiattack tests use
  (`ma-form`, `ma-save` on Done, `ma-cancel`, `ma-side`, `ma-hand-*`, `ma-balance`, `ma-preview` on the head's
  sentence).

## 4. Part B: an attack row on the sheet

- **Which rows are attack rows**: the reader's answer, nothing else. A row whose fields are `kind: 'attack'`, a row the
  reader reads as an attack, or a row the attack reader recognised and could not fit (its `unread` reason comes from
  the attack reader). A row the reader takes for nothing stays an ordinary row with its text box.
- **How it shows**: its sentence as it prints, then Edit and ✕, like the Multiattack. Its tags and findings stay under
  it. No name box and no text box on the sheet.
  - A row a form wrote: Edit and ✕ only (no Re-roll: the 4 December ruling).
  - A row read from text, or not readable: Edit, Re-roll and ✕, as board 1 draws them. A re-roll replaces the row with
    a new sentence, which is read again.
- **Edit** opens the panel on the form when the row has fields or is read, and on the by-hand side when it is not.
- **The "Built on" select on the sheet goes** for attack rows; the ability is a field of the form. Rows that are not
  attack rows keep today's behaviour.
- **A score or CR change** rewrites the sentence of every attack row with fields (the writer works the numbers out
  from the fields; `refreshSentences`). A row read from text and not yet saved through the form keeps following its
  score the way it does today.
- **A rename** in the form renames the attack in the Multiattack's sentence (built). **Deleting** an attack the
  Multiattack uses still asks first (built).
- Reading a row gives the sheet no ids and no fields; only Done does (as for the Multiattack).
- **"+ Add attack"** sits beside "+ Add to Actions" (and under Bonus Actions on a 2024 sheet), in the same dashed
  style. It opens an empty Attack form.

## 5. Part C: the Attack form (board 2)

One column inside the panel; short fields that read as one phrase share a line, as on board 2.

| Field | Stores | Notes |
|---|---|---|
| Name | the row's `name` | Required. Must not be the name of another row on the sheet. |
| Kind: Melee, Ranged, Either | `form` | |
| Built on | `ability` | The six abilities, each with its modifier ("Strength (+3)"), and None. None means the bonus carries the whole number. |
| Extra bonus | `bonus` | A whole number, may be negative. Shown as read: it is not clamped to 0–3. |
| Reach | `reach` | Melee and Either. Feet, in fives. |
| Range | `range` | Ranged and Either. Two boxes: normal, and long (optional). |
| *Attack bonus +6, worked out* | — | A note, from the fields (`numbersOf`). |
| Damage lines | `damage[]` | Each: number of dice, die (d4 to d12, and "no dice"), a flat number, a type from the 13 damage types. The first line's flat number follows the ability unless the GM types one. Up to three lines; "+ Add damage"; a line can be removed; none at all is allowed (a net). |
| Anything else | `also` | See below. |
| 2014 only: weapon or spell; the target | `weapon`, `target` | "one target" by default. |

- **Anything else** is the text after the damage. The box shows it without a leading ". ". What is typed is written
  as a new sentence after the damage; text that begins with a comma is kept as typed and continues the damage
  sentence (", and the target has the Grappled condition (escape DC 14)"). This is formatting, not reading: nothing
  in the text is interpreted.
- **A new attack** starts as: melee, built on the better of Strength and Dexterity, reach 5 ft., one damage line of
  1d6 with **no type chosen**. Done waits for a name and a type; the head says which is missing.
- **Every attack the reader reads must survive the form untouched**: opening it and pressing Done stores the fields
  the reader found, and the writer's sentence for them.
- **By hand**: the same switch as the Multiattack. Saving by hand stores the text and removes the fields; the row keeps
  its id.
- The other edition: a row with fields is written by the writer, never converted by the model (built in stage 0).

## 6. Tests

No test reads wording we wrote. Each new test is proven by removing its subject.

**Unit**
1. For every attack row the reader reads on SRD 2024, SRD 2014 and both forties (pin the three counts: 376, 450,
   113): fields → the form's state → fields gives the same fields.
2. "Anything else": text typed plain is written as a new sentence; text beginning with a comma continues the
   sentence; empty writes the full stop; every read row's text after the damage comes back exactly.
3. A new attack cannot be applied without a name and a damage type, or with another row's name.
4. Applying a form gives the row fields and an id and writes the sheet's sentence; saving by hand removes the fields
   and keeps the id; Cancel changes nothing.
5. A score change rewrites the sentence of an attack with fields: its bonus and its first damage line move, its
   typed numbers do not.

**End to end** (mocked; a pinned 2024 sheet and a pinned 2014 sheet; laptop and phone width for the panel)
6. The Multiattack opens in place: no dialog element exists; the rows after it are still on screen, cannot be
   pressed while it is open, and can again after Done.
7. Edit an attack: change its dice, press Done, save, reload: the stored row has fields and the sentence the head
   showed, and the balance check's damage moved.
8. The bar's Save changes with a valid form open applies it and saves; with a form that cannot be written, nothing is
   stored and focus is in the panel.
9. "+ Add attack": fill it, Done, save: one new row with fields; Cancel on a new one leaves no row.
10. An attack the reader cannot read opens by hand; an ordinary row still has its text box.
11. Leaving the sheet with a changed form open asks first.
12. The existing Multiattack, sheet editor and chips tests stay green (ids kept; the tests that named the dialog are
    rewritten and listed in the report).

## 7. Departures from the boards

| Board | Build |
|---|---|
| Board 2: tick boxes "The target is Grappled (escape DC 14)" and "Save or…" | Not in this order. "Anything else" carries them as text, as the reader already does. |
| Board 2: one reach box that also sets range | Reach, and two range boxes (normal and long), as print has them. |
| Board 2: Extra bonus limited to 0–3 | Any whole number: sheets carry −3 to +8. |
| Board 2: "Built on" lists Strength and Dexterity | All six, and None. |
| Board 2: "As it will print" box, "Make this row freehand" link, a dialog with a close button | The panel's head sentence, the Form / Write it by hand switch, and no dialog (board 9). |
| Board 2: "Save attack" | "Done", as board 9. |
| Board 9: Re-roll all on the Actions heading stays pressable | Inert with the rest while a panel is open. |

## 8. Not in this order

- The quick attack inside the Multiattack form (its own short order next).
- The Save form, the spell list form, declared damage on a freehand row.
- Structured "Grappled" and "save or…" riders; an alternative damage; a fourth damage line.
- Reactions and legendary actions as attacks (the proposal's section 4b).
- Any change to the reader, the writer, the field shape, generation or the balance check's arithmetic.

## 9. How it is judged

- Unit, `npm run build`, `npm run test:e2e:mocked`: green, with counts. Both forties replay exactly (GM 39 of 39,
  canary 38 of 38): this must not change a generated sheet.
- A picture of board 9 beside the built Multiattack panel, and board 2's fields beside the built Attack form, at the
  editor's width; a phone shot of each.
- The report lists every place the build departs from the boards beyond section 7, and why.
- Update `src/tools/statblock-generator/CLAUDE.md`: forms open in place.

## 10. Stop and report instead of pressing on if

- a read attack row does not survive the form untouched (test 1), for any row;
- the form seems to need a new field, or a change to the reader or the writer;
- `inert` does not hold the rest of the editor still in a browser we support;
- anything seems to need a word list or a pattern to decide what a GM meant.

The owner commits. Do not commit, and do not run a smoke while editing `src/`.
