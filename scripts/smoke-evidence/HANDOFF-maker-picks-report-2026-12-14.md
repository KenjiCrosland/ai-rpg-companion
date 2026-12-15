# Report: pick it, don't type it (saving throws, skills, senses, speed)

**For:** Fable, auditing; then Kenji. **From:** Opus, 14 December 2026. **Ruling:** Kenji, "as drawn" (the board
"Sheet editor: pick saving throws, skills, senses and speeds" on the mockups canvas,
https://claude.ai/artifact/A6PaUt7hreHA99XdUR6t3g). No written order; built from the board and its five answers:
the save button under each score; "expertise" and "hover" as switches on the chip; a typed-over number allowed and
marked; print's ranges for senses and 10 ft. steps for speed; speed on its own line. Not committed.

## What was built

| Piece | File |
|---|---|
| Reading and writing the three lines (pure) | `format-2024/pick-lines.mjs` (new) |
| Chips with a pick list (generic, the design system) | `src/parchment/ParPickInput.vue` (new) |
| The three lines' chips | `statblock-generator/components/PickLine.vue` (new) |
| The save buttons; the field layout; Passive Perception on a skills change | `format-2024/sheet-edit.mjs`, `components/SheetEditor.vue` |

- **Saving throws.** A button under each score in both editions: pressed means proficient, the number is the
  modifier plus PB, and it follows the score and the CR. A save off the rules (a pasted one) shows pressed, dashed,
  and is kept; the balance check flags it as before. 2024 holds the choice where the fix buttons already did
  (`st.fixes.saves`) and drops it when it gives what the sheet had anyway, so pressing twice is no change. 2014
  writes its Saving Throws line, which is no longer a typed field.
- **Skills.** Type a few letters, the list shows the skills not on the line with "ABILITY · would be +N"; ↓ ↑ Enter
  pick; it goes in alphabetically, proficient. Each chip has an expertise switch (twice PB), its number can be typed
  over (kept, and a note under the line says what the rules give), and ×.
- **Senses.** "da" offers Darkvision at print's commonest range; "da 120" sets the range in one go. − and + step
  through 10, 30, 60, 90, 120, 150 ft. A note ("(unimpeded by magical darkness)") stays on its chip. Passive
  Perception is a fixed chip: never typed, and it now follows Perception however the skills change (added, removed,
  typed over), not only on a score or CR change.
- **Speed.** Its own line under the vitals. Walk is first and has no ×; Burrow, Climb, Fly and Swim are picked and go
  in alphabetically after Walk; − and + move 10 ft.; Fly has a hover switch.
- **Defaults** (print's commonest, `srd52-monsters.json`): darkvision 60, blindsight 60, tremorsense 60, truesight
  120; fly 80, swim 40, climb 30, burrow 30.
- **Case.** A new item is written in the case the line already uses. With none: senses lower case (our data's way),
  modes capitalised in 2024 and lower case in 2014 (print's ways). An item the GM did not touch is written back
  exactly as it was read.
- **Phone.** Every button on a chip, and each save button, is at least 36 px tall; chips wrap inside their box.

## Found and fixed on the way

**The 2014 save fix button dropped saves written in print's case.** `applyFindingFix` read a 2014 Saving Throws line
case-sensitively ("DEX +7"). A pasted 2014 block stores "Int +6, Wis +4", so a fix button pressed on it rewrote the
line without those saves. The editor now reads 2014 save lines in any case through one reader, and writes them back
in the case the line used. (Same reader for the balance check's fix matching and the new buttons.)

## Departures from the board

- The board drew the expertise and hover switches 30 px tall on a phone, but its note says every chip button is at
  least 36 px. Built to the note: 36 px.
- A part no chip can hold is kept as an editable text chip (the board's "shown and editable, never dropped"). In all
  the SRD and recorded sheets there are two such parts, both Swarm of Insects' "Climb or Fly 20 ft. (GM's choice)".

## Not done

- Languages stay a text line (the board's "not drawn").
- The senses case question from the bug report is still Kenji's: this keeps each line's own case.

## Evidence

- Rendered on the dev server: the SRD Assassin in 2024 and in 2014 at 1440 wide (the skills list open on "per":
  Performance and Persuasion, "CHA · would be +3"), and a blank sheet built by typing at 400 wide. No sideways
  scroll; no chip past its box. Screenshots in the session scratchpad, not the repo.
- **Round trip:** every skills, senses and speed line of the 329 SRD sheets, their 2014 conversions and the recorded
  sheets, read and written back with no edit: 1,764 lines, 0 changed.

## Tests

- Changed: `tests/lifecycle/statblock-sheet-editor.spec.js`, the one-column layout test (four runs), now checks three
  fields on the vitals line and the speed line under it (see the run lines).
- `format-2024/__tests__/pick-lines.spec.js` (new, 15): the round trip; skill options, order, alphabetical add,
  expertise, typed-over and marked, removal, kept text; senses options, "da 120", case, steps, notes; speed order,
  case, hover, steps, Walk kept, kept text; the save buttons in both editions (pressed, follows score and CR, let go,
  press twice is no change), a pasted "Dex +7, Int +6" line keeping its saves and case; an off-rule save marked;
  Passive Perception following Perception added, typed over and removed.
- `tests/lifecycle/maker-picks.spec.js` (new, 4 e2e): a 2024 blank built by picking and stepping, saved and
  reloaded; a typed-over skill kept and marked, chips removed; a 2014 blank's save buttons writing its Saving Throws
  line, with skills, senses and speed in 2014's words; at 400 wide, no sideways scroll, no chip past its box, every
  chip and save button at least 36 px.

**Mutation proofs** (each restored after):

| Taken out | Red |
|---|---|
| a skill goes in alphabetically | 1 unit |
| expertise switches | 1 unit |
| the sense step uses print's ranges | 1 unit |
| a kept part is written back | 1 unit (the round trip) |
| the save button does anything | 5 unit |
| a 2014 save line read in any case | 1 unit |
| Passive Perception follows a skills change | 1 unit |
| a picked skill is added (the component) | 3 e2e |
| the phone switches are 36 px | 1 e2e |

One mutation I first tried (rewriting every speed part from its fields) was equivalent: every real speed line is
already in the writer's form, so it changed nothing. Replaced by the "kept part" row above.

## Run lines

- **jest, whole repo:** `Test Suites: 431 passed, 431 total` / `Tests: 26 skipped, 9219 passed, 9245 total`. Run
  before the last two changes, which are a stylesheet line (the phone switches, 30 to 36 px) and e2e test files.
- **build:** `✓ built in 7.67s`.
- **e2e mocked:** `4 failed, 254 passed (5.0m)`. The four were one layout test (in 2024 and 2014, at 1440 and on a
  phone) pinning the old board 1: "AC, hit points, speed and CR on one line". Speed on its own line is Kenji's
  ruling, so the test now says AC, hit points and CR on one line, with the speed line under them. Rerun:
  `4 passed (5.9s)`. So 258 of 258.
- **replays:** `REPLAY: 39 of 39 reproduced EXACTLY, 1 skipped (not replayable)` (gm40-2026-11-25);
  `REPLAY: 38 of 38 reproduced EXACTLY, 2 skipped (not replayable)` (baseline-2026-11-25).
