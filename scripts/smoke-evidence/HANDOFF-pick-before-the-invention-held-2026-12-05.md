# Report: the pick before the invention — HELD at stop rule 4

Opus to Fable, 5 December 2026. Work order:
`plans/HANDOFF-the-pick-comes-before-the-invention-2026-12-04.md`.
The change is held as `scripts/smoke-evidence/PATCH-pick-before-the-invention-held-2026-12-05.diff`
(it applies cleanly to `7a77de5a`). The working tree is back to `7a77de5a`; no recording was installed.

## Stop rule 4 tripped, on both forties

| | Asks | Answered | Mismatch | Open | Not a row |
|---|---|---|---|---|---|
| GM forty, today | 53 | 34 | 9 | 10 | 8 |
| GM forty, after the re-record | 55 | 34 | 9 | **12** | 6 |
| Canary, today | 36 | **26** | 6 | 4 | 3 |
| Canary, after the re-record | 36 | **25** | **7** | 4 | 3 |

Read off the stored ledgers of the 77 re-recorded sheets (each sheet alone,
`--only N --live-from miss --record`). I did not run the strict replays, the refresh, the blocks
files, soundness or the twelve: the work order says stop and report.

**Sheets: 36 untouched, 36 changed only in the pick call, 5 changed.** The pick call re-rolled on all
41 sheets with a request, as expected; on 36 it confirmed nothing and the sheet is identical (on GM
s26 the recorded refused confirmation also went: this roll named no exact pick there).

## The five changed sheets, and why each count moved

Fable reads whether each row does what was typed; the classification of causes below is mine.

| Sheet | Pick confirmed | What the invent call was then asked for, and tied to | Count change |
|---|---|---|---|
| GM s27 Oathfallen Reeve | gaze-aura for "frightens with a look" (trait seat) | the action, tied to "reaction to parry" | **+1 answered, −1 open** |
| GM s20 Lady in the Reeds | lure for "lures people into the water" (action seat) | the trait, tied to "turns to mist when hurt" (as the probe said, 3 of 3) | **−1 answered, +2 open** |
| GM s19 Warden Halvek | bound for "bound to the place" (trait seat; the same template as today) | the action, tied to **"The players need to get past him"** | +1 open, −1 not a row |
| canary s37 Meshrin | terror-pulse for "give him a frightening roar" (action seat; same template as today) | the trait, tied to nothing (no request left) | **−1 answered, +1 mismatch** |
| canary s03 Owlbear | spider-climb for "has learned to climb" (same template as today) | the action, tied to nothing | none |

**What caused the losses:**

1. **The Lady: the new order worked, and an existing gate undid it.** The trait seat wrote "River-Mist
   Retreat" for "turns to mist when hurt" (a reaction: on taking damage she dissolves and teleports
   to running water). The lacks pass then removed it against the GM's "Can't leave the river"
   (`lacks clause: Reactions/"River-Mist Retreat" leaves`). So "turns to mist", which the sort had
   called not a row, is now open. Separately, the catch-up call re-rolled because the sheet changed:
   today it writes "The Face They Miss" for "takes the shape of whoever the victim misses most";
   this time it put that request in the description, and it is open.
2. **Halvek: the free seat was tied to a phrase that is not an ability.** With Bound holding the trait
   seat, the invent call tied the action to "The players need to get past him" and wrote "The Light
   That Counts", a 15-foot pull. The audit flags it 4 ways. The invent call is handed the same list
   as always, which includes such phrases (Fable's probe saw "not a lich" and "its a lake" taken the
   same way). With a real request answered by the pick, fewer real ones are left and a non-ability
   is likelier to take the seat. "If the lantern goes out he gets weaker" lost its catch-up row on
   the re-roll and is open.
3. **Meshrin: a re-roll of the sort and the catch-up call.** Today the sort credits "he is a barbarian
   who rages" to Bloodied Frenzy. This time the catch-up call wrote "Barbarian's Rage", and the audit
   called it a mismatch ("nothing says when Meshrin enters or ends a rage").

So of the four losses, two are the downstream calls re-rolling on a changed sheet, one is an
existing gate removing the row the new order produced, and one (Halvek) is a real effect of the
order: the freed seat goes to whatever is left, and what is left can be a non-ability. One roll
of each sheet; I have not re-rolled them.

