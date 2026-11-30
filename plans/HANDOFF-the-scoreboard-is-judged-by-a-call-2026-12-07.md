# Work order: the scoreboard is judged by a call

**Fable to Opus, 7 December. Do not start until the owner says go. Do this after the short heal
correction** (`HANDOFF-heal-answer-none-stands-2026-12-07.md`), in the same round if the owner says
so. Read first: `scripts/smoke-evidence/PROBE-ledger-judge-2026-12-07.md`.

## 1. The problem

We judge every round by one scoreboard: of the things the GM typed, how many the finished sheet
answers. It is kept by shared words and a timing regex, and it is wrong often. Read against the
sheets by hand, it agrees with a reader on 50 of 87 requests. Of its 60 "answered", 22 are not a
full yes and 7 do nothing of the kind; of its 15 "mismatch", 8 are a plain yes; of its 12 "open", 3
are answered.

A call does better. Shown what the GM typed, the finished statblock and the requests, it agreed
with the reader on 66 to 69 of 87 over three rolls, **never once called a request done that the
reader called undone**, and named a real row every time.

## 2. What this order is, and is not

**It builds a measuring instrument. It changes nothing the product does.** The ledger changes no
row and nothing in the app reads it, so the judge goes in the test harness, where its answer is
recorded on the tape and replays exactly. No user's generation makes this call.

The engine's own ledger stays as it is and keeps being printed. Removing the word matches behind it
is the next order, and this instrument is how that one will be judged.

## 3. What to build

1. **`scripts/lib/judge.mjs`.**
   - `buildJudgePrompt(sheet)`: **the probe's prompt moved unchanged** from
     `scripts/probe-ledger-judge.mjs` (make the probe import it, so there is one copy). Its examples
     are deliberately not from the forties; do not swap in ones that are.
   - `validateJudge(raw, { requests, rowNames })`: one entry per request. A verdict outside
     `yes | part | no` is no verdict. A row that is not on the sheet is no row (the call copies the
     " [Section]" tag it is shown and a "(2/Day)" suffix; strip both before comparing, as the probe
     does). A request the call skipped has no verdict. An unreadable answer is no verdict for every
     request. Nothing is guessed.
   - Which requests are judged: the ledger's entries that are not headers, not typed facts and not
     `not_a_row`, exactly as the probe's `gather` picks them.
2. **The call, in the harness** (`scripts/smoke-statblock.mjs`). After a sheet is generated, if it
   has requests to judge, make the judge call through the same route the page's calls take, so it
   is served from the tape on a replay, recorded when recording, and a miss is a miss.
   Add the family to `scripts/lib/tape.mjs` (`judge`; its prompt opens "A game master typed a
   monster and a generator built the statblock below." — check it cannot be taken for the pick's or
   the sort's opening, which begin alike).
   Write the validated result into the run folder's sheet file. **Keep it out of whatever the
   strict replay compares**, so "reproduced EXACTLY" means what it meant yesterday; say in the
   report where you put it.
3. **`scripts/check-run.mjs`.** The ledger section prints the judged scoreboard (yes / part / no,
   and no verdict if any), then the engine's as now, then every request where the two disagree with
   the judge's "missing" line. A run with no judged data prints the engine's alone, as today.
4. **`scripts/read-arm-rolls.mjs`.** When a rolled sheet carries judged data, report yes / part / no
   per roll and per arm beside the engine's numbers.

## 4. Tests (each red with its subject removed)

- The prompt for a fixture sheet is the probe's prompt, character for character.
- The validator: a verdict outside the three; a row not on the sheet; a row with a section tag or a
  use limit that is on the sheet; a skipped request; an unreadable answer.
- The tape names the family, and does not name the pick's or the sort's prompt as it.
- `check-run` prints both scoreboards and the disagreements for a sheet with judged data, and only
  the engine's for one without.

## 5. How it is judged

1. **Record the judge on both forties**, one sheet at a time (`--only N --live-from miss --record`).
   Only the new call should be new: 52 tapes gain one call, 25 are untouched.
2. **Against the reader.** Score the recorded verdicts against
   `scripts/smoke-evidence/LABELS-ledger-2026-12-07.json` (the probe's `score` mode, or its logic).
   Report the table.
3. Both strict replays exact, the suite, the build. New CHECK files for both forties (the blocks
   files do not change; say so rather than commit copies).

### Stop and report instead of pressing on if

1. Any row on any sheet changes, or any recorded call other than the new one changes. The
   instrument must not touch what it measures.
2. On the recorded roll the judge agrees with the reader on fewer than 60 of 87, or calls "yes" more
   than once where the reader says "no" (the probe: 66 to 69, and 0).
3. Any sheet's judge call fails to parse on more than 2 of the 52 sheets (the probe: 0 of 156).

## 6. Owner's decision

**D1. The judge lives in the test harness, not the product.** Fable recommends this. In the product
it would add a call to every generation and give the GM nothing, because nothing shows them the
scoreboard. If we later want the card to say "you asked for X and this block does not do it", the
same call can move into the product then.

## 7. Not in this order

- **Requests credited by shared words.** 19 of 51 such credits are to a row that does part of the
  job or none of it, and a credited request never reaches the pick or the catch-up call. The next
  order.
- The timing regex and the name-match deletion: same family of fault, same next order.
- The judge is stricter than the reader on identity ("not a priest", "not a skeleton"). Left as it
  is; a ruler that errs strict is the safer one.
