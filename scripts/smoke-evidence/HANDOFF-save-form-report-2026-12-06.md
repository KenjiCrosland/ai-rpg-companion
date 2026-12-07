# Report: the Save form (Opus, 6 December)

Work order: `plans/HANDOFF-save-form-2026-12-06.md`. **Built. No stop rule tripped.**
Pictures: `scripts/smoke-evidence/save-form-2026-12-06/` (`board4-beside-built.png`: board 4 beside the built form,
filled as the board is; `phone-save-form.png`; `sheet-2024-pit-fiend.png` and `sheet-2014-iress.png`: the same save on
each edition's card after Done and Save changes).

## 1. What a GM gets

- **"+ Add save"** beside "+ Add attack" (Actions and Bonus Actions on 2024, Actions on 2014). It opens the Save form in
  place, at the end of the section, in the same panel as the Attack form: the sentence at the top as it will print,
  the Form / Write it by hand switch, two balance lines, Cancel and Done. Escape is Cancel; focus goes back to the button.
- **The form:** Name and How often (At will, Recharge 4-6, 5-6, 6, 1/Day, 2/Day, 3/Day); Who (one target, or an area:
  Cone, Line, Emanation, Sphere or Each creature within, with its size, a Line's width, a Sphere's "centered within",
  a target's range); the saving throw and what its DC is built on ("DC 21, worked out: 8 + 6 + 7", or a number typed);
  on a failed save, damage lines (dice, die, type, "21 on average", ✕, "+ Add damage") and Half on a success; a
  condition and how it ends; Anything else.
- **How a condition ends follows the rules:** Prone asks nothing ("has the Prone condition."), Grappled asks an escape DC
  (starting at the save's DC), every other condition offers five endings: the end or start of its next turn, the end or
  start of the monster's next turn, or "it repeats the save and succeeds".
- **Two balance lines:** damage per round before → after, and this save's own DC against the typical save DC for the
  CR ("Save DC 21 · typical 21 · on typical"), both worded by the check's own words.
- **After Done** the row is a row like the others: name box, text box, ✕, no Re-roll; typing in its text drops its
  fields. The sheet's Save applies a form that can be written and stops (focus kept) on one that cannot. A half-filled
  form counts as an unsaved change.

## 2. The fields: what changed, and what it did to rows already read

In `row-fields.mjs`, beside stage 0's two endings: **`start-of-its-next-turn`, `end-of-your-next-turn`, `save-ends`,
`none`, and `escape`** (Grappled, with `condition.escape`). Free text after a condition is now written after the
condition's sentence in both editions (it was dropped). Both readers read back everything the writers write; the 2014
reader now also reads its own longer form ("…must make a DC 14 Dexterity saving throw. On a failed save, …") and a
sphere's "centered on a point … within N feet".

**Every row the reader read before still reads and writes back the identical sentence:** 151 of 151 (113 SRD 2024, 34
forties 2024, 4 forties 2014). The only field change is the one the order allows: on 15 rows a condition that sat in
free text is now in the condition field (the Cloaker's Moan, the Doppelganger's Unsettling Visage, the Dretch's Fetid
Cloud, the Dust Mephit's Blinding Breath, both Mummies' Dreadful Glare, …). The 151 sentences are pinned in
`format-2024/__tests__/fixtures/save-rows-before-2026-12-06.json`.

`scripts/measure-save-rows.mjs`, before → after:

| | Read into fields | A condition in a field |
|---|---|---|
| SRD 2024 (163 save rows) | 113 → 113 | **7 → 15** |
| Forties, 2024 sheets (46) | 34 → 34 | **9 → 16** |

## 3. Damage per round

A save **with fields**, in Actions, with damage and no limit, is now a round the creature can take in each of the three
rounds. The pinned Pit Fiend (43 as saved) with a 30d6 cone: **210** with no limit, **99** with Recharge 5-6, **154**
with 2/Day, as the order requires. A weaker unlimited save leaves 43. A row without fields is read as before. **Both
forties replay exactly: GM 39 of 39, canary 38 of 38** (the usual skips: 1 and 2).

The same gap for rows read from text is not touched (the order's section 5): 30 rows on 29 SRD sheets and 15 rows on
14 generated sheets.

## 4. Departures from the order

- **The 2014 form offers neither Grappled nor "it repeats the save and succeeds"** (the order's section 8). 2014 print
  has no save that grapples (its grapples are attack hits, 27 of them), and all 12 of its "repeat the saving throw"
  rows carry "for 1 minute", which no field holds. The 2014 writer and reader still handle both, in print's own
  sentences ("is grappled (escape DC 13)", "The target can repeat the saving throw at the end of each of its turns,
  ending the effect on itself on a success."), so a 2024 save converted to 2014 keeps them.
- **The 2014 form has no Emanation.** 2014 writes an Emanation as "each creature within 60 feet of …", the same sentence
  as "Each creature within", which it keeps.
- **Exhaustion is not offered** in either edition: print gives it in levels, never as "has the Exhaustion condition".
- **The gate is written with a hyphen,** "(Recharge 5-6)", as SRD 2024 writes it (board 4 drew an en dash). This also
  keeps the price right: the damage read's table is keyed on the hyphen.
- **`escape` is a seventh value of `condition.ends`** (the order listed four new ones plus `condition.escape`), so a
  Grappled condition says how it ends like every other.
- **"Anything else" on 2014 is the sentence after the save** (`also`), where 2014 print puts such sentences; on 2024 it
  is the failure's free text (`failureAlso`), as ordered.
- **A DC two abilities give reads back as a number.** Unchanged reader behaviour (stage 0): the Pit Fiend's Constitution
  and Charisma are both 24, so a save written on Constitution, then typed by hand and switched back to the form, comes
  back as "a number I type". Only on that path.
- **The leftovers:** `nameWithStop` and `md` are gone from `SheetEditor.vue` (both unused), and `AttackPanel.vue` is for a
  new attack only (no `index`, `text`, `startHand`, `canRemove`, `selfRow`).

## 5. Found, not fixed

A name written with an en dash, "(Recharge 4–6)", prices as one use where print's "(Recharge 4-6)" prices as two (the
damage read's table is keyed on the hyphen). One recorded sheet has an en-dash gate. Outside this order; the form
always writes the hyphen.

## 6. Numbers

- Unit: **7,015 passed**, 26 skipped, 343 suites (78 new in `format-2024/__tests__/save-form.spec.js`).
- `npm run build`: clean (the editor chunk 94.4 kB, 28.6 kB gzipped).
- `npm run test:e2e:mocked`: **182 passed** (11 new in `tests/lifecycle/statblock-save-form.spec.js`).
- Replays: GM 39 of 39, canary 38 of 38, exact.

## 7. Tests, and what removing each subject turned red

Unit (`save-form.spec.js`): 1, every ending written and read back to the same fields, both editions, with and without
damage and free text (56 cases); 2, the Cloaker, Dust Mephit and Doppelganger pins and the Bugbear Stalker's Grappled
clause; 3, the 151 rows; 4, Done adds one row at the end and the preview is what Done makes, the form state comes back
from its fields, the DC's default ability; 5, a save that cannot be written; 6, damage per round.

| Removed | Went red |
|---|---|
| an unlimited save offered every round | unit 6 (210) |
| "rows with fields only" on that | unit 6 (the text row) |
| the "repeats the save" ending read | unit 1 (4 cases) |
| "the monster's next turn" read | unit 2 (Cloaker, Dust Mephit) |
| free text after a condition written | unit 1 (15 cases) |
| the 2014 longer form read | unit 1 (14 cases) |
| the reader's "one creature" form | unit 3 |
| a new row going last | unit 4 (both editions) |
| the checks on an incomplete save | unit 5 (5 cases) |
| the DC default reading the sheet's saves | unit 4 |
| "+ Add save" opening the form | e2e 7 (both editions) |
| the DC line using the form's own DC | e2e 7b |
| the sheet's Save stopping on a bad form | e2e 8 |
| focus going back to "+ Add save" | e2e 9 |
| typing dropping a form-made row's fields | e2e 10 |
| a score change rewriting form-made rows | e2e 11 |
| a half-filled save counting as a change | e2e 12 |
| the type box fitting a phone | e2e 13 |
| the range box's label | e2e 14 (both editions) |

(A first pass of the end-to-end mutations reported red because its filters matched no test; each filter was then run
unmutated, matched and passed, before the mutations were run again. The table is the second pass.)