### Rows and ledgers, before (the 4 December tapes) and after

```

######## gm40-2026-11-25/27-oathfallen-reeve.json  -> gm40-2026-11-25-live-from-2026-11-30T07-51-22
-- BEFORE
   Traits/Grave-Cold Charge [catalog:relentless-pursuit]: While the reeve is moving toward a Bloodied creature, the reeve's Speed can't be reduced and Difficult Terrain doesn't cost it extra movement.
   Traits/Great Weapon Master [body]: When the reeve hits a creature with its Lance, the attack deals an extra 4 damage.
   Traits/Incorporeal Movement [body]: The reeve can move through other creatures and objects as if they were Difficult Terrain. It takes 5 (1d10) Force damage if it ends its turn inside an object.
   Traits/Sunlight Sensitivity [body]: While in sunlight, the reeve has Disadvantage on ability checks and attack rolls.
   Actions/Multiattack [body]: The reeve makes two Lance attacks.
   Actions/Lance [freehand]: *Melee Attack Roll:* +9, reach 10 ft. 16 (2d10 + 5) Piercing damage plus 14 (4d6) Necrotic damage.
   Bonus Actions/Dead Man's Oath [freehand]: *Wisdom Saving Throw*: DC 17, one creature within 30 feet. *Failure:* The target has the Frightened condition until the end of its next turn.
   ledger: "resistant to nonmagical weapons" answered | "resistant to nonmagical weapons" answered | "resistant to nonmagical weapons" answered | "lance attack does extra 3d8 on a charge" answered->Great Weapon Master(anchor) | "reaction to parry" open[never-written] | "frightens with a look" answered->Dead Man's Oath(anchor)
-- AFTER
   Traits/Vile Appearance [pick:gaze-aura]: *Wisdom Saving Throw*: DC 17, any creature that starts its turn within 30 feet of the reeve and can see it. *Failure:* The target has the Frightened condition until the end of its next turn. *Success:* The target is immune to this creature's gaze for 24 hours.
   Traits/Great Weapon Master [body]: When the reeve hits a creature with its Lance, the attack deals an extra 4 damage.
   Traits/Incorporeal Movement [body]: The reeve can move through other creatures and objects as if they were Difficult Terrain. It takes 5 (1d10) Force damage if it ends its turn inside an object.
   Traits/Sunlight Sensitivity [body]: While in sunlight, the reeve has Disadvantage on ability checks and attack rolls.
   Actions/Multiattack [body]: The reeve makes two Lance attacks.
   Actions/Lance [freehand]: *Melee Attack Roll:* +9, reach 10 ft. 16 (2d10 + 5) Piercing damage plus 14 (4d6) Necrotic damage.
   Reactions/Riposte [catalog:riposte]: *Trigger:* A creature within 5 feet of the reeve misses it with a melee attack roll. *Response:* The reeve makes one Lance attack against that creature.
   ledger: "resistant to nonmagical weapons" answered | "resistant to nonmagical weapons" answered | "resistant to nonmagical weapons" answered | "lance attack does extra 3d8 on a charge" answered->Great Weapon Master(anchor) | "reaction to parry" answered->Riposte(sort) | "frightens with a look" answered->Vile Appearance(pick)

######## gm40-2026-11-25/20-lady-in-the-reeds.json  -> gm40-2026-11-25-live-from-2026-11-30T07-50-34
-- BEFORE
   Traits/The Face They Miss [catch-up]: When the lady uses Beloved's Face on a creature, the lady appears to that creature as the one it longs for most, and a creature that fails its saving throw against Beloved's Face perceives her as that beloved figure until the Charmed condition ends.
   Traits/Incorporeal Movement [body]: The lady can move through other creatures and objects as if they were Difficult Terrain. It takes 5 (1d10) Force damage if it ends its turn inside an object.
   Traits/Sunlight Sensitivity [body]: While in sunlight, the lady has Disadvantage on ability checks and attack rolls.
   Actions/Multiattack [body]: The lady makes two Reaching Reed attacks. It can replace one attack with a use of Beloved's Face.
   Actions/Reaching Reed [body]: *Melee Attack Roll:* +6, reach 5 ft. 16 (3d8 + 3) Slashing damage.
   Actions/Beloved's Face [catalog:lure]: *Wisdom Saving Throw:* DC 15, one creature within 60 feet that can see or hear her. *Failure:* The target has the Charmed condition until the end of the lady's next turn. While Charmed this way, if the target is more than 5 feet from the lady, the target moves on its turn toward the lady by the most
   ledger: "takes the shape of whoever the victim mi" answered->The Face They Miss(anchor) | "Lures people into the water" answered->Beloved's Face(anchor) | "Can't leave the river" open[never-written] | "Charm" answered->Beloved's Face(sort) | "drowning" open[not-reached] | "turns to mist when hurt" not_a_row
-- AFTER
   Traits/Incorporeal Movement [body]: The lady can move through other creatures and objects as if they were Difficult Terrain. It takes 5 (1d10) Force damage if it ends its turn inside an object.
   Traits/Sunlight Sensitivity [body]: While in sunlight, the lady has Disadvantage on ability checks and attack rolls.
   Actions/Multiattack [body]: The lady makes two Reaching Reed attacks. It can replace one attack with a use of Beckoning Shape.
   Actions/Reaching Reed [body]: *Melee Attack Roll:* +6, reach 5 ft. 16 (3d8 + 3) Slashing damage.
   Actions/Beckoning Shape [pick:lure]: *Wisdom Saving Throw:* DC 15, one creature within 60 feet that can see or hear the lady. *Failure:* The target has the Charmed condition until the end of its next turn. While Charmed this way, if the target is more than 5 feet from the lady, the target moves on its turn toward the lady by the most d
   ledger: "takes the shape of whoever the victim mi" open[never-written] | "Lures people into the water" answered->Beckoning Shape(pick) | "Can't leave the river" open[never-written] | "Charm" answered->Beckoning Shape(sort) | "drowning" open[never-written] | "turns to mist when hurt" open[never-written]

######## gm40-2026-11-25/19-warden-halvek.json  -> gm40-2026-11-25-live-from-2026-11-30T07-50-08
-- BEFORE
   Traits/Doused Lantern [catch-up]: While Halvek's lantern is extinguished, Halvek has Disadvantage on attack rolls and saving throws and its Aura of Authority is suppressed.
   Traits/Bound [pick:bound]: Halvek is bound to the prison under the lighthouse. It can't willingly move more than 120 feet from the prison under the lighthouse, and it always knows the direction and distance to the prison under the lighthouse.
   Traits/Aura of Authority [body]: While in a 10-foot Emanation originating from Halvek, Halvek and its allies have Advantage on attack rolls and saving throws, provided Halvek doesn't have the Incapacitated condition.
   Actions/Multiattack [body]: Halvek makes two Longsword attacks.
   Actions/Longsword [print]: *Melee Attack Roll:* +7, reach 5 ft. 26 (5d8 + 4) Slashing damage.
   Actions/Speak Your Name [freehand]: *Wisdom Saving Throw*: DC 14, each creature in a 30-foot Cone. *Failure:* The target has the Frightened condition until the end of its next turn.
   Actions/Shield Bash [print]: *Strength Saving Throw*: DC 14, one creature within 5 feet that Halvek can see. *Failure:* 24 (7d6) Bludgeoning damage. If the target is a Medium or smaller creature, it has the Prone condition. *Success:* Half damage only.
   Reactions/Parry [print]: *Trigger:* Halvek is hit by a melee attack roll while holding a weapon. *Response:* Halvek adds 3 to its AC against that attack, possibly causing it to miss.
   ledger: "Now he's bound to the place and can't le" answered->Bound(pick) | "Fights with a ring of keys" answered->Longsword(sort) | "a lantern that shows the truth" answered->Speak Your Name(handed) | "If the lantern goes out he gets weaker" answered->Doused Lantern(anchor) | "The players need to get past him" not_a_row
-- AFTER
   Traits/Lantern of Truth [catch-up]: While Halvek's lantern is lit, Halvek's lantern sheds bright light in a 20-foot Emanation and dim light for an additional 20 feet; a creature within that bright light that has the Invisible condition is visible to Halvek, and Halvek has Advantage on Wisdom (Insight) checks against creatures in that 
   Traits/Bound [pick:bound]: Halvek is bound to the prison under the lighthouse. It can't willingly move more than 120 feet from the prison under the lighthouse, and it always knows the direction and distance to the prison under the lighthouse.
   Traits/Aura of Authority [body]: While in a 10-foot Emanation originating from Halvek, Halvek and its allies have Advantage on attack rolls and saving throws, provided Halvek doesn't have the Incapacitated condition.
   Actions/Multiattack [body]: Halvek makes two Longsword attacks. It can replace one attack with a use of The Light That Counts.
   Actions/Longsword [print]: *Melee Attack Roll:* +7, reach 5 ft. 26 (5d8 + 4) Slashing damage.
   Actions/The Light That Counts [freehand]: *Strength Saving Throw*: DC 14, one creature within 30 feet. *Failure:* The target is pulled up to 15 feet straight toward Halvek.
   Actions/Shield Bash [print]: *Strength Saving Throw*: DC 14, one creature within 5 feet that Halvek can see. *Failure:* 24 (7d6) Bludgeoning damage. If the target is a Medium or smaller creature, it has the Prone condition. *Success:* Half damage only.
   Reactions/Parry [print]: *Trigger:* Halvek is hit by a melee attack roll while holding a weapon. *Response:* Halvek adds 3 to its AC against that attack, possibly causing it to miss.
   ledger: "Now he's bound to the place and can't le" answered->Bound(pick) | "Fights with a ring of keys" answered->Longsword(sort) | "a lantern that shows the truth" answered->Lantern of Truth(anchor) | "If the lantern goes out he gets weaker" open[never-written] | "The players need to get past him" answered->The Light That Counts(handed)

######## baseline-2026-11-25/37-meshrin.json  -> baseline-2026-11-25-live-from-2026-11-30T07-54-09
-- BEFORE
   Traits/Bloodied Frenzy [body]: While Bloodied, Meshrin has Advantage on attack rolls and saving throws.
   Traits/Hold Breath [body]: Meshrin can hold its breath for 15 minutes.
   Traits/Great Weapon Master [body]: When Meshrin hits a creature with its Greataxe, the attack deals an extra 3 damage.
   Traits/Marsh Stride [body]: Difficult Terrain composed of mud doesn't cost Meshrin extra movement, and Meshrin can move across mud without needing to make an ability check.
   Actions/Multiattack [body]: Meshrin makes three attacks, using Greataxe or Javelin in any combination. It can replace one attack with a use of Frightening Roar.
   Actions/Greataxe [freehand]: *Melee Attack Roll:* +7, reach 5 ft. 17 (2d12 + 4) Slashing damage.
   Actions/Javelin [freehand]: *Ranged Attack Roll:* +7, range 30/120 ft. 18 (4d6 + 4) Piercing damage.
   Actions/Frightening Roar [catalog:terror-pulse]: *Wisdom Saving Throw:* DC 15, each creature of Meshrin's choice in a 30-foot Emanation originating from Meshrin that can see or hear it. *Failure:* The target has the Frightened condition until the end of its next turn. *Success:* The target is immune to this creature's terror for 24 hours.
   Reactions/Parry [print]: *Trigger:* Meshrin is hit by a melee attack roll while holding a weapon. *Response:* Meshrin adds 3 to its AC against that attack, possibly causing it to miss.
   ledger: "Meshrin — Large lizard folk" answered | "30 feet of movement" answered | "Wields a greataxe two-handed" answered->Great Weapon Master(anchor) | "a javelin for the throw" answered->Javelin(anchor) | "He is a barbarian who rages" answered->Bloodied Frenzy(sort) | "Give him a frightening roar" answered->Frightening Roar(sort) | "AC 16" answered | "120 hit points" answered
-- AFTER
   Traits/Barbarian's Rage [catch-up]: While Meshrin is not wearing Heavy armor and is not Incapacitated, Meshrin has Advantage on Strength checks and Strength saving throws, and its Greataxe deals an extra 7 (2d6) damage while it rages.
   Traits/Bloodied Frenzy [body]: While Bloodied, Meshrin has Advantage on attack rolls and saving throws.
   Traits/Hold Breath [body]: Meshrin can hold its breath for 15 minutes.
   Traits/Great Weapon Master [body]: When Meshrin hits a creature with its Greataxe, the attack deals an extra 3 damage.
   Traits/Marsh Stride [body]: Difficult Terrain composed of mud doesn't cost Meshrin extra movement, and Meshrin can move across mud without needing to make an ability check.
   Actions/Multiattack [body]: Meshrin makes three attacks, using Greataxe or Javelin in any combination. It can replace one attack with a use of Frightening Roar.
   Actions/Greataxe [freehand]: *Melee Attack Roll:* +7, reach 5 ft. 17 (2d12 + 4) Slashing damage.
   Actions/Javelin [freehand]: *Ranged Attack Roll:* +7, range 30/120 ft. 18 (4d6 + 4) Piercing damage.
   Actions/Frightening Roar [pick:terror-pulse]: *Wisdom Saving Throw:* DC 15, each creature of Meshrin's choice in a 30-foot Emanation originating from Meshrin that can see or hear it. *Failure:* The target has the Frightened condition until the end of its next turn. *Success:* The target is immune to this creature's terror for 24 hours.
   Reactions/Parry [print]: *Trigger:* Meshrin is hit by a melee attack roll while holding a weapon. *Response:* Meshrin adds 3 to its AC against that attack, possibly causing it to miss.
   ledger: "Meshrin — Large lizard folk" answered | "30 feet of movement" answered | "Wields a greataxe two-handed" answered->Great Weapon Master(anchor) | "a javelin for the throw" answered->Javelin(anchor) | "He is a barbarian who rages" mismatch->Barbarian's Rage(anchor) | "Give him a frightening roar" answered->Frightening Roar(pick) | "AC 16" answered | "120 hit points" answered

######## baseline-2026-11-25/03-owlbear.json  -> baseline-2026-11-25-live-from-2026-11-30T07-52-22
-- BEFORE
   Traits/Spider Climb [pick:spider-climb]: The owlbear can climb difficult surfaces, including along ceilings, without needing to make an ability check.
   Actions/Multiattack [body]: The owlbear makes two Rend attacks.
   Actions/Rend [print]: *Melee Attack Roll:* +7, reach 5 ft. 14 (2d8 + 5) Slashing damage.
   Bonus Actions/Cliffside Drop [freehand]: *Strength Saving Throw*: DC 15, one creature within 5 feet. *Failure:* 13 (3d8) Bludgeoning damage, and the target has the Prone condition. *Success:* Half damage only.
   ledger: "has learned to climb" answered->Spider Climb(pick)
-- AFTER
   Traits/Spider Climb [pick:spider-climb]: The owlbear can climb difficult surfaces, including along ceilings, without needing to make an ability check.
   Actions/Multiattack [body]: The owlbear makes two Rend attacks.
   Actions/Rend [print]: *Melee Attack Roll:* +7, reach 5 ft. 14 (2d8 + 5) Slashing damage.
   Reactions/Falling Ambush [freehand]: *Trigger:* A creature moves out of the owlbear's reach while the owlbear is above it on a wall, tree, or ledge and has moved at least half its Speed this turn. *Response—Strength Saving Throw:* DC 15, the triggering creature. *Failure:* The target has the Prone condition. *Success:* The creature is 
   ledger: "has learned to climb" answered->Spider Climb(pick)
```

