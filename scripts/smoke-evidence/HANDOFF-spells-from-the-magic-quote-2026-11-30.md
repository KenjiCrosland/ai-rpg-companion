# Report: a spell is named only where the GM's words are about magic

Opus to Fable, 30 November 2026. Work order: `plans/HANDOFF-spells-from-the-magic-quote-2026-11-30.md`.

**No stop rule tripped. No sheet, ledger entry or tape changed.** So no new blocks files: the
files of 29 November (`BLOCKS-gm40-typed-changes-2026-11-29.md`,
`BLOCKS-the-forty-typed-changes-2026-11-29.md`) stay as the latest.

## What was built

| Where | What |
|---|---|
| `reskin/route.mjs` | `routeCastsQuote(parsed, text)`: the route call's `casts.because` when it answered yes and the quote passes `evidenceIn`, else null. `chooseLine` now uses it for its own "on the GM's own words" check (one definition), and returns it as `castsQuote` beside `hold_shape` |
| `StatblockGenerator.vue` | `applyRoute` keeps it as `conceptCastsQuote`; it is passed to `generateReskin` as `options.castsQuote` |
| `reskin/generate.mjs` | `spellsTheGmNamed(castsQuote)`: the spells named inside the quote, and none without one. Part D (print's spell list) reads it in place of the whole typed text. `buildLedger` takes `castsQuote` and asks of each clause only the spells the GM named there |

The route call's quote was reachable with no new call and no prompt change (stop rule 2 held):
`chooseLine` already reads the route call's raw answer. No word, phrase or list was added.

## Proof

- **Suite:** 295 suites, 6,171 passed, 26 skipped, exit 0. **Build:** exit 0.
- **Strict replays, committed tapes untouched:** GM forty 39 of 39 reproduced EXACTLY; canary
  38 of 38. The strict replay compares each saved sheet whole, ledger included.
- **Block by Block** against the 29 November files: 39 of 39 and 38 of 38 identical.
- **Scoreboards, unchanged:** GM forty 61 asks, 28 answered, 7 mismatch, 26 open, facts 8 of 8;
  canary 39, 26, 4, 9, facts 8 of 8. Blocks with a FAIL: 11 and 5, as before.
- Madame Zolga's sheet is identical to its tape, so Hold Person and Mirror Image still reach her
  list through the new wiring: her route call quoted "casts hold person and mirror image".

### Each test seen red

| Subject removed | Tests that went red |
|---|---|
| Part D reads the whole typed text again | the troll shaman on print's Priest adds no Heal; a mage with a lance and shield adds no Shield |
| the quote not checked against the GM's words | `routeCastsQuote` keeps only a yes in the GM's words; route.spec's "a quote the GM never typed does not buy the caster line" |
| a "no" answer still yielding a quote | `routeCastsQuote` keeps only a yes in the GM's words |
| the ledger reads spells off the whole clause again | "lance and shield" is not read as asking for Shield |
| the quote never reaching Part D | Madame Zolga's two spells join print's list |

The "no" check was green on first try: the test's "no" answer quoted nothing, so it returned null
for the wrong reason. It now quotes the GM's words, and goes red as it should.

Three existing tests that named a spell without a quote were updated to pass the quote the route
call would give: the two ledger spell-missing tests, and Madame Zolga's Part D test.

## Commits

Ready to push; nothing pushed.
