# Report: the scoreboard is judged by a call (Opus, 7 December)

Work order: `plans/HANDOFF-the-scoreboard-is-judged-by-a-call-2026-12-07.md` (Fable). The owner
agreed the judge lives in the test harness, not the product. Landed; no stop rule tripped.

## What was built

1. **`scripts/lib/judge.mjs`.** `buildJudgePrompt` is the probe's prompt, moved; the probe now
   imports it, so there is one copy. `judgeInput` reads a finished sheet and the harness's Input line
   (the requests are the ledger entries that are not headers, facts or "not a row"). `validateJudge`
   keeps a verdict only if it is yes / part / no, a row only if it is on the sheet (after stripping
   the " [Section]" tag and a use limit the call copies), gives a skipped request no verdict and an
   unreadable answer no verdict for every request, and opens the model's envelope as the tape stores
   it.
2. **The harness** (`scripts/smoke-statblock.mjs`). After each finished sheet that has requests, the
   judge call goes through the tape's own rule (`decide`): served from the tape on a replay, live and
   recorded in a live mode. Its request is the probe's (the app's model, temperature 1, thinking left
   at the default). **Where the result goes:** a `judged` array beside the sheet in the run folder's
   file (`{ ...sheet, judged }`), and `[judge]` lines in the sheet's trace. Never inside the sheet:
   the strict replay compares the sheet object before that write, so "reproduced EXACTLY" means what
   it meant. A tape recorded before the judge existed is simply not judged
   (`[harness] judge: this tape was recorded before the judge — not judged`), and that is not a
   replay failure; a tape whose judge prompt differs is reported as a judge miss. `--no-judge` skips
   it.
3. **`scripts/lib/tape.mjs`**: the `judge` family. Its opening shares "A game master typed a
   monster" with the pick and the sort; the next words tell them apart, and a test holds that.
4. **`scripts/check-run.mjs`**: the ledger section moved into `scripts/lib/ledger-report.mjs` so it
   can be tested. With judged data it prints the judged scoreboard first, then the engine's exactly as
   before, then every request where the two disagree with the judge's "missing" line. Without judged
   data the report is byte-identical to the old `check-run` on the same run (checked).
5. **`scripts/read-arm-rolls.mjs`**: judged yes / part / no per roll and per arm, when present.
6. **`scripts/probe-ledger-judge.mjs score-tapes`**: scores the judge answers recorded on tapes
   against the hand verdicts.

## Tests

`reskin/__tests__/the-scoreboard-judge.spec.js`, 16 tests. The prompt is pinned two ways: against
the exact text the measured probe built for two sheets (generated from the probe at `2c408794`,
kept as `fixtures/judge-prompt-as-measured.json`), and against every one of the 52 judge prompts the
harness recorded on the forties. Nine mutations, each restored:

| Mutation | Tests red |
|---|---|
| one phrase of the prompt changed | 2 |
| a verdict outside the three kept | 1 |
| a row not on the sheet kept | 2 |
| the section tag not stripped | 1 |
| the envelope not opened | 1 |
| the `judge` family removed from the tape | 1 |
| headers, facts and not-a-row judged too | 5 |
| the judged scoreboard not printed | 1 |
| agreements listed as disagreements | 1 |

My first prompt test checked only fragments, and the "one phrase changed" mutation stayed green; the
two exact comparisons were added after it.

Suite 302 suites, 6,286 passed, 26 skipped. Build clean.

## Recording and the stop rules

Each sheet re-recorded alone (`--only N --live-from miss --record`). **52 tapes gained exactly one
call, the judge, and nothing else; 25 were untouched; no sheet changed** (stop rule 1). Both strict
replays exact: GM 39 of 39 (27 sheets judged from the tape), canary 38 of 38 (25 judged), no judge
miss. No judge answer failed to parse (stop rule 3).

**Against the hand verdicts** (`LABELS-ledger-2026-12-07.json`, `score-tapes` mode):

| The recorded judge says | reader: yes | part | no |
|---|---|---|---|
| yes | 42 | 4 | 0 |
| part | 7 | 8 | 2 |
| no | 0 | 6 | 18 |

**68 of 87 agree; it says "yes" where the reader says "no" 0 times** (stop rule 2: at least 60, at
most 1). The engine's ledger on the same sheets agrees on 49 (Fable measured 50; GM s20 Lady in the
Reeds was re-recorded since and one entry moved). One request has no hand label: the Lady's "Charm",
which the sort now ties to a row; the judge says yes.

## The scoreboard now (one roll each, from the tapes)

| | Requests | Judged yes | part | no | The engine's ledger said |
|---|---|---|---|---|---|
| GM forty | 54 | 28 | 8 | 18 | 37 answered, 8 mismatch, 9 open |
| Canary | 34 | 19 | 9 | 6 | 24 answered, 8 mismatch, 2 open |

The two disagree on 21 of 54 GM requests and 22 of 34 canary requests; each is listed with the
judge's reason in `CHECK-gm40-judged-2026-12-07.md` and `CHECK-the-forty-judged-2026-12-07.md`.
Example: Warden Halvek's four requests read "4 answered" on the engine's ledger and "1 yes, 1 part,
2 no" judged — "fights with a ring of keys" credited to a Longsword, "a lantern that shows the truth"
to a cone that only frightens.

## Fixed in the first order, found while building this one

The test "'other' is still refused: the writer's second answer on Totem of Mending, as recorded",
committed in `828d89cc`, failed once Grumm's tape was re-recorded: the writer is no longer asked a
second time, so the tape no longer holds that answer. I had run the suite before re-recording and
not after. The test now quotes the row exactly from the tape as committed at `2fa46637`, with that
source in a comment. The commit that landed the first order therefore had one red test until this
one; nothing else was affected.

## Evidence

- `CHECK-gm40-judged-2026-12-07.md`, `CHECK-the-forty-judged-2026-12-07.md` — the lint reports with
  the judged scoreboard and every disagreement. The blocks files do not change (no sheet changed), so
  no new copies.
