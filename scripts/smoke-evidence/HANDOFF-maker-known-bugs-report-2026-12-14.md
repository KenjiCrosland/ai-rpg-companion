# Report: the maker's known bugs

**For:** Fable, auditing; then Kenji. **From:** Opus, 14 December 2026. **Order:**
`plans/HANDOFF-maker-known-bugs-order-2026-12-14.md`. Not committed.

All three items built. One departure from the order, in item 2 (where the skills move), with the reason.

## 1. The 2024 CR line follows the CR

- `format-2024/cr-line.mjs` (new, no imports): `crLine2024({ cr_str, xp, pb })`, "5 (XP 1,800; PB +3)". The four
  copies now call it: `generate.mjs` (assembly and `fromLegacyModel`), `template-sheet.mjs`, `useStatblockLibrary.js`.
  Same characters as each copy wrote, except a sheet with no `pb` at all now reads "PB +2" where the library wrote
  "PB 2".
- The editor: `derive2024` writes the line when `cr_str`, `xp` or `pb` differs from the sheet as opened. That covers
  a CR change and the XP and PB fix buttons. A sheet opened and saved with no change keeps the line it opened with,
  even a stale one (the load step heals that, below).
- `blankSheet('2024')` carries the line ("0 (XP 10; PB +2)").
- The load step writes the line from the numbers on every 2024 sheet (`format === '2024'` or `sections`, with a
  `cr_str`), so a library already holding a stale line lists and sorts right after the next load. A 2014 sheet has
  no `cr_str` and is never touched; a non-2024 sheet with `cr_str` and no line is filled as before.

**On the generator page** (rendered with the pinned Young Black Dragon, CR 9, moved to CR 12 in the editor):

| | Stored line | Row before reload | Row after reload |
|---|---|---|---|
| Editor half of the fix taken out | "9 (XP 5,000; PB +4)" | CR 9 | CR 12 (the load heal) |
| The fix | "12 (XP 8,400; PB +4)" | CR 12 | CR 12 |

No AI call in either run.

## 2. Skills and Passive Perception follow the scores and the CR

