# Report: a freehand row heals its monster only the ways print does (Opus, 6 December)

Work order: `plans/HANDOFF-freehand-heals-follow-print-2026-12-06.md` (Fable). The owner said go and
agreed to D1 (refuse a row whose own text heals when the answer is missing or "none").

**Landed, no stop rule tripped.** On the heal twelve, three fresh rolls before and after: the
freehand heals that no printed monster has (a heal when anything nearby takes Fire damage, on each
Bite hit, on any spell cast nearby) went from **9 to 0**; freehand heals in print's ways **6 to 7**;
requests answered **18 to 18**. Both forties re-recorded one sheet at a time and replay exactly.

## What changed

**Part A — the question** (`reskin/author.mjs`). `heal_when` is a field of the trait form and the
reaction form (beside `heals`), with its bullet after the `"heals"` bullet. The wording is Fable's
measured wording, moved unchanged (`HEAL_WHEN_SLOT`, `HEAL_WHEN_LINE`); the values are `HEAL_WHEN`:
none · its_turn · damage_it_takes · a_death · other. Both writers carry it because they share
`formsSpec`.

**Part B — the checks** (`parseAuthorResponse`, same file).
- `heal_when` is read on every trait and reaction; a value outside the five is "not answered".
- The text reader that was inside `healOk` is lifted unchanged into `textHeals` and used by both.
- `healWhenWhy`, in `traitWhy` and `reactionWhy`: `other` is refused with print's three ways in the
  reason; not answered or `none` on a row whose own text heals is refused (D1). The reaction's
  response and its save's success text are read too. The three print ways go on to every existing
  check.
- `healWhen` is carried onto the authored trait and reaction rows (`authoredRow` in
  `generate.mjs`, the one builder both writers use) whenever it is not `none`.
- After a refusal: what happens to any refused row. The one-row writer asks once more with the
  reason; the catch-up call's row does not ship (`authored trait refused:` in the trace).

**Part C.**
1. `kill-mend` writes `{avg_half} ({dice_half})`. On GM s05 it is now 7 (2d6) at CR 6 (was 13); on
   the ghoul at CR 3 it was 24. The comment now cites the Will-o'-Wisp's Consume Life and corrects
   the old note. **It keeps `invented: true`**: the shapes test requires a print citation XOR an
   invented flag, and the row is not print's words (Consume Life is a bonus action with a save), so
   it stays in the invention ledger and the citation is in the comment.
2. In `buildLedger`, an entry whose `boundBy` is `pick` skips the `rowWhen` / `rowOften`
   comparison. GM s05 "heals when he kills" is now **answered** (it was a mismatch). Only the ledger:
   the separate `ask vs row MISMATCH:` trace line still reads picked rows by wording.

**Probe arms retired.** The four `heal-when*` arms in `scripts/lib/arms.mjs` would now ask the
question twice; they are removed, and the two constants are re-exported from the engine because
`MEASURE-freehand-heals-2026-12-06.md` names them there.

## Tests

New: `reskin/__tests__/a-freehand-heal-follows-print.spec.js`, 22 tests. Each was shown red with its
subject removed; twelve mutations, each restored after:

