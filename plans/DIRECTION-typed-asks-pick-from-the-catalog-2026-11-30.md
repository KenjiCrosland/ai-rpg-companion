# Direction for the next big round: what the GM typed is answered from the catalog first

Fable with the owner, 30 November 2026. **This is a direction, not a work order.** The two measurements it waited on are done (section 5). It replaces
"Part D: one writer for each ask still open" in the design of 25 November. A work order follows
once the step in section 5 is done. Evidence: `scripts/smoke-evidence/MEASURE-row-soundness-2026-11-30.md`.

## 1. What changed and why

The agreed order of work had, as its fourth round, "one writer per open ask": each typed ability
still without a row gets its own short call that writes it. Before planning it Fable described it
to the owner, who said:

> "I'm not worried about more calls, I'm worried about the new rows corresponding to sound
> mechanics."

So the existing one-row writer was measured. The end-of-sheet audit flags its rows 68% of the
time, 26% seriously, against 2% for print's own rows. Traits are worst (88%); half of them ask
the table to track something it cannot. A writer per leftover would add about 25 rows on the GM
forty and roughly 17 would be flagged. More of that writer is the wrong round.

The owner's direction:

> "We tried doing templates for things that don't exist in print. Do we still have that? I know
> it's a bit of whackamole and we don't know what will be input, but I do think that we can
> create a library of what can reasonably be expected that aren't covered by print."

## 2. The catalog exists and is mostly passed over

`reskin/templates.mjs` holds 114 templates: 54 cite a printed row, about 60 were written for
things print does not cover (self-invisibility, phase-slip, relic object, curse debt, rally).
`reskin/library.mjs` holds 31 stock rows.

Of 150 signature ideas on the two forties, 29 landed on a template. The nearest template was
declined 98 times, 96 of them as "nothing fits", and a call then wrote freehand 61 times.
The cause is the order: the model invents an ability first and is asked afterwards whether a
template matches. What it invents is usually a two-part combination no single template carries.

## 3. Why the engine came to work this way

Three decisions, each reasonable, none of them a decision to abandon the catalog:

1. **A forced nearest template was the wrong ability five times in six** (measured, in the code
   at the "closest refused" site). So nothing is forced: the slot stays empty.
2. **Stock rows made monsters look alike.** The owner: "refusals lead to sameness because we
   borrow a stock row from the chassis." The sameness came from filler nobody asked for, drawn
   from a few defaults. It still does: 41 of today's 52 catalog rows were not asked for.
3. **A freely invented row is a feature** (owner, 5 November), provided it is sound, fits the
   action economy and is not a dead row. The "sound" condition is the one not being met.

## 4. The direction

For something the GM typed:

1. **Pick from the catalog first.** Show the call what the GM typed and the templates; it picks
   one. No inventing first. A request for "parry" answered by Parry is not sameness: the GM
   asked for it, and print repeats its own rows the same way.
