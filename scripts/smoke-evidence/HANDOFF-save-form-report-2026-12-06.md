# Report: the Save form (Opus, 6 December)

Work order: `plans/HANDOFF-save-form-2026-12-06.md`, retired 7 December after Fable's read (in git history; its sections are kept in section 9 below). **Built. No stop rule tripped.**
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

## 8. Fable's read (7 December)

Read the diff and the pictures; ran the new unit file with stage 0's (120 passed) and the Save and Attack form browser
tests (21 passed); probed shapes the tests do not cover (a line, a sphere with two damage lines, a typed DC, one
target) on both pinned sheets: sentences and prices are right in both editions. Committed as `f86c6573`.

**Two gaps for the owner to rule on, neither a fault of the build:**
- **A save in Bonus Actions with no limit is not counted** (the order said Actions): a 40d6 bonus-action cone on the Pit
  Fiend leaves damage per round at 43. A bonus action is taken as well as the action, so it would add to every round
  rather than stand in for one; that is a different rule from the one built.
- **Typing in a form-made save's text drops its fields, and an unlimited save read from text is not counted**: the
  Pit Fiend's 210 falls back to 43 the moment the sentence is hand-edited. The same reading gap as the 30 SRD rows and
  15 generated rows of section 3.

## 9. The order, as written (retired; the code cites these sections by number)

### The order's section 2: What was measured first

`node --import ./scripts/alias-loader.mjs scripts/measure-save-rows.mjs "$PWD"` (new, in the repo). On SRD 2024's
163 save rows:

| | |
|---|---|
| Where | Actions 124, Legendary Actions 21, Bonus Actions 15, Traits 3 |
| How often (the gate in the name) | none 86, Recharge 5–6 57, Recharge 6 11, Recharge 4–6 3, 1/Day 3, 2/Day 1 |
| Who (of the 113 read) | Cone 42, one creature 33, Line 24, Sphere 7, Emanation 6, Cylinder 1, Cube 0 |
| Damage (of the 113 read) | one line 83, none 28, two 2; half on a success 54 |
| DC | fits exactly one ability 63, a plain number 50 |

How print ends a condition a save imposes (all 163 rows, counted by the words after "has the X condition"):

| Print's words | Rows |
|---|---|
| nothing (almost all Prone) | 15 |
| "until the start of the [monster]'s next turn" | 8 |
| "(escape DC N)" on Grappled | 10 |
| "until the end of the [monster]'s next turn" | 6 |
| "and repeats the save at the end of each of its turns, ending the effect on itself on a success" | 7 |
| "until the end of its next turn" | 3 (12 on our generated sheets) |
| "until the start of its next turn" | 3 |

**The fields hold only two of these today** (`CONDITION_ENDS` in `row-fields.mjs`: the end of its next turn, the start
of the monster's next turn), which is why only 7 of 113 read rows carry a condition in a field. Section 4 adds the rest.

**Three faults found by probing, each fixed in this order:**
1. **A save with no Recharge and no per-day limit is not counted in damage per round at all.** On the pinned Pit Fiend
   (43 as saved), a 30d6 cone, half on a success: no limit → still **43**; Recharge 5–6 → **99**; 2/Day → **154**. A GM
   who adds a breath usable every round sees the balance line not move. Section 5.
2. **The 2024 sentence cannot say a condition and free text together**: with a condition set, `failureAlso` is
   dropped without a word (`writeSave2024`). Board 4 has both a Condition and "Anything else". Section 4.
3. **A Grappled target's escape DC is its own number**: it differs from the save's DC in 7 of print's 10 rows.

### The order's section 3: The form, checked against board 4 line by line

| Board 4 | This order |
|---|---|
| **Name** | The same. The row's name is this plus the gate, as print writes it: "Web Spit (Recharge 5–6)". |
| **Goes in** (a section select) | **Left out.** The section is the one whose "+ Add save" was pressed, as the Attack form does. Sections: the ones "+ Add attack" has today (`ATTACK_SECTIONS`: Actions and Bonus Actions on 2024, Actions on 2014). Legendary saves wait for the legendary board (6). |
| **How often**: At will, Recharge 4–6, 5–6, 6, 1/Day, 2/Day, 3/Day | The same seven. It is written into the name only; the name stays the one place the gate lives (`gateFromName`). No `gate` field. |
| **Who**: One target / An area | The same two. |
| **Shape**: Cone, Line, Emanation, Each creature within, Sphere, Cube, Cylinder | Cone, Line, Emanation, Sphere, Each creature within. **Cube and Cylinder left out** (print: 0 and 1 rows; no print sentence to follow for a Cube). |
| **Size** (ft., steps of 5) | The same, plus what print's sentence needs for a shape: **Line** asks a width ("60-foot-long, 5-foot-wide Line"); **Sphere** asks a radius and a range ("20-foot-radius Sphere centered on a point the dragon can see within 90 feet"); **Emanation** is written "originating from the [monster]" (all 13 in print). **One target** asks a range and is written "one creature the [monster] can see within N feet" (print's commonest form). |
| **Saving throw** (six abilities) | The same. |
| **DC built on**: an ability with its modifier, or "A number I type"; "DC 14, worked out: 8 + 3 + 3" | The same. Starts on the ability the sheet's other saves use when they agree, else the highest of the six. |
| **Damage**: dice, die, type, "Half on a success" | The same, with every damage type on the rules' list (the board shows eight). One damage line to start; ✕ removes it (28 of print's 113 have none); "+ Add damage" adds another, as the Attack form does. Dice only, no flat number. "Half on a success" shows only with damage. |
| **Condition** and **until** | Every condition on the rules' list, and "None". What ends it depends on the condition (section 4). |
| **Anything else** | The same: free text, written as its own sentence at the end of the failure. |
| **As it will print**, "Make this row freehand" | The panel's head, and its Form / Write it by hand switch (`RowPanel`), as the Attack form. |
| **Save DC 14 · typical 15 · 1 under** and **Damage per round 34 → 37** | Both lines in the panel's balance area. The DC line is this row's DC against the typical the page's check uses for Save DC, in the check's own words (`fieldLine`). `RowPanel` shows only damage per round today; give it room for the second line. |
| **Cancel / Save** | The panel's Cancel and Done. No Remove on a new row. |

