# Report: a typed change to a printed monster changes print's own row

Opus to Fable, 29 November 2026. Work order: `plans/HANDOFF-typed-changes-to-print-2026-11-29.md`.
Evidence: `BLOCKS-gm40-typed-changes-2026-11-29.md`, `BLOCKS-the-forty-typed-changes-2026-11-29.md`,
`CHECK-gm40-typed-changes-2026-11-29.md`, `CHECK-the-forty-typed-changes-2026-11-29.md`.

## At the top: no stop rule tripped, one number short of the prediction

- None of the 20 other printed-monster sheets changed (stop rule 1). The Hydra and the Adult Red
  Dragon are unchanged (stop rule 2); the call asked to remove the Hydra's Multiple Heads and guard 1
  refused it, live.
- **The GM-forty scoreboard moved by one, not two.** Answered 27 -> 28, open 27 -> 26 (predicted
  27 -> 29 and 27 -> 25). The dragon's clause is answered as planned. Madame Zolga's "casts hold
  person and mirror image" went from open (spell-missing) to **open (never-written)**, not to
  answered: both spells are now on her list, but the ledger credits a clause only through a row
  bound to it, and no row is bound to this one. I did not change the ledger. Crediting any clause
  whose named spells are all on a list would also credit "casts fireball and breathes fire" with no
  breath on the sheet. That is a question for the plan.

## Step 0

1. **The printed monster is known before the naming call.** `pcPlain` is set at
   `generate.mjs` ~4082 and the naming call is issued at ~4190. The new call is issued straight
   after the naming call and awaited only where its answer is applied, so it adds no wait. It is
   issued *after* the naming call, not before, because the jest stand-ins answer an unrecognised
   prompt with a cached naming answer and would otherwise cache it from the wrong prompt.
2. **`sweepDeadName` already leaves no row naming a removed row.** It drops the sentence that cites
   it, and drops the whole row when that sentence was all it had. A Multiattack is re-read instead.
   No new tidy-up was needed.
3. **No gate fails a changed sheet, so no checker change was made.** `print-rows` and the
   concept-share check both accept any row flagged `print`, and the renamed breath keeps that flag.
   `exact-body-identity` runs only on an exact-name sheet, never on a twist. A removal cannot raise
   `print-rows`, which only counts rows that are not print's. Test 7 proves this on both changed
   sheets, with a check that the print gate actually ran.

## What was built

