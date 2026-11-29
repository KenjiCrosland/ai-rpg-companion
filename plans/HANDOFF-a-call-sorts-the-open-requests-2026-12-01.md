# Work order: a call sorts the typed requests that have no row

Fable to Opus, 30 November 2026. Branch `statblock-enhancments-part-2`.
Evidence: `scripts/smoke-evidence/PROBE-sort-open-requests-2026-12-01.md`
(script `scripts/probe-sort-open-requests.mjs`), and Opus's report
`scripts/smoke-evidence/HANDOFF-catalog-edits-2026-12-01.md`.
Direction this serves: `plans/DIRECTION-typed-asks-pick-from-the-catalog-2026-11-30.md`.

**Do not start until the owner says go.**

## 1. The problem

After the two signature slots, one catch-up call (the "repair" call) writes rows for typed requests
that still have none. Which requests it is handed is decided by two crude steps, at
`generate.mjs` ~9058:

1. **A word match.** A request counts as already answered if any of its words shares a four-letter
   start with a word in a catalog row's text, a row's name, or a template's key list (`claimedBy`).
2. **A cap.** The first two survivors, in typed order, are handed over (`.slice(0, 2)`).

Measured on both forties: of 35 typed requests still open at the end, **8** were ever handed to the
catch-up call, **10** were cut by the cap and **15** were hidden by the word match.

- "reaction to parry" was never handed to any writer.
- On the wizard's cat the two places went to "I need the thing that's been living in the library"
  and "a cat". "Teleports short distances" was cut.
- It is why the last round stopped: rewording the lure template made it "answer" the Lady in the
  Reeds' "takes the shape of whoever the victim misses most" through "takes" and "most". Any
  catalog rewording moves this filter. The catalog cannot be edited safely while it stands.

This is a word rule deciding whether a row answers a request. CLAUDE.md says to replace it with a
call field.

## 2. What was measured before writing this

**One call sorts them well.** 24 sheets, 48 requests with no row tied to them, three rolls each,
no example in the prompt. 39 of 48 got the same answer on all three rolls. Among those:

| Answer | Requests | Right |
|---|---|---|
| Already on the sheet, naming the row | 6 | 6 of 6; the named row exists every time |
| Not something a row can do | 16 | 16 of 16 reasonable |
| Needs a row | 17 | 16 right; one is strict ("pulls 10 ft" where the sheet pulls 20) |

It corrected my own hand sort: "I want him to feel scary when he's low on health" is answered by
Snarling Commands (extra damage while Bloodied), which the ledger and I both had as missing.

## 3. Step 0: read before changing anything

Write the answers at the top of the report and go on, unless one trips a stop rule.

1. **Every reader of `claimedBy` and `claimedWords`.** This order replaces their use in choosing
   what the catch-up call is handed. If anything else reads them, list it and leave it alone.
2. **What "tied to a row" means at that point in the pipeline.** The ledger's join is the
   definition: a row whose `clause` is the request's text, or whose `clauseId` / `clauseIds`
   holds its id. Confirm rows carry those by the time the catch-up step runs. Say what a welded
   rider leaves behind (the comment above `claimedWords` says it adds no row).
3. **What the catch-up call's own `answered` and `unplaced` answers already do** (`repairCredited`,
   `repairProse`). The sort's "on the sheet" and "not a row" should end in the same two places.
   Do not build a third.

## 4. The build

### Part A: the sort call

A new module `reskin/sort-asks.mjs`, the shape of `print-changes.mjs`: a prompt builder and a
validator.

**Who is sorted.** The requests the catch-up step considers today (the same kinds by path, not the
head, not an absence) that have **no row tied to them** by the join in Step 0 item 2. Identity, not
words. If there are none, no call is made.

**`buildSortPrompt({ name, cr, typed, rows, requests })`** is `buildPrompt` from
`scripts/probe-sort-open-requests.mjs`, moved unchanged. Do not add an example and do not reword
it. `rows` are the sheet's rows at that moment, each with its section and its text cut at 420
characters as the probe cut it.

**`validateSort(answer, { rows, requests })`** returns one verdict per request:

| The call says | Kept only if | Otherwise |
|---|---|---|
| `on_sheet` with a row | the named row is on the sheet (name without its bracketed suffix, any case) | the request `needs_row` |
| `not_a_row` | as answered | |
| `needs_row` | as answered | |
| nothing for that number, or anything unreadable | | the request `needs_row` |

A failed call sorts every request `needs_row`. That is today's behaviour without the word match,
so generation never fails and never gets worse than no sort.

### Part B: what each verdict does

- **`on_sheet`.** The named row is tied to the request (its id joins the row's `clauseIds`) and the
  bond is marked as the sort's, so it can be counted apart. The request is not handed on. The
  ledger then reads it answered.
- **`not_a_row`.** It goes where the catch-up call's own "this is flavour" answers go today (Step 0
  item 3) and is not handed on. On the ledger it is its own status, counted on its own line, not
  an open ask.
