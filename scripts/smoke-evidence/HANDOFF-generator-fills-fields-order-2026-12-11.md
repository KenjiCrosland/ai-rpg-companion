> **Retired 13 December 2026** (the owner: "retire it"). This was `plans/HANDOFF-generator-fills-fields-2026-12-11.md`,
> the stage 6 order, kept here as written. Built 11 December: Part 0 `8a22ea90`, Part A `55e6c030`, Part B `c2e6236b`,
> Part E `13a8af49`, Part C2 `4755372d`; Part C withdrawn (section 11). Reports beside this file:
> `HANDOFF-generator-fields-part-0-report-2026-12-11.md`, `…-part-a-report-…`, `…-part-b-report-…`,
> `…-part-e-measured-…`, `…-part-e-report-…`, `…-part-c2-report-…`. Audited by Fable, sound:
> `AUDIT-stage-6-and-maker-2026-12-13.md`. Left for later: the engine's checker reading by fields throughout (the
> generator order), the 85 rows that do not come back exactly, and legendary actions that name a renamed attack.

# Work order: generated sheets and the fields (action forms, stage 6), in parts

**For:** Opus, building over several days without Fable. **From:** Fable, 11 December 2026. **Owner:** Kenji ("please
write the plan fable … I'm setting opus free for a few days for you to audit later", 11 December).
**Before this:** `plans/PROPOSAL-action-forms-2026-12-03.md` (stage 6), `scripts/smoke-evidence/AUDIT-stage-6-and-maker-2026-12-13.md` (add a
row there after every part), `plans/HANDOFF-generator-to-the-cards-2026-12-02.md` section 7d item 5 (the Multiattack
priced as its best attack), and `scripts/smoke-evidence/HANDOFF-2014-legendary-attacks-report-2026-12-08.md` (the last
change of this kind, and its method).

Fable is not there to ask. Where this order says **stop**, write what you found at the top of the audit file, tell
Kenji in two sentences, and go on to the next part that does not depend on it. Where it says **Kenji decides**, show
him the table it names; his yes or no is enough.

## 1. What stage 6 is for

A sheet the generator makes holds sentences only. Every form-made row also holds its **fields**, and the page prices,
renames and rewrites from those. So the same monster reads differently depending on how its rows got there:

- **The price differs.** The recorded Pit Fiend's Multiattack ("one Bite, two Devilish Claws, and one Fiery Mace")
  reads **43** damage per round as generated, and **113** the moment the same sentence has fields. The typed
  sentence is priced as "one attack, at the best one"; the fields are priced attack by attack. 113 is right.
- **A rename breaks it.** Rename an attack on a generated sheet and its Multiattack still names the old one. With
  fields the page writes the Multiattack again.

Stage 6 closes both, for sheets already saved and for new ones.

## 2. What was measured (11 December)

`node --import ./scripts/alias-loader.mjs scripts/measure-generator-fields.mjs` (new, in the repo), on the 80 recorded
sheets of both forties, which are the generator's own output:

| | |
|---|---|
| Rows under Actions, Bonus Actions, Reactions, Legendary Actions | 362 |
| The page's reader reads into fields | **225** (113 attacks, 68 Multiattacks, 38 saves, 6 legendary "use an attack") |
| Recognised, but no form holds it | 48 (23 of them 2014 saves whose area is in a free-written lead) |
| Not a form's row (Parry, Teleport, a heal) | 89 |
| Of the 225, the page's writer gives back the generator's sentence exactly | **140** |
| … the same but for markup or spacing | 54 |
| … differs | 31 (mostly a 2014 Multiattack: "three Cleaver attacks" becomes "three cleaver attacks") |
| Rows that carry the template they came from | **19 of 362** |
| Sheets whose damage per round moves with fields on every row that reads | 3 of 80: Purple Worm 78 → 93, Pit Fiend 43 → 113 (below → in), Ancient Gold Dragon 146 → 141 |

Across the SRD the same change moved many more sheets when it was last measured (the stage 0 report, 4 December: 122
sheets in the three sources, each with a named cause; the generator order counts 65 of 329 monsters in 2024 and 89 of
327 in 2014 with a mixed Multiattack). Part A measures it again on today's code.

## 3. What this plan decides

1. **The page's reader fills the fields, not the engine's templates.** The proposal said "when it builds a row from a
   template". Only 19 of 362 rows carry a template, and the reader is already what the page trusts on every row. It
   never guesses: a row it cannot read stays a sentence.
2. **The engine is not touched.** The generator's own checks keep reading sentences as they do today. Every part must
   leave both replays exact. Making the engine price by fields changes what it generates, needs both forties recorded
   again, and belongs to the generator order (Part D, not in this order).
3. **No sentence is rewritten.** A row gets fields only when the writer gives back the generator's sentence exactly.
   The 85 rows that read but do not come back exactly stay sentences in this order; Part A lists them by shape.

## 4. Part 0: three small debts (tests only)

1. `tests/lifecycle/statblock-edit-feedback.spec.js`: the Details test added in `4f524566` opens a 2024 sheet. Add the
   same checks on a 2014 sheet (Captain Iress Vane): the bar is mounted twice in `StatblockGenerator.vue` and only one
   is covered. Proof: take `:panel-shown` off the mount the 2014 sheet uses; the new case goes red.
2. `format-2024/__tests__/declared-damage.spec.js`: a declared row is skipped by three reads that have no test: the
   eye-ray table ("fires three rays"), the spell block, and an option under a limited menu ("uses one of the
   following"). One case each, with its mutation proof (remove that one guard; the case goes red).
3. `scripts/measure-action-forms-roundtrip.mjs` crashes on today's code (it does not know the kinds added since
   4 December). Make it run; change nothing it measures.

## 5. Part A: measure, and write it down (no product code)

Report: `scripts/smoke-evidence/HANDOFF-generator-fields-part-a-report-2026-12-11.md`. It answers:

- **A1. What moves if the page prices every row the reader reads by its fields.** For SRD 2024, SRD 2014 and the 80
  recorded sheets: each sheet that moves, from → to, its verdict before and after, and **a named cause** read off the
  damage read's own parts (not guessed from the size of the move). Then per edition: how many monsters sit outside
  typical before and after; and the typical figure at each CR before and after, as
  `scripts/build-expected-values.mjs` would write it.
- **A2. The 85 rows that read but do not come back exactly**, grouped by shape, three examples each, and for each
  shape one line: is the generator's sentence or the writer's the one print would write? (Check against
  `src/data/srd52-monsters.json` and the 2014 SRD in `reskin/print-2014.mjs`; print overrules both.)
- **A3. Three facts about the machinery**, each with the file and line: where a finished sheet leaves generation and
  reaches the page; what a replay compares to call a sheet "exact" (the card, the stored sheet, which keys); and
  whether anything in generation reads `src/data/expected-values.json`.
- **A4. What the editor shows on an attack row with fields that it does not show on the same row without** (and the
  other way): open the recorded Pit Fiend in the editor twice, once as saved and once with `readSheet` run on it
  first, and list every difference in controls row by row (Re-roll, "Built on", the notes). Pictures of one row each way.

**Kenji decides after Part A** (show him A1's summary: sheets moved per source, monsters outside typical before and
after, the three largest moves of typical): does the page price read rows by their fields? Fable's recommendation is
**yes**, when every cause in A1 is one of these:

- a Multiattack that names more than one attack, priced attack by attack in place of "the best one, times the count";
- a Multiattack whose count the old read did not take ("uses Fire Ray twice", "seven");
- an attack whose damage the old read summed differently from its fields, where the fields match the printed sentence.

A cause that is none of these: leave those rows priced as today, say so in the report, and go on with the rest.

## 6. Part B: the page prices a row the reader reads by its fields

Only after Kenji's yes. Page only.

- In the damage read (`reskin/damage-read.mjs`), a row with no fields that the reader reads is priced as a row with
  those fields is: the Multiattack line by line, an attack from its fields. Saves usable every round and legendary
  "use an attack" rows already work this way (`unlimitedSavesOf`, the legendary block); follow them, and use the
  `readerView` that `sustainedOf` already builds.
- **The engine's checker shares this file.** If both replays stay exact with the change in the shared read, leave it
  there. If either replay moves, make it something the page asks for (an option `bestThreeRounds` passes down, off by
  default) so the checker reads as before. Do not record anything again.
- Where a Multiattack is priced line by line, each attack's note carries its own amount, and the "counted at Bite's
  damage" note (`named`) no longer appears on those rows.
- Rebuild `src/data/expected-values.json`.

Tests, in a new `format-2024/__tests__/read-rows-priced.spec.js`:

1. Write the "before" figures first, for all 736 sheets. After: exactly the sheets in A1 move, to A1's figures, and no
   other.
2. Typed and form-made read the same: the recorded Pit Fiend reads 113 as saved, 113 with `readSheet` run on it, and
   113 with its Multiattack made by the form. The same for one 2014 sheet with a mixed Multiattack.
3. A row the reader does not read is priced as before (pick one from A1's "not moved" set whose Multiattack is unread).
4. The typical figures and band widths are those of A1's table.
5. Earlier orders' pinned tests that name a moved sheet are updated with a dated note, as `LATER_MOVES` was.

Mutation proofs as always (run each filter unmutated first, print the counts). Then the cadence, both replays exact.

## 7. Part C: a new sheet keeps its fields

Only after Part B is committed.

- At the point A3 found, after every engine check has run, the finished sheet goes through the reader once. A row
  gets `fields` (with its `id`, and `cost`, `once`, `trigger` where the reader gives them) **only when the writer
  gives back its sentence exactly**. Such a row is marked as read by the page, not made by a form (a key on the row;
  name it once and use it everywhere). Sheets already saved are not changed: Part B already prices them the same.
- **The editor must look and behave on such a row exactly as it does today, with one exception: renaming an attack
  writes again the Multiattack that names it.** In particular Re-roll stays (it is hidden only on a row a form
  made), and whatever A4 listed must come out with no difference. Re-rolling such a row replaces it; the new row is a
  sentence until the sheet is next saved or read.
- **Stop** if that cannot be had without a control appearing or vanishing on generated rows. Kenji has not seen it,
  and it needs a board.
- Replays: every sentence and number identical; the only difference is the new keys. Compare with those keys taken
  off. **Stop** if the replay tool cannot be asked to compare that way without changing what it calls "exact".

Tests: a new sheet's rows have fields exactly where the reader reads and the writer agrees (count them on the recorded
sheets: 140 today); damage per round of each recorded sheet with and without the keys is equal (Part B made it so);
the rename case end to end on a generated 2024 sheet and a 2014 one; A4's list re-run with no difference; Re-roll
present on a marked row and absent on a form-made one.

## 8. Part D: not in this order

The engine's checker pricing by fields (the generator order's parked item 5), the 85 rows that do not come back
exactly, and old saved sheets gaining stored fields. Each needs Fable or a re-record.

