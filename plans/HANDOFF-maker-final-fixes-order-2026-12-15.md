# Order: three fixes from the final pass

**For:** Opus, building. **From:** Fable, 15 December 2026, from
`scripts/smoke-evidence/AUDIT-maker-final-pass-2026-12-15.md`. Small. **Commit on Kenji's word.**

## 1. A template row's limit lives in its name, and only there

`sheetFromTemplate` writes the limit into the name and also saves the row's `gate` field (`SAVED_ROW_KEYS`). The check
reads `e.gate ?? the name` (`gateOf`, `reskin/damage-read.mjs`), so the hidden field wins: a GM who deletes "(Recharge
5-6)" from the name still has a recharge as far as the check goes, and the library's load step
(`useStatblockLibrary.js`) writes the limit back into the name on every load.

Measured over 24 lines × CR 1 to 30: with the field deleted and the name kept, damage per round reads the same on 720
of 720 sheets.

**Build:**
- A template's saved rows carry `name` and `text` only. No `gate`.
- The load step and `healTemplateNames`: where a template row has `gate` and no bracket in its name, write the limit
  into the name; then delete `gate` from every row of a template sheet, in both cases. After one load there is nothing
  left to re-apply.
- Check what else reads a saved row's `gate` on a template sheet (`limitOf` in `declare-edit.mjs` does, with the name
  as its fallback) and say so in the report.

**Tests:** a fresh template sheet has no `gate` on any row, and its reading is what it was (compare against the same
sheet with the field put back, every line and CR); a sheet saved before 15 December (field, no limit in the name)
comes out of a load with the limit in the name and no field; that sheet, with the limit then removed from the name by
the GM, comes out of a second load unchanged and reads as an every-turn action (the damage figure goes up, or the row
is no longer a limited one: assert on the reading, not on text); the 2014 guard still passes. Mutation proof: the
delete taken out, red.

## 2. A 2014 sheet has one size

SRD 5.1 never prints two sizes. `toLegacyModel` (`format-2024/generate.mjs`) writes a 2024 sheet's "Medium or Small"
straight into the 2014 line, and `fromLegacyModel` reads it back as type "Or Small Humanoid".

**Build:** `toLegacyModel` writes the first of a two-size line (`sizesOf(m.size)[0]`, already in
`reskin/templates.mjs`); a single size is written as it is, a swarm's size as today.

**Tests:** the 2024 Bandit Captain and Vampire Familiar through `toLegacyModel`: the line opens "Medium ", and reads
back as size Medium with their own type. This is the generator's code: both replays.

## 3. Prone has no duration (Kenji, 15 December: "prone should have its own wording?")

A template's condition blank sits in six sentences, on 116 of the 720 sheets (7 cards): Area Nova, Area Breath Attack,
Sweeping Area Attack, Debuff Ray ("…has the [condition] condition until the end of its next turn"), Ranged Save Effect
("…until the end of the creature's next turn") and one Melee Attack ("…until the start of the creature's next turn").
Print never times Prone: of the 55 SRD 5.2.1 rows that knock a target prone, 0 carry a duration. Prone is the first
choice in the picker.

**Build:** when the GM fills a condition blank with Prone, the duration that follows the blank in that sentence goes
with it: "…and the target has the Prone condition." In 2014: "…is knocked prone." The other three choices keep the
sentence as it is. This is our own template text and a closed list of four choices; it reads nothing a GM typed. Do it
in `fillBlank`, from the arrival sentence (so it works from the panel's "Use for every blank" and from the row's own
picker), and only where the duration directly follows the blank.

**Tests:** every card at every CR, both editions: after filling the condition with Prone, no row says prone and then a
duration; with Frightened, the duration is still there; the 2014 guard still passes. Assert on what the linter and the
reader make of the row where they can (the 2014 check's condition findings), and on the absence of the duration by its
numbers-free shape only where they cannot. Mutation proof.

## What comes back

Three paragraphs in `scripts/smoke-evidence/`, the proofs, and the lines of jest, the mocked e2e run, the gate and both
replays.
