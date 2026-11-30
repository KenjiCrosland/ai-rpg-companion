# Work order: a freehand row heals its monster only the ways print does

**Fable to Opus, 6 December. Do not start until the owner says go.**
Read first: `scripts/smoke-evidence/MEASURE-freehand-heals-2026-12-06.md` (the measurement this
order rests on) and `scripts/smoke-evidence/MEASURE-arms-2026-12-05.md` (how a change is judged).

## 1. The fault

The owner found two traits in his own use, both written freehand:

- **Crown of Embers:** "Whenever a creature within 30 feet of the pumpkin king takes Fire damage,
  the pumpkin king regains 17 (5d6) Hit Points."
- **Reeling Blades:** "Whenever the knife ball deals Slashing damage with Blades on its turn, the
  knife ball regains 9 (2d8) Hit Points."

Each heals on something that can happen many times a round and costs the monster nothing. Print
never does this. In 329 blocks a monster heals itself at the start of its own turn
(Regeneration), when it takes one named damage type (the golems' Absorption), or by something it
spends on one target (the Vampire's Bite, the Will-o'-Wisp's Consume Life). The engine's present
check (`healOk` in `reskin/author.mjs`) only asks that the heal names an amount and has a trigger,
so both rows pass.

It reproduces. On the batch `heal-twelve`, the fire spirit shipped the Crown of Embers rule on
11 of 11 sheets rolled (the recording and ten re-rolls), and **the row came from the catch-up call, not the one-row writer.**
The two writers share one set of row forms (`formsSpec`) and one parser (`parseAuthorResponse`),
so the fix goes there and covers both.

## 2. The fix in one sentence

The writer says **when** its row heals, as one more field on the trait and reaction forms; the
engine refuses a row whose answer is not one of print's ways, with the reason said back.

Whether a sentence "heals on something print never heals on" is a judgement of meaning, so the
call answers it and the code only validates the answer. No word list decides it.

## 3. What to build

### Part A — the question (`formsSpec`, `reskin/author.mjs`)

Add the field `heal_when` to the trait form and the reaction form, beside `heals`, and add its
bullet after the `"heals" ON A TRAIT OR REACTION` bullet. **Move the measured wording unchanged:**
`HEAL_WHEN_SLOT` and `HEAL_WHEN_LINE` in `scripts/lib/arms.mjs` are the text the measurement ran
with (the arm `heal-when-form`). The values are:

`none` · `its_turn` · `damage_it_takes` · `a_death` · `other`

Only the trait and reaction forms are asked. A heal inside an action the creature spends (a save
or an attack that drains) is print's third way and is left alone.

`heals` stays as it is and keeps its present job (one per-turn heal a sheet, and the
damage-and-heal refusal). Do not fold the two fields together in this order; that was not measured.

### Part B — the engine's checks (`parseAuthorResponse`, the same file)

1. Read `heal_when` on every trait and reaction. A value outside the five is treated as not
   answered.
2. Add one refusal to `traitWhy` and to `reactionWhy`:
   - **`other` is refused.** Reason, said back on the second ask: *it gives the creature Hit Points
     back on something no printed monster heals on (0 of 329) — print heals a monster at the start
     of its own turn, when it takes one named damage type, or when a creature dies; write one of
     those or leave the heal out.*
   - **Not answered, or `none`, on a row whose own text says the creature regains Hit Points, is
     refused** with: *the row gives the creature Hit Points back and the answer does not say when.*
     "Its own text says so" is the reader that is already inside `healOk` (the `regains / restores
     / heals / recovers … Hit Points` test, with its denial check). Lift it to one named function
     and call it from both places. **Do not widen it.** This is the owner's decision D1 below; if
     he says no, leave this half out and a row with no answer is checked as it is today.
   - `its_turn`, `damage_it_takes` and `a_death` pass this check and go on to every check that
     exists today (`healOk`, the damage-and-heal refusal, the rest).
3. Carry the answer onto the sheet row as `healWhen` whenever it is not `none`, the way `heals` is
   carried, so the blocks files and the trace show it.
4. Trace line for a refusal: the existing `seat authoring refused:` / `authored trait refused:`
   lines already print the reason. Nothing new is needed if the reason is in `refused`.

What happens after a refusal is what happens today for any refused row: the one-row writer is
asked once more with the reason (`seat asked again:`); the catch-up call's refused row does not
ship and its request stays unplaced. Do not add a retry to the catch-up call in this order.

### Part C — two small things left from the four-templates round

1. **`kill-mend` is sized at half a hit**, `{avg_half} ({dice_half})`, as `crushing-hold` was. It
   ran 24 (7d6) at CR 3 on the ghoul; print's one heal on a kill is the Will-o'-Wisp's Consume
   Life, 10 (3d6) at CR 2. Correct the template's comment: it cites print now (Consume Life), and
   my note that print has no heal on a kill was wrong. Keep `invented: true` only if the invention
   ledger test needs it for a row that is not print's words; say which in the report.
2. **A picked row is not marked "mismatch" by the timing reader.** In the ledger, an entry bound by
   the pick (`boundBy: 'pick'`) skips the `rowWhen` / `rowOften` comparison. Two calls have already
   called that template exact for that request; a regex over the row's wording then overruled them
   on all seven kill-mend placements ("asked on_hit, row reads at_will"). Only the pick's rows; the
   reader itself is the next order's business (section 6).

## 4. Tests (each one shown red with its subject removed, as always)

- Both prompts carry the question: the one-row writer's and the catch-up call's, on the trait form
  and the reaction form.
- **The known-bad answer is replayed.** Take the catch-up call's recorded answer for the fire
  spirit from `fixtures/recordings/heal-twelve-2026-12-06/08-cinderwisp.json` (the trait "Kindled
  Hunger"). With `heal_when: "other"` it is refused and the reason names print's ways. With no
  `heal_when` it is refused for not saying when (D1). Remove the check and the row ships: red.
- The same for the owner's two rows written as a writer's answer (Crown of Embers, Reeling Blades).
- A start-of-turn heal (`its_turn`), an absorption (`damage_it_takes`) and a heal on a kill
  (`a_death`) are kept, and reach the checks that exist today.
- A row that does not heal and gives no `heal_when` is kept. An unanswered question on a row with
  no heal costs nothing.
- `healWhen` is on the shipped row.
- `kill-mend` writes half a hit. A picked row whose wording the timing reader would call a
  mismatch is "answered" in the ledger; an anchored row with the same wording is still "mismatch".

## 5. How it is judged

**By arms, not by one scoreboard.**

1. **The heal twelve, before and after, three fresh rolls each**, from
   `fixtures/recordings/heal-twelve-2026-12-06` with `--live-from seat` (the one-row writer and
   everything after it roll fresh; the recording replays exactly at `b8c3231a`). Report, per arm
   and per roll, read off the shipped sheets and their trace lines:
   - every freehand row that heals the creature, with its `healWhen`, and which of them heal on
     another creature's event, on each hit, or on a spell being cast (before: the fire spirit on
     11 of 11 sheets; the target is **none on any roll**);
   - freehand heals in print's ways (these should still be written: a fall to nothing means the
     writers were scared off healing, which is a failure of a different kind);
   - typed requests answered, open, mismatch per set (`node scripts/read-arm-rolls.mjs`);
   - how many rows each refusal turned away, how many second asks the one-row writer made, and
     what the fire spirit, the leech and the grave-ash husk ended with.
2. **Both forties re-recorded one sheet at a time** (every writer and catch-up prompt changes, so
   expect most tapes to go live from the writer). `pick-as-taped` style proof that no prompt before
   the writer changed. Blocks files, CHECK files and the report as the standing order says; the
   forties' scoreboards are one roll each and are reported, not argued from.
3. The suite, `npm run build`, both strict replays after the closing refresh.

### Stop and report instead of pressing on if

1. A heal on another creature's event, or on each hit, ships on any roll after the change.
2. Answered requests on the heal twelve fall by more than the three rolls of the before arm vary
   among themselves.
3. Any prompt before the one-row writer changes.
4. The writers stop answering the question (the refusal "does not say when" turns away more than
   1 healing row in 10 over the three rolls), or the fix seems to need a word rule of any kind.
5. Freehand heals in print's ways fall to nothing.

## 6. Not in this order

Leads found on the way, each for the owner to rank; none is to be fixed here.

- **The timing reader marks about 10 of 15 "mismatches" falsely** on the two forties
  (`rowWhen` / `rowOften`). Whether a row answers a request should be a call's answer.
- **Thirty of 100 typed requests are credited to a row early, by shared words**, and never reach
  the invent call or the pick.
- **The name-match deletion** (`nameHit` in the lacks sweep). The owner has agreed it goes.
  These three are one kind of fault (a word match deciding meaning) and are the next order.
- A template for "heals from its own attack" (print: the Vampire's Bite), limited to the first hit
  on each of its turns. The pick asks for it in its own words on two of the heal twelve.
- A rider that needs the action seat although it adds no row (the slow, the crushing hold).
- `hostHolds` in `riderLandingOn` reads an array `imposes` as false.
- "Caustic Carapace" on canary s24 is missing its opening "When".
- Stacked heals: 2 of 76 sheets on the forties carry two. Not a pattern.

## 7. Owner's decision

**D1.** When the writer leaves the question unanswered (or answers `none`) on a row whose own text
says the creature regains Hit Points, should the engine refuse the row? Fable recommends yes. It
uses the text reader that already exists in `healOk`, unchanged, to check the call's answer against
its own row; it decides nothing about what the GM meant. Without it, a writer that skips the
question ships the heal unchecked.

**What the measurement says about the question** (ten runs of the heal twelve, section 4 of the
measurement file): listed in the row form, the writers answered it on 52 of 52 rows; on the 32 rows
that heal, every answer was right, and the 11 called `other` were exactly the broken ones,
including the catch-up call's fire-spirit row on 3 of 3 rolls. With the question only in the notes
under the forms it was skipped four times in ten, which is why Part A puts it in the form.
