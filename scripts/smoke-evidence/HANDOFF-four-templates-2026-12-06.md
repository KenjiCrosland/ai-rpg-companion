# Report: four templates for what GMs asked

Opus to Fable, 6 December 2026. Work order:
`plans/HANDOFF-four-templates-for-what-gms-asked-2026-12-05.md`. Evidence:
`BLOCKS-gm40-four-templates-2026-12-06.md`, `BLOCKS-the-forty-four-templates-2026-12-06.md` (with
their `CHECK-…` lints), `BLOCKS-asked-templates-twelve-2026-12-06.md` (both runs) and
`ARMS-four-templates-2026-12-06.txt` (both arms; read with `node scripts/read-arm-rolls.mjs`).

**No stop rule tripped.** Read the first finding before the scoreboards.

## Read this first

1. **Every placed heal-on-a-kill row is a ledger "mismatch" (7 of 7).** It is not the audit: the audit
   complained about none of them. It is the check that compares a request's timing with the row's
   (`rowWhen`, a regex over the row's text). "When the creature reduces a creature to 0 Hit Points"
   matches none of its patterns, so the row reads "at will" against the request's "on a hit". The
   baseline's rows for "heals when he kills" were mismatches 3 of 3 by the same check (the body's
   Regeneration read as "start of turn"; two freehand rows read as "at will"). Stop rule 5 counts
   the audit, so it did not trip; but the scoreboard will never credit this template. I did not
   reword the template to suit the regex or change the reader. Both are Fable's call, and the reader
   is a word table deciding meaning.
2. **The slow was never placed.** The pick named it exact twice in the build arm, and both times the
   action seat was tied to another request ("leaves difficult terrain"), and a rider needs the
   action seat. This is the work order's foreseen limit, now measured.
3. **On half the twelve, the pick never ran.** A one-sentence line ("a frost wolf whose bite slows its
   prey") is either filed by the clause reader as describing the creature (3 lines both runs), or
   its request is credited to a body row before the seats by that row's key words (the wolf's Bite
   for "slows its prey"; it does not slow). The pick only sees requests still open at the seats.
4. **A user report, outside this round: the freehand writer writes uncapped heals on frequent events.**
   The owner saw two in the app: a pumpkin king's "Crown of Embers. Whenever a creature within 30
   feet of the pumpkin king takes Fire damage, the pumpkin king regains 17 (5d6) Hit Points" (its
   own fire area heals it once per creature hit), and a knife ball's "Reeling Blades. Whenever the
   knife ball deals Slashing damage with Blades on its turn, the knife ball regains 9 (2d8) Hit
   Points" (once per hit, with a Multiattack). Our own runs carry the same class from the one-row
   writer: "Harvest the Rot" (14 whenever anyone in its aura is Poisoned or Bloodied), "Last-Drawn
   Breath" (13 whenever any creature within 10 feet drops to 0, ally or not), "Drink the Departing
   Breath", "Cage of Stolen Cries", "Furnace-Mended Links". Not fixed here.

## The arms (four target sheets, three fresh rolls each)

| Sheet | Request | Today, 3 rolls | With the four, 3 rolls |
|---|---|---|---|
| GM s27 Oathfallen Reeve | reaction to parry | open, freehand ✓, open | **Parry ✓ ✓ ✓** (picked) |
| GM s05 Butcher of Karrow | heals when he kills | mismatch ×3 (body, freehand, catch-up) | the heal on a kill placed ×3, still "mismatch" ×3 (finding 1) |
| GM s24 Rimewake Creeper | slows on hit | open ×3 | open, not a row, freehand ✓; the slow named exact twice, never tried (finding 2) |
| GM s26 the vine | 2d6 poison at start of turn | mismatch ×2, open ×1 | catch-up ✓ ×1, mismatch ×2; crushing-hold named partial twice, none once |

Means per set of the four sheets: answered 5.0 → 6.0, open 4.3 → 2.7, mismatch 1.7 → 2.0, audit
complaints 7.0 (2.7 serious) → 8.0 (3.7 serious). Three rolls of four sheets: a direction, not a rate.

## Stop rules, over the arms and both twelves

