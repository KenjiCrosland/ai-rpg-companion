# Work order: the catalog can be edited without re-rolling the forties, and six templates are fixed

Fable to Opus, 30 November 2026. Branch `statblock-enhancments-part-2`.
Direction this serves: `plans/DIRECTION-typed-asks-pick-from-the-catalog-2026-11-30.md`.
Evidence: `scripts/smoke-evidence/MEASURE-catalog-coverage-2026-11-30.md` (section 3 and the raw
"flagged catalog row" listing), `scripts/measure-row-soundness.mjs`.

**Do not start until the owner says go.**

## 1. The problem

The owner wants the template catalog to become the library that answers what GMs type. Two things
stand in the way of touching it at all.

**Every catalog edit re-rolls both forties.** A template's rules text is shown to the model on the
template-picking call (family `fit`). Change one sentence in one template and the prompt changes
wherever that template is on the menu. For the six templates below that is **118 `fit` calls on
73 of the 80 tapes**, while only **12 sheets** carry a row from any of them. Re-recording 73 sheets
from their `fit` call would re-roll which template each one picked, and the round could not tell a
text fix from dice.

**Six templates have a real hole in their fixed text.** The end-of-sheet audit flags the same
sentence every time the row is drawn.

## 2. A correction to the measurement: print overruled four of my eleven

`MEASURE-catalog-coverage-2026-11-30.md` named 11 templates with a real hole. Checked one by one
against `src/data/srd52-monsters.json` before writing this, that list was wrong in four places:

| Template | The complaint | What print says | Verdict |
|---|---|---|---|
| curse-debt | the curse has no way to end | 8 of print's 11 curses state no end ("it is cursed. While cursed, …": Mummy, Rakshasa, the lycanthropes). The owner ruled this wording on 18 November | **not a hole. Do not touch** |
| swallow | "that the creature hit with a melee attack this turn" | print keys Swallow on a Grappled creature, which needs a grappling attack this template exists to do without. A hit earlier in the same turn is something a table remembers | **not a hole** |
| bound | nothing happens if it is forced past the limit | print's own Bound (Shield Guardian) has no such clause | **not a hole** |
| herd | "using the safest available route" | Fable recalls "by the safest route" as the 2024 wording of Fear and Dissonant Whispers. Spells are not in this repo, so it cannot be checked here | **leave alone** |

So this round fixes **six templates**, clearing 11 of the 41 complaints, and one shared phrase
(Part C) that would clear a twelfth.

## 3. Step 0: read before changing anything

Write the answers at the top of the report and go on, unless one trips a stop rule.

1. **Which calls show a template's rules text.** I counted only `fit`. Confirm no other family's
   prompt lists templates with their text (the idea call, the seat call, the body-verdict list).
2. **Whether a row's own final name can be kept in its own text through later renames.** The audit
   and other passes rename rows. Part C puts the row's name inside its own sentence. Say whether
   the existing rename path updates a row's mention of itself, or would leave a stale name.
3. **Every place the six texts live.** `shapes.mjs` holds the banded frames; `library.mjs` holds
   stock rows that repeat some sentences (the lure at line 83, the wind-up at line 337). A fix
   applied in one and not the other is half a fix. List every site.

## 4. Part A: re-key the tapes when only catalog text changed

A way to bring the recordings up to date after a catalog text edit **without asking the model
again which template to pick.**

**The rule.** A recorded `fit` answer is carried over to the new prompt only when both of these
hold between the old prompt and the new one:

- the list of template ids offered is the same, in the same order;
- everything outside the TEMPLATES block is the same.

Then the only difference is the wording of templates the model was already choosing between, and
the recorded choice stands. Anything else is a real miss and is treated as one.

**What it does.** For each sheet: replay; a `fit` call with no recorded answer that passes the rule
is served the recorded answer of the same `fit` call (first with first, second with second) and is
written to the new tape under its new prompt. Every other call is served by its prompt as today,
and goes live where the prompt really changed (the audit and the 2014 conversion on a sheet whose
row text changed). One sheet at a time, as every re-record is.

**Two proofs, both in the report:**

1. **With nothing changed in `src/`, re-keying leaves every tape's `calls` and `sheet` identical.**
   Run this first, before Part B.
2. **After Part B, every sheet that carries none of the six templates' rows is identical to its old
   tape.** That is 68 of the 80.

It carries `fit` only. If Step 0 item 1 finds another family showing template text, stop.

## 5. Part B: the six fixes

Each is the template's fixed sentence. Print's wording is used where print has the ability. Apply
to every band and every site Step 0 item 3 found.

