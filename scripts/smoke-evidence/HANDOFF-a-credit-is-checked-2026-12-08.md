# Report: a request is not marked done until a call says the sheet does it (Opus, 8 December)

Work order: `plans/HANDOFF-a-credit-is-checked-by-a-call-2026-12-08.md` (Fable). The owner agreed to
both decisions (one more product call; more freehand rows). Built, measured, and **landed at the edge
of stop rule 2** — read section 3 before accepting it.

## 1. What was built

1. **The judge moved into the product**: `src/tools/statblock-generator/reskin/judge.mjs`.
   `scripts/lib/judge.mjs` re-exports it, so there is still one copy. The prompt did not change by a
   character (both exact-text tests still pass). Added there: `judgeInputFrom` (the input from a
   sheet as it stands, for mid-pipeline use) and `validateJudgeResponse` (the shape check the model
   call retries on).
2. **The credit check** (`generate.mjs`, between the sort call and the catch-up call). It asks the
   judge's question about the sheet as it stands and every request the scoreboard is shown (the
   ledger's set: mechanical, not a header, not a typed fact, not one the sort called "not a row").
   The GM's words are the product's own (`options.userConcept`, as the sort uses), so the prompt's
   "THE GM TYPED" line reads "Warden Halvek — Runs the prison…" where the harness's scoreboard reads
   "name: Warden Halvek | Runs the prison…".
   - **The call is skipped when nothing could be reopened** (no request tied to a row, other than
     lacks and the pick's). Same behaviour, one call fewer; on the forties it ran on 41 of 77 sheets.
   - Acts only on "no", on a request tied to a row, not a lack, not placed by the pick
     (`creditsToReopen`). "yes", "part", no verdict, an unreadable answer and a failed call change
     nothing.
   - **"This row answers no request now"**: the row keeps its own `clause`, so its standing is
     untouched (it still counts as answering the GM for the free-row budget and is never evicted
     for this), and gains `creditWithdrawn: [request]`. Two readers honour it: `rowTiesRequest`
     (the one tie test, now module-level, used by the catch-up list and the check) and the ledger's
     `boundRow`. Nothing else reads it. The `ask vs row` trace still finds the old row by its clause;
     a trace line only.
   - The reopened request joins the catch-up call's list after the sort's own and in typed order
     (`catchUpList`); it does not go back through the sort.
3. **The ledger**: a reopened request still unanswered is `open / judged-not-done`
   (`sorted.reopened` carries the list).
4. **The harness**: unchanged; a tape now carries two `judge`-family calls on most sheets and both
   are served by their prompts. Two readers that took "the first judge call" as the scoreboard's were
   wrong after this change and now take the last: `probe-ledger-judge.mjs score-tapes` and the
   scoreboard test that compares recorded prompts. I found it when score-tapes disagreed with the
   lint reports.

## 2. Tests

New: `reskin/__tests__/a-credit-is-checked-by-a-call.spec.js` (16 tests): in the pipeline, "no"
reopens the request, the credited row stays, the catch-up call is asked and its row answers it in the
ledger; "yes", "part", no verdict, unreadable and failed leave the credit and the catch-up list alone;
the sheet's other rows are the same whatever the call says; the ledger's `judged-not-done` and the
withdrawn row; the pick and lack exclusions; the ties; the catch-up list's order. Plus the
ledger-report case Fable's mutation found missing ("mismatch" pairs with "part").

The pipeline frame is the shield-wall warlord with the sort stubbed to credit a row, because no stub
frame credits a request before the sort and the recordings do not hold the options the app passes to
the engine. So a request credited *before* the sort is tested at `catchUpList`, not in the pipeline.

Eleven mutations, each red: the check not asked; acting on "part"; the pick not excluded; the lack
not excluded; the withdrawal ignored; a reopened request not handed on; handed before the sort's own;
the ledger reading a withdrawn row; the reason not set; a row removed by the check; the report pairing
"mismatch" with "no". (The "not handed on" mutation stayed green until `catchUpList` was lifted out and
tested: in the pipeline a sort-credited request already flows back through an existing branch.)

Suite 303 suites, 6,303 passed, 26 skipped, run on the finished state. Build clean.

**A test broken by the re-record, fixed.** `a-heal-answer-none-stands.spec.js` read Grumm's "Troll
Mending" row off the tape; the re-record replaced it (the catch-up call was re-asked and wrote the
totem row instead), so four tests found nothing. The row is now quoted exactly from the tape as
committed at `828d89cc`, with that source in a comment — the same remedy as last round's "Totem of
Mending". I ran the suite after the re-record this time and caught it before committing.

## 3. The fourteen sheets, three fresh rolls each

Before (the engine at `8bf589fd`) and after, live from the sort on the eight sheets that have one; on
the six that have no sort call, before from the audit and after from the check (the first new call).
Log: `ARMS-credit-check-2026-12-08.txt`; read with `read-arm-rolls.mjs` and `read-credit-check.mjs`.

