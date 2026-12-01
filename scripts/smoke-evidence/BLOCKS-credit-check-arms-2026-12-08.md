# BLOCKS — the credit check on the fourteen sheets, after (2026-12-08)

Every "after" roll on which the credit check reopened a request: the block as shipped, then the trace lines for the sort, the check, the catch-up call and the end-of-sheet judge. Arms log: `ARMS-credit-check-2026-12-08.txt`. Read in `HANDOFF-a-credit-is-checked-2026-12-08.md`.

---

## gm40/18 r1 · Scarred Rook — CR 1

**Input:** `a bandit captain but for level 1 players, should not kill them`

```
Scarred Rook
Medium humanoid, neutral
Armor Class

15 (breastplate)

Hit Points: 

27 (5d8 + 5)

Speed: 

30 ft.

STR	DEX	CON	INT	WIS	CHA


14 (+2)

	

12 (+1)

	

12 (+1)

	

10 (+0)

	

11 (+0)

	

10 (+0)

Skills: 

Athletics +4, Perception +2

Saving Throws: 

CON +3

Senses: 

passive Perception 12

Languages: 

Common

Challenge

1 (200 XP)

Proficiency Bonus:

+2

Shield Brother's Deflection (Reaction).When a creature the rook can see makes a melee attack roll against the rook while another of the rook's allies is within 5 feet of the rook, the rook braces his weathered shield and deflects the blow into his ally's guard, imposing disadvantage on the attack roll.
Riposte (Reaction).When a creature within 5 feet of the rook misses it with a melee attack roll, the rook makes one Longsword attack against that creature.

Actions
Longsword: Melee Weapon Attack: +3 to hit, reach 5 ft., one target. Hit: 10 (2d8 + 1) slashing damage.
Driving Bellow: Each creature of the rook's choice in a 30-foot radius originating from the rook must make a DC 12 Dexterity saving throw, taking 3 (1d6) piercing damage on a failed save. On a failed save, the target immediately moves up to half its Speed in a direction of the rook's choice, using the safest available route.
```

