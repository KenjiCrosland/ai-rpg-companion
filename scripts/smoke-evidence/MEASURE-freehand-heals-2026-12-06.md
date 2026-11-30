# Measurement: freehand rows that heal the monster (Fable, 6 December)

**Why this was measured.** The owner reported two traits while the four-templates round was being
built, both written freehand (no catalog template):

- **Crown of Embers** (pumpkin king): "Whenever a creature within 30 feet of the pumpkin king takes
  Fire damage, the pumpkin king regains 17 (5d6) Hit Points."
- **Reeling Blades** (knife ball): "Whenever the knife ball deals Slashing damage with Blades on its
  turn, the knife ball regains 9 (2d8) Hit Points…"

Both heal on something that can happen many times a round and that the monster does not pay for.
This file says what print does, how often our writers do something else, and whether a writer can
be asked a question whose answer lets the engine refuse such a row. It orders nothing by itself;
the work order is `plans/HANDOFF-freehand-heals-follow-print-2026-12-06.md`.

## 1. What print does (329 blocks, `src/data/srd52-monsters.json`)

Thirteen of 329 printed monsters give themselves Hit Points back in a fight. Every one does it in
one of three ways, and none carries two such rows:

| How print heals a monster | Printed rows |
|---|---|
| At the start of its own turn | Regeneration: Troll 15, Oni 10, Shield Guardian 10, Troll Limb 5 |
| When it takes one named damage type | Absorption: Clay, Flesh and Iron Golem, Shambling Mound |
| By something it spends, on one target | Vampire and Vampire Spawn Bite (an action, on a hit); Will-o'-Wisp Consume Life (a bonus action, on a creature at 0 Hit Points, 10 (3d6) at CR 2); Aboleth Psychic Drain (a legendary action, 5 (1d10)) |

The Hydra also regains 20 "when it grows new heads", which is its own start-of-turn rule. **No
printed row heals a monster when something happens to another creature, or each time one of
several attacks in a Multiattack hits.** (An earlier search of mine missed Consume Life and I told
the owner print has no heal on a kill. It has one. Corrected here and in the direction note.)

Blocks by number of rows in which the creature regains Hit Points: 316 with none, 11 with one, 2
with two. The two are the Troll (the second row only mentions regaining Hit Points) and the
Vampire (the second is Misty Escape, outside the fight).

## 2. What our writers do (`node scripts/measure-freehand-heals.mjs`)

Across every sheet file under `smoke-out/` (3,492 files; many are replays of the same sheet, so
these are counts of files and the wording list is de-duplicated): 702 rows give the creature Hit
Points back. 279 come from the body, 142 are print's own, 92 from catalog templates, 19 from the
pick, and **170 from the two freehand writers** (160 the one-row writer, 10 the catch-up call), on
4.9% of sheet files. By wording, the freehand ones are:

- **On a kill or a death nearby** — the largest group ("When the cube reduces a creature to 0 Hit
  Points…", "Whenever a creature dies within 10 feet…"). Happens once per death. Sound.
- **At the start of its own turn, often with a condition** ("While the knight is Bloodied, at the
  start of each of its turns…"). Print's Regeneration with a gate. Sound.
- **When it takes one damage type** ("When the warchief takes Thunder damage…"). Print's
  absorption. Sound.
- **On something that happens to another creature, or on each hit** — the owner's two, and from
  the twelve below: "Whenever a creature or object within 30 feet of the cinderwisp takes Fire
  damage, the cinderwisp regains 6 (1d12) Hit Points"; "When a spell is cast within 30 feet of the
  grave-ash husk, it regains 13 (3d8) Hit Points"; "When the bat-winged leech hits a creature with
  its Bite attack, it regains 6 (1d12) Hit Points" beside Regeneration 10; "Whenever a creature
  within the archon's Aura of Authority is Poisoned or drops to half its Hit Points or fewer, the
  archon regains 14 (4d6) Hit Points". **These are the fault.**

The engine's present check on a freehand heal (`healOk` in `reskin/author.mjs`) asks only that the
row names an amount and has a trigger or a limit. Every row in the last group passes it.

## 3. The fault reproduces (batch `heal-twelve`)

`scripts/smoke-batches/heal-twelve.json` is twelve concepts that invite a heal (the owner's two,
and ten more). Recorded once, one sheet at a time, as
`reskin/__tests__/fixtures/recordings/heal-twelve-2026-12-06`.

- **The fire spirit ("heals whenever anything burns nearby") shipped the Crown of Embers rule on
  11 of 11 sheets** (the recording and ten re-rolls: Kindled Hunger, Kindled Feast, Feast of
  Flames, Kindled Renewal and others, all "a creature or object within 30 feet takes Fire damage →
  regains 6 (1d12)").
- **It came from the catch-up call, not the one-row writer.** The two share one set of row forms
  (`formsSpec`), so a fix in one writer only would have missed it.
- The grave-ash husk shipped a heal tied to any spell cast nearby on 7 of 11 sheets (six a Reaction
  that heals half the spell's level, which is small; one a trait that heals 13 (3d8)); the
  leech shipped a heal on each Bite hit, beside Regeneration 10, on 5 of 11.

Stacked heals looked bad on this twelve (the knife ball carries three) but the twelve is built to
invite heals. **On the two recorded forties only 2 of 76 sheets carry two self-heal rows**, and on
one of those the GM typed both. Not a pattern there; nothing is ordered for it.

## 4. Can the writer be asked? (arms on the same twelve)

The question, added to the trait and reaction forms: **`heal_when`** — when does the row give this
creature Hit Points back: `none`, `its_turn`, `damage_it_takes`, `a_death`, or `other` (anything
else: something that happens to another creature, each time it hits, a condition someone has, a
spell being cast). The wording is `HEAL_WHEN_LINE` and `HEAL_WHEN_SLOT` in `scripts/lib/arms.mjs`.
Read with `node scripts/read-heal-answers.mjs <arm run folders>`; "heals" below means the row's own
text says the creature regains Hit Points.

| Where the question was put | Runs | Rows returned | Answered | Rows that heal | Answered |
|---|---|---|---|---|---|
| In the notes under the forms only (`heal-when`, `heal-when-catch-up`) | 4 | 35 | 21 | 22 | 13 |
| **In the row form itself, beside `heals`** (`heal-when-form`, `heal-when-form-catch-up`) | 6 | 52 | **52** | 32 | **32** |

- **A question only in the notes is skipped four times in ten.** Listed as a field of the row, it
  was answered on every row, by both writers.
- **The answers are right.** I read all 32 healing rows of the second arm against their answers:
  `a_death` 9 (every one a kill), `its_turn` 11 (every one "at the start of each of its turns"),
  `damage_it_takes` 1 (the pumpkin king's fire), `other` 11. The 11 are exactly the fault: the
  catch-up call's fire-spirit row on 3 of 3 rolls ("when a creature or object within 30 feet
  takes Fire damage"), a heal on any spell cast nearby (3), a heal on each hit (3), a heal on
  another creature's turn (2). None of the 21 sound rows was called `other`.
- In the first arm, of the 13 answered, 12 were right and one said `none` on a heal on each Bite
  hit. So a wrong `none` happens, and the engine should not take `none` on faith when the row's
  own text heals (decision D1 in the work order).
- **The existing `heals` answer cannot do this job.** It asks only whether the row heals every
  round for free. The fire spirit's row answers `false` to that, and so does a heal on a kill, so
  it cannot tell the two apart.
- Asking the question changes nothing by itself. The fire spirit shipped the same row in every
  one of these runs, because nothing acts on the answer yet. With the check built, every one of
  the 11 `other` rows would have been refused and said why.

Ten arm runs in all, twelve sheets each, no misses. The run folders are under `smoke-out/`
(`arm-heal-when*`), which is not committed; the numbers above are from their `calls.json`.

## 5. Found on the way (not part of the heal fault)

- **The scoreboard's "mismatch" is mostly a false alarm.** All 15 mismatches on the two recorded
  forties come from one check that reads a row's timing from its wording (`rowWhen` / `rowOften` in
  `generate.mjs`) and compares it with what the request asked. Read one by one, about 10 of the 15
  rows do what was asked: "2d6 poison at start of turn" is marked wrong on a row that deals 7 (2d6)
  Poison at the start of the turn; "heals when he kills" is marked wrong on the new kill template;
  "can reroll one attack against her per round" is marked wrong on a row that does exactly that.
  About 4 are real (the hat thief has no stealing; "gets a free bite when he drops someone" is a
  plain attack), and those are flagged for the wrong reason. **This also weakens a number I gave on
  5 December** (`MEASURE-arms-2026-12-05.md`: a freehand row tied to a request is a mismatch 26% of
  the time against 3% for catalog rows). That gap was counted with this check, which reads freehand
  wording worse than template wording, so part of it is the check and not the rows. The audit's
  flag rates from 30 November (68% against 2%) were measured another way and stand.
- **Thirty of 100 typed requests on the two forties never reach the invent call or the pick**
  because a row was credited with them early, by shared words. Twenty of those end "answered", six
  "mismatch", three open. Several credits are doubtful ("totem that gives allies +2 to hit" credited
  to Spear; "kicks barrels" to Kick; "lance attack does extra 3d8 on a charge" to Great Weapon
  Master).
- **The pick says in its own words what the catalog lacks for heals:** "drinks blood to heal
  itself" → `drain` called partial ("a separate save at range, not healing from its own Bite");
  "regains health when he wounds his foes" → none ("no template heals the attacker from damage it
  deals"). Print's form for this is the Vampire's Bite. A template for it is a lead for the next
  templates round; welded to an attack used several times a turn it would be Reeling Blades again,
  so it needs "the first time on each of its turns".
- One row on the canary reads "A creature hits the scythe with a melee attack, acid seeps from the
  shell…" (Caustic Carapace, s24): the opening "When" is missing.

## 6. After it landed: Fable's check of the round (6 December)

Opus's report is `HANDOFF-freehand-heals-2026-12-06.md`. Checked independently:

- **Tapes.** 67 changed, as reported. On every changed tape, no call before the first writer call
  changed except the pick, on 41 sheets, and there by one line only (`- kill-mend [Traits]: …`);
  every one of those pick answers is the recorded one. Every writer prompt on a replayable tape
  carries the question. Both forties replay exactly (39 of 39, 38 of 38). Suite 6,253 passed.
- **The fault is gone on the rolls.** Read row by row in `BLOCKS-heal-twelve-2026-12-06.md`: on the
  36 sheets of the three "after" rolls, every row that heals the monster does it at the start of its
  own turn, from a damage type it takes, on a kill or a death, or by an action it spends. None heals
  on another creature's event or on each hit. Before: 9 such rows on 36 sheets.
- **On the forties the check fired on three sheets.** One was right: the canary's plague archon
  ("whenever a creature within 10 feet fails a saving throw … the archon regains", answered `other`,
  refused; the previous recording shipped that kind of row). Two were wrong, below.
- **The worry about more double refusals does not hold on the forties.** On the heal twelve they
  rose from 13 to 27; on the two forties (77 sheets) they went 26 to 22 and second asks 38 to 37.
- **Four mutations of Fable's choosing.** Two went red (the ledger skip widened to anchored rows;
  the denial no longer read). **Two stayed green: nothing tests the REACTION side** of two things
  the trait side tests — an answer outside the five values, and `healWhen` on the shipped row. The
  code is right in both places; the tests are missing.

**The half of D1 that Fable recommended is wrong, and should be narrowed.** D1 refuses a row whose
text mentions regaining Hit Points when the writer answered `none`. On the forties that fired three
times, and all three were honest answers:

| Sheet | Row | The writer said | Why `none` was right |
|---|---|---|---|
| GM s20 Lady in the Reeds | River-Mist Unbinding: "… until she regains Hit Points or finishes a Long Rest" | none | nothing is healed; the words end a duration |
| GM s25 Grumm | Totem of Mending: "That ally regains {dmg} hit points" | none | it heals an ally, not Grumm |
| GM s25 Grumm | Troll Mending: "3/Day, as an action Grumm restores {dmg} Hit Points to another troll" | none | the same, and **the GM typed it**: "3/day he can heal another troll 2d8" |

After the first refusal the writer changed its answer on Totem of Mending from `none` to `other`,
which is wrong, and was refused again. So the text reader overruled the call three times, was wrong
three times, and once pushed the call into a wrong answer. Across every run with the question in
the row form, a wrong `none` on a real self-heal has been seen 0 times in about 60 healing rows.
The rule the house already has applies: a text reader is a fallback for a call that did not
answer, never a tiebreaker against one that did. The follow-up order narrows D1 to the missing
answer.

**Leads, not ordered.** (1) The existing amount check (`healOk`) has the same false alarm on the
Lady's row ("heal names no amount"), from before this round. (2) The denial reader excuses a heal
when "can't" appears in the same sentence: "regains Hit Points equal to the damage dealt, and its
Regeneration can't be suppressed" skips the amount check. (3) The invented bonus-action heal
(`second-wind`) gives a CR 3 ghoul 24 (7d6) twice a day beside its new 13 on a kill; print has no
bonus-action self-heal to size it against. (4) Where the pick places the heal on a kill, the other
seat is sometimes handed the same request and adds a second heal for it (the ghoul).