| Mutation | Tests red |
|---|---|
| slot removed from the forms | 2 (both prompts) |
| bullet removed | 2 |
| `other` not refused | 5 (the recorded fire spirit, the owner's two, the reaction form, the catch-up landing) |
| D1 not applied | 6 |
| check removed from `reactionWhy` | 1 |
| check removed from `traitWhy` | 7 |
| value not validated against the five | 1 |
| `healWhen` not carried to the row | 1 (in the pipeline) |
| `kill-mend` back to a full hit | 1 |
| ledger reads picked rows by wording again | 1 |
| D1 without reading the row's text (refuse every unanswered row) | 2 (a non-healing row, a denying row) |
| every answered heal refused | 7 (the three print ways, the pipeline keep) |

The known-bad case is the recording itself: the catch-up call's answer for the fire spirit is read
out of `fixtures/recordings/heal-twelve-2026-12-06/08-cinderwisp.json` ("Kindled Hunger") and refused
with "other", unanswered, and "none".

**Seven older tests changed**, all in the same way: their fixtures were healing rows written before
the question existed, so D1 refuses them unanswered. Each now carries the answer its own row would
get (`its_turn` for a start-of-turn heal, `a_death` for a heal on a death). In
`a-row-that-denies-healing-is-not-a-heal.spec.js` the three tests of the amount rule healed on each
hit of an attack, which is now refused before the amount is read; they heal at the start of the
creature's turn instead, and the comment says why. Files: that one, `r8-authored-quality`,
`r9-release-pass`, `trait-form-declared`.

Suite: 300 suites, 6,253 passed, 26 skipped. `npm run build` clean.

## The heal twelve, before and after

`--live-from seat` from `fixtures/recordings/heal-twelve-2026-12-06`; three rolls each. Before is
the engine at `22913e0c`. After uses `--rekey-catalog` (see "My errors" for why). Read with
`node scripts/read-heal-rolls.mjs <log>`; every block is in `BLOCKS-heal-twelve-2026-12-06.md`.

| | Before (3 rolls) | After (3 rolls) |
|---|---|---|
| Freehand heals in no printed way | **9** — fire spirit 3 of 3; the leech's heal on each Bite hit 3 of 3; the husk's heal on a spell cast nearby 3 (two rolls) | **0** |
| Freehand heals in print's ways | 6 — start of its own turn (archon 3, knight 3) | 7 — its own turn 4, a damage type it takes 1, a death 2; each carries `healWhen` |
| Typed requests answered / mismatch / open | 18 / 10 / 4 | 18 / 8 / 5 |
| Rows refused for "other" | — | 3 at the catch-up landing, 7 at the one-row writer (each then asked again) |
| Rows refused for not saying when (D1) | — | **0** |
| Seats the one-row writer was refused at twice | 13 | 27, of which **3** involve the heal reason |
| Signature rows on the sheet / all rows | 25 / 184 | 31 / 182 |

What the three bad sheets ended with, after:
- **Fire spirit:** its freehand heal was refused on all three rolls. It heals by its Regeneration
  and its drain action (`drain`, a save), both print's ways; "heals whenever anything burns nearby"
  is answered by the drain action on two rolls and left open on one.
- **Leech:** roll 1 a heal on a kill ("Drink Deep", after a second ask); rolls 2 and 3 no freehand
  heal.
- **Husk:** roll 1 a heal when a creature dies within 10 feet ("Soul Eater", after a second ask);
  rolls 2 and 3 none.

**Stop rules:** (1) no out-of-print heal shipped on any roll; (2) answered did not fall; (3) see the
forties below — no prompt before the writer changed except the pick's catalog wording; (4) the D1
refusal fired 0 times and no word rule was added; (5) print-way heals 6 → 7.

The double refusals doubled, but 24 of the 27 are for reasons that have nothing to do with healing
(a trait written as a save, a strike that says nothing, Deafened alone) and the sheets carry more
signature rows, not fewer. Read as roll-to-roll variation; flagged in case the next round sees it
again.

## The forties

**Stop rule 3, proven.** Each sheet re-recorded alone (`--only N --live-from miss --rekey-catalog
--record`). On 41 sheets a call before the one-row writer changed; on all 41 it was the pick, the
only difference was the kill heal's frame in the pick's menu (`onlyCatalogTextDiffers`), and the
recorded answer was carried. No other call before the writer changed on any sheet.

**Re-record:** 10 untouched, 67 changed and installed (new calls by family: seat 63, audit 53,
pick 41 — wording only, legacy 22, sort 19, repair 17, fit 2). The sheet itself changed on 55,
because the writer's prompt changed on 63 and rolled fresh. Strict replays: **GM 39 of 39, canary
38 of 38 exact**; the closing refresh was not needed. Block by Block: GM 11 of 39 identical, canary
13 of 38.

| | Asks | Answered | Mismatch | Open | Not a row | Blocks with a FAIL |
|---|---|---|---|---|---|---|
| GM forty, four templates | 53 | 35 | 9 | 9 | 8 | 11 |
| GM forty, now | 53 | 36 | 7 | 10 | 8 | 12 |
| Canary, four templates | 36 | 26 | 6 | 4 | 3 | 6 |
| Canary, now | 34 | 24 | 8 | 2 | 5 | 3 |

One roll each, on sheets whose writers re-rolled; reported, not argued from. The new GM FAILs (Old
Marta, Young Black Dragon, Witnessed) are a Multiattack naming a row that is not there, 2014 wording
on a 2024 sheet, an unrollable save and a name-mechanic mismatch; none involves healing. Gone:
Warden Halvek, Cap-Snatch Monkey (GM), and three canary FAILs.

**Freehand heals on the forties:** three, all in print's ways, each with its answer — the
warchief's Thunder absorption (`damage_it_takes`), the cube's heal on a kill and the elemental's
heal on a death nearby (`a_death`). Their audit complaints are about the other half of each row (a
buff on the next attack); the cube's heal row went from a high complaint to none.

**Row soundness** (`measure-row-soundness.mjs`, before at `22913e0c`): one-row writer 83 rows 67%
flagged → 82 rows 76%; catch-up 9 rows 89% → 12 rows 100%. On the same roll print's own rows went
2% → 4% and the chassis 5% → 6%, so the audit is also rolling, and this order touches at most the
three heal rows above. Not a measurement of this change.

## Costs and leads

1. **A trait that heals ANOTHER creature is now refused.** The reader cannot tell whose Hit Points
   come back, so an honest `none` on a row that heals an ally meets D1. On the recorded forties this
   is one row in one roll: Grumm's catch-up row "Mending Salve" (3/Day, restores {dmg} Hit Points to
   another troll). Print writes such heals as actions, so the row was odd anyway, but it would now be
   lost rather than shipped. If the owner wants ally heals, the fix is a value for them on the call
   (for example `another_creature`), not a word rule.
2. **The heal-twelve recording replays strictly only at `22913e0c`.** It is kept as recorded because
   it is the known-bad tape the new test reads. To roll it now: `--live-from seat --rekey-catalog`.
3. The `ask vs row MISMATCH:` trace still reads picked rows by wording (only the ledger was in scope).
4. The plague archon's "while a creature in its aura is Poisoned or Bloodied, at the start of its
   turn" was answered `its_turn` on most rolls and `other` once (the bullet lists "a condition
   someone has" under other). Either reading is defensible; it is the measured wording.

## My errors this round

- **My first "before" runs did not start.** I had already made `scripts/lib/arms.mjs` import the
  wording from the engine, and the committed engine does not export it, so the harness could not
  load. Re-run with the committed `arms.mjs` too.
- **My first "after" runs were invalid and are discarded.** In `--live-from seat` mode a changed
  prompt before the live call is answered with a miss; the kill heal's new wording changed the pick's
  prompt, so the pick failed on 10 of 12 sheets. Re-run with `--rekey-catalog`, which serves the
  recorded pick where only catalog wording differs; the pick then ran on every sheet.

## Evidence

- `BLOCKS-heal-twelve-2026-12-06.md` — the six rolls, every sheet's block and its heal trace lines.
- `BLOCKS-gm40-freehand-heals-2026-12-06.md`, `BLOCKS-the-forty-freehand-heals-2026-12-06.md` and
  their `CHECK-…` files — the forties after the change.
- `scripts/read-heal-rolls.mjs` — the reader for the before/after logs.
