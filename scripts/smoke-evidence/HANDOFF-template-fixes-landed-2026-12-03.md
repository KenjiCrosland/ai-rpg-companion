# Report: the five template fixes, landed

Opus to Fable, 3 December 2026. Work order: `plans/HANDOFF-land-the-held-template-fixes-2026-12-02.md`.

**No stop rule tripped.** Every number the work order predicted came out as predicted.

## A mistake of mine, caught by the strict replay and fixed

I first installed only the 11 tapes whose sheet changed, as in the sort round. This round that
was wrong. A template's wording is printed in the template-picking menu on almost every sheet,
so the other tapes still held the old wording in that prompt, and both strict replays failed
(30 of 39, 30 of 38 missed on the template-picking call). The closing refresh then ran those
misses live; its own guard refused to write anything, so no recording was touched.

I re-keyed all 80 sheets again (no call went live) and installed every tape whose calls changed:
**71 tapes**, the 11 changed sheets plus 60 whose only change is the template-picking prompt
carrying the new wording with its recorded pick. Both replays are then exact.

## Step 0

1. **Three line shapes, confirmed on every tape of both forties.** Template picking prints
   `- <template id> [<section>…]: <text>` (156 lines carry one of the sentences); the sort prints
   `- <Row Name> [<Section>]: <text>` (8); the catch-up call prints `<Section> / <Row Name>: <text>`
   (5). The audit (11), the 2014 conversion (3) and enrichment (1) also carry the sentences, in
   other shapes, and are not carried.
2. **The held patch applied cleanly,** and nothing in `src/` reads any of the five sentences.

## What was built

- `scripts/lib/tape.mjs`: `onlyCatalogTextDiffers` now covers the template pick, the sort and the
  catch-up call: the same number of lines, and every line that differs is a row line with the
  same label on both sides (template id, or row name and section). `CARRIED_FAMILIES` names the
  three. The audit, the conversion and enrichment are never carried.
- `scripts/smoke-statblock.mjs`: `--rekey-catalog` carries the three families.
- The held patch: the five templates' text (`shapes.mjs`, `library.mjs`) and its tests.

## Proof

- **Proof of the re-key, nothing changed:** all 77 replayable tapes re-keyed one at a time came
  back identical, calls and sheet.
- **Suite:** 297 suites, 6,206 passed, 26 skipped, exit 0. **Build:** exit 0.
- **Strict replays:** GM forty 39 of 39 reproduced EXACTLY; canary 38 of 38.
- **Closing refresh:** no fields changed on either forty.
- **Block by Block** against the 2 December files: GM forty changed 04, 20, 21, 22, 27, 29; canary
  04, 10, 16, 20, 25. Exactly the 11 predicted, **each in its one fixed row**. No row lost on any
  sheet, no ledger entry moved, the Lady in the Reeds keeps every row.
- **On each of the 11,** the template pick, the sort and the catch-up call were carried from the
  tape; only the audit and (on 2014 sheets) the conversion went live.
- **Scoreboards unchanged:** GM forty 53 asks, 34 answered, 9 mismatch, 10 open, 8 not a row;
  canary 36, 26, 6, 4, 3. Blocks with a FAIL: 11 and 6, the same sheets.

### Tests, each seen red

| Subject removed | Went red |
|---|---|
| the lure fix in its bands (from the patch) | lure at CR 2, 7 and 15; the stock row reads the same sentence |
| the interpose fix (from the patch) | interpose at CR 3 and 11 |
| the sort's row label | a different row name, request or extra row is a real miss |
| the catch-up call's row label | the same |
| the sort and catch-up calls carried at all | a sort prompt whose only difference is a row's wording is carried |
| the line count | a reworded row together with a row added at the very end is a real miss |
| an unchanged prompt counted as carried | the same prompt is not carried |
| the audit carried too | an audit prompt is never carried |

The line-count rule first stayed green: a row inserted mid-prompt shifts the lines after it and
the label check already refuses it. A row added at the very end would have slipped through, so
that case is now a test.