| Judged at the end, 14 sheets | Roll 1 | Roll 2 | Roll 3 | Mean |
|---|---|---|---|---|
| before — yes | 8 | 9 | 10 | 9.0 |
| after — yes | 10 | 10 | 14 | 11.3 |
| before — no | 16 | 16 | 16 | 16.0 |
| after — no | 13 | 15 | 10 | 12.7 |

**Stop rule 2 is met only just.** "Yes" rose by 2.3 a set against a spread of 2 between the before
rolls; the lowest after roll equals the highest before roll. "No" moved more clearly (16 every
before roll; 10 to 15 after). I am reporting it as it is, not arguing past it.

What the check did over the 42 after-sheets: **23 requests reopened; the catch-up call wrote a new row
for 8; at the end of the sheet the judge calls 6 of the 23 done, 5 partly, 12 not**. Requests
reopened, with how often across the three rolls: should not kill them 3 · has a pet hyena 3 · can
reroll one attack against her per round 3 · collects the oaths of dying knights 3 · kicks barrels 2 ·
tolls for the dying 2 · shoulders through walls 2 · carries stolen voices 2 · steals one thing and
runs 1 · digests reliquaries 1 · Rapier and pistol 1. **None is a request the hand labels call done**
(stop rule 3).

**The eight new rows, all in `BLOCKS-credit-check-arms-2026-12-08.md`:**

| Request | New row | Read |
|---|---|---|
| should not kill them | Rook's Mercy: leaves a creature at 1 HP instead | good |
| shoulders through walls | Siegebreaker Frame (two rolls): moves through walls | does it; the audit wants the breach defined |
| can reroll one attack against her per round | Loaded Deck: one reroll per round | good |
| … same, another roll | Sleight of Hand: forces a reroll on **every** hit | bad: no limit |
| collects the oaths of dying knights | Oath Harvest: heals when a creature drops nearby, **no amount** | bad (see 5) |
| carries stolen voices | Stolen Voices: flavour only | bad: no rule |
| Rapier and pistol | "Rapier and Pistol", a melee attack with no pistol | weak |

Audit complaints on those rows: 12, 6 high.

## 4. The forties

Each sheet re-recorded alone. **Stop rule 1 holds:** 36 tapes untouched (the check had nothing it
could reopen, so no call), 34 gained exactly the check call and nothing else with every row the same,
and the 7 whose tapes changed further all had a reopen (traces confirm 8 reopens; on Lady in the Reeds
the reopened request fell past the catch-up call's two places). Both strict replays exact.

| | Judged yes | part | no |
|---|---|---|---|
| GM forty, last round | 28 | 8 | 18 |
| GM forty, now | 32 | 6 | 16 |
| Canary, last round | 19 | 9 | 6 |
| Canary, now | 19 | 9 | 6 |

Block by Block: GM 35 of 39 identical, changed 18, 19, 25, 28; canary 38 of 38 identical (its three
reopens drew no row). FAIL blocks: GM 12, canary 3, as before.

The four changed GM sheets:
- **Scarred Rook**: "Spares the Broken" — a creature reduced to 0 by the rook is left stable and
  unconscious. Does what was typed.
- **Grumm**: "Totem of the Spear-Warden" — allies within 30 feet who can see the totem have +2 to hit
  *with a spear*. The GM's "+2 to hit within 30 ft." is there; "with a spear" misreads the typed
  "… within 30 ft. spear".
- **Warden Halvek**: "a lantern that shows the truth" was reopened; the catch-up call wrote nothing
  for it and instead re-wrote the *other* lantern request's row ("Guttering Flame": the same penalty
  plus a damage cut).
- **Madame Zolga**: the reroll request was reopened, which gave the catch-up call two requests
  instead of one. It wrote nothing for the reroll and wrote **"Card Sharp": 3 legendary actions with
  no options listed**, a dead row (audit: high). The judge at the end counts it done, which is the
  judge's error; against my hand labels the recorded judge now says yes where the label says no
  twice — this and the Rook (where the label is stale, the sheet having changed).

## 5. Found, not fixed

1. **The heal amount check missed "regaining".** Oath Harvest shipped "regaining Hit Points" with no
   amount, because the text reader matches `regains?` and not "regaining". Widening it is a word
   rule. The clean fix is the heal question's own answer: a row whose `heal_when` is not `none` must
   carry `{dmg}`.
2. **A dead row from the catch-up call** (Card Sharp). The one-row writer refuses a row that promises
   a list it does not write; the catch-up landing does not.
3. **Grumm's ally heal** (last round) still cannot ship, unchanged.
4. **Unbounded rerolls**: "Sleight of Hand" forces a reroll on every hit with no limit. Nothing
   checks a reroll's frequency.

## Evidence

`BLOCKS-credit-check-arms-2026-12-08.md` (every after-roll sheet the check reopened, block and trace),
`ARMS-credit-check-2026-12-08.txt`, `BLOCKS-gm40-credit-check-2026-12-08.md`,
`CHECK-gm40-credit-check-2026-12-08.md`, `CHECK-the-forty-credit-check-2026-12-08.md`,
`scripts/read-credit-check.mjs`.