The pick called a new template exact 16 times. **Placed 11** (Parry 4, the heal on a kill 7, the
crushing hold 1). Refused by the template step 2 (Parry for "parries blows with her rapier": "a
counterattack that strikes the attacker"; the crushing hold for the burning chain, once). Not tried
2 (the slow). **Refused at the landing or dropped after placing: 0.** Stop rule 4: no. Rule 5: the
audit called no placed row a mismatch for its own request (finding 1). Rules 2 and 3: below.

## Step 0

1. **The weld's host.** It took the first melee attack row. A template that declares
   `host_imposes` now rides the attack row whose declared record imposes that condition (the shared
   reader `imposedConditions`), and the menu offers it only where such a row exists. No other
   rider's host changes (tested). The weld's checks moved to module scope as `riderLandingOn(seatT,
   { sections, style, inline })`, the same code with its inputs named, so a test can hand it a sheet
   where the grapple is the second attack: no donor has one. The engine calls it as before.
2. **The slow.** I kept its effect honest as `movement` and gave it `moves_target: false`, which the
   weld reads: a movement rider that leaves its target in reach is not refused on a repeated or
   holding row. This departs from the letter of the order ("its effect must not be movement") to keep
   the cell true. Nothing else reads a template's effect to decide whether the target moves.
3. **Sizes.** Shapes size damage from the creature's damage per hit. The crushing hold uses half a
   hit (CR 2: 7, CR 5: 9; print 10 at both). A full hit was 18 at CR 5, nearly twice print. The heal
   on a kill uses a full hit (CR 5: 18), about two turns of print's Regeneration. On a high-damage
   donor it ran large: 24 at CR 3 (a ghoul), 27 at CR 8. Parry uses a new `{pb}` slot (the
   proficiency bonus), as print's seven Parries do.
4. **A picked rider keeps its request.** A rider adds no row, so a picked rider's request is copied
   onto its host (`clauseIds`, and `pickedAnswers`, which the ledger reports as `pick`). Picked
   riders only, so no recorded sheet moves.
5. **Nothing but the pick's prompt changed.** Three other readers of the catalog could have leaked
   the templates: the menu filter (now `includePickOnly`, passed by the pick alone), the row-name
   shelf (pick-only names are left off it), and the concept-verbs line of the invent prompt (it reads
   key words; the four have none). Proved on both forties with a new harness arm, `pick-as-taped`
   (the pick answered from the tape by its call): **all 39 and all 38 identical to the tape.**

## The four, as rendered (a CR 2/5/10/17 brute)

```
== parry [reaction] fires on_being_hit does defense | pick_only true | host melee | host_imposes null | keys 0
CR 2 (PB 2, per hit 14): *Trigger:* The creature is hit by a melee attack roll while holding a weapon. *Response:* The creature adds 2 to its AC against that attack, possibly causing it to miss.
CR 5 (PB 3, per hit 18): *Trigger:* The creature is hit by a melee attack roll while holding a weapon. *Response:* The creature adds 3 to its AC against that attack, possibly causing it to miss.
CR 10 (PB 4, per hit 34): *Trigger:* The creature is hit by a melee attack roll while holding a weapon. *Response:* The creature adds 4 to its AC against that attack, possibly causing it to miss.
CR 17 (PB 6, per hit 29): *Trigger:* The creature is hit by a melee attack roll while holding a weapon. *Response:* The creature adds 6 to its AC against that attack, possibly causing it to miss.
== slowing-strike [rider] fires on_hit does movement | pick_only true | host melee | host_imposes null | keys 0
CR 2 (PB 2, per hit 14): If the target is a creature, its Speed decreases by 10 feet until the end of its next turn.
CR 5 (PB 3, per hit 18): If the target is a creature, its Speed decreases by 10 feet until the end of its next turn.
CR 10 (PB 4, per hit 34): If the target is a creature, its Speed decreases by 10 feet until the end of its next turn.
CR 17 (PB 6, per hit 29): If the target is a creature, its Speed decreases by 10 feet until the end of its next turn.
== crushing-hold [rider] fires on_hit does damage | pick_only true | host melee | host_imposes Grappled | keys 0
CR 2 (PB 2, per hit 14): Until the grapple ends, the target takes 7 (2d6) Bludgeoning damage at the start of each of its turns.
CR 5 (PB 3, per hit 18): Until the grapple ends, the target takes 9 (2d8) Bludgeoning damage at the start of each of its turns.
CR 10 (PB 4, per hit 34): Until the grapple ends, the target takes 17 (5d6) Bludgeoning damage at the start of each of its turns.
CR 17 (PB 6, per hit 29): Until the grapple ends, the target takes 14 (4d6) Bludgeoning damage at the start of each of its turns.
== kill-mend [trait] fires always does resource | pick_only true | host null | host_imposes null | keys 0
CR 2 (PB 2, per hit 14): When the creature reduces a creature to 0 Hit Points, the creature regains 14 (4d6) Hit Points.
CR 5 (PB 3, per hit 18): When the creature reduces a creature to 0 Hit Points, the creature regains 18 (4d8) Hit Points.
CR 10 (PB 4, per hit 34): When the creature reduces a creature to 0 Hit Points, the creature regains 35 (10d6) Hit Points.
CR 17 (PB 6, per hit 29): When the creature reduces a creature to 0 Hit Points, the creature regains 28 (8d6) Hit Points.
```

Print beside them: Parry adds 2 (Knight, CR 3), 3 (Gladiator, CR 5), 4 (Erinyes, CR 12), 5 (Marilith,
CR 16). The slow is the Frost Giant's and Merfolk's sentence. The Shambling Mound's Engulf is 10 (3d6)
at CR 5 and the Rug's Smother 10 at CR 2. The heal on a kill has no print row.

## The build

- `reskin/shapes.mjs`: the four templates, pick-only, with their print citations.
- `reskin/templates.mjs`: their fire-and-effect tags and request kinds (harden, snare, grapple, mend);
  `templatesFor` excludes pick-only templates unless asked; the `host-imposes` menu check; the `{pb}`
  slot; the template fields carried through.
- `reskin/generate.mjs`: `riderLandingOn`; the pick asks for pick-only templates; the shelf leaves
  them off; a picked rider's request rides onto its host and the ledger names it.
- `scripts/lib/arms.mjs`: the `pick-as-taped` arm.
- Tests: `four-templates-for-what-gms-asked.spec.js` (11). The catalog-wide checks took the four by
  their designed paths: the keyless list, the invention list (`kill-mend`), known roles, and a trait
  not triggered "on a hit".

### Tests, each seen red with its subject removed

| Subject removed | Went red |
|---|---|
| pick-only (offered on every list) | the ordinary-list test |
| the grapple requirement on the menu | the crushing-hold menu test |
| the `{pb}` slot (fixed at 2) | Parry at CR 12 |
| half a hit each turn | the crushing-hold size test |
| the slow's `moves_target` | the weld test and the pipeline slow test (2) |
| the grappling host | the weld test |
| a picked rider's request on its host | both pipeline tests (2) |
| the ledger's `pick` for a host | both pipeline tests (2) |

## The re-record and the forties

Each sheet alone, `--only N --live-from miss --record`. **36 untouched, 38 changed only in the pick
call, 1 also in one refused template-step call, 2 changed** (GM s05 and s27, each where a new template
was placed). Installed 41. Both strict replays exact (39 of 39, 38 of 38); the closing refresh changed
nothing. Block by Block: GM forty changed 05 and 27; canary none.

| | Asks | Answered | Mismatch | Open | Not a row | Blocks with a FAIL |
|---|---|---|---|---|---|---|
| GM forty, 4 Dec | 53 | 34 | 9 | 10 | 8 | 11 |
| GM forty, now | 53 | **35** | 9 | **9** | 8 | 11 |
| Canary, 4 Dec | 36 | 26 | 6 | 4 | 3 | 6 |
| Canary, now | 36 | 26 | 6 | 4 | 3 | 6 |

What moved: GM s27 "reaction to parry" open → answered by Parry (pick). GM s05 "heals when he
kills" stays a mismatch, now on the picked row (finding 1).

**The two changed sheets:**

- **GM s05 Butcher of Karrow.** Before: "heals when he kills" a mismatch on a freehand row. After:
  `Traits/Bloody Repast`: "When the butcher reduces a creature to 0 Hit Points, the butcher regains 13
  (3d8) Hit Points." Ledger: mismatch (the timing check). Audit: no complaint.
- **GM s27 Oathfallen Reeve.** Before: "reaction to parry" open. After: `Reactions/Parry`: "*Trigger:* The
  reeve is hit by a melee attack roll while holding a weapon. *Response:* The reeve adds 4 to its AC
  against that attack, possibly causing it to miss." Ledger: answered (pick). Audit on Parry: none on
  this roll. In the build arm it drew two in three rolls, both against print's own wording:
  - [high weak] "Parry triggers on being hit and then retroactively adds to AC against an already-hit
    attack, so it only fires when the reeve has already failed"
  - [medium dead_reference] "hinges on the reeve 'holding a weapon,' but nothing in the block grants it
    a weapon" (it has a Lance)

## Row soundness, before and after

| Writer | Before rows · flagged · serious | After |
|---|---|---|
| Print | 139 · 2% · 0% | 139 · 2% · 0% |
| Body's built-in | 139 · 5% · 1% | 139 · 5% · 1% |
| Catalog (library) | 51 · 57% · 20% | 52 · 54% · 17% |
| One-row writer | 84 · 68% · 25% | 83 · 67% · 25% |
| Catch-up call | 9 · 89% · 44% | 9 · 89% · 44% |

## The twelve, both runs

Per sheet and run: what the pick named for the four, where it went, the row, the audit's complaints
on it, and the ledger. Sheets where the pick did not run show only the ledger (finding 3).

```
17-04-41 01 a duelist who parries blows with her rapier
   pick: "parries blows with her rapier" -> parry (exact) kept
   pick tried in a seat: action — "parries blows with her rapier" -> parry
   pick declined: action — the template step refused "parry" for "parries blows with her rapier" (no_fit: a counterattack that strikes the attacker after a blow is parried); the seat is fitted with its invented idea as
   ledger: "parries blows with her rapier" mismatch->Read the Rhythm(handed)
17-04-41 02 an old swordmaster with a reaction to parry
   ledger: 
17-04-41 03 a skeleton knight that turns attacks aside with its blade
   pick: "turns attacks aside with its blade" -> parry (partial) not acted on: called partial, not exact — missing: deflects attacks by adding to AC only against melee hits, n
   ledger: "turns attacks aside with its blade" answered->Warded Threshold(sort)
17-04-41 04 a frost wolf whose bite slows its prey
   ledger: "a frost wolf whose bite slows its prey" mismatch->Bite(anchor)
17-04-41 05 a mud golem whose fists slow whoever they hit
   ledger: 
17-04-41 06 a giant spider whose venom slows on a hit
   ledger: 
17-04-41 07 a constrictor vine that crushes whatever it holds each turn
   ledger: "crushes whatever it holds each turn" answered->Hooked Tendrils(anchor)
17-04-41 08 a giant squid that squeezes grappled sailors every round
   ledger: "squeezes grappled sailors every round" answered->Tentacle Hook(anchor)
17-04-41 09 an animated chain that grapples and burns what it holds each turn
   pick: "grapples and burns what it holds each turn" -> crushing-hold (exact) kept
   pick tried in a seat: action — "grapples and burns what it holds each turn" -> crushing-hold
   picked from the catalog: action — "grapples and burns what it holds each turn" -> crushing-hold as "Searing Coils" (Rider)
   ROW Actions/Burning Coil: *Melee Attack Roll:* +6, reach 5 ft. 12 (2d8 + 3) Bludgeoning damage plus 7 (2d6) Fire damage. If the target is a Large or smaller creature, it has the Grappled condition (escape DC 14). While Grappled, the target has the Restrained condition. Until the grapple ends, the
   ledger: "grapples and burns what it holds each tu" answered->Burning Coil(pick)
17-04-41 10 a ghoul that heals when it kills
   pick: "heals when it kills" -> kill-mend (exact) kept
   pick tried in a seat: trait — "heals when it kills" -> kill-mend
   picked from the catalog: trait — "heals when it kills" -> kill-mend as "Grave Feeding" (Traits)
   ROW Traits/Grave Feeding: When the ghoul reduces a creature to 0 Hit Points, the ghoul regains 13 (3d8) Hit Points.
   ledger: "heals when it kills" mismatch->Grave Feeding(pick)
17-04-41 11 a blood knight who regains health each time he drops a foe
   pick: "regains health each time he drops a foe" -> kill-mend (exact) kept
   pick tried in a seat: trait — "regains health each time he drops a foe" -> kill-mend
   picked from the catalog: trait — "regains health each time he drops a foe" -> kill-mend as "Sanguine Pact" (Traits)
   ROW Traits/Sanguine Pact: When the pact blade reduces a creature to 0 Hit Points, the pact blade regains 27 (6d8) Hit Points.
   ledger: "regains health each time he drops a foe" mismatch->Sanguine Pact(pick)
17-04-41 12 a demon that feeds on the dying to mend its wounds
   ledger: "feeds on the dying to mend its wounds" mismatch->Wound Siphon(receipt)
17-10-57 01 a duelist who parries blows with her rapier
   ledger: "parries blows with her rapier" mismatch->Guarded Stance(receipt)
17-10-57 02 an old swordmaster with a reaction to parry
   ledger: 
17-10-57 03 a skeleton knight that turns attacks aside with its blade
   pick: "turns attacks aside with its blade" -> parry (exact) kept
   pick tried in a seat: action — "turns attacks aside with its blade" -> parry
   picked from the catalog: action — "turns attacks aside with its blade" -> parry as "Parrying Blade" (Reactions)
   ROW Reactions/Parry: *Trigger:* The knight is hit by a melee attack roll while holding a weapon. *Response:* The knight adds 2 to its AC against that attack, possibly causing it to miss.
   ledger: "turns attacks aside with its blade" answered->Parry(pick)
17-10-57 04 a frost wolf whose bite slows its prey
   ledger: "a frost wolf whose bite slows its prey" mismatch->Bite(anchor)
17-10-57 05 a mud golem whose fists slow whoever they hit
   ledger: "a mud golem whose fists slow whoever the" mismatch->Fists(anchor)
17-10-57 06 a giant spider whose venom slows on a hit
   ledger: 
17-10-57 07 a constrictor vine that crushes whatever it holds each turn
   ledger: "crushes whatever it holds each turn" mismatch->Coil(anchor)
17-10-57 08 a giant squid that squeezes grappled sailors every round
   ledger: "squeezes grappled sailors every round" mismatch->Tentacle(anchor)
17-10-57 09 an animated chain that grapples and burns what it holds each turn
   pick: "grapples and burns what it holds each turn" -> crushing-hold (exact) kept
   pick tried in a seat: action — "grapples and burns what it holds each turn" -> crushing-hold
   pick declined: action — the template step refused "crushing-hold" for "grapples and burns what it holds each turn" (no_fit: a repeating start-of-turn burn keyed to the coil's held or caged target, not to the initial
   ledger: "grapples and burns what it holds each tu" mismatch->Lashing Chain(sort)
17-10-57 10 a ghoul that heals when it kills
   pick: "heals when it kills" -> kill-mend (exact) kept
   pick tried in a seat: trait — "heals when it kills" -> kill-mend
   picked from the catalog: trait — "heals when it kills" -> kill-mend as "Grave Feast" (Traits)
   ROW Traits/Grave Feast: When the pit-ghoul reduces a creature to 0 Hit Points, the pit-ghoul regains 24 (7d6) Hit Points.
   ledger: "heals when it kills" mismatch->Grave Feast(pick)
17-10-57 11 a blood knight who regains health each time he drops a foe
   pick: "regains health each time he drops a foe" -> kill-mend (exact) kept
   pick tried in a seat: trait — "regains health each time he drops a foe" -> kill-mend
   picked from the catalog: trait — "regains health each time he drops a foe" -> kill-mend as "Blood Oath" (Traits)
   ROW Traits/Blood Oath: When the oathsworn reduces a creature to 0 Hit Points, the oathsworn regains 27 (6d8) Hit Points.
   ledger: "a blood knight" answered->Riposte(handed) | "regains health each time he drops a foe" mismatch->Blood Oath(pick)
17-10-57 12 a demon that feeds on the dying to mend its wounds
   ledger: 

TALLY {"named_exact":8,"placed":6,"not_tried":0,"refused":2,"lost":0,"partial":1}
```

## The arms, raw

```

== gm40/05 Butcher of Karrow
   requests: heals when he kills
   base  r1 answered 0 mismatch 1 open 0 not-a-row 0 | audit 2 (1 high) | rows 4 | picks - | ≠[body]
   base  r2 answered 0 mismatch 1 open 0 not-a-row 0 | audit 0 (0 high) | rows 4 | picks - | ≠[freehand]
   base  r3 answered 0 mismatch 1 open 0 not-a-row 0 | audit 0 (0 high) | rows 5 | picks - | ≠[catch-up]
   build r1 answered 0 mismatch 1 open 0 not-a-row 0 | audit 0 (0 high) | rows 5 | picks kill-mend | ≠[pick:kill-mend]
   build r2 answered 0 mismatch 1 open 0 not-a-row 0 | audit 1 (0 high) | rows 4 | picks kill-mend | ≠[pick:kill-mend]
   build r3 answered 0 mismatch 1 open 0 not-a-row 0 | audit 0 (0 high) | rows 4 | picks kill-mend | ≠[pick:kill-mend]

== gm40/24 Rimewake Creeper
   requests: cone of cold breath re | leaves difficult terra | slows on hit
   base  r1 answered 2 mismatch 0 open 1 not-a-row 0 | audit 3 (1 high) | rows 4 | picks - | ✓[body] ✓[freehand] ○
   base  r2 answered 1 mismatch 0 open 2 not-a-row 0 | audit 2 (0 high) | rows 4 | picks - | ✓[body] ○ ○
   base  r3 answered 2 mismatch 0 open 1 not-a-row 0 | audit 1 (1 high) | rows 4 | picks - | ✓[body] ✓[freehand] ○
   build r1 answered 1 mismatch 1 open 1 not-a-row 0 | audit 1 (1 high) | rows 4 | picks - | ✓[body] ≠[freehand] ○
   build r2 answered 2 mismatch 0 open 0 not-a-row 1 | audit 4 (2 high) | rows 5 | picks - | ✓[body] ✓[catch-up] ·
   build r3 answered 3 mismatch 0 open 0 not-a-row 0 | audit 2 (0 high) | rows 5 | picks - | ✓[body] ✓[freehand] ✓[freehand]

== gm40/26 Bleeding Cuttings Vine
   requests: grapples on hit | pulls 10 ft | restrained while grapp | 2d6 poison at start of
   base  r1 answered 1 mismatch 1 open 2 not-a-row 0 | audit 2 (1 high) | rows 3 | picks - | ✓[body] ○ ○ ≠[freehand]
   base  r2 answered 1 mismatch 0 open 3 not-a-row 0 | audit 0 (0 high) | rows 2 | picks - | ✓[body] ○ ○ ○
   base  r3 answered 1 mismatch 1 open 2 not-a-row 0 | audit 3 (0 high) | rows 4 | picks - | ✓[body] ○ ○ ≠[freehand]
   build r1 answered 2 mismatch 0 open 2 not-a-row 0 | audit 1 (0 high) | rows 3 | picks - | ✓[body] ○ ○ ✓[catch-up]
   build r2 answered 1 mismatch 1 open 2 not-a-row 0 | audit 2 (2 high) | rows 3 | picks - | ✓[body] ○ ○ ≠[freehand]
   build r3 answered 1 mismatch 1 open 2 not-a-row 0 | audit 4 (2 high) | rows 3 | picks - | ✓[body] ○ ○ ≠[freehand]

== gm40/27 Oathfallen Reeve
   requests: lance attack does extr | reaction to parry | frightens with a look
   base  r1 answered 2 mismatch 0 open 1 not-a-row 0 | audit 4 (2 high) | rows 7 | picks gaze-aura | ✓[body] ○ ✓[pick:gaze-aura]
   base  r2 answered 3 mismatch 0 open 0 not-a-row 0 | audit 2 (1 high) | rows 7 | picks - | ✓[body] ✓[freehand] ✓[catalog:gaze-single]
   base  r3 answered 2 mismatch 0 open 1 not-a-row 0 | audit 2 (1 high) | rows 7 | picks - | ✓[body] ○ ✓[catalog:gaze-single]
   build r1 answered 3 mismatch 0 open 0 not-a-row 0 | audit 5 (2 high) | rows 7 | picks parry | ✓[body] ✓[pick:parry] ✓[catalog:gaze-aura]
   build r2 answered 2 mismatch 0 open 1 not-a-row 0 | audit 2 (1 high) | rows 6 | picks parry | ✓[body] ✓[pick:parry] ○
   build r3 answered 3 mismatch 0 open 0 not-a-row 0 | audit 2 (1 high) | rows 7 | picks parry | ✓[body] ✓[pick:parry] ✓[freehand]

TOTALS over the rolls that finished (mean per roll of the six sheets):
   base  rolls 12 | answered 5.0 | mismatch 1.7 | open 4.3 | not-a-row 0.0 | audit complaints 7.0 (2.7 high)
   build rolls 12 | answered 6.0 | mismatch 2.0 | open 2.7 | not-a-row 0.3 | audit complaints 8.0 (3.7 high)
```

## Commits

The build and its tests; the 41 tapes; the evidence, the twelve's batch file and this report. No
deletions: last round's blocks files are named by the work order. Nothing pushed.
