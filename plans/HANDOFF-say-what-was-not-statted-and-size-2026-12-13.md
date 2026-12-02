# Work order: say what was not statted, and a typed size survives a printed body

Fable to Opus, 13 December. **Do not start until the owner says go.** The owner's words: "this is it.
we don't have to be perfect. we just need to be better." This is the last generator round before the
maker. Two parts, neither changes a prompt, neither adds a call. Build this before
`plans/HANDOFF-generator-relaunch-release-1-2026-12-13.md`.

Read first:
- `scripts/smoke-evidence/CRITIC-gm40-fable52-2026-12-13.md`: a cold read of the GM forty by a fresh
  Fable 5.2 critic. 6 Keeper, 14 Runs, 12 Tweak, 7 Fix.
- `scripts/smoke-evidence/HANDOFF-damage-names-report-2026-12-13.md`: last round.

## 1. Why

The critic's numbers are level with November's. Its main finding, on 12 of 39 sheets: **the thing the
GM asked for is not on the sheet as a rule, and often a name makes it look as if it is.** A pixie thief
whose "Filch" only frightens. An "invisible hunter" that is not invisible. All seven of its Fix
verdicts are of this kind.

Fable first thought the generator did not know it had missed. **That was wrong, and the measurement
that showed it is the basis of Part 1.** The engine already asks, on a call it already makes (the
credit check of 8 December, `generate.mjs` near line 9600), whether the finished sheet does each thing
the GM typed. Across both forties the final judge found 36 requests not fully answered. Of those:

| | Requests |
|---|---|
| The engine's own check had said "part" or "no", with what is missing in plain words | 30 |
| The engine's ledger held it open at the end | 15 |
| Named by either | **31 of 36** |

The check's words on the pixie: "nothing steals an object". On the hunter: "Umbral Step only lets it
Hide in dim light or darkness". The engine acts only on "no", by reopening the request for the catch-up
writer, which then often writes nothing ("the answer held no rows") or something weak. A "part" changes
nothing, and nothing is ever shown to the GM.

So the sheet cannot yet be made to answer every request, but **it can say plainly what it did not
do**, from answers the engine already holds. That is the owner's ruling of 13 November, never built: a
request with no effect becomes one line on the card naming what was not statted. It is also his release
gate's second question: whatever the page says about a sheet is true.

## 2. Part 1: the "not fully statted" line

### Build

1. **Keep the credit check's answers.** Today only its counts are traced and only a "no" is used. Keep
   each request's verdict and its `missing` words to the end of the pipeline.
2. **One pure function builds the list** at the end of the pipeline, from three things the engine
   already has: the final ledger, the credit check's verdicts, and the finished rows. A request is listed
   when either holds:
   - no row is tied to it at the end (the ledger's open kinds: never written, not reached, judged not
     done, reopened and not answered);
   - the credit check judged it "part", and no row was written for it afterwards.

   Never listed: a request the sort judged "not something a row can do", the creature's head or a
   descriptive clause, a lack ("can't…", "no…"), and a request with a "yes".
3. **Each entry is the GM's own words and what is missing:** the request quoted exactly as typed, and
   the check's `missing` text where it has one. The `missing` text is the model's and is shown to the
   visitor, so validate its form and judge nothing: one sentence, plain text, at most 140 characters;
   otherwise show the request alone.
4. **At most four entries.** Open requests first, then "part".
5. **It is saved on the sheet** (under `generation`), so a sheet opened from the library still shows
   it. Editing the sheet does not change it in this order.
6. **It shows under the card**, where the page already prints one-line notes about a result (the
   Product Identity note and the language note in `StatblockGenerator.vue`, `sb24-stage-note`), on both
   editions. Proposed copy, the owner's to change:
   - one entry: **Not fully statted: "steals one thing and runs". Nothing steals an object.**
   - several: the lead-in once, then one line each.
   Matter-of-fact; no apology. It is not part of any export.
7. **The harness's rendered block must carry it**, so a blocks file and a critic see what a visitor
   sees. Check how the block is captured and include the note.
8. Trace one line per sheet: how many were listed, and each request with where it came from.

### Not in this order

Acting on "part" by reopening the request. It would send more requests to the catch-up writer, whose
rows are the weakest on the sheet. Measure it another day.

## 3. Part 2: a printed body's size stands only near print's CR