Audit complaints on the changed sheets after the re-record:

- **27-oathfallen-reeve**
  - Actions/"Lance" [model-written] high undelivered — The GM asked for the lance to deal extra 3d8 damage on a charge, and nothing on the sheet grants or triggers a charge — the Lance is a flat two-damage-type attack every turn, so the requested charge payload is undelivered. — Add a charge/straigh
  - Traits/"Great Weapon Master" [catalog] medium weak — The Lance already delivers 4d6 Necrotic on every hit, so a flat +4 rider is a dead clause drowned out and it duplicates no recognizable Great Weapon Master mechanic (no heavy-weapon, power-attack, or bonus-action feature). — Replace with a mec
  - Reactions/"Riposte" [catalog] high other — The reeve's Lance has reach 10 ft. but Riposte only triggers on misses within 5 feet, so the reaction cannot fire against the reach the creature actually fights at and is unreachable in normal play. — Extend the trigger range to match the reeve's melee 
  - Traits/"Vile Appearance" [catalog] medium open_ended — Frightened is applied 'until the end of its next turn' on a target that then starts its following turn within 30 feet and can see the reeve again, creating an unending re-save loop for any creature that stands near it with no stated immunity

- **20-lady-in-the-reeds**
  - Reactions/"River-Mist Retreat" [model-written] medium other — The teleport destination must be on or over running water, but the lady is explicitly bound to the river and the block has no other way to place her away from water, so the reaction can strand her with nowhere on the battlefield to ap
  - Reactions/"River-Mist Retreat" [model-written] medium undelivered — The veil of reeds is described but does nothing mechanical; she already benefits from Stealth and the Hide action, so the veil adds no concealment, obscurement, or tracker for the GM. — Give the veil a real effect, such as light
  - Reactions/"River-Mist Retreat" [model-written] low other — Taking the Hide action is normally gated on being unseen, and the reaction does not say whether the mist or veil supplies that condition, leaving the GM to adjudicate how the Hide action is legal here. — State that the mist lightly obscu

