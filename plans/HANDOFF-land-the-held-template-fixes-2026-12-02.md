# Work order: land the five held template fixes

Fable to Opus, 2 December 2026. Branch `statblock-enhancments-part-2`.
The fixes: `scripts/smoke-evidence/PATCH-catalog-text-held-2026-12-01.diff` (applies cleanly to
the tree, checked today). Why they were held, and what each one is:
`scripts/smoke-evidence/HANDOFF-catalog-edits-2026-12-01.md`.
Direction this serves: `plans/DIRECTION-typed-asks-pick-from-the-catalog-2026-11-30.md`.

**Do not start until the owner says go.**

## 1. Where things stand

Five catalog templates have a hole in their fixed text that the end-of-sheet audit flags every time
the row is drawn. Opus built the fixes on 1 December and held them: rewording the lure template
made an old word match treat an unrelated typed request as answered, and the Lady in the Reeds
lost a row. That word match is gone (the sort, landed 2 December), so the fixes can land.

| Template | The hole | The fix in the patch |
|---|---|---|
| lure | "by the safest available route", nothing on arrival, no way out | print's Harpy wording: most direct route, within 5 feet, a repeat save before damaging terrain and on taking damage |
| faultless-tracker | "any creature it has damaged within the last 24 hours" | one quarry, chosen when it damages a creature |
| relentless-pursuit | the same 24-hour memory | "while moving toward a Bloodied creature" |
| wind-up | "after it has moved … at that moment" | erupts at the end of its next turn |
| interpose | "a creature … that it guards", never defined | "an ally within 5 feet" |

Not in the patch, by decisions already made: snare (its "caught in" wording is deliberate; the
missing article belongs to the fill), curse-debt, swallow, bound, herd, and the "immune to this
creature's terror" phrase.

## 2. One new thing: the re-key has to carry two more calls

Opus's `--rekey-catalog` carries a recorded template pick when only a template's wording changed
in the menu. Since the sort landed, a changed row's sentence also appears in two more prompts on
any sheet that carries the row:

| Call | The line that carries a row's sentence |
|---|---|
| `fit` (template picking) | `- <template id> [<section>…]: <text>` in the menu |
| `sort` | `- <Row Name> [<Section>]: <text>` |
| `repair` (the catch-up call) | `<Section> / <Row Name>: <text>` |

Checked on GM s20: those three carry the lure sentence; the idea and seat calls do not.

11 sheets carry a row from the five templates, and 8 of them make a sort call. Without carrying,
the sort would be rolled again on those 8 and the catch-up call on 5, and the round could not tell
a wording fix from a re-roll. The sort agrees with itself on about four requests in five, so a
re-roll would move sheets for no reason.

**Extend the rule.** A recorded answer of the same call family is carried over to a new prompt
when the two prompts have the same number of lines and **every line that differs is a row line of
the shape above that starts with the same label** (the same template id, or the same row name and
section). Then the only thing that moved is how a row already on the menu or the sheet is worded.

- Families carried: `fit`, `sort`, `repair`. **Never** the audit, the 2014 conversion or
  enrichment: the audit reading the new wording is the measurement, and the conversion must
  convert it.
- One name for the flag is enough; keep `--rekey-catalog`.
- This is an assumption about the model, not a fact: that the pick, the sort and the catch-up
  answer would not have changed. The recordings cannot test it. The live twelve in section 6
  is where fresh behaviour is read.

## 3. Step 0

Write the answers at the top of the report and go on unless a stop rule trips.

1. Confirm the three line shapes in section 2 on real prompts, and say whether any other call
   family carries a row's sentence (the previous round found the audit, the conversion and
   enrichment, which are not carried).
2. Confirm the held patch still applies, and that nothing in `src/` now reads the five sentences.

## 4. The order of work

1. **Extend the re-key (section 2) with nothing else changed.** Proof: re-key every sheet one at
   a time; every tape comes back with the same calls and the same sheet. This is the same proof
   as last round, with the two new families in.
