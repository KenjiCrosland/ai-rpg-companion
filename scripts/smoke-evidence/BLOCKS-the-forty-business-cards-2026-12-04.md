# Smoke: batch (2026-12-04T17-14-46)

- 01 Old Marta — ok, signature: library, 2s
- 02 Sergeant Dunmore — ok, signature: library, 2s
- 03 Yx'theral — ok, signature: library, 2s
- 04 Tobias Crane — ok, signature: library, 1s
- 05 Butcher of Karrow — ok, signature: library, 2s
- 06 Nib — ok, signature: library, 3s
- 07 Brannoc Emberwrought — ok, signature: library, 2s
- 08 Whisperclaw — ok, signature: library, 2s
- 09 Korrak Stormhide — ok, signature: library, 3s
- 10 Vowbreaker — ok, signature: library, 2s
- 11 Mordraxis Fenn — ok, signature: library, 3s
- 12 Ogre — ok, signature: library, 2s
- 13 Emberspit Broodspider — ok, signature: library, 2s
- 14 Mimic — ok, signature: library, 2s
- 15 Old Greymaw — ok, signature: dropped, 1s
- 16 Gelatinous Cube — ok, signature: library, 2s
- 17 Young Black Dragon — ok, signature: dropped, 2s
- 18 Rook Hasket — ok, signature: library, 2s
- 19 Warden Halvek — ok, signature: dropped, 2s
- 20 Lady in the Reeds — ok, signature: library, 2s
- 21 Gorrak Splitjaw — ok, signature: dropped, 2s
- 22 Scroll-Fed Familiar — ok, signature: library, 1s
- 23 Captain Iress Vane — ok, signature: dropped, 2s
- 24 Crevassal — ok, signature: library, 2s
- 25 Grumm — ok, signature: library, 2s
- 26 Sanguine Trailing Vine — ok, signature: library, 2s
- 27 Vowbound Rider — ok, signature: library, 1s
- 28 Madame Zolga — ok, signature: library, 2s
- 29 Slagbound Crucible — ok, signature: library, 2s
- 30 Cliffwing Outrider — ok, signature: library, 1s
- 31 Skarn Vael — ok, signature: dropped, 1s
- 32 Drowned Shade — ok, signature: library, 2s
- 33 Weeping Icon — ok, signature: library, 2s
- 34 Skeleton Archer Captain — ok, signature: dropped, 1s
- 35 Throatsworn Initiate — ok, signature: library, 2s
- 36 Dunegorge — ok, signature: library, 2s
- 37 Hat-Thief Monkey — ok, signature: dropped, 2s
- 38 Hollow King — ok, signature: library, 1s
- 39 Sovereign Bog Toad — ok, signature: dropped, 2s
- 40 Mayor Fitch — SKIPPED — the CR the user did not set is rolled locally (rollRandomCR) and lands in the route prompt, signature: —, undefineds

---

## 01. Old Marta — CR 3

**Input:** `name: Old Marta | innkeeper, retired adventurer, keeps a crossbow under the bar`
**Donor:** skirmisher-3-archer -> CR 3
**Signature:** library

### Block
```
Old Marta

Medium Humanoid, Neutral Good

AC 15
Initiative +3 (13)

HP 60 (11d8 + 11)

Speed 30 ft.

MOD
SAVE
STR
11
+0
+0
INT
15
+2
+2
MOD
SAVE
DEX
16
+3
+5
WIS
14
+2
+2
MOD
SAVE
CON
13
+1
+1
CHA
15
+2
+2

Skills Perception +4, Stealth +5

Senses Passive Perception 14

Languages Common

CR 3 (XP 700; PB +2)

Traits

Behind the Bar. Marta ignores Difficult Terrain, and Opportunity Attacks against it are made with Disadvantage.

Actions

Multiattack. Marta makes two attacks, using Crossbow or Kettle Bash in any combination. It can replace one attack with a use of Named Warning.

Kettle Bash. Melee Attack Roll: +5, reach 5 ft. 12 (2d8 + 3) Bludgeoning damage.

Crossbow. Ranged Attack Roll: +5, range 80/320 ft. 7 (1d8 + 3) Piercing damage, and Marta has Advantage on its next attack roll against the target before the end of its next turn.

Named Warning. Wisdom Saving Throw: DC 12, one creature within 60 feet. Failure: The target has the Frightened condition until the end of Marta's next turn. If the target was already Frightened by this ability, it also takes 11 (2d10) Psychic damage.

Bonus Actions

Fleet Agility. Marta takes the Dash or Disengage action.

📁
Move to folder
👤
Create NPC
🔄
Regenerate
🗑️
Delete
```

### Trace
```
[harness] restored 0 taken name(s) the recording carried
[path] refused: class receipt "retired adventurer" names no class and is not in the head clause ("Old Marta innkeeper")
[path] homebrew — "innkeeper, retired adventurer" (call)
[route] skirmisher-archer type=Humanoid mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: on the GM's own words "keeps a crossbow under the bar" | is_a_swarm: the call reads none in these words | skirmisher-archer: ✓ ("keeps a crossbow under the bar") | skirmisher-archer: key "crossbow" (class noun)
[concept] name: "Old Marta" — the Name field, beside a description; the field is the fact, the call is not asked
[concept] resolve: archetype=skirmisher type=Humanoid typeFrom=the route call themes=armed/forged mind=sapient style=archer energy=— mix=physical identity=✓ lore=✓
[concept] name: provided "Old Marta"
[concept] mechanics: none claimed
[concept] signature elements: the crossbow under the bar [object] | holds the room with furniture and angles, never out in the open [behavior] | won't break when bloodied — falls back to the cellar stair and holds it [behavior]
[concept] identity: Old Marta opens a fight from behind her own bar, dropping one hand below the counter for the crossbow she keeps loaded and using the furniture and the room's angles as cover while she works the bolt. Every round she keeps the counter between herself and the nearest blade, firing and shifting, and she is not above a shouted warning or a hot kettle to buy the second it takes to reload; bloodied, she does not break — she retreats to the cellar door, holds the stair, and makes the last shots count. She has buried better adventurers than this and shoots like a woman who has already decided how the story ends.
[concept] lore: Old Marta hung up her adventuring gear years ago and bought a failing roadhouse, and she wants only to keep her hearth, her regulars, and her cellar-stock out of the hands of whatever trouble walks through her door — but she has kept the crossbow under the bar loaded all these years, just in case.
[reskin] mind tier held: WIS stays 14 against "formidable" — the card's save DC 12 derives from WIS 14 and from no physical score
[reskin] mind tier: INT 11 -> 15 — the call read this creature as capable at CR 3
[reskin] mind tier: CHA 11 -> 15 — the call read this creature as capable at CR 3
[reskin] donor: skirmisher-3-archer -> CR 3
[reskin] seats: action <- "holds the room with furniture and angles, never out in the open" | trait <- "the crossbow under the bar"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] repair round 1: 2 defect(s) — "Shouted Warning" deals Psychic but this creature is declared fully physical — use Bludgeoning, Piercing, or Slashing | "Shouted Warning" deals Psychic on a Humanoid whose concept names no Psychic — a name is not a warrant; use a physical type
[reskin] named parts: Crossbow (slot, ranged) — the user's words, the engine's numbers
[reskin] named parts landed: 1 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] features: Vex on Crossbow — the feature table, no call
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] proper noun: "Old Marta" — the Name field is a person, not a kind (no print match, no article in the words)
[reskin] inline declared: "Marta" — the call's own answer (person), built from the name
[reskin] inline form: "Marta" — the model's own reading of the name
[reskin] the sheet's declared ask: none — the route call named no mechanic
[reskin] lacks asked: nothing taken away
[reskin] the clause is its own quote: trigger "at_will" stands on "keeps a crossbow under the bar" — the call offered no separate quote and needs none (1b)
[reskin] the clause is its own quote: limit "at_will" stands on "keeps a crossbow under the bar" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "Old Marta — innkeeper" -> has (descriptive), head | "retired adventurer" -> has (descriptive) | "keeps a crossbow under the bar" -> has (mechanical) [asked: at_will/at_will/attack]
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (2 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "Marta levels her crossbow on a creature she can see and calls out her " names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "Marta reads a room the way she once read a monster's lair: at the star" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 27 of 27 answered; not true of this body: shield-bash, random-ray, spew, snare-bolt, coating, phase-slip, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, uncanny-sense, marking-light, warded-mending, gaze-aura, blurred-form, death-burst, kill-denial, hook-rider, life-drain
[reskin] signature idea (action): "Marta levels her crossbow on a creature she can see and calls out her warning — a bystander's life, a standing debt, an old scar named aloud — and the target must succeed on a Wisdom saving throw or be Frightened of her until the end of its next turn, its nerve failing at the exact moment she needs to work the bolt." [action/save/condition] [family: mark] — menu: throw-retrieve, lure, ground-burst, sensory-strike, disarm, thrown-burst-seed, pacify, escalating-dread, terror-pulse, push-prone, reveal (+ shelf: delayed-brand, patient-defense, second-wind, aggro-curse, self-invisibility, focus, feint-slip, snap-shot, riposte, answering-strike, affliction, contagion, charge-push, pounce, isolation, bolt-mark)
[reskin] composed candidates: none action — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: lure (save/condition), sensory-strike (save/condition), pacify (save/condition)
[reskin] classification handed to the fit call: shape=attack when=at_will often=at_will
[reskin] word match declined by the call: lure, sensory-strike, pacify, terror-pulse — the key word does not mean the mechanic here
[reskin] pick kept on the GM's own words: action — "escalating-dread" has no key-table verb, but the call quotes "old marta innkeeper retired adventurer keeps a crossbow under the bar" from the description
[reskin] value check: "Named Warning" EV 7.6 vs floor 5.7 (one attack of 2) — dice 6 → 11
[reskin] signature template: escalating-dread -> Actions/"Named Warning" ("She names an old scar aloud and the target must succeed on a Wisdom saving throw [shape fit, no verb match]")
[reskin] trait gated by AC: "guarded-stance" is off the menu — AC 15 already beats print's 13 at CR 3, and print ships no persistent Disadvantage-to-be-hit trait (0 of 329)
[reskin] menu pruned: trait — guarded-stance (the sheet cannot render them)
[reskin] signature idea (trait): "Marta reads a room the way she once read a monster's lair: at the start of each of her turns, she knows the position of every creature within the room that she can hear or see, even behind total cover or around corners she has worked before, and she cannot be surprised while she is behind her own bar." [trait/always/defense] [family: payoff] — menu: phobia, bloodied-fury, blood-frenzy, pack-tactics, berserk, shielded-mind, evasion, relentless-pursuit, bound, relic-object, guarded-stance, undead-fortitude, mimicry, truth-aura, fear-aura, assassinate
[reskin] composed candidates: none trait — the payoff family composes a rider and this is the trait seat
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does defense; leading: bloodied-fury (always/defense), shielded-mind (always/defense), evasion (always/defense)
[reskin] classification handed to the fit call: shape=attack when=at_will often=at_will
[reskin] word match declined by the call: bloodied-fury, relic-object, evasion, shielded-mind — the key word does not mean the mechanic here
[reskin] closest refused: trait — "guarded-stance" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: grants awareness of hidden creatures' positions and immunity to being )
[reskin] seat answered, but: the call said "Marta reads a room the way she once read a monster's lair: at the start of each of her turns, she knows the position of " is carried by "Lair-Reader's Eye", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("grants awareness of hidden creatures' positions and immunity to being ") and wrote a trait instead: "Lair-Reader's Eye" -> Traits. At the start of each of its turns, while it is not Surprised, Marta knows the position of every creature within the room
[reskin] authored row numbers: "Lair-Reader's Eye" — the call declared 0 number(s) promised
[reskin] free signature row: "Lair-Reader's Eye" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Lair-Reader's Eye" ("Marta reads a room the way she once read a monster's lair: at the start of each of her turns, she knows the position of every creature within the room that she  [authored: the catalog held no shape for it]")
[reskin] credit check: 1 request(s) — 1 yes, 0 part, 0 no
[reskin] weapons answered: Hot Kettle = none; Crossbow = crossbow; Shouted Warning = none
[reskin] weapon table: "Crossbow" — a launcher, never thrown, range 80/320
[reskin] name-canon stands down: the path answered homebrew on "innkeeper, retired adventurer" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] multiattack replacement clause: It can replace one attack with a use of Named Warning.
[reskin] free-row budget by card size: CR 3 sits in band 3-5, where print runs 2-5 rows (p20-p90, Multiattack excluded); this card already carries 5 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 0) — "Lair-Reader's Eye" [no template]
[reskin] ask vs row ok: "keeps a crossbow under the bar" -> "Crossbow" — trigger at_will, limit at_will
[reskin] lint actuator: dropped "Lair-Reader's Eye" — its only sentence minted "surprised"
[reskin] lint: 0 findings
[reskin] name check asked: 3 row(s) the model named: "Behind the Bar", "Hot Kettle", "Named Warning"
[reskin] name check: "Behind the Bar" promises protection — no mismatch the engine can confirm
[reskin] name check: "Hot Kettle" promises damage, says damage ("Hot", Fire) — no mismatch the engine can confirm
[reskin] name check: "Named Warning" promises condition (Frightened) — no mismatch the engine can confirm
audit finding below confidence gate: Named Warning A retired innkeeper who 'keeps a crossbow under the bar' has a 60-foot-range, non-visual, named verbal warning that only one creature can hear; nothing in the trait or flavor establishes a means of being heard at 60 feet across a room, and the ability's name implies a spoken warning that should plausibly affect nearby creatures or require line of sight/communication, but no such condition is stated, so the GM cannot adjudicate whether an unseen or deafened target is affected.
audit finding below confidence gate: Named Warning The only damage in the row requires the target to already be Frightened by this same ability, which cannot happen on the first use and only on a second use; on a solo creature the row's damage is dead on first use and requires the GM to remember a prior-turn condition the block gives no tracker for, making the row a no-damage Frightened nuisance most turns.
[reskin] audit: [Behind the Bar: The trait refers to Marta in the t… Attacks against it are made with Disadvantage."), Crossbow: This clause makes the Crossbow self-link…nst the target before the end of its next turn."), Named Warning: The Frightened rider has an end con…d condition until the end of Marta's next turn."), Hot Kettle: The name 'Hot Kettle' promises a hot, …tion. (about: "12 (2d8 + 3) Bludgeoning damage.")]
[reskin] audit rename: "Hot Kettle" -> "Kettle Bash"
[reskin] audit defect: Traits/"Behind the Bar" [catalog] high wording — The trait refers to Marta in the third person as 'it', but the block consistently calls her 'Marta' with 'she/her'-implied referents elsewhere (e.g., 'Marta makes two Crossbow attacks', 'Marta has Advantage on its next attack roll'); the pronoun is inconsistent within the block and reads as a different creature. — Replace 'against it' with a referent that matches the block's own naming convention for Marta. (about: "Marta ignores Difficult Terrain, and Opportunity Attacks against it are made with Disadvantage.")
[reskin] audit defect: Actions/"Crossbow" [model-written] medium untrackable — This clause makes the Crossbow self-linking (advantage on the next attack, which is itself a Crossbow attack), but Multiattack grants two Crossbow attacks and Named Warning can replace one — nothing in the row prevents the advantage from stacking with itself or from being consumed by Named Warning, and no limit or expiry beyond 'end of its next turn' is stated, so the GM cannot tell which attack consumes the rider or whether it re-applies on each shot. — State which attack the advantage applies to and that it is consumed on use, or move it to a once-per-turn rider. (about: "and Marta has Advantage on its next attack roll against the target before the end of its next turn.")
[reskin] audit defect: Actions/"Named Warning" [catalog] high open_ended — The Frightened rider has an end condition (end of Marta's next turn) but no escape clause and no repeat save, and the damage follow-up triggers on a target 'already Frightened by this ability' with no stated way for the target to shed the condition before Marta's next turn — the target is locked into the damage trigger if Marta uses it again, with no rules-legal response in the interim. — Add a repeat save or an explicit end-of-turn save at the start of the target's turn, or restructure the damage trigger to not depend on a state the target cannot leave. (about: "The target has the Frightened condition until the end of Marta's next turn.")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 0 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] multiattack re-read — "Kettle Bash" joins the combination; "Marta makes two attacks, using Crossbow or Kettle Bash in any combination. It can replace "
[reskin] record recounted: free_rows 1 -> 0, expressed_rows 0 -> 0 — a pass after the budget removed a free row, and the record is the finished sheet's
[reskin] done: "Old Marta" — donor skirmisher-3-archer, CR 3
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] not statted: nothing listed
[harness] enrichment not run (0 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[judge] 1 request(s): 1 yes, 0 part, 0 no
[judge] "keeps a crossbow under the bar" — yes (Crossbow) [engine: answered (Crossbow)]
[harness] replay identical to 01-old-marta.json
```

---

## 02. Sergeant Dunmore — CR 2

**Input:** `name: Sergeant Dunmore | town guard sergeant, halberd, by the book | role: defender`
**Donor:** defender-1 -> CR 2
**Signature:** library

### Block
```
Sergeant Dunmore
Medium humanoid, neutral
Armor Class

17 (splint)

Hit Points: 

65 (10d8 + 20)

Speed: 

30 ft.

STR	DEX	CON	INT	WIS	CHA


16 (+3)

	

13 (+1)

	

14 (+2)

	

10 (+0)

	

11 (+0)

	

10 (+0)

Skills: 

Athletics +5, Perception +2

Senses: 

passive Perception 12

Languages: 

Common plus one other language

Challenge

2 (450 XP)

Proficiency Bonus:

+2

Locked Gate.While Dunmore has not moved since the start of his last turn and is wielding his halberd, Dunmore's reach with his halberd is treated as one step greater, and a creature that moves from outside that reach to inside it provokes an opportunity attack from him.
Great Weapon Master.When Dunmore hits a creature with its Halberd, the attack deals an extra 2 damage.
Riposte (Reaction).When a creature within 5 feet of Dunmore misses it with a melee attack roll, Dunmore makes one Halberd attack against that creature.
Parry (Reaction).When Dunmore is hit by a melee attack roll while holding a weapon, Dunmore adds 2 to its AC against that attack, possibly causing it to miss.

Actions
Multiattack: Dunmore makes two Halberd or Longbow attacks. It can replace one attack with a use of Verbal Arrest.
Halberd: Melee Weapon Attack: +5 to hit, reach 10 ft., one target. Hit: 7 (1d8 + 3) slashing damage.
Verbal Arrest: Each creature of Dunmore's choice in a 30-foot radius originating from Dunmore that can see or hear it must make a DC 13 Wisdom saving throw. On a failed save, the target is frightened until the end of its next turn. On a successful save, the target is immune to this creature's terror for 24 hours.
Longbow: Ranged Weapon Attack: +3 to hit, range 150/600 ft., one target. Hit: 12 (2d10 + 1) piercing damage.
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Old Marta: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 1 taken name(s) the recording carried
[path] class_npc — class fighter — "Sergeant" (call)
[route] defender-leader type=Humanoid mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | defender-leader: ✓ ("town guard sergeant") | defender-leader: key "sergeant" (class noun)
[concept] name: "Sergeant Dunmore" — the Name field, beside a description; the field is the fact, the call is not asked
[concept] resolve: archetype=defender type=Humanoid typeFrom=the route call themes=armed/forged mind=sapient style=leader energy=— mix=physical identity=✓ lore=✓
[concept] name: provided "Sergeant Dunmore"
[concept] mechanics: none claimed
[concept] signature elements: halberd held at reach to bar passage [object] | orders that tighten the guard line [behavior] | aura of unbending procedure [aura]
[concept] identity: Sergeant Dunmore plants himself at the chokepoint and fights like a locked gate — halberd braced, shield of procedure raised, calling out every step of the arrest before he takes it. Each round he holds the line at reach and barks orders that let the guards beside him close ranks and strike as one, punishing anyone who tries to slip past him. He does not chase; he withdraws in good order only when the book says the position is lost, and he never breaks the law of his own formation first.
[concept] lore: An old sergeant of the town watch who has read the same duty manual so many times it is the only voice he trusts, Dunmore wants nothing more than to see every disturbance resolved by the book and every citizen — and every adventurer — standing in the correct square of the street.
[reskin] [path] class body: the fighter stands on the Warrior Veteran — the class's own print block, nearest CR 2
[reskin] print canon route: the Warrior Veteran's body outranks the leader seat — no verb in the words names it; the plain defender line
[reskin] print canon defenses: HP 45 -> 65, AC 16 -> 17 — the Warrior Veteran's at its own CR (a kobold sat at 21 HP where print is 7, critic form-ten 2026-10-01)
[reskin] print canon armor: 17 (splint) — print's Gear line; the 2014 sheet prints it (the Goblin Boss wore "splint", canaries 2026-10-12)
[reskin] print canon array: STR 16, DEX 13, CON 14, INT 10, WIS 11, CHA 10 — the Warrior Veteran's at its own CR; attack +5 -> +5, DC 13 (print's)
[reskin] donor: defender-1 -> CR 2
[reskin] row gated out: Guard Aura (aura) — the concept did not claim this mechanic
[reskin] seats: action <- "orders that tighten the guard line" | trait <- "halberd held at reach to bar passage"
[reskin] [path] decides: class_npc on the Warrior Veteran · class fighter (the matcher would have said homebrew)
[reskin] print canon: "Sergeant Dunmore — town guard sergeant, halberd, by the book" heads on the Warrior Veteran — print's rows ride along; the seat stays
[reskin] claim gate: CR 2 but a Humanoid body — the trait seat stays open (print: a material body carries a trait at every tier)
[reskin] named parts: Halberd (slot) — the user's words, the engine's numbers
[reskin] named parts landed: 1 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] features: Great Weapon Master (trait) — the feature table, no call
[reskin] class kit: guarded-stance yields — AC 17 already beats print's 13 at CR 2, and print ships no persistent Disadvantage-to-be-hit trait (0 of 329)
[reskin] class kit: fighter — "Sergeant": Riposte (riposte)
[reskin] proper noun: "Sergeant Dunmore" — the Name field is a person, not a kind (no print match, no article in the words)
[reskin] inline declared: "Dunmore" — the call's own answer (person), built from the name; the rules would have said "the sergeant"
[reskin] inline on stamped rows: "the sergeant" -> "Dunmore" on 2 rows — they were written before the name's form was settled
[reskin] inline form: "Dunmore" — the model's own reading of the name
[reskin] the sheet's declared ask: none — the route call named no mechanic
[reskin] lacks asked: nothing taken away
[reskin] the clause is its own quote: trigger "at_will" stands on "halberd" — the call offered no separate quote and needs none (1b)
[reskin] the clause is its own quote: limit "at_will" stands on "halberd" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "Sergeant Dunmore — town guard sergeant" -> has (descriptive), head | "halberd" -> has (mechanical) [asked: at_will/at_will/attack] | "by the book" -> has (descriptive)
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (1 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "Dunmore barks the arrest in numbered steps: each creature of his choic" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "Dunmore fights as a locked gate: while he has not moved since the star" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 26 of 26 answered; not true of this body: seal, shield-bash, active-toll, shell-withdraw, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, uncanny-sense, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, kill-denial, hook-rider, life-drain
[reskin] signature idea (action): "Dunmore barks the arrest in numbered steps: each creature of his choice that can hear him must make a Wisdom saving throw, and on a failure it is Frightened of him until the end of its next turn and cannot willingly move closer to him or to any ally of his it can see. A creature that succeeds is unaffected and cannot be ordered again by him for the rest of the fight." [action/save/condition] [family: mark] — menu: terror-pulse, slow-bolt, disarm, push-prone, herd, curse-debt, reveal, wind-up, lure, pacify, escalating-dread, sensory-strike (+ shelf: patient-defense, lay-on-hands, second-wind, aggro-curse, self-invisibility, rally, charge-push)
[reskin] composed candidates: none action — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: terror-pulse (save/condition), push-prone (save/condition), reveal (save/condition)
[reskin] word match declined by the call: lure, pacify, escalating-dread, herd, sensory-strike — the key word does not mean the mechanic here
[reskin] pick kept on the GM's own words: action — "terror-pulse" has no key-table verb, but the call quotes "by the book" from the description
[reskin] signature template: terror-pulse -> Actions/"Verbal Arrest (2/Day)" ("each creature of his choice that can hear him must make a Wisdom saving throw, a [shape fit, no verb match]")
[reskin] signature idea (trait): "Dunmore fights as a locked gate: while he has not moved since the start of his last turn and is wielding his halberd, his reach is treated as one step greater, and a creature that moves from outside that reach to inside it provokes an opportunity attack from him. He holds the line so long as he stands his ground." [trait/always/defense] [family: sentinel] — menu: phobia, bloodied-fury, blood-frenzy, pack-tactics, berserk, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura, evasion (+ shelf: weapon-lodge)
[reskin] verb gate stands down: trait — no template shares a verb, but 4 template(s) whose declared stamps match the idea (always/defense): bloodied-fury, shielded-mind, undead-fortitude, evasion; the declared data is the warrant and the call is worth making
[reskin] composed candidates: none trait — the sentinel family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does defense; leading: bloodied-fury (always/defense), shielded-mind (always/defense), undead-fortitude (always/defense)
[reskin] word match declined by the call: bound, undead-fortitude, evasion, shielded-mind — the key word does not mean the mechanic here
[reskin] closest refused: trait — "bound" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: extends effective reach and punishes a creature that enters it by prov)
[reskin] seat answered, but: the call said "Dunmore fights as a locked gate: while he has not moved since the start of his last turn and is wielding his halberd, hi" is carried by "Locked Gate", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("extends effective reach and punishes a creature that enters it by prov") and wrote a trait instead: "Locked Gate" -> Traits. While Dunmore has not moved since the start of his last turn and is wielding his halberd, Dunmore's reach with his halbe
[reskin] authored row numbers: "Locked Gate" — the call declared 0 number(s) promised
[reskin] free signature row: "Locked Gate" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] seat takes its clause: "Locked Gate" is HANDED "by the book" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Locked Gate" ("Dunmore fights as a locked gate: while he has not moved since the start of his last turn and is wielding his halberd, his reach is treated as one step greater,  [authored: the catalog held no shape for it]")
[reskin] credit check: 1 request(s) — 1 yes, 0 part, 0 no
[reskin] weapons answered: Halberd = halberd
[reskin] weapon dice follow the weapon: the GM's "Halberd" is a halberd (d10) — "12 (2d8 + 3)" becomes "14 (2d10 + 3)"
[reskin] weapon reach follows the weapon: the GM's "Halberd" is a halberd — reach 5 ft becomes 10 ft
[reskin] print canon alignment: Lawful Neutral -> Neutral — the Warrior Veteran's (the Kobold printed Chaotic Neutral — the critic's second species read)
[reskin] print canon languages: "Common" -> "Common plus one other language" — the Warrior Veteran's
[reskin] print canon row: Actions/Heavy Crossbow — the Warrior Veteran's own ranged row, added (the chassis carried none to rename)
[reskin] print canon multiattack: "Dunmore makes two Greatsword or Heavy Crossbow attacks." — the Warrior Veteran's own, added (the chassis carried none; the Owlbear makes two Rend attacks — canaries 2026-10-12)
[reskin] print canon attack: "Heavy Crossbow" is print's own row — +3, 12 (2d10 + 1), range 100/400 ft. (an exact body at print's CR)
[reskin] print canon saves: proficient in nothing — the Warrior Veteran's own set, at this sheet's stats and PB 2 (changed CON)
[reskin] print canon row: Reactions/Parry — the Warrior Veteran's own
[reskin] class weapon: Actions/"Heavy Crossbow" -> "Longbow" — a fighter fights with a longbow, not the Warrior Veteran's
[reskin] multiattack reconciled: "Greatsword" is no row on this sheet — the Multiattack cites "Halberd" instead
[reskin] final price: print's Multiattack: the round ran 28 against the card's 15 — the attack rows re-solve at 56% (2 attacks off one row after a supersede)
[reskin] dead control row: "Verbal Arrest" sheds its gate — no damage, no KO condition; it joins the Multiattack menu instead
[reskin] multiattack replacement clause: It can replace one attack with a use of Verbal Arrest.
[reskin] free-row budget by card size: CR 2 sits in band 0-2, where print runs 1-4 rows (p20-p90, Multiattack excluded); this card already carries 6 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 0) — "Locked Gate" [no template]
[reskin] 2024 caps: "Locked Gate" — a condition or game term shipped lowercase
[reskin] ask vs row MISMATCH: "halberd" -> "Great Weapon Master" — trigger: asked at_will, row reads on_hit
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] name check asked: 2 row(s) the model named: "Locked Gate", "Verbal Arrest"
[reskin] name check: "Locked Gate" promises movement — no mismatch the engine can confirm
[reskin] name check: "Verbal Arrest" promises condition (Frightened) — no mismatch the engine can confirm
[reskin] element expressed: Locked Gate carries "halberd held at reach to bar passage" — "Dunmore's reach with his halberd is treated as one step greater"
[reskin] audit: [Locked Gate: Movement is resolved incrementally, s…side it provokes an Opportunity Attack from him"), Locked Gate: An Opportunity Attack provoked by ent…with his halberd is treated as one step greater"), Great Weapon Master: The trait refers to the creat…he rest of the block. (about: "with its Halberd")]
[reskin] audit defect: Traits/"Locked Gate" [model-written] high untrackable — Movement is resolved incrementally, so at the table there is no defined instant when a creature crosses from 'outside that reach' to 'inside it,' and nothing on the sheet marks where that boundary is. — Trigger the Opportunity Attack on a creature that enters the extended reach, with the reach value stated as a fixed number. (about: "a creature that moves from outside that reach to inside it provokes an Opportunity Attack from him")
[reskin] audit defect: Traits/"Locked Gate" [model-written] medium other — An Opportunity Attack provoked by entering reach happens before the movement finishes, which drops the target outside Dunmore's real 10-foot halberd reach, so the provoked attack cannot reach the creature that provoked it. — Make the reach extension apply to the provoked attack itself, or let the provoked attack interrupt movement while the target is still within the extended reach. (about: "Dunmore's reach with his halberd is treated as one step greater")
[reskin] audit defect: Traits/"Great Weapon Master" [catalog] high wording — The trait refers to the creature as 'its,' though Dunmore is a person referred to as 'he' everywhere else on the sheet. — Use 'his' to match the rest of the block. (about: "with its Halberd")
[reskin] seed share: 0 of 2 signature row(s) came from a seed — the sameness metric
[reskin] clause id by substring: "Riposte" carries "Sergeant" which is not a whole clause — the seat surgery cut it; resolved to cl_1t4u9hd
[reskin] signature tally: 2 seat(s) -> 2 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path class_npc
[reskin] done: "Sergeant Dunmore" — donor defender-1, CR 2
[reskin] ledger: 1 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 1 mismatch, 0 open
[reskin] not statted: nothing listed
[reskin] 2014 conversion: one lint-gated call — both printings saved
[harness] enrichment not run (2 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[judge] 1 request(s): 1 yes, 0 part, 0 no
[judge] "halberd" — yes (Halberd) [engine: mismatch (Great Weapon Master)]
[harness] replay identical to 02-sergeant-dunmore.json
```

---

## 03. Yx'theral — CR 8

**Input:** `name: Yx'theral | drow priestess of the spider goddess | role: caster`
**Donor:** caster-6 -> CR 8
**Signature:** library

### Block
```
Yx'theral

Medium Humanoid, Neutral

AC 16
Initiative +0 (10)

HP 115 (21d8 + 21)

Speed 30 ft., Climb 30 ft.

MOD
SAVE
STR
16
+3
+3
INT
18
+4
+7
MOD
SAVE
DEX
10
+0
+0
WIS
20
+5
+8
MOD
SAVE
CON
12
+1
+1
CHA
13
+1
+1

Skills Arcana +7, Perception +8

Senses Passive Perception 18

Languages Common plus one other language, Elvish, Undercommon

CR 8 (XP 3,900; PB +3)

Traits

Web Walker. Yx'theral ignores movement restrictions caused by webs, and Yx'theral knows the location of any other creature in contact with the same web.

Actions

Multiattack. Yx'theral makes three Radiant Flame attacks. It can replace one attack with a use of (A) Web Snare if available or (B) Spellcasting to cast Ray of Sickness.

Radiant Flame. Ranged Attack Roll: +8, range 120 ft. 19 (4d6 + 5) Radiant damage.

Spellcasting. Yx'theral casts one of the following spells, using Wisdom as the spellcasting ability (spell save DC 16):

- At Will: Light, Thaumaturgy, Ray of Sickness
- 1/Day Each: Spirit Guardians, Web, Hold Person, Cloudkill

Web Snare (Recharge 5-6). Dexterity Saving Throw: DC 15, one Huge or smaller creature Yx'theral can see within 60 feet. Failure: The target is caught in web and has the Restrained condition until the web is destroyed (AC 12; HP 15; Vulnerability to Fire damage; Immunity to Poison and Psychic damage).

Bonus Actions

Divine Aid (3/Day). Yx'theral casts Bless, Dispel Magic, Healing Word, or Lesser Restoration, using the same spellcasting ability as Spellcasting.

📁
Move to folder
👤
Create NPC
🔄
Regenerate
🗑️
Delete
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Sergeant Dunmore: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 2 taken name(s) the recording carried
[path] class_npc — class cleric — "priestess" (call)
[route] caster-warpriest (artillery) type=Humanoid mechanics=none — casts: implied by the kind — "drow priestess of the spider goddess" | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | caster-warpriest: ✓ ("drow priestess of the spider goddess") | caster-warpriest: key "priestess" (class noun)
[concept] name: "Yx'theral" — the Name field, beside a description; the field is the fact, the call is not asked
[concept] hints: spider→canon ✓ ("priestess of the spider goddess")
[concept] resolve: archetype=caster type=Humanoid typeFrom=the route call themes=venomous/subterranean mind=sapient style=warpriest energy=Poison mix=both identity=✓ lore=✓
[concept] name: provided "Yx'theral"
[concept] mechanics: none claimed
[concept] signature elements: venom-anointed mace blows [object] | web snare to bind prey alive [behavior] | spider-goddess war-prayers [aura]
[concept] identity: Yx'theral opens by laying a venom-soaked web snare across the approach, then wades in behind her profane prayers — every mace blow she lands is anointed with the spider goddess's poison, and she reads the battlefield with a high priestess's cold patience. She fights to the death in defense of her rite, using her snare and her venom to isolate and soften the strongest foe first.
[concept] lore: A high priestess of the spider goddess, Yx'theral descends from the drow temple vaults to harvest sacrifices and seed her goddess's brood in the world above; she wants worthy captives bound and living when the young hatch.
[reskin] energy withheld: Poison on a Humanoid with no Poison in the concept's own words (fixed phrases read first)
[reskin] [path] class body: the cleric stands on the Priest — the class's own print block, nearest CR 8
[reskin] print canon route: the Priest's body outranks the warpriest seat — no verb in the words names it; the plain caster line
[reskin] print canon casting stat: the Priest casts with WIS; the caster line's INT striker reseats there
[reskin] print canon array: STR 16, DEX 10, CON 12, INT 13, WIS 20, CHA 13 — the Priest's, WIS fitted to +8
[reskin] donor: caster-6 -> CR 8
[reskin] seats: action <- "web snare to bind prey alive" | trait <- "venom-anointed mace blows"
[reskin] [path] decides: class_npc on the Priest · class cleric (the matcher would have said homebrew)
[reskin] print canon: "Yx'theral — drow priestess of the spider goddess" heads on the Priest — print's rows ride along; the seat stays
[reskin] name_element answered: Venom Web = literal
[reskin] class kit: cleric — "priestess": Divine Aid (3/Day) (Priest/Divine Aid)
[reskin] proper noun: "Yx'theral" — the Name field is a person, not a kind (no print match, no article in the words)
[reskin] inline declared: "Yx'theral" — the call's own answer (person), built from the name
[reskin] inline form: "Yx'theral" — the model's own reading of the name
[reskin] control spell gated to daily — Hold Person (level 2 control at will is print's CR 13+ shape; at CR 8 it is 1/Day)
[reskin] spell DC coherence: Intelligence 13 -> 18 so DC 15 derives
[reskin] the sheet's declared ask: none — the route call named no mechanic
[reskin] lacks asked: nothing taken away
[reskin] clauses: "Yx'theral — drow priestess of the spider goddess" -> has (descriptive), head
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (1 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "Yx'theral hurls a glob of adhesive webbing at one creature she can see" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "Webs are Yx'theral's home ground—she ignores movement costs from webs " names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 34 of 34 answered; not true of this body: zone, seal, wail, active-toll, random-ray, spew, herd, drain, zone-seed, blighted-ground, rally, phase-slip, false-appearance, absorption, bloodied-burst, resonant-body, terrain-walk, aberrant-ground, faultless-tracker, uncanny-sense, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, blurred-form, death-burst, kill-denial
[reskin] menu pruned: action — snap-shot (the sheet cannot render them)
[reskin] signature idea (action): "Yx'theral hurls a glob of adhesive webbing at one creature she can see within range. The target must succeed on a Dexterity saving throw or have its speed reduced to 0 until the end of its next turn as the web binds its limbs, and a creature that fails is also Restrained until it escapes." [action/save/condition] [family: mark] — menu: thrown-burst, gaze-single, snare, execute, lure, ground-burst, pacify, escalating-dread, snare-bolt, slow-bolt, sensory-strike, thrown-burst-seed, curse-debt, reveal, wind-up, terror-pulse, push-prone (+ shelf: delayed-brand, lay-on-hands, aggro-curse, self-invisibility, bolt-restrain, bolt-drag, bolt-mark)
[reskin] composed candidates: none action — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: gaze-single (save/condition), snare (save/condition), lure (save/condition)
[reskin] word match declined by the call: snare-bolt, gaze-single, pacify, slow-bolt — the key word does not mean the mechanic here
[reskin] seat takes its clause: "Web Snare (Recharge 5-6)" is HANDED "Yx'theral — drow priestess of the spider goddess" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature template: snare -> Actions/"Web Snare (Recharge 5-6)" ("The target must succeed on a Dexterity saving throw or be Restrained until it es [verb: web:idea, bind:idea]")
[reskin] signature idea (trait): "Webs are Yx'theral's home ground—she ignores movement costs from webs and can climb sheer surfaces and ceilings without a check, moving through her own snares as if they were open floor." [trait/always/movement] [family: zone] — menu: spider-climb, phobia, web-walker, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura
[reskin] composed candidates on the menu: trait — composed:zone:terrain (the zone family's options, built before the call looks)
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does movement; leading: spider-climb (always/movement), web-walker (always/movement), relentless-pursuit (always/movement)
[reskin] keys would have bound: trait — spider-climb, web-walker (spider)
[reskin] word match declined by the call: spider-climb, bound — the key word does not mean the mechanic here
[reskin] signature template (trait): web-walker -> Traits/"Web Walker" ("The creature ignores movement restrictions caused by webs, moving through its ow [verb: spider:concept, web:idea, webs:idea]")
[reskin] weapons answered: Mace = mace
[reskin] weapon dice follow the weapon: "Mace" is a mace (d6) — "18 (3d8 + 5)" becomes "19 (4d6 + 5)", print's rule of keeping the die and scaling the count
[reskin] speed by concept: added Climb 30 ft. — the concept's movement set decides
[reskin] languages by mind: "Elvish, Undercommon" -> "Common, Elvish, Undercommon" (sapient)
[reskin] print canon size: Medium stays — the Priest is Small at print's CR 2, and this sheet stands at CR 8
[reskin] print canon type: the call answered type_source=user for humanoid, but the GM's words do not name it — the Priest's own type stands
[reskin] print canon alignment: Neutral Evil -> Neutral — the Priest's (the Kobold printed Chaotic Neutral — the critic's second species read)
[reskin] print canon languages: "Common, Elvish, Undercommon" -> "Common plus one other language, Elvish, Undercommon" — the Priest's plus the concept's Elvish, Undercommon
[reskin] print canon row: Actions/Mace — a chassis row already carries the Priest's own row name, so it IS that row: claimed as print's rather than skipped (it would otherwise leave as filler on a closed path)
[reskin] print canon attack: "Mace" -> "Radiant Flame" — the Priest's own ranged row
[reskin] name-canon trait stamped: Spider Climb (the name says so; print says what it does)
[reskin] print canon: chassis row leaves — Reactions/"Protective Magic (3/Day)" is the chassis's filler — on a class body the kit owns the class's rows
[reskin] print canon: chassis row leaves — Traits/"Spider Climb" is the chassis's filler — on a class body the kit owns the class's rows
[reskin] print canon: spell list topped up — the Priest's list is written for CR 2 and this sheet is CR 8; print's own spells stand and the chassis's add Ray of Sickness, Web, Hold Person, Cloudkill to reach print's dedicated-caster size at this CR (5 at will, 4 daily)
[reskin] print canon row: Actions/Spellcasting — print's own list replaces the chassis's
[reskin] multiattack replacement clause: It can replace one attack with a use of (A) Web Snare (Recharge 5-6) or (B) Spellcasting to cast *Ray of Sickness*.
[reskin] free-row budget by card size: CR 8 sits in band 6-9, where print runs 3-5 rows (p20-p90, Multiattack excluded); this card already carries 5 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] darkvision withheld: a Humanoid with no species kit granting it, no word for it in the GM's own text, and no print body that has it — print gives darkvision to 1 of 26 Humanoids ("darkvision 120 ft.; Passive Perception 18" -> "Passive Perception 18")
[reskin] sheet lint: citation-gate-mismatch: Multiattack: cites "Web Snare", which is gated (Recharge 5-6), without "if available"
[reskin] lint: citation-gate-mismatch: Multiattack: cites "Web Snare", which is gated (Recharge 5-6), without "if available"
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] name check asked: 1 row(s) the model named: "Web Snare"
[reskin] name check: "Web Snare" promises condition (Restrained) — no mismatch the engine can confirm
audit finding below confidence gate: Radiant Flame The attack is a plain ranged damage cantrip-tier strike with no rider, so spending a multiattack slot on it delivers nothing beyond numbers the chassis already owns.
[reskin] audit: [Web Walker: The trait references 'the same web', b…any other creature in contact with the same web"), Web Snare (Recharge 5-6): The escape is a single d… damage; Immunity to Poison and Psychic damage)")]
[reskin] audit defect: Traits/"Web Walker" [catalog] medium dead_reference — The trait references 'the same web', but no entry on the block creates a web the trait can key off — Web Snare conjures webbing that is destroyed rather than a persistent web, so the clause resolves against a state nothing here produces. — Word the clause so it keys off webbing created by Web Snare or the Web spell, or drop the contact clause. (about: "knows the location of any other creature in contact with the same web")
[reskin] audit defect: Actions/"Web Snare" [catalog] medium untrackable — The escape is a single destructible object with no stated reach, positioning, or rule for which attacks can target it, so a table cannot adjudicate how a caught creature or an ally actually frees it mid-turn. — State that the target or an adjacent creature can attack the web, naming its AC, HP and immunities, so the break condition is actionable. (about: "until the web is destroyed (AC 12; HP 15; Vulnerability to Fire damage; Immunity to Poison and Psychic damage)")
[reskin] spellcasting dc: "Spellcasting" prints spell save DC 16 — 8 + PB + Wisdom (print carries it in 45 of 48 rows)
[reskin] seed share: 0 of 2 signature row(s) came from a seed — the sameness metric
[reskin] clause id by substring: "Divine Aid (3/Day)" carries "priestess" which is not a whole clause — the seat surgery cut it; resolved to cl_1iv2t1q
[reskin] signature tally: 2 seat(s) -> 2 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 0 of 0 · path class_npc
[reskin] multiattack citation synced: "Multiattack" cites each row as the row is named — a gated row reads "if available" as print writes it, an ungated row reads bare
[reskin] sheet lint re-read at ship: 1 finding(s) stored before the audit and the derivation, 0 on the finished sheet
[reskin] done: "Yx'theral" — donor caster-6, CR 8
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] not statted: nothing listed
[harness] enrichment not run (0 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[harness] replay identical to 03-yx-theral.json
```

---

## 04. Tobias Crane — CR 5

**Input:** `name: Tobias Crane | bounty hunter, nets and a hand crossbow, takes people alive`
**Donor:** skirmisher-3 -> CR 5
**Signature:** library

### Block
```
Tobias Crane

Medium Humanoid, Neutral

AC 16
Initiative +3 (13)

HP 91 (14d8 + 28)

Speed 30 ft.

MOD
SAVE
STR
15
+2
+2
INT
14
+2
+2
MOD
SAVE
DEX
16
+3
+6
WIS
11
+0
+0
MOD
SAVE
CON
14
+2
+2
CHA
14
+2
+2

Skills Perception +3, Stealth +6

Senses Passive Perception 13

Languages Common, Thieves' cant

CR 5 (XP 1,800; PB +3)

Traits

Read the Mark. When Tobias hits a creature with a Hand Crossbow attack, that creature is marked until the start of Tobias' next turn; Tobias has Advantage on attack rolls against the marked creature, and the marked creature's Speed is reduced by 10 feet.

Evasion. If Tobias is subjected to an effect that allows it to make a Dexterity saving throw to take only half damage, Tobias instead takes no damage if it succeeds on the save and only half damage if it fails. It can't use this trait if it has the Incapacitated condition.

Actions

Multiattack. Tobias makes two attacks, using Hand Crossbow, Net, or Shortsword in any combination.

Shortsword. Melee Attack Roll: +6, reach 5 ft. 16 (3d8 + 3) Piercing damage.

Hand Crossbow. Ranged Attack Roll: +6, range 30/120 ft. 13 (3d6 + 3) Piercing damage, and Tobias has Advantage on its next attack roll against the target before the end of its next turn. If the target is a Large or smaller creature, it has the Restrained condition until the start of its next turn. This effect can be applied only once per turn.

Net. Ranged Attack Roll: +6, range 5/15 ft. If the target is Large or smaller, it has the Restrained condition until it escapes (escape DC 13).

Bonus Actions

Cunning Action. Tobias takes the Dash, Disengage, or Hide action.

Reactions

Parry. Trigger: Tobias is hit by a melee attack roll while holding a weapon. Response: Tobias adds 2 to its AC against that attack, possibly causing it to miss.

📁
Move to folder
👤
Create NPC
🔄
Regenerate
🗑️
Delete
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Yx'theral: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 3 taken name(s) the recording carried
[path] class_npc — class rogue — "bounty hunter" (call)
[route] skirmisher-hurler type=Humanoid mechanics=thrown-weapon, snare — casts: the call reads no worked magic here | hold_shape: reach on the GM's own words "nets" | shoots: on the GM's own words "hand crossbow" | is_a_swarm: the call reads none in these words | skirmisher-hurler: ✓ ("nets") | skirmisher-archer: "crossbow" is a noun (a title), not a verb — no override | skirmisher-hurler: no line key in the words — the model's read of its quote
[concept] name: "Tobias Crane" — the Name field, beside a description; the field is the fact, the call is not asked
[concept] resolve: archetype=skirmisher type=Humanoid typeFrom=the route call themes=armed/grasping mind=sapient style=hurler energy=— mix=physical identity=✓ lore=✓
[concept] name: provided "Tobias Crane"
[concept] mechanics: thrown-weapon, snare
[concept] signature elements: netting and binding marks alive [behavior] | the hand crossbow [object] | hunting a bounty for coin [behavior]
[concept] identity: Tobias Crane opens every hunt from cover, planting a weighted net or a bolas to pin a mark before the fight ever becomes a chase, then works the perimeter with his hand crossbow, calling out each target's price and the exact debt owed. Every round after that he circles, re-slings spent nets, and drives quarry toward narrowing ground, favoring kneecaps and hamstrings over killing blows; under pressure he gives ground in measured retreats, spending hide and patience to wear a mark down, and only breaks contact when the odds turn hopeless, never when a bounty is still breathing.
[concept] lore: A licensed bounty hunter out of a river-town guildhall, Tobias Crane works the back roads for coin and reputation, and he considers every mark a debt to be collected alive and delivered whole.
[reskin] [path] class body: the rogue stands on the Bandit Captain — the class's own print block, nearest CR 5
[reskin] print canon route: the Bandit Captain's body outranks the hurler seat — no verb in the words names it; the plain skirmisher line
[reskin] print canon array: STR 15, DEX 16, CON 14, INT 14, WIS 11, CHA 14 — the Bandit Captain's, DEX fitted to +6
[reskin] donor: skirmisher-3 -> CR 5
[reskin] seats: action <- "netting and binding marks alive" | trait <- "the hand crossbow"
[reskin] [path] decides: class_npc on the Bandit Captain · class rogue (the matcher would have said homebrew)
[reskin] print canon: "Tobias Crane — bounty hunter, nets and a hand crossbow, takes people alive" heads on the Bandit Captain — print's rows ride along; the seat stays
[reskin] named parts: Net (clone, Restrained, ranged), Hand Crossbow (slot, ranged) — the user's words, the engine's numbers
[reskin] named parts landed: 2 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] features: Vex on Hand Crossbow — the feature table, no call
[reskin] class kit: rogue — "bounty hunter": Cunning Action (Assassin/Cunning Action), Evasion (evasion)
[reskin] proper noun: "Tobias Crane" — the Name field is a person, not a kind (no print match, no article in the words)
[reskin] inline declared: "Tobias" — the call's own answer (person), built from the name
[reskin] inline form: "Tobias" — the model's own reading of the name
[reskin] save dc derived: DC 15 -> 14 (8 + PB 3 + the sheet's best 3) — no stat on the sheet reached it
[reskin] the sheet's declared ask: snare — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "Tobias Crane — bounty hunter" -> has (descriptive), head | "nets and a hand crossbow" -> has (mechanical) [asked: attack] | "takes people alive" -> has (descriptive)
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (2 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "Weighed Net. Tobias flings a weight-braided net that hooks into cloth," names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "Read the Mark. Tobias' crossbow bolts are notched with the guild's cla" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 30 of 30 answered; not true of this body: shield-bash, random-ray, spew, blink, coating, phase-slip, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, aberrant-ground, web-walker, uncanny-sense, marking-light, warded-mending, mimicry, gaze-aura, blurred-form, death-burst, kill-denial, hook-rider, life-drain
[reskin] signature idea (action): "Weighed Net. Tobias flings a weight-braided net that hooks into cloth, hide, and harness; the target is Grappled (escape DC 13), and its speed is halved while it remains grappled." [rider/on_hit/condition] [family: mark] — menu: affliction, contagion, stunning-strike, charge-push, pounce, isolation, bolt-mark, charge, bolt-restrain (+ shelf: gaze-single, snare, reel, condition-payoff, lure, ground-burst, snare-bolt, sensory-strike, disarm, delayed-brand, exploiter, rampage, patient-defense, second-wind, aggro-curse, self-invisibility, focus, feint-slip, snap-shot, riposte, answering-strike)
[reskin] composed candidates: none action — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — snare: snare, snare-bolt
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does condition; leading: snare (save/condition), snare-bolt (save/condition), affliction (on_hit/condition)
[reskin] keys would have bound: action — snare, snare-bolt, disarm (net, take)
[reskin] classification handed to the fit call: mechanic=thrown-weapon, snare
[reskin] word match declined by the call: snare, snare-bolt, affliction, contagion, stunning-strike, pounce, bolt-mark, charge-push, isolation, charge, exploiter, reel, delayed-brand, aggro-curse — the key word does not mean the mechanic here
[reskin] pick kept on the GM's own words: action — "bolt-restrain" has no key-table verb, but the call quotes "nets and a hand crossbow takes people alive" from the description
[reskin] seat takes its clause: "Weighed Net" is HANDED "Tobias Crane — bounty hunter" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] seat takes its clause: "Weighed Net" is HANDED "Tobias Crane — bounty hunter" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] rider gated: "bolt-restrain" imposes a hold with no save — once per turn
[reskin] signature rider: bolt-restrain -> Hand Crossbow (appended; On a hit, a Large or smaller target has the Restrained condition — the netted, h [shape fit, no verb match])
[reskin] trait gated by AC: "guarded-stance" is off the menu — AC 16 already beats print's 15 at CR 5, and print ships no persistent Disadvantage-to-be-hit trait (0 of 329)
[reskin] menu pruned: trait — guarded-stance (the sheet cannot render them)
[reskin] signature idea (trait): "Read the Mark. Tobias' crossbow bolts are notched with the guild's claim-stamp—a small lead weight that bites and hangs. When Tobias hits a creature with a Hand Crossbow attack, that creature is marked until the start of Tobias' next turn; Tobias gains Advantage on attack rolls against the marked creature, and the marked creature's speed is reduced by 10 feet." [trait/always/condition] [family: mark] — menu: phobia, terrain-walk, faultless-tracker, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, relic-object, guarded-stance, undead-fortitude, truth-aura, fear-aura, assassinate
[reskin] composed candidates: none trait — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does condition; leading: phobia (always/condition), faultless-tracker (always/condition), berserk (always/condition)
[reskin] classification handed to the fit call: mechanic=thrown-weapon, snare
[reskin] word match declined by the call: faultless-tracker, blood-frenzy, pack-tactics, bloodied-fury — the key word does not mean the mechanic here
[reskin] closest refused: trait — "relentless-pursuit" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: marks the creature it hits, giving Advantage against it and slowing it)
[reskin] seat answered, but: the call said "Read the Mark. Tobias' crossbow bolts are notched with the guild's claim-stamp—a small lead weight that bites and hangs." is carried by "Read the Mark", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("marks the creature it hits, giving Advantage against it and slowing it") and wrote a trait instead: "Read the Mark" -> Traits. When Tobias hits a creature with a Hand Crossbow attack, that creature is marked until the start of Tobias' next turn; T
[reskin] authored row numbers: "Read the Mark" — the call declared 1 number(s) promised
[reskin] free signature row: "Read the Mark" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] seat takes its clause: "Read the Mark" is HANDED "Tobias Crane — bounty hunter" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Read the Mark" ("Read the Mark. Tobias' crossbow bolts are notched with the guild's claim-stamp—a small lead weight that bites and hangs. When Tobias hits a creature with a Hand [authored: the catalog held no shape for it]")
[reskin] sort: "takes people alive" — needs a row (capture-at-table ability, not story)
[reskin] credit check: 1 request(s) — 1 yes, 0 part, 0 no
[reskin] repair: 1 clause(s) with no row — "takes people alive"; one targeted call with the sheet as context
[reskin] repair answer: attacks 0, saves 0, traits 0, reactions 0, answered [], unplaced ["description:takes people alive"]
[reskin] clause answered in prose: "takes people alive" — the call read the sheet and judged it description, not a row; the words reach the description instead
[reskin] repair: the answer held no rows — the clauses stay unplaced
[reskin] weapons answered: Bolas = none; Hand Crossbow = hand crossbow
[reskin] weapon dice follow the weapon: the GM's "Hand Crossbow" is a hand crossbow (d6) — "12 (2d8 + 3)" becomes "13 (3d6 + 3)"
[reskin] weapon table: "Hand Crossbow" — a launcher, never thrown, range 30/120
[reskin] weapon table: "Net" — thrown, range 5/15
[reskin] speed by body: a Humanoid walks 30 ft. (print's people; a hermit ran 50 — critic's audit 2026-10-02)
[reskin] speed by concept:  — the concept's movement set decides
[reskin] print canon size: Medium stays — the Bandit Captain is Small at print's CR 2, and this sheet stands at CR 5
[reskin] print canon alignment: Lawful Neutral -> Neutral — the Bandit Captain's (the Kobold printed Chaotic Neutral — the critic's second species read)
[reskin] print canon languages: "Common" -> "Common, Thieves' cant" — the Bandit Captain's
[reskin] print canon attack: "Bolas" -> "Scimitar" — the Bandit Captain's own row
[reskin] print canon: chassis row leaves — Bonus Actions/"Fleet Agility" is the chassis's filler — on a class body the kit owns the class's rows
[reskin] print canon: chassis row leaves — Traits/"Steady Retreat" is the chassis's filler — on a class body the kit owns the class's rows
[reskin] print canon row: Reactions/Parry — the Bandit Captain's own
[reskin] class weapon: Actions/"Scimitar" -> "Shortsword" — a rogue fights with a shortsword, not the Bandit Captain's
[reskin] multiattack normalised: "Tobias makes two attacks, using Hand Crossbow, Net, or Shortsword in any combination."
[reskin] free-row budget by card size: CR 5 sits in band 3-5, where print runs 2-5 rows (p20-p90, Multiattack excluded); this card already carries 6 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 0) — "Read the Mark" [no template]
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] name check asked: 1 row(s) the model named: "Read the Mark"
[reskin] name check: "Read the Mark" promises other — no mismatch the engine can confirm
[reskin] element expressed: Read the Mark carries "the hand crossbow" — "When Tobias hits a creature with a Hand Crossbow attack"
[reskin] audit: [Hand Crossbow: The crossbow bolt Restrains the tar…ned condition until the start of its next turn."), Read the Mark: The mark's Speed reduction is appli…e marked creature's Speed is reduced by 10 feet")]
[reskin] audit defect: Actions/"Hand Crossbow" [model-written] high open_ended — The crossbow bolt Restrains the target, but unlike the Net (which gives an escape DC) this state has no rules-legal way for the victim to break free before its next turn. — Give the Restrained effect an escape clause (escape DC or a repeat save at the start of its turn) so the target has agency once affected. (about: "If the target is a Large or smaller creature, it has the Restrained condition until the start of its next turn.")
[reskin] audit defect: Traits/"Read the Mark" [model-written] low weak — The mark's Speed reduction is applied to any creature hit by the crossbow including those already Restrained by it, making the clause redundant and the 'mark' promise of chasing down a fleeing target misrepresented. — Rescope the mark to a condition or bonus that functions meaningfully alongside the crossbow's Restrained state, or drop the Speed penalty. (about: "the marked creature's Speed is reduced by 10 feet")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] clause id by substring: "Evasion" carries "bounty hunter" which is not a whole clause — the seat surgery cut it; resolved to cl_gtyo06
[reskin] clause id by substring: "Cunning Action" carries "bounty hunter" which is not a whole clause — the seat surgery cut it; resolved to cl_gtyo06
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path class_npc
[reskin] escape dc: Net → DC 13 (8 + PB + STR; a late row wore another number)
[reskin] done: "Tobias Crane" — donor skirmisher-3, CR 5
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] not statted: nothing listed
[harness] enrichment not run (1 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[judge] 1 request(s): 1 yes, 0 part, 0 no
[judge] "nets and a hand crossbow" — yes (Multiattack) [engine: answered (Hand Crossbow)]
[harness] replay identical to 04-tobias-crane.json
```

---

## 05. Butcher of Karrow — CR 6

**Input:** `name: The Butcher of Karrow | cult enforcer with a meat cleaver, heals when he kills | role: brute`
**Donor:** brute-5-regenerator -> CR 6
**Signature:** library

### Block
```
Butcher of Karrow
Medium humanoid, chaotic neutral
Armor Class

13 (studded leather)

Hit Points: 

112 (15d8 + 45)

Speed: 

30 ft.

STR	DEX	CON	INT	WIS	CHA


18 (+4)

	

12 (+1)

	

16 (+3)

	

10 (+0)

	

15 (+2)

	

15 (+2)

Skills: 

Athletics +7, Perception +5

Saving Throws: 

STR +7, CON +6

Senses: 

passive Perception 15

Languages: 

Common

Challenge

6 (2,300 XP)

Proficiency Bonus:

+3

Butcher's Feast.When the butcher reduces a creature to 0 hit points, the butcher regains 6 (1d12) hit points.
Regeneration.The butcher regains 10 hit points at the start of each of its turns. If the butcher takes Acid or fire damage, this trait doesn't function on the butcher's next turn. The butcher dies only if it starts its turn with 0 hit points and doesn't regenerate.

Actions
Multiattack: The butcher makes three Cleaver attacks.
Cleaver: Melee Weapon Attack: +7 to hit, reach 5 ft., one target. Hit: 11 (2d6 + 4) slashing damage. If no creature other than the butcher is within 5 feet of the target, the target takes an extra 6 (1d12) slashing damage.
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Tobias Crane: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 4 taken name(s) the recording carried
[path] homebrew — "cult enforcer with a meat cleaver, heals when he kills" (call)
[route] brute-regenerator type=Humanoid mechanics=regeneration — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-regenerator: ✓ ("heals when it kills") | brute-regenerator: no line key in the words — the model's read of its quote
[concept] name: "Butcher of Karrow" — the Name field, beside a description; the field is the fact, the call is not asked
[concept] resolve: archetype=brute type=Humanoid typeFrom=the route call themes=armed/devouring mind=sapient style=regenerator energy=Necrotic mix=both identity=✓ lore=✓
[concept] name: provided "Butcher of Karrow"
[concept] mechanics: regeneration
[concept] signature elements: meat cleaver [object] | heals when it kills [behavior] | wounds knit shut mid-fight [body]
[concept] identity: The Butcher opens by walking straight into the thickest press of bodies, cleaver high, letting the first cuts land so he can answer with a killing blow that knits his wounds shut. Every round after, he works the same brutal engine: trade a hit, take a life, feel the flesh close — mass and edge doing what armor cannot. He is no mindless animal but a cultist-drunk who fights to the death and mistakes the closing wounds for a god's favor, growing louder and more certain the longer the fight draws on.
[concept] lore: The Butcher of Karrow is a cult's chosen hand, a killer whose bled-out victims feed the seam that seals his own flesh, and he wants only to cut until the congregation calls him holy.
[reskin] energy withheld: Necrotic on a Humanoid with no Necrotic in the concept's own words (fixed phrases read first)
[reskin] mind tier: INT 6 -> 10 — the call read this creature as ordinary at CR 6
[reskin] mind tier: WIS 8 -> 15 — the call read this creature as capable at CR 6
[reskin] mind tier: CHA 6 -> 15 — the call read this creature as capable at CR 6
[reskin] donor: brute-5-regenerator -> CR 6
[reskin] seats: package <- "meat cleaver"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline by rule: "the butcher" — the call answered "the butcher" (kind), which the name does not support
[reskin] inline form: "the butcher" — the model's own reading of the name
[reskin] the sheet's declared ask: escalate — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "The Butcher of Karrow — cult enforcer with a meat cleaver" -> has (descriptive), head | "heals when he kills" -> has (mechanical) [asked: on_hit/heal] [askMechanic: mend]
[reskin] open asks handed to the idea call: "heals when he kills" [mend] (1 descriptive head(s) withheld — the call is shown asks, not the creature)
[reskin] idea anchored: action — "When the butcher's Cleaver drops a creature to 0 Hit Points, he immedi" answers the GM's "heals when he kills"
[reskin] idea unanchored: trait — "Wounds the butcher deals leave ragged, refusing flesh — a creature tha" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 30 of 30 answered; not true of this body: shield-bash, active-toll, random-ray, spew, herd, shell-withdraw, rally, coating, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, uncanny-sense, marking-light, sealed-body, warded-mending, mimicry, gaze-aura, death-burst, hook-rider, life-drain
[reskin] pick: "heals when he kills" — kill-mend (exact); kept
[reskin] pick tried in a seat: trait — "heals when he kills" -> kill-mend
[reskin] menu: taste stands down — action answers the GM's "heals when he kills", so role and style do not filter the menu (legality still does); 7 template(s) offered
[reskin] signature idea (action): "When the butcher's Cleaver drops a creature to 0 Hit Points, he immediately drags the carcass onto his blade and works it — each creature he fells this way before the end of his next turn restores a chunk of his Hit Points, so the longer he keeps killing, the harder he is to put down." [rider/on_hit/resource] [family: heal] — menu: affliction, contagion, stunning-strike, charge-push, pounce, isolation, charge (+ shelf: ground-burst, escalating-dread, terror-pulse, push-prone, thrown-burst-seed, drain, wind-up, thrown-burst, execute, lure, pacify, slow-bolt, sensory-strike, disarm, delayed-brand, curse-debt, reveal, second-wind, aggro-curse, self-invisibility, focus, rampage, patient-defense, lay-on-hands, feint-slip, answering-strike, riposte)
[reskin] composed candidates: none action — the heal family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — escalate: isolation, execute
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does resource; leading: isolation (on_hit/damage), execute (save/damage), affliction (on_hit/condition)
[reskin] keys would have bound: action — lay-on-hands (heal, heals, healing)
[reskin] classification handed to the fit call: mechanic=regeneration shape=heal when=on_hit
[reskin] word match declined by the call: lay-on-hands — the key word does not mean the mechanic here
[reskin] closest refused: action — "lay-on-hands" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: restores Hit Points to the butcher itself, triggered when its Cleaver )
[reskin] seat authored nothing: action — the call was asked to write an action for "When the butcher's Cleaver drops a creature to 0 Hit Points, he immedi" and wrote no row of that kind
[reskin] seat asked again: action — the first answer was refused (you wrote no row of the kind asked for (an action)); asking once more with the reason
[reskin] seat authored nothing: action — the call was asked to write an action for "When the butcher's Cleaver drops a creature to 0 Hit Points, he immedi" and wrote no row of that kind (it belongs in the description)
[reskin] seat refused twice: action — first: you wrote no row of the kind asked for (an action); second: it belongs in the description; the seat stays empty
[reskin] closest refused — subject flipped: action — the call named "lay-on-hands" nearest and judged its subject FLIPPED against the clause (restores Hit Points to the butcher itself, triggered when its Cleaver ); a row that turns the clause around is worse than no row, so the seat stays empty (the critic's §3, homebrew40 2026-11-05)
[reskin] the declared ask's own template lands: action — the sheet's declared ask is "escalate", the seat that carries it ended with no row, and "isolation" answers that mechanic and was not declined as a word mismatch (owner's R4)
[reskin] pick kept on the GM's own words: action — "isolation" has no key-table verb, but the call quotes "heals when he kills" from the description
[reskin] rider hold gate fell back to the text: "isolation" declares no condition record and a frame — the writer owes these fields
[reskin] signature rider: isolation -> Cleaver (appended; The idea is a self-heal triggered by felling creatures with the Cleaver; the onl [shape fit, no verb match])
[reskin] signature idea (trait): "heals when he kills" [trait/always/resource] — menu: kill-mend
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does resource; leading: kill-mend (always/resource)
[reskin] classification handed to the fit call: mechanic=mend shape=heal when=on_hit
[reskin] pick kept on the GM's own words: trait — "kill-mend" has no key-table verb, but the call quotes "heals when he kills" from the description
[reskin] pick accepted by the template step: trait — "heals when he kills" -> kill-mend as "Butcher's Feast" (Traits)
[reskin] picked from the catalog: trait — "heals when he kills" -> kill-mend as "Butcher's Feast" (Traits)
[reskin] signature template (trait): kill-mend -> Traits/"Butcher's Feast" ("heals when he kills — regains Hit Points when it reduces a creature to 0 [shape fit, no verb match]")
[reskin] weapons answered: Cleaver = meat cleaver (handaxe)
[reskin] weapon declared: "Cleaver" is a handaxe — the call's own answer
[reskin] weapon reach follows the weapon: "Cleaver" is a handaxe — reach 10 ft becomes 5 ft (the table's own)
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] name-canon stands down: the path answered homebrew on "cult enforcer with a meat cleaver, heals" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] ask vs row ok: "heals when he kills" -> "Butcher's Feast" — placed by the pick
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] name check asked: 2 row(s) the model named: "Butcher's Feast", "Cleaver"
[reskin] name check: "Butcher's Feast" promises healing — no mismatch the engine can confirm
[reskin] name check: "Cleaver" promises damage, says damage ("Cleaver", Slashing) — no mismatch the engine can confirm
audit finding below confidence gate: Butcher's Feast The 'heals when he kills' payload is a flat 6 HP against a 112-HP chassis that already regenerates 10 every turn, so the kill-heal it was written for is invisible at the table.
[reskin] audit: nothing flagged
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] [gap] restores Hit Points to the butcher itself, triggered when its Cleaver drops a creature to 0 Hit Points — "When the butcher's Cleaver drops a creature to 0 Hit Points, he immediately drags the carcass onto his blade and works it — each creature he fells this way before the end of his next turn restores a chunk of his Hit Points, so the longer he keeps killing, the harder he is to put down." — Butcher of Karrow [seat: action [rider/on_hit/resource]] (closest offered: lay-on-hands) [effect: resource] [menu: isolation execute affliction contagion stunning-strike charge-push pounce charge lay-on-hands] [same-cell unoffered: none] [same-seat rejected: hook-rider:body-verdict life-drain:body-verdict snatch:movement bolt-restrain:role bolt-drag:role bolt-mark:role] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 1 seat(s) -> 1 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path homebrew
[reskin] done: "Butcher of Karrow" — donor brute-5-regenerator, CR 6
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] not statted: nothing listed
[reskin] 2014 conversion: one lint-gated call — both printings saved
[harness] enrichment not run (1 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[judge] 1 request(s): 1 yes, 0 part, 0 no
[judge] "heals when he kills" — yes (Butcher's Feast) [engine: answered (Butcher's Feast)]
[harness] replay identical to 05-butcher-of-karrow.json
```

---

## 06. Nib — CR 1/2

**Input:** `name: Nib | pixie thief, steals one thing and runs`
**Donor:** skirmisher-1 -> CR 0.5
**Signature:** library

### Block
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

Wisp-Light. While Nib is in an area of Dim Light or Darkness, Nib sheds Dim Light in a 5-foot radius and has the Invisible condition; the light gutters and the Invisible condition ends until the end of her next turn if she takes Radiant damage.

Light Fingers. Once on each of its turns when Nib hits a creature with a melee attack, it can take one object weighing 10 pounds or less that the target is wearing or carrying but isn't holding, and it can then move up to half its Speed without provoking Opportunity Attacks.

Actions

Multiattack. Nib makes two attacks, using Shortsword or Shortbow in any combination. It can replace one attack with a use of Snatch and Skitter.

Shortsword. Melee Attack Roll: +4, reach 5 ft. 5 (1d6 + 2) Piercing damage.

Shortbow. Ranged Attack Roll: +4, range 80/320 ft. 6 (1d8 + 2) Piercing damage.

Snatch and Skitter. Nib makes one Shortsword attack. If it hits a creature, that creature is subjected to the following effect. Wisdom Saving Throw: DC 12. Failure: The target has the Frightened condition until the end of its next turn.

Bonus Actions

Nimble Escape. Nib takes the Disengage or Hide action.

📁
Move to folder
👤
Create NPC
🔄
Regenerate
🗑️
Delete
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Butcher of Karrow: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 5 taken name(s) the recording carried
[path] class_npc — class rogue — "thief" (call)
[route] skirmisher-skulker type=Fey mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | skirmisher-skulker: ✓ ("steals one thing and runs") | skirmisher-skulker: no line key in the words — the model's read of its quote
[concept] name: "Nib" — the Name field, beside a description; the field is the fact, the call is not asked
[concept] resolve: archetype=skirmisher type=Fey typeFrom=the route call themes=fey/beguiling mind=sapient style=skulker energy=Radiant mix=both identity=✓ lore=✓
[concept] name: provided "Nib"
[concept] mechanics: none claimed
[concept] signature elements: steals exactly one thing and flees [behavior] | a body of living, dancing light [body] | dazzling flare-and-vanish retreats [aura]
[concept] identity: Nib opens by slipping out of cover to palm exactly one interesting object — a coin, a key, a ring — with a lightning-quick larcenous touch, then wings away trailing fey light before anyone can close on her. Every round after, she circles just out of reach, feints with little thorn-pricks of distraction, and darts back in only for the next theft, always giggling and naming what she's already taken. Bloodied or cornered, she has no stomach for a real fight: she drops everything but her prize, bolts for the nearest crack or canopy, and vanishes into the light, only to torment the same party again from a new hiding place an hour later.
[concept] lore: A courtless fey pickpocket born from a stray gleam of light caught in a hedge-thorn, Nib lives to own for one glorious second whatever is shiniest in a traveler's pocket — and to hear them notice it missing.
[reskin] [path] class body: the rogue stands on the Scout — the class's own print block, nearest CR 0.5
[reskin] the concept outranks the alias: the Scout is a Humanoid and the concept reads Fey — the words RESEMBLE it, they do not name it, so the alias match stands down. Print canon is decided separately and may still run on this sheet
[reskin] print canon route: the Scout's body outranks the skulker seat — no verb in the words names it; the plain skirmisher line
[reskin] print canon defenses: HP 22 -> 16, AC 14 -> 13 — the Scout's at its own CR (a kobold sat at 21 HP where print is 7, critic form-ten 2026-10-01)
[reskin] print canon armor: 13 (leather) — print's Gear line; the 2014 sheet prints it (the Goblin Boss wore "splint", canaries 2026-10-12)
[reskin] print canon array: STR 11, DEX 14, CON 12, INT 11, WIS 13, CHA 11 — the Scout's at its own CR; attack +4 -> +4, DC 12 (print's)
[reskin] donor: skirmisher-1 -> CR 0.5
[reskin] seats: action <- "steals exactly one thing and flees" | trait <- "a body of living, dancing light"
[reskin] [path] decides: class_npc on the Scout · class rogue (the matcher would have said homebrew)
[reskin] print canon: "Nib — pixie thief, steals one thing and runs" heads on the Scout — print's rows ride along; the seat stays
[reskin] claim gate: CR 0.5 but a Fey body — the trait seat stays open (print: a material body carries a trait at every tier)
[reskin] class kit: evasion — the sheet cannot carry it here (role, CR band, movement or a denial)
[reskin] class kit: rogue — "thief": Cunning Action (Assassin/Cunning Action)
[reskin] proper noun: "Nib" — the Name field is a person, not a kind (no print match, no article in the words)
[reskin] inline declared: "Nib" — the call's own answer (person), built from the name
[reskin] inline form: "Nib" — the model's own reading of the name
[reskin] the sheet's declared ask: none — the route call named no mechanic
[reskin] lacks asked: nothing taken away
[reskin] clauses: "Nib — pixie thief" -> has (descriptive), head | "steals one thing and runs" -> has (mechanical) [asked: condition] [askMechanic: relic]
[reskin] open asks handed to the idea call: "steals one thing and runs" [relic] (1 descriptive head(s) withheld — the call is shown asks, not the creature)
[reskin] idea anchored: action — "Nib makes a melee attack roll against a creature's AC; on a hit, she s" answers the GM's "steals one thing and runs"
[reskin] idea unanchored: trait — "Nib's body is a mote of dancing light that sheds dim light in a small " names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 16 of 16 answered; not true of this body: spew, snare-bolt, blink, coating, phase-slip, false-appearance, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, uncanny-sense, mimicry, death-burst, kill-denial
[reskin] pick: "steals one thing and runs" — light-fingers (partial); not acted on: called partial, not exact — missing: steals only on a melee hit from a held/carried non-held object; no flee-and-run escape, no general p
[reskin] menu: taste stands down — action answers the GM's "steals one thing and runs", so role and style do not filter the menu (legality still does); 1 template(s) offered
[reskin] signature idea (action): "Nib makes a melee attack roll against a creature's AC; on a hit, she steals one visible object the target is holding or wearing (a coin, key, ring) and the target must make a Wisdom saving throw or be Frightened of Nib until the end of its next turn, as the sudden absence distracts it." [rider/on_hit/condition] [family: mark] — menu: pounce (+ shelf: lure, sensory-strike, disarm, thrown-burst-seed, delayed-brand, pacify, escalating-dread, terror-pulse, slow-bolt, push-prone, curse-debt, reveal, wind-up, patient-defense, aggro-curse, self-invisibility, focus, feint-slip)
[reskin] lead by this seat's own clause: action — "relic" from the clause this seat serves, not the sheet's "none"
[reskin] composed candidates: none action — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does condition; leading: pounce (on_hit/condition), sensory-strike (save/condition), pacify (save/condition)
[reskin] keys would have bound: action — disarm (steal)
[reskin] classification handed to the fit call: shape=condition
[reskin] word match declined by the call: pounce, sensory-strike, pacify, thrown-burst-seed — the key word does not mean the mechanic here
[reskin] closest refused: action — "pounce" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: a melee hit that steals one held or worn object and forces a Wisdom sa)
[reskin] strike points at its attack: "Snatch and Skitter" makes one Needle attack and adds a Wisdom save — Multiattack offers it in place of one attack, which is the exchange and the whole limit (owner's ruling, 21 November)
[reskin] seat takes its clause: "Snatch and Skitter" is HANDED "Nib — pixie thief" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature authored: no template — the seat wrote it -> Actions/"Snatch and Skitter" ("null")
[reskin] signature idea (trait): "Nib's body is a mote of dancing light that sheds dim light in a small radius and renders her invisible while she is in an area of dim light or darkness, though the light gutters and reveals her for a moment if she takes radiant damage." [trait/always/defense] [family: zone] — menu: phobia, bloodied-fury, blood-frenzy, pack-tactics, shielded-mind, bound, undead-fortitude
[reskin] verb gate stands down: trait — no template shares a verb, but 3 template(s) whose declared stamps match the idea (always/defense): bloodied-fury, shielded-mind, undead-fortitude; the declared data is the warrant and the call is worth making
[reskin] composed candidates: none trait — the zone family has no payload that does "defense" (it offers damage, condition, movement)
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does defense; leading: bloodied-fury (always/defense), shielded-mind (always/defense), undead-fortitude (always/defense)
[reskin] word match declined by the call: phobia, bound, undead-fortitude, shielded-mind — the key word does not mean the mechanic here
[reskin] closest refused: trait — "bloodied-fury" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: grants Invisibility while in dim light or darkness, and ends that Invi)
[reskin] seat answered, but: the call said "Nib's body is a mote of dancing light that sheds dim light in a small radius and renders her invisible while she is in a" is carried by "Wisp-Light", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("grants Invisibility while in dim light or darkness, and ends that Invi") and wrote a trait instead: "Wisp-Light" -> Traits. While Nib is in an area of Dim Light or Darkness, Nib sheds Dim Light in a 5-foot radius and has the Invisible condition
[reskin] authored row numbers: "Wisp-Light" — the call declared 1 number(s) promised
[reskin] free signature row: "Wisp-Light" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] seat takes its clause: "Wisp-Light" is HANDED "Nib — pixie thief" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Wisp-Light" ("Nib's body is a mote of dancing light that sheds dim light in a small radius and renders her invisible while she is in an area of dim light or darkness, though  [authored: the catalog held no shape for it]")
[reskin] credit check: 1 request(s) — 0 yes, 0 part, 1 no
[reskin] credit check reopened: "steals one thing and runs" — "Snatch and Skitter" no longer answers it (the row stays); the call says the sheet does not do it: no theft or object-stealing ability; nothing lets Nib snatch an item and flee with it
[reskin] pick at the catch-up point: "steals one thing and runs" -> light-fingers (partial) — placed as "Light Fingers" (Traits)
[reskin] weapons answered: Needle = none; Gleam = none
[reskin] weapon table: "Gleam" — range 30/90 ft. is not a print range; an unlisted thrown thing is 20/60, a hurled mass 60/240 (the critic's third species read)
[reskin] print canon modes: fly off — the Scout has no such mode and the words name none
[reskin] speed by concept: dropped Fly 30 ft. (hover) — the concept's movement set decides
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] print canon type: the call answered type_source=user for fey, but the GM's words do not name it — the Scout's own type stands
[reskin] print canon alignment: Chaotic Neutral -> Neutral — the Scout's (the Kobold printed Chaotic Neutral — the critic's second species read)
[reskin] print canon type: Fey stays — the Scout is the class's BODY on this path, not this creature's kind (print's own NPC blocks are all Humanoid)
[reskin] print canon languages: "Common" -> "Common plus one other language" — the Scout's
[reskin] print canon attack: "Needle" -> "Shortsword" — the Scout's own row
[reskin] print canon multiattack: "Nib makes two attacks, using Shortsword and Longbow in any combination." — the Scout's own
[reskin] print canon attack: "Longbow" is print's own row — +4, 6 (1d8 + 2), range 150/600 ft. (an exact body at print's CR)
[reskin] print canon attack: "Gleam" -> "Longbow" — the Scout's own ranged row
[reskin] print canon saves: proficient in nothing — the Scout's own set, at this sheet's stats and PB 2 (changed DEX)
[reskin] print canon skills: "Perception +3, Stealth +4" -> "Nature +4, Perception +5, Stealth +6, Survival +5" — the Scout's own skills, each derived from this sheet's stat and PB
[reskin] print canon: chassis row leaves — Bonus Actions/"Fleet Agility" is the chassis's filler — on a class body the kit owns the class's rows
[reskin] print canon: chassis row leaves — Traits/"Lightfoot" is the chassis's filler — on a class body the kit owns the class's rows
[reskin] class weapon: "shortsword" already names a row on this body — no row is renamed to it (fix F: one name, one row)
[reskin] class weapon: Actions/"Longbow" -> "Shortbow" — a rogue fights with a shortbow, not the Scout's
[reskin] multiattack replacement clause: It can replace one attack with a use of Snatch and Skitter.
[reskin] multiattack normalised: "Nib makes two attacks, using Shortsword or Shortbow in any combination. It can replace one a"
[reskin] free-row budget by card size: CR 0.5 sits in band 0-2, where print runs 1-4 rows (p20-p90, Multiattack excluded); this card already carries 5 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 0) — "Wisp-Light" [no template]
[reskin] lint: 0 findings
[reskin] audit sees the ask: 3 row(s) shown with the clause they were written for
[reskin] name check asked: 2 row(s) the model named: "Wisp-Light", "Snatch and Skitter"
[reskin] name check: "Wisp-Light" promises other — no mismatch the engine can confirm
[reskin] name check: "Snatch and Skitter" promises other (Frightened) — no mismatch the engine can confirm
[reskin] element expressed: Wisp-Light carries "a body of living, dancing light" — "Nib sheds Dim Light in a 5-foot radius"
[reskin] audit: [Snatch and Skitter: The name and the GM's ask prom… creature is subjected to the following effect."), Snatch and Skitter: The Frightened condition is im…tened condition until the end of its next turn.")]
[reskin] audit rename held — "Snatch and Skitter" was written for the GM's own clause (cl_1wvbu61: "steals one thing and runs"), so "Frightful Feint" does not land; the finding stands as logged
[reskin] audit defect: Actions/"Snatch and Skitter" [model-written] low other — The Frightened condition is imposed with no stated source to be afraid of and no save-and-stay mechanic, so a GM cannot rule on the fear's object during the target's turn. — Tie the Frightened condition to Nib as its source or replace it with a condition whose adjudication is self-contained. (about: "The target has the Frightened condition until the end of its next turn.")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] clause id by substring: "Nimble Escape" carries "thief" which is not a whole clause — the seat surgery cut it; resolved to cl_i34sto
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path class_npc
[reskin] done: "Nib" — donor skirmisher-1, CR 0.5
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] not statted: nothing listed
[harness] enrichment not run (0 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[judge] 1 request(s): 1 yes, 0 part, 0 no
[judge] "steals one thing and runs" — yes (Light Fingers) [engine: answered (Light Fingers)]
[harness] replay identical to 06-nib.json
```

---

## 07. Brannoc Emberwrought — CR 4

**Input:** `dwarf artificer`
**Donor:** skirmisher-8-hurler -> CR 4 (invented — no printed peer)
**Signature:** library

### Block
```
Brannoc Emberwrought

Medium Construct, Neutral

AC 15
Initiative +4 (14)

HP 75 (10d8 + 30)

Speed 40 ft.

MOD
SAVE
STR
18
+4
+4
INT
15
+2
+2
MOD
SAVE
DEX
18
+4
+6
WIS
14
+2
+4
MOD
SAVE
CON
16
+3
+3
CHA
10
+0
+0

Skills Perception +4, Stealth +6

Immunities Fire, Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned

Senses darkvision 60 ft.; Passive Perception 14

Languages Common

CR 4 (XP 1,100; PB +2)

Traits

Walking Workshop. At the start of each of Brannoc's turns, Brannoc regains 5 (1d10) Hit Points, and any condition or effect on it that a successful repair would end, such as the Prone or Restrained condition, ends.

Bulwark Treads. Brannoc ignores Difficult Terrain, and Opportunity Attacks against it are made with Disadvantage.

Actions

Multiattack. Brannoc makes two attacks, using Piston Arm or Alchemical Hammer in any combination.

Piston Arm. Melee Attack Roll: +6, reach 5 ft. 7 (1d6 + 4) Bludgeoning damage plus 4 (1d8) Fire damage.

Alchemical Hammer. Ranged Attack Roll: +6, range 20/60 ft. 9 (2d4 + 4) Bludgeoning damage. Hit or Miss: Immediately after the attack, its alchemical hammer returns to Brannoc's grasp.

Clockwork Grenade (Recharge 5-6). Brannoc hurls its alchemical hammer at a point it can see within 90 feet. Dexterity Saving Throw: DC 13, each creature in a 5-foot-radius Sphere centered on that point. Failure: 24 (7d6) Fire damage. If the target is Large or smaller, it has the Prone condition. Success: Half damage.

Bonus Actions

Fleet Agility. Brannoc takes the Dash or Disengage action.

📁
Move to folder
👤
Create NPC
🔄
Regenerate
🗑️
Delete
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Nib: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 6 taken name(s) the recording carried
[concept] thin concept expanded before routing: dwarf artificer — A dwarf artificer opens combat by hurling an alchemically-charged hammer or a clockwork grenade from mid-range, then repositions behind cover to reload and re-arm while its clockwork servitor arms harass the front line. Every round it alternates suppressing thrown fire with tinkeri
[concept] expansion answered: type=Construct (type_source=inferred) material=iron size=Medium mind=sapient
[concept] expansion attack mode: mixed
[concept] expansion signature: thrown-weapon
[path] homebrew — "dwarf artificer" (call)
[route] skirmisher-hurler type=Construct mechanics=thrown-weapon, snare — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | skirmisher-hurler: ✓ ("opens combat by hurling an alchemically-") | brute-charger: the call read "charge" as not meaning that mechanic here — no override | skirmisher-hurler stands: every key that would override it was read as a figure of speech | skirmisher-hurler: no line key in the words — the model's read of its quote
[concept] resolve: archetype=skirmisher type=Construct typeFrom=the route call themes=forged/armed mind=sapient style=hurler energy=Fire mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: thrown-weapon, snare
[concept] signature elements: thrown alchemical hammers and clockwork grenades [object] | a re-arming, self-repairing iron chassis [body] | prepared tunnels and traps sprung in retreat [behavior]
[concept] identity: A dwarf artificer opens combat by hurling an alchemically-charged hammer or a clockwork grenade from mid-range, then repositions behind cover to reload and re-arm while its clockwork servitor arms harass the front line. Every round it alternates suppressing thrown fire with tinkering buffs on its own gear, and under pressure it fights to the last charge — retreating only to spring a mined tunnel or collapse a passage it prepared days ago.
[concept] lore: An exile from a fallen forge-citadel, the artificer wanders the under-road trading repairs for scrap, and wants nothing more than the components to rebuild the engine that will bring its city's furnaces back to life.
[reskin] mind tier held: WIS stays 14 against "capable" — the card's 14 is already capable
[reskin] mind tier held: CHA stays 10 against "ordinary" — the card's 10 is already ordinary
[reskin] mind tier: INT 10 -> 15 — the call read this creature as capable at CR 4
[reskin] donor: skirmisher-8-hurler -> CR 4 (invented — no printed peer)
[reskin] seats: action <- "prepared tunnels and traps sprung in retreat" | trait <- "a re-arming, self-repairing iron chassis"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] name_element answered: Emberwrought = imagery; Alchemical Hammer = imagery
[reskin] name element refused: "Alchemical Hammer" was called imagery, but its element word stands alone — a fused compound makes no claim, a bare one does
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "Brannoc" — the call's own answer (person), built from the name
[reskin] inline form: "Brannoc" — the model's own reading of the name
[reskin] the sheet's declared ask: burst — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] lacks refused: "dwarf artificer" names no absence — nothing in it takes anything away
[reskin] clauses: "dwarf artificer" -> has (descriptive), head
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause; the call rolls unanchored as before
[reskin] idea unanchored: action — "Brannoc slams a pressure plate or pulls a concealed pin, and the groun" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "Brannoc's iron chassis is a walking workshop: at the start of each of " names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 29 of 29 answered; not true of this body: snare, shield-bash, snare-bolt, phase-slip, heated-body, false-appearance, absorption, bloodied-burst, adhesive, spider-climb, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, warded-mending, mimicry, gaze-aura, blurred-form, death-burst, hook-rider, life-drain
[reskin] menu pruned: action — thrown-burst-seed (the sheet cannot render them)
[reskin] signature idea (action): "Brannoc slams a pressure plate or pulls a concealed pin, and the ground he has already prepared erupts in a line of buried charges behind him as he withdraws. Each creature of Brannoc's choice in a line originating from a point he can see within range must make a Dexterity saving throw; on a failure it takes Fire damage and has the Prone condition as the floor bucks and splinters beneath it." [action/save/damage] [family: nova] — menu: condition-payoff, throw-retrieve, lure, sensory-strike, disarm, exploiter, execute, herd, drain, curse-debt (+ shelf: delayed-brand, patient-defense, second-wind, aggro-curse, self-invisibility, focus, feint-slip, coating, snap-shot, riposte, answering-strike, affliction, contagion, charge-push, pounce, isolation, bolt-mark)
[reskin] composed candidates: none action — the nova family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — burst: throw-retrieve
[reskin] menu ordered by the idea's stamps: action — idea fires save/does damage; leading: throw-retrieve (always/damage), condition-payoff (save/damage), execute (save/damage)
[reskin] classification handed to the fit call: mechanic=thrown-weapon, snare
[reskin] word match declined by the call: condition-payoff, execute, herd, drain, curse-debt, lure, sensory-strike, disarm, pounce, throw-retrieve — the key word does not mean the mechanic here
[reskin] closest refused: action — "exploiter" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: a line/area of buried charges the creature originates from a chosen po)
[reskin] seat answered, but: the call said "Brannoc slams a pressure plate or pulls a concealed pin, and the ground he has already prepared erupts in a line of buri" is carried by "Buried Charges", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: action — the call refused every template for no_fit ("a line/area of buried charges the creature originates from a chosen po") and wrote an action instead: "Buried Charges" -> Actions. *Dexterity Saving Throw*: DC 13, each creature in a 30-foot Line. *Failure:* 14 (4d6) Fire damage, and the target has th
[reskin] authored row numbers: "Buried Charges" — the call declared (unanswered) number(s) promised
[reskin] value check: "Buried Charges" EV 26.5 vs floor 5.2 (one attack of 2) — dice 14 → 10 (scaled down to the ceiling); a nova already stands — kept ungated, dice to 10 at the ceiling
[reskin] signature authored: no template — the seat wrote it -> Actions/"Buried Charges" ("Brannoc slams a pressure plate or pulls a concealed pin, and the ground he has already prepared erupts in a line of buried charges behind him as he withdraws. E [authored: the catalog held no shape for it]")
[reskin] trait gated by AC: "guarded-stance" is off the menu — AC 15 already beats print's 14 at CR 4, and print ships no persistent Disadvantage-to-be-hit trait (0 of 329)
[reskin] menu pruned: trait — guarded-stance (the sheet cannot render them)
[reskin] signature idea (trait): "Brannoc's iron chassis is a walking workshop: at the start of each of its turns, it regains a small number of hit points, and any condition or effect on it that would be ended by a successful repair (such as being Prone or Restrained) ends as clockwork arms weld, brace and tighten its plates." [trait/start_of_turn/defense] [family: heal] — menu: phobia, terrain-walk, bloodied-fury, blood-frenzy, pack-tactics, berserk, shielded-mind, evasion, relentless-pursuit, bound, relic-object, guarded-stance, undead-fortitude, truth-aura, fear-aura, assassinate, kill-denial
[reskin] composed candidates: none trait — the heal family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires start_of_turn/does defense; leading: truth-aura (start_of_turn/condition), fear-aura (start_of_turn/condition), bloodied-fury (always/defense)
[reskin] classification handed to the fit call: mechanic=thrown-weapon, snare
[reskin] word match declined by the call: terrain-walk, bound — the key word does not mean the mechanic here
[reskin] closest refused: trait — "relic-object" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: regains a few hit points at the start of its own turn and ends conditi)
[reskin] seat answered, but: the call said "regains a few hit points at the start of its own turn and ends conditions such as Prone or Restrained on itself" is carried by "Walking Workshop", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("regains a few hit points at the start of its own turn and ends conditi") and wrote a trait instead: "Walking Workshop" -> Traits. At the start of each of Brannoc's turns, Brannoc regains 5 (1d10) Hit Points, and any condition or effect on it that a s
[reskin] authored row numbers: "Walking Workshop" — the call declared 1 number(s) promised
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Walking Workshop" ("Brannoc's iron chassis is a walking workshop: at the start of each of its turns, it regains a small number of hit points, and any condition or effect on it that [authored: the catalog held no shape for it]")
[reskin] weapons answered: Piston Arm = none; Alchemical Hammer = light hammer; Clockwork Grenade = none; Seizer Arm = none
[reskin] weapon declared: "Alchemical Hammer" is a light hammer — the call's own answer (the name alone read warhammer)
[reskin] weapon dice follow the weapon: "Alchemical Hammer" is a light hammer (d4) — "8 (1d8 + 4)" becomes "9 (2d4 + 4)", print's rule of keeping the die and scaling the count
[reskin] weapon table: "Alchemical Hammer" — range 30/90 ft. is not a print range; an unlisted thrown thing is 20/60, a hurled mass 60/240 (the critic's third species read)
[reskin] chassis nova: "Clockwork Grenade (Recharge 5-6)" — the skirmisher-8-hurler's own nova row (its "Hurled Burst", renamed by the model); geometry, cap and rider lines below are its edits
[reskin] speed by concept: dropped Climb 40 ft. — the concept's movement set decides
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] attack name by anatomy: "Alchemical Hammer" -> "Alchemical Hammer" — Alchemical Hammer names a melee weapon on a ranged row
[reskin] element immunity: Fire — the call read this creature's energy as Fire and print gives a body of its element immunity to it (Winter Wolf, Hell Hound, Remorhaz: 8 of 8 immune, 0 resistant); its melee rows stay physical
[reskin] element immunity: Fire (merged into the header write)
[reskin] immunities stamped for type: Construct -> Fire, Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned
[reskin] name-canon stands down: the path answered homebrew on "dwarf artificer" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] multiattack replacement clause: It can replace one attack with a use of Buried Charges.
[reskin] free-row budget by card size: CR 4 sits in band 3-5, where print runs 2-5 rows (p20-p90, Multiattack excluded); this card already carries 5 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] free row over budget: Actions/"Buried Charges" leaves at ship — this sheet's free-row budget (0) is spent by a row that SHIPPED
[reskin] multiattack re-read — "Buried Charges" left; "Multiattack" now reads "Brannoc makes two attacks, using Piston Arm or Alchemical Hammer in any combination."
[reskin] free-row budget: 2 candidate(s) reached the finished sheet, 1 kept (budget 0) — "Walking Workshop" [no template]
[reskin] lint: orphan-condition-ref: "Restrained" is referenced as a state but nothing on the sheet applies it
[reskin] name check asked: 5 row(s) the model named: "Walking Workshop", "Bulwark Treads", "Piston Arm", "Alchemical Hammer", "Clockwork Grenade"
[reskin] name check: "Walking Workshop" promises healing — no mismatch the engine can confirm
[reskin] name check: "Bulwark Treads" promises protection — no mismatch the engine can confirm
[reskin] name check: "Piston Arm" promises damage, says damage ("Piston", Bludgeoning) — no mismatch the engine can confirm
[reskin] name check: "Alchemical Hammer" promises damage, says damage ("Hammer", Bludgeoning) — no mismatch the engine can confirm
[reskin] name check: "Clockwork Grenade" promises damage, says damage ("Grenade", Fire) — no mismatch the engine can confirm
[reskin] element expressed: Walking Workshop carries "a re-arming, self-repairing iron chassis" — "Brannoc regains 5 (1d10) Hit Points, and any condition or effect on it that a su"
[reskin] audit: [Walking Workshop: The trait depends on the undefin…such as the Prone or Restrained condition, ends"), Alchemical Hammer: The name promises an alchemical…s alchemical hammer returns to Brannoc's grasp."), Clockwork Grenade (Recharge 5-6): The entry names …al hammer at a point it can see within 90 feet.")]
[reskin] audit rename blocked — "Returning Warhammer" is a warhammer and "Alchemical Hammer" is a light hammer; the row's numbers are the light hammer's and a rename may not re-weapon it
[reskin] audit defect: Traits/"Walking Workshop" [model-written] high untrackable — The trait depends on the undefined state 'a successful repair,' which nothing in the block defines or creates, and the 'such as' list is open-ended, leaving the GM to guess which conditions end and on what rules basis. — Replace the repair-based clause with a closed list of specific conditions Brannoc can end at the start of its turn. (about: "any condition or effect on it that a successful repair would end, such as the Prone or Restrained condition, ends")
[reskin] audit defect: Actions/"Clockwork Grenade" [catalog] high misnamed — The entry names a clockwork grenade but its text narrates hurling the alchemical hammer, so a GM cannot tell whether the grenade is a separate piece of gear, the hammer itself, or a reskinned attack—and the Saves/Success clauses then apply to 'the alchemical hammer' being the weapon thrown. — State what object the grenade is and make the hurl consistent with the Alchemical Hammer action's returning weapon. (about: "Brannoc hurls its alchemical hammer at a point it can see within 90 feet.")
[reskin] clause unresolved: "Walking Workshop" carries "Brannoc's iron chassis is a walking workshop: at the sta", which matches no clause on the sheet — no coverage credit by id
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] done: "Brannoc Emberwrought" — donor skirmisher-8-hurler, CR 4
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] not statted: nothing listed
[harness] enrichment not run (1 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[harness] replay identical to 07-brannoc-emberwrought.json
```

---

## 08. Whisperclaw — CR 6

**Input:** `tabaxi assassin`
**Donor:** skirmisher-3 -> CR 6
**Signature:** library

### Block
```
Whisperclaw
Medium humanoid, neutral
Armor Class

15 (leather)

Hit Points: 

117 (18d8 + 36)

Speed: 

30 ft., climb 30 ft.

STR	DEX	CON	INT	WIS	CHA


11 (+0)

	

18 (+4)

	

14 (+2)

	

16 (+3)

	

11 (+0)

	

10 (+0)

Skills: 

Perception +3, Stealth +7

Saving Throws: 

DEX +7

Damage Resistances: 

poison

Senses: 

darkvision 60 ft., passive Perception 13

Languages: 

Common, Thieves' cant

Challenge

6 (2,300 XP)

Proficiency Bonus:

+3

Surprise Attack.During the first round of each combat, the whisperclaw has advantage on attack rolls against any creature that hasn't taken a turn. If the whisperclaw hits a creature during that round, the target takes an extra 7 (2d6) piercing damage.
Evasion.If the whisperclaw is subjected to an effect that allows it to make a Dexterity saving throw to take only half damage, the whisperclaw instead takes no damage if it succeeds on the save and only half damage if it fails. It can't use this trait if it is incapacitated.
Cunning Action (Bonus Action).The whisperclaw takes the Dash, Disengage, or Hide action.

Actions
Multiattack: The whisperclaw makes two attacks, using Shortsword or Shortbow.
Shortsword: Melee Weapon Attack: +7 to hit, reach 5 ft., one target. Hit: 8 (1d8 + 4) piercing damage plus 9 (2d8) poison damage, and the target must succeed on a DC 15 Constitution saving throw or be poisoned until the start of the whisperclaw's next turn.
Shortbow: Ranged Weapon Attack: +7 to hit, range 80/320 ft., one target. Hit: 8 (1d8 + 4) piercing damage.
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Brannoc Emberwrought: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 7 taken name(s) the recording carried
[concept] thin concept expanded before routing: tabaxi assassin — A tabaxi assassin opens from the dark — climbing, stalking, and holding its strike until the perfect kill-line presents itself — then commits to a short, brutal flurry of poisoned blade-work meant to end the fight in one exchange. Once bloodied or exposed, it breaks contact, re-cli
[concept] expansion answered: type=Humanoid (type_source=inferred) material=venom size=Medium mind=sapient
[concept] expansion attack mode: melee
[concept] expansion signature: snare
[path] class_npc — class rogue — species tabaxi — "assassin" (call)
[route] skirmisher-skulker type=Humanoid mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | skirmisher-skulker: ✓ ("opens from the dark — climbing, stalking") | skirmisher-skulker: no line key in the words — the model's read of its quote | bane refused: the words carry no weakness clause and the call did not claim one, so "Poison" is a guess from what the creature is, not the GM's ask
[concept] resolve: archetype=skirmisher type=Humanoid typeFrom=the route call themes=armed/venomous mind=sapient style=skulker energy=Poison mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: ambush strike from concealment [behavior] | poisoned blade-work [object] | climbing escape and re-approach [behavior]
[concept] identity: A tabaxi assassin opens from the dark — climbing, stalking, and holding its strike until the perfect kill-line presents itself — then commits to a short, brutal flurry of poisoned blade-work meant to end the fight in one exchange. Once bloodied or exposed, it breaks contact, re-climbs, and circles to re-open from a new blind angle, patient and cold rather than proud; it never brawls to the death it was paid to avoid. It toys with prey only as long as patience pays, and flees on its own terms when the odds turn.
[concept] lore: Sworn to a shadow-guild that trades in quiet deaths, the tabaxi assassin takes contracts it can finish unseen and vanishes over the rooftops with the coin before the body cools.
[reskin] energy withheld: Poison on a Humanoid with no Poison in the concept's own words (fixed phrases read first)
[reskin] [path] class body: the rogue stands on the Assassin — the class's own print block, nearest CR 6
[reskin] print canon route: the Assassin's body outranks the skulker seat — no verb in the words names it; the plain skirmisher line
[reskin] print canon array: STR 11, DEX 18, CON 14, INT 16, WIS 11, CHA 10 — the Assassin's, DEX fitted to +7
[reskin] donor: skirmisher-3 -> CR 6
[reskin] seats: action <- "ambush strike from concealment" | trait <- "poisoned blade-work"
[reskin] [path] decides: class_npc on the Assassin · class rogue (the matcher would have said print-plain Assassin)
[reskin] print canon: "tabaxi assassin" heads on the Assassin — print's rows ride along; the seat stays
[reskin] species kit: Cat's Dash — "Fleet Agility" already grants Dash; one mechanic, one row
[reskin] species kit: tabaxi — "assassin": header lines only; Climb 30 ft.; darkvision 60 ft.
[reskin] class kit: rogue — "assassin": Cunning Action (Assassin/Cunning Action), Evasion (evasion), Surprise Attack (assassinate)
[reskin] inline declared: "the whisperclaw" — the call's own answer (kind), built from the name; the rules would have said "Whisperclaw"
[reskin] inline form: "the whisperclaw" — the model's own reading of the name
[reskin] energy rider withheld: Poison on a Humanoid with no Poison in the concept's own words
[reskin] the sheet's declared ask: snare — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] lacks refused: "sworn to a shadow-guild that trades in quiet deaths" quotes nothing the user typed
[reskin] clauses: "tabaxi assassin" -> has (descriptive), head
[reskin] extraction: 7 of 9 model clauses quote nothing the user typed and leave the record ("climbing", "poisoned blade-work", "holds its strike until the perfect kill-line presents itself", …)
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (1 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "The whisperclaw's poisoned blade leaves a slow-burning venom in the wo" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The whisperclaw's fur is a dead-matte black that drinks torchlight and" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 30 of 30 answered; not true of this body: snare, gaze-single, random-ray, spew, snare-bolt, blink, phase-slip, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, terrain-walk, aberrant-ground, faultless-tracker, web-walker, uncanny-sense, marking-light, relic-object, warded-mending, mimicry, gaze-aura, blurred-form, death-burst, kill-denial, hook-rider, life-drain, shield-bash
[reskin] signature idea (action): "The whisperclaw's poisoned blade leaves a slow-burning venom in the wound; a creature struck by its Dagger must succeed on a Constitution saving throw or have the Poisoned condition, and while Poisoned it can't take Reactions and its Speed is halved as numbness climbs its limbs." [rider/on_hit/condition] [family: payoff] — menu: affliction, contagion, stunning-strike, charge-push, pounce, isolation, bolt-mark, charge, bolt-restrain (+ shelf: thrown-burst, throw-retrieve, ground-burst, sensory-strike, disarm, thrown-burst-seed, delayed-brand, rampage, patient-defense, second-wind, aggro-curse, self-invisibility, focus, feint-slip, coating, snap-shot, riposte, answering-strike)
[reskin] composed candidates on the menu: action — composed:payoff:condition (the payoff family's options, built before the call looks)
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does condition; leading: affliction (on_hit/condition), contagion (on_hit/condition), stunning-strike (on_hit/condition)
[reskin] word match declined by the call: affliction, stunning-strike, bolt-mark, composed:payoff:condition, disarm, delayed-brand — the key word does not mean the mechanic here
[reskin] closest refused: action — "contagion" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: no offered rider halves the poisoned target's Speed and bars its React)
[reskin] seat answered, but: the call said "The whisperclaw's poisoned blade leaves a slow-burning venom in the wound; a creature struck by its Dagger must succeed " is carried by "Numbing Venom", and no such row is on this sheet — the clause stays open
[reskin] strike points at its attack: "Numbing Venom" makes one Dagger attack and adds a Constitution save — Multiattack offers it in place of one attack, which is the exchange and the whole limit (owner's ruling, 21 November)
[reskin] seat takes its clause: "Numbing Venom" is HANDED "tabaxi" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature authored: no template — the seat wrote it -> Actions/"Numbing Venom" ("null")
[reskin] signature idea (trait): "The whisperclaw's fur is a dead-matte black that drinks torchlight and muffles sound — it has Advantage on Dexterity (Stealth) checks and can attempt to Hide even in dim light, and creatures relying on sight have Disadvantage on Perception checks to spot it." [trait/always/defense] [family: mark] — menu: spider-climb, phobia, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, guarded-stance, undead-fortitude, truth-aura, fear-aura, sealed-body
[reskin] verb gate stands down: trait — no template shares a verb, but 6 template(s) whose declared stamps match the idea (always/defense): bloodied-fury, death-restoration, shielded-mind, guarded-stance, undead-fortitude, sealed-body; the declared data is the warrant and the call is worth making
[reskin] composed candidates: none trait — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does defense; leading: bloodied-fury (always/defense), death-restoration (always/defense), shielded-mind (always/defense)
[reskin] word match declined by the call: bloodied-fury, death-restoration, shielded-mind, guarded-stance, undead-fortitude, sealed-body, spider-climb, phobia, blood-frenzy, pack-tactics, berserk, relentless-pursuit, bound, truth-aura, fear-aura — the key word does not mean the mechanic here
[reskin] closest refused: trait — "phobia" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: grants Advantage on Dexterity (Stealth) checks and lets the creature H)
[reskin] seat answered, but: the call said "The whisperclaw's fur is a dead-matte black that drinks torchlight and muffles sound — it has Advantage on Dexterity (St" is carried by "Light-Drinking Pelt", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("grants Advantage on Dexterity (Stealth) checks and lets the creature H") and wrote a trait instead: "Light-Drinking Pelt" -> Traits. The whisperclaw has Advantage on Dexterity (Stealth) checks, can attempt to Hide even in dim light, and creatures relyin
[reskin] authored row numbers: "Light-Drinking Pelt" — the call declared 0 number(s) promised
[reskin] free signature row: "Light-Drinking Pelt" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] seat takes its clause: "Light-Drinking Pelt" is HANDED "tabaxi" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] trait ceiling: "Light-Drinking Pelt" does not ship — 3 traits already, and print's ceiling for a meat body is 3
[reskin] weapons answered: Dagger = dagger; Hand Crossbow = hand crossbow
[reskin] weapon dice keep the budget's die: "Dagger" is a dagger (d4), but 5d4 passes print's largest d4 attack row (3d4) — "17 (3d8 + 4)" stands
[reskin] weapon dice follow the weapon: "Hand Crossbow" is a hand crossbow (d6) — "13 (2d8 + 4)" becomes "14 (3d6 + 4)", print's rule of keeping the die and scaling the count
[reskin] weapon table: "Hand Crossbow" — a launcher, never thrown, range 30/120
[reskin] print canon modes: climb off — the Assassin has no such mode and the words name none
[reskin] speed by body: a Humanoid walks 30 ft. (print's people; a hermit ran 50 — critic's audit 2026-10-02)
[reskin] speed by concept: dropped Climb 30 ft. — the concept's movement set decides
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] print canon alignment: Neutral Evil -> Neutral — the Assassin's (the Kobold printed Chaotic Neutral — the critic's second species read)
[reskin] print canon languages: "Common" -> "Common, Thieves' cant" — the Assassin's
[reskin] print canon attack: "Dagger" -> "Shortsword" — the Assassin's own row
[reskin] print canon attack: "Hand Crossbow" -> "Light Crossbow" — the Assassin's own ranged row
[reskin] on-hit extra retyped: "Surprise Attack" adds Piercing, not Bludgeoning — the hit's own type (Shortsword)
[reskin] print canon defenses: resistances none -> Poison — the Assassin's own header lines
[reskin] print canon: chassis row leaves — Bonus Actions/"Fleet Agility" is the chassis's filler — on a class body the kit owns the class's rows
[reskin] print canon: chassis row leaves — Traits/"Silent Prowl" is the chassis's filler — on a class body the kit owns the class's rows
[reskin] class weapon: "shortsword" already names a row on this body — no row is renamed to it (fix F: one name, one row)
[reskin] class weapon: Actions/"Light Crossbow" -> "Shortbow" — a rogue fights with a shortbow, not the Assassin's
[reskin] final price: print's Multiattack: the round ran 68 against the card's 35 — the attack rows re-solve at 54% (2 attacks off one row after a supersede)
[reskin] multiattack replacement clause: It can replace one attack with a use of Numbing Venom.
[reskin] free-row budget by card size: CR 6 sits in band 6-9, where print runs 3-5 rows (p20-p90, Multiattack excluded); this card already carries 6 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] name check asked: 1 row(s) the model named: "Numbing Venom"
[reskin] name check: "Numbing Venom" promises condition (Poisoned) — no mismatch the engine can confirm
[reskin] audit: [Numbing Venom: The Shortsword already poisons and …soned condition until the end of its next turn.")]
[reskin] audit defect: Actions/"Numbing Venom" [model-written] medium weak — The Shortsword already poisons and the replaced attack still lands full Shortsword damage, so the added save only imposes Poisoned on a creature a hit has likely already poisoned — the row's own payload is a condition the target usually already has. — Give Numbing Venom a distinct effect that stacks with or differs from the Shortsword's rider rather than re-imposing Poisoned on a creature just hit. (about: "The whisperclaw makes one Shortsword attack. If it hits a creature, that creature is subjected to the following effect. *Constitution Saving Throw*: DC 15. *Failure:* The target has the Poisoned condition until the end of its next turn.")
[reskin] seed share: 0 of 2 signature row(s) came from a seed — the sameness metric
[reskin] clause id by substring: "Surprise Attack" carries "assassin" which is not a whole clause — the seat surgery cut it; resolved to cl_1vsnze0
[reskin] clause id by substring: "Evasion" carries "assassin" which is not a whole clause — the seat surgery cut it; resolved to cl_1vsnze0
[reskin] clause id by substring: "Cunning Action" carries "assassin" which is not a whole clause — the seat surgery cut it; resolved to cl_1vsnze0
[reskin] signature tally: 2 seat(s) -> 2 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 0 of 0 · path class_npc
[reskin] species kit: Climb 30 ft. — a tabaxi's own
[reskin] multiattack re-read — "Numbing Venom" left; "Multiattack" now reads "The whisperclaw makes two attacks, using Shortsword or Shortbow in any combination."
[reskin] strike removed at ship: Actions/"Numbing Venom" — its save hands out Poisoned, which "Shortsword" already applies on a hit; the row and its clause in the Multiattack leave
[reskin] done: "Whisperclaw" — donor skirmisher-3, CR 6
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] not statted: nothing listed
[reskin] 2014 conversion: one lint-gated call — both printings saved
[harness] enrichment not run (1 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[harness] replay identical to 08-whisperclaw.json
```

---

## 09. Korrak Stormhide — CR 5

**Input:** `bugbear barbarian chief`
**Donor:** defender-5 -> CR 5
**Signature:** library

### Block
```
Korrak Stormhide

Medium Humanoid, Chaotic Evil

AC 19
Initiative +2 (12)

HP 77 (14d8 + 14)

Speed 30 ft.

MOD
SAVE
STR
16
+3
+6
INT
8
-1
-1
MOD
SAVE
DEX
14
+2
+2
WIS
11
+0
+0
MOD
SAVE
CON
13
+1
+4
CHA
9
-1
-1

Skills Athletics +6, Perception +3

Senses darkvision 60 ft.; Passive Perception 13

Languages Common, Goblin

CR 5 (XP 1,800; PB +3)

Traits

Storm Mantle Shockwave. At the end of each of Korrak's turns, each creature in a 5-foot Emanation originating from Korrak takes 5 (1d10) Bludgeoning damage.

Bloodied Frenzy. While Bloodied, Korrak has Advantage on attack rolls and saving throws.

Abduct. Korrak needn't spend extra movement to move a creature it is grappling.

Actions

Multiattack. Korrak makes two attacks, using Grab or Greataxe in any combination.

Grab. Melee Attack Roll: +6, reach 10 ft. 16 (2d12 + 3) Bludgeoning damage. If the target is a Medium or smaller creature, it has the Grappled condition (escape DC 14).

Greataxe. Melee Attack Roll: +6, reach 5 ft. 17 (4d6 + 3) Slashing damage.

War-Drum Pulse (Recharge 5-6). Dexterity Saving Throw: DC 14, each creature in a 10-foot Emanation originating from Korrak. Failure: 17 (5d6) Bludgeoning damage. Success: Half damage.

📁
Move to folder
👤
Create NPC
🔄
Regenerate
🗑️
Delete
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Whisperclaw: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 8 taken name(s) the recording carried
[concept] thin concept expanded before routing: bugbear barbarian chief — The chief opens a fight by hurling a javelin and then surfing a wave of thunderous rage into the thickest cluster of the party, its bellowing war-cry shoving foes back with concussive force. Every round after that it stays in the thick of it, alternating cleaving greataxe b
[concept] expansion answered: type=Humanoid (type_source=inferred) material=hide size=Large mind=sapient
[concept] expansion attack mode: mixed
[concept] expansion signature: aura
[path] filled: the head clause names the barbarian's "barbarian" and the call named no class — a Bugbear Warrior who is one stands on its own body with the class on top (owner's ruling, 2026-11-15)
[path] class_npc — Bugbear Warrior (is) — class barbarian — "barbarian" (call)
[route] defender-leader type=Humanoid mechanics=thrown-weapon, aura — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | defender-leader: ✓ ("its bellowing war-cry shoving foes back ") | skirmisher-skulker: the call read "hide" as not meaning that mechanic here — no override | defender-leader stands: every key that would override it was read as a figure of speech | defender-leader: no line key in the words — the model's read of its quote
[concept] resolve: archetype=defender type=Humanoid typeFrom=the route call themes=bestial/elemental mind=sapient style=leader energy=Thunder mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: thrown-weapon, aura
[concept] signature elements: rage-fed war-cry that shoves and staggers [behavior] | cleaving greataxe and hurled javelin [object] | storm-mantle of hide and bone trophies [body]
[concept] identity: The chief opens a fight by hurling a javelin and then surfing a wave of thunderous rage into the thickest cluster of the party, its bellowing war-cry shoving foes back with concussive force. Every round after that it stays in the thick of it, alternating cleaving greataxe blows with a ground-shaking stomp that knocks smaller combatants prone, feeding off its own fury. Under pressure it becomes more terrible, not less — it fights to the death, roaring louder the worse it bleeds, and never once considers retreat.
[concept] lore: Bugbear war-chiefs are the strongest of their raiding band, and a chief wears a mantle of storm-taken hides and carries a drum of stretched hide into battle, believing the thunder is the voice of the storm-father claiming the field.
[reskin] energy withheld: Thunder on a Humanoid with no Thunder in the concept's own words (fixed phrases read first)
[reskin] the concept outranks the alias: the Bugbear Warrior is a Fey and the concept reads Humanoid — the words RESEMBLE it, they do not name it, so the alias match stands down. Print canon is decided separately and may still run on this sheet
[reskin] print canon route: the Bugbear Warrior's body outranks the leader seat — no verb in the words names it; the plain defender line
[reskin] print canon array: STR 16, DEX 14, CON 13, INT 8, WIS 11, CHA 9 — the Bugbear Warrior's, STR fitted to +6
[reskin] donor: defender-5 -> CR 5
[reskin] seats: action <- "rage-fed war-cry that shoves and staggers" | trait <- "storm-mantle of hide and bone trophies"
[reskin] [path] decides: class_npc on the Bugbear Warrior · class barbarian (the matcher would have said homebrew)
[reskin] print canon: "bugbear barbarian chief" heads on the Bugbear Warrior — print's rows ride along; the seat stays
[reskin] class kit: rampage — the sheet cannot carry it here (role, CR band, movement or a denial)
[reskin] class kit: barbarian — "barbarian": Bloodied Frenzy (Berserker/Bloodied Frenzy)
[reskin] inline declared: "Korrak" — the call's own answer (person), built from the name
[reskin] inline form: "Korrak" — the model's own reading of the name
[reskin] save dc derived: DC 15 -> 14 (8 + PB 3 + the sheet's best 3) — no stat on the sheet reached it
[reskin] the sheet's declared ask: shove — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "bugbear barbarian chief" -> has (descriptive), head
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (1 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "Korrak slams the butt of his axe or a fist into the ground, and a thun" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The storm-mantle of hide and bone trophies rattles with every bellow; " names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 27 of 27 answered; not true of this body: seal, shield-bash, random-ray, shell-withdraw, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, uncanny-sense, marking-light, sealed-body, warded-mending, mimicry, gaze-aura, kill-denial, hook-rider, life-drain
[reskin] menu pruned: action — snap-shot (the sheet cannot render them)
[reskin] signature idea (action): "Korrak slams the butt of his axe or a fist into the ground, and a thunderous war-drum pulse erupts in a 15-foot emanation; each creature of Korrak's choice in that area must succeed on a Strength saving throw or be shoved up to 10 feet away from him and fall Prone." [action/save/movement] [family: nova] — menu: throw-retrieve, active-toll, ground-burst, terror-pulse, slow-bolt, disarm, push-prone, herd, curse-debt, reveal, wind-up (+ shelf: patient-defense, lay-on-hands, second-wind, aggro-curse, self-invisibility, rally, riposte, answering-strike, stunning-strike, charge-push)
[reskin] composed candidates: none action — the nova family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — shove: disarm, push-prone
[reskin] menu ordered by the idea's stamps: action — idea fires save/does movement; leading: disarm (save/movement), push-prone (save/condition), slow-bolt (save/movement)
[reskin] classification handed to the fit call: mechanic=thrown-weapon, aura
[reskin] word match declined by the call: push-prone, active-toll, throw-retrieve, herd — the key word does not mean the mechanic here
[reskin] seat takes its clause: "War-Drum Pulse (Recharge 5-6)" is HANDED "bugbear barbarian chief" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] seat takes its clause: "War-Drum Pulse (Recharge 5-6)" is HANDED "bugbear barbarian chief" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature template: ground-burst -> Actions/"War-Drum Pulse (Recharge 5-6)" ("a thunderous war-drum pulse erupts in a 15-foot emanation, shoving creatures awa [verb: erupt:idea, erupts:idea, pulse:idea]")
[reskin] trait gated by AC: "guarded-stance" is off the menu — AC 19 already beats print's 15 at CR 5, and print ships no persistent Disadvantage-to-be-hit trait (0 of 329)
[reskin] menu pruned: trait — guarded-stance (the sheet cannot render them)
[reskin] signature idea (trait): "The storm-mantle of hide and bone trophies rattles with every bellow; when Korrak is Bloodied, his war-cry becomes a concussive shockwave — at the start of each of his turns while Bloodied, each creature within 10 feet of him must succeed on a Constitution saving throw or take Thunder damage as the mantle's fury lashes out." [trait/start_of_turn/damage] [family: zone] — menu: phobia, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, relic-object, guarded-stance, undead-fortitude, truth-aura, fear-aura
[reskin] composed candidates on the menu: trait — composed:zone:damage (the zone family's options, built before the call looks)
[reskin] menu ordered by the idea's stamps: trait — idea fires start_of_turn/does damage; leading: composed:zone:damage (start_of_turn/damage), truth-aura (start_of_turn/condition), fear-aura (start_of_turn/condition)
[reskin] classification handed to the fit call: mechanic=thrown-weapon, aura
[reskin] word match declined by the call: blood-frenzy, pack-tactics, berserk — the key word does not mean the mechanic here
[reskin] row composed from the family's own options: trait — composed:zone:damage: the call picked it off the menu (what no printed template did: unstated)
[reskin] free signature row: trait — "composed:zone:damage" quotes nothing the GM typed and matches no key-table verb, but the call names the element it expresses: "rage-fed war-cry that shoves and staggers" — a receipt the trait seat can produce. Earns no clause credit; the twist/class path allows 1 and this is number 1
[reskin] free signature row: "Storm Mantle Shockwave" — the trait seat cannot quote the GM, but the call names the element it expresses: "rage-fed war-cry that shoves and staggers". Earns no clause credit; the twist/class path allows 1 and this is number 2
[reskin] seat takes its clause: "Storm Mantle Shockwave" is HANDED "bugbear barbarian chief" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature template (trait): composed:zone:damage -> Traits/"Storm Mantle Shockwave" ("At the start of each of his turns while Bloodied, each creature within 10 feet m [shape fit, no verb match]")
[reskin] weapons answered: Greataxe = greataxe; Javelin = javelin; Thunder-Wave Stomp = none
[reskin] weapon dice follow the weapon: "Greataxe" is a greataxe (d12) — "16 (3d8 + 3)" becomes "16 (2d12 + 3)", print's rule of keeping the die and scaling the count
[reskin] weapon dice follow the weapon: "Javelin" is a javelin (d6) — "16 (3d8 + 3)" becomes "17 (4d6 + 3)", print's rule of keeping the die and scaling the count
[reskin] print canon alignment: Chaotic Neutral -> Chaotic Evil — the Bugbear Warrior's (the Kobold printed Chaotic Neutral — the critic's second species read)
[reskin] print canon type: Humanoid stays — the Bugbear Warrior is the class's BODY on this path, not this creature's kind (print's own NPC blocks are all Humanoid)
[reskin] print canon attack: "Greataxe" -> "Grab" — the Bugbear Warrior's own row
[reskin] print canon attack: "Javelin" -> "Light Hammer" — the Bugbear Warrior's own row
[reskin] print canon trait: Abduct — "bugbear barbarian chief" is the Bugbear Warrior (print's own row)
[reskin] print canon: chassis row leaves — Traits/"Guard Aura" is the chassis's filler — on a class body the kit owns the class's rows
[reskin] class weapon: Actions/"Grab" keeps its own name — it grapples, and a weapon does not
[reskin] class weapon: Actions/"Light Hammer" -> "Greataxe" — a barbarian fights with a greataxe, not the Bugbear Warrior's
[reskin] free-row budget by card size: CR 5 sits in band 3-5, where print runs 2-5 rows (p20-p90, Multiattack excluded); this card already carries 5 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 0) — "Storm Mantle Shockwave" [no template]
[reskin] lint: 0 findings
[reskin] audit sees the ask: 2 row(s) shown with the clause they were written for
[reskin] name check asked: 2 row(s) the model named: "Storm Mantle Shockwave", "War-Drum Pulse"
[reskin] name check: "Storm Mantle Shockwave" promises damage, says damage ("Shockwave", Thunder) — no mismatch the engine can confirm
[reskin] name check: "War-Drum Pulse" promises damage, says damage ("Pulse", Thunder) — no mismatch the engine can confirm
[reskin] element expressed: Storm Mantle Shockwave carries "rage-fed war-cry that shoves and staggers" — "each creature in a 5-foot Emanation originating from Korrak takes 5 (1d10) Bludg"
audit finding below confidence gate: Grab Grab's damage is only one point below Greataxe's, yet Grab also imposes Grappled, so Greataxe is strictly worse than Grab in Multiattack unless the target is bigger than Medium and there is no incentive to ever use the axe.
[reskin] audit: [Storm Mantle Shockwave: The shockwave fires automa…. (about: "At the end of each of Korrak's turns"), War-Drum Pulse (Recharge 5-6): War-Drum Pulse deal…(5d6) Bludgeoning damage. Success: Half damage."), War-Drum Pulse (Recharge 5-6): Nothing in the bloc…handed bellow or stomp. (about: "War-Drum Pulse")]
[reskin] audit rename held — "War-Drum Pulse" was written for the GM's own clause (cl_1nqdwbn), so "Bellowing Stomp" does not land; the finding stands as logged
[reskin] audit defect: Traits/"Storm Mantle Shockwave" [model-written] medium other — The shockwave fires automatically at the end of every one of Korrak's turns, including turns spent on non-combat activities, and nothing in the trigger lets Korrak or the GM hold it back or make it conditional. — Make the pulse a deliberate act tied to an action or a stated condition (e.g., while raging or Bloodied) rather than an unavoidable end-of-turn detonation. (about: "At the end of each of Korrak's turns")
[reskin] audit defect: Actions/"War-Drum Pulse" [catalog] high weak — War-Drum Pulse deals the same damage type, in a barely larger area, as the automatic Storm Mantle Shockwave for the price of a full action and a Recharge gate, so it lacks any distinct payload (no push, no stagger, no condition) to justify spending the action. — Give the drum a distinct deliverable — a push, a Prone or Frightened rider, or a dazing/staggering effect — so it does something the passive shockwave cannot. (about: "Failure: 17 (5d6) Bludgeoning damage. Success: Half damage.")
[reskin] seed share: 0 of 2 signature row(s) came from a seed — the sameness metric
[reskin] clause id by substring: "Bloodied Frenzy" carries "barbarian" which is not a whole clause — the seat surgery cut it; resolved to cl_1nqdwbn
[reskin] signature tally: 2 seat(s) -> 2 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path class_npc
[reskin] escape dc: Grab → DC 14 (8 + PB + STR; a late row wore another number)
[reskin] weapon keeps its hold: "Grab" is a weapon (the call's answer) and grapples, but "Abduct" needs a creature it is grappling; the hold stays so that row can fire
[reskin] done: "Korrak Stormhide" — donor defender-5, CR 5
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] not statted: nothing listed
[harness] enrichment not run (1 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[harness] replay identical to 09-korrak-stormhide.json
```

---

## 10. Vowbreaker — CR 9

**Input:** `fallen aasimar paladin`
**Donor:** defender-5 -> CR 9
**Signature:** library

### Block
```
Vowbreaker

Medium Humanoid, Neutral

AC 20
Initiative +2 (12)

HP 127 (17d8 + 51)

Speed 30 ft.

MOD
SAVE
STR
18
+4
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
+7
CHA
15
+2
+2

Skills Athletics +8, Perception +5

Resistances Necrotic, Radiant

Senses darkvision 60 ft.; Passive Perception 15

Languages Common, Celestial

CR 9 (XP 5,000; PB +4)

Traits

Brand of the Broken Oath. When a creature ends its turn within 10 feet of the vowbreaker after having moved away from it since the start of that turn, the creature is branded by the fallen halo until the end of its next turn; while branded, it sheds dim light and has Disadvantage on attack rolls against the vowbreaker.

Aura of Authority. While in a 10-foot Emanation originating from the vowbreaker, the vowbreaker and its allies have Advantage on attack rolls and saving throws, provided the vowbreaker doesn't have the Incapacitated condition.

Actions

Multiattack. The vowbreaker makes two Longsword attacks. It can replace one attack with a use of Shield Bash.

Longsword. Melee Attack Roll: +8, reach 5 ft. 28 (7d6 + 4) Slashing damage.

Shield Bash. Strength Saving Throw: DC 15, one creature within 5 feet that the vowbreaker can see. Failure: 27 (6d8) Bludgeoning damage. If the target is a Medium or smaller creature, it has the Prone condition. Success: Half damage only.

Reactions

Parry. Trigger: The vowbreaker is hit by a melee attack roll while holding a weapon. Response: The vowbreaker adds 3 to its AC against that attack, possibly causing it to miss.

📁
Move to folder
👤
Create NPC
🔄
Regenerate
🗑️
Delete
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Korrak Stormhide: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 9 taken name(s) the recording carried
[concept] thin but a print creature — keeping route-first: fallen aasimar paladin
[path] class_npc — class paladin — species aasimar — "paladin" (call)
[route] defender type=Celestial mechanics=none — casts: implied by the kind — "aasimar paladin" | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | defender: ✓ ("paladin") | defender: key "paladin" (class verb)
[concept] hints: warpriest→style ✓ ("fallen aasimar paladin with shield and a")
[concept] resolve: archetype=defender type=Celestial typeFrom=the route call themes=celestial/armed mind=sapient style=— energy=Radiant mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: fallen halo that brands those who try to slip past [aura] | shield and longsword that punish movement [object] | refusal to yield ground [behavior]
[concept] identity: The fallen aasimar paladin does not charge; it plants itself as a radiant bulwark, spending its first turn advancing slowly so foes must choose between breaking upon its shield or trying to slip past its reach — and either choice is a mistake. Each round it holds a 10-foot line, using its fallen halo to mark whoever tries to flank or flee, then punishing that movement with a shield bash or longsword thrust that carries searing light. Under pressure it never gives ground; it fights to the death with the cold patience of one who believes its damnation is already sealed and its judgment is just.
[concept] lore: Cast down from the celestial host for a sin it will not name, this aasimar paladin now guards a ruined shrine or a mortal charge with a zeal that has outgrown its oath, convinced that unbroken vigilance is the only penance left.
[reskin] [path] class body: the paladin stands on the Gladiator — the class's own print block, nearest CR 9
[reskin] the concept outranks the alias: the Gladiator is a Humanoid and the concept reads Celestial — the words RESEMBLE it, they do not name it, so the alias match stands down. Print canon is decided separately and may still run on this sheet
[reskin] print canon array: STR 18, DEX 15, CON 16, INT 10, WIS 12, CHA 15 — the Gladiator's, STR fitted to +8
[reskin] donor: defender-5 -> CR 9
[reskin] row gated out: Guard Aura (aura) — the concept did not claim this mechanic
[reskin] seats: action <- "refusal to yield ground" | trait <- "fallen halo that brands those who try to slip past"
[reskin] [path] decides: class_npc on the Gladiator · class paladin (the matcher would have said homebrew)
[reskin] print canon: "fallen aasimar paladin" heads on the Gladiator — print's rows ride along; the seat stays
[reskin] repair round 1: 1 defect(s) — rename for "Hybrid Attack" takes the shelf's own row name "Shield Bash" — that name belongs to a template this sheet may still receive; choose another
[reskin] repair round 2: 1 defect(s) — name "Searing Light Lance" claims an element its damage (Bludgeoning) does not pay
[reskin] species kit: aasimar — "paladin": header lines only; darkvision 60 ft.; resistance Necrotic, Radiant
[reskin] class kit: paladin — "paladin": Aura of Authority (Hobgoblin Captain/Aura of Authority)
[reskin] inline declared: "the vowbreaker" — the call's own answer (kind), built from the name
[reskin] inline form: "the vowbreaker" — the model's own reading of the name
[reskin] the sheet's declared ask: none — the route call named no mechanic
[reskin] lacks asked: nothing taken away
[reskin] clauses: "fallen aasimar paladin" -> has (descriptive), head
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (1 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "The vowbreaker marks a creature it can see with its fallen halo. Until" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "Any creature that ends its turn within 10 feet of the vowbreaker and h" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 30 of 30 answered; not true of this body: seal, active-toll, random-ray, herd, shell-withdraw, rally, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, kill-denial, hook-rider, life-drain
[reskin] menu pruned: action — snap-shot (the sheet cannot render them)
[reskin] signature idea (action): "The vowbreaker marks a creature it can see with its fallen halo. Until the start of its next turn, the first time that creature moves away from the vowbreaker or moves through the vowbreaker's reach, the vowbreaker can make one Shield-Flare Lunge attack against it as a reaction, dealing Radiant damage instead of Bludgeoning. A creature marked this way has its Speed reduced by half until the start " [reaction/on_being_hit/damage] [family: sentinel] — menu: riposte, answering-strike (+ shelf: throw-retrieve, shield-bash, ground-burst, terror-pulse, slow-bolt, disarm, push-prone, curse-debt, reveal, wind-up, patient-defense, lay-on-hands, second-wind, aggro-curse, self-invisibility, stunning-strike, charge-push)
[reskin] composed candidates: none action — the sentinel family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires on_being_hit/does damage; leading: riposte (on_being_hit/damage), answering-strike (on_being_hit/damage), reveal (save/condition)
[reskin] word match declined by the call: riposte, answering-strike — the key word does not mean the mechanic here
[reskin] closest refused: action — "riposte" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: marks a target so the creature can make a ranged or reach attack as a )
[reskin] seat answered, but: the call said "The vowbreaker marks a creature it can see with its fallen halo. Until the start of its next turn, the first time that c" is carried by "Fallen Halo's Claim", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: action — the call refused every template for no_fit ("marks a target so the creature can make a ranged or reach attack as a ") and wrote a reaction instead: "Fallen Halo's Claim" -> Reactions. *Trigger:* A creature the vowbreaker can see moves away from the vowbreaker or through its reach before the start of the
[reskin] authored row numbers: "Fallen Halo's Claim" — the call declared 0 number(s) promised
[reskin] seat takes its clause: "Fallen Halo's Claim" is HANDED "fallen aasimar paladin" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature authored: no template — the seat wrote it -> Reactions/"Fallen Halo's Claim" ("The vowbreaker marks a creature it can see with its fallen halo. Until the start of its next turn, the first time that creature moves away from the vowbreaker o [authored: the catalog held no shape for it]")
[reskin] trait gated by AC: "guarded-stance" is off the menu — AC 20 already beats print's 16 at CR 9, and print ships no persistent Disadvantage-to-be-hit trait (0 of 329)
[reskin] menu pruned: trait — guarded-stance (the sheet cannot render them)
[reskin] signature idea (trait): "Any creature that ends its turn within 10 feet of the vowbreaker and has moved away from it since the start of that turn is branded by the fallen halo until the end of its next turn. While branded, the creature sheds dim light and has Disadvantage on attack rolls against the vowbreaker." [trait/always/condition] [family: mark] — menu: phobia, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, marking-light, guarded-stance, undead-fortitude, truth-aura, fear-aura
[reskin] verb gate stands down: trait — no template shares a verb, but 3 template(s) whose declared stamps match the idea (always/condition): phobia, berserk, marking-light; the declared data is the warrant and the call is worth making
[reskin] composed candidates: none trait — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does condition; leading: phobia (always/condition), berserk (always/condition), marking-light (always/condition)
[reskin] word match declined by the call: marking-light, phobia, fear-aura — the key word does not mean the mechanic here
[reskin] closest refused: trait — "marking-light" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: a brand applied only when a creature ends its turn after moving away f)
[reskin] seat answered, but: the call said "Any creature that ends its turn within 10 feet of the vowbreaker and has moved away from it since the start of that turn" is carried by "Brand of the Broken Oath", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("a brand applied only when a creature ends its turn after moving away f") and wrote a trait instead: "Brand of the Broken Oath" -> Traits. When a creature ends its turn within 10 feet of the vowbreaker after having moved away from it since the start of that t
[reskin] authored row numbers: "Brand of the Broken Oath" — the call declared 1 number(s) promised
[reskin] free signature row: "Brand of the Broken Oath" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] seat takes its clause: "Brand of the Broken Oath" is HANDED "fallen aasimar paladin" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Brand of the Broken Oath" ("Any creature that ends its turn within 10 feet of the vowbreaker and has moved away from it since the start of that turn is branded by the fallen halo until the [authored: the catalog held no shape for it]")
[reskin] weapons answered: Longsword = longsword; Shield Bash = shield
[reskin] print canon type: the call answered type_source=user for celestial, but the GM's words do not name it — the Gladiator's own type stands
[reskin] print canon alignment: Lawful Neutral -> Neutral — the Gladiator's (the Kobold printed Chaotic Neutral — the critic's second species read)
[reskin] print canon languages: "Celestial, Common" -> "Common, Celestial" — the Gladiator's plus the concept's Celestial
[reskin] print canon attack: "Spear" keeps print's hybrid frame — reach 5 ft. or range 20/60 ft. (the Gladiator's weapon is thrown)
[reskin] rider folded: "Longsword" keeps its budget — the chassis's rider half (11) folds into the base; the Gladiator pays no damage rider of its own
[reskin] print canon attack: "Longsword" -> "Spear" — the Gladiator's own row
[reskin] print canon rows: Shield-Flare Lunge leave — the Gladiator has one melee row (Spear), and Multiattack reads print's
[reskin] print canon row priced: Shield Bash — dice 9 → 27
[reskin] print canon row: Actions/Shield Bash — the Gladiator's own
[reskin] print canon row: Reactions/Parry — the Gladiator's own
[reskin] class weapon: Actions/"Spear" -> "Longsword" — a paladin fights with a longsword, not the Gladiator's
[reskin] multiattack replacement clause: It can replace one attack with a use of Shield Bash.
[reskin] free row over budget: Reactions/"Fallen Halo's Claim" leaves at ship — this sheet's free-row budget (1) is spent by a row that SHIPPED
[reskin] free-row budget: 2 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Brand of the Broken Oath" [no template]
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] name check asked: 1 row(s) the model named: "Brand of the Broken Oath"
[reskin] name check: "Brand of the Broken Oath" promises condition — no mismatch the engine can confirm
[reskin] element expressed: Brand of the Broken Oath carries "fallen halo that brands those who try to slip past" — "When a creature ends its turn within 10 feet of the vowbreaker after having move"
[reskin] audit: [Brand of the Broken Oath: The trigger requires the…moved away from it since the start of that turn"), Brand of the Broken Oath: The brand's only payload…dvantage on attack rolls against the vowbreaker")]
[reskin] audit defect: Traits/"Brand of the Broken Oath" [model-written] high untrackable — The trigger requires the GM to reconstruct a failed creature's movement direction over the whole preceding turn, which the table has no reliable way to check mid-combat. — Replace the movement-history trigger with a trigger observable at the moment it fires, such as the creature ending its turn outside the aura or moving 10+ feet from the vowbreaker this turn. (about: "after having moved away from it since the start of that turn")
[reskin] audit defect: Traits/"Brand of the Broken Oath" [model-written] medium weak — The brand's only payload is a disadvantage rider against a single target and dim light; it promises a punitive mark but imposes no condition, damage, or lasting threat. — Give the brand teeth beyond the attack-roll rider — e.g. impose a condition, prevent the branded creature from regaining the vowbreaker as a target, or add radiant damage when the brand triggers — so the mark reads as punishment. (about: "while branded, it sheds dim light and has Disadvantage on attack rolls against the vowbreaker")
[reskin] clause id by substring: "Aura of Authority" carries "paladin" which is not a whole clause — the seat surgery cut it; resolved to cl_1xfuhnz
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path class_npc
[reskin] species kit: resistance Necrotic — the aasimar's
[reskin] species kit: resistance Radiant — the aasimar's
[reskin] done: "Vowbreaker" — donor defender-5, CR 9
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] not statted: nothing listed
[harness] enrichment not run (1 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[harness] replay identical to 10-vowbreaker.json
```

---

## 11. Mordraxis Fenn — CR 3

**Input:** `gnome illusionist`
**Donor:** caster-6 -> CR 3
**Signature:** library

### Block
```
Mordraxis Fenn
Small humanoid, neutral
Armor Class

13

Hit Points: 

59 (17d6)

Speed: 

30 ft.

STR	DEX	CON	INT	WIS	CHA


9 (-1)

	

14 (+2)

	

11 (+0)

	

17 (+3)

	

12 (+1)

	

11 (+0)

Skills: 

Arcana +5, Perception +3

Saving Throws: 

INT +5, WIS +3

Senses: 

passive Perception 13

Languages: 

Common and any three languages, Gnomish

Challenge

3 (700 XP)

Proficiency Bonus:

+2

Misty Step (3/Day) (Bonus Action).Mordraxis casts Misty Step, using the same spellcasting ability as Spellcasting.
Protective Magic (3/Day) (Reaction).When Mordraxis is hit by an attack roll, Mordraxis casts Shield in response, gaining a +5 bonus to AC until the start of its next turn, including against the triggering attack.

Actions
Multiattack: Mordraxis makes two Arcane Burst attacks. It can replace one attack with a use of Shifting Phantasms if available.
Arcane Burst: Melee or Ranged Spell Attack: +5 to hit, reach 5 ft. or range 120 ft., one target. Hit: 6 (1d6 + 3) force damage.
Spellcasting: Mordraxis casts one of the following spells, requiring no Material components and using Intelligence as the spellcasting ability (spell save DC 13): - At will: Minor Illusion, Disguise Self
1/day each: Mirror Image, Hypnotic Pattern
Shifting Phantasms (Recharge 5-6): One creature within 30 feet of Mordraxis must succeed on a DC 12 Constitution saving throw or be blinded until the end of its next turn.
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Vowbreaker: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 10 taken name(s) the recording carried
[concept] thin concept expanded before routing: gnome illusionist — The gnome illusionist opens with a disorienting glamour — false walls, doubling images, a floor that isn't there — so the party wastes its first round swinging at figments while he repositions. Every round after, he layers a new illusion over the battlefield to herd and separate 
[concept] expansion answered: type=Fey (type_source=user) material=shadow size=Small mind=sapient
[concept] expansion attack mode: mixed
[concept] expansion signature: gaze
[path] class_npc — class mage — "illusionist" (call)
[route] skirmisher-skulker type=Humanoid mechanics=teleport — casts refused: the call answered yes but quoted "gnome illusionist opens with a", which is not in the GM's words — the word table decides | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | skirmisher-skulker: ✓ ("he vanishes behind one last screaming ph") | skirmisher-skulker: key "vanishes" (class verb)
[concept] resolve: archetype=skirmisher type=Humanoid typeFrom=the route call themes=beguiling/uncanny mind=sapient style=skulker energy=Psychic mix=energy identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: teleport
[concept] signature elements: battlefield of false images and phantasms [behavior] | the doubled illusion of himself [behavior] | glamour that masks the real target [aura]
[concept] identity: The gnome illusionist opens with a disorienting glamour — false walls, doubling images, a floor that isn't there — so the party wastes its first round swinging at figments while he repositions. Every round after, he layers a new illusion over the battlefield to herd and separate foes, then drops it to stab from an angle no one is watching; he is a trickster who fights only on terms he has scripted. Bloodied, he does not flee — he vanishes behind one last screaming phantasm and runs the clock, betting the party can't tell which gnome is real before he finishes them.
[concept] lore: A gnome who traded the warmth of a burrow for a tower of mirrors and borrowed light, this illusionist wants nothing more than proof that cleverness outlives muscle — and he keeps visitors as witnesses to that argument, willing or otherwise.
[reskin] energy withheld: Psychic on a Humanoid with no Psychic in the concept's own words (fixed phrases read first)
[reskin] [path] class body: the mage stands on the Mage — the class's own print block, nearest CR 3
[reskin] print canon route: the Mage's body outranks the skulker seat — no verb in the words names it; the plain skirmisher line
[reskin] print canon route: the Mage casts and strikes only with magic (Force) — the caster family takes the line from skirmisher, so the attack bonus and the spell DC key to one stat
[reskin] print canon array: STR 9, DEX 14, CON 11, INT 17, WIS 12, CHA 11 — the Mage's, INT fitted to +5
[reskin] donor: caster-6 -> CR 3
[reskin] seats: action <- "battlefield of false images and phantasms" | trait <- "glamour that masks the real target"
[reskin] [path] decides: class_npc on the Mage · class mage (the matcher would have said homebrew)
[reskin] print canon: "gnome illusionist" heads on the Mage — print's rows ride along; the seat stays
[reskin] anatomy on a humanoid: "Mirror Shard" -> "Staff" (Bludgeoning) — a Humanoid with no species claw swings a weapon; the magical stamp is for a body that has the part
[reskin] class kit: Protective Magic — the sheet already carries it, so the mage kit adopts that row: the cap may no longer read it as filler
[reskin] class kit: mage — "illusionist": nothing to add — the sheet already answers it
[reskin] inline declared: "Mordraxis" — the call's own answer (person), built from the name
[reskin] inline form: "Mordraxis" — the model's own reading of the name
[reskin] spell DC coherence: DC 12 -> 13 off Intelligence 17 (the stat makes the attack rolls)
[reskin] the sheet's declared ask: dazzle — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "gnome illusionist" -> has (descriptive), head
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (1 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "Mordraxis waves his staff and the air fills with afterimages of himsel" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "Mordraxis is never quite where he appears — the first time each turn a" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 34 of 34 answered; not true of this body: snare, zone, seal, active-toll, spew, snare-bolt, herd, drain, zone-seed, blighted-ground, rally, phase-slip, absorption, bloodied-burst, resonant-body, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, uncanny-sense, marking-light, sealed-body, warded-mending, mimicry, gaze-aura, death-burst, kill-denial
[reskin] menu pruned: action — snap-shot (the sheet cannot render them)
[reskin] signature idea (action): "Mordraxis waves his staff and the air fills with afterimages of himself, each shimmering a half-step out of place; each creature in the area must succeed on a Wisdom saving throw or be Blinded until the end of its next turn as the false shapes crowd its sight. The phantasms keep moving even after he does not." [action/save/condition] [family: nova] — menu: execute, wail, lure, random-ray, ground-burst, pacify, escalating-dread, slow-bolt, sensory-strike, thrown-burst-seed, curse-debt, reveal, wind-up, shield-bash, terror-pulse, push-prone (+ shelf: gaze-single, delayed-brand, lay-on-hands, aggro-curse, self-invisibility, bolt-restrain, bolt-drag, bolt-mark)
[reskin] composed candidates: none action — the nova family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — dazzle: sensory-strike, reveal
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: sensory-strike (save/condition), reveal (save/condition), lure (save/condition)
[reskin] classification handed to the fit call: mechanic=teleport
[reskin] word match declined by the call: lure, pacify, terror-pulse, gaze-single — the key word does not mean the mechanic here
[reskin] closest refused: action — "sensory-strike" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: an area burst that blinds each creature that fails a Wisdom save, rath)
[reskin] seat answered, but: the call said "Mordraxis waves his staff and the air fills with afterimages of himself, each shimmering a half-step out of place; each " is carried by "Shifting Phantasms", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: action — the call refused every template for no_fit ("an area burst that blinds each creature that fails a Wisdom save, rath") and wrote an action instead: "Shifting Phantasms (Recharge 5-6)" -> Actions. *Wisdom Saving Throw*: DC 12, one creature within 30 feet. *Failure:* The target has the Blinded condition until the end
[reskin] authored row numbers: "Shifting Phantasms (Recharge 5-6)" — the call declared (unanswered) number(s) promised
[reskin] seat takes its clause: "Shifting Phantasms (Recharge 5-6)" is HANDED "gnome illusionist" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature authored: no template — the seat wrote it -> Actions/"Shifting Phantasms (Recharge 5-6)" ("Mordraxis waves his staff and the air fills with afterimages of himself, each shimmering a half-step out of place; each creature in the area must succeed on a W [authored: the catalog held no shape for it]")
[reskin] signature idea (trait): "Mordraxis is never quite where he appears — the first time each turn a creature targets him with an attack, a mirror-image of him slips in front of the blow, and the attacker must succeed on an Intelligence saving throw or strike the figment and waste the attack." [trait/on_being_hit/defense] [family: mark] — menu: EMPTY (+ shelf: false-appearance, phobia, bloodied-fury, blood-frenzy, pack-tactics, shielded-mind, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura, blurred-form)
[reskin] verb gate stands down: trait — no template shares a verb, but "gnome illusionist" is a clause the sheet has not answered; the GM's own words are the warrant
[reskin] composed candidates: none trait — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires on_being_hit/does defense; leading: 
[reskin] classification handed to the fit call: mechanic=teleport
[reskin] seat answered, but: the call said "Mordraxis is never quite where he appears — the first time each turn a creature targets him with an attack, a mirror-ima" is carried by "Shifting Phantasms", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: trait — the call was asked to write a trait for "Mordraxis is never quite where he appears — the first time each turn a" and wrote no row of that kind (refused: "Shifting Phantasms" — it fires "the first time each turn", which print never writes (0 of 329) — on every creature's turn is five times a round at a four-player table) (it belongs in the description)
[reskin] seat asked again: trait — the first answer was refused ("Shifting Phantasms" — it fires "the first time each turn", which print never writes (0 of 329) — on every cre); asking once more with the reason
[reskin] seat answered, but: the call said "Mordraxis is never quite where he appears — the first time each turn a creature targets him with an attack, a mirror-ima" is carried by "Mirrored Decoy", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: trait — the call was asked to write a trait for "Mordraxis is never quite where he appears — the first time each turn a" and wrote no row of that kind (refused: "Mirrored Decoy" — a reaction's save deals no damage here, so say what the target suffers as a condition or a forced movement, or write the response with no save)
[reskin] seat refused twice: trait — first: "Shifting Phantasms" — it fires "the first time each turn", which print never writes (0 of; second: "Mirrored Decoy" — a reaction's save deals no damage here, so say what the target suffers ; the seat stays empty
[reskin] decline reason: trait — the call answered none and names it "no_fit"
[reskin] signature miss: trait — "Mordraxis is never quite where he appears — the first time each turn a creature targets him with an attack, a mirror-image of him slips in front of the blow, and the attacker must succeed on an Intelligence saving throw or strike the figment and waste the attack." [trait/on_being_hit/defense] — the model found no template that holds it (offered: )
[reskin] weapons answered: Mirror Shard = dagger
[reskin] weapon dice follow the weapon: "Staff" is a staff (d6) — "7 (1d8 + 3)" becomes "6 (1d6 + 3)", print's rule of keeping the die and scaling the count
[reskin] chassis nova: "Shifting Phantasms (Recharge 5-6)" — the caster-6's own nova row; geometry, cap and rider lines below are its edits
[reskin] print canon size: Small stays — the Mage is Medium at print's CR 6, and this sheet stands at CR 3
[reskin] print canon type: the call answered type_source=user for humanoid, but the GM's words do not name it — the Mage's own type stands
[reskin] print canon alignment: Neutral Evil -> Neutral — the Mage's (the Kobold printed Chaotic Neutral — the critic's second species read)
[reskin] print canon languages: "Common, Gnomish" -> "Common and any three languages, Gnomish" — the Mage's plus the concept's Gnomish
[reskin] print canon attack: "Staff" -> "Arcane Burst" — the Mage's own row
[reskin] print canon: the seat's own row STAYS — Actions/"Shifting Phantasms (Recharge 5-6)" answers "Mordraxis waves his staff and the air fills with afterimages", which the GM typed; print's nova rides beside it rather than over it
[reskin] print canon: spell list withheld — the Mage's list is written for CR 6 and this sheet is CR 3 — too strong to paste (a CR 3 wizard with the Mage's Fireball); the chassis's own list, which is built for this CR, stands
[reskin] print canon row: Bonus Actions/Misty Step (3/Day) — the Mage's own
[reskin] multiattack replacement clause: It can replace one attack with a use of Shifting Phantasms (Recharge 5-6).
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Shifting Phantasms" [no template]
[reskin] save re-derived after a retype: Actions/Shifting Phantasms — a Wisdom save for a condition the row IMPOSES, which calls for Constitution (A2: a condition the row merely requires does not pick the stat)
[reskin] sheet lint: citation-gate-mismatch: Multiattack: cites "Shifting Phantasms", which is gated (Recharge 5-6), without "if available"
[reskin] lint: citation-gate-mismatch: Multiattack: cites "Shifting Phantasms", which is gated (Recharge 5-6), without "if available"
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] name check asked: 1 row(s) the model named: "Shifting Phantasms"
[reskin] name check: "Shifting Phantasms" promises condition (Blinded) — no mismatch the engine can confirm
[reskin] element claim revoked: "Shifting Phantasms" claims "battlefield of false images and phantasms" but the audit judged that nothing in the row carries it; the name carries "phantasms" and may not advertise what the rules do not do — flagged decoration for the rename pass
[reskin] sameness: 1 of 1 free row(s) express nothing their rules carry — counted as decoration ("Shifting Phantasms")
[reskin] audit: [Shifting Phantasms (Recharge 5-6): The row's text …inded condition until the end of its next turn."), Shifting Phantasms (Recharge 5-6): Blinded is impo…inded condition until the end of its next turn.")]
[reskin] audit defect: Actions/"Shifting Phantasms" [model-written] high undelivered — The row's text delivers only a single-target Blinded, with no phantasm, false image, or illusion effect anywhere in its rules — and a gnome illusionist's illusion signature is expected to create a false-images battlefield, which the row never does. — Rewrite the row's effect so the phantasmal/false-image element is actually expressed mechanically (e.g., an area of illusory images that imposes a condition, obscurement, or misdirection with an escape or repeat save). (about: "The target has the Blinded condition until the end of its next turn.")
[reskin] audit defect: Actions/"Shifting Phantasms" [model-written] medium open_ended — Blinded is imposed with no repeat save, escape clause, or condition-specific exit other than the fixed duration, but the condition is a same-clause area-relevant hard condition delivered by a Recharge 5-6 action — the entry's own text gives no rules-legal path out mid-duration. — Give the victim a repeat-saving-throw at the end of each of its turns (or an explicit early-end clause) so the Blinded state has a written exit. (about: "The target has the Blinded condition until the end of its next turn.")
[reskin] clause id by substring: "Protective Magic (3/Day)" carries "illusionist" which is not a whole clause — the seat surgery cut it; resolved to cl_f93221
[reskin] [gap] a mirror-image decoy intercepts the first attack each turn, forcing an Intelligence save or the attack strikes the figme — "Mordraxis is never quite where he appears — the first time each turn a creature targets him with an attack, a mirror-image of him slips in front of the blow, and the attacker must succeed on an Intelligence saving throw or strike the figment and waste the attack." — Mordraxis Fenn [seat: trait [trait/on_being_hit/defense]] [effect: defense] [menu: empty] [same-cell unoffered: absorption interpose parry turn-of-fate mist-form] [same-seat rejected: heated-body:deny-type absorption:body-verdict bloodied-burst:body-verdict resonant-body:body-verdict weapon-lodge:role] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 0 expressed, 1 decoration, 1 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path class_npc
[reskin] multiattack citation synced: "Multiattack" cites each row as the row is named — a gated row reads "if available" as print writes it, an ungated row reads bare
[reskin] sheet lint re-read at ship: 1 finding(s) stored before the audit and the derivation, 0 on the finished sheet
[reskin] done: "Mordraxis Fenn" — donor caster-6, CR 3
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] not statted: nothing listed
[reskin] 2014 conversion: one lint-gated call — both printings saved
[harness] enrichment not run (0 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[harness] replay identical to 11-mordraxis-fenn.json
```

---

## 12. Ogre — CR 4

**Input:** `name: Ogre | wearing full plate looted from a knight`
**Donor:** brute-2 -> CR 4
**Signature:** library

### Block
```
Ogre

Large Giant, Chaotic Evil

AC 18
Initiative -1 (9)

HP 85 (10d10 + 30)

Speed 40 ft.

MOD
SAVE
STR
19
+4
+6
INT
5
-3
-3
MOD
SAVE
DEX
8
-1
-1
WIS
7
-2
-2
MOD
SAVE
CON
16
+3
+3
CHA
7
-2
-2

Skills Athletics +6, Perception +0

Senses darkvision 60 ft.; Passive Perception 10

Languages Common, Giant

CR 4 (XP 1,100; PB +2)

Actions

Greatclub. Melee Attack Roll: +6, reach 5 ft. 25 (6d6 + 4) Bludgeoning damage.

Javelin. Melee or Ranged Attack Roll: +6, reach 5 ft. or range 30/120 ft. 25 (6d6 + 4) Piercing damage.

Shoulder Through (Recharge 5-6). Strength Saving Throw: DC 13, one creature within 5 feet. Failure: The target is pushed up to 10 feet straight away from the ogre.

📁
Move to folder
👤
Create NPC
🔄
Regenerate
🗑️
Delete
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Mordraxis Fenn: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 11 taken name(s) the recording carried
[path] twist — Ogre (is) — "Name field: Ogre" (code)
[route] brute type=Giant mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute: ✓ ("Ogre") | defender: the call read "knight" as not meaning that mechanic here — no override | brute stands: every key that would override it was read as a figure of speech | brute: no line key in the words — the model's read of its quote
[concept] name: "Ogre" — the Name field, beside a description; the field is the fact, the call is not asked
[concept] resolve: archetype=brute type=Giant typeFrom=the route call themes=armed/bestial mind=bestial style=— energy=— mix=physical identity=✓ lore=✓
[concept] name: provided "Ogre"
[concept] mechanics: none claimed
[concept] signature elements: plate armor looted from a slain knight [object] | ogre bulk and brute strength [body] | wading in and trading blows to the death [behavior]
[concept] identity: The ogre armor is less a weapon than a borrowed shell: it wades in behind the salvaged knight's plate, trusting the steel to eat the first volley while it swings its huge limbs and whatever crooked blade it has strapped on. Once the fight is joined it trades blow for blow, using the plate as a shield-wall it can shrug behind, and it fights to the death — too dim and too proud of its stolen glitter to ever back away.
[concept] lore: A hill ogre that slew a mounted knight on a backroad and spent a week hammering the corpse's plate onto its own shoulders, it now struts the hills daring anyone to come take the shine from it.
[reskin] print canon array: STR 19, DEX 8, CON 16, INT 5, WIS 7, CHA 7 — the Ogre's, STR fitted to +6
[reskin] donor: brute-2 -> CR 4
[reskin] seats: action <- "wading in and trading blows to the death" | trait <- "plate armor looted from a slain knight"
[reskin] [path] decides: twist on the Ogre (the matcher agrees)
[reskin] print canon: "Ogre — wearing full plate looted from a knight" heads on the Ogre — print's rows ride along; the seat stays
[reskin] class kit: none — the twist path takes no class kit
[reskin] inline by rule: "the ogre" — the call answered "the ogre" (kind), which the name does not support
[reskin] inline form: "the ogre" — the model's own reading of the name
[reskin] the sheet's declared ask: none — the route call named no mechanic
[reskin] alignment by mind: "Neutral" -> Unaligned — a Giant the call reads as bestial at INT 5 holds no ethics (owner's ruling, 2026-11-15)
[reskin] lacks asked: nothing taken away
[reskin] clauses: "Ogre — wearing full plate looted from a knight" -> has (header)
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause; the call rolls unanchored as before
[reskin] idea unanchored: action — "When the armored ogre hits a creature with its Greatsword, the target " names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The looted plate is bolted on crooked and hangs over the ogre's should" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 33 of 33 answered; not true of this body: shield-bash, random-ray, herd, drain, shell-withdraw, rally, coating, heated-body, false-appearance, absorption, bloodied-burst, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, relic-object, warded-mending, mimicry, gaze-aura, death-burst, kill-denial, hook-rider, life-drain
[reskin] signature idea (action): "When the armored ogre hits a creature with its Greatsword, the target is knocked back and its guard broken — it has disadvantage on its next attack roll before the end of its next turn. The ogre simply shoulders through the space the wounded creature leaves, keeping the fight at close quarters where the plate eats the first answer." [rider/on_hit/condition] [family: payoff] — menu: affliction, contagion, charge-push, pounce, charge (+ shelf: trample, leap, active-toll, ground-burst, spew, escalating-dread, terror-pulse, push-prone, thrown-burst-seed, wind-up, rampage, second-wind, aggro-curse, self-invisibility, focus, answering-strike)
[reskin] composed candidates on the menu: action — composed:payoff:condition (the payoff family's options, built before the call looks)
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does condition; leading: affliction (on_hit/condition), contagion (on_hit/condition), pounce (on_hit/condition)
[reskin] word match declined by the call: charge-push, push-prone, pounce, affliction — the key word does not mean the mechanic here
[reskin] closest refused: action — "push-prone" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: knocks the target back and gives its next attack roll disadvantage)
[reskin] seat answered, but: the call said "When the armored ogre hits a creature with its Greatsword, the target is knocked back and its guard broken — it has disa" is carried by "Shoulder Through", and no such row is on this sheet — the clause stays open
[reskin] strike refused: "Shoulder Through" — this creature has no Multiattack, and the exchange in Multiattack is the only thing that limits a strike to once a turn — write it as a save, a trait or a reaction instead
[reskin] seat authoring refused: action — this creature has no Multiattack, and the exchange in Multiattack is the only thing that limits a strike to once a turn — write it as a save, a trait or a reaction instead
[reskin] seat asked again: action — the first answer was refused (this creature has no Multiattack, and the exchange in Multiattack is the only thing that limits a strike to on); asking once more with the reason
[reskin] seat answered, but: the call said "When the armored ogre hits a creature with its Greatsword, the target is knocked back and its guard broken — it has disa" is carried by "Shoulder Through", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: action — the call refused every template for no_fit ("knocks the target back and gives its next attack roll disadvantage") and wrote an action instead: "Shoulder Through" -> Actions. *Strength Saving Throw*: DC 13, one creature within 5 feet. *Failure:* The target is pushed up to 10 feet straight away 
[reskin] authored row numbers: "Shoulder Through" — the call declared (unanswered) number(s) promised
[reskin] seat landed on the second try: action — "Shoulder Through" after "this creature has no Multiattack, and the exchange in Multiattack is the only th"
[reskin] free signature row: "Shoulder Through" — a print body takes only what the user's words ask, but the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit; the budget settles on the finished sheet
[reskin] signature authored: no template — the seat wrote it -> Actions/"Shoulder Through" ("When the armored ogre hits a creature with its Greatsword, the target is knocked back and its guard broken — it has disadvantage on its next attack roll before  [authored: the catalog held no shape for it]")
[reskin] signature idea (trait): "The looted plate is bolted on crooked and hangs over the ogre's shoulders like a second skin: the first time each round a melee attack misses the ogre, the attacker's weapon strikes the plate and rings out — the attacker must make a Constitution saving throw or be deafened until the end of its next turn as the stolen steel shrieks against the blow." [trait/on_being_hit/condition] [family: body-reaction] — menu: resonant-body, weapon-lodge (+ shelf: phobia, bloodied-fury, blood-frenzy, pack-tactics, berserk, shielded-mind, relentless-pursuit, bound, sealed-body, undead-fortitude, truth-aura, fear-aura)
[reskin] signature miss: trait — "The looted plate is bolted on crooked and hangs over the ogre's shoulders like a second skin: the first time each round a melee attack misses the ogre, the attacker's weapon strikes the plate and rings out — the attacker must make a Constitution saving throw or be deafened until the end of its next turn as the stolen steel shrieks against the blow." [trait/on_being_hit/condition] — no template on the shelf shares a verb with the concept or the idea (offered: resonant-body, weapon-lodge, phobia, bloodied-fury, blood-frenzy, pack-tactics, berserk, shielded-mind, relentless-pursuit, bound, sealed-body, undead-fortitude, truth-aura, fear-aura)
[reskin] weapons answered: Greatsword = Greatsword
[reskin] weapon dice follow the weapon: "Greatsword" is a greatsword (d6) — "26 (5d8 + 4)" becomes "25 (6d6 + 4)", print's rule of keeping the die and scaling the count
[reskin] print canon alignment: Unaligned -> Chaotic Evil — the Ogre's (the Kobold printed Chaotic Neutral — the critic's second species read)
[reskin] print canon languages: "None" -> "Common, Giant" — the Ogre's
[reskin] print canon speed: 30 ft. -> 40 ft. — the Ogre's walk; the concept's other modes stay
[reskin] print canon row frame: "Javelin" keeps print's thrown frame — reach 5 ft. or range 30/120 ft.
[reskin] print canon row: Actions/Javelin — the Ogre's second melee row, beside the chassis's
[reskin] print canon attack: "Greatsword" -> "Greatclub" — the Ogre's own row
[reskin] dead control row: "Shoulder Through (Recharge 5-6)" takes a Recharge — an at-will condition action with no Multiattack to join is a whole action for a condition, and print gates that shape
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Shoulder Through" [no template]
[reskin] typed change asked: 0 kept, 0 refused
[reskin] lint: 0 findings
[reskin] name check asked: 1 row(s) the model named: "Shoulder Through"
[reskin] name check: "Shoulder Through" promises movement — no mismatch the engine can confirm
[reskin] element expressed: Shoulder Through carries "ogre bulk and brute strength" — "The target is pushed up to 10 feet straight away from the ogre."
[reskin] audit: [Shoulder Through (Recharge 5-6): A shoulder charge…e Recharge. (about: "one creature within 5 feet")]
[reskin] audit defect: Actions/"Shoulder Through" [model-written] medium weak — A shoulder charge is a bodily impact, yet the row delivers no damage and no condition while Greatclub and Javelin each deal 25 — the reach clause also silently applies to a charge with no stated movement into position. — Make the charge a substitute for damage-dealing contact: give it a Bludgeoning payload or knock the target Prone on a failed save so it is worth the Recharge. (about: "one creature within 5 feet")
[reskin] clause unresolved: "Shoulder Through (Recharge 5-6)" carries "When the armored ogre hits a creature with its Greatswor", which matches no clause on the sheet — no coverage credit by id
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path twist
[reskin] user-set: AC 12 -> 18 — the GM named plate armour, and the SRD table gives 18 with this Dexterity
[reskin] done: "Ogre" — donor brute-2, CR 4
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] ledger facts: 1 typed fact(s) — 1 the sheet agrees with, 0 it does not
[reskin] not statted: nothing listed
[harness] enrichment not run (1 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[harness] replay identical to 12-ogre.json
```

---

## 13. Emberspit Broodspider — CR 3

**Input:** `giant spider that spits fire instead of webs`
**Donor:** skirmisher-3 -> CR 3
**Signature:** library

### Block
```
Emberspit Broodspider
Large beast, unaligned
Armor Class

14 (natural armor)

Hit Points: 

58 (9d10 + 9)

Speed: 

30 ft., climb 30 ft.

STR	DEX	CON	INT	WIS	CHA


14 (+2)

	

16 (+3)

	

12 (+1)

	

2 (-4)

	

11 (+0)

	

4 (-3)

Skills: 

Perception +2, Stealth +5

Saving Throws: 

DEX +5

Damage Immunities: 

fire

Senses: 

darkvision 60 ft., passive Perception 12

Languages: 

None

Challenge

3 (700 XP)

Proficiency Bonus:

+2

Ember Vents.The broodspider can climb sheer surfaces and ceilings, and it can spit a gout of flame at a creature within 30 feet as a ranged attack, dealing 5 (1d10) fire damage on a hit.
Spider Climb.The broodspider can climb difficult surfaces, including along ceilings, without needing to make an ability check.
Web Walker.The broodspider ignores movement restrictions caused by webs, and it knows the location of any other creature in contact with the same web.

Actions
Multiattack: The broodspider makes two Bite attacks.
Bite: Melee Weapon Attack: +5 to hit, reach 5 ft., one target. Hit: 6 (1d6 + 3) piercing damage plus 4 (1d8) poison damage.
Seargout Spray (1/Day): Each creature in a 20-foot-long, 5-foot-wide line must make a DC 12 Dexterity saving throw, taking 13 (3d8) fire damage on a failed save, or half as much damage on a successful one. On a failed save, the target is also frightened of the broodspider until the end of its next turn.
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Ogre: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 12 taken name(s) the recording carried
[path] twist — Giant Spider (is) — "giant spider" (call)
[route] skirmisher-hurler type=Beast mechanics=thrown-weapon — casts: the call reads no worked magic here | hold_shape: reach on the GM's own words "spits fire instead of webs" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | skirmisher-archer: the call reads no shot of its own | skirmisher-hurler: ✓ ("spits fire instead of webs") | skirmisher: the call read "spits" as not meaning that mechanic here — no override | skirmisher-hurler stands: every key that would override it was read as a figure of speech | skirmisher-hurler: no line key in the words — the model's read of its quote
[concept] name: provided_name rejected — "giant spider that spits fire instead of …" is the description, not a name
[concept] hints: spider→canon ✓ ("giant spider that spits fire")
[concept] resolve: archetype=skirmisher type=Beast typeFrom=the route call themes=bestial/venomous mind=bestial style=hurler energy=Fire mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: thrown-weapon
[concept] signature elements: fire spat from the mouth instead of silk [body] | ceiling-hunting that repositions between burns [behavior] | smoldering fangs and a panic-flare when cornered [body]
[concept] identity: A chitinous ambush hunter that perches above trails and opens combat with a hissing gout of flame aimed at the lead target, driving prey into blind panic before it drops among them. Every round after, it scuttles along walls and ceilings, spitting fire from a safe angle, re-positioning whenever a target draws steel or closes distance; it never stands toe-to-toe if it can burn prey from an unexpected side. When bloodied it turns fully feral, scorching anything near it in a panic-flare and fleeing up the nearest vertical surface if it can — though a cornered one fights to the death with legs and fangs as readily as with fire.
[concept] lore: Brood-hollows of these spiders form in volcanic caverns and dry canyon walls, where the young hatch already smoldering and the colony's spitting matches its hunting grounds rather than any ordinary web.
[reskin] print canon route: the Giant Spider's body outranks the hurler seat — no verb in the words names it; the plain skirmisher line
[reskin] print canon array: STR 14, DEX 16, CON 12, INT 2, WIS 11, CHA 4 — the Giant Spider's, DEX fitted to +5
[reskin] donor: skirmisher-3 -> CR 3
[reskin] seats: action <- "ceiling-hunting that repositions between burns" | trait <- "fire spat from the mouth instead of silk"
[reskin] [path] decides: twist on the Giant Spider (the matcher agrees)
[reskin] print canon: "giant spider that spits fire instead of webs" heads on the Giant Spider — print's rows ride along; the seat stays
[reskin] ranged row off: Ranged Attack — this body is not a thrower, a caster, artillery, or a giant, and the concept claims no ranged mode (print: a claw-and-bite body has no ranged row)
[reskin] name_element answered: Emberspit = literal
[reskin] class kit: none — the twist path takes no class kit
[reskin] inline declared: "the broodspider" — the call's own answer (kind), built from the name
[reskin] inline form: "the broodspider" — the model's own reading of the name
[reskin] the sheet's declared ask: burst — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] the clause is its own quote: trigger "at_will" stands on "spits fire instead of webs" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "giant spider" -> has (descriptive), head | "spits fire instead of webs" -> has (mechanical) [asked: at_will/save_single] [askMechanic: burst]
[reskin] open asks handed to the idea call: "spits fire instead of webs" [burst]
[reskin] idea anchored: action — "The broodspider spits a hissing gout of flame in a line, igniting ever" answers the GM's "spits fire instead of webs"
[reskin] idea unanchored: trait — "The broodspider can spit fire from its mouth instead of silk, and its " names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 33 of 33 answered; not true of this body: gaze-single, shield-bash, random-ray, snare-bolt, blink, coating, phase-slip, false-appearance, absorption, resonant-body, adhesive, terrain-walk, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, relic-object, warded-mending, mimicry, gaze-aura, blurred-form, hook-rider, life-drain
[reskin] pick: "spits fire instead of webs" — none (none); not acted on: no template — missing: a ranged fire-spit attack that replaces the web attack; no template gives a ranged fire projectile
[reskin] menu: taste stands down — action answers the GM's "spits fire instead of webs", so role and style do not filter the menu (legality still does); 22 template(s) offered
[reskin] signature idea (action): "The broodspider spits a hissing gout of flame in a line, igniting every creature in its path; each must save or be Frightened of the searing pain until the end of its next turn." [action/save/condition] [family: nova] — menu: trample, leap, snare, reel, lure, ground-burst, spew, sensory-strike, disarm, thrown-burst-seed, execute, hook-drag, pull-through, obstacle-pull, pacify, escalating-dread, terror-pulse, slow-bolt, push-prone, curse-debt, reveal, wind-up (+ shelf: delayed-brand, rampage, patient-defense, second-wind, aggro-curse, self-invisibility, focus, feint-slip, lay-on-hands, riposte, answering-strike, affliction, contagion, charge-push, pounce, isolation, charge)
[reskin] composed candidates: none action — the nova family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — burst: ground-burst, thrown-burst-seed
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: ground-burst (save/damage), thrown-burst-seed (save/damage), snare (save/condition)
[reskin] keys would have bound: action — snare, spew, sensory-strike (web, spits, spit)
[reskin] classification handed to the fit call: mechanic=thrown-weapon shape=save_single when=at_will
[reskin] word match declined by the call: snare, lure, sensory-strike, pacify, escalating-dread, terror-pulse — the key word does not mean the mechanic here
[reskin] closest refused: action — "spew" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: spits a line of igniting flame that frightens those it hits)
[reskin] authored row answers the GM: action — "Seargout Spray (Recharge 5-6)" was written for "spits fire instead of webs", so it is NOT a free row and never competes for the free-row slot; the card ceiling still governs it
[reskin] seat authored the row: action — the call refused every template for no_fit ("spits a line of igniting flame that frightens those it hits") and wrote an action instead: "Seargout Spray (Recharge 5-6)" -> Actions. *Wisdom Saving Throw*: DC 12, each creature in a 20-foot Line. *Failure:* 13 (3d8) Fire damage, and the target has the F
[reskin] authored row numbers: "Seargout Spray (Recharge 5-6)" — the call declared (unanswered) number(s) promised
[reskin] seat takes its clause: "Seargout Spray (Recharge 5-6)" is HANDED "spits fire instead of webs" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature authored: no template — the seat wrote it -> Actions/"Seargout Spray (Recharge 5-6)" ("The broodspider spits a hissing gout of flame in a line, igniting every creature in its path; each must save or be Frightened of the searing pain until the end  [authored: the catalog held no shape for it]")
[reskin] trait gated by AC: "guarded-stance" is off the menu — AC 14 already beats print's 13 at CR 3, and print ships no persistent Disadvantage-to-be-hit trait (0 of 329)
[reskin] menu pruned: trait — guarded-stance (the sheet cannot render them)
[reskin] signature idea (trait): "The broodspider can spit fire from its mouth instead of silk, and its spinnerets are scorched vents that let it climb sheer surfaces and ceilings with ease." [trait/always/movement] [family: breach] — menu: spider-climb, phobia, bloodied-fury, blood-frenzy, pack-tactics, berserk, shielded-mind, evasion, relentless-pursuit, bound, guarded-stance, undead-fortitude, truth-aura, fear-aura, assassinate, death-burst, kill-denial (+ shelf: heated-body, bloodied-burst)
[reskin] composed candidates: none trait — the breach family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: trait — burst: death-burst
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does movement; leading: death-burst (always/damage), spider-climb (always/movement), relentless-pursuit (always/movement)
[reskin] keys would have bound: trait — spider-climb, heated-body (spider, fire)
[reskin] classification handed to the fit call: mechanic=thrown-weapon shape=save_single when=at_will
[reskin] word match declined by the call: spider-climb, death-burst, relentless-pursuit — the key word does not mean the mechanic here
[reskin] closest refused: trait — "spider-climb" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: a ranged fire spit attack the creature makes at will instead of web-sl)
[reskin] seat answered, but: the call said "The broodspider can spit fire from its mouth instead of silk, and its spinnerets are scorched vents that let it climb sh" is carried by "Ember Vents", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("a ranged fire spit attack the creature makes at will instead of web-sl") and wrote a trait instead: "Ember Vents" -> Traits. The broodspider can climb sheer surfaces and ceilings, and it can spit a gout of flame at a creature within 30 feet as a
[reskin] authored row numbers: "Ember Vents" — the call declared 1 number(s) promised
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Ember Vents" ("The broodspider can spit fire from its mouth instead of silk, and its spinnerets are scorched vents that let it climb sheer surfaces and ceilings with ease. [authored: the catalog held no shape for it]")
[reskin] credit check: 1 request(s) — 1 yes, 0 part, 0 no
[reskin] weapons answered: Fangs = none
[reskin] chassis nova: "Seargout Spray (Recharge 5-6)" — the skirmisher-3's own nova row; geometry, cap and rider lines below are its edits
[reskin] print canon type: the call answered type_source=user for beast, but the GM's words do not name it — the Giant Spider's own type stands
[reskin] print canon speed: 40 ft. -> 30 ft. — the Giant Spider's walk; the concept's other modes stay
[reskin] print canon attack: "Fangs" -> "Bite" — the Giant Spider's own row
[reskin] languages held: None stands — INT 2 on a Beast speaks nothing, whatever the mind read said
[reskin] element immunity: Fire — the call read this creature's energy as Fire and print gives a body of its element immunity to it (Winter Wolf, Hell Hound, Remorhaz: 8 of 8 immune, 0 resistant); its melee rows stay physical
[reskin] element immunity: Fire (merged into the header write)
[reskin] immunities stamped for type: Beast -> Fire
[reskin] name-canon trait stamped: Spider Climb (the name says so; print says what it does)
[reskin] print canon trait: Spider Climb — print's text replaces the chassis's (the Troll regenerates 15, not the chassis's 10 — critic's audit 2026-10-02)
[reskin] print canon trait: Web Walker — "giant spider that spits fire instead of webs" is the Giant Spider (print's own row)
[reskin] print canon: the seat's own row STAYS — Actions/"Seargout Spray (Recharge 5-6)" answers "spits fire instead of webs", which the GM typed; print's nova rides beside it rather than over it
[reskin] print canon: chassis row leaves — Bonus Actions/"Fleet Agility" is the seat's, not the Giant Spider's
[reskin] print canon: chassis row leaves — Traits/"Wall Skitter" is the seat's, not the Giant Spider's
[reskin] print canon row: Actions/Web (Recharge 5-6) — the Giant Spider's own
[reskin] one recharge die: Actions/"Seargout Spray (Recharge 5-6)" becomes "Seargout Spray (1/Day)" — the Giant Spider already fields a Recharge row, and 0 of print's 329 blocks field two
[reskin] final price: print's Multiattack: the round ran 26 against the card's 20 — the attack rows re-solve at 81% (2 attacks off one row after a supersede)
[reskin] free-row budget by card size: CR 3 sits in band 3-5, where print runs 2-5 rows (p20-p90, Multiattack excluded); this card already carries 5 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 0) — "Ember Vents" [no template]
[reskin] ask vs row ok: "spits fire instead of webs" -> "Seargout Spray" — trigger at_will
[reskin] save re-derived after a retype: Actions/Seargout Spray — a Wisdom save for a condition the row IMPOSES, which calls for Dexterity or Constitution (A2: a condition the row merely requires does not pick the stat)
[reskin] typed change asked: 1 kept, 0 refused
[reskin] typed change: Actions/"Web (Recharge 5-6)" leaves — the GM typed "spits fire instead of webs"
[reskin] lint fixed: line-dimensions — the lint's own deterministic surgery, applied before the gate reads the sheet
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] name check asked: 2 row(s) the model named: "Ember Vents", "Seargout Spray"
[reskin] name check: "Ember Vents" promises damage, says damage ("Ember", Fire) — no mismatch the engine can confirm
[reskin] name check: "Seargout Spray" promises damage, says damage ("Seargout", Fire) — no mismatch the engine can confirm
[reskin] element expressed: Ember Vents carries "fire spat from the mouth instead of silk" — "it can spit a gout of flame at a creature within 30 feet as a ranged attack, dea"
[reskin] audit: [Web Walker: Nothing in this block creates webs, so…any other creature in contact with the same web"), Ember Vents: The trait's climbing clause duplicate… attack, dealing 5 (1d10) Fire damage on a hit."), Seargout Spray (1/Day): The signature fire-spit's …htened condition until the end of its next turn")]
[reskin] audit defect: Traits/"Web Walker" [print] high dead_reference — Nothing in this block creates webs, so the trait's second clause refers to a state no entry produces even though the creature spits fire instead of silk. — Replace the web-contact clause with a mechanic tied to fire or to its own deposit. (about: "it knows the location of any other creature in contact with the same web")
[reskin] audit defect: Traits/"Ember Vents" [model-written] high other — The trait's climbing clause duplicates Spider Climb, which already grants exactly that, and it hides a genuine ranged attack inside a passive trait with no action cost or attack bonus. — Trim the duplicate climbing clause and give the ranged spit an explicit action cost and attack roll, or move it into an action. (about: "The broodspider can climb sheer surfaces and ceilings, and it can spit a gout of flame at a creature within 30 feet as a ranged attack, dealing 5 (1d10) Fire damage on a hit.")
[reskin] audit defect: Actions/"Seargout Spray" [model-written] medium weak — The signature fire-spit's payload is a one-round Frightened that costs the target almost nothing, so the row named for a searing gout reads as a nuisance rather than a threat. — Give the failure a lingering penalty or condition that keeps pressure on the target beyond a single turn. (about: "and the target has the Frightened condition until the end of its next turn")
[reskin] clause unresolved: "Ember Vents" carries "The broodspider can spit fire from its mouth instead of ", which matches no clause on the sheet — no coverage credit by id
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path twist
[reskin] done: "Emberspit Broodspider" — donor skirmisher-3, CR 3
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] not statted: nothing listed
[reskin] 2014 conversion: one lint-gated call — both printings saved
[harness] enrichment not run (1 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[judge] 1 request(s): 1 yes, 0 part, 0 no
[judge] "spits fire instead of webs" — yes (Ember Vents) [engine: answered (Seargout Spray)]
[harness] replay identical to 13-emberspit-broodspider.json
```

---

## 14. Mimic — CR 9

**Input:** `name: Mimic | but it's a whole house`
**Donor:** lurker-8 -> CR 9
**Signature:** library

### Block
```
Mimic

Huge Monstrosity, Neutral

AC 16
Initiative +4 (14)

HP 127 (15d12 + 30)

Speed 20 ft.

MOD
SAVE
STR
18
+4
+4
INT
5
-3
+1
MOD
SAVE
DEX
18
+4
+8
WIS
13
+1
+1
MOD
SAVE
CON
15
+2
+2
CHA
8
-1
-1

Skills Perception +5, Stealth +12

Immunities Acid; Prone

Senses darkvision 120 ft.; Passive Perception 15

Languages None

CR 9 (XP 5,000; PB +4)

Traits

Folded Corridors. The mimic ignores difficult terrain, and each space it moves through during its turn becomes sealed corridor until the start of its next turn; those spaces are difficult terrain for creatures other than the mimic.

Adhesive (Object Form Only). The mimic adheres to anything that touches it. A Huge or smaller creature adhered to the mimic has the Grappled condition (escape DC 16). Ability checks made to escape this grapple have Disadvantage.

Actions

Multiattack. The mimic makes three attacks, using Bite or Pseudopod in any combination. It can replace one attack with a use of Swallow.

Bite. Melee Attack Roll: +8 (with Advantage if the target is Grappled by the mimic), reach 5 ft. 8 (1d8 + 4) Piercing damage—or 16 (3d8 + 3) Piercing damage if the target is Grappled by the mimic—plus 4 (1d8) Acid damage.

Pseudopod. Melee Attack Roll: +8, reach 5 ft. 8 (1d8 + 4) Bludgeoning damage plus 3 (1d6) Acid damage. If the target is a Large or smaller creature, it has the Grappled condition (escape DC 16). Ability checks made to escape this grapple have Disadvantage.

Swallow. Dexterity Saving Throw: DC 15, one Medium or smaller creature within 5 feet that the mimic hit with a melee attack this turn. Failure: The target is swallowed. A swallowed creature has the Blinded and Restrained conditions, has Total Cover against attacks and other effects outside the mimic, and takes 14 (4d6) Acid damage at the start of each of the mimic's turns. If the mimic takes 20 damage or more on a single turn from a creature inside it, it must succeed on a DC 15 Constitution saving throw at the end of that turn or regurgitate all swallowed creatures, each of which falls in a space within 5 feet of the mimic and has the Prone condition. If the mimic dies, a swallowed creature is no longer Restrained and can escape from the corpse using 10 feet of movement, exiting with the Prone condition.

Bonus Actions

Shape-Shift. The mimic shape-shifts to resemble a Medium or Small object while retaining its game statistics, or it returns to its true blob form. Any equipment it is wearing or carrying isn't transformed.

📁
Move to folder
👤
Create NPC
🔄
Regenerate
🗑️
Delete
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Emberspit Broodspider: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 13 taken name(s) the recording carried
[path] twist — Mimic (is) — "Name field: Mimic" (code)
[route] lurker-trap type=Monstrosity mechanics=grapple — casts: the call reads no worked magic here | hold_shape: contain on the GM's own words "a whole house" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | lurker-trap: ✓ ("it's a whole house") | lurker-trap: no line key in the words — the model's read of its quote
[concept] name: "Mimic" — the Name field, beside a description; the field is the fact, the call is not asked
[concept] hints: trap→style ✓ ("it IS the ambush")
[concept] resolve: archetype=lurker type=Monstrosity typeFrom=the route call themes=devouring/subterranean mind=sapient style=trap energy=Acid mix=both identity=✓ lore=✓
[concept] name: provided "Mimic"
[concept] mechanics: grapple
[concept] signature elements: the house that is really a mouth [body] | luring prey inside before sealing shut [behavior] | clenching walls and grinding floors [behavior]
[concept] identity: The House waits as a house — a slumped, roofed shell of hide and beam that lets prey walk under its eaves before its walls clench shut; the door is its mouth and the windows its eyes. Every round after, it grinds inward, swallowing the room by room, folding floorboards into a closing fist. It does not flee when bloodied; a wounded House simply drops its disguise a layer early and pulls the whole neighborhood in with it, toying with survivors by letting one corridor of daylight linger before sealing it.
[concept] lore: A House is a mimicked dwelling grown too large to move on, a Monstrosity that ate a homestead and wore it, now squatting along the trade roads waiting for travelers to mistake hunger for hospitality.
[reskin] print canon route: the Mimic's body outranks the trap seat — no verb in the words names it; the plain lurker line
[reskin] print canon array: STR 17, DEX 18, CON 15, INT 5, WIS 13, CHA 8 — the Mimic's, DEX fitted to +8
[reskin] donor: lurker-8 -> CR 9
[reskin] row gated out: Teleport (teleport) — the concept did not claim this mechanic
[reskin] seats: action <- "luring prey inside before sealing shut" | trait <- "the house that is really a mouth"
[reskin] [path] decides: twist on the Mimic (the matcher agrees)
[reskin] print canon: "Mimic — but it's a whole house" heads on the Mimic — print's rows ride along; the seat stays
[reskin] ranged row off: Ranged Attack — this body is not a thrower, a caster, artillery, or a giant, and the concept claims no ranged mode (print: a claw-and-bite body has no ranged row)
[reskin] class kit: none — the twist path takes no class kit
[reskin] inline by rule: "the mimic" — the call answered "the mimic" (kind), which the name does not support
[reskin] inline form: "the mimic" — the model's own reading of the name
[reskin] the sheet's declared ask: swallow — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "Mimic —" -> has (descriptive), head | "it's a whole house" -> has (descriptive)
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (1 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "The House looms over a creature under its eaves and its doorway-mouth " names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The House is a dwelling that has learned to fold: any room a creature " names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 38 of 38 answered; not true of this body: wail, active-toll, snare-bolt, drain, zone-seed, blighted-ground, blink, coating, phase-slip, heated-body, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, relic-object, warded-mending, mimicry, gaze-aura, blurred-form, death-burst, kill-denial, hook-rider, life-drain
[reskin] signature idea (action): "The House looms over a creature under its eaves and its doorway-mouth yawns wide — the target must make a Dexterity saving throw or be pulled through the door into the sealed interior of the House, blinded and restrained within a space of grinding timber and swallowing dark until it tears its way free or the House chooses to spit it out. It is the trick the travelers never see coming: the one who " [action/save/condition] [family: drag] — menu: swallow, leap, execute, seal, lure, pull-through, random-ray, ground-burst, spew, pacify, escalating-dread, terror-pulse, slow-bolt, sensory-strike, push-prone, reveal (+ shelf: gaze-single, delayed-brand, shell-withdraw, patient-defense, self-invisibility, focus, feint-slip, riposte, answering-strike, affliction, contagion, stunning-strike, charge-push, pounce, isolation)
[reskin] composed candidates: none action — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — swallow: swallow
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: swallow (save/condition), seal (save/condition), lure (save/condition)
[reskin] keys would have bound: action — swallow (whole)
[reskin] classification handed to the fit call: mechanic=grapple
[reskin] word match declined by the call: pull-through, push-prone, lure — the key word does not mean the mechanic here
[reskin] signature template: swallow -> Actions/"Swallowing House" ("the doorway-mouth pulls the target inside the sealed House, blinded and restrain [verb: whole:concept, swallow:idea, swallows:idea, swallowed:idea]")
[reskin] keys spent by the action: whole
[reskin] signature idea (trait): "The House is a dwelling that has learned to fold: any room a creature has entered becomes a corridor that crams and reshapes itself, so that every doorway the House has sealed counts as difficult terrain for its enemies while the House itself moves through them without hindrance — and each time it drops its disguise a layer, one more corridor of daylight is taken away." [trait/always/movement] [family: zone] — menu: false-appearance, phobia, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, shielded-mind, evasion, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura, assassinate
[reskin] composed candidates on the menu: trait — composed:zone:terrain (the zone family's options, built before the call looks)
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does movement; leading: relentless-pursuit (always/movement), bound (always/movement), false-appearance (always/defense)
[reskin] keys would have bound: trait — false-appearance (mimic)
[reskin] classification handed to the fit call: mechanic=grapple
[reskin] word match declined by the call: bound, false-appearance — the key word does not mean the mechanic here
[reskin] closest refused: trait — "composed:zone:terrain" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: makes a spreading zone around itself difficult terrain for enemies whi)
[reskin] seat answered, but: the call said "The House is a dwelling that has learned to fold: any room a creature has entered becomes a corridor that crams and resh" is carried by "Folded Corridors", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("makes a spreading zone around itself difficult terrain for enemies whi") and wrote a trait instead: "Folded Corridors" -> Traits. The mimic ignores difficult terrain, and each space it moves through during its turn becomes sealed corridor until the s
[reskin] authored row numbers: "Folded Corridors" — the call declared 0 number(s) promised
[reskin] free signature row: "Folded Corridors" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] seat takes its clause: "Folded Corridors" is HANDED "it's a whole house" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Folded Corridors" ("The House is a dwelling that has learned to fold: any room a creature has entered becomes a corridor that crams and reshapes itself, so that every doorway the H [authored: the catalog held no shape for it]")
[reskin] one mechanic, one name: Actions/"Swallowing House" -> "Swallow" — this row is swallow and does what every swallow row does; a bespoke name would promise more than the text delivers
[reskin] weapons answered: Splinter = none
[reskin] print canon size: Huge stays — the Mimic is Medium at print's CR 2, and this sheet stands at CR 9
[reskin] print canon type: the call answered type_source=user for monstrosity, but the GM's words do not name it — the Mimic's own type stands
[reskin] print canon alignment: Neutral Evil -> Neutral — the Mimic's (the Kobold printed Chaotic Neutral — the critic's second species read)
[reskin] print canon speed: 30 ft. -> 20 ft. — the Mimic's walk; the concept's other modes stay
[reskin] print canon row: Actions/Pseudopod — the Mimic's second melee row, beside the chassis's
[reskin] print canon attack: "Splinter" -> "Bite" — the Mimic's own row
[reskin] languages held: None stands — INT 5 on a Monstrosity speaks nothing, whatever the mind read said
[reskin] element immunity: Acid — the call read this creature's energy as Acid and print gives a body of its element immunity to it (Winter Wolf, Hell Hound, Remorhaz: 8 of 8 immune, 0 resistant); its melee rows stay physical
[reskin] element immunity: Acid (merged into the header write)
[reskin] immunities stamped for type: Monstrosity -> Acid
[reskin] print canon defenses: immunities Acid -> Acid; Prone — the Mimic's own header lines
[reskin] print canon trait: Adhesive (Object Form Only) — "Mimic — but it's a whole house" is the Mimic (print's own row)
[reskin] print canon row: Bonus Actions/Shape-Shift — the Mimic's own
[reskin] print canon: chassis row leaves — Bonus Actions/"Umbral Step" yields to the Mimic's Shape-Shift
[reskin] final price: print's Multiattack: the round ran 117 against the card's 60 — the attack rows re-solve at 54% (3 attacks off one row after a supersede)
[reskin] multiattack replacement clause: It can replace one attack with a use of Swallow.
[reskin] free-row budget by card size: CR 9 sits in band 6-9, where print runs 3-5 rows (p20-p90, Multiattack excluded); this card already carries 5 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 0) — "Folded Corridors" [no template]
[reskin] row binds its clause: "Swallow" answers "it's a whole house" — the keys it matched came from that clause, so the coverage credit has a receipt
[reskin] typed change asked: 0 kept, 0 refused
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] name check asked: 1 row(s) the model named: "Folded Corridors"
[reskin] name check: "Folded Corridors" promises movement — no mismatch the engine can confirm
[reskin] element claim revoked: "Folded Corridors" claims "luring prey inside before sealing shut" but the audit judged that nothing in the row carries it; the name advertises nothing, so the row stands as decoration
[reskin] sameness: 1 of 1 free row(s) express nothing their rules carry — counted as decoration ("Folded Corridors")
[reskin] audit: [Folded Corridors: The sealed-corridor spaces are p…cult terrain for creatures other than the mimic"), Folded Corridors: The only imposed effect is diffi…cult terrain for creatures other than the mimic"), Folded Corridors: A blob that folds corridors to t…s. (about: "The mimic ignores difficult terrain")]
[reskin] audit rename held — "Folded Corridors" was written for the GM's own clause (cl_ad2rn3: "The House is a dwelling that has learned to fold: any room a"), so "Folding Wake" does not land; the finding stands as logged
[reskin] audit defect: Traits/"Folded Corridors" [model-written] medium untrackable — The sealed-corridor spaces are pure difficult terrain that the mimic itself ignores and that vanish before any creature besides the mimic can be constrained by them — nothing 'seals,' and the GM must track a trail of squares from an earlier position with no marker on the sheet. — Make the sealing a state the table can check (e.g., creatures entering the spaces are slowed or restrained with a stated end), or drop the track-this-trail mechanic. (about: "each space it moves through during its turn becomes sealed corridor until the start of its next turn; those spaces are difficult terrain for creatures other than the mimic")
[reskin] audit defect: Traits/"Folded Corridors" [model-written] low open_ended — The only imposed effect is difficult terrain with no save, escape, or end clause beyond a timing tie-off, so any creature caught in the sealed space has no rules-legal response other than spending extra movement. — Give the space a stated exit (a save, a check, or an end-of-turn clause) or narrow it to the mimic's own benefit. (about: "those spaces are difficult terrain for creatures other than the mimic")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 0 expressed, 1 decoration, 1 free · accepted picks lost: 0 of 0 · path twist
[reskin] size floor: STR 17 -> 18 — print prints no corporeal Huge body under 18 (the Archelon); the attack follows it, as print's own 49 do
[reskin] escape dc: Pseudopod, Adhesive (Object Form Only) → DC 16 (8 + PB + STR; a late row wore another number)
[reskin] done: "Mimic" — donor lurker-8, CR 9
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] not statted: nothing listed
[harness] enrichment not run (0 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[harness] replay identical to 14-mimic.json
```

---

## 15. Old Greymaw — CR 2

**Input:** `wolf pack leader, smarter than the rest, calls the pack`
**Donor:** skirmisher-1 -> CR 2
**Signature:** dropped

### Block
```
Old Greymaw

Medium Monstrosity, Neutral

AC 15
Initiative +3 (13)

HP 44 (8d8 + 8)

Speed 30 ft.

MOD
SAVE
STR
10
+0
+0
INT
15
+2
+2
MOD
SAVE
DEX
16
+3
+5
WIS
15
+2
+2
MOD
SAVE
CON
13
+1
+1
CHA
8
-1
-1

Skills Perception +4, Stealth +5

Senses darkvision 60 ft.; Passive Perception 14

Languages Common

CR 2 (XP 450; PB +2)

Traits

Pack Call. Once per turn, when Greymaw is reduced to 0 Hit Points or takes damage that leaves it Bloodied, Greymaw howls a call for its pack; the GM can have nearby allies of Greymaw move toward the sound, without any skill check or action spent by Greymaw.

Pack Tactics. Greymaw has Advantage on an attack roll against a target if at least one of Greymaw's allies is within 5 feet of that target and the ally doesn't have the Incapacitated condition.

Pack Leader. Greymaw ignores Difficult Terrain, and Opportunity Attacks against it are made with Disadvantage.

Actions

Multiattack. Greymaw makes two Bite attacks.

Bite. Melee Attack Roll: +5, reach 5 ft. 7 (1d8 + 3) Piercing damage.

Bonus Actions

Fleet Agility. Greymaw takes the Dash or Disengage action.

📁
Move to folder
👤
Create NPC
🔄
Regenerate
🗑️
Delete
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Mimic: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 14 taken name(s) the recording carried
[path] homebrew — Wolf (resembles) — "wolf pack leader, smarter than the rest, calls the pack" (call)
[route] skirmisher type=Beast mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | skirmisher: ✓ ("smarter than the rest") | skirmisher: no line key in the words — the model's read of its quote
[concept] resolve: archetype=skirmisher type=Beast typeFrom=the route call themes=bestial/voice mind=sapient style=— energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: a howl that calls the pack to its side [behavior] | pack tactics that flank and harry a chosen prey [behavior] | battle-scarred alpha hide [body]
[concept] identity: The pack leader opens by circling at the edge of the fight and loosing a sharp, carrying howl that pulls its packmates in from the treeline, then darts in on the flank — nipping at a hamstring or the back of a knee — and peels away before the heavy answer lands. Every round after that it reads the fight and places its pack: it singles out the wounded or isolated target and runs it down with harrying bites while refusing to trade blows fair. Under pressure it is cold and patient, retreating into cover and calling the pack to finish what it started rather than fighting to the death alone.
[concept] lore: An old, scar-scarred wolf that has outlived three litters of ordinary packmates, it learned to hunt beside something that walks on two legs and now leads the forest's wolves as a single hunting mind — and it wants nothing more than a fresh, unwary pack to fold into its own.
[reskin] mind tier held: CHA stays 8 against "ordinary" — the card's 8 is already ordinary
[reskin] mind tier: INT 8 -> 15 — the call read this creature as capable at CR 2
[reskin] mind tier: WIS 12 -> 15 — the call read this creature as capable at CR 2
[reskin] donor: skirmisher-1 -> CR 2
[reskin] seats: action <- "a howl that calls the pack to its side" | trait <- "battle-scarred alpha hide"
[reskin] [path] decides: homebrew (the matcher would have said homebrew)
[reskin] claim gate: CR 2 but a Beast body — the trait seat stays open (print: a material body carries a trait at every tier)
[reskin] ranged row off: Ranged Attack — this body is not a thrower, a caster, artillery, or a giant, and the concept claims no ranged mode (print: a claw-and-bite body has no ranged row)
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "Greymaw" — the call's own answer (person), built from the name
[reskin] inline form: "Greymaw" — the model's own reading of the name
[reskin] the sheet's declared ask: command — the route call's one answer for the whole concept
[reskin] sapient is no Beast: Beast -> Monstrosity — the call reads this creature as sapient, and print's Beasts are Unaligned and speechless (owner's ruling, 2026-11-15)
[reskin] alignment by mind: Unaligned -> Neutral — a Beast with INT 15 can hold an ethic (print: 0 of 329 Unaligned blocks speak)
[reskin] lacks asked: nothing taken away
[reskin] the clause is its own quote: trigger "at_will" stands on "wolf pack leader" — the call offered no separate quote and needs none (1b)
[reskin] the clause is its own quote: trigger "at_will" stands on "calls the pack" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "wolf pack leader" -> has (mechanical) [asked: at_will/buff_ally] [askMechanic: command] | "smarter than the rest" -> has (descriptive) | "calls the pack" -> has (mechanical) [asked: at_will/buff_ally] [askMechanic: command]
[reskin] open asks handed to the idea call: "wolf pack leader" [command] · "calls the pack" [command] (1 descriptive head(s) withheld — the call is shown asks, not the creature)
[reskin] idea anchored: action — "Old Greymaw looses a carrying howl that rallies its scattered packmate" answers the GM's "calls the pack"
[reskin] idea unanchored: trait — "Old Greymaw reads the fight and the bodies in it: it has Advantage on " names none of the 2 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 32 of 32 answered; not true of this body: snare, shield-bash, snare-bolt, blink, coating, phase-slip, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, aberrant-ground, web-walker, energy-aura, noxious-aura, marking-light, relic-object, warded-mending, mimicry, gaze-aura, blurred-form, death-burst, hook-rider, life-drain
[reskin] pick: "wolf pack leader" — none (none); not acted on: no template — missing: Pack Leader row already on the sheet plainly does this
[reskin] pick: "calls the pack" — none (none); not acted on: no template — missing: no template summons or rallies allied creatures; nothing calls the pack
[reskin] menu: taste stands down — action answers the GM's "calls the pack", so role and style do not filter the menu (legality still does); 15 template(s) offered
[reskin] signature idea (action): "Old Greymaw looses a carrying howl that rallies its scattered packmates — each wolf that can hear it may move to flank the nearest enemy and make one Bite attack. Wolves already engaged fight on instead, and the howl's echo steadies them, so a loud threat only draws more teeth." [action/save/movement] [family: mark] — menu: gaze-single, lure, spew, sensory-strike, disarm, thrown-burst-seed, execute, pacify, escalating-dread, terror-pulse, slow-bolt, push-prone, curse-debt, reveal, wind-up (+ shelf: delayed-brand, rampage, patient-defense, second-wind, aggro-curse, self-invisibility, focus, feint-slip, lay-on-hands, riposte, answering-strike, charge-push, pounce, isolation, charge)
[reskin] composed candidates: none action — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires save/does movement; leading: disarm (save/movement), slow-bolt (save/movement), gaze-single (save/condition)
[reskin] keys would have bound: action — lure (call)
[reskin] classification handed to the fit call: shape=buff_ally when=at_will
[reskin] word match declined by the call: lure, terror-pulse, gaze-single, pacify — the key word does not mean the mechanic here
[reskin] closest refused: action — "lure" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: grants allies a move and an attack from the one who called)
[reskin] clause already answered: "calls the pack" is carried by "Rallying Howl" — the seat read the sheet and declined to write a second row for it
[reskin] seat stands down: action — "calls the pack" is already carried by a row on this sheet; no second row is written for it
[reskin] closest refused — subject flipped: action — the call named "lure" nearest and judged its subject FLIPPED against the clause (grants allies a move and an attack from the one who called); a row that turns the clause around is worse than no row, so the seat stays empty (the critic's §3, homebrew40 2026-11-05)
[reskin] decline reason: action — the call answered none and names it "no_fit" — the GM's words key lure, which the pool did not offer for this idea's declared trigger (since 2026-10-27 the keys rank and gate but no longer inject)
[reskin] key match declined: action — "lure" is keyed by the GM's call and was on the call's menu, which the call read as a collision, not the mechanic; since 2026-10-26 the words no longer seat it first — the idea's stamps order the menu — so this records a decline, not an overruled nomination
[reskin] signature miss: action — "Old Greymaw looses a carrying howl that rallies its scattered packmates — each wolf that can hear it may move to flank the nearest enemy and make one Bite attack. Wolves already engaged fight on instead, and the howl's echo steadies them, so a loud threat only draws more teeth." [action/save/movement] — the model found no template that holds it (offered: disarm, slow-bolt, gaze-single, lure, spew, sensory-strike, thrown-burst-seed, execute, pacify, escalating-dread, terror-pulse, push-prone, curse-debt, reveal, wind-up, second-wind)
[reskin] signature seat empty — no template held the idea and the seat wrote no row; nothing stands in (owner, 2026-11-23)
[reskin] condition rider rides the attack: trait — the payoff family composes a rider, so the idea is re-seated trait/always -> rider/on_hit; a condition imposed on a hit belongs on the attack row, with print's escape DC
[reskin] signature idea (trait): "Old Greymaw reads the fight and the bodies in it: it has Advantage on any attack roll against a creature that is Bloodied or that no ally of that creature can see, and it can always tell which of its foes is the most wounded by scent alone. Cunning and patience are its armor — it never trades blows fair." [rider/on_hit/condition] [family: payoff] — menu: charge-push, pounce, isolation, charge (+ shelf: phobia, terrain-walk, faultless-tracker, bloodied-fury, blood-frenzy, pack-tactics, uncanny-sense, berserk, shielded-mind, evasion, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura, assassinate, kill-denial)
[reskin] composed candidates on the menu: trait — composed:payoff:condition (the payoff family's options, built before the call looks)
[reskin] menu ordered by the idea's stamps: trait — idea fires on_hit/does condition; leading: pounce (on_hit/condition), composed:payoff:condition (on_hit/condition), charge-push (on_hit/movement)
[reskin] keys would have bound: trait — pack-tactics (pack, wolf pack)
[reskin] classification handed to the fit call: shape=buff_ally when=at_will
[reskin] word match declined by the call: pounce, charge-push, charge, composed:payoff:condition, isolation, faultless-tracker, uncanny-sense — the key word does not mean the mechanic here
[reskin] trait declined: "Wounded Prey" — no receipt of any kind: no quote, no concept key, and the call named none of this creature's own elements for it (decoration, not a signature)
[reskin] trait bound to the concept's verb (concept-first): pack-tactics — pack+wolf pack in the user's words; the idea path had nothing
[reskin] signature template (trait): pack-tactics -> Traits/"Pack Tactics" ("exact concept match [verb: pack:concept, wolf pack:concept]")
[reskin] sort: "wolf pack leader" — not something a row can do (story/role descriptor, not a table ability)
[reskin] sort: "calls the pack" — needs a row (summoning the pack is an action no ability covers)
[reskin] repair: 1 clause(s) with no row — "calls the pack"; one targeted call with the sheet as context
[reskin] repair answer: attacks 0, saves 0, traits 1, reactions 0, answered [], unplaced []
[reskin] condition relation: "Pack Call" — the call reads its condition as none, so no condition is recorded against it
[reskin] repaired sheet: 1 attack row(s), 0 save, 1 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] weapons answered: Bite = none
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] free-row budget by card size: CR 2 sits in band 0-2, where print runs 1-4 rows (p20-p90, Multiattack excluded); this card already carries 5 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] row binds its clause: "Pack Tactics" answers "wolf pack leader" — the keys it matched came from that clause, so the coverage credit has a receipt
[reskin] ask vs row ok: "wolf pack leader" -> "Pack Tactics" — trigger at_will
[reskin] ask vs row ok: "calls the pack" -> "Pack Call" — trigger at_will
[reskin] lint fixed: vocab-register — the lint's own deterministic surgery, applied before the gate reads the sheet
[reskin] lint: 0 findings
[reskin] name check asked: 3 row(s) the model named: "Pack Call", "Pack Leader", "Bite"
[reskin] name check: "Pack Call" promises other — no mismatch the engine can confirm
[reskin] name check: "Pack Leader" promises movement — no mismatch the engine can confirm
[reskin] name check: "Bite" promises damage, says damage ("Bite", Piercing) — no mismatch the engine can confirm
audit finding below confidence gate: Pack Leader A wolf known for calling and outmaneuvering its pack is given a benefit against difficult terrain rather than any leader- or pack-themed effect, so the name and text describe different abilities.
[reskin] audit: [Pack Call: The trait delegates the entire effect t…hout any skill check or action spent by Greymaw"), Pack Call: The trigger fires on two unrelated even… Points or takes damage that leaves it Bloodied")]
[reskin] audit defect: Traits/"Pack Call" [model-written] high open_ended — The trait delegates the entire effect to GM fiat with no range, no defined allies, and no movement allowance, so it cannot be adjudicated as a rule. — Give it a concrete radius, a defined set of allies, and a stated movement or reaction they can take. (about: "the GM can have nearby allies of Greymaw move toward the sound, without any skill check or action spent by Greymaw")
[reskin] audit defect: Traits/"Pack Call" [model-written] medium untrackable — The trigger fires on two unrelated events with different tracking state (zero HP versus a Bloodied threshold), forcing the GM to monitor HP across every incoming hit. — Narrow the trigger to a single, easily checked condition. (about: "Once per turn, when Greymaw is reduced to 0 Hit Points or takes damage that leaves it Bloodied")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] [gap] grants allies a move and an attack from the one who called — "Old Greymaw looses a carrying howl that rallies its scattered packmates — each wolf that can hear it may move to flank the nearest enemy and make one Bite attack. Wolves already engaged fight on instead, and the howl's echo steadies them, so a loud threat only draws more teeth." — Old Greymaw [seat: action [action/save/movement]] (closest offered: lure) [effect: movement] [menu: disarm slow-bolt gaze-single lure spew sensory-strike thrown-burst-seed execute pacify escalating-dread terror-pulse push-prone curse-debt reveal wind-up second-wind] [same-cell unoffered: reel hook-drag pull-through aggro-curse obstacle-pull] [same-seat rejected: swallow:hold-shape trample:size leap:cr-range thrown-burst:cr-range snare:body-verdict reel:hold-shape condition-payoff:needs-imposed seal:role shield-bash:body-verdict hook-drag:role active-toll:role pull-through:role random-ray:cr-range ground-burst:cr-range burrow-ambush:movement obstacle-pull:role snare-bolt:body-verdict herd:role drain:role exploiter:needs-imposed blighted-ground:role] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path homebrew
[reskin] done: "Old Greymaw" — donor skirmisher-1, CR 2
[reskin] ledger: 2 ask(s) — 2 answered (2 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] not statted: nothing listed
[harness] enrichment not run (0 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[judge] 2 request(s): 1 yes, 1 part, 0 no
[judge] "wolf pack leader" — part (Pack Call) — missing: not clearly a wolf; Pack Leader trait is only mobility, not actual pack leadership [engine: answered (Pack Tactics)]
[judge] "calls the pack" — yes (Pack Call) [engine: answered (Pack Call)]
[harness] replay identical to 15-old-greymaw.json
```

---

## 16. Gelatinous Cube — CR 5

**Input:** `name: Gelatinous Cube | full of the skeletons it ate and they fight for it`
**Donor:** ooze-4 -> CR 5
**Signature:** library

### Block
```
Gelatinous Cube
Large ooze, unaligned
Armor Class

8 (natural armor)

Hit Points: 

94 (9d10 + 45)

Speed: 

15 ft., climb 15 ft.

STR	DEX	CON	INT	WIS	CHA


16 (+3)

	

3 (-4)

	

20 (+5)

	

1 (-5)

	

6 (-2)

	

1 (-5)

Damage Immunities: 

acid

Condition Immunities: 

blinded, charmed, deafened, exhaustion, frightened, prone

Senses: 

blindsight 30 ft. (blind beyond this radius), passive Perception 8

Languages: 

None

Challenge

5 (1,800 XP)

Proficiency Bonus:

+3

Willing Servitors.While the cube is present, creatures that the cube has poisoned with Bone Splinter fight for it, obeying the cube's commands until the poisoned condition ends.
Amorphous.The cube can move through a space as narrow as 1 inch wide without squeezing.
Corrosive Form.A creature that touches the cube or hits it with a melee attack while within 5 feet of it takes 5 (1d10) necrotic damage.
Spider Climb.The cube can climb difficult surfaces, including along ceilings, without needing to make an ability check.
Ooze Cube.The cube fills its entire space and is transparent. Other creatures can enter that space, but a creature that does so is subjected to the cube's Engulf and has disadvantage on the saving throw.
Creatures inside the cube have Total Cover, and the cube can hold one Large creature or up to four Medium or Small creatures inside itself at a time.
As an action, a creature within 5 feet of the cube can pull a creature or an object out of the cube by succeeding on a DC 12 Strength (Athletics) check, and the puller takes 10 (3d6) acid damage.
Transparent.Even when the cube is in plain sight, a creature must succeed on a DC 15 Wisdom (Perception) check to notice the cube if the creature hasn't witnessed the cube move or otherwise act.

Actions
Multiattack: The cube makes two Pseudopod attacks. It can replace one attack with a use of Bone Splinter.
Pseudopod: Melee Weapon Attack: +6 to hit, reach 5 ft., one target. Hit: 12 (2d8 + 3) acid damage.
Bone Splinter: The cube makes one Pseudopod attack. If it hits a creature, that creature is subjected to the following effect. The target must succeed on a DC 16 Constitution saving throw or be poisoned until the end of its next turn.
Engulf: The cube moves up to its Speed without provoking Opportunity Attacks. The cube can move through the spaces of Large or smaller creatures if it has room inside itself to contain them (see the Ooze Cube trait). Each creature whose space the cube enters for the first time during this move must make a DC 16 Dexterity saving throw, taking 10 (3d6) acid damage on a failed save, or half as much damage on a successful one. On a failed save, the target is engulfed. An engulfed target is suffocating, can't cast spells with a Verbal component, is restrained, and takes 10 (3d6) acid damage at the start of each of the cube's turns. When the cube moves, the engulfed target moves with it. An engulfed target can try to escape by taking an action to make a DC 16 Strength (Athletics) check. On a successful check, the target escapes and enters the nearest unoccupied space.
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Old Greymaw: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 15 taken name(s) the recording carried
[path] twist — Gelatinous Cube (is) — "Name field: Gelatinous Cube" (code)
[route] ooze type=Ooze mechanics=grapple — casts: the call reads no worked magic here | hold_shape: contain on the GM's own words "full of the skeletons it ate" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | ooze: ✓ ("Gelatinous Cube") | ooze: no line key in the words — the model's read of its quote
[concept] name: "Gelatinous Cube" — the Name field, beside a description; the field is the fact, the call is not asked
[concept] resolve: archetype=ooze type=Ooze typeFrom=the route call themes=grave/devouring mind=mindless style=— energy=Necrotic mix=both identity=✓ lore=✓
[concept] name: provided "Gelatinous Cube"
[concept] mechanics: grapple
[concept] signature elements: engulfing everything it touches [behavior] | a transparent body full of digested skeletons [body] | the dead inside it fighting for it [behavior]
[concept] identity: The cube slides forward in silence, its clear rot-gel body packed with the jumbled skeletons of everything it has dissolved, and it opens with a slow engulf that folds prey into the amber dark. From that moment every round is the same terrible arithmetic: the drowned skeletons animate inside the body and strike at whoever is trapped or pressed against the glassy surface, so the creature is never fighting alone. It has no fear and no plan — it drifts toward the largest warmth, grinding its captive bones together harder as the fight drags on, and it fights until something in it finally dies.
[concept] lore: A gelatinous cube that fed too well in a bone-littered ossuary does not digest its skeletons so much as hire them, and now it wanders the corridors of the dead with a small army suspended in its gut, hungry for the fresh bones that might replace the worn ones.
[reskin] body type: ooze — the body outranks the role (recorded: ooze)
[reskin] print canon array: STR 16, DEX 3, CON 20, INT 1, WIS 6, CHA 1 — the Gelatinous Cube's, STR fitted to +6
[reskin] donor: ooze-4 -> CR 5
[reskin] row gated out: Engulf (engulf) — the concept did not claim this mechanic
[reskin] seats: action <- "engulfing everything it touches" | trait <- "a transparent body full of digested skeletons"
[reskin] [path] decides: twist on the Gelatinous Cube (the matcher agrees)
[reskin] print canon: "Gelatinous Cube — full of the skeletons it ate and they fight for it" heads on the Gelatinous Cube — print's rows ride along; the seat stays
[reskin] class kit: none — the twist path takes no class kit
[reskin] inline by rule: "the cube" — the call answered "the cube" (kind), which the name does not support
[reskin] inline on stamped rows: "Cube" -> "the cube" on 0 rows — they were written before the name's form was settled
[reskin] inline form: "the cube" — the model's own reading of the name
[reskin] save dc derived: DC 15 -> 16 (8 + PB 3 + the sheet's best 5) — no stat on the sheet reached it
[reskin] the sheet's declared ask: swallow — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] the clause is its own quote: trigger "at_will" stands on "Gelatinous Cube — full of the skeletons it ate" — the call offered no separate quote and needs none (1b)
[reskin] the clause is its own quote: trigger "at_will" stands on "they fight for it" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "Gelatinous Cube — full of the skeletons it ate" -> has (mechanical) [asked: at_will/attack] | "they fight for it" -> has (mechanical) [asked: at_will/attack]
[reskin] open asks handed to the idea call: "Gelatinous Cube — full of the skeletons it ate" · "they fight for it"
[reskin] idea anchored: action — "The cube shears off a club-joint of its own lubricated bone — the skul" answers the GM's "they fight for it"
[reskin] idea unanchored: trait — "Whenever a creature dies within the cube's reach, its bones wrench fre" names none of the 2 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 38 of 38 answered; not true of this body: gaze-single, seal, shield-bash, wail, active-toll, random-ray, snare-bolt, herd, drain, zone-seed, blink, shell-withdraw, rally, phase-slip, false-appearance, absorption, terrain-walk, aberrant-ground, faultless-tracker, web-walker, uncanny-sense, marking-light, sealed-body, warded-mending, mimicry, gaze-aura, blurred-form, hook-rider
[reskin] pick: "Gelatinous Cube — full of the skeletons it ate" — none (none); not acted on: no template — missing: being full of the skeletons it ate is flavor with no matching rule; nothing on the sheet does it eit
[reskin] pick: "they fight for it" — none (none); not acted on: no template — missing: no template gives the cube skeleton minions that fight for it
[reskin] menu: taste stands down — action answers the GM's "they fight for it", so role and style do not filter the menu (legality still does); 7 template(s) offered
[reskin] menu pruned: action — pacify, escalating-dread, terror-pulse, slow-bolt, sensory-strike, push-prone, thrown-burst-seed, wind-up, blighted-ground, disarm, curse-debt, reveal, delayed-brand, aggro-curse, self-invisibility, focus, feint-slip, coating (the sheet cannot render them)
[reskin] signature idea (action): "The cube shears off a club-joint of its own lubricated bone — the skull and hand of something it swallowed — and hurls it spinning at a creature within reach. On a failed save the shard lodges in the target's flesh; while it stays buried, the bone-armor around the wound gnaws at the creature each time it moves, leaving it poisoned with rot until someone spends an action to tear the splinter free." [action/save/condition] [family: mark] — menu: trample, leap, execute, lure, pull-through, ground-burst, spew (+ shelf: rampage, patient-defense, second-wind, lay-on-hands, riposte, stunning-strike, charge-push, pounce, isolation, life-drain, charge)
[reskin] composed candidates: none action — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: lure (save/condition), trample (save/damage), leap (save/damage)
[reskin] classification handed to the fit call: mechanic=grapple shape=attack when=at_will
[reskin] word match declined by the call: lure, trample, leap, execute, pull-through, ground-burst, rampage — the key word does not mean the mechanic here
[reskin] closest refused: action — "spew" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: lodges a shard in the target that keeps poisoning and damaging it each)
[reskin] strike points at its attack: "Bone Splinter" makes one Bone attack and adds a Constitution save — Multiattack offers it in place of one attack, which is the exchange and the whole limit (owner's ruling, 21 November)
[reskin] seat takes its clause: "Bone Splinter" is HANDED "Gelatinous Cube — full of the skeletons it ate" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature authored: no template — the seat wrote it -> Actions/"Bone Splinter" ("null")
[reskin] signature idea (trait): "Whenever a creature dies within the cube's reach, its bones wrench free and are drawn into the jelly — the cube regains vitality as the corpse is stripped, and the new skeleton rises within it, knuckling against the walls of the body each time the cube takes a hit for the rest of the fight." [trait/always/resource] [family: heal] — menu: adhesive, phobia, noxious-aura, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, evasion, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura, assassinate, death-burst, kill-denial (+ shelf: bloodied-burst, weapon-lodge)
[reskin] composed candidates: none trait — the heal family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does resource; leading: adhesive (always/condition), phobia (always/condition), bloodied-fury (always/defense)
[reskin] classification handed to the fit call: mechanic=grapple shape=attack when=at_will
[reskin] word match declined by the call: adhesive, pack-tactics, relic-object — the key word does not mean the mechanic here
[reskin] closest refused: trait — "kill-denial" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: raises a slain creature's bones as an ally inside it and heals from th)
[reskin] seat answered, but: the call said "Whenever a creature dies within the cube's reach, its bones wrench free and are drawn into the jelly — the cube regains " is carried by "Ossuary Jelly", and no such row is on this sheet — the clause stays open
[reskin] seat authoring refused: trait — the authored row still carries {acts}, a slot this engine never substitutes (the forms ask only for {dc} and {dmg}); shipping it would fail the generation outright
[reskin] seat asked again: trait — the first answer was refused (the row still carries a slot this engine never substitutes); asking once more with the reason
[reskin] seat answered, but: the call said "Whenever a creature dies within the cube's reach, its bones wrench free and are drawn into the jelly — the cube regains " is carried by "Ossuary Jelly", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: trait — the call was asked to write a trait for "Whenever a creature dies within the cube's reach, its bones wrench fre" and wrote no row of that kind (refused: "Ossuary Jelly" — it deals damage and heals in one row, which no printed block does (0 of 329)) (it belongs in the description)
[reskin] seat refused twice: trait — first: the row still carries a slot this engine never substitutes; second: "Ossuary Jelly" — it deals damage and heals in one row, which no printed block does (0 of ; the seat stays empty
[reskin] closest refused — subject flipped: trait — the call named "kill-denial" nearest and judged its subject FLIPPED against the clause (raises a slain creature's bones as an ally inside it and heals from th); a row that turns the clause around is worse than no row, so the seat stays empty (the critic's §3, homebrew40 2026-11-05)
[reskin] decline reason: trait — the call answered none and names it "no_fit"
[reskin] signature miss: trait — "Whenever a creature dies within the cube's reach, its bones wrench free and are drawn into the jelly — the cube regains vitality as the corpse is stripped, and the new skeleton rises within it, knuckling against the walls of the body each time the cube takes a hit for the rest of the fight." [trait/always/resource] — the model found no template that holds it (offered: adhesive, phobia, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, evasion, relentless-pursuit, bound, relic-object, undead-fortitude, assassinate, death-burst, kill-denial, noxious-aura, truth-aura, fear-aura)
[reskin] sort: "Gelatinous Cube — full of the skeletons it ate" — not something a row can do (Descriptive flavor about what the cube contains)
[reskin] credit check: 1 request(s) — 0 yes, 0 part, 1 no
[reskin] credit check reopened: "they fight for it" — "Bone Splinter" no longer answers it (the row stays); the call says the sheet does not do it: The skeletons are only a damage flavor; nothing in the block fights independently for the cube.
[reskin] repair: 1 clause(s) with no row — "they fight for it"; one targeted call with the sheet as context
[reskin] repair answer: attacks 0, saves 0, traits 1, reactions 0, answered [], unplaced []
[reskin] condition relation: "Willing Servitors" — the call reads its condition as requires, so no condition is recorded against it
[reskin] repaired sheet: 1 attack row(s), 0 save, 1 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] weapons answered: Bone = none; Drowned Swipe = none
[reskin] speed by concept: dropped Climb 20 ft. — the concept's movement set decides
[reskin] print canon type: the call answered type_source=user for ooze, but the GM's words do not name it — the Gelatinous Cube's own type stands
[reskin] print canon speed: 20 ft. -> 15 ft. — the Gelatinous Cube's walk; the concept's other modes stay
[reskin] rider folded: "Bone" keeps its budget — the chassis's rider half (6) folds into the base; the Gelatinous Cube pays no damage rider of its own
[reskin] print canon attack: "Bone" -> "Pseudopod" — the Gelatinous Cube's own row
[reskin] climb speed: Climb 15 ft. — a creature that climbs difficult surfaces has a Climb Speed in print (the Vampire, the Giant Spider)
[reskin] languages held: None stands — INT 1 on a Ooze speaks nothing, whatever the mind read said
[reskin] element immunity: Necrotic (merged into the header write)
[reskin] immunities stamped for type: Ooze -> Acid, Necrotic; Charmed, Deafened, Exhaustion, Frightened, Grappled, Prone, Restrained
[reskin] print canon defenses: immunities Acid, Necrotic; Charmed, Deafened, Exhaustion, Frightened, Grappled, Prone, Restrained -> Acid; Blinded, Charmed, Deafened, Exhaustion, Frightened, Prone — the Gelatinous Cube's own header lines
[reskin] print canon trait: Ooze Cube — "Gelatinous Cube — full of the skeletons it ate and they fight for it" is the Gelatinous Cube (print's own row)
[reskin] print canon trait: Transparent — "Gelatinous Cube — full of the skeletons it ate and they fight for it" is the Gelatinous Cube (print's own row)
[reskin] print canon row: Actions/Engulf — the Gelatinous Cube's own
[reskin] multiattack replacement clause: It can replace one attack with a use of Bone Splinter.
[reskin] free-row budget by card size: CR 5 sits in band 3-5, where print runs 2-5 rows (p20-p90, Multiattack excluded); this card already carries 9 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] asked but unanswered: "Gelatinous Cube — full of the skeletons it ate" asked for at_will and no row binds the clause
[reskin] ask vs row ok: "they fight for it" -> "Willing Servitors" — trigger at_will
[reskin] typed change asked: 0 kept, 0 refused
[reskin] lint: type-damage-affinity: Traits/Corrosive Form: Necrotic damage on Ooze — no official Ooze deals Necrotic; re-theme the damage to the creature's substance (or the type itself is wrong)
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] name check asked: 2 row(s) the model named: "Willing Servitors", "Bone Splinter"
[reskin] name check: "Willing Servitors" promises other — no mismatch the engine can confirm
[reskin] name check: "Bone Splinter" promises damage, says damage ("Splinter", Piercing) — no mismatch the engine can confirm
[reskin] audit: [Willing Servitors: The trait's premise is that the…be has Poisoned with Bone Splinter fight for it"), Willing Servitors: The condition lasts only until …be's commands until the Poisoned condition ends"), Bone Splinter: A creature that failed this save is…owing effect. Constitution Saving Throw: DC 16.")]
[reskin] audit defect: Traits/"Willing Servitors" [model-written] medium undelivered — The trait's premise is that the cube Poisoned a creature, but Bone Splinter is a pseudopod strike that introduces splinters of bone; nothing in the block delivers the fiction that skeletons the cube has eaten are among the creatures it poisons, so the servitors it commands are those it has engulfed rather than the eaten skeletons the GM asked for. — Anchor the trait to Bone Splinter's actual deliverable (bone splinters lodged in a poison-save-on-contact target), or state that the Poisoned creature is a creature the cube has engulfed, so the commanded creature is the one the block can actually produce. (about: "creatures that the cube has Poisoned with Bone Splinter fight for it")
[reskin] audit defect: Traits/"Willing Servitors" [model-written] high open_ended — The condition lasts only until the end of the target's next turn per Bone Splinter, so the commanded state ends before the servitor can meaningfully act on the cube's behalf; the trait grants no duration of its own for the obedience beyond that one-turn window. — State a duration for the service (for example, until the Poisoned condition from Bone Splinter ends, or include a longer clause) so the commanded state persists long enough to be used. (about: "obeying the cube's commands until the Poisoned condition ends")
[reskin] audit defect: Actions/"Bone Splinter" [model-written] low dead_reference — A creature that failed this save is only Poisoned until end of its next turn, but the trait Willing Servitors is the actual payload that makes Poisoned matter; the action's own text never tells the GM that the servitor clause exists or what the cube does with an engulfed but unpoisoned creature. — Reference the Willing Servitors trait by name in the failure effect so the GM knows the save result triggers obedience, not just the condition. (about: "that creature is subjected to the following effect. Constitution Saving Throw: DC 16.")
[reskin] [gap] raises a slain creature's bones as an ally inside it and heals from the kill — "Whenever a creature dies within the cube's reach, its bones wrench free and are drawn into the jelly — the cube regains vitality as the corpse is stripped, and the new skeleton rises within it, knuckling against the walls of the body each time the cube takes a hit for the rest of the fight." — Gelatinous Cube [seat: trait [trait/always/resource]] (closest offered: kill-denial) [effect: resource] [menu: adhesive phobia bloodied-fury blood-frenzy pack-tactics death-restoration berserk shielded-mind evasion relentless-pursuit bound relic-object undead-fortitude assassinate death-burst kill-denial noxious-aura truth-aura fear-aura] [same-cell unoffered: lay-on-hands second-wind volley-order kill-mend light-fingers] [same-seat rejected: false-appearance:body-verdict spider-climb:owned terrain-walk:body-verdict aberrant-ground:body-verdict faultless-tracker:body-verdict web-walker:body-verdict uncanny-sense:body-verdict earth-glide:movement tunneler:movement marking-light:body-verdict sealed-body:body-verdict guarded-stance:role mimicry:body-verdict blurred-form:body-verdict] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path twist
[reskin] done: "Gelatinous Cube" — donor ooze-4, CR 5
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open; 1 not a row
[reskin] not statted: nothing listed
[reskin] 2014 conversion: one lint-gated call — both printings saved
[harness] enrichment not run (0 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[judge] 1 request(s): 0 yes, 1 part, 0 no
[judge] "they fight for it" — part (Willing Servitors) — missing: the skeletons it ate; only creatures Poisoned by Bone Splinter obey [engine: answered (Willing Servitors)]
[harness] replay identical to 16-gelatinous-cube.json
```

---

## 17. Young Black Dragon — CR 9

**Input:** `name: Young Black Dragon | undead, breath is necrotic`
**Donor:** dragon-8 -> CR 9
**Signature:** dropped

### Block
```
Young Black Dragon

Large Undead, Chaotic Evil

AC 18
Initiative +2 (12)

HP 136 (16d10 + 48)

Speed 40 ft., Fly 80 ft., Swim 40 ft.

MOD
SAVE
STR
19
+4
+4
INT
12
+1
+1
MOD
SAVE
DEX
14
+2
+6
WIS
11
+0
+4
MOD
SAVE
CON
17
+3
+3
CHA
15
+2
+2

Skills Perception +4, Stealth +6

Immunities Acid

Senses blindsight 30 ft., darkvision 120 ft.; Passive Perception 14

Languages Common, Draconic

CR 9 (XP 5,000; PB +4)

Traits

Fear Aura. The dragon emanates an aura in a 20-foot Emanation while it doesn't have the Incapacitated condition. Wisdom Saving Throw: DC 14, any enemy that starts its turn in the aura. Failure: The target has the Frightened condition until the end of its next turn. Success: The target is immune to this creature's aura for 24 hours.

Amphibious. The dragon can breathe air and water.

Actions

Multiattack. The dragon makes three Rend attacks.

Rend. Melee Attack Roll: +8, reach 10 ft. 8 (1d8 + 4) Slashing damage plus 3 (1d6) Acid damage.

Necrotic Breath (Recharge 5-6). Dexterity Saving Throw: DC 15, each creature in a 30-foot-long, 5-foot-wide Line. Failure: 49 (14d6) Necrotic damage. Success: Half damage.

📁
Move to folder
👤
Create NPC
🔄
Regenerate
🗑️
Delete
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Gelatinous Cube: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 16 taken name(s) the recording carried
[path] twist — Young Black Dragon (is) — "Name field: Young Black Dragon" (code)
[route] dragon type=Undead mechanics=breath — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | dragon: ✓ ("Young Black Dragon — undead, breath is n") | dragon: key "dragon" (class body)
[concept] name: "Young Black Dragon" — the Name field, beside a description; the field is the fact, the call is not asked
[concept] hints: dragon→body ✓ ("Young Black Dragon") | breath→mechanics ✓ ("breath is necrotic")
[concept] resolve: archetype=dragon type=Undead typeFrom=the route call themes=grave/draconic mind=sapient style=— energy=Necrotic mix=both identity=✓ lore=✓
[concept] name: provided "Young Black Dragon"
[concept] mechanics: breath
[concept] signature elements: necrotic breath that rots flesh [body] | deceptive death-feigning ambush [behavior] | frightful presence reeking of the grave [aura]
[concept] identity: A young black dragon whose flesh has gone carrion-wet, it announces itself with a frightful presence that stinks of the grave before gliding over a battlefield on tattered wings. It strafes with a cone of black necrosis-breath that rots flesh where it splashes, then drops into melee to seize and drag prey into its lair, spraying the same decay at close range. Wounded, it does not flee — it plays dead or melts into the ash and filth it calls home, only to rise again for a second ambush.
[concept] lore: An acid-bog dragon that refused to finish dying, it haunts its drowned lair and hungers to see everything that once feared it rot down to bone.
[reskin] body type: dragon — the body outranks the role (recorded: dragon)
[reskin] the concept outranks the alias: the Young Black Dragon is a Dragon and the concept reads Undead — the words RESEMBLE it, they do not name it, so the alias match stands down. Print canon is decided separately and may still run on this sheet
[reskin] print canon array: STR 19, DEX 14, CON 17, INT 12, WIS 11, CHA 15 — the Young Black Dragon's, STR fitted to +8
[reskin] donor: dragon-8 -> CR 9
[reskin] seats: action <- "deceptive death-feigning ambush" | trait <- "necrotic breath that rots flesh"
[reskin] [path] decides: twist on the Young Black Dragon (the matcher would have said homebrew)
[reskin] print canon: "Young Black Dragon — undead, breath is necrotic" heads on the Young Black Dragon — print's rows ride along; the seat stays
[reskin] name_element answered: Necrotic Breath = literal
[reskin] class kit: none — the twist path takes no class kit
[reskin] inline by rule: "the dragon" — the call answered "the black dragon" (kind), which the name does not support
[reskin] inline on stamped rows: "the black dragon" -> "the dragon" on 0 rows — they were written before the name's form was settled
[reskin] inline form: "the black dragon" — the model's own reading of the name
[reskin] the sheet's declared ask: breath — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "Young Black Dragon — undead" -> has (descriptive), head | "breath is necrotic" -> has (mechanical) [asked: save_area] [askMechanic: breath]
[reskin] open asks handed to the idea call: "breath is necrotic" [breath] (1 descriptive head(s) withheld — the call is shown asks, not the creature)
[reskin] idea anchored: action — "The dragon exhales a clinging black rot that splashes over creatures i" answers the GM's "breath is necrotic"
[reskin] idea unanchored: trait — "The dragon's grave-stench precedes it: at the start of its turn, each " names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 35 of 35 answered; not true of this body: snare, seal, shield-bash, herd, drain, shell-withdraw, rally, coating, heated-body, absorption, bloodied-burst, resonant-body, adhesive, aberrant-ground, faultless-tracker, web-walker, energy-aura, uncanny-sense, marking-light, sealed-body, relic-object, warded-mending, mimicry, blurred-form, death-burst
[reskin] pick: "breath is necrotic" — none (none); not acted on: no template — missing: Necrotic Breath row already makes the breath necrotic
[reskin] menu: taste stands down — action answers the GM's "breath is necrotic", so role and style do not filter the menu (legality still does); 4 template(s) offered
[reskin] menu pruned: action — escalating-dread, terror-pulse, push-prone, thrown-burst-seed, pacify, slow-bolt, sensory-strike, disarm, curse-debt, reveal, delayed-brand, aggro-curse, self-invisibility, focus, feint-slip (the sheet cannot render them)
[reskin] signature idea (action): "The dragon exhales a clinging black rot that splashes over creatures in a cone and lingers on them. Each creature that fails its saving throw is coated in grave-filth until the end of its next turn; while coated, it has Vulnerability to Necrotic damage, and the dragon's next Necrotic Breath ignores any cover or concealment granted by the coated creature's position." [action/save/condition] [family: mark] — menu: gaze-single, zone, execute, lure (+ shelf: rampage, lay-on-hands, second-wind, patient-defense, answering-strike, riposte, affliction, contagion, stunning-strike, charge-push, hook-rider, pounce, life-drain, charge, isolation)
[reskin] composed candidates: none action — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: gaze-single (save/condition), lure (save/condition), execute (save/damage)
[reskin] classification handed to the fit call: mechanic=breath shape=save_area
[reskin] word match declined by the call: gaze-single, lure, zone, affliction — the key word does not mean the mechanic here
[reskin] closest refused: action — "execute" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: a cone area save that coats each failed creature to grant Vulnerabilit)
[reskin] clause already answered: "breath is necrotic" is carried by "Necrotic Breath" — the seat read the sheet and declined to write a second row for it
[reskin] seat stands down: action — "breath is necrotic" is already carried by a row on this sheet; no second row is written for it
[reskin] decline reason: action — the call answered none and names it "no_fit"
[reskin] signature miss: action — "The dragon exhales a clinging black rot that splashes over creatures in a cone and lingers on them. Each creature that fails its saving throw is coated in grave-filth until the end of its next turn; while coated, it has Vulnerability to Necrotic damage, and the dragon's next Necrotic Breath ignores any cover or concealment granted by the coated creature's position." [action/save/condition] — the model found no template that holds it (offered: gaze-single, lure, execute, zone, affliction)
[reskin] signature idea (trait): "The dragon's grave-stench precedes it: at the start of its turn, each creature within a short distance that can smell the reek must succeed on a Wisdom saving throw or be Frightened of the dragon until the start of its next turn. A creature that succeeds is immune to this effect for the next day, and the dragon cannot use this while it is playing dead or otherwise suppressing its presence." [trait/start_of_turn/condition] [family: zone] — menu: false-appearance, spider-climb, phobia, terrain-walk, noxious-aura, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura, gaze-aura, kill-denial (+ shelf: weapon-lodge)
[reskin] composed candidates on the menu: trait — composed:zone:condition:frightened (the zone family's options, built before the call looks)
[reskin] declared mechanic leads the menu: trait — breath: noxious-aura
[reskin] menu ordered by the idea's stamps: trait — idea fires start_of_turn/does condition; leading: noxious-aura (start_of_turn/condition), truth-aura (start_of_turn/condition), fear-aura (start_of_turn/condition)
[reskin] classification handed to the fit call: mechanic=breath
[reskin] word match declined by the call: noxious-aura, composed:zone:condition:frightened, gaze-aura, truth-aura — the key word does not mean the mechanic here
[reskin] free signature row: "Grave Stench" — the trait seat cannot quote the GM, but the call names the element it expresses: "frightful presence reeking of the grave". Earns no clause credit; the twist/class path allows 1 and this is number 1
[reskin] seat takes its clause: "Grave Stench" is HANDED "undead" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature template (trait): fear-aura -> Traits/"Grave Stench" ("at the start of its turn, each creature within a short distance that can smell t [verb: frightens:idea, frightening:idea, presence:idea]")
[reskin] one mechanic, one name: Traits/"Grave Stench" -> "Fear Aura" — this row is fear-aura and does what every fear-aura row does; a bespoke name would promise more than the text delivers
[reskin] credit check: 1 request(s) — 1 yes, 0 part, 0 no
[reskin] weapons answered: Claw = none; Necrotic Breath = none; Grave Stench = none
[reskin] chassis nova: "Necrotic Breath (Recharge 5-6)" — the dragon-8's own nova row (its "Breath Weapon", renamed by the model); geometry, cap and rider lines below are its edits
[reskin] languages by mind: "None" -> "Common plus the languages it knew in life" (sapient)
[reskin] print canon alignment: Neutral Evil -> Chaotic Evil — the Young Black Dragon's (the Kobold printed Chaotic Neutral — the critic's second species read)
[reskin] print canon type: Undead stays — the words say undead ("a dire wolf but undead", 2026-10-01)
[reskin] print canon languages: "Common plus the languages it knew in life" -> "Common, Draconic" — the Young Black Dragon's
[reskin] print canon attack: "Claw" -> "Rend" — the Young Black Dragon's own row
[reskin] element immunity: Necrotic (merged into the header write)
[reskin] dragon mental save DC derived: "Fear Aura" -> 14 (the Frightful Presence class keys to Charisma)
[reskin] immunities stamped for type: Undead -> Necrotic, Poison; Exhaustion, Poisoned
[reskin] print canon defenses: immunities Necrotic, Poison; Exhaustion, Poisoned -> Acid — the Young Black Dragon's own header lines
[reskin] print canon trait: Amphibious — "Young Black Dragon — undead, breath is necrotic" is the Young Black Dragon (print's own row)
[reskin] print canon: chassis row leaves — Actions/"Necrotic Breath (Recharge 5-6)" is the chassis's own nova (the model renamed it), not the Young Black Dragon's
[reskin] print canon row: Actions/Acid Breath (Recharge 5-6) — the Young Black Dragon's own
[reskin] vulnerability rejected — "Radiant" has no warrant in the concept's own text (print's default is none)
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Fear Aura" [trait/start_of_turn/condition]
[reskin] typed change asked: 1 kept, 0 refused
[reskin] typed change: Actions/"Acid Breath (Recharge 5-6)" is now "Necrotic Breath (Recharge 5-6)" dealing Necrotic — the GM typed "breath is necrotic"; print's numbers stand (answers "breath is necrotic")
[reskin] lint: 0 findings
[reskin] audit sees the ask: 2 row(s) shown with the clause they were written for
[reskin] element expressed: Fear Aura carries "frightful presence reeking of the grave" — "The target has the Frightened condition until the end of its next turn."
[reskin] audit: [Fear Aura: The aura grants a full 24-hour immunity…is immune to this creature's aura for 24 hours.")]
[reskin] audit defect: Traits/"Fear Aura" [model-written] medium weak — The aura grants a full 24-hour immunity on a success, so any enemy that passes once is immune for the rest of the fight and the trait does nothing further to them, leaving no reason to keep it on the sheet as a recurring threat. — Change the success rider to a short fixed neutralization window (e.g. immune until the start of its next turn) so the aura still matters round to round. (about: "Success: The target is immune to this creature's aura for 24 hours.")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] [gap] a cone area save that coats each failed creature to grant Vulnerability to Necrotic damage — "The dragon exhales a clinging black rot that splashes over creatures in a cone and lingers on them. Each creature that fails its saving throw is coated in grave-filth until the end of its next turn; while coated, it has Vulnerability to Necrotic damage, and the dragon's next Necrotic Breath ignores any cover or concealment granted by the coated creature's position." — Young Black Dragon [seat: action [action/save/condition]] (closest offered: execute) [effect: condition] [menu: gaze-single lure execute zone affliction] [same-cell unoffered: swallow snare seal shield-bash random-ray pacify escalating-dread terror-pulse snare-bolt sensory-strike push-prone reveal exploiter] [same-seat rejected: swallow:hold-shape trample:nova-taken leap:nova-taken thrown-burst:nova-taken snare:body-verdict reel:hold-shape condition-payoff:needs-imposed seal:body-verdict shield-bash:body-verdict hook-drag:hold-shape active-toll:body-verdict pull-through:role random-ray:body-verdict ground-burst:nova-taken spew:body-verdict burrow-ambush:movement obstacle-pull:role pacify:role snare-bolt:role slow-bolt:role sensory-strike:role disarm:role herd:body-verdict drain:body-verdict curse-debt:role reveal:role wind-up:nova-taken exploiter:needs-imposed blighted-ground:role] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path twist
[reskin] done: "Young Black Dragon" — donor dragon-8, CR 9
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] not statted: nothing listed
[harness] enrichment not run (0 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[judge] 1 request(s): 1 yes, 0 part, 0 no
[judge] "breath is necrotic" — yes (Necrotic Breath) [engine: answered (Necrotic Breath)]
[harness] replay identical to 17-young-black-dragon.json
```

---

## 18. Rook Hasket — CR 1

**Input:** `a bandit captain but for level 1 players, should not kill them`
**Donor:** defender-1 -> CR 1
**Signature:** library

### Block
```
Rook Hasket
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

Weathered Shield Angle.When Rook takes the Dodge action or a creature he can see targets him with a melee attack, Rook angles his weathered shield to turn the blow, imposing disadvantage on that attack roll before it resolves.
Shouted Order (2/Day) (Bonus Action).Each ally within 30 feet of Rook gains 5 (1d10) Temporary hit points.
Riposte (Reaction).When a creature within 5 feet of Rook misses it with a melee attack roll, Rook makes one Longsword attack against that creature.

Actions
Longsword: Melee Weapon Attack: +4 to hit, reach 5 ft., one target. Hit: 9 (2d6 + 2) slashing damage.
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Young Black Dragon: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 17 taken name(s) the recording carried
[path] class_npc — class fighter — "bandit captain" (call)
[route] defender-leader type=Humanoid mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | defender-leader: ✓ ("a bandit captain") | defender-leader: key "captain" (class noun)
[concept] name: provided_name rejected — "<the proper name the input gave, copied …" is the description, not a name
[concept] resolve: archetype=defender type=Humanoid typeFrom=the route call themes=armed/voice mind=sapient style=leader energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: a captain who directs his bandits into coordinated attacks [behavior] | a weathered shield and rusted blade he parries with [object] | a fighting retreat when the fight turns against him [behavior]
[concept] identity: A scarred bandit captain who opens by sizing up the weakest hero and shouting his crew into a coordinated rush, then wades in beside them with a rusted blade and a shield he knows how to use. Each round he barks a command to reposition a bandit or press an advantage, and parries the biggest swing aimed at him while his followers soak the front line. Under real pressure he is a pragmatic survivor, not a fanatic: he fights hard until bloodied, then calls a fighting retreat rather than risk hanging for murder.
[concept] lore: Once a hired guard on a failure of a caravan, he turned to the road when his wages ran dry and now runs a ragged band of desperate men who rob wagons to eat and drink the proceeds in roadside camps.
[reskin] [path] class body: the fighter stands on the Guard — the class's own print block, nearest CR 1
[reskin] print canon route: the Guard's body outranks the leader seat — no verb in the words names it; the plain defender line
[reskin] print canon array: STR 14, DEX 12, CON 12, INT 10, WIS 11, CHA 10 — the Guard's, STR fitted to +4
[reskin] donor: defender-1 -> CR 1
[reskin] row gated out: Guard Aura (aura) — the concept did not claim this mechanic
[reskin] seats: action <- "a captain who directs his bandits into coordinated attacks" | trait <- "a weathered shield and rusted blade he parries with"
[reskin] [path] decides: class_npc on the Guard · class fighter (the matcher would have said twist Bandit Captain)
[reskin] print canon: "a bandit captain but for level 1 players, should not kill them" heads on the Guard — print's rows ride along; the seat stays
[reskin] claim gate: CR 1 but a Humanoid body — the trait seat stays open (print: a material body carries a trait at every tier)
[reskin] class kit: fighter — "bandit captain": Riposte (riposte)
[reskin] inline declared: "Rook" — the call's own answer (person), built from the name
[reskin] inline form: "Rook" — the model's own reading of the name
[reskin] the sheet's declared ask: none — the route call named no mechanic
[reskin] lacks asked: nothing taken away
[reskin] the clause is its own quote: trigger "at_will" stands on "a bandit captain" — the call offered no separate quote and needs none (1b)
[reskin] lacks not claimed: "should not kill them" reads like a lack to the words, and the call's list did not name it
[reskin] clauses: "a bandit captain" -> has (mechanical), head [asked: at_will/buff_ally] [askMechanic: command] | "for level 1 players" -> has (descriptive) | "should not kill them" -> has (descriptive)
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (2 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "Rook barks a command at one ally he can see and that ally can hear, le" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "Rook has spent years learning exactly where a shield needs to be: when" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 26 of 26 answered; not true of this body: seal, active-toll, shell-withdraw, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, uncanny-sense, marking-light, sealed-body, warded-mending, mimicry, gaze-aura, hook-rider, life-drain
[reskin] signature idea (action): "Rook barks a command at one ally he can see and that ally can hear, letting it immediately move up to its speed or make one attack against a creature Rook designates; if the ally attacks, Rook's shouted order gives it Advantage on that roll as the band closes in together." [bonus_action/always/movement] [family: mark] — menu: patient-defense, lay-on-hands, second-wind, aggro-curse, self-invisibility, rally, focus, feint-slip (+ shelf: shield-bash, terror-pulse, slow-bolt, disarm, push-prone, herd, curse-debt, reveal, wind-up, charge-push)
[reskin] lead by this seat's own clause: action — "command" from the clause this seat serves, not the sheet's "none"
[reskin] composed candidates: none action — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — command: rally, herd
[reskin] menu ordered by the idea's stamps: action — idea fires always/does movement; leading: rally (always/movement), herd (save/damage), self-invisibility (always/movement)
[reskin] word match declined by the call: focus, feint-slip, patient-defense, self-invisibility — the key word does not mean the mechanic here
[reskin] closest refused: action — "rally" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: lets a commanded ally move or attack with Advantage)
[reskin] seat answered, but: the call said "Rook barks a command at one ally he can see and that ally can hear, letting it immediately move up to its speed or make " is carried by "Sizing Shout", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: action — the call was asked to write a bonus action for "Rook barks a command at one ally he can see and that ally can hear, le" and wrote no row of that kind
[reskin] seat asked again: action — the first answer was refused (you wrote no row of the kind asked for (a bonus action)); asking once more with the reason
[reskin] seat authored nothing: action — the call was asked to write a bonus action for "Rook barks a command at one ally he can see and that ally can hear, le" and wrote no row of that kind (it belongs in the description)
[reskin] seat refused twice: action — first: you wrote no row of the kind asked for (a bonus action); second: it belongs in the description; the seat stays empty
[reskin] closest refused — subject flipped: action — the call named "rally" nearest and judged its subject FLIPPED against the clause (lets a commanded ally move or attack with Advantage); a row that turns the clause around is worse than no row, so the seat stays empty (the critic's §3, homebrew40 2026-11-05)
[reskin] the declared ask's own template lands: action — the sheet's declared ask is "command", the seat that carries it ended with no row, and "rally" answers that mechanic and was not declined as a word mismatch (owner's R4)
[reskin] seat takes its clause: "Shouted Order (2/Day)" is HANDED "for level 1 players" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature template: rally -> Bonus Actions/"Shouted Order (2/Day)" ("Rook barks a command at one ally he can see and that ally can hear, letting it immediately move up to its speed or make one attack against a creature Rook desig [verb: command:idea, orders:idea]")
[reskin] signature idea (trait): "Rook has spent years learning exactly where a shield needs to be: when he takes the Dodge action or a creature he can see targets him with a melee attack, he can angle his weathered shield to turn the blow, imposing Disadvantage on that attack roll before it resolves." [trait/on_being_hit/defense] [family: payoff] — menu: weapon-lodge (+ shelf: phobia, bloodied-fury, blood-frenzy, pack-tactics, shielded-mind, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura, kill-denial)
[reskin] verb gate stands down: trait — no template shares a verb, but "for level 1 players" is a clause the sheet has not answered; the GM's own words are the warrant
[reskin] composed candidates: none trait — the payoff family composes a rider and this is the trait seat
[reskin] menu ordered by the idea's stamps: trait — idea fires on_being_hit/does defense; leading: weapon-lodge (on_being_hit/resource)
[reskin] word match declined by the call: weapon-lodge — the key word does not mean the mechanic here
[reskin] closest refused: trait — "weapon-lodge" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: imposes Disadvantage on an incoming melee attack roll before it resolv)
[reskin] seat answered, but: the call said "Rook has spent years learning exactly where a shield needs to be: when he takes the Dodge action or a creature he can se" is carried by "Weathered Shield Angle", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("imposes Disadvantage on an incoming melee attack roll before it resolv") and wrote a trait instead: "Weathered Shield Angle" -> Traits. When Rook takes the Dodge action or a creature he can see targets him with a melee attack, Rook angles his weathered shi
[reskin] authored row numbers: "Weathered Shield Angle" — the call declared 0 number(s) promised
[reskin] free signature row: "Weathered Shield Angle" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] seat takes its clause: "Weathered Shield Angle" is HANDED "for level 1 players" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Weathered Shield Angle" ("Rook has spent years learning exactly where a shield needs to be: when he takes the Dodge action or a creature he can see targets him with a melee attack, he ca [authored: the catalog held no shape for it]")
[reskin] sort: "should not kill them" — not something a row can do (advice about encounter lethality; belongs in DM notes, not a statblock ability)
[reskin] weapons answered: Rusted Blade = scimitar
[reskin] weapon declared: "Rusted Blade" is a scimitar — the call's own answer (the name alone read longsword)
[reskin] print canon size: Medium stays — the Guard is Small at print's CR 0.125, and this sheet stands at CR 1
[reskin] print canon type: the call answered type_source=user for humanoid, but the GM's words do not name it — the Guard's own type stands
[reskin] print canon attack: "Spear" keeps print's hybrid frame — reach 5 ft. or range 20/60 ft. (the Guard's weapon is thrown)
[reskin] print canon attack: "Rusted Blade" -> "Spear" — the Guard's own row
[reskin] class weapon: Actions/"Spear" -> "Longsword" — a fighter fights with a longsword, not the Guard's
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Weathered Shield Angle" [no template]
[reskin] asked but unanswered: "a bandit captain" asked for at_will and no row binds the clause
[reskin] lint: 0 findings
[reskin] audit sees the ask: 2 row(s) shown with the clause they were written for
[reskin] name check asked: 2 row(s) the model named: "Weathered Shield Angle", "Shouted Order"
[reskin] name check: "Weathered Shield Angle" promises protection — no mismatch the engine can confirm
[reskin] name check: "Shouted Order" promises other — no mismatch the engine can confirm
[reskin] element expressed: Weathered Shield Angle carries "a weathered shield and rusted blade he parries with" — "angles his weathered shield to turn the blow"
audit finding below confidence gate: Longsword The block's only damage action is a single attack dealing 2d6+2, so Rook has no Multiattack or second attack and cannot threaten a level 1 party for a full turn.
audit finding below confidence gate: Shouted Order A shouted command that only grants Temporary Hit Points gives the allies no order to follow, so the name and the text describe two different abilities.
[reskin] audit: [Weathered Shield Angle: The Dodge clause grants no…ture he can see targets him with a melee attack"), Weathered Shield Angle: A passive shield-angle tra…dvantage on that attack roll before it resolves"), Shouted Order (2/Day): Shouted Order references al…eet of Rook gains 5 (1d10) Temporary Hit Points")]
[reskin] audit defect: Traits/"Weathered Shield Angle" [model-written] medium other — The Dodge clause grants no specified benefit and never coexists with the attack clause, leaving the GM unsure what taking the Dodge action actually adds. — Drop the Dodge clause and make the trait a single triggered response to being targeted by a melee attack. (about: "When Rook takes the Dodge action or a creature he can see targets him with a melee attack")
[reskin] audit defect: Traits/"Weathered Shield Angle" [model-written] medium other — A passive shield-angle trait that imposes Disadvantage on every melee attack roll against Rook leaves him with no reachable or save-based counterplay and makes the shield a constant, unbounded wall rather than an angled turn. — Gate the deflection to a use limit or a trigger the attacker can avoid, so the shield turns a blow rather than blanking all melee. (about: "imposing Disadvantage on that attack roll before it resolves")
[reskin] audit defect: Bonus Actions/"Shouted Order" [catalog] medium dead_reference — Shouted Order references allies, but the block contains no ally, minion, or summon entry, so the GM has no allies to apply the Temporary Hit Points to when Rook appears alone. — Either add a companion entry to the block or rework the bonus action to affect Rook or nearby creatures generically. (about: "Each ally within 30 feet of Rook gains 5 (1d10) Temporary Hit Points")
[reskin] seed share: 0 of 2 signature row(s) came from a seed — the sameness metric
[reskin] clause id by substring: "Riposte" carries "bandit captain" which is not a whole clause — the seat surgery cut it; resolved to cl_zjtww3
[reskin] [gap] lets a commanded ally move or attack with Advantage — "Rook barks a command at one ally he can see and that ally can hear, letting it immediately move up to its speed or make one attack against a creature Rook designates; if the ally attacks, Rook's shouted order gives it Advantage on that roll as the band closes in together." — Rook Hasket [seat: action [bonus_action/always/movement]] (closest offered: rally) [effect: movement] [menu: rally herd self-invisibility focus feint-slip patient-defense lay-on-hands second-wind aggro-curse] [same-cell unoffered: blink spider-climb terrain-walk aberrant-ground web-walker earth-glide tunneler relentless-pursuit bound phase-slip] [same-seat rejected: blink:role shell-withdraw:body-verdict volley-order:requires-style coating:role phase-slip:role] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 2 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path class_npc
[reskin] done: "Rook Hasket" — donor defender-1, CR 1
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] not statted: nothing listed
[reskin] 2014 conversion: one lint-gated call — both printings saved
[harness] enrichment not run (0 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[harness] replay identical to 18-rook-hasket.json
```

---

## 19. Warden Halvek — CR 7

**Input:** `name: Warden Halvek | Runs the prison under the lighthouse. Used to be a paladin, broke his oath when he let a prisoner drown. Now he's bound to the place and can't leave. Fights with a ring of keys and a lantern that shows the truth. If the lantern goes out he gets weaker. The players need to get past him, not necessarily kill him.`
**Donor:** defender-5 -> CR 7
**Signature:** dropped

### Block
```
Warden Halvek

Medium Humanoid, Neutral

AC 19
Initiative +2 (12)

HP 105 (14d8 + 42)

Speed 30 ft.

MOD
SAVE
STR
18
+4
+7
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

Skills Athletics +7, Perception +4

Senses Passive Perception 14

Languages Common

CR 7 (XP 2,900; PB +3)

Traits

Guttering Lantern. While Halvek's lantern is extinguished, Halvek has Disadvantage on attack rolls and its Aura of Authority and Aura of Truth are suppressed until the lantern is lit again.

Key-Ring Flail. A creature Halvek damages sheds Dim Light in a 5-foot radius until the start of its next turn and can't benefit from the Invisible condition while it does.

Aura of Authority. While in a 10-foot Emanation originating from Halvek, Halvek and its allies have Advantage on attack rolls and saving throws, provided Halvek doesn't have the Incapacitated condition.

Aura of Truth. Charisma Saving Throw: DC 15, any creature that starts its turn in a 15-foot Emanation originating from Halvek. Failure: Until the start of its next turn, the target can't speak a deliberate lie.

Actions

Multiattack. Halvek makes two Key-Ring attacks. It can replace one attack with a use of Shield Bash.

Key-Ring. Melee Attack Roll: +7, reach 5 ft. 22 (4d8 + 4) Bludgeoning damage.

Shield Bash. Strength Saving Throw: DC 15, one creature within 5 feet that Halvek can see. Failure: 22 (5d8) Bludgeoning damage. If the target is a Medium or smaller creature, it has the Prone condition. Success: Half damage only.

Reactions

Parry. Trigger: Halvek is hit by a melee attack roll while holding a weapon. Response: Halvek adds 3 to its AC against that attack, possibly causing it to miss.

📁
Move to folder
👤
Create NPC
🔄
Regenerate
🗑️
Delete
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Rook Hasket: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 18 taken name(s) the recording carried
[path] class_npc — class paladin — "paladin" (call)
[route] defender type=Humanoid mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | defender: ✓ ("Runs the prison under the lighthouse") | defender: key "paladin" (class verb)
[concept] name: "Warden Halvek" — the Name field, beside a description; the field is the fact, the call is not asked
[concept] hints: warden→style ✓ ("bound to the place and can't leave") | warpriest→style ✓ ("used to be a paladin, fights with keys a")
[concept] resolve: archetype=defender type=Humanoid typeFrom=the route call themes=armed/grave mind=sapient style=— energy=Radiant mix=both identity=✓ lore=✓
[concept] name: provided "Warden Halvek"
[concept] mechanics: none claimed
[concept] signature elements: the truth-showing lantern that weakens when doused [object] | rings of iron keys used as a flail and a ledger of names [object] | bound to the prison, cannot leave it [behavior]
[concept] identity: Halvek fights as a man who has made a fortress of his own guilt: he plants himself in the cell corridor with his lantern raised, ringing his keys to make the truth too loud to ignore, and punishes anyone who tries to slip past him rather than answer him. Every round he stays put, forcing intruders into his narrow field of light where his key-ring lays bare what they are hiding — but if the lantern is doused or smothered he grows slow, uncertain, and desperate, the oath-broken paladin reduced to a man swinging iron in the dark. He does not flee and does not chase — he holds the line until the light or his body fails, and he would rather die at his post than let a single soul walk out past him unanswered.
[concept] lore: Once a paladin of the harbor watch, Halvek let a drowned prisoner sink in the lighthouse cistern rather than break protocol, and the sea took his oath and bound him to the cell-block below the lamp; he now wants only to keep his ledger of names — everyone who passes him has to be counted and confessed first.
[reskin] energy withheld: Radiant on a Humanoid with no Radiant in the concept's own words (fixed phrases read first)
[reskin] [path] class body: the paladin stands on the Gladiator — the class's own print block, nearest CR 7
[reskin] print canon array: STR 18, DEX 15, CON 16, INT 10, WIS 12, CHA 15 — the Gladiator's, STR fitted to +7
[reskin] donor: defender-5 -> CR 7
[reskin] row gated out: Guard Aura (aura) — the concept did not claim this mechanic
[reskin] seats: action <- "bound to the prison, cannot leave it" | trait <- "the truth-showing lantern that weakens when doused"
[reskin] [path] decides: class_npc on the Gladiator · class paladin (the matcher would have said homebrew)
[reskin] print canon: "Warden Halvek — Runs the prison under the lighthouse. Used to be a paladin, broke his oath when he let a prisoner drown. Now he's bound to the place and can't leave. Fights with a ring of keys and a lantern that shows the truth. If the lantern goes out he gets weaker. The players need to get past him, not necessarily kill him." heads on the Gladiator — print's rows ride along; the seat stays
[reskin] class kit: paladin — "paladin": Aura of Authority (Hobgoblin Captain/Aura of Authority)
[reskin] proper noun: "Warden Halvek" — the Name field is a person, not a kind (no print match, no article in the words)
[reskin] inline declared: "Halvek" — the call's own answer (person), built from the name
[reskin] inline form: "Halvek" — the model's own reading of the name
[reskin] the sheet's declared ask: none — the route call named no mechanic
[reskin] lacks asked: nothing taken away
[reskin] lacks not claimed: "Now he's bound to the place and can't leave" reads like a lack to the words, and the call's list did not name it
[reskin] the clause is its own quote: trigger "at_will" stands on "Fights with a ring of keys" — the call offered no separate quote and needs none (1b)
[reskin] the clause is its own quote: trigger "at_will" stands on "a lantern that shows the truth" — the call offered no separate quote and needs none (1b)
[reskin] the clause is its own quote: trigger "at_will" stands on "If the lantern goes out he gets weaker" — the call offered no separate quote and needs none (1b)
[reskin] the clause is its own quote: trigger "at_will" stands on "The players need to get past him" — the call offered no separate quote and needs none (1b)
[reskin] lacks not claimed: "not necessarily kill him" reads like a lack to the words, and the call's list did not name it
[reskin] the clause is its own quote: trigger "at_will" stands on "not necessarily kill him" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "Warden Halvek — Runs the prison under the lighthouse" -> has (descriptive), head | "Used to be a paladin" -> has (descriptive) | "broke his oath when he let a prisoner drown" -> has (descriptive) | "Now he's bound to the place and can't leave" -> has (descriptive) | "Fights with a ring of keys" -> has (mechanical) [asked: at_will/attack] | "a lantern that shows the truth" -> has (mechanical) [asked: at_will/save_single] [askMechanic: dazzle] | "If the lantern goes out he gets weaker" -> has (mechanical) [asked: at_will/save_single] [askMechanic: dazzle] | "The players need to get past him" -> has (mechanical) [asked: at_will/condition] [askMechanic: zone] | "not necessarily kill him" -> has (mechanical) [asked: at_will/condition] [askMechanic: zone]
[reskin] open asks handed to the idea call: "Fights with a ring of keys" · "a lantern that shows the truth" [dazzle] · "If the lantern goes out he gets weaker" [dazzle] · "The players need to get past him" [zone] · "not necessarily kill him" [zone] (3 descriptive head(s) withheld — the call is shown asks, not the creature)
[reskin] idea anchored: action — "Halvek slams his key-ring against the floor and lets the ring of iron " answers the GM's "Fights with a ring of keys"
[reskin] idea unanchored: trait — "The lantern is the truth made lamplight. While the lantern is lit, Hal" names none of the 5 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 27 of 27 answered; not true of this body: seal, shield-bash, random-ray, herd, shell-withdraw, rally, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, uncanny-sense, sealed-body, mimicry, gaze-aura, kill-denial, hook-rider, life-drain
[reskin] pick: "Fights with a ring of keys" — none (none); not acted on: no template — missing: already answered by the Key-Ring action row on the sheet
[reskin] pick: "a lantern that shows the truth" — truth-aura (partial); not acted on: called partial, not exact — missing: the truth effect is an aura from him, not the lantern's light
[reskin] pick: "If the lantern goes out he gets weaker" — relic-object (partial); not acted on: called partial, not exact — missing: lantern is not stated weak-point furniture; template also heals him rather than weakening him when i
[reskin] pick: "The players need to get past him" — bound (partial); not acted on: called partial, not exact — missing: bound to the prison restricts his movement but gives players no route past him
[reskin] pick: "not necessarily kill him" — none (none); not acted on: no template — missing: persuasion/bypass encounter objective, not a combat ability
[reskin] menu: taste stands down — action answers the GM's "Fights with a ring of keys", so role and style do not filter the menu (legality still does); 18 template(s) offered
[reskin] menu pruned: action — snap-shot (the sheet cannot render them)
[reskin] signature idea (action): "Halvek slams his key-ring against the floor and lets the ring of iron keys speak the ledger aloud: each creature within a 15-foot Emanation must make a Charisma saving throw. On a failed save the creature is Frightened until the end of Halvek's next turn and cannot willingly move away from him, its secrets ringing too loud to run from." [action/save/condition] [family: sentinel] — menu: throw-retrieve, active-toll, ground-burst, terror-pulse, slow-bolt, disarm, push-prone, curse-debt, reveal, wind-up, thrown-burst, zone, execute, lure, pacify, escalating-dread, sensory-strike, thrown-burst-seed (+ shelf: delayed-brand, patient-defense, lay-on-hands, second-wind, aggro-curse, self-invisibility, rampage, focus, feint-slip, riposte, answering-strike, stunning-strike, charge-push, pounce, isolation, bolt-restrain, bolt-drag, bolt-mark, charge)
[reskin] composed candidates: none action — the sentinel family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: terror-pulse (save/condition), push-prone (save/condition), reveal (save/condition)
[reskin] keys would have bound: action — execute, active-toll, curse-debt, reveal, lure, sensory-strike, aggro-curse (kill, ring, oath, lantern)
[reskin] classification handed to the fit call: shape=attack when=at_will
[reskin] word match declined by the call: disarm, throw-retrieve — the key word does not mean the mechanic here
[reskin] closest refused: action — "disarm" was named nearest, but the call declined it for already_answered ("already_answered") — the sheet already answers this; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: the mechanics of a thrown key-ring weapon that returns to the hand, no)
[reskin] closest refused — subject flipped: action — the call named "disarm" nearest and judged its subject FLIPPED against the clause (the mechanics of a thrown key-ring weapon that returns to the hand, no); a row that turns the clause around is worse than no row, so the seat stays empty (the critic's §3, homebrew40 2026-11-05)
[reskin] decline reason: action — the call answered none and names it "already_answered" — the GM's words key execute, active-toll, curse-debt, reveal, lure, sensory-strike, aggro-curse, which the pool did not offer for this idea's declared trigger (since 2026-10-27 the keys rank and gate but no longer inject)
[reskin] key match declined: action — "execute" is keyed by the GM's kill and was on the call's menu, which the call read as no fit; since 2026-10-26 the words no longer seat it first — the idea's stamps order the menu — so this records a decline, not an overruled nomination
[reskin] signature miss: action — "Halvek slams his key-ring against the floor and lets the ring of iron keys speak the ledger aloud: each creature within a 15-foot Emanation must make a Charisma saving throw. On a failed save the creature is Frightened until the end of Halvek's next turn and cannot willingly move away from him, its secrets ringing too loud to run from." [action/save/condition] — the model found no template that holds it (offered: terror-pulse, push-prone, reveal, lure, pacify, escalating-dread, sensory-strike, active-toll, ground-burst, slow-bolt, disarm, curse-debt, wind-up, thrown-burst, execute, thrown-burst-seed, zone, throw-retrieve)
[reskin] signature seat empty — no template held the idea and the seat wrote no row; nothing stands in (owner, 2026-11-23)
[reskin] trait gated by AC: "guarded-stance" is off the menu — AC 19 already beats print's 15 at CR 7, and print ships no persistent Disadvantage-to-be-hit trait (0 of 329)
[reskin] menu pruned: trait — guarded-stance (the sheet cannot render them)
[reskin] signature idea (trait): "The lantern is the truth made lamplight. While the lantern is lit, Halvek and his allies within his Aura of Authority can see through illusions and shapechangers as they truly are, and a creature that hides or disguises itself inside the aura must succeed on a Charisma saving throw or be revealed — but if the lantern is doused or smothered, Halvek loses this sight and takes on the Blinded conditio" [trait/always/condition] [family: mark] — menu: phobia, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, marking-light, relic-object, warded-mending, guarded-stance, undead-fortitude, truth-aura, fear-aura
[reskin] lead by this seat's own clause: trait — "dazzle" from the clause this seat serves, not the sheet's "none"
[reskin] composed candidates: none trait — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: trait — dazzle: marking-light
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does condition; leading: marking-light (always/condition), phobia (always/condition), berserk (always/condition)
[reskin] keys would have bound: trait — bound (bound to, can't leave)
[reskin] classification handed to the fit call: shape=attack when=at_will
[reskin] word match declined by the call: relic-object, phobia, bound, truth-aura, berserk, bloodied-fury, guarded-stance, pack-tactics — the key word does not mean the mechanic here
[reskin] closest refused: trait — "relic-object" was named nearest, but the call declined it for already_answered ("already_answered") — the sheet already answers this; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: adds a weapon form the creature attacks with, a melee strike dealing d)
[reskin] the declared ask's own template lands: trait — the sheet's declared ask is "dazzle", the seat that carries it ended with no row, and "marking-light" answers that mechanic and was not declined as a word mismatch (owner's R4)
[reskin] signature template (trait): marking-light -> Traits/"Key-Ring Flail" ("The clause describes Halvek fighting with a ring of keys as a melee weapon — the [verb: lantern:concept]")
[reskin] sort: "Used to be a paladin" — not something a row can do (backstory, no table effect)
[reskin] sort: "broke his oath when he let a prisoner drown" — not something a row can do (backstory, story detail)
[reskin] sort: "Now he's bound to the place and can't leave" — not something a row can do (story trait, no mechanics given)
[reskin] sort: "Fights with a ring of keys" — already on the sheet as "Key-Ring" (key-ring weapon attack)
[reskin] sort: "a lantern that shows the truth" — needs a row (truth-revealing lantern effect missing)
[reskin] sort: "If the lantern goes out he gets weaker" — needs a row (weakness when lantern out missing)
[reskin] sort: "The players need to get past him" — not something a row can do (adventure advice to GM)
[reskin] sort: "not necessarily kill him" — not something a row can do (adventure advice to GM)
[reskin] credit check: 3 request(s) — 1 yes, 0 part, 2 no
[reskin] pick at the catch-up point: "a lantern that shows the truth" -> truth-aura (partial) — placed as "Aura of Truth" (Traits)
[reskin] pick at the catch-up point: "If the lantern goes out he gets weaker" -> relic-object (partial) — not placed: the sheet already carries 3 traits, print's ceiling for this body; the request goes to the catch-up call
[reskin] repair: 1 clause(s) with no row — "If the lantern goes out he gets weaker"; one targeted call with the sheet as context
[reskin] repair answer: attacks 0, saves 0, traits 1, reactions 0, answered [], unplaced []
[reskin] condition relation: "Guttering Lantern" — the call reads its condition as none, so no condition is recorded against it
[reskin] repaired sheet: 2 attack row(s), 0 save, 1 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] weapons answered: Key-Ring = none; Lantern-Bash = none
[reskin] print canon type: the call answered type_source=user for humanoid, but the GM's words do not name it — the Gladiator's own type stands
[reskin] print canon alignment: Lawful Neutral -> Neutral — the Gladiator's (the Kobold printed Chaotic Neutral — the critic's second species read)
[reskin] print canon yields: "Key-Ring" keeps its name — it answers the GM's "Fights with a ring of keys"; the Gladiator's Spear does not replace the GM's weapon
[reskin] print canon rows: Lantern-Bash leave — the Gladiator has one melee row (Key-Ring), and Multiattack reads print's
[reskin] print canon row priced: Shield Bash — dice 9 → 22
[reskin] print canon row: Actions/Shield Bash — the Gladiator's own
[reskin] print canon row: Reactions/Parry — the Gladiator's own
[reskin] vulnerability rejected — "Radiant" has no warrant in the concept's own text (print's default is none)
[reskin] multiattack replacement clause: It can replace one attack with a use of Shield Bash.
[reskin] free-row budget by card size: CR 7 sits in band 6-9, where print runs 3-5 rows (p20-p90, Multiattack excluded); this card already carries 7 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] row binds its clause: "Key-Ring Flail" answers "a lantern that shows the truth" — the keys it matched came from that clause, so the coverage credit has a receipt
[reskin] asked but unanswered: "Fights with a ring of keys" asked for at_will and no row binds the clause
[reskin] ask vs row ok: "a lantern that shows the truth" -> "Key-Ring Flail" — trigger at_will
[reskin] ask vs row ok: "If the lantern goes out he gets weaker" -> "Guttering Lantern" — trigger at_will
[reskin] asked but unanswered: "The players need to get past him" asked for at_will and no row binds the clause
[reskin] asked but unanswered: "not necessarily kill him" asked for at_will and no row binds the clause
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] name check asked: 2 row(s) the model named: "Guttering Lantern", "Key-Ring Flail"
[reskin] name check: "Guttering Lantern" promises other — no mismatch the engine can confirm
[reskin] name check: "Key-Ring Flail" promises damage, says damage ("Flail", Bludgeoning) — confirmed mismatch: the row deals no damage; no rename offered
[reskin] name check not paid: "Key-Ring Flail" — a Traits row; only an action offered in an attack's place is paid; it takes the rename path
[reskin] audit: [Aura of Truth: The aura's entire payload is a proh… turn, the target can't speak a deliberate lie."), Aura of Authority: The warden is written as a soli…ave Advantage on attack rolls and saving throws"), Guttering Lantern: The trait hinges on whether the… are suppressed until the lantern is lit again.")]
[reskin] audit defect: Traits/"Aura of Truth" [catalog] high weak — The aura's entire payload is a prohibition on lying, so the save costs the warden nothing meaningful and gives enemies no reason to care whether they succeed or fail; the 'truth' effect has no bearing on getting past him. — Give the failure a real consequence tied to truth-telling that affects the fight (e.g. a penalty while compelled to speak plainly) instead of a pure roleplay restriction. (about: "Until the start of its next turn, the target can't speak a deliberate lie.")
[reskin] audit defect: Traits/"Aura of Authority" [catalog] medium dead_reference — The warden is written as a solitary prisoner-warden bound to a lighthouse, and nothing in the block creates allies for the aura to buff, so the ally clause is a dead reference. — Keep the aura's self-benefit and drop the allies clause, or make the ally benefit conditional on allies actually being present on the sheet. (about: "Halvek and its allies have Advantage on attack rolls and saving throws")
[reskin] audit defect: Traits/"Guttering Lantern" [model-written] high untrackable — The trait hinges on whether the lantern is lit, but nothing in the block defines who can extinguish it, the range or action that does so, or how it is relit, so a GM has no way to adjudicate the lantern going out beyond improvisation. — State the condition and action by which the lantern can be extinguished and relit, with a range or target. (about: "While Halvek's lantern is extinguished, Halvek has Disadvantage on attack rolls and its Aura of Authority and Aura of Truth are suppressed until the lantern is lit again.")
[reskin] seed share: 0 of 2 signature row(s) came from a seed — the sameness metric
[reskin] clause id by substring: "Aura of Authority" carries "paladin" which is not a whole clause — the seat surgery cut it; resolved to cl_fvts3t
[reskin] [gap] the mechanics of a thrown key-ring weapon that returns to the hand, not a save-forced drop of the target's item — "Halvek slams his key-ring against the floor and lets the ring of iron keys speak the ledger aloud: each creature within a 15-foot Emanation must make a Charisma saving throw. On a failed save the creature is Frightened until the end of Halvek's next turn and cannot willingly move away from him, its secrets ringing too loud to run from." — Warden Halvek [seat: action [action/save/condition]] (closest offered: disarm) [effect: movement] [menu: terror-pulse push-prone reveal lure pacify escalating-dread sensory-strike active-toll ground-burst slow-bolt disarm curse-debt wind-up thrown-burst execute thrown-burst-seed zone throw-retrieve] [same-cell unoffered: swallow gaze-single snare seal shield-bash random-ray snare-bolt exploiter] [same-seat rejected: swallow:deny-type trample:role leap:role gaze-single:role snare:role reel:role condition-payoff:role seal:body-verdict shield-bash:body-verdict hook-drag:hold-shape pull-through:role random-ray:body-verdict spew:role burrow-ambush:movement obstacle-pull:hold-shape snare-bolt:role herd:body-verdict drain:role exploiter:needs-imposed blighted-ground:role] [row dropped]
[reskin] [gap] adds a weapon form the creature attacks with, a melee strike dealing damage — "The lantern is the truth made lamplight. While the lantern is lit, Halvek and his allies within his Aura of Authority can see through illusions and shapechangers as they truly are, and a creature that hides or disguises itself inside the aura must succeed on a Charisma saving throw or be revealed — but if the lantern is doused or smothered, Halvek loses this sight and takes on the Blinded conditio" — Warden Halvek [seat: trait [trait/always/condition]] (closest offered: relic-object) [effect: damage] [menu: marking-light phobia berserk bloodied-fury blood-frenzy pack-tactics death-restoration shielded-mind relentless-pursuit bound relic-object guarded-stance undead-fortitude truth-aura fear-aura warded-mending] [same-cell unoffered: adhesive faultless-tracker kill-denial drowning-grip] [same-seat rejected: false-appearance:body-verdict adhesive:body-verdict spider-climb:body-verdict terrain-walk:body-verdict aberrant-ground:body-verdict faultless-tracker:body-verdict web-walker:body-verdict uncanny-sense:body-verdict earth-glide:movement tunneler:movement evasion:role sealed-body:body-verdict mimicry:body-verdict assassinate:role blurred-form:role death-burst:role kill-denial:body-verdict] [row dropped]
[reskin] signature outcome: 2 of 2 accepted signature pick(s) never reached the sheet — 2x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 2 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 2 of 2 (2x the call named no template for the pick) · path class_npc
[reskin] done: "Warden Halvek" — donor defender-5, CR 7
[reskin] ledger: 3 ask(s) — 3 answered (2 by receipt or anchor, 0 handed, 1 by the sort), 0 mismatch, 0 open; 2 not a row
[reskin] not statted: nothing listed
[harness] enrichment not run (1 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[judge] 3 request(s): 3 yes, 0 part, 0 no
[judge] "Fights with a ring of keys" — yes (Key-Ring) [engine: answered (Key-Ring)]
[judge] "a lantern that shows the truth" — yes (Aura of Truth) [engine: answered (Key-Ring Flail)]
[judge] "If the lantern goes out he gets weaker" — yes (Guttering Lantern) [engine: answered (Guttering Lantern)]
[harness] replay identical to 19-warden-halvek.json
```

---

## 20. Lady in the Reeds — CR 5

**Input:** `name: The Lady in the Reeds | River spirit that takes the shape of whoever the victim misses most. Lures people into the water. Not evil exactly, just lonely. Can't leave the river. Should be a social encounter first and a fight only if it goes wrong. Charm, drowning, turns to mist when hurt.`
**Donor:** lurker-5-phantom -> CR 5
**Signature:** library

### Block
```
Lady in the Reeds
Medium fey, neutral
Armor Class

12

Hit Points: 

97 (13d8 + 39)

Speed: 

5 ft., fly 60 ft. (hover), swim 30 ft.

STR	DEX	CON	INT	WIS	CHA


6 (-2)

	

16 (+3)

	

16 (+3)

	

15 (+2)

	

18 (+4)

	

18 (+4)

Skills: 

Stealth +6

Saving Throws: 

DEX +6

Damage Resistances: 

bludgeoning, piercing, slashing

Damage Immunities: 

poison

Condition Immunities: 

charmed, exhaustion, grappled, paralyzed, petrified, poisoned, prone, restrained

Senses: 

darkvision 60 ft., passive Perception 14

Languages: 

Common

Challenge

5 (1,800 XP)

Proficiency Bonus:

+3

Reed-Mist Dissolution.When the lady is reduced to half her hit points or fewer, the lady dissolves into drifting reed-mist, becoming heavily obscured until the start of her next turn and able to move through the space of any creature without provoking opportunity attacks, then reforms somewhere out of reach.
Incorporeal Movement.The lady can move through other creatures and objects as if they were Difficult Terrain. It takes 5 (1d10) force damage if it ends its turn inside an object.
Sunlight Sensitivity.While in sunlight, the lady has disadvantage on ability checks and attack rolls.

Actions
Multiattack: The lady makes two Strike attacks. It can replace one attack with a use of Luring Presence.
Strike: Melee Weapon Attack: +6 to hit, reach 5 ft., one target. Hit: 12 (2d8 + 3) psychic damage.
Luring Presence: One creature within 60 feet that can see or hear the lady must make a DC 15 Wisdom saving throw. On a failed save, the target is charmed until the start of its next turn. While charmed this way, if the target is more than 5 feet from the lady, the target moves on its turn toward the lady by the most direct route, trying to get within 5 feet of the lady. It doesn't avoid Opportunity Attacks; however, before moving into damaging terrain and whenever it takes damage from a source other than the lady, the target repeats the save, ending the effect on itself on a success.
Swallow: One Medium or smaller creature within 5 feet that the lady hit with a melee attack this turn must make a DC 15 Dexterity saving throw. On a failed save, the target is swallowed. A swallowed creature is blinded and restrained, has Total Cover against attacks and other effects outside the lady, and takes 7 (2d6) psychic damage at the start of each of the lady's turns. If the lady takes 15 damage or more on a single turn from a creature inside it, it must succeed on a DC 15 Constitution saving throw at the end of that turn or regurgitate all swallowed creatures, each of which falls in a space within 5 feet of the lady and is knocked prone. If the lady dies, a swallowed creature is no longer restrained and can escape from the corpse using 10 feet of movement, exiting with the prone condition.

Missing from this sheet: “takes the shape of whoever the victim misses most”, “Can't leave the river”.
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Warden Halvek: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 19 taken name(s) the recording carried
[path] homebrew — title Lady — "River spirit that takes the shape of whoever the victim misses most. Lures peopl" (call)
[route] lurker-phantom type=Fey mechanics=teleport — casts: the call reads no worked magic here | hold_shape: contain on the GM's own words "Lures people into the water" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | lurker-phantom: ✓ ("turns to mist when hurt") | lurker-phantom: no line key in the words — the model's read of its quote
[concept] name: "Lady in the Reeds" — the Name field, beside a description; the field is the fact, the call is not asked
[concept] resolve: archetype=lurker type=Fey typeFrom=the route call themes=fey/beguiling mind=sapient style=phantom energy=Psychic mix=both identity=✓ lore=✓
[concept] name: provided "Lady in the Reeds"
[concept] mechanics: teleport
[concept] signature elements: wearing the shape of whoever the victim misses most [behavior] | luring victims into the water to drown [behavior] | dissolving into mist when hurt [body]
[concept] identity: The Lady in the Reeds opens not with violence but with a face — she wears the shape of whoever the victim misses most and calls them toward the water with that beloved voice, and she never strikes first. Every round of a real fight she tries to take a mind rather than a life, drawing the charmed into the current to drown, and when she is bloodied she dissolves into reeds-mist and drifts out of reach, because she cannot bear to die and cannot bear to be alone.
[concept] lore: She was a river's grief given a body — a spirit of the reeds that could never leave the water and so learned to call the living into it, keeping the shape of anyone a drowning heart has ever ached for.
[reskin] mind tier: INT 12 -> 15 — the call read this creature as capable at CR 5
[reskin] mind tier: WIS 14 -> 18 — the call read this creature as formidable at CR 5
[reskin] mind tier: CHA 15 -> 18 — the call read this creature as formidable at CR 5
[reskin] donor: lurker-5-phantom -> CR 5
[reskin] seats: action <- "wearing the shape of whoever the victim misses most" | trait <- "dissolving into mist when hurt"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] repair round 1: 1 defect(s) — name "Charm" promises the Charmed condition but the row never delivers it — name what the rule does, or drop the claim word; this row earns Strike, Blow, Lash
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline by rule: "the lady" — the call answered "the lady in the reeds" (kind), which the name does not support
[reskin] the sheet's declared ask: charm — the route call's one answer for the whole concept
[reskin] lacks asked: "Can't leave the river"
[reskin] lacks not claimed: "Not evil exactly" reads like a lack to the words, and the call's list did not name it
[reskin] clauses: "The Lady in the Reeds — River spirit" -> has (mechanical) [asked: condition] [askMechanic: charm] | "takes the shape of whoever the victim misses most" -> has (mechanical) [asked: condition] [askMechanic: charm] | "Lures people into the water" -> has (mechanical) [asked: save_single] [askMechanic: charm] | "Not evil exactly" -> has (descriptive) | "just lonely" -> has (descriptive) | "Can't leave the river" -> LACKS (mechanical) [asked: movement] | "Should be a social encounter first" -> has (mechanical) [askMechanic: charm] | "a fight only if it goes wrong" -> has (mechanical) [askMechanic: charm] | "Charm" -> has (mechanical) [asked: condition] [askMechanic: charm] | "drowning" -> has (mechanical) [asked: condition] [askMechanic: grapple] | "turns to mist when hurt" -> has (mechanical) [asked: when_bloodied/movement] [askMechanic: teleport]
[reskin] open asks handed to the idea call: "The Lady in the Reeds — River spirit" [charm] · "takes the shape of whoever the victim misses most" [charm] · "Lures people into the water" [charm] · "Should be a social encounter first" [charm] · "a fight only if it goes wrong" [charm] · "Charm" [charm] · "drowning" [grapple] · "turns to mist when hurt" [teleport] (2 descriptive head(s) withheld — the call is shown asks, not the creature)
[reskin] idea anchored: action — "The lady fixes her gaze on one creature within range and speaks with t" answers the GM's "The Lady in the Reeds — River spirit"
[reskin] idea unanchored: trait — "When the lady is reduced to half her hit points or fewer, she dissolve" names none of the 8 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 36 of 36 answered; not true of this body: seal, active-toll, random-ray, spew, snare-bolt, drain, zone-seed, blighted-ground, shell-withdraw, coating, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, relic-object, warded-mending, gaze-aura, death-burst, kill-denial, hook-rider, life-drain
[reskin] pick: "The Lady in the Reeds — River spirit" — none (none); not acted on: no template — missing: river spirit flavor; no template grants spirit nature or river origin
[reskin] pick: "takes the shape of whoever the victim misses most" — none (none); not acted on: no template — missing: shapeshifting into the form of the victim's missed loved one
[reskin] pick: "Lures people into the water" — lure (exact); kept
[reskin] pick: "Should be a social encounter first" — none (none); not acted on: no template — missing: guidance that it opens as a social encounter, not a combat stat
[reskin] pick: "a fight only if it goes wrong" — none (none); not acted on: no template — missing: guidance that fighting it is a fallback if the social approach fails
[reskin] pick: "Charm" — none (none); not acted on: no template — missing: a row on the sheet already has a Charm action (Charm [Actions])
[reskin] pick: "drowning" — swallow (partial); not acted on: called partial, not exact — missing: drowning in water; swallow is an acid-based engulf, not drowning
[reskin] pick: "turns to mist when hurt" — mist-form (exact); kept
[reskin] pick not tried: "Lures people into the water" -> lure: every seat that could carry it answers a different request
[reskin] pick tried in a seat: trait — "turns to mist when hurt" -> mist-form
[reskin] menu: taste stands down — action answers the GM's "The Lady in the Reeds — River spirit", so role and style do not filter the menu (legality still does); 19 template(s) offered
[reskin] signature idea (action): "The lady fixes her gaze on one creature within range and speaks with the voice of someone that creature has lost, wearing their face; the target must succeed on a Wisdom saving throw or be Charmed by her, its Speed reduced to 0, and on each of its turns it is drawn to move toward the water she waits in unless a creature uses its action to shake it free." [action/save/condition] [family: mark] — menu: swallow, wail, lure, pull-through, ground-burst, pacify, escalating-dread, terror-pulse, slow-bolt, sensory-strike, zone, execute, disarm, push-prone, herd, thrown-burst-seed, curse-debt, reveal, wind-up (+ shelf: delayed-brand, patient-defense, self-invisibility, focus, feint-slip, phase-slip, rampage, lay-on-hands, second-wind, aggro-curse, riposte, answering-strike, stunning-strike, charge-push, pounce, isolation, charge)
[reskin] composed candidates: none action — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — charm: lure, pacify
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: lure (save/condition), pacify (save/condition), swallow (save/condition)
[reskin] keys would have bound: action — lure, pull-through, zone, disarm (lure, drown, mist, take)
[reskin] classification handed to the fit call: mechanic=teleport shape=condition
[reskin] word match declined by the call: herd, swallow, curse-debt — the key word does not mean the mechanic here
[reskin] row kept the template's own name: action — "Luring Presence" is lure's default and the call named nothing usable; on a reskinned creature that reads as catalog furniture
[reskin] value check: "Luring Presence" EV 7.7 vs floor 7.3 (one attack of 2) — worth the trade
[reskin] signature template: lure -> Actions/"Luring Presence" ("The target must succeed on a Wisdom saving throw or be Charmed and drawn toward  [verb: lure:concept]")
[reskin] keys spent by the action: lure
[reskin] signature idea (trait): "turns to mist when hurt" [reaction/on_being_hit/defense] — menu: mist-form
[reskin] lead by this seat's own clause: trait — "teleport" from the clause this seat serves, not the sheet's "charm"
[reskin] menu ordered by the idea's stamps: trait — idea fires on_being_hit/does defense; leading: mist-form (on_being_hit/defense)
[reskin] classification handed to the fit call: mechanic=teleport shape=movement when=when_bloodied
[reskin] pick declined: trait — the template step refused "mist-form" for "turns to mist when hurt" (no_fit: teleports or slips away out of reach when bloodied); the seat is fitted with its invented idea as before
[reskin] signature idea (trait): "When the lady is reduced to half her hit points or fewer, she dissolves into drifting reed-mist — she becomes heavily obscured until the start of her next turn and can move through the space of any creature without provoking Opportunity Attacks, reforming somewhere out of reach." [trait/always/movement] [family: breach] — menu: phobia, terrain-walk, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, shielded-mind, evasion, relentless-pursuit, bound, undead-fortitude, mimicry, truth-aura, fear-aura, assassinate, blurred-form, berserk
[reskin] lead by this seat's own clause: trait — "teleport" from the clause this seat serves, not the sheet's "charm"
[reskin] composed candidates: none trait — the breach family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does movement; leading: terrain-walk (always/movement), relentless-pursuit (always/movement), bound (always/movement)
[reskin] keys would have bound: trait — terrain-walk, bloodied-fury, bound (reeds, when hurt, can't leave)
[reskin] classification handed to the fit call: mechanic=teleport shape=condition
[reskin] word match declined by the call: bound, mimicry, blurred-form — the key word does not mean the mechanic here
[reskin] closest refused: trait — "blurred-form" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: becomes heavily obscured and teleports out of reach when reduced to ha)
[reskin] seat answered, but: the call said "When the lady is reduced to half her hit points or fewer, she dissolves into drifting reed-mist — she becomes heavily ob" is carried by "Reed-Mist Dissolution", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("becomes heavily obscured and teleports out of reach when reduced to ha") and wrote a trait instead: "Reed-Mist Dissolution" -> Traits. When the lady is reduced to half her hit points or fewer, the lady dissolves into drifting reed-mist, becoming heavily o
[reskin] authored row numbers: "Reed-Mist Dissolution" — the call declared 0 number(s) promised
[reskin] free signature row: "Reed-Mist Dissolution" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Reed-Mist Dissolution" ("When the lady is reduced to half her hit points or fewer, she dissolves into drifting reed-mist — she becomes heavily obscured until the start of her next turn  [authored: the catalog held no shape for it]")
[reskin] sort: "The Lady in the Reeds — River spirit" — not something a row can do (name and kind, top of sheet)
[reskin] sort: "takes the shape of whoever the victim misses most" — needs a row (shapeshifting disguise not listed)
[reskin] sort: "Lures people into the water" — needs a row (no lure-into-water ability)
[reskin] sort: "Should be a social encounter first" — not something a row can do (advice for GM, not an ability)
[reskin] sort: "a fight only if it goes wrong" — not something a row can do (advice for GM, not an ability)
[reskin] sort: "Charm" — already on the sheet as "Charm" (Charm attack exists)
[reskin] sort: "drowning" — needs a row (no drowning mechanic listed)
[reskin] sort: "turns to mist when hurt" — already on the sheet as "Reed-Mist Dissolution" (turns to mist when hurt)
[reskin] credit check: 6 request(s) — 0 yes, 3 part, 3 no
[reskin] pick at the catch-up point: "Lures people into the water" -> lure (exact) — not placed: the template is already on the sheet; the request goes to the catch-up call
[reskin] pick at the catch-up point: "drowning" -> swallow (partial) — placed as "Swallow" (Actions)
[reskin] repair: 2 clause(s) with no row — "takes the shape of whoever the victim misses most", "Lures people into the water"; one targeted call with the sheet as context
[reskin] authored trait refused: "Face of the Beloved" — the call counts 1 number(s) the row promises and only 0 are written — a promised amount, area or bonus with no number cannot be run; the clause folds to description
[reskin] repair answer: attacks 0, saves 0, traits 0, reactions 0, answered [{"clause":"Lures people into the water","row":"Luring Presence"}], unplaced ["description:takes the shape of whoever the victim misses most"]
[reskin] clause already answered: "Lures people into the water" is carried by "Luring Presence" in different words — the call read the sheet and declined to answer it twice
[reskin] clause answered in prose: "takes the shape of whoever the victim misses most" — the call read the sheet and judged it description, not a row; the words reach the description instead
[reskin] repair: the answer held no rows — the clauses stay unplaced
[reskin] weapons answered: Charm = none
[reskin] speed by concept:  — the concept's movement set decides
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] immunities stamped for type: Fey + donor suite -> Poison; Charmed, Exhaustion, Grappled, Paralyzed, Petrified, Poisoned, Prone, Restrained
[reskin] resistances derived: Bludgeoning, Piercing, Slashing
[reskin] name-canon stands down: the path answered homebrew on "River spirit that takes the shape of who" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] multiattack replacement clause: It can replace one attack with a use of Luring Presence.
[reskin] free-row budget by card size: CR 5 sits in band 3-5, where print runs 2-5 rows (p20-p90, Multiattack excluded); this card already carries 5 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] typed row kept over the budget: Traits/"Reed-Mist Dissolution" stays — it was written for the typed clause "turns to mist when hurt", and the budget limits only rows the engine invents
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 0) — "Reed-Mist Dissolution" [no template]
[reskin] 2024 caps: "Reed-Mist Dissolution" — a condition or game term shipped lowercase
[reskin] asked but unanswered: "turns to mist when hurt" asked for when_bloodied and no row binds the clause
[reskin] name follows content: Actions/"Charm" promises the Charmed condition the row never delivers — "Strike" (the call's modifier kept, the claim word swapped for a noun the row earns)
[reskin] citation follows the rename: "Multiattack" cited "Charm", which is still on this sheet as "Strike" — the citation re-points rather than going
[reskin] sheet lint: stock-template-name: Actions/Luring Presence: is the stock name of the "lure" template
[reskin] lint: stock-template-name: Actions/Luring Presence: is the stock name of the "lure" template
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] name check asked: 2 row(s) the model named: "Reed-Mist Dissolution", "Strike"
[reskin] name check: "Reed-Mist Dissolution" promises movement — no mismatch the engine can confirm
[reskin] name check: "Strike" promises damage, says damage ("Strike", Psychic) — no mismatch the engine can confirm
[reskin] element expressed: Reed-Mist Dissolution carries "dissolving into mist when hurt" — "dissolves into drifting reed-mist, becoming heavily obscured until the start of "
[reskin] audit: [Reed-Mist Dissolution: The trait grants a teleport…). (about: "then reforms somewhere out of reach"), Swallow: A drifting reed-mist spirit that can move… Medium body. (about: "The target is swallowed.")]
[reskin] audit defect: Traits/"Reed-Mist Dissolution" [model-written] high untrackable — The trait grants a teleport-style relocation to an undefined destination, but gives no range, distance, or defined zone for 'somewhere out of reach', so the GM cannot adjudicate where the lady lands. — Replace the unquantified destination with a specific relocation rule (a defined distance or 'to an unoccupied space she can see within X feet'). (about: "then reforms somewhere out of reach")
[reskin] audit defect: Actions/"Swallow" [catalog] high other — A drifting reed-mist spirit that can move through objects and whose body dissolves on injury has no plausible anatomy to hold a creature inside it — 'swallowed' describes a big stomach, not this creature. — Recast the drowning beat as the victim being pulled into the water/reed-mist and submerged or engulfed, not physically swallowed by a Medium body. (about: "The target is swallowed.")
[reskin] seed share: 0 of 2 signature row(s) came from a seed — the sameness metric
[reskin] clause unresolved: "Reed-Mist Dissolution" carries "When the lady is reduced to half her hit points or fewer", which matches no clause on the sheet — no coverage credit by id
[reskin] signature tally: 2 seat(s) -> 2 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] lack took nothing: "Can't leave the river" removed no row and the call named no roll it spoils (costs: (unanswered)) — no flaw row, and the gap list carries it
[reskin] done: "Lady in the Reeds" — donor lurker-5-phantom, CR 5
[reskin] ledger: 6 ask(s) — 3 answered (2 by receipt or anchor, 0 handed, 1 by the sort), 1 mismatch, 2 open (2 never-written); 3 not a row
[reskin] not statted: 3 listed — "takes the shape of whoever the victim misses most" (open), "Can't leave the river" (lack), "turns to mist when hurt" (part)
[reskin] 2014 conversion: one lint-gated call — both printings saved
[harness] enrichment not run (0 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[judge] 6 request(s): 1 yes, 2 part, 3 no
[judge] "takes the shape of whoever the victim misses most" — no — missing: No shapechanging or illusion to appear as the missed person. [engine: open]
[judge] "Lures people into the water" — part (Luring Presence) — missing: Only lures toward the lady, not specifically into water. [engine: answered (Luring Presence)]
[judge] "Can't leave the river" — no — missing: No river-bound restriction; it can fly and move freely. [engine: open]
[judge] "Charm" — yes (Luring Presence) [engine: answered (Strike)]
[judge] "drowning" — no — missing: No drowning or suffocation effect. [engine: answered (Swallow)]
[judge] "turns to mist when hurt" — part (Reed-Mist Dissolution) — missing: Only at half HP or fewer, not whenever hurt. [engine: mismatch (Reed-Mist Dissolution)]
[harness] replay identical to 20-lady-in-the-reeds.json
```

---

## 21. Gorrak Splitjaw — CR 8

**Input:** `name: Gorrak Splitjaw | Gnoll warlord for my level 6 party's boss fight. Has a pet hyena that fights next to him. Uses a flail and a longbow. Gets a free bite when he drops someone. I want him to feel scary when he's low on health, like he fights harder.`
**Donor:** defender-5 -> CR 8
**Signature:** dropped

### Block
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

Pack Companion. Gorrak fights alongside a hyena that follows his commands and attacks the nearest enemy of Gorrak it can see.

Bloodied Fury. While Bloodied, Gorrak has Advantage on attack rolls.

Actions

Multiattack. Gorrak makes two attacks, using Flail or Longbow or Free Bite in any combination. It can replace one attack with a use of Shield Bash.

Flail. Melee Attack Roll: +8, reach 5 ft. 23 (4d8 + 5) Bludgeoning damage, and the target has Disadvantage on its next attack roll before the start of Gorrak's next turn.

Longbow. Ranged Attack Roll: +5, range 150/600 ft. 20 (4d8 + 2) Piercing damage, and the target's Speed is reduced by 10 feet until the start of Gorrak's next turn.

Free Bite. Melee Attack Roll: +8, reach 5 ft. 23 (4d8 + 5) Piercing damage.

Shield Bash. Strength Saving Throw: DC 16, one creature within 5 feet that Gorrak can see. Failure: 24 (7d6) Bludgeoning damage. If the target is a Medium or smaller creature, it has the Prone condition. Success: Half damage only.

Reactions

Riposte. Trigger: A creature within 5 feet of Gorrak misses it with a melee attack roll. Response: Gorrak makes one Flail attack against that creature.

Parry. Trigger: Gorrak is hit by a melee attack roll while holding a weapon. Response: Gorrak adds 3 to its AC against that attack, possibly causing it to miss.

📁
Move to folder
👤
Create NPC
🔄
Regenerate
🗑️
Delete

Missing from this sheet: “Gets a free bite when he drops someone”.
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Lady in the Reeds: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 20 taken name(s) the recording carried
[path] class_npc — class fighter — "warlord" (call)
[route] defender-leader type=Humanoid mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: on the GM's own words "Uses a flail and a longbow" | is_a_swarm: the call reads none in these words | defender-leader: ✓ ("Gnoll warlord") | skirmisher-archer: "longbow" is a noun (a title), not a verb — no override | defender-leader: key "warlord" (class noun)
[concept] name: "Gorrak Splitjaw" — the Name field, beside a description; the field is the fact, the call is not asked
[concept] resolve: archetype=defender type=Humanoid typeFrom=the route call themes=bestial/terror mind=sapient style=leader energy=— mix=physical identity=✓ lore=✓
[concept] name: provided "Gorrak Splitjaw"
[concept] mechanics: none claimed
[concept] signature elements: the killing bite on any foe he drops [behavior] | pet hyena fighting at his side [behavior] | flail and longbow warlord's kit [object]
[concept] identity: Gorrak opens the hunt at range, loosing longbow shafts to soften the pack's prey while his hyena circles wide and closes for the hamstring. Each round after, he wades in behind the flail and badgering bite, and any foe who falls to him is torn again before it can rise — the pack leader feeding on what he drops. Bleeding and cornered, he does not break; his voice cracks into snarling commands and his blows come faster and wilder, fighting hardest with the most to lose.
[concept] lore: A gnoll warlord who rose by eating the chieftains who raised him, Gorrak now ranges the borderlands with his last true kin — the hyena that licks his wounds — collecting tribute in flesh for whichever master sends him out to hunt.
[reskin] [path] class body: the fighter stands on the Gladiator — the class's own print block, nearest CR 8
[reskin] print canon route: the Gladiator's body outranks the leader seat — no verb in the words names it; the plain defender line
[reskin] print canon array: STR 20, DEX 15, CON 16, INT 10, WIS 12, CHA 15 — the Gladiator's, STR fitted to +8
[reskin] donor: defender-5 -> CR 8
[reskin] row gated out: Guard Aura (aura) — the concept did not claim this mechanic
[reskin] seats: action <- "the killing bite on any foe he drops" | trait <- "flail and longbow warlord's kit"
[reskin] [path] decides: class_npc on the Gladiator · class fighter (the matcher would have said homebrew)
[reskin] print canon: "Gorrak Splitjaw — Gnoll warlord for my level 6 party's boss fight. Has a pet hyena that fights next to him. Uses a flail and a longbow. Gets a free bite when he drops someone. I want him to feel scary when he's low on health, like he fights harder." heads on the Gladiator — print's rows ride along; the seat stays
[reskin] named parts: Flail (slot), Longbow (slot, ranged), Free Bite (clone) — the user's words, the engine's numbers
[reskin] named parts landed: 3 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] features: Sap on Flail, Slow on Longbow — the feature table, no call
[reskin] class kit: fighter — "warlord": Riposte (riposte)
[reskin] proper noun: "Gorrak Splitjaw" — the Name field is a person, not a kind (no print match, no article in the words)
[reskin] inline declared: "Gorrak" — the call's own answer (person), built from the name
[reskin] inline form: "Gorrak" — the model's own reading of the name
[reskin] save dc derived: DC 15 -> 16 (8 + PB 3 + the sheet's best 5) — no stat on the sheet reached it
[reskin] the sheet's declared ask: escalate — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "Gorrak Splitjaw — Gnoll warlord for my level 6 party's boss fight" -> has (descriptive), head | "Has a pet hyena that fights next to him" -> has (mechanical) [asked: attack] [askMechanic: command] | "Uses a flail and a longbow" -> has (mechanical) [asked: attack] | "Gets a free bite when he drops someone" -> has (mechanical) [asked: on_hit/once_per_turn/attack] | "I want him to feel scary when he's low on health" -> has (mechanical) [asked: when_bloodied/buff_self] [askMechanic: escalate] | "like he fights harder" -> has (descriptive)
[reskin] open asks handed to the idea call: "Has a pet hyena that fights next to him" [command] · "I want him to feel scary when he's low on health" [escalate] (2 descriptive head(s) withheld — the call is shown asks, not the creature)
[reskin] idea unanchored: action — "When Gorrak reduces a creature to 0 Hit Points with an attack, he imme" names none of the 2 open ask(s); it answered "0" and rolls as it did before R7
[reskin] idea unanchored: trait — "While Gorrak is Bloodied, his Flail and Longbow attacks each score a C" names none of the 2 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 27 of 27 answered; not true of this body: seal, shield-bash, active-toll, random-ray, shell-withdraw, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, web-walker, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, life-drain
[reskin] pick: "Has a pet hyena that fights next to him" — none (none); not acted on: no template — missing: a companion hyena creature fighting alongside him; no template adds an ally
[reskin] pick: "I want him to feel scary when he's low on health" — bloodied-fury (exact); kept
[reskin] pick tried in a seat: trait — "I want him to feel scary when he's low on health" -> bloodied-fury
[reskin] signature idea (action): "When Gorrak reduces a creature to 0 Hit Points with an attack, he immediately makes one Free Bite attack against another creature of his choice within reach, his jaws snapping on to the next meal before the first has finished falling." [rider/on_hit/damage] [family: kill-growth] — menu: stunning-strike, charge-push, hook-rider, isolation, charge (+ shelf: throw-retrieve, ground-burst, terror-pulse, slow-bolt, disarm, push-prone, herd, curse-debt, reveal, wind-up, patient-defense, lay-on-hands, second-wind, aggro-curse, self-invisibility, rally, rampage, snap-shot)
[reskin] verb gate stands down: action — no template shares a verb, but 2 template(s) whose declared stamps match the idea (on_hit/damage): isolation, charge; the declared data is the warrant and the call is worth making
[reskin] composed candidates: none action — the kill-growth family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — escalate: isolation
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does damage; leading: isolation (on_hit/damage), charge (on_hit/damage), stunning-strike (on_hit/condition)
[reskin] classification handed to the fit call: shape=attack
[reskin] word match declined by the call: isolation, charge, stunning-strike, charge-push, hook-rider — the key word does not mean the mechanic here
[reskin] closest refused: action — "hook-rider" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: grants a follow-up attack against a second creature when the first dro)
[reskin] seat answered, but: the call said "When Gorrak reduces a creature to 0 Hit Points with an attack, he immediately makes one Free Bite attack against another" is carried by "Next Meal", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: action — the call was asked to write an action for "When Gorrak reduces a creature to 0 Hit Points with an attack, he imme" and wrote no row of that kind
[reskin] seat asked again: action — the first answer was refused (you wrote no row of the kind asked for (an action)); asking once more with the reason
[reskin] seat answered, but: the call said "When Gorrak reduces a creature to 0 Hit Points with an attack, he immediately makes one Free Bite attack against another" is carried by "Next Meal", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: action — the call was asked to write an action for "When Gorrak reduces a creature to 0 Hit Points with an attack, he imme" and wrote no row of that kind
[reskin] seat refused twice: action — first: you wrote no row of the kind asked for (an action); second: you wrote no row of the kind asked for (an action); the seat stays empty
[reskin] the declared ask's own template lands: action — the sheet's declared ask is "escalate", the seat that carries it ended with no row, and "wind-up" answers that mechanic and was not declined as a word mismatch (owner's R4)
[reskin] signature miss: action — "wind-up" quotes nothing the GM typed, matches no key-table verb, and the call named none of this creature's own elements for it: decoration, not a signature
[reskin] signature seat empty — no template held the idea and the seat wrote no row; nothing stands in (owner, 2026-11-23)
[reskin] signature idea (trait): "I want him to feel scary when he's low on health" [trait/always/defense] — menu: bloodied-fury
[reskin] declared mechanic leads the menu: trait — escalate: bloodied-fury
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does defense; leading: bloodied-fury (always/defense)
[reskin] keys would have bound: trait — bloodied-fury (fights harder)
[reskin] classification handed to the fit call: mechanic=escalate shape=buff_self when=when_bloodied
[reskin] pick accepted by the template step: trait — "I want him to feel scary when he's low on health" -> bloodied-fury as "Bloodied Fury" (Traits)
[reskin] picked from the catalog: trait — "I want him to feel scary when he's low on health" -> bloodied-fury as "Bloodied Fury" (Traits)
[reskin] signature template (trait): bloodied-fury -> Traits/"Bloodied Fury" ("he fights harder when low on health, escalating his offense while Bloodied [verb: fights harder:concept]")
[reskin] sort: "Has a pet hyena that fights next to him" — needs a row (pet hyena ally not statted on sheet)
[reskin] sort: "like he fights harder" — already on the sheet as "Bloodied Fury" (fights harder when low on health)
[reskin] credit check: 4 request(s) — 2 yes, 0 part, 2 no
[reskin] credit check reopened: "Gets a free bite when he drops someone" — "Free Bite" no longer answers it (the row stays); the call says the sheet does not do it: No free bite triggered when he drops a creature; Free Bite is only an option in Multiattack.
[reskin] repair: 2 clause(s) with no row — "Has a pet hyena that fights next to him", "Gets a free bite when he drops someone"; one targeted call with the sheet as context
[reskin] repair answer: attacks 0, saves 0, traits 1, reactions 1, answered [], unplaced []
[reskin] condition relation: "Pack Companion" — the call reads its condition as none, so no condition is recorded against it
[reskin] condition relation: "Feeding Frenzy" — the call reads its condition as none, so no condition is recorded against it
[reskin] repaired sheet: 3 attack row(s), 0 save, 1 trait(s), 1 reaction(s); 0 clause(s) unplaced
[reskin] weapons answered: Flail = flail; Longbow = longbow; Pack-Command Snarl = none
[reskin] weapon table: "Longbow" rolls Dexterity — +8 → +5
[reskin] weapon table: "Longbow" damage off Dexterity — 23 (4d8 + 5) → 20 (4d8 + 2)
[reskin] weapon table: "Longbow" — a launcher, never thrown, range 150/600
[reskin] languages by mind: "Abyssal, Gnoll" -> "Common, Abyssal" (sapient)
[reskin] print canon type: the call answered type_source=user for humanoid, but the GM's words do not name it — the Gladiator's own type stands
[reskin] print canon alignment: Chaotic Evil -> Neutral — the Gladiator's (the Kobold printed Chaotic Neutral — the critic's second species read)
[reskin] print canon languages: "Common, Abyssal" -> "Common, Abyssal" — the Gladiator's plus the concept's Abyssal
[reskin] print canon: chassis row leaves — Reactions/"Feeding Frenzy" is the seat's, not the Gladiator's
[reskin] print canon row priced: Shield Bash — dice 9 → 24
[reskin] print canon row: Actions/Shield Bash — the Gladiator's own
[reskin] print canon row: Reactions/Parry — the Gladiator's own
[reskin] class weapon: "longbow" already names a row on this body — no row is renamed to it (fix F: one name, one row)
[reskin] multiattack replacement clause: It can replace one attack with a use of Shield Bash.
[reskin] free-row budget by card size: CR 8 sits in band 6-9, where print runs 3-5 rows (p20-p90, Multiattack excluded); this card already carries 8 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] darkvision withheld: a Humanoid with no species kit granting it, no word for it in the GM's own text, and no print body that has it — print gives darkvision to 1 of 26 Humanoids ("darkvision 60 ft.; Passive Perception 14" -> "Passive Perception 14")
[reskin] ask vs row MISMATCH: "Gets a free bite when he drops someone" -> "Free Bite" — trigger: asked on_hit, row reads at_will; limit: asked once_per_turn, row reads at_will
[reskin] ask vs row ok: "I want him to feel scary when he's low on health" -> "Bloodied Fury" — placed by the pick
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] name check asked: 1 row(s) the model named: "Pack Companion"
[reskin] name check: "Pack Companion" promises other — no mismatch the engine can confirm
[reskin] audit: [Pack Companion: The trait refers to a hyena that i…attacks the nearest enemy of Gorrak it can see."), Free Bite: Free Bite is named for a free rider the…* +8, reach 5 ft. 23 (4d8 + 5) Piercing damage."), Multiattack: Multiattack offers Shield Bash as a r…n replace one attack with a use of Shield Bash."), Bloodied Fury: The GM asked for the boss to 'feel …Bloodied, Gorrak has Advantage on attack rolls."), Longbow: A 10-foot Speed reduction on one target f… 10 feet until the start of Gorrak's next turn.")]
[reskin] audit defect: Traits/"Pack Companion" [model-written] high dead_reference — The trait refers to a hyena that is never defined or created on the sheet — no statblock, no HP, no attack, no action cost — so the GM has no way to adjudicate the companion's turn or presence. — Either define the hyena inline (a simple stat line with attack and HP) or replace the trait with a mechanic the block can resolve, such as a summon action that creates a specific named beast. (about: "Gorrak fights alongside a hyena that follows his commands and attacks the nearest enemy of Gorrak it can see.")
[reskin] audit defect: Actions/"Free Bite" [model-written] high undelivered — Free Bite is named for a free rider the GM asked for ('free bite when he drops someone'), but nothing on the sheet triggers it or makes it free — it is just a third attack with no cost, trigger, or link to a kill. — Add a trigger clause tying the bite to reducing a creature to 0 HP (e.g. as a reaction or a rider on the attack that drops a foe), so the name matches the mechanic. (about: "***Free Bite.*** *Melee Attack Roll:* +8, reach 5 ft. 23 (4d8 + 5) Piercing damage.")
[reskin] audit defect: Actions/"Multiattack" [catalog] medium undelivered — Multiattack offers Shield Bash as a replacement, but the free bite promised by the concept never appears in the action economy, so the 'free bite on a drop' ask has no route into the turn. — Remove the free bite from the base block and have it fire from the kill-trigger on Flail or Shield Bash instead, or add a clause to Multiattack that permits a Bite after dropping a target. (about: "It can replace one attack with a use of Shield Bash.")
[reskin] audit defect: Traits/"Bloodied Fury" [catalog] medium undelivered — The GM asked for the boss to 'feel scary when he's low on health, like he fights harder,' but Advantage on attack rolls alone changes only the hit rate, not the threat profile — no extra damage, no new condition, no defensive shift, so the low-health phase reads as the same fight with better odds. — Add a concrete escalation to the Bloodied state — e.g. a damage rider on melee attacks, a fear pulse, or a free bite trigger — so the phase change is visible at the table, not just statistical. (about: "While Bloodied, Gorrak has Advantage on attack rolls.")
[reskin] audit defect: Actions/"Longbow" [model-written] medium weak — A 10-foot Speed reduction on one target for one round is a negligible payload for a named ranged attack — it does not stop a charge, does not impose a condition, and rarely changes a creature's reachable squares. — Give the Longbow's rider a tactical bite — e.g. restrict the target to one move or impose a short condition — so the ranged option is worth choosing over closing to melee. (about: "and the target's Speed is reduced by 10 feet until the start of Gorrak's next turn.")
[reskin] seed share: 0 of 2 signature row(s) came from a seed — the sameness metric
[reskin] clause id by substring: "Riposte" carries "warlord" which is not a whole clause — the seat surgery cut it; resolved to cl_qy24m3
[reskin] [gap] grants a follow-up attack against a second creature when the first drops to 0 HP — "When Gorrak reduces a creature to 0 Hit Points with an attack, he immediately makes one Free Bite attack against another creature of his choice within reach, his jaws snapping on to the next meal before the first has finished falling." — Gorrak Splitjaw [seat: action [rider/on_hit/damage]] (closest offered: hook-rider) [effect: damage] [menu: isolation charge stunning-strike charge-push hook-rider] [same-cell unoffered: crushing-hold] [same-seat rejected: affliction:role contagion:role pounce:role life-drain:body-verdict snatch:role bolt-restrain:role bolt-drag:role bolt-mark:role] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 2 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path class_npc
[reskin] multiattack re-read — "Longbow" joins the combination; "Gorrak makes two attacks, using Flail or Longbow in any combination. It can replace one at"
[reskin] multiattack re-read — "Free Bite" joins the combination; "Gorrak makes two attacks, using Flail or Longbow or Free Bite in any combination. It can r"
[reskin] done: "Gorrak Splitjaw" — donor defender-5, CR 8
[reskin] ledger: 4 ask(s) — 3 answered (3 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 1 open (1 judged-not-done)
[reskin] not statted: 1 listed — "Gets a free bite when he drops someone" (open)
[harness] enrichment not run (0 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[judge] 4 request(s): 3 yes, 0 part, 1 no
[judge] "Has a pet hyena that fights next to him" — yes (Pack Companion) [engine: answered (Pack Companion)]
[judge] "Uses a flail and a longbow" — yes (Multiattack) [engine: answered (Flail)]
[judge] "Gets a free bite when he drops someone" — no — missing: He does not get a bite when he drops someone; Free Bite is just a normal attack option. [engine: open]
[judge] "I want him to feel scary when he's low on health" — yes (Bloodied Fury) [engine: answered (Bloodied Fury)]
[harness] replay identical to 21-gorrak-splitjaw.json
```

---

## 22. Scroll-Fed Familiar — CR 6

**Input:** `My players are going into a wizard's abandoned tower and I need the thing that's been living in the library. It was the wizard's familiar, a cat, but it's been eating spell scrolls for 50 years. Now it's the size of a horse and casts random spells when it attacks. Teleports short distances. Hates being looked at.`
**Donor:** skirmisher-3 -> CR 6
**Signature:** library

### Block
```
Scroll-Fed Familiar

Large Beast, Unaligned

AC 16
Initiative +4 (14)

HP 104 (19d10)

Speed 40 ft., Climb 40 ft.

MOD
SAVE
STR
3
-4
-4
INT
3
-4
-4
MOD
SAVE
DEX
18
+4
+7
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
7
-2
-2

Skills Perception +4, Stealth +7

Senses darkvision 60 ft.; Passive Perception 14

Languages None

CR 6 (XP 2,300; PB +3)

Traits

Seam Step. While no creature has line of sight to it, when a creature starts its turn with line of sight to the familiar, the familiar can slip through the seams between shelves to an unobserved spot it can reach within 30 feet, leaving a smear of scroll-light behind.

Jumper. The familiar's jump distance is determined using its Dexterity rather than its Strength.

Actions

Multiattack. The familiar makes two Scratch attacks.

Scratch. Melee Attack Roll: +7, reach 5 ft. 17 (3d8 + 4) Slashing damage.

Scroll Burst (Recharge 5-6). The familiar hurls a hurled object at a point it can see within 90 feet. Dexterity Saving Throw: DC 15, each creature in a 5-foot-radius Sphere centered on that point. Failure: 19 (3d12) Force damage. If the target is Large or smaller, it has the Prone condition. Success: Half damage.

📁
Move to folder
👤
Create NPC
🔄
Regenerate
🗑️
Delete

Missing from this sheet: “casts random spells when it attacks”, “Teleports short distances”.
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Gorrak Splitjaw: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 21 taken name(s) the recording carried
[path] twist — Cat (is) — "a cat" (call)
[route] caster (artillery) type=Monstrosity mechanics=teleport — casts: on the GM's own words "casts random spells when it attacks" | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | skirmisher: ✓ ("Teleports short distances. Hates being l") | skirmisher -> caster: the concept's VERB outranks the noun (key "casts", class verb) | caster: key "casts" (class verb)
[concept] hints: teleport→mechanics ✓ ("Teleports short distances")
[concept] resolve: archetype=caster type=Monstrosity typeFrom=the route call themes=uncanny/arcane mind=sapient style=— energy=Force mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: teleport
[concept] signature elements: horse-sized scroll-gorged cat [body] | random spells bursting off when it attacks [behavior] | short teleports and loathing of being looked at [behavior]
[concept] identity: The Scroll-Fed Familiar opens by teleporting out of sight-lines, hating every eye on it, then lashes with horse-sized claws while half-digested scroll-magic bursts out of its hide in random blasts. Round after round it flickers a short hop across the shelves to break line of sight and rake whatever gets close, reciting fragments of spell-words it doesn't understand. Cornered, it fights to the death in a panicked, yowling fury — it is not brave, it is trapped.
[concept] lore: A conjurer's familiar that learned to read by nibbling his scrolls, it has eaten fifty years of the library's magic and swallowed its own escape; it now guards the stacks out of habit and hunger, wanting only to be left unlooked-at.
[reskin] the concept outranks the alias: the Cat is a Beast and the concept reads Monstrosity — the words RESEMBLE it, they do not name it, so the alias match stands down. Print canon is decided separately and may still run on this sheet
[reskin] print canon route: the Cat is not a caster first and keys DEX 15 over STR 3 — it casts no spells — the caster family stands down for the plain skirmisher line
[reskin] print canon array: STR 3, DEX 18, CON 10, INT 3, WIS 12, CHA 7 — the Cat's, DEX fitted to +7
[reskin] donor: skirmisher-3 -> CR 6
[reskin] seats: action <- "random spells bursting off when it attacks" | trait <- "horse-sized scroll-gorged cat"
[reskin] [path] decides: twist on the Cat (the matcher would have said homebrew)
[reskin] print canon: "My players are going into a wizard's abandoned tower and I need the thing that's been living in the library. It was the wizard's familiar, a cat, but it's been eating spell scrolls for 50 years. Now it's the size of a horse and casts random spells when it attacks. Teleports short distances. Hates being looked at." heads on the Cat — print's rows ride along; the seat stays
[reskin] ranged row off: Ranged Attack — this body is not a thrower, a caster, artillery, or a giant, and the concept claims no ranged mode (print: a claw-and-bite body has no ranged row)
[reskin] class kit: none — the twist path takes no class kit
[reskin] inline declared: "the familiar" — the call's own answer (kind), built from the name
[reskin] inline form: "the familiar" — the model's own reading of the name
[reskin] the sheet's declared ask: teleport — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] the clause is its own quote: limit "at_will" stands on "casts random spells when it attacks" — the call offered no separate quote and needs none (1b)
[reskin] the clause is its own quote: trigger "at_will" stands on "Teleports short distances" — the call offered no separate quote and needs none (1b)
[reskin] the clause is its own quote: limit "at_will" stands on "Teleports short distances" — the call offered no separate quote and needs none (1b)
[reskin] the clause is its own quote: trigger "at_will" stands on "Hates being looked at" — the call offered no separate quote and needs none (1b)
[reskin] the clause is its own quote: limit "at_will" stands on "Hates being looked at" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "My players are going into a wizard's abandoned tower" -> has (descriptive), head | "I need the thing that's been living in the library" -> has (descriptive) | "It was the wizard's familiar" -> has (descriptive) | "a cat" -> has (descriptive) | "but it's been eating spell scrolls for 50 years" -> has (descriptive) | "Now it's the size of a horse" -> has (descriptive) | "casts random spells when it attacks" -> has (mechanical) [asked: on_hit/at_will/save_single] [askMechanic: burst] | "Teleports short distances" -> has (mechanical) [asked: at_will/at_will/movement] [askMechanic: teleport] | "Hates being looked at" -> has (mechanical) [asked: at_will/at_will/condition] [askMechanic: escalate]
[reskin] open asks handed to the idea call: "casts random spells when it attacks" [burst] · "Teleports short distances" [teleport] · "Hates being looked at" [escalate] (5 descriptive head(s) withheld — the call is shown asks, not the creature)
[reskin] idea anchored: action — "When the familiar hits with its Claw, half-digested scroll-magic burst" answers the GM's "casts random spells when it attacks"
[reskin] idea unanchored: trait — "While no creature has line of sight to it, the familiar folds a short " names none of the 3 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 33 of 33 answered; not true of this body: snare, shield-bash, random-ray, snare-bolt, coating, heated-body, false-appearance, resonant-body, adhesive, terrain-walk, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, relic-object, warded-mending, gaze-aura, kill-denial, life-drain
[reskin] pick: "casts random spells when it attacks" — none (none); not acted on: no template — missing: random spellcasting on its attacks; nothing casts spells and no template randomizes effects
[reskin] pick: "Teleports short distances" — blink (exact); kept
[reskin] pick: "Hates being looked at" — none (none); not acted on: no template — missing: aversion to being looked at; no template reacts to being seen
[reskin] pick not tried: "Teleports short distances" -> blink: every seat that could carry it answers a different request
[reskin] menu: taste stands down — action answers the GM's "casts random spells when it attacks", so role and style do not filter the menu (legality still does); 8 template(s) offered
[reskin] signature idea (action): "When the familiar hits with its Claw, half-digested scroll-magic bursts out of its hide in a random blast: roll for the effect, and each creature within reach of the stricken foe must make a saving throw or be Blinded by a gush of invert-page light, Flung Prone by a shuddering Force pulse, or Deafened by a shrieking snatch of mispronounced spell-words. The familiar itself is always caught in the s" [rider/on_hit/condition] [family: payoff] — menu: affliction, contagion, stunning-strike, charge-push, hook-rider, pounce, isolation, charge (+ shelf: trample, leap, thrown-burst, gaze-single, lure, ground-burst, spew, sensory-strike, disarm, thrown-burst-seed, delayed-brand, execute, pacify, escalating-dread, terror-pulse, slow-bolt, push-prone, curse-debt, reveal, wind-up, rampage, blink, patient-defense, second-wind, aggro-curse, self-invisibility, focus, feint-slip, phase-slip, lay-on-hands, riposte, answering-strike)
[reskin] lead by this seat's own clause: action — "burst" from the clause this seat serves, not the sheet's "teleport"
[reskin] composed candidates on the menu: action — composed:payoff:condition (the payoff family's options, built before the call looks)
[reskin] declared mechanic leads the menu: action — burst: thrown-burst, ground-burst, thrown-burst-seed
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does condition; leading: thrown-burst (save/damage), ground-burst (save/damage), thrown-burst-seed (save/damage)
[reskin] keys would have bound: action — gaze-single, blink, phase-slip (look, teleport)
[reskin] classification handed to the fit call: mechanic=teleport shape=save_single when=on_hit often=at_will
[reskin] word match declined by the call: affliction, contagion, stunning-strike — the key word does not mean the mechanic here
[reskin] closest refused: action — "sensory-strike" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: a random one-of-several effects rolled on a hit, striking creatures ne)
[reskin] seat authored nothing: action — the call was asked to write an action for "When the familiar hits with its Claw, half-digested scroll-magic burst" and wrote no row of that kind (it belongs in the description)
[reskin] closest refused — subject flipped: action — the call named "sensory-strike" nearest and judged its subject FLIPPED against the clause (a random one-of-several effects rolled on a hit, striking creatures ne); a row that turns the clause around is worse than no row, so the seat stays empty (the critic's §3, homebrew40 2026-11-05)
[reskin] the declared ask's own template lands: action — the sheet's declared ask is "burst", the seat that carries it ended with no row, and "thrown-burst" answers that mechanic and was not declined as a word mismatch (owner's R4)
[reskin] signature template: thrown-burst -> Actions/"Scroll Burst (Recharge 5-6)" ("A random on-hit magic burst that Blinds, knocks Prone, or Deafens those near the [verb: throw:idea, burst:idea]")
[reskin] trait gated by AC: "guarded-stance" is off the menu — AC 16 already beats print's 15 at CR 6, and print ships no persistent Disadvantage-to-be-hit trait (0 of 329)
[reskin] menu pruned: trait — guarded-stance (the sheet cannot render them)
[reskin] signature idea (trait): "While no creature has line of sight to it, the familiar folds a short step through the seams between shelves — when a creature starts its turn looking at it, the familiar can slip through the gap to an unobserved spot it can reach, leaving a smear of scroll-light behind." [trait/start_of_turn/movement] [family: breach] — menu: spider-climb, phobia, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, evasion, relentless-pursuit, bound, guarded-stance, undead-fortitude, mimicry, truth-aura, fear-aura, assassinate, blurred-form, death-burst (+ shelf: absorption, bloodied-burst)
[reskin] composed candidates: none trait — the breach family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires start_of_turn/does movement; leading: truth-aura (start_of_turn/condition), fear-aura (start_of_turn/condition), spider-climb (always/movement)
[reskin] keys would have bound: trait — bound, absorption (tower, eat)
[reskin] classification handed to the fit call: mechanic=teleport shape=save_single when=on_hit often=at_will
[reskin] word match declined by the call: fear-aura, death-burst, blood-frenzy, pack-tactics, berserk, phobia — the key word does not mean the mechanic here
[reskin] closest refused: trait — "assassinate" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: rolls a random spell effect on each attack hit rather than a flat extr)
[reskin] seat answered, but: the call said "While no creature has line of sight to it, the familiar folds a short step through the seams between shelves — when a cr" is carried by "Seam Step", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("rolls a random spell effect on each attack hit rather than a flat extr") and wrote a trait instead: "Seam Step" -> Traits. While no creature has line of sight to it, when a creature starts its turn with line of sight to the familiar, the famil
[reskin] authored row numbers: "Seam Step" — the call declared 1 number(s) promised
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Seam Step" ("While no creature has line of sight to it, the familiar folds a short step through the seams between shelves — when a creature starts its turn looking at it, th [authored: the catalog held no shape for it]")
[reskin] sort: "I need the thing that's been living in the library" — not something a row can do (what it is / adventure role)
[reskin] sort: "It was the wizard's familiar" — not something a row can do (creature's kind/origin, flavor)
[reskin] sort: "a cat" — not something a row can do (creature's kind, flavor)
[reskin] sort: "but it's been eating spell scrolls for 50 years" — not something a row can do (backstory, why it grew)
[reskin] sort: "Now it's the size of a horse" — not something a row can do (look/size, top-of-sheet fact)
[reskin] sort: "casts random spells when it attacks" — needs a row (random spell on attack not covered)
[reskin] sort: "Teleports short distances" — needs a row (short teleport not covered; Seam Step is LOS-based, not a teleport)
[reskin] sort: "Hates being looked at" — not something a row can do (personality, not a table mechanic)
[reskin] pick at the catch-up point: "Teleports short distances" -> blink (exact) — not placed: the sheet already carries a Recharge ability, and print never gives a monster two; the request goes to the catch-up call
[reskin] repair: 2 clause(s) with no row — "casts random spells when it attacks", "Teleports short distances"; one targeted call with the sheet as context
[reskin] authored trait refused: "Ink-Errata Gambit" — a trait is not a save — the save form takes stat, target and effect as fields and the engine renders the sentence; the clause folds to description
[reskin] repair answer: attacks 0, saves 0, traits 0, reactions 0, answered [{"clause":"Teleports short distances","row":"Seam Step"}], unplaced ["description:casts random spells when it attacks"]
[reskin] clause already answered: "Teleports short distances" is carried by "Seam Step" in different words — the call read the sheet and declined to answer it twice
[reskin] clause answered in prose: "casts random spells when it attacks" — the call read the sheet and judged it description, not a row; the words reach the description instead
[reskin] repair: the answer held no rows — the clauses stay unplaced
[reskin] weapons answered: Claw = none
[reskin] speed by concept: added Climb 50 ft. — the concept's movement set decides
[reskin] languages by mind: "understands Common and Draconic but can't speak" -> "None" (sapient)
[reskin] print canon size: Large stays — the Cat is Small at print's CR 0, and this sheet stands at CR 6
[reskin] print canon type: Monstrosity -> Beast — the Cat's (a Unicorn printed Fey, 2026-10-01)
[reskin] print canon speed: 50 ft. -> 40 ft. — the Cat's walk; the concept's other modes stay
[reskin] print canon speed: Climb -> 40 ft. — the Cat's own
[reskin] rider folded: "Claw" keeps its budget — the chassis's rider half (7) folds into the base; the Cat pays no damage rider of its own
[reskin] print canon attack: "Claw" -> "Scratch" — the Cat's own row
[reskin] languages held: None stands — INT 3 on a Beast speaks nothing, whatever the mind read said
[reskin] print canon trait: Jumper — "My players are going into a wizard's abandoned tower and I need the thing that's been living in the library. It was the wizard's familiar, a cat, but it's been eating spell scrolls for 50 years. Now it's the size of a horse and casts random spells when it attacks. Teleports short distances. Hates being looked at." is the Cat (print's own row)
[reskin] print canon: chassis row leaves — Bonus Actions/"Fleet Agility" is the seat's, not the Cat's
[reskin] print canon: chassis row leaves — Traits/"Shelf Flicker" is the seat's, not the Cat's
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Seam Step" [no template]
[reskin] asked but unanswered: "casts random spells when it attacks" asked for on_hit/at_will and no row binds the clause
[reskin] asked but unanswered: "Teleports short distances" asked for at_will/at_will and no row binds the clause
[reskin] asked but unanswered: "Hates being looked at" asked for at_will/at_will and no row binds the clause
[reskin] typed change asked: 0 kept, 1 refused
[reskin] typed change refused: damage_type Scratch to random spells «casts random spells when it attacks» — "random spells" is not a damage type
[reskin] lint: 0 findings
[reskin] name check asked: 2 row(s) the model named: "Seam Step", "Scroll Burst"
[reskin] name check: "Seam Step" promises movement — no mismatch the engine can confirm
[reskin] name check: "Scroll Burst" promises damage, says damage ("Burst", Force) — no mismatch the engine can confirm
[reskin] element claim revoked: "Seam Step" claims "random spells bursting off when it attacks" but the audit judged that nothing in the row carries it; the name advertises nothing, so the row stands as decoration
[reskin] sameness: 1 of 1 free row(s) express nothing their rules carry — counted as decoration ("Seam Step")
audit finding below confidence gate: Scroll Burst Targets are creatures 'in' an area centered on a point, but nothing resolves whether creatures occupy the point or how many are caught before the save is rolled.
[reskin] audit: [Seam Step: The trigger fires before anything is ob… an unobserved spot it can reach within 30 feet"), Scroll Burst (Recharge 5-6): It throws 'a hurled o…ed object at a point it can see within 90 feet."), Scroll Burst (Recharge 5-6): The name and the ask …ty. (about: "The familiar hurls a hurled object"), Seam Step: It moves to an unobserved spot, keyed t… an unobserved spot it can reach within 30 feet"), Scroll Burst (Recharge 5-6): Doubled word 'hurled …ete noun phrase. (about: "hurls a hurled object")]
[reskin] audit rename blocked — "Seam Step" -> "Slip the Seams" would drop the GM's own word "step"
[reskin] audit defect: Traits/"Seam Step" [model-written] high untrackable — The trigger fires before anything is observed, and the destination depends on an 'unobserved spot' the table must locate mid-round with no defined area or timing window. — State a clear trigger (e.g., when a creature with line of sight starts its turn) and define the destination as a space the familiar can reach that no creature can currently see, resolved immediately. (about: "when a creature starts its turn with line of sight to the familiar, the familiar can slip through the seams between shelves to an unobserved spot it can reach within 30 feet")
[reskin] audit defect: Actions/"Scroll Burst" [catalog] high dead_reference — It throws 'a hurled object' that nothing on the sheet creates or supplies, so the GM cannot tell what is being thrown or whether the creature has one. — Either define an endless supply (e.g., a fragment of chewed scroll-light it spits) or name a resource the statblock grants. (about: "The familiar hurls a hurled object at a point it can see within 90 feet.")
[reskin] audit defect: Actions/"Scroll Burst" [catalog] high undelivered — The name and the ask promise 'random spells bursting off when it attacks', but the row deals plain Force damage and imposes Prone — no spell, no randomness, no burst of magic. — Make the payload a randomly determined magical effect (or a spell-echo table) so the row delivers the scroll-fed identity. (about: "The familiar hurls a hurled object")
[reskin] audit defect: Actions/"Scroll Burst" [catalog] high wording — Doubled word 'hurled ... hurled' makes the sentence read as garbled rules text. — Replace the second 'hurled' with a concrete noun phrase. (about: "hurls a hurled object")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] clause unresolved: "Seam Step" carries "While no creature has line of sight to it, the familiar ", which matches no clause on the sheet — no coverage credit by id
[reskin] [gap] a random one-of-several effects rolled on a hit, striking creatures near the target rather than the target alone — "When the familiar hits with its Claw, half-digested scroll-magic bursts out of its hide in a random blast: roll for the effect, and each creature within reach of the stricken foe must make a saving throw or be Blinded by a gush of invert-page light, Flung Prone by a shuddering Force pulse, or Deafened by a shrieking snatch of mispronounced spell-words. The familiar itself is always caught in the s" — Scroll-Fed Familiar [seat: action [rider/on_hit/condition]] (closest offered: sensory-strike) [effect: condition] [menu: thrown-burst ground-burst thrown-burst-seed affliction contagion stunning-strike pounce composed:payoff:condition charge-push hook-rider isolation charge sensory-strike lure terror-pulse reveal disarm] [same-cell unoffered: life-drain snatch bolt-restrain bolt-mark] [same-seat rejected: life-drain:body-verdict snatch:movement bolt-restrain:role bolt-drag:role bolt-mark:host-row] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 0 expressed, 1 decoration, 1 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path twist
[reskin] done: "Scroll-Fed Familiar" — donor skirmisher-3, CR 6
[reskin] ledger: 2 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 2 open (1 never-written, 1 claimed); 1 not a row
[reskin] not statted: 2 listed — "casts random spells when it attacks" (open), "Teleports short distances" (open)
[harness] enrichment not run (1 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[judge] 2 request(s): 1 yes, 0 part, 1 no
[judge] "casts random spells when it attacks" — no — missing: random spells when it attacks [engine: open]
[judge] "Teleports short distances" — yes (Seam Step) [engine: open]
[harness] replay identical to 22-scroll-fed-familiar.json
```

---

## 23. Captain Iress Vane — CR 9

**Input:** `name: Captain Iress Vane | Airship captain, half-elf, ex-navy. Rapier and pistol. She's a duelist who uses the terrain, swings on ropes, kicks barrels, that kind of thing. Has a crew but I'll stat them separately. AC 17, around 110 HP, should get 3 attacks.`
**Donor:** defender-8-leader -> CR 9 (invented — no printed peer)
**Signature:** dropped

### Block
```
Captain Iress Vane
Medium humanoid, lawful neutral
Armor Class

17 (splint)

Hit Points: 

110 (15d8 + 45)

Speed: 

30 ft., swim 30 ft., climb 30 ft.

STR	DEX	CON	INT	WIS	CHA


18 (+4)

	

14 (+2)

	

16 (+3)

	

15 (+2)

	

20 (+5)

	

18 (+4)

Skills: 

Athletics +8, Persuasion +8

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

Duelist's Ground.While Iress is on difficult terrain or in an area that provides cover or half cover, Iress has advantage on Dexterity (Acrobatics) checks and its speed isn't reduced by difficult terrain.
Steady Underfoot.While Iress has not moved since the start of her turn, Iress's first attack on that turn with rapier or flintlock pistol has advantage.
Aura of Authority.While in a 10-foot radius originating from Iress, Iress and its allies have advantage on attack rolls and saving throws, provided Iress is not incapacitated.

Actions
Multiattack: Iress makes three attacks, using Rapier, Kick, or Flintlock Pistol.
Rapier: Melee Weapon Attack: +8 to hit, reach 5 ft., one target. Hit: 13 (2d8 + 4) piercing damage, and Iress has advantage on its next attack roll against the target before the end of its next turn.
Flintlock Pistol: Ranged Weapon Attack: +6 to hit, range 30/90 ft., one target. Hit: 13 (2d10 + 2) piercing damage.
Kick: Melee Weapon Attack: +8 to hit, reach 5 ft., one target. Hit: 13 (2d8 + 4) bludgeoning damage, and the target must succeed on a DC 17 Strength saving throw or be knocked prone.

Missing from this sheet: “swings on ropes”.
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Scroll-Fed Familiar: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 22 taken name(s) the recording carried
[path] refused: class receipt "Rapier and pistol. She's a duelist who uses the terrain, swings on ropes, kicks barrels, that kind of thing." names no class and is not in the head clause ("Captain Iress Vane Airship captain")
[path] homebrew — title Captain — "Airship captain, half-elf, ex-navy. Rapier and pistol. She's a duelist who uses " (call)
[route] defender-leader type=Humanoid mechanics=thrown-weapon — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: on the GM's own words "Rapier and pistol" | is_a_swarm: the call reads none in these words | defender-leader: ✓ ("Has a crew but I'll stat them separately") | brute-charger: the call read "barrels" as not meaning that mechanic here — no override | defender: the call read "duelist" as not meaning that mechanic here — no override | defender-leader stands: every key that would override it was read as a figure of speech | defender-leader: key "captain" (class noun)
[concept] name: "Captain Iress Vane" — the Name field, beside a description; the field is the fact, the call is not asked
[concept] resolve: archetype=defender type=Humanoid typeFrom=the route call themes=armed/aerial mind=sapient style=leader energy=— mix=physical identity=✓ lore=✓
[concept] name: provided "Captain Iress Vane"
[concept] mechanics: thrown-weapon
[concept] signature elements: rapier and pistol duelist [object] | swinging on ropes and using terrain [behavior] | disciplined ex-navy captain [aura]
[concept] identity: Iress Vane opens by taking the high ground — a rigging line, a raised deck, a barrel — and firing her pistol to pin the party before her rapier enters the fight; every round after she uses the ship itself as a weapon, kicking loose cargo, swinging on ropes, and repositioning so her three attacks (pistol and two rapier thrusts) land from unexpected angles. She's a disciplined ex-navy duelist who treats the battlefield like a quarterdeck: she doesn't flee when bloodied — she retreats to favorable terrain, calls for her crew, and fights to the death with the same cold, calculating patience she'd use to board an enemy vessel.
[concept] lore: A half-elf who left the navy after a court-martial she calls politics, Iress Vane now commands the sky-ship Barrier Gale, taking contracts that let her duel the officers who ruined her and raid the ports that once cheered her. She wants a fleet of her own and the admiral's sash she believes was stolen from her.
[reskin] mind tier held: CHA stays 18 against "formidable" — the card's 18 is already formidable
[reskin] mind tier: INT 12 -> 15 — the call read this creature as capable at CR 9
[reskin] mind tier: WIS 13 -> 20 — the call read this creature as formidable at CR 9
[reskin] donor: defender-8-leader -> CR 9 (invented — no printed peer)
[reskin] seats: action <- "swinging on ropes and using terrain" | trait <- "rapier and pistol duelist"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] named parts leave a slot: "Flintlock Pistol" keeps the slot the naming call armed with a pistol — the GM typed it
[reskin] named parts: Rapier (slot), Kick (clone, Prone) — the user's words, the engine's numbers
[reskin] named parts landed: 2 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] features: Vex on Rapier — the feature table, no call
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] proper noun: "Captain Iress Vane" — the Name field is a person, not a kind (no print match, no article in the words)
[reskin] inline declared: "Iress" — the call's own answer (person), built from the name; the rules would have said "the captain"
[reskin] inline on stamped rows: "the captain" -> "Iress" on 1 row — they were written before the name's form was settled
[reskin] inline form: "Iress" — the model's own reading of the name
[reskin] the sheet's declared ask: command — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] the clause is its own quote: trigger "at_will" stands on "Rapier and pistol" — the call offered no separate quote and needs none (1b)
[reskin] the clause is its own quote: limit "at_will" stands on "Rapier and pistol" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "Captain Iress Vane — Airship captain" -> has (descriptive), head | "half-elf" -> has (descriptive) | "ex-navy" -> has (descriptive) | "Rapier and pistol" -> has (mechanical) [asked: at_will/at_will/attack] | "She's a duelist who uses the terrain" -> has (mechanical) [asked: movement] | "swings on ropes" -> has (mechanical) [asked: movement] | "kicks barrels" -> has (mechanical) [asked: save_single] [askMechanic: shove] | "kind of thing" -> has (descriptive) | "Has a crew" -> has (mechanical) [asked: buff_ally] [askMechanic: command] | "I'll stat them separately" -> has (descriptive) | "AC 17" -> has (header) | "around 110 HP" -> has (header) | "should get 3 attacks" -> has (header)
[reskin] extraction: 1 of 15 model clauses quote nothing the user typed and leave the record ("AC 17")
[reskin] open asks handed to the idea call: "She's a duelist who uses the terrain" · "swings on ropes" · "Has a crew" [command] (5 descriptive head(s) withheld — the call is shown asks, not the creature)
[reskin] idea anchored: action — "Iress braced the rope and used the ship's terrain, so when she next mo" answers the GM's "swings on ropes"
[reskin] idea unanchored: trait — "Iress fights like she walks a quarterdeck: while she has not moved sin" names none of the 3 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 28 of 28 answered; not true of this body: seal, shield-bash, active-toll, random-ray, herd, shell-withdraw, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, uncanny-sense, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, kill-denial, hook-rider, life-drain
[reskin] pick: "She's a duelist who uses the terrain" — none (none); not acted on: no template — missing: using terrain and obstacles in combat as a general dueling style; no terrain-interaction template
[reskin] pick: "swings on ropes" — none (none); not acted on: no template — missing: rope-swinging mobility or repositioning; no movement/terrain template
[reskin] pick: "Has a crew" — none (none); not acted on: no template — missing: has a crew as a defined feature; crew will be statted separately, so no template applies
[reskin] menu: taste stands down — action answers the GM's "swings on ropes", so role and style do not filter the menu (legality still does); 10 template(s) offered
[reskin] menu pruned: action — push-prone, snap-shot (the sheet cannot render them)
[reskin] signature idea (action): "Iress braced the rope and used the ship's terrain, so when she next moves she can swing on a rigging line to a space she can see, crossing over difficult terrain and enemies' reach; any foes within reach of both her takeoff and landing spaces are knocked Prone by the sudden slack and swing." [bonus_action/always/movement] [family: sentinel] — menu: patient-defense, lay-on-hands, second-wind, volley-order, aggro-curse, self-invisibility, rally, rampage, focus, feint-slip (+ shelf: throw-retrieve, ground-burst, terror-pulse, slow-bolt, disarm, curse-debt, reveal, wind-up, exploiter, thrown-burst, condition-payoff, zone, execute, lure, pacify, escalating-dread, sensory-strike, thrown-burst-seed, delayed-brand, riposte, answering-strike, stunning-strike, charge-push, affliction, contagion, pounce, isolation, bolt-restrain, bolt-drag, bolt-mark, charge)
[reskin] composed candidates: none action — the sentinel family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — command: volley-order, rally
[reskin] menu ordered by the idea's stamps: action — idea fires always/does movement; leading: volley-order (always/resource), rally (always/movement), self-invisibility (always/movement)
[reskin] keys would have bound: action — riposte (rapier, duelist)
[reskin] classification handed to the fit call: mechanic=thrown-weapon shape=attack when=at_will often=at_will
[reskin] word match declined by the call: volley-order, rally, self-invisibility, focus, feint-slip, patient-defense, lay-on-hands, second-wind, aggro-curse, rampage, exploiter, condition-payoff — the key word does not mean the mechanic here
[reskin] closest refused: action — "feint-slip" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: swings across the battlefield to a chosen space and knocks Prone enemi)
[reskin] seat authoring refused: action — the authored row re-imposes Prone, which this sheet's own attack row already applies; that fiction belongs in the attack's rider and the nearest template stands in
[reskin] seat asked again: action — the first answer was refused (the row re-imposes a condition this sheet's own attack already applies); asking once more with the reason
[reskin] seat authored nothing: action — the call was asked to write a bonus action for "Iress braced the rope and used the ship's terrain, so when she next mo" and wrote no row of that kind (it belongs in the description)
[reskin] seat refused twice: action — first: the row re-imposes a condition this sheet's own attack already applies; second: it belongs in the description; the seat stays empty
[reskin] closest refused — subject flipped: action — the call named "feint-slip" nearest and judged its subject FLIPPED against the clause (swings across the battlefield to a chosen space and knocks Prone enemi); a row that turns the clause around is worse than no row, so the seat stays empty (the critic's §3, homebrew40 2026-11-05)
[reskin] decline reason: action — the call answered none and names it "no_fit" — the GM's words key riposte, which the pool did not offer for this idea's declared trigger (since 2026-10-27 the keys rank and gate but no longer inject)
[reskin] key match declined: action — "riposte" is keyed by the GM's rapier+duelist and was on the call's menu, which the call read as no fit; since 2026-10-26 the words no longer seat it first — the idea's stamps order the menu — so this records a decline, not an overruled nomination
[reskin] signature miss: action — "Iress braced the rope and used the ship's terrain, so when she next moves she can swing on a rigging line to a space she can see, crossing over difficult terrain and enemies' reach; any foes within reach of both her takeoff and landing spaces are knocked Prone by the sudden slack and swing." [bonus_action/always/movement] — the model found no template that holds it (offered: volley-order, rally, self-invisibility, focus, feint-slip, patient-defense, lay-on-hands, second-wind, aggro-curse, rampage, exploiter, condition-payoff)
[reskin] signature seat empty — no template held the idea and the seat wrote no row; nothing stands in (owner, 2026-11-23)
[reskin] signature idea (trait): "Iress fights like she walks a quarterdeck: while she has not moved since the start of her turn, her first attack on that turn with a Rapier or Pistol gains Advantage, as she times the thrust to the ship's list." [trait/always/damage] [family: payoff] — menu: phobia, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, guarded-stance, undead-fortitude, truth-aura, fear-aura, evasion, assassinate (+ shelf: weapon-lodge)
[reskin] composed candidates: none trait — the payoff family composes a rider and this is the trait seat
[reskin] declared mechanic leads the menu: trait — command: pack-tactics
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does damage; leading: pack-tactics (always/damage), blood-frenzy (always/damage), assassinate (always/damage)
[reskin] keys would have bound: trait — guarded-stance (duelist)
[reskin] classification handed to the fit call: mechanic=thrown-weapon shape=attack when=at_will often=at_will
[reskin] word match declined by the call: pack-tactics, blood-frenzy, bloodied-fury, guarded-stance — the key word does not mean the mechanic here
[reskin] closest refused: trait — "assassinate" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: grants Advantage on her first ranged or finesse attack when she stays )
[reskin] seat answered, but: the call said "Iress fights like she walks a quarterdeck: while she has not moved since the start of her turn, her first attack on that" is carried by "Steady Underfoot", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("grants Advantage on her first ranged or finesse attack when she stays ") and wrote a trait instead: "Steady Underfoot" -> Traits. While Iress has not moved since the start of her turn, Iress's first attack on that turn with Rapier or Flintlock Pistol
[reskin] authored row numbers: "Steady Underfoot" — the call declared 0 number(s) promised
[reskin] free signature row: "Steady Underfoot" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Steady Underfoot" ("Iress fights like she walks a quarterdeck: while she has not moved since the start of her turn, her first attack on that turn with a Rapier or Pistol gains Adva [authored: the catalog held no shape for it]")
[reskin] sort: "She's a duelist who uses the terrain" — already on the sheet as "Steady Underfoot" (advantage from holding position)
[reskin] sort: "swings on ropes" — needs a row (no rope-swing ability listed)
[reskin] sort: "Has a crew" — not something a row can do (crew statted separately, story fact)
[reskin] credit check: 4 request(s) — 1 yes, 1 part, 2 no
[reskin] credit check reopened: "She's a duelist who uses the terrain" — "Steady Underfoot" no longer answers it (the row stays); the call says the sheet does not do it: no terrain use or environmental tricks
[reskin] repair: 2 clause(s) with no row — "She's a duelist who uses the terrain", "swings on ropes"; one targeted call with the sheet as context
[reskin] repair answer: attacks 0, saves 0, traits 1, reactions 0, answered [], unplaced []
[reskin] condition relation: "Duelist's Ground" — the call reads its condition as none, so no condition is recorded against it
[reskin] repaired sheet: 2 attack row(s), 0 save, 1 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] weapons answered: Rapier = rapier; Flintlock Pistol = pistol
[reskin] weapon dice follow the weapon: "Flintlock Pistol" is a pistol (d10) — "13 (2d8 + 4)" becomes "15 (2d10 + 4)", print's rule of keeping the die and scaling the count
[reskin] weapon table: "Flintlock Pistol" rolls Dexterity — +8 → +6
[reskin] weapon table: "Flintlock Pistol" damage off Dexterity — 15 (2d10 + 4) → 13 (2d10 + 2)
[reskin] weapon table: "Flintlock Pistol" — a launcher, never thrown, range 30/90
[reskin] speed by concept: added Climb 30 ft. — the concept's movement set decides
[reskin] name-canon stands down: the path answered homebrew on "Airship captain, half-elf, ex-navy. Rapi" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] multiattack normalised: "Iress makes three attacks, using Rapier, Kick, or Flintlock Pistol in any combination."
[reskin] free-row budget by card size: CR 9 sits in band 6-9, where print runs 3-5 rows (p20-p90, Multiattack excluded); this card already carries 5 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] typed row kept over the budget: Traits/"Steady Underfoot" stays — it was written for the typed clause "She's a duelist who uses the terrain", and the budget limits only rows the engine invents
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 0) — "Steady Underfoot" [no template]
[reskin] ask vs row ok: "Rapier and pistol" -> "Rapier" — trigger at_will, limit at_will
[reskin] lint fixed: term-caps — the lint's own deterministic surgery, applied before the gate reads the sheet
[reskin] lint: 0 findings
[reskin] name check asked: 2 row(s) the model named: "Duelist's Ground", "Steady Underfoot"
[reskin] name check: "Duelist's Ground" promises movement — no mismatch the engine can confirm
[reskin] name check: "Steady Underfoot" promises other — no mismatch the engine can confirm
[reskin] audit: [Duelist's Ground: The trigger requires the table t…or in an area that provides Cover or Half Cover"), Steady Underfoot: The trait's only payload is Adva… with Rapier or Flintlock Pistol has Advantage."), Duelist's Ground: The trait's name and the GM's br… has Advantage on Dexterity (Acrobatics) checks"), Kick: The Kick imposes Prone on any hit with no si…ze. (about: "the target has the Prone condition"), Rapier: The rider grants Advantage on Iress's next…nst the target before the end of its next turn."), Multiattack: The Multiattack lists Rapier, Kick, o…, Kick, or Flintlock Pistol in any combination.")]
[reskin] audit rename blocked — "Duelist's Ground" -> "Sure Footing" would drop the GM's own word "duelist"
[reskin] audit defect: Traits/"Duelist's Ground" [model-written] medium untrackable — The trigger requires the table to determine whether the creature is 'in an area that provides Cover,' which depends on facing/line-of-effect geometry and specific attacker positions that nothing on the sheet defines, and difficult terrain is situational enough that the GM cannot check it from the statblock alone. — Anchor the benefit to a concrete, checkable condition (e.g. a specific terrain keyword or a state the block itself creates) rather than a floating Cover-area test. (about: "While Iress is on difficult terrain or in an area that provides Cover or Half Cover")
[reskin] audit defect: Traits/"Steady Underfoot" [model-written] medium weak — The trait's only payload is Advantage on one attack, which is redundant with the block's own Aura of Authority already granting Advantage on attack rolls while in the emanation, so the row delivers no distinct benefit. — Give the trait a payoff the aura does not already supply (e.g. extra damage or a rider on that first attack) rather than a second source of the same Advantage. (about: "Iress's first attack on that turn with Rapier or Flintlock Pistol has Advantage.")
[reskin] audit defect: Actions/"Kick" [model-written] medium other — The Kick imposes Prone on any hit with no size or creature-type restriction, so a Medium captain can knock a Huge or larger creature prone with a single unarmed kick, which the fiction and the anatomy do not support. — Restrict the Prone rider to targets of a size the kick could actually topple, or replace it with a shove/push that scales with relative size. (about: "the target has the Prone condition")
[reskin] audit defect: Actions/"Rapier" [model-written] low untrackable — The rider grants Advantage on Iress's next attack, but the block's AC 17/attack math and Multiattack already assume three attacks per turn; the clause is only meaningful if the GM tracks which of the three attacks is 'next' after each Rapier hit, a per-hit bookkeeping state the block gives no way to track. — Fold the bonus into a condition the target carries (e.g. a penalty to its AC or a marked state) or drop the rider so the GM need not track sequencing across Multiattack. (about: "Iress has Advantage on its next attack roll against the target before the end of its next turn.")
[reskin] audit defect: Actions/"Multiattack" [catalog] medium undelivered — The Multiattack lists Rapier, Kick, or Flintlock Pistol, but the statblock's Speed and stat lines give no climb or swim features that would support the GM's brief of rope-swinging and barrel-kicking; the chassis grants Climb and Swim speeds that the entry never uses, leaving the 'uses the terrain' identity unmapped to any action. — Add a terrain-interaction rider to a named action (Kick or Rapier) that references the Climb/Swim speeds or a rope-swing, so the Multiattack combinations actually express the terrain-duelist concept. (about: "Iress makes three attacks, using Rapier, Kick, or Flintlock Pistol in any combination.")
[reskin] clause unresolved: "Steady Underfoot" carries "Iress fights like she walks a quarterdeck: while she has", which matches no clause on the sheet — no coverage credit by id
[reskin] [gap] swings across the battlefield to a chosen space and knocks Prone enemies near both ends of the swing — "Iress braced the rope and used the ship's terrain, so when she next moves she can swing on a rigging line to a space she can see, crossing over difficult terrain and enemies' reach; any foes within reach of both her takeoff and landing spaces are knocked Prone by the sudden slack and swing." — Captain Iress Vane [seat: action [bonus_action/always/movement]] (closest offered: feint-slip) [effect: movement] [menu: volley-order rally self-invisibility focus feint-slip patient-defense lay-on-hands second-wind aggro-curse rampage exploiter condition-payoff] [same-cell unoffered: blink spider-climb terrain-walk aberrant-ground web-walker earth-glide tunneler relentless-pursuit bound phase-slip] [same-seat rejected: blink:role shell-withdraw:body-verdict coating:role phase-slip:role] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path homebrew
[reskin] user-set: AC 16 -> 17 — a declared field, not a derivation (Resolution 3)
[reskin] user-set: HP 157 -> 110 — a declared field (Resolution 3)
[reskin] done: "Captain Iress Vane" — donor defender-8-leader, CR 9
[reskin] ledger: 4 ask(s) — 3 answered (3 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 1 open (1 never-written); 1 not a row
[reskin] ledger facts: 3 typed fact(s) — 3 the sheet agrees with, 0 it does not
[reskin] not statted: 2 listed — "swings on ropes" (open), "kicks barrels" (part)
[reskin] 2014 conversion: one lint-gated call — both printings saved
[harness] enrichment not run (1 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[judge] 4 request(s): 2 yes, 0 part, 2 no
[judge] "Rapier and pistol" — yes (Multiattack) [engine: answered (Rapier)]
[judge] "She's a duelist who uses the terrain" — yes (Duelist's Ground) [engine: answered (Duelist's Ground)]
[judge] "swings on ropes" — no — missing: swinging on ropes [engine: open]
[judge] "kicks barrels" — no — missing: kicking barrels [engine: answered (Kick)]
[harness] replay identical to 23-captain-iress-vane.json
```

---

## 24. Crevassal — CR 7

**Input:** `ice elemental, cone of cold breath recharge 5-6, leaves difficult terrain, slows on hit`
**Donor:** dragon-2 -> CR 7
**Signature:** library

### Block
```
Crevassal

Large Elemental, Unaligned

AC 18
Initiative +1 (11)

HP 105 (14d10 + 28)

Speed 30 ft., Fly 60 ft.

MOD
SAVE
STR
18
+4
+4
INT
3
-4
-4
MOD
SAVE
DEX
12
+1
+4
WIS
15
+2
+5
MOD
SAVE
CON
15
+2
+2
CHA
10
+0
+0

Skills Perception +5, Stealth +4

Immunities Cold, Poison; Exhaustion, Poisoned

Senses blindsight 30 ft., darkvision 120 ft.; Passive Perception 15

Languages Draconic

CR 7 (XP 2,900; PB +3)

Actions

Multiattack. The crevassal makes two Slam attacks. It can replace one attack with a use of Rimefall Exhalation.

Slam. Melee Attack Roll: +7, reach 5 ft. 8 (1d8 + 4) Bludgeoning damage plus 6 (1d12) Cold damage. If the target is a creature, its Speed decreases by 10 feet until the end of its next turn.

Cone of Cold (Recharge 5-6). Constitution Saving Throw: DC 15, each creature in a 15-foot Cone. Failure: 42 (12d6) Cold damage. Success: Half damage.

Rimefall Exhalation. Dexterity Saving Throw: DC 15, each creature in a 15-foot Cone. Failure: 7 (2d6) Cold damage, and the target has the Grappled condition (escape DC 15). Success: Half damage only.

Bonus Actions

Sustained Zone (1/Day). The crevassal creates a spreading field of black frost in a 20-foot Emanation originating from itself. The effect lasts while the crevassal maintains Concentration on it, up to 10 minutes. Each creature in the area has Disadvantage on attack rolls.

📁
Move to folder
👤
Create NPC
🔄
Regenerate
🗑️
Delete
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Captain Iress Vane: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 23 taken name(s) the recording carried
[path] homebrew — "ice elemental, cone of cold breath recharge 5-6, leaves difficult terrain, slows" (call)
[route] dragon type=Elemental mechanics=breath — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | dragon: ✓ ("cone of cold breath recharge 5-6") | dragon: no line key in the words — the model's read of its quote
[concept] hints: breath→mechanics ✓ ("cone of cold breath recharge 5-6")
[concept] resolve: archetype=dragon type=Elemental typeFrom=the route call themes=elemental/breath mind=bestial style=— energy=Cold mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: breath
[concept] signature elements: cone of killing cold breath [behavior] | body of jagged, freezing black ice [body] | a spreading field of rime and treacherous ground [aura]
[concept] identity: It announces itself with a rolling cone of killing cold, then wades into the frozen, treacherous ground it has made, striking with limbs of jagged black ice to drag down limbs that slow with every hit. It never retreats from its own fey — it flows back into the ice and snow to re-emerge a moment later, wearing foes down in a battle of attrition. Under pressure it becomes patient and deliberate, letting its slowing touch and shelf of rime do the work while it plies its breath again and again.
[concept] lore: Born in the deepest crevasses of the Frostfell, this elemental seeks to extend its killing winter outward from its glacier stronghold until the whole valley belongs to the cold.
[reskin] body type: dragon — the body outranks the role (recorded: dragon)
[reskin] mind tier: INT 12 -> 3 — the call read this creature as feeble at CR 7
[reskin] mind tier: WIS 12 -> 15 — the call read this creature as capable at CR 7
[reskin] mind tier: CHA 14 -> 10 — the call read this creature as ordinary at CR 7
[reskin] donor: dragon-2 -> CR 7
[reskin] seats: action <- "cone of killing cold breath" | trait <- "body of jagged, freezing black ice"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline by rule: "the crevassal" — the call answered "the crevasse" (kind), which the name does not support
[reskin] the sheet's declared ask: breath — the route call's one answer for the whole concept
[reskin] alignment by mind: "Neutral" -> Unaligned — a Elemental the call reads as bestial at INT 3 holds no ethics (owner's ruling, 2026-11-15)
[reskin] lacks asked: nothing taken away
[reskin] the clause is its own quote: limit "at_will" stands on "leaves difficult terrain" — the call offered no separate quote and needs none (1b)
[reskin] asked field dropped: the call answered trigger "on_hit" for "slows on hit" but quoted "on hit", which is not the GM's own words
[reskin] the clause is its own quote: limit "at_will" stands on "slows on hit" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "ice elemental" -> has (descriptive), head | "cone of cold breath recharge 5-6" -> has (mechanical) [asked: save_area] [askMechanic: breath] | "leaves difficult terrain" -> has (mechanical) [asked: on_hit/at_will] [askMechanic: zone] | "slows on hit" -> has (mechanical) [asked: at_will/condition]
[reskin] open asks handed to the idea call: "cone of cold breath recharge 5-6" [breath] · "leaves difficult terrain" [zone] · "slows on hit" (1 descriptive head(s) withheld — the call is shown asks, not the creature)
[reskin] idea anchored: action — "The crevassal rears back and exhales a shrieking storm of black frost " answers the GM's "leaves difficult terrain"
[reskin] idea unanchored: trait — "The crevassal's limbs are jagged shelves of black ice that shear off o" names none of the 3 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 35 of 35 answered; not true of this body: gaze-single, snare, seal, shield-bash, herd, drain, shell-withdraw, rally, coating, heated-body, false-appearance, absorption, bloodied-burst, adhesive, spider-climb, aberrant-ground, faultless-tracker, web-walker, noxious-aura, uncanny-sense, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, blurred-form, death-burst, kill-denial, hook-rider, life-drain
[reskin] pick: "cone of cold breath recharge 5-6" — none (none); not acted on: no template — missing: recharge 5-6 on the Cone of Cold action; no template adds a recharge to an existing action
[reskin] pick: "leaves difficult terrain" — zone (partial); not acted on: called partial, not exact — missing: an area effect made of difficult terrain, but as a separate 1/day action, not left behind by the bre
[reskin] pick: "slows on hit" — slowing-strike (exact); kept
[reskin] pick not tried: "slows on hit" -> slowing-strike: every seat that could carry it answers a different request
[reskin] menu: taste stands down — action answers the GM's "leaves difficult terrain", so role and style do not filter the menu (legality still does); 3 template(s) offered
[reskin] menu pruned: action — escalating-dread, terror-pulse, push-prone, thrown-burst-seed, pacify, slow-bolt, sensory-strike, disarm, curse-debt, reveal, delayed-brand, aggro-curse, self-invisibility, focus, feint-slip (the sheet cannot render them)
[reskin] signature idea (action): "The crevassal rears back and exhales a shrieking storm of black frost that clings and sets on whatever it touches. Each creature that fails its save is Grappled by the spreading rime (escape DC), and the frozen shelf it leaves in the cone's wake is Difficult Terrain for other creatures until the ice melts." [action/save/condition] [family: zone] — menu: zone, execute, lure (+ shelf: rampage, lay-on-hands, second-wind, patient-defense, answering-strike, riposte, stunning-strike, charge-push, pounce, charge, isolation)
[reskin] verb gate stands down: action — no template shares a verb, but 1 template(s) whose declared stamps match the idea (save/condition): lure; the declared data is the warrant and the call is worth making
[reskin] composed candidates: none action — the zone family composes a trait and this is the action seat
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: lure (save/condition), execute (save/damage), zone (once_per_fight/condition)
[reskin] classification handed to the fit call: mechanic=breath shape=save_area
[reskin] word match declined by the call: lure, execute — the key word does not mean the mechanic here
[reskin] closest refused: action — "zone" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: a save-area breath that damages creatures and leaves a lingering diffi)
[reskin] authored row answers the GM: action — "Rimefall Exhalation (Recharge 5-6)" was written for "leaves difficult terrain", so it is NOT a free row and never competes for the free-row slot; the card ceiling still governs it
[reskin] seat authored the row: action — the call refused every template for no_fit ("a save-area breath that damages creatures and leaves a lingering diffi") and wrote an action instead: "Rimefall Exhalation (Recharge 5-6)" -> Actions. *Dexterity Saving Throw*: DC 15, each creature in a 15-foot Cone. *Failure:* 22 (5d8) Cold damage, and the target has th
[reskin] authored row numbers: "Rimefall Exhalation (Recharge 5-6)" — the call declared (unanswered) number(s) promised
[reskin] one nova: "Rimefall Exhalation" arrived gated on a sheet whose chassis already carries a Recharge nova — the gate leaves and the row prices at the ceiling (the wyrm's Shattering Ice Snare, step 7)
[reskin] value check: "Rimefall Exhalation" EV 42.4 vs floor 8.3 (one attack of 2) — dice 22 → 16 (scaled down to the ceiling); a nova already stands — kept ungated, dice to 16 at the ceiling
[reskin] signature authored: no template — the seat wrote it -> Actions/"Rimefall Exhalation" ("The crevassal rears back and exhales a shrieking storm of black frost that clings and sets on whatever it touches. Each creature that fails its save is Grappled [authored: the catalog held no shape for it]")
[reskin] condition rider rides the attack: trait — the payoff family composes a rider, so the idea is re-seated trait/always -> rider/on_hit; a condition imposed on a hit belongs on the attack row, with print's escape DC
[reskin] signature idea (trait): "The crevassal's limbs are jagged shelves of black ice that shear off on impact and melt into a lattice of frost; when it hits with a Slam, the target's Speed is reduced as creeping rime stiffens its limbs, stacking until it can barely stumble. It then wades into the frozen, treacherous ground it has made, patient and deliberate." [rider/on_hit/condition] [family: payoff] — menu: stunning-strike, charge-push, pounce, charge (+ shelf: resonant-body, phobia, terrain-walk, energy-aura, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura, weapon-lodge)
[reskin] composed candidates on the menu: trait — composed:payoff:condition (the payoff family's options, built before the call looks)
[reskin] menu ordered by the idea's stamps: trait — idea fires on_hit/does condition; leading: stunning-strike (on_hit/condition), pounce (on_hit/condition), composed:payoff:condition (on_hit/condition)
[reskin] keys would have bound: trait — terrain-walk (ice)
[reskin] classification handed to the fit call: mechanic=breath shape=save_area
[reskin] word match declined by the call: stunning-strike, charge-push, charge — the key word does not mean the mechanic here
[reskin] closest refused: trait — "terrain-walk" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: slows the target's Speed on a hit, stacking rime penalty)
[reskin] seat authored nothing: trait — the call was asked to write a trait for "The crevassal's limbs are jagged shelves of black ice that shear off o" and wrote no row of that kind (refused: "Slam" — a rider says what the hit does: a condition, a forced movement, or a curse)
[reskin] seat asked again: trait — the first answer was refused ("Slam" — a rider says what the hit does: a condition, a forced movement, or a curse); asking once more with the reason
[reskin] seat answered, but: the call said "when it hits with a Slam, the target's Speed is reduced as creeping rime stiffens its limbs, stacking until it can barel" is carried by "Stiffening Rime", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: trait — the call was asked to write a trait for "The crevassal's limbs are jagged shelves of black ice that shear off o" and wrote no row of that kind (refused: "Stiffening Rime" — a strike says what the failed save costs: a condition, a forced movement, or a curse)
[reskin] seat refused twice: trait — first: "Slam" — a rider says what the hit does: a condition, a forced movement, or a curse; second: "Stiffening Rime" — a strike says what the failed save costs: a condition, a forced moveme; the seat stays empty
[reskin] closest refused — subject flipped: trait — the call named "terrain-walk" nearest and judged its subject FLIPPED against the clause (slows the target's Speed on a hit, stacking rime penalty); a row that turns the clause around is worse than no row, so the seat stays empty (the critic's §3, homebrew40 2026-11-05)
[reskin] decline reason: trait — the call answered none and names it "no_fit" — the GM's words key terrain-walk, which the pool did not offer for this idea's declared trigger (since 2026-10-27 the keys rank and gate but no longer inject)
[reskin] key match declined: trait — "terrain-walk" is keyed by the GM's ice and was on the call's menu, which the call read as no fit; since 2026-10-26 the words no longer seat it first — the idea's stamps order the menu — so this records a decline, not an overruled nomination
[reskin] signature miss: trait — "The crevassal's limbs are jagged shelves of black ice that shear off on impact and melt into a lattice of frost; when it hits with a Slam, the target's Speed is reduced as creeping rime stiffens its limbs, stacking until it can barely stumble. It then wades into the frozen, treacherous ground it has made, patient and deliberate." [rider/on_hit/condition] — the model found no template that holds it (offered: stunning-strike, pounce, composed:payoff:condition, charge-push, charge, terrain-walk)
[reskin] sort: "cone of cold breath recharge 5-6" — already on the sheet as "Cone of Cold" (cone breath attack, rechargeable)
[reskin] sort: "slows on hit" — needs a row (slowing effect on hit not covered)
[reskin] credit check: 3 request(s) — 1 yes, 0 part, 2 no
[reskin] credit check reopened: "leaves difficult terrain" — "Rimefall Exhalation" no longer answers it (the row stays); the call says the sheet does not do it: no difficult terrain is left anywhere
[reskin] pick at the catch-up point: "slows on hit" -> slowing-strike (exact) — placed as a rider on "Slam"
[reskin] pick at the catch-up point: "leaves difficult terrain" -> zone (partial) — placed as "Sustained Zone (1/Day)" (Actions)
[reskin] weapons answered: Slam = none; Cone of Cold = none; Rimebound Touch = none
[reskin] chassis nova: "Cone of Cold (Recharge 5-6)" — the dragon-2's own nova row (its "Breath Weapon", renamed by the model); geometry, cap and rider lines below are its edits
[reskin] defenses by material: an ice body is vulnerable to Fire and never resists, absorbs, or ignores it (named by the call's own material field) — the resistance is withheld; the vulnerability is the GM's to type (the Frostmaw carried a Fire vulnerability nobody typed — the critic's second species read)
[reskin] element immunity: Cold (merged into the header write)
[reskin] dragon senses raised to tier: blindsight 30 added
[reskin] dragon languages: Draconic added (42/42 print dragons speak it)
[reskin] immunities stamped for type: Elemental -> Cold, Poison; Exhaustion, Poisoned
[reskin] name-canon stands down: the path answered homebrew on "ice elemental, cone of cold breath recha" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] dead control row: "Sustained Zone (1/Day)" moves to Bonus Actions — no damage, no save, no KO condition
[reskin] area swap gated: "Rimefall Exhalation (Recharge 5-6)" deals 16 to an area in place of a 14 attack — print offers no at-will area swap that out-damages the attack it replaces (0 of its 24), so it takes print's Recharge
[reskin] multiattack replacement clause: It can replace one attack with a use of Rimefall Exhalation (Recharge 5-6).
[reskin] one nova at ship: "Rimefall Exhalation (Recharge 5-6)" un-gated to "Rimefall Exhalation" — "Cone of Cold" already carries this sheet's Recharge nova (un-gated by the one-nova rule — dice to 16, at or under the Multiattack sum (21); the action economy is the limit)
[reskin] area swap priced at half a hit: "Rimefall Exhalation" is offered in an attack's place AT WILL and dealt 16 against a whole hit of 14; the ceiling is half a hit (7) with a save for half — print offers 15 area rows in an attack's place and none deals damage (owner's R1)
[reskin] ask vs row MISMATCH: "leaves difficult terrain" -> "Rimefall Exhalation" — trigger: asked on_hit, row reads at_will
[reskin] asked but unanswered: "slows on hit" asked for at_will and no row binds the clause
[reskin] sheet lint: citation-gate-mismatch: Multiattack: cites "Rimefall Exhalation" as "Recharge 5-6" and the row is not gated
[reskin] lint: citation-gate-mismatch: Multiattack: cites "Rimefall Exhalation" as "Recharge 5-6" and the row is not gated | spell-name-collision: "Cone of Cold" is an SRD spell name on a non-spell entry — rename it
[reskin] audit sees the ask: 2 row(s) shown with the clause they were written for
[reskin] name check asked: 3 row(s) the model named: "Slam", "Cone of Cold", "Rimefall Exhalation"
[reskin] name check: "Slam" promises damage, says damage ("Slam", Bludgeoning) — no mismatch the engine can confirm
[reskin] name check: "Cone of Cold" promises damage, says damage ("Cold", Cold) — no mismatch the engine can confirm
[reskin] name check: "Rimefall Exhalation" promises damage, says damage ("Exhalation", Cold) — no mismatch the engine can confirm
audit finding below confidence gate: Sustained Zone The fictional effect is black frost that slicks and chills the ground, but the mechanic touches no ground, movement, or cold at all — it only penalizes attack rolls.
[reskin] audit: [Rimefall Exhalation: The row was written for the a…arget has the Grappled condition (escape DC 15)"), Sustained Zone (1/Day): The name promises a statio… in a 20-foot Emanation originating from itself")]
[reskin] audit rename blocked — "Chilling Aura" claims an element "Sustained Zone (1/Day)" does not pay (no damage)
[reskin] audit defect: Actions/"Rimefall Exhalation" [model-written] high undelivered — The row was written for the ask's difficult terrain but instead applies Grappled, which does nothing to slow a target already held in place and creates no difficult terrain. — Replace the Grappled rider with difficult terrain left in the cone's area. (about: "and the target has the Grappled condition (escape DC 15)")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] [gap] slows the target's Speed on a hit, stacking rime penalty — "The crevassal's limbs are jagged shelves of black ice that shear off on impact and melt into a lattice of frost; when it hits with a Slam, the target's Speed is reduced as creeping rime stiffens its limbs, stacking until it can barely stumble. It then wades into the frozen, treacherous ground it has made, patient and deliberate." — Crevassal [seat: trait [rider/on_hit/condition]] (closest offered: terrain-walk) [effect: movement] [menu: stunning-strike pounce composed:payoff:condition charge-push charge terrain-walk] [same-cell unoffered: affliction contagion life-drain snatch bolt-restrain bolt-mark] [same-seat rejected: affliction:requires-row contagion:requires-row hook-rider:body-verdict isolation:role life-drain:body-verdict snatch:engine-key bolt-restrain:host-row bolt-drag:host-row bolt-mark:host-row] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path homebrew
[reskin] multiattack citation synced: "Multiattack" cites each row as the row is named — a gated row reads "if available" as print writes it, an ungated row reads bare
[reskin] sheet lint re-read at ship: 1 finding(s) stored before the audit and the derivation, 0 on the finished sheet
[reskin] done: "Crevassal" — donor dragon-2, CR 7
[reskin] ledger: 3 ask(s) — 2 answered (1 by receipt or anchor, 0 handed, 1 by the sort), 1 mismatch, 0 open
[reskin] not statted: nothing listed
[harness] enrichment not run (1 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[judge] 3 request(s): 2 yes, 0 part, 1 no
[judge] "cone of cold breath recharge 5-6" — yes (Cone of Cold) [engine: answered (Cone of Cold)]
[judge] "leaves difficult terrain" — no — missing: leaves difficult terrain [engine: mismatch (Sustained Zone)]
[judge] "slows on hit" — yes (Slam) [engine: answered (Slam)]
[harness] replay identical to 24-crevassal.json
```

---

## 25. Grumm — CR 6

**Input:** `name: Grumm | troll shaman. 3/day he can heal another troll 2d8. totem that gives allies +2 to hit within 30 ft. spear.`
**Donor:** brute-5 -> CR 6
**Signature:** library

### Block
```
Grumm
Large giant, chaotic evil
Armor Class

15 (natural armor)

Hit Points: 

94 (9d10 + 45)

Speed: 

30 ft.

STR	DEX	CON	INT	WIS	CHA


18 (+4)

	

13 (+1)

	

20 (+5)

	

7 (-2)

	

9 (-1)

	

7 (-2)

Skills: 

Perception +5

Senses: 

darkvision 60 ft., passive Perception 15

Languages: 

Giant

Challenge

6 (2,300 XP)

Proficiency Bonus:

+3

Rallying Totem.While Grumm's totem is planted, each allied troll within 30 feet of Grumm gains a +2 bonus to attack rolls.
Regeneration.Grumm regains 15 hit points at the start of each of its turns. If Grumm takes acid or fire damage, this trait doesn't function on Grumm's next turn. Grumm dies only if it starts its turn with 0 hit points and doesn't regenerate.
Loathsome Limbs (4/Day).If Grumm ends any turn below half its hit point maximum and took 15+ slashing damage during that turn, one of Grumm's limbs is severed, falls into Grumm's space, and becomes a Troll Limb. The limb acts immediately after Grumm's turn. Grumm has 1 Exhaustion level for each missing limb, and it grows replacement limbs the next time it regains hit points.
Totem of Battle (2/Day) (Bonus Action).Grumm regains 16 (3d10) hit points.
Charge (Bonus Action).Grumm moves up to half its Speed straight toward an enemy it can see.

Actions
Multiattack: Grumm makes three attacks, using Rend or Spear.
Spear: Melee or Ranged Weapon Attack: +7 to hit, reach 5 ft. or range 20/60 ft., one target. Hit: 13 (2d8 + 4) piercing damage, and the target has disadvantage on its next attack roll before the start of Grumm's next turn.
Rend: Melee Weapon Attack: +7 to hit, reach 10 ft., one target. Hit: 11 (2d6 + 4) slashing damage.
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Crevassal: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 24 taken name(s) the recording carried
[path] twist — Troll (is) — "troll shaman" (call)
[route] caster-warpriest (artillery) type=Giant mechanics=aura — casts: on the GM's own words "troll shaman" | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | caster-warpriest: ✓ ("troll shaman") | caster-warpriest: no line key in the words — the model's read of its quote | bane refused: the words carry no weakness clause and the call did not claim one, so "fire" is a guess from what the creature is, not the GM's ask
[concept] name: "Grumm" — the Name field, beside a description; the field is the fact, the call is not asked
[concept] hints: troll→canon ✓ ("Grumm — troll shaman")
[concept] resolve: archetype=caster type=Giant typeFrom=the route call themes=bestial/armed mind=sapient style=warpriest energy=— mix=physical identity=✓ lore=✓
[concept] name: provided "Grumm"
[concept] mechanics: aura
[concept] signature elements: totem that rallies trolls to strike true [object] | healing prayer for wounded trolls [behavior] | reached spear-thrust from behind his warband [object]
[concept] identity: A hulking troll shaman plants his totem before the first exchange — from then on every spear-thrust and every healed ally flows through that ground. Each round he jabs at reach while calling a wounded troll back to its feet, so the fight costs the party twice for every wound they deal a troll. He is patient and calculating, retreating to drag the totem with him rather than dying over it, and lasting until the last of his kin has no further use for him.
[concept] lore: Grumm carved his first totem from a storm-felled bough and has not set it down since, walking troll-country to gather a warband under a banner no troll will dare ignore.
[reskin] print canon route: the Troll's body outranks the warpriest seat — no verb in the words names it; the plain caster line
[reskin] print canon route: the Troll is not a caster first and keys STR 18 over DEX 13 — it casts no spells — the caster family stands down for the plain brute line
[reskin] print canon defenses: HP 114 -> 94, AC 13 -> 15 — the Troll's at its own CR (a kobold sat at 21 HP where print is 7, critic form-ten 2026-10-01)
[reskin] print canon array: STR 18, DEX 13, CON 20, INT 7, WIS 9, CHA 7 — the Troll's at its own CR; attack +7 -> +7, DC 16 (print's)
[reskin] donor: brute-5 -> CR 6
[reskin] seats: action <- "healing prayer for wounded trolls" | trait <- "totem that rallies trolls to strike true"
[reskin] [path] decides: twist on the Troll (the matcher would have said homebrew)
[reskin] print canon: "Grumm — troll shaman. 3/day he can heal another troll 2d8. totem that gives allies +2 to hit within 30 ft. spear." heads on the Troll — print's rows ride along; the seat stays
[reskin] ranged row off: Ranged Attack — this body is not a thrower, a caster, artillery, or a giant, and the concept claims no ranged mode (print: a claw-and-bite body has no ranged row)
[reskin] named parts: Spear (slot) — the user's words, the engine's numbers
[reskin] named parts landed: 1 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] features: Sap on Spear — the feature table, no call
[reskin] class kit: none — the twist path takes no class kit
[reskin] proper noun: "Grumm" — the Name field is a person, not a kind (no print match, no article in the words)
[reskin] inline declared: "Grumm" — the call's own answer (person), built from the name
[reskin] inline form: "Grumm" — the model's own reading of the name
[reskin] final price: the chassis's Multiattack: the round ran 26 against the card's 35 — the attack rows re-solve at 135% (2 attacks on an authored sheet, under the card)
[reskin] the sheet's declared ask: mend — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "Grumm — troll shaman" -> has (descriptive), head | "3/day he can heal another troll 2d8" -> has (descriptive) | "totem that gives allies +2 to hit within 30 ft. spear" -> has (mechanical) [asked: buff_ally] [askMechanic: command]
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (2 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "Grumm utters a guttural prayer over a wounded troll within reach of hi" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "Grumm's totem is planted and pulses with rallying power, causing each " names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 31 of 31 answered; not true of this body: shield-bash, active-toll, random-ray, spew, drain, shell-withdraw, coating, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, sealed-body, warded-mending, mimicry, gaze-aura, death-burst, kill-denial
[reskin] signature idea (action): "Grumm utters a guttural prayer over a wounded troll within reach of his totem's influence, knitting its flesh and closing its wounds with old shamanic power." [action/always/resource] [family: heal] — menu: trample, leap, thrown-burst, ground-burst, escalating-dread, terror-pulse, push-prone, herd, thrown-burst-seed, wind-up (+ shelf: rampage, second-wind, aggro-curse, self-invisibility, rally, focus, lay-on-hands, patient-defense)
[reskin] composed candidates: none action — the heal family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires always/does resource; leading: rally (always/movement), trample (save/damage), leap (save/damage)
[reskin] keys would have bound: action — lay-on-hands (heal, heals, healing)
[reskin] classification handed to the fit call: mechanic=aura shape=buff_ally
[reskin] word match declined by the call: rally, herd, terror-pulse — the key word does not mean the mechanic here
[reskin] closest refused: action — "herd" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: grants allies a bonus to attack rolls within an aura radius)
[reskin] seat answered, but: the call said "Grumm utters a guttural prayer over a wounded troll within reach of his totem's influence, knitting its flesh and closin" is carried by "Shaman's Knitting", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: action — the call was asked to write an action for "Grumm utters a guttural prayer over a wounded troll within reach of hi" and wrote no row of that kind
[reskin] seat asked again: action — the first answer was refused (you wrote no row of the kind asked for (an action)); asking once more with the reason
[reskin] seat authored nothing: action — the call was asked to write an action for "Grumm utters a guttural prayer over a wounded troll within reach of hi" and wrote no row of that kind (it belongs in the description)
[reskin] seat refused twice: action — first: you wrote no row of the kind asked for (an action); second: it belongs in the description; the seat stays empty
[reskin] closest refused — subject flipped: action — the call named "herd" nearest and judged its subject FLIPPED against the clause (grants allies a bonus to attack rolls within an aura radius); a row that turns the clause around is worse than no row, so the seat stays empty (the critic's §3, homebrew40 2026-11-05)
[reskin] the declared ask's own template lands: action — the sheet's declared ask is "mend", the seat that carries it ended with no row, and "second-wind" answers that mechanic and was not declined as a word mismatch (owner's R4)
[reskin] pick kept on the GM's own words: action — "second-wind" has no key-table verb, but the call quotes "totem that gives allies to hit within ft" from the description
[reskin] seat takes its clause: "Totem of Battle (2/Day)" is HANDED "Grumm — shaman" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature template: second-wind -> Bonus Actions/"Totem of Battle (2/Day)" ("The idea is a bonus-to-hit aura for allies, but no offered template grants an at [shape fit, no verb match]")
[reskin] signature idea (trait): "Grumm's totem is planted and pulses with rallying power, causing each allied troll within its aura to strike with unnerving accuracy." [trait/always/defense] [family: zone] — menu: phobia, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura, evasion, guarded-stance (+ shelf: weapon-lodge)
[reskin] lead by this seat's own clause: trait — "command" from the clause this seat serves, not the sheet's "mend"
[reskin] composed candidates: none trait — the zone family has no payload that does "defense" (it offers damage, condition, movement)
[reskin] declared mechanic leads the menu: trait — command: pack-tactics
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does defense; leading: pack-tactics (always/damage), bloodied-fury (always/defense), death-restoration (always/defense)
[reskin] classification handed to the fit call: mechanic=aura shape=buff_ally
[reskin] word match declined by the call: pack-tactics, bloodied-fury, relic-object, fear-aura, truth-aura — the key word does not mean the mechanic here
[reskin] closest refused: trait — "fear-aura" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: grants its allies a bonus to attack rolls inside an aura)
[reskin] seat answered, but: the call said "Grumm's totem is planted and pulses with rallying power, causing each allied troll within its aura to strike with unnerv" is carried by "Rallying Totem", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("grants its allies a bonus to attack rolls inside an aura") and wrote a trait instead: "Rallying Totem" -> Traits. While Grumm's totem is planted, each allied troll within 30 feet of Grumm gains a +2 bonus to attack rolls.
[reskin] authored row numbers: "Rallying Totem" — the call declared 2 number(s) promised
[reskin] seat takes its clause: "Rallying Totem" is HANDED "Grumm — shaman" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Rallying Totem" ("Grumm's totem is planted and pulses with rallying power, causing each allied troll within its aura to strike with unnerving accuracy. [authored: the catalog held no shape for it]")
[reskin] sort: "3/day he can heal another troll 2d8" — needs a row (healing another troll 3/day is not done by any listed ability)
[reskin] credit check: 1 request(s) — 1 yes, 0 part, 0 no
[reskin] repair: 1 clause(s) with no row — "3/day he can heal another troll 2d8"; one targeted call with the sheet as context
[reskin] authored trait refused: "Mending Totem" — the call counts 2 number(s) the row promises and only 1 are written — a promised amount, area or bonus with no number cannot be run; the clause folds to description
[reskin] repair answer: attacks 0, saves 0, traits 0, reactions 0, answered [], unplaced ["description:3/day he can heal another troll 2d8"]
[reskin] clause answered in prose: "3/day he can heal another troll 2d8" — the call read the sheet and judged it description, not a row; the words reach the description instead
[reskin] repair: the answer held no rows — the clauses stay unplaced
[reskin] weapons answered: Spear = spear
[reskin] weapon dice follow the weapon: the GM's "Spear" is a spear (d6) — "17 (3d8 + 4)" becomes "18 (4d6 + 4)"
[reskin] weapon reach follows the weapon: the GM's "Spear" is a spear — reach 10 ft becomes 5 ft
[reskin] languages by mind: "Troll" -> "Common" (sapient)
[reskin] print canon type: the call answered type_source=user for giant, but the GM's words do not name it — the Troll's own type stands
[reskin] print canon alignment: Neutral -> Chaotic Evil — the Troll's (the Kobold printed Chaotic Neutral — the critic's second species read)
[reskin] print canon languages: "Common" -> "Giant" — the Troll's
[reskin] print canon speed: 40 ft. -> 30 ft. — the Troll's walk; the concept's other modes stay
[reskin] print canon row: Actions/Rend — the Troll's own melee row, added (the chassis carried none to rename)
[reskin] print canon multiattack: "Grumm makes three Rend attacks." — the Troll's own
[reskin] print canon saves: proficient in nothing — the Troll's own set, at this sheet's stats and PB 3 (changed STR, CON)
[reskin] print canon skills: "Athletics +7, Perception +2" -> "Perception +5" — the Troll's own skills, each derived from this sheet's stat and PB
[reskin] name-canon trait stamped: Regeneration (the name says so; print says what it does)
[reskin] print canon trait: Loathsome Limbs (4/Day) — "Grumm — troll shaman. 3/day he can heal another troll 2d8. totem that gives allies +2 to hit within 30 ft. spear." is the Troll (print's own row)
[reskin] print canon row: Bonus Actions/Charge — the Troll's own
[reskin] final price: print's Multiattack: the round ran 54 against the card's 35 — the attack rows re-solve at 68% (3 attacks off one row after a supersede)
[reskin] free-row budget by card size: CR 6 sits in band 6-9, where print runs 3-5 rows (p20-p90, Multiattack excluded); this card already carries 6 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 0) — "Rallying Totem" [no template]
[reskin] typed change asked: 0 kept, 1 refused
[reskin] typed change refused: damage_type Rend to Piercing «spear» — the quote is not the GM's own words
[reskin] lint: 0 findings
[reskin] audit sees the ask: 2 row(s) shown with the clause they were written for
[reskin] name check asked: 2 row(s) the model named: "Totem of Battle", "Rallying Totem"
[reskin] name check: "Totem of Battle" promises healing — no mismatch the engine can confirm
[reskin] name check: "Rallying Totem" promises other — no mismatch the engine can confirm
[reskin] element expressed: Rallying Totem carries "totem that rallies trolls to strike true" — "each allied troll within 30 feet of Grumm gains a +2 bonus to attack rolls"
audit finding below confidence gate: Totem of Battle The bonus action the GM asked for as a totem-rally effect instead heals Grumm, which Regeneration already covers, so it has no totem payload and no battlefield teeth.
[reskin] audit: [Rallying Totem: The aura's condition depends on th…ovides. (about: "While Grumm's totem is planted"), Totem of Battle (2/Day): The name promises a battl…s. (about: "Grumm regains 16 (3d10) Hit Points."), Loathsome Limbs (4/Day): The severed limb becomes …. The limb acts immediately after Grumm's turn."), Spear: Grumm's only ally buffing is buried in a me…tack roll before the start of Grumm's next turn")]
[reskin] audit rename blocked — "Totem of Battle" -> "Bloody Regrowth" would drop the GM's own word "totem"
[reskin] audit defect: Traits/"Rallying Totem" [model-written] high untrackable — The aura's condition depends on the totem being 'planted', a state no entry defines or creates, so the GM cannot tell when the bonus applies. — State what plants the totem (an action, a bonus action) and what ends it, or drop the planted condition and key the aura to something the block provides. (about: "While Grumm's totem is planted")
[reskin] audit defect: Traits/"Loathsome Limbs" [print] high dead_reference — The severed limb becomes a 'Troll Limb' with no statblock, size, AC, HP, or action, so the table cannot run the creature it creates. — Give the Troll Limb a defined stat block or reference one this block carries. (about: "becomes a Troll Limb. The limb acts immediately after Grumm's turn.")
[reskin] audit defect: Actions/"Spear" [model-written] low undelivered — Grumm's only ally buffing is buried in a melee attack rider affecting one target, while the requested totem +2 to hit belongs to a totem nothing plants. — Move the ally +2 into the same feature that plants the totem, or give Spear an effect that supports allies rather than a single-target rider. (about: "the target has Disadvantage on its next attack roll before the start of Grumm's next turn")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] [gap] grants allies a bonus to attack rolls within an aura radius — "Grumm utters a guttural prayer over a wounded troll within reach of his totem's influence, knitting its flesh and closing its wounds with old shamanic power." — Grumm [seat: action [action/always/resource]] (closest offered: herd) [effect: resource] [menu: rally trample leap thrown-burst ground-burst escalating-dread terror-pulse push-prone herd thrown-burst-seed wind-up rampage] [same-cell unoffered: lay-on-hands second-wind volley-order kill-mend light-fingers] [same-seat rejected: throw-retrieve:engine-family zone-seed:role] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path twist
[reskin] multiattack re-read — "Spear" joins the combination; "Grumm makes three attacks, using Rend or Spear in any combination."
[reskin] done: "Grumm" — donor brute-5, CR 6
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] not statted: nothing listed
[reskin] 2014 conversion: one lint-gated call — both printings saved
[harness] enrichment not run (3 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
!! [ENRICHMENT] Failed to enrich Grumm: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[judge] 1 request(s): 0 yes, 1 part, 0 no
[judge] "totem that gives allies +2 to hit within 30 ft. spear" — part (Rallying Totem) — missing: totem only affects allied trolls, not all allies [engine: answered (Spear)]
[harness] replay identical to 25-grumm.json
```

---

## 26. Sanguine Trailing Vine — CR 4

**Input:** `assassin vine that grapples on hit and pulls 10 ft, restrained while grappled, 2d6 poison at start of turn`
**Donor:** brute-5-grappler -> CR 4
**Signature:** library

### Block
```
Sanguine Trailing Vine

Medium Plant, Unaligned

AC 13
Initiative -1 (9)

HP 82 (11d8 + 33)

Speed 30 ft., Climb 30 ft.

MOD
SAVE
STR
18
+4
+6
INT
4
-3
-3
MOD
SAVE
DEX
8
-1
-1
WIS
15
+2
+2
MOD
SAVE
CON
16
+3
+3
CHA
4
-3
-3

Skills Athletics +6, Perception +4

Senses tremorsense 30 ft.; Passive Perception 14

Languages None

CR 4 (XP 1,100; PB +2)

Traits

Sanguine Feeding. While a creature it is grappling or restraining starts its turn, that creature takes 7 (2d6) Poison damage, and at the start of the trailing vine's next turn the trailing vine regains Hit Points equal to half the Poison damage that creature took since the end of its last turn.

Sneak Attack. Once per turn, when the trailing vine hits a creature with an attack roll while it has Advantage on the roll or while an ally of the trailing vine is within 5 feet of the target, the attack deals an extra 7 (2d6) damage.

Actions

Multiattack. The trailing vine makes two Tendril attacks.

Tendril. Melee Attack Roll: +6, reach 5 ft. 8 (1d8 + 4) Piercing damage plus 6 (1d12) Poison damage. If the target is a Large or smaller creature, it has the Grappled condition (escape DC 14). While Grappled, the target has the Restrained condition.

Bonus Actions

Cocoon. The trailing vine cocoons one Medium or smaller creature it is grappling. While cocooned, the target has the Blinded and Restrained conditions, has Total Cover against attacks and other effects outside the trailing vine, and takes 6 (1d12) Poison damage at the start of each of the trailing vine's turns. The trailing vine can have only one creature cocooned at a time. If the trailing vine takes 12 damage or more in a single turn from the cocooned creature, the trailing vine must release the target at the end of that turn, and the target exits Prone in an unoccupied space within 5 feet of the trailing vine. If the trailing vine dies, a cocooned creature tears free Prone by using 5 feet of movement.

📁
Move to folder
👤
Create NPC
🔄
Regenerate
🗑️
Delete

Missing from this sheet: “pulls 10 ft”.
```

### Trace
```
[harness] restored 25 taken name(s) the recording carried
[path] refused: print_body "Assassin Vine" reached the Assassin only by a word inside the name, and the route call types this creature Plant where the Assassin is Humanoid — no print body
[path] homebrew — "assassin vine that grapples on hit and pulls 10 ft, restrained while grappled, 2" (call)
[route] brute-grappler type=Plant mechanics=grapple, engulf — casts: the call reads no worked magic here | hold_shape: reach on the GM's own words "pulls 10 ft" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-grappler: ✓ ("grapples on hit and pulls 10 ft, restrai") | brute-grappler: no line key in the words — the model's read of its quote | bane refused: the words carry no weakness clause and the call did not claim one, so "fire" is a guess from what the creature is, not the GM's ask
[concept] hints: grappler→style ✓ ("grapples on hit and pulls 10 ft")
[concept] resolve: archetype=brute type=Plant typeFrom=the route call themes=venomous/grasping mind=mindless style=grappler energy=Poison mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: grapple, engulf
[concept] signature elements: grappling tendril that hooks and drags prey [behavior] | poisoned thorns that pump venom while it feeds [body] | ambush stillness among ordinary creepers [behavior]
[concept] identity: An assassin vine lies coiled and near-invisible among ordinary creepers until warm blood passes within reach, then lashes out with a thorned tendril that hooks and drags the victim ten feet into its waiting tangle. Each round it feeds, its barbs pump poison while it reels the prey tighter, restraining the struggling body against its fibrous bulk and never letting go of one meal to chase another. It has no cunning and no mercy — it is a patient ambush predator that fights only what it has already caught, ignoring prey that slips free of its reach.
[concept] lore: A hedge-witch's discarded cuttings took root in a poison fen and grew hungry; the assassin vine seeds itself along game trails, remembering nothing but the shape of a body that bled into its soil.
[reskin] mind tier held: INT stays 4 against "feeble" — the call read this creature as mindless, and the card's 4 is already that dim
[reskin] mind tier held: CHA stays 4 against "feeble" — the card's 4 is already feeble
[reskin] mind tier: WIS 10 -> 15 — the call read this creature as capable at CR 4
[reskin] donor: brute-5-grappler -> CR 4
[reskin] seats: action <- "grappling tendril that hooks and drags prey" | trait <- "poisoned thorns that pump venom while it feeds"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] engulf engine: Cocoon — the body's own verb
[reskin] engine interior scaled — CR 4 sits below the brute-5-grappler seat
[reskin] features: Sneak Attack (trait) — the feature table, no call
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the trailing vine" — the call's own answer (kind), built from the name
[reskin] inline form: "the trailing vine" — the model's own reading of the name
[reskin] the sheet's declared ask: grapple — the route call's one answer for the whole concept
[reskin] alignment by mind: "Neutral Evil" -> Unaligned — a Plant the call reads as mindless at INT 4 holds no ethics (owner's ruling, 2026-11-15)
[reskin] lacks asked: nothing taken away
[reskin] asked field dropped: the call answered trigger "on_hit" for "assassin vine" but quoted "on hit", which is not the GM's own words
[reskin] asked field dropped: the call answered trigger "on_hit" for "grapples on hit" but quoted "on hit", which is not the GM's own words
[reskin] asked field dropped: the call answered trigger "on_hit" for "pulls 10 ft" but quoted "on hit", which is not the GM's own words
[reskin] the clause is its own quote: limit "at_will" stands on "restrained while grappled" — the call offered no separate quote and needs none (1b)
[reskin] the clause is its own quote: limit "at_will" stands on "2d6 poison at start of turn" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "assassin vine" -> has (mechanical) [asked: at_will/condition] [askMechanic: grapple] | "grapples on hit" -> has (mechanical) [asked: at_will/condition] [askMechanic: grapple] | "pulls 10 ft" -> has (mechanical) [asked: at_will/condition] [askMechanic: grapple] | "restrained while grappled" -> has (mechanical) [asked: at_will/condition] [askMechanic: grapple] | "2d6 poison at start of turn" -> has (mechanical) [asked: start_of_turn/at_will/attack] [askMechanic: drain]
[reskin] answered by the chassis: "grapples on hit" asks grapple and "Tendril" already carries it (declared imposes) — no row is requested for it, and the row now carries the GM's words
[reskin] answered by the chassis: "pulls 10 ft" asks grapple and "Tendril" already carries it (declared imposes) — no row is requested for it, and the row now carries the GM's words
[reskin] answered by the chassis: "restrained while grappled" asks grapple and "Tendril" already carries it (declared imposes) — no row is requested for it, and the row now carries the GM's words
[reskin] open asks handed to the idea call: "pulls 10 ft" [grapple] · "restrained while grappled" [grapple] · "2d6 poison at start of turn" [drain]
[reskin] idea anchored: action — "When the trailing vine hits a Large or smaller creature with its Tendr" answers the GM's "pulls 10 ft"
[reskin] idea unanchored: trait — "Any creature Grappled or Restrained by the trailing vine takes Poison " names none of the 3 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: none returned for 32 requirements — falling back to each template's own keys
[reskin] pick: "pulls 10 ft" — none (none); not acted on: no template — missing: no template adds a forced pull on a hit
[reskin] pick: "restrained while grappled" — none (none); not acted on: no template — missing: already done by the Tendril row
[reskin] pick: "2d6 poison at start of turn" — none (none); not acted on: no template — missing: Cocoon's poison triggers only while cocooned, not on any grappled target; no template deals repeated
[reskin] menu: taste stands down — action answers the GM's "pulls 10 ft", so role and style do not filter the menu (legality still does); 6 template(s) offered
[reskin] menu pruned: action — exploiter (the sheet cannot render them)
[reskin] signature idea (action): "When the trailing vine hits a Large or smaller creature with its Tendril, it can reel the target up to 10 feet straight toward itself; if the target is Grappled by the vine, this movement doesn't provoke Opportunity Attacks and the vine can drag it into difficult terrain or through the space of the vine's own tangle without penalty." [rider/on_hit/movement] [family: drag] — menu: affliction, contagion, charge-push, pounce, isolation, charge (+ shelf: condition-payoff, ground-burst, thrown-burst-seed, wind-up, execute, pull-through, pacify, slow-bolt, sensory-strike, disarm, delayed-brand, curse-debt, reveal, second-wind, aggro-curse, self-invisibility, focus, coating, rampage, patient-defense, lay-on-hands, feint-slip, answering-strike, riposte)
[reskin] composed candidates: none action — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does movement; leading: charge-push (on_hit/movement), affliction (on_hit/condition), contagion (on_hit/condition)
[reskin] keys would have bound: action — affliction, delayed-brand, coating (poison)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=condition often=at_will
[reskin] word match declined by the call: charge, pounce, charge-push, affliction, contagion — the key word does not mean the mechanic here
[reskin] closest refused: action — "charge-push" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: reels the target straight toward the vine instead of pushing it away)
[reskin] clause already answered: "pulls 10 ft" is carried by "Tendril" — the seat read the sheet and declined to write a second row for it
[reskin] seat stands down: action — "pulls 10 ft" is already carried by a row on this sheet; no second row is written for it
[reskin] the declared ask's own template lands: action — the sheet's declared ask is "grapple", the seat that carries it ended with no row, and "pull-through" answers that mechanic and was not declined as a word mismatch (owner's R4)
[reskin] free signature row: action — "pull-through" quotes nothing the GM typed and matches no key-table verb, but the call names the element it expresses: "grappling tendril that hooks and drags prey" — a receipt the trait seat can produce. Earns no clause credit; the homebrew path allows 1 and this is number 1
[reskin] value check: "Reeling Tendril" EV 7.4 vs floor 7.3 (one attack of 2) — added Success: Half
[reskin] pull-through declined — no verb matched: "Reeling Tendril" fitted by shape alone, and this template is reached by a verb — through walls, drown, phase — because what it writes is a body passing through solid matter. The seat goes on as it does for any other miss (owner, 21 November)
[reskin] signature idea (trait): "Any creature Grappled or Restrained by the trailing vine takes Poison damage at the start of each of its own turns as the barbs pump venom into the held body, and the vine regains Hit Points equal to half that damage as it feeds." [trait/start_of_turn/damage] [family: heal] — menu: phobia, bloodied-fury, blood-frenzy, pack-tactics, berserk, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura, assassinate (+ shelf: weapon-lodge)
[reskin] composed candidates: none trait — the heal family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires start_of_turn/does damage; leading: truth-aura (start_of_turn/condition), fear-aura (start_of_turn/condition), blood-frenzy (always/damage)
[reskin] keys would have bound: trait — assassinate (assassin)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=condition often=at_will
[reskin] word match declined by the call: truth-aura, pack-tactics, blood-frenzy, assassinate — the key word does not mean the mechanic here
[reskin] closest refused: trait — "fear-aura" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: deals ongoing poison damage to a creature the vine is holding and heal)
[reskin] seat answered, but: the call said "Any creature Grappled or Restrained by the trailing vine takes Poison damage at the start of each of its own turns as th" is carried by "Sanguine Feeding", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: trait — the call was asked to write a trait for "Any creature Grappled or Restrained by the trailing vine takes Poison " and wrote no row of that kind (refused: "Sanguine Feeding" — it gives the creature Hit Points back on something no printed monster heals on (0 of 329) — print heals a monster at the start of its own turn, when it takes one named damage type, or when a creature dies; write one of those or leave the heal out) (it belongs in the description)
[reskin] seat asked again: trait — the first answer was refused ("Sanguine Feeding" — it gives the creature Hit Points back on something no printed monster heals on (0 of 329)); asking once more with the reason
[reskin] seat answered, but: the call said "Any creature Grappled or Restrained by the trailing vine takes Poison damage at the start of each of its own turns as th" is carried by "Sanguine Feeding", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("deals ongoing poison damage to a creature the vine is holding and heal") and wrote a trait instead: "Sanguine Feeding" -> Traits. While a creature it is grappling or restraining starts its turn, that creature takes 7 (2d6) Poison damage, and at the s
[reskin] authored row numbers: "Sanguine Feeding" — the call declared 1 number(s) promised
[reskin] seat landed on the second try: trait — "Sanguine Feeding" after ""Sanguine Feeding" — it gives the creature Hit Points back on something no print"
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Sanguine Feeding" ("Any creature Grappled or Restrained by the trailing vine takes Poison damage at the start of each of its own turns as the barbs pump venom into the held body, a [authored: the catalog held no shape for it]")
[reskin] sort: "2d6 poison at start of turn" — already on the sheet as "Sanguine Feeding" (Deals 2d6 poison at start of turn to grappled/restrained creature)
[reskin] credit check: 5 request(s) — 2 yes, 2 part, 1 no
[reskin] credit check reopened: "pulls 10 ft" — "Tendril" no longer answers it (the row stays); the call says the sheet does not do it: no pull or forced movement on hit
[reskin] repair: 1 clause(s) with no row — "pulls 10 ft"; one targeted call with the sheet as context
[reskin] authored trait refused: "Tendril" — "Tendril" is not an attack on this sheet — name one of: (none); the clause folds to description
[reskin] repair answer: attacks 0, saves 0, traits 0, reactions 0, answered [{"clause":"pulls 10 ft","row":"Tendril"}], unplaced []
[reskin] clause already answered: "pulls 10 ft" is carried by "Tendril" in different words — the call read the sheet and declined to answer it twice
[reskin] repair: the answer held no rows — the clauses stay unplaced
[reskin] weapons answered: Tendril = none
[reskin] speed by concept: added Climb 30 ft. — the concept's movement set decides
[reskin] languages held: None stands — INT 4 on a Plant speaks nothing, whatever the mind read said
[reskin] name-canon stands down: the path answered homebrew on "assassin vine that grapples on hit and p" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] typed row kept over the budget: Traits/"Sanguine Feeding" stays — it was written for the typed clause "2d6 poison at start of turn", and the budget limits only rows the engine invents
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Sanguine Feeding" [no template]
[reskin] ask vs row MISMATCH: "assassin vine" -> "Sneak Attack" — limit: asked at_will, row reads once_per_turn
[reskin] ask vs row ok: "grapples on hit" -> "Tendril" — limit at_will
[reskin] asked but unanswered: "pulls 10 ft" asked for at_will and no row binds the clause
[reskin] asked but unanswered: "restrained while grappled" asked for at_will and no row binds the clause
[reskin] asked but unanswered: "2d6 poison at start of turn" asked for start_of_turn/at_will and no row binds the clause
[reskin] lint: 0 findings
[reskin] name check asked: 2 row(s) the model named: "Tendril", "Sanguine Feeding"
[reskin] name check: "Tendril" promises other — no mismatch the engine can confirm
[reskin] name check: "Sanguine Feeding" promises healing — no mismatch the engine can confirm
[reskin] element expressed: Sanguine Feeding carries "poisoned thorns that pump venom while it feeds" — "While a creature it is grappling or restraining starts its turn, that creature t"
audit finding below confidence gate: Sneak Attack The bonus damage is a near-dead payload: it cannot trigger on either Tendril hit if the target is already Grappled (Advantage is irrelevant once a hit lands and no ally is present), so the vine almost never gets these extra dice.
audit finding below confidence gate: Cocoon The cocoon's ongoing Poison damage duplicates and largely supersedes what Sanguine Feeding already deals to the same restrained creature, making one of the two mechanically redundant.
audit finding below confidence gate: Cocoon The entry describes cocooning a creature it is grappling but never states whether the vine retains its Grapple or how the cocooned creature's escape DC works, leaving the cocooned state reachable only through the Grappled condition while giving no new escape for Blinded.
[reskin] audit: [Sanguine Feeding: The healing amount is keyed to d…at creature took since the end of its last turn"), Sanguine Feeding: The trait's only timing cue refe… "at the start of the trailing vine's next turn")]
[reskin] audit defect: Traits/"Sanguine Feeding" [model-written] high untrackable — The healing amount is keyed to damage taken over an open-ended lookback window with no defined anchor, so the GM cannot determine which Poison damage qualifies when multiple creatures are being fed on. — Key the healing to a single specified creature's damage, or cap it to damage dealt by this trait itself. (about: "regains Hit Points equal to half the Poison damage that creature took since the end of its last turn")
[reskin] audit defect: Traits/"Sanguine Feeding" [model-written] medium open_ended — The trait's only timing cue references a turn order with no turn defined for the vine before that start, and the 'since the end of its last turn' clause is left without a referent for the creature's own last turn. — State plainly what damage is counted and when, keyed to the vine's turn. (about: "at the start of the trailing vine's next turn")
[reskin] clause unresolved: "Sanguine Feeding" carries "Any creature Grappled or Restrained by the trailing vine", which matches no clause on the sheet — no coverage credit by id
[reskin] [gap] reels the target straight toward the vine instead of pushing it away — "When the trailing vine hits a Large or smaller creature with its Tendril, it can reel the target up to 10 feet straight toward itself; if the target is Grappled by the vine, this movement doesn't provoke Opportunity Attacks and the vine can drag it into difficult terrain or through the space of the vine's own tangle without penalty." — Sanguine Trailing Vine [seat: action [rider/on_hit/movement]] (closest offered: charge-push) [effect: movement] [menu: charge-push affliction contagion pounce isolation charge aggro-curse] [same-cell unoffered: hook-rider bolt-drag slowing-strike] [same-seat rejected: stunning-strike:cr-range hook-rider:engine-family life-drain:body-verdict snatch:engine-family bolt-restrain:role bolt-drag:role bolt-mark:role] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path homebrew
[reskin] done: "Sanguine Trailing Vine" — donor brute-5-grappler, CR 4
[reskin] ledger: 5 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 2 mismatch, 2 open (1 judged-not-done, 1 never-written)
[reskin] not statted: 3 listed — "pulls 10 ft" (open), "assassin vine" (part), "2d6 poison at start of turn" (part)
[harness] enrichment not run (0 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[judge] 5 request(s): 3 yes, 0 part, 2 no
[judge] "assassin vine" — no — missing: not an assassin vine; different plant/name [engine: mismatch (Sneak Attack)]
[judge] "grapples on hit" — yes (Tendril) [engine: answered (Tendril)]
[judge] "pulls 10 ft" — no — missing: pull 10 ft [engine: open]
[judge] "restrained while grappled" — yes (Tendril) [engine: open]
[judge] "2d6 poison at start of turn" — yes (Sanguine Feeding) [engine: mismatch (Sanguine Feeding)]
[harness] replay identical to 26-sanguine-trailing-vine.json
```

---

## 27. Vowbound Rider — CR 10

**Input:** `ghost knight, resistant to nonmagical weapons, lance attack does extra 3d8 on a charge, reaction to parry, frightens with a look`
**Donor:** lurker-5-phantom -> CR 10
**Signature:** library

### Block
```
Vowbound Rider

Medium Undead, Lawful Neutral

AC 14
Initiative +3 (13)

HP 142 (19d8 + 57)

Speed 5 ft., Fly 60 ft. (hover)

MOD
SAVE
STR
20
+5
+5
INT
12
+1
+1
MOD
SAVE
DEX
16
+3
+7
WIS
14
+2
+2
MOD
SAVE
CON
17
+3
+3
CHA
20
+5
+5

Skills Stealth +7

Resistances Bludgeoning, Piercing, Slashing

Immunities Poison; Charmed, Exhaustion, Grappled, Paralyzed, Petrified, Poisoned, Prone, Restrained

Senses darkvision 60 ft.; Passive Perception 12

Languages Common plus the languages it knew in life

CR 10 (XP 5,900; PB +4)

Traits

Great Weapon Master. When the rider hits a creature with its Lance, the attack deals an extra 4 damage.

Incorporeal Movement. The rider can move through other creatures and objects as if they were Difficult Terrain. It takes 5 (1d10) Force damage if it ends its turn inside an object.

Sunlight Sensitivity. While in sunlight, the rider has Disadvantage on ability checks and attack rolls.

Actions

Multiattack. The rider makes two Lance attacks. It can replace one attack with a use of Hollow Glare.

Lance. Melee Attack Roll: +9, reach 10 ft. 16 (2d10 + 5) Piercing damage plus 13 (3d8) Necrotic damage.

Hollow Glare. Wisdom Saving Throw: DC 17, one creature within 30 feet. Failure: 14 (4d6) Piercing damage, and the target has the Frightened condition until the end of its next turn.

Reactions

Parry. Trigger: The rider is hit by a melee attack roll while holding a weapon. Response: The rider adds 4 to its AC against that attack, possibly causing it to miss.

📁
Move to folder
👤
Create NPC
🔄
Regenerate
🗑️
Delete
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Sanguine Trailing Vine: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 26 taken name(s) the recording carried
[path] homebrew — title knight — "ghost knight, resistant to nonmagical weapons, lance attack does extra 3d8 on a " (call)
[route] lurker-phantom type=Undead mechanics=gaze — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | lurker-phantom: ✓ ("ghost knight") | lurker-phantom: key "ghost" (class body) | bane: the call says the GM named it — no "unless/except/only" in the words, so the quote below is the whole of the evidence | bane refused: "magical weapons" is not a damage type or a material the rules know
[concept] hints: phantom→style ✓ ("ghost knight, resistant to nonmagical we") | charger→style ✓ ("extra 3d8 on a charge")
[concept] resolve: archetype=lurker type=Undead typeFrom=the route call themes=grave/armed mind=sapient style=phantom energy=Necrotic mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: gaze
[concept] signature elements: spectral lance charge that skewers and chills [object] | parrying reaction with ghostly steel [behavior] | frightening hollow-visored glare [aura]
[concept] identity: The ghost knight is a duellist of the grave, opening with a thunderous lance charge down a corridor or through a wall it has no business crossing, the impact carrying a wave of necrotic cold. Every round after it circles at lance-length, spending its reaction to turn aside blades with a shimmer of spectral steel, and any foe who meets its visor is cowed by the hollow glare of a dead man's oath. It does not flee; it considers a fight a debt to be collected, and it toys with the living only long enough to make the lesson land.
[concept] lore: A knight who died with a sworn charge unfulfilled, bound to the field of that broken oath and condemned to ride it down forever until someone finishes the errand it could not.
[reskin] mind tier held: INT stays 12 against "ordinary" — the card's 12 is already ordinary
[reskin] mind tier held: WIS stays 14 against "capable" — the card's 14 is already capable
[reskin] mind tier: CHA 15 -> 20 — the call read this creature as formidable at CR 10
[reskin] donor: lurker-5-phantom -> CR 10
[reskin] seats: action <- "parrying reaction with ghostly steel" | trait <- "spectral lance charge that skewers and chills"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] named parts: Lance (slot) — the user's words, the engine's numbers
[reskin] energy rides the named weapon: "Lance" is a lance, so the blow stays Piercing and Necrotic rides it rather than folding into the blow (print: 11 of 53 weapon rows carry an energy rider)
[reskin] named parts landed: 1 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] features: Great Weapon Master (trait) — the feature table, no call
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the rider" — the call's own answer (kind), built from the name
[reskin] inline form: "the rider" — the model's own reading of the name
[reskin] save dc derived: DC 16 -> 17 (8 + PB 4 + the sheet's best 5) — no stat on the sheet reached it
[reskin] the sheet's declared ask: fear — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "ghost knight" -> has (descriptive), head | "resistant to nonmagical weapons" -> has (header) | "lance attack does extra 3d8 on a charge" -> has (mechanical) [asked: attack] [askMechanic: charge] | "reaction to parry" -> has (mechanical) [asked: on_being_hit/buff_self] [askMechanic: harden] | "frightens with a look" -> has (mechanical) [asked: condition] [askMechanic: fear]
[reskin] open asks handed to the idea call: "reaction to parry" [harden] · "frightens with a look" [fear] (1 descriptive head(s) withheld — the call is shown asks, not the creature)
[reskin] idea anchored: action — "When the knight hits a creature with its Lance, the target must make a" answers the GM's "frightens with a look"
[reskin] idea unanchored: trait — "The knight's hollow visor and spectral glare unnerve all who behold it" names none of the 2 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 36 of 36 answered; not true of this body: seal, wail, active-toll, random-ray, spew, snare-bolt, drain, zone-seed, blighted-ground, shell-withdraw, coating, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, warded-mending, mimicry, blurred-form, death-burst, hook-rider
[reskin] pick: "reaction to parry" — parry (exact); kept
[reskin] pick: "frightens with a look" — gaze-aura (exact); kept
[reskin] pick not tried: "frightens with a look" -> gaze-aura: every seat that could carry it is taken
[reskin] pick tried in a seat: trait — "reaction to parry" -> parry
[reskin] menu: taste stands down — action answers the GM's "frightens with a look", so role and style do not filter the menu (legality still does); 8 template(s) offered
[reskin] menu pruned: action — phase-slip (the sheet cannot render them)
[reskin] signature idea (action): "When the knight hits a creature with its Lance, the target must make a Wisdom saving throw or become Frightened of the rider until the end of its next turn." [rider/on_hit/condition] [family: mark] — menu: affliction, contagion, stunning-strike, charge-push, pounce, isolation, life-drain, charge (+ shelf: lure, ground-burst, pacify, escalating-dread, terror-pulse, slow-bolt, sensory-strike, delayed-brand, thrown-burst, gaze-single, execute, throw-retrieve, disarm, push-prone, thrown-burst-seed, curse-debt, reveal, wind-up, patient-defense, self-invisibility, focus, feint-slip, rampage, lay-on-hands, second-wind, aggro-curse, riposte, answering-strike)
[reskin] lead by this seat's own clause: action — "harden" from the clause this seat serves, not the sheet's "fear"
[reskin] composed candidates: none action — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does condition; leading: affliction (on_hit/condition), contagion (on_hit/condition), stunning-strike (on_hit/condition)
[reskin] keys would have bound: action — charge (charge, lance)
[reskin] classification handed to the fit call: mechanic=gaze shape=attack
[reskin] word match declined by the call: contagion, stunning-strike, pounce, life-drain — the key word does not mean the mechanic here
[reskin] closest refused: action — "affliction" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: a on-hit Wisdom save that leaves the target Frightened of the rider un)
[reskin] row refused — the name is taken: "Hollow Glare" collides with a row on this sheet and there is no other name for it (it carries no template name); the engine will not mint one
[reskin] strike not landed — the name is taken: "Hollow Glare" already names a row on this sheet and a strike carries no template name to fall back on; the seat is asked again rather than shipping two rows with one name
[reskin] seat authored nothing: action — the call was asked to write an action for "When the knight hits a creature with its Lance, the target must make a" and wrote no row of that kind
[reskin] seat asked again: action — the first answer was refused (you wrote no row of the kind asked for (an action)); asking once more with the reason
[reskin] authored row answers the GM: action — "Hollow Glare" was written for "frightens with a look", so it is NOT a free row and never competes for the free-row slot; the card ceiling still governs it
[reskin] seat authored the row: action — the call refused every template for no_fit ("a on-hit Wisdom save that leaves the target Frightened of the rider un") and wrote an action instead: "Hollow Glare" -> Actions. *Wisdom Saving Throw*: DC 17, one creature within 30 feet. *Failure:* The target has the Frightened condition until the 
[reskin] authored row numbers: "Hollow Glare" — the call declared (unanswered) number(s) promised
[reskin] seat landed on the second try: action — "Hollow Glare" after "you wrote no row of the kind asked for (an action)"
[reskin] value check: "Hollow Glare" EV 11.8 vs floor 15.6 (one attack of 2) — half a hit added: 14 (4d6) Piercing damage on a failed save — half of one 30-damage hit, the attack this row stands in place of; still under — needs a condition from the worth-an-attack list (logged)
[reskin] signature under the floor, and kept: "Hollow Glare" — the ladder could not lift it and nothing stands in, so the row the model wrote stays as written
[reskin] signature authored: no template — the seat wrote it -> Actions/"Hollow Glare" ("When the knight hits a creature with its Lance, the target must make a Wisdom saving throw or become Frightened of the rider until the end of its next turn. [authored: the catalog held no shape for it]")
[reskin] signature idea (trait): "reaction to parry" [reaction/on_being_hit/defense] — menu: parry
[reskin] lead by this seat's own clause: trait — "charge" from the clause this seat serves, not the sheet's "fear"
[reskin] menu ordered by the idea's stamps: trait — idea fires on_being_hit/does defense; leading: parry (on_being_hit/defense)
[reskin] classification handed to the fit call: mechanic=harden shape=buff_self when=on_being_hit
[reskin] pick kept on the GM's own words: trait — "parry" has no key-table verb, but the call quotes "reaction to parry" from the description
[reskin] pick accepted by the template step: trait — "reaction to parry" -> parry as "Parry" (Reactions)
[reskin] picked from the catalog: trait — "reaction to parry" -> parry as "Parry" (Reactions)
[reskin] seat default withheld: phantom owes gaze-aura by print, and the sheet still has 2 unanswered ask(s) of the GM's own — print carries zero traits on 126 of 329 blocks, so the slot stays empty rather than shipping shape-picked filler
[reskin] signature template (trait): parry -> Reactions/"Parry" ("a reaction that adds its proficiency bonus to AC against a melee attack roll tha [shape fit, no verb match]")
[reskin] credit check: 3 request(s) — 2 yes, 1 part, 0 no
[reskin] weapons answered: Lance = lance
[reskin] weapon dice follow the weapon: the GM's "Lance" is a lance (d10) — "18 (3d8 + 5)" becomes "16 (2d10 + 5)"
[reskin] weapon reach follows the weapon: the GM's "Lance" is a lance — reach 5 ft becomes 10 ft
[reskin] languages by mind: "None" -> "Common plus the languages it knew in life" (sapient)
[reskin] immunities stamped for type: Undead + donor suite -> Poison; Charmed, Exhaustion, Grappled, Paralyzed, Petrified, Poisoned, Prone, Restrained
[reskin] resistances derived: Bludgeoning, Piercing, Slashing
[reskin] name-canon stands down: the path answered homebrew on "ghost knight, resistant to nonmagical we" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] multiattack replacement clause: It can replace one attack with a use of Hollow Glare.
[reskin] ask vs row ok: "reaction to parry" -> "Parry" — placed by the pick
[reskin] lint: 0 findings
[reskin] audit sees the ask: 2 row(s) shown with the clause they were written for
[reskin] name check asked: 1 row(s) the model named: "Hollow Glare"
[reskin] name check: "Hollow Glare" promises condition (Frightened) — no mismatch the engine can confirm
[reskin] audit: [Lance: The GM asked for the 3d8 extra damage on a …) Piercing damage plus 13 (3d8) Necrotic damage")]
[reskin] audit defect: Actions/"Lance" [model-written] medium undelivered — The GM asked for the 3d8 extra damage on a charge, but the Lance delivers the Necrotic payload unconditionally on every hit, so the charge fiction is undelivered and the bonus is not tied to any movement. — Make the extra Necrotic damage conditional on the rider having moved toward the target before the attack, in place of a flat rider. (about: "16 (2d10 + 5) Piercing damage plus 13 (3d8) Necrotic damage")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] done: "Vowbound Rider" — donor lurker-5-phantom, CR 10
[reskin] ledger: 3 ask(s) — 3 answered (3 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] ledger facts: 3 typed fact(s) — 3 the sheet agrees with, 0 it does not
[reskin] not statted: 1 listed — "lance attack does extra 3d8 on a charge" (part)
[harness] enrichment not run (1 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[judge] 3 request(s): 2 yes, 1 part, 0 no
[judge] "lance attack does extra 3d8 on a charge" — part (Lance) — missing: the 3d8 is unconditional, not tied to a charge [engine: answered (Great Weapon Master)]
[judge] "reaction to parry" — yes (Parry) [engine: answered (Parry)]
[judge] "frightens with a look" — yes (Hollow Glare) [engine: answered (Hollow Glare)]
[harness] replay identical to 27-vowbound-rider.json
```

---

## 28. Madame Zolga — CR 8

**Input:** `name: Madame Zolga | fortune teller. legendary actions: 3. can reroll one attack against her per round. casts hold person and mirror image. immune to charm | role: caster`
**Donor:** caster-6 -> CR 8
**Signature:** library

### Block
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

	

20 (+5)

	

12 (+1)

	

11 (+0)

Skills: 

Arcana +8, Perception +4

Saving Throws: 

INT +8, WIS +4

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

Misty Step (3/Day) (Bonus Action).Madame Zolga casts Misty Step, using the same spellcasting ability as Spellcasting.
Protective Magic (3/Day) (Reaction).When Madame Zolga is hit by an attack roll, Madame Zolga casts Shield in response, gaining a +5 bonus to AC until the start of its next turn, including against the triggering attack.
Fortune Refuses (Reaction).When a creature Madame Zolga can see hits it with an attack roll, the attacker rerolls the attack roll and must use the new roll.

Actions
Multiattack: Madame Zolga makes three Arcane Burst attacks.
Arcane Burst: Melee or Ranged Spell Attack: +8 to hit, reach 5 ft. or range 120 ft., one target. Hit: 12 (2d6 + 5) force damage.
Spellcasting: Madame Zolga casts one of the following spells, using Intelligence as the spellcasting ability (spell save DC 16): - At will: Detect Magic, Light, Mage Armor, Mage Hand, Prestidigitation
2/day each: Fireball, Invisibility
1/day each: Cone of Cold, Fly, Hold Person, Mirror Image

Missing from this sheet: “legendary actions: 3”.
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Vowbound Rider: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 27 taken name(s) the recording carried
[path] class_npc — class mage — "fortune teller" (call)
[route] caster (artillery) type=Humanoid mechanics=none — casts: on the GM's own words "casts hold person and mirror image" | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | caster-binder: ✓ ("casts hold person and mirror image") | brute-grappler: the call read "hold" as not meaning that mechanic here — no override | caster-binder -> caster: the concept's VERB outranks the noun (key "casts", class verb) | caster: key "casts" (class verb)
[concept] name: "Madame Zolga" — the Name field, beside a description; the field is the fact, the call is not asked
[concept] resolve: archetype=caster type=Humanoid typeFrom=the route call themes=beguiling/uncanny mind=sapient style=— energy=Psychic mix=energy identity=✓ lore=✓
[concept] name: provided "Madame Zolga"
[concept] mechanics: none claimed
[concept] signature elements: rerolling an attack against her — fate refuses the strike [behavior] | mirror image as a deck of false selves [behavior] | the fortune teller's table and cards [object]
[concept] identity: Madame Zolga opens by letting the marks come to her — mirror images peeling off her like bad cards while she reads their fates and drops a hold person on the one who looks most dangerous. Every round after she keeps her distance, punishing the party with fate-bending accuracy while her duplicates soak the blows, and once per round she snatches a hit out of the air and rerolls it, because that strike was never in the cards. Cornered and bloodied, she does not flee; she turns cold and surgical, spending her legendary actions to fix the odds against whoever wounded her, certain she has already seen how this ends.
[concept] lore: Madame Zolga sold her true fortune to something that answers only when the cards are cut, and now she wanders the fairgrounds and back alleys telling paying customers a future she has already arranged for them.
[reskin] energy withheld: Psychic on a Humanoid with no Psychic in the concept's own words (fixed phrases read first)
[reskin] [path] class body: the mage stands on the Mage — the class's own print block, nearest CR 8
[reskin] print canon array: STR 9, DEX 14, CON 11, INT 20, WIS 12, CHA 11 — the Mage's, INT fitted to +8
[reskin] donor: caster-6 -> CR 8
[reskin] seats: action <- "rerolling an attack against her — fate refuses the strike" | trait <- "the fortune teller's table and cards"
[reskin] [path] decides: class_npc on the Mage · class mage (the matcher would have said homebrew)
[reskin] print canon: "Madame Zolga — fortune teller. legendary actions: 3. can reroll one attack against her per round. casts hold person and mirror image. immune to charm" heads on the Mage — print's rows ride along; the seat stays
[reskin] repair round 1: 1 defect(s) — "Fate Card" deals Psychic on a Humanoid whose concept names no Psychic — a name is not a warrant; use a physical type
[reskin] class kit: Protective Magic — the sheet already carries it, so the mage kit adopts that row: the cap may no longer read it as filler
[reskin] class kit: mage — "fortune teller": nothing to add — the sheet already answers it
[reskin] proper noun: "Madame Zolga" — the Name field is a person, not a kind (no print match, no article in the words)
[reskin] inline declared: "Madame Zolga" — the call's own answer (person), built from the name
[reskin] energy withheld on a base row: "Fate Card" Psychic -> Piercing (the body's physical type; a Humanoid deals no Psychic its concept never gave it)
[reskin] control spell gated to daily — Hold Person (level 2 control at will is print's CR 13+ shape; at CR 8 it is 1/Day)
[reskin] spell DC coherence: DC 15 -> 16 off Intelligence 20 (the stat makes the attack rolls)
[reskin] save dc derived: DC 15 -> 16 (8 + PB 3 + Intelligence's 5) — no stat on the sheet reached it
[reskin] the sheet's declared ask: charm — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] lacks refused: "immune to charm" names no absence — nothing in it takes anything away
[reskin] clauses: "Madame Zolga — fortune teller" -> has (descriptive), head | "legendary actions: 3" -> has (mechanical) [asked: once_per_turn] | "can reroll one attack against her per round" -> has (mechanical) [asked: on_being_hit/once_per_turn/resist] [askMechanic: resist] | "casts hold person and mirror image" -> has (mechanical) [asked: at_will/condition] [askMechanic: snare] | "immune to charm" -> has (header)
[reskin] open asks handed to the idea call: "legendary actions: 3" · "can reroll one attack against her per round" [resist] · "casts hold person and mirror image" [snare] (1 descriptive head(s) withheld — the call is shown asks, not the creature)
[reskin] idea anchored: action — "When Madame Zolga is hit by an attack roll, she may force the attacker" answers the GM's "can reroll one attack against her per round"
[reskin] idea unanchored: trait — "Madame Zolga has read the fates of those she fights; each creature she" names none of the 3 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 34 of 34 answered; not true of this body: snare, zone, seal, active-toll, random-ray, spew, snare-bolt, herd, drain, zone-seed, blighted-ground, rally, phase-slip, false-appearance, absorption, bloodied-burst, resonant-body, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, uncanny-sense, marking-light, sealed-body, warded-mending, mimicry, gaze-aura, death-burst, kill-denial
[reskin] pick: "legendary actions: 3" — none (none); not acted on: no template — missing: no template grants legendary actions or their count
[reskin] pick: "can reroll one attack against her per round" — turn-of-fate (exact); kept
[reskin] pick: "casts hold person and mirror image" — none (none); not acted on: no template — missing: Spellcasting row already casts Hold Person and Mirror Image
[reskin] pick tried in a seat: action — "can reroll one attack against her per round" -> turn-of-fate
[reskin] signature idea (action): "can reroll one attack against her per round" [reaction/on_being_hit/defense] — menu: turn-of-fate
[reskin] lead by this seat's own clause: action — "resist" from the clause this seat serves, not the sheet's "charm"
[reskin] menu ordered by the idea's stamps: action — idea fires on_being_hit/does defense; leading: turn-of-fate (on_being_hit/defense)
[reskin] classification handed to the fit call: mechanic=resist shape=resist when=on_being_hit often=once_per_turn
[reskin] pick kept on the GM's own words: action — "turn-of-fate" has no key-table verb, but the call quotes "can reroll one attack against her per round" from the description
[reskin] pick accepted by the template step: action — "can reroll one attack against her per round" -> turn-of-fate as "Fortune Refuses" (Reactions)
[reskin] picked from the catalog: action — "can reroll one attack against her per round" -> turn-of-fate as "Fortune Refuses" (Reactions)
[reskin] signature template: turn-of-fate -> Reactions/"Fortune Refuses" ("an attack hitting her is rerolled by the attacker, letting fortune refuse the st [shape fit, no verb match]")
[reskin] signature idea (trait): "Madame Zolga has read the fates of those she fights; each creature she hits with a Fate Card has its fate marked until the end of her next turn, and while marked it takes a penalty to saving throws against her spells as its fortune turns against it." [trait/always/condition] [family: mark] — menu: phobia, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, shielded-mind, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura, blurred-form, berserk
[reskin] verb gate stands down: trait — no template shares a verb, but 2 template(s) whose declared stamps match the idea (always/condition): phobia, berserk; the declared data is the warrant and the call is worth making
[reskin] composed candidates: none trait — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does condition; leading: phobia (always/condition), berserk (always/condition), bloodied-fury (always/defense)
[reskin] classification handed to the fit call: often=once_per_turn
[reskin] word match declined by the call: fear-aura, truth-aura, shielded-mind, relic-object — the key word does not mean the mechanic here
[reskin] closest refused: trait — "blurred-form" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: lets her force a reroll of one attack against her each round)
[reskin] clause already answered: "Madame Zolga — fortune teller" is carried by "Fortune Refuses" — the seat read the sheet and declined to write a second row for it
[reskin] seat authored nothing: trait — the call was asked to write a trait for "Madame Zolga has read the fates of those she fights; each creature she" and wrote no row of that kind (refused: "Fortune Refuses" — the call counts 1 number(s) the row promises and only 0 are written — a promised amount, area or bonus with no number cannot be run) (it belongs in the description)
[reskin] seat asked again: trait — the first answer was refused ("Fortune Refuses" — the call counts 1 number(s) the row promises and only 0 are written — a promised amount, a); asking once more with the reason
[reskin] clause already answered: "Madame Zolga — fortune teller" is carried by "Fortune Refuses" — the seat read the sheet and declined to write a second row for it
[reskin] seat authored the row: trait — the call refused every template for no_fit ("lets her force a reroll of one attack against her each round") and wrote a trait instead: "Fortune Refuses" -> Traits. A creature is hit by a Fate Card, the creature's fate is marked until the end of Madame Zolga's next turn, and while mar
[reskin] authored row numbers: "Fortune Refuses" — the call declared 1 number(s) promised
[reskin] seat landed on the second try: trait — "Fortune Refuses" after ""Fortune Refuses" — the call counts 1 number(s) the row promises and only 0 are "
[reskin] free signature row: "Fortune Refuses" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] seat takes its clause: "Fortune Refuses" is HANDED "legendary actions: 3" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] trait declined — the name is taken: "Fortune Refuses" already names a row on this sheet and there is no other name for it (it carries no template name); the engine will not mint one, so the row leaves and the fallback stands in
[reskin] sort: "legendary actions: 3" — needs a row (legendary actions, no ability covers it)
[reskin] sort: "casts hold person and mirror image" — already on the sheet as "Spellcasting" (Spellcasting lists Hold Person and Mirror Image)
[reskin] credit check: 3 request(s) — 1 yes, 1 part, 1 no
[reskin] repair: 1 clause(s) with no row — "legendary actions: 3"; one targeted call with the sheet as context
[reskin] repair answer: attacks 0, saves 0, traits 0, reactions 0, answered [], unplaced ["description:legendary actions: 3"]
[reskin] clause answered in prose: "legendary actions: 3" — the call read the sheet and judged it description, not a row; the words reach the description instead
[reskin] repair: the answer held no rows — the clauses stay unplaced
[reskin] weapons answered: Fate Card = none
[reskin] print canon alignment: Neutral Evil -> Neutral — the Mage's (the Kobold printed Chaotic Neutral — the critic's second species read)
[reskin] print canon languages: "Common" -> "Common and any three languages" — the Mage's
[reskin] print canon attack: "Fate Card" -> "Arcane Burst" — the Mage's own row
[reskin] print canon: spell list — the GM named Hold Person and Mirror Image; added at 1/Day Each, 1/Day Each beside the Mage's own
[reskin] print canon row: Actions/Spellcasting — print's own list replaces the chassis's
[reskin] print canon row: Bonus Actions/Misty Step (3/Day) — the Mage's own
[reskin] free-row budget by card size: CR 8 sits in band 6-9, where print runs 3-5 rows (p20-p90, Multiattack excluded); this card already carries 5 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] asked but unanswered: "legendary actions: 3" asked for once_per_turn and no row binds the clause
[reskin] ask vs row ok: "can reroll one attack against her per round" -> "Fortune Refuses" — placed by the pick
[reskin] asked but unanswered: "casts hold person and mirror image" asked for at_will and no row binds the clause
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] name check asked: 1 row(s) the model named: "Fortune Refuses"
[reskin] name check: "Fortune Refuses" promises protection — no mismatch the engine can confirm
audit finding below confidence gate: Fortune Refuses The trigger fires after the hit is already resolved, but the attacker is forced to reroll and keep the new roll with no stated timing for when the reroll is applied relative to damage or other on-hit effects, so the GM must improvise whether the original hit's consequences stand.
audit finding below confidence gate: Fortune Refuses As an unlimited, no-cost reaction that can fire on every attack against her each round, the row competes with Protective Magic for the same reaction slot while making the fortune-teller's signature defense passive and automatic rather than a meaningful choice.
[reskin] audit: nothing flagged
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] clause id by substring: "Protective Magic (3/Day)" carries "fortune teller" which is not a whole clause — the seat surgery cut it; resolved to cl_1bqoqq7
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 0 of 0 · path class_npc
[reskin] header clause: immune to Charmed — "immune to charm"
[reskin] done: "Madame Zolga" — donor caster-6, CR 8
[reskin] ledger: 3 ask(s) — 2 answered (1 by receipt or anchor, 0 handed, 1 by the sort), 0 mismatch, 1 open (1 never-written)
[reskin] ledger facts: 1 typed fact(s) — 1 the sheet agrees with, 0 it does not
[reskin] not statted: 2 listed — "legendary actions: 3" (open), "can reroll one attack against her per round" (part)
[reskin] 2014 conversion: one lint-gated call — both printings saved
[harness] enrichment not run (3 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
!! [ENRICHMENT] Failed to enrich Madame Zolga: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[judge] 3 request(s): 2 yes, 0 part, 1 no
[judge] "legendary actions: 3" — no — missing: no legendary actions [engine: open]
[judge] "can reroll one attack against her per round" — yes (Fortune Refuses) [engine: answered (Fortune Refuses)]
[judge] "casts hold person and mirror image" — yes (Spellcasting) [engine: answered (Spellcasting)]
[harness] replay identical to 28-madame-zolga.json
```

---

## 29. Slagbound Crucible — CR 5

**Input:** `golem that explodes when it dies, 30 ft radius, 6d6 fire, dex save half`
**Donor:** brute-5-juggernaut -> CR 5
**Signature:** library

### Block
```
Slagbound Crucible

Large Construct, Unaligned

AC 14
Initiative -1 (9)

HP 102 (12d10 + 36)

Speed 30 ft.

MOD
SAVE
STR
16
+3
+6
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

Skills Athletics +6, Perception +3

Immunities Fire, Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned

Senses darkvision 60 ft.; Passive Perception 13

Languages Understands the languages of its creator but can't speak

CR 5 (XP 1,800; PB +3)

Traits

Death Burst. The crucible explodes when it dies. Dexterity Saving Throw: DC 14, each creature in a 10-foot Emanation originating from the crucible. Failure: 9 (2d8) Fire damage. Success: Half damage.

Fire Absorption. Whenever the crucible is subjected to Fire damage, it takes no damage and instead regains a number of Hit Points equal to the Fire damage dealt.

Immutable Form. The crucible can't shape-shift.

Magic Resistance. The crucible has Advantage on saving throws against spells and other magical effects.

Actions

Multiattack. The crucible makes two Fist attacks.

Fist. Melee Attack Roll: +6, reach 5 ft. 16 (3d8 + 3) Bludgeoning damage.

Furnace Rupture (Recharge 5-6). Dexterity Saving Throw: DC 14, each creature in a 10-foot Emanation originating from the crucible. Failure: 24 (7d6) Fire damage. Success: Half damage.

📁
Move to folder
👤
Create NPC
🔄
Regenerate
🗑️
Delete

Missing from this sheet: “30 ft radius”, “6d6 fire”.
```

### Trace
```
[harness] restored 28 taken name(s) the recording carried
[path] homebrew — "golem that explodes when it dies, 30 ft radius, 6d6 fire, dex save half" (call)
[route] brute-juggernaut type=Construct mechanics=aura, breath — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-juggernaut: ✓ ("golem") | brute-juggernaut: no line key in the words — the model's read of its quote
[concept] hints: golem→canon ✓ ("golem that explodes when it dies")
[concept] resolve: archetype=brute type=Construct typeFrom=the route call themes=forged/elemental mind=mindless style=juggernaut energy=Fire mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: aura, breath
[concept] signature elements: death-rupture detonation in flame [behavior] | furnace-heart core [body] | sealed iron plating [body]
[concept] identity: A hulking iron-jointed construct that wades into the thickest knot of foes and grinds them down with crushing blows, saving its ruinous death for the moment it is surrounded — its furnace-heart overloading and detonating in a bloom of flame that leaves nothing standing near its shattered carcass. It does not retreat, does not negotiate, and cannot be reasoned out of its final eruption; every killing blow a foe lands simply arms the blast. Its maker's orders are the only voice it hears, and the last of them is always to die where it does the most damage.
[concept] lore: Forged in the deep foundries of a dying artificer cult, the cinder-golem is a walking crucible whose only remaining instruction is to deliver its furnace-heart to the enemy line — a suicide soldier that considers its own destruction a weapon.
[reskin] mind tier held: INT stays 6 against "feeble" — the call read this creature as mindless, and the card's 6 is already that dim
[reskin] mind tier held: WIS stays 10 against "ordinary" — the card's 10 is already ordinary
[reskin] mind tier held: CHA stays 4 against "feeble" — the card's 4 is already feeble
[reskin] donor: brute-5-juggernaut -> CR 5
[reskin] seats: action <- "death-rupture detonation in flame" | trait <- "furnace-heart core"
[reskin] [path] decides: homebrew (the matcher would have said twist Flesh Golem)
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the crucible" — the call's own answer (kind), built from the name; the rules would have said "Crucible"
[reskin] inline on stamped rows: "Crucible" -> "the crucible" on 0 rows — they were written before the name's form was settled
[reskin] inline form: "the crucible" — the model's own reading of the name
[reskin] save dc derived: DC 15 -> 14 (8 + PB 3 + the sheet's best 3) — no stat on the sheet reached it
[reskin] the sheet's declared ask: burst — the route call's one answer for the whole concept
[reskin] alignment by mind: "Neutral" -> Unaligned — a Construct the call reads as mindless at INT 6 holds no ethics (owner's ruling, 2026-11-15)
[reskin] lacks asked: nothing taken away
[reskin] the clause is its own quote: limit "once_per_fight" stands on "explodes when it dies" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "golem" -> has (descriptive), head | "explodes when it dies" -> has (mechanical) [asked: on_death/once_per_fight/save_area] [askMechanic: burst] | "30 ft radius" -> has (mechanical) [asked: save_area] [askMechanic: burst] | "6d6 fire" -> has (mechanical) [asked: save_area] [askMechanic: burst] | "dex save half" -> has (mechanical) [asked: save_area] [askMechanic: burst]
[reskin] open asks handed to the idea call: "explodes when it dies" [burst] · "30 ft radius" [burst] · "6d6 fire" [burst] · "dex save half" [burst] (1 descriptive head(s) withheld — the call is shown asks, not the creature)
[reskin] idea anchored: action — "When the crucible is destroyed, its furnace-heart ruptures: each creat" answers the GM's "explodes when it dies"
[reskin] idea unanchored: trait — "The crucible's iron shell runs furnace-hot from its core. Whenever a c" names none of the 4 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 32 of 32 answered; not true of this body: shield-bash, active-toll, random-ray, herd, drain, shell-withdraw, rally, false-appearance, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, noxious-aura, uncanny-sense, relic-object, warded-mending, mimicry, gaze-aura, hook-rider, life-drain
[reskin] pick: "explodes when it dies" — death-burst (exact); kept
[reskin] pick: "30 ft radius" — death-burst (partial); not acted on: called partial, not exact — missing: 30 ft radius; death-burst's fixed area is a 10-foot Emanation
[reskin] pick: "6d6 fire" — death-burst (partial); not acted on: called partial, not exact — missing: 6d6 fire damage (damage type and dice can be filled, but the burst area is fixed)
[reskin] pick: "dex save half" — death-burst (exact); not acted on: "death-burst" was already kept for an earlier request
[reskin] pick tried in a seat: trait — "explodes when it dies" -> death-burst
[reskin] menu: taste stands down — action answers the GM's "explodes when it dies", so role and style do not filter the menu (legality still does); 18 template(s) offered
[reskin] signature idea (action): "When the crucible is destroyed, its furnace-heart ruptures: each creature within a 30-foot radius is caught in a bloom of flame and molten slag, making a Dexterity saving throw and taking 6d6 Fire damage on a failure, or half as much on a success." [action/once_per_fight/damage] [family: nova] — menu: leap, throw-retrieve, ground-burst, spew, escalating-dread, terror-pulse, push-prone, thrown-burst-seed, wind-up, trample, execute, lure, pacify, slow-bolt, sensory-strike, disarm, curse-debt, reveal (+ shelf: delayed-brand, second-wind, aggro-curse, self-invisibility, focus, coating, rampage, patient-defense, lay-on-hands, feint-slip, answering-strike, riposte, stunning-strike, charge-push, pounce, isolation, charge)
[reskin] composed candidates: none action — the nova family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — burst: throw-retrieve, ground-burst, thrown-burst-seed
[reskin] menu ordered by the idea's stamps: action — idea fires once_per_fight/does damage; leading: throw-retrieve (always/damage), ground-burst (save/damage), thrown-burst-seed (save/damage)
[reskin] keys would have bound: action — thrown-burst-seed (explode)
[reskin] classification handed to the fit call: mechanic=aura, breath shape=save_area when=on_death often=once_per_fight
[reskin] word match declined by the call: throw-retrieve, thrown-burst-seed, execute — the key word does not mean the mechanic here
[reskin] pick kept on the GM's own words: action — "ground-burst" has no key-table verb, but the call quotes "golem that explodes when it dies ft radius d fire dex save half" from the description
[reskin] value check: "Furnace Rupture (Recharge 5-6)" EV 18.6 vs floor 18.8 (the whole Multiattack (2 attacks)) — dice 17 → 19 (nova budget); priced at the floor: dice 19 → 24 (the cap binds; the cap is the price)
[reskin] signature template: ground-burst -> Actions/"Furnace Rupture (Recharge 5-6)" ("when the crucible is destroyed, its furnace-heart ruptures and each creature wit [shape fit, no verb match]")
[reskin] signature idea (trait): "explodes when it dies" [trait/always/damage] — menu: death-burst
[reskin] declared mechanic leads the menu: trait — burst: death-burst
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does damage; leading: death-burst (always/damage)
[reskin] keys would have bound: trait — death-burst (explode, die)
[reskin] classification handed to the fit call: mechanic=burst shape=save_area when=on_death often=once_per_fight
[reskin] pick declined: trait — the template step refused "death-burst" for "explodes when it dies" (no_fit: a burst that reaches 30 feet rather than a locked 10-foot emanation); the seat is fitted with its invented idea as before
[reskin] signature idea (trait): "The crucible's iron shell runs furnace-hot from its core. Whenever a creature Grapples it or hits it with a melee weapon while within reach, it can choose to vent a jet of scalding fire at that creature, which must make a Dexterity saving throw or take Fire damage. It knows no pain and can never be made to let go of a target by the heat it gives off." [trait/always/damage] [family: body-reaction] — menu: phobia, energy-aura, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, marking-light, undead-fortitude, truth-aura, fear-aura, death-burst, kill-denial, assassinate (+ shelf: heated-body, absorption, bloodied-burst, resonant-body, weapon-lodge)
[reskin] composed candidates on the menu: trait — composed:body-reaction:damage:t0, composed:body-reaction:damage:t1, composed:body-reaction:damage:t2 (the body-reaction family's options, built before the call looks)
[reskin] declared mechanic leads the menu: trait — burst: death-burst
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does damage; leading: death-burst (always/damage), blood-frenzy (always/damage), pack-tactics (always/damage)
[reskin] keys would have bound: trait — death-burst (explode, die)
[reskin] classification handed to the fit call: mechanic=aura, breath shape=save_area when=on_death often=once_per_fight
[reskin] word match declined by the call: heated-body, energy-aura, composed:body-reaction:damage:t0, composed:body-reaction:damage:t1, composed:body-reaction:damage:t2, resonant-body — the key word does not mean the mechanic here
[reskin] signature template (trait): death-burst -> Traits/"Death Burst" ("The creature explodes when it dies, damaging each creature in the area with Fire [verb: explode:concept, die:concept]")
[reskin] sort: "explodes when it dies" — already on the sheet as "Death Burst" (ability is the on-death explosion)
[reskin] sort: "30 ft radius" — needs a row (Death Burst uses 10 ft, typed says 30 ft)
[reskin] sort: "6d6 fire" — needs a row (Death Burst uses 2d8, not 6d6)
[reskin] sort: "dex save half" — already on the sheet as "Death Burst" (Dex save half is implemented)
[reskin] credit check: 4 request(s) — 2 yes, 0 part, 2 no
[reskin] pick at the catch-up point: "30 ft radius" -> death-burst (partial) — not placed: the template is already on the sheet; the request goes to the catch-up call
[reskin] pick at the catch-up point: "6d6 fire" -> death-burst (partial) — not placed: the template is already on the sheet; the request goes to the catch-up call
[reskin] repair: 2 clause(s) with no row — "30 ft radius", "6d6 fire"; one targeted call with the sheet as context
[reskin] repair answer: attacks 0, saves 0, traits 0, reactions 0, answered [], unplaced ["description:30 ft radius","description:6d6 fire"]
[reskin] clause answered in prose: "30 ft radius" — the call read the sheet and judged it description, not a row; the words reach the description instead
[reskin] clause answered in prose: "6d6 fire" — the call read the sheet and judged it description, not a row; the words reach the description instead
[reskin] repair: the answer held no rows — the clauses stay unplaced
[reskin] weapons answered: Fist = none
[reskin] languages by body: a trap-line Construct with no voice in the concept
[reskin] absorption re-keyed: Lightning -> Fire (the donor organ obeys the concept energy)
[reskin] element immunity: Fire — the call read this creature's energy as Fire and print gives a body of its element immunity to it (Winter Wolf, Hell Hound, Remorhaz: 8 of 8 immune, 0 resistant); its melee rows stay physical
[reskin] element immunity: Fire (merged into the header write)
[reskin] immunities stamped for type: Construct -> Fire, Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned
[reskin] name-canon stands down: the path answered homebrew on "golem that explodes when it dies, 30 ft " and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] free-row budget by card size: CR 5 sits in band 3-5, where print runs 2-5 rows (p20-p90, Multiattack excluded); this card already carries 6 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] row binds its clause: "Death Burst" answers "explodes when it dies" — the keys it matched came from that clause, so the coverage credit has a receipt
[reskin] ask vs row MISMATCH: "explodes when it dies" -> "Death Burst" — limit: asked once_per_fight, row reads at_will
[reskin] lint: 0 findings
[reskin] name check asked: 2 row(s) the model named: "Fist", "Furnace Rupture"
[reskin] name check: "Fist" promises damage, says damage ("Fist", Bludgeoning) — no mismatch the engine can confirm
[reskin] name check: "Furnace Rupture" promises damage, says damage ("Rupture", Fire) — no mismatch the engine can confirm
[reskin] audit: [Death Burst: The GM asked for a 30 ft radius explo…10-foot Emanation originating from the crucible"), Death Burst: The death explosion is the creature's… the GM requested. (about: "9 (2d8) Fire damage"), Furnace Rupture (Recharge 5-6): Furnace Rupture de…* 24 (7d6) Fire damage. *Success:* Half damage.")]
[reskin] audit defect: Traits/"Death Burst" [catalog] high undelivered — The GM asked for a 30 ft radius explosion, but the burst is a 10-foot Emanation, so the signature death effect does not deliver the requested area. — Widen the Death Burst emanation to 30 feet to match the requested explosion radius. (about: "each creature in a 10-foot Emanation originating from the crucible")
[reskin] audit defect: Traits/"Death Burst" [catalog] high undelivered — The death explosion is the creature's selling point but deals only 2d8 in a 10-foot area, which the GM asked to be 6d6, so the signature payload is far weaker than promised. — Raise the Death Burst damage to the 6d6 the GM requested. (about: "9 (2d8) Fire damage")
[reskin] audit defect: Actions/"Furnace Rupture" [catalog] medium weak — Furnace Rupture deals more damage in the same 10-foot emanation than the creature's Death Burst, so a chunk of its intended death payload is outperformed by a Recharge action that stays available while alive. — Reassign or reduce the recharge damage so the death explosion remains the creature's signature fire event. (about: "*Dexterity Saving Throw*: DC 14, each creature in a 10-foot Emanation originating from the crucible. *Failure:* 24 (7d6) Fire damage. *Success:* Half damage.")
[reskin] seed share: 0 of 2 signature row(s) came from a seed — the sameness metric
[reskin] signature tally: 2 seat(s) -> 2 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] done: "Slagbound Crucible" — donor brute-5-juggernaut, CR 5
[reskin] ledger: 4 ask(s) — 1 answered (0 by receipt or anchor, 0 handed, 1 by the sort), 1 mismatch, 2 open (2 never-written)
[reskin] not statted: 2 listed — "30 ft radius" (open), "6d6 fire" (open)
[harness] enrichment not run (0 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[judge] 4 request(s): 2 yes, 2 part, 0 no
[judge] "explodes when it dies" — yes (Death Burst) [engine: mismatch (Death Burst)]
[judge] "30 ft radius" — part (Death Burst) — missing: 10-foot radius instead of 30 ft [engine: open]
[judge] "6d6 fire" — part (Furnace Rupture) — missing: 7d6 fire, not 6d6 [engine: open]
[judge] "dex save half" — yes (Death Burst) [engine: answered (Death Burst)]
[harness] replay identical to 29-slagbound-crucible.json
```

---

## 30. Cliffwing Outrider — CR 9

**Input:** `wyvern rider knight, mounted, lance and shield, wyvern has the stinger`
**Donor:** skirmisher-8-mounted -> CR 9 (invented — no printed peer)
**Signature:** library

### Block
```
Cliffwing Outrider

Large Dragon, Unaligned

AC 17
Initiative +0 (10)

HP 136 (16d10 + 48)

Speed 30 ft., Fly 80 ft. (hover)

MOD
SAVE
STR
19
+4
+4
INT
5
-3
-3
MOD
SAVE
DEX
10
+0
+4
WIS
12
+1
+5
MOD
SAVE
CON
16
+3
+3
CHA
6
-2
-2

Skills Perception +5, Stealth +4

Senses Passive Perception 15

Languages Common

CR 9 (XP 5,000; PB +4)

Traits

Mounted. The outrider is always mounted on a large flying steed; while mounted, it can direct its steed to move up to its Speed without using an action, and the outrider has Advantage on saving throws made to avoid being dismounted.

Venomous Hide. A creature that hits the outrider with a melee attack while within 5 feet of it has the Poisoned condition until the end of its next turn.

Great Weapon Master. When the outrider hits a creature with its Lance, the attack deals an extra 4 damage.

Actions

Multiattack. The outrider makes three attacks, using Lance or Stinger in any combination.

Lance. Melee Attack Roll: +8, reach 10 ft. 20 (3d10 + 4) Piercing damage. If the outrider moved at least 20 feet in a straight line toward the target immediately before the hit, the target takes an extra 9 (2d8) Piercing damage and, if it is Large or smaller, has the Prone condition. If the target already has the Prone condition, the outrider pulls the target up to 10 feet straight toward itself.

Stinger. Melee Attack Roll: +8, reach 5 ft. 22 (4d8 + 4) Piercing damage, and the target has the Poisoned condition until the end of its next turn.

📁
Move to folder
👤
Create NPC
🔄
Regenerate
🗑️
Delete
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Slagbound Crucible: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 29 taken name(s) the recording carried
[path] twist — Wyvern (is) — class fighter — "wyvern" (call)
[route] skirmisher-mounted type=Humanoid mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | skirmisher-mounted: ✓ ("wyvern rider knight, mounted") | skirmisher-mounted: key "rider" (class verb)
[concept] hints: mounted→style ✓ ("wyvern rider knight, mounted")
[concept] resolve: archetype=skirmisher type=Humanoid typeFrom=the route call themes=armed/aerial mind=sapient style=mounted energy=Poison mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: lance charge carried past the target [behavior] | the wyvern's venomous stinger [body] | rider's shield and lance [object]
[concept] identity: The knight opens with a screaming dive, lance levelled, and the wyvern's momentum carries the pair clean past the target — then the beast wheels and the stinger whips over the rider's shield to poison whatever survived. After the first pass it fights at the edge of reach, lance and sting trading strikes while the knight uses his shield to weather return blows, and the pair only breaks off when the wyvern is bloodied, circling to charge again rather than fleeing. Proud and disciplined, the rider is no berserker — he kills cleanly, tests a foe's guard before committing, and treats the duel as a craft.
[concept] lore: Outcast riders who tamed wyverns rather than swear to any crown, they haunt the cliff roads and want little more than the toll of a rich caravan — and the chance to prove their beast and their lance against anything worth the dive.
[reskin] energy withheld: Poison on a Humanoid with no Poison in the concept's own words (fixed phrases read first)
[reskin] the concept outranks the alias: the Wyvern is a Dragon and the concept reads Humanoid — the words RESEMBLE it, they do not name it, so the alias match stands down. Print canon is decided separately and may still run on this sheet
[reskin] print canon array: STR 19, DEX 10, CON 16, INT 5, WIS 12, CHA 6 — the Wyvern's, STR fitted to +8
[reskin] donor: skirmisher-8-mounted -> CR 9 (invented — no printed peer)
[reskin] seats: action <- "lance charge carried past the target" | trait <- "the wyvern's venomous stinger"
[reskin] [path] decides: twist on the Wyvern · class fighter (the matcher would have said homebrew)
[reskin] print canon: "wyvern rider knight, mounted, lance and shield, wyvern has the stinger" heads on the Wyvern — print's rows ride along; the seat stays
[reskin] ranged row off: Ranged Attack — this body is not a thrower, a caster, artillery, or a giant, and the concept claims no ranged mode (print: a claw-and-bite body has no ranged row)
[reskin] named parts: Lance (slot), Stinger (clone, Poisoned) — the user's words, the engine's numbers
[reskin] named parts landed: 2 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] features: Great Weapon Master (trait) — the feature table, no call
[reskin] class kit: none — the twist path takes no class kit
[reskin] inline declared: "the outrider" — the call's own answer (kind), built from the name
[reskin] inline form: "the outrider" — the model's own reading of the name
[reskin] final price: the chassis's Multiattack: the round ran 39 against the card's 60 — the attack rows re-solve at 154% (3 attacks on an authored sheet, under the card)
[reskin] the sheet's declared ask: none — the route call named no mechanic
[reskin] lacks asked: nothing taken away
[reskin] the clause is its own quote: trigger "on_hit" stands on "lance and shield" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "wyvern rider knight" -> has (mechanical) [asked: attack] | "mounted" -> has (mechanical) [asked: movement] [askMechanic: charge] | "lance and shield" -> has (mechanical) [asked: on_hit/attack] | "wyvern has the stinger" -> has (mechanical) [asked: save_single] [askMechanic: drain]
[reskin] open asks handed to the idea call: "wyvern rider knight" · "mounted" [charge]
[reskin] idea anchored: action — "The outrider continues its movement in a straight line through the tar" answers the GM's "mounted"
[reskin] idea unanchored: trait — "The wyvern's stinger is perpetually slick with venom, so any creature " names none of the 2 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 25 of 25 answered; not true of this body: snare-bolt, phase-slip, rally, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, uncanny-sense, marking-light, relic-object, warded-mending, mimicry, gaze-aura, blurred-form, death-burst, kill-denial, hook-rider, life-drain
[reskin] pick: "wyvern rider knight" — none (none); not acted on: no template — missing: no template makes the creature a knight or a wyvern rider; Mounted Agility and the Stinger row cover
[reskin] pick: "mounted" — none (none); not acted on: no template — missing: already on the sheet: Mounted Agility [Bonus Actions] and the wyvern's Stinger cover mounted combat;
[reskin] menu: taste stands down — action answers the GM's "mounted", so role and style do not filter the menu (legality still does); 4 template(s) offered
[reskin] menu pruned: action — thrown-burst-seed (the sheet cannot render them)
[reskin] signature idea (action): "The outrider continues its movement in a straight line through the target's space after a successful Lance hit, wheeling only after it has passed; each creature whose space it enters must succeed on a Dexterity saving throw or have the Prone condition and take extra Piercing damage as the lance and talons rake through." [rider/on_hit/movement] [family: payoff] — menu: affliction, contagion, stunning-strike, isolation (+ shelf: condition-payoff, throw-retrieve, lure, sensory-strike, disarm, delayed-brand, exploiter, execute, pacify, escalating-dread, terror-pulse, slow-bolt, curse-debt, reveal, rampage, patient-defense, second-wind, aggro-curse, self-invisibility, focus, feint-slip, coating, lay-on-hands, riposte, answering-strike)
[reskin] composed candidates on the menu: action — composed:payoff:movement (the payoff family's options, built before the call looks)
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does movement; leading: composed:payoff:movement (on_hit/movement), affliction (on_hit/condition), contagion (on_hit/condition)
[reskin] keys would have bound: action — throw-retrieve (lance)
[reskin] classification handed to the fit call: shape=attack
[reskin] word match declined by the call: stunning-strike, isolation, affliction, contagion — the key word does not mean the mechanic here
[reskin] row composed from the family's own options: action — composed:payoff:movement: the call picked it off the menu (what no printed template did: unstated)
[reskin] pick kept on the GM's own words: action — "composed:payoff:movement" has no key-table verb, but the call quotes "wyvern rider knight mounted lance and shield" from the description
[reskin] seat takes its clause: "Lance Sweep-Through" is HANDED "wyvern rider knight" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] rider hold gate fell back to the text: "composed:payoff:movement" declares no condition record and no frame — the writer owes these fields
[reskin] signature rider: composed:payoff:movement -> Lance (appended; The outrider's lance hit rakes the target and carries it along in the outrider's [shape fit, no verb match])
[reskin] trait gated by AC: "guarded-stance" is off the menu — AC 17 already beats print's 16 at CR 9, and print ships no persistent Disadvantage-to-be-hit trait (0 of 329)
[reskin] menu pruned: trait — guarded-stance (the sheet cannot render them)
[reskin] signature idea (trait): "The wyvern's stinger is perpetually slick with venom, so any creature that makes a melee attack against the outrider from within reach must succeed on a Dexterity saving throw or be Poisoned until the end of its next turn as the venom splashes indiscriminately." [trait/on_being_hit/condition] [family: body-reaction] — menu: EMPTY (+ shelf: phobia, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, evasion, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura, assassinate)
[reskin] lead by this seat's own clause: trait — "drain" from the clause this seat serves, not the sheet's "none"
[reskin] verb gate stands down: trait — no template shares a verb, but "wyvern rider knight" is a clause the sheet has not answered; the GM's own words are the warrant
[reskin] composed candidates on the menu: trait — composed:body-reaction:condition:t0:poisoned, composed:body-reaction:condition:t0:deafened, composed:body-reaction:condition:t1:poisoned, composed:body-reaction:condition:t1:deafened, composed:body-reaction:condition:t2:poisoned, composed:body-reaction:condition:t2:deafened (the body-reaction family's options, built before the call looks)
[reskin] menu ordered by the idea's stamps: trait — idea fires on_being_hit/does condition; leading: composed:body-reaction:condition:t0:poisoned (on_being_hit/condition), composed:body-reaction:condition:t0:deafened (on_being_hit/condition), composed:body-reaction:condition:t1:poisoned (on_being_hit/condition)
[reskin] classification handed to the fit call: shape=attack
[reskin] word match declined by the call: composed:body-reaction:condition:t0:deafened, composed:body-reaction:condition:t1:deafened, composed:body-reaction:condition:t1:poisoned, composed:body-reaction:condition:t2:poisoned, composed:body-reaction:condition:t2:deafened — the key word does not mean the mechanic here
[reskin] row composed from the family's own options: trait — composed:body-reaction:condition:t0:poisoned: the call picked it off the menu (what no printed template did: unstated)
[reskin] pick kept on the GM's own words: trait — "composed:body-reaction:condition:t0:poisoned" has no key-table verb, but the call quotes "wyvern has the stinger" from the description
[reskin] signature template (trait): composed:body-reaction:condition:t0:poisoned -> Traits/"Venomous Hide" ("The wyvern's venom splashes on any creature that hits the outrider in melee, Poi [shape fit, no verb match]")
[reskin] sort: "wyvern rider knight" — not something a row can do (name and kind of creature)
[reskin] sort: "mounted" — needs a row (riding a mount, no statblock ability)
[reskin] credit check: 3 request(s) — 1 yes, 1 part, 1 no
[reskin] repair: 1 clause(s) with no row — "mounted"; one targeted call with the sheet as context
[reskin] repair answer: attacks 0, saves 0, traits 1, reactions 0, answered [], unplaced []
[reskin] condition relation: "Mounted" — the call reads its condition as none, so no condition is recorded against it
[reskin] repaired sheet: 2 attack row(s), 0 save, 1 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] weapons answered: Lance = lance; Screaming Dive = none; Overwatch Sting = none
[reskin] weapon dice follow the weapon: the GM's "Lance" is a lance (d10) — "22 (4d8 + 4)" becomes "20 (3d10 + 4)"
[reskin] weapon reach follows the weapon: the GM's "Lance" is a lance — reach 5 ft becomes 10 ft
[reskin] chassis nova: "Screaming Dive (Recharge 5-6)" — the skirmisher-8-mounted's own nova row (its "Trampling Rush", renamed by the model); geometry, cap and rider lines below are its edits
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] print canon alignment: Lawful Neutral -> Unaligned — the Wyvern's (the Kobold printed Chaotic Neutral — the critic's second species read)
[reskin] print canon type: Humanoid -> Dragon — the Wyvern's (a Unicorn printed Fey, 2026-10-01)
[reskin] print canon languages: "Common" -> "None" — the Wyvern's
[reskin] print canon speed: 50 ft. -> 30 ft. — the Wyvern's walk; the concept's other modes stay
[reskin] print canon speed: Fly -> 80 ft. — the Wyvern's own
[reskin] languages defaulted for sapient: Common
[reskin] print canon: chassis row leaves — Actions/"Screaming Dive (Recharge 5-6)" is the chassis's own nova (the model renamed it), not the Wyvern's
[reskin] print canon: chassis row leaves — Bonus Actions/"Mounted Agility" is the seat's, not the Wyvern's
[reskin] print canon: chassis row leaves — Traits/"Airy Poise" is the seat's, not the Wyvern's
[reskin] free-row budget by card size: CR 9 sits in band 6-9, where print runs 3-5 rows (p20-p90, Multiattack excluded); this card already carries 5 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] 2024 caps: "Mounted" — a condition or game term shipped lowercase
[reskin] ask vs row ok: "lance and shield" -> "Great Weapon Master" — trigger on_hit
[reskin] typed change asked: 0 kept, 0 refused
[reskin] lint fixed: term-caps — the lint's own deterministic surgery, applied before the gate reads the sheet
[reskin] lint: 0 findings
[reskin] name check asked: 2 row(s) the model named: "Mounted", "Venomous Hide"
[reskin] name check: "Mounted" promises other — no mismatch the engine can confirm
[reskin] name check: "Venomous Hide" promises condition (Poisoned) — no mismatch the engine can confirm
audit finding below confidence gate: Great Weapon Master The trait adds flat damage with no condition tied to its GWM fiction (no heavy-weapon, no crit), yet a dragon-riding knight has no reason to be uniquely defined by a feat — the name borrows a player-option label rather than describing a creature ability.
[reskin] audit: [Mounted: The steed is never defined—no statblock, …rider is always mounted on a large flying steed"), Mounted: 'Its Speed' is ambiguous between the outr…to move up to its Speed without using an action"), Lance: The hit also applies Prone to a Large-or-sm…he target up to 10 feet straight toward itself.")]
[reskin] audit defect: Traits/"Mounted" [model-written] high dead_reference — The steed is never defined—no statblock, HP, AC, or location—so the GM cannot adjudicate attacks against it, or what happens when the outrider is mounted or the steed drops. — Reference an existing steed statblock or give the steed's AC/HP here. (about: "The outrider is always mounted on a large flying steed")
[reskin] audit defect: Traits/"Mounted" [model-written] medium untrackable — 'Its Speed' is ambiguous between the outrider's 30 ft. and the flying steed's 80 ft., and the steed is not on the sheet, so the table must guess and track an undefined mount. — State which creature's Speed the free move uses. (about: "it can direct its steed to move up to its Speed without using an action")
[reskin] audit defect: Actions/"Lance" [model-written] medium wording — The hit also applies Prone to a Large-or-smaller target, so the 'already Prone' trigger is unreachable on this attack—the condition can only be true if the target was already knocked Prone by another source, yet the clause is written as a rider on this same hit. — Separate the pull clause from the same-hit Prone so the two cannot both apply to one hit. (about: "If the target already has the Prone condition, the outrider pulls the target up to 10 feet straight toward itself.")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 0 of 0 · path twist
[reskin] done: "Cliffwing Outrider" — donor skirmisher-8-mounted, CR 9
[reskin] ledger: 3 ask(s) — 3 answered (3 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open; 1 not a row
[reskin] not statted: 1 listed — "lance and shield" (part)
[harness] enrichment not run (0 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[judge] 3 request(s): 2 yes, 1 part, 0 no
[judge] "mounted" — yes (Mounted) [engine: answered (Mounted)]
[judge] "lance and shield" — part (Lance) — missing: shield [engine: answered (Great Weapon Master)]
[judge] "wyvern has the stinger" — yes (Stinger) [engine: answered (Stinger)]
[harness] replay identical to 30-cliffwing-outrider.json
```

---

## 31. Skarn Vael — CR 9

**Input:** `like the predator, invisible hunter with a shoulder cannon, collects trophies`
**Donor:** lurker-8 -> CR 9
**Signature:** dropped

### Block
```
Skarn Vael

Medium Monstrosity, Neutral

AC 16
Initiative +4 (14)

HP 127 (17d8 + 51)

Speed 30 ft., Climb 30 ft.

MOD
SAVE
STR
12
+1
+1
INT
15
+2
+6
MOD
SAVE
DEX
18
+4
+8
WIS
20
+5
+5
MOD
SAVE
CON
16
+3
+3
CHA
11
+0
+0

Skills Perception +9, Stealth +12

Senses darkvision 120 ft.; Passive Perception 19

Languages Common

CR 9 (XP 5,000; PB +4)

Traits

Silent Cannon. While Skarn is hidden or Invisible, Skarn can use Force Cannon without the attack revealing its position, remaining hidden or unseen after the shot.

Actions

Multiattack. Skarn makes three attacks, using Bone Claw or Force Cannon in any combination.

Bone Claw. Melee Attack Roll: +8, reach 5 ft. 17 (3d8 + 4) Slashing damage.

Force Cannon. Ranged Attack Roll: +8, range 80/320 ft. 13 (2d8 + 4) Force damage.

Bonus Actions

Umbral Step. While in Dim Light or Darkness, Skarn takes the Hide action.

📁
Move to folder
👤
Create NPC
🔄
Regenerate
🗑️
Delete

Missing from this sheet: “collects trophies”.
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Cliffwing Outrider: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 30 taken name(s) the recording carried
[path] homebrew — "invisible hunter with a shoulder cannon, collects trophies" (call)
[route] lurker type=Monstrosity mechanics=thrown-weapon — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | lurker: ✓ ("invisible hunter") | lurker: no line key in the words — the model's read of its quote
[concept] resolve: archetype=lurker type=Monstrosity typeFrom=the route call themes=bestial/armed mind=sapient style=— energy=Force mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: thrown-weapon
[concept] signature elements: invisibility that ends with a devastating opening strike [behavior] | shoulder-mounted force cannon [object] | trophy-taking from worthy kills [behavior]
[concept] identity: An ambush hunter that opens with a shoulder-mounted force cannon fired from perfect invisibility, then melts back into cover to circle and re-fire rather than trade blows. Between cannon shots it stalks with bone-blade claws, learning a victim's habits before committing, and it disengages bloodied to stalk again rather than fight to the death — but it never abandons the prey it has marked, and it takes a trophy from every kill it finishes.
[concept] lore: A hunting-thing grown from some world's killing instinct, it came across the dark between stars for worthy prey and wears the skulls and hides of its best kills as proof of its own worth.
[reskin] mind tier held: CHA stays 11 against "ordinary" — the card's 11 is already ordinary
[reskin] mind tier: INT 13 -> 15 — the call read this creature as capable at CR 9
[reskin] mind tier: WIS 14 -> 20 — the call read this creature as formidable at CR 9
[reskin] donor: lurker-8 -> CR 9
[reskin] row gated out: Teleport (teleport) — the concept did not claim this mechanic
[reskin] seats: action <- "invisibility that ends with a devastating opening strike" | trait <- "shoulder-mounted force cannon"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "Skarn" — the call's own answer (person), built from the name
[reskin] inline form: "Skarn" — the model's own reading of the name
[reskin] the sheet's declared ask: burst — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "like the predator" -> has (descriptive), head | "invisible hunter with a shoulder cannon" -> has (mechanical) [askMechanic: disguise] | "collects trophies" -> has (mechanical) [askMechanic: harvest]
[reskin] open asks handed to the idea call: "invisible hunter with a shoulder cannon" [disguise] · "collects trophies" [harvest] (1 descriptive head(s) withheld — the call is shown asks, not the creature)
[reskin] idea unanchored: action — "When Skarn Vael hits a creature with an attack while it is invisible, " names none of the 2 open ask(s); it answered "0" and rolls as it did before R7
[reskin] idea unanchored: trait — "Skarn Vael's shoulder-mounted force cannon is part of its body: it can" names none of the 2 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 38 of 38 answered; not true of this body: seal, wail, active-toll, random-ray, spew, snare-bolt, drain, zone-seed, blighted-ground, blink, shell-withdraw, coating, phase-slip, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, warded-mending, mimicry, gaze-aura, blurred-form, death-burst, hook-rider, life-drain
[reskin] pick: "invisible hunter with a shoulder cannon" — none (none); not acted on: no template — missing: shoulder cannon already on sheet as Force Cannon; self-invisibility only covers invisibility, not th
[reskin] pick: "collects trophies" — none (none); not acted on: no template — missing: collecting trophies as a trait or behavior; no template covers this
[reskin] signature idea (action): "When Skarn Vael hits a creature with an attack while it is invisible, the strike is a devastating opening: the target must succeed on a Constitution saving throw or take additional Force damage and have the invisibility end, as the predator commits its full unseen force into one shattering blow." [rider/on_hit/damage] [family: nova] — menu: affliction, contagion, stunning-strike, charge-push, pounce, isolation, bolt-drag, charge (+ shelf: gaze-single, execute, lure, ground-burst, pacify, escalating-dread, terror-pulse, slow-bolt, sensory-strike, delayed-brand, patient-defense, self-invisibility, focus, feint-slip, riposte, answering-strike)
[reskin] lead by this seat's own clause: action — "disguise" from the clause this seat serves, not the sheet's "burst"
[reskin] composed candidates: none action — the nova family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does damage; leading: isolation (on_hit/damage), charge (on_hit/damage), affliction (on_hit/condition)
[reskin] keys would have bound: action — self-invisibility (invisible)
[reskin] classification handed to the fit call: mechanic=thrown-weapon
[reskin] word match declined by the call: isolation, charge, affliction, contagion, stunning-strike, charge-push, pounce, bolt-drag, riposte, self-invisibility — the key word does not mean the mechanic here
[reskin] closest refused: action — "execute" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: burst damage rider gated on the attacker being invisible that also end)
[reskin] seat answered, but: the call said "When Skarn Vael hits a creature with an attack while it is invisible, the strike is a devastating opening: the target mu" is carried by "Shattering Blow", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: action — the call was asked to write an action for "When Skarn Vael hits a creature with an attack while it is invisible, " and wrote no row of that kind (refused: "Shattering Blow" — a strike says what the failed save costs: a condition, a forced movement, or a curse)
[reskin] seat asked again: action — the first answer was refused ("Shattering Blow" — a strike says what the failed save costs: a condition, a forced movement, or a curse); asking once more with the reason
[reskin] seat answered, but: the call said "When Skarn Vael hits a creature with an attack while it is invisible, the strike is a devastating opening: the target mu" is carried by "Shattering Blow", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: action — the call was asked to write an action for "When Skarn Vael hits a creature with an attack while it is invisible, " and wrote no row of that kind (refused: "Force Cannon" — a rider says what the hit does: a condition, a forced movement, or a curse)
[reskin] seat refused twice: action — first: "Shattering Blow" — a strike says what the failed save costs: a condition, a forced moveme; second: "Force Cannon" — a rider says what the hit does: a condition, a forced movement, or a curs; the seat stays empty
[reskin] decline reason: action — the call answered none and names it "no_fit" — the GM's words key self-invisibility, which the pool did not offer for this idea's declared trigger (since 2026-10-27 the keys rank and gate but no longer inject)
[reskin] key match declined: action — "self-invisibility" is keyed by the GM's invisible and was on the call's menu, which the call read as a collision, not the mechanic; since 2026-10-26 the words no longer seat it first — the idea's stamps order the menu — so this records a decline, not an overruled nomination
[reskin] signature miss: action — "When Skarn Vael hits a creature with an attack while it is invisible, the strike is a devastating opening: the target must succeed on a Constitution saving throw or take additional Force damage and have the invisibility end, as the predator commits its full unseen force into one shattering blow." [rider/on_hit/damage] — the model found no template that holds it (offered: isolation, charge, affliction, contagion, stunning-strike, charge-push, pounce, bolt-drag, execute, riposte, self-invisibility)
[reskin] signature seat empty — no template held the idea and the seat wrote no row; nothing stands in (owner, 2026-11-23)
[reskin] signature idea (trait): "Skarn Vael's shoulder-mounted force cannon is part of its body: it can fire it even while hidden or invisible without revealing its position, and the cannon's energy is Force." [trait/always/damage] [family: sentinel] — menu: phobia, faultless-tracker, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, shielded-mind, evasion, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura, assassinate, kill-denial
[reskin] lead by this seat's own clause: trait — "disguise" from the clause this seat serves, not the sheet's "burst"
[reskin] verb gate stands down: trait — no template shares a verb, but 3 template(s) whose declared stamps match the idea (always/damage): blood-frenzy, pack-tactics, assassinate; the declared data is the warrant and the call is worth making
[reskin] composed candidates: none trait — the sentinel family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does damage; leading: blood-frenzy (always/damage), pack-tactics (always/damage), assassinate (always/damage)
[reskin] classification handed to the fit call: mechanic=thrown-weapon
[reskin] word match declined by the call: blood-frenzy, pack-tactics — the key word does not mean the mechanic here
[reskin] closest refused: trait — "assassinate" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: stays hidden after its cannon attack so it can keep aiming from concea)
[reskin] seat answered, but: the call said "it can fire it even while hidden or invisible without revealing its position" is carried by "Covert Emplacement", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("stays hidden after its cannon attack so it can keep aiming from concea") and wrote a trait instead: "Covert Emplacement" -> Traits. While Skarn is hidden or invisible, Skarn can use Force Cannon without the attack revealing its position, remaining hidd
[reskin] authored row numbers: "Covert Emplacement" — the call declared 0 number(s) promised
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Covert Emplacement" ("Skarn Vael's shoulder-mounted force cannon is part of its body: it can fire it even while hidden or invisible without revealing its position, and the cannon's e [authored: the catalog held no shape for it]")
[reskin] sort: "invisible hunter with a shoulder cannon" — already on the sheet as "Covert Emplacement" (invisible hunter stays hidden when firing cannon)
[reskin] sort: "collects trophies" — needs a row (trophy collection has no ability)
[reskin] credit check: 2 request(s) — 0 yes, 1 part, 1 no
[reskin] repair: 1 clause(s) with no row — "collects trophies"; one targeted call with the sheet as context
[reskin] authored trait refused: "Trophy Collection" — {dmg} is written as a bonus, and this engine prices damage, not bonuses — the row promises a number nothing can fill; the clause folds to description
[reskin] repair answer: attacks 0, saves 0, traits 0, reactions 0, answered [], unplaced ["description:collects trophies"]
[reskin] clause answered in prose: "collects trophies" — the call read the sheet and judged it description, not a row; the words reach the description instead
[reskin] repair: the answer held no rows — the clauses stay unplaced
[reskin] weapons answered: Bone Claw = none; Force Cannon = none
[reskin] speed by concept: added Climb 30 ft. — the concept's movement set decides
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] name-canon stands down: the path answered homebrew on "invisible hunter with a shoulder cannon," and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] typed row kept over the budget: Traits/"Covert Emplacement" stays — it was written for the typed clause "invisible hunter with a shoulder cannon", and the budget limits only rows the engine invents
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Covert Emplacement" [no template]
[reskin] 2024 caps: "Covert Emplacement" — a condition or game term shipped lowercase
[reskin] lint: 0 findings
[reskin] name check asked: 3 row(s) the model named: "Bone Claw", "Force Cannon", "Covert Emplacement"
[reskin] name check: "Bone Claw" promises damage, says damage ("Claw", Slashing) — no mismatch the engine can confirm
[reskin] name check: "Force Cannon" promises damage, says damage ("Cannon", Force) — no mismatch the engine can confirm
[reskin] name check: "Covert Emplacement" promises other — no mismatch the engine can confirm
[reskin] element expressed: Covert Emplacement carries "shoulder-mounted force cannon" — "can use Force Cannon without the attack revealing its position"
[reskin] audit: [Covert Emplacement: The trait states the condition…tion, remaining hidden or unseen after the shot"), Covert Emplacement: The trait only preserves an ex…out: "remaining hidden or unseen after the shot"), Covert Emplacement: The trait's name and fiction i…annon without the attack revealing its position")]
[reskin] audit rename: "Covert Emplacement" -> "Silent Cannon"
[reskin] clause unresolved: "Silent Cannon" carries "Skarn Vael's shoulder-mounted force cannon is part of it", which matches no clause on the sheet — no coverage credit by id
[reskin] [gap] burst damage rider gated on the attacker being invisible that also ends that invisibility — "When Skarn Vael hits a creature with an attack while it is invisible, the strike is a devastating opening: the target must succeed on a Constitution saving throw or take additional Force damage and have the invisibility end, as the predator commits its full unseen force into one shattering blow." — Skarn Vael [seat: action [rider/on_hit/damage]] (closest offered: execute) [effect: damage] [menu: isolation charge affliction contagion stunning-strike charge-push pounce bolt-drag execute riposte self-invisibility] [same-cell unoffered: crushing-hold] [same-seat rejected: hook-rider:body-verdict life-drain:body-verdict snatch:movement bolt-restrain:role bolt-mark:role] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path homebrew
[reskin] done: "Skarn Vael" — donor lurker-8, CR 9
[reskin] ledger: 2 ask(s) — 1 answered (0 by receipt or anchor, 0 handed, 1 by the sort), 0 mismatch, 1 open (1 never-written)
[reskin] not statted: 1 listed — "collects trophies" (open)
[harness] enrichment not run (1 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[judge] 2 request(s): 0 yes, 1 part, 1 no
[judge] "invisible hunter with a shoulder cannon" — part (Silent Cannon) — missing: actual invisibility; it only hides in dim light or darkness, though it can fire the Force Cannon while hidden [engine: answered (Silent Cannon)]
[judge] "collects trophies" — no — missing: collects trophies [engine: open]
[harness] replay identical to 31-skarn-vael.json
```

---

## 32. Drowned Shade — CR 6

**Input:** `jaws but its a lake and the shark is a ghost`
**Donor:** lurker-5 -> CR 6
**Signature:** library

### Block
```
Drowned Shade
Large undead, neutral
Armor Class

14

Hit Points: 

112 (15d10 + 30)

Speed: 

40 ft., swim 30 ft.

STR	DEX	CON	INT	WIS	CHA


12 (+1)

	

18 (+4)

	

15 (+2)

	

12 (+1)

	

15 (+2)

	

6 (-2)

Skills: 

Perception +5, Stealth +10

Saving Throws: 

DEX +7

Damage Immunities: 

poison

Condition Immunities: 

exhaustion, poisoned

Senses: 

darkvision 60 ft., passive Perception 15

Languages: 

None

Challenge

6 (2,300 XP)

Proficiency Bonus:

+3

Still Water.While the drowned shade is submerged and has taken no action this turn, the drowned shade is invisible, and a creature notices it only if it is within 5 feet of the spreading ripple marking its position.
Umbral Step (Bonus Action).While in Dim Light or Darkness, the drowned shade takes the Hide action.
Drowned Lure (Reaction).When a creature moves toward the drowned shade or its lure while within reach of it, the triggering creature must succeed on a DC 15 Wisdom saving throw or be frightened of the drowned shade until the end of its next turn. On a successful save, the creature steels itself against the thrashing shadow and is unaffected.

Actions
Multiattack: The drowned shade makes two Jaws attacks.
Jaws: Melee Weapon Attack: +7 to hit, reach 5 ft., one target. Hit: 8 (1d8 + 4) piercing damage plus 6 (1d12) necrotic damage. If the target is a Large or smaller creature, it is grappled (escape DC 12).
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Skarn Vael: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 0 taken name(s) the recording carried
[path] homebrew — "jaws but its a lake and the shark is a ghost" (call)
[route] lurker type=Undead mechanics=grapple — casts: the call reads no worked magic here | hold_shape: medium on the GM's own words "its a lake and the shark is a ghost" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | lurker-phantom: a Huge body is not incorporeal — print's incorporeals are Medium and smaller | lurker-trap: ✓ ("jaws but its a lake") | lurker-trap: no line key in the words — the model's read of its quote | lurker-trap -> lurker: a trap is a mechanic engine and needs a key in the words — the model's read of its quote cannot land it
[concept] hints: phantom→style ✓ ("the shark is a ghost")
[concept] resolve: archetype=lurker type=Undead typeFrom=the route call themes=grave/aquatic mind=bestial style=— energy=Necrotic mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: grapple
[concept] signature elements: one breaching lunge from still, unmarked water [behavior] | a ripple that betrays nothing beneath it [aura] | the waterlogged dead-shark body [body]
[concept] identity: A drowned predator's shade that circles beneath the lake's surface as a ripple without a source, then erupts in one breaching lunge that takes a victim whole from the boat or the shore. Between strikes it sinks back into the black water and is gone — no fin, no silhouette, only a spreading ring and the sudden absence of sound — and it waits with the patience of deep water for the next body to lean too close. It does not flee; it merely sinks, and comes again, and a wounded one only grows more patient.
[concept] lore: A shark that fed on the drowned of a cursed lake until it drowned with them, it now rises from the depths to take one more soul for the water it can never leave.
[reskin] mind tier held: INT stays 12 against "ordinary" — the call read this creature as bestial, so only "feeble" could lower its INT
[reskin] mind tier: WIS 13 -> 15 — the call read this creature as capable at CR 6
[reskin] mind tier: CHA 10 -> 6 — the call read this creature as feeble at CR 6
[reskin] donor: lurker-5 -> CR 6
[reskin] row gated out: Teleport (teleport) — the concept did not claim this mechanic
[reskin] seats: action <- "one breaching lunge from still, unmarked water" | trait <- "a ripple that betrays nothing beneath it"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] named parts: Jaws (slot, Grappled) — the user's words, the engine's numbers
[reskin] energy rides the named weapon: "Jaws" is a Piercing, so the blow stays Piercing and Necrotic rides it rather than folding into the blow (print: 11 of 53 weapon rows carry an energy rider)
[reskin] named parts landed: 1 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the drowned shade" — the call's own answer (kind), built from the name; the rules would have said "Shade"
[reskin] inline on stamped rows: "Shade" -> "the drowned shade" on 0 rows — they were written before the name's form was settled
[reskin] inline form: "the drowned shade" — the model's own reading of the name
[reskin] the sheet's declared ask: grapple — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "jaws" -> has (mechanical) [asked: attack] [askMechanic: swallow] | "its a lake" -> has (descriptive) | "the shark is a ghost" -> has (descriptive)
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (2 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "A drowned lure breaks the surface as if a child were thrashing in the " names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The shade leaves no wake and casts no reflection; while it is submerge" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 38 of 38 answered; not true of this body: gaze-single, seal, wail, active-toll, random-ray, snare-bolt, zone-seed, blighted-ground, shell-withdraw, coating, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, marking-light, relic-object, warded-mending, mimicry, gaze-aura, death-burst
[reskin] menu pruned: action — phase-slip (the sheet cannot render them)
[reskin] signature idea (action): "A drowned lure breaks the surface as if a child were thrashing in the lake, and the shadow beneath it does not wait for a rescuer to be certain. When a creature within reach of the lure moves toward it, the shade erupts from beneath and seizes it, and the target has the Grappled condition as the water closes over its head." [reaction/on_being_hit/condition] [family: sentinel] — menu: riposte, answering-strike (+ shelf: leap, condition-payoff, execute, lure, pull-through, ground-burst, spew, pacify, escalating-dread, terror-pulse, slow-bolt, sensory-strike, drain, delayed-brand, exploiter, blink, patient-defense, self-invisibility, focus, feint-slip, affliction, contagion, stunning-strike, charge-push, hook-rider, pounce, isolation, life-drain)
[reskin] composed candidates: none action — the sentinel family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — grapple: pull-through
[reskin] menu ordered by the idea's stamps: action — idea fires on_being_hit/does condition; leading: pull-through (save/movement), riposte (on_being_hit/damage), answering-strike (on_being_hit/damage)
[reskin] classification handed to the fit call: mechanic=grapple shape=attack
[reskin] word match declined by the call: answering-strike, riposte, lure, ground-burst — the key word does not mean the mechanic here
[reskin] closest refused: action — "answering-strike" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: an attack that erupts from hiding and leaves the victim grappled, not )
[reskin] seat answered, but: the call said "A drowned lure breaks the surface as if a child were thrashing in the lake, and the shadow beneath it does not wait for " is carried by "Drowned Lure", and no such row is on this sheet — the clause stays open
[reskin] seat authoring refused: action — the authored row re-imposes Grappled, which this sheet's own attack row already applies; that fiction belongs in the attack's rider and the nearest template stands in
[reskin] seat asked again: action — the first answer was refused (the row re-imposes a condition this sheet's own attack already applies); asking once more with the reason
[reskin] seat answered, but: the call said "A drowned lure breaks the surface as if a child were thrashing in the lake, and the shadow beneath it does not wait for " is carried by "Drowned Lure", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: action — the call refused every template for no_fit ("an attack that erupts from hiding and leaves the victim grappled, not ") and wrote a reaction instead: "Drowned Lure" -> Reactions. *Trigger:* A creature moves toward the drowned shade or its lure while within reach of it. *Response—Wisdom Saving Throw
[reskin] authored row numbers: "Drowned Lure" — the call declared 0 number(s) promised
[reskin] seat landed on the second try: action — "Drowned Lure" after "the row re-imposes a condition this sheet's own attack already applies"
[reskin] value check: "Drowned Lure" EV 2.2 vs floor 2.6 (a reaction (free)) — a free row that does nothing (logged)
[reskin] signature under the floor, and kept: "Drowned Lure" — the ladder could not lift it and nothing stands in, so the row the model wrote stays as written
[reskin] signature authored: no template — the seat wrote it -> Reactions/"Drowned Lure" ("A drowned lure breaks the surface as if a child were thrashing in the lake, and the shadow beneath it does not wait for a rescuer to be certain. When a creature [authored: the catalog held no shape for it]")
[reskin] signature idea (trait): "The shade leaves no wake and casts no reflection; while it is submerged and has taken no action this turn, it is invisible and its position is revealed only by a spreading ring of still water, so a creature must be within reach of that ripple to notice it at all." [trait/always/defense] [family: mark] — menu: phobia, terrain-walk, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, uncanny-sense, shielded-mind, evasion, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura, assassinate, blurred-form, kill-denial, guarded-stance
[reskin] composed candidates: none trait — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does defense; leading: bloodied-fury (always/defense), death-restoration (always/defense), uncanny-sense (always/defense)
[reskin] keys would have bound: trait — blood-frenzy (shark)
[reskin] classification handed to the fit call: mechanic=grapple shape=attack
[reskin] word match declined by the call: undead-fortitude, death-restoration, guarded-stance, pack-tactics, blood-frenzy — the key word does not mean the mechanic here
[reskin] closest refused: trait — "blurred-form" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: hides the creature's position while submerged until it attacks, so foe)
[reskin] seat answered, but: the call said "The shade leaves no wake and casts no reflection; while it is submerged and has taken no action this turn, it is invisib" is carried by "Still Water", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("hides the creature's position while submerged until it attacks, so foe") and wrote a trait instead: "Still Water" -> Traits. While the drowned shade is submerged and has taken no action this turn, the drowned shade is invisible, and a creature n
[reskin] authored row numbers: "Still Water" — the call declared 1 number(s) promised
[reskin] free signature row: "Still Water" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Still Water" ("The shade leaves no wake and casts no reflection; while it is submerged and has taken no action this turn, it is invisible and its position is revealed only by  [authored: the catalog held no shape for it]")
[reskin] credit check: 1 request(s) — 1 yes, 0 part, 0 no
[reskin] weapons answered: Bite = none
[reskin] immunities stamped for type: Undead -> Poison; Exhaustion, Poisoned
[reskin] name-canon stands down: the path answered homebrew on "jaws but its a lake and the shark is a g" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] free row kept as one of its kind: Traits/"Still Water" stays — the first trait kept, and print's card for CR 6 has room for 3 (budget 1, 1 kept so far)
[reskin] free-row budget: 2 candidate(s) reached the finished sheet, 2 kept (budget 1) — "Drowned Lure" [no template], "Still Water" [no template]
[reskin] 2024 caps: "Still Water" — a condition or game term shipped lowercase
[reskin] lint: 0 findings
[reskin] name check asked: 2 row(s) the model named: "Drowned Lure", "Still Water"
[reskin] name check: "Drowned Lure" promises condition (Charmed) — confirmed mismatch: the row imposes no Charmed; no rename offered
[reskin] name check: "Still Water" promises other — no mismatch the engine can confirm
[reskin] element expressed: Drowned Lure carries "one breaching lunge from still, unmarked water" — "A creature moves toward the drowned shade or its lure while within reach of it"
[reskin] element expressed: Still Water carries "a ripple that betrays nothing beneath it" — "a creature notices it only if it is within 5 feet of the spreading ripple markin"
[reskin] audit: [Drowned Lure: The trigger names 'its lure', a lure…ned shade or its lure while within reach of it."), Still Water: Invisibility with only a 5-foot notic…et of the spreading ripple marking its position"), Still Water: Invisibility is conditioned on not ha…n agree. (about: "has taken no action this turn"), Drowned Lure: The reaction's payload is Frightened…tened condition until the end of its next turn."), Drowned Lure: The Success clause is flavor narrati…against the thrashing shadow and is unaffected.")]
[reskin] audit defect: Reactions/"Drowned Lure" [model-written] high dead_reference — The trigger names 'its lure', a lure object or zone that nothing in the block defines or creates, so the GM cannot tell when the reaction fires. — Either define the lure as part of Still Water's described ripple/marking or drop the lure clause so the trigger keys only to movement toward the shade. (about: "A creature moves toward the drowned shade or its lure while within reach of it.")
[reskin] audit defect: Traits/"Still Water" [model-written] medium open_ended — Invisibility with only a 5-foot notice radius leaves a submerged shade effectively unlocatable, giving attackers no rules-legal way to find or target it; there is no Perception check, Search action, or other detection path written in. — Give the ripple an explicit detection clause (a Perception or Investigation check at a stated DC, or notice within a larger radius) so the concealment has a counter. (about: "a creature notices it only if it is within 5 feet of the spreading ripple marking its position")
[reskin] audit defect: Traits/"Still Water" [model-written] medium other — Invisibility is conditioned on not having acted, but Umbral Step (a Bonus Action) and Drowned Lure (a Reaction) still let it attack-adjacent actions without breaking the condition, contradicting the 'still water' fiction that motion reveals it. — State that taking any action, Bonus Action, or Reaction ends the Invisibility, or that only the Jaws/Multiattack action breaks it, so the fiction and the condition agree. (about: "has taken no action this turn")
[reskin] audit defect: Reactions/"Drowned Lure" [model-written] medium weak — The reaction's payload is Frightened ending at the end of the target's next turn, which does not stop the triggering approach and is a nuisance rather than the lethal pull the name 'Lure' promises. — Make the response either halt/reverse the movement (stop the trigger) or impose a condition that actually affects the approach, rather than a one-round Frightened tag. (about: "The target has the Frightened condition until the end of its next turn.")
[reskin] audit defect: Reactions/"Drowned Lure" [model-written] low wording — The Success clause is flavor narration rather than statblock rules language and adds nothing adjudicable to the save outcome. — Replace with plain rules language ('the creature is unaffected') or drop the sentence. (about: "The creature steels itself against the thrashing shadow and is unaffected.")
[reskin] clause unresolved: "Drowned Lure" carries "A drowned lure breaks the surface as if a child were thr", which matches no clause on the sheet — no coverage credit by id
[reskin] clause unresolved: "Still Water" carries "The shade leaves no wake and casts no reflection; while ", which matches no clause on the sheet — no coverage credit by id
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 2 expressed, 0 decoration, 2 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] done: "Drowned Shade" — donor lurker-5, CR 6
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] not statted: nothing listed
[reskin] 2014 conversion: one lint-gated call — both printings saved
[harness] enrichment not run (1 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[judge] 1 request(s): 1 yes, 0 part, 0 no
[judge] "jaws" — yes (Jaws) [engine: answered (Jaws)]
[harness] replay identical to 32-drowned-shade.json
```

---

## 33. Weeping Icon — CR 7

**Input:** `weeping angel type statue, only moves when nobody is looking at it`
**Donor:** lurker-5 -> CR 7
**Signature:** library

### Block
```
Weeping Icon

Medium Construct, Lawful Neutral

AC 15
Initiative +4 (14)

HP 110 (17d8 + 34)

Speed 40 ft.

MOD
SAVE
STR
12
+1
+1
INT
15
+2
+2
MOD
SAVE
DEX
18
+4
+7
WIS
18
+4
+4
MOD
SAVE
CON
15
+2
+2
CHA
6
-2
-2

Skills Perception +7, Stealth +10

Immunities Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned

Senses darkvision 60 ft.; Passive Perception 17

Languages Common

CR 7 (XP 2,900; PB +3)

Traits

Unwitnessed Motion. While a creature that can see the icon is within 30 feet of it, the icon's Speed becomes 0, and it cannot take actions, bonus actions, or reactions; the instant no creature that can see it remains within 30 feet of it, it moves and acts normally until observed again.

Actions

Multiattack. The icon makes two Throttling Hand attacks.

Throttling Hand. Melee Attack Roll: +7, reach 5 ft. 13 (2d8 + 4) Bludgeoning damage plus 9 (2d8) Necrotic damage.

Bonus Actions

Umbral Step. While in Dim Light or Darkness, the icon takes the Hide action.

Weeping Gaze. Wisdom Saving Throw: DC 15, one creature the icon can see within 60 feet. Failure: 11 (2d10) Bludgeoning damage, and the target has the Frightened condition until the end of the icon's next turn. Success: The target is immune to this creature's gaze for 24 hours.

📁
Move to folder
👤
Create NPC
🔄
Regenerate
🗑️
Delete
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Drowned Shade: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 1 taken name(s) the recording carried
[path] homebrew — "weeping angel type statue, only moves when nobody is looking at it" (call)
[route] lurker type=Construct mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | lurker: ✓ ("only moves when nobody is looking at it") | lurker: no line key in the words — the model's read of its quote
[concept] mind promoted to sapient — the identity asserts performance/taunting
[concept] hints: trap→style ✓ ("it IS the ambush — moves only when unobs")
[concept] resolve: archetype=lurker type=Construct typeFrom=the route call themes=grave/gaze mind=sapient style=— energy=Necrotic mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: frozen while observed, moving only in unwatched moments [behavior] | weeping marble statue body [body] | restraining grip that turns prey to stone [behavior]
[concept] identity: The Weeping Angel is a statue of pale, weeping marble that holds utterly still under any observing eye, then flows forward in a silent, gliding rush the instant sight is broken, closing on its prey with hands outstretched. It does not duel: it stalks outside the edge of vision, waits for the party's attention to split, and lunges for a single devastating grip — snapping necks or dragging victims into its stone embrace — before freezing back into agonized stillness. It never flees and never toys; it is patient beyond reason and will follow prey for hours, one unobserved moment at a time, until every watcher falters.
[concept] lore: A memorial carved to hold a dying wizard's grief, the Weeping Angel was cursed to move only in the gaps of other minds' attention — it now wanders ruins it once adorned, seeking to share its sorrow by building new statues from the living.
[reskin] mind tier: INT 12 -> 15 — the call read this creature as capable at CR 7
[reskin] mind tier: WIS 13 -> 18 — the call read this creature as formidable at CR 7
[reskin] mind tier: CHA 10 -> 6 — the call read this creature as feeble at CR 7
[reskin] donor: lurker-5 -> CR 7
[reskin] row gated out: Teleport (teleport) — the concept did not claim this mechanic
[reskin] seats: action <- "frozen while observed, moving only in unwatched moments" | trait <- "weeping marble statue body"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the icon" — the call's own answer (kind), built from the name
[reskin] inline form: "the icon" — the model's own reading of the name
[reskin] the sheet's declared ask: none — the route call named no mechanic
[reskin] lacks asked: nothing taken away
[reskin] clauses: "weeping angel type statue" -> has (descriptive), head | "only moves when nobody is looking at it" -> has (mechanical) [asked: at_will/save_single] [askMechanic: dazzle]
[reskin] open asks handed to the idea call: "only moves when nobody is looking at it" [dazzle] (1 descriptive head(s) withheld — the call is shown asks, not the creature)
[reskin] idea anchored: action — "The icon fixes its weeping gaze on one creature it can see and begins " answers the GM's "only moves when nobody is looking at it"
[reskin] idea unanchored: trait — "While a creature that can see the icon is within a short range of it, " names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 38 of 38 answered; not true of this body: seal, wail, active-toll, random-ray, spew, snare-bolt, zone-seed, blighted-ground, blink, shell-withdraw, coating, phase-slip, heated-body, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, relic-object, warded-mending, mimicry, gaze-aura, blurred-form, death-burst, kill-denial
[reskin] pick: "only moves when nobody is looking at it" — none (none); not acted on: no template — missing: movement restriction tied to being observed; no template prevents moving while watched
[reskin] menu: taste stands down — action answers the GM's "only moves when nobody is looking at it", so role and style do not filter the menu (legality still does); 18 template(s) offered
[reskin] signature idea (action): "The icon fixes its weeping gaze on one creature it can see and begins to count its griefs aloud in a voice like grinding stone; the target must succeed on a Wisdom saving throw or be Frightened of the icon for as long as the icon remains in its line of sight, and while Frightened in this way the creature cannot willingly end its turn unable to see the icon." [action/save/condition] [family: mark] — menu: gaze-single, execute, lure, ground-burst, pacify, escalating-dread, terror-pulse, slow-bolt, sensory-strike, drain, thrown-burst, zone, disarm, push-prone, thrown-burst-seed, curse-debt, reveal, wind-up (+ shelf: delayed-brand, patient-defense, self-invisibility, focus, feint-slip, rampage, lay-on-hands, second-wind, aggro-curse, riposte, answering-strike, stunning-strike, charge-push, hook-rider, pounce, isolation, life-drain, charge)
[reskin] lead by this seat's own clause: action — "dazzle" from the clause this seat serves, not the sheet's "none"
[reskin] composed candidates: none action — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — dazzle: sensory-strike, reveal
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: sensory-strike (save/condition), reveal (save/condition), gaze-single (save/condition)
[reskin] keys would have bound: action — gaze-single (look)
[reskin] classification handed to the fit call: shape=save_single when=at_will
[reskin] word match declined by the call: sensory-strike, reveal, lure, pacify, escalating-dread, terror-pulse — the key word does not mean the mechanic here
[reskin] value check: "Weeping Gaze" EV 9.1 vs floor 11.4 (one attack of 2) — half a hit added: 11 (2d10) Bludgeoning damage on a failed save — half of one 22-damage hit, the attack this row stands in place of; still under — needs a condition from the worth-an-attack list (logged)
[reskin] signature re-slotted: "Weeping Gaze" moves to a bonus action — EV 9.1 vs floor 3.6 there; the GM's verb keeps its row
[reskin] signature template: gaze-single -> Bonus Actions/"Weeping Gaze" ("The icon fixes its weeping gaze on one creature and the target must succeed on a [verb: look:concept, gaze:idea, sight:idea]")
[reskin] keys spent by the action: look
[reskin] signature idea (trait): "While a creature that can see the icon is within a short range of it, the icon is petrified — its speed becomes 0 and it cannot take actions, bonus actions, or reactions — but the instant no creature that can see it remains within that range, it can move and act normally until observed again." [trait/always/movement] [family: sentinel] — menu: false-appearance, phobia, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, shielded-mind, evasion, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura, assassinate
[reskin] composed candidates: none trait — the sentinel family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does movement; leading: relentless-pursuit (always/movement), bound (always/movement), false-appearance (always/defense)
[reskin] keys would have bound: trait — false-appearance (statue)
[reskin] classification handed to the fit call: shape=save_single when=at_will
[reskin] word match declined by the call: false-appearance, bound, relentless-pursuit — the key word does not mean the mechanic here
[reskin] closest refused: trait — "false-appearance" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: locks the creature's speed and actions while any creature can see it)
[reskin] seat answered, but: the call said "While a creature that can see the icon is within a short range of it, the icon is petrified — its speed becomes 0 and it" is carried by "Unwitnessed Motion", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("locks the creature's speed and actions while any creature can see it") and wrote a trait instead: "Unwitnessed Motion" -> Traits. While a creature that can see the icon is within 30 feet of it, the icon's Speed becomes 0, and it cannot take actions, 
[reskin] authored row numbers: "Unwitnessed Motion" — the call declared 1 number(s) promised
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Unwitnessed Motion" ("While a creature that can see the icon is within a short range of it, the icon is petrified — its speed becomes 0 and it cannot take actions, bonus actions, or  [authored: the catalog held no shape for it]")
[reskin] sort: "only moves when nobody is looking at it" — already on the sheet as "Unwitnessed Motion" (stops moving while observed, moves when not)
[reskin] credit check: 1 request(s) — 0 yes, 1 part, 0 no
[reskin] weapons answered: Throttling Hand = none
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] immunities stamped for type: Construct -> Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned
[reskin] name-canon stands down: the path answered homebrew on "weeping angel type statue, only moves wh" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] typed row kept over the budget: Traits/"Unwitnessed Motion" stays — it was written for the typed clause "only moves when nobody is looking at it", and the budget limits only rows the engine invents
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Unwitnessed Motion" [no template]
[reskin] row binds its clause: "Weeping Gaze" answers "only moves when nobody is looking at it" — the keys it matched came from that clause, so the coverage credit has a receipt
[reskin] ask vs row ok: "only moves when nobody is looking at it" -> "Weeping Gaze" — trigger at_will
[reskin] lint: type-damage-affinity: Actions/Throttling Hand: Necrotic damage on Construct — no official Construct deals Necrotic; re-theme the damage to the creature's substance (or the type itself is wrong)
[reskin] name check asked: 3 row(s) the model named: "Throttling Hand", "Weeping Gaze", "Unwitnessed Motion"
[reskin] name check: "Throttling Hand" promises damage, says damage ("Throttling", Bludgeoning) — no mismatch the engine can confirm
[reskin] name check: "Weeping Gaze" promises condition (Frightened) — no mismatch the engine can confirm
[reskin] name check: "Unwitnessed Motion" promises movement — no mismatch the engine can confirm
[reskin] element expressed: Unwitnessed Motion carries "frozen while observed, moving only in unwatched moments" — "While a creature that can see the icon is within 30 feet of it, the icon's Speed"
audit finding below confidence gate: Weeping Gaze A gaze attack that requires the icon to see its target contradicts the statue's own frozen-while-observed premise, since it can only act while unobserved yet must observe its victim to use the gaze.
[reskin] audit: [Unwitnessed Motion: Whether the icon is currently …it moves and acts normally until observed again"), Weeping Gaze: The Frightened target has no written…condition until the end of the icon's next turn")]
[reskin] audit defect: Traits/"Unwitnessed Motion" [model-written] high untrackable — Whether the icon is currently observed depends on the sightlines and facing of every creature on the battlefield, a continuous condition the table cannot reliably track between turns. — Anchor the freeze/move switch to a discrete, checkable trigger rather than continuous mutual sight. (about: "the instant no creature that can see it remains within 30 feet of it, it moves and acts normally until observed again")
[reskin] audit defect: Bonus Actions/"Weeping Gaze" [catalog] medium open_ended — The Frightened target has no written way to shake the effect off within its duration, and the entry gives no repeat save or interior escape clause. — Add a repeat saving throw or an escape clause so the target has agency during the effect. (about: "the target has the Frightened condition until the end of the icon's next turn")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] clause unresolved: "Unwitnessed Motion" carries "While a creature that can see the icon is within a short", which matches no clause on the sheet — no coverage credit by id
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] done: "Weeping Icon" — donor lurker-5, CR 7
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] not statted: nothing listed
[harness] enrichment not run (1 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[judge] 1 request(s): 0 yes, 1 part, 0 no
[judge] "only moves when nobody is looking at it" — part (Unwitnessed Motion) — missing: only freezes when seen within 30 feet; it can move while watched from farther away [engine: answered (Weeping Gaze)]
[harness] replay identical to 33-weeping-icon.json
```

---

## 34. Skeleton Archer Captain — CR 3

**Input:** `skelton archer capt`
**Donor:** defender-3 -> CR 3
**Signature:** dropped

### Block
```
Skeleton Archer Captain

Medium Undead, Lawful Evil

AC 18
Initiative +3 (13)

HP 52 (8d8 + 16)

Speed 30 ft.

MOD
SAVE
STR
16
+3
+3
INT
6
-2
-2
MOD
SAVE
DEX
16
+3
+3
WIS
8
-1
+1
MOD
SAVE
CON
15
+2
+4
CHA
5
-3
-3

Skills Athletics +5, Perception +1

Vulnerabilities Bludgeoning

Immunities Poison; Exhaustion, Poisoned

Senses darkvision 60 ft.; Passive Perception 11

Languages Understands Common plus one other language but can't speak

CR 3 (XP 700; PB +2)

Traits

The Line Still Holds. While at least one skeleton ally is within earshot, the archer captain's Shortbow attacks ignore half cover and three-quarters cover.

Actions

Multiattack. The archer captain makes two attacks, using Shortsword or Shortbow in any combination.

Shortsword. Melee Attack Roll: +5, reach 5 ft. 12 (2d8 + 3) Piercing damage.

Shortbow. Ranged Attack Roll: +5, range 80/320 ft. 7 (1d8 + 3) Piercing damage.

📁
Move to folder
👤
Create NPC
🔄
Regenerate
🗑️
Delete
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Weeping Icon: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 2 taken name(s) the recording carried
[concept] thin concept expanded before routing: skelton archer capt — The skeleton archer captain opens by loosing a ranging shot from behind its line of lesser archers, then spends every round repositioning its skeletons' fire to catch the party in crossfires and punish anyone who breaks cover. It never closes to melee while it has arrows and a 
[concept] expansion answered: type=Undead (type_source=user) material=bone size=Medium mind=sapient
[concept] expansion attack mode: ranged
[concept] expansion signature: summon
[path] twist — Skeleton (is) — "skelton" (call)
[route] defender-leader type=Undead mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots refused: the call answered yes but quoted "loosing a ranging shot from be", which is not in the GM's words — the word table decides | is_a_swarm: the call reads none in these words | defender-leader: ✓ ("spends every round repositioning its ske") | skirmisher-archer: "archer" is a noun (a title), not a verb — no override | defender-leader: key "captain" (class noun)
[concept] resolve: archetype=defender type=Undead typeFrom=the route call themes=grave/armed mind=sapient style=leader energy=Necrotic mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: commands a rank of skeleton archers [behavior] | volleys of black-fletched arrows [object] | battle-line discipline that outlasts its death [behavior]
[concept] identity: The skeleton archer captain opens by loosing a ranging shot from behind its line of lesser archers, then spends every round repositioning its skeletons' fire to catch the party in crossfires and punish anyone who breaks cover. It never closes to melee while it has arrows and a wheel of bone-shielded fodder, but when its line collapses it falls back to the last narrow ground and spends its own shafts to the quiver's end rather than be taken alive.
[concept] lore: A captain who drilled its company through a siege it never survived, risen with its orders still unfilled and its archers still arrayed in the battle line it once commanded.
[reskin] print canon route: the Skeleton's body outranks the leader seat — no verb in the words names it; the plain defender line
[reskin] print canon array: STR 16, DEX 16, CON 15, INT 6, WIS 8, CHA 5 — the Skeleton's, STR fitted to +5
[reskin] donor: defender-3 -> CR 3
[reskin] row gated out: Guard Aura (aura) — the concept did not claim this mechanic
[reskin] seats: action <- "commands a rank of skeleton archers" | trait <- "volleys of black-fletched arrows"
[reskin] [path] decides: twist on the Skeleton (the matcher would have said homebrew)
[reskin] print canon: "skelton archer capt" heads on the Skeleton — print's rows ride along; the seat stays
[reskin] class kit: none — the twist path takes no class kit
[reskin] inline declared: "the archer captain" — the call's own answer (kind), built from the name
[reskin] inline form: "the archer captain" — the model's own reading of the name
[reskin] the sheet's declared ask: command — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "skelton archer capt" -> has (descriptive), head
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (1 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "The captain's voice cracks across the field and one skeleton in its li" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The captain's orders do not die with the archers. While at least one s" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 30 of 30 answered; not true of this body: seal, active-toll, random-ray, shell-withdraw, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, kill-denial, hook-rider, life-drain
[reskin] signature idea (action): "The captain's voice cracks across the field and one skeleton in its line looses a shot in answer — each skeleton within earshot of the captain's command makes one Longbow attack at a target the captain chooses. The captain may order this in place of its own attack, threading the bolts through the same crossfire it has always drilled." [action/save/damage] [family: sentinel] — menu: throw-retrieve, shield-bash, ground-burst, terror-pulse, slow-bolt, disarm, push-prone, herd, curse-debt, reveal, wind-up, execute, spew, thrown-burst-seed, drain, blighted-ground (+ shelf: patient-defense, lay-on-hands, second-wind, aggro-curse, self-invisibility, rally, snap-shot, riposte, answering-strike, charge-push)
[reskin] composed candidates: none action — the sentinel family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — command: herd, rally
[reskin] menu ordered by the idea's stamps: action — idea fires save/does damage; leading: herd (save/damage), rally (always/movement), ground-burst (save/damage)
[reskin] word match declined by the call: herd, ground-burst, curse-debt, wind-up, execute, spew, thrown-burst-seed, drain, blighted-ground, shield-bash, terror-pulse, slow-bolt, disarm, push-prone, reveal, throw-retrieve, rally, answering-strike — the key word does not mean the mechanic here
[reskin] closest refused: action — "answering-strike" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: lets the captain direct its subordinate skeletons to each make one Lon)
[reskin] seat answered, but: the call said "The captain's voice cracks across the field and one skeleton in its line looses a shot in answer — each skeleton within " is carried by "Volley Command", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: action — the call was asked to write an action for "The captain's voice cracks across the field and one skeleton in its li" and wrote no row of that kind
[reskin] seat asked again: action — the first answer was refused (you wrote no row of the kind asked for (an action)); asking once more with the reason
[reskin] seat authored nothing: action — the call was asked to write an action for "The captain's voice cracks across the field and one skeleton in its li" and wrote no row of that kind (it belongs in the description)
[reskin] seat refused twice: action — first: you wrote no row of the kind asked for (an action); second: it belongs in the description; the seat stays empty
[reskin] closest refused — subject flipped: action — the call named "answering-strike" nearest and judged its subject FLIPPED against the clause (lets the captain direct its subordinate skeletons to each make one Lon); a row that turns the clause around is worse than no row, so the seat stays empty (the critic's §3, homebrew40 2026-11-05)
[reskin] decline reason: action — the call answered none and names it "no_fit"
[reskin] signature miss: action — "The captain's voice cracks across the field and one skeleton in its line looses a shot in answer — each skeleton within earshot of the captain's command makes one Longbow attack at a target the captain chooses. The captain may order this in place of its own attack, threading the bolts through the same crossfire it has always drilled." [action/save/damage] — the model found no template that holds it (offered: herd, rally, ground-burst, curse-debt, wind-up, execute, spew, thrown-burst-seed, drain, blighted-ground, shield-bash, terror-pulse, slow-bolt, disarm, push-prone, reveal, throw-retrieve, answering-strike)
[reskin] signature seat empty — no template held the idea and the seat wrote no row; nothing stands in (owner, 2026-11-23)
[reskin] trait gated by AC: "guarded-stance" is off the menu — AC 18 already beats print's 13 at CR 3, and print ships no persistent Disadvantage-to-be-hit trait (0 of 329)
[reskin] menu pruned: trait — guarded-stance (the sheet cannot render them)
[reskin] signature idea (trait): "The captain's orders do not die with the archers. While at least one skeleton ally is within earshot, the captain's Longbow attacks ignore half cover and three-quarters cover — its line calls the range and the openings for it." [trait/always/damage] [family: sentinel] — menu: phobia, bloodied-fury, blood-frenzy, pack-tactics, berserk, shielded-mind, relentless-pursuit, bound, guarded-stance, undead-fortitude, truth-aura, fear-aura, assassinate, death-burst
[reskin] composed candidates: none trait — the sentinel family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: trait — command: pack-tactics
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does damage; leading: pack-tactics (always/damage), blood-frenzy (always/damage), assassinate (always/damage)
[reskin] word match declined by the call: blood-frenzy, assassinate, death-burst, bloodied-fury, relentless-pursuit — the key word does not mean the mechanic here
[reskin] closest refused: trait — "pack-tactics" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: ignores cover on ranged attacks while an ally is within earshot)
[reskin] seat answered, but: the call said "The captain's orders do not die with the archers. While at least one skeleton ally is within earshot, the captain's Long" is carried by "The Line Still Holds", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("ignores cover on ranged attacks while an ally is within earshot") and wrote a trait instead: "The Line Still Holds" -> Traits. While at least one skeleton ally is within earshot, the archer captain's Longbow attacks ignore half cover and three-qua
[reskin] authored row numbers: "The Line Still Holds" — the call declared 0 number(s) promised
[reskin] free signature row: "The Line Still Holds" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] seat takes its clause: "The Line Still Holds" is HANDED "skelton archer capt" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"The Line Still Holds" ("The captain's orders do not die with the archers. While at least one skeleton ally is within earshot, the captain's Longbow attacks ignore half cover and three- [authored: the catalog held no shape for it]")
[reskin] weapons answered: Bone Shield = shield; Longbow = longbow
[reskin] weapon table: "Longbow" — a launcher, never thrown, range 150/600
[reskin] languages by mind: "None" -> "Common plus the languages it knew in life" (sapient)
[reskin] print canon type: the call answered type_source=user for undead, but the GM's words do not name it — the Skeleton's own type stands
[reskin] print canon alignment: Lawful Neutral -> Lawful Evil — the Skeleton's (the Kobold printed Chaotic Neutral — the critic's second species read)
[reskin] print canon languages: "Common plus the languages it knew in life" -> "Understands Common plus one other language but can't speak" — the Skeleton's
[reskin] print canon attack: "Bone Shield" -> "Shortsword" — the Skeleton's own row
[reskin] print canon attack: "Longbow" -> "Shortbow" — the Skeleton's own ranged row
[reskin] immunities stamped for type: Undead -> Poison; Exhaustion, Poisoned
[reskin] print canon defenses: vulnerabilities none -> Bludgeoning — the Skeleton's own header lines
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "The Line Still Holds" [no template]
[reskin] typed change asked: 0 kept, 0 refused
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] name check asked: 1 row(s) the model named: "The Line Still Holds"
[reskin] name check: "The Line Still Holds" promises other — no mismatch the engine can confirm
[reskin] element expressed: The Line Still Holds carries "commands a rank of skeleton archers" — "While at least one skeleton ally is within earshot"
[reskin] audit: [The Line Still Holds: The trait hangs on whether a…le at least one skeleton ally is within earshot")]
[reskin] audit defect: Traits/"The Line Still Holds" [model-written] high untrackable — The trait hangs on whether an ally is 'within earshot', a distance the block never defines, so the GM has no number to check when the captain's cover-ignoring applies. — Replace the earshot trigger with a stated distance or range the GM can measure. (about: "While at least one skeleton ally is within earshot")
[reskin] [gap] lets the captain direct its subordinate skeletons to each make one Longbow attack against a target it chooses — "The captain's voice cracks across the field and one skeleton in its line looses a shot in answer — each skeleton within earshot of the captain's command makes one Longbow attack at a target the captain chooses. The captain may order this in place of its own attack, threading the bolts through the same crossfire it has always drilled." — Skeleton Archer Captain [seat: action [action/save/damage]] (closest offered: answering-strike) [effect: damage] [menu: herd rally ground-burst curse-debt wind-up execute spew thrown-burst-seed drain blighted-ground shield-bash terror-pulse slow-bolt disarm push-prone reveal throw-retrieve answering-strike] [same-cell unoffered: trample leap thrown-burst condition-payoff active-toll burrow-ambush] [same-seat rejected: swallow:hold-shape trample:role leap:role thrown-burst:role gaze-single:role snare:role reel:role condition-payoff:role seal:body-verdict lure:role hook-drag:hold-shape active-toll:body-verdict pull-through:role random-ray:body-verdict burrow-ambush:movement obstacle-pull:hold-shape pacify:role escalating-dread:role snare-bolt:role sensory-strike:role exploiter:needs-imposed] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path twist
[reskin] done: "Skeleton Archer Captain" — donor defender-3, CR 3
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] not statted: nothing listed
[harness] enrichment not run (1 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
!! [ENRICHMENT] Failed to enrich Skeleton Archer Captain: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] replay identical to 34-skeleton-archer-captain.json
```

---

## 35. Throatsworn Initiate — CR 1/4

**Input:** `need a quick mook for a cult, 5 of them, knife guys`
**Donor:** skirmisher-1 -> CR 0.25
**Signature:** library

### Block
```
Throatsworn Initiate
Medium humanoid, neutral evil
Armor Class

13 (leather)

Hit Points: 

11 (2d8 + 2)

Speed: 

30 ft.

STR	DEX	CON	INT	WIS	CHA


10 (+0)

	

14 (+2)

	

12 (+1)

	

8 (-1)

	

12 (+1)

	

6 (-2)

Skills: 

Perception +3, Stealth +4

Saving Throws: 

DEX +4

Senses: 

passive Perception 13

Languages: 

Common

Challenge

1/4 (50 XP)

Proficiency Bonus:

+2

Pack Tactics.The initiate has advantage on an attack roll against a target if at least one of the initiate's allies is within 5 feet of that target and the ally is not incapacitated.
Skittering Coward.The initiate ignores difficult terrain, and opportunity attacks against it are made with disadvantage.
Fleet Agility (Bonus Action).The initiate takes the Dash or Disengage action.

Actions
Knife: Melee Weapon Attack: +4 to hit, reach 5 ft., one target. Hit: 6 (1d8 + 2) piercing damage, and the initiate has advantage on its next attack roll against the target before the end of its next turn.
Thrown Knife: Ranged Weapon Attack: +4 to hit, range 20/60 ft., one target. Hit: 5 (1d6 + 2) piercing damage.
Pinning Throw: One creature within 30 feet must succeed on a DC 11 Dexterity saving throw or be restrained until the end of its next turn.
```

### Trace
```
[harness] restored 3 taken name(s) the recording carried
[path] refused: class receipt "knife guys" names no class and is not in the head clause ("need a quick mook for a cult")
[path] homebrew — "cult, 5 of them, knife guys" (call)
[route] skirmisher type=Humanoid mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | skirmisher: ✓ ("quick mook") | skirmisher: no line key in the words — the model's read of its quote
[concept] resolve: archetype=skirmisher type=Humanoid typeFrom=the route call themes=armed/bestial mind=sapient style=— energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: fanning out to flank in packs [behavior] | quick darting knife jabs and retreats [behavior] | the blood-oathed cult initiate's knife [object]
[concept] identity: Cult knifehands open by fanning wide around a target, then dart in one at a time to slash at flanks and ankles while the rest circle; each round they jab and retreat, never staying within reach long enough to be pinned. They are cowardly pack predators, breaking and scattering the moment two of their number drop or their leader falls, but viciously emboldened by weight of numbers.
[concept] lore: Sworn into the cult's outer circle with a blade pressed to their own throat, these initiates earn their place by cutting down the unworthy in alleys and back rooms, dreaming of the day the knife turns outward and they are the ones who hold it.
[reskin] mind tier held: INT stays 8 against "ordinary" — the card's 8 is already ordinary
[reskin] mind tier held: WIS stays 12 against "ordinary" — the card's 12 is already ordinary
[reskin] mind tier: CHA 8 -> 6 — the call read this creature as feeble at CR 0.25
[reskin] donor: skirmisher-1 -> CR 0.25
[reskin] seats: action <- "fanning out to flank in packs" | trait <- "the blood-oathed cult initiate's knife"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] claim gate: CR 0.25 but a Humanoid body — the trait seat stays open (print: a material body carries a trait at every tier)
[reskin] named parts leave a slot: "Thrown Knife" keeps the slot the naming call armed with a dagger — the GM typed it
[reskin] named parts: Knife (slot) — the user's words, the engine's numbers
[reskin] named parts landed: 1 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] features: Vex on Knife — the feature table, no call
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the initiate" — the call's own answer (kind), built from the name; the rules would have said "Initiate"
[reskin] inline on stamped rows: "Initiate" -> "the initiate" on 1 row — they were written before the name's form was settled
[reskin] inline form: "the initiate" — the model's own reading of the name
[reskin] the sheet's declared ask: none — the route call named no mechanic
[reskin] lacks asked: nothing taken away
[reskin] the clause is its own quote: trigger "at_will" stands on "knife guys" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "need a quick mook for a cult" -> has (descriptive), head | "5 of them" -> has (descriptive) | "knife guys" -> has (mechanical) [asked: at_will/attack]
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (2 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "The initiate whips a knife at a creature it can see within range, and " names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The initiate fights like a beast in a ring: while two or more of its a" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 15 of 15 answered; not true of this body: spew, snare-bolt, blink, coating, phase-slip, false-appearance, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, uncanny-sense, mimicry
[reskin] signature idea (action): "The initiate whips a knife at a creature it can see within range, and whether the blade bites or skips off cover, the thrown steel pins the target's attention — the target must succeed on a Dexterity saving throw or be unable to willingly move away from the initiate until the end of its next turn as it flinches and tracks the circling pack." [action/save/condition] [family: mark] — menu: lure, sensory-strike, disarm, thrown-burst-seed, pacify, escalating-dread, terror-pulse, push-prone, reveal (+ shelf: delayed-brand, patient-defense, aggro-curse, self-invisibility, focus, feint-slip, pounce)
[reskin] composed candidates: none action — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: lure (save/condition), sensory-strike (save/condition), pacify (save/condition)
[reskin] classification handed to the fit call: shape=attack when=at_will
[reskin] word match declined by the call: sensory-strike, pacify, escalating-dread, terror-pulse, push-prone, disarm, reveal — the key word does not mean the mechanic here
[reskin] closest refused: action — "lure" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: prevents the target from willingly moving away without charming or fri)
[reskin] seat answered, but: the call said "The initiate whips a knife at a creature it can see within range, and whether the blade bites or skips off cover, the th" is carried by "Pinning Throw", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: action — the call was asked to write an action for "The initiate whips a knife at a creature it can see within range, and " and wrote no row of that kind (refused: "Pinning Throw" — the row does nothing on a failed save — say what the target suffers: a condition it gains, a forced movement, or damage)
[reskin] seat asked again: action — the first answer was refused ("Pinning Throw" — the row does nothing on a failed save — say what the target suffers: a condition it gains, a); asking once more with the reason
[reskin] seat answered, but: the call said "The initiate whips a knife at a creature it can see within range, and whether the blade bites or skips off cover, the th" is carried by "Pinning Throw", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: action — the call refused every template for no_fit ("prevents the target from willingly moving away without charming or fri") and wrote an action instead: "Pinning Throw" -> Actions. *Dexterity Saving Throw*: DC 11, one creature within 30 feet. *Failure:* The target has the Restrained condition until t
[reskin] authored row numbers: "Pinning Throw" — the call declared (unanswered) number(s) promised
[reskin] seat landed on the second try: action — "Pinning Throw" after ""Pinning Throw" — the row does nothing on a failed save — say what the target su"
[reskin] value check: "Pinning Throw" EV 2.8 vs floor 2.6 (one attack of 1) — worth the trade
[reskin] signature authored: no template — the seat wrote it -> Actions/"Pinning Throw" ("The initiate whips a knife at a creature it can see within range, and whether the blade bites or skips off cover, the thrown steel pins the target's attention — [authored: the catalog held no shape for it]")
[reskin] signature idea (trait): "The initiate fights like a beast in a ring: while two or more of its allies are within reach of the same creature, its knife strikes against that creature deal extra damage as they find the flanks and ankles the pack has opened." [trait/always/damage] [family: payoff] — menu: phobia, bloodied-fury, blood-frenzy, pack-tactics, shielded-mind, bound, undead-fortitude, kill-denial
[reskin] composed candidates: none trait — the payoff family composes a rider and this is the trait seat
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does damage; leading: blood-frenzy (always/damage), pack-tactics (always/damage), phobia (always/condition)
[reskin] classification handed to the fit call: shape=attack when=at_will
[reskin] word match declined by the call: blood-frenzy, phobia, bloodied-fury, shielded-mind, bound, undead-fortitude, kill-denial — the key word does not mean the mechanic here
[reskin] signature template (trait): pack-tactics -> Traits/"Pack Flanking" ("while two or more of its allies are within reach of the same creature, its knife [verb: pack:idea, flanks:idea]")
[reskin] one mechanic, one name: Traits/"Pack Flanking" -> "Pack Tactics" — this row is pack-tactics and does what every pack-tactics row does; a bespoke name would promise more than the text delivers
[reskin] credit check: 1 request(s) — 1 yes, 0 part, 0 no
[reskin] weapons answered: Knife = dagger; Thrown Knife = dagger
[reskin] weapon dice follow the weapon: the GM's "Knife" is a dagger (d4) — "6 (1d8 + 2)" becomes "7 (2d4 + 2)"
[reskin] weapon dice follow the weapon: "Thrown Knife" is a dagger (d4) — "5 (1d6 + 2)" becomes "4 (1d4 + 2)", print's rule of keeping the die and scaling the count
[reskin] weapon table: "Thrown Knife" — thrown, range 20/60
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] name-canon stands down: the path answered homebrew on "cult, 5 of them, knife guys" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] final price: print's Multiattack: the round ran 7 against the card's 5 — the attack rows re-solve at 75% (1 attacks off one row after a supersede)
[reskin] free-row budget by card size: CR 0.25 sits in band 0-2, where print runs 1-4 rows (p20-p90, Multiattack excluded); this card already carries 5 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 0) — "Pinning Throw" [no template]
[reskin] ask vs row ok: "knife guys" -> "Knife" — trigger at_will
[reskin] lint: 0 findings
[reskin] name check asked: 2 row(s) the model named: "Skittering Coward", "Pinning Throw"
[reskin] name check: "Skittering Coward" promises movement — no mismatch the engine can confirm
[reskin] name check: "Pinning Throw" promises condition (Restrained) — no mismatch the engine can confirm
[reskin] element claim revoked: "Pinning Throw" claims "quick darting knife jabs and retreats" but the audit judged that nothing in the row carries it; the name advertises nothing, so the row stands as decoration
[reskin] sameness: 1 of 1 free row(s) express nothing their rules carry — counted as decoration ("Pinning Throw")
[reskin] audit: [Pinning Throw: A thrown blade that pins produces n…l as pins. (about: "one creature within 30 feet")]
[reskin] audit defect: Actions/"Pinning Throw" [model-written] medium weak — A thrown blade that pins produces no damage at all, so the row's own fiction of a knife strike lands as a bare Restrained-until-next-turn with no teeth. — Add a small Piercing payload to the failure clause so the throw actually hurts as well as pins. (about: "one creature within 30 feet")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] clause unresolved: "Pinning Throw" carries "The initiate whips a knife at a creature it can see with", which matches no clause on the sheet — no coverage credit by id
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 0 expressed, 1 decoration, 1 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] done: "Throatsworn Initiate" — donor skirmisher-1, CR 0.25
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] not statted: nothing listed
[reskin] 2014 conversion: one lint-gated call — both printings saved
[harness] enrichment not run (0 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[judge] 1 request(s): 1 yes, 0 part, 0 no
[judge] "knife guys" — yes (Knife) [engine: answered (Knife)]
[harness] replay identical to 35-throatsworn-initiate.json
```

---

## 36. Dunegorge — CR 5

**Input:** `something for a desert`
**Donor:** brute-5-grappler -> CR 5
**Signature:** library

### Block
```
Dunegorge

Large Elemental, Unaligned

AC 14
Initiative -1 (9)

HP 102 (12d10 + 36)

Speed 30 ft., Burrow 30 ft.

MOD
SAVE
STR
16
+3
+6
INT
4
-3
-3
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
+3
CHA
4
-3
-3

Skills Athletics +6, Perception +3

Immunities Poison; Exhaustion, Poisoned

Senses tremorsense 60 ft.; Passive Perception 13

Languages None

CR 5 (XP 1,800; PB +3)

Traits

Scouring Vortex. At the end of each of the dunegorge's turns, each creature in a 5-foot Emanation originating from the dunegorge takes 5 (1d10) Thunder damage.

Actions

Multiattack. The dunegorge makes two Bite attacks. It can replace one attack with a use of Sinkhole Eruption if available.

Bite. Melee Attack Roll: +6, reach 5 ft. 16 (3d8 + 3) Piercing damage. If the target is a Large or smaller creature, it has the Grappled condition (escape DC 14). While Grappled, the target has the Restrained condition.

Sinkhole Eruption (Recharge 5-6). Dexterity Saving Throw: DC 14, one creature within 30 feet. Failure: The target is pulled up to 10 feet straight toward the dunegorge, and the target has the Prone condition.

📁
Move to folder
👤
Create NPC
🔄
Regenerate
🗑️
Delete
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Throatsworn Initiate: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 4 taken name(s) the recording carried
[concept] thin concept expanded before routing: something for a desert — The Sandmaw lies buried beneath dune crests with only a faint siphon-tip of grit showing, then erupts to engulf a victim's legs and drag it under in a churning whirlpool of sand; once the prey is submerged it seals the surface and slowly grinds, letting the desert's heat and
[concept] expansion answered: type=Elemental (type_source=user) material=sand size=Large mind=bestial
[concept] expansion attack mode: melee
[concept] expansion signature: engulf
[path] homebrew — "something for a desert" (call)
[route] brute-grappler type=Elemental mechanics=grapple, engulf — casts: the call reads no worked magic here | hold_shape refused: the call answered contain but quoted "erupts to engulf a victim's le", which is not in the GM's words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-grappler: ✓ ("erupts to engulf a victim's legs and dra") | brute-grappler: key "engulf" (class verb)
[concept] resolve: archetype=brute type=Elemental typeFrom=the route call themes=elemental/devouring mind=bestial style=grappler energy=Thunder mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: grapple, engulf
[concept] signature elements: buried ambush from beneath the dunes [behavior] | engulfing and submerging prey in churning sand [behavior] | a body of loose, grinding, abrasive sand [body]
[concept] identity: The Sandmaw lies buried beneath dune crests with only a faint siphon-tip of grit showing, then erupts to engulf a victim's legs and drag it under in a churning whirlpool of sand; once the prey is submerged it seals the surface and slowly grinds, letting the desert's heat and abrasion do the work before it surfaces fully. Every round it remains buried it repositions beneath the fight, erupting again where the ground moves, and it never fights above the sand for long—at half health it flees by diving and does not resurface unless cornered.
[concept] lore: A Sandmaw is a desert-born monstrosity grown from the swallowed remains of beasts and travelers in shifting sands; it seeks only the warmth and struggle of living prey to add to its grinding, ever-hungry mass.
[reskin] mind tier held: INT stays 4 against "capable" — the call read this creature as bestial, so only "feeble" could lower its INT
[reskin] mind tier held: WIS stays 10 against "ordinary" — the card's 10 is already ordinary
[reskin] mind tier held: CHA stays 4 against "feeble" — the card's 4 is already feeble
[reskin] donor: brute-5-grappler -> CR 5
[reskin] seats: action <- "buried ambush from beneath the dunes" | trait <- "a body of loose, grinding, abrasive sand"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the dunegorge" — the call's own answer (kind), built from the name
[reskin] inline form: "the dunegorge" — the model's own reading of the name
[reskin] save dc derived: DC 13, 15 -> 14 (8 + PB 3 + the sheet's best 3) — no stat on the sheet reached it
[reskin] the sheet's declared ask: grapple — the route call's one answer for the whole concept
[reskin] alignment by mind: "Neutral" -> Unaligned — a Elemental the call reads as bestial at INT 4 holds no ethics (owner's ruling, 2026-11-15)
[reskin] lacks asked: nothing taken away
[reskin] clauses: "something for a desert" -> has (descriptive), head
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause; the call rolls unanchored as before
[reskin] idea unanchored: action — "The dunegorge bursts from the sand in a whirling sinkhole, dragging ev" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The dunegorge grinds the sand around it into a shifting, abrasive vort" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 32 of 32 answered; not true of this body: shield-bash, active-toll, random-ray, herd, drain, shell-withdraw, rally, coating, heated-body, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, death-burst, life-drain
[reskin] engulf engine withheld: Bonus Actions/"Swallow" leaves — the route call read this creature's hold as unanswered, not contain; the grapple stands and citations of the row are swept
[reskin] menu pruned: action — push-prone, exploiter (the sheet cannot render them)
[reskin] signature idea (action): "The dunegorge bursts from the sand in a whirling sinkhole, dragging every nearby creature down with it. Each creature within 10 feet of the eruption must succeed on a Dexterity saving throw or be pulled 10 feet toward the dunegorge and have the Grappled condition (escape DC 14)." [action/save/condition] [family: drag] — menu: condition-payoff, ground-burst, spew, burrow-ambush, escalating-dread, terror-pulse, thrown-burst-seed, wind-up, gaze-single, snare, seal, lure, pacify, snare-bolt (+ shelf: leap, second-wind, aggro-curse, self-invisibility, focus, answering-strike, affliction, contagion, stunning-strike, charge-push, hook-rider, pounce)
[reskin] composed candidates: none action — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — grapple: hook-rider
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: hook-rider (on_hit/movement), escalating-dread (save/condition), terror-pulse (save/condition)
[reskin] classification handed to the fit call: mechanic=grapple, engulf
[reskin] word match declined by the call: escalating-dread, terror-pulse, gaze-single, lure, pacify, burrow-ambush, ground-burst — the key word does not mean the mechanic here
[reskin] closest refused: action — "snare" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: pulls nearby creatures toward the creature and grapples them on a fail)
[reskin] seat answered, but: the call said "The dunegorge bursts from the sand in a whirling sinkhole, dragging every nearby creature down with it. Each creature wi" is carried by "Sinkhole Eruption", and no such row is on this sheet — the clause stays open
[reskin] seat authoring refused: action — the authored row re-imposes Grappled, which this sheet's own attack row already applies; that fiction belongs in the attack's rider and the nearest template stands in
[reskin] seat asked again: action — the first answer was refused (the row re-imposes a condition this sheet's own attack already applies); asking once more with the reason
[reskin] seat answered, but: the call said "The dunegorge bursts from the sand in a whirling sinkhole, dragging every nearby creature down with it. Each creature wi" is carried by "Sinkhole Eruption", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: action — the call refused every template for no_fit ("pulls nearby creatures toward the creature and grapples them on a fail") and wrote an action instead: "Sinkhole Eruption (Recharge 5-6)" -> Actions. *Dexterity Saving Throw*: DC 14, one creature within 30 feet. *Failure:* The target is pulled up to 10 feet straight tow
[reskin] authored row numbers: "Sinkhole Eruption (Recharge 5-6)" — the call declared (unanswered) number(s) promised
[reskin] seat landed on the second try: action — "Sinkhole Eruption (Recharge 5-6)" after "the row re-imposes a condition this sheet's own attack already applies"
[reskin] value check: "Sinkhole Eruption (Recharge 5-6)" EV 2.3 vs floor 8.8 (the whole Multiattack (2 attacks)) — still under — needs a condition from the worth-an-attack list (logged)
[reskin] signature under the floor, and kept: "Sinkhole Eruption (Recharge 5-6)" — the ladder could not lift it and nothing stands in, so the row the model wrote stays as written
[reskin] signature authored: no template — the seat wrote it -> Actions/"Sinkhole Eruption (Recharge 5-6)" ("The dunegorge bursts from the sand in a whirling sinkhole, dragging every nearby creature down with it. Each creature within 10 feet of the eruption must succee [authored: the catalog held no shape for it]")
[reskin] signature idea (trait): "The dunegorge grinds the sand around it into a shifting, abrasive vortex. The ground within 10 feet of the dunegorge is difficult terrain, and any creature that starts its turn in the area takes 5 (1d10) Piercing damage from the scouring grit." [trait/always/damage] [family: zone] — menu: false-appearance, phobia, terrain-walk, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, uncanny-sense, earth-glide, tunneler, berserk, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura, kill-denial, assassinate (+ shelf: weapon-lodge)
[reskin] composed candidates on the menu: trait — composed:zone:damage (the zone family's options, built before the call looks)
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does damage; leading: blood-frenzy (always/damage), pack-tactics (always/damage), assassinate (always/damage)
[reskin] classification handed to the fit call: mechanic=grapple, engulf
[reskin] row composed from the family's own options: trait — composed:zone:damage: the call picked it off the menu (what no printed template did: unstated)
[reskin] free signature row: trait — "composed:zone:damage" quotes nothing the GM typed and matches no key-table verb, but the call names the element it expresses: "a body of loose, grinding, abrasive sand" — a receipt the trait seat can produce. Earns no clause credit; the homebrew path allows 1 and this is number 2
[reskin] free signature row: "Scouring Vortex" — the trait seat cannot quote the GM, but the call names the element it expresses: "a body of loose, grinding, abrasive sand". Earns no clause credit; the homebrew path allows 1 and this is number 3
[reskin] signature template (trait): composed:zone:damage -> Traits/"Scouring Vortex" ("the idea describes a persistent aura of grinding sand that damages creatures sta [shape fit, no verb match]")
[reskin] weapons answered: Bite = none
[reskin] chassis nova: "Sinkhole Eruption (Recharge 5-6)" — the brute-5-grappler's own nova row; geometry, cap and rider lines below are its edits
[reskin] immunities stamped for type: Elemental -> Poison; Exhaustion, Poisoned
[reskin] name-canon stands down: the path answered homebrew on "something for a desert" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] vulnerability rejected — "Cold" has no warrant in the concept's own text (print's default is none)
[reskin] multiattack replacement clause: It can replace one attack with a use of Sinkhole Eruption (Recharge 5-6).
[reskin] free row kept as one of its kind: Traits/"Scouring Vortex" stays — the first trait kept, and print's card for CR 5 has room for 4 (budget 1, 1 kept so far)
[reskin] free-row budget: 2 candidate(s) reached the finished sheet, 2 kept (budget 1) — "Sinkhole Eruption" [no template], "Scouring Vortex" [no template]
[reskin] sheet lint: citation-gate-mismatch: Multiattack: cites "Sinkhole Eruption", which is gated (Recharge 5-6), without "if available"
[reskin] lint: citation-gate-mismatch: Multiattack: cites "Sinkhole Eruption", which is gated (Recharge 5-6), without "if available"
[reskin] name check asked: 3 row(s) the model named: "Bite", "Sinkhole Eruption", "Scouring Vortex"
[reskin] name check: "Bite" promises damage, says damage ("Bite", Piercing) — no mismatch the engine can confirm
[reskin] name check: "Sinkhole Eruption" promises movement — no mismatch the engine can confirm
[reskin] name check: "Scouring Vortex" promises damage, says damage ("Scouring", Thunder) — no mismatch the engine can confirm
[reskin] element expressed: Sinkhole Eruption carries "buried ambush from beneath the dunes" — "The target is pulled up to 10 feet straight toward the dunegorge, and the target"
[reskin] element expressed: Scouring Vortex carries "a body of loose, grinding, abrasive sand" — "each creature in a 5-foot Emanation originating from the dunegorge takes 5 (1d10"
[reskin] audit: [Sinkhole Eruption (Recharge 5-6): The save entry h… DC 14, one creature within 30 feet. *Failure:*"), Sinkhole Eruption (Recharge 5-6): The signature re…led up to 10 feet straight toward the dunegorge"), Sinkhole Eruption (Recharge 5-6): A 'sinkhole erup…led up to 10 feet straight toward the dunegorge"), Scouring Vortex: A scouring vortex of abrasive san…element. (about: "takes 5 (1d10) Thunder damage")]
[reskin] audit rename blocked — "Sinkhole Eruption" -> "Sand Tug" would drop the GM's own word "sinkhole"
[reskin] audit defect: Actions/"Sinkhole Eruption" [model-written] medium wording — The save entry has no *Success:* clause, so a successful save leaves the outcome unstated (only the official phrasing '*Failure:* ...' alone with no success line is standard, but here a target that succeeds is left with no described result, an adjudication gap). — Add an explicit *Success:* line stating no effect, or restructure the entry so the failure clause follows the standard 'on a failed save' phrasing. (about: "*Dexterity Saving Throw*: DC 14, one creature within 30 feet. *Failure:*")
[reskin] audit defect: Actions/"Sinkhole Eruption" [model-written] medium weak — The signature recharge action deals no damage at all, so a creature built on biting and grinding sand spends its limited recharge slot on a 10-foot tug plus Prone, a payload with no teeth behind the fiction of a collapsing dune. — Have the eruption deal damage (e.g. Bludgeoning from the collapsing sand) in addition to the pull and Prone, so the recharge row is worth its slot. (about: "The target is pulled up to 10 feet straight toward the dunegorge")
[reskin] audit defect: Traits/"Scouring Vortex" [model-written] medium misnamed — A scouring vortex of abrasive sand promises grinding slashing or bludgeoning contact, yet the row deals Thunder with no sand, abrasion, or debris expressed in its text. — Change the damage type to one the fiction of grinding sand supports, or rewrite the trait so its text carries the abrasive element. (about: "takes 5 (1d10) Thunder damage")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] clause unresolved: "Sinkhole Eruption (Recharge 5-6)" carries "The dunegorge bursts from the sand in a whirling sinkhol", which matches no clause on the sheet — no coverage credit by id
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 2 expressed, 0 decoration, 2 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] multiattack citation synced: "Multiattack" cites each row as the row is named — a gated row reads "if available" as print writes it, an ungated row reads bare
[reskin] sheet lint re-read at ship: 1 finding(s) stored before the audit and the derivation, 0 on the finished sheet
[reskin] done: "Dunegorge" — donor brute-5-grappler, CR 5
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] not statted: nothing listed
[harness] enrichment not run (0 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[harness] replay identical to 36-dunegorge.json
```

---

## 37. Hat-Thief Monkey — CR 1

**Input:** `can you make a flying monkey that steals hats lol`
**Donor:** skirmisher-3-winged -> CR 1 (invented — no printed peer)
**Signature:** dropped

### Block
```
Hat-Thief Monkey

Small Monstrosity, Chaotic Neutral

AC 14
Initiative +2 (12)

HP 27 (6d6 + 6)

Speed 30 ft., Fly 60 ft., Climb 30 ft.

MOD
SAVE
STR
14
+2
+2
INT
15
+2
+2
MOD
SAVE
DEX
14
+2
+4
WIS
15
+2
+2
MOD
SAVE
CON
12
+1
+1
CHA
8
-1
-1

Skills Perception +4, Stealth +4

Senses darkvision 60 ft.; Passive Perception 14

Languages Common

CR 1 (XP 200; PB +2)

Traits

Grip and Glide. While the monkey has a grip on a surface, the monkey can climb sheer surfaces and hang from ceilings without an ability check, and it does not fall — it glides down on its membranes instead of taking falling damage.

Flyby. The monkey doesn't provoke Opportunity Attacks when it flies out of an enemy's reach.

Light Fingers. Once on each of its turns when the monkey hits a creature with a melee attack, it can take one object weighing 10 pounds or less that the target is wearing or carrying but isn't holding, and it can then move up to half its Speed without provoking Opportunity Attacks.

Actions

Multiattack. The monkey makes two Claw attacks.

Claw. Melee Attack Roll: +4, reach 5 ft. 6 (1d8 + 2) Slashing damage. If the monkey flew at least 20 feet in a straight line toward the target immediately before the hit, the target takes an extra 4 (1d8) Slashing damage and, if it is Medium or smaller, has the Prone condition.

Steal Sweep (Recharge 5-6). The monkey flies up to its Speed without provoking Opportunity Attacks. Each creature it passes within 5 feet during this movement is targeted once by the following effect. Dexterity Saving Throw: DC 11. Failure: 6 (1d12) Bludgeoning damage, and the target has the Prone condition.

Bonus Actions

Aerial Agility. The monkey takes the Dash or Disengage action.

📁
Move to folder
👤
Create NPC
🔄
Regenerate
🗑️
Delete
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Dunegorge: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 5 taken name(s) the recording carried
[path] homebrew — "can you make a flying monkey that steals hats lol" (call)
[route] skirmisher-winged type=Monstrosity mechanics=none — casts: the call reads no worked magic here | hold_shape: grip on the GM's own words "a flying monkey that steals hats" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | skirmisher-winged: ✓ ("a flying monkey") | skirmisher-winged: no line key in the words — the model's read of its quote
[concept] hints: winged→style ✓ ("a flying monkey that steals hats")
[concept] resolve: archetype=skirmisher type=Monstrosity typeFrom=the route call themes=bestial/aerial mind=sapient style=winged energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: snatching hats and headgear off heads [behavior] | leathery gliding wings and prehensile tail [body] | hoarding stolen hats as rank [behavior]
[concept] identity: A chattering, hide-winged monkey that shadows a party through canopy and cliff, waiting for the moment a hat lifts or a helm slips loose. Every round it dives to snatch the worn item off the best-dressed target, then spirals up to taunt and dangle the prize before dropping it into a ravine or a nest-hoard. It is a born thief, not a soldier: at the first sign of real blood or a drawn blade it screeches, flees skyward, and shadows the group from a safer distance, waiting to try again.
[concept] lore: These thieving monkeys nest in the cliff-forests where old trade roads pass, and they hoard stolen hats, helms, and plumed caps as their only currency of rank — a monkey with the tallest hat rules the troop.
[reskin] mind tier held: CHA stays 8 against "ordinary" — the card's 8 is already ordinary
[reskin] mind tier: INT 8 -> 15 — the call read this creature as capable at CR 1
[reskin] mind tier: WIS 12 -> 15 — the call read this creature as capable at CR 1
[reskin] donor: skirmisher-3-winged -> CR 1 (invented — no printed peer)
[reskin] seats: action <- "snatching hats and headgear off heads" | trait <- "leathery gliding wings and prehensile tail"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] claim gate: CR 1 but the words claim a capability ("can") — the wildcard stays open
[reskin] claim gate: CR 1 but a Monstrosity body — the trait seat stays open (print: a material body carries a trait at every tier)
[reskin] ranged row off: Ranged Attack — this body is not a thrower, a caster, artillery, or a giant, and the concept claims no ranged mode (print: a claw-and-bite body has no ranged row)
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the monkey" — the call's own answer (kind), built from the name
[reskin] inline form: "the monkey" — the model's own reading of the name
[reskin] the sheet's declared ask: none — the route call named no mechanic
[reskin] lacks asked: nothing taken away
[reskin] clauses: "can you make a flying monkey" -> has (descriptive), head | "steals hats lol" -> has (mechanical) [asked: on_hit/condition] [askMechanic: relic]
[reskin] open asks handed to the idea call: "steals hats lol" [relic] (1 descriptive head(s) withheld — the call is shown asks, not the creature)
[reskin] idea anchored: action — "When the monkey hits with a Claw attack against a creature that is wea" answers the GM's "steals hats lol"
[reskin] idea unanchored: trait — "Leathery wing-flaps and a curling prehensile tail let the monkey cling" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 27 of 27 answered; not true of this body: snare-bolt, coating, phase-slip, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, warded-mending, gaze-aura, blurred-form, death-burst, kill-denial, life-drain
[reskin] pick: "steals hats lol" — light-fingers (partial); not acted on: called partial, not exact — missing: steals hats specifically off a hit; but template takes any worn/carried object
[reskin] menu: taste stands down — action answers the GM's "steals hats lol", so role and style do not filter the menu (legality still does); 3 template(s) offered
[reskin] menu pruned: action — thrown-burst-seed (the sheet cannot render them)
[reskin] signature idea (action): "When the monkey hits with a Claw attack against a creature that is wearing or carrying something on its head, the monkey must make a Dexterity (Sleight of Hand) check contested by the target's Strength or Dexterity save; on a success the item is torn free into the monkey's grasp and the target has the Blinded condition until the end of its next turn as cloth or helm is dragged over its eyes." [rider/on_hit/condition] [family: mark] — menu: hook-rider, isolation, snatch (+ shelf: lure, sensory-strike, disarm, delayed-brand, exploiter, pacify, escalating-dread, terror-pulse, slow-bolt, curse-debt, reveal, patient-defense, second-wind, aggro-curse, self-invisibility, focus, feint-slip, rampage, lay-on-hands, riposte, answering-strike)
[reskin] lead by this seat's own clause: action — "relic" from the clause this seat serves, not the sheet's "none"
[reskin] composed candidates: none action — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does condition; leading: snatch (on_hit/condition), hook-rider (on_hit/movement), isolation (on_hit/damage)
[reskin] keys would have bound: action — disarm (steal)
[reskin] classification handed to the fit call: shape=condition when=on_hit
[reskin] word match declined by the call: snatch, disarm, sensory-strike — the key word does not mean the mechanic here
[reskin] closest refused: action — "snatch" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: rips a worn item off the target and blinds it until the end of its nex)
[reskin] clause already answered: "steals hats lol" is carried by "Hat Snatch" — the seat read the sheet and declined to write a second row for it
[reskin] seat stands down: action — "steals hats lol" is already carried by a row on this sheet; no second row is written for it
[reskin] decline reason: action — the call answered none and names it "no_fit" — the GM's words key disarm, which the pool did not offer for this idea's declared trigger (since 2026-10-27 the keys rank and gate but no longer inject)
[reskin] key match declined: action — "disarm" is keyed by the GM's steal and was on the call's menu, which the call read as a collision, not the mechanic; since 2026-10-26 the words no longer seat it first — the idea's stamps order the menu — so this records a decline, not an overruled nomination
[reskin] signature miss: action — "When the monkey hits with a Claw attack against a creature that is wearing or carrying something on its head, the monkey must make a Dexterity (Sleight of Hand) check contested by the target's Strength or Dexterity save; on a success the item is torn free into the monkey's grasp and the target has the Blinded condition until the end of its next turn as cloth or helm is dragged over its eyes." [rider/on_hit/condition] — the model found no template that holds it (offered: snatch, hook-rider, isolation, sensory-strike, disarm)
[reskin] signature seat empty — no template held the idea and the seat wrote no row; nothing stands in (owner, 2026-11-23)
[reskin] signature idea (trait): "Leathery wing-flaps and a curling prehensile tail let the monkey cling to cliff faces and branch-crowns: the monkey can climb sheer surfaces and hang from ceilings without a check, and it does not fall while it has any grip on a surface — it simply glides down on its membranes instead of taking falling damage." [trait/always/movement] [family: breach] — menu: spider-climb, phobia, terrain-walk, bloodied-fury, blood-frenzy, pack-tactics, shielded-mind, relentless-pursuit, bound, relic-object, undead-fortitude, mimicry, truth-aura, fear-aura
[reskin] composed candidates: none trait — the breach family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does movement; leading: spider-climb (always/movement), terrain-walk (always/movement), relentless-pursuit (always/movement)
[reskin] classification handed to the fit call: shape=condition when=on_hit
[reskin] word match declined by the call: terrain-walk, relentless-pursuit, bound, phobia, bloodied-fury, blood-frenzy, pack-tactics, shielded-mind, relic-object, undead-fortitude, mimicry, truth-aura, fear-aura — the key word does not mean the mechanic here
[reskin] closest refused: trait — "spider-climb" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: an on-hit rider that clings to or grapples the target it strikes, stic)
[reskin] seat authored the row: trait — the call refused every template for no_fit ("an on-hit rider that clings to or grapples the target it strikes, stic") and wrote a trait instead: "Grip and Glide" -> Traits. While the monkey has a grip on a surface, the monkey can climb sheer surfaces and hang from ceilings without an ability 
[reskin] authored row numbers: "Grip and Glide" — the call declared 0 number(s) promised
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Grip and Glide" ("Leathery wing-flaps and a curling prehensile tail let the monkey cling to cliff faces and branch-crowns: the monkey can climb sheer surfaces and hang from ceili [authored: the catalog held no shape for it]")
[reskin] sort: "steals hats lol" — needs a row (hat stealing is a table action not covered by any ability)
[reskin] pick at the catch-up point: "steals hats lol" -> light-fingers (partial) — placed as "Light Fingers" (Traits)
[reskin] weapons answered: Claw = none; Steal Sweep = none
[reskin] chassis nova: "Steal Sweep (Recharge 5-6)" — the skirmisher-3-winged's own nova row (its "Diving Attack", renamed by the model); geometry, cap and rider lines below are its edits
[reskin] speed by concept: added Climb 30 ft. — the concept's movement set decides
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] name-canon stands down: the path answered homebrew on "can you make a flying monkey that steals" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] free-row budget by card size: CR 1 sits in band 0-2, where print runs 1-4 rows (p20-p90, Multiattack excluded); this card already carries 5 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 0) — "Grip and Glide" [no template]
[reskin] ask vs row ok: "steals hats lol" -> "Light Fingers" — trigger on_hit
[reskin] save re-derived after a retype: Actions/Steal Sweep — a Strength save for a condition the row IMPOSES, which calls for Dexterity or Constitution (A2: a condition the row merely requires does not pick the stat)
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] name check asked: 4 row(s) the model named: "Grip and Glide", "Flyby", "Claw", "Steal Sweep"
[reskin] name check: "Grip and Glide" promises movement — no mismatch the engine can confirm
[reskin] name check: "Flyby" promises movement — no mismatch the engine can confirm
[reskin] name check: "Claw" promises damage, says damage ("Claw", Slashing) — no mismatch the engine can confirm
[reskin] name check: "Steal Sweep" promises damage (Prone), says damage ("Sweep", Bludgeoning) — no mismatch the engine can confirm
audit finding below confidence gate: Light Fingers The clause about 10 pounds lets it steal belts, cloaks, and other worn items but still leaves it unable to take a held or hatpin-secured item, so the theft fantasy (a worn hat) collides with the "isn't holding" clause whenever a target has a hand on the hat — and nothing distinguishes taking a worn hat from taking a worn backpack.
audit finding below confidence gate: Steal Sweep The sweep steals nothing and deals Bludgeoning despite the name, and the "passes within 5 feet during this movement" clause forces the GM to trace the flight path against each creature on a grid or theatre-of-the-mind, which is not resolvable in a 10-second turn.
audit finding below confidence gate: Steal Sweep A recharge-limited flight-plus-sweep that deals less expected damage than two Claw attacks and imposes only Prone (which the target simply stands from) is not worth spending the action over Multiattack.
[reskin] audit: [Grip and Glide: "Has a grip on a surface" and "doe… without an ability check, and it does not fall")]
[reskin] audit defect: Traits/"Grip and Glide" [model-written] medium open_ended — "Has a grip on a surface" and "does not fall" are states with no defined trigger, cost, or ending — nothing states when the grip begins or ends, so the GM cannot tell mid-turn whether the monkey is falling, climbing, or gliding. — Define grip as a state entered/left by a stated action or trigger, with the falling/gliding outcome attached to the moment of release. (about: "While the monkey has a grip on a surface, the monkey can climb sheer surfaces and hang from ceilings without an ability check, and it does not fall")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] clause unresolved: "Grip and Glide" carries "Leathery wing-flaps and a curling prehensile tail let th", which matches no clause on the sheet — no coverage credit by id
[reskin] [gap] rips a worn item off the target and blinds it until the end of its next turn — "When the monkey hits with a Claw attack against a creature that is wearing or carrying something on its head, the monkey must make a Dexterity (Sleight of Hand) check contested by the target's Strength or Dexterity save; on a success the item is torn free into the monkey's grasp and the target has the Blinded condition until the end of its next turn as cloth or helm is dragged over its eyes." — Hat-Thief Monkey [seat: action [rider/on_hit/condition]] (closest offered: snatch) [effect: condition] [menu: snatch hook-rider isolation sensory-strike disarm] [same-cell unoffered: affliction contagion stunning-strike pounce life-drain bolt-restrain bolt-mark] [same-seat rejected: affliction:cr-range contagion:cr-range stunning-strike:cr-range charge-push:condition-three-ways pounce:condition-three-ways life-drain:body-verdict bolt-restrain:role bolt-drag:role bolt-mark:host-row charge:style] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path homebrew
[reskin] done: "Hat-Thief Monkey" — donor skirmisher-3-winged, CR 1
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] not statted: nothing listed
[harness] enrichment not run (1 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[judge] 1 request(s): 1 yes, 0 part, 0 no
[judge] "steals hats lol" — yes (Light Fingers) [engine: answered (Light Fingers)]
[harness] replay identical to 37-hat-thief-monkey.json
```

---

## 38. Hollow King — CR 20

**Input:** `name: The Hollow King | final boss of a level 15 campaign, lich-like but not a lich, three phases`
**Donor:** caster-21 -> CR 20
**Signature:** library

### Block
```
Hollow King

Medium Undead, Neutral Evil

AC 21
Initiative +3 (13)

HP 283 (27d8 + 162)

Speed 30 ft., Fly 30 ft. (hover)

MOD
SAVE
STR
11
+0
+0
INT
26
+8
+14
MOD
SAVE
DEX
16
+3
+3
WIS
17
+3
+9
MOD
SAVE
CON
22
+6
+12
CHA
20
+5
+5

Skills Arcana +14, Perception +9

Immunities Poison; Exhaustion, Poisoned

Senses darkvision 120 ft.; Passive Perception 19

Languages Common plus the languages it knew in life

CR 20 (XP 25,000; PB +6)

Traits

Legendary Resistance (3/Day). If the hollow king fails a saving throw, it can choose to succeed instead.

Actions

Multiattack. The hollow king makes three attacks, using Grave Bolt or Scepter in any combination. It can replace one attack with a use of Spellcasting to cast Bestow Curse.

Grave Bolt. Ranged Attack Roll: +14, range 80/320 ft. 26 (4d8 + 8) Necrotic damage.

Scepter. Melee Attack Roll: +14, reach 5 ft. 11 (1d6 + 8) Bludgeoning damage plus 10 (3d6) Necrotic damage.

Hollowing Wail (Recharge 5-6). Constitution Saving Throw: DC 22, each creature in a 20-foot Emanation originating from the hollow king. Failure: 66 (12d10) Necrotic damage. Success: Half damage only.

Spellcasting. The hollow king casts one of the following spells, requiring no Material components and using Intelligence as the spellcasting ability (spell save DC 22):

- At Will: Detect Magic, Mage Hand, Bestow Curse, Fear

Reactions

Protective Magic (3/Day). Trigger: The hollow king is hit by an attack roll. Response: The hollow king casts Shield in response, gaining a +5 bonus to AC until the start of its next turn, including against the triggering attack.

Step Out of the Husk. Trigger: The hollow king is reduced to half its Hit Points or fewer. Response: The old body falls away as a husk that remains in the hollow king's space, and the hollow king appears in an unoccupied space within 30 feet of it in a new, angrier shape, its hollow flesh hardening into a second phase of wrath.

Legendary Actions

Legendary Action Uses: 3. Immediately after another creature's turn, the hollow king can expend a use to take one of the following actions. It regains all expended uses at the start of each of its turns.

Grave Volley. The hollow king makes one Grave Bolt attack.

Throne Step. The hollow king teleports up to 30 feet to an unoccupied space it can see. The hollow king can't take this action again until the start of its next turn.

Crown Terror. Wisdom Saving Throw: DC 22, one creature within 30 feet. Failure: The target has the Frightened condition until the end of its next turn.

📁
Move to folder
👤
Create NPC
🔄
Regenerate
🗑️
Delete
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Hat-Thief Monkey: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 6 taken name(s) the recording carried
[path] homebrew — title King — "lich-like but not a lich" (call)
[route] caster (artillery) type=Undead mechanics=none — casts: implied by the kind — "lich-like but not a lich" | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | caster: ✓ ("lich-like but not a lich") | caster: no line key in the words — the model's read of its quote
[concept] name: "Hollow King" — the Name field, beside a description; the field is the fact, the call is not asked
[concept] resolve: archetype=caster type=Undead typeFrom=the route call themes=grave/terror mind=sapient style=— energy=Necrotic mix=energy identity=✓ lore=✓
[concept] name: provided "Hollow King"
[concept] mechanics: none claimed
[concept] signature elements: three-phase hollowing — each death sheds a husk into a worse form [behavior] | the shadow-throne of hollowed dead it raises and commands [behavior] | a body of crested shadow crowned around an emptiness [body]
[concept] identity: The Hollow King opens by seizing the field — raising hollowed dead from its own shadow and hurling bolts of grave-cold at whoever closes distance — then holds its throne at range, spending each round peeling apart the strongest enemy with curses and its draining gaze while its hollow servants eat the others. It never flees; when bloodied it sheds its first body, and when broken again it sheds the second, walking out of its own husk angrier, emptier, and more terrible each time, toying with prey it could finish earlier because it wants their fear more than their death.
[concept] lore: A king who refused to be buried and was instead emptied — his court hollowed him out bone by bone with their oaths and left a crowned absence on the throne; he wants a kingdom of nothing, subjects whose hearts are as gone as his.
[reskin] nova capped: "Area Nova" 76 → 66 (the chassis nova obeys the cap: 66 at CR 20)
[reskin] mind tier held: INT stays 26 against "formidable" — INT is the attacking score
[reskin] mind tier held: WIS stays 17 against "capable" — the card's 17 is already capable
[reskin] mind tier: CHA 16 -> 20 — the call read this creature as formidable at CR 20
[reskin] donor: caster-21 -> CR 20
[reskin] seats: action <- "three-phase hollowing — each death sheds a husk into a worse form" | trait <- "a body of crested shadow crowned around an emptiness"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] repair round 1: 1 defect(s) — name "Grave Bolt" is a launcher but the row swings in melee — a crossbow never has reach; use a thrown weapon or a blade
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline by rule: "the hollow king" — the call answered "the hollow king" (kind), which the name does not support
[reskin] inline form: "the hollow king" — the model's own reading of the name
[reskin] fear unearned by the damage: "Scepter" would have imposed Frightened on a Bludgeoning row — print pairs Frightened with Psychic or Thunder damage and with nothing else; the clause leaves and the row keeps its damage
[reskin] spell DC coherence: DC 21 -> 22 off Intelligence 26 (the stat makes the attack rolls)
[reskin] save dc derived: DC 21 -> 22 (8 + PB 6 + Intelligence's 8) — no stat on the sheet reached it
[reskin] the sheet's declared ask: escalate — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] lacks refused: "not a lich" is not the GM's own span — a lack quotes the words that take the thing away
[reskin] lacks not claimed: "not a lich" reads like a lack to the words, and the call's list did not name it
[reskin] clauses: "The Hollow King — final boss of a level 15 campaign" -> has (descriptive), head | "lich-like" -> has (descriptive) | "not a lich" -> has (descriptive) | "three phases" -> has (mechanical) [asked: when_bloodied/buff_self] [askMechanic: escalate]
[reskin] open asks handed to the idea call: "three phases" [escalate] (3 descriptive head(s) withheld — the call is shown asks, not the creature)
[reskin] idea anchored: action — "When the hollow king is reduced to half its hit points, its husk split" answers the GM's "three phases"
[reskin] idea unanchored: trait — "The hollow king is a body of crested shadow crowned around an emptines" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 32 of 32 answered; not true of this body: snare, seal, snare-bolt, herd, rally, heated-body, false-appearance, absorption, resonant-body, spider-climb, terrain-walk, faultless-tracker, web-walker, noxious-aura, uncanny-sense, marking-light, warded-mending, mimicry, kill-denial
[reskin] pick: "three phases" — none (none); not acted on: no template — missing: three-phase encounter structure; no template does staged boss phases
[reskin] menu: taste stands down — action answers the GM's "three phases", so role and style do not filter the menu (legality still does); 2 template(s) offered
[reskin] menu pruned: action — snap-shot, thrown-burst-seed, phase-slip (the sheet cannot render them)
[reskin] signature idea (action): "When the hollow king is reduced to half its hit points, its husk splits and it Steps Out: the old body falls away as a mindless Hollow Husk that rises in its space and fights alongside the King, while the King appears in an unoccupied space within 30 feet of it with its new, angrier shape. The husk stands as a lesser echo — it makes one Grave Bolt attack when it is created and each round thereafte" [reaction/on_being_hit/resource] [family: kill-growth] — menu: riposte, answering-strike (+ shelf: gaze-single, condition-payoff, execute, lure, pacify, escalating-dread, slow-bolt, sensory-strike, drain, delayed-brand, curse-debt, zone-seed, reveal, throw-retrieve, terror-pulse, disarm, push-prone, exploiter, lay-on-hands, aggro-curse, self-invisibility, patient-defense, second-wind, focus, feint-slip, life-drain, bolt-restrain, bolt-drag, bolt-mark, stunning-strike, charge-push, pounce, isolation, charge)
[reskin] composed candidates: none action — the kill-growth family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — escalate: execute
[reskin] menu ordered by the idea's stamps: action — idea fires on_being_hit/does resource; leading: execute (save/damage), riposte (on_being_hit/damage), answering-strike (on_being_hit/damage)
[reskin] classification handed to the fit call: shape=buff_self when=when_bloodied
[reskin] word match declined by the call: riposte, answering-strike, execute, life-drain, bolt-restrain, bolt-drag, bolt-mark — the key word does not mean the mechanic here
[reskin] closest refused: action — "riposte" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: split off a second body that fights as its own creature while the orig)
[reskin] seat authoring refused: action — the authored row makes "Hollow Husk" act, and no row on this sheet is that thing; a table cannot run it (the Spore-Mother's puppets, forty #3)
[reskin] seat asked again: action — the first answer was refused (the row makes something act that is not a row on this sheet); asking once more with the reason
[reskin] authored row answers the GM: action — "Step Out of the Husk" was written for "three phases", so it is NOT a free row and never competes for the free-row slot; the card ceiling still governs it
[reskin] seat authored the row: action — the call refused every template for no_fit ("split off a second body that fights as its own creature while the orig") and wrote a reaction instead: "Step Out of the Husk" -> Reactions. *Trigger:* The hollow king is reduced to half its hit points or fewer. *Response:* The old body falls away as a husk tha
[reskin] authored row numbers: "Step Out of the Husk" — the call declared 1 number(s) promised
[reskin] seat landed on the second try: action — "Step Out of the Husk" after "the row makes something act that is not a row on this sheet"
[reskin] value check: "Step Out of the Husk" EV 0 vs floor 3.9 (a reaction (free)) — a free row that does nothing (logged)
[reskin] signature under the floor, and kept: "Step Out of the Husk" — the ladder could not lift it and nothing stands in, so the row the model wrote stays as written
[reskin] signature authored: no template — the seat wrote it -> Reactions/"Step Out of the Husk" ("When the hollow king is reduced to half its hit points, its husk splits and it Steps Out: the old body falls away as a mindless Hollow Husk that rises in its sp [authored: the catalog held no shape for it]")
[reskin] trait gated by AC: "guarded-stance" is off the menu — AC 21 already beats print's 19 at CR 20, and print ships no persistent Disadvantage-to-be-hit trait (0 of 329)
[reskin] menu pruned: trait — guarded-stance (the sheet cannot render them)
[reskin] condition rider rides the attack: trait — the payoff family composes a rider, so the idea is re-seated trait/start_of_turn -> rider/on_hit; a condition imposed on a hit belongs on the attack row, with print's escape DC
[reskin] signature idea (trait): "The hollow king is a body of crested shadow crowned around an emptiness: it has no flesh to wound, and the dark inside its mantle constantly leaks. At the start of each of its turns, each creature Grappled by the King or Frightened of it has the shadow peel over its face — it is Blinded until the end of its next turn." [rider/on_hit/condition] [family: payoff] — menu: life-drain, bolt-restrain, bolt-drag, bolt-mark, stunning-strike, pounce (+ shelf: bloodied-burst, phobia, aberrant-ground, energy-aura, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, shielded-mind, relentless-pursuit, bound, sealed-body, relic-object, undead-fortitude, truth-aura, fear-aura, gaze-aura, blurred-form, death-burst, evasion)
[reskin] composed candidates on the menu: trait — composed:payoff:condition (the payoff family's options, built before the call looks)
[reskin] declared mechanic leads the menu: trait — escalate: bloodied-fury
[reskin] menu ordered by the idea's stamps: trait — idea fires on_hit/does condition; leading: bloodied-fury (always/defense), life-drain (on_hit/condition), bolt-restrain (on_hit/condition)
[reskin] keys would have bound: trait — death-burst (final)
[reskin] classification handed to the fit call: shape=buff_self when=when_bloodied
[reskin] word match declined by the call: bloodied-fury, life-drain, bolt-restrain, bolt-mark, stunning-strike, pounce, composed:payoff:condition, bolt-drag, bloodied-burst — the key word does not mean the mechanic here
[reskin] closest refused: trait — "fear-aura" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: at the start of its turn, Blinds creatures already Grappled or Frighte)
[reskin] seat answered, but: the call said "At the start of each of its turns, each creature Grappled by the King or Frightened of it has the shadow peel over its f" is carried by "Mantle of the Hollow Crown", and no such row is on this sheet — the clause stays open
[reskin] seat authoring refused: trait - the idea is a condition on a hit (re-seated trait/start_of_turn -> rider/on_hit) and the authored row imposes Blinded as a TRAIT; a condition imposed on a hit rides the attack row with its escape DC, never a trait (owner's ruling)
[reskin] seat asked again: trait — the first answer was refused (a condition imposed on a hit rides the attack row, never a trait); asking once more with the reason
[reskin] seat answered, but: the call said "At the start of each of its turns, each creature Grappled by the King or Frightened of it has the shadow peel over its f" is carried by "Mantle of the Hollow Crown", and no such row is on this sheet — the clause stays open
[reskin] seat authoring refused: trait - the idea is a condition on a hit (re-seated trait/start_of_turn -> rider/on_hit) and the authored row imposes Blinded as a TRAIT; a condition imposed on a hit rides the attack row with its escape DC, never a trait (owner's ruling)
[reskin] seat refused twice: trait — first: a condition imposed on a hit rides the attack row, never a trait; second: a condition imposed on a hit rides the attack row, never a trait; the seat stays empty
[reskin] the declared ask's own template lands: trait — the sheet's declared ask is "escalate", the seat that carries it ended with no row, and "blood-frenzy" answers that mechanic and was not declined as a word mismatch (owner's R4)
[reskin] signature miss: trait — "blood-frenzy" quotes nothing the GM typed, matches no key-table verb, and the call named none of this creature's own elements for it: decoration, not a signature
[reskin] credit check: 1 request(s) — 0 yes, 1 part, 0 no
[reskin] weapons answered: Scepter = mace; Grave Bolt = none; Hollowing Wail = none
[reskin] weapon declined: "Grave Bolt" reads crossbow from its name, but the call answered none — the row carries no weapon
[reskin] weapon declared: "Scepter" is a mace — the call's own answer
[reskin] weapon dice follow the weapon: "Scepter" is a mace (d6) — "12 (1d8 + 8)" becomes "11 (1d6 + 8)", print's rule of keeping the die and scaling the count
[reskin] weapon table: "Grave Bolt" — a launcher, never thrown, range 80/320
[reskin] chassis nova: "Hollowing Wail (Recharge 5-6)" — the caster-21's own nova row (its "Area Nova", renamed by the model); geometry, cap and rider lines below are its edits
[reskin] languages by mind: "None" -> "Common plus the languages it knew in life" (sapient)
[reskin] immunities stamped for type: Undead -> Poison; Exhaustion, Poisoned
[reskin] name-canon stands down: the path answered homebrew on "lich-like but not a lich" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] multiattack replacement clause: It can replace one attack with a use of Spellcasting to cast *Bestow Curse*.
[reskin] free-row budget by card size: CR 20 sits in band 17-20, where print runs 7-9 rows (p20-p90, Multiattack excluded); this card already carries 11 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] 2024 caps: "Step Out of the Husk" — a condition or game term shipped lowercase
[reskin] ask vs row MISMATCH: "three phases" -> "Step Out of the Husk" — trigger: asked when_bloodied, row reads at_will
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] name check asked: 7 row(s) the model named: "Grave Bolt", "Scepter", "Hollowing Wail", "Step Out of the Husk", "Grave Volley", "Throne Step", "Crown Terror"
[reskin] name check: "Grave Bolt" promises damage, says damage ("Bolt", Necrotic) — no mismatch the engine can confirm
[reskin] name check: "Scepter" promises damage, says damage ("Scepter", Bludgeoning) — no mismatch the engine can confirm
[reskin] name check: "Hollowing Wail" promises damage, says damage ("Wail", Necrotic) — no mismatch the engine can confirm
[reskin] name check: "Step Out of the Husk" promises movement — no mismatch the engine can confirm
[reskin] name check: "Grave Volley" promises damage, says damage ("Volley", Necrotic) — no mismatch the engine can confirm
[reskin] name check: "Throne Step" promises movement — no mismatch the engine can confirm
[reskin] name check: "Crown Terror" promises condition (Frightened) — no mismatch the engine can confirm
[reskin] audit: [Step Out of the Husk: The 'second phase of wrath' …ow flesh hardening into a second phase of wrath"), Step Out of the Husk: The husk is created as an ob… a husk that remains in the hollow king's space"), Step Out of the Husk: The name promises the king d…phase transition. (about: "Step Out of the Husk")]
[reskin] audit rename held — "Step Out of the Husk" was written for the GM's own clause (cl_181pije: "three phases"), so "Second Shape" does not land; the finding stands as logged
[reskin] audit defect: Reactions/"Step Out of the Husk" [model-written] high undelivered — The 'second phase of wrath' is never given any mechanics — no stat changes, no ability changes, no new actions — and the husk itself has no rules text, so the GM has nothing to apply for the phase the reaction advertises. — Define concretely what the new shape changes (movement, AC, or a granted action) and give the husk its own one-line stat so it exists in play. (about: "the hollow king appears in an unoccupied space within 30 feet of it in a new, angrier shape, its hollow flesh hardening into a second phase of wrath")
[reskin] audit defect: Reactions/"Step Out of the Husk" [model-written] high untrackable — The husk is created as an object/creature/terrain in the king's space but the entry never says what it is, whether it blocks or impedes movement, has HP or AC, or how long it lasts. — State the husk's mechanical role (e.g., an object with HP/AC or a harmless marker) and whether it occupies its space. (about: "The old body falls away as a husk that remains in the hollow king's space")
[reskin] [gap] at the start of its turn, Blinds creatures already Grappled or Frightened by it until the end of their next turn — "The hollow king is a body of crested shadow crowned around an emptiness: it has no flesh to wound, and the dark inside its mantle constantly leaks. At the start of each of its turns, each creature Grappled by the King or Frightened of it has the shadow peel over its face — it is Blinded until the end of its next turn." — Hollow King [seat: trait [rider/on_hit/condition]] (closest offered: fear-aura) [effect: condition] [menu: bloodied-fury life-drain bolt-restrain bolt-mark stunning-strike pounce composed:payoff:condition bolt-drag fear-aura bloodied-burst] [same-cell unoffered: affliction contagion snatch] [same-seat rejected: affliction:role contagion:role charge-push:role hook-rider:role isolation:role snatch:role charge:role] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path homebrew
[reskin] done: "Hollow King" — donor caster-21, CR 20
[reskin] ledger: 1 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 1 mismatch, 0 open
[reskin] not statted: 1 listed — "three phases" (part)
[harness] enrichment not run (1 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[judge] 1 request(s): 0 yes, 1 part, 0 no
[judge] "three phases" — part (Step Out of the Husk) — missing: only a second phase; no third phase [engine: mismatch (Step Out of the Husk)]
[harness] replay identical to 38-hollow-king.json
```

---

## 39. Sovereign Bog Toad — CR 5

**Input:** `solo boss for 4 level 3 players, a giant toad with a crown`
**Donor:** brute-5 -> CR 5
**Signature:** dropped

### Block
```
Sovereign Bog Toad
Huge beast, unaligned
Armor Class

13 (natural armor)

Hit Points: 

97 (13d12 + 13)

Speed: 

30 ft., swim 30 ft.

STR	DEX	CON	INT	WIS	CHA


18 (+4)

	

13 (+1)

	

13 (+1)

	

2 (-4)

	

10 (+0)

	

3 (-4)

Skills: 

Athletics +7, Perception +3

Saving Throws: 

STR +7, CON +4

Senses: 

darkvision 60 ft., passive Perception 13

Languages: 

None

Challenge

5 (1,800 XP)

Proficiency Bonus:

+3

Drowned Crown.While the bog toad is standing in swamp or mud, at the start of each of its turns, the bog toad regains 7 (2d6) hit points, and each time it does, it can end one condition on itself. The crown cannot be pried loose or removed — it is part of the toad now.
Amphibious.The bog toad can breathe air and water.
Standing Leap.The bog toad's Long Jump is up to 20 feet and its High Jump is up to 10 feet with or without a running start.

Actions
Multiattack: The bog toad makes two Bite attacks.
Bite: Melee Weapon Attack: +7 to hit, reach 5 ft., one target. Hit: 8 (1d8 + 4) piercing damage plus 5 (2d4) poison damage. If the target is a Medium or smaller creature, it is grappled (escape DC 15).
Swallow: The bog toad swallows a Medium or smaller target it is grappling. While swallowed, the target isn't grappled but is blinded and restrained, and it has Total Cover against attacks and other effects outside the bog toad. In addition, the target takes 10 (3d6) acid damage at the end of each of the bog toad's turns. The bog toad can have only one target swallowed at a time, and it can't use Bite while it has a swallowed target. If the bog toad dies, a swallowed creature is no longer restrained and can escape from the corpse using 5 feet of movement, exiting with the prone condition.
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Hollow King: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 7 taken name(s) the recording carried
[path] twist — Giant Toad (is) — "giant toad" (call)
[route] brute-grappler type=Beast mechanics=grapple, engulf — casts: the call reads no worked magic here | hold_shape: contain on the GM's own words "a giant toad with a crown" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-grappler: ✓ ("a giant toad") | brute-grappler: no line key in the words — the model's read of its quote
[concept] name: provided_name rejected — "a giant toad with a crown…" is the description, not a name
[concept] resolve: archetype=brute type=Beast typeFrom=the route call themes=bestial/grasping mind=sapient style=grappler energy=Poison mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: grapple, engulf
[concept] signature elements: a crown grown into / resting on its hide [object] | swallowing prey whole into its gullet [behavior] | royal bog-tyrant dominance [aura]
[concept] identity: The Crowned Toad opens by bellowing a deep, crown-rung command that fixes the boldest hero in place, then lunges to seize and swamp them in its hide as wide as a wagon. Every round after that it swallows or crushes whatever it holds, using its bulk to pin prey against the mud while its crowned girth shrugs off blows, and it never flees — it fights to the death with the arrogant patience of a thing that believes the swamp already belongs to it.
[concept] lore: A toad that swallowed a drowned king's crown in some forgotten mire and grew fat on the authority it stole, it now rules a stretch of bog as a petty tyrant, demanding tribute from travelers and dragging the defiant down into the mud.
[reskin] print canon route: the Giant Toad's body outranks the grappler seat — no verb in the words names it; the plain brute line
[reskin] print canon array: STR 16, DEX 13, CON 13, INT 2, WIS 10, CHA 3 — the Giant Toad's, STR fitted to +6
[reskin] donor: brute-5 -> CR 5
[reskin] seats: action <- "swallowing prey whole into its gullet" | trait <- "a crown grown into / resting on its hide"
[reskin] [path] decides: twist on the Giant Toad (the matcher would have said homebrew)
[reskin] print canon: "solo boss for 4 level 3 players, a giant toad with a crown" heads on the Giant Toad — print's rows ride along; the seat stays
[reskin] ranged row off: Ranged Attack — this body is not a thrower, a caster, artillery, or a giant, and the concept claims no ranged mode (print: a claw-and-bite body has no ranged row)
[reskin] class kit: none — the twist path takes no class kit
[reskin] inline declared: "the bog toad" — the call's own answer (kind), built from the name
[reskin] inline form: "the bog toad" — the model's own reading of the name
[reskin] save dc derived: DC 15 -> 14 (8 + PB 3 + the sheet's best 3) — no stat on the sheet reached it
[reskin] the sheet's declared ask: grapple — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "solo boss for 4 level 3 players" -> has (mechanical) | "a giant toad with a crown" -> has (mechanical) [askMechanic: relic]
[reskin] open asks handed to the idea call: "solo boss for 4 level 3 players" · "a giant toad with a crown" [relic]
[reskin] idea anchored: action — "The toad's tongue lashes out and hooks a creature, then reels it screa" answers the GM's "solo boss for 4 level 3 players"
[reskin] idea unanchored: trait — "The drowned king's crown has sunk into the toad's hide, and it feeds t" names none of the 2 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 33 of 33 answered; not true of this body: shield-bash, active-toll, random-ray, drain, shell-withdraw, rally, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, sealed-body, warded-mending, mimicry, gaze-aura, death-burst, life-drain
[reskin] pick: "solo boss for 4 level 3 players" — none (none); not acted on: no template — missing: solo boss role for four level 3 PCs (boss scaling, not a template)
[reskin] pick: "a giant toad with a crown" — none (none); not acted on: no template — missing: giant toad appearance and a crown (cosmetic, no rules template)
[reskin] menu: taste stands down — action answers the GM's "solo boss for 4 level 3 players", so role and style do not filter the menu (legality still does); 20 template(s) offered
[reskin] signature idea (action): "The toad's tongue lashes out and hooks a creature, then reels it screaming into its jaws: the target must succeed on a Strength saving throw or be pulled into the toad's space and Grappled (escape ends it). While Grappled this way, the creature is Restrained and the toad's Jaws can't miss it." [action/save/condition] — menu: swallow, trample, leap, ground-burst, spew, escalating-dread, terror-pulse, push-prone, herd, thrown-burst-seed, wind-up, execute, lure, pull-through, pacify, slow-bolt, sensory-strike, disarm, curse-debt, reveal (+ shelf: delayed-brand, rampage, second-wind, aggro-curse, self-invisibility, focus, coating, patient-defense, lay-on-hands, feint-slip, answering-strike, riposte, affliction, contagion, stunning-strike, charge-push, hook-rider, pounce, charge, isolation)
[reskin] declared mechanic leads the menu: action — grapple: pull-through, hook-rider
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: pull-through (save/movement), hook-rider (on_hit/movement), swallow (save/condition)
[reskin] classification handed to the fit call: mechanic=grapple, engulf
[reskin] word match declined by the call: push-prone, hook-rider, pull-through — the key word does not mean the mechanic here
[reskin] closest refused: action — "swallow" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: pulls the target into the creature's space, Grappled and Restrained, s)
[reskin] clause already answered: "solo boss for 4 level 3 players" is carried by "Jaws" — the seat read the sheet and declined to write a second row for it
[reskin] seat stands down: action — "solo boss for 4 level 3 players" is already carried by a row on this sheet; no second row is written for it
[reskin] decline reason: action — the call answered none and names it "no_fit"
[reskin] signature miss: action — "The toad's tongue lashes out and hooks a creature, then reels it screaming into its jaws: the target must succeed on a Strength saving throw or be pulled into the toad's space and Grappled (escape ends it). While Grappled this way, the creature is Restrained and the toad's Jaws can't miss it." [action/save/condition] — the model found no template that holds it (offered: pull-through, hook-rider, swallow, escalating-dread, terror-pulse, push-prone, lure, pacify, sensory-strike, reveal, trample, leap, ground-burst, spew, herd, thrown-burst-seed, wind-up, execute, slow-bolt, disarm, curse-debt)
[reskin] signature seat empty — no template held the idea and the seat wrote no row; nothing stands in (owner, 2026-11-23)
[reskin] signature idea (trait): "The drowned king's crown has sunk into the toad's hide, and it feeds the beast authority over its mire: while the Sovereign Bog Toad stands in swamp or mud, it regains hit points at the start of each of its turns, and each time it does it can end one condition on itself. Nothing about the crown can be pried loose or removed — it is part of the toad now." [trait/start_of_turn/resource] [family: heal] — menu: phobia, terrain-walk, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura, kill-denial (+ shelf: weapon-lodge)
[reskin] lead by this seat's own clause: trait — "relic" from the clause this seat serves, not the sheet's "grapple"
[reskin] composed candidates: none trait — the heal family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: trait — relic: relic-object
[reskin] menu ordered by the idea's stamps: trait — idea fires start_of_turn/does resource; leading: relic-object (always/defense), truth-aura (start_of_turn/condition), fear-aura (start_of_turn/condition)
[reskin] classification handed to the fit call: mechanic=grapple, engulf
[reskin] word match declined by the call: relic-object, terrain-walk, death-restoration — the key word does not mean the mechanic here
[reskin] closest refused: trait — "relic-object" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: regain Hit Points at the start of each turn while standing in swamp or)
[reskin] seat answered, but: the call said "while the Sovereign Bog Toad stands in swamp or mud, it regains hit points at the start of each of its turns, and each t" is carried by "Drowned Crown", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("regain Hit Points at the start of each turn while standing in swamp or") and wrote a trait instead: "Drowned Crown" -> Traits. While the bog toad is standing in swamp or mud, at the start of each of its turns, the bog toad regains 7 (2d6) Hit Poin
[reskin] authored row numbers: "Drowned Crown" — the call declared 1 number(s) promised
[reskin] free signature row: "Drowned Crown" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] seat takes its clause: "Drowned Crown" is HANDED "a giant toad with a crown" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Drowned Crown" ("The drowned king's crown has sunk into the toad's hide, and it feeds the beast authority over its mire: while the Sovereign Bog Toad stands in swamp or mud, it  [authored: the catalog held no shape for it]")
[reskin] credit check: 2 request(s) — 1 yes, 1 part, 0 no
[reskin] weapons answered: Jaws = none
[reskin] print canon size: Huge stays — the Giant Toad is Large at print's CR 1, and this sheet stands at CR 5
[reskin] print canon speed: 40 ft. -> 30 ft. — the Giant Toad's walk; the concept's other modes stay
[reskin] print canon speed: Swim -> 30 ft. — the Giant Toad's own
[reskin] print canon attack: "Jaws" -> "Bite" — the Giant Toad's own row
[reskin] languages held: None stands — INT 2 on a Beast speaks nothing, whatever the mind read said
[reskin] print canon trait: Amphibious — "solo boss for 4 level 3 players, a giant toad with a crown" is the Giant Toad (print's own row)
[reskin] print canon trait: Standing Leap — "solo boss for 4 level 3 players, a giant toad with a crown" is the Giant Toad (print's own row)
[reskin] print canon row: Actions/Swallow — the Giant Toad's own
[reskin] typed row kept over the budget: Traits/"Drowned Crown" stays — it was written for the typed clause "a giant toad with a crown", and the budget limits only rows the engine invents
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Drowned Crown" [no template]
[reskin] typed change asked: 0 kept, 0 refused
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] name check asked: 1 row(s) the model named: "Drowned Crown"
[reskin] name check: "Drowned Crown" promises healing — no mismatch the engine can confirm
[reskin] element expressed: Drowned Crown carries "a crown grown into / resting on its hide" — "The crown cannot be pried loose or removed — it is part of the toad now."
[reskin] audit: [Drowned Crown: The regeneration triggers on an und…me it does, it can end one condition on itself."), Drowned Crown: The conditional ('each time it does…ime it does, it can end one condition on itself")]
[reskin] audit defect: Traits/"Drowned Crown" [model-written] medium untrackable — The regeneration triggers on an undefined terrain state ('standing in swamp or mud') that the block provides no way to check, so the GM cannot adjudicate whether the healing applies on a given turn in a generic encounter. — Define the terrain condition in playable terms — e.g. standing in its own bog pool or water — or make the trigger a state the table can verify. (about: "While the bog toad is standing in swamp or mud, at the start of each of its turns, the bog toad regains 7 (2d6) Hit Points, and each time it does, it can end one condition on itself.")
[reskin] audit defect: Traits/"Drowned Crown" [model-written] low untrackable — The conditional ('each time it does') healing-and-condition-clearing branch forces the GM to remember which conditions were applied and clear one per turn, extra bookkeeping that slows a solo boss turn. — State the condition-clearing as a fixed, single effect on a clear trigger so it resolves without per-turn memory. (about: "regains 7 (2d6) Hit Points, and each time it does, it can end one condition on itself")
[reskin] [gap] pulls the target into the creature's space, Grappled and Restrained, so its Jaws always hit it — "The toad's tongue lashes out and hooks a creature, then reels it screaming into its jaws: the target must succeed on a Strength saving throw or be pulled into the toad's space and Grappled (escape ends it). While Grappled this way, the creature is Restrained and the toad's Jaws can't miss it." — Sovereign Bog Toad [seat: action [action/save/condition]] (closest offered: swallow) [effect: condition] [menu: pull-through hook-rider swallow escalating-dread terror-pulse push-prone lure pacify sensory-strike reveal trample leap ground-burst spew herd thrown-burst-seed wind-up execute slow-bolt disarm curse-debt] [same-cell unoffered: gaze-single snare seal shield-bash random-ray snare-bolt exploiter] [same-seat rejected: thrown-burst:cr-range gaze-single:role snare:role reel:role condition-payoff:needs-imposed seal:role shield-bash:body-verdict hook-drag:hold-shape active-toll:body-verdict random-ray:body-verdict burrow-ambush:movement obstacle-pull:role snare-bolt:role drain:body-verdict exploiter:needs-imposed blighted-ground:role] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path twist
[reskin] size floor: STR 16 -> 18 — print prints no corporeal Huge body under 18 (the Archelon); the attack follows it, as print's own 49 do
[reskin] escape dc: Bite → DC 15 (8 + PB + STR; a late row wore another number)
[reskin] done: "Sovereign Bog Toad" — donor brute-5, CR 5
[reskin] ledger: 2 ask(s) — 2 answered (1 by receipt or anchor, 1 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] not statted: nothing listed
[reskin] 2014 conversion: one lint-gated call — both printings saved
[harness] enrichment not run (1 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
!! [ENRICHMENT] Failed to enrich Sovereign Bog Toad: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[judge] 2 request(s): 1 yes, 1 part, 0 no
[judge] "solo boss for 4 level 3 players" — part — missing: legendary actions/resistances for a solo boss [engine: answered (Bite)]
[judge] "a giant toad with a crown" — yes (Drowned Crown) [engine: answered (Drowned Crown)]
[harness] replay identical to 39-sovereign-bog-toad.json
```

---

## 40. Mayor Fitch — CR auto  [SKIPPED: not replayable]

**Why:** the CR the user did not set is rolled locally (rollRandomCR) and lands in the route prompt

_Strict replay does not run this generation: it does not depend only on its inputs, by the
product's own design. The live modes still do._