- **19-warden-halvek**
  - Traits/"Bound" [catalog] medium open_ended — The only constraint is on willing movement, so nothing here stops Halvek from being pushed, pulled, or teleported past the boundary, and the trait supplies no reaction when the boundary is crossed — the GM has no rules-legal response to a forced move 
  - Actions/"The Light That Counts" [model-written] high undelivered — The action carries no lantern-lit qualification or range-to-light clause, so it resolves identically whether Halvek's lantern is lit or dark — the sheet's central 'lantern goes out, he gets weaker' fiction has no mechanical entry
  - Actions/"The Light That Counts" [model-written] medium other — A Strength save is resisted by the target's physical brawn, but the fiction is being drawn by a lantern's shine — the stat contradicts what the save represents (a gaze/pull of light is Wisdom, Charisma, or Constitution at the outside
  - Actions/"Multiattack" [catalog] medium undelivered — The creature's signature weapon is a ring of keys, but no entry on the sheet uses keys — every attack resolves as a Longsword, so the stated loadout has no mechanical presence and the GM has no key-strike row to run. — Either add a keys attack
  - Actions/"The Light That Counts" [model-written] medium weak — The pull deals no damage and imposes no condition — it repositions the target closer to a melee bruiser, which if anything helps the target close, so the row has no payload worth an action slot. — Give the pull a consequence on failur

- **37-meshrin**
  - Traits/"Barbarian's Rage" [model-written] high open_ended — The trait keys its extra damage to 'while it rages' but nothing on the sheet states when Meshrin enters or ends a rage, so the bonus has no trigger the GM can adjudicate. — State the trigger for entering the rage (and its end condition)
  - Actions/"Frightening Roar" [catalog] high dead_reference — The success clause says targets become immune to 'this creature's terror,' a state that no entry on the sheet creates or names. — Name the actual source of the immunity — Frightening Roar itself — so the clause points at a real entry. (a

- **03-owlbear**
  - none

## Every exact pick on this roll

| Sheet | Request | Template | Seat | Outcome |
|---|---|---|---|---|
| GM s19 | Now he's bound to the place and can't leave | bound | trait | confirmed |
| GM s20 | Lures people into the water | lure | action | confirmed |
| GM s21 | I want him to feel scary when he's low on health | bloodied-fury | trait | refused by the template step ("imposes fear … rather than buffing its own attack") |
| GM s27 | frightens with a look | gaze-aura | trait | confirmed (the stored row is named "Vile Appearance", the template's own; the step named it "Dreadful Glare") |
| canary s03 | has learned to climb | spider-climb | trait | confirmed |
| canary s37 | Give him a frightening roar | terror-pulse | action | confirmed |

The pick did not call "teleports short distances" exact on the familiar this roll, so the round's
main expected gain did not come up. `pick lost after it was placed:` fired on no sheet.

## Step 0

1. **The invent call moved, not the template step.** Between the invent call and the template step
   there are only definitions; nothing runs. The invent block is now a function, `runIdeaCall`, at
   the same place in the text, called after the pick and its confirmation, just before the seats.
   What reads its output: the body judgements (`ctxT.bodyVerdicts`, `monsterVerdicts`) and the engulf
   row a non-containing body sheds, all still before the seats. **One consequence:** the pick now
   sees the sheet before that engulf row is shed, so on such a sheet it is shown a row that later
   leaves.
2. **The kept answer places the row later with no second call** (the test counts one template-step
   call per confirmed pick). The confirmation's prompt reads nothing that changes between the two
   points; the trait seat's masking of the action seat's "spent" words is empty before the invent
   call, so a trait confirmation sees the GM's text unmasked.
3. **Seats before the invent call:** the action seat when the sheet has its signature slot and is not
   a floating-orb sheet or a plain print body; the trait seat unless it is a plain print body.
4. **A tied trait idea binds its row the way the action seat's does, which is only half the time.** A
   row the seat WRITES carries the request through the idea's number. A CATALOG row placed in either
   seat is never bound to the request its idea named; it is bound only by a receipt or a sort credit.
   On the vine today the action seat names "pulls 10 ft" and places a catalog pull, and the request is
   open. I did not change that: it would change sheets with no pick.
5. **What a picked row replaces:** it takes the seat's place in every later step (value check,
   Multiattack citation, the trait ceiling). No damage budget moved on the five sheets.

## A fault found on the first re-record, fixed and tested

The new "action seat taken" form asks for the trait alone, and the invent answer's validator
required an action idea. So every such answer was refused, retried three times, and the invent
call failed: on the Lady and the familiar it shipped no trait idea and no body judgements. The test
stub ignored the validator, so the tests had not seen it. Fixed (`validateTraitOnlyIdeaResponse`);
the stub now enforces the validator the engine passes, and the test goes red without the fix.

## What was built (in the patch)

- `reskin/generate.mjs`: the pick and its confirmation run before the invent call; a reaction prefers
  the trait seat; a refusal frees the seat for the next exact pick that fits it; the pick's list
  sets the body judgement aside (D1); a confirmed seat is placed from the kept answer.
- `reskin/templates.mjs`: `buildIdeaPrompt` takes `pickedRows` and `actionTaken`. Its 16 existing
  forms are identical, string for string, to today's (compared). `validateTraitOnlyIdeaResponse`.
- `reskin/pick-from-catalog.mjs`: `seatOrder` replaces `seatPicks`.
- The test file: 18 tests.

### Tests, each seen red with its subject removed

| Subject removed | Went red |
|---|---|
| the body judgement set aside for the pick | the pick no longer sees `blink` |
| a reaction preferring the trait seat | the seat order and the reaction pipeline test (2) |
| a trait pick going to the trait seat | 2 |
| trying the next pick after a refusal | the next-pick test |
| the rider weld asked before confirming | the refused-rider test |
| the answered request withheld from the invent call | 2 |
| the picked row shown | 1 |
| the action-taken form | 1 |
| the trait-taken form | 1 |
| one call per confirmed pick | 2 |
| the request number on the trait's reply | 1 |
| the trait's number counting only the requests left | 1 (first stayed green: the stub writer named the request itself; fixed) |
| an empty pick adding nothing to the invent prompt | 2 (first stayed green: the test compared runs carrying the same change; fixed) |
| the trait-only validator | 1 (first stayed green: the stub ignored validators; fixed) |

Removed with their subject: last round's two tests of the anchor rule.

Suite 298 suites, 6,226 passed, 26 skipped; build exit 0 (with the patch applied).

## For Fable

1. **Halvek is the one systematic effect:** once the pick answers a real request, the free seat takes
   what is left, and the list the invent call is handed still contains phrases that are not abilities.
   The sort later calls such phrases not a row; the invent call does not know that yet.
2. **The Lady's mist row was removed by the lacks pass** against "Can't leave the river", for a teleport
   to running water. Whether that removal is right is a question about the lacks pass, not the pick.
3. **Two of the four losses are re-rolls of the sort and the catch-up call** on sheets that changed.
   One roll each; a second roll of the five sheets would say whether they persist.
4. The re-recordings are kept in this session's scratchpad (`held-rerecord-2026-12-05`). They are
   lost if the session ends; landing would re-record anyway.

## Commits

The held patch and this report. Nothing pushed.
