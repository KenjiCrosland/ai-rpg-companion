# Work order: a typed change to a printed monster changes print's own row

Fable to Opus, 29 November 2026. Branch `statblock-enhancments-part-2`.
Evidence for every number here: `scripts/smoke-evidence/PROBE-print-changes-2026-11-29.md`
(script `scripts/probe-print-changes.mjs`), and the two blocks files of 28 November.

**The owner ruled on both decisions in section 8 on 29 November. This is ready to build.**

## 1. The problem

The owner ruled on 25 November: *a typed change to a printed monster rewrites print's own row,
and "instead of" removes it.* Three sheets on the GM forty show the engine doing neither.

| Sheet | The GM typed | Ships today | Should ship |
|---|---|---|---|
| s17 | `Young Black Dragon` · `undead, breath is necrotic` | print's **Acid Breath**, 49 (14d6) Acid | the same row, same numbers, as **Necrotic Breath** dealing Necrotic |
| s13 | `giant spider that spits fire instead of webs` | two fire rows, and print's **Web** still there | the fire rows, and no Web |
| s28 | `Madame Zolga` · `…casts hold person and mirror image…` | print's Mage spell list, with neither spell | print's list plus both spells |

What happens on each today, off the trace:

- **s17.** The engine did write a `Necrotic Breath`. Then:
  `print canon: chassis row leaves — Actions/"Necrotic Breath (Recharge 5-6)" is the chassis's own nova … not the Young Black Dragon's`
  and `print canon row: Actions/Acid Breath (Recharge 5-6) — the Young Black Dragon's own`.
  The ledger reads `1 open (1 removed)` and the audit says "Change the damage type of Acid Breath
  to Necrotic", which nothing acts on.
- **s13.** `print canon row: Actions/Web (Recharge 5-6) — the Giant Spider's own`. Nothing told
  the engine the GM had taken the web away.
- **s28.** `print canon row: Actions/Spellcasting — print's own list replaces the chassis's`. The
  engine's own list had Hold Person on it before that line.

## 2. What was measured before writing this

**How big this is.** 23 sheets across the two forties are a printed monster with something typed
after it (path `twist`: 10 on the GM forty, 13 on the canary). The end-of-sheet ledger counts 2
asks lost to print (`open:removed`, s17 and s30) and 1 spell missing (s28). s30's "mounted" is not
a real loss: its Lance already carries the charge. So this round is three sheets. It is small on
purpose. The large number, 24 asks that were never written, belongs to the next round.

**The engine already asks about "instead of", and the model does not answer.** The naming call
has a `lacks` field whose prompt says `"instead of X" take X away`. On the spider it returned
`lacks: []` on the tape and on 8 of 8 fresh rolls. It works on the canary Hydra only because
"instead of regrowing" is the prompt's own example. Do not try to fix this by rewording that
prompt: it would change the naming prompt for all eighty sheets.

**A new field on the naming call is not safe.** Damage type right 3 of 3; but on 7 of 21 sheets
with nothing typed it stripped print's attacks, quoting the GM's own words (an Ogre in full plate
lost its Greatclub).

**A small call of its own passes.** 45 inputs, 135 rolls, no example in the prompt:

| What was typed | Result |
|---|---|
| A new damage type for a printed row | right on 15 of 15 rolls |
| A printed trait or save action taken away | right on 18 of 18 rolls |
| Nothing of the kind (20 real sheets, 10 held-out lines) | 0 changes kept in 89 answered rolls |
| Hydra, "instead of regrowing" | removes the whole Multiple Heads trait, 3 of 3. **Needs guard 1** |
| Ghoul, "claws do not paralyze" | removes the Claw attack, 1 of 3. **Needs guard 2** |

## 3. Step 0: three things to read before changing anything

No code changes. Write the answers at the top of your report, then go on to Part A without
waiting, unless one of them trips a stop rule in section 6.

1. **Where the printed monster is first known inside `generateReskin`,** relative to the naming
   call (the prompt that begins "You are reskinning a mechanical monster chassis"). The new call
   must run alongside that one, so it adds no waiting time. If the printed monster is not known
   until after the naming call returns, say so and run the new call alongside the next model call
   instead.
2. **What `sweepDeadName` does to a row that depends on a removed row.** The Ettercap's Reel only
   works on a creature caught by Web Strand. If Web Strand leaves, does Reel keep a sentence that
   names a row no longer on the sheet?
3. **Which checker gates compare a printed monster's sheet to print's rows** and would fail a
   sheet whose print row was renamed or removed on purpose. `print-rows` and
   `exact-body-identity` are the two I know of. List every one.

## 4. The build

Four parts. A, B and C are one mechanism. D is separate and makes no model call.

### Part A: the call that names the change

A new module, `src/tools/statblock-generator/reskin/print-changes.mjs`, the same shape as
`facts.mjs`: a prompt builder and a validator, nothing else.