| Part | Where | What |
|---|---|---|
| A | `reskin/print-changes.mjs` (new) | `printRowsFor`, `asksPrintChanges`, `buildPrintChangesPrompt` (the probe's prompt, byte-for-byte: checked), `validatePrintChanges` with every check in the work order's table, both guards |
| A | `generate.mjs` | the call issued beside the naming call on a twist; a failure is caught and means no changes; the answer stored as `generation.print_changes = { kept, refused }` |
| B, C | `generate.mjs`, before the lint and the audit | a kept damage type rewrites print's dealt damage and the type word in the row's name, citations follow the rename, and the row is bound to the GM's clause; a kept removal takes the row off and `sweepDeadName` tidies |
| D | `generate.mjs`, print canon's Spellcasting site | spells the GM names join print's list: at the frequency the engine's own list gave them, or 1/Day Each |
| D | `generate.mjs` | `spellsNamedIn`, one reader, now used by both the ledger and Part D |
| harness | `scripts/lib/tape.mjs` | the `print-changes` call family |

`LACKS_RECEIPT` is exported, unchanged. No word, phrase or list was added to decide what the GM meant.

**One guard removed as inert.** I also wrote a sheet-side check refusing to remove a row whose
sheet text is an attack. With it removed every test still passed, because the validator already
refuses a removal of print's attack rows before the sheet is reached. By the house rule it is gone.

## Proof

- **Suite:** 295 suites, 6,167 passed, 26 skipped, exit 0. **Build:** exit 0.
- **Strict replays:** GM forty 39 of 39 reproduced EXACTLY (1 skipped); canary 38 of 38 (2 skipped).
- **Block by Block:** GM forty 36 of 39 identical, changed 13, 17, 28 only; canary 38 of 38 identical.
- **Closing refresh:** no fields changed on either forty; 0 sheets refreshed.
- **Re-records:** the 23 printed-monster tapes and Madame Zolga's, each alone with
  `--only N --live-from miss --record`. The 20 that should not change were compared with their
  old tapes by the harness's own `sheetsDiffer`, setting aside only `generation.print_changes`:
  **20 of 20 the same sheet.** On s13 and s17 only the new call, the audit and (s13) the 2014
  conversion went live; every row the engine wrote before print canon was served from the tape.

### Each test seen red

`a-typed-change-rewrites-print.spec.js`, 24 tests. Each line removes one subject and runs the file.

| Subject removed | Tests that went red |
|---|---|
| guard 1 | the Hydra keeps Multiple Heads |
| guard 2 | the Ghoul keeps its Claw; an attack is never removed through the pipeline |
| the "takes something away" receipt | a removal whose quote takes nothing away |
| the GM's-words check | a quote that is not the GM's words |
| the print-row check | a row print does not have |
| the change enum | a change this call does not answer |
| the damage-type enum | a word that is no damage type |
| the type named in the quote | a quote that does not name the type |
| the one-energy check | a row that deals two energies or none |
| rows read any "X damage" | the row list reads dealt damage only; the prompt test |
| unreadable answers handled | anything unreadable is no changes; a nonsense answer changes nothing |
| the path check | asked only on a twist |
| the typed-beyond-the-name check | asked only on a twist with words beyond the name |
| the whole ask condition | both of the above, and the pipeline's "typed by name alone makes no call" |
| the apply step | s17, s13, the attack guard through the pipeline, both failure tests |
| the rename | s17 |
| the clause binding | s17 (its ledger reads answered) |
| the catch on a failed call | a call that fails changes nothing |
| the named-spell step | s28 |

The gate test (test 7) was first written against a field `checkBlock` does not return and passed
on nothing. It now reads every gate's findings, stamps the path record the app stamps, runs the
spider at print's own CR, and requires a print finding to exist before it trusts the absence of a
failure.

**Test 5 (both printings) is proven on the replayed sheets, not in jest.** The 2014 printing is
made outside `generateReskin`. s13 is a 2014 sheet and s28 a 2014 sheet: both stored printings are
read below.

## The three sheets

**s17 Young Black Dragon** (`undead, breath is necrotic`), 2024 only:

```
before  Acid Breath (Recharge 5-6). Dexterity Saving Throw: DC 15, each creature in a 30-foot-long, 5-foot-wide Line. Failure: 49 (14d6) Acid damage. Success: Half damage.
after   Necrotic Breath (Recharge 5-6). Dexterity Saving Throw: DC 15, each creature in a 30-foot-long, 5-foot-wide Line. Failure: 49 (14d6) Necrotic damage. Success: Half damage.
```

Unchanged as ruled: `Rend … plus 3 (1d6) Acid damage`, `Immunities Acid`, AC 18, HP 136. The audit,
which said "Change the damage type of Acid Breath to Necrotic" last round, now flags nothing.
Ledger: `1 ask(s) — 1 answered`.

**s13 Cinder Perch Spider** (`giant spider that spits fire instead of webs`):

- 2014 printing: Traits Cinder Spit, Spider Climb, Web Walker; Actions Multiattack, Bite, Cinder
  Spittle (1/Day). **Web (Recharge 5-6) is gone.** Every other row is word for word as before.
- 2024 printing: the same six rows, no Web.
- The lint's `spell-name-collision: "Web"` is gone, so the sheet reads clean.
- **New audit finding:** Web Walker "grants knowledge of creatures on 'the same web', but nothing
  in the statblock creates … a web". This is the leftover the work order kept on purpose; the call
  never names Web Walker. It raises no FAIL.

**s28 Madame Zolga**:

```
before  1/day each: Cone of Cold, Fly
after   1/day each: Cone of Cold, Fly, Hold Person, Mirror Image
```

Both printings carry the same list. Print's nine spells all stay. Hold Person went on at 1/Day
because the engine's own list had already gated it to 1/Day; Mirror Image was not on that list.
Ledger: no longer spell-missing (see the top for why it reads never-written).

## Every typed-change line, both forties

Off the trace, in sheet order:

```
G13  typed change asked: 1 kept, 0 refused
G13  typed change: Actions/"Web (Recharge 5-6)" leaves — the GM typed "spits fire instead of webs"
G17  typed change asked: 1 kept, 0 refused
G17  typed change: Actions/"Acid Breath (Recharge 5-6)" is now "Necrotic Breath (Recharge 5-6)" dealing Necrotic — the GM typed "breath is necrotic"; print's numbers stand (answers "breath is necrotic")
G22  typed change refused: damage_type Scratch to random spells «casts random spells when it attacks» — "random spells" is not a damage type
G25  typed change refused: damage_type Rend to Piercing «spear» — the quote is not the GM's own words
G28  print canon: spell list — the GM named Hold Person and Mirror Image; added at 1/Day Each, 1/Day Each beside the Mage's own
C07  typed change refused: remove Multiple Heads «stumps smoke instead of regrowing» — the absence answer already holds these words
```

The other 18 printed-monster sheets read `typed change asked: 0 kept, 0 refused`.

G25's refusal is `vetQuote`'s own rule: a single word under six letters is not a quote. The change
would have been wrong anyway (a spear is not a new energy type).

## Scoreboards and lint

| | Before | After | Predicted |
|---|---|---|---|
| GM forty asks | 61: 27 answered, 7 mismatch, 27 open | 61: **28** answered, 7 mismatch, **26** open | 29 / 7 / 25 |
| GM forty facts | 8 of 8 | 8 of 8 | 8 of 8 |
| Canary asks | 39: 26 answered, 4 mismatch, 9 open | 39: 26 / 4 / 9 | unchanged |
| Canary facts | 8 of 8 | 8 of 8 | unchanged |
| Blocks with a FAIL, GM forty | 11 | 11 | |
| Blocks with a FAIL, canary | 5 | 5 | |
| GM clauses dropped | 34 of 105 | 33 of 105 | |

## Cost

23 of the 80 sheets made the new call (10 GM forty, 13 canary). Its prompt runs 1,172 to 1,467
characters (median 1,285), **0.9%** of those sheets' total prompt text.

## For the plan

1. **Madame Zolga's spell clause reads never-written** with both spells on the sheet (top of this
   report).
2. **The spell reader reads names, not meaning.** `spellsNamedIn` is the ledger's existing reader,
   shared as the work order asked. Several SRD spells are ordinary words (Shield, Light, Fly,
   Command, Web), so a GM typing "a mage with a shield" on a printed caster would now get the
   Shield spell added. No sheet on either forty does this. It is the same reading the ledger
   already relied on, now with a consequence.
3. **s13's Web Walker** is flagged by the audit as pointing at a web nothing makes.

## Commits

Ready to push; nothing pushed.
