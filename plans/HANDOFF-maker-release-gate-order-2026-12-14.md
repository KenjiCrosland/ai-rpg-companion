# Order: the maker's release gate (end-to-end journeys)

**For:** Opus, building. **From:** Fable, 14 December 2026. **Kenji asked:** "we need full end to end flows for all
three paths plus a reasonable number of crud operations for saves, actions, spellcasting etc. maybe not for a regular
testing suite but at least for a release gate." **Not committed; commit on Kenji's word.**

Three parts. Part 1 points at the bug order, which is built first. Part 2 is the gate. Part 3 is a gap for Kenji to
rule on; **do not build Part 3.**

Today's counts, from `npx playwright test --list`: 253 tests in 65 files; 251 without the two real-endpoint smoke
tests; 28 of them on the maker (`tests/lifecycle/maker-*.spec.js`, 5 files).

---

## 1. The known bugs come first (their own order)

Kenji, 14 Dec: "lets fix all the bugs we know about first." They are in
`plans/HANDOFF-maker-known-bugs-order-2026-12-14.md` (the stale CR line; skills and Passive Perception that do not
follow a score or a CR). Build that order first. The gate then checks both: G1 and G5 read the listed CR after a CR
change, and G1's step 5 reads the skills and Passive Perception after the score and CR changes.

---

## 2. The release gate

### 2.1 Kept apart from the regular suites

- The gate lives in `tests/gate/`. Every gate test carries the tag `@gate` (Playwright 1.61 is installed; use its
  `tag` option).
- `npm run test:e2e:gate` runs only the gate. `npm run test:e2e` and `npm run test:e2e:mocked` do not run it.
- Proof, from `--list`: `test:e2e:mocked` lists 251 plus whatever the bug order adds and no gate test; `test:e2e` lists two
  more (the smoke tests); `test:e2e:gate` lists the gate and nothing else.
- `tests/README.md`: one line under "Running", and under "When to run": the gate runs before a release of the maker,
  and after any change to the sheet editor, the paste reader or the library.
- The gate makes no AI call and needs no key. Each test ends with the same guard the maker specs use (no request to
  `/api/ai/`, the daily count unchanged).

### 2.2 How a journey is written

A journey is one long test that a GM could follow by hand, split with `test.step` so a failure names the step. The
existing maker specs each prove one behaviour in isolation; the gate proves the behaviours survive each other. Do
not copy the existing 28 tests into it.

- **Create, read, update, delete, in that order, with a save and a reload between update and delete.** After each
  step, read two things: the stored sheet (`localStorage['monsters']`) and the sheet as shown (the row's number, the
  to-hit, the DC, the damage), never a sentence we wrote.
- Every journey ends on the view-mode sheet with the balance check open, and reads its state from test ids and
  `data-state`, not from its words.
- Numbers asserted are rules numbers the test computes itself (to-hit = ability modifier + PB; DC = 8 + PB +
  modifier; XP and PB from the CR), not numbers copied from a first run.
- No text captured from a site or a PDF. A pasted block is built from our own SRD data with
  `statblock-converter/paste-layouts.mjs`, or invented in the spec.
- Desktop is 1440 wide. One journey runs at 400 wide (2.4).

### 2.3 The journeys

Six starts, one journey each. The row kinds are spread so that every kind is created, changed and removed at least
once in each edition, without every journey repeating all of them.

| # | Start | Rules | What the GM builds and changes |
|---|---|---|---|
| G1 | Blank sheet | 2024 | A whole monster from nothing. |
| G2 | Blank sheet | 2014 | The same monster in 2014 rules, with a Saving throws line. |
| G3 | Paste | 2024 | An SRD caster in the 5e.tools layout; then edited. |
| G4 | Paste | 2014 | A messy block with wrong numbers and text after the block; fixed with the buttons. |
| G5 | Template | 2024 | A brute at one CR, moved to another, its blanks filled. |
| G6 | Template | 2024 | A caster template: the spell block and the legendary actions. |

**G1, blank 2024 (the longest; this is the "build one by hand" promise).**
1. Start blank, 2024. Name it; set size, type, AC, HP, speed, all six scores, CR 3. *The library row reads CR 3.*
2. Create: a trait; two attacks through the attack form (one melee, one ranged, different abilities); a save action
   through the save form with a recharge; a Multiattack through its form naming both attacks; a bonus action; a
   reaction; skills, senses and languages; a resistance and an immunity through the chips.
3. Save. Read: every row stored once, in its section; the attack's to-hit and the save's DC are the rules numbers.
4. Reload. Read again: the same.
5. Update: raise STR by 4 (the to-hit and damage follow); raise WIS by 4 (Perception and Passive Perception follow);
   move CR 3 to CR 7 (PB, the to-hit, the DC, the skills, Passive Perception and the listed CR follow); rename an attack (the Multiattack still names it); change the save action's damage; change the
   recharge.
6. Delete: one attack (what the Multiattack does about it is read, not assumed: pin what the editor does today);
   the reaction; the resistance chip; then the Multiattack.
7. Save, reload, read. Export in all three formats and read the CR, the name and one attack in each.
8. Rename the sheet, move it to a new folder, then delete it. The library is empty and the folder is handled the way
   the library handles an emptied folder today.