**What the 2014 render showed** (print's Assassin through `toLegacyModel`, on a clean copy of HEAD): a score change
moved nothing in 2014. DEX and WIS +4 left "Acrobatics +7, Perception +6, Stealth +10", "DEX +7, INT +6" and "passive
Perception 16" as they were. The CR change already moved the skills and the saves line, but not passive Perception.
So the order's guess was right; the 2014 saving throws line was a third line that did not follow.

**Departure: the skills move in `setScore`, not in `derive2024`.** The Skills, Saving throws (2014) and Senses fields
in the editor show the edit copy (`draft`), not the derived sheet. Moving them in `derive2024` would store "Perception
+8" while the field still showed "+6", and a GM who then typed in that field would be typing over a number they cannot
see. Moving them in the edit copy when a score changes keeps what the field shows and what Save stores the same. It is
moved by the change in the modifier, so it does not depend on the path the typing takes ("1" then "16"), and a score
changed and back is no change. The 2024 saves and initiative stay in `derive2024`, where they were: they are not
fields.

Built (`cr-change.mjs`, used by `sheet-edit.mjs`):

- `moveAbilityList(line, kind, stat, delta)`: items that use the changed ability (the closed skill table, or the
  ability's own name for a 2014 save) move by the change in the modifier. Other items and names the table does not
  have are left as written; the GM's spacing is kept.
- `perceptionOf(skills, wisMod)`: the Perception bonus, or the WIS modifier with no Perception skill.
- `followPassive(senses, from, to)`: Passive Perception moves from 10 + `from` to 10 + `to` only when it was
  10 + `from`. Any other number was set by the GM and stays.
- `setScore` moves skills, the 2014 saves line and Passive Perception. `changeCr2024` and `changeCr2014` move Passive
  Perception after the skills move.

The Assassin, as the order's table asks, both editions:

| | Acrobatics | Perception | Stealth | Passive | 2014 DEX save |
|---|---|---|---|---|---|
| As opened | +7 | +6 | +10 | 16 | +7 |
| DEX and WIS +4 | +9 | +8 | +12 | 18 | +9 |
| CR 17 | +10 | +12 | +16 | 22 | +10 |
| Both, then each changed back | as opened | | | | |

The Spy's "Sleight of hand" is corrected to print's "Sleight of Hand" (it was the one name the skill table missed).

## 3. The SRD data

`src/data/srd52-monsters.json`, edited as text (validated as JSON, never re-serialised), from the SRD 5.2.1 PDF:

| Monster | Was | Print (page) |
|---|---|---|
| Werebear | 30 ft., Alternate ? ft., Climb 30 ft. (bear form only) | 30 ft., 40 ft. (bear form only), Climb 30 ft. (bear form only) (p. 337) |
| Wereboar | 30 ft., Alternate ? ft. | 30 ft., 40 ft. (boar form only) (p. 338) |
| Weretiger | 30 ft., Alternate ? ft. | 30 ft., 40 ft. (tiger form only) (p. 339) |
| Werewolf | 30 ft., Alternate ? ft. | 30 ft., 40 ft. (wolf form only) (p. 339) |
| Swarm of Insects | 20 ft., Choose ? ft. | 20 ft., Climb or Fly 20 ft. (GM's choice) (p. 361) |

The swarm's apostrophe is written straight, as the rest of the file writes it.

**Senses case, checked, not changed (Kenji's to decide).** Print capitalises a special sense ("Darkvision 120 ft.");
our data writes it lower case. Of the 152 monsters I matched to their PDF block, 48 senses lines are identical, 104
differ only in case, and none differ otherwise. In the whole file 251 senses lines begin with a lower-case sense (78
begin "Passive Perception"). The field is read by the card, the three exports, the encounter tool, the dungeon
tool's text, the 2014 conversion, the reskin generator (print rows carried into generated sheets), and the paste
layouts that build our paste test fixtures, so a change would move paste snapshots as well as what the card shows.

## Tests

- `format-2024/__tests__/known-bugs-follow.spec.js` (new, 23): the blank line; a template and a blank moved to 1/8, 8
  and 20; the XP and PB fixes; CR moved and back; the Assassin table in both editions; expertise kept; a 2014 save
  moving alone; a GM's Passive Perception kept; a sheet with no Perception; an unknown skill name kept; every one of
  the 329 SRD sheets opened and saved with no change comes back identical; the five speed lines.
- `src/composables/__tests__/useStatblockLibrary.spec.js` (+2): a stale stored line lists and sorts by its own CR
  after `load()`; a 2014 line is left alone.
- e2e (regular suite, +3): `maker-blank` the row of a new blank lists CR 0 before any reload; `maker-template-sheet` a
  template moved from CR 5 to 8 lists 8 before and after a reload; `maker-paste` a pasted 2014 Mage with INT and WIS
  raised in the editor stores Arcana +8, History +8, Int save +8, Wis save +6, passive Perception 13 after a reload.

**Mutation proofs (unit; each restored after):**

| Taken out | Red |
|---|---|
| the line in `derive2024` | 7 (the six CR-change tests and the XP and PB fixes test) |
| the line on the blank sheet | 1 |
| the skill step on a score change | 5 |
| the 2014 save step on a score change | 1 |
| Passive Perception on a score change | 3 |
| Passive Perception on a CR change (both editions) | 4 |
| the heal of a stale line on load | 1 |

**Mutation proofs (e2e):** the line in `derive2024`, the template test red; the line on the blank sheet, the blank
test red; the score steps, the paste test red.

## Run lines

- **jest, whole repo:** `Test Suites: 1 failed, 429 passed, 430 total` / `Tests: 1 failed, 26 skipped, 9204 passed,
  9231 total`. The one failure was a test pinning the old 2014 behaviour: `sheet-edit.spec.js`, "2014: a score
  rewrites the ability line and nothing else" (Iress, CHA 18 to 1). With the fix her CHA save and Persuasion move
  +8 to -1, which is item 2. The test now says the ability line and the save and skills that use the score move, and
  nothing else (CON and Athletics stay). That spec rerun: `Tests: 153 passed, 153 total`. Only that test file changed
  after the whole-repo run.
- **build:** `✓ built in 8.52s`.
- **e2e mocked:** `254 passed (4.7m)` (251 before, plus the 3 above).
- **replays:** `REPLAY: 39 of 39 reproduced EXACTLY, 1 skipped (not replayable)` (gm40-2026-11-25);
  `REPLAY: 38 of 38 reproduced EXACTLY, 2 skipped (not replayable)` (baseline-2026-11-25).