## The audit on the 11 fixed rows, before and after

**All nine complaints the fixes aimed at are gone:** the lure's movement with no way out (GM s20,
canary s16, s20), the 24-hour memory (GM s04, canary s04, GM s27), "after it has moved" (GM s21,
s22), and "a creature that it guards" (canary s25). The audit is rolled fresh, so it raised new
ones. **11 complaints before, 10 after; serious ones 8 before, 2 after.** Both serious ones left
are "immune to this creature's lure", the phrase set aside last round (a row's own name cannot yet
be kept in its text through renames).


#### GM s20 — Beloved's Face

- before: One creature within 60 feet that can see or hear her must make a DC 15 Wisdom saving throw. On a failed save, the target is charmed until the end of the lady's next turn, and while charmed this way, it must move toward the lady by the safest available route on its turn.
- after: One creature within 60 feet that can see or hear her must make a DC 15 Wisdom saving throw. On a failed save, the target is charmed until the end of the lady's next turn. While charmed this way, if the target is more than 5 feet from the lady, the target moves on its turn toward the lady by the most direct route, trying to get within 5 feet of the lady. It doesn't avoid Opportunity Attacks; however, before moving into damaging terrain and whenever it takes damage from a source other than the lady, the target repeats the save, ending the effect on itself on a success.
- audit before (1):
  - [medium open_ended] The forced movement grants no save, no escape, and no end clause of its own other than the Charmed duration, so a target is compelled to walk toward water with no rules-legal way to resist after the initial save. — Give the compelled movement a repeat save or an explicit break clause so the charmed 
- audit after (1):
  - [medium open_ended] The repeat-save trigger 'before moving into damaging terrain' requires the GM to adjudicate a conditional event that does not state what happens to the movement if the save fails or succeeds—the target may still be forced to move into the terrain on a failed save. — Clarify whether a failed save int

#### GM s21 — Gathering Ruin

- before: Gorrak begins gathering destructive power, its whole frame tensing. At the end of its next turn, after it has moved, the power erupts. Dexterity Saving Throw: DC 16, each creature in a 20-foot Emanation originating from Gorrak at that moment. Failure: 32 (5d12) Piercing damage. Success: Half damage.
- after: Gorrak begins gathering destructive power, its whole frame tensing. At the end of its next turn, the power erupts. Dexterity Saving Throw: DC 16, each creature in a 20-foot Emanation originating from Gorrak. Failure: 32 (5d12) Piercing damage. Success: Half damage.
- audit before (1):
  - [high untrackable] The charge state is never tied to an action cost or to the hyena ask it was written for, and 'after it has moved' implies a required movement the GM must remember across a whole round. — Make the charge an action that creates a trackable pending condition resolving at the start of Gorrak's next turn
- audit after (2):
  - [medium undelivered] The entry is named and written for the pet-hyena ask but delivers only a self-centered damage eruption with no tie to the hyena, and the 'power' has no narrative or mechanical source. — Either tie the eruption to the hyena's presence/position or replace the row so it delivers the pack-interaction th
  - [low open_ended] The charge-up is stated as happening at the end of Gorrak's next turn, but the block gives no indication of what the GM should do on the current turn or how the eruption interacts with the action economy, leaving the timing ambiguous at the table. — Add the action cost for beginning the gathering an

#### GM s22 — Fifty-Year Purging

- before: The scroll-fed familiar begins gathering destructive power, its whole frame tensing. At the end of its next turn, after it has moved, the power erupts. Dexterity Saving Throw: DC 15, each creature in a 20-foot Emanation originating from the scroll-fed familiar at that moment. Failure: 24 (7d6) Force damage. Success: Half damage.
- after: The scroll-fed familiar begins gathering destructive power, its whole frame tensing. At the end of its next turn, the power erupts. Dexterity Saving Throw: DC 15, each creature in a 20-foot Emanation originating from the scroll-fed familiar. Failure: 24 (7d6) Force damage. Success: Half damage.
- audit before (1):
  - [medium untrackable] The burst's area is fixed to the creature's position at the end of its next turn, but the creature's own movement during that turn makes the eventual 20-foot Emanation's placement unknowable to players when they must decide to flee, so the ability cannot be planned against and the GM has to track th