The look is board 8's (the built editor's), not board 4's dialog: board 4 was drawn before forms opened in place.

### The order's section 4: The fields and the sentence

The shape is stage 0's (`row-fields.mjs`), with three additions. Nothing else about a save row's fields changes.

1. **More ways a condition ends.** `condition.ends` gains, beside the two it has:
   - `end-of-your-next-turn`: "until the end of the [monster]'s next turn" (the Cloaker's Moan, the Dust Mephit's
     Blinding Breath);
   - `start-of-its-next-turn`: "until the start of its next turn";
   - `save-ends`: "The target has the Frightened condition and repeats the save at the end of each of its turns, ending
     the effect on itself on a success." (the Doppelganger's Unsettling Visage);
   - `none`: nothing written. **Only for Prone**, which ends when the target stands (print writes no end 15 times).
2. **Grappled carries an escape DC**: `condition.escape` (a number), written "the target has the Grappled condition
   (escape DC 13)" (the Bugbear Stalker's Quick Grapple). The form's box starts at the save's own DC.
3. **Free text after a condition**: `failureAlso` is written as the last sentence of the failure, after the
   condition's sentence, in both editions.

What the form asks about an ending follows from the condition. These are rules facts, held as one small table beside
`CONDITIONS`, never read from the GM's words:

| Condition picked | The form asks |
|---|---|
| None | nothing |
| Prone | nothing (`none`) |
| Grappled | an escape DC |
| any other | one of: the end of its next turn; the start of its next turn; the end of the [monster]'s next turn; the start of the [monster]'s next turn; it repeats the save at the end of each of its turns |

**The reader reads back what the writer writes**, for every new ending, the escape DC, and free text after a
condition, in 2024 and in 2014's wording (`writeSave2014` gets the same endings in its own idiom: "…and is frightened
until the end of the cloaker's next turn"). Run `scripts/measure-save-rows.mjs` before and after and put both counts
of "a condition in a field" in the report (today: 7 on SRD 2024, 9 on the forties). It should rise; if it does not,
say so rather than explain it away.