2. **Apply the held patch.** Its 13 template tests come with it; the 4 re-key tests are already in
   the tree. Each was seen red when it was written; show two of them red again, of your choice.
3. **New tests for the extended rule,** each seen red: a `sort` prompt and a `repair` prompt whose
   only difference is a row's wording are carried; one with a different row name, a different
   request, or an extra line is not; an audit prompt is never carried.
4. **Re-key every sheet,** one at a time: `--only N --live-from miss --record --rekey-catalog`.
   Install only the tapes whose sheet changed, as last round.
5. Suite, build, both strict replays, the closing refresh.
6. Both blocks files and both lints, Block by Block against the 2 December files.
7. The live twelve (section 6).

## 5. The numbers I expect, stated before the build

- **11 sheets change:** GM s04, s20, s21, s22, s27, s29; canary s04, s10, s16, s20, s25. On each,
  the changed row reads the new text. With the re-key carrying all three families, only the audit
  and the 2014 conversion go live.
- **Every other sheet is identical to its tape.**
- **Both scoreboards unchanged:** GM forty 53 asks, 34 answered, 9 mismatch, 10 open, 8 not a row;
  canary 36, 26, 6, 4, 3. If a mismatch appears or goes, name the sheet and the row.
- **The audit's complaints on the changed rows.** Nine are aimed at: lure 3 (the movement, on GM
  s20, canary s16 and s20), faultless-tracker 2, relentless-pursuit 1, wind-up 2, interpose 1.
  List every audit defect on a changed row, before and after, word for word. The audit is rolled
  fresh and may say something new; that is a finding, not a failure.

## 6. A live twelve, for the owner and Fable to read

Twelve new lines, written toward the five templates. Run once, live. It is a reading instrument,
not a gate: say which template each sheet drew, and print the drawn row and the audit's defects
on it. A line that draws a different template or none is reported as that.

1. a siren whose song pulls sailors toward the rocks
2. a marsh light that lures travellers off the path
3. a river maiden who calls men into the water
4. a bounty hunter who always finds whoever he has wounded
5. a hound that never loses a blood trail
6. a revenant that cannot be slowed while it runs down wounded prey
7. a juggernaut that ignores rough ground when it charges the weakest foe
8. a golem that charges up for a turn and then bursts with force
9. a storm spirit that gathers lightning before it lets go
10. a furnace construct that builds pressure and vents it
11. a bodyguard who takes blows meant for the one beside him
12. a shield construct that steps in front of its master

## 7. Stop rules

Stop and report at the top if:

1. The proof in step 1 fails: with nothing changed, a re-keyed tape differs in a call or its sheet.
2. A sheet outside the 11 changes.
3. On one of the 11, a row other than the fixed one is lost, or a typed request stops being
   answered. Last round this was the Lady in the Reeds; it must not recur.
4. Either scoreboard's answered or open count moves.
5. The fix seems to need a word, phrase or list in code to decide what the GM meant.

## 8. What to report

`scripts/smoke-evidence/HANDOFF-template-fixes-landed-2026-12-03.md`, with both blocks files and
both lints: Step 0; the proof; suite, build, both strict replays, the refresh; the tests seen red;
each of the 11 changed rows before and after; the audit's defects on them before and after;
`measure-row-soundness` before and after (it takes its inputs as arguments now); the twelve; the
commits. Remove `PATCH-catalog-text-held-2026-12-01.diff` once it is landed. Nothing pushed.

## 9. Not in this round

The sort naming a catalog template; handed bindings judged by the sort; "legendary actions: 3" as
a fact for the sheet; sibling shapes and new template families; the catch-up writer's forms;
snare's article. Still parked: herd's wording until print's spell text can be checked; the 12
audit complaints that are the wrong template drawn; the Mimic and the other size cases; the
spider's Web Walker; the dragon's header immunities; the pixie; s07's dwarf; the facts call; the
armour reader and a victim's armour; the whole-batch recorder bug; the two lint rules that misread
good sheets; a very short quote refused by the engine's quote rule; the sort calling "turns to
mist when hurt" not a row on one roll in several.