**`buildPrintChangesPrompt({ body, rows, typed })`** is `buildPrompt` from
`scripts/probe-print-changes.mjs`, moved unchanged. Do not add an example to it and do not reword
it: the measurements in section 2 are of that text. `rows` is print's rows for the body, without
Multiattack and Legendary Action Uses, each with its kind and the damage it deals. The damage is
read only from dealt damage, the `N (dice) Type damage` form. Reading any "Fire damage" in the
text told the model the Web row deals Fire, off the web's own vulnerability line.

**When it is asked.** Only when all three hold: the path is `twist`; the GM typed something
besides the printed monster's name; print's body has at least one row to list. Never on `exact`,
never on a class body such as the Gladiator, never on homebrew. Same model and settings as every
other call, through `callLLM`.

**If it fails, times out or returns anything unreadable, the answer is no changes.** Generation
never waits on it past the call it runs beside and never fails because of it.

**`validatePrintChanges(answer, { rows, typed, keptLacks })`** returns `{ kept, refused }`. An
entry is kept only if every line here holds. Each refusal carries its reason.

| Check | Rule |
|---|---|
| The row | its name, without a bracketed suffix, is one of print's row names for this body |
| The change | `remove` or `damage_type` |
| The quote | passes `vetQuote` against the GM's typed words, as every other quote in the engine does |
| `remove`: the words take something away | the quote passes `LACKS_RECEIPT`, **as it stands today. Do not add a word to it** |
| `remove`: **guard 1** | the quote does not contain, and is not contained in, a quote the `lacks` answer kept. That clause is left to the existing absence path, which already handles the Hydra |
| `remove`: **guard 2** | the row is not an attack roll row. The engine cannot take a rider off an attack, and a missing attack is worse than an unwanted one |
| `damage_type`: the type | `to`, compared without regard to case, is one of the thirteen damage types |
| `damage_type`: the words name it | `to` appears in the quote as a whole word |
| `damage_type`: the row | print's row deals exactly one damage type that is not Bludgeoning, Piercing or Slashing, and `to` is a different one |

These are checks on a call's answer: enum membership, a quote that exists, a closed fact from
print. None of them reads the GM's words to decide what was meant.

**Recorded on the sheet** as `generation.print_changes = { kept, refused }`, and traced:

- `typed change asked: <n> kept, <m> refused` then one line per entry,
- `typed change refused: <row> — <reason>`.

### Part B: a typed damage type rewrites print's row

Applied to print's row once print canon has put it on the sheet. For s17 that is after
`print canon row: Actions/Acid Breath (Recharge 5-6) — the Young Black Dragon's own`.

- In the row's text, the dealt damage of print's energy type becomes `to`. Nothing else in the
  row moves: the save, the DC, the dice, the area and the recharge are print's.
- If the row's name contains print's energy type as a word, that word becomes `to`. "Acid Breath"
  becomes "Necrotic Breath". Every reference to the old name follows, by the engine's existing
  rename path, not a new one.
- The row is bound to the typed clause that contains the quote, so the ledger reads that clause
  **answered** and the removal of the engine's own `Necrotic Breath` is no longer an open ask.
- Trace: `typed change: Actions/"Acid Breath" is now "Necrotic Breath" dealing Necrotic — the GM typed "breath is necrotic"; print's numbers stand`.