**Traced.** On a printed body, print's size overrules the size the identity call gave
(`generate.mjs`, "the print BODY brings its size", from the day a Medium Wight came out Large). Every
saved case, 8 distinct prompts:

| Sheet CR against print's | Typed | Call's size | Print's size | Right one |
|---|---|---|---|---|
| far (9 against 2) | "Mimic — but it's a whole house" | Huge | Medium | the call's |
| far (6 against 0) | "…a cat… Now it's the size of a horse" | Large | Small | the call's |
| far (5 against 1) | "solo boss… a giant toad with a crown" | Huge | Large | the call's, or either |
| far (3 against 1/4) | "a frost wolf whose bite slows its prey" | Large | Medium | the call's, or either |
| far (9 against 6) | "wyvern rider knight, mounted…" | Medium | Large | print's: the mount's |
| near (20 against 21) | "an archlich enthroned on a sun of bone" | Large | Medium | print's |
| near (1 against 1) | "Dire Wolf — with a frost-rimed hide" | Medium | Large | print's |
| near (5 against 5) | "a troll with claws like scythes" | Huge | Large | print's |

Build: **print's size overrules the call's only when the sheet stands near print's CR**
(`nearPrintCr`, the test last round's price pass now uses for print's numbers). Away from it, the
call's size stands. **The mounted style keeps print's size**, because the body is the mount. By the
table that is right on 8 of 8 against today's 4 or 5.

Everything that reads size afterwards follows as it already does (the hit die, a grapple's size limit,
the Mimic's Shape-Shift sentence is print's and stays). Report what moved on each sheet.

Expected on the forties: GM s14 (the Mimic, Huge), s22 (the familiar, Large), s39 (the toad, Huge). No
canary sheet.

## 4. Tests: the categories, for the owner's approval with this order

No test asserts on copy or on prompt text.

1. **The list builder, on values:** an open request is listed; a "part" is listed with its words; a
   "part" that a later row answered is not; a "yes", a "not a row" request, a lack and the head are
   not; five candidates return four, open ones first; a `missing` text that is too long or holds markup
   leaves the request alone.
2. **The known-bad sheets, replayed from their tapes:** GM s06 (the pixie) ends carrying "steals one
   thing and runs" with the check's words; GM s31 (the hunter) carries its request; GM s04 (Tobias,
   all "yes") carries nothing. Each red with the list builder removed.
3. **Size, on the finished sheet:** the Mimic at CR 9 is Huge and at CR 2 is print's Medium; the
   mounted wyvern rider keeps Large; the Dire Wolf at print's CR keeps Large. Red with the rule removed.
4. **End to end (Playwright, mocked):** a sheet with a listed request shows the note, and still shows
   it when reopened from the library; a sheet with none shows no note.

## 5. How it is judged

- The suite, the build, `npm run test:e2e:mocked`.
- **Replay both forties.** No prompt changed, so every call should be served from its tape except on
  the three sheets whose size changes; re-record those alone. **On every other sheet the only
  difference from last round's blocks is the new note and its saved field.**
- Counts on both forties: sheets with a note, entries listed, and for each of the 36 requests the
  final judge did not pass, whether it was listed. Fable's measurement says 31.
- Blocks and CHECK files for both forties, and a short report.
- **Then Fable, not Opus:** the same cold critic reads the new GM forty once more. That read closes the
  generator work whatever it says.

## 6. Stop and report instead of pressing on if

1. Any sheet other than GM s14, s22 and s39 changes an ability, a number or a header line.
2. Fewer than 25 of the 36 are listed: the list builder is reading the wrong thing.
3. A request the final judge passed ("yes") is listed on more than 3 sheets: the note would be telling
   GMs that good sheets failed.
4. A size change makes a sheet fail the checker that passed before.
5. Anything seems to need a word list, or a rule that reads meaning from text.

## 7. After this

`plans/HANDOFF-generator-relaunch-release-1-2026-12-13.md`, then the maker. Parked generator items are
section 6 of `scripts/smoke-evidence/HANDOFF-damage-names-report-2026-12-13.md`, plus two from the
critic's read: no template adds an ally (the pet hyena, the cube's skeletons, the wolf's pack; the
owner's summon ruling of 13 November is unbuilt), and a legendary action with a damaging name may be
paid (ruled; the price is proposed, not ruled).
