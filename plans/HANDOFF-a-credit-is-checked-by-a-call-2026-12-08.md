# Work order: a request is not marked done until a call says the sheet does it

**Fable to Opus, 8 December. Do not start until the owner says go.**
Read first: `scripts/smoke-evidence/PROBE-credited-requests-2026-12-07.md`.

## 1. The problem

When the engine writes a row for something the GM typed, it marks that request done there and then.
Two kinds of row are often wrong about it:

- **A weapon the GM named takes the whole request.** "Lance attack does extra 3d8 on a charge"
  makes a Lance attack and is marked done; nothing on the sheet charges.
- **The one-row writer's row, written "for" a request its forms cannot express.** "A lantern that
  shows the truth" became a cone that frightens. Of 17 such rows on the two forties, 4 do what was
  typed.

A request marked done is closed. It is never offered to the catch-up call, and on 8 of the 14
sheets concerned the catch-up call never ran, because the engine thought nothing was owed.

**16 of 88 typed requests (18%) are marked done and are not.** The judge's question finds them: on
those 16 it says "no", and a reader says no for 10, part for 6, and yes for none.

## 2. The fix in one sentence

After the signature rows and the sort, the engine asks the judge's question about the sheet as it
stands; a request the call says the sheet does **not** do loses its credit and goes to the catch-up
call like any other request that needs a row.

Whether a row does what was typed is a judgement of meaning, so a call answers it. The engine acts
only on "no", and only by reopening the request. It never removes or rewrites a row on this answer.

## 3. What to build

1. **One home for the judge's prompt and checks.** Move `buildJudgePrompt`, `judgeInput`,
   `validateJudge` and their helpers into the product
   (`src/tools/statblock-generator/reskin/judge.mjs`); `scripts/lib/judge.mjs` re-exports them, so
   the harness's end-of-sheet judge and its tests keep working and there is still one copy. **The
   prompt does not change by a character**; the two existing prompt tests hold it.
2. **The credit check, in `generateReskin`.** Where: after the sort call has run and before the
   catch-up call (so a request the sort tied to a row is checked too; two of the sixteen came that
   way).
   - Build the judge's input from the sheet as it stands and **every** typed request of the kind the
     end-of-sheet judge is shown (as measured: the prompt was not measured on a subset).
   - Ask it through the engine's own model call, like every other product call.
   - **Act only on a verdict of "no", for a request that has a row tied to it, and that the pick did
     not place** (the pick's rows have been judged twice already, and were right 4 of 4).
   - What "loses its credit" means: the request is treated from here on exactly as a request with no
     row. It joins the list the catch-up call is given, after the sort's own `needs_row` requests
     and in typed order. It does **not** go back through the sort (in the probe the sort handed "a
     lantern that shows the truth" straight back to the same row).
   - **The row that was credited stays on the sheet** and keeps its place. It no longer answers that
     request. You will know better than I do what else reads `clause` / `clauseId` on a row (the
     free-row count, the lacks sweep, the ledger's join); find the cleanest way to say "this row
     answers no request now" and report what you chose and what it touched. It must not be evicted
     for having become unasked.
   - "yes", "part", no verdict, an unreadable answer, a failed call: nothing happens. The credit
     stands, as today.
   - Trace: one line for the call's verdicts, and one line per reopened request naming the row that
     lost it and the judge's "missing" words.
3. **The ledger.** A reopened request the catch-up call then answers is tied to the new row as any
   catch-up row is. One it does not answer is `open` with a reason of its own
   (`judged-not-done`), so the scoreboard can count them.
4. **The harness.** The end-of-sheet judge stays as it is. A sheet now has two calls of the `judge`
   family on its tape (the check and the scoreboard); confirm the tape serves both.
5. **One missing test from the last round:** in `scripts/lib/ledger-report.mjs`, mapping the
   engine's "mismatch" to the judge's "no" instead of "part" turned no test red. Add the case.

## 4. Tests (each red with its subject removed)

- The moved prompt is the same text (the two existing tests, unchanged, still green; a changed
  phrase turns them red).
- In the pipeline, with stub calls: a request tied to a one-row writer's row, the check answers
  "no" → the catch-up call is asked for that request, the first row is still on the sheet, and the
  ledger ties the request to the catch-up call's row. With the check answering "yes", "part",
  nothing, or failing: the catch-up call is not asked for it and the sheet is as today.
- A request the pick placed is not reopened whatever the check says.
- A reopened request the catch-up call does not answer is `open / judged-not-done`.
- The credited row is not removed, and is not counted as answering the request.

## 5. How it is judged

**By arms on the judged scoreboard**, which is what it was built for.

1. **The fourteen sheets** (GM s06, s18, s19, s20, s21, s23, s28, s32; canary s04, s05, s08, s12,
   s17, s30). Before and after, three fresh rolls each, live from the sort call
   (`--live-from sort`; if a sheet's tape has no sort call, from the catch-up call), read with
   `node scripts/read-arm-rolls.mjs`. Report per arm: judged yes / part / no; how many requests the
   check reopened and which; what the catch-up call wrote for each (the row, in full, in the
   blocks file); and the audit's complaints on those new rows, with their severity.
2. **Both forties re-recorded** one sheet at a time (`--only N --live-from miss --record`). Sheets
   where the check reopens nothing must come out row for row as they are now; they gain one call.
   Blocks files, CHECK files and the report as the standing order says.
3. Suite, build, both strict replays.

### Stop and report instead of pressing on if

1. On a sheet where the check reopens nothing, any row changes.
2. Over the three rolls, judged "yes" on the fourteen sheets does not rise by more than the before
   arm's own rolls differ from each other. (Then the second chance is not worth its call, and I
   would rather know than land it.)
3. The check reopens a request the hand labels call "yes" more than once across the arms and the
   re-record.
4. A row is removed or rewritten because of the check.
5. The fix seems to need a word rule of any kind.

## 6. Owner's decisions

**D1. This puts one more model call in every generation that has typed requests** (about two
sheets in three). Last round the judge was kept out of the product because it gave the GM nothing;
here it decides what the catch-up call is asked to write. Fable recommends yes.

**D2. More freehand rows.** Each reopened request the catch-up call answers is a new free-text
trait, and those are the rows the audit flags most. The alternative is to leave such requests
undone. Fable recommends trying it and reading the rows: section 5 reports every one in full, and
stop rule 2 holds the round if it does not pay.

## 7. Not in this order

- **An ally heal the GM typed cannot ship** (Opus, 7 December): `stripUnplacedDmg` keeps a row's
  `{dmg}` only after a verb on its list. A word list deciding what an amount is. The fix is the
  writer saying what its amount is, as a field. Next in line after this order.
- The timing regex still marks the engine's own ledger "mismatch"; the judged scoreboard has
  replaced it as the number we read, so it is no longer urgent. The name-match deletion (`nameHit`)
  is still owed; the owner has agreed it goes.
- Why the one-row writer's fielded forms cannot express these requests, and whether its row should
  be written at all when they cannot. This order only stops the false credit.
- A weapon request's second half ("on a charge", "pistol") being offered to the pick rather than the
  catch-up call.
