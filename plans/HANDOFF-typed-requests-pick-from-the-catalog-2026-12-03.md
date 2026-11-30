# Work order: a typed request picks from the catalog before anything is invented

Fable to Opus, 3 December 2026. Item 1 of
`plans/DIRECTION-typed-asks-pick-from-the-catalog-2026-11-30.md`.
Measured first: `scripts/smoke-evidence/PROBE-pick-first-2026-12-03.md`. Read both before starting.

**Do not start until the owner says go.**

## 1. The problem, and what this round does about it

The catalog holds 114 templates: fixed, proofed rules text. When a GM types an ability the
catalog has, the sheet should get the catalog's row. Often it does not, because of the order the
engine works in. It **invents** an ability first (the idea call) and asks afterwards whether a
template matches the invention (the template step, `fitSeat`). On the live twelve of 3 December,
five of twelve lines written toward a template missed it:

- **The template was never offered** (2 sheets). The list a seat is shown is chosen from labels on
  the invented idea. A golem that "charges up for a turn and then bursts" had its idea labelled a
  trait, so `wind-up`, an action, was not on the list.
- **The template was offered and declined** (1 sheet). The invention had grown extras the template
  does not have.

A freehand row is then written instead, and freehand rows are flagged by the end-of-sheet audit
67% of the time against the catalog's 55% and print's 2%.

**This round adds one call, the pick,** which is shown the GM's own requests and the whole legal
catalog and names a template for each request, or none. A template it calls an exact fit is put
to the existing template step, which is the second judge and also supplies the row's name and
fills. If both agree the catalog row takes a seat. If either says no, the sheet is built exactly
as it is today.

**Honest size.** On the two forties the probe finds about four requests this moves onto a catalog
row, two of which have no row at all today. The catalog holds a template for roughly one typed
request in eight. This round is the plumbing that makes every later template count; adding
templates comes after it.

## 2. Two decisions in this order that are the owner's

Both are Fable's recommendation. The owner has been told; if they have said otherwise, follow them.

- **D1. `interpose` is offered to the pick on any body.** Today it needs the warden style. Its text
  was fixed on 3 December and no longer names "a creature that it guards", so the gate protects
  nothing in the text, and the owner's ruling of 5 November is that taste stands down when the GM
  asks. Only the pick's list changes. `ward-retaliation` stays gated: its text still names a
  guarded creature. `volley-order` stays gated: not measured.
- **D2. A picked template may take a seat whose invented idea answers no request** (a surprise
  row). What the GM asked for outranks a surprise. A pick never takes a seat whose idea is anchored
  to a *different* request.

## 3. What to build

Names below are the code's own; find each by name, the line numbers move.

### 3a. The pick call