## 9. After every part

1. The cadence: `npx jest src/tools/statblock-generator src/util src/components src/parchment --maxWorkers=2 --silent`,
   `npm run build`, `npm run test:e2e:mocked`, and both replays (`SMOKE_TIMEOUT_MS=300000 node
   scripts/smoke-statblock.mjs --replay <dir>` for `gm40-2026-11-25` and `baseline-2026-11-25`; 39 of 39 and 38 of 38).
   No `src/` edits while a replay runs.
2. A report in `scripts/smoke-evidence/` (one per part), with the counts, the mutation proofs, and pictures where the
   page changed.
3. **A row in `scripts/smoke-evidence/AUDIT-stage-6-and-maker-2026-12-13.md`**: the commit, what it does, and "what to look at": anything you
   were unsure of, any choice this order left open, any test whose first version stayed green under its mutation.
4. Commit only when Kenji says so, one commit per part. Never push.

## 10. Stop, in any part

- A replay that is not exact.
- A sheet that moves and is not in A1's table, or moves to another figure.
- Anything that would need a new pattern over a row's words to decide what it means. The reader's forms are print's
  own, closed; do not widen them in this order.
- A sentence on any stored or generated sheet that would change.

## 11. Fable's comment after Parts 0, A and B (11 December, evening): two small parts replace Part C