**G2, blank 2014.** Steps 1 to 7 of G1 in the 2014 shape, shorter: one trait, one attack, one save action, a
Multiattack, a legendary action. Plus **saving throws**: add the Saving throws line with two saves; change one;
remove one; remove the line. After each, the stored line and the balance check's saves reading agree. Then set one
save to a wrong number and use its fix button (both buttons, on two saves).

**G3, paste 2024.** Paste an SRD spellcaster (5e.tools 2024 layout, built by `fiveEtools2024`). Read the paste
result (nothing unplaced, nothing unread). Open it. The Spellcasting row is there with its groups. Update: add a
spell to At will, add a 1/Day group with one spell, remove a spell, remove a group's last spell (the group goes).
Type a spell the SRD does not have. Save, reload, read the stored groups. Then delete the Spellcasting row and add a
spell block again from the form. Change the casting ability score and read the spell save DC and spell attack.

**G4, paste 2014, messy.** An invented block in the D&D Beyond homebrew shape Kenji pasted on 14 Dec (initiative on
the AC line, a bracketed type, a Mythic Actions heading, a trailing note), with a wrong saving throw, a wrong
proficiency bonus and a wrong XP. Read: the unplaced and unread text is named on the paste result. Open it; the
balance check flags the three numbers. Fix each with its button, one from the editor and two from the details in
view mode. Save, reload: no arithmetic finding left, and the stored numbers are the rules numbers. Edit a legendary
action, delete another, add one from an attack (`add-use-attack`).

**G5, template brute.** Search the catalog, open a brute at CR 5. Fill its blanks (the name, the signature attack,
the "every" blanks). Save. Move CR 5 to CR 12 and back to CR 5: the numbers return to what they were (the editor
already promises a CR change and back is not a change). Move to CR 8 and save: *the library lists 8*; the encounter
tool (reached with `switchTool`; the maker itself links to no other tool) offers the sheet at CR 8 with CR 8's XP. Open a second sheet from the same card:
it takes the next free name. Delete the first: a third takes the freed name.

**G6, template caster with legendary actions.** Open a spellcaster card and choose its spells from the row's own
chooser. If no caster card carries legendary actions at any CR, do the legendary steps on a card that does (the
catalog counts them, `template-catalog.mjs:43`), in the same journey or a second one; say which in the report. Add a legendary action from the save form, edit its cost and text, remove
another. Add, change and remove a bonus action and a reaction. Save, reload, read.

### 2.4 Across the starts

- **G7, phone, 400 wide.** G1's steps 1 to 4 and one delete, through the phone bar. Nothing scrolls sideways at any
  step; every control used has an accessible name.
- **G8, two sheets and an unsaved edit.** Two sheets in the library. Edit the first without saving; pick the second.
  The guard asks; whichever answer, the second sheet is never overwritten (the bug of 3 Dec). Then cancel an edit
  with changes: the stored sheet is unchanged.
- **G9, the shared library.** Seed one sheet in the generator's stored shape (a recorded 2024 sheet from
  `reskin/__tests__/fixtures/recordings/`, or the shape the existing statblock specs seed). It opens in the maker, takes an edit to an attack and a CR change, and
  saves. On the generator page the same sheet shows the edit and lists the new CR. No AI call on either page.
- **G10, backup and restore.** With G1's finished monster and one 2014 sheet in two folders: back up from Data
  options, delete everything, restore. The library is the same, sheet for sheet. (`tests/data-options/` already
  covers the modal; this covers maker-made sheets going through it.)

Ten tests. If a journey passes 90 seconds, split it at the reload rather than cut steps.

### 2.5 What comes back

A report in `scripts/smoke-evidence/` with: the three `--list` counts; the gate's own run line; the regular suite's
run line; jest's; both replays. And, more useful than the counts, **what the gate found**. A long journey through a
tool that has only had short tests usually finds something. List each thing found as fixed in this order, or left
for Kenji with the step that shows it. Do not make a journey pass by loosening the step.

Mutation proof for the gate itself, three is enough: break the attack form's to-hit, the spell block's group
removal, and the 2014 Saving throws line, one at a time; each must turn at least one gate journey red. Say which.

---

## 3. A 2024 sheet cannot be given a saving throw proficiency (Kenji to rule; do not build)

Found while listing what "CRUD for saves" can mean. On a 2024 sheet the editor shows each save as a number under its
score ("save +0") and offers no control for it. The only way to change a save is a fix button, and that appears only
when the save is already wrong. Measured 14 Dec on a blank sheet: the 2024 editor has no control for a saving throw;
the 2014 editor has "Saving throws" as a line to add.

So a GM building a 2024 monster by hand cannot make it proficient in a save. In print (`srd52-monsters.json`, a save
above its score's modifier): 120 of 329 monsters have at least one, and 76 of 113 at CR 5 and up.

The editor already holds a GM's choice for a save (`st.fixes.saves[ability]`, "the modifier" or "the modifier plus
the proficiency bonus", and the save then follows the score and the CR). A control per score that sets it is the
small build. It is a control no board shows, so it goes on a board first.

**Until Kenji rules, the gate tests 2024 saves through what exists** (G4's fix buttons, and G1 reading that each
save follows its score and the CR), and G2 carries the saving-throw create, change and delete.
