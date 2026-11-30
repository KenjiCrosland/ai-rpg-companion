# Work order: the pick comes before the invention, and claims its slot

Fable to Opus, 4 December 2026. Continues item 1 of
`plans/DIRECTION-typed-asks-pick-from-the-catalog-2026-11-30.md`. Last round's report:
`scripts/smoke-evidence/HANDOFF-pick-from-the-catalog-2026-12-04.md`. Measured first:
`scripts/smoke-evidence/PROBE-idea-forms-2026-12-04.md`. Read all three before starting.

**Do not start until the owner says go.**

## 1. The problem

Last round added the pick: one call that names a catalog template for each thing the GM typed,
confirmed by the template step. It is sound and it placed almost nothing, because it runs after
the invent call. By then both slots (the action seat and the trait seat) are already invented and
tied to requests, so:

- **Half the exact picks had no seat to go to** (4 of 8 across the forties and the twelve). The
  scroll-fed familiar's "teleports short distances" got `blink`, an exact fit, and nowhere to put
  it: the action seat was answering another request and the trait seat places only Traits and
  Reactions.
- **The other seat re-did the request.** On the twelve's shield construct the pick placed
  Interpose and the trait seat then wrote a second, flagged version of the same ability.
- **A refused pick did not hand its seat to the next one** (the reeve).

**This round moves the pick, and its confirmation, in front of the invent call.** A confirmed pick
claims the seat that can place it. The invent call is then told what is taken: it is not shown the
answered request, it sees the picked row on the sheet, and it is asked only for the seat still free.

## 2. Three decisions in this order that are the owner's

Fable's recommendations. The owner has been told; if they have said otherwise, follow them.

- **D1. The pick's list is built with the body judgement set aside.** Forty-six templates are
  offered only if the creature's body "can do" them, and that judgement rides on the invent call,
  which now comes after the pick. Without it they would fall to a key-word fallback. The pick and
  the template step are the two judges instead. Measured: on the forties the body judgement
  withheld one template the open-catalog probe called exact, `random-ray`, and the template step
  refused that pick 3 times in 3. Every other gate stays (CR, size, movement, how it holds, an
  engine it would double, a row it needs, already on the sheet, the three style gates).
- **D2. A confirmed pick takes its seat outright.** There is no invented idea yet for it to
  displace. This replaces last round's rule about seats "answering another request".
- **D3. When the action seat is taken, the trait the invent call is asked for is tied to a request
  by number.** Today the trait's reply format has no such field (0 of 41 recorded trait ideas
  carry it; see the probe, section 1). This round adds it **only** in the new "action seat taken"
  form. Adding it everywhere is a separate round: it re-rolls 41 sheets.

## 3. What to build

### 3a. The order of calls

1. Everything up to the invent call, as today.
2. **The pick call,** as built, with two changes: it runs here, and its list is built with the
   body judgement set aside (D1). `liveBodyRequirements` already passes an "all true" record to
   `templatesFor`; use the same.
3. **Seats for the kept picks,** in request order, by what each seat can place:
   - a trait template: the trait seat;
   - an action, bonus action or rider template: the action seat;
   - a reaction template: the trait seat if it is free, otherwise the action seat.
   A seat the engine is not going to fit at all cannot be taken (today's conditions, minus the
   two that read the invented idea, which does not exist yet).
4. **The confirmation,** before the invent call: the template step with a list of that one
   template, as built last round. For a rider, `riderLanding` is asked here too. If either refuses,
   the seat is released and **the next kept pick that fits that seat is tried**.
   The step's answer is kept. When the seat is placed later it is placed from that answer: **one
   template-step call per confirmed pick, never two.**
5. **The invent call:**
   - **No confirmed pick: today's prompt, string for string.** This is the main proof.
   - Otherwise: the confirmed requests are left out of the numbered list (the rest renumbered);
     each picked row is shown after the sheet, one line, `- [Section] Name: text`; and only a free
     seat is asked for.
     - Trait seat taken: the existing no-trait form (`wantTrait: false`).
     - Action seat taken: a new form. Use the probe's wording (`withSeatTaken` in
       `scripts/probe-idea-forms.mjs`): BUILD THIS says the action seat is already filled by the
       named row and to invent only the trait; the reply format holds the trait alone, with the
       request-number field (D3).
     - Both taken: the call is still made, in the no-trait form, because the body judgements ride
       on it. Its action idea is not used.
