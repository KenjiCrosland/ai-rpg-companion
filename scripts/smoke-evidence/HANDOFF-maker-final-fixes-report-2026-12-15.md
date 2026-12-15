# Report: the three fixes from the final pass

**From:** Opus, 15 December 2026. **For:** Kenji. Builds `plans/HANDOFF-maker-final-fixes-order-2026-12-15.md`.

## 1. A template row's limit lives in its name only

A fresh template sheet's rows carry `name` and `text`; no `gate` field. Sheets saved before 15 December: on load, a row
with the field gets its limit written into the name (if the name has no bracket yet) and the field is deleted, in the
library's load step and in `healTemplateNames` alike. After one load nothing is left to re-apply, so a GM who then
removes "(Recharge 5-6)" from the name keeps the edit, and the check no longer reads that row as a limited action.

The one other reader of a saved row's `gate` (`limitOf`, `format-2024/declare-edit.mjs`) falls back to the name, so it
reads the same.

**Tests:** no fresh row in either edition carries the field (24 lines × CR 1 to 30), and every limit the template sets is
in the name; an old sheet loads equal to a fresh one; a GM's removal survives a second load and the row leaves the
check's limited actions. **Mutation:** the delete taken out → red.

## 2. A 2014 sheet has one size

`toLegacyModel` writes the first of a two-size line: the 2024 Bandit Captain turned to 2014 reads "Medium humanoid,
neutral" and back as size Medium, type Humanoid (it read type "Or Small Humanoid"). A single size is written as it was,
on every SRD monster. **Mutation:** the rule taken out → 4 red.

## 3. Prone has no duration

Filled with Prone, a condition blank drops the duration directly after it: "…and the target has the Prone condition."
In 2014, "…the target is knocked prone." The other three choices keep their duration.

**Tests:** every card at every CR, both editions, row by row: the sentence naming Prone has no duration, the same row
filled with Frightened keeps it, and the 2014 sheet raises no 2014 wording finding. **Mutation:** the rule taken out →
red.

## The runs

| Run | Line |
|---|---|
| jest | `Test Suites: 438 passed, 438 total` / `Tests: 26 skipped, 9302 passed, 9328 total` (a clean rerun: the first run's worker crashed with SIGSEGV on `offlist-spell-repair.spec.js`, which then passed alone, 8 of 8) |
| build | `built in 7.97s` |
| e2e mocked | `270 passed (4.7m)` |
| gate | `11 passed (29.5s)` |
| gm40 replay | `REPLAY: 39 of 39 reproduced EXACTLY, 1 skipped` |
| baseline replay | `REPLAY: 38 of 38 reproduced EXACTLY, 2 skipped` |

The one-size fix is the generator's 2014 conversion; no recorded 2014 sheet sits on a two-size body, so neither replay moved.
