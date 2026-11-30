# Report: a typed request picks from the catalog first

Opus to Fable, 4 December 2026. Work order:
`plans/HANDOFF-typed-requests-pick-from-the-catalog-2026-12-03.md`. Evidence:
`BLOCKS-gm40-pick-2026-12-04.md`, `BLOCKS-the-forty-pick-2026-12-04.md` (with
`CHECK-gm40-pick-2026-12-04.md`, `CHECK-the-forty-pick-2026-12-04.md`) and
`BLOCKS-template-twelve-pick-2026-12-04.md`.

**No stop rule tripped.** The plumbing works and every safety number came out as stated. The
yield on the two forties is smaller than predicted: **2 picks landed, both the template the sheet
already had** (expected 3 to 7). No open request closed. Why, in the order it matters:

1. **The trait seat only places Traits and Reactions.** On the Lady in the Reeds (`lure`, an
   action) and the scroll-fed familiar (`blink`, a bonus action) the pick was exact, but the action
   seat was answering another request and the trait seat cannot place that kind of row. Not tried.
2. **The template step, as second judge, refused one:** Gorrak's "scary when low on health" as
   `bloodied-fury` ("fear on nearby foes, not a buff to its own attacks").
3. **The rider weld would have refused one:** the vine's "pulls 10 ft" as `hook-rider` — "Thorned
   Tendril" already carries a rider with the same trigger. See the departure below.

On the live twelve the pick did what the twelve was written for: **both `interpose` lines (11, 12)
now get Interpose through the pick**, where on 3 December both were written freehand.

## A departure from the work order, and why

The first re-record had the vine's picked `hook-rider` accepted by the template step and then
refused at the rider weld ("duplicate trigger"). The seat ended empty, and the sheet **lost its
row**: today's 20-foot Hooked Tendril was gone with nothing in its place. The order's fallback only
covered a refusal by the template step.

The weld's three structural checks (no attack row to ride; the same trigger already on the host; a
pull or push on a row that holds or is repeated) are now **one function, `riderLanding`**, read both
by the weld (unchanged behaviour: both strict replays exact) and by the pick before a picked rider
is kept. A picked rider the weld would refuse is declined and the seat is fitted from its invented
idea as before. The vine now keeps its row (re-record two).

The seat's other later gates (the trait ceiling, a taken name, pull-through's verb check) are **not**
checked ahead. I wrote and then removed changes for two of them because no test covered them. A
picked row such a gate drops is traced as `pick lost after it was placed:`. **It did not fire on
either forty.**

## Step 0

1. **Which sections each seat places.** The action seat places any section a template renders to
   (Actions, Bonus Actions, Reactions, or a Rider welded to an attack). The trait seat's `shipTrait`
   places only Traits or Reactions; a bonus action handed to it would land in Traits. So rule 2 of 3c
   is limited: the trait seat carries `trait` and `reaction` templates only. This is finding 1 above.
2. **A list of one.** Injected as a third argument to `fitSeat`: the menu is the picked template if
   it is legal; the wide shelf, the composed options, the verb gate and the re-seat paths are
   skipped. A refusal returns at once, before the refusal path writes a gap record, takes the
   closest or calls the freehand writer.
3. **Putting the idea back reproduces today's prompt.** Shown by the test below and by the
   recordings: on GM s21 and s26 the only calls added are the pick and one declined template-step
   call, and the sheet is identical.
4. **The request's own classification.** `mechanic` and `shape` come from the same list the idea call
   is handed (`askMechanic`, `askShape`); `when` and `often` from the clause record
   (`askWhen`, `askOften`).
5. **Nothing else reads the invented idea before the seats** except the body verdicts (read off the
   raw answer). After the action seat, `ideaEffect` is stamped from the idea; a picked row carries
   its template's own effect instead.

**A limit found while building, not in Step 0.** The pick is shown the catalog with taste set aside
(`gmAsked`), so it reaches templates off the creature's usual list. For those the idea call was
never asked the body question, and the existing body check falls back to the template's key words.
In a stub, "teleports short distances" withheld `blink`, whose key is "teleport". I did not touch
that word list or the idea call's prompt (the order freezes it). On GM s22 the question had been
asked and `blink` was offered.

## What was built