6. **The seats.** A taken seat is placed from the kept answer by the code that places any seat's
   template. A free seat is fitted from its invented idea as today.

### 3b. What goes

Last round's anchor rule in `seatPicks`, and the fallback "put the invented idea back": a seat with
a confirmed pick has no invented idea. If a later gate drops a picked row, the existing trace
`pick lost after it was placed:` says so. It is a stop rule here (section 9).

### 3c. The recording harness

No new call family. The invent prompt now carries a picked row's text on a sheet with a pick, and
the invent call is not carried by the re-key: say so in the comment above `ROW_LINE`.

## 4. Step 0: trace before building, and report

1. **How to get the pick and the confirmation above the invent call.** The template step
   (`fitSeat`) is defined below it. Either lift what a pick's confirmation needs, or move the
   invent call down to just above the seats. Report what each would move, what reads the invent
   call's output between the two points (the body judgements, the engulf row they can shed,
   `monsterVerdicts`), and which you chose.
2. **That the kept answer can place the row later** without a second call, and that the prompt the
   confirmation sends does not depend on anything that changes between the two points (the trait
   seat's concept text is masked by words the action seat "spent"; before the invent call nothing
   is spent).
3. **Which seats exist before the invent call is known.** Today's two conditions that read the
   invented idea (`ideasT?.action`, `ideasT?.trait`) go; say what the rest are on a print body, a
   plain print body and a body with an imposed action.
4. **That a tied trait idea binds its row.** `parseIdeas` reads the number on a trait; confirm the
   trait seat's row then carries the request the way the action seat's does.
5. **What a picked row replaces.** The action seat's row stands in for the body's signature slot.
   On the familiar a bonus-action teleport will sit where a recharge burst sits today. Report
   what the value check says of it and whether the sheet's damage budget is otherwise touched.

If any of these cannot be done as written, stop and report before building.

## 5. Tests, each seen red with its subject removed

- the pick's list holds a template whose body question nobody has answered, and an ordinary seat's
  list on the same sheet still does not;
- a trait pick goes to the trait seat; an action, bonus-action and rider pick to the action seat;
  a reaction pick to the trait seat when it is free and to the action seat when it is not;
- when the template step refuses a pick, the next kept pick that fits the seat is tried;
- a rider the weld would refuse is not confirmed;
- with no confirmed pick, the invent prompt equals today's, string for string;
- with the action seat taken: the picked request is not in the list, the picked row is shown, only
  the trait is asked for, and the trait's reply format carries the request number;
- with the trait seat taken: only the action is asked for;
- a confirmed pick costs exactly one template-step call, and its row is on the sheet, bound to its
  request;
- a trait idea that names a remaining request binds its row to that request;
- last round's tests for what is unchanged still pass; those for the anchor rule and the
  put-back are removed with their subject, and the report says which.

## 6. The order of work

1. Step 0, reported.
2. Build, tests, suite, build.
3. **Re-record, each sheet alone:** `--only N --live-from miss --record`, both forties. Install
   every tape whose calls differ.
4. Both strict replays, the closing refresh by `scripts/refresh-recording.mjs` (it takes a freshly
   recorded folder: a `--pass-through --record` replay writes one and nothing goes live).
5. Both blocks files and both lints, Block by Block against `BLOCKS-gm40-pick-2026-12-04.md` and
   `BLOCKS-the-forty-pick-2026-12-04.md`.
6. `scripts/measure-row-soundness.mjs`, before and after.
7. The live twelve (section 8).

No edits under `src/` while a live run is going.

## 7. The numbers I expect, stated before the build

- **The 41 sheets with a request roll the pick again,** live: its list is longer now. The other 36
  are untouched.
