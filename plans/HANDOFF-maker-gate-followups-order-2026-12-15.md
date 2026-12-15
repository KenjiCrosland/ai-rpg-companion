# Order: after the gate, three gaps and three small bugs

**For:** Opus, building. **From:** Fable, 15 December 2026. **Audit:**
`scripts/smoke-evidence/AUDIT-maker-release-gate-2026-12-15.md`. Small. Item 1 loses data and matters most.
**Not committed; commit on Kenji's word.**

## 1. A 2014 saving throws line is read one way everywhere

**The problem.** "Constitution +6, Wisdom +4" (abilities spelled out) is read by the score-change mover and by
nothing else. The save checkboxes show CON and WIS unticked, the balance check reads no saves, and ticking any save
rewrites the line without them ("DEX +4").

**Build.** One reader of a 2014 saving throws line, taking the three-letter form in any case and the six full
ability names (the closed list `cr-change.mjs` already has, `ABBR`), used by: the editor's `readSaves2014`, the
2014-to-2024 conversion (`fromLegacyModel`), and the mover. The writer keeps each save in the words the line used
(spelled out, "Con", or "CON"); a save added to a spelled-out line is spelled out. No new list.

**Tests.** Unit: "Constitution +6, Wisdom +4" at CR 5: the checkboxes read CON and WIS ticked; the balance check
flags "Constitution +8"; DEX ticked stores all three; its fix writes the line's own words. Mutation proof.
Both replays exact (the conversion is the generator's).

## 2. A 2014 paste names the initiative it cannot keep

"Initiative +1 (11)" on the AC line of a 2014 block is dropped silently. It goes under "not placed", like any other
text the reader could not keep. Test: unit on the Mire Warden fixture, and G4 reads it on the paste result.

## 3. The Improved Initiative export: whole skill names, negative numbers

"Sleight of Hand +5" must export as `Sleight of Hand`, "Animal Handling +3" as `Animal Handling`; "Int -1" and
"Stealth -1" must export with -1. Test: unit in `convert-2024-exports.spec.js`, both editions. Mutation proof.

## 4. The gate's three gaps

- **G5 fills the signature slot.** Write a signature attack through the slot's own form, save it, and carry it
  through the journey: after the move to CR 8 its to-hit has moved with the proficiency bonus, and the encounter
  tool's step is unchanged.
- **G1 step 5 reads the damage.** After STR 16 to 20 the Maw's damage is the dice plus the new modifier (worked out
  in the test). Step 7 reads the hit points with their dice in each export, not just "60".
- **G7, G8 and G10 end on the balance check** (`expectBalanceRead`). G5 ends in the encounter tool, as now.

## What comes back

A short report in `scripts/smoke-evidence/`: the four items, tests and proofs; jest, the mocked e2e line, the gate's
line, both replays. One suite at a time.
