# Report: the maker's release gate

**For:** Fable, auditing; then Kenji. **From:** Opus, 15 December 2026. **Order:**
`plans/HANDOFF-maker-release-gate-order-2026-12-14.md`. Not committed.

Built: the two small fixes of section 1.1, and the gate of section 2 (ten journeys, its own script). **What the gate
found** comes first, because it is the point.

## 1. What the gate found

| # | Found | Where | Done |
|---|---|---|---|
| 1 | **The Improved Initiative export had no creature name.** Improved Initiative lists and finds an imported creature by `Name`; the converter never wrote it (the file had not changed in months). | G1 step 7 | Fixed: `convertToImprovedInitiative.mjs` writes `Name`. Unit test in `src/util/convert-2024-exports.spec.js` (2024 and 2014). |
| 2 | **The balance check never read a 2014 saving throw written in print's case.** "Con +8" raised no finding at all; "CON +8" raised one with its fix buttons. So a pasted print block's wrong saves passed silently. The 2014-to-2024 conversion read only capitals. | G4, while choosing its wrong numbers | Fixed: `fromLegacyModel` (`generate.mjs`) reads any case. Unit tests in `format-2024/__tests__/gate-findings.spec.js`; the fix button then writes "Con +6" in the line's own case. Both replays exact (generated sheets write capitals). |
| 3 | **A pasted Spellcasting row has no spell form.** It is plain text; "+ Add spell block" is hidden because a block exists. So spells are added to a pasted block by typing; the form works only for a new block (or a template's chooser). | G3 step 2 | Left for Kenji: opening a pasted Spellcasting row in the spell form is a feature, not a fix. |

Pinned (the order said read, not assume), each now asserted by the gate:

- Renaming an attack: the Multiattack's sentence follows ("two Bog Maw attacks").
- Removing an attack the Multiattack names asks first ("The Multiattack uses it"), then takes it out of the
  Multiattack and writes the sentence again.
- Deleting the last sheet of a folder removes the folder; Uncategorized stays, empty.
- A CR change and back, saved, stores the sheet exactly as it was.
- The next free name: two more sheets from one card are "Unnamed Grappler" and "Unnamed Grappler 2"; with the first
  of those deleted, the next takes its name back.
- On the maker, while a sheet is edited, the sidebar shows the balance check; "Back to library" brings the list back
  with the editor still open, and picking another sheet is what the edit guard asks about.
- In 2024 rules a legendary action from the save form offers "Once a round", not a cost (2014 offers the cost).
- Backup and restore is a patron perk: the gate's G10 runs on the premium maker page.

Not a finding, noted: my own first G1 typed 68 hit points without changing the blank sheet's 1d8, and the Markdown
export printed "68 (1d8)". The balance check already flags that; the journey now gives the monster matching dice.

## 2. Section 1.1, the two small fixes

- **A long kept text shown whole** (`PickLine.vue`): a kept-text box is as wide as its text (its `size`), never wider
  than its line; a chip is never wider than its line; on a phone the box is 36 px tall. Print's Swarm of Insects'
  "Climb or Fly 20 ft. (GM's choice)" no longer scrolls inside its box, at 1440 and at 400.
  Test: `maker-picks.spec.js`, at both widths. Mutation (the sizing taken out): 2 red.
- **A 2024 sheet with no saves** (`sheet-edit.mjs`): the first tick gives the sheet its saves (each its modifier), and
  a sheet opened with no saves reads as every save at its modifier, so the saves then follow the score and the CR.
  Opened and saved untouched, nothing is added. Tests: `pick-lines.spec.js` (+2). Mutations: the creation taken out,
  1 red; the "every save at its modifier" reading taken out, 1 red.

## 3. The gate

- `tests/gate/maker-gate.spec.js` (the journeys) and `tests/gate/gate-helpers.js` (the shared steps). Every test is
  tagged `@gate`.
- `package.json`: `test:e2e:gate` runs `playwright test tests/gate --grep @gate`; `test:e2e` and `test:e2e:mocked`
  now leave `@gate` out with `--grep-invert`.
- `tests/README.md`: the script under Running, and when to run it under When to run.
- Fixtures in `tests/fixtures/gate/`: the Druid in the 5e.tools 2024 layout, written by
  `scripts/gate-paste-fixtures.mjs` from our SRD data with `paste-layouts.mjs` (the Playwright process cannot resolve
  the `@` aliases); and the Mire Warden, an invented 2014 block. No site's text.

**The `--list` counts:** `test:e2e:mocked` 263 tests in 65 files (261 before, plus the two kept-text tests), no gate
test among them; `test:e2e` 265 in 66 files (the two smoke tests more), no gate test; `test:e2e:gate` 10 tests in 1
file.

| Journey | What it does | Time |
|---|---|---|
| G1 | Blank 2024: a whole monster by hand (trait, two attacks, a recharge save action, a Multiattack, a bonus action, a reaction, picked skills with expertise, a free-text tool, a stepped sense, Fly with hover, a ticked save, languages, chips); saved and reloaded; STR, WIS and CR changed (to-hits, DC, skills, Passive Perception, listed CR follow); an attack renamed; the save action's damage and recharge changed; four things deleted; three exports read; renamed, moved to a new folder, deleted | 4.8 s |
| G2 | Blank 2014: saves by their checkboxes; trait, attack, save action, Multiattack, legendary action; picked lines in 2014's words; CR and CHA changed; both saves let go (the line empties); three rows deleted; Markdown export | 2.7 s |
| G3 | Paste 2024 (the Druid, 5e.tools layout): what was read and not read; the Spellcasting row edited as text; deleted; rebuilt in the spell form (at will, 1/Day, a spell removed, a group emptied, a spell the SRD lacks); WIS changed, the spell save DC follows | 2.2 s |
| G4 | Paste 2014, messy (invented): Mythic Actions named as not read, the bracketed type whole; PB and XP fixed from the details, the CON save from the editor; nothing left to fix after a reload; a legendary action renamed, one deleted, one added from the Slam | 1.8 s |
| G5 | Template brute: found by search, blanks filled; CR 5 to 12 and back is no change; CR 8 listed; the next free name; the encounter tool offers it at CR 8 and adds it at 3,900 XP | 2.0 s |
| G6 | Template caster at CR 20: spells chosen in the row's chooser; a legendary action added (once a round), changed, another removed; a bonus action and a reaction added, changed, removed | 2.3 s |
| G7 | At 400 wide: a blank built, saved, reloaded through the phone's library drawer, a row deleted; at each step nothing scrolls sideways and every control in the editor has a name | 2.1 s |
| G8 | Two maker sheets and an unsaved edit (a picked skill, a ticked save): Keep editing, Discard, Save and continue; Cancel with changes stores nothing | 1.7 s |
| G9 | A recorded generator sheet edited in the maker (an attack renamed, CR 9 to 11): the generator page lists CR 11 and its card shows the new name | 1.1 s |
| G10 | Premium page: a 2014 sheet and a 2024 sheet in two folders backed up, everything deleted, restored: the library the same, sheet for sheet | 1.9 s |

Every journey ends with no request to `/api/ai/` and the daily count unchanged. Numbers are worked out in the test
from the rules (to-hit = modifier + PB, DC = 8 + PB + modifier, XP and PB from the CR), never copied from a run.

**Mutation proof for the gate** (each restored after):

| Taken out | Red journeys |
|---|---|
| The attack form's to-hit, one too high | G1, G2, G7 |
| The spell form's removal of an emptied group | G3 |
| The 2014 Saving Throws line written by the save checkbox | G2, G4 |

## 4. Run lines

- **jest, whole repo:** `Test Suites: 432 passed, 432 total` / `Tests: 26 skipped, 9228 passed, 9254 total`.
- **build:** `built in 5.94s`.
- **e2e mocked:** `263 passed (4.5m)`.
- **the gate:** `10 passed (22.6s)`.
- **replays** (the 2014 conversion changed): `REPLAY: 39 of 39 reproduced EXACTLY, 1 skipped (not replayable)`
  (gm40-2026-11-25); `REPLAY: 38 of 38 reproduced EXACTLY, 2 skipped (not replayable)` (baseline-2026-11-25).