- **A sheet with no confirmed pick is identical to its tape,** apart from the pick call and any
  refused confirmation. Two recorded refused confirmations (GM s21, s26) may go or stay.
- **Sheets where a pick is confirmed: 3 to 7.** From the recorded picks: GM s19 (`bound`, trait
  seat), s20 (`lure`, action seat), s22 (`blink`, action seat); canary s03 (`spider-climb`, trait
  seat). Possible: GM s27 (`gaze-aura`). Expected refusals: s21 `bloodied-fury` by the template
  step, s26 `hook-rider` at the weld check. A sheet outside this list is reported with its request,
  template and row.
- **On those sheets the free seat is tied to another request.** The probe says the Lady's trait goes
  to "turns to mist when hurt" (open today) and the familiar's to "hates being looked at" (open
  today) or the scrolls.
- **What a sheet may lose.** The familiar's recharge burst (`wind-up`, credited today with "eating
  spell scrolls for 50 years") gives its seat to the teleport. Name every request that was
  answered and is not.
- **Scoreboards.** GM forty today: 53 asks, 34 answered, 9 mismatch, 10 open. I expect answered 35
  to 38 and open 7 to 9. Canary (36, 26, 6, 4): unchanged, give or take one.
- **Soundness by writer.** Catalog rows up by two or three. The flagged rate of rows that answer a
  typed request should not rise.

## 8. A live twelve

`scripts/smoke-batches/template-twelve.json`, once, live, unchanged, reading against
`BLOCKS-template-twelve-pick-2026-12-04.md`. For each sheet: what the pick named, which seat it
claimed, whether the template step took it, what the free seat was asked for and tied to, the rows,
and the audit's defects on them. On 4 December 8 of 12 drew the template the line was written
toward. Sheets 02 (`lure`) and 08 (`wind-up`) had an exact pick with no seat; both should now be
placed by the pick. Sheet 12 should no longer carry a second version of Interpose.

## 9. Stop rules

Stop and report at the top if:

1. A Step 0 item cannot be done as written.
2. A sheet with no confirmed pick differs from its tape in its sheet, or in any call other than
   the pick call and a refused confirmation.
3. More than nine sheets across the two forties have a pick confirmed.
4. Either forty's answered count falls or its open count rises.
5. The number of blocks with a FAIL rises on either forty (11 and 6 today).
6. `pick lost after it was placed:` appears on either forty or the twelve.
7. A fix seems to need a word, phrase or list in code to decide what the GM meant.

## 10. What to report

`scripts/smoke-evidence/HANDOFF-pick-before-the-invention-2026-12-05.md`, with both blocks files,
both lints and the twelve's blocks file:

- Step 0's five answers;
- suite, build, both strict replays, the refresh; each test and what removing its subject did;
- **every pick the call named exact on the forties:** sheet, request, template, the seat it
  claimed, whether the template step took it and its reason if not. For a template with a body
  requirement, the invent call's later judgement of it where it gave one;
- **for every changed sheet:** its rows and its ledger before and after, word for word; what the
  invent call was asked for and what it tied the free seat to; the audit's defects before and
  after. Fable reads whether each row does what was typed; do not score that yourself;
- how many sheets were identical to their tape;
- both scoreboards, `measure-row-soundness` before and after;
- the twelve;
- the commits. Nothing pushed.

## 11. Not in this round

- **The request number on the trait's reply in the ordinary two-seat form** (D3's wider half). The
  probe says it ties the trait to a second request 32 times in 32; it re-rolls 41 sheets and is its
  own round.
- New templates, sibling shapes, the families the catalog lacks.
- A third pick on a sheet. It goes on to the sort and the catch-up call as today.
- The rider weld refusing a pull on a row that already grapples (the vine).
- Print's own rows as an answer ("reaction to parry" is print's Parry).
- The re-roll of a saved row (`rerollCatalog`).
- **Known cost, accepted:** on a sheet with a confirmed pick the invent prompt carries that row's
  text, so rewording that template sends the sheet live from the invent call.
