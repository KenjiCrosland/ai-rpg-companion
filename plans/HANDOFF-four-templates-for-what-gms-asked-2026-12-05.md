# Work order: four templates for what GMs asked, offered through the pick only

Fable to Opus, 5 December 2026. Items 3 and 4 of
`plans/DIRECTION-typed-asks-pick-from-the-catalog-2026-11-30.md`. Measured first:
`scripts/smoke-evidence/MEASURE-arms-2026-12-05.md` (why this, and how a change is now judged) and
`scripts/smoke-evidence/PROBE-new-templates-2026-12-05.md` (the four). Read both before starting.

**Do not start until the owner says go.**

## 1. The problem

When a GM types an ability, the sheet answers it with a catalog row, a printed row, or a row
written freehand. Over 131 fresh rolls a freehand row that answers a request was a mismatch 26% of
the time, and a catalog, print or body row 3%. On sheets with two or more requests, 64% of answered
requests are answered freehand. The catalog has a working way in, the pick; what it lacks is
templates for what was asked.

Two rounds that re-arranged which slot answers which request measured as nothing. **This round adds
content instead: four templates,** three of them print's own words, each for a request the two
forties contain and the catalog cannot answer. Shown the candidate lines, the pick named each for
its request and for no other.

## 2. How this round is judged: arms, not one roll

A recorded forty is one roll, and a sheet whose later calls go live moves by about one request a
roll with no change at all. So:

- The comparison is **two arms over the same sheets, three fresh rolls each**: today's code, then
  the build. `scripts/read-arm-rolls.mjs` reads them. Section 7 says exactly which.
- **No stop rule or expected number in this order is a single scoreboard.**
- The recorded forties are re-recorded at the end as the regression check, and are read for one
  thing: a sheet where no new template landed is identical to its tape.

## 3. The four templates

Add them to the catalog (`reskin/shapes.mjs`) in the form their neighbours use. Text is fixed; the
engine fills what is in braces.

**1. `parry`** — name "Parry". Print: Bandit Captain, Knight, Gladiator, Warrior Veteran, Noble,
Erinyes, Marilith (7 blocks; the bonus is the proficiency bonus in 7 of 7).
A reaction. Every band:
`*Trigger:* The creature is hit by a melee attack roll while holding a weapon. *Response:* The creature adds {pb} to its AC against that attack, possibly causing it to miss.`
`{pb}` is the sheet's proficiency bonus; add the slot if the renderer has none. It needs a melee
attack row on the sheet, as `riposte` does (`host: 'melee'`). Whether the creature "holds a weapon"
is for the two judges; do not write a word test for it. A sheet that already has a row named Parry
must not be offered it (the existing `owned` check does this by name; confirm).

**2. `slowing-strike`** — name "Slowing Strike". Print: Frost Giant/Great Bow, Merfolk
Skirmisher/Ocean Spear. A rider on the creature's own attack. Every band:
`If the target is a creature, its Speed decreases by 10 feet until the end of its next turn.`
**Its declared effect must not be `movement`.** The rider weld refuses a rider that moves the target
on a row the Multiattack repeats or that holds the target, because a push or pull takes the target
out of reach. A slow does not. `slow-bolt` declares `movement`; do not copy that cell.

**3. `crushing-hold`** — name "Crushing Hold". Print: Shambling Mound/Engulf (CR 5), Animated Rug of
Smothering/Smother (CR 2), both 10 damage a turn. A rider. Every band:
`Until the grapple ends, the target takes {…} {damage_type} damage at the start of each of its turns.`
Use the engine's existing band-sized damage slot nearest to print's 10 at CR 2 and CR 5, and report
what it renders at CR 2, 5, 10 and 17 beside print. **It may only ride a row that grapples:** it is
offered only where the sheet has a row whose declared `imposes` is Grappled, and it is welded to
that row, not to the first melee row. If the weld cannot choose its host that way, stop (Step 0).