New module beside `reskin/sort-asks.mjs`, with `buildPickPrompt`, `validatePickResponse` (the
shape, for the retry loop) and `validatePick` (the engine's checks, below).

- **The prompt is the probe's.** Start from `buildPickPrompt` in `scripts/probe-pick-first.mjs`
  and keep its instructions word for word: it is the wording that was measured. No example.
  Its opening line must be its own, so `familyOf` cannot take it for the sort's.
- **Requests:** the same list the idea call is handed, `openClausesT` (each one's `handed` text).
  If the list is empty, the call is not made.
- **Rows shown:** the sheet so far, each row with its text, in the form `rowsForSort` prints.
- **Templates shown:** `templatesFor({ ...ctxT, section: null, trigger: null, gmAsked: true })`,
  filtered by the same test a seat uses to drop a template the sheet cannot render or already has
  (`legalT` in `fitSeat`), plus `interpose` per D1. Printed with `templateMenuLines` and **no idea**,
  so no line is marked or ordered by an invention.
- **When:** after the idea call has returned, so the body verdicts it carries are in `ctxT`, and
  before either seat is fitted. **The idea call and its prompt are not touched.**
- **A failed or unreadable answer is no picks.** It can never fail a generation.

### 3b. What the engine checks (`validatePick`)

The call judges; code only validates. A pick is kept when all of these hold:

1. its request number is one of the requests shown;
2. its template id is one of the templates shown;
3. its fit is `exact`. `partial` and `none` are never acted on.

A template named for more than one request is kept once, for the earliest request.

### 3c. Which seat a kept pick is tried in

There are two seats, fitted at the two `fitSeat` call sites (`'action'`, then `'trait'`). A seat
the engine is not going to fit (`printPlain`, an imposed action, no trait idea) cannot be taken.
For each kept pick, in request order:

1. If a seat's invented idea is anchored to **the same request** (`idea.clause`), the pick is
   tried in that seat.
2. Otherwise, if a seat's idea is anchored to **no** request, and the seat can carry a template of
   that section, the pick is tried there.
3. Otherwise it is not tried. Trace why.

One pick per seat. A pick never adds a row beyond the seats.

### 3d. The second judge: the existing template step

For a seat with a pick, run the existing template step with:

- the idea replaced by the GM's request: its text is the request, its `clause` is the request,
  and its section, trigger and effect are the picked template's own declared cells;
- a list of exactly one template, the picked one;
- the "already classified" lines (`asked`) taken from **that request's** own record, not from the
  seat's invented idea.

Then:

- **It takes the template:** the row is placed by the code that places any seat's template today,
  bound to the request by the request's id. Mark the row (a field, for example `picked: true`)
  and trace `picked from the catalog:` with the request, the template id and the row name.
- **It declines:** put the invented idea back and fit the seat exactly as today. The prompt of that
  fit must then be the same string as today's, so a recording serves it and the sheet comes out as
  it does now. Trace `pick declined:` with the request, the template and the reason given.

### 3e. The recording harness

- `scripts/lib/tape.mjs`: a `pick` family in `CALL_FAMILIES`, and in `ROW_LINE` with the template
  step's label, so a reworded template carries a recorded pick the way it carries a recorded
  template step.
- `scripts/check-run.mjs`: the scoreboard also prints how many answered requests are answered by
  a picked catalog row.

## 4. Step 0: trace before building, and report what you find

1. **How a seat's idea becomes a row.** Follow one sheet's trace from `signature idea` to the row.
   Confirm a seat can be handed an idea whose section differs from the seat's name and that the row
   lands in the template's own section (GM s22's trait seat wrote a row into Reactions; the
   twelve's sheet 08 carried a trait idea in the action seat). If a seat cannot carry some
   sections, say which, and rule 2 of 3c is limited to what it can.
2. **That a list of one works.** The template step builds its list from several sources (`menu`,
   `wide`, the pool). Find where a list of exactly one, already chosen, has to be injected so none
   of them widens it.
3. **That putting the idea back reproduces today's prompt,** on a recorded sheet, as a string
   comparison.
4. **Where the request's own `asked` lines come from** (`askMechanic`, `askShape` on the clause
   record).
5. **That nothing else reads the idea call's output for a seat before the seats are fitted** in a
   way a replaced idea would break (the body verdicts are read off the raw answer and are not
   affected).

If any of these is false, stop and report before building.

## 5. Tests, each seen red with its subject removed

- the pick prompt lists the requests and the templates and contains no invented idea;
- no open request, no pick call; a failed pick call, the sheet is built as today;
- an unknown template id, a request number out of range, a `partial` and a `none` are not picks;
- a template named for two requests is kept once;
- a pick is tried in the seat anchored to the same request; in an unanchored seat when none is;
  and not at all when both seats are anchored to other requests;
- when the template step declines, the seat's next prompt is today's prompt, string for string;
- `interpose` is in the pick's list on a body without the warden style, and still absent from an
  ordinary seat's list on that body;
- a row placed by a pick is bound to its request and marked;
- the re-key carries a pick prompt when only a template's wording differs, and not when a
  template line is added or removed.

## 6. The order of work

1. Step 0, reported.
2. Build 3a to 3e with their tests. Suite, build.
3. **Re-record, each sheet alone:** `--only N --live-from miss --record`, both forties. Install
   every tape whose calls differ, not only those whose sheet changed (last round's lesson).
4. Both strict replays, the closing refresh by `scripts/refresh-recording.mjs`.
5. Both blocks files and both lints, compared Block by Block against
   `BLOCKS-gm40-template-fixes-2026-12-03.md` and `BLOCKS-the-forty-template-fixes-2026-12-03.md`.
6. `scripts/measure-row-soundness.mjs`, before and after.
7. The live twelve (section 8).

No edits under `src/` while a live run is going.

## 7. The numbers I expect, stated before the build

- **41 sheets on the two forties gain one recorded call** (GM 21, canary 20: the sheets that hand
  the idea call at least one request). The other 36 replayable sheets are untouched.
- **A sheet with no pick that both judges accepted is identical to its tape,** apart from the
  added pick call and, where a pick was tried and declined, that one extra template-step call.
  This is the main proof. It holds on roughly 34 to 38 of the 41.
- **Sheets where a pick lands: 3 to 7.** The candidates, from the probe: GM s19 (bound), s20
  (lure), s21 (bloodied-fury), s22 (blink), s26 (hook-rider), s27 (gaze-aura); canary s03
  (spider-climb). On s19, s20 and canary s03 the template is the one the sheet already has; the
  row may come back with another name. A sheet outside this list is not a failure: report its
  request, the template and the rendered row.
- **Scoreboards.** GM forty today: 53 asks, 34 answered, 9 mismatch, 10 open, 8 not a row. I expect
  open 8 to 10 and answered 34 to 36: "teleports short distances" and "pulls 10 ft" are open today
  and are the two a pick can close. Canary (36, 26, 6, 4, 3): unchanged, give or take one from the
  re-roll of s03. A changed sheet re-rolls its sort, catch-up call and audit, so a count can move
  by chance; name the sheet and the row for every move.
- **Soundness by writer.** One-row-writer rows down by about two, catalog rows up by about four.
  The flagged rate of the rows that answer typed requests should not rise.

## 8. A live twelve, for the owner and Fable to read

Run `scripts/smoke-batches/template-twelve.json` once, live, unchanged, so it reads against
`BLOCKS-template-twelve-2026-12-03.md`. A reading instrument, not a gate. For each sheet: what the
pick named and called it, whether the template step took it, which template the sheet drew, the
row, and the audit's defects on it. On 3 December seven of twelve drew the template the line was
written toward. The probe says sheets 08 (`wind-up`) and 11 (`interpose`) should join them.

## 9. Stop rules

Stop and report at the top if:

1. A premise in Step 0 is false.
2. A sheet where no pick landed differs from its tape in its sheet, or in any call other than the
   added pick call and a declined pick's template-step call.
3. More than nine sheets across the two forties have a pick land. The probe says three to seven;
   more means the pick is looser inside the engine than it measured.
4. Either forty's answered count falls or its open count rises.
5. The number of blocks with a FAIL rises on either forty (11 and 6 today).
6. A fix seems to need a word, phrase or list in code to decide what the GM meant.

## 10. What to report

`scripts/smoke-evidence/HANDOFF-pick-from-the-catalog-2026-12-04.md`, with both blocks files, both
lints and the twelve's blocks file:

- Step 0's five answers;
- suite, build, both strict replays, the refresh; each test and what removing its subject did;
- **every pick the call named exact on the forties, landed or not:** sheet, request, template,
  whether the template step took it and its reason if not, the seat, and for a landed pick the row
  before and after, word for word, with the audit's defects on each. Fable reads whether each
  template does what was typed; do not score that yourself;
- how many sheets were identical to their tape;
- both scoreboards, `measure-row-soundness` before and after;
- the twelve;
- the commits. Nothing pushed.

## 11. Not in this round

- New templates, sibling shapes (an on-hit version of an action template) and the families the
  catalog lacks. They are the next rounds and are what this one makes worth doing.
- A third pick on a sheet, or a pick with no seat free. Such a request goes on to the sort and the
  catch-up call as today.
- Print's own rows as an answer ("reaction to parry" is print's Parry). The pick is shown the
  catalog only.
- The re-roll of a saved row (`rerollCatalog`), which builds its own context.
- `ward-retaliation`'s "a creature that the creature guards", the lure's default duration, and
  "immune to this creature's lure".
- **Known cost, accepted:** the pick prompt lists the catalog, so adding a template later sends the
  pick live again on every sheet with a request. The template step already has this cost.
