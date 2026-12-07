# Work order: the Save form (a new saving-throw row)

**For:** Opus, building. **From:** Fable, 6 December 2026. **Owner:** Kenji.
**Mockup:** board 4 ("Save form") of `https://claude.ai/artifact/KKqNhPDkQuyXYCBjXBwH36`. Read its markup before
building; section 3 lists every place this order differs from it and why. Where the two differ and this order does not
say so, the board wins.
**Before this:** `scripts/smoke-evidence/HANDOFF-attack-form-report-2026-12-06.md` (row forms in place, the Attack
form) and `scripts/smoke-evidence/HANDOFF-quick-attack-report-2026-12-06.md` (sections 6 to 9: direct editing, the
Multiattack ruling, two leftovers to clear).

## 1. What the GM gets

A **"+ Add save"** button beside "+ Add attack". It opens a form in place, the same panel the Attack form opens in. The
GM fills in a name, how often it can be used, who it targets, the saving throw and its DC, and what a failed save does.
The sentence is written for them in the edition's own wording and shown at the top of the panel as they go. Done puts
the row on the sheet with fields, so the balance check reads its DC and damage from the fields.

**The form is for a NEW row only** (the owner, 6 December: "The new action or attack produces the form but only then").
After Done the row is a row like the others: a name box and a text box, no Edit button, no Re-roll (a form made it),
and typing in its text drops its fields. Nothing here adds a way to open the form on an existing row.

## 2. What was measured first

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

## 3. The form, checked against board 4 line by line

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

## 4. The fields and the sentence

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

## 5. Damage per round: a save the monster can use every round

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

## 6. In the editor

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

## 7. Tests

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

## 8. Stop and report instead of building on

- Any row that reads today stops reading, or writes back a different sentence (test 3).
- Either forty's replay moves.
- A fix seems to need a word list or a pattern that decides what the GM meant.
- The 2014 wording for a new ending has no sentence in SRD 2014 to follow: say which, and leave that ending out of the
  2014 form rather than invent its wording.

## 9. Report

`scripts/smoke-evidence/HANDOFF-save-form-report-2026-12-06.md`, with pictures in
`scripts/smoke-evidence/save-form-2026-12-06/`: board 4 beside the built form at desktop width, the form at phone
width, and one filled sheet in each edition. Say what a GM gets, every departure from this order, the before and after
counts from the measuring script, the test numbers, and what each mutation turned red.
