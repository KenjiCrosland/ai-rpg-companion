# Report: the spot-check fixes of 13 December (Opus)

Work order: `plans/HANDOFF-missing-from-this-sheet-wording-2026-12-13.md` (Fable), all four parts. The owner:
"let's do it all", which takes in Part 4, the "triggering creature" fix the order had parked.

## 1. Headline

| | Before | After |
|---|---|---|
| GM forty failing sheets | 8 | **5** (one re-roll: see 4.1) |
| Canary failing sheets | 0 | 0 |
| GM forty judged (yes / part / no) | 32 / 8 / 13 | 33 / 9 / 10 |
| Canary judged | 19 / 9 / 6 | 18 / 10 / 7 |
| A no-healing-until-a-long-rest disease below CR 3 | 1 (the cult mook) | 0 |
| A reaction set off by the creature's own act aiming its save at one creature | shipped | sent back to the writer: 2 on the forties |

Both strict replays are exact: **GM 39 of 39, canary 38 of 38.** Unit suite: 316 suites, 6,440 passed. Build
clean. End to end, mocked: **82 of 82**.

## 2. The four parts

### Part 1: "Missing from this sheet", and only that

- The card shows one line, **Missing from this sheet:**, then the GM's requests in quotes.
- The "May not fully match" line is gone. The closing critic read found it a hedge it could not trust: 2 or 3
  false alarms in 11.
- The saved record keeps every kind, including the check's "partly done" verdicts and its reasons, for our own
  reading.
- On the GM forty: 5 sheets, 7 entries. These are the same requests no ability answers as last round.

### Part 2: the no-healing disease needs CR 3

- The `contagion` template's CR range starts at 3 (`shapes.mjs`). Its CR 0–2 wording is removed.
- Print puts that clause on the Mummy (CR 3) and the Mummy Lord (CR 15) only.
- **GM s35, the cult mook (CR 1/4), now reads:** "Knife … 6 (2d4 + 1) Piercing damage, and the initiate has
  Advantage on its next attack roll against the target". No disease. Judged "yes" on "knife guys".
- Three older tests that asserted the disease at CR 1/4 were updated, each with a note.

### Part 3: a sentence a GM reads is never cut mid-word

- One reader, `wholeSentences` (`author.mjs`), keeps the whole sentences that fit a cap, or nothing.
- It replaces the hard cut on a reaction's Success text, on `flavor` and on the unplaced text.
- The Success cap is now 160, from print's longest Success clause (151, the Gelatinous Cube's Engulf).
- The owner's horseman sentence, "…until it finishes a Long Rest." (126 characters), now ships whole.
- On both forties, no text a GM reads ends cut. The only rows without closing punctuation are 9 spell lists,
  which print writes that way.

### Part 4: who sets a reaction off

- **Cause.** The writers' reply form told the model a reaction save's target is "usually 'the triggering
  creature'". On the owner's Headless Horseman the trigger was the horseman's own hit, so the save aimed at the
  horseman.
- **The form.** A reaction's save now carries `trigger_by`: "another" or "itself". The target hint now says
  "the triggering creature" is the creature whose act set the reaction off.
- **The refusal.** A save on a reaction set off by the creature's own act, aimed at one creature, is refused
  with a reason that sends it to a strike or a rider on that attack. That is how print writes an effect on the
  creature it hits: print has 19 reactions with a trigger, none set off by the monster's own act.
- **What is kept:**
  - an area save on its own act (a roar when it kills);
  - a reaction set off by another creature;
  - an unanswered field (the exception does not happen).
- **On the forties.** The writers answered `trigger_by` on all 12 reaction saves: "itself" 4 times, "another"
  8.
  - The two "itself" saves aimed at an area were kept: Meshrin's "Triumphant Kill-Cry" and the familiar's
    "Flickering Residual".
  - The two aimed at one creature were sent back: the Butcher's "The Cult's Favor Made Flesh" and the
    antiphon's "Undertow Hymn".
  - Neither seat placed another row. The Butcher still ships its kill-heal "Bloody Repast", judged "yes", and
    the checker reads it clean.

## 3. Tests

`the-spot-check-fixes-of-13-december.spec.js` has 6 tests:

- On the finished sheet:
  - the horseman's Success sentence ships whole;
  - his reaction, answered "itself", does not ship aiming at the triggering creature.
- On return values:
  - `wholeSentences` keeps whole sentences only;
  - the refusal names a strike or a rider;
  - the controls are kept (another creature, an area save, no answer);
  - the disease is on no menu below CR 3 and is offered at CR 3.

Four mutations were run. Three were red. **One was not:** putting the disease's range back to `[0, 20]` left the
test green, because the deleted CR 0–2 wording also keeps it off the menu. The CR 3 rule holds by two
declarations; either one alone is enough. Noted, not hidden.

The end-to-end spec now asserts that a "partly done" request never appears anywhere on the page.

## 4. For Fable and the owner

1. **The failing count (8 → 5) is one re-roll, not a fix.** Changing the form re-asked the writers on 65 of 77
   sheets. The Young Black Dragon, the Bleeding Cuttings Vine and Witnessed came back with different freehand
   rows that pass. The judged counts moved within their usual spread. Last round's measurement: two reads of
   unchanged sheets disagree on about one in five.
2. **A sent-back reaction leaves its seat empty** on both sheets where it happened. The reason tells the writer
   to use a strike or a rider; on these two rolls it wrote neither. Whether the second ask should be offered the
   strike form directly is a design question for the next time those forms change.
3. **Unchanged:** the five failing GM sheets are the known ones: Bramwel's hammer stamp, the Gelatinous Cube,
   the Lady's river, the Creeper's language, and the Outrider's mount.

### Four tests read rows the re-roll replaced

Four test files read the recorded sheets directly. The re-record replaced the rows they were about, so those
rows are now pinned from the tapes as committed before it:
- `the-checker-reads-prints-forms.spec.js` reads four whole sheets from a new `fixtures/sheets/` folder
  (Vashka's "The Red Wall", Bramwel's "Servitor Arm Detachment", and the two canary reactions beside them).
- `a-heal-answer-none-stands.spec.js` and `the-catch-up-landing-checks.spec.js` quote one writer answer each,
  as the first file already did for two rows.
- `what-was-not-statted-is-said.spec.js`: the pixie (GM s06) **now steals**. The catalog placed "Light Fingers"
  after the check had said "no", and the final judge passes it. The test now asserts that a request answered
  after the check is not named.

## 5. Evidence

`BLOCKS-gm40-spot-fixes-2026-12-13.md`, `BLOCKS-the-forty-spot-fixes-2026-12-13.md`,
`CHECK-gm40-spot-fixes-2026-12-13.md`, `CHECK-the-forty-spot-fixes-2026-12-13.md`. The not-statted round's
BLOCKS files stay because the closing critic read them; its two CHECK files are superseded and removed.
