# Measure: how sound are the rows each writer produces?

Fable, 30 November 2026. Evidence for
`plans/DIRECTION-typed-asks-pick-from-the-catalog-2026-11-30.md`.
Script: `scripts/measure-row-soundness.mjs`. It reads only committed files: the two recordings
and the two blocks files of 29 November (79 sheets with saved rows, 503 rows).

## What it measures, and how far to trust it

Every row on both forties, grouped by who wrote it (the row's own markers on the saved sheet),
against the defects the end-of-sheet audit raised on that row. The audit is a model's judgement
and is sometimes wrong: it faulted Pack Tactics for saying "the wolf" on a Dire Wolf, and a row
for using "Bloodied" without defining it. It flags **print's own rows 2% of the time**, which is
what makes the gaps between writers meaningful even though the percentages are soft.

## The headline numbers

| Who wrote the row | Rows | Flagged | Serious |
|---|---|---|---|
| Print's own rows | 139 | 2% | 0% |
| The body's built-in rows | 139 | 6% | 2% |
| Catalog rows (a template, drawn from the library) | 51 | 65% | 25% |
| Written freehand by the one-row writer | 84 | 68% | 26% |
| Written by the catch-up call | 7 | 7 of 7 | 3 of 7 |

The one-row writer, by the form it wrote: attack 23 rows, 35% flagged, 9% serious; saving throw
action 31 rows, 74%, 32%; trait 26 rows, 88%, 35%. Thirteen of the 26 traits are flagged as
something the table cannot track.

**The template funnel.** 150 signature ideas. 29 landed on a template. 98 times the nearest
template was declined with a reason, 96 of them "nothing fits"; 16 more times the nearest was
judged to turn the request around. After a decline a call wrote a row freehand 61 times and
wrote nothing 63 times. What the model wanted when it declined is almost always an invented
two-part ability ("knocks the target prone with a save and spoils its next attack roll").

**Repeats.** 52 catalog rows: 11 answer something the GM typed, 41 were added by the engine
without being asked. Twelve templates appear on two or more sheets; of their 31 rows, 23 were
not asked for. Pack Tactics is on five sheets and was asked for on none.

**Open asks.** 35 on the ledger across both forties (26 GM forty, 9 canary), listed in part 2
below. By Fable's read, not yet verified against the catalog: about 10 are not abilities, about
5 are on the sheet and miscounted, about 20 are real.

## The script's full output

```

===== 1. ROWS BY WHO WROTE THEM, AND BY FORM
chassis / other                                  rows 139 | audit defect  9 (6%) | high  3 (2%) | lint FAIL 1 | other:4 open_ended:2 dead_reference:2 wording:1 undelivered:1
chassis / other · attack                         rows  34 | audit defect  2 (6%) | high  1 (3%) | lint FAIL 1 | undelivered:1 open_ended:1
chassis / other · other action                   rows  29 | audit defect  1 (3%) | high  0 (0%) | lint FAIL 0 | dead_reference:1
chassis / other · reaction                       rows   5 | audit defect  0 (0%) | high  0 (0%) | lint FAIL 0 | 
chassis / other · save                           rows  14 | audit defect  1 (7%) | high  0 (0%) | lint FAIL 0 | other:1
chassis / other · trait                          rows  57 | audit defect  5 (9%) | high  2 (4%) | lint FAIL 0 | other:3 wording:1 open_ended:1 dead_reference:1
print                                            rows 139 | audit defect  3 (2%) | high  0 (0%) | lint FAIL 2 | dead_reference:1 other:1 untrackable:1
print · attack                                   rows  58 | audit defect  0 (0%) | high  0 (0%) | lint FAIL 1 | 
print · other action                             rows  26 | audit defect  0 (0%) | high  0 (0%) | lint FAIL 0 | 
print · reaction                                 rows  10 | audit defect  1 (10%) | high  0 (0%) | lint FAIL 0 | untrackable:1
print · save                                     rows  14 | audit defect  0 (0%) | high  0 (0%) | lint FAIL 0 | 
print · trait                                    rows  31 | audit defect  2 (6%) | high  0 (0%) | lint FAIL 1 | dead_reference:1 other:1
stock row from the library                       rows  51 | audit defect 33 (65%) | high 13 (25%) | lint FAIL 0 | open_ended:9 untrackable:9 undelivered:8 other:7 dead_reference:5 wording:1 weak:1
stock row from the library · other action        rows   2 | audit defect  1 (50%) | high  1 (50%) | lint FAIL 0 | undelivered:1 other:1
stock row from the library · reaction            rows   1 | audit defect  1 (100%) | high  1 (100%) | lint FAIL 0 | dead_reference:1
stock row from the library · save                rows  27 | audit defect 19 (70%) | high  6 (22%) | lint FAIL 0 | open_ended:7 other:5 untrackable:5 dead_reference:3 wording:1 undelivered:1 weak:1
stock row from the library · trait               rows  21 | audit defect 12 (57%) | high  5 (24%) | lint FAIL 0 | undelivered:6 untrackable:4 open_ended:2 dead_reference:1 other:1
template row                                     rows   9 | audit defect  1 (11%) | high  1 (11%) | lint FAIL 0 | wording:1
template row · other action                      rows   1 | audit defect  0 (0%) | high  0 (0%) | lint FAIL 0 | 
template row · reaction                          rows   5 | audit defect  1 (20%) | high  1 (20%) | lint FAIL 0 | wording:1
template row · trait                             rows   3 | audit defect  0 (0%) | high  0 (0%) | lint FAIL 0 | 
written by the catch-up call                     rows   7 | audit defect  7 (100%) | high  3 (43%) | lint FAIL 0 | untrackable:3 other:2 open_ended:2 undelivered:1 dead_reference:1
written by the catch-up call · trait             rows   7 | audit defect  7 (100%) | high  3 (43%) | lint FAIL 0 | untrackable:3 other:2 open_ended:2 undelivered:1 dead_reference:1
written by the one-row writer                    rows  84 | audit defect 57 (68%) | high 22 (26%) | lint FAIL 5 | weak:20 undelivered:17 untrackable:15 other:11 open_ended:7 misnamed:5 wording:5 dead_reference:4
written by the one-row writer · attack           rows  23 | audit defect  8 (35%) | high  2 (9%) | lint FAIL 1 | weak:3 other:2 open_ended:2 wording:1 misnamed:1 dead_reference:1 undelivered:1
written by the one-row writer · reaction         rows   4 | audit defect  3 (75%) | high  1 (25%) | lint FAIL 0 | misnamed:1 undelivered:1 weak:1
written by the one-row writer · save             rows  31 | audit defect 23 (74%) | high 10 (32%) | lint FAIL 4 | weak:12 undelivered:11 other:4 open_ended:2 wording:2 untrackable:2 dead_reference:1 misnamed:1
written by the one-row writer · trait            rows  26 | audit defect 23 (88%) | high  9 (35%) | lint FAIL 0 | untrackable:13 other:5 undelivered:4 weak:4 open_ended:3 dead_reference:2 misnamed:2 wording:2

one-row writer rows with a defect:
  gm40 02 Reactions/Gate Bar [reaction] medium misnamed: The trigger fires on any movement in reach, including a creature moving toward Dunmore or leaving the space behind him, which does not match the ficti
  gm40 04 Actions/Net [attack] low other: The net imposes Restrained on the target but grants no attack-roll penalty or other effect to the attacker and does not say the net is spent or the at
  gm40 05 Traits/Bloodied Certainty [trait] medium other: The trigger leaves ambiguous whether the butcher is the one reducing the creature to 0 HP or any creature anywhere within his reach; the condition is 
  gm40 06 Traits/Guttering Mote [trait] medium untrackable: The trait's stated trigger (guttering on Radiant damage) never interacts with the Invisible condition the trait itself grants from Dim Light or Darkne
  gm40 06 Actions/Pilfer [save] high undelivered: Pilfer is named for stealing and the GM asked for 'steals one thing and runs', but the row only imposes Frightened on a hit and steals nothing — no ob
  gm40 07 Actions/Deadfall Snare [save] low undelivered: On a successful save the snare does nothing but partial damage and applies no condition, so the target has no snare state at all and the row's fiction
  gm40 09 Traits/Storm-Drinking Mantle [trait] medium dead_reference: The trait's payoff is keyed to a specific named attack, so the reward is lost or ambiguous any time the warchief attacks with the Light Hammer or make
  gm40 10 Traits/Halo's Brand [trait] medium dead_reference: Halo's Brand resolves against "the aura," but no aura large enough to satisfy "moves out of Zharael's reach" is defined for this purpose — the only au
  gm40 11 Actions/Shrieking Doubles [save] medium weak: The Recharge 5-6 slot resolves to a single condition existing only until the start of the same turn it lands, giving the signature action no teeth for
  gm40 12 Traits/Borrowed Shell [trait] high untrackable: The +2 AC trigger requires tracking whether the ogre moved on its previous turn, a condition spanning past rounds the table cannot reliably verify. — 
  gm40 16 Traits/Cage of the Dead [trait] high untrackable: The trait says the skeleton replaces the source of the Pseudopod, but the cube can create multiple skeletons over time with no cap and nothing in the 
  gm40 16 Actions/Drowned Dead [save] high undelivered: The row written for 'they fight for it' delivers only a one-round Frightened, which neither makes a skeleton attack nor imposes anything the cube's En
  gm40 18 Reactions/Deflecting Guard [reaction] high undelivered: This was written to satisfy the 'should not kill them' ask, but it resolves entirely before the attack roll, so it blocks nothing when it is actually 
  gm40 19 Actions/Speak Your Name [save] high undelivered: The lantern that 'shows the truth' is asked to power a fear gaze, so the signature action delivers dread rather than revealed truth and never touches 
  gm40 21 Traits/Snarling Commands [trait] medium misnamed: The name and fiction describe a warlord issuing orders, but nothing in the text is a command, and 'faster and wilder' describes no speed or attacking 
  gm40 22 Reactions/Scripted Echo [save] high dead_reference: The trigger presupposes a teleport that no entry on the sheet provides, so the reaction can never legally fire. — Either give the familiar a teleport 
  gm40 23 Traits/Read the Guard [trait] medium untrackable: The critical-hit trigger depends on positional states (below her, flanked) the statblock never defines an altitude or facing for, so a GM cannot check
  gm40 23 Actions/Rapier [attack] high wording: The pronoun 'its' is ambiguous and the referent reads as the target rather than Iress, garbling who gains the Advantage. — Replace 'its' with a clear 
  gm40 23 Actions/Kick [attack] low open_ended: Prone imposed by an attack with no size or save restriction has no written counterplay clause in the entry, and the GM is left without a documented ex
  gm40 24 Traits/Black Rime Wake [trait] medium untrackable: The difficult terrain is authored as a modifier on existing ground with a one-turn expiry and no defined area, so the GM cannot tell whether a second 
  gm40 25 Actions/Spear [attack] medium weak: Spear is the row written for the GM's ask, but its only distinct payload is a next-attack Disadvantage rider that has nothing to do with Grumm as a tr
  gm40 26 Traits/Barbs That Remember Blood [trait] medium weak: The trait's entire payload is a conditional Resistance bypass that only matters against a subset of targets and adds no damage, no additional effect, 
  gm40 27 Bonus Actions/Dead Man's Oath [save] medium weak: Frightened until the end of the target's next turn expires before the reeve's following turn can capitalize, and grants no other effect — the look fri
  gm40 32 Traits/Still Water Lies [trait] high untrackable: The end condition 'watched the surface without interruption for 1 minute' requires the GM to track continuous observation over dozens of rounds with n
  gm40 33 Actions/Marble Stillness [save] low other: A creature restrained while a mere 60 feet away and unmoving, with no reach or line of effect described, does not read as the same power as the statue
  gm40 33 Traits/Unobserved Motion [trait] medium untrackable: The trigger asks the GM to track which creatures are currently looking at the statue at every moment, a continuous table-wide gaze state nothing on th
  gm40 35 Actions/Knife [attack] medium open_ended: The Poisoned condition imposed by the Knife has no in-combat escape: it ends only at a Long Rest or via a specific spell, giving an affected PC no sav
  gm40 37 Traits/Leathery Wing-Flaps and Coiling Tail [trait] medium other: The first clause just re-states the Climb speed in unstructured prose while a later clause also grants Advantage on climbing checks, forcing the GM to
  gm40 37 Actions/Marked for Snatching [save] medium undelivered: The 'snatch' row never removes anything — it deals no damage of its own and only adds a Grappled rider to a Claw hit, so it does not deliver the hat-s
  base 01 Actions/Herd-Cutter [save] high weak: The recharge action's entire payload is Prone, a condition the target can shed by standing at a cost of half its movement, making the row strictly wor
  base 02 Actions/Muck-Lunge [save] medium undelivered: The pull and the Prone both cost the target nothing to ignore if the hound cannot follow up, and nothing in the row does the dragging-under the reques
  base 02 Traits/Living Mire [trait] high untrackable: The trait grants Invisible only relative to far creatures but never states a radius or area of effect, so the GM cannot tell where the creature is hid
  base 04 Actions/Knell of the Named Hour [save] medium other: The knell declares no origin point and no range type, so a GM reading the action alone cannot place it — the listed ability that can replace an attack
  base 05 Traits/Cage of Stolen Cries [trait] medium undelivered: The trigger harvests the deaths of creatures within 10 feet but the trait's fiction is a cage of stolen voices the elemental carries, so nothing in th
  base 06 Actions/Scree Snare [save] medium weak: As a replacement for one Multiattack attack it deals less damage than Rubble Lash and only knocks the target Prone, which the Grapple/Restrained rider
  base 06 Traits/Loose Scree [trait] high untrackable: Nothing on the sheet lets the GM track which rubble/gravel spaces the lurker has moved through, so the halving trigger is uncheckable after the fact. 
  base 07 Traits/Searing Stumps [trait] high other: This trait severs a head on any qualifying hit, while Multiple Heads severs a head only on 25+ damage in a turn and regrows heads two per death — two 
  base 08 Actions/Breach Shove [save] high wording: The entry refers to the creature by a shortened name, 'Siege-Golem', that is not this creature's name ('Lashed Siege-Golem'). — Use the full creature 
  base 12 Bonus Actions/Plague Herald's Command [save] medium weak: The command's only payload is Poisoned, which by itself imposes merely Disadvantage on attack rolls and ability checks — the herald's plague-themed or
  base 14 Actions/Splintering Slick [save] medium weak: Splintering Slick is a near-exact duplicate of the Icehaul Limb's damage band with the same Prone rider as two other rows, so it adds nothing the Mult
  base 17 Reactions/Sulfurous Reek [save] medium weak: The reaction only imposes a one-turn Poisoned condition with no damage, healing denial, or other teeth — and it duplicates what Bite already applies m
  base 18 Actions/Corona Through the Mark [save] high weak: The row is nothing but a save-for-damage cantrip in a block whose Multiattack already delivers roughly 93 damage a turn, so it is never worth the atta
  base 23 Reactions/Hold the Wall [save] medium untrackable: The trigger has no defined scope — 'tries to move through him' is not tied to a range, movement mode, or action the GM can observe at the table, so it
  base 24 Actions/Spitting Maw [attack] high misnamed: A maw that SPITS should be a ranged attack; written as a 5 ft. melee attack the name and text describe two different abilities. — Make Spitting Maw a 
  base 24 Reactions/Thrashing Prey [reaction] low weak: The reaction rewards the prey for attacking while grappled by simply carving it — but it grants no benefit tied to the pin and cannot miss less than a
  base 25 Reactions/Oathkeeper's Backhand [save] medium untrackable: The trigger requires cross-checking two separate distance conditions against a ward that the block never defines, so the GM cannot resolve it in the t
  base 28 Traits/Umbral Slide [trait] high wording: The clause reads as a property of darkness itself rather than of a creature occupying it, so a GM cannot tell whose space is being entered or what 'Di
  base 29 Traits/Ragged Peal [trait] low untrackable: The trait rewrites Bell's damage type but the Bell row itself still reads a single fixed Bludgeoning type with no cross-reference, and the replacement
  base 30 Actions/Reliquary Spray [save] medium undelivered: The row was written for 'digests reliquaries' but its rules dissolve creatures with acid, never digesting, consuming, or interacting with a reliquary 
  base 31 Traits/Storm-Charged Hide [trait] high undelivered: The whelp is immune to Thunder, so the trigger can never fire from its own Thunder Roll nor from any Thunder source; only Lightning — which nothing in
  base 32 Actions/Earthshaker Slam [save] high wording: The save entry substitutes a nonstandard 'Constitution Saving Throw' label for the 2024 format 'Constitution Saving Throw:' or the published 'DC 18 Co
  base 33 Traits/Scales Remember the Blow [trait] high untrackable: The trigger requires the table to verify that the warden has used zero movement at the instant its turn begins, a state the block gives no way to trac
  base 35 Traits/Brine Flow [trait] medium untrackable: The trait requires the GM to remember the exact path of ground a moving creature has crossed and when each patch of it expires, state the block gives 
  base 39 Traits/Worn Iron [trait] medium open_ended: This is a blanket immunity to all forced movement with no limit, which can blank entire abilities (shoves, pulls, teleports-against-will) with no adju
  base 39 Actions/Handaxe [attack] low other: The throw-and-return fiction is never tied to a mechanic except via Shortsword's odd 'Hit or Miss' clause; Handaxe's Advantage rider references the sa
  base 39 Actions/Shortsword [attack] medium dead_reference: The pronoun 'its' has no antecedent in Shortsword and the handaxe-return is attached to a melee attack with no established state that the handaxe was 
  base 40 Actions/Sanctified Hurl [save] medium other: The hurl is resolved as a 60-foot ranged effect against a single target with no line of sight, cover, or thrown-object fiction, so a melee war-hammer 

===== 2. CATALOG ROWS, THE TEMPLATE FUNNEL, AND THE OPEN ASKS
body's built-in                    rows 139 | flagged   6% | serious   2% | flagged for a rules reason   6%
print                              rows 139 | flagged   2% | serious   0% | flagged for a rules reason   2%
template with a print source       rows   8 | flagged  13% | serious  13% | flagged for a rules reason  13%
template invented for the engine   rows   1 | flagged   0% | serious   0% | flagged for a rules reason   0%
stock library row                  rows  51 | flagged  65% | serious  25% | flagged for a rules reason  57%
written free by a call             rows  91 | flagged  70% | serious  27% | flagged for a rules reason  46%

seat ideas 150 | fit declined a template 114 | then the writer wrote a row 61 | wrote nothing 63

open asks: 35
  gm19 [never-written] -         "Fights with a ring of keys"
  gm19 [never-written] relic     "If the lantern goes out he gets weaker"
  gm19 [never-written] relic     "The players need to get past him"
  gm20 [never-written] disguise  "Can't leave the river"
  gm20 [never-written] charm     "Charm"
  gm20 [never-written] snare     "drowning"
  gm20 [never-written] teleport  "turns to mist when hurt"
  gm21 [never-written] fear      "I want him to feel scary when he's low on health"
  gm22 [never-written] burst     "casts random spells when it attacks"
  gm22 [never-written] teleport  "Teleports short distances"
  gm22 [never-written] fear      "Hates being looked at"
  gm23 [never-written] climb     "swings on ropes"
  gm23 [never-written] -         "Has a crew"
  gm24 [never-written] zone      "leaves difficult terrain"
  gm24 [never-written] -         "slows on hit"
  gm26 [never-written] shove     "pulls 10 ft"
  gm26 [never-written] grapple   "restrained while grappled"
  gm26 [never-written] drain     "2d6 poison at start of turn"
  gm27 [never-written] -         "reaction to parry"
  gm28 [never-written] -         "casts hold person and mirror image"
  gm30 [removed] charge    "mounted"
  gm31 [never-written] disguise  "invisible hunter with a shoulder cannon"
  gm31 [never-written] harvest   "collects trophies"
  gm32 [never-written] zone      "its a lake"
  gm38 [never-written] resist    "not a lich"
  gm38 [never-written] escalate  "three phases"
  ba10 [never-written] charm     "sings in one voice"
  ba12 [claimed] curse     "a plague-bearing archon of flies"
  ba14 [never-written] -         "a glacier's heart given legs"
  ba16 [never-written] command   "rules a city of forges"
  ba24 [never-written] retaliate "a shell that sheds acid"
  ba24 [never-written] grapple   "It fights by pinning prey with two arms"
  ba27 [never-written] -         "no magic at all"
  ba31 [never-written] breath    "a young storm drake whose breath is a rolling wall of thunder"
  ba32 [never-written] -         "understands no Common"

===== 3. REPEATED CATALOG ROWS: TYPED OR FILLER
sheets 79; catalog rows 52: answer something the GM typed 11, filler nobody asked for 41
templates that appear on 2+ sheets: 12; their rows: typed 8, filler 23
  pack-tactics       on 5 sheets (typed 0, filler 5) | names: Pack Tactics
  lure               on 4 sheets (typed 2, filler 2) | names: Beloved's Face / Drowned Hymn / Forge-Bell Decree / Drowning Lure
  swallow            on 3 sheets (typed 1, filler 2) | names: Swallow
  wind-up            on 3 sheets (typed 1, filler 2) | names: Gathering Ruin / Fifty-Year Purging / Shattered Crucible Burst
  snare              on 2 sheets (typed 0, filler 2) | names: Web Snare / Snare Line
  faultless-tracker  on 2 sheets (typed 0, filler 2) | names: Marked Quarry / Death-Bell Toll
  herd               on 2 sheets (typed 1, filler 1) | names: Driving Bellow / Quiver Command
  bloodied-fury      on 2 sheets (typed 0, filler 2) | names: Bloodied Fury
  condition-payoff   on 2 sheets (typed 0, filler 2) | names: Merciless Strike
  terror-pulse       on 2 sheets (typed 1, filler 1) | names: Weeping Visage / Frightening Roar
  fear-aura          on 2 sheets (typed 0, filler 2) | names: Fear Aura
  curse-debt         on 2 sheets (typed 2, filler 0) | names: Abyssal Ash Brand / Fen Curse
```