2. **Nothing is forced.** If no template fits, the freehand writer writes it, as now.
3. **Proof the catalog once.** A template is one fixed sentence, so a hole in it (a curse with no
   way to end, a tracker over "the last 24 hours", Interpose's "a creature it guards") is fixed
   once and stays fixed. A freehand row has a new problem every roll.
4. **Add templates for what GMs asked for and the catalog lacks.** First candidates, from the
   open asks: allies or pets that fight alongside, multiple phases, turning to mist when hurt,
   damage at the start of a held creature's turn.

Unchanged: the surprise row nobody asked for is still invented, and the limits on borrowed
filler stay.

**The owner is not concerned about extra model calls for this** (30 November). Soundness is the
constraint.

## 5. The two measurements, done (30 November)

Full results and the raw output: `scripts/smoke-evidence/MEASURE-catalog-coverage-2026-11-30.md`.
The sorting is Fable's own reading; the script is `scripts/measure-catalog-coverage.mjs`.

**What GMs typed.** Of 85 typed asks examined: 40 are plain abilities, 15 are weapons or natural
attacks, 14 are evocative phrases the engine turned into an ability ("carries stolen voices"), and
16 are not something a row can do ("has a crew", "not a lich").

**What the catalog can do for the 40 plain abilities.** 6 are already answered by a catalog row and
6 are on the sheet and miscounted. Of the other 28: **7 could be answered today** (6 by a template
that was not used, 1 by print's Parry), **8 are near misses** where a template does the main thing
in the wrong shape, and **13 have nothing**.

**Shown only the GM's words and the catalog,** the model forced a wrong fit once in 85 asks, and
found the right template for about half of the asks that had one.

**The flagged catalog rows.** 41 complaints: 11 are real holes in six templates' fixed text (first
counted as 18 in 11; print overruled four, see the work order below), 12 are the wrong template
drawn for the job, 2 are a badly filled blank, and the rest are false alarms or print's own wording.

### What the work order should contain, sized by those numbers

1. **Typed plain abilities are offered the catalog before anything is invented.** Expect it to
   catch roughly a quarter of them as the catalog stands. A clause holding two things ("invisible
   hunter with a shoulder cannon") has to be split first.
2. **Proof six templates:** lure, faultless-tracker, relentless-pursuit, wind-up, snare, interpose,
   and the shared "immune to this creature's terror" phrase. Where print has the ability, the fix
   is print's own wording. **This is the first work order:**
   `plans/HANDOFF-catalog-edits-without-rerolls-2026-11-30.md`, which also builds the way to edit
   the catalog without re-rolling both forties.
3. **Add sibling shapes for the 8 near misses.** Most are an existing effect needed as an on-hit
   rider or tied to a grapple, not a new idea.
4. **Add templates for the families with nothing:** a companion that acts, a defensive reaction,
   a reward on a kill, a held creature that suffers each turn, stealing and fleeing, using the
   scenery. One-offs (random spells, boss phases) are named on the card as not written.
5. **Tighten the freehand writer's forms, traits first.** The tail is long: 13 one-off asks in 80
   prompts. The library covers the common asks and the writer still writes the rest.
6. **Fix the scoreboard before using it to judge this.** 16 of 85 "asks" are not row-able and 6
   are on the sheet and counted missing.

**Changed on 30 November, after the first catalog round stopped.** Rewording a template cost a
sheet a typed answer, through the word match that decides which requests the catch-up call is
handed (`scripts/smoke-evidence/HANDOFF-catalog-edits-2026-12-01.md`). So the order is now:

- **First, a call sorts the unanswered requests and the word match goes. Done, landed 2 December**
  (`scripts/smoke-evidence/HANDOFF-sort-open-requests-landed-2026-12-02.md`): open typed asks 26 to 10
  on the GM forty and 9 to 4 on the canary. It also fixed most of item 6.
- **Then the held template fixes (item 2). Done, landed 3 December**
  (`scripts/smoke-evidence/HANDOFF-template-fixes-landed-2026-12-03.md`): all nine audit
  complaints the fixes aimed at are gone; serious complaints on the 11 rows 8 to 2; catalog rows
  flagged 63% to 55%, serious 29% to 20%; both scoreboards unchanged.
- **Then item 1, the pick. Done, landed 4 December**
  (`scripts/smoke-evidence/HANDOFF-pick-from-the-catalog-2026-12-04.md`). One call names a
  template for each of the GM's requests from the catalog, with no invented idea; the template
  step is the second judge. It is sound: 75 of 77 sheets identical to their tapes, both scoreboards
  unchanged, and a refused pick leaves the sheet as it was. **On the two forties it closed no
  request:** two picks landed and both were the template the sheet already had. On the twelve it
  placed Interpose on both lines written for it, which the invent-first order had missed.

- **The pick before the invention: built, held, and NOT landed** (5 December). It tripped its stop
  rule on one re-record, and measured over three fresh rolls of six sheets it was not better than
  today's order (answered 15.7 against 13.3 per set, open 5.0 against 6.3). Held as
  `scripts/smoke-evidence/PATCH-pick-before-the-invention-held-2026-12-05.diff` with its report.
- **The request number on the trait's reply: measured, and not ordered.** The invent call ties the
  trait to a request 32 times in 32 with the field, and on the finished sheet it changes nothing
  (answered 29.0 against 27.9 per set of sixteen sheets, three rolls each).
- **What both say** (`scripts/smoke-evidence/MEASURE-arms-2026-12-05.md`): re-arranging which slot
  answers which request does not raise the number answered. On sheets with two or more requests
  64% of answered requests are answered freehand and 19% by the catalog, and a freehand row is a
  mismatch 26% of the time against 3% for a catalog, print or body row. **The next lever is items
  3 and 4 (templates for what was asked) or item 5 (a sounder freehand writer), not the order of
  calls.** Whatever is next is measured as two arms over several fresh rolls of the same sheets
  before it is ordered; a recorded forty is one roll.
- **Then four templates for what GMs asked, offered through the pick only. Done, landed 6
  December** (`scripts/smoke-evidence/HANDOFF-four-templates-2026-12-06.md`; Fable's check: the 41
  changed tapes are what the report says, three mutations of Fable's choosing went red, both
  forties replay exactly). Parry, slowing-strike and crushing-hold in print's words, and kill-mend.
  Over the arms and two twelves the pick called a new template exact 16 times and 11 were placed
  (Parry 4, the heal on a kill 7, the crushing hold 1). On three fresh rolls of four GM sheets:
  answered 5.0 to 6.0 per set, open 4.3 to 2.7. **What it showed that is still open:** the slow
  was called exact twice and never tried, because a rider needs the action seat although it adds
  no row; on half the twelve the pick never ran, because the request had been filed as a
  description or credited early to a body row by shared words; and every heal on a kill reads
  "mismatch" on the scoreboard, which is the timing reader below, not the row.
- **Two corrections to what Fable wrote earlier.** (1) Print does have a heal on a kill: the
  Will-o'-Wisp's Consume Life, 10 (3d6) at CR 2. The probe write-up of 5 December says print has
  none; a search missed it. `kill-mend` is to be sized to it (half a hit). (2) **"A freehand row
  is a mismatch 26% of the time against 3%" (above) was counted with a check that reads a row's
  timing from its wording** (`rowWhen` / `rowOften`). Read one by one, about 10 of the 15
  mismatches on the two forties are false alarms, and the check reads freehand wording worse than
  template wording, so part of that gap is the check. The audit's flag rates of 30 November (68%
  against 2%) were measured another way and stand. Measured in
  `scripts/smoke-evidence/MEASURE-freehand-heals-2026-12-06.md`, section 5.
- **Then: a freehand row heals its monster only the ways print does. Done, landed 6 December**
  (`scripts/smoke-evidence/HANDOFF-freehand-heals-2026-12-06.md`; Fable's check is section 6 of
  `MEASURE-freehand-heals-2026-12-06.md`). The owner had found two freehand traits that heal on
  every nearby fire or on every hit. The writer now says when its row heals (`heal_when`, a field on
  the trait and reaction forms both writers share) and the engine refuses what print never does. On
  three fresh rolls of twelve heal-prone concepts such rows went from 9 to 0, heals in print's ways
  6 to 7, requests answered 18 to 18. This is item 5, a sounder freehand writer, taken one fault at
  a time, and it is the pattern for the next fault: one question on the row, validated by the
  engine, measured by arms.
- **A correction to it. Done, landed 7 December**
  (`scripts/smoke-evidence/HANDOFF-heal-answer-none-stands-2026-12-07.md`). Fable had recommended
  that the engine also refuse a row that mentions regaining Hit Points when the writer answered
  "never"; on the forties that was wrong three times in three. An explicit answer stands now.
  **An ally heal the GM typed still cannot ship:** an older rule keeps a row's amount only after a
  verb on its list ("regains" yes, "restores" no). Owed.
- **The scoreboard is judged by a call. Done, landed 7 December**
  (`scripts/smoke-evidence/HANDOFF-the-scoreboard-is-judged-2026-12-07.md`). In the test harness
  only, recorded on the tapes. It agrees with a hand read on 68 of 87 typed requests (the engine's
  ledger: 49) and has not called an undone request done. **The numbers we now read: GM forty 28
  yes, 8 part, 18 no of 54; canary 19 yes, 9 part, 6 no of 34.** Every "answered" count earlier in
  this note was the engine's ledger and flatters.
- **A request is not marked done until a call says the sheet does it. Done, landed 8 December**
  (`scripts/smoke-evidence/HANDOFF-a-credit-is-checked-2026-12-08.md`; Fable's check in
  `PROBE-writer-loss-2026-12-08.md`). The judge's question is asked before the catch-up call and a
  "no" on a credited request reopens it. **It pays a little:** on three fresh rolls of the fourteen
  sheets, done 27 to 34 and not done 48 to 38; of 23 reopenings 6 ended done, and of the 8 rows the
  catch-up call wrote, half are poor. It never reopened a done request. Kept as a safety net and as
  the engine's only record that a row it wrote does not do what was typed. GM forty now 32 yes, 6
  part, 16 no of 54; canary 19, 9, 6 of 34.
- **Why the one-row writer's rows fall short, measured** (`PROBE-writer-loss-2026-12-08.md`). Of
  the 13 of 17 that do: on 5 the idea had the request and the save or strike form had nowhere to
  put it ("steals one visible object" became a Frightened save); on 6 the idea had already drifted
  before the writer ran ("a lantern that shows the truth" invented as a fear effect); 2 other. And
  once, a later pass replaced weapons the GM typed with a printed body's own (Warden Halvek).
- **The owner's rulings of 9 December.** (1) More templates, and stay away from free writes: the
  free sentence on the save and strike forms (it recovered 4 of 5 form losses in a probe) is the
  last thing to try, after the catalog has had its turn. (2) A weapon the GM typed wins over a
  printed body's own weapon list. Recognised weapons already do (15 sheets on the forties, none
  replaced); an improvised one ("a ring of keys") is not registered as the GM's and was replaced
  once. A lead.