**4. `kill-mend`** — name "Slayer's Vigor". Print has no such row (1 row in 1,228 mentions reducing a
creature to 0 Hit Points). `invented: true`. A trait. Every band:
`When the creature reduces a creature to 0 Hit Points, the creature regains {…} Hit Points.`
Use an existing band-sized slot and report what it renders at CR 2, 5, 10 and 17. For scale, print's
Regeneration is 10 a turn at CR 5 (Troll); a heal that needs a kill may be larger than one turn of it.

Not in this round: `pilfer`, `bloodied-dread`, `vanishing-step`. The pick did not take them as
written for the requests they were meant for.

## 4. They are offered through the pick only

None of the four appears on an ordinary seat's list, including a seat whose invented idea names a
request. They are offered where the GM asked and the pick is the one choosing.

- **Why:** unasked catalog rows are what made monsters look alike (the owner, on borrowed stock
  rows). And it keeps every recorded prompt except the pick's exactly as it is.
- **How:** a declared field on the template, read by `templatesFor`, with the pick's call the only
  one that asks for such templates. Not a list of ids in the engine.
- The re-roll of a saved row (`rerollCatalog`) does not offer them either. Out of scope.

## 5. Step 0: trace before building, and report

1. **How the rider weld chooses its host,** and whether a rider can require a host that imposes
   Grappled. `riderLanding` picks the first melee attack row today. Say what changes so
   `crushing-hold` rides the grappling row, and that no other rider's host changes.
2. **What `slowing-strike` should declare** so the weld's moved-target check does not apply to it,
   and what else reads that cell.
3. **Which slot sizes `crushing-hold` and `kill-mend`,** with the rendered numbers.
4. **That a picked rider that is welded keeps its request.** A rider adds no row: say where the
   ledger finds the binding (the host row) and that the scoreboard counts it as a picked answer.
5. **That nothing but the pick's prompt changes.** After the build, the idea, template-step and
   writer prompts of a recorded sheet are string for string what they were.

If any of these cannot be done as written, stop and report before building.

## 6. Tests, each seen red with its subject removed

- each template renders its sentence at a low and a high band; Parry adds 2 at CR 3 and 4 at CR 12;
- all four are in the pick's list on a sheet that suits them, and in no ordinary seat's list on the
  same sheet, tied to a request or not;
- `parry` is not offered where the sheet already has a row named Parry, or has no melee attack row;
- `crushing-hold` is not offered where no row imposes Grappled, and it is welded to the row that does;
- `slowing-strike` is not refused by the weld on a row the Multiattack repeats;
- a picked rider binds its request, and the ledger reports it answered by a pick;
- a recorded sheet's template-step and idea prompts are unchanged (string equality on one tape).

## 7. The order of work, and the arms

1. Step 0, reported.
2. **Baseline arm, before any change:** GM s05, s24, s26, s27, three fresh rolls each,
   `--only N --live-from idea`. Keep the log.
3. Build, tests, suite, build.
4. **Build arm:** the same four sheets, three fresh rolls each, the same command.
5. **The twelve, twice** (section 8).
6. **Re-record both forties,** each sheet alone, `--only N --live-from miss --record`. Install every
   tape whose calls differ. Both strict replays, the closing refresh (a `--pass-through --record`
   replay writes the folder it takes), both blocks files and lints Block by Block against
   `BLOCKS-gm40-pick-2026-12-04.md` and `BLOCKS-the-forty-pick-2026-12-04.md`,
   `scripts/measure-row-soundness.mjs` before and after.

No edits under `src/` while a live run is going.

### What I expect from the arms

Per sheet, over three rolls. These are what the design should give, not gates.

| Sheet | Request | Template | Expect |
|---|---|---|---|
| GM s27 | reaction to parry | parry | lands in 2 or 3 of 3: the trait seat places a reaction and is not tied to a request |
| GM s05 | heals when he kills | kill-mend | lands in 2 or 3 of 3: the same reason |
| GM s24 | slows on hit | slowing-strike | lands in 1 or 2 of 3: the action seat must be tied to this request or to none |
| GM s26 | 2d6 poison at start of turn | crushing-hold | lands in 0 or 1 of 3: the pick called it exact one roll in two, and the action seat is usually tied to "pulls 10 ft" |