Parts 0, A and B read right from their reports; I have not audited Part B's diff line by line, so its audit row stays
open. Two changes to the plan, each waiting on Kenji's yes.

### Part C as written is withdrawn

After Part B a generated sheet is priced as if its rows had fields. Storing fields at generation would add only one
thing a GM can see, the rename, and it costs two things: a looser replay check and an editor rule for who built a row.
Not worth it. **A generated sheet stays sentences.** The rename is done in the editor instead (Part C2), which touches
no generated sheet, so nothing about replays or Re-roll comes up. The owner's ruling stands for later: Re-roll is
always there on generated creatures.

### Part C2: renaming an attack rewrites the Multiattack that names it (editor only)

- When a row is renamed in the sheet editor and the Multiattack has no fields: read the Multiattack on the sheet **as
  it was before the rename**. If the reader reads it **and the writer gives back its sentence exactly**, give the
  Multiattack those fields in the edit copy (and ids to the rows it points at), then let the existing rewrite
  (`rewriteFieldRows`) write its sentence with the new name. It is saved like any other edit.
- If it is not read, or does not come back exactly (25 of the recorded 2014 Multiattacks, with their capital attack
  names): leave the sentence alone, as today. No sentence changes unless the GM renamed something it names.
- The Multiattack only. It has Edit, not Re-roll, so no control changes. A legendary action that names the attack
  ("makes one Rend attack") is left out: count them on the recorded sheets and report the number.