**An empty save cannot be written**: no damage, no condition and no "Anything else". The panel says why, as the Attack
form does for a missing name (`attackProblem` is the pattern; a `save-edit.mjs` beside `attack-edit.mjs` holds the
form's rules, and a `SaveForm.vue` / `SavePanel.vue` pair sits beside the attack pair).

### The order's section 5: Damage per round: a save the monster can use every round

The owner's rule of 2 December is "each round the creature does one thing… the three most damaging rounds". A save
with no limit is one thing the creature can do every round, and today the read skips it (`novasOf` in
`reskin/damage-read.mjs` returns nothing for a row with no gate).

**Change:** a save row **with fields**, in Actions, with damage and no gate in its name, is offered as a round the
creature can take in each of the three rounds, at its damage (twice for an area, the convention already used). The best
three rounds are chosen as now. On the pinned Pit Fiend the 30d6 cone with no limit must read **210** (three rounds of
105 × 2), where it reads 43 today; with Recharge 5–6 and 2/Day it must still read 99 and 154.

**Only rows with fields.** No saved or recorded sheet has save fields, so no recorded number can move; the replays in
section 7 prove it. The same gap exists for rows read from text (30 rows on 29 SRD sheets, 15 rows on 14 generated
sheets; 23 and 13 of those are already named in their Multiattack), and fixing it there would move recorded numbers.
That is the owner's to rule on and is **not** in this order; put the counts in the report.

### The order's section 6: In the editor

- "+ Add save" (`add-save-<section>`) beside "+ Add attack". One panel at a time; the rest of the editor waits
  (`inert`); Escape is Cancel; focus returns to the button. All as the Attack form.
- The sheet's Save with the form open: applies it when it can be written, stops and keeps focus in the panel when it
  cannot. A half-filled form counts as an unsaved change when leaving the sheet.
- After Done: a row with a name box and a text box, no Re-roll, ✕. Typing in the text drops the fields
  (`typeRowText` already does this for any form-made row).
- Changing a score or the CR rewrites a form-made save's DC and sentence, as it does a form-made attack's
  (`rewriteFieldRows`).
- Test ids: `save-panel`, `save-name`, `save-often`, `save-who-one`, `save-who-area`, `save-shape`, `save-size`,
  `save-width`, `save-range`, `save-ability`, `save-dc-on`, `save-dc-value`, `save-dmg-n-<i>`, `save-dmg-die-<i>`,
  `save-dmg-type-<i>`, `save-dmg-remove-<i>`, `save-dmg-add`, `save-half`, `save-condition`, `save-ends`,
  `save-escape`, `save-also`, and the panel's own (`save-preview`, `save-save`, `save-cancel`, `save-balance`).

**Clear two leftovers while here** (the quick attack report, section 9): `nameWithStop` in `SheetEditor.vue` is unused;
`AttackPanel.vue` still carries the path for an existing row (`index`, `text`, `startHand`, `canRemove`, `selfRow`),
which nothing reaches. Write `SavePanel` for a new row only, and bring `AttackPanel` down to the same.

### The order's section 7: Tests

No test reads wording we wrote. Every new test is proven by taking its subject out and seeing it go red.

**Unit**
1. Every ending in section 4's table, with and without damage, with and without "Anything else", in both editions:
   the sentence written from the fields reads back as the same fields.
2. Print pins: the Cloaker's Moan, the Dust Mephit's Blinding Breath and the Doppelganger's Unsettling Visage (its
   "After 1 minute" sentence goes to free text) read into fields with the new endings and write back as print wrote
   them. Print's Grappled rows all name a size ("one Medium or smaller creature"), which the who-forms do not read, so
   Grappled is pinned on a row written from fields: its condition clause matches the Bugbear Stalker's ("the target has
   the Grappled condition (escape DC 13)."). Stage 0's pinned save rows still pass unchanged.
3. Every row the reader read before this order still reads and writes back the same sentence (all 113 on SRD 2024
   and the 34 on the forties, before and after). Its fields may differ in one way only: a condition that sat in free
   text is now in the condition field.
4. Applying a new save adds one row at the end of its section, with an id, save fields and the gate in its name; the
   sheet the panel previews and the sheet after Done are the same.
5. A save cannot be written with no name, a name already on the sheet, or no effect at all.
6. Damage per round on the pinned Pit Fiend with the 30d6 cone: 210 with no limit, 99 with Recharge 5–6, 154 with
   2/Day; and a no-limit save weaker than the attack round leaves the figure where it was.

**End to end** (mocked; the Pit Fiend and Captain Iress Vane)
7. Both editions: "+ Add save", fill it, Done, save the sheet, reload: the stored row has save fields, the gate in its
   name, and the sentence the panel showed.
8. The sheet's Save with a half-filled form open stores nothing and keeps focus in the panel; once it can be written,
   it is applied and saved.
9. Cancel and Escape leave no row and return focus to "+ Add save".
10. After Done the row has a text box and no Re-roll; typing in it and saving stores a row without fields.
11. With a form-made save whose DC is built on a score, raising that score in the editor raises the DC in the stored
    sentence.
12. Leaving the sheet with a half-filled form asks first.
13. At 400 wide the panel has no sideways scroll and every control is inside it.
14. Every control in the form has an accessible name.

**Replays** (the damage read changes): both forties replay exactly, GM 39 of 39 and canary 38 of 38. No `src/` edits
while one runs.

Then the usual: `npx jest src/tools/statblock-generator src/util src/components src/parchment --maxWorkers=2 --silent`,
`npm run build`, `npm run test:e2e:mocked`.

### The order's section 8: Stop and report instead of building on

- Any row that reads today stops reading, or writes back a different sentence (test 3).
- Either forty's replay moves.
- A fix seems to need a word list or a pattern that decides what the GM meant.
- The 2014 wording for a new ending has no sentence in SRD 2014 to follow: say which, and leave that ending out of the
  2014 form rather than invent its wording.