- **`needs_row`.** These, in typed order, are what the catch-up call is handed. **The cap of two
  stays this round.** Any beyond two are traced, and on the ledger read open with the reason
  `not-reached`, so the cost of the cap can be seen.

### Part C: the word match goes

`claimedBy`, `claimedWords` and `unplacedWords` no longer decide what the catch-up call is handed.
If Step 0 item 1 finds no other reader, delete them. Do not leave them as a fallback: the fallback
for an unanswered sort is "needs a row".

### Tests, each seen red with its subject removed

1. The validator: each row of the table in Part A.
2. Through the pipeline, a sheet with a catalog row whose **text shares words with an unanswered
   request**: the request still reaches the catch-up call. This is the Lady in the Reeds, and it
   must be red on today's code.
3. Through the pipeline: an `on_sheet` verdict ties the row and the ledger reads the request
   answered; the catch-up call is not handed it.
4. Through the pipeline: `not_a_row` requests are not handed on, and a real request typed after
   them is. (The wizard's cat: "a cat" does not take a place; "Teleports short distances" does.)
5. A failed or unreadable sort hands on every unanswered request, first two, as today.
6. More than two `needs_row`: two are handed on, the rest read `not-reached`.

### Recordings

A new call family (`sort`), so the harness needs it registered.

- A sheet with no unanswered request makes no call and must reproduce its tape exactly.
- Every other sheet is re-recorded alone, `--only N --live-from miss --record`, from the sort
  call. Where the sort hands the catch-up call different requests, that call goes live too, and so
  do the audit and the 2014 conversion after it. Rows written before the catch-up step are served
  from the tape.
- Then the closing refresh.

## 5. The numbers I expect, stated before the build

- The probe found 24 sheets with an unanswered request. Mid-pipeline the count may differ; report it.
- **The catch-up call runs about as often as today** (15 runs now). It stops running on sheets
  whose only leftovers are not abilities, and starts on sheets the word match hid. So the number
  of freehand rows should stay near today's 9. If it rises past 14, say so at the top.
- **Requests credited to a row already on the sheet:** about 6 (Charm, difficult terrain,
  restrained while grappled, the two spells, Gorrak's Bloodied trait).
- **Requests read as not a row:** about 16.
- **The catch-up call is handed real abilities:** parry on the ghost knight; teleporting and random
  spells on the cat; the ring of keys and the lantern on Warden Halvek.
- **Open asks fall.** GM forty: 26 open now. Canary: 9.

## 6. Stop rules

Stop and report at the top if:

1. Step 0 item 1 finds `claimedBy` deciding something else that this would change.
2. A sheet with no unanswered request does not reproduce exactly.
3. A re-recorded sheet loses a row that answered a typed request, and the sort did not say the
   request was on the sheet or not a row. (Name the sheet and the verdict either way.)
4. An `on_sheet` verdict names a row that plainly does not do the thing. Print the request and the
   row. One or two across both forties is a finding; more is a stop.
5. The fix seems to need a word, phrase or list in code to decide what the GM meant.

## 7. What to report

`scripts/smoke-evidence/HANDOFF-sort-open-requests-2026-12-02.md`, with both blocks files and both
lints:

- Step 0's three answers.
- Suite, build, both strict replays, the closing refresh.
- Each test seen red, and what was removed.
- **Every sort verdict on both forties, off the trace:** the request, the verdict, the row named.
- **What the catch-up call was handed, before and after, per sheet,** and what it wrote.
- Both scoreboards before and after, with the new lines (credited by the sort; not a row;
  not reached).
- `node --import ./scripts/alias-loader.mjs scripts/measure-row-soundness.mjs` before and after: rows by
  writer and how often the audit flags them. More freehand rows flagged is expected to show here;
  report it plainly.
- Every sheet whose rows changed, Block by Block.
- The commits. Nothing pushed.

## 8. Not in this round

- **The held template fixes** (`scripts/smoke-evidence/PATCH-catalog-text-held-2026-12-01.diff`).
  They land in a small order of their own once this is accepted, with the re-key Opus built. Two
  changes at once would hide which one moved a sheet.
- **Naming a template in the sort.** The next step of the direction: the same call also says
  whether a catalog template already does the thing. Not now.
- **Raising the cap of two,** and **a sounder catch-up writer.** The rows this call writes are
  flagged by the audit as often as any; this round only aims it at real requests.
- **Snare's missing article** (Opus was right to leave the frame alone: the fill owns it).
- Still parked: herd's wording until print's spell text can be checked; the Mimic and the other
  size cases; the spider's Web Walker; the dragon's header immunities; the pixie; s07's dwarf; the
  facts call; the armour reader and a victim's armour; the whole-batch recorder bug; the two lint
  rules that misread good sheets; a very short quote refused by the engine's quote rule.