- Tests: end to end on the pinned Pit Fiend: rename Fiery Mace; the Multiattack's sentence names the new name, damage
  per round is still 113, and after save and reload the stored sentence has it. A 2014 sheet whose Multiattack does not
  come back exactly: renamed, its sentence is unchanged. Opening and saving a sheet with no rename changes nothing in
  it (compare the stored sheet before and after). Mutation proofs as always. The cadence, both replays.

### Part E: price "replace one attack with a Tail attack"

The five monsters Part B left alone (Ice Devil, the four lycanthropes) read too high today and would read too low by
their fields. The rule: **when a Multiattack's fields replace one attack with another attack, the routine is the
better of the lines as written, and the lines with their weakest single attack swapped for that attack.** Ice Devil:
three Ice Spears 72; swap one for the Tail, 24 + 24 + 33 = **81**. Werebear: two Handaxes 28; swap one for the Bite,
14 + 17 = **31**.

- Measure first, no product code: every sheet in the 736 that moves (expect the five, and nothing else; a form-made
  Multiattack with such a swap would move too, and no stored sheet has one). **Show Kenji the table; build on his yes.**
- Then: the rule in `sustainedOf` where a Multiattack with fields is priced by its lines, for stored and read fields
  alike, and the exception in `readRowsView` comes out. The swapped-in attack's note: "The routine swaps one attack
  for this: N more a round." The typicals are rebuilt; expect 2024 CR 2 to CR 5 to move by a point or not at all.
- Tests as Part B's: the before figures first, only the table's sheets move, typed and form-made read the same on the
  Ice Devil, the mutation proofs, both replays.

Order: Part E first (it finishes what Part B started), then Part C2. Each gets its report and its row in the audit
list, and is committed on Kenji's word.