- **Done, 9 December** (report: `scripts/smoke-evidence/HANDOFF-the-catalog-first-2026-12-09.md`):
  two checks on the catch-up call, six pick-only templates, and a pick the seats could not take,
  exact or partial, placed before the freehand catch-up call writes. On its eight sheets the
  requests judged done or partly done rose from 15/13/14 a roll to 17/16/17, and requests handed to
  the freehand writer fell from 8-11 a roll to 5-7. The GM forty as a whole did not move (31/8/14
  against 32/6/16, one roll). By hand, 3 of 8 partial placements were poor.
- **Done, 10 December** (report: `scripts/smoke-evidence/HANDOFF-typed-weapon-report-2026-12-10.md`): a
  weapon the GM typed keeps its name on a printed body (Halvek's Key-Ring, a lead pipe), the
  named-parts pass leaves a slot the call armed (Vane's pistol), and the aura templates declare their
  family. Its fourth part, a weapon's hold traded for Prone at the end of the sheet, fired 0 times on
  40 live sheets: its two exceptions always applied, and a weapon still grappled on 4 of 16.
- **Done, 11 December** (report: `scripts/smoke-evidence/HANDOFF-grab-report-2026-12-11.md`): when
  the naming call names a grabbing body's attack for a weapon, the grab becomes its own Grab attack;
  a rider that grabs does not ride a weapon; the bugbear chief keeps print's Grab; a timed-out AI
  request is reported as one; and five places the checker misread print's own forms are fixed.
  Failing sheets: GM forty 12 to 9, canary 3 to 0 (the bar is 4 and 1). Held: a part on the
  holding slot, a part that stands down, and the grab on a printed body.
- **Done, 12 December** (report: `scripts/smoke-evidence/HANDOFF-names-report-2026-12-12.md`): the audit
  call says what each model-chosen name promises and a mismatch the engine confirms is renamed; a
  limited-use action with no damage can replace one attack; the held grab work landed and the
  Titan has one holding attack. Failing sheets unchanged: GM forty 9, canary 0. The name check
  renamed 1 of the 6 to 10 damaging names on about 95 sheets.
- **Done, 13 December** (report: `scripts/smoke-evidence/HANDOFF-damage-names-report-2026-12-13.md`): a
  name that says damage on a save the Multiattack offers is paid half a hit (the Dune Maw's "Sand
  Eruption"), otherwise renamed; ruling R narrows the word guard for confirmed renames; print's rows away
  from print's CR are priced with the round (the Mimic and the Assassin clear). GM forty failing 9 to 8.
  The order's deferred parts (alignment and languages, Bramwel's hammer, the dragon's trait) and its
  carried-forward list are section 6 of that report. The last generator round is done too (report:
  `scripts/smoke-evidence/HANDOFF-not-statted-report-2026-12-13.md`): a "Not statted" / "May not fully match"
  note under the card names 26 of the 36 requests the final judge did not pass, and a typed size survives a
  printed body away from print's CR. Then the spot-check fixes (report:
  `scripts/smoke-evidence/HANDOFF-spot-fixes-report-2026-12-13.md`): the note reads "Missing from this sheet",
  the long-rest disease needs CR 3, no sentence is cut mid-word, and a reaction says who sets it off. Then
  the page work, Release 1 of the maker brief (report:
  `scripts/smoke-evidence/HANDOFF-relaunch-release-1-report-2026-12-13.md`): the check line against the
  middle 80% of published monsters, the new first screen with its counter, the sheet bar, and loading
  messages on both editions. No sheet changed. The same day the check moved to per-CR expected values (SRD
  medians at 10 or more monsters, Blog of Holding's cards below;
  `scripts/smoke-evidence/MEASURE-balance-expected-values-2026-12-02.md`). The page order that followed is done (report:
  `scripts/smoke-evidence/HANDOFF-check-badges-and-edit-help-report-2026-12-02.md`): damage per round on the check,
  Defense / Offense / Overall (on target for 86% of published 2024 monsters and 77% of 2014 ones, with attack bonus
  and save DC normal within 2 by the owner's ruling), CR 0 unflagged, and edit-mode help on both cards. The three-zone order is done too (report:
  `scripts/smoke-evidence/HANDOFF-check-three-zones-report-2026-12-02.md`): a stat further out than any published
  monster reads "Unbalanced". The edit-mode feedback order is done too (report:
  `scripts/smoke-evidence/HANDOFF-edit-mode-feedback-report-2026-12-03.md`): while editing, a line beside armor class,
  hit points and the Actions section, tags naming each row's part in a number, a pinned strip, and the full check in
  the library sidebar's place (a layer on phones); "SRD monsters" wording; the zone 3 lines moved so no SRD monster at
  CR 1 or higher crosses them. Round two is done too (report:
  `scripts/smoke-evidence/HANDOFF-edit-mode-round-two-report-2026-12-03.md`): the strip is one row of labelled cells,
  the full check a table with the verdict first, no number field takes a negative, and CR can be changed while editing
  (proficiency, XP, saves, skills, attack bonuses and save DCs follow; a toast says what moved). The edit guard is done
  (report: `scripts/smoke-evidence/HANDOFF-unsaved-edit-guard-report-2026-12-03.md`; selecting another sheet while
  editing no longer lets Save overwrite it). The caster caveat is done too (report:
  `scripts/smoke-evidence/HANDOFF-caster-damage-caveat-report-2026-12-03.md`; a caster's damage reads under with "spells
  not counted", and the notes under fields and row tags are plain hints). Two work orders are open: first the small
  `plans/HANDOFF-row-notes-plain-words-2026-12-03.md` (the row notes as plain sentences, the damage sum shown once on
  the Actions line), then `plans/HANDOFF-generator-to-the-cards-2026-12-02.md` (the generator builds to those cards; both forties re-recorded;
  section 7d holds the parked items; item 5, the Multiattack, now has a measurement in that report's section 8).
- **Then, owed:** the idea drift at the invent call (to be measured); "can't leave the river" filed
  as a lack and never shown to the pick; the amount rule that strips `{dmg}` after "restores"; the
  name-match deletion (the owner has agreed it goes). The full list is section 6d of the 13 December report.
- **Template leads for a later round:** a heal from the creature's own attack, limited to the
  first hit on each of its turns (print: the Vampire's Bite; the pick asks for it in its own words
  on two of the heal twelve); stealing, fear when Bloodied, escape when hurt, a companion that acts.
- **An existing fault found on the way, not fixed:** the pass that removes rows against a "can't"
  clause deletes a row whose NAME shares a word with the clause (`nameHit`, the lacks sweep in
  `generate.mjs`). "Can't leave the river" removed a lure named "River's Lure". A word match
  deciding meaning; the owner's to rule on.

**What the pick round showed, for whoever plans next** (Fable's read of the recordings and traces,
4 December; counts are of one recorded roll):

- **Half of the exact picks had no seat to go to (4 of 8 across the forties and the twelve).** A
  pick may not take a seat that answers a different request, and the trait seat places only Traits
  and Reactions. The familiar's "teleports short distances" (`blink`, a bonus action) is the one
  request this lost outright. This was Fable's planning error: the probe write-up assumed the trait
  seat could hold it.
- **The cause is the order.** The idea call has already invented both seats and tied them to
  requests before the pick is known. On the twelve's shield construct the pick placed Interpose and
  the other seat's invention then wrote a second, flagged version of the same thing. A pick made
  BEFORE the invention could claim its seat, and the invention would be told what is taken.
- **The pick sees about half the catalog: a mean of 52 of 114 templates per sheet.** About 25 are
  withheld because the idea call judged the body cannot do them, up to 14 more because the body
  question was never asked and the template's key words decided, and about 23 by other gates.
  `blink` was withheld on 30 of 41 sheets. None of the probe's candidates was among them this time.
  Whether the body judgement should stand when the GM asked for the ability by name is an open
  question for the owner; the 5 November ruling (taste stands down when the GM asks) points one way.
- **The rider weld refused the GM's own words once.** "Grapples on hit and pulls 10 ft" drew
  `hook-rider`, and the weld refused it because the tendril's grapple already opens with the same
  clause. The row print would write is one sentence doing both. Parked.
- **A refused pick does not hand its seat to the next pick** (the reeve, on the first re-record).
- The second judge refused "scary when low on health" as `bloodied-fury` and "reaction to parry" as
  `riposte`. Both refusals are right.

**What the live twelve of 3 December showed about item 1** (Fable's read of the trace lines in
`BLOCKS-template-twelve-2026-12-03.md`; twelve lines, one roll, so leads and not rates). Seven of
twelve drew the template the line was written toward. The five that did not split two ways, and
the work order for item 1 has to handle both:

- **The right template was never offered (sheets 08, 11).** The menu is chosen from the labels on
  the INVENTED idea (action or trait, and a family), not from the GM's words. The golem "charges up
  for a turn and then bursts": its idea was labelled a trait, so `wind-up` (an action) was on
  neither the menu nor the shelf. The bodyguard "takes blows meant for the one beside him": its
  idea was `interpose`'s mechanic almost word for word, was labelled family "sentinel", and the
  menu held one template, `snap-shot`; `interpose` was not on the shelf either.
- **The right template was offered and declined, because the invented idea had grown extras
  (sheet 12).** "Steps in front of its master" became "imposes Disadvantage and deals Force
  damage"; `interpose` was named nearest and refused as no fit.
- Sheet 07 and sheet 10 are fair declines (07's ask is a charge through creatures; 10 drew `spew`,
  which fits "vents").

So naming a template from the GM's own words has to happen **before** the idea is invented and
against the **whole** catalog, or it inherits both faults.

**Two smaller leads from the same round, parked:**
- The lure's new repeat saves come from print's Harpy, whose charm lasts as long as the song. The
  template's default charm is one turn, where "repeats the save when it takes damage" seldom
  matters. Not a defect; a duration choice to look at when lure is next touched.
- "Immune to this creature's lure / gaze" is now the only serious complaint left on the fixed
  rows (canary s10, s16), and the twelve's siren drew the same kind of complaint for "the siren's
  song". Still the parked Part C.

This is more than one round. The order above is the order of value for the least risk: 1 and 2
change no template's meaning; 3 and 4 add to the catalog; 5 changes the writer.

## 6. What the round must report, whatever its shape

- **Soundness by writer**, by rerunning `scripts/measure-row-soundness.mjs`: the flagged rate of
  rows answering typed requests must fall, not just the count of open asks.
- **Spread.** For typed requests: how many different templates served them, and whether any one
  template absorbed requests that do not mean the same thing. That would bring back both
  sameness and wrong rows; if it shows, stop.
- A row left out because nothing sound could be written is said so on the card (the owner's
  "honest exit" ruling), not silently dropped.