| Template | Now | Becomes |
|---|---|---|
| **lure** | "…has the Charmed condition {duration}, and while Charmed this way, it must move toward the creature by the safest available route on its turn." | "…has the Charmed condition {duration}. While Charmed this way, if the target is more than 5 feet from the creature, the target moves on its turn toward the creature by the most direct route, trying to get within 5 feet of the creature. It doesn't avoid Opportunity Attacks; however, before moving into damaging terrain and whenever it takes damage from a source other than the creature, the target repeats the save, ending the effect on itself on a success." Print's Harpy, Luring Song. Bands that end "…and can't take Reactions" keep that as a closing sentence: "While Charmed this way, the target can't take Reactions." |
| **faultless-tracker** | "The creature knows the direction and distance to any creature it has damaged within the last 24 hours, as long as the two of them are on the same plane of existence." | "When the creature damages another creature, it can choose that creature as its quarry, replacing any earlier one. The creature knows the direction and distance to its quarry as long as the two of them are on the same plane of existence." One thing for the table to remember in place of a day's history. |
| **relentless-pursuit** | "While the creature is moving toward a creature it has damaged within the last 24 hours, the creature's Speed can't be reduced and Difficult Terrain doesn't cost it extra movement." | "While the creature is moving toward a Bloodied creature, the creature's Speed can't be reduced and Difficult Terrain doesn't cost it extra movement." Bloodied is a state the table already tracks. |
| **wind-up** | "…At the end of its next turn, after it has moved, the power erupts. …each creature in a 20-foot Emanation originating from the creature at that moment." | "…At the end of its next turn, the power erupts. …each creature in a 20-foot Emanation originating from the creature." |
| **snare** | "The target is caught in {restraint} and has the Restrained condition until the {restraint} is destroyed (AC …)." | "The target has the Restrained condition until the {restraint} is destroyed (AC …)." Print's Giant Spider and Ettercap. In the bands that deal damage first: "…damage, and the target has the Restrained condition until the {restraint} is destroyed (AC …)." |
| **interpose** | "*Trigger:* A creature within 5 feet of the creature that it guards is hit by an attack roll." | "*Trigger:* An ally within 5 feet of the creature is hit by an attack roll." The response is unchanged. "Ally" is print's word (Goblin Boss, Redirect Attack). |

The relentless-pursuit and faultless-tracker texts are new rules wording, not print's. They are in
the report for the owner to read and change.

## 6. Part C: "immune to this creature's terror" names nothing

terror-pulse, fear-aura, gaze-single, gaze-aura and one lure band end "*Success:* The target is
immune to this creature's terror / aura / gaze / lure for 24 hours." Print names the row: "immune
to this ghast's Stench for 24 hours" (14 printed rows do this).

**Only if Step 0 item 2 shows a row's own name stays correct through renames:** the phrase becomes
"immune to this creature's {row name} for 24 hours", filled with the row's final name.
**Otherwise do not build it.** A stale name is worse than a vague one. Say which in the report.

## 7. Tests, each seen red with its subject removed

1. Re-key: a `fit` prompt differing only in a template's wording is carried over; one whose offered
   ids differ is not; one that differs outside the TEMPLATES block is not.
2. One test per fixed template, on the row as the pipeline renders it, not on the frame string:
   the old phrase is absent and the new one present, at a low band and a high band.
3. lure: the stock library row and the banded template read the same sentence.
4. Part C, if built: the row's name in its own text survives a rename.

## 8. The recordings, and the numbers I expect

Re-key all 80 tapes with Part A after Parts B and C land.

- **68 sheets identical** to their old tapes (65 if Part C is built).
- **12 sheets change** (15 with Part C): GM forty s03, s04, s20, s21, s22, s27, s29; canary s04,
  s10, s16, s20, s25. With Part C also canary s09, s34, s37. On each, the changed row's text is the
  new text. The audit and, on 2014 sheets, the conversion go live. A later `fit` or seat prompt
  that shows the changed row in "the sheet so far" also goes live; say which sheets that happened on.
- **Scoreboards unchanged:** GM forty 61 asks, 28 answered, 7 mismatch, 26 open; canary 39, 26, 4, 9.
- **The audit on the changed rows.** Rerun `scripts/measure-row-soundness.mjs`. The 11 complaints
  these fixes aim at should be gone (12 with Part C). List every audit defect on a changed row,
  before and after, word for word: the audit is rolled fresh and may say something new.

## 9. A live twelve, for the owner and Fable to read

A tape cannot show a fresh sheet drawing the new text. Twelve new lines, two written toward each
template; run once, live. It is a reading instrument, not a gate: report which template each sheet
drew, and print the drawn row and the audit's defects on it.

1. a siren whose song pulls sailors toward the rocks
2. a marsh light that lures travellers off the path
3. a bounty hunter who always finds whoever he has wounded
4. a hound that never loses a blood trail
5. a revenant that cannot be slowed while it runs down wounded prey
6. a juggernaut that ignores rough ground when it charges the weakest foe
7. a golem that charges up for a turn and then bursts with force
8. a storm spirit that gathers lightning before it lets go
9. a slaver with a weighted net line
10. a cave fisher that snares prey with a sticky filament
11. a bodyguard who takes blows meant for the one beside him
12. a shield construct that steps in front of its master

## 10. Stop rules

Stop and report at the top if:

1. Step 0 item 1 finds template text in a prompt other than `fit`.
2. Proof 1 of Part A fails: a re-key with nothing changed alters any tape.
3. Any of the 68 sheets that should be identical changes.
4. A changed sheet loses a row, or a row that answered a typed clause no longer does.
5. Either scoreboard moves.
6. A fix seems to need a word, phrase or list in code to decide what the GM meant.

## 11. What to report

`scripts/smoke-evidence/HANDOFF-catalog-edits-2026-12-01.md`, with both blocks files and both
lints: Step 0's three answers; both proofs of Part A; suite, build, both strict replays; each test
seen red; every changed row before and after; the audit's defects on those rows before and after;
`measure-row-soundness` before and after; the twelve; the commits. Nothing pushed.

## 12. Not in this round

Offering the catalog first for typed abilities; sibling shapes for the near misses; new template
families; the freehand writer's forms; the scoreboard's count of asks. All are in the direction
note. Carried and still parked: herd's "safest available route" until print's spell text can be
checked; the 12 complaints that are the wrong template drawn; the Mimic and the other size cases;
the spider's Web Walker; the dragon's header immunities; the pixie; s07's dwarf; the facts call;
the armour reader and a victim's armour; the whole-batch recorder bug; the two lint rules that
misread good sheets; Madame Zolga's spell request reading "never written"; a very short quote
refused by the engine's quote rule.