- sort: "for level 1 players" — not something a row can do (advice about encounter difficulty)
- credit check: 1 request(s) — 0 yes, 0 part, 1 no
- credit check reopened: "should not kill them" — "Driving Bellow", "Shield Brother's Deflection" no longer answers it (the row stays); the call says the sheet does not do it: nothing prevents the 10 (2d8 + 1) Rusted Blade from dropping and killing level 1 characters; there is no nonlethal option, damage cap, or downed-not-dead safeguard.
- repair: 1 clause(s) with no row — "should not kill them"; one targeted call with the sheet as context
- repair answer: attacks 0, saves 0, traits 0, reactions 0, answered [], unplaced ["description:should not kill them"]
- repair: the answer held no rows — the clauses stay unplaced
- audit defect: Actions/"Driving Bellow" [catalog] medium open_ended — The forced movement is applied on a failed save with no duration, no repeat save, and no interior-escape clause, so a target that cannot use the 'safest available route' has no rules-legal response and the GM must improvise ending the state. — Give the movement an explicit end (for example a fixed distance in feet, not a Speed fraction the target ma
- audit defect: Reactions/"Shield Brother's Deflection" [model-written] high dead_reference — The trigger requires an ally that the rook's statblock never provides or creates, so the reaction cannot be adjudicated for a solo rook and no rule defines which ally the blow is deflected into. — Make the trigger self-contained: either reference the rook's own shield without requiring an ally, or state that the ally must be o
- audit defect: Reactions/"Shield Brother's Deflection" [model-written] high untrackable — The reaction's trigger and response split the attack between the rook and an unnamed ally, forcing the GM to decide mid-resolution whether the ally is hit or whether only the attack roll is penalized, which is not resolvable in the time a reaction allows. — Remove the ally from the resolution entirely: the rook braces and imposes
- [judge] 1 request(s): 0 yes, 0 part, 1 no
- [judge] "should not kill them" — no — missing: no nonlethal safeguard; it can still kill level-1 PCs [engine: open]

---

## gm40/21 r1 · Gorrak Splitjaw — CR 8

**Input:** `name: Gorrak Splitjaw | Gnoll warlord for my level 6 party's boss fight. Has a pet hyena that fights next to him. Uses a flail and a longbow. Gets a free bite when he drops someone. I want him to feel scary when he's low on health, like he fights harder.`

```
Gorrak Splitjaw

Medium Humanoid, Neutral

AC 20
Initiative +2 (12)

HP 120 (16d8 + 48)

Speed 30 ft.

MOD
SAVE
STR
20
+5
+8
INT
10
+0
+0
MOD
SAVE
DEX
15
+2
+2
WIS
12
+1
+1
MOD
SAVE
CON
16
+3
+6
CHA
15
+2
+2

Skills Athletics +8, Perception +4

Senses Passive Perception 14

Languages Common, Abyssal

CR 8 (XP 3,900; PB +3)

Traits

Wounded Fury. While Bloodied, Gorrak has Advantage on attack rolls and its attacks deal an extra 14 (4d6) damage.

Snarling Command. While Bloodied, Gorrak's attacks deal an extra 14 (4d6) damage.

Actions

Multiattack. Gorrak makes two attacks, using Flail or Longbow or Free Bite in any combination. It can replace one attack with a use of Shield Bash.

Flail. Melee Attack Roll: +8, reach 5 ft. 27 (5d8 + 5) Bludgeoning damage, and the target has Disadvantage on its next attack roll before the start of Gorrak's next turn.

Longbow. Ranged Attack Roll: +5, range 150/600 ft. 20 (4d8 + 2) Piercing damage, and the target's Speed is reduced by 10 feet until the start of Gorrak's next turn.

Free Bite. Melee Attack Roll: +8, reach 5 ft. 23 (4d8 + 5) Piercing damage.

Gathering Ruin (Recharge 5-6). Gorrak begins gathering destructive power, its whole frame tensing. At the end of its next turn, the power erupts. Dexterity Saving Throw: DC 16, each creature in a 20-foot Emanation originating from Gorrak. Failure: 32 (5d12) Piercing damage. Success: Half damage.

Shield Bash. Strength Saving Throw: DC 16, one creature within 5 feet that Gorrak can see. Failure: 27 (6d8) Bludgeoning damage. If the target is a Medium or smaller creature, it has the Prone condition. Success: Half damage only.

Reactions

Riposte. Trigger: A creature within 5 feet of Gorrak misses it with a melee attack roll. Response: Gorrak makes one Flail attack against that creature.

Parry. Trigger: Gorrak is hit by a melee attack roll while holding a weapon. Response: Gorrak adds 3 to its AC against that attack, possibly causing it to miss.

✏️
Edit
📁
Move to folder
⚔️
Use in Encounter
👤
Create NPC
🔄
Regenerate
📤
Export
🗑️
Delete
```

- sort: "I want him to feel scary when he's low on health" — needs a row (low-health scare not yet represented)
- sort: "like he fights harder" — needs a row (fighting harder when hurt not yet represented)
- credit check: 4 request(s) — 2 yes, 1 part, 1 no
- credit check reopened: "Has a pet hyena that fights next to him" — "Snarling Command", "Gathering Ruin" no longer answers it (the row stays); the call says the sheet does not do it: No pet hyena ally or companion appears in the statblock
- sort: 3 requests need a row and the catch-up call takes two — not reached: "Has a pet hyena that fights next to him"
- repair: 2 clause(s) with no row — "I want him to feel scary when he's low on health", "like he fights harder"; one targeted call with the sheet as context
- repair answer: attacks 0, saves 0, traits 1, reactions 0, answered [{"clause":"like he fights harder","row":"Snarling Command"}], unplaced []
- clause already answered: "like he fights harder" is carried by "Snarling Command" in different words — the call read the sheet and declined to answer it twice
- repaired sheet: 3 attack row(s), 0 save, 1 trait(s), 0 reaction(s); 0 clause(s) unplaced
- audit defect: Traits/"Snarling Command" [model-written] high undelivered — Snarling Command is named for commanding the pet hyena but its text simply repeats Wounded Fury's extra-damage clause, delivering nothing about the hyena or command. — Rewrite to deliver the pet-hyena command effect the name and GM ask promise, tied to the hyena's action. (about: "While Bloodied, Gorrak's attacks deal an extra 14 (4d6) damage.
- audit defect: Traits/"Snarling Command" [model-written] high other — This clause is identical to Wounded Fury's extra-damage benefit, a redundant duplicate rule. — Trim the duplicated damage clause so the two traits do not grant the same benefit twice. (about: "While Bloodied, Gorrak's attacks deal an extra 14 (4d6) damage.")
- audit defect: Actions/"Free Bite" [model-written] high undelivered — Free Bite is named for a triggered free attack on dropping a foe but states no trigger, timing, or action cost, so nothing makes it free or conditional. — Add the trigger and timing that make the bite free (e.g., when Gorrak reduces a creature to 0 HP), or reclassify it as a normal action attack. (about: "***Free Bite.*** *Melee Attack Roll:* +8, re
- audit defect: Actions/"Gathering Ruin" [model-written] medium open_ended — The action cost is never stated (whether beginning the gathering consumes Gorrak's action or something else), and the pending eruption across a turn boundary is state a GM must track with no marker. — State that Gathering Ruin uses Gorrak's action to begin, with the eruption resolving at the end of its next turn. (about: "Gorrak begins gatheri
- audit defect: Actions/"Gathering Ruin" [model-written] medium misnamed — Gathering Ruin's name and tensing-frame fiction promise a destructive burst but the payload is plain Piercing damage, an energy/damage-type mismatch with the gathered-ruin imagery. — Change the damage type to one the gathering-ruin fiction expresses (e.g., Force) or rename to a piercing-flavored entry. (about: "32 (5d12) Piercing damage")
- audit defect: Actions/"Longbow" [model-written] low weak — Longbow's dead payload reduces the target's Speed by 10 feet for a single round, a nuisance with no bite that rarely changes a foe's turn. — Give the speed reduction real teeth (a longer duration or a condition) or drop the rider in favor of a plain damage attack. (about: "the target's Speed is reduced by 10 feet until the start of Gorrak's next turn")
- [judge] 4 request(s): 2 yes, 0 part, 2 no
- [judge] "Has a pet hyena that fights next to him" — no — missing: a pet hyena that fights next to him [engine: open]
- [judge] "Uses a flail and a longbow" — yes (Multiattack) [engine: answered (Flail)]
- [judge] "Gets a free bite when he drops someone" — no — missing: a free bite triggered by dropping someone [engine: mismatch (Free Bite)]
- [judge] "I want him to feel scary when he's low on health" — yes (Wounded Fury) [engine: answered (Wounded Fury)]

---

## gm40/23 r1 · Captain Iress Vane — CR 9

**Input:** `name: Captain Iress Vane | Airship captain, half-elf, ex-navy. Rapier and pistol. She's a duelist who uses the terrain, swings on ropes, kicks barrels, that kind of thing. Has a crew but I'll stat them separately. AC 17, around 110 HP, should get 3 attacks.`

```
Captain Iress Vane
Medium humanoid, neutral
Armor Class

17 (splint)

Hit Points: 

110 (15d8 + 45)

Speed: 

30 ft., swim 30 ft., climb 30 ft.

STR	DEX	CON	INT	WIS	CHA


16 (+3)

	

14 (+2)

	

16 (+3)

	

15 (+2)

	

20 (+5)

	

18 (+4)

Skills: 

Athletics +7, Persuasion +8

Saving Throws: 

CON +7, CHA +8

Senses: 

passive Perception 15

Languages: 

Common, Elvish

Challenge

9 (5,000 XP)

Proficiency Bonus:

+4

Rope Swing.When Iress is within 5 feet of a rope, chain, or similar hanging line, Iress can move along the line up to its speed without provoking opportunity attacks, and if it ends this movement in the air above a creature, its next attack against that creature is made with advantage.
Reads the Guard.When Iress hits a creature that is prone, stands below her, or is flanked by one of her allies, once per turn, the hit is a critical hit, and Iress can move up to her speed as part of the attack without provoking opportunity attacks.
Aura of Authority.While in a 10-foot radius originating from Iress, Iress and its allies have advantage on attack rolls and saving throws, provided Iress is not incapacitated.

Actions
Multiattack: Iress makes three attacks, using Rapier or Kick.
Rapier: Melee Weapon Attack: +7 to hit, reach 5 ft., one target. Hit: 21 (4d8 + 3) piercing damage, and Iress has advantage on its next attack roll against the target before the end of its next turn.
Kick: Melee Weapon Attack: +7 to hit, reach 5 ft., one target. Hit: 16 (3d8 + 3) bludgeoning damage, and the target must succeed on a DC 17 Strength saving throw or be knocked prone.
```

- sort: "swings on ropes" — needs a row (rope-swinging mobility not covered by any ability)
- sort: "Has a crew" — not something a row can do (crew details are story, stat separately)
- credit check: 3 request(s) — 0 yes, 2 part, 1 no
- credit check reopened: "kicks barrels" — "Kick" no longer answers it (the row stays); the call says the sheet does not do it: kicking barrels or any object interaction
- repair: 2 clause(s) with no row — "swings on ropes", "kicks barrels"; one targeted call with the sheet as context
- repair answer: attacks 0, saves 0, traits 1, reactions 0, answered [{"clause":"kicks barrels","row":"Kick"}], unplaced []
- clause already answered: "kicks barrels" is carried by "Kick" in different words — the call read the sheet and declined to answer it twice
- repaired sheet: 2 attack row(s), 0 save, 1 trait(s), 0 reaction(s); 0 clause(s) unplaced
- audit defect: Traits/"Reads the Guard" [model-written] medium untrackable — The trait grants a Critical Hit and a free move, but the 'once per turn' limiter is placed so it modifies only the crit clause while the movement is unlimited, and the crit-on-hit rider means the ability is a guaranteed auto-crit keyed to states (Prone, flanked) whose flanking definition and 'stands below her' height check are not usable at a
- audit defect: Traits/"Rope Swing" [model-written] medium untrackable — The trait requires the GM to have placed a rope in the encounter but nothing on the sheet creates or defines one, and 'ends this movement in the air' with no anchor mechanic means the GM must adjudicate whether Vane is standing on a line or falling. — Either make the rope an explicit terrain assumption or fold the swing into an action that creates
- audit defect: Actions/"Kick" [model-written] low other — Kick knocks the target Prone, but Prone carries its own exit (standing), so this is fine only if nothing else pins it; however 'Reads the Guard' auto-crits against Prone targets, making Kick the enabler that turns every third attack into a crit with no save and no counterplay beyond standing on the target's own turn. — Gate the crit on the same trigger that the
- [judge] 3 request(s): 1 yes, 1 part, 1 no
- [judge] "Rapier and pistol" — part (Rapier) — missing: pistol [engine: answered (Rapier)]
- [judge] "swings on ropes" — yes (Rope Swing) [engine: answered (Rope Swing)]
- [judge] "kicks barrels" — no — missing: kicking barrels [engine: open]

---

## gm40/28 r1 · Madame Zolga — CR 8

**Input:** `name: Madame Zolga | fortune teller. legendary actions: 3. can reroll one attack against her per round. casts hold person and mirror image. immune to charm | role: caster`

```
Madame Zolga
Medium humanoid, neutral
Armor Class

15

Hit Points: 

135 (30d8)

Speed: 

30 ft.

STR	DEX	CON	INT	WIS	CHA


9 (-1)

	

14 (+2)

	

11 (+0)

	

18 (+4)

	

12 (+1)

	

11 (+0)

Skills: 

Arcana +7, Perception +4

Saving Throws: 

INT +7, WIS +4

Condition Immunities: 

charmed

Senses: 

passive Perception 14

Languages: 

Common and any three languages

Challenge

8 (3,900 XP)

Proficiency Bonus:

+3

Loaded Deck.When an attack roll is made against Madame Zolga, Madame Zolga can force one attack roll made against her per round to be rerolled, and she chooses which of the two rolls determines the outcome.
Misty Step (3/Day) (Bonus Action).Madame Zolga casts Misty Step, using the same spellcasting ability as Spellcasting.
Protective Magic (3/Day) (Reaction).When Madame Zolga is hit by an attack roll, Madame Zolga casts Shield in response, gaining a +5 bonus to AC until the start of its next turn, including against the triggering attack.

Actions
Multiattack: Madame Zolga makes three Arcane Burst attacks. It can replace one attack with a use of Face-Down Card.
Arcane Burst: Melee or Ranged Spell Attack: +7 to hit, reach 5 ft. or range 120 ft., one target. Hit: 17 (3d8 + 4) force damage.
Spellcasting: Madame Zolga casts one of the following spells, using Intelligence as the spellcasting ability (spell save DC 15): - At will: Detect Magic, Light, Mage Armor, Mage Hand, Prestidigitation
2/day each: Fireball, Invisibility
1/day each: Cone of Cold, Fly, Hold Person, Mirror Image
Face-Down Card: One creature within 60 feet must succeed on a DC 15 Wisdom saving throw or be charmed until the end of its next turn.
```

- sort: "legendary actions: 3" — not something a row can do (legendary action budget belongs in the stat block header, not an ability)
- sort: "casts hold person and mirror image" — already on the sheet as "Spellcasting" (the Spellcasting ability lists hold person and mirror image)
- credit check: 2 request(s) — 1 yes, 0 part, 1 no
- credit check reopened: "can reroll one attack against her per round" — "Face-Down Card" no longer answers it (the row stays); the call says the sheet does not do it: no reroll of attacks against her; Protective Magic instead gives +5 AC via Shield
- repair: 1 clause(s) with no row — "can reroll one attack against her per round"; one targeted call with the sheet as context
- repair answer: attacks 0, saves 0, traits 1, reactions 0, answered [], unplaced []
- repaired sheet: 1 attack row(s), 0 save, 1 trait(s), 0 reaction(s); 0 clause(s) unplaced
- audit defect: Traits/"Loaded Deck" [model-written] medium undelivered — Loaded Deck duplicates the reroll-attack mechanic the GM asked for via Face-Down Card, but Face-Down Card instead imposes Charmed, so the 'reroll one attack against her per round' ask is carried only by the trait and the action named for it delivers a different effect. — Align Face-Down Card with the reroll ask or rename it so its card fiction ma
- audit defect: Actions/"Face-Down Card" [model-written] low weak — Charmed here has a fixed one-turn duration with no repeat save, but the condition itself does nothing to stop the target from simply attacking Zolga again on its next turn, so the 'card' imposes a state with no meaningful mechanical teeth for its cost. — Give the Charmed state a concrete rider (e.g. cannot attack her) so the condition carries the ficti
- [judge] 2 request(s): 2 yes, 0 part, 0 no
- [judge] "can reroll one attack against her per round" — yes (Loaded Deck) [engine: mismatch (Loaded Deck)]
- [judge] "casts hold person and mirror image" — yes (Spellcasting) [engine: answered (Spellcasting)]

---

## base/04 r1 · Passing Bell Ringer — CR 3

**Input:** `a chapel bell-ringer's ghost that tolls for the dying`

```
Passing Bell Ringer

Medium Undead, Neutral

AC 11
Initiative +1 (11)

HP 45 (10d8)

Speed 5 ft., Fly 40 ft. (hover)

MOD
SAVE
STR
7
-2
-2
INT
10
+0
+0
MOD
SAVE
DEX
13
+1
+1
WIS
12
+1
+1
MOD
SAVE
CON
10
+0
+0
CHA
17
+3
+3

Skills Perception +3, Stealth +5

Resistances Acid, Bludgeoning, Cold, Fire, Lightning, Piercing, Slashing, Thunder

Immunities Necrotic, Poison; Charmed, Exhaustion, Frightened, Grappled, Paralyzed, Petrified, Poisoned, Prone, Restrained

Senses darkvision 60 ft.; Passive Perception 13

Languages Common plus one other language

CR 3 (XP 700; PB +2)

Traits

Death-Bell Toll. When the bell ringer damages another creature, it can choose that creature as its quarry, replacing any earlier one. The bell ringer knows the direction and distance to its quarry as long as the two of them are on the same plane of existence.

Ethereal Sight. The bell ringer can see 60 feet into the Ethereal Plane when it is on the Material Plane.

Incorporeal Movement. The bell ringer can move through other creatures and objects as if they were Difficult Terrain. It takes 5 (1d10) Force damage if it ends its turn inside an object.

Actions

Multiattack. The bell ringer makes two Withering Touch attacks. It can replace one attack with a use of Toll of Passage.

Withering Touch. Melee Attack Roll: +5, reach 5 ft. 19 (3d10 + 3) Necrotic damage.

Toll of Passage. Dexterity Saving Throw: DC 13, each creature in a 30-foot Emanation originating from the bell ringer. Failure: 10 (3d6) Bludgeoning damage, and the target has the Prone condition. Success: Half damage only.

Horrific Visage. Wisdom Saving Throw: DC 13, each creature in a 60-foot Cone that can see the bell ringer and isn't an Undead. Failure: 10 (2d6 + 3) Psychic damage, and the target has the Frightened condition until the start of the bell ringer's next turn. Success: The target is immune to this ghost's Horrific Visage for 24 hours.

Possession (Recharge 6). Charisma Saving Throw: DC 13, one Humanoid the bell ringer can see within 5 feet. Failure: The target is possessed by the bell ringer; the bell ringer disappears, and the target has the Incapacitated condition and loses control of its body. The bell ringer now controls the body, but the target retains awareness. The bell ringer can't be targeted by any attack, spell, or other effect, except ones that specifically target Undead. The bell ringer's game statistics are the same, except it uses the possessed target's Speed, as well as the target's Strength, Dexterity, and Constitution modifiers.
The possession lasts until the body drops to 0 Hit Points or the bell ringer leaves as a Bonus Action. When the possession ends, the bell ringer appears in an unoccupied space within 5 feet of the target, and the target is immune to this ghost's Possession for 24 hours. Success: The target is immune to this ghost's Possession for 24 hours.

Etherealness. The bell ringer casts the Etherealness spell, requiring no spell components and using Charisma as the spellcasting ability. The bell ringer is visible on the Material Plane while on the Border Ethereal and vice versa, but it can't affect or be affected by anything on the other plane.

✏️
Edit
📁
Move to folder
⚔️
Use in Encounter
👤
Create NPC
🔄
Regenerate
📤
Export
🗑️
Delete
```

- credit check: 1 request(s) — 0 yes, 0 part, 1 no
- credit check reopened: "tolls for the dying" — "Toll of Passage" no longer answers it (the row stays); the call says the sheet does not do it: Nothing marks or targets the dying; Toll of Passage just damages creatures around it and knock them prone, and its quarry tracking is unrelated to death or dying creatures.
- repair: 1 clause(s) with no row — "tolls for the dying"; one targeted call with the sheet as context
- authored trait refused: "Toll for the Dying" — a trait is not a save — the save form takes stat, target and effect as fields and the engine renders the sentence; the clause folds to description
- repair answer: attacks 0, saves 0, traits 0, reactions 0, answered [], unplaced ["description:tolls for the dying"]
- repair: the answer held no rows — the clauses stay unplaced
- audit defect: Actions/"Toll of Passage" [model-written] medium undelivered — The bell tolls to knock the living to the ground but a prone target has no threatened follow-through and, more importantly, the row imposes Prone on creatures the effect is meant to mark for death rather than one it threatens, and the ghost's own fiction is that the bell calls the dying — nothing here makes the target any closer to dying; th
- audit defect: Actions/"Toll of Passage" [model-written] low other — The toll is a death-knell bell sound, yet it affects 'each creature' with no exemption for constructs, undead, or the deaf, and it deals Bludgeoning damage as if struck physically with no definition of the ringing's source, leaving a GM to improvise whether silenced or deafened targets are exempt. — State how the toll is heard or perceived and which 
- [judge] 1 request(s): 0 yes, 1 part, 0 no
- [judge] "tolls for the dying" — part (Toll of Passage) — missing: It tolls as an offensive area effect, but does not specifically toll for dying creatures. [engine: open]

---

## base/08 r1 · Lashed Siege-Golem — CR 8

**Input:** `a siege-engine golem of lashed timber that shoulders through walls`

```
Lashed Siege-Golem

Huge Construct, Unaligned

AC 15
Initiative -1 (9)

HP 152 (16d12 + 48)

Speed 30 ft.

MOD
SAVE
STR
20
+5
+8
INT
6
-2
-2
MOD
SAVE
DEX
8
-1
-1
WIS
10
+0
+0
MOD
SAVE
CON
16
+3
+6
CHA
4
-3
-3

Skills Athletics +8, Perception +3

Immunities Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned

Senses darkvision 60 ft.; Passive Perception 13

Languages Understands the languages of its creator but can't speak

CR 8 (XP 3,900; PB +3)

Traits

Siegebreaker Frame. The siege-golem can move through and occupy the space of a nonmagical wall, door, or similar barrier of stone, wood, or metal, and it is not slowed by it; a structure it moves through takes 14 (4d6) Bludgeoning damage.

Unstoppable Lurch. The siege-golem ignores Difficult Terrain, and it can move through the space of any creature smaller than Huge without squeezing, paying no extra movement and never provoking Opportunity Attacks.

Immutable Form. The siege-golem can't shape-shift.

Magic Resistance. The siege-golem has Advantage on saving throws against spells and other magical effects.

Actions

Multiattack. The siege-golem makes two Ram-Timber attacks.

Ram-Timber. Melee Attack Roll: +8, reach 10 ft. 27 (5d8 + 5) Bludgeoning damage.

Breaching Lurch (Recharge 5-6). Strength Saving Throw: DC 16, each creature in a 30-foot-long, 5-foot-wide Line. Failure: The target is pushed up to 10 feet straight away from Siege-Golem, and the target has the Prone condition.

✏️
Edit
📁
Move to folder
⚔️
Use in Encounter
👤
Create NPC
🔄
Regenerate
📤
Export
🗑️
Delete
```

- credit check: 1 request(s) — 0 yes, 0 part, 1 no
- credit check reopened: "shoulders through walls" — "Breaching Lurch" no longer answers it (the row stays); the call says the sheet does not do it: nothing lets it break, damage, or pass through walls; it only ignores difficult terrain and moves through smaller creatures' spaces
- repair: 1 clause(s) with no row — "shoulders through walls"; one targeted call with the sheet as context
- repair answer: attacks 0, saves 0, traits 1, reactions 0, answered [], unplaced []
- repaired sheet: 1 attack row(s), 0 save, 1 trait(s), 0 reaction(s); 0 clause(s) unplaced
- audit defect: Actions/"Breaching Lurch" [model-written] low untrackable — The forced movement and Prone both resolve against the creature, but nothing stops a Huge-or-larger creature or the barrier case; the push direction away from a creature that has just walked through a wall is undefined when the golem and target share a wall's space, leaving the GM unable to determine where the target lands. — State the push as 
- audit defect: Traits/"Siegebreaker Frame" [model-written] medium open_ended — The trait lets the golem occupy a barrier's space and damage the structure it moves through, but provides no rules for a creature standing in that barrier's space, nor what happens to a barrier that reaches 0 HP mid-move, so the 'shouldering through walls' fiction resolves to a golem standing inside solid stone with no stated consequence. —
- audit defect: Traits/"Siegebreaker Frame" [model-written] medium untrackable — The trait requires the GM to track hit points for every wall, door, and barrier the golem passes through across multiple rounds, state the block gives no way to track; barrier HP is never defined. — Give the barrier a single-object HP interaction or resolve the breach in one clause rather than as tracked structure damage. (about: "a struct
- audit defect: Actions/"Breaching Lurch" [model-written] medium weak — The row's only condition is Prone, which costs a target 15 feet of movement to stand and imposes nothing the golem exploits; the recharge is spent for a nuisance rather than the shattering blow the fiction promises. — Give the failure a consequence that matters after the saving throw — a lasting grounded or immobile state, or damage — rather than o
- audit defect: Actions/"Breaching Lurch" [model-written] low untrackable — The line originates from the golem and passes through the wall space the golem may be occupying, but nothing states the line's origin or direction, so a golem inside a wall cannot conventionally fire a line it just left. — State the line's origin point relative to the golem's current position at the moment the effect resolves. (about: "Strength
- [judge] 1 request(s): 1 yes, 0 part, 0 no
- [judge] "shoulders through walls" — yes (Siegebreaker Frame) [engine: answered (Siegebreaker Frame)]

---

## base/17 r1 · Pit Fiend — CR 20

**Input:** `name: Pit Fiend | who collects the oaths of dying knights`

```
Pit Fiend

Large Fiend, Lawful Evil

AC 21
Initiative +2 (12)

HP 337 (27d10 + 189)

Speed 30 ft., Fly 60 ft. (hover)

MOD
SAVE
STR
26
+8
+8
INT
22
+6
+6
MOD
SAVE
DEX
14
+2
+8
WIS
18
+4
+10
MOD
SAVE
CON
24
+7
+7
CHA
24
+7
+7

Skills Perception +10, Persuasion +19

Resistances Cold

Immunities Fire, Poison; Poisoned

Senses darkvision 120 ft.; Passive Perception 20

Languages Infernal; telepathy 120 ft.

CR 20 (XP 25,000; PB +6)

Traits

Legendary Resistance (3/Day). If the pit fiend fails a saving throw, it can choose to succeed instead.

Diabolical Restoration. If the pit fiend dies outside the Nine Hells, its body disappears in sulfurous smoke, and it gains a new body instantly, reviving with all its Hit Points somewhere in the Nine Hells.

Fear Aura. The pit fiend emanates an aura in a 20-foot Emanation while it doesn't have the Incapacitated condition. Wisdom Saving Throw: DC 21, any enemy that starts its turn in the aura. Failure: The target has the Frightened condition until the start of its next turn. Success: The target is immune to this pit fiend's aura for 24 hours.

Magic Resistance. The pit fiend has Advantage on saving throws against spells and other magical effects.

Actions

Multiattack. The pit fiend makes one Bite attack, two Devilish Claw attacks, and one Fiery Mace attack. It can replace one attack with a use of Abyssal Ash Brand.

Bite. Melee Attack Roll: +14, reach 10 ft. 18 (3d6 + 8) Piercing damage. If the target is a creature, it must make the following saving throw. Constitution Saving Throw: DC 21. Failure: The target has the Poisoned condition. While Poisoned, the target can't regain Hit Points and takes 21 (6d6) Poison damage at the start of each of its turns, and it repeats the save at the end of each of its turns, ending the effect on itself on a success. After 1 minute, it succeeds automatically.

Fiery Mace. Melee Attack Roll: +14, reach 10 ft. 22 (4d6 + 8) Force damage plus 21 (6d6) Fire damage.

Devilish Claw. Melee Attack Roll: +14, reach 10 ft. 26 (4d8 + 8) Necrotic damage.

Abyssal Ash Brand. Charisma Saving Throw: DC 21, one creature within 60 feet. Failure: 28 (8d6) Fire damage, and the target is cursed. While cursed, the target can't regain Hit Points.

Hellfire Spellcasting (Recharge 4-6). The pit fiend casts Fireball (level 5 version) twice, requiring no Material components and using Charisma as the spellcasting ability (spell save DC 21). It can replace one Fireball with Hold Monster (level 7 version) or Wall of Fire.

Reactions

Sulfurous Reek. Trigger: The pit fiend takes damage from a melee attack. Response—Constitution Saving Throw: DC 21, the triggering creature. Failure: The target has the Poisoned condition until the end of its next turn. Success: The creature is immune to this effect for the next hour.

✏️
Edit
📁
Move to folder
⚔️
Use in Encounter
👤
Create NPC
🔄
Regenerate
📤
Export
🗑️
Delete
```

- credit check: 1 request(s) — 0 yes, 0 part, 1 no
- credit check reopened: "collects the oaths of dying knights" — "Sulfurous Reek" no longer answers it (the row stays); the call says the sheet does not do it: nothing collects oaths from dying knights
- repair: 1 clause(s) with no row — "collects the oaths of dying knights"; one targeted call with the sheet as context
- authored trait refused: "Oath Harvest" — it gives the creature Hit Points back on something no printed monster heals on (0 of 329) — print heals a monster at the start of its own turn, when it takes one named damage type, or when a creature dies; write one of those or leave the heal out; the clause folds to description
- repair answer: attacks 0, saves 0, traits 0, reactions 0, answered [], unplaced ["description:collects the oaths of dying knights"]
- repair: the answer held no rows — the clauses stay unplaced
- audit defect: Actions/"Bite" [print] high open_ended — The Bite inflicts a lasting no-healing Poisoned state, and Abyssal Ash Brand's curse is also 'can't regain Hit Points' with no stated end, yet the curse clause gives no duration and no repeat save, so the target is permanently stripped of healing with no rules-legal exit. — Give the curse an end condition or repeat save so a target can recover. (about: "While Poi
- audit defect: Reactions/"Sulfurous Reek" [model-written] medium weak — The reaction's only payload is Poisoned for one turn, which the pit fiend's own Bite already imposes far more severely, and its name promises a stench that never actually affects a dying knight's oaths or allies; it is a nuisance rider on the very attack the target already chose to make. — Give the reek a distinct consequence besides the condition
- audit defect: Reactions/"Sulfurous Reek" [model-written] low open_ended — The poisoned striker is given no save-based escape at the point of the effect beyond the initial failed Constitution save, and the reaction offers no way for the target or its allies to end it early, so the state is a fixed one-turn clock the target cannot act against; the 'until the end of its next turn' is at least a stated end. — Ensure the 
- [judge] 1 request(s): 0 yes, 0 part, 1 no
- [judge] "collects the oaths of dying knights" — no — missing: does not collect oaths of dying knights [engine: answered (Abyssal Ash Brand)]

---

## gm40/06 r2 · Nib — CR 1/2

**Input:** `name: Nib | pixie thief, steals one thing and runs`

```
Nib

Tiny Fey, Neutral

AC 13
Initiative +2 (12)

HP 16 (3d8 + 3)

Speed 30 ft.

MOD
SAVE
STR
11
+0
+0
INT
11
+0
+0
MOD
SAVE
DEX
14
+2
+2
WIS
13
+1
+1
MOD
SAVE
CON
12
+1
+1
CHA
11
+0
+0

Skills Nature +4, Perception +5, Stealth +6, Survival +5

Senses darkvision 60 ft.; Passive Perception 15

Languages Common plus one other language

CR 1/2 (XP 100; PB +2)

Traits

Guttering Mote. While Nib is in an area of Dim Light or Darkness, Nib sheds Dim Light in a 5-foot radius and has the Invisible condition; this Invisibility ends until the end of her next turn if she takes Radiant damage.

Actions

Multiattack. Nib makes two attacks, using Shortsword or Shortbow in any combination. It can replace one attack with a use of Filch.

Shortsword. Melee Attack Roll: +4, reach 5 ft. 5 (1d6 + 2) Piercing damage.

Shortbow. Ranged Attack Roll: +4, range 80/320 ft. 6 (1d8 + 2) Piercing damage.

Filch. Nib makes one Shortsword attack. If it hits a creature, that creature is subjected to the following effect. Wisdom Saving Throw: DC 12. Failure: The target has the Frightened condition until the end of its next turn.

Bonus Actions

Nimble Escape. Nib takes the Disengage or Hide action.

✏️
Edit
📁
Move to folder
⚔️
Use in Encounter
👤
Create NPC
🔄
Regenerate
📤
Export
🗑️
Delete
```

- credit check: 1 request(s) — 0 yes, 0 part, 1 no
- credit check reopened: "steals one thing and runs" — "Filch" no longer answers it (the row stays); the call says the sheet does not do it: no stealing of an object or fleeing with it; Filch is a combat hit that frightens, not a theft-and-escape
- repair: 1 clause(s) with no row — "steals one thing and runs"; one targeted call with the sheet as context
- repair answer: attacks 0, saves 0, traits 0, reactions 0, answered [{"clause":"steals one thing and runs","row":"Filch"}], unplaced []
- clause already answered: "steals one thing and runs" is carried by "Filch" in different words — the call read the sheet and declined to answer it twice
- repair: the answer held no rows — the clauses stay unplaced
- audit defect: Actions/"Filch" [model-written] high undelivered — The row named for stealing delivers only a Frightened rider and steals nothing, so the signature action the GM asked for ('steals one thing and runs') has no theft in it. — Add a clause that actually removes or transfers an object from the hit creature (e.g., a worn or carried item) so the name's promise is delivered. (about: "If it hits a creature, tha
- audit defect: Traits/"Guttering Mote" [model-written] high wording — The clause is self-contradictory: 'ends until the end of her next turn' both terminates and persists the Invisibility, leaving the GM unable to say whether she becomes visible at all and when it resumes. — State it as the Invisibility ending now, with a stated condition for regaining it (e.g., at the start of her next turn if still in Dim Light or D
- audit defect: Traits/"Guttering Mote" [model-written] medium other — The trait makes Nib shed light while it depends on being in darkness, which reads as a persistent personal light source with no defined end, so the GM cannot tell whether the shed light disqualifies the darkness condition and how the Invisible state persists. — Clarify that the dim light is a small halo that does not count as leaving the Dim Light o
- [judge] 1 request(s): 0 yes, 1 part, 0 no
- [judge] "steals one thing and runs" — part (Nimble Escape) — missing: does not steal an object; Filch only attacks and frightens [engine: open]

---

## gm40/18 r2 · Scarred Rook — CR 1

**Input:** `a bandit captain but for level 1 players, should not kill them`

```
Scarred Rook
Medium humanoid, neutral
Armor Class

15 (breastplate)

Hit Points: 

27 (5d8 + 5)

Speed: 

30 ft.

STR	DEX	CON	INT	WIS	CHA


14 (+2)

	

12 (+1)

	

12 (+1)

	

10 (+0)

	

11 (+0)

	

10 (+0)

Skills: 

Athletics +4, Perception +2

Saving Throws: 

CON +3

Senses: 

passive Perception 12

Languages: 

Common

Challenge

1 (200 XP)

Proficiency Bonus:

+2

Shield Brother's Deflection (Reaction).When a creature the rook can see makes a melee attack roll against the rook while another of the rook's allies is within 5 feet of the rook, the rook braces his weathered shield and deflects the blow into his ally's guard, imposing disadvantage on the attack roll.
Riposte (Reaction).When a creature within 5 feet of the rook misses it with a melee attack roll, the rook makes one Longsword attack against that creature.

Actions
Longsword: Melee Weapon Attack: +3 to hit, reach 5 ft., one target. Hit: 10 (2d8 + 1) slashing damage.
Driving Bellow: Each creature of the rook's choice in a 30-foot radius originating from the rook must make a DC 12 Dexterity saving throw, taking 3 (1d6) piercing damage on a failed save. On a failed save, the target immediately moves up to half its Speed in a direction of the rook's choice, using the safest available route.
```

- sort: "for level 1 players" — not something a row can do (advice about encounter difficulty, not an ability)
- credit check: 1 request(s) — 0 yes, 0 part, 1 no
- credit check reopened: "should not kill them" — "Driving Bellow", "Shield Brother's Deflection" no longer answers it (the row stays); the call says the sheet does not do it: nothing stops the rook from killing a level 1 PC; 10 damage and Riposte can still drop and finish a character
- repair: 1 clause(s) with no row — "should not kill them"; one targeted call with the sheet as context
- repair answer: attacks 0, saves 0, traits 0, reactions 0, answered [{"clause":"should not kill them","row":"Riposte"}], unplaced []
- clause already answered: "should not kill them" is carried by "Riposte" in different words — the call read the sheet and declined to answer it twice
- repair: the answer held no rows — the clauses stay unplaced
- audit defect: Reactions/"Shield Brother's Deflection" [model-written] medium other — The trigger requires an ally within 5 feet of the rook, but the response never requires the ally to be adjacent to the attacker or otherwise positioned to receive the blow — the fiction (deflecting into the ally's guard) has no mechanical or positional support and the GM has no basis to adjudicate where the deflection lands. — Either
- audit defect: Reactions/"Shield Brother's Deflection" [model-written] medium misnamed — The name and text promise a shared/redirected defense via a shield brother, but the mechanic only grants the rook Disadvantage on the incoming attack — the 'ally' is referenced in the trigger and the flavor but never gains or suffers anything, so the name overpromises a mechanic the rules never deliver. — Deliver the ally mechanic
- [judge] 1 request(s): 0 yes, 0 part, 1 no
- [judge] "should not kill them" — no — missing: No nonlethal/knockout option; attacks can still kill level 1 PCs. [engine: open]

---

## gm40/21 r2 · Gorrak Splitjaw — CR 8

**Input:** `name: Gorrak Splitjaw | Gnoll warlord for my level 6 party's boss fight. Has a pet hyena that fights next to him. Uses a flail and a longbow. Gets a free bite when he drops someone. I want him to feel scary when he's low on health, like he fights harder.`

```
Gorrak Splitjaw

Medium Humanoid, Neutral

AC 20
Initiative +2 (12)

HP 120 (16d8 + 48)

Speed 30 ft.

MOD
SAVE
STR
20
+5
+8
INT
10
+0
+0
MOD
SAVE
DEX
15
+2
+2
WIS
12
+1
+1
MOD
SAVE
CON
16
+3
+6
CHA
15
+2
+2

Skills Athletics +8, Perception +4

Senses Passive Perception 14

Languages Common, Abyssal

CR 8 (XP 3,900; PB +3)

Traits

Snarling Command. While Bloodied, Gorrak's attacks deal an extra 14 (4d6) damage.

Actions

Multiattack. Gorrak makes two attacks, using Flail or Longbow or Free Bite in any combination. It can replace one attack with a use of Shield Bash.

Flail. Melee Attack Roll: +8, reach 5 ft. 27 (5d8 + 5) Bludgeoning damage, and the target has Disadvantage on its next attack roll before the start of Gorrak's next turn.

Longbow. Ranged Attack Roll: +5, range 150/600 ft. 20 (4d8 + 2) Piercing damage, and the target's Speed is reduced by 10 feet until the start of Gorrak's next turn.

Free Bite. Melee Attack Roll: +8, reach 5 ft. 23 (4d8 + 5) Piercing damage.

Gathering Ruin (Recharge 5-6). Gorrak begins gathering destructive power, its whole frame tensing. At the end of its next turn, the power erupts. Dexterity Saving Throw: DC 16, each creature in a 20-foot Emanation originating from Gorrak. Failure: 32 (5d12) Piercing damage. Success: Half damage.

Shield Bash. Strength Saving Throw: DC 16, one creature within 5 feet that Gorrak can see. Failure: 27 (6d8) Bludgeoning damage. If the target is a Medium or smaller creature, it has the Prone condition. Success: Half damage only.

Reactions

Riposte. Trigger: A creature within 5 feet of Gorrak misses it with a melee attack roll. Response: Gorrak makes one Flail attack against that creature.

Parry. Trigger: Gorrak is hit by a melee attack roll while holding a weapon. Response: Gorrak adds 3 to its AC against that attack, possibly causing it to miss.

✏️
Edit
📁
Move to folder
⚔️
Use in Encounter
👤
Create NPC
🔄
Regenerate
📤
Export
🗑️
Delete
```

- sort: "I want him to feel scary when he's low on health" — already on the sheet as "Snarling Command" (Bloodied buff makes it scarier)
- sort: "like he fights harder" — already on the sheet as "Snarling Command" (Extra damage while low on health)
- credit check: 4 request(s) — 1 yes, 2 part, 1 no
- credit check reopened: "Has a pet hyena that fights next to him" — "Snarling Command", "Gathering Ruin" no longer answers it (the row stays); the call says the sheet does not do it: No pet hyena appears in the statblock at all
- repair: 1 clause(s) with no row — "Has a pet hyena that fights next to him"; one targeted call with the sheet as context
- repair answer: attacks 0, saves 0, traits 0, reactions 0, answered [], unplaced ["description:Has a pet hyena that fights next to him"]
- repair: the answer held no rows — the clauses stay unplaced
- audit defect: Actions/"Free Bite" [model-written] high undelivered — Nothing in the block ever lets Gorrak make this bite — no drop-to-zero trigger, no Multiattack clause, no bonus action — so the GM's requested 'free bite when he drops someone' is undelivered and the row has no trigger. — Give the entry an explicit trigger (e.g., reaction when a creature drops to 0 HP within reach) or fold it into Multiattack as a r
- audit defect: Actions/"Gathering Ruin" [model-written] medium open_ended — The charged detonation has no stated way for affected creatures to escape or interrupt it — no condition or mechanic lets a creature react before it erupts, and no clause notes what happens if Gorrak is dropped or moved. — State whether the charge persists if Gorrak is incapacitated and whether affected creatures can move out of the emanation 
- audit defect: Traits/"Snarling Command" [model-written] high undelivered — Written for 'a pet hyena that fights next to him,' the trait commands no ally and grants the hyena nothing — it is a plain self-buff with no commanding or ally interaction. — Reword so the trait either buffs or directs a nearby ally as well as Gorrak. (about: "While Bloodied, Gorrak's attacks deal an extra 14 (4d6) damage.")
- audit defect: Actions/"Longbow" [model-written] low misnamed — The name and the ranged-weapon fiction promise a damage-focused snipe, but the rider is a Speed penalty that a 10-foot reduction on a 30-foot mover barely expresses and does not read as a longbow effect. — Re-skin the rider so the longbow hits with an effect consistent with an arrow (e.g., a disadvantaged or slowed reaction), or rename the entry to its ac
- audit defect: Actions/"Gathering Ruin" [model-written] low untrackable — The recharge action splits its resolution across two turns with an unannounced emanation that targets every creature present at eruption time — the GM has to track the pending detonation and recheck the area at the end of the next turn mid-combat. — Make the emanation and targets defined at the moment of charge so the GM can pre-mark the affecte
- [judge] 4 request(s): 2 yes, 0 part, 2 no
- [judge] "Has a pet hyena that fights next to him" — no — missing: pet hyena companion that fights next to him [engine: open]
- [judge] "Uses a flail and a longbow" — yes (Multiattack) [engine: answered (Flail)]
- [judge] "Gets a free bite when he drops someone" — no — missing: free bite triggered by dropping someone [engine: mismatch (Free Bite)]
- [judge] "I want him to feel scary when he's low on health" — yes (Snarling Command) [engine: answered (Snarling Command)]

---

## gm40/28 r2 · Madame Zolga — CR 8

**Input:** `name: Madame Zolga | fortune teller. legendary actions: 3. can reroll one attack against her per round. casts hold person and mirror image. immune to charm | role: caster`

```
Madame Zolga
Medium humanoid, neutral
Armor Class

15

Hit Points: 

135 (30d8)

Speed: 

30 ft.

STR	DEX	CON	INT	WIS	CHA


9 (-1)

	

14 (+2)

	

11 (+0)

	

18 (+4)

	

12 (+1)

	

11 (+0)

Skills: 

Arcana +7, Perception +4

Saving Throws: 

INT +7, WIS +4

Condition Immunities: 

charmed

Senses: 

passive Perception 14

Languages: 

Common and any three languages

Challenge

8 (3,900 XP)

Proficiency Bonus:

+3

Sleight of Hand.If an attack would hit Madame Zolga, Madame Zolga forces the attacker to reroll that attack roll.
Misty Step (3/Day) (Bonus Action).Madame Zolga casts Misty Step, using the same spellcasting ability as Spellcasting.
Protective Magic (3/Day) (Reaction).When Madame Zolga is hit by an attack roll, Madame Zolga casts Shield in response, gaining a +5 bonus to AC until the start of its next turn, including against the triggering attack.

Actions
Multiattack: Madame Zolga makes three Arcane Burst attacks. It can replace one attack with a use of Face-Down Card.
Arcane Burst: Melee or Ranged Spell Attack: +7 to hit, reach 5 ft. or range 120 ft., one target. Hit: 17 (3d8 + 4) force damage.
Spellcasting: Madame Zolga casts one of the following spells, using Intelligence as the spellcasting ability (spell save DC 15): - At will: Detect Magic, Light, Mage Armor, Mage Hand, Prestidigitation
2/day each: Fireball, Invisibility
1/day each: Cone of Cold, Fly, Hold Person, Mirror Image
Face-Down Card: One creature within 60 feet of Madame Zolga must succeed on a DC 15 Wisdom saving throw or be charmed until the end of its next turn.
```

- sort: "legendary actions: 3" — not something a row can do (legendary action count belongs in the stat block header, not an ability row)
- sort: "casts hold person and mirror image" — already on the sheet as "Spellcasting" (Spellcasting already lists Hold Person and Mirror Image)
- credit check: 2 request(s) — 1 yes, 0 part, 1 no
- credit check reopened: "can reroll one attack against her per round" — "Face-Down Card" no longer answers it (the row stays); the call says the sheet does not do it: reroll one attack against her per round
- repair: 1 clause(s) with no row — "can reroll one attack against her per round"; one targeted call with the sheet as context
- repair answer: attacks 0, saves 0, traits 1, reactions 0, answered [], unplaced []
- repaired sheet: 1 attack row(s), 0 save, 1 trait(s), 0 reaction(s); 0 clause(s) unplaced
- audit defect: Traits/"Sleight of Hand" [model-written] medium untrackable — This trait is an unconditional forced reroll on every hit with no cost or limit, which is the ask's reroll fulfilled but in a form the GM cannot run as a fortune-teller's trick and that makes every attack at the table resolution-heavy. — Anchor the reroll to a once-per-round trigger or a reaction-style limit so the GM tracks one reroll per ro
- [judge] 2 request(s): 1 yes, 1 part, 0 no
- [judge] "can reroll one attack against her per round" — part (Sleight of Hand) — missing: not limited to one attack per round [engine: mismatch (Sleight of Hand)]
- [judge] "casts hold person and mirror image" — yes (Spellcasting) [engine: answered (Spellcasting)]

---

## base/05 r2 · Air Elemental — CR 5

**Input:** `name: Air Elemental | that carries stolen voices`

```
Air Elemental

Large Elemental, Neutral

AC 15
Initiative +5 (15)

HP 90 (12d10 + 24)

Speed 10 ft., Fly 90 ft. (hover)

MOD
SAVE
STR
14
+2
+2
INT
6
-2
-2
MOD
SAVE
DEX
20
+5
+5
WIS
10
+0
+0
MOD
SAVE
CON
14
+2
+2
CHA
6
-2
-2

Skills Athletics +5, Perception +3

Resistances Bludgeoning, Lightning, Piercing, Slashing

Immunities Poison, Thunder; Exhaustion, Grappled, Paralyzed, Petrified, Poisoned, Prone, Restrained, Unconscious

Senses darkvision 60 ft.; Passive Perception 13

Languages Primordial (Auran)

CR 5 (XP 1,800; PB +3)

Traits

Cage of Last Breaths. When a creature dies within 10 feet of the elemental, the elemental regains 9 (2d8) Hit Points, and its Thunderous Slam deals an extra 9 (2d8) Thunder damage until the end of its next turn.

Air Form. The elemental can enter a creature's space and stop there. It can move through a space as narrow as 1 inch without expending extra movement to do so.

Actions

Multiattack. The elemental makes two Thunderous Slam attacks. It can replace one attack with a use of Howling Engulfment.

Thunderous Slam. Melee Attack Roll: +8, reach 10 ft. 14 (2d8 + 5) Thunder damage.

Howling Engulfment. Dexterity Saving Throw: DC 13, one creature within 10 feet. Failure: The target is pulled up to 5 feet straight toward the air elemental, and the target has the Restrained condition until the end of its next turn.

Whirlwind (Recharge 4-6). Strength Saving Throw: DC 13, one Medium or smaller creature in the elemental's space. Failure: 24 (4d10 + 2) Thunder damage, and the target is pushed up to 20 feet straight away from the elemental and has the Prone condition. Success: Half damage only.

✏️
Edit
📁
Move to folder
⚔️
Use in Encounter
👤
Create NPC
🔄
Regenerate
📤
Export
🗑️
Delete
```

- credit check: 1 request(s) — 0 yes, 0 part, 1 no
- credit check reopened: "carries stolen voices" — "Howling Engulfment" no longer answers it (the row stays); the call says the sheet does not do it: no stolen voices: nothing about capturing, storing, or replaying voices
- repair: 1 clause(s) with no row — "carries stolen voices"; one targeted call with the sheet as context
- repair answer: attacks 0, saves 0, traits 0, reactions 0, answered [], unplaced ["description:carries stolen voices"]
- repair: the answer held no rows — the clauses stay unplaced
- audit defect: Actions/"Howling Engulfment" [model-written] high undelivered — The written-for-the-ask row carries no voice or howl in its payload — it is a plain pull-and-Restrain with no Thunder damage, no deafening, no stolen-voice effect — so it does not deliver the 'carries stolen voices' ask and could sit unchanged on any generic grappler. — Give the row an audible/stolen-voice payload (e.g. Thunder damage or a 
- [judge] 1 request(s): 0 yes, 0 part, 1 no
- [judge] "carries stolen voices" — no — missing: does not carry stolen voices [engine: open]

---

## base/17 r2 · Pit Fiend — CR 20

**Input:** `name: Pit Fiend | who collects the oaths of dying knights`

```
Pit Fiend

Large Fiend, Lawful Evil

AC 21
Initiative +2 (12)

HP 337 (27d10 + 189)

Speed 30 ft., Fly 60 ft. (hover)

MOD
SAVE
STR
26
+8
+8
INT
22
+6
+6
MOD
SAVE
DEX
14
+2
+8
WIS
18
+4
+10
MOD
SAVE
CON
24
+7
+7
CHA
24
+7
+7

Skills Perception +10, Persuasion +19

Resistances Cold

Immunities Fire, Poison; Poisoned

Senses darkvision 120 ft.; Passive Perception 20

Languages Infernal; telepathy 120 ft.

CR 20 (XP 25,000; PB +6)

Traits

Legendary Resistance (3/Day). If the pit fiend fails a saving throw, it can choose to succeed instead.

Diabolical Restoration. If the pit fiend dies outside the Nine Hells, its body disappears in sulfurous smoke, and it gains a new body instantly, reviving with all its Hit Points somewhere in the Nine Hells.

Fear Aura. The pit fiend emanates an aura in a 20-foot Emanation while it doesn't have the Incapacitated condition. Wisdom Saving Throw: DC 21, any enemy that starts its turn in the aura. Failure: The target has the Frightened condition until the start of its next turn. Success: The target is immune to this pit fiend's aura for 24 hours.

Magic Resistance. The pit fiend has Advantage on saving throws against spells and other magical effects.

Actions

Multiattack. The pit fiend makes one Bite attack, two Devilish Claw attacks, and one Fiery Mace attack. It can replace one attack with a use of Abyssal Ash Brand.

Bite. Melee Attack Roll: +14, reach 10 ft. 18 (3d6 + 8) Piercing damage. If the target is a creature, it must make the following saving throw. Constitution Saving Throw: DC 21. Failure: The target has the Poisoned condition. While Poisoned, the target can't regain Hit Points and takes 21 (6d6) Poison damage at the start of each of its turns, and it repeats the save at the end of each of its turns, ending the effect on itself on a success. After 1 minute, it succeeds automatically.

Fiery Mace. Melee Attack Roll: +14, reach 10 ft. 22 (4d6 + 8) Force damage plus 21 (6d6) Fire damage.

Devilish Claw. Melee Attack Roll: +14, reach 10 ft. 26 (4d8 + 8) Necrotic damage.

Abyssal Ash Brand. Charisma Saving Throw: DC 21, one creature within 60 feet. Failure: 28 (8d6) Fire damage, and the target is cursed. While cursed, the target can't regain Hit Points.

Hellfire Spellcasting (Recharge 4-6). The pit fiend casts Fireball (level 5 version) twice, requiring no Material components and using Charisma as the spellcasting ability (spell save DC 21). It can replace one Fireball with Hold Monster (level 7 version) or Wall of Fire.

Reactions

Sulfurous Reek. Trigger: The pit fiend takes damage from a melee attack. Response—Constitution Saving Throw: DC 21, the triggering creature. Failure: The target has the Poisoned condition until the end of its next turn. Success: The creature is immune to this effect for the next hour.

✏️
Edit
📁
Move to folder
⚔️
Use in Encounter
👤
Create NPC
🔄
Regenerate
📤
Export
🗑️
Delete
```

- credit check: 1 request(s) — 0 yes, 0 part, 1 no
- credit check reopened: "collects the oaths of dying knights" — "Sulfurous Reek" no longer answers it (the row stays); the call says the sheet does not do it: nothing collects or stores the oaths of dying knights; the named rows (Oathbreaker, Abyssal Ash Brand, etc.) are just flavor names with no oath-collecting mechanic
- repair: 1 clause(s) with no row — "collects the oaths of dying knights"; one targeted call with the sheet as context
- repair answer: attacks 0, saves 0, traits 0, reactions 0, answered [], unplaced ["description:collects the oaths of dying knights"]
- repair: the answer held no rows — the clauses stay unplaced
- audit defect: Actions/"Abyssal Ash Brand" [catalog] high open_ended — The curse imposes no duration, no repeat save, and no end condition, so the no-healing state never ends by any rule in the entry. — State when the curse ends — a duration with a repeat save, or a fixed expiry clause. (about: "and the target is cursed. While cursed, the target can't regain Hit Points.")
- audit defect: Actions/"Abyssal Ash Brand" [catalog] high open_ended — The target is handed a removal state (no healing) with no written path out — no escape clause, save, or duration parallels the Bite's repeat-save structure. — Attach a repeat saving throw or a fixed end clause to the curse. (about: "While cursed, the target can't regain Hit Points.")
- audit defect: Reactions/"Sulfurous Reek" [model-written] high undelivered — The row triggers on being struck in melee and simply poisons the attacker for one round; nothing in it collects, records, bargains for, or takes an oath from a dying creature, so the ask it was written for is absent. — Rework the trigger or response so it engages creatures entering death or dying, e.g. a reaction when a nearby creature drops 
- audit defect: Reactions/"Sulfurous Reek" [model-written] medium weak — Poisoned for one turn with no damage and an immediate hourly immunity on a success is a nuisance payload — it promises the reek of a pit fiend's sulfurous presence but delivers no damage or lasting teeth. — Give the reaction a payload beyond a single-round condition, or a lingering effect tied to the fiction. (about: "The target has the Poisoned c
- [judge] 1 request(s): 0 yes, 0 part, 1 no
- [judge] "collects the oaths of dying knights" — no — missing: collecting the oaths of dying knights [engine: answered (Abyssal Ash Brand)]

---

## base/30 r2 · Reliquary Ooze — CR 9

**Input:** `a cathedral-vault ooze that digests reliquaries`

```
Reliquary Ooze
Large ooze, unaligned
Armor Class

10 (natural armor)

Hit Points: 

153 (18d10 + 54)

Speed: 

20 ft., climb 20 ft.

STR	DEX	CON	INT	WIS	CHA


16 (+3)

	

6 (-2)

	

16 (+3)

	

2 (-4)

	

8 (-1)

	

1 (-5)

Damage Immunities: 

acid

Condition Immunities: 

charmed, deafened, exhaustion, frightened, grappled, prone, restrained

Senses: 

blindsight 60 ft. (blind beyond this radius), passive Perception 9

Languages: 

None

Challenge

9 (5,000 XP)

Proficiency Bonus:

+4

Hallowed Frenzy.The ooze has advantage on attack rolls against any creature that doesn't have all its hit points. The ooze can pinpoint the location of consecrated relics within 60 feet of itself.
Amorphous.The ooze can move through a space as narrow as 1 inch wide without squeezing.
Corrosive Form.A creature that touches the ooze or hits it with a melee attack while within 5 feet of it takes 9 (2d8) acid damage.
Spider Climb.The ooze can climb difficult surfaces, including along ceilings, without needing to make an ability check.

Actions
Multiattack: The ooze makes two Engulfing Pseudopod attacks.
Engulfing Pseudopod: Melee Weapon Attack: +7 to hit, reach 10 ft., one target. Hit: 16 (3d8 + 3) bludgeoning damage plus 11 (2d10) acid damage.
Flung Reliquary (Recharge 5-6): Each creature in a 30-foot-long, 5-foot-wide line must make a DC 15 Dexterity saving throw, taking 38 (11d6) acid damage on a failed save. On a failed save, the target is also blinded until the end of its next turn.
```

- credit check: 1 request(s) — 0 yes, 0 part, 1 no
- credit check reopened: "digests reliquaries" — "Flung Reliquary" no longer answers it (the row stays); the call says the sheet does not do it: nothing digests or destroys reliquaries; the ooze only detects relics and flings a reliquary as an attack
- repair: 1 clause(s) with no row — "digests reliquaries"; one targeted call with the sheet as context
- authored trait refused: "Relic Digestion" — it gives the creature Hit Points back on something no printed monster heals on (0 of 329) — print heals a monster at the start of its own turn, when it takes one named damage type, or when a creature dies; write one of those or leave the heal out; the clause folds to description
- repair answer: attacks 0, saves 0, traits 0, reactions 0, answered [], unplaced ["description:digests reliquaries"]
- repair: the answer held no rows — the clauses stay unplaced
- audit defect: Traits/"Hallowed Frenzy" [model-written] medium weak — The relic-pinpointing clause is a dead sense: nothing in the block uses or consumes relic location, so it grants no threat or action value. — Tie the relic sense to a mechanic the ooze can act on, or drop the clause. (about: "The ooze can pinpoint the location of consecrated relics within 60 feet of itself.")
- [judge] 1 request(s): 0 yes, 0 part, 1 no
- [judge] "digests reliquaries" — no — missing: does not digest reliquaries; no row affects or consumes relics [engine: open]

---

## gm40/18 r3 · Scarred Rook — CR 1

**Input:** `a bandit captain but for level 1 players, should not kill them`

```
Scarred Rook
Medium humanoid, neutral
Armor Class

15 (breastplate)

Hit Points: 

27 (5d8 + 5)

Speed: 

30 ft.

STR	DEX	CON	INT	WIS	CHA


14 (+2)

	

12 (+1)

	

12 (+1)

	

10 (+0)

	

11 (+0)

	

10 (+0)

Skills: 

Athletics +4, Perception +2

Saving Throws: 

CON +3

Senses: 

passive Perception 12

Languages: 

Common

Challenge

1 (200 XP)

Proficiency Bonus:

+2

Rook's Mercy.When the rook reduces a creature to 0 hit points with its Longsword, the rook can choose to leave the creature at 1 hit point instead, then steadies the fallen with a boot and a muttered word.
Shield Brother's Deflection (Reaction).When a creature the rook can see makes a melee attack against the rook while another of the rook's allies is within 5 feet of the rook, the rook braces his weathered shield and deflects the blow into his ally's guard, imposing disadvantage on the attack roll.
Riposte (Reaction).When a creature within 5 feet of the rook misses it with a melee attack roll, the rook makes one Longsword attack against that creature.

Actions
Longsword: Melee Weapon Attack: +3 to hit, reach 5 ft., one target. Hit: 10 (2d8 + 1) slashing damage.
Driving Bellow: Each creature of the rook's choice in a 30-foot radius originating from the rook must make a DC 12 Dexterity saving throw, taking 3 (1d6) piercing damage on a failed save. On a failed save, the target immediately moves up to half its Speed in a direction of the rook's choice, using the safest available route.
```

- sort: "for level 1 players" — not something a row can do (encounter design advice, not an ability)
- credit check: 1 request(s) — 0 yes, 0 part, 1 no
- credit check reopened: "should not kill them" — "Driving Bellow", "Shield Brother's Deflection" no longer answers it (the row stays); the call says the sheet does not do it: nothing prevents the Rook from dropping a level 1 PC; Rusted Blade plus Riposte can deal lethal damage without any nonlethal option or safeguard
- repair: 1 clause(s) with no row — "should not kill them"; one targeted call with the sheet as context
- repair answer: attacks 0, saves 0, traits 1, reactions 0, answered [], unplaced []
- repaired sheet: 0 attack row(s), 0 save, 1 trait(s), 0 reaction(s); 0 clause(s) unplaced
- audit defect: Traits/"Rook's Mercy" [model-written] low wording — The trait's resolution is buried and implicit: the mechanical outcome (leaving the target at 1 HP) is stated, but the quoted clause is pure flavor that reads as a separate action the rook takes, leaving no clear timing for when the mercy applies relative to the Longsword hit. — Fold the flavor into the trigger clause so the 1-HP substitution is the sol
- audit defect: Reactions/"Shield Brother's Deflection" [model-written] low weak — The reaction's only effect is Disadvantage on a single melee attack roll against an ally-adjacent target, which is a nuisance rider that does not meaningfully change the outcome of a 1st-level skirmish and competes with Riposte for the same reaction slot. — Give the deflection a concrete consequence beyond a reroll — either a counteratta
- [judge] 1 request(s): 0 yes, 1 part, 0 no
- [judge] "should not kill them" — part (Rook's Mercy) — missing: only prevents Longsword kills; Driving Bellow can still kill [engine: mismatch (Rook's Mercy)]

---

## gm40/21 r3 · Gorrak Splitjaw — CR 8

**Input:** `name: Gorrak Splitjaw | Gnoll warlord for my level 6 party's boss fight. Has a pet hyena that fights next to him. Uses a flail and a longbow. Gets a free bite when he drops someone. I want him to feel scary when he's low on health, like he fights harder.`

```
Gorrak Splitjaw

Medium Humanoid, Neutral

AC 20
Initiative +2 (12)

HP 120 (16d8 + 48)

Speed 30 ft.

MOD
SAVE
STR
20
+5
+8
INT
10
+0
+0
MOD
SAVE
DEX
15
+2
+2
WIS
12
+1
+1
MOD
SAVE
CON
16
+3
+6
CHA
15
+2
+2

Skills Athletics +8, Perception +4

Senses Passive Perception 14

Languages Common, Abyssal

CR 8 (XP 3,900; PB +3)

Traits

Snarling Command. While Bloodied, Gorrak's attacks deal an extra 14 (4d6) damage.

Actions

Multiattack. Gorrak makes two attacks, using Flail or Longbow or Free Bite in any combination. It can replace one attack with a use of Shield Bash.

Flail. Melee Attack Roll: +8, reach 5 ft. 27 (5d8 + 5) Bludgeoning damage, and the target has Disadvantage on its next attack roll before the start of Gorrak's next turn.

Longbow. Ranged Attack Roll: +5, range 150/600 ft. 20 (4d8 + 2) Piercing damage, and the target's Speed is reduced by 10 feet until the start of Gorrak's next turn.

Free Bite. Melee Attack Roll: +8, reach 5 ft. 23 (4d8 + 5) Piercing damage.

Gathering Ruin (Recharge 5-6). Gorrak begins gathering destructive power, its whole frame tensing. At the end of its next turn, the power erupts. Dexterity Saving Throw: DC 16, each creature in a 20-foot Emanation originating from Gorrak. Failure: 32 (5d12) Piercing damage. Success: Half damage.

Shield Bash. Strength Saving Throw: DC 16, one creature within 5 feet that Gorrak can see. Failure: 27 (6d8) Bludgeoning damage. If the target is a Medium or smaller creature, it has the Prone condition. Success: Half damage only.

Reactions

Riposte. Trigger: A creature within 5 feet of Gorrak misses it with a melee attack roll. Response: Gorrak makes one Flail attack against that creature.

Parry. Trigger: Gorrak is hit by a melee attack roll while holding a weapon. Response: Gorrak adds 3 to its AC against that attack, possibly causing it to miss.

✏️
Edit
📁
Move to folder
⚔️
Use in Encounter
👤
Create NPC
🔄
Regenerate
📤
Export
🗑️
Delete
```

- sort: "I want him to feel scary when he's low on health" — already on the sheet as "Snarling Command" (Bloodied extra damage makes him scarier at low health)
- sort: "like he fights harder" — already on the sheet as "Snarling Command" (extra damage while Bloodied is fighting harder)
- credit check: 4 request(s) — 2 yes, 1 part, 1 no
- credit check reopened: "Has a pet hyena that fights next to him" — "Snarling Command", "Gathering Ruin" no longer answers it (the row stays); the call says the sheet does not do it: no pet hyena appears anywhere in the statblock
- repair: 1 clause(s) with no row — "Has a pet hyena that fights next to him"; one targeted call with the sheet as context
- repair answer: attacks 0, saves 0, traits 1, reactions 0, answered [], unplaced ["description:Has a pet hyena that fights next to him"]
- repaired sheet: 3 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 1 clause(s) unplaced
- audit defect: Actions/"Free Bite" [model-written] high undelivered — The GM asked for a bite that triggers when Gorrak drops someone, but nothing in the block triggers this attack, so it is an orphaned attack row with no way to be used for its intended purpose. — Give Free Bite a trigger clause (e.g., when a creature drops to 0 HP within reach) or fold it into the attack routine so it can actually fire. (about: "***F
- audit defect: Actions/"Gathering Ruin" [model-written] medium open_ended — The recharge action spends a turn charging without stating what happens if Gorrak is incapacitated or the targeted area changes before the eruption, leaving the GM to invent interruption rules mid-fight. — State an interruption clause (e.g., the power fizzles if Gorrak is incapacitated) so the charge state is fully adjudicable. (about: "Gorrak
- [judge] 4 request(s): 2 yes, 1 part, 1 no
- [judge] "Has a pet hyena that fights next to him" — no — missing: pet hyena companion that fights next to him [engine: open]
- [judge] "Uses a flail and a longbow" — yes (Multiattack) [engine: answered (Flail)]
- [judge] "Gets a free bite when he drops someone" — part (Free Bite) — missing: bite is not free or triggered by dropping someone; only a Multiattack option [engine: mismatch (Free Bite)]
- [judge] "I want him to feel scary when he's low on health" — yes (Snarling Command) [engine: answered (Snarling Command)]

---

## gm40/23 r3 · Captain Iress Vane — CR 9

**Input:** `name: Captain Iress Vane | Airship captain, half-elf, ex-navy. Rapier and pistol. She's a duelist who uses the terrain, swings on ropes, kicks barrels, that kind of thing. Has a crew but I'll stat them separately. AC 17, around 110 HP, should get 3 attacks.`

```
Captain Iress Vane
Medium humanoid, neutral
Armor Class

17 (splint)

Hit Points: 

110 (15d8 + 45)

Speed: 

30 ft., swim 30 ft., climb 30 ft.

STR	DEX	CON	INT	WIS	CHA


16 (+3)

	

14 (+2)

	

16 (+3)

	

15 (+2)

	

20 (+5)

	

18 (+4)

Skills: 

Athletics +7, Persuasion +8

Saving Throws: 

CON +7, CHA +8

Senses: 

passive Perception 15

Languages: 

Common, Elvish

Challenge

9 (5,000 XP)

Proficiency Bonus:

+4

Swings on Ropes.While Iress is within 10 feet of a rope, rigging, or similar handhold, Iress can move up to its speed along the rope or through the air without provoking opportunity attacks, and it can move along walls or ceilings as though they were level ground while doing so.
Reads the Guard.When Iress hits a creature that is prone, stands below her, or is flanked by one of her allies, once per turn, the hit is a critical hit, and Iress can move up to her speed as part of the attack without provoking opportunity attacks.
Aura of Authority.While in a 10-foot radius originating from Iress, Iress and its allies have advantage on attack rolls and saving throws, provided Iress is not incapacitated.

Actions
Multiattack: Iress makes three attacks, using Rapier, Kick, or Rapier.
Rapier: Melee Weapon Attack: +7 to hit, reach 5 ft., one target. Hit: 21 (4d8 + 3) piercing damage, and Iress has advantage on its next attack roll against the target before the end of its next turn.
Kick: Melee Weapon Attack: +7 to hit, reach 5 ft., one target. Hit: 16 (3d8 + 3) bludgeoning damage, and the target must succeed on a DC 17 Strength saving throw or be knocked prone.
Rapier and Pistol: Melee Weapon Attack: +7 to hit, reach 5 ft., one target. Hit: 21 (4d8 + 3) piercing damage.
```

- sort: "swings on ropes" — needs a row (rope-swinging movement not covered by any ability)
- sort: "Has a crew" — not something a row can do (crew handled separately, story detail)
- credit check: 3 request(s) — 0 yes, 0 part, 3 no
- credit check reopened: "Rapier and pistol" — "Rapier" no longer answers it (the row stays); the call says the sheet does not do it: no pistol attack; only rapier and kick
- credit check reopened: "kicks barrels" — "Kick" no longer answers it (the row stays); the call says the sheet does not do it: no barrel kicking or object interaction
- sort: 3 requests need a row and the catch-up call takes two — not reached: "kicks barrels"
- repair: 2 clause(s) with no row — "swings on ropes", "Rapier and pistol"; one targeted call with the sheet as context
- repair answer: attacks 1, saves 0, traits 1, reactions 0, answered [], unplaced []
- repaired sheet: 3 attack row(s), 0 save, 1 trait(s), 0 reaction(s); 0 clause(s) unplaced
- audit defect: Traits/"Reads the Guard" [model-written] medium undelivered — Swings on Ropes claims she uses the terrain, but Reads the Guard only triggers on Prone/below/flanked conditions and never interacts with rope, rigging, height, or elevation other than 'stands below her,' which itself has no elevation tracking in the block. — Give the trait an elevation/terrain trigger tied to the rigging fiction, or state ex
- audit defect: Traits/"Reads the Guard" [model-written] high untrackable — The trigger 'stands below her' requires knowing relative elevation between two creatures on a grid that tracks no height, so the GM cannot determine at the table whether the condition is met. — Replace the elevation clause with a condition the grid can express, such as the target being smaller than Iress or occupying a lower elevation band stat
- audit defect: Traits/"Swings on Ropes" [model-written] medium other — The trait grants wall-and-ceiling movement but never defines what counts as a rope, rigging, or similar handhold, so the GM must improvise whether any given terrain feature qualifies. — Add an explicit qualifier, such as 'a rope or rigging fixed at two points,' so the GM can adjudicate eligibility from the battle map. (about: "While Iress is within
- audit defect: Actions/"Rapier" [model-written] medium weak — The Rapier rider grants Advantage on the next attack, but Multiattack already lets Iress make three attacks in the same turn, so the grant fires only for attacks made later in the same Multiattack or on a turn she is not attacking, making it dead in practice. — Either move the Advantage to the first attack of the next turn (a setup attack) or make the rider
- audit defect: Actions/"Kick" [model-written] medium other — Kick knocks targets Prone with no size or condition restriction, and nothing in the block says it cannot affect a target larger than Iress, so a GM must decide whether a Huge creature can be kicked off its feet with no rules support. — State the size limit explicitly (e.g., 'a Medium or smaller target') so the GM need not invent one. (about: "the target has 
- [judge] 3 request(s): 1 yes, 1 part, 1 no
- [judge] "Rapier and pistol" — part (Rapier and Pistol) — missing: pistol lacks a ranged attack [engine: answered (Rapier and Pistol)]
- [judge] "swings on ropes" — yes (Swings on Ropes) [engine: answered (Swings on Ropes)]
- [judge] "kicks barrels" — no — missing: kicking barrels or similar object tricks [engine: open]

---

## gm40/28 r3 · Madame Zolga — CR 8

**Input:** `name: Madame Zolga | fortune teller. legendary actions: 3. can reroll one attack against her per round. casts hold person and mirror image. immune to charm | role: caster`

```
Madame Zolga
Medium humanoid, neutral
Armor Class

15

Hit Points: 

135 (30d8)

Speed: 

30 ft.

STR	DEX	CON	INT	WIS	CHA


9 (-1)

	

14 (+2)

	

11 (+0)

	

18 (+4)

	

12 (+1)

	

11 (+0)

Skills: 

Arcana +7, Perception +4

Saving Throws: 

INT +7, WIS +4

Condition Immunities: 

charmed

Senses: 

passive Perception 14

Languages: 

Common and any three languages

Challenge

8 (3,900 XP)

Proficiency Bonus:

+3

Legendary Actions.Madame Zolga can take 3 legendary actions, choosing from the options on her sheet, and only one legendary action at a time, regaining expended legendary actions at the start of her turn.
Misty Step (3/Day) (Bonus Action).Madame Zolga casts Misty Step, using the same spellcasting ability as Spellcasting.
Protective Magic (3/Day) (Reaction).When Madame Zolga is hit by an attack roll, Madame Zolga casts Shield in response, gaining a +5 bonus to AC until the start of its next turn, including against the triggering attack.

Actions
Multiattack: Madame Zolga makes three Arcane Burst attacks. It can replace one attack with a use of Face-Down Card.
Arcane Burst: Melee or Ranged Spell Attack: +7 to hit, reach 5 ft. or range 120 ft., one target. Hit: 17 (3d8 + 4) force damage.
Spellcasting: Madame Zolga casts one of the following spells, using Intelligence as the spellcasting ability (spell save DC 15): - At will: Detect Magic, Light, Mage Armor, Mage Hand, Prestidigitation
2/day each: Fireball, Invisibility
1/day each: Cone of Cold, Fly, Hold Person, Mirror Image
Face-Down Card: One creature within 60 feet must succeed on a DC 15 Wisdom saving throw or be charmed until the end of its next turn.
```

- sort: "legendary actions: 3" — needs a row (no legendary action ability on sheet)
- sort: "casts hold person and mirror image" — already on the sheet as "Spellcasting" (spellcasting lists hold person and mirror image)
- credit check: 3 request(s) — 0 yes, 1 part, 2 no
- credit check reopened: "can reroll one attack against her per round" — "Face-Down Card" no longer answers it (the row stays); the call says the sheet does not do it: reroll one attack against her per round
- repair: 2 clause(s) with no row — "legendary actions: 3", "can reroll one attack against her per round"; one targeted call with the sheet as context
- repair answer: attacks 0, saves 0, traits 1, reactions 0, answered [], unplaced []
- repaired sheet: 1 attack row(s), 0 save, 1 trait(s), 0 reaction(s); 0 clause(s) unplaced
- audit defect: Actions/"Face-Down Card" [model-written] high undelivered — The row was written to deliver a reroll on attacks against her, but it only charms and provides no reroll or defensive benefit, making it not worth spending an attack to replace while it also falls short of the ask. — Replace the charm payload with an effect that imposes Disadvantage on attacks against her or grants her a reroll/redirect, match
- audit defect: Traits/"Legendary Actions" [model-written] high dead_reference — The trait states she has legendary actions but no legendary action options are listed anywhere on the sheet, so the trait cannot be used; it is a dead reference to a missing options list. — Add the legendary action option entries (e.g., Attack, Cast a Spell, Misty Step) referenced by the trait. (about: "can take 3 legendary actions, choosi
- [judge] 3 request(s): 2 yes, 0 part, 1 no
- [judge] "legendary actions: 3" — yes (Legendary Actions) [engine: answered (Legendary Actions)]
- [judge] "can reroll one attack against her per round" — no — missing: reroll one attack against her per round [engine: open]
- [judge] "casts hold person and mirror image" — yes (Spellcasting) [engine: answered (Spellcasting)]

---

## base/04 r3 · Passing Bell Ringer — CR 3

**Input:** `a chapel bell-ringer's ghost that tolls for the dying`

```
Passing Bell Ringer

Medium Undead, Neutral

AC 11
Initiative +1 (11)

HP 45 (10d8)

Speed 5 ft., Fly 40 ft. (hover)

MOD
SAVE
STR
7
-2
-2
INT
10
+0
+0
MOD
SAVE
DEX
13
+1
+1
WIS
12
+1
+1
MOD
SAVE
CON
10
+0
+0
CHA
17
+3
+3

Skills Perception +3, Stealth +5

Resistances Acid, Bludgeoning, Cold, Fire, Lightning, Piercing, Slashing, Thunder

Immunities Necrotic, Poison; Charmed, Exhaustion, Frightened, Grappled, Paralyzed, Petrified, Poisoned, Prone, Restrained

Senses darkvision 60 ft.; Passive Perception 13

Languages Common plus one other language

CR 3 (XP 700; PB +2)

Traits

Death-Bell Toll. When the bell ringer damages another creature, it can choose that creature as its quarry, replacing any earlier one. The bell ringer knows the direction and distance to its quarry as long as the two of them are on the same plane of existence.

Ethereal Sight. The bell ringer can see 60 feet into the Ethereal Plane when it is on the Material Plane.

Incorporeal Movement. The bell ringer can move through other creatures and objects as if they were Difficult Terrain. It takes 5 (1d10) Force damage if it ends its turn inside an object.

Actions

Multiattack. The bell ringer makes two Withering Touch attacks. It can replace one attack with a use of Toll of Passage.

Withering Touch. Melee Attack Roll: +5, reach 5 ft. 19 (3d10 + 3) Necrotic damage.

Toll of Passage. Dexterity Saving Throw: DC 13, each creature in a 30-foot Emanation originating from the bell ringer. Failure: 10 (3d6) Bludgeoning damage, and the target has the Prone condition. Success: Half damage only.

Horrific Visage. Wisdom Saving Throw: DC 13, each creature in a 60-foot Cone that can see the bell ringer and isn't an Undead. Failure: 10 (2d6 + 3) Psychic damage, and the target has the Frightened condition until the start of the bell ringer's next turn. Success: The target is immune to this ghost's Horrific Visage for 24 hours.

Possession (Recharge 6). Charisma Saving Throw: DC 13, one Humanoid the bell ringer can see within 5 feet. Failure: The target is possessed by the bell ringer; the bell ringer disappears, and the target has the Incapacitated condition and loses control of its body. The bell ringer now controls the body, but the target retains awareness. The bell ringer can't be targeted by any attack, spell, or other effect, except ones that specifically target Undead. The bell ringer's game statistics are the same, except it uses the possessed target's Speed, as well as the target's Strength, Dexterity, and Constitution modifiers.
The possession lasts until the body drops to 0 Hit Points or the bell ringer leaves as a Bonus Action. When the possession ends, the bell ringer appears in an unoccupied space within 5 feet of the target, and the target is immune to this ghost's Possession for 24 hours. Success: The target is immune to this ghost's Possession for 24 hours.

Etherealness. The bell ringer casts the Etherealness spell, requiring no spell components and using Charisma as the spellcasting ability. The bell ringer is visible on the Material Plane while on the Border Ethereal and vice versa, but it can't affect or be affected by anything on the other plane.

✏️
Edit
📁
Move to folder
⚔️
Use in Encounter
👤
Create NPC
🔄
Regenerate
📤
Export
🗑️
Delete
```

- credit check: 1 request(s) — 0 yes, 0 part, 1 no
- credit check reopened: "tolls for the dying" — "Toll of Passage" no longer answers it (the row stays); the call says the sheet does not do it: The monster is not tied to dying creatures at all; its bell tolls damage creatures in a burst and marks a quarry, not the dying.
- repair: 1 clause(s) with no row — "tolls for the dying"; one targeted call with the sheet as context
- authored trait refused: "Toll for the Dying" — a trait is not a save — the save form takes stat, target and effect as fields and the engine renders the sentence; the clause folds to description
- repair answer: attacks 0, saves 0, traits 0, reactions 0, answered [], unplaced ["description:tolls for the dying"]
- repair: the answer held no rows — the clauses stay unplaced
- audit defect: Traits/"Death-Bell Toll" [catalog] medium undelivered — The trait is named for a bell that tolls for the dying, but it only marks whoever the ringer happens to damage, delivering no bell, no sound, and no dying-quarry mechanic. — Reword the trigger so the quarry is the creature the ringer's toll or touch actually marks, tying the tracking to the bell imagery rather than to any damage. (about: "When the 
- audit defect: Actions/"Toll of Passage" [model-written] medium weak — The toll knocks targets Prone, but the bell ringer is an incorporeal hovering spirit whose quarry is a creature it damages with Necrotic touch — Prone on the ringer's own emanation does nothing for a flier that never closes to melee reach. — Replace the Prone payload with an effect the hovering ringer can actually exploit, such as slowing or deafen
- audit defect: Actions/"Toll of Passage" [model-written] low other — A toll of a bell is a sound directed outward, but the entry renders it as an Emanation that ignores the bell's own body — the mechanic describes a burst, not a toll ringing for the dying. — Reframe the area to match a bell's tolling (e.g., an effect that spreads from the bell as sound), keeping the same targets and timing. (about: "each creature in a
- [judge] 1 request(s): 1 yes, 0 part, 0 no
- [judge] "tolls for the dying" — yes (Toll of Passage) [engine: open]

---

## base/05 r3 · Air Elemental — CR 5

**Input:** `name: Air Elemental | that carries stolen voices`

```
Air Elemental

Large Elemental, Neutral

AC 15
Initiative +5 (15)

HP 90 (12d10 + 24)

Speed 10 ft., Fly 90 ft. (hover)

MOD
SAVE
STR
14
+2
+2
INT
6
-2
-2
MOD
SAVE
DEX
20
+5
+5
WIS
10
+0
+0
MOD
SAVE
CON
14
+2
+2
CHA
6
-2
-2

Skills Athletics +5, Perception +3

Resistances Bludgeoning, Lightning, Piercing, Slashing

Immunities Poison, Thunder; Exhaustion, Grappled, Paralyzed, Petrified, Poisoned, Prone, Restrained, Unconscious

Senses darkvision 60 ft.; Passive Perception 13

Languages Primordial (Auran)

CR 5 (XP 1,800; PB +3)

Traits

Stolen Voices. When the elemental reduces a creature to 0 Hit Points, the elemental absorbs the dying creature's last breath into its howling body, so that its own voice echoes with that creature's stolen voice for as long as the elemental lives.

Cage of Last Breaths. When a creature dies within 10 feet of the elemental, the elemental regains 9 (2d8) Hit Points, and its Thunderous Slam deals an extra 9 (2d8) Thunder damage until the end of its next turn.

Air Form. The elemental can enter a creature's space and stop there. It can move through a space as narrow as 1 inch without expending extra movement to do so.

Actions

Multiattack. The elemental makes two Thunderous Slam attacks. It can replace one attack with a use of Howling Engulfment.

Thunderous Slam. Melee Attack Roll: +8, reach 10 ft. 14 (2d8 + 5) Thunder damage.

Howling Engulfment. Dexterity Saving Throw: DC 13, one creature within 10 feet. Failure: The target is pulled up to 5 feet straight toward the air elemental, and the target has the Restrained condition until the end of its next turn.

Whirlwind (Recharge 4-6). Strength Saving Throw: DC 13, one Medium or smaller creature in the elemental's space. Failure: 24 (4d10 + 2) Thunder damage, and the target is pushed up to 20 feet straight away from the elemental and has the Prone condition. Success: Half damage only.

✏️
Edit
📁
Move to folder
⚔️
Use in Encounter
👤
Create NPC
🔄
Regenerate
📤
Export
🗑️
Delete
```

- credit check: 1 request(s) — 0 yes, 0 part, 1 no
- credit check reopened: "carries stolen voices" — "Howling Engulfment" no longer answers it (the row stays); the call says the sheet does not do it: No stolen or captured voices; the statblock only has thunder damage and a healing/damage trait tied to nearby deaths.
- repair: 1 clause(s) with no row — "carries stolen voices"; one targeted call with the sheet as context
- repair answer: attacks 0, saves 0, traits 1, reactions 0, answered [], unplaced []
- repaired sheet: 1 attack row(s), 0 save, 1 trait(s), 0 reaction(s); 0 clause(s) unplaced
- audit defect: Traits/"Stolen Voices" [model-written] high undelivered — The absorbed voice is pure flavor with no rules effect, so the trait answers nothing a GM can adjudicate at the table. — Give the stored voice a concrete, trackable mechanical consequence or remove the trait's duplicate of Cage of Last Breaths' death trigger. (about: "so that its own voice echoes with that creature's stolen voice for as long as t
- audit defect: Traits/"Stolen Voices" [model-written] medium other — Stolen Voices and Cage of Last Breaths both trigger off a nearby creature's death/reduction to 0 HP and both express 'stolen breaths', making them redundant entries competing for the same fiction. — Merge the two: keep one death-triggered trait that grants both the heal and the stolen voice rider. (about: "When the elemental reduces a creature to 0 H
- [judge] 1 request(s): 1 yes, 0 part, 0 no
- [judge] "carries stolen voices" — yes (Stolen Voices) [engine: answered (Stolen Voices)]

---

## base/08 r3 · Lashed Siege-Golem — CR 8

**Input:** `a siege-engine golem of lashed timber that shoulders through walls`

```
Lashed Siege-Golem

Huge Construct, Unaligned

AC 15
Initiative -1 (9)

HP 152 (16d12 + 48)

Speed 30 ft.

MOD
SAVE
STR
20
+5
+8
INT
6
-2
-2
MOD
SAVE
DEX
8
-1
-1
WIS
10
+0
+0
MOD
SAVE
CON
16
+3
+6
CHA
4
-3
-3

Skills Athletics +8, Perception +3

Immunities Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned

Senses darkvision 60 ft.; Passive Perception 13

Languages Understands the languages of its creator but can't speak

CR 8 (XP 3,900; PB +3)

Traits

Siegebreaker Frame. The siege-golem can move through nonmagical walls and other barriers of stone, wood, or earth as though they were Difficult Terrain, leaving a breach in its wake.

Unstoppable Lurch. The siege-golem ignores Difficult Terrain, and it can move through the space of any creature smaller than Huge without squeezing, paying no extra movement and never provoking Opportunity Attacks.

Immutable Form. The siege-golem can't shape-shift.

Magic Resistance. The siege-golem has Advantage on saving throws against spells and other magical effects.

Actions

Multiattack. The siege-golem makes two Ram-Timber attacks.

Ram-Timber. Melee Attack Roll: +8, reach 10 ft. 27 (5d8 + 5) Bludgeoning damage.

Breaching Lurch (Recharge 5-6). Strength Saving Throw: DC 16, each creature in a 30-foot-long, 5-foot-wide Line. Failure: The target is pushed up to 10 feet straight away from Siege-Golem, and the target has the Prone condition.

✏️
Edit
📁
Move to folder
⚔️
Use in Encounter
👤
Create NPC
🔄
Regenerate
📤
Export
🗑️
Delete
```

- credit check: 1 request(s) — 0 yes, 0 part, 1 no
- credit check reopened: "shoulders through walls" — "Breaching Lurch" no longer answers it (the row stays); the call says the sheet does not do it: No wall-breaching or structure damage; Breaching Lurch only pushes creatures and knocks them prone
- repair: 1 clause(s) with no row — "shoulders through walls"; one targeted call with the sheet as context
- repair answer: attacks 0, saves 0, traits 1, reactions 0, answered [], unplaced []
- repaired sheet: 1 attack row(s), 0 save, 1 trait(s), 0 reaction(s); 0 clause(s) unplaced
- audit defect: Traits/"Siegebreaker Frame" [model-written] high wording — Unstoppable Lurch already states the golem ignores Difficult Terrain, making the wall-passage clause of Siegebreaker Frame mechanically redundant and the two traits redundant. — Have Siegebreaker Frame grant plain passage through such barriers (a distinct, non-Difficult-Terrain movement) so the wall-shouldering survives independently of the Diff
- audit defect: Traits/"Siegebreaker Frame" [model-written] high other — The breach is asserted but neither its size, whether it persists, nor what it costs to create is defined, so a GM has no rule for the hole the golem leaves. — Define the breach as a persistent opening the golem's size (or a stated dimension) that remains after it passes. (about: "leaving a breach in its wake")
- audit defect: Traits/"Unstoppable Lurch" [model-written] medium other — A creature that walks through other creatures' spaces without squeezing uses the swarm spatial rules on a Construct not typed as a swarm, contradicting its type's expected body occupancy. — Limit the clause to pushing past a creature or shoving it aside rather than occupying its space. (about: "can move through the space of any creature smaller t
- audit defect: Actions/"Breaching Lurch" [model-written] high other — The save has no stated trigger (is it an Action? Bonus Action?) and the line's origin/direction is undefined, referring to 'Siege-Golem' as if it were a token on the map. — State the action cost and origin the line emanates from, and use the creature's ordinary name for the direction reference. (about: "The target is pushed up to 10 feet straight aw
- audit defect: Actions/"Breaching Lurch" [model-written] medium undelivered — The signature 'shoulders through walls' action deals no damage and only nudges creatures 10 feet and Prone, giving no breach or wall-opening payload the fiction promises. — Add a breach/terrain-opening clause (or damage to structures and creatures in the line) so the action delivers the wall-shouldering it is named for. (about: "The target i
- [judge] 1 request(s): 1 yes, 0 part, 0 no
- [judge] "shoulders through walls" — yes (Siegebreaker Frame) [engine: answered (Siegebreaker Frame)]

---

## base/17 r3 · Pit Fiend — CR 20

**Input:** `name: Pit Fiend | who collects the oaths of dying knights`

```
Pit Fiend

Large Fiend, Lawful Evil

AC 21
Initiative +2 (12)

HP 337 (27d10 + 189)

Speed 30 ft., Fly 60 ft. (hover)

MOD
SAVE
STR
26
+8
+8
INT
22
+6
+6
MOD
SAVE
DEX
14
+2
+8
WIS
18
+4
+10
MOD
SAVE
CON
24
+7
+7
CHA
24
+7
+7

Skills Perception +10, Persuasion +19

Resistances Cold

Immunities Fire, Poison; Poisoned

Senses darkvision 120 ft.; Passive Perception 20

Languages Infernal; telepathy 120 ft.

CR 20 (XP 25,000; PB +6)

Traits

Oath Harvest. When a creature within 60 feet of the pit fiend drops to 0 Hit Points, the pit fiend gathers the broken oath of the fallen creature, regaining Hit Points as the vow is torn loose and burned into its cinderscale hide.

Legendary Resistance (3/Day). If the pit fiend fails a saving throw, it can choose to succeed instead.

Diabolical Restoration. If the pit fiend dies outside the Nine Hells, its body disappears in sulfurous smoke, and it gains a new body instantly, reviving with all its Hit Points somewhere in the Nine Hells.

Fear Aura. The pit fiend emanates an aura in a 20-foot Emanation while it doesn't have the Incapacitated condition. Wisdom Saving Throw: DC 21, any enemy that starts its turn in the aura. Failure: The target has the Frightened condition until the start of its next turn. Success: The target is immune to this pit fiend's aura for 24 hours.

Magic Resistance. The pit fiend has Advantage on saving throws against spells and other magical effects.

Actions

Multiattack. The pit fiend makes one Bite attack, two Devilish Claw attacks, and one Fiery Mace attack. It can replace one attack with a use of Abyssal Ash Brand.

Bite. Melee Attack Roll: +14, reach 10 ft. 18 (3d6 + 8) Piercing damage. If the target is a creature, it must make the following saving throw. Constitution Saving Throw: DC 21. Failure: The target has the Poisoned condition. While Poisoned, the target can't regain Hit Points and takes 21 (6d6) Poison damage at the start of each of its turns, and it repeats the save at the end of each of its turns, ending the effect on itself on a success. After 1 minute, it succeeds automatically.

Fiery Mace. Melee Attack Roll: +14, reach 10 ft. 22 (4d6 + 8) Force damage plus 21 (6d6) Fire damage.

Devilish Claw. Melee Attack Roll: +14, reach 10 ft. 26 (4d8 + 8) Necrotic damage.

Abyssal Ash Brand. Charisma Saving Throw: DC 21, one creature within 60 feet. Failure: 28 (8d6) Fire damage, and the target is cursed. While cursed, the target can't regain Hit Points.

Hellfire Spellcasting (Recharge 4-6). The pit fiend casts Fireball (level 5 version) twice, requiring no Material components and using Charisma as the spellcasting ability (spell save DC 21). It can replace one Fireball with Hold Monster (level 7 version) or Wall of Fire.

Reactions

Sulfurous Reek. Trigger: The pit fiend takes damage from a melee attack. Response—Constitution Saving Throw: DC 21, the triggering creature. Failure: The target has the Poisoned condition until the end of its next turn. Success: The creature is immune to this effect for the next hour.

✏️
Edit
📁
Move to folder
⚔️
Use in Encounter
👤
Create NPC
🔄
Regenerate
📤
Export
🗑️
Delete
```

- credit check: 1 request(s) — 0 yes, 0 part, 1 no
- credit check reopened: "collects the oaths of dying knights" — "Sulfurous Reek" no longer answers it (the row stays); the call says the sheet does not do it: No oath-collecting mechanic; nothing involves oaths, dying creatures, or knights.
- repair: 1 clause(s) with no row — "collects the oaths of dying knights"; one targeted call with the sheet as context
- repair answer: attacks 0, saves 0, traits 1, reactions 0, answered [], unplaced []
- repaired sheet: 1 attack row(s), 0 save, 1 trait(s), 0 reaction(s); 0 clause(s) unplaced
- audit defect: Traits/"Oath Harvest" [model-written] high open_ended — The trait states the fiend regains Hit Points but never says how many, leaving the GM with no number to apply. — State the amount of Hit Points regained (a flat value or dice). (about: "the pit fiend gathers the broken oath of the fallen creature, regaining Hit Points as the vow is torn loose and burned into its cinderscale hide")
- audit defect: Actions/"Abyssal Ash Brand" [catalog] high open_ended — The curse is never given a duration, an end condition, or a repeat save, so the no-healing state has no rules-legal exit. — Give the curse a fixed duration or a recurring save to end it. (about: "the target is cursed. While cursed, the target can't regain Hit Points")
- audit defect: Reactions/"Sulfurous Reek" [model-written] medium undelivered — The reaction is named for reeking sulfur and is the row written to express oath-collecting, but its rules are a plain melee retributive Poisoning with no oath, vow, or collection anywhere in the text. — Rewrite the reaction so its trigger or effect actually touches an oath, vow, or dying creature. (about: "The target has the Poisoned condit
- [judge] 1 request(s): 1 yes, 0 part, 0 no
- [judge] "collects the oaths of dying knights" — yes (Oath Harvest) [engine: mismatch (Oath Harvest)]