- `reskin/pick-from-catalog.mjs`: `buildPickPrompt` (the probe's prompt word for word), `pickMenuLines`,
  `validatePickResponse`, `validatePick` (request number shown, template shown, `exact`, a template
  kept once), `seatPicks` (same request first, then a seat answering none, never another request;
  one pick per seat; only a seat that places that section).
- `reskin/generate.mjs`: the pick call before either seat; `fitSeat`'s `pick` argument; a picked row is
  bound to its request (`clauseId`, `clause`, `clauseBy: 'pick'`, `picked: true`); `interpose`
  offered to the pick without the warden style (the owner's D1); `riderLanding`; the lost-pick trace.
- `scripts/lib/tape.mjs`: a `pick` call family, and the re-key carries it (template lines labelled as
  the template step's, sheet rows as the sort's). `scripts/check-run.mjs`: the scoreboard counts
  answers by a picked catalog row.

## Proof

- **Suite:** 298 suites, 6,220 passed, 26 skipped, exit 0. **Build:** exit 0.
- **Re-record**, each sheet alone, `--only N --live-from miss --record`, both forties: **41 sheets
  gained the pick call, as predicted**:

| | Sheets |
|---|---|
| No request, identical to the tape | 36 |
| Only the pick call added, sheet identical | 37 |
| The pick and one declined template-step call added, sheet identical (GM s21, s26) | 2 |
| Changed: a pick landed (GM s19, canary s03) | 2 |

  **75 of 77 sheets came out identical to their tape.** Installed: the 41 tapes whose calls changed.
- **Strict replays:** GM forty 39 of 39 reproduced EXACTLY; canary 38 of 38.
- **Closing refresh:** no fields changed on either forty.
- **Block by Block** against the 3 December files: GM forty changed only sheet 19; canary none (the
  Owlbear's rows are word for word the same, only the binding moved).
- **Scoreboards:** GM forty 53 asks, 34 answered (24 by receipt or anchor, 3 handed, 6 by the sort,
  **1 by a picked catalog row**), 9 mismatch, 10 open, 8 not a row; canary 36, 26 (19, 2, 4, **1**),
  6, 4, 3. Unchanged in total; one answer on each forty moved to the pick. Blocks with a FAIL: 11
  and 6, unchanged.

### Tests, each seen red with its subject removed

| Subject removed | Went red |
|---|---|
| the `exact` check | a partial pick is kept |
| the "template was shown" check | an unknown template is kept |
| the kept-once check | a template named twice is kept twice |
| "never a seat answering another request" | the seat rule, and the pipeline's not-tried case (2 red) |
| the section check on seats | the trait seat takes a bonus action |
| the early return on a refused pick | a refused pick reaches the freehand writer (the test first stayed green, because the stub's writer writes nothing; it now compares the writer's calls and the whole sheet) |
| the binding of a picked row | the landed row and its ledger entry (2 red) |
| interpose for the pick | interpose is missing from the pick's list |
| "no request, no call" | a pick call with nothing to pick |
| the catch on a failed call | the failed-call test |
| the pick in the re-key | both pick re-key tests |
| the pick reaching its seat at all | 3 pipeline tests |
| the rider pre-flight | a picked rider the weld refuses changes the sheet |

## Every exact pick on the forties (the installed roll)

| Sheet | Request | Template | Outcome |
|---|---|---|---|
| GM s19 Warden Halvek | Now he's bound to the place and can't leave | bound | **landed**, trait seat (unanchored) |
| canary s03 Owlbear | has learned to climb | spider-climb | **landed**, trait seat (the action seat was anchored to the same request but places no trait) |
| GM s20 Lady in the Reeds | Lures people into the water | lure | not tried: the action seat answers "takes the shape…", the trait seat places no action |
| GM s22 scroll-fed familiar | Teleports short distances | blink | not tried: the action seat answers "casts random spells…", the trait seat places no bonus action |
| GM s21 Gorrak | I want him to feel scary when he's low on health | bloodied-fury | refused by the template step (no_fit: "imposes fear … rather than buffing its own attack") |
| GM s26 the vine | pulls 10 ft | hook-rider | declined at the landing: "Thorned Tendril" already carries a rider with the same trigger |

The pick call is live per sheet. The first re-record rolled differently: GM s27 had `riposte` for
"reaction to parry", refused by the template step ("turns a blow aside … instead of striking back"),
and `gaze-aura` for "frightens with a look", which had no free seat because `riposte` had taken it.
One pick per seat in request order is the work order's rule; a declined pick does not hand its seat
on. Fable may want that changed.

### The two landed rows, before and after

**GM s19, Bound.** Before (catalog, answered by the sort): "Halvek is bound to the lighthouse prison.
It can't willingly move more than 120 feet from the lighthouse prison, and it always knows the
direction and distance to the lighthouse prison." After (picked): "…bound to the prison under the
lighthouse…", the same row with the place filled differently. Audit before: none on Bound. After:
**[medium other]** "The binding is stated only as a movement cap with no consequence and no stated
endpoint of the prison…". The catch-up row re-rolled its name ("Lantern Unlit" to "Doused
Lantern") and its complaint (high untrackable to high dead_reference). The ledger is unchanged
except that Bound is credited to the pick.

**Canary s03, Spider Climb.** The text is identical; the climb request is credited to the pick
instead of a receipt. Audit: Spider Climb none before and after. The freehand Cliffside Drop, text
unchanged, drew a new medium complaint when the audit re-rolled.

## Row soundness, before and after

| Writer | Before rows · flagged · serious | After |
|---|---|---|
| Print | 139 · 2% · 0% | 139 · 2% · 0% |
| Body's built-in | 139 · 5% · 1% | 139 · 5% · 1% |
| Catalog (library) | 51 · 55% · 20% | 51 · 57% · 20% |
| One-row writer | 84 · 67% · 25% | 84 · 68% · 25% |
| Catch-up call | 9 · 89% · 44% | 9 · 89% · 44% |

No row changed writer. Each one-point move is the audit re-rolled on the two changed sheets.

## The live twelve

Run once with the batch unchanged. **8 of 12 drew the template the line was written toward** (7 on 3
December):

| | Line | Pick | Drew |
|---|---|---|---|
| 01 | siren, song pulls sailors to the rocks | lure, partial | freehand |
| 02 | marsh light lures travellers off the path | lure, exact; not tried (the action seat was anchored to "a marsh light") | **lure**, by the seat |
| 03 | river maiden calls men into the water | no call (no request was open) | **lure** |
| 04 | bounty hunter finds whoever he has wounded | faultless-tracker, partial | **faultless-tracker** |
| 05 | hound never loses a blood trail | faultless-tracker, partial | freehand |
| 06 | revenant cannot be slowed running down prey | no call (no request was open) | **relentless-pursuit** |
| 07 | juggernaut ignores rough ground when it charges | relentless-pursuit, partial | terrain-walk + freehand |
| 08 | golem charges up for a turn then bursts | wind-up, exact; not tried (seat taken) | **wind-up**, by the seat |
| 09 | storm spirit gathers lightning before it lets go | wind-up, partial | **wind-up** |
| 10 | furnace builds pressure and vents it | wind-up, partial | ground-burst |
| 11 | bodyguard takes blows meant for the one beside him | interpose, exact | **interpose, picked** (Reactions) |
| 12 | shield construct steps in front of its master | interpose, exact | **interpose, picked** (Reactions) |

Audit on the two picked Interposes: 11 drew one high open_ended ("reverses an attack that already
hit, … whether riders carry over"); 12 drew none.

**The run was slow.** Sheets 02 and 09 timed out at 900 seconds with no error: each trace stops at a
model call, and sheet 12 took 970 seconds but finished. Each was re-run alone; 09 finished at 31
seconds, 02 on its second re-run at 375 seconds (its first re-run stopped at the end-of-sheet check,
after the pick had landed). Both re-runs are appended to the blocks file.

## For the plan

1. **The trait seat cannot place an action or bonus-action pick,** and that is what cost the two
   forties picks that would have closed a request (`blink`) or restated one (`lure`).
2. **A declined pick does not hand its seat to the next pick** (GM s27 on the first roll).
3. **The body check's key-word fallback** reaches the pick for templates off a creature's usual list.
4. The seat's later gates other than the rider weld are not checked before a pick is kept; traced,
   not seen.

## Commits

The pick (code, harness, tests); the 41 tapes; the evidence and this report. No deletions: last
round's blocks files are named by the plans. Nothing pushed.