- audit after (1):
  - [medium weak] The action costs the creature a turn to gather and only pays off on its next turn, giving every target a full round to move out of the 20-foot Emanation before the damage lands. — Make the eruption immediate on use, or let the gathering state deal something on the intervening turn so the action isn'

#### GM s27 — Grave-Cold Charge

- before: While the reeve is moving toward a creature it has damaged within the last 24 hours, the reeve's Speed can't be reduced and Difficult Terrain doesn't cost it extra movement.
- after: While the reeve is moving toward a Bloodied creature, the reeve's Speed can't be reduced and Difficult Terrain doesn't cost it extra movement.
- audit before (2):
  - [high untrackable] The trigger requires the GM to track which creatures the reeve damaged over the previous 24 hours and which way the reeve is currently moving relative to them — state the block gives no way to record or verify at the table. — Replace the damage-history and facing-dependent trigger with a self-contai
  - [high undelivered] The GM asked for a lance charge that deals extra 3d8, but this trait delivers only movement-mode immunities and no charge payload — the extra damage lives nowhere in the block. — Give the charge an actual attack payoff (extra damage or a rider on a charge) rather than only movement riders. (about: "
- audit after (0): none

#### GM s29 — Shattered Crucible Burst

- before: The crucible golem begins gathering destructive power, its whole frame tensing. At the end of its next turn, after it has moved, the power erupts. Dexterity Saving Throw: DC 14, each creature in a 20-foot Emanation originating from the crucible golem at that moment. Failure: 26 (4d12) Fire damage. Success: Half damage.
- after: The crucible golem begins gathering destructive power, its whole frame tensing. At the end of its next turn, the power erupts. Dexterity Saving Throw: DC 14, each creature in a 20-foot Emanation originating from the crucible golem. Failure: 26 (4d12) Fire damage. Success: Half damage.
- audit before (0): none
- audit after (0): none

#### GM s04 — Marked Quarry

- before: Tobias knows the direction and distance to any creature it has damaged within the last 24 hours, as long as the two of them are on the same plane of existence.
- after: When Tobias damages another creature, it can choose that creature as its quarry, replacing any earlier one. Tobias knows the direction and distance to its quarry as long as the two of them are on the same plane of existence.
- audit before (1):
  - [high untrackable] The tracker requires knowing which creatures Tobias damaged up to 24 hours ago — history the GM cannot reconstruct mid-combat and that nothing on the sheet records. — Key the tracking to a creature currently bearing a mark the attack applies on hit, or otherwise record the damaged target at the mome
- audit after (1):
  - [low undelivered] The bounty-hunter tracking trait delivers only direction and distance, which is a marginal scouting benefit rather than the tracking sense the fiction promises. — Give the quarry sense something with teeth, such as revealing the quarry's location precisely or preventing it from hiding from Tobias. (

#### Canary s10 — Drowned Hymn

- before: Each creature of the antiphon's choice in a 60-foot radius originating from the antiphon that can see or hear the antiphon's hymn must make a DC 15 Wisdom saving throw. On a failed save, the target is charmed until the start of the antiphon's next turn, and while charmed this way, it must move toward the antiphon by the safest available route on its turn and can't take Reactions. On a successful save, the target is immune to this creature's lure for 24 hours.
- after: Each creature of the antiphon's choice in a 60-foot radius originating from the antiphon that can see or hear the antiphon's hymn must make a DC 15 Wisdom saving throw. On a failed save, the target is charmed until the start of the antiphon's next turn. While charmed this way, if the target is more than 5 feet from the antiphon, the target moves on its turn toward the antiphon by the most direct route, trying to get within 5 feet of the antiphon. It doesn't avoid Opportunity Attacks; however, before moving into damaging terrain and whenever it takes damage from a source other than the antiphon, the target repeats the save, ending the effect on itself on a success. While charmed this way, the
- audit before (0): none
- audit after (2):
  - [high dead_reference] The success clause refers to 'this creature's lure', but no lure, and no entry by that name, exists on this sheet; Drowned Hymn is the only charm effect and it is never called a lure. — Name Drowned Hymn directly in the immunity clause so the reference resolves to this entry. (about: "The target is 
  - [medium untrackable] Whether a target can see or hear the hymn is a per-target condition the block gives no way to establish in play (no obscurement, deafening, or visibility state is defined), so the GM cannot tell which creatures the emanation actually reaches. — Replace the see-or-hear qualifier with a check the tabl

#### Canary s16 — Forge-Bell Decree

- before: Wisdom Saving Throw: DC 19, each creature of the brass tyrant's choice in a 90-foot Emanation originating from the brass tyrant that can see or hear the brass tyrant. Failure: The target has the Charmed condition until the end of its next turn, and while Charmed this way, it must move toward the brass tyrant by the safest available route on its turn and can't take Reactions. Success: The target is immune to this creature's lure for 24 hours.
- after: Wisdom Saving Throw: DC 19, each creature of the brass tyrant's choice in a 90-foot Emanation originating from the brass tyrant that can see or hear the brass tyrant. Failure: The target has the Charmed condition until the end of its next turn. While Charmed this way, if the target is more than 5 feet from the brass tyrant, the target moves on its turn toward the brass tyrant by the most direct route, trying to get within 5 feet of the brass tyrant. It doesn't avoid Opportunity Attacks; however, before moving into damaging terrain and whenever it takes damage from a source other than the brass tyrant, the target repeats the save, ending the effect on itself on a success. While Charmed this w
- audit before (2):
  - [high open_ended] Compelled movement toward the tyrant with no escape clause, repeat save, or interior-escape clause strands affected creatures in its melee reach with no rules-legal way out — the Charmed condition's own ends do not end the movement compulsion within the turn. — Give the forced-movement clause its ow
  - [high dead_reference] Rider refers to a 'lure' that no entry in the block defines or names. — Replace 'lure' with a reference to this entry (e.g. 'immune to Forge-Bell Decree'). (about: "The target is immune to this creature's lure for 24 hours.")
- audit after (3):
  - [high dead_reference] The success rider refers to 'this creature's lure,' but no entry on the sheet is named or defined as a lure — the effect itself is named Forge-Bell Decree. — Change the success rider to refer to Forge-Bell Decree by its own name. (about: "The target is immune to this creature's lure for 24 hours.")
  - [medium open_ended] The forced movement has no rule telling the GM whether it consumes the target's movement, action, or both, so there is no legal way to adjudicate what a charmed target may still do on its turn. — State explicitly that the movement uses the target's movement (and whether it may take actions), matchin
  - [medium open_ended] Compelled movement into the tyrant's own space is undefined: nothing says what happens when the direct route ends inside a hostile Large creature. — Clarify the stopping point (e.g., as close as it can get) so the GM knows where the target ends its move. (about: "while Charmed this way, if the targe

#### Canary s20 — Drowning Lure

- before: Wisdom Saving Throw: DC 24, each creature of the siren's choice in a 120-foot Emanation originating from the siren that can see or hear the siren. Failure: The target has the Charmed condition until the end of its next turn, and while Charmed this way, it must move toward the siren by the safest available route on its turn and can't take Reactions. Success: The target is immune to this creature's lure for 24 hours.
- after: Wisdom Saving Throw: DC 24, each creature of the siren's choice in a 120-foot Emanation originating from the siren that can see or hear the siren. Failure: The target has the Charmed condition until the end of its next turn. While Charmed this way, if the target is more than 5 feet from the siren, the target moves on its turn toward the siren by the most direct route, trying to get within 5 feet of the siren. It doesn't avoid Opportunity Attacks; however, before moving into damaging terrain and whenever it takes damage from a source other than the siren, the target repeats the save, ending the effect on itself on a success. While Charmed this way, the target can't take Reactions. Success: Th
- audit before (1):
  - [medium open_ended] The Charmed target is compelled to move toward the siren with no escape written in the entry and no statement of what happens when it reaches the siren — the compulsion has an end condition for the condition but no stated behavior at contact. — State what the compelled movement does on arrival (e.g.
- audit after (0): none

#### Canary s25 — Interpose

- before: When a creature within 5 feet of the bulwark that it guards is hit by an attack roll, the attack hits the bulwark instead, and the bulwark has Resistance to the attack's damage.
- after: When an ally within 5 feet of the bulwark is hit by an attack roll, the attack hits the bulwark instead, and the bulwark has Resistance to the attack's damage.
- audit before (1):
  - [high dead_reference] The trigger references a creature 'that it guards', but nothing on the sheet establishes which creatures it guards or how guarding is chosen, so the reaction can never fire deterministically. — Tie the trigger to the Ward Bond target (or add a guarding designation) so the protected creature is defin
- audit after (0): none

#### Canary s04 — Death-Bell Toll

- before: The bell ringer knows the direction and distance to any creature it has damaged within the last 24 hours, as long as the two of them are on the same plane of existence.
- after: When the bell ringer damages another creature, it can choose that creature as its quarry, replacing any earlier one. The bell ringer knows the direction and distance to its quarry as long as the two of them are on the same plane of existence.
- audit before (1):
  - [high untrackable] The trait's tracking window reaches back 24 hours, longer than a turn, so the GM cannot check which creatures it has damaged without an off-sheet log the block gives no way to keep. — Tie the tracked set to something the table can verify this round, or supply a means of recording marked creatures. (
- audit after (0): none

## Row soundness, before and after

`measure-row-soundness.mjs` on the 2 December files and committed tapes, then on this round's.

| Writer | Before rows · flagged · serious | After |
|---|---|---|
| Print | 139 · 3% · 0% | 139 · 2% · 0% |
| Body's built-in | 139 · 6% · 2% | 139 · 5% · 1% |
| **Catalog (library)** | **51 · 63% · 29%** | **51 · 55% · 20%** |
| One-row writer | 84 · 63% · 23% | 84 · 67% · 25% |
| Catch-up call | 9 · 89% · 44% | 9 · 89% · 44% |

The catalog's rows are measurably sounder. The one-row writer's move is the audit rolled again
on the 11 sheets; none of its rows changed.

## The live twelve

`scripts/smoke-batches/template-twelve.json`, run once, live. The challenge ratings (3 to 8) are
mine; the work order gave none. Every sheet is in `BLOCKS-template-twelve-2026-12-03.md`.

**7 of 12 drew one of the five:** lure 3 of 3, faultless-tracker 2 of 2, relentless-pursuit 1 of 1,
wind-up 1 of 3, interpose 0 of 2. **4 of the 7 drew no audit complaint at all.**

The five that drew none show the invent-first problem the direction note is about: the model
invented an ability, then judged no template fit, and wrote one freehand. On the shield
construct, interpose was the nearest offered and was declined.

**One real finding on the new lure:** when the charm lasts only until the end of the creature's
next turn, the repeat saves before damaging terrain and on taking damage rarely get a chance to
fire (the Ford Maiden's audit). Print's Harpy pairs the same clauses with a charm that lasts
"until the song ends".


#### 01 Brinebone Siren — a siren whose song pulls sailors toward the rocks
- **drew lure**: Actions/Drag the Verse: *Wisdom Saving Throw:* DC 15, one creature within 60 feet that can see or hear the siren's song. *Failure:* The target has the Charmed condition until the end of its next turn. While Charmed this way, if the target is more than 5 feet from the siren, the target moves on its turn toward the siren by the most direct route, trying to get within 5 feet of the siren. It doesn't avoid Opportunity Attacks; however, before moving into damaging terrain and whenever it takes damage from a source other than the siren, the target repeats the save, ending the effect on itself on a success. While Charmed this way, the target can't take Reactions.
  - audit: [high dead_reference] The trigger references "the siren's song," a state or effect that no entry defines or creates, leaving the GM unable to determine who qualifies. — Define the song as an ongoing state, or reword the target clause to reference the siren plainly. (about: "one cre
  - audit: [medium open_ended] The entry is written as a save without any action cost, trigger, or usage limit, so the GM cannot tell when it is spent or how often. — Bind it to an explicit action or to the Multiattack/one-per-turn structure, or state it as a passive on perception. (about: 

#### 02 Mire Lantern — a marsh light that lures travellers off the path
- **drew lure**: Actions/Marshlight Lure (Recharge 5-6): *Wisdom Saving Throw:* DC 12, one creature within 60 feet that can see or hear the mire lantern's cold glow. *Failure:* The target has the Charmed condition until the end of its next turn. While Charmed this way, if the target is more than 5 feet from the mire lantern, the target moves on its turn toward the mire lantern by the most direct route, trying to get within 5 feet of the mire lantern. It doesn't avoid Opportunity Attacks; however, before moving into damaging terrain and whenever it takes damage from a source other than the mire lantern, the target repeats the save, ending the effect on itself on a success.
  - audit: nothing

#### 03 Ford Maiden — a river maiden who calls men into the water
- **drew lure**: Actions/River's Call: *Wisdom Saving Throw:* DC 13, one creature within 60 feet that can see or hear the Ford Maiden's song. *Failure:* The target has the Charmed condition until the end of the maiden's next turn. While Charmed this way, if the target is more than 5 feet from the maiden, the target moves on its turn toward the maiden by the most direct route, trying to get within 5 feet of the maiden. It doesn't avoid Opportunity Attacks; however, before moving into damaging terrain and whenever it takes damage from a source other than the maiden, the target repeats the save, ending the effect on itself on a success.
  - audit: [high other] The charm ends only on the maiden's next turn, so the repeat-save triggers ('before moving into damaging terrain', 'whenever it takes damage from a source other than the maiden') can essentially never fire within the charm's one-round lifetime, making the esca
  - audit: [high undelivered] The row's fiction is luring men into the water, but the effect merely pulls the target to within 5 feet on its own turn for one round and grants no water entry, no drowning, no restraint — the lure never delivers a threat. — Add a consequence that triggers whe

#### 04 Sanguine Bounty — a bounty hunter who always finds whoever he has wounded
- **drew faultless-tracker**: Traits/Faultless Tracker: When the bounty damages another creature, it can choose that creature as its quarry, replacing any earlier one. The bounty knows the direction and distance to its quarry as long as the two of them are on the same plane of existence.
  - audit: nothing

#### 05 Bloodhound — a hound that never loses a blood trail
- **drew faultless-tracker**: Traits/Mark Quarry: When the bloodhound damages another creature, it can choose that creature as its quarry, replacing any earlier one. The bloodhound knows the direction and distance to its quarry as long as the two of them are on the same plane of existence.
  - audit: [medium open_ended] The hound tracks its quarry across planes in the premise but the tracking is disabled the moment the quarry leaves the plane, so it is a tracker that loses the trail the instant the trail crosses a planar boundary — and nothing distinguishes this from the DM a

#### 06 Shroudbound Runner — a revenant that cannot be slowed while it runs down wounded prey
- **drew relentless-pursuit**: Traits/Relentless Pursuit: While the runner is moving toward a Bloodied creature, the runner's Speed can't be reduced and Difficult Terrain doesn't cost it extra movement.
  - audit: nothing

#### 07 Hollow March Warden — a juggernaut that ignores rough ground when it charges the weakest foe
- drew none of the five. Its rows: Actions/Iron Ram, Actions/Crushing Wake (Recharge 5-6), Actions/Unbroken Shove [freehand], Bonus Actions/Trample
  - [reskin] closest refused: action — "slow-bolt" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat s
  - [reskin] seat authored the row: action — the call refused every template for no_fit ("the creature's own movement ignores difficult terrain and passes throu") and wrote an action instead: "Unbroken Stride" -> Actions. *Dexterity S
  - [reskin] closest refused: trait — "relentless-pursuit" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; th

#### 08 Ironburst Golem — a golem that charges up for a turn and then bursts with force
- drew none of the five. Its rows: Actions/Piston Fist, Actions/Force Detonation (Recharge 5-6), Bonus Actions/Trample, Traits/Furnace Charge [freehand]
  - [reskin] closest refused: action — "energy-aura" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat
  - [reskin] closest refused: trait — "death-burst" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat 
  - [reskin] seat authored the row: trait — the call refused every template for no_fit ("charges for a turn, then bursts in a save-for-half force area on its n") and wrote a trait instead: "Furnace Charge" -> Traits. When the ironburs

#### 09 Tempest Wraith — a storm spirit that gathers lightning before it lets go
- **drew wind-up**: Actions/Shattering Discharge (Recharge 5-6): The wraith begins gathering destructive power, its storm-body crackling and swelling with held lightning. At the end of its next turn, the power erupts. *Dexterity Saving Throw:* DC 14, each creature in a 20-foot Emanation originating from the wraith. *Failure:* 31 (9d6) Lightning damage. *Success:* Half damage.
  - audit: nothing

#### 10 Boiler Furnace — a furnace construct that builds pressure and vents it
- drew none of the five. Its rows: Traits/Pressure Buildup [freehand], Traits/Fire Absorption, Traits/Immutable Form, Traits/Magic Resistance, Actions/Iron Fist
  - [reskin] signature template: spew -> Actions/"Steam Vent (Recharge 5-6)" ("a searing jet of steam that conceals targets in a scalding cloud; Constitution s [shape fit, no verb match]")
  - [reskin] closest refused: trait — "energy-aura" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat 
  - [reskin] seat authored the row: trait — the call refused every template for no_fit ("builds pressure that vents as a burst of steam when struck or at thres") and wrote a trait instead: "Pressure Buildup" -> Traits. While the furna

#### 11 Oathsworn Bulwark — a bodyguard who takes blows meant for the one beside him
- drew none of the five. Its rows: Traits/Oath-Ward's Aegis [freehand], Actions/Longsword, Reactions/Riposte [riposte], Reactions/Shield the Beside [freehand]
  - [reskin] closest refused: action — "snap-shot" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat s
  - [reskin] seat authored the row: action — the call refused every template for no_fit ("redirects an incoming attack roll to target the creature instead of it") and wrote a reaction instead: "Shield the Beside" -> Reactions. *Trigge
  - [reskin] closest refused: trait — "guarded-stance" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the se

#### 12 Tomb-Ward Sentry — a shield construct that steps in front of its master
- drew none of the five. Its rows: Traits/Iron-Skinned Ward [freehand], Traits/Regeneration, Actions/Slab Slam, Actions/Warding Bond (2/Day), Reactions/Warding Interposition [freehand]
  - [reskin] closest refused: action — "interpose" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat s
  - [reskin] seat authored the row: action — the call refused every template for no_fit ("imposes Disadvantage on the attack roll against the charge and deals F") and wrote a reaction instead: "Warding Interposition" -> Reactions. *Tr
  - [reskin] closest refused: trait — "absorption" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat s

## For the plan

1. **The lure's duration:** the new repeat saves suit a long charm; the template's default is one
   turn.
2. **"Immune to this creature's lure":** the last two serious complaints on the fixed rows.
3. **Invent-first still beats the catalog** on wind-up and interpose: the next round (the sort
   naming a template) is the fix.

## Commits

The re-key extension and its tests; the five template fixes and their tests; the 71 tapes; the
evidence; the held patch removed. Nothing pushed.