**Only the row the GM named changes** (owner's ruling, 29 November). On s17 the Acid on print's
Rend and the Acid immunity stay.

### Part C: a typed removal takes print's row off the sheet

Applied at the same point as Part B.

- Each kept `remove` takes that row off the sheet, by the same path the absence sweep uses, so
  Multiattack and any other row that names it are tidied the same way.
- Step 0 item 2 decides the rest: after a removal, **no row may be left naming a row that is not
  on the sheet.** If `sweepDeadName` does not already ensure that for a row like Reel, the
  dependent row leaves too, and the trace says why. This is an exact row-name match, not a
  reading of words.
- This is the GM's own removal. It is not logged as a lost ask and the ledger does not count it.
- Trace: `typed change: Actions/"Web" leaves — the GM typed "spits fire instead of webs"`.

**The checker.** Every gate from Step 0 item 3 reads `generation.print_changes.kept` and does not
fail a sheet for a print row that a kept entry renamed or removed.

### Part D: spells the GM names go on print's spell list

No model call. At the site that traces `print canon row: Actions/Spellcasting — print's own list
replaces the chassis's`:

- The spells the GM named are found the way `buildLedger` already finds them: a `KNOWN_SPELLS`
  name in the typed words as a whole phrase. Use one shared function for both. Do not write a
  second reader.
- Each named spell that print's list lacks is added. If the engine's own list carried it, it goes
  at the frequency the engine gave it there, since that list has already been through the
  engine's rules (on s28 Hold Person had been set to 1/Day). Otherwise it goes on
  `1/Day Each`, the way the existing top-up a few lines above adds a daily spell.
- Print's own spells are never removed.
- Trace: `print canon: spell list — the GM named <spells>, added at <frequency>`.

### Tests

Each one is shown red with its subject removed, and each goes through the path the sheet uses,
not a helper the sheet does not call.

1. The validator, one test per row of the table in Part A. Guards 1 and 2 are tested with the
   probe's own answers: the Hydra's `remove Multiple Heads` with `lacks` holding "instead of
   regrowing", and the Ghoul's `remove Claw`.
2. A failed or unreadable call changes nothing on the sheet.
3. s17 through the pipeline: the breath is named Necrotic Breath, deals Necrotic, keeps print's
   DC, dice, line and recharge; Rend is unchanged; the ledger reads the clause answered.
4. s13 through the pipeline: no Web row; the fire rows are present; no row names Web.
5. A 2014 sheet (s13 is one): both printings show the change.
6. s28 through the pipeline: both spells on the list; print's spells all still there; the ledger
   no longer reads spell-missing.
7. A checker test for each gate found in Step 0 item 3.

### Recordings

The new call is a new kind of prompt. The harness needs to know its family.

- **The 23 printed-monster tapes each gain one call.** Record each alone:
  `--only N --live-from miss --record`. Never over a whole batch.
- **21 of the 23 must then reproduce their sheet exactly.** The call answers nothing for them, so
  no later prompt changes. That is the test that the call is inert where nothing was typed.
- **s13 and s17 change.** Their rows are written before print canon, so those answers should
  still be served from the tape. Only the audit and the 2014 conversion should go live.
- **s28 changes by Part D,** with no new call. Re-record it alone from the first call that misses.
- Then the closing refresh by `scripts/refresh-recording.mjs`, as every round.

**The numbers I expect, stated before the build.** GM forty asks: answered 27 to 29, open 27 to
25, mismatch 7, facts 8 of 8. Canary: 39 asks, 26 answered, 4 mismatch, 9 open, unchanged. If the
count moves any other way, say why.

## 5. What is not in this round

- **s14, the Mimic that is "a whole house".** Size is not a row. It waits with s22's size for the
  parked facts question.
- **The spider's Web Walker.** The call never names it and it is harmless without a web. It
  stays, and the report says so.
- **s17's header.** Print's immunities overwrite the ones the engine gave an Undead. Left alone
  this round: read the re-recorded sheet first.
- **Changing an attack's rider, typed dice, typed areas.** Not built for, by the owner's ruling 2.
- **Class bodies.** A gnoll warlord seated on the Gladiator did not type "Gladiator".
- Still parked from earlier rounds: the pixie (no Pixie in the data), s07's dwarf, the facts call,
  the armour reader taking a victim's armour as the creature's own ("a ghoul that hunts knights
  wearing full plate"), the whole-batch recorder bug, the two lint rules that misread good sheets.

## 6. Stop rules

Stop and report at the top, before going further, if:

1. Any of the 21 other printed-monster sheets changes at all once its tape has the new call.
2. The canary Hydra (s07) or the Adult Red Dragon (s15) changes. Both carry a kept `lacks` today.
3. A kept `remove` would take the only attack off a sheet, or leaves a sheet with a FAIL it did
   not have.
4. A re-recorded sheet loses a row that answered a typed clause.
5. Any fix here seems to need a new word, phrase or list in code to decide what the GM meant.
   Propose it, do not write it.
6. Step 0 item 1 shows the call cannot run beside an existing call and would add waiting time.

## 7. What to report

In `scripts/smoke-evidence/HANDOFF-typed-changes-2026-11-30.md`, with both blocks files and both
lints, per the evidence standing order:

- Step 0's three answers.
- Suite result, and both strict replays.
- For each test, that it was seen red and what was removed to make it so.
- s13, s17 and s28 in full, before and after, 2024 and 2014 printing where there are two.
- Every `typed change` line from both forties, kept and refused, read off the trace.
- Both scoreboards against the numbers in section 4.
- Lint: blocks with a FAIL, before and after, both forties.
- How many of the eighty sheets made the new call, and what it added to their prompt size.
- The commits. Nothing pushed.

## 8. The owner's rulings, 29 November

Both were put to him as recommendations and he agreed with both.

1. **One extra short call is allowed.** It runs only when the GM typed a printed monster and
   something more (10 of 40 on the GM forty), beside a call that already runs, so no added wait.
   It is about 1,100 characters against roughly 19,000 for the naming call alone. The reason: the
   existing question answers 0 of 9, and a field on the big call strips attacks off monsters
   nobody asked to change.
2. **Only the row the GM named changes.** The design of 25 November had the dragon's claws and its
   Acid immunity follow the breath. That is overruled: "breath is necrotic" names the breath, and
   the same rule would turn the fire-spitting spider's poison bite into fire.