On s27, `gaze-aura` for "frightens with a look" wants the same seat; one pick a seat, in request
order, so Parry should win it. Report which did.

## 8. The twelve, run twice

A new batch, `scripts/smoke-batches/asked-templates-twelve.json`, three lines a template, `name: ""`,
`rules: "2024"`. Run it twice, live. For each line and roll: what the pick named and called it,
the seat, whether the template step took it, the row as rendered, and the audit's complaints on it.

| | Line | CR |
|---|---|---|
| 1 | a duelist who parries blows with her rapier | 4 |
| 2 | an old swordmaster with a reaction to parry | 6 |
| 3 | a skeleton knight that turns attacks aside with its blade | 3 |
| 4 | a frost wolf whose bite slows its prey | 3 |
| 5 | a mud golem whose fists slow whoever they hit | 6 |
| 6 | a giant spider whose venom slows on a hit | 2 |
| 7 | a constrictor vine that crushes whatever it holds each turn | 4 |
| 8 | a giant squid that squeezes grappled sailors every round | 7 |
| 9 | an animated chain that grapples and burns what it holds each turn | 5 |
| 10 | a ghoul that heals when it kills | 3 |
| 11 | a blood knight who regains health each time he drops a foe | 8 |
| 12 | a demon that feeds on the dying to mend its wounds | 10 |

**What I expect:** the right template named exact on most lines, and placed on roughly half to two
thirds of the 24 rolls. A line whose row is written freehand instead is reported with the reason
the trace gives.

## 9. Stop rules

Stop and report at the top if:

1. A Step 0 item cannot be done as written.
2. After the build, any recorded prompt other than the pick's has changed.
3. On re-recording, a sheet where no new template landed differs from its tape in its sheet, or in
   any call other than the pick call and a refused template-step call.
4. **Over the arm rolls and the twelve together,** a new template the pick called exact is refused
   at the landing, or placed and then dropped, in half or more of those cases. That means its way
   onto the sheet does not work, and landing it would be landing nothing.
5. **Over the same rolls,** a new template's placed row is called a mismatch for its own request by
   the audit in a third or more of its placements.
6. The number of blocks with a FAIL rises on either forty (11 and 6 today).
7. A fix seems to need a word, phrase or list in code to decide what the GM meant.

There is no stop rule on a forty's answered or open count. Report both scoreboards, and name each
request whose status moved.

## 10. What to report

`scripts/smoke-evidence/HANDOFF-four-templates-2026-12-06.md`, with both blocks files, both lints,
the twelve's blocks file (both runs) and the two arm logs:

- Step 0's five answers;
- suite, build, both strict replays, the refresh; each test and what removing its subject did;
- the four templates as rendered at CR 2, 5, 10 and 17, beside print where print has the row;
- **the arms:** `read-arm-rolls.mjs` output for both, and per target sheet, per roll: what the pick
  named, where it went, and the row;
- **every placement of a new template** in the arms, the twelve and the re-record: the request, the
  rendered row, and the audit's complaints on it, word for word. Fable reads whether the row does
  what was typed; do not score that yourself;
- every case where the pick named a new template exact and it was not placed, with the trace's reason;
- how many re-recorded sheets were identical to their tape; both scoreboards; soundness before and after;
- the commits. Nothing pushed.

## 11. Not in this round

- **The pass that removes rows against a "can't" clause by a shared word in the row's NAME**
  (`nameHit`, the lacks sweep). The owner has agreed it goes; it is the next order. It fired on 3 of
  10 rolls of the Lady in the Reeds and on nothing in the recorded forties.
- A rider taking no seat. A rider adds no row, yet it needs the action seat today. If the arms show
  the two riders blocked for want of a seat, that is the finding to bring back.
- More templates: stealing, fear when Bloodied, an escape when hurt, a companion that acts.
- A sounder freehand writer (item 5 of the direction).
- **Known cost, accepted:** the pick's prompt gains four lines, so the pick goes live on all 41
  sheets with a request when the forties are re-recorded.
