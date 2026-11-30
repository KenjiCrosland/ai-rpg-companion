# BLOCKS — the asked-templates twelve, live, run twice (2026-12-06)

Batch `scripts/smoke-batches/asked-templates-twelve.json`: three lines for each of the four new templates, run twice, live. A reading instrument, not a gate. What the pick did on each sheet is in `HANDOFF-four-templates-2026-12-06.md`.

# Run 1

---

## 01-ysolde-vane

## 01. Ysolde Vane — CR 4

**Input:** `a duelist who parries blows with her rapier`
**Donor:** defender-3 -> CR 4
**Signature:** dropped

### Block
```
Ysolde Vane

Medium Humanoid, Neutral

AC 18
Initiative +2 (12)

HP 75 (10d8 + 30)

Speed 30 ft.

MOD
SAVE
STR
18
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
+2
WIS
14
+2
+2
MOD
SAVE
CON
16
+3
+3
CHA
13
+1
+1

Skills Athletics +6, Perception +4

Senses Passive Perception 14

Languages Common

CR 4 (XP 1,100; PB +2)

Traits

Read the Rhythm. The first time each round a creature attacks Ysolde in melee and misses, Ysolde gains Advantage on her next attack against that creature before the end of her next turn.

Actions

Multiattack. Ysolde makes two attacks, using Rapier or Longsword in any combination.

Rapier. Melee Attack Roll: +6, reach 5 ft. 13 (2d8 + 4) Piercing damage.

Longsword. Melee Attack Roll: +6, reach 5 ft. 15 (2d10 + 4) Slashing damage.

Reactions

Riposte. Trigger: A creature within 5 feet of Ysolde misses it with a melee attack roll. Response: Ysolde makes one Rapier attack against that creature.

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

### Trace
```
[path] class_npc — class fighter — "duelist" (call)
[route] defender type=Humanoid mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | defender: ✓ ("a duelist who parries blows with her rap") | defender: key "duelist" (class verb)
[concept] resolve: archetype=defender type=Humanoid typeFrom=the route call themes=armed/beguiling mind=sapient style=— energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: parrying a blow with her rapier [behavior] | precise riposte from a read opponent [behavior] | the dueling rapier [object]
[concept] identity: She opens a duel with flourishes and baited openings, letting the first strike ring off her rapier so she can read an opponent's rhythm before stepping inside their reach. Every round she parries, ripostes, and sidesteps, punishing overextension with a precisely placed point rather than raw force. Under pressure she grows colder and more theatrical, fighting to the death rather than fleeing, and she will toy with a clumsy opponent rather than end the fight quickly.
[concept] lore: Once a duelist of a dissolved fencing academy, she wanders the roads challenging any who bear a blade, determined to prove her art the finest ever taught and to leave no rival un-humbled.
[reskin] [path] class body: the fighter stands on the Guard Captain — the class's own print block, nearest CR 4
[reskin] print canon defenses: HP 65 -> 75, AC 19 -> 18 — the Guard Captain's at its own CR (a kobold sat at 21 HP where print is 7, critic form-ten 2026-10-01)
[reskin] print canon armor: 18 (breastplate, shield) — print's Gear line; the 2014 sheet prints it (the Goblin Boss wore "splint", canaries 2026-10-12)
[reskin] print canon array: STR 18, DEX 14, CON 16, INT 12, WIS 14, CHA 13 — the Guard Captain's at its own CR; attack +6 -> +6, DC 14 (print's)
[reskin] donor: defender-3 -> CR 4
[reskin] row gated out: Guard Aura (aura) — the concept did not claim this mechanic
[reskin] seats: action <- "parrying a blow with her rapier" | trait <- "the dueling rapier"
[reskin] [path] decides: class_npc on the Guard Captain · class fighter (the matcher would have said homebrew)
[reskin] print canon: "a duelist who parries blows with her rapier" heads on the Guard Captain — print's rows ride along; the seat stays
[reskin] class kit: fighter — "duelist": Riposte (riposte)
[reskin] inline declared: "Ysolde" — the call's own answer (person), built from the name
[reskin] inline form: "Ysolde" — the model's own reading of the name
[reskin] the sheet's declared ask: retaliate — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] the clause is its own quote: limit "at_will" stands on "a duelist" — the call offered no separate quote and needs none (1b)
[reskin] the clause is its own quote: limit "at_will" stands on "parries blows with her rapier" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "a duelist" -> has (mechanical), head [asked: on_being_hit/at_will/attack] [askMechanic: retaliate] | "parries blows with her rapier" -> has (mechanical) [asked: on_being_hit/at_will/attack] [askMechanic: retaliate]
[reskin] open asks handed to the idea call: "parries blows with her rapier" [retaliate]
[reskin] idea anchored: action — "When a creature within Ysolde's reach misses her with a melee attack, " answers the GM's "parries blows with her rapier"
[reskin] idea unanchored: trait — "Ysolde reads a foe's rhythm by letting its first strike ring off her r" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 27 of 27 answered; not true of this body: seal, shield-bash, active-toll, random-ray, herd, shell-withdraw, rally, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, uncanny-sense, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, hook-rider, life-drain
[reskin] pick: "parries blows with her rapier" — parry (exact); kept
[reskin] pick tried in a seat: action — "parries blows with her rapier" -> parry
[reskin] signature idea (action): "parries blows with her rapier" [reaction/on_being_hit/defense] — menu: parry
[reskin] menu ordered by the idea's stamps: action — idea fires on_being_hit/does defense; leading: parry (on_being_hit/defense)
[reskin] classification handed to the fit call: mechanic=retaliate shape=attack when=on_being_hit often=at_will
[reskin] pick declined: action — the template step refused "parry" for "parries blows with her rapier" (no_fit: a counterattack that strikes the attacker after a blow is parried); the seat is fitted with its invented idea as before
[reskin] menu: taste stands down — action answers the GM's "parries blows with her rapier", so role and style do not filter the menu (legality still does); 1 template(s) offered
[reskin] signature idea (action): "When a creature within Ysolde's reach misses her with a melee attack, she turns the blade aside and answers in the same motion — the attacker must succeed on a Dexterity saving throw or have its weapon struck from its grip, landing at its feet, and Ysolde may immediately make one Rapier attack against it." [reaction/on_being_hit/condition] [family: sentinel] — menu: snap-shot (+ shelf: throw-retrieve, ground-burst, terror-pulse, slow-bolt, disarm, push-prone, curse-debt, reveal, wind-up, execute, lure, pacify, escalating-dread, sensory-strike, thrown-burst-seed, delayed-brand, patient-defense, lay-on-hands, second-wind, aggro-curse, self-invisibility, rampage, focus, feint-slip, charge-push, affliction, contagion, pounce, isolation, bolt-restrain, bolt-drag, bolt-mark, charge)
[reskin] composed candidates: none action — the sentinel family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — retaliate: snap-shot
[reskin] menu ordered by the idea's stamps: action — idea fires on_being_hit/does condition; leading: snap-shot (on_being_hit/damage), throw-retrieve (always/damage), disarm (save/movement)
[reskin] keys would have bound: action — patient-defense (parries)
[reskin] classification handed to the fit call: shape=attack when=on_being_hit often=at_will
[reskin] word match declined by the call: snap-shot, throw-retrieve, disarm, thrown-burst-seed — the key word does not mean the mechanic here
[reskin] closest refused: action — "snap-shot" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: forcing a saving throw on the attacker who missed, to drop its weapon,)
[reskin] clause already answered: "parries blows with her rapier" is carried by "Riposte" — the seat read the sheet and declined to write a second row for it
[reskin] seat stands down: action — "parries blows with her rapier" is already carried by a row on this sheet; no second row is written for it
[reskin] decline reason: action — the call answered none and names it "no_fit" — the GM's words key patient-defense, which the pool did not offer for this idea's declared trigger (since 2026-10-27 the keys rank and gate but no longer inject)
[reskin] key match declined: action — "patient-defense" is keyed by the GM's parries and was on the call's menu, which the call read as no fit; since 2026-10-26 the words no longer seat it first — the idea's stamps order the menu — so this records a decline, not an overruled nomination
[reskin] signature miss: action — "When a creature within Ysolde's reach misses her with a melee attack, she turns the blade aside and answers in the same motion — the attacker must succeed on a Dexterity saving throw or have its weapon struck from its grip, landing at its feet, and Ysolde may immediately make one Rapier attack against it." [reaction/on_being_hit/condition] — the model found no template that holds it (offered: snap-shot, throw-retrieve, disarm, thrown-burst-seed)
[reskin] signature seat empty — no template held the idea and the seat wrote no row; nothing stands in (owner, 2026-11-23)
[reskin] trait gated by AC: "guarded-stance" is off the menu — AC 18 already beats print's 14 at CR 4, and print ships no persistent Disadvantage-to-be-hit trait (0 of 329)
[reskin] menu pruned: trait — guarded-stance (the sheet cannot render them)
[reskin] signature idea (trait): "Ysolde reads a foe's rhythm by letting its first strike ring off her rapier; the first time each round a creature attacks her in melee and misses, she gains Advantage on her next attack against that creature before the end of her next turn." [trait/on_being_hit/defense] [family: mark] — menu: weapon-lodge (+ shelf: phobia, bloodied-fury, blood-frenzy, pack-tactics, berserk, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura, kill-denial)
[reskin] verb gate stands down: trait — no template shares a verb, but a template declaring the mechanic the GM asked for (retaliate): weapon-lodge; the declared data is the warrant and the call is worth making
[reskin] composed candidates: none trait — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: trait — retaliate: weapon-lodge
[reskin] menu ordered by the idea's stamps: trait — idea fires on_being_hit/does defense; leading: weapon-lodge (on_being_hit/resource)
[reskin] classification handed to the fit call: shape=attack when=on_being_hit often=at_will
[reskin] word match declined by the call: weapon-lodge — the key word does not mean the mechanic here
[reskin] closest refused: trait — "weapon-lodge" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: grants Advantage on the creature's next attack against the attacker th)
[reskin] seat answered, but: the call said "the first time each round a creature attacks her in melee and misses, she gains Advantage on her next attack against tha" is carried by "Read the Rhythm", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("grants Advantage on the creature's next attack against the attacker th") and wrote a trait instead: "Read the Rhythm" -> Traits. The first time each round a creature attacks Ysolde in melee and misses, Ysolde gains Advantage on her next attack again
[reskin] authored row numbers: "Read the Rhythm" — the call declared 0 number(s) promised
[reskin] free signature row: "Read the Rhythm" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] seat takes its clause: "Read the Rhythm" is HANDED "parries blows with her rapier" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Read the Rhythm" ("Ysolde reads a foe's rhythm by letting its first strike ring off her rapier; the first time each round a creature attacks her in melee and misses, she gains Adv [authored: the catalog held no shape for it]")
[reskin] weapons answered: Rapier = rapier; Dagger = dagger
[reskin] weapon dice keep the budget's die: "Dagger" is a dagger (d4), but 4d4 passes print's largest d4 attack row (3d4) — "13 (2d8 + 4)" stands
[reskin] weapon table: "Dagger" — thrown, range 20/60
[reskin] print canon row: Actions/Longsword — the Guard Captain's second melee row, beside the chassis's
[reskin] print canon yields: "Rapier" keeps its rapier — the GM typed it; the Guard Captain's Javelin does not replace the weapon
[reskin] print canon multiattack: "Ysolde makes two attacks, using Javelin or Longsword in any combination." — the Guard Captain's own
[reskin] ranged row off: "Dagger" leaves — the Guard Captain carries no ranged row and the words name none
[reskin] print canon saves: proficient in nothing — the Guard Captain's own set, at this sheet's stats and PB 2 (changed CON, WIS)
[reskin] class weapon: "longsword" already names a row on this body — no row is renamed to it (fix F: one name, one row)
[reskin] multiattack reconciled: "Javelin" is no row on this sheet — the Multiattack cites "Rapier" instead
[reskin] typed row kept over the budget: Traits/"Read the Rhythm" stays — it was written for the typed clause "parries blows with her rapier", and the budget limits only rows the engine invents
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Read the Rhythm" [no template]
[reskin] asked but unanswered: "a duelist" asked for on_being_hit/at_will and no row binds the clause
[reskin] asked but unanswered: "parries blows with her rapier" asked for on_being_hit/at_will and no row binds the clause
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] element expressed: Read the Rhythm carries "parrying a blow with her rapier" — "a creature attacks Ysolde in melee and misses, Ysolde gains Advantage on her nex"
[reskin] audit: nothing flagged
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] clause id by substring: "Riposte" carries "duelist" which is not a whole clause — the seat surgery cut it; resolved to cl_18se0ur
[reskin] [gap] forcing a saving throw on the attacker who missed, to drop its weapon, then striking it — "When a creature within Ysolde's reach misses her with a melee attack, she turns the blade aside and answers in the same motion — the attacker must succeed on a Dexterity saving throw or have its weapon struck from its grip, landing at its feet, and Ysolde may immediately make one Rapier attack against it." — Ysolde Vane [seat: action [reaction/on_being_hit/condition]] (closest offered: snap-shot) [effect: condition] [menu: snap-shot throw-retrieve disarm thrown-burst-seed] [same-cell unoffered: none] [same-seat rejected: ward-retaliation:requires-style riposte:owned answering-strike:engine-family interpose:requires-style] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path class_npc
[reskin] done: "Ysolde Vane" — donor defender-3, CR 4
[reskin] ledger: 1 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 1 mismatch, 0 open
```

---

## 02-dueling-master

## 02. Dueling Master — CR 6

**Input:** `an old swordmaster with a reaction to parry`
**Donor:** defender-5 -> CR 6
**Signature:** dropped

### Block
```
Dueling Master

Medium Humanoid, Neutral

AC 16
Initiative +2 (12)

HP 112 (15d8 + 45)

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
+5
WIS
12
+1
+4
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

Skills Athletics +10, Performance +5

Senses Passive Perception 11

Languages Common

CR 6 (XP 2,300; PB +3)

Traits

Weapon Lodging. When a creature hits the dueling master with a nonmagical weapon, the weapon lodges in the dueling master's body, and the attacker no longer has that weapon. The dueling master can have two weapons lodged in it at a time. A lodged weapon can be pulled free by a creature within reach that succeeds on a DC 15 Strength (Athletics) check as an action.

Actions

Multiattack. The dueling master makes three Longsword attacks. It can replace one attack with a use of Shield Bash.

Longsword. Melee Attack Roll: +7, reach 5 ft. 11 (2d6 + 4) Slashing damage.

Shield Bash. Strength Saving Throw: DC 15, one creature within 5 feet that the dueling master can see. Failure: 9 (2d4 + 4) Bludgeoning damage. If the target is a Medium or smaller creature, it has the Prone condition.

Reactions

Riposte. Trigger: A creature within 5 feet of the dueling master misses it with a melee attack roll. Response: The dueling master makes one Longsword attack against that creature.

Parry. Trigger: The dueling master is hit by a melee attack roll while holding a weapon. Response: The dueling master adds 3 to its AC against that attack, possibly causing it to miss.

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

### Trace
```
[concept] thin concept expanded before routing: an old swordmaster with a reaction to parry — The old swordmaster opens by advancing deliberately, blade low, inviting a first strike — and punishes it with a reaction parry that turns the attacker's own momentum into a shallow bleeding cut. Every round after that it fights as a patient counter-figh
[concept] expansion answered: type=Humanoid (type_source=inferred) material=iron size=Medium mind=sapient
[concept] expansion attack mode: melee
[concept] expansion signature: snare
[path] class_npc — class fighter — "swordmaster" (call)
[route] defender type=Humanoid mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | defender: ✓ ("parry, riposte, step back to reset dista") | defender: key "swordmaster" (class verb)
[concept] resolve: archetype=defender type=Humanoid typeFrom=the route call themes=armed/terror mind=sapient style=— energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: a reaction parry that turns a struck blow into a counter-cut [behavior] | the long iron blade it never lowers [object] | the patient discipline of a duelist who waits for you to commit [behavior]
[concept] identity: The old swordmaster opens by advancing deliberately, blade low, inviting a first strike — and punishes it with a reaction parry that turns the attacker's own momentum into a shallow bleeding cut. Every round after that it fights as a patient counter-fighter: parry, riposte, step back to reset distance, reading the party's pattern and forcing them to commit first. Under pressure it never routs; it gives ground only to draw foes onto its blade, and even when bloodied it keeps dueling to the end — it would rather die standing than flee a fight it has not finished.
[concept] lore: A lifetime of drills and a blade that outlived its owner made this old swordmaster into something that still keeps a practice yard no one visits, forever waiting for a student worth the lesson.
[reskin] [path] class body: the fighter stands on the Gladiator — the class's own print block, nearest CR 6
[reskin] print canon defenses: HP 91 -> 112, AC 19 -> 16 — the Gladiator's at its own CR (a kobold sat at 21 HP where print is 7, critic form-ten 2026-10-01)
[reskin] print canon armor: 16 (studded leather, shield) — print's Gear line; the 2014 sheet prints it (the Goblin Boss wore "splint", canaries 2026-10-12)
[reskin] print canon array: STR 18, DEX 15, CON 16, INT 10, WIS 12, CHA 15 — the Gladiator's at its own CR; attack +7 -> +7, DC 15 (print's)
[reskin] donor: defender-5 -> CR 6
[reskin] row gated out: Guard Aura (aura) — the concept did not claim this mechanic
[reskin] seats: action <- "a reaction parry that turns a struck blow into a counter-cut" | trait <- "the long iron blade it never lowers"
[reskin] [path] decides: class_npc on the Gladiator · class fighter (the matcher would have said homebrew)
[reskin] print canon: "an old swordmaster with a reaction to parry" heads on the Gladiator — print's rows ride along; the seat stays
[reskin] class kit: fighter — "swordmaster": Riposte (riposte)
[reskin] inline by rule: "the dueling master" — the call answered "the duelist" (kind), which the name does not support
[reskin] the sheet's declared ask: retaliate — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "an old swordmaster with a reaction to parry" -> has (descriptive), head
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (1 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "When a creature within the dueling master's reach makes an attack roll" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The dueling master reads a foe's pattern: once it has seen a creature " names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 27 of 27 answered; not true of this body: seal, shield-bash, active-toll, random-ray, herd, shell-withdraw, rally, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, uncanny-sense, marking-light, sealed-body, warded-mending, mimicry, gaze-aura, hook-rider
[reskin] menu pruned: action — snap-shot (the sheet cannot render them)
[reskin] signature idea (action): "When a creature within the dueling master's reach makes an attack roll against it and misses, the swordmaster's blade turns the blow aside and answers in the same motion: the attacker must succeed on a Dexterity saving throw or take Slashing damage and be unable to take reactions until the end of its next turn as the counter-cut bites into its sword arm. The iron never lowers — every wild swing bu" [reaction/on_being_hit/condition] [family: sentinel] — menu: EMPTY (+ shelf: throw-retrieve, ground-burst, terror-pulse, slow-bolt, disarm, push-prone, curse-debt, reveal, wind-up, patient-defense, lay-on-hands, second-wind, aggro-curse, self-invisibility, stunning-strike, charge-push, life-drain)
[reskin] composed candidates: none action — the sentinel family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires on_being_hit/does condition; leading: disarm (save/movement), aggro-curse (save/movement)
[reskin] word match declined by the call: disarm, aggro-curse — the key word does not mean the mechanic here
[reskin] closest refused: action — "disarm" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: a reaction that on a missed melee attack makes the attacker save or be)
[reskin] seat answered, but: the call said "When a creature within the dueling master's reach makes an attack roll against it and misses, the swordmaster's blade tu" is carried by "Counter-Cut", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: action — the call was asked to write a reaction for "When a creature within the dueling master's reach makes an attack roll" and wrote no row of that kind (refused: "Counter-Cut" — a reaction's save deals no damage here, so say what the target suffers as a condition or a forced movement, or write the response with no save)
[reskin] seat asked again: action — the first answer was refused ("Counter-Cut" — a reaction's save deals no damage here, so say what the target suffers as a condition or a for); asking once more with the reason
[reskin] seat answered, but: the call said "When a creature within the dueling master's reach makes an attack roll against it and misses, the swordmaster's blade tu" is carried by "Counter-Cut", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: action — the call was asked to write a reaction for "When a creature within the dueling master's reach makes an attack roll" and wrote no row of that kind (refused: "Counter-Cut" — a reaction's save deals no damage here, so say what the target suffers as a condition or a forced movement, or write the response with no save)
[reskin] seat refused twice: action — first: "Counter-Cut" — a reaction's save deals no damage here, so say what the target suffers as ; second: "Counter-Cut" — a reaction's save deals no damage here, so say what the target suffers as ; the seat stays empty
[reskin] decline reason: action — the call answered none and names it "no_fit"
[reskin] signature miss: action — "When a creature within the dueling master's reach makes an attack roll against it and misses, the swordmaster's blade turns the blow aside and answers in the same motion: the attacker must succeed on a Dexterity saving throw or take Slashing damage and be unable to take reactions until the end of its next turn as the counter-cut bites into its sword arm. The iron never lowers — every wild swing bu" [reaction/on_being_hit/condition] — the model found no template that holds it (offered: disarm, aggro-curse)
[reskin] signature seat empty — no template held the idea and the seat wrote no row; nothing stands in (owner, 2026-11-23)
[reskin] trait gated by AC: "guarded-stance" is off the menu — AC 16 already beats print's 15 at CR 6, and print ships no persistent Disadvantage-to-be-hit trait (0 of 329)
[reskin] menu pruned: trait — guarded-stance (the sheet cannot render them)
[reskin] signature idea (trait): "The dueling master reads a foe's pattern: once it has seen a creature miss it with an attack, the master has that creature's measure, and its Saber and Lunge attacks against that creature score a Critical Hit on a roll of 19 or 20 for the rest of the fight. The old blade outlasts enthusiasm." [trait/always/damage] [family: payoff] — menu: phobia, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, relic-object, guarded-stance, undead-fortitude, truth-aura, fear-aura, kill-denial, assassinate, death-burst
[reskin] verb gate stands down: trait — no template shares a verb, but 4 template(s) whose declared stamps match the idea (always/damage): blood-frenzy, pack-tactics, assassinate, death-burst; the declared data is the warrant and the call is worth making
[reskin] composed candidates: none trait — the payoff family composes a rider and this is the trait seat
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does damage; leading: blood-frenzy (always/damage), pack-tactics (always/damage), assassinate (always/damage)
[reskin] word match declined by the call: blood-frenzy, pack-tactics, assassinate, death-burst, bloodied-fury, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, relic-object, undead-fortitude, kill-denial, truth-aura, fear-aura — the key word does not mean the mechanic here
[reskin] closest refused: trait — "guarded-stance" was named nearest, but the call declined it for already_answered ("already_answered") — the sheet already answers this; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: a reaction that turns the foe's miss into a saber counterattack)
[reskin] closest refused — subject flipped: trait — the call named "guarded-stance" nearest and judged its subject FLIPPED against the clause (a reaction that turns the foe's miss into a saber counterattack); a row that turns the clause around is worse than no row, so the seat stays empty (the critic's §3, homebrew40 2026-11-05)
[reskin] the declared ask's own template lands: trait — the sheet's declared ask is "retaliate", the seat that carries it ended with no row, and "weapon-lodge" answers that mechanic and was not declined as a word mismatch (owner's R4)
[reskin] pick kept on the GM's own words: trait — "weapon-lodge" has no key-table verb, but the call quotes "a reaction to parry" from the description
[reskin] signature template (trait): weapon-lodge -> Traits/"Duelist's Riposte" ("The idea gives no parry that counters an attacker; it is about reading a foe's p [shape fit, no verb match]")
[reskin] weapons answered: Saber = saber; Lunge = none
[reskin] weapon dice follow the weapon: "Saber" is a scimitar (d6) — "22 (4d8 + 4)" becomes "21 (5d6 + 4)", print's rule of keeping the die and scaling the count
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] print canon attack: "Spear" keeps print's hybrid frame — reach 5 ft. or range 20/60 ft. (the Gladiator's weapon is thrown)
[reskin] print canon attack: "Saber" -> "Spear" — the Gladiator's own row
[reskin] print canon rows: Lunge leave — the Gladiator has one melee row (Spear), and Multiattack reads print's
[reskin] print canon multiattack: "the dueling master makes three Spear attacks. It can replace one attack with a use of Shield Bash." — the Gladiator's own
[reskin] print canon saves: proficient in STR, DEX, CON, WIS — the Gladiator's own set, at this sheet's stats and PB 3 (changed DEX, WIS)
[reskin] print canon skills: "Athletics +7, Perception +4" -> "Athletics +10, Performance +5" — the Gladiator's own skills, each derived from this sheet's stat and PB
[reskin] print canon row: Actions/Shield Bash — the Gladiator's own
[reskin] print canon row: Reactions/Parry — the Gladiator's own
[reskin] class weapon: Actions/"Spear" -> "Longsword" — a fighter fights with a longsword, not the Gladiator's
[reskin] dead name still carried — "Shield Bash" names a row that is still on the sheet; no sweep
[reskin] free-row budget by card size: CR 6 sits in band 6-9, where print runs 3-5 rows (p20-p90, Multiattack excluded); this card already carries 5 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] lint: 0 findings
audit finding below confidence gate: Duelist's Riposte The lodgement rule forces the GM to track per-attacker weapon ownership across the fight (which creature's weapon is lodged, whose hand is empty and when) with no token or condition to anchor that state, which is more bookkeeping than a passive trait should impose mid-combat.
[reskin] audit: [Duelist's Riposte: A trait that disarms attackers …ody, and the attacker no longer has that weapon"), Duelist's Riposte: The trait never says where a pu… DC 15 Strength (Athletics) check as an action."), Duelist's Riposte: The trait is named and framed a… the weapon lodges in the dueling master's body")]
[reskin] audit rename: "Duelist's Riposte" -> "Weapon Lodging"
[reskin] seed share: 0 of 2 signature row(s) came from a seed — the sameness metric
[reskin] clause id by substring: "Riposte" carries "swordmaster" which is not a whole clause — the seat surgery cut it; resolved to cl_cr6sb2
[reskin] [gap] a reaction that on a missed melee attack makes the attacker save or be cut and lose reactions — "When a creature within the dueling master's reach makes an attack roll against it and misses, the swordmaster's blade turns the blow aside and answers in the same motion: the attacker must succeed on a Dexterity saving throw or take Slashing damage and be unable to take reactions until the end of its next turn as the counter-cut bites into its sword arm. The iron never lowers — every wild swing bu" — Dueling Master [seat: action [reaction/on_being_hit/condition]] (closest offered: disarm) [effect: condition] [menu: disarm aggro-curse] [same-cell unoffered: none] [same-seat rejected: ward-retaliation:requires-style riposte:owned answering-strike:engine-family interpose:requires-style] [row dropped]
[reskin] [gap] a reaction that turns the foe's miss into a saber counterattack — "The dueling master reads a foe's pattern: once it has seen a creature miss it with an attack, the master has that creature's measure, and its Saber and Lunge attacks against that creature score a Critical Hit on a roll of 19 or 20 for the rest of the fight. The old blade outlasts enthusiasm." — Dueling Master [seat: trait [trait/always/damage]] (closest offered: guarded-stance) [effect: defense] [menu: blood-frenzy pack-tactics assassinate death-burst phobia bloodied-fury death-restoration berserk shielded-mind relentless-pursuit bound relic-object guarded-stance undead-fortitude kill-denial truth-aura fear-aura] [same-cell unoffered: throw-retrieve zone-seed coating] [same-seat rejected: false-appearance:body-verdict adhesive:body-verdict spider-climb:body-verdict terrain-walk:body-verdict aberrant-ground:body-verdict faultless-tracker:body-verdict web-walker:body-verdict uncanny-sense:body-verdict earth-glide:movement tunneler:movement evasion:role marking-light:body-verdict sealed-body:body-verdict mimicry:body-verdict blurred-form:role] [row dropped]
[reskin] signature outcome: 2 of 2 accepted signature pick(s) never reached the sheet — 2x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 2 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 2 of 2 (2x the call named no template for the pick) · path class_npc
[reskin] done: "Dueling Master" — donor defender-5, CR 6
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
```

---

## 03-oathbound-gate-warden

## 03. Oathbound Gate Warden — CR 3

**Input:** `a skeleton knight that turns attacks aside with its blade`
**Donor:** defender-3 -> CR 3
**Signature:** library

### Block
```
Oathbound Gate Warden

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

Actions

Multiattack. The gate warden makes two attacks, using Longsword or Shortbow in any combination.

Longsword. Melee Attack Roll: +5, reach 5 ft. 12 (2d8 + 3) Slashing damage.

Shortbow. Ranged Attack Roll: +5, range 80/320 ft. 10 (2d6 + 3) Piercing damage.

Bonus Actions

Blade Parry. The gate warden takes the Dodge action.

Reactions

Warded Threshold. Trigger: The gate warden is hit by an attack while it stands within reach of the gate, doorway, or line it swore to hold. Response: The gate warden shifts its guard and turns the blow aside, taking only the edge of it.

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

### Trace
```
[path] twist — Skeleton (is) — "a skeleton knight" (call)
[route] defender type=Undead mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | defender: ✓ ("turns attacks aside with its blade") | defender: key "knight" (class verb)
[concept] resolve: archetype=defender type=Undead typeFrom=the route call themes=armed/grave mind=sapient style=— energy=Necrotic mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: turning aside attacks with its blade [behavior] | skeletal knight in grave-worn armor [body] | oath-bound sentry that never yields [aura]
[concept] identity: The skeleton knight does not flinch; it parries with its blade as a reflex, turning aside the first blow of any attacker and answering in the same motion with a riposte that finds the gap the deflection opened. Each round it holds its ground, alternating between defensive reads and sudden counter-thrusts, preferring to let enemies exhaust themselves against its guard before it commits. It is a patient, hateful sentry that never retreats and never taunts — it simply waits for the error that its deflection creates.
[concept] lore: A knight who swore to hold a gate or a line beyond death, its bones bound by oath and grave-iron, it rises whenever trespassers cross the threshold it died defending.
[reskin] print canon array: STR 16, DEX 16, CON 15, INT 6, WIS 8, CHA 5 — the Skeleton's, STR fitted to +5
[reskin] donor: defender-3 -> CR 3
[reskin] row gated out: Guard Aura (aura) — the concept did not claim this mechanic
[reskin] seats: action <- "turning aside attacks with its blade" | trait <- "skeletal knight in grave-worn armor"
[reskin] [path] decides: twist on the Skeleton (the matcher would have said homebrew)
[reskin] print canon: "a skeleton knight that turns attacks aside with its blade" heads on the Skeleton — print's rows ride along; the seat stays
[reskin] class kit: none — the twist path takes no class kit
[reskin] inline declared: "the gate warden" — the call's own answer (kind), built from the name
[reskin] inline form: "the gate warden" — the model's own reading of the name
[reskin] the sheet's declared ask: harden — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a skeleton knight" -> has (descriptive), head | "turns attacks aside with its blade" -> has (mechanical) [asked: on_being_hit/buff_self] [askMechanic: harden]
[reskin] open asks handed to the idea call: "turns attacks aside with its blade" [harden]
[reskin] idea anchored: action — "When a creature the warden can see makes an attack roll against it, th" answers the GM's "turns attacks aside with its blade"
[reskin] idea unanchored: trait — "The warden is bound to the threshold it died keeping: while it stands " names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 30 of 30 answered; not true of this body: seal, shield-bash, active-toll, random-ray, herd, shell-withdraw, rally, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, sealed-body, relic-object, mimicry, gaze-aura, kill-denial, hook-rider, life-drain
[reskin] pick: "turns attacks aside with its blade" — parry (partial); not acted on: called partial, not exact — missing: deflects attacks by adding to AC only against melee hits, not all attacks turned aside by its blade
[reskin] menu: taste stands down — action answers the GM's "turns attacks aside with its blade", so role and style do not filter the menu (legality still does); 3 template(s) offered
[reskin] signature idea (action): "When a creature the warden can see makes an attack roll against it, the warden turns the blow aside with its blade: the attacker must succeed on a Dexterity saving throw or have the attack miss, and the warden's read of the opening leaves that attacker unable to take Reactions until the end of its next turn." [reaction/on_being_hit/defense] [family: sentinel] — menu: snap-shot, riposte, answering-strike (+ shelf: throw-retrieve, ground-burst, terror-pulse, slow-bolt, disarm, push-prone, curse-debt, reveal, wind-up, execute, lure, pacify, escalating-dread, sensory-strike, thrown-burst-seed, delayed-brand, patient-defense, lay-on-hands, second-wind, aggro-curse, self-invisibility, rampage, focus, feint-slip, charge-push, affliction, contagion, pounce, isolation, bolt-restrain, bolt-drag, bolt-mark, charge)
[reskin] composed candidates: none action — the sentinel family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires on_being_hit/does defense; leading: snap-shot (on_being_hit/damage), riposte (on_being_hit/damage), answering-strike (on_being_hit/damage)
[reskin] classification handed to the fit call: shape=buff_self when=on_being_hit
[reskin] word match declined by the call: snap-shot, answering-strike, disarm, execute, thrown-burst-seed — the key word does not mean the mechanic here
[reskin] closest refused: action — "riposte" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: forces a Dexterity save to make the triggering attack miss and blocks )
[reskin] seat authored nothing: action — the call was asked to write a reaction for "When a creature the warden can see makes an attack roll against it, th" and wrote no row of that kind (refused: "Read the Opening" — a reaction needs a trigger, and either a response or a save)
[reskin] seat asked again: action — the first answer was refused ("Read the Opening" — a reaction needs a trigger, and either a response or a save); asking once more with the reason
[reskin] seat authored nothing: action — the call was asked to write a reaction for "When a creature the warden can see makes an attack roll against it, th" and wrote no row of that kind (refused: "Read the Opening" — a reaction's save deals no damage here, so say what the target suffers as a condition or a forced movement, or write the response with no save)
[reskin] seat refused twice: action — first: "Read the Opening" — a reaction needs a trigger, and either a response or a save; second: "Read the Opening" — a reaction's save deals no damage here, so say what the target suffer; the seat stays empty
[reskin] the declared ask's own template lands: action — the sheet's declared ask is "harden", the seat that carries it ended with no row, and "patient-defense" answers that mechanic and was not declined as a word mismatch (owner's R4)
[reskin] pick kept on the GM's own words: action — "patient-defense" has no key-table verb, but the call quotes "turns attacks aside with its blade" from the description
[reskin] signature template: patient-defense -> Bonus Actions/"Blade Parry" ("The idea is a defensive reaction that turns aside an attack with a Dexterity sav [shape fit, no verb match]")
[reskin] trait gated by AC: "guarded-stance" is off the menu — AC 18 already beats print's 13 at CR 3, and print ships no persistent Disadvantage-to-be-hit trait (0 of 329)
[reskin] menu pruned: trait — guarded-stance (the sheet cannot render them)
[reskin] signature idea (trait): "The warden is bound to the threshold it died keeping: while it stands within reach of the gate, doorway, or line it swore to hold, opportunity attacks against it are made with Disadvantage, and it cannot be moved from that spot against its will." [trait/always/defense] [family: sentinel] — menu: phobia, bloodied-fury, blood-frenzy, pack-tactics, berserk, shielded-mind, relentless-pursuit, bound, warded-mending, guarded-stance, undead-fortitude, truth-aura, fear-aura, evasion
[reskin] composed candidates: none trait — the sentinel family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: trait — harden: guarded-stance
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does defense; leading: guarded-stance (always/defense), bloodied-fury (always/defense), shielded-mind (always/defense)
[reskin] classification handed to the fit call: shape=buff_self when=on_being_hit
[reskin] word match declined by the call: bound, undead-fortitude, shielded-mind — the key word does not mean the mechanic here
[reskin] closest refused: trait — "guarded-stance" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: grants itself a parry that blunts or deflects an incoming attack when )
[reskin] seat answered, but: the call said "while it stands within reach of the gate, doorway, or line it swore to hold, opportunity attacks against it are made wit" is carried by "Warded Threshold", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: trait — the call was asked to write a trait for "The warden is bound to the threshold it died keeping: while it stands " and wrote no row of that kind (refused: "Warded Threshold" — a reaction needs a trigger, and either a response or a save) (it belongs in the description)
[reskin] seat asked again: trait — the first answer was refused ("Warded Threshold" — a reaction needs a trigger, and either a response or a save); asking once more with the reason
[reskin] seat answered, but: the call said "while it stands within reach of the gate, doorway, or line it swore to hold, opportunity attacks against it are made wit" is carried by "Warded Threshold", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("grants itself a parry that blunts or deflects an incoming attack when ") and wrote a trait instead: "Warded Threshold" -> Reactions. *Trigger:* The gate warden is hit by an attack while it stands within reach of the gate, doorway, or line it swore to ho
[reskin] authored row numbers: "Warded Threshold" — the call declared 0 number(s) promised
[reskin] seat landed on the second try: trait — "Warded Threshold" after ""Warded Threshold" — a reaction needs a trigger, and either a response or a save"
[reskin] signature authored (trait): no template — the seat wrote it -> Reactions/"Warded Threshold" ("The warden is bound to the threshold it died keeping: while it stands within reach of the gate, doorway, or line it swore to hold, opportunity attacks against i [authored: the catalog held no shape for it]")
[reskin] sort: "turns attacks aside with its blade" — already on the sheet as "Warded Threshold" (Reaction turns a blow aside; blade parry only dodges)
[reskin] weapons answered: Longsword = longsword; Javelin = javelin
[reskin] languages by mind: "None" -> "Common plus the languages it knew in life" (sapient)
[reskin] print canon type: the call answered type_source=user for undead, but the GM's words do not name it — the Skeleton's own type stands
[reskin] print canon alignment: Lawful Neutral -> Lawful Evil — the Skeleton's (the Kobold printed Chaotic Neutral — the critic's second species read)
[reskin] print canon languages: "Common plus the languages it knew in life" -> "Understands Common plus one other language but can't speak" — the Skeleton's
[reskin] print canon yields: "Longsword" keeps its longsword — the GM typed it; the Skeleton's Shortsword does not replace the weapon
[reskin] print canon attack: "Javelin" -> "Shortbow" — the Skeleton's own ranged row
[reskin] immunities stamped for type: Undead -> Poison; Exhaustion, Poisoned
[reskin] print canon defenses: vulnerabilities none -> Bludgeoning — the Skeleton's own header lines
[reskin] typed row kept over the budget: Reactions/"Warded Threshold" stays — it was written for the typed clause "turns attacks aside with its blade", and the budget limits only rows the engine invents
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Warded Threshold" [no template]
[reskin] asked but unanswered: "turns attacks aside with its blade" asked for on_being_hit and no row binds the clause
[reskin] typed change asked: 0 kept, 0 refused
[reskin] lint: 0 findings
[reskin] element claim revoked: "Warded Threshold" claims "turning aside attacks with its blade" but the audit judged that nothing in the row carries it; the name advertises nothing, so the row stands as decoration
[reskin] sameness: 1 of 1 free row(s) express nothing their rules carry — counted as decoration ("Warded Threshold")
audit finding below confidence gate: Blade Parry The name promises a blade deflection but the row simply grants Dodge, which any creature can do for free — the entry grants no distinct benefit worth a bonus action and reads as a dead payload.
[reskin] audit: [Warded Threshold: The Response narrates a deflecti… or damage. (about: "taking only the edge of it"), Warded Threshold: The trigger depends on a positio… of the gate, doorway, or line it swore to hold")]
[reskin] audit defect: Reactions/"Warded Threshold" [model-written] high undelivered — The Response narrates a deflection but supplies no mechanic — no damage reduction, no attacker penalty, no resolution — so the ability has no adjudicable effect and no way to be applied at the table. — Give the response an explicit mechanical outcome tied to the attack roll or damage. (about: "taking only the edge of it")
[reskin] audit defect: Reactions/"Warded Threshold" [model-written] high untrackable — The trigger depends on a position relative to a gate, doorway, or sworn line that nothing on the sheet defines or creates, and the creature cannot even speak, so no table can determine when the reaction applies. — Replace the positional trigger with a condition the GM can check from the statblock itself. (about: "while it stands within reach of the gate, doorway, or line it swore to hold")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] clause unresolved: "Warded Threshold" carries "The warden turns a blade aside at the last instant, taki", which matches no clause on the sheet — no coverage credit by id
[reskin] [gap] forces a Dexterity save to make the triggering attack miss and blocks the attacker's Reactions until the end of its next — "When a creature the warden can see makes an attack roll against it, the warden turns the blow aside with its blade: the attacker must succeed on a Dexterity saving throw or have the attack miss, and the warden's read of the opening leaves that attacker unable to take Reactions until the end of its next turn." — Oathbound Gate Warden [seat: action [reaction/on_being_hit/defense]] (closest offered: riposte) [effect: defense] [menu: snap-shot riposte answering-strike disarm execute thrown-burst-seed] [same-cell unoffered: absorption interpose parry] [same-seat rejected: ward-retaliation:requires-style interpose:requires-style] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 0 expressed, 1 decoration, 1 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path twist
[reskin] done: "Oathbound Gate Warden" — donor defender-3, CR 3
[reskin] ledger: 1 ask(s) — 1 answered (0 by receipt or anchor, 0 handed, 1 by the sort), 0 mismatch, 0 open
```

---

## 04-rimefang-pack-wolf

## 04. Rimefang Pack-Wolf — CR 3

**Input:** `a frost wolf whose bite slows its prey`
**Donor:** skirmisher-3 -> CR 3
**Signature:** library

### Block
```
Rimefang Pack-Wolf

Medium Beast, Unaligned

AC 15
Initiative +3 (13)

HP 60 (11d8 + 11)

Speed 40 ft.

MOD
SAVE
STR
14
+2
+2
INT
3
-4
-4
MOD
SAVE
DEX
16
+3
+5
WIS
12
+1
+1
MOD
SAVE
CON
12
+1
+1
CHA
6
-2
-2

Skills Perception +3, Stealth +5

Immunities Cold

Senses darkvision 60 ft.; Passive Perception 13

Languages None

CR 3 (XP 700; PB +2)

Traits

Pack Tactics. The pack-wolf has Advantage on attack rolls against a creature if at least one of the pack-wolf's allies is within 5 feet of the creature and the ally doesn't have the Incapacitated condition.

Actions

Multiattack. The pack-wolf makes two Bite attacks. It can replace one attack with a use of Frigid Venom.

Bite. Melee Attack Roll: +5, reach 5 ft. 7 (1d8 + 3) Piercing damage plus 5 (1d10) Cold damage.

Frigid Venom. The pack-wolf makes one Bite attack. If it hits a creature, that creature is subjected to the following effect. Strength Saving Throw: DC 12. Failure: The target has the Restrained condition until the end of its next turn.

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

### Trace
```
[path] twist — Wolf (is) — "wolf" (call)
[route] skirmisher type=Beast mechanics=none — casts: the call reads no worked magic here | hold_shape: grip on the GM's own words "whose bite slows its prey" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | skirmisher: ✓ ("frost wolf") | skirmisher: no line key in the words — the model's read of its quote
[concept] resolve: archetype=skirmisher type=Beast typeFrom=the route call themes=bestial/elemental mind=bestial style=— energy=Cold mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: bite that numbs and slows its prey [behavior] | rime-furred hide stiff with frost [body] | pack tactics of harrying encirclement [behavior]
[concept] identity: A frost wolf circles its quarry in a loose, silent pack, waiting for one wolf to dart in and sink freezing fangs into a hamstring so the cold can lock the prey's legs. Every round it repeats the pattern — feint, dart, bite, retreat out of reach — letting the numbing venom of its bite do the killing work while the pack keeps the prey turning. When bloodied it does not flee but turns the hunt into a tighter, more desperate ring, hounding the wounded until the cold takes them.
[concept] lore: Frost wolves are born in the blue crevasses of glacier country, where a wolf that lairs a season in the rime comes back with ice in its marrow and a hunger that only moving meat can satisfy.
[reskin] print canon array: STR 14, DEX 16, CON 12, INT 3, WIS 12, CHA 6 — the Wolf's, DEX fitted to +5
[reskin] donor: skirmisher-3 -> CR 3
[reskin] seats: action <- "bite that numbs and slows its prey" | trait <- "rime-furred hide stiff with frost"
[reskin] [path] decides: twist on the Wolf (the matcher would have said homebrew)
[reskin] print canon: "a frost wolf whose bite slows its prey" heads on the Wolf — print's rows ride along; the seat stays
[reskin] ranged row off: Ranged Attack — this body is not a thrower, a caster, artillery, or a giant, and the concept claims no ranged mode (print: a claw-and-bite body has no ranged row)
[reskin] name_element answered: Rimefang = imagery
[reskin] named parts: Bite (slot) — the user's words, the engine's numbers
[reskin] energy rides the named weapon: "Bite" is a Piercing, so the blow stays Piercing and Cold rides it rather than folding into the blow (print: 11 of 53 weapon rows carry an energy rider)
[reskin] named parts landed: 1 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] class kit: none — the twist path takes no class kit
[reskin] inline declared: "the pack-wolf" — the call's own answer (kind), built from the name
[reskin] inline form: "the pack-wolf" — the model's own reading of the name
[reskin] the sheet's declared ask: snare — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a frost wolf whose bite slows its prey" -> has (mechanical) [asked: on_hit/condition] [askMechanic: snare]
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause; the call rolls unanchored as before
[reskin] idea unanchored: action — "When the pack-wolf hits with its Bite, frigid venom seeps into the wou" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "Rime-furred Hide. The pack-wolf's hide is stiff with frost: at the sta" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 33 of 33 answered; not true of this body: gaze-single, shield-bash, random-ray, spew, snare-bolt, blink, phase-slip, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, relic-object, warded-mending, mimicry, gaze-aura, blurred-form, death-burst, hook-rider, life-drain
[reskin] signature idea (action): "When the pack-wolf hits with its Bite, frigid venom seeps into the wound: the target's Speed is halved and it can't take Reactions until the end of its next turn, and if it is already wounded by Cold its legs lock and it is Restrained until the end of its next turn." [rider/on_hit/condition] [family: payoff] — menu: affliction, contagion, charge-push, pounce, isolation, charge (+ shelf: trample, leap, snare, lure, ground-burst, sensory-strike, disarm, thrown-burst-seed, delayed-brand, slow-bolt, pacify, escalating-dread, terror-pulse, push-prone, reveal, rampage, patient-defense, second-wind, aggro-curse, self-invisibility, focus, feint-slip, coating, riposte, answering-strike)
[reskin] composed candidates on the menu: action — composed:payoff:condition (the payoff family's options, built before the call looks)
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does condition; leading: affliction (on_hit/condition), contagion (on_hit/condition), pounce (on_hit/condition)
[reskin] keys would have bound: action — slow-bolt (slow, frost)
[reskin] classification handed to the fit call: shape=condition when=on_hit
[reskin] word match declined by the call: affliction, contagion, composed:payoff:condition, pounce, charge-push, isolation, charge — the key word does not mean the mechanic here
[reskin] closest refused: action — "slow-bolt" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: applies slowed Speed and no Reactions to the target on a hit rather th)
[reskin] seat answered, but: the call said "When the pack-wolf hits with its Bite, frigid venom seeps into the wound: the target's Speed is halved and it can't take" is carried by "Frigid Venom", and no such row is on this sheet — the clause stays open
[reskin] strike points at its attack: "Frigid Venom" makes one Bite attack and adds a Constitution save — Multiattack offers it in place of one attack, which is the exchange and the whole limit (owner's ruling, 21 November)
[reskin] free signature row: "Frigid Venom" — a print body takes only what the user's words ask, but the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit; the budget settles on the finished sheet
[reskin] signature authored: no template — the seat wrote it -> Actions/"Frigid Venom" ("null")
[reskin] trait gated by AC: "guarded-stance" is off the menu — AC 15 already beats print's 13 at CR 3, and print ships no persistent Disadvantage-to-be-hit trait (0 of 329)
[reskin] menu pruned: trait — guarded-stance (the sheet cannot render them)
[reskin] signature idea (trait): "Rime-furred Hide. The pack-wolf's hide is stiff with frost: at the start of each of its turns, the ground within 5 feet of it glazes over. A creature that starts its turn in that area must succeed on a Dexterity saving throw or fall Prone, and the area is Difficult Terrain until the pack-wolf moves." [trait/start_of_turn/condition] [family: zone] — menu: phobia, terrain-walk, bloodied-fury, blood-frenzy, pack-tactics, berserk, shielded-mind, evasion, relentless-pursuit, bound, guarded-stance, undead-fortitude, truth-aura, fear-aura, assassinate, kill-denial
[reskin] menu ordered by the idea's stamps: trait — idea fires start_of_turn/does condition; leading: truth-aura (start_of_turn/condition), fear-aura (start_of_turn/condition), phobia (always/condition)
[reskin] classification handed to the fit call: shape=condition when=on_hit
[reskin] word match declined by the call: truth-aura, fear-aura, phobia, berserk, kill-denial, terrain-walk, bloodied-fury, blood-frenzy, pack-tactics, shielded-mind, evasion, relentless-pursuit, bound, guarded-stance, undead-fortitude, assassinate — the key word does not mean the mechanic here
[reskin] closest refused: trait — "fear-aura" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: an on-hit rider on the wolf's Bite that weakens the target's Speed or )
[reskin] seat answered, but: the call said "an on-hit rider on the wolf's Bite that weakens the target's Speed or movement, rather than an aura keyed to the start o" is carried by "Rime-Stiffened Sinew", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: trait — the call was asked to write a trait for "Rime-furred Hide. The pack-wolf's hide is stiff with frost: at the sta" and wrote no row of that kind (refused: "Rime-Stiffened Sinew" — a strike says what the failed save costs: a condition, a forced movement, or a curse)
[reskin] seat asked again: trait — the first answer was refused ("Rime-Stiffened Sinew" — a strike says what the failed save costs: a condition, a forced movement, or a curse); asking once more with the reason
[reskin] seat answered, but: the call said "an on-hit rider on the wolf's Bite that weakens the target's Speed or movement, rather than an aura keyed to the start o" is carried by "Rime-Stiffened Sinew", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: trait — the call was asked to write a trait for "Rime-furred Hide. The pack-wolf's hide is stiff with frost: at the sta" and wrote no row of that kind (refused: "Bite" — a rider says what the hit does: a condition, a forced movement, or a curse)
[reskin] seat refused twice: trait — first: "Rime-Stiffened Sinew" — a strike says what the failed save costs: a condition, a forced m; second: "Bite" — a rider says what the hit does: a condition, a forced movement, or a curse; the seat stays empty
[reskin] closest refused — subject flipped: trait — the call named "fear-aura" nearest and judged its subject FLIPPED against the clause (an on-hit rider on the wolf's Bite that weakens the target's Speed or ); a row that turns the clause around is worse than no row, so the seat stays empty (the critic's §3, homebrew40 2026-11-05)
[reskin] decline reason: trait — the call answered none and names it "no_fit"
[reskin] signature miss: trait — "Rime-furred Hide. The pack-wolf's hide is stiff with frost: at the start of each of its turns, the ground within 5 feet of it glazes over. A creature that starts its turn in that area must succeed on a Dexterity saving throw or fall Prone, and the area is Difficult Terrain until the pack-wolf moves." [trait/start_of_turn/condition] — the model found no template that holds it (offered: truth-aura, fear-aura, phobia, berserk, kill-denial, terrain-walk, bloodied-fury, blood-frenzy, pack-tactics, shielded-mind, evasion, relentless-pursuit, bound, guarded-stance, undead-fortitude, assassinate)
[reskin] weapons answered: Bite = none
[reskin] print canon size: Large -> Medium — the Wolf's
[reskin] print canon type: the call answered type_source=user for beast, but the GM's words do not name it — the Wolf's own type stands
[reskin] print canon speed: 50 ft. -> 40 ft. — the Wolf's walk; the concept's other modes stay
[reskin] defenses by material: a frost body is vulnerable to Fire and never resists, absorbs, or ignores it (named by the GM's words, the call having named no material the table knows) — the resistance is withheld; the vulnerability is the GM's to type (the Frostmaw carried a Fire vulnerability nobody typed — the critic's second species read)
[reskin] languages held: None stands — INT 3 on a Beast speaks nothing, whatever the mind read said
[reskin] element immunity: Cold — the call read this creature's energy as Cold and print gives a body of its element immunity to it (Winter Wolf, Hell Hound, Remorhaz: 8 of 8 immune, 0 resistant); its melee rows stay physical
[reskin] element immunity: Cold (merged into the header write)
[reskin] immunities stamped for type: Beast -> Cold
[reskin] print canon trait: Pack Tactics — "a frost wolf whose bite slows its prey" is the Wolf (print's own row)
[reskin] print canon: chassis row leaves — Bonus Actions/"Fleet Agility" is the seat's, not the Wolf's
[reskin] print canon: chassis row leaves — Traits/"Pack Circling" is the seat's, not the Wolf's
[reskin] multiattack replacement clause: It can replace one attack with a use of Frigid Venom.
[reskin] ask vs row MISMATCH: "a frost wolf whose bite slows its prey" -> "Bite" — trigger: asked on_hit, row reads at_will
[reskin] save re-derived after a retype: Actions/Frigid Venom — a Constitution save for a condition the row IMPOSES, which calls for Strength or Dexterity (A2: a condition the row merely requires does not pick the stat)
[reskin] typed change asked: 0 kept, 1 refused
[reskin] typed change refused: damage_type Bite to Cold «frost wolf whose bite slows its prey» — the quote does not name the damage type
[reskin] lint: 0 findings
audit finding below confidence gate: Multiattack Replacing a Bite with Frigid Venom trades a full 12-damage attack for one Bite plus a oneturn Restrained, which is a net loss of one Bite's worth of damage for a condition that expires before the target acts twice.
[reskin] audit: [Frigid Venom: Restrained is imposed with no escape…ained condition until the end of its next turn."), Frigid Venom: Frigid Venom spends an attack to dea…. (about: "The pack-wolf makes one Bite attack."), Frigid Venom: The creature is a wolf whose venom i…t creature is subjected to the following effect"), Frigid Venom: The GM must resolve an embedded Bite… creature is subjected to the following effect."), Frigid Venom: The save is declared with no qualifi…success. (about: "Strength Saving Throw: DC 12.")]
[reskin] audit defect: Actions/"Frigid Venom" [model-written] medium open_ended — Restrained is imposed with no escape DC and no repeat save — only a time limit — so a target has no rules-legal action it can take to break free during its own turn. — Give the Restrained condition an escape clause (Strength save at end of each turn or a Strength (Athletics) check to break free) in addition to the duration. (about: "The target has the Restrained condition until the end of its next turn.")
[reskin] audit defect: Actions/"Frigid Venom" [model-written] medium weak — Frigid Venom spends an attack to deal the same Bite damage it could have dealt for free, and only adds Restrained until the end of the target's next turn — less than the cost of the attack slot it replaces. — Make the venom's payload (Restrained) carry a real rider — Cold damage, or a slower effect that persists past the trigger turn — so the action is worth spending a Bite on. (about: "The pack-wolf makes one Bite attack.")
[reskin] audit defect: Actions/"Frigid Venom" [model-written] medium misnamed — The creature is a wolf whose venom is "frigid" yet the effect is purely a Restrained condition with no Cold damage or Cold-themed slowing, so the name and flavor describe a frost effect that the mechanics never deliver. — Either add Cold damage or a Speed reduction themed as frost to the effect, or rename the action to match a mundane restraint bite. (about: "that creature is subjected to the following effect")
[reskin] audit defect: Actions/"Frigid Venom" [model-written] low untrackable — The GM must resolve an embedded Bite attack roll, then a separate Strength save, both in the same action, forcing two checks across two resolution steps mid-turn. — Fold the save into the Bite's hit resolution (save as part of the hit) or make Frigid Venom a standalone save action so the GM resolves one roll, not two. (about: "The pack-wolf makes one Bite attack. If it hits a creature, that creature is subjected to the following effect.")
[reskin] audit defect: Actions/"Frigid Venom" [model-written] medium open_ended — The save is declared with no qualifier about what it save against — the sentence reads as a bare "Strength Saving Throw: DC 12" with the condition added afterward, leaving the timing of the save (on hit, or when?) ambiguous at the table. — State explicitly that the target makes the save when hit (or at the start of its turn) and what happens on a success. (about: "Strength Saving Throw: DC 12.")
[reskin] [gap] an on-hit rider on the wolf's Bite that weakens the target's Speed or movement, rather than an aura keyed to the start o — "Rime-furred Hide. The pack-wolf's hide is stiff with frost: at the start of each of its turns, the ground within 5 feet of it glazes over. A creature that starts its turn in that area must succeed on a Dexterity saving throw or fall Prone, and the area is Difficult Terrain until the pack-wolf moves." — Rimefang Pack-Wolf [seat: trait [trait/start_of_turn/condition]] (closest offered: fear-aura) [effect: condition] [menu: truth-aura fear-aura phobia berserk kill-denial terrain-walk bloodied-fury blood-frenzy pack-tactics shielded-mind evasion relentless-pursuit bound guarded-stance undead-fortitude assassinate] [same-cell unoffered: noxious-aura gaze-aura] [same-seat rejected: energy-aura:body-verdict noxious-aura:body-verdict warded-mending:body-verdict gaze-aura:body-verdict] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path twist
[reskin] done: "Rimefang Pack-Wolf" — donor skirmisher-3, CR 3
[reskin] ledger: 1 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 1 mismatch, 0 open
```

---

## 05-mirebound-task-golem

## 05. Mirebound Task Golem — CR 6

**Input:** `a mud golem whose fists slow whoever they hit`
**Donor:** brute-5-juggernaut -> CR 6
**Signature:** library

### Block
```
Mirebound Task Golem

Large Construct, Neutral

AC 14
Initiative -1 (9)

HP 119 (14d10 + 42)

Speed 30 ft., Burrow 30 ft.

MOD
SAVE
STR
18
+4
+7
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

Skills Athletics +7, Perception +3

Immunities Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned

Senses darkvision 60 ft.; Passive Perception 13

Languages Common

CR 6 (XP 2,300; PB +3)

Traits

Immutable Form. The task golem can't shape-shift.

Magic Resistance. The task golem has Advantage on saving throws against spells and other magical effects.

Actions

Multiattack. The task golem makes two Mudfist Slam attacks. It can replace one attack with a use of Sealing Silt if available.

Mudfist Slam. Melee Attack Roll: +7, reach 5 ft. 22 (4d8 + 4) Bludgeoning damage.

Sealing Silt (Recharge 5-6). The task golem makes one Mudfist Slam attack. If it hits a creature, that creature is subjected to the following effect. Strength Saving Throw: DC 14. Failure: The target has the Restrained condition until the end of its next turn.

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

### Trace
```
[path] homebrew — "a mud golem whose fists slow whoever they hit" (call)
[route] brute-juggernaut type=Construct mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-juggernaut: ✓ ("mud golem") | brute-juggernaut: no line key in the words — the model's read of its quote
[concept] hints: golem→canon ✓ ("a mud golem whose fists slow")
[concept] resolve: archetype=brute type=Construct typeFrom=the route call themes=forged/grasping mind=sapient style=juggernaut energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: mud-caked fists that slow what they strike [behavior] | a body of packed, dripping silt and clay [body] | spell-bound obedience to its maker's command [aura]
[concept] identity: The mud golem wades into the thickest press and swings its great dripping fists, each blow leaving a leg-sucking coat of mire that drags a victim's stride down until it can barely step. Every round it simply wades closer and hits again, letting the slowing mud stack until prey is pinned in place before it. Bound to its maker's last command, it does not flee when bloodied — it fights to the death, patient and implacable as settling clay.
[concept] lore: Poured in a mage's flooded cellar from river silt, grave-water, and a single spoken command, the golem exists to keep intruders standing still in the yard where they can be counted.
[reskin] mind tier held: INT stays 6 against "feeble" — the card's 6 is already feeble
[reskin] mind tier held: WIS stays 10 against "ordinary" — the card's 10 is already ordinary
[reskin] mind tier held: CHA stays 4 against "feeble" — the card's 4 is already feeble
[reskin] donor: brute-5-juggernaut -> CR 6
[reskin] seats: action <- "mud-caked fists that slow what they strike" | trait <- "a body of packed, dripping silt and clay"
[reskin] [path] decides: homebrew (the matcher would have said twist Flesh Golem)
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the task golem" — the call's own answer (kind), built from the name
[reskin] inline form: "the task golem" — the model's own reading of the name
[reskin] the sheet's declared ask: curse — the route call's one answer for the whole concept
[reskin] alignment by mind: Unaligned -> Neutral — a Construct with INT 6 can hold an ethic (print: 0 of 329 Unaligned blocks speak)
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a mud golem whose fists slow whoever they hit" -> has (descriptive), head
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause; the call rolls unanchored as before
[reskin] idea unanchored: action — "When the golem hits a creature with its Mudfist Slam, clinging mire se" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The golem's body is drenched, self-renewing river clay — at the start " names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 30 of 32 answered; not true of this body: false-appearance, spider-climb, shell-withdraw, energy-aura, noxious-aura, bloodied-burst, heated-body, resonant-body, active-toll, spew, marking-light, gaze-aura, death-burst, drain, life-drain, hook-rider, relic-object, faultless-tracker, uncanny-sense, warded-mending, aberrant-ground, mimicry, herd, rally, shield-bash, random-ray
[reskin] signature idea (action): "When the golem hits a creature with its Mudfist Slam, clinging mire seals over the wound: the target must succeed on a Strength saving throw or be Restrained as the packed silt sets hard around its legs, cracking free only when the creature tears loose with an action." [rider/on_hit/condition] [family: zone] — menu: stunning-strike, charge-push, pounce (+ shelf: leap, throw-retrieve, ground-burst, burrow-ambush, escalating-dread, terror-pulse, push-prone, thrown-burst-seed, wind-up, second-wind, aggro-curse, self-invisibility, focus, coating, answering-strike)
[reskin] composed candidates: none action — the zone family composes a trait and this is the rider seat
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does condition; leading: stunning-strike (on_hit/condition), pounce (on_hit/condition), charge-push (on_hit/movement)
[reskin] word match declined by the call: stunning-strike, pounce, charge-push — the key word does not mean the mechanic here
[reskin] closest refused: action — "stunning-strike" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: an on-hit Strength save that restrains the struck creature until it us)
[reskin] seat answered, but: the call said "When the golem hits a creature with its Mudfist Slam, clinging mire seals over the wound: the target must succeed on a S" is carried by "Sealing Silt", and no such row is on this sheet — the clause stays open
[reskin] strike points at its attack: "Sealing Silt" makes one Mudfist Slam attack and adds a Strength save — Multiattack offers it in place of one attack, which is the exchange and the whole limit (owner's ruling, 21 November)
[reskin] value check: "Sealing Silt (Recharge 5-6)" EV 25.2 vs floor 0 (one attack of 2) — over the ceiling — gated Recharge 5-6
[reskin] signature authored: no template — the seat wrote it -> Actions/"Sealing Silt (Recharge 5-6)" ("null")
[reskin] condition rider rides the attack: trait — the payoff family composes a rider, so the idea is re-seated trait/start_of_turn -> rider/on_hit; a condition imposed on a hit belongs on the attack row, with print's escape DC
[reskin] signature idea (trait): "The golem's body is drenched, self-renewing river clay — at the start of each of its turns, each creature of its choice Grappled by or Restrained from its mud takes a hardening crust that darkens and hardens on its skin, weighing it down." [rider/on_hit/condition] [family: payoff] — menu: stunning-strike, charge-push, pounce (+ shelf: absorption, adhesive, phobia, terrain-walk, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, earth-glide, tunneler, berserk, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura, weapon-lodge)
[reskin] composed candidates on the menu: trait — composed:payoff:condition (the payoff family's options, built before the call looks)
[reskin] menu ordered by the idea's stamps: trait — idea fires on_hit/does condition; leading: stunning-strike (on_hit/condition), pounce (on_hit/condition), composed:payoff:condition (on_hit/condition)
[reskin] keys would have bound: trait — terrain-walk (mud)
[reskin] word match declined by the call: composed:payoff:condition, charge-push, pounce, pack-tactics — the key word does not mean the mechanic here
[reskin] pick kept on the GM's own words: trait — "stunning-strike" has no key-table verb, but the call quotes "a mud golem whose fists slow whoever they hit" from the description
[reskin] trait declined — it needs a hit: "Miring Slam" is a stunning-strike row, whose own declared trigger is on_hit — as a trait it is a saving throw with no target and nothing saying when it fires, so the seat goes on as it does for any other miss (fault 3). It is not welded here: which attack it would ride is a choice the engine does not get to make, and the rider form exists for a call that answers it
[reskin] weapons answered: Mudfist Slam = none
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] absorption dropped: "Lightning Absorption" — the concept names no energy, so the chassis's organ has no warrant (a timber ram does not eat lightning; critic 2026-10-30)
[reskin] dead name still carried — "Lightning Absorption" names a row that is still on the sheet; no sweep
[reskin] immunities stamped for type: Construct -> Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned
[reskin] name-canon stands down: the path answered homebrew on "a mud golem whose fists slow whoever the" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] multiattack replacement clause: It can replace one attack with a use of Sealing Silt (Recharge 5-6).
[reskin] sheet lint: citation-gate-mismatch: Multiattack: cites "Sealing Silt", which is gated (Recharge 5-6), without "if available"
[reskin] lint: citation-gate-mismatch: Multiattack: cites "Sealing Silt", which is gated (Recharge 5-6), without "if available"
[reskin] audit: [Sealing Silt (Recharge 5-6): The signature action …ained condition until the end of its next turn.")]
[reskin] audit defect: Actions/"Sealing Silt" [model-written] high undelivered — The signature action does nothing the GM asked for: it Restrains but never slows the target's Speed, and the Restrained condition ends before the target's next move action, so the 'slow' fantasy is never delivered. — Have the failing target's Speed be reduced for a stated duration so the silt actually bogs creatures down, rather than only Restraining for one turn. (about: "The target has the Restrained condition until the end of its next turn.")
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] multiattack citation synced: "Multiattack" cites each row as the row is named — a gated row reads "if available" as print writes it, an ungated row reads bare
[reskin] sheet lint re-read at ship: 1 finding(s) stored before the audit and the derivation, 0 on the finished sheet
[reskin] done: "Mirebound Task Golem" — donor brute-5-juggernaut, CR 6
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
```

---

## 06-hollow-born-clutch-spider

## 06. Hollow-Born Clutch-Spider — CR 2

**Input:** `a giant spider whose venom slows on a hit`
**Donor:** skirmisher-1 -> CR 2
**Signature:** library

### Block
```
Hollow-Born Clutch-Spider

Large Beast, Unaligned

AC 15
Initiative +3 (13)

HP 45 (7d10 + 7)

Speed 30 ft., Climb 30 ft.

MOD
SAVE
STR
10
+0
+0
INT
3
-4
-4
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
6
-2
-2

Skills Perception +4, Stealth +5

Senses darkvision 60 ft.; Passive Perception 14

Languages None

CR 2 (XP 450; PB +2)

Traits

Spider Climb. The clutch-spider can climb difficult surfaces, including along ceilings, without needing to make an ability check.

Skitter. The clutch-spider ignores Difficult Terrain, and Opportunity Attacks against it are made with Disadvantage.

Actions

Multiattack. The clutch-spider makes two Bite attacks. It can replace one attack with a use of Clinging Numbness.

Bite. Melee Attack Roll: +5, reach 5 ft. 7 (1d8 + 3) Piercing damage.

Clinging Numbness. The clutch-spider makes one Bite attack. If it hits a creature, that creature is subjected to the following effect. Constitution Saving Throw: DC 12. Failure: The target has the Poisoned condition until the end of its next turn.

Bonus Actions

Fleet Agility. The clutch-spider takes the Dash or Disengage action.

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

### Trace
```
[path] homebrew — "a giant spider whose venom slows on a hit" (call)
[route] skirmisher type=Beast mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | skirmisher: ✓ ("whose venom slows on a hit") | skirmisher: no line key in the words — the model's read of its quote
[concept] hints: spider→canon ✓ ("a giant spider")
[concept] resolve: archetype=skirmisher type=Beast typeFrom=the route call themes=venomous/bestial mind=bestial style=— energy=Poison mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: venom that slows and numbs [behavior] | pack hunting and abrupt retreats [behavior] | gleaming chitinous bulk [body]
[concept] identity: A giant hunting spider that fights with a pack — one drops on the prey from above while the others fan wide, and every bite that lands pumps a numbing venom that drags the victim's legs to a crawl so the spider can dart back out of reach and let the slowed prey flail. It never commits to a stand-up fight; it circles, re-bites anything still moving fast, and melts back into cover the moment it's bloodied, leaving the slowed victim to the rest of the pack. Its patience is the patience of a predator that has already decided how the hunt ends.
[concept] lore: Hatched in the lightless hollow of a dead forest's oldest tree, it and its clutch-mates hunt as one, and they want nothing more than the warm, struggling still worth wrapping.
[reskin] mind tier: INT 8 -> 3 — the call read this creature as feeble at CR 2
[reskin] mind tier: WIS 12 -> 15 — the call read this creature as capable at CR 2
[reskin] mind tier: CHA 8 -> 6 — the call read this creature as feeble at CR 2
[reskin] donor: skirmisher-1 -> CR 2
[reskin] seats: action <- "venom that slows and numbs" | trait <- "gleaming chitinous bulk"
[reskin] [path] decides: homebrew (the matcher would have said twist Giant Spider)
[reskin] claim gate: CR 2 but a Beast body — the trait seat stays open (print: a material body carries a trait at every tier)
[reskin] ranged row off: Ranged Attack — this body is not a thrower, a caster, artillery, or a giant, and the concept claims no ranged mode (print: a claw-and-bite body has no ranged row)
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the clutch-spider" — the call's own answer (kind), built from the name
[reskin] inline form: "the clutch-spider" — the model's own reading of the name
[reskin] the sheet's declared ask: curse — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a giant spider whose venom slows on a hit" -> has (descriptive), head
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause; the call rolls unanchored as before
[reskin] idea unanchored: action — "When the clutch-spider's Bite hits, numbing venom pumps through the wo" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The clutch-spider's gleaming chitin carries the clutch's numbing venom" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 32 of 32 answered; not true of this body: shield-bash, spew, snare-bolt, blink, phase-slip, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, terrain-walk, aberrant-ground, faultless-tracker, energy-aura, noxious-aura, uncanny-sense, marking-light, relic-object, warded-mending, mimicry, gaze-aura, blurred-form, death-burst, life-drain
[reskin] signature idea (action): "When the clutch-spider's Bite hits, numbing venom pumps through the wound — the target must succeed on a Constitution saving throw or its Speed is halved and it can't take Reactions until the end of its next turn. A slowed victim cannot lunge after the spider as it darts back out of reach." [rider/on_hit/condition] [family: mark] — menu: contagion, charge-push, hook-rider, pounce, isolation, charge (+ shelf: trample, gaze-single, snare, lure, sensory-strike, disarm, thrown-burst-seed, delayed-brand, rampage, patient-defense, second-wind, aggro-curse, self-invisibility, focus, feint-slip, coating, riposte, answering-strike)
[reskin] composed candidates: none action — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — curse: contagion
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does condition; leading: contagion (on_hit/condition), pounce (on_hit/condition), charge-push (on_hit/movement)
[reskin] keys would have bound: action — delayed-brand, coating (venom)
[reskin] word match declined by the call: contagion, pounce, hook-rider, rampage — the key word does not mean the mechanic here
[reskin] closest refused: action — "contagion" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: applies a Speed-halving, Reaction-blocking condition on a hit rather t)
[reskin] seat answered, but: the call said "When the clutch-spider's Bite hits, numbing venom pumps through the wound — the target must succeed on a Constitution sa" is carried by "Clinging Numbness", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: action — the call was asked to write an action for "When the clutch-spider's Bite hits, numbing venom pumps through the wo" and wrote no row of that kind (refused: "Clinging Numbness" — a strike says what the failed save costs: a condition, a forced movement, or a curse)
[reskin] seat asked again: action — the first answer was refused ("Clinging Numbness" — a strike says what the failed save costs: a condition, a forced movement, or a curse); asking once more with the reason
[reskin] seat answered, but: the call said "When the clutch-spider's Bite hits, numbing venom pumps through the wound — the target must succeed on a Constitution sa" is carried by "Clinging Numbness", and no such row is on this sheet — the clause stays open
[reskin] strike points at its attack: "Clinging Numbness" makes one Bite attack and adds a Constitution save — Multiattack offers it in place of one attack, which is the exchange and the whole limit (owner's ruling, 21 November)
[reskin] seat landed on the second try: action — "Clinging Numbness" after ""Clinging Numbness" — a strike says what the failed save costs: a condition, a f"
[reskin] value check: "Clinging Numbness" EV 5.5 vs floor 0 (one attack of 2) — worth the trade
[reskin] signature authored: no template — the seat wrote it -> Actions/"Clinging Numbness" ("null")
[reskin] signature idea (trait): "The clutch-spider's gleaming chitin carries the clutch's numbing venom; a creature that grapples or is grappled by it must succeed on a Constitution saving throw or be Poisoned until the start of its next turn as the venom seeps through the joints of its shell." [trait/on_being_hit/condition] [family: body-reaction] — menu: EMPTY (+ shelf: spider-climb, phobia, web-walker, bloodied-fury, blood-frenzy, pack-tactics, berserk, shielded-mind, evasion, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura, assassinate, kill-denial)
[reskin] composed candidates on the menu: trait — composed:body-reaction:condition:t0:poisoned, composed:body-reaction:condition:t0:deafened, composed:body-reaction:condition:t1:poisoned, composed:body-reaction:condition:t1:deafened, composed:body-reaction:condition:t2:poisoned, composed:body-reaction:condition:t2:deafened (the body-reaction family's options, built before the call looks)
[reskin] menu ordered by the idea's stamps: trait — idea fires on_being_hit/does condition; leading: composed:body-reaction:condition:t0:poisoned (on_being_hit/condition), composed:body-reaction:condition:t0:deafened (on_being_hit/condition), composed:body-reaction:condition:t1:poisoned (on_being_hit/condition)
[reskin] keys would have bound: trait — spider-climb, web-walker (spider)
[reskin] word match declined by the call: composed:body-reaction:condition:t0:poisoned, composed:body-reaction:condition:t1:poisoned, composed:body-reaction:condition:t2:deafened, composed:body-reaction:condition:t0:deafened, composed:body-reaction:condition:t1:deafened — the key word does not mean the mechanic here
[reskin] row composed from the family's own options: trait — composed:body-reaction:condition:t2:poisoned: the call picked it off the menu (what no printed template did: unstated)
[reskin] signature miss: trait — "composed:body-reaction:condition:t2:poisoned" quotes nothing the GM typed, matches no key-table verb, and the call named none of this creature's own elements for it: decoration, not a signature
[reskin] trait bound to the concept's verb (concept-first): spider-climb — spider in the user's words; the idea path had nothing
[reskin] signature template (trait): spider-climb -> Traits/"Spider Climb" ("exact concept match [verb: spider:concept]")
[reskin] weapons answered: Bite = none
[reskin] speed by concept: added Climb 30 ft. — the concept's movement set decides
[reskin] languages held: None stands — INT 3 on a Beast speaks nothing, whatever the mind read said
[reskin] name-canon stands down: the path answered homebrew on "a giant spider whose venom slows on a hi" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] multiattack replacement clause: It can replace one attack with a use of Clinging Numbness.
[reskin] free-row budget by card size: CR 2 sits in band 0-2, where print runs 1-4 rows (p20-p90, Multiattack excluded); this card already carries 5 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] lint: 0 findings
[reskin] audit: [Clinging Numbness: The GM asked for venom that slo…soned condition until the end of its next turn.")]
[reskin] audit defect: Actions/"Clinging Numbness" [model-written] high undelivered — The GM asked for venom that slows, but the effect only lands a one-round Poisoned condition and never reduces Speed or applies any slowing — the flavor is a numb clutch, yet no slowness is delivered. — Have the failure apply a Speed reduction or Slowed-style penalty alongside the Poisoned condition so the numbing clutch actually slows the target. (about: "The target has the Poisoned condition until the end of its next turn.")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] done: "Hollow-Born Clutch-Spider" — donor skirmisher-1, CR 2
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
```

---

## 07-gallows-creeper

## 07. Gallows Creeper — CR 4

**Input:** `a constrictor vine that crushes whatever it holds each turn`
**Donor:** brute-5-grappler -> CR 4
**Signature:** library

### Block
```
Gallows Creeper

Medium Plant, Unaligned

AC 14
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
10
+0
+0

Skills Athletics +6, Perception +4

Senses Passive Perception 14

Languages None

CR 4 (XP 1,100; PB +2)

Traits

Barbed Thorns. While a creature has the Grappled or Restrained condition from the creeper, at the start of that creature's turn, it takes 7 (2d6) Piercing damage, and the creeper regains Hit Points equal to the damage dealt.

Actions

Multiattack. The creeper makes two Hooked Tendrils attacks.

Hooked Tendrils. Melee Attack Roll: +6, reach 5 ft. 13 (2d8 + 4) Slashing damage. If the target is a Large or smaller creature, it has the Grappled condition (escape DC 14). While Grappled, the target has the Restrained condition. If the target is a creature and doesn't already have a thorn-knotted wound, it is subjected to the following effect. Constitution Saving Throw: DC 13. Failure: The target receives a thorn-knotted wound. While wounded, the target loses 5 (1d10) Hit Points at the start of each of its turns. The wound closes after 1 minute, after a spell restores Hit Points to the target, or after the target or a creature within 5 feet of it takes an action to stanch the wound, succeeding on a DC 13 Wisdom (Medicine) check.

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

### Trace
```
[path] homebrew — "a constrictor vine that crushes whatever it holds each turn" (call)
[route] brute-grappler type=Plant mechanics=grapple, engulf — casts: the call reads no worked magic here | hold_shape: reach on the GM's own words "a constrictor vine that crushes whatever" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-grappler: ✓ ("a constrictor vine that crushes whatever") | brute-grappler: key "holds" (class verb) | bane refused: the words carry no weakness clause and the call did not claim one, so "fire" is a guess from what the creature is, not the GM's ask
[concept] hints: grappler→style ✓ ("crushes whatever it holds")
[concept] resolve: archetype=brute type=Plant typeFrom=the route call themes=verdant/grasping mind=mindless style=grappler energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: grapple, engulf
[concept] signature elements: seize and crush whatever it holds [behavior] | barbed thorned tendrils [body] | an unrelenting grip that never releases [behavior]
[concept] identity: A constrictor vine lurks in wait, then lashes out to seize whatever passes with hooked tendrils and begins crushing it in that same motion. Every round after, it tightens its coils, squeezing and dragging its prey inward while ignoring everything else around it. It never flees and never releases a held victim willingly: it fights to the death, taking whatever the grip has claimed.
[concept] lore: The constrictor vine grows from the roots of a hanged man and strangles any creature that wanders too close to its patch, feeding the soil with slow-crushed bones.
[reskin] mind tier held: INT stays 4 against "feeble" — the call read this creature as mindless, and the card's 4 is already that dim
[reskin] mind tier: WIS 10 -> 15 — the call read this creature as capable at CR 4
[reskin] mind tier: CHA 4 -> 10 — the call read this creature as ordinary at CR 4
[reskin] donor: brute-5-grappler -> CR 4
[reskin] seats: action <- "an unrelenting grip that never releases" | trait <- "barbed thorned tendrils"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] engulf engine: Cocoon — the body's own verb
[reskin] engine interior scaled — CR 4 sits below the brute-5-grappler seat
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the creeper" — the call's own answer (kind), built from the name
[reskin] inline form: "the creeper" — the model's own reading of the name
[reskin] the sheet's declared ask: grapple — the route call's one answer for the whole concept
[reskin] alignment by mind: "Neutral Evil" -> Unaligned — a Plant the call reads as mindless at INT 4 holds no ethics (owner's ruling, 2026-11-15)
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a constrictor vine" -> has (descriptive), head | "crushes whatever it holds each turn" -> has (mechanical) [asked: start_of_turn/at_will/condition] [askMechanic: grapple]
[reskin] answered by the chassis: "crushes whatever it holds each turn" asks grapple and "Hooked Tendrils" already carries it (declared imposes) — no row is requested for it, and the row now carries the GM's words
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (1 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "When the creeper hits a creature with its Hooked Tendrils, thorned bar" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "Barbed Thorns. Any creature Grappled or Restrained by the creeper take" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 32 of 32 answered; not true of this body: shield-bash, active-toll, random-ray, spew, herd, shell-withdraw, rally, coating, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, terrain-walk, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, death-burst, kill-denial
[reskin] engulf engine withheld: Bonus Actions/"Cocoon" leaves — the route call read this creature's hold as reach, not contain; the grapple stands and citations of the row are swept
[reskin] menu pruned: action — push-prone, exploiter (the sheet cannot render them)
[reskin] signature idea (action): "When the creeper hits a creature with its Hooked Tendrils, thorned barbs driven in catch and knot through whoever is already in its grip — a creature Grappled by the creeper must make a Constitution saving throw; on a failure, it takes Piercing damage as the barbs seat deeper and the creeper hauls it bodily toward itself, closer by half the distance it would have needed to escape. The wound bleeds" [rider/on_hit/condition] [family: drag] — menu: affliction, contagion, charge-push, pounce, life-drain (+ shelf: condition-payoff, hook-drag, ground-burst, escalating-dread, terror-pulse, thrown-burst-seed, drain, wind-up, lure, pacify, snare-bolt, sensory-strike, reveal, second-wind, aggro-curse, self-invisibility, focus, answering-strike)
[reskin] composed candidates: none action — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — grapple: hook-drag
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does condition; leading: hook-drag (save/movement), affliction (on_hit/condition), contagion (on_hit/condition)
[reskin] keys would have bound: action — condition-payoff, pacify, snare-bolt (crush, hold, vine)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=condition when=start_of_turn often=at_will
[reskin] word match declined by the call: pounce, life-drain, contagion, hook-drag, charge-push — the key word does not mean the mechanic here
[reskin] rider hold gate fell back to the text: "affliction" declares no condition record and a frame — the writer owes these fields
[reskin] signature rider: affliction -> Hooked Tendrils (appended; The creeper's hooked tendrils drive barbs in that knot and seat deeper in a crea [verb: wound:idea, bleed:idea])
[reskin] signature idea (trait): "Barbed Thorns. Any creature Grappled or Restrained by the creeper takes Piercing damage at the start of each of its turns as the embedded hooks twist and the vines drink — the creeper regains Hit Points equal to that damage as the soil-and-blood feeds it. The grip is the meal, and the meal keeps it standing." [trait/start_of_turn/damage] [family: heal] — menu: spider-climb, phobia, bloodied-fury, blood-frenzy, pack-tactics, berserk, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura (+ shelf: weapon-lodge)
[reskin] composed candidates: none trait — the heal family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires start_of_turn/does damage; leading: truth-aura (start_of_turn/condition), fear-aura (start_of_turn/condition), blood-frenzy (always/damage)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=condition when=start_of_turn often=at_will
[reskin] word match declined by the call: truth-aura, fear-aura, blood-frenzy, pack-tactics — the key word does not mean the mechanic here
[reskin] closest refused: trait — "fear-aura" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: deals damage each turn to a creature it is grappling or has restrained)
[reskin] seat answered, but: the call said "Barbed Thorns. Any creature Grappled or Restrained by the creeper takes Piercing damage at the start of each of its turn" is carried by "Barbed Thorns", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("deals damage each turn to a creature it is grappling or has restrained") and wrote a trait instead: "Barbed Thorns" -> Traits. While a creature has the Grappled or Restrained condition from the creeper, at the start of that creature's turn, it tak
[reskin] authored row numbers: "Barbed Thorns" — the call declared 1 number(s) promised
[reskin] free signature row: "Barbed Thorns" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Barbed Thorns" ("Barbed Thorns. Any creature Grappled or Restrained by the creeper takes Piercing damage at the start of each of its turns as the embedded hooks twist and the vi [authored: the catalog held no shape for it]")
[reskin] weapons answered: Hooked Tendrils = none
[reskin] speed by concept: added Climb 30 ft. — the concept's movement set decides
[reskin] languages held: None stands — INT 4 on a Plant speaks nothing, whatever the mind read said
[reskin] name-canon stands down: the path answered homebrew on "a constrictor vine that crushes whatever" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Barbed Thorns" [no template]
[reskin] ask vs row ok: "crushes whatever it holds each turn" -> "Hooked Tendrils" — trigger start_of_turn, limit at_will
[reskin] lint: 0 findings
[reskin] element expressed: Barbed Thorns carries "seize and crush whatever it holds" — "While a creature has the Grappled or Restrained condition from the creeper, at t"
[reskin] audit: [Hooked Tendrils: The thorn-knotted wound's recurri…) Hit Points at the start of each of its turns."), Barbed Thorns: The creeper's thorns heal it only w…er regains Hit Points equal to the damage dealt"), Hooked Tendrils: The thorn-knotted wound is a seco…ing effect. *Constitution Saving Throw*: DC 13."), Barbed Thorns: The trait charges the grappled crea…appled or Restrained condition from the creeper")]
[reskin] audit defect: Actions/"Hooked Tendrils" [catalog] medium untrackable — The thorn-knotted wound's recurring damage has a stated end (1 minute, healing spell, or stanch check) but the wound also stacks a second undeclared recurring drain against the same trigger as Barbed Thorns, forcing the GM to track two separate start-of-turn damage clocks with separate end conditions on one grappled target. — Split the wound into its own named action or fold its timing into a single clause so one start-of-turn damage source fires per target. (about: "While wounded, the target loses 5 (1d10) Hit Points at the start of each of its turns.")
[reskin] audit defect: Traits/"Barbed Thorns" [model-written] low other — The creeper's thorns heal it only when it is already holding prey, so the trait reads as a death-spiral reward rather than the crushing constriction the GM asked for, and the healing has no stated cap, meaning it can silently outpace damage in a cornered hug. — Give the healing a per-turn or per-creature cap, or state that it triggers only on the creeper's own turn rather than the grappled creature's turn. (about: "the creeper regains Hit Points equal to the damage dealt")
[reskin] audit defect: Actions/"Hooked Tendrils" [catalog] medium other — The thorn-knotted wound is a second rider appended inside a hook attack that already imposes Grappled/Restrained, so a single attack roll produces a grapple, a restrained state, and a no-action save-or-suffer effect — three adjudications on one die, with no limit on how many wounds a target can carry once the first closes. — Move the wound save to its own attack or trigger so the tendril hit and the wound application resolve separately. (about: "If the target is a creature and doesn't already have a thorn-knotted wound, it is subjected to the following effect. *Constitution Saving Throw*: DC 13.")
[reskin] audit defect: Traits/"Barbed Thorns" [model-written] low open_ended — The trait charges the grappled creature on its own turn but never states whether the creeper must still be alive, in reach, or conscious to keep the thorns biting, leaving an ambiguous window after the creeper drops. — Add the condition that the creeper must be conscious (or in reach) for the thorns to deal damage. (about: "While a creature has the Grappled or Restrained condition from the creeper")
[reskin] clause unresolved: "Barbed Thorns" carries "Barbed Thorns. Any creature Grappled or Restrained by th", which matches no clause on the sheet — no coverage credit by id
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] done: "Gallows Creeper" — donor brute-5-grappler, CR 4
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
```

---

## 08-arm-crown-squeezer

## 08. Arm-Crown Squeezer — CR 7

**Input:** `a giant squid that squeezes grappled sailors every round`
**Donor:** brute-5-grappler -> CR 7
**Signature:** library

### Block
```
Arm-Crown Squeezer

Huge Beast, Unaligned

AC 14
Initiative -1 (9)

HP 133 (14d12 + 42)

Speed 30 ft., Swim 30 ft.

MOD
SAVE
STR
18
+4
+7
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
10
+0
+0

Skills Athletics +7, Perception +5

Senses darkvision 120 ft.; Passive Perception 15

Languages None

CR 7 (XP 2,900; PB +3)

Actions

Multiattack. The squeezer makes two Tentacle Hook attacks. It can replace one attack with a use of Arm-Crown Rhythm.

Tentacle Hook. Melee Attack Roll: +7, reach 10 ft. 26 (5d8 + 4) Bludgeoning damage. If the target is a Large or smaller creature, it has the Grappled condition (escape DC 15). While Grappled, the target has the Restrained condition.

Arm-Crown Rhythm. Constitution Saving Throw: DC 14, one creature within 30 feet. Failure: 28 (8d6) Bludgeoning damage, and the target has the Poisoned condition until the end of its next turn.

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

### Trace
```
[path] refused: print_body "Giant Squid" is not in the corpus
[path] homebrew — "a giant squid that squeezes grappled sailors every round" (call)
[route] brute-grappler type=Beast mechanics=grapple, engulf — casts: the call reads no worked magic here | hold_shape: reach on the GM's own words "squeezes grappled sailors every round" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-grappler: ✓ ("squeezes grappled sailors every round") | brute-grappler: no line key in the words — the model's read of its quote
[concept] resolve: archetype=brute type=Beast typeFrom=the route call themes=aquatic/grasping mind=bestial style=grappler energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: grapple, engulf
[concept] signature elements: squeezing grappled prey every round [behavior] | two long lashing feeding tentacles [body] | the beaked arm-crown of a giant squid [body]
[concept] identity: A giant squid drifts in ambush with its two longest feeding tentacles trailing like pale weeds, then lashes out to hook a sailor and haul him thrashing into its arm-crown. Every round after that it does not strike again — it clamps the prey against its beaked mantle and squeezes, crushing the breath and ribs out of the grappled body while its free arms fend off rescuers. It is a pure opportunist that will not disengage from a catch and fights to the death once blood is in the water, because letting go means losing the meal it has already paid for.
[concept] lore: A giant squid is a hunger of the cold deep that surfaces only where the fishing is easy, and it wants nothing more than to drag warm, struggling meat down to its beak.
[reskin] mind tier held: INT stays 4 against "feeble" — the call read this creature as bestial, and the card's 4 is already that dim
[reskin] mind tier: WIS 10 -> 15 — the call read this creature as capable at CR 7
[reskin] mind tier: CHA 4 -> 10 — the call read this creature as ordinary at CR 7
[reskin] donor: brute-5-grappler -> CR 7
[reskin] seats: action <- "squeezing grappled prey every round" | trait <- "two long lashing feeding tentacles"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] engulf engine: Smother — the body's own verb
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the squeezer" — the call's own answer (kind), built from the name
[reskin] inline form: "the squeezer" — the model's own reading of the name
[reskin] the sheet's declared ask: grapple — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a giant squid" -> has (descriptive), head | "squeezes grappled sailors every round" -> has (mechanical) [asked: condition] [askMechanic: grapple]
[reskin] answered by the chassis: "squeezes grappled sailors every round" asks grapple and "Tentacle Hook" already carries it (declared imposes) — no row is requested for it, and the row now carries the GM's words
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (1 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "The squeezer's arm-crown is a vice of suckers and hooks. When you end " names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "Pale-Lashed Ambush. The squeezer's two feeding tentacles drift like ke" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 32 of 32 answered; not true of this body: shield-bash, active-toll, random-ray, herd, shell-withdraw, rally, coating, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, terrain-walk, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, death-burst, kill-denial, life-drain
[reskin] engulf engine withheld: Bonus Actions/"Smother" leaves — the route call read this creature's hold as reach, not contain; the grapple stands and citations of the row are swept
[reskin] menu pruned: action — push-prone, exploiter (the sheet cannot render them)
[reskin] condition rider rides the attack: action — the payoff family composes a rider, so the idea is re-seated trait/start_of_turn -> rider/on_hit; a condition imposed on a hit belongs on the attack row, with print's escape DC
[reskin] signature idea (action): "The squeezer's arm-crown is a vice of suckers and hooks. When you end your turn Grappled by it, the suckers clamp in rhythm — you must make a Constitution saving throw or take Bludgeoning damage and have the Poisoned condition until the start of your next turn as the arms pump bilious cold into the wound." [rider/on_hit/condition] [family: payoff] — menu: stunning-strike, charge-push, hook-rider, pounce (+ shelf: leap, condition-payoff, hook-drag, ground-burst, spew, escalating-dread, terror-pulse, thrown-burst-seed, drain, wind-up, lure, pacify, sensory-strike, reveal, second-wind, aggro-curse, self-invisibility, focus, answering-strike)
[reskin] composed candidates on the menu: action — composed:payoff:condition (the payoff family's options, built before the call looks)
[reskin] declared mechanic leads the menu: action — grapple: hook-rider, hook-drag
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does condition; leading: hook-rider (on_hit/movement), hook-drag (save/movement), stunning-strike (on_hit/condition)
[reskin] keys would have bound: action — hook-drag (grapple)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=condition
[reskin] word match declined by the call: stunning-strike, composed:payoff:condition, pounce — the key word does not mean the mechanic here
[reskin] closest refused: action — "stunning-strike" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: recurring turn-end save while grappling that deals damage and applies )
[reskin] seat answered, but: the call said "When you end your turn Grappled by it, the suckers clamp in rhythm — you must make a Constitution saving throw or take B" is carried by "Arm-Crown Rhythm", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: action — the call refused every template for no_fit ("recurring turn-end save while grappling that deals damage and applies ") and wrote an action instead: "Arm-Crown Rhythm" -> Actions. *Constitution Saving Throw*: DC 14, one creature within 30 feet. *Failure:* 28 (8d6) Bludgeoning damage, and the target 
[reskin] authored row numbers: "Arm-Crown Rhythm" — the call declared (unanswered) number(s) promised
[reskin] value check: "Arm-Crown Rhythm" EV 18.8 vs floor 13 (one attack of 2) — worth the trade
[reskin] signature authored: no template — the seat wrote it -> Actions/"Arm-Crown Rhythm" ("The squeezer's arm-crown is a vice of suckers and hooks. When you end your turn Grappled by it, the suckers clamp in rhythm — you must make a Constitution savin [authored: the catalog held no shape for it]")
[reskin] signature idea (trait): "Pale-Lashed Ambush. The squeezer's two feeding tentacles drift like kelp, near-invisible in dim light and water. It can attempt to hide even when only lightly obscured, and the first Tentacle Hook it makes after hiding has Advantage on the attack roll." [trait/always/condition] [family: mark] — menu: adhesive, spider-climb, phobia, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura (+ shelf: weapon-lodge)
[reskin] verb gate stands down: trait — no template shares a verb, but 3 template(s) whose declared stamps match the idea (always/condition): adhesive, phobia, berserk; the declared data is the warrant and the call is worth making
[reskin] composed candidates: none trait — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: trait — grapple: adhesive
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does condition; leading: adhesive (always/condition), phobia (always/condition), berserk (always/condition)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=condition
[reskin] word match declined by the call: adhesive, phobia, berserk, spider-climb, blood-frenzy, pack-tactics, death-restoration, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura — the key word does not mean the mechanic here
[reskin] closest refused: trait — "adhesive" was named nearest, but the call declined it for already_answered ("already_answered") — the sheet already answers this; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: automatically damages a creature it has grappled at the start of each )
[reskin] decline reason: trait — the call answered none and names it "already_answered"
[reskin] signature miss: trait — "Pale-Lashed Ambush. The squeezer's two feeding tentacles drift like kelp, near-invisible in dim light and water. It can attempt to hide even when only lightly obscured, and the first Tentacle Hook it makes after hiding has Advantage on the attack roll." [trait/always/condition] — the model found no template that holds it (offered: adhesive, phobia, berserk, spider-climb, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura)
[reskin] weapons answered: Tentacle Hook = none
[reskin] languages held: None stands — INT 4 on a Beast speaks nothing, whatever the mind read said
[reskin] name-canon stands down: the path answered homebrew on "a giant squid that squeezes grappled sai" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] reach follows the body: Actions/"Tentacle Hook" reach 5 → 10 ft. on a Huge body (print's modal reach at that size)
[reskin] multiattack replacement clause: It can replace one attack with a use of Arm-Crown Rhythm.
[reskin] free-row budget by card size: CR 7 sits in band 6-9, where print runs 3-5 rows (p20-p90, Multiattack excluded); this card already carries 1 fixed row(s), so the free-row budget is 2 rather than 1 — the card is thin and can afford more
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 2) — "Arm-Crown Rhythm" [no template]
[reskin] lint: 0 findings
[reskin] element claim revoked: "Arm-Crown Rhythm" claims "squeezing grappled prey every round" but the audit judged that nothing in the row carries it; the name advertises nothing, so the row stands as decoration
[reskin] sameness: 1 of 1 free row(s) express nothing their rules carry — counted as decoration ("Arm-Crown Rhythm")
[reskin] audit: [Arm-Crown Rhythm: The GM asked for a squid that sq…at target. (about: "one creature within 30 feet"), Arm-Crown Rhythm: The save's stat (Constitution) c…ving Throw: DC 14, one creature within 30 feet.")]
[reskin] audit defect: Actions/"Arm-Crown Rhythm" [model-written] high undelivered — The GM asked for a squid that squeezes grappled prey every round, but this row targets any creature within 30 feet and applies no squeeze or grapple-linked damage, so the signature action does not deliver the requested fantasy at all. — Rewrite the row so its trigger and target are the creature's Grappled or Restrained prey, applying the squeeze damage to that target. (about: "one creature within 30 feet")
[reskin] audit defect: Actions/"Arm-Crown Rhythm" [model-written] medium other — The save's stat (Constitution) contradicts the fiction of a squid's arm-crown pulverizing or poisoning a victim, making the row feel like an unrelated gaze/aura bolt rather than a physical squeeze. — Use a physical save (Strength) for a crushing squeeze, or make the condition follow the squeeze rather than a range-30 effect. (about: "Constitution Saving Throw: DC 14, one creature within 30 feet.")
[reskin] clause unresolved: "Arm-Crown Rhythm" carries "When you end your turn Grappled by it, the suckers clamp", which matches no clause on the sheet — no coverage credit by id
[reskin] [gap] automatically damages a creature it has grappled at the start of each of its turns — "Pale-Lashed Ambush. The squeezer's two feeding tentacles drift like kelp, near-invisible in dim light and water. It can attempt to hide even when only lightly obscured, and the first Tentacle Hook it makes after hiding has Advantage on the attack roll." — Arm-Crown Squeezer [seat: trait [trait/always/condition]] (closest offered: adhesive) [effect: damage] [menu: adhesive phobia berserk spider-climb bloodied-fury blood-frenzy pack-tactics death-restoration shielded-mind relentless-pursuit bound undead-fortitude truth-aura fear-aura] [same-cell unoffered: faultless-tracker marking-light kill-denial] [same-seat rejected: false-appearance:body-verdict terrain-walk:body-verdict aberrant-ground:body-verdict faultless-tracker:body-verdict web-walker:body-verdict uncanny-sense:body-verdict earth-glide:movement tunneler:movement evasion:role marking-light:body-verdict sealed-body:body-verdict relic-object:body-verdict guarded-stance:role mimicry:body-verdict assassinate:role blurred-form:role death-burst:body-verdict kill-denial:body-verdict] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 0 expressed, 1 decoration, 1 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path homebrew
[reskin] done: "Arm-Crown Squeezer" — donor brute-5-grappler, CR 7
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
```

---

## 09-embercoil-chain

## 09. Embercoil Chain — CR 5

**Input:** `an animated chain that grapples and burns what it holds each turn`
**Donor:** brute-5-grappler -> CR 5
**Signature:** library

### Block
```
Embercoil Chain

Medium Construct, Unaligned

AC 14
Initiative -1 (9)

HP 97 (13d8 + 39)

Speed 30 ft., Climb 30 ft.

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

Immunities Fire, Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned

Senses darkvision 60 ft.; Passive Perception 13

Languages Understands the languages of its creator but can't speak

CR 5 (XP 1,800; PB +3)

Traits

Searing Links. A creature that touches the embercoil chain or hits it with a melee attack while within 5 feet of it takes 5 (1d10) Fire damage.

Actions

Multiattack. The embercoil chain makes two Burning Coil attacks.

Burning Coil. Melee Attack Roll: +6, reach 5 ft. 12 (2d8 + 3) Bludgeoning damage plus 7 (2d6) Fire damage. If the target is a Large or smaller creature, it has the Grappled condition (escape DC 14). While Grappled, the target has the Restrained condition. Until the grapple ends, the target takes 9 (2d8) Fire damage at the start of each of its turns.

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

### Trace
```
[path] homebrew — "an animated chain that grapples and burns what it holds each turn" (call)
[route] brute-grappler type=Construct mechanics=grapple, engulf — casts: the call reads no worked magic here | hold_shape: reach on the GM's own words "an animated chain that grapples and burn" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-grappler: ✓ ("grapples and burns what it holds each tu") | brute-grappler: key "holds" (class verb)
[concept] hints: grappler→style ✓ ("an animated chain that grapples")
[concept] resolve: archetype=brute type=Construct typeFrom=the route call themes=forged/grasping mind=mindless style=grappler energy=Fire mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: grapple, engulf
[concept] signature elements: self-heating links that burn what they hold [body] | coils and cinches tighter each turn [behavior] | dragging prey toward its anchor [behavior]
[concept] identity: An animated iron chain, its links hammered and heated until they glow, lashes out from cover to coil around a limb; on each of its turns the links cinch tighter and sear the flesh they hold, so the victim must break free or cook in place. It never lets go on its own and fights to the death, dragging a seized foe toward whatever wall or anchor its far end is fixed to. Mindless, it has no tactics beyond the single coiled grip, but it does not tire, does not fear, and never releases the burning hold until the cold iron is broken.
[concept] lore: Forged as a bridge or furnace chain and left to hang, the thing woke when its last master spilled embers down its links; now it wants only to hold something long enough to share its heat.
[reskin] mind tier held: INT stays 4 against "feeble" — the call read this creature as mindless, and the card's 4 is already that dim
[reskin] mind tier held: WIS stays 10 against "ordinary" — the card's 10 is already ordinary
[reskin] mind tier held: CHA stays 4 against "feeble" — the card's 4 is already feeble
[reskin] donor: brute-5-grappler -> CR 5
[reskin] seats: action <- "coils and cinches tighter each turn" | trait <- "self-heating links that burn what they hold"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] engulf engine: Cage — the body's own verb
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the embercoil chain" — the call's own answer (kind), built from the name
[reskin] inline form: "the embercoil chain" — the model's own reading of the name
[reskin] save dc derived: DC 13 -> 14 (8 + PB 3 + the sheet's best 3) — no stat on the sheet reached it
[reskin] the sheet's declared ask: grapple — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "an animated chain" -> has (descriptive), head | "grapples and burns what it holds each turn" -> has (mechanical) [asked: attack]
[reskin] open asks handed to the idea call: "grapples and burns what it holds each turn" (1 descriptive head(s) withheld — the call is shown asks, not the creature)
[reskin] idea anchored: action — "The embercoil chain only ever tightens: each of its turns, every creat" answers the GM's "grapples and burns what it holds each turn"
[reskin] idea unanchored: trait — "The links are hammered iron run hot through and through; anything that" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 32 of 32 answered; not true of this body: shield-bash, active-toll, random-ray, spew, herd, drain, shell-withdraw, rally, coating, absorption, bloodied-burst, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, noxious-aura, uncanny-sense, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, death-burst, life-drain
[reskin] engulf engine withheld: Bonus Actions/"Cage" leaves — the route call read this creature's hold as reach, not contain; the grapple stands and citations of the row are swept
[reskin] pick: "grapples and burns what it holds each turn" — crushing-hold (exact); kept
[reskin] pick tried in a seat: action — "grapples and burns what it holds each turn" -> crushing-hold
[reskin] signature idea (action): "grapples and burns what it holds each turn" [rider/on_hit/damage] — menu: crushing-hold
[reskin] declared mechanic leads the menu: action — grapple: crushing-hold
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does damage; leading: crushing-hold (on_hit/damage)
[reskin] classification handed to the fit call: shape=attack
[reskin] pick kept on the GM's own words: action — "crushing-hold" has no key-table verb, but the call quotes "grapples and burns what it holds each turn" from the description
[reskin] pick accepted by the template step: action — "grapples and burns what it holds each turn" -> crushing-hold as "Searing Coils" (Rider)
[reskin] picked from the catalog: action — "grapples and burns what it holds each turn" -> crushing-hold as "Searing Coils" (Rider)
[reskin] rider hold gate fell back to the text: "crushing-hold" declares no condition record and a frame — the writer owes these fields
[reskin] signature rider: crushing-hold -> Burning Coil (appended; the target is grappled and takes Fire damage each turn at the start of its turns [shape fit, no verb match])
[reskin] signature idea (trait): "The links are hammered iron run hot through and through; anything that strikes the chain in melee is seared by the blow and takes Fire damage, for the chain's own body is the fire it shares." [trait/on_being_hit/damage] [family: body-reaction] — menu: heated-body, resonant-body, weapon-lodge (+ shelf: false-appearance, phobia, energy-aura, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, marking-light, undead-fortitude, truth-aura, fear-aura, kill-denial)
[reskin] composed candidates on the menu: trait — composed:body-reaction:damage:t0, composed:body-reaction:damage:t1, composed:body-reaction:damage:t2 (the body-reaction family's options, built before the call looks)
[reskin] menu ordered by the idea's stamps: trait — idea fires on_being_hit/does damage; leading: heated-body (on_being_hit/damage), resonant-body (on_being_hit/damage), composed:body-reaction:damage:t0 (on_being_hit/damage)
[reskin] keys would have bound: trait — heated-body (burn)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=attack
[reskin] word match declined by the call: heated-body, resonant-body, weapon-lodge, composed:body-reaction:damage:t2 — the key word does not mean the mechanic here
[reskin] row composed from the family's own options: trait — composed:body-reaction:damage:t1: the call picked it off the menu (what no printed template did: unstated)
[reskin] free signature row: trait — "composed:body-reaction:damage:t1" quotes nothing the GM typed and matches no key-table verb, but the call names the element it expresses: "self-heating links that burn what they hold" — a receipt the trait seat can produce. Earns no clause credit; the homebrew path allows 1 and this is number 1
[reskin] free signature row: "Searing Links" — the trait seat cannot quote the GM, but the call names the element it expresses: "self-heating links that burn what they hold". Earns no clause credit; the homebrew path allows 1 and this is number 2
[reskin] signature template (trait): composed:body-reaction:damage:t1 -> Traits/"Searing Links" ("The idea says the links are run hot through and through and anything that strike [shape fit, no verb match]")
[reskin] weapons answered: Burning Coil = none
[reskin] speed by concept: added Climb 30 ft. — the concept's movement set decides
[reskin] languages by body: a trap-line Construct with no voice in the concept
[reskin] element immunity: Fire — the call read this creature's energy as Fire and print gives a body of its element immunity to it (Winter Wolf, Hell Hound, Remorhaz: 8 of 8 immune, 0 resistant); its melee rows stay physical
[reskin] element immunity: Fire (merged into the header write)
[reskin] immunities stamped for type: Construct -> Fire, Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned
[reskin] name-canon stands down: the path answered homebrew on "an animated chain that grapples and burn" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Searing Links" [no template]
[reskin] lint: 0 findings
[reskin] element expressed: Searing Links carries "self-heating links that burn what they hold" — "A creature that touches the embercoil chain or hits it with a melee attack while"
[reskin] audit: nothing flagged
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] done: "Embercoil Chain" — donor brute-5-grappler, CR 5
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
```

---

## 10-gravefed-ghoul

## 10. Gravefed Ghoul — CR 3

**Input:** `a ghoul that heals when it kills`
**Donor:** brute-5-regenerator -> CR 3
**Signature:** library

### Block
```
Gravefed Ghoul

Medium Undead, Unaligned

AC 13
Initiative +1 (11)

HP 67 (9d8 + 27)

Speed 30 ft.

MOD
SAVE
STR
16
+3
+5
INT
6
-2
-2
MOD
SAVE
DEX
12
+1
+1
WIS
15
+2
+2
MOD
SAVE
CON
16
+3
+5
CHA
6
-2
-2

Skills Athletics +5, Perception +4

Immunities Poison; Exhaustion, Poisoned

Senses darkvision 60 ft.; Passive Perception 14

Languages None

CR 3 (XP 700; PB +2)

Traits

Grave Feeding. When the ghoul reduces a creature to 0 Hit Points, the ghoul regains 13 (3d8) Hit Points.

Regeneration. The ghoul regains 10 Hit Points at the start of each of its turns. If the ghoul takes Radiant damage, this trait doesn't function on the ghoul's next turn. The ghoul dies only if it starts its turn with 0 Hit Points and doesn't regenerate.

Actions

Multiattack. The ghoul makes two Claw attacks.

Claw. Melee Attack Roll: +5, reach 10 ft. 7 (1d8 + 3) Slashing damage plus 5 (1d10) Necrotic damage.

Bonus Actions

Ghoul's Feast (2/Day). The ghoul regains 13 (3d8) Hit Points.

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

### Trace
```
[path] homebrew — "a ghoul that heals when it kills" (call)
[route] brute-regenerator type=Undead mechanics=regeneration — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-regenerator: ✓ ("heals when it kills") | brute-regenerator: no line key in the words — the model's read of its quote
[concept] resolve: archetype=brute type=Undead typeFrom=the route call themes=grave/devouring mind=bestial style=regenerator energy=Necrotic mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: regeneration
[concept] signature elements: healing from kills [behavior] | grave-fed reknitting flesh [body] | paralyzing claws and bite [behavior]
[concept] identity: A grave-hungry ghoul that fights like a starving thing — it lunges for the weakest target first, tearing with claws and teeth to drag a kill down and let the stolen flesh knit its own wounds shut. Every round it lunges back into the melee, trading blows it can afford to take because each corpse it makes restores it, and it never retreats — it only grows bolder as its body reknits. Under pressure it fixates on the most wounded creature in reach, harrying the dying to the exclusion of all else.
[concept] lore: A ghoul that gorged on the freshly dead too near a battlefield's mass grave, it now carries a sliver of that grave's hunger — it must kill to heal, and so it hunts the wounded and the straggling, hoarding its own unlife on other creatures' flesh.
[reskin] mind tier held: INT stays 6 against "feeble" — the call read this creature as bestial, and the card's 6 is already that dim
[reskin] mind tier held: CHA stays 6 against "feeble" — the card's 6 is already feeble
[reskin] mind tier: WIS 8 -> 15 — the call read this creature as capable at CR 3
[reskin] regeneration off-switch: Radiant (the type names it: Undead regeneration dies to Radiant — the Vampire's key)
[reskin] donor: brute-5-regenerator -> CR 3
[reskin] seats: package <- "paralyzing claws and bite"
[reskin] [path] decides: homebrew (the matcher would have said twist Ghoul)
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the ghoul" — the call's own answer (kind), built from the name; the rules would have said "Ghoul"
[reskin] inline on stamped rows: "Ghoul" -> "the ghoul" on 0 rows — they were written before the name's form was settled
[reskin] inline form: "the ghoul" — the model's own reading of the name
[reskin] the sheet's declared ask: mend — the route call's one answer for the whole concept
[reskin] alignment by mind: "Chaotic Neutral" -> Unaligned — a Undead the call reads as bestial at INT 6 holds no ethics (owner's ruling, 2026-11-15)
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a ghoul" -> has (descriptive), head | "heals when it kills" -> has (mechanical) [asked: on_death/heal] [askMechanic: mend]
[reskin] open asks handed to the idea call: "heals when it kills" [mend] (1 descriptive head(s) withheld — the call is shown asks, not the creature)
[reskin] idea anchored: action — "When a creature within the ghoul's reach is Bloodied, the ghoul lunges" answers the GM's "heals when it kills"
[reskin] idea unanchored: trait — "The gravefed ghoul can scent spilled blood and dying flesh unerringly," names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 33 of 33 answered; not true of this body: shield-bash, active-toll, random-ray, spew, herd, shell-withdraw, rally, coating, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, terrain-walk, aberrant-ground, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, death-burst
[reskin] pick: "heals when it kills" — kill-mend (exact); kept
[reskin] pick tried in a seat: trait — "heals when it kills" -> kill-mend
[reskin] menu: taste stands down — action answers the GM's "heals when it kills", so role and style do not filter the menu (legality still does); 8 template(s) offered
[reskin] condition rider rides the attack: action — the payoff family composes a rider, so the idea is re-seated action/save -> rider/on_hit; a condition imposed on a hit belongs on the attack row, with print's escape DC
[reskin] signature idea (action): "When a creature within the ghoul's reach is Bloodied, the ghoul lunges at it with a sudden burst of grave-hunger: the target must make a Constitution saving throw or be Paralyzed until the end of its next turn as the ghoul's claws find its spine and its teeth sink into its throat." [rider/on_hit/condition] [family: payoff] — menu: affliction, contagion, charge-push, hook-rider, pounce, life-drain, isolation, charge (+ shelf: ground-burst, escalating-dread, terror-pulse, push-prone, thrown-burst-seed, drain, wind-up, execute, lure, pacify, slow-bolt, sensory-strike, disarm, delayed-brand, curse-debt, reveal, second-wind, aggro-curse, self-invisibility, focus, rampage, patient-defense, lay-on-hands, feint-slip, answering-strike, riposte)
[reskin] composed candidates on the menu: action — composed:payoff:condition (the payoff family's options, built before the call looks)
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does condition; leading: affliction (on_hit/condition), contagion (on_hit/condition), pounce (on_hit/condition)
[reskin] keys would have bound: action — lay-on-hands (heal, heals, healing)
[reskin] classification handed to the fit call: mechanic=regeneration shape=heal when=on_death
[reskin] word match declined by the call: affliction, contagion, pounce, life-drain, composed:payoff:condition, charge-push, hook-rider, isolation, charge, execute, thrown-burst-seed, rampage, ground-burst — the key word does not mean the mechanic here
[reskin] closest refused: action — "drain" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: regains Hit Points when it kills a creature)
[reskin] seat authored nothing: action — the call was asked to write an action for "When a creature within the ghoul's reach is Bloodied, the ghoul lunges" and wrote no row of that kind
[reskin] seat asked again: action — the first answer was refused (you wrote no row of the kind asked for (an action)); asking once more with the reason
[reskin] seat authored nothing: action — the call was asked to write an action for "When a creature within the ghoul's reach is Bloodied, the ghoul lunges" and wrote no row of that kind (it belongs in the description)
[reskin] seat refused twice: action — first: you wrote no row of the kind asked for (an action); second: it belongs in the description; the seat stays empty
[reskin] closest refused — subject flipped: action — the call named "drain" nearest and judged its subject FLIPPED against the clause (regains Hit Points when it kills a creature); a row that turns the clause around is worse than no row, so the seat stays empty (the critic's §3, homebrew40 2026-11-05)
[reskin] the declared ask's own template lands: action — the sheet's declared ask is "mend", the seat that carries it ended with no row, and "second-wind" answers that mechanic and was not declined as a word mismatch (owner's R4)
[reskin] pick kept on the GM's own words: action — "second-wind" has no key-table verb, but the call quotes "a ghoul that heals when it kills" from the description
[reskin] value check: "Grave Hunger (2/Day)" EV 7.2 vs floor 0 (a bonus action (free)) — worth the trade
[reskin] signature template: second-wind -> Bonus Actions/"Grave Hunger (2/Day)" ("The idea is an on-hit paralyzing lunge against a Bloodied target; the user's cla [shape fit, no verb match]")
[reskin] signature idea (trait): "heals when it kills" [trait/always/resource] — menu: kill-mend
[reskin] declared mechanic leads the menu: trait — mend: kill-mend
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does resource; leading: kill-mend (always/resource)
[reskin] classification handed to the fit call: mechanic=mend shape=heal when=on_death
[reskin] pick kept on the GM's own words: trait — "kill-mend" has no key-table verb, but the call quotes "a ghoul that heals when it kills" from the description
[reskin] pick accepted by the template step: trait — "heals when it kills" -> kill-mend as "Grave Feeding" (Traits)
[reskin] picked from the catalog: trait — "heals when it kills" -> kill-mend as "Grave Feeding" (Traits)
[reskin] signature template (trait): kill-mend -> Traits/"Grave Feeding" ("heals when it kills — reducing a creature to 0 HP restores Hit Points to the gho [shape fit, no verb match]")
[reskin] weapons answered: Claw = none
[reskin] immunities stamped for type: Undead -> Poison; Exhaustion, Poisoned
[reskin] name-canon stands down: the path answered homebrew on "a ghoul that heals when it kills" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] ask vs row MISMATCH: "heals when it kills" -> "Grave Feeding" — trigger: asked on_death, row reads at_will
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
audit finding below confidence gate: Grave Hunger This is a pure duplicate of Grave Feeding's heal with no new condition, so the bonus action buys nothing the trigger version doesn't already give and reads as filler.
audit finding below confidence gate: Regeneration The wording suppresses regeneration only on the immediately following turn, so a ghoul struck again on a later turn resumes healing with no lasting counterplay state to track.
[reskin] audit: [Grave Hunger (2/Day): The name promises an active …ibe self-repair. (about: "Grave Hunger (2/Day).")]
[reskin] audit rename: "Grave Hunger (2/Day)" -> "Ghoul's Feast (2/Day)"
[reskin] seed share: 0 of 2 signature row(s) came from a seed — the sameness metric
[reskin] [gap] regains Hit Points when it kills a creature — "When a creature within the ghoul's reach is Bloodied, the ghoul lunges at it with a sudden burst of grave-hunger: the target must make a Constitution saving throw or be Paralyzed until the end of its next turn as the ghoul's claws find its spine and its teeth sink into its throat." — Gravefed Ghoul [seat: action [rider/on_hit/condition]] (closest offered: drain) [effect: resource] [menu: affliction contagion pounce life-drain composed:payoff:condition charge-push hook-rider isolation charge execute thrown-burst-seed rampage ground-burst drain] [same-cell unoffered: stunning-strike snatch bolt-restrain bolt-mark] [same-seat rejected: stunning-strike:cr-range snatch:movement bolt-restrain:role bolt-drag:role bolt-mark:role] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 1 seat(s) -> 2 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path homebrew
[reskin] done: "Gravefed Ghoul" — donor brute-5-regenerator, CR 3
[reskin] ledger: 1 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 1 mismatch, 0 open
```

---

## 11-sanguine-pact-blade

## 11. Sanguine Pact Blade — CR 8

**Input:** `a blood knight who regains health each time he drops a foe`
**Donor:** brute-5 -> CR 8
**Signature:** dropped

### Block
```
Sanguine Pact Blade

Medium Humanoid, Neutral

AC 15
Initiative +2 (12)

HP 150 (20d8 + 60)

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

Languages Common

CR 8 (XP 3,900; PB +3)

Traits

Sanguine Pact. When the pact blade reduces a creature to 0 Hit Points, the pact blade regains 27 (6d8) Hit Points.

Actions

Multiattack. The pact blade makes two Longsword attacks. It can replace one attack with a use of Shield Bash.

Longsword. Melee Attack Roll: +8, reach 5 ft. 26 (6d6 + 5) Slashing damage.

Shield Bash. Strength Saving Throw: DC 16, one creature within 5 feet that the pact blade can see. Failure: 27 (6d8) Bludgeoning damage. If the target is a Medium or smaller creature, it has the Prone condition. Success: Half damage only.

Reactions

Parry. Trigger: The pact blade is hit by a melee attack roll while holding a weapon. Response: The pact blade adds 3 to its AC against that attack, possibly causing it to miss.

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

### Trace
```
[path] class_npc — class fighter — "knight" (call)
[route] brute-regenerator type=Humanoid mechanics=regeneration — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-regenerator: ✓ ("regains health each time he drops a foe") | defender: the call read "knight" as not meaning that mechanic here — no override | brute-regenerator stands: every key that would override it was read as a figure of speech | brute-regenerator: no line key in the words — the model's read of its quote
[concept] resolve: archetype=brute type=Humanoid typeFrom=the route call themes=armed/grave mind=sapient style=regenerator energy=Necrotic mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: regeneration
[concept] signature elements: healing from every foe he drops [behavior] | a blade that drinks the slain [object] | battlefield swagger and taunting [behavior]
[concept] identity: The blood knight wades into the thickest press of foes, drinking life from every kill as his wounds seal shut and his enemies' fear feeds his swagger. Each round he cuts down the weakest thing in reach to steal its vitality for himself, then turns his mended iron on the next victim. Under pressure he does not retreat — he gets louder, taunting and grinning as the fallen pile up and the blood-price of killing him rises.
[concept] lore: Once a champion who made a pact with a blade that drinks the slain, the blood knight now wanders the roads of war, harvesting soldiers so the sword's thirst — and his own wounds — stay quenched.
[reskin] energy withheld: Necrotic on a Humanoid with no Necrotic in the concept's own words (fixed phrases read first)
[reskin] [path] class body: the fighter stands on the Gladiator — the class's own print block, nearest CR 8
[reskin] print canon route: the Gladiator's body outranks the regenerator seat — no verb in the words names it; the plain brute line
[reskin] print canon route: the regenerator seat's organ leaves too — the Gladiator has no Regeneration of its own
[reskin] print canon array: STR 20, DEX 15, CON 16, INT 10, WIS 12, CHA 15 — the Gladiator's, STR fitted to +8
[reskin] donor: brute-5 -> CR 8
[reskin] seats: action <- "healing from every foe he drops" | trait <- "a blade that drinks the slain"
[reskin] [path] decides: class_npc on the Gladiator · class fighter (the matcher would have said homebrew)
[reskin] print canon: "a blood knight who regains health each time he drops a foe" heads on the Gladiator — print's rows ride along; the seat stays
[reskin] class kit: riposte — the sheet cannot carry it here (role, CR band, movement or a denial)
[reskin] class kit: fighter — "knight": nothing to add — the sheet already answers it
[reskin] inline declared: "the pact blade" — the call's own answer (kind), built from the name
[reskin] inline form: "the pact blade" — the model's own reading of the name
[reskin] save dc derived: DC 15 -> 16 (8 + PB 3 + the sheet's best 5) — no stat on the sheet reached it
[reskin] the sheet's declared ask: mend — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a blood knight" -> has (descriptive), head | "regains health each time he drops a foe" -> has (mechanical) [asked: on_death/at_will/heal] [askMechanic: mend]
[reskin] open asks handed to the idea call: "regains health each time he drops a foe" [mend] (1 descriptive head(s) withheld — the call is shown asks, not the creature)
[reskin] idea anchored: action — "When the pact blade reduces a creature to 0 Hit Points with its Greats" answers the GM's "regains health each time he drops a foe"
[reskin] idea unanchored: trait — "The pact blade's iron keens with a low, thirsty hum whenever blood is " names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 30 of 30 answered; not true of this body: shield-bash, active-toll, random-ray, spew, herd, shell-withdraw, rally, coating, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, uncanny-sense, marking-light, sealed-body, warded-mending, mimicry, gaze-aura, death-burst, hook-rider
[reskin] pick: "regains health each time he drops a foe" — kill-mend (exact); kept
[reskin] pick tried in a seat: trait — "regains health each time he drops a foe" -> kill-mend
[reskin] menu: taste stands down — action answers the GM's "regains health each time he drops a foe", so role and style do not filter the menu (legality still does); 11 template(s) offered
[reskin] signature idea (action): "When the pact blade reduces a creature to 0 Hit Points with its Greatsword or Javelin, the blade drinks the dying life and the pact blade regains Hit Points equal to its Constitution modifier plus its Proficiency Bonus, and any Frightened condition it is suffering ends as its wounds seal and its swagger returns." [rider/on_hit/resource] [family: heal] — menu: affliction, contagion, stunning-strike, charge-push, pounce, life-drain, charge, isolation, bolt-restrain, bolt-drag, bolt-mark (+ shelf: thrown-burst, throw-retrieve, ground-burst, escalating-dread, terror-pulse, push-prone, thrown-burst-seed, drain, wind-up, execute, lure, pacify, slow-bolt, sensory-strike, disarm, delayed-brand, curse-debt, reveal, rampage, second-wind, aggro-curse, self-invisibility, focus, patient-defense, lay-on-hands, feint-slip, answering-strike, snap-shot, riposte)
[reskin] composed candidates: none action — the heal family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — mend: lay-on-hands
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does resource; leading: lay-on-hands (always/resource), affliction (on_hit/condition), contagion (on_hit/condition)
[reskin] keys would have bound: action — rampage (bloodied, blood)
[reskin] classification handed to the fit call: shape=heal when=on_death often=at_will
[reskin] word match declined by the call: lay-on-hands, drain — the key word does not mean the mechanic here
[reskin] closest refused: action — "drain" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: regains Hit Points for itself when it drops a foe to 0, as a triggered)
[reskin] seat authored nothing: action — the call was asked to write an action for "When the pact blade reduces a creature to 0 Hit Points with its Greats" and wrote no row of that kind
[reskin] seat asked again: action — the first answer was refused (you wrote no row of the kind asked for (an action)); asking once more with the reason
[reskin] seat authored nothing: action — the call was asked to write an action for "When the pact blade reduces a creature to 0 Hit Points with its Greats" and wrote no row of that kind
[reskin] seat refused twice: action — first: you wrote no row of the kind asked for (an action); second: you wrote no row of the kind asked for (an action); the seat stays empty
[reskin] closest refused — subject flipped: action — the call named "drain" nearest and judged its subject FLIPPED against the clause (regains Hit Points for itself when it drops a foe to 0, as a triggered); a row that turns the clause around is worse than no row, so the seat stays empty (the critic's §3, homebrew40 2026-11-05)
[reskin] the declared ask's own template lands: action — the sheet's declared ask is "mend", the seat that carries it ended with no row, and "second-wind" answers that mechanic and was not declined as a word mismatch (owner's R4)
[reskin] signature miss: action — "second-wind" quotes nothing the GM typed, matches no key-table verb, and the call named none of this creature's own elements for it: decoration, not a signature
[reskin] signature seat empty — no template held the idea and the seat wrote no row; nothing stands in (owner, 2026-11-23)
[reskin] signature idea (trait): "regains health each time he drops a foe" [trait/always/resource] — menu: kill-mend
[reskin] declared mechanic leads the menu: trait — mend: kill-mend
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does resource; leading: kill-mend (always/resource)
[reskin] classification handed to the fit call: mechanic=mend shape=heal when=on_death often=at_will
[reskin] pick kept on the GM's own words: trait — "kill-mend" has no key-table verb, but the call quotes "regains health each time he drops a foe" from the description
[reskin] pick accepted by the template step: trait — "regains health each time he drops a foe" -> kill-mend as "Sanguine Pact" (Traits)
[reskin] picked from the catalog: trait — "regains health each time he drops a foe" -> kill-mend as "Sanguine Pact" (Traits)
[reskin] signature template (trait): kill-mend -> Traits/"Sanguine Pact" ("regains Hit Points when it reduces a creature to 0 Hit Points, healing each time [shape fit, no verb match]")
[reskin] weapons answered: Greatsword = greatsword; Javelin = javelin
[reskin] weapon dice follow the weapon: "Greatsword" is a greatsword (d6) — "27 (5d8 + 5)" becomes "26 (6d6 + 5)", print's rule of keeping the die and scaling the count
[reskin] weapon reach follows the weapon: "Greatsword" is a greatsword — reach 10 ft becomes 5 ft (the table's own)
[reskin] weapon dice follow the weapon: "Javelin" is a javelin (d6) — "23 (4d8 + 5)" becomes "22 (5d6 + 5)", print's rule of keeping the die and scaling the count
[reskin] weapon table: "Javelin" — thrown, range 30/120
[reskin] speed by body: a Humanoid walks 30 ft. (print's people; a hermit ran 50 — critic's audit 2026-10-02)
[reskin] speed by concept:  — the concept's movement set decides
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] print canon type: the call answered type_source=user for humanoid, but the GM's words do not name it — the Gladiator's own type stands
[reskin] print canon attack: "Spear" keeps print's hybrid frame — reach 5 ft. or range 20/60 ft. (the Gladiator's weapon is thrown)
[reskin] print canon attack: "Greatsword" -> "Spear" — the Gladiator's own row
[reskin] ranged row off: "Javelin" leaves — the Gladiator carries no ranged row and the words name none
[reskin] multiattack re-read — "Javelin" left; "Multiattack" now reads "The pact blade makes two Spear attacks."
[reskin] print canon row priced: Shield Bash — dice 9 → 27
[reskin] print canon row: Actions/Shield Bash — the Gladiator's own
[reskin] print canon row: Reactions/Parry — the Gladiator's own
[reskin] class weapon: Actions/"Spear" -> "Longsword" — a fighter fights with a longsword, not the Gladiator's
[reskin] multiattack replacement clause: It can replace one attack with a use of Shield Bash.
[reskin] ask vs row MISMATCH: "regains health each time he drops a foe" -> "Sanguine Pact" — trigger: asked on_death, row reads at_will
[reskin] sheet lint: inline-weapon-collision: header/inline: "the pact blade" is the weapon "longsword" — its own rows will read as the weapon's
[reskin] lint: inline-weapon-collision: header/inline: "the pact blade" is the weapon "longsword" — its own rows will read as the weapon's
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
audit finding below confidence gate: Sanguine Pact The trait delivers only the regaining-health half of the GM's ask and nothing establishes the 'blood' or pact-flavored drain beyond HP recovery, so the signature promise is thin rather than contradicted.
[reskin] audit: nothing flagged
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] [gap] regains Hit Points for itself when it drops a foe to 0, as a triggered self-heal — "When the pact blade reduces a creature to 0 Hit Points with its Greatsword or Javelin, the blade drinks the dying life and the pact blade regains Hit Points equal to its Constitution modifier plus its Proficiency Bonus, and any Frightened condition it is suffering ends as its wounds seal and its swagger returns." — Sanguine Pact Blade [seat: action [rider/on_hit/resource]] (closest offered: drain) [effect: resource] [menu: lay-on-hands affliction contagion stunning-strike charge-push pounce life-drain charge isolation bolt-restrain bolt-drag bolt-mark rampage drain throw-retrieve execute] [same-cell unoffered: none] [same-seat rejected: hook-rider:body-verdict snatch:movement] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path class_npc
[reskin] done: "Sanguine Pact Blade" — donor brute-5, CR 8
[reskin] ledger: 1 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 1 mismatch, 0 open
```

---

## 12-rendwake-scavenger

## 12. Rendwake Scavenger — CR 10

**Input:** `a demon that feeds on the dying to mend its wounds`
**Donor:** brute-10-regenerator -> CR 10 (invented — no printed peer)
**Signature:** library

### Block
```
Rendwake Scavenger

Medium Fiend, Neutral

AC 15
Initiative +1 (11)

HP 178 (21d8 + 84)

Speed 30 ft.

MOD
SAVE
STR
20
+5
+9
INT
15
+2
+2
MOD
SAVE
DEX
12
+1
+1
WIS
20
+5
+5
MOD
SAVE
CON
18
+4
+8
CHA
15
+2
+2

Skills Athletics +9, Perception +9

Resistances Cold

Immunities Poison; Poisoned

Senses darkvision 60 ft.; Passive Perception 19

Languages Common

CR 10 (XP 5,900; PB +4)

Traits

Last-Drawn Breath. Whenever a creature within 10 feet of the scavenger drops to 0 Hit Points, the scavenger regains 13 (3d8) Hit Points as the departing life pours into its torn flesh, and the wound that opened to invite the killing blow closes a little.

Regeneration. The scavenger regains 15 Hit Points at the start of each of its turns. If the scavenger takes Radiant damage, this trait doesn't function on the scavenger's next turn. The scavenger dies only if it starts its turn with 0 Hit Points and doesn't regenerate.

Actions

Multiattack. The scavenger makes three Claw attacks. It can replace one attack with a use of Wound Siphon.

Claw. Melee Attack Roll: +9, reach 10 ft. 14 (2d8 + 5) Slashing damage plus 9 (2d8) Necrotic damage.

Wound Siphon. Constitution Saving Throw: DC 16, one creature within 30 feet. Failure: 24 (7d6) Necrotic damage, and the scavenger regains Hit Points equal to half the damage dealt. Success: Half damage only.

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

### Trace
```
[path] homebrew — "a demon that feeds on the dying to mend its wounds" (call)
[route] brute-regenerator type=Fiend mechanics=regeneration — casts: the call reads no worked magic here | hold_shape: grip on the GM's own words "feeds on the dying" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-regenerator: ✓ ("mend its wounds") | brute-grappler: the call read "feeds on" as not meaning that mechanic here — no override | brute-regenerator stands: every key that would override it was read as a figure of speech | brute-regenerator: no line key in the words — the model's read of its quote
[concept] name: provided_name rejected — "a demon that feeds on the dying to mend …" is the description, not a name
[concept] hints: regenerator→style ✓ ("feeds on the dying to mend")
[concept] resolve: archetype=brute type=Fiend typeFrom=the route call themes=fiendish/grave mind=sapient style=regenerator energy=Necrotic mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: regeneration
[concept] signature elements: feeding on the dying to regenerate [behavior] | wounds that close as fast as they open [body] | a dread pull toward the most wounded prey [aura]
[concept] identity: The demon wades into a fight already wounded on purpose, exposing its torn flesh to invite strikes while its attention stays fixed on the weakest body on the field. Every killing blow it lands on a dying creature pulls the victim's last breath into itself across a bridge of scorched blood, sealing its own wounds in real time — so the fight is a race between the party's damage and the demon's harvest. Once bloodied and starved of the dying, it abandons any guard and lunges for the most wounded target it can reach, dragging them down to feed mid-combat rather than retreating.
[concept] lore: This demon is a scavenger born in the blood-soaked abyssal fields of slaughter, and it exists only to hover at the edge of every battle, waiting to drain the last spark from the fallen so it need never feel pain again.
[reskin] mind tier: INT 6 -> 15 — the call read this creature as capable at CR 10
[reskin] mind tier: WIS 8 -> 20 — the call read this creature as formidable at CR 10
[reskin] mind tier: CHA 6 -> 15 — the call read this creature as capable at CR 10
[reskin] regeneration off-switch: Radiant (foil of Necrotic)
[reskin] donor: brute-10-regenerator -> CR 10 (invented — no printed peer)
[reskin] seats: package <- "wounds that close as fast as they open"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the scavenger" — the call's own answer (kind), built from the name
[reskin] inline form: "the scavenger" — the model's own reading of the name
[reskin] the sheet's declared ask: mend — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a demon" -> has (descriptive), head | "feeds on the dying to mend its wounds" -> has (mechanical) [asked: on_hit/heal] [askMechanic: mend]
[reskin] open asks handed to the idea call: "feeds on the dying to mend its wounds" [mend] (1 descriptive head(s) withheld — the call is shown asks, not the creature)
[reskin] idea anchored: action — "The scavenger names a creature it can see that is Bloodied or below ha" answers the GM's "feeds on the dying to mend its wounds"
[reskin] idea unanchored: trait — "Whenever a creature within 10 feet of the scavenger drops to 0 Hit Poi" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 5 of 33 answered; not true of this body: spew, bloodied-burst
[reskin] pick: "feeds on the dying to mend its wounds" — none (none); not acted on: no template — missing: feeding on dying creatures to regain Hit Points; existing Regeneration already heals it, and kill-me
[reskin] menu: taste stands down — action answers the GM's "feeds on the dying to mend its wounds", so role and style do not filter the menu (legality still does); 17 template(s) offered
[reskin] signature idea (action): "The scavenger names a creature it can see that is Bloodied or below half its Hit Points and inhales across a bridge of scorched blood; the target must succeed on a Constitution saving throw or take Necrotic damage, and the scavenger regains Hit Points equal to the damage dealt. If that damage reduces the target to 0 Hit Points, the scavenger instead regains Hit Points equal to the target's Hit Poi" [action/save/resource] [family: heal] — menu: ground-burst, escalating-dread, terror-pulse, push-prone, thrown-burst-seed, drain, wind-up, thrown-burst, execute, lure, pull-through, pacify, slow-bolt, sensory-strike, disarm, curse-debt, reveal (+ shelf: delayed-brand, second-wind, aggro-curse, self-invisibility, rally, focus, rampage, patient-defense, lay-on-hands, feint-slip, answering-strike, riposte, affliction, contagion, stunning-strike, charge-push, hook-rider, pounce, life-drain, isolation, charge)
[reskin] composed candidates: none action — the heal family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires save/does resource; leading: ground-burst (save/damage), escalating-dread (save/condition), terror-pulse (save/condition)
[reskin] keys would have bound: action — lay-on-hands, rampage, drain, rally, affliction (mends, wound, feed, mend)
[reskin] classification handed to the fit call: mechanic=regeneration shape=heal when=on_hit
[reskin] word match declined by the call: ground-burst, escalating-dread, terror-pulse, push-prone, thrown-burst-seed, wind-up, thrown-burst, execute, lure, pull-through, pacify, slow-bolt, sensory-strike, disarm, curse-debt, reveal, rampage, riposte — the key word does not mean the mechanic here
[reskin] value check: "Wound Siphon" EV 18.6 vs floor 12 (one attack of 3) — added Success: Half; dice 14 → 24
[reskin] signature template: drain -> Actions/"Wound Siphon" ("The scavenger names a Bloodied creature, deals Necrotic damage on a failed Const [verb: feed:concept]")
[reskin] keys spent by the action: feed
[reskin] signature idea (trait): "Whenever a creature within 10 feet of the scavenger drops to 0 Hit Points, the scavenger gains a surge of borrowed vitality: it regains Hit Points as the departing life pours into its torn flesh, and the wound that opened to invite the killing blow closes a little. The scavenger can never feel pain while it still has a dying creature within reach, so the party must keep the fallen out of its reach" [trait/always/resource] [family: heal] — menu: phobia, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura, death-burst (+ shelf: absorption, weapon-lodge)
[reskin] composed candidates: none trait — the heal family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: trait — mend: death-restoration
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does resource; leading: death-restoration (always/defense), phobia (always/condition), bloodied-fury (always/defense)
[reskin] keys would have bound: trait — absorption (feed, feeds on)
[reskin] classification handed to the fit call: mechanic=regeneration shape=heal when=on_hit
[reskin] word match declined by the call: death-restoration, blood-frenzy, bloodied-fury — the key word does not mean the mechanic here
[reskin] closest refused: trait — "death-restoration" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: heals the creature whenever a nearby creature drops to 0 Hit Points)
[reskin] seat answered, but: the call said "Whenever a creature within 10 feet of the scavenger drops to 0 Hit Points, the scavenger gains a surge of borrowed vital" is carried by "Last-Drawn Breath", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("heals the creature whenever a nearby creature drops to 0 Hit Points") and wrote a trait instead: "Last-Drawn Breath" -> Traits. Whenever a creature within 10 feet of the scavenger drops to 0 Hit Points, the scavenger regains 13 (3d8) Hit Points as 
[reskin] authored row numbers: "Last-Drawn Breath" — the call declared 1 number(s) promised
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Last-Drawn Breath" ("Whenever a creature within 10 feet of the scavenger drops to 0 Hit Points, the scavenger gains a surge of borrowed vitality: it regains Hit Points as the depart [authored: the catalog held no shape for it]")
[reskin] sort: "feeds on the dying to mend its wounds" — already on the sheet as "Last-Drawn Breath" (gains HP when nearby creatures drop to 0)
[reskin] weapons answered: Claw = none
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] immunities stamped for type: Fiend -> Poison; Poisoned
[reskin] resistances derived: Cold
[reskin] name-canon stands down: the path answered homebrew on "a demon that feeds on the dying to mend " and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] multiattack replacement clause: It can replace one attack with a use of Wound Siphon.
[reskin] typed row kept over the budget: Traits/"Last-Drawn Breath" stays — it was written for the typed clause "feeds on the dying to mend its wounds", and the budget limits only rows the engine invents
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Last-Drawn Breath" [no template]
[reskin] row binds its clause: "Wound Siphon" answers "feeds on the dying to mend its wounds" — the keys it matched came from that clause, so the coverage credit has a receipt
[reskin] ask vs row MISMATCH: "feeds on the dying to mend its wounds" -> "Wound Siphon" — trigger: asked on_hit, row reads at_will
[reskin] lint: 0 findings
[reskin] element expressed: Last-Drawn Breath carries "feeding on the dying to regenerate" — "Whenever a creature within 10 feet of the scavenger drops to 0 Hit Points, the s"
[reskin] audit: [Last-Drawn Breath: This trailing clause is narrati…ened to invite the killing blow closes a little")]
[reskin] audit defect: Traits/"Last-Drawn Breath" [model-written] high wording — This trailing clause is narrative flavor, not a rules statement, and adds nothing adjudicable to the trait. — Cut the flavor sentence so the trait ends after the Hit Point regain. (about: "the wound that opened to invite the killing blow closes a little")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] clause unresolved: "Last-Drawn Breath" carries "Whenever a creature within 10 feet of the scavenger drop", which matches no clause on the sheet — no coverage credit by id
[reskin] signature tally: 1 seat(s) -> 1 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] done: "Rendwake Scavenger" — donor brute-10-regenerator, CR 10
[reskin] ledger: 1 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 1 mismatch, 0 open
```


---

# Run 2

---

## 01-sable-riposte

## 01. Sable Riposte — CR 4

**Input:** `a duelist who parries blows with her rapier`
**Donor:** defender-3 -> CR 4
**Signature:** library

### Block
```
Sable Riposte

Medium Humanoid, Lawful Neutral

AC 14
Initiative +0 (10)

HP 65 (10d8 + 20)

Speed 30 ft.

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
11
+0
+0
WIS
18
+4
+6
MOD
SAVE
CON
14
+2
+4
CHA
14
+2
+2

Skills Athletics +6, Perception +6

Senses Passive Perception 16

Languages Common

CR 4 (XP 1,100; PB +2)

Traits

Guarded Stance. While Sable isn't Bloodied, melee attack rolls against it are made with Disadvantage.

Actions

Multiattack. Sable makes two attacks, using Rapier or Ranged Thrust in any combination.

Rapier. Melee Attack Roll: +6, reach 5 ft. 13 (2d8 + 4) Piercing damage.

Ranged Thrust. Ranged Attack Roll: +6, range 30/120 ft. 13 (2d8 + 4) Piercing damage.

Reactions

Riposte. Trigger: A creature within 5 feet of Sable misses it with a melee attack roll. Response: Sable makes one Rapier attack against that creature.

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

### Trace
```
[path] homebrew — "a duelist who parries blows with her rapier" (call)
[route] defender type=Humanoid mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | defender: ✓ ("a duelist who parries blows with her rap") | defender: key "duelist" (class verb)
[concept] name: provided_name rejected — "a duelist who parries blows with her rap…" is the description, not a name
[concept] resolve: archetype=defender type=Humanoid typeFrom=the route call themes=armed/mind mind=sapient style=— energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: rapier parry and immediate riposte [behavior] | the duelist's rapier [object] | the read-the-strike composure of a disciplined duelist [aura]
[concept] identity: She opens by stepping into reach and letting the first blow come, turning it aside with a flick of her rapier and answering in the same breath with a narrow thrust. Every round after is the same invitation: parry, riposte, reset the line, daring the enemy to overcommit to the strike she has already read. Under pressure she grows colder and more precise rather than desperate, and a bloodied duelist does not flee — she tightens her guard and starts punishing mistakes with lethal economy.
[concept] lore: A blade-school graduate who sold her sword-arm to a noble house's honor guard, she has spent years perfecting the counter-thrust and now regards every fight as a lesson in etiquette she intends to give at point-first.
[reskin] mind tier held: CHA stays 14 against "capable" — the card's 14 is already capable
[reskin] mind tier: INT 11 -> 15 — the call read this creature as capable at CR 4
[reskin] mind tier: WIS 12 -> 18 — the call read this creature as formidable at CR 4
[reskin] donor: defender-3 -> CR 4
[reskin] row gated out: Guard Aura (aura) — the concept did not claim this mechanic
[reskin] seats: action <- "rapier parry and immediate riposte" | trait <- "the duelist's rapier"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] repair round 1: 1 defect(s) — name "Parry" is a reaction's name on an attack row — a parry answers a blow, it does not swing one; name the attack for what it hits with
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "Sable" — the call's own answer (person), built from the name
[reskin] inline form: "Sable" — the model's own reading of the name
[reskin] save dc derived: DC 13 -> 14 (8 + PB 2 + the sheet's best 4) — no stat on the sheet reached it
[reskin] the sheet's declared ask: retaliate — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] the clause is its own quote: limit "at_will" stands on "parries blows with her rapier" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "a duelist" -> has (mechanical), head [asked: attack] | "parries blows with her rapier" -> has (mechanical) [asked: on_being_hit/at_will/buff_self] [askMechanic: harden]
[reskin] open asks handed to the idea call: "parries blows with her rapier" [harden] (1 descriptive head(s) withheld — the call is shown asks, not the creature)
[reskin] idea anchored: action — "As a reaction when a creature misses Sable with a melee attack, she tu" answers the GM's "parries blows with her rapier"
[reskin] idea unanchored: trait — "Sable reads the line of every incoming blow; the first melee attack ma" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 27 of 27 answered; not true of this body: seal, shield-bash, active-toll, random-ray, herd, shell-withdraw, rally, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, uncanny-sense, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, hook-rider, life-drain
[reskin] pick: "parries blows with her rapier" — riposte (exact); kept
[reskin] pick tried in a seat: action — "parries blows with her rapier" -> riposte
[reskin] signature idea (action): "parries blows with her rapier" [reaction/on_being_hit/damage] — menu: riposte
[reskin] lead by this seat's own clause: action — "harden" from the clause this seat serves, not the sheet's "retaliate"
[reskin] menu ordered by the idea's stamps: action — idea fires on_being_hit/does damage; leading: riposte (on_being_hit/damage)
[reskin] keys would have bound: action — riposte (parries, parried, rapier, duelist)
[reskin] classification handed to the fit call: mechanic=harden shape=buff_self when=on_being_hit often=at_will
[reskin] row kept the template's own name: action — "Riposte" is riposte's default and the call named nothing usable; on a reskinned creature that reads as catalog furniture
[reskin] pick accepted by the template step: action — "parries blows with her rapier" -> riposte as "Riposte" (Reactions)
[reskin] picked from the catalog: action — "parries blows with her rapier" -> riposte as "Riposte" (Reactions)
[reskin] value check: "Riposte" EV 9.1 vs floor 2.3 (a reaction (free)) — worth the trade
[reskin] signature template: riposte -> Reactions/"Riposte" ("A creature within 5 feet misses her with a melee attack roll, and she responds b [verb: parries:concept, parried:concept, rapier:concept, duelist:concept]")
[reskin] keys spent by the action: parries, parried, rapier
[reskin] trait gated by AC: "guarded-stance" is off the menu — AC 19 already beats print's 14 at CR 4, and print ships no persistent Disadvantage-to-be-hit trait (0 of 329)
[reskin] menu pruned: trait — guarded-stance (the sheet cannot render them)
[reskin] signature idea (trait): "Sable reads the line of every incoming blow; the first melee attack made against her each round is turned aside with a flick of her …, her AC rising sharply against it. A bloodied duelist only tightens her guard — the harder she is pressed, the more precisely she …." [trait/always/defense] [family: sentinel] — menu: phobia, bloodied-fury, blood-frenzy, pack-tactics, berserk, shielded-mind, relentless-pursuit, bound, guarded-stance, undead-fortitude, truth-aura, fear-aura, kill-denial, evasion
[reskin] lead by this seat's own clause: trait — "harden" from the clause this seat serves, not the sheet's "retaliate"
[reskin] composed candidates: none trait — the sentinel family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: trait — harden: guarded-stance
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does defense; leading: guarded-stance (always/defense), bloodied-fury (always/defense), shielded-mind (always/defense)
[reskin] classification handed to the fit call: shape=attack
[reskin] word match declined by the call: bloodied-fury, blood-frenzy, evasion, shielded-mind — the key word does not mean the mechanic here
[reskin] signature template (trait): guarded-stance -> Traits/"Guarded Stance" ("Sable reads the line of every incoming blow and the first melee attack against h [verb: duelist:concept, guard:idea]")
[reskin] weapons answered: Rapier = rapier; Parry = none
[reskin] name-canon stands down: the path answered homebrew on "a duelist who parries blows with her rap" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] AC lowered for a disadvantage trait: "Guarded Stance" makes this creature harder to hit, so its AC comes down to print's 14 at CR 4 (was 19) — print ships no persistent Disadvantage-to-be-hit trait (0 of 329), and the two together read as a trap
[reskin] row binds its clause: "Guarded Stance" answers "parries blows with her rapier" — the keys it matched came from that clause, so the coverage credit has a receipt
[reskin] ask vs row MISMATCH: "parries blows with her rapier" -> "Guarded Stance" — trigger: asked on_being_hit, row reads at_will
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] audit: [Parry: The name 'Parry' promises a defensive react… range 30/120 ft. 13 (2d8 + 4) Piercing damage."), Parry: A rapier duelist parrying with a melee weap…s meant to carry one. (about: "range 30/120 ft.")]
[reskin] audit rename: "Parry" -> "Ranged Thrust"
[reskin] seed share: 0 of 2 signature row(s) came from a seed — the sameness metric
[reskin] signature tally: 2 seat(s) -> 2 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] done: "Sable Riposte" — donor defender-3, CR 4
[reskin] ledger: 1 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 1 mismatch, 0 open
```

---

## 02-duelmaster-vahl

## 02. Duelmaster Vahl — CR 6

**Input:** `an old swordmaster with a reaction to parry`
**Donor:** defender-5 -> CR 6
**Signature:** library

### Block
```
Duelmaster Vahl

Medium Construct, Neutral

AC 19
Initiative +1 (11)

HP 91 (14d8 + 28)

Speed 30 ft.

MOD
SAVE
STR
18
+4
+7
INT
15
+2
+2
MOD
SAVE
DEX
12
+1
+1
WIS
18
+4
+4
MOD
SAVE
CON
15
+2
+5
CHA
10
+0
+0

Skills Athletics +7, Perception +7

Immunities Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned

Senses darkvision 60 ft.; Passive Perception 17

Languages Common

CR 6 (XP 2,300; PB +3)

Traits

Master's Parry. When a creature hits Vahl with a nonmagical weapon, the weapon lodges in Vahl's body, and the attacker no longer has that weapon. Vahl can have two weapons lodged in it at a time. A lodged weapon can be pulled free by a creature within reach that succeeds on a DC 15 Strength (Athletics) check as an action.

Guard Aura. While in a 10-foot Emanation originating from Vahl, Vahl's allies have Advantage on saving throws, provided Vahl doesn't have the Incapacitated condition.

Actions

Multiattack. Vahl makes two attacks, using Rapier or Longsword in any combination.

Rapier. Melee Attack Roll: +7, reach 5 ft. 22 (4d8 + 4) Piercing damage.

Longsword. Melee Attack Roll: +7, reach 5 ft. 22 (4d8 + 4) Slashing damage.

Reactions

Blade-Turned Aside. Trigger: A creature Vahl can see makes an attack roll against him. Response—Wisdom Saving Throw: DC 15, the triggering creature. Failure: The target has the Charmed condition until the end of its next turn.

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

### Trace
```
[concept] thin concept expanded before routing: an old swordmaster with a reaction to parry — The old swordmaster opens the fight by yielding initiative — stepping into the first blow and turning it aside with a contemptuous parry, then answering in the same breath. Every round it reads the attacker's rhythm and spends its reaction to deflect, ri
[concept] expansion answered: type=Humanoid (type_source=inferred) material=iron size=Medium mind=sapient
[concept] expansion attack mode: melee
[concept] expansion signature: aura
[path] homebrew — "an old swordmaster with a reaction to parry" (call)
[route] defender type=Construct mechanics=aura — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | defender: ✓ ("an old swordmaster with a reaction to pa") | defender: key "swordmaster" (class verb)
[concept] resolve: archetype=defender type=Construct typeFrom=the route call themes=armed/bestial mind=sapient style=— energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: aura
[concept] signature elements: the contemptuous parry that turns a blow into an opening [behavior] | an aged dueling blade kept unnaturally sharp [object] | the old fencing hall he refuses to leave [aura]
[concept] identity: The old swordmaster opens the fight by yielding initiative — stepping into the first blow and turning it aside with a contemptuous parry, then answering in the same breath. Every round it reads the attacker's rhythm and spends its reaction to deflect, riposte, and herd the party into its guard; it fights to the death, because surrender is a lesson it has never taught.
[concept] lore: A mortal duelist who never lost a match and never accepted a student who could beat him, he now wanders the old fencing halls, challenging any blade that crosses his threshold and refusing to die until someone takes his art from him.
[reskin] mind tier: INT 11 -> 15 — the call read this creature as capable at CR 6
[reskin] mind tier: WIS 13 -> 18 — the call read this creature as formidable at CR 6
[reskin] mind tier: CHA 14 -> 10 — the call read this creature as ordinary at CR 6
[reskin] donor: defender-5 -> CR 6
[reskin] seats: action <- "the contemptuous parry that turns a blow into an opening" | trait <- "an aged dueling blade kept unnaturally sharp"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] ranged row off: "Hybrid Attack" keeps its melee half only
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "Vahl" — the call's own answer (person), built from the name
[reskin] inline form: "Vahl" — the model's own reading of the name
[reskin] save dc derived: DC 14 -> 15 (8 + PB 3 + the sheet's best 4) — no stat on the sheet reached it
[reskin] the sheet's declared ask: retaliate — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "an old swordmaster with a reaction to parry" -> has (descriptive), head
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause; the call rolls unanchored as before
[reskin] idea unanchored: action — "When a creature Vahl can see makes an attack roll against him, Vahl tu" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "Vahl's blade is an aged dueling rapier kept unnaturally keen by the di" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 30 of 30 answered; not true of this body: seal, shield-bash, active-toll, random-ray, herd, shell-withdraw, rally, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, sealed-body, warded-mending, mimicry, gaze-aura, kill-denial, hook-rider, life-drain
[reskin] signature idea (action): "When a creature Vahl can see makes an attack roll against him, Vahl turns the blow aside with a contemptuous parry: the attacker must succeed on a Dexterity saving throw or be caught off guard, granting Vahl Advantage on his next attack roll against it before the end of his next turn." [reaction/on_being_hit/condition] [family: sentinel] — menu: riposte, answering-strike (+ shelf: throw-retrieve, ground-burst, terror-pulse, slow-bolt, disarm, push-prone, curse-debt, reveal, wind-up, patient-defense, lay-on-hands, second-wind, aggro-curse, self-invisibility, stunning-strike, charge-push)
[reskin] composed candidates: none action — the sentinel family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — retaliate: riposte, answering-strike
[reskin] menu ordered by the idea's stamps: action — idea fires on_being_hit/does condition; leading: riposte (on_being_hit/damage), answering-strike (on_being_hit/damage)
[reskin] keys would have bound: action — riposte (parry)
[reskin] classification handed to the fit call: mechanic=aura
[reskin] word match declined by the call: riposte, answering-strike — the key word does not mean the mechanic here
[reskin] closest refused: action — "riposte" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: forces the attacker to make a saving throw or suffer a disadvantage co)
[reskin] seat answered, but: the call said "When a creature Vahl can see makes an attack roll against him, Vahl turns the blow aside with a contemptuous parry: the " is carried by "Blade-Turned Aside", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: action — the call was asked to write a reaction for "When a creature Vahl can see makes an attack roll against him, Vahl tu" and wrote no row of that kind (refused: "Blade-Turned Aside" — a reaction's save deals no damage here, so say what the target suffers as a condition or a forced movement, or write the response with no save)
[reskin] seat asked again: action — the first answer was refused ("Blade-Turned Aside" — a reaction's save deals no damage here, so say what the target suffers as a condition o); asking once more with the reason
[reskin] seat answered, but: the call said "When a creature Vahl can see makes an attack roll against him, Vahl turns the blow aside with a contemptuous parry: the " is carried by "Blade-Turned Aside", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: action — the call refused every template for no_fit ("forces the attacker to make a saving throw or suffer a disadvantage co") and wrote a reaction instead: "Blade-Turned Aside" -> Reactions. *Trigger:* A creature Vahl can see makes an attack roll against him. *Response—Wisdom Saving Throw:* DC 15, the triggeri
[reskin] authored row numbers: "Blade-Turned Aside" — the call declared (unanswered) number(s) promised
[reskin] seat landed on the second try: action — "Blade-Turned Aside" after ""Blade-Turned Aside" — a reaction's save deals no damage here, so say what the t"
[reskin] value check: "Blade-Turned Aside" EV 11.6 vs floor 3.4 (a reaction (free)) — worth the trade
[reskin] signature authored: no template — the seat wrote it -> Reactions/"Blade-Turned Aside" ("When a creature Vahl can see makes an attack roll against him, Vahl turns the blow aside with a contemptuous parry: the attacker must succeed on a Dexterity sav [authored: the catalog held no shape for it]")
[reskin] trait gated by AC: "guarded-stance" is off the menu — AC 19 already beats print's 15 at CR 6, and print ships no persistent Disadvantage-to-be-hit trait (0 of 329)
[reskin] menu pruned: trait — guarded-stance (the sheet cannot render them)
[reskin] signature idea (trait): "Vahl's blade is an aged dueling rapier kept unnaturally keen by the discipline of a thousand matches; his attacks ignore the target's Resistance to Piercing damage." [trait/always/damage] [family: payoff] — menu: phobia, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, relic-object, guarded-stance, undead-fortitude, truth-aura, fear-aura, assassinate, death-burst
[reskin] composed candidates: none trait — the payoff family composes a rider and this is the trait seat
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does damage; leading: blood-frenzy (always/damage), pack-tactics (always/damage), assassinate (always/damage)
[reskin] classification handed to the fit call: mechanic=aura
[reskin] word match declined by the call: blood-frenzy, pack-tactics, assassinate, death-burst, phobia, bloodied-fury, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura — the key word does not mean the mechanic here
[reskin] closest refused: trait — "guarded-stance" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: a reaction that triggers when the creature is hit, reducing or deflect)
[reskin] seat answered, but: the call said "Vahl's blade is an aged dueling rapier kept unnaturally keen by the discipline of a thousand matches; his attacks ignore" is carried by "Blade-Turned Aside", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: trait — the call was asked to write a trait for "Vahl's blade is an aged dueling rapier kept unnaturally keen by the di" and wrote no row of that kind (refused: "Blade-Turned Aside" — a reaction needs a trigger, and either a response or a save)
[reskin] seat asked again: trait — the first answer was refused ("Blade-Turned Aside" — a reaction needs a trigger, and either a response or a save); asking once more with the reason
[reskin] seat answered, but: the call said "Vahl's blade is an aged dueling rapier kept unnaturally keen by the discipline of a thousand matches; his attacks ignore" is carried by "Blade-Turned Aside", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: trait — the call was asked to write a trait for "Vahl's blade is an aged dueling rapier kept unnaturally keen by the di" and wrote no row of that kind
[reskin] seat refused twice: trait — first: "Blade-Turned Aside" — a reaction needs a trigger, and either a response or a save; second: it wrote a Reaction, which this seat can take — but the seat already wrote "Blade-Turned A; the seat stays empty
[reskin] the declared ask's own template lands: trait — the sheet's declared ask is "retaliate", the seat that carries it ended with no row, and "weapon-lodge" answers that mechanic and was not declined as a word mismatch (owner's R4)
[reskin] pick kept on the GM's own words: trait — "weapon-lodge" has no key-table verb, but the call quotes "a reaction to parry" from the description
[reskin] signature template (trait): weapon-lodge -> Traits/"Master's Parry" ("A reaction parry that turns an incoming blow into an opening is a defensive reac [shape fit, no verb match]")
[reskin] weapons answered: Rapier = rapier; Longsword = longsword
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] immunities stamped for type: Construct -> Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned
[reskin] name-canon stands down: the path answered homebrew on "an old swordmaster with a reaction to pa" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Blade-Turned Aside" [no template]
[reskin] lint fixed: success-no-effect — the lint's own deterministic surgery, applied before the gate reads the sheet
[reskin] lint: 0 findings
[reskin] element expressed: Blade-Turned Aside carries "the contemptuous parry that turns a blow into an opening" — "The target has the Charmed condition until the end of its next turn."
audit finding below confidence gate: Master's Parry The trait requires the GM to track which weapons are lodged, by whom they are owned, and how many slots remain, none of which the statblock provides a way to record mid-combat.
[reskin] audit: [Blade-Turned Aside: The trigger is an attack roll … Vahl can see makes an attack roll against him."), Master's Parry: The trait strips the attacker's we…ody, and the attacker no longer has that weapon"), Master's Parry: A disarmed creature has no written… DC 15 Strength (Athletics) check as an action."), Blade-Turned Aside: The reaction spends Vahl's onl…armed condition until the end of its next turn.")]
[reskin] audit defect: Reactions/"Blade-Turned Aside" [model-written] high misnamed — The trigger is an attack roll against him, so the reaction can be spent on incoming attacks from creatures Vahl cannot reach or that are not engaging him, but the reaction's own power is a Wisdom save that charms the attacker, which is a mental effect unrelated to the parry the name and the owner's ask promise and which contradicts Vahl being a swordmaster's reaction. — Rescope the trigger to a melee attack roll against Vahl (or a hit with a melee weapon) so the reaction is a parry that only fires when a blow can actually be turned aside. (about: "A creature Vahl can see makes an attack roll against him.")
[reskin] audit defect: Traits/"Master's Parry" [catalog] high open_ended — The trait strips the attacker's weapon on any hit but gives no timing, no save, and no size or natural-weapon restriction, so the GM must adjudicate disarming on every hit with nothing to check against. — Make the disarm a reaction or save-gated response rather than an automatic rider on every hit. (about: "the weapon lodges in Vahl's body, and the attacker no longer has that weapon")
[reskin] audit defect: Traits/"Master's Parry" [catalog] medium open_ended — A disarmed creature has no written way to recover its own weapon if it lacks Athletics or cannot reach Vahl, and Vahl can hold two weapons indefinitely, leaving characters without a legal recovery path once the two slots fill. — Add a fallback recovery clause (e.g., the weapon falls free when Vahl dies or a lodged weapon can be retrieved by any ally of its owner) so removal is never permanent. (about: "A lodged weapon can be pulled free by a creature within reach that succeeds on a DC 15 Strength (Athletics) check as an action.")
[reskin] audit defect: Reactions/"Blade-Turned Aside" [model-written] high undelivered — The reaction spends Vahl's only reaction to impose Charmed for one turn, a condition that does nothing to prevent the attack and grants no opening, so it is neither a parry nor a threat. — Replace the charm with an effect that turns the blow into an opening — a penalty to the attacker's next attack or a free attack against the attacker — so the reaction has teeth. (about: "*Response—Wisdom Saving Throw:* DC 15, the triggering creature. *Failure:* The target has the Charmed condition until the end of its next turn.")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] clause unresolved: "Blade-Turned Aside" carries "When a creature Vahl can see makes an attack roll agains", which matches no clause on the sheet — no coverage credit by id
[reskin] [gap] a reaction that triggers when the creature is hit, reducing or deflecting that attack — "Vahl's blade is an aged dueling rapier kept unnaturally keen by the discipline of a thousand matches; his attacks ignore the target's Resistance to Piercing damage." — Duelmaster Vahl [seat: trait [trait/always/damage]] (closest offered: guarded-stance) [effect: defense] [menu: blood-frenzy pack-tactics assassinate death-burst phobia bloodied-fury death-restoration berserk shielded-mind relentless-pursuit bound relic-object guarded-stance undead-fortitude truth-aura fear-aura] [same-cell unoffered: throw-retrieve zone-seed coating] [same-seat rejected: false-appearance:body-verdict adhesive:body-verdict spider-climb:body-verdict terrain-walk:body-verdict aberrant-ground:body-verdict faultless-tracker:body-verdict web-walker:body-verdict uncanny-sense:body-verdict earth-glide:movement tunneler:movement evasion:role marking-light:body-verdict sealed-body:body-verdict mimicry:body-verdict blurred-form:role kill-denial:body-verdict] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path homebrew
[reskin] done: "Duelmaster Vahl" — donor defender-5, CR 6
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
```

---

## 03-grave-door-knight

## 03. Grave-Door Knight — CR 3

**Input:** `a skeleton knight that turns attacks aside with its blade`
**Donor:** defender-3 -> CR 3
**Signature:** library

### Block
```
Grave-Door Knight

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

Actions

Multiattack. The knight makes two attacks, using Longsword or Shortbow in any combination.

Longsword. Melee Attack Roll: +5, reach 5 ft. 7 (1d8 + 3) Slashing damage plus 5 (1d10) Necrotic damage.

Shortbow. Ranged Attack Roll: +5, range 80/320 ft. 10 (2d6 + 3) Piercing damage.

Reactions

Parry. Trigger: The knight is hit by a melee attack roll while holding a weapon. Response: The knight adds 2 to its AC against that attack, possibly causing it to miss.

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

### Trace
```
[path] twist — Skeleton (is) — "skeleton" (call)
[route] defender type=Undead mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | defender: ✓ ("turns attacks aside with its blade") | defender: key "knight" (class verb)
[concept] resolve: archetype=defender type=Undead typeFrom=the route call themes=grave/armed mind=sapient style=— energy=Necrotic mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: parrying blade that turns attacks aside [behavior] | skeleton in grave-stiffened harness [body] | ancient sword [object]
[concept] identity: A bone-knight in grave-stiffened harness that fights behind its blade, spending its first rounds in a measured defensive stance — angling the sword so that each incoming blow is turned wide and answered with a short, punishing riposte. It advances only when an attacker overextends, walking into the opening it has just baited, and it never breaks; the empty thing inside the armor has neither fear nor blood to lose, so it fights to the last rib. It does not guard a line for its own sake but hunts the moment of a missed swing, patient as a duelist and utterly without mercy.
[concept] lore: Oathbound in death to a forgotten duelist's code, the knight keeps the grave-door it was posted at, and will not let a live blade pass unbloodied.
[reskin] print canon array: STR 16, DEX 16, CON 15, INT 6, WIS 8, CHA 5 — the Skeleton's, STR fitted to +5
[reskin] donor: defender-3 -> CR 3
[reskin] row gated out: Guard Aura (aura) — the concept did not claim this mechanic
[reskin] seats: action <- "parrying blade that turns attacks aside" | trait <- "skeleton in grave-stiffened harness"
[reskin] [path] decides: twist on the Skeleton (the matcher would have said homebrew)
[reskin] print canon: "a skeleton knight that turns attacks aside with its blade" heads on the Skeleton — print's rows ride along; the seat stays
[reskin] class kit: none — the twist path takes no class kit
[reskin] inline declared: "the knight" — the call's own answer (kind), built from the name
[reskin] inline form: "the knight" — the model's own reading of the name
[reskin] the sheet's declared ask: harden — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a skeleton knight" -> has (descriptive), head | "turns attacks aside with its blade" -> has (mechanical) [asked: buff_self] [askMechanic: harden]
[reskin] open asks handed to the idea call: "turns attacks aside with its blade" [harden] (1 descriptive head(s) withheld — the call is shown asks, not the creature)
[reskin] idea anchored: action — "When a creature the knight can see makes a weapon attack against it, t" answers the GM's "turns attacks aside with its blade"
[reskin] idea unanchored: trait — "Grave-stiffened harness and dead sinew give the knight no soft purchas" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 30 of 30 answered; not true of this body: seal, shield-bash, active-toll, random-ray, herd, shell-withdraw, rally, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, hook-rider
[reskin] pick: "turns attacks aside with its blade" — parry (exact); kept
[reskin] pick tried in a seat: action — "turns attacks aside with its blade" -> parry
[reskin] signature idea (action): "turns attacks aside with its blade" [reaction/on_being_hit/defense] — menu: parry
[reskin] declared mechanic leads the menu: action — harden: parry
[reskin] menu ordered by the idea's stamps: action — idea fires on_being_hit/does defense; leading: parry (on_being_hit/defense)
[reskin] classification handed to the fit call: mechanic=harden shape=buff_self
[reskin] pick kept on the GM's own words: action — "parry" has no key-table verb, but the call quotes "turns attacks aside with its blade" from the description
[reskin] pick accepted by the template step: action — "turns attacks aside with its blade" -> parry as "Parrying Blade" (Reactions)
[reskin] picked from the catalog: action — "turns attacks aside with its blade" -> parry as "Parrying Blade" (Reactions)
[reskin] signature template: parry -> Reactions/"Parrying Blade" ("turns attacks aside with its blade [shape fit, no verb match]")
[reskin] trait gated by AC: "guarded-stance" is off the menu — AC 18 already beats print's 13 at CR 3, and print ships no persistent Disadvantage-to-be-hit trait (0 of 329)
[reskin] menu pruned: trait — guarded-stance (the sheet cannot render them)
[reskin] signature idea (trait): "Grave-stiffened harness and dead sinew give the knight no soft purchase: it ignores difficult terrain and cannot be knocked prone, and its measured stance lets it move through a creature's reach without provoking opportunity attacks as it advances into the opening it has baited." [trait/always/movement] [family: breach] — menu: phobia, bloodied-fury, blood-frenzy, pack-tactics, berserk, shielded-mind, relentless-pursuit, bound, guarded-stance, undead-fortitude, truth-aura, fear-aura, kill-denial, evasion
[reskin] verb gate stands down: trait — no template shares a verb, but 2 template(s) whose declared stamps match the idea (always/movement): relentless-pursuit, bound; the declared data is the warrant and the call is worth making
[reskin] composed candidates: none trait — the breach family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: trait — harden: guarded-stance
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does movement; leading: guarded-stance (always/defense), relentless-pursuit (always/movement), bound (always/movement)
[reskin] classification handed to the fit call: shape=buff_self
[reskin] word match declined by the call: relentless-pursuit, bound, evasion, undead-fortitude — the key word does not mean the mechanic here
[reskin] signature template (trait): guarded-stance -> Traits/"Guarded Stance" ("the knight's blade turns attackers' blows aside, making melee attacks against it [verb: stance:idea]")
[reskin] one mechanic, one name: Reactions/"Parrying Blade" -> "Parry" — this row is parry and does what every parry row does; a bespoke name would promise more than the text delivers
[reskin] weapons answered: Longsword = longsword; Bone = none; Guarded Parry = none
[reskin] languages by mind: "None" -> "Common plus the languages it knew in life" (sapient)
[reskin] print canon type: the call answered type_source=user for undead, but the GM's words do not name it — the Skeleton's own type stands
[reskin] print canon alignment: Lawful Neutral -> Lawful Evil — the Skeleton's (the Kobold printed Chaotic Neutral — the critic's second species read)
[reskin] print canon languages: "Common plus the languages it knew in life" -> "Understands Common plus one other language but can't speak" — the Skeleton's
[reskin] print canon yields: "Longsword" keeps its longsword — the GM typed it; the Skeleton's Shortsword does not replace the weapon
[reskin] print canon attack: "Bone" -> "Shortbow" — the Skeleton's own ranged row
[reskin] immunities stamped for type: Undead -> Poison; Exhaustion, Poisoned
[reskin] print canon defenses: vulnerabilities none -> Bludgeoning — the Skeleton's own header lines
[reskin] vulnerability rejected — "Bludgeoning" has no warrant in the concept's own text (print's default is none)
[reskin] typed change asked: 0 kept, 0 refused
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
audit finding below confidence gate: Guarded Stance The trait negates its own counterplay: the knight only stops being guarded once it is Bloodied, but to reach Bloodied attackers must first land melee hits through the Disadvantage, so the defensive condition never meaningfully ends and the row reads as an untriggered toggle.
[reskin] audit: nothing flagged
[reskin] seed share: 0 of 2 signature row(s) came from a seed — the sameness metric
[reskin] signature tally: 2 seat(s) -> 2 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 0 of 0 · path twist
[reskin] guarded stance withdrawn: Traits/"Guarded Stance" leaves the finished sheet — AC 18 already beats print's 13 at CR 3, and print ships no persistent Disadvantage-to-be-hit trait (0 of 329); the menu filter had checked an AC that print canon changed afterwards
[reskin] done: "Grave-Door Knight" — donor defender-3, CR 3
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
```

---

## 04-rimewolf

## 04. Rimewolf — CR 3

**Input:** `a frost wolf whose bite slows its prey`
**Donor:** skirmisher-3 -> CR 3
**Signature:** library

### Block
```
Rimewolf

Medium Beast, Unaligned

AC 15
Initiative +3 (13)

HP 60 (11d8 + 11)

Speed 40 ft.

MOD
SAVE
STR
14
+2
+2
INT
3
-4
-4
MOD
SAVE
DEX
16
+3
+5
WIS
12
+1
+1
MOD
SAVE
CON
12
+1
+1
CHA
6
-2
-2

Skills Perception +3, Stealth +5

Immunities Cold

Senses darkvision 60 ft.; Passive Perception 13

Languages None

CR 3 (XP 700; PB +2)

Traits

Hoarfrost Trail. While the rimewolf is not Incapacitated, the ground within 10 feet of the rimewolf is rimed and slick, and other creatures treat that area as Difficult Terrain; the rimewolf crosses it with Pack Skirmish's ease.

Pack Tactics. The rimewolf has Advantage on attack rolls against a creature if at least one of the rimewolf's allies is within 5 feet of the creature and the ally doesn't have the Incapacitated condition.

Actions

Multiattack. The rimewolf makes two Bite attacks.

Bite. Melee Attack Roll: +5, reach 5 ft. 7 (1d8 + 3) Piercing damage plus 5 (1d10) Cold damage. If the target is a creature and doesn't already have a rime-stiff wound, it is subjected to the following effect. Constitution Saving Throw: DC 12. Failure: The target receives a rime-stiff wound. While wounded, the target loses 5 (1d10) Hit Points at the start of each of its turns. The wound closes after 1 minute, after a spell restores Hit Points to the target, or after the target or a creature within 5 feet of it takes an action to stanch the wound, succeeding on a DC 12 Wisdom (Medicine) check.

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

### Trace
```
[path] twist — Wolf (is) — "wolf" (call)
[route] skirmisher type=Beast mechanics=none — casts: the call reads no worked magic here | hold_shape: grip on the GM's own words "whose bite slows its prey" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | skirmisher: ✓ ("frost wolf") | skirmisher: no line key in the words — the model's read of its quote
[concept] resolve: archetype=skirmisher type=Beast typeFrom=the route call themes=bestial/elemental mind=bestial style=— energy=Cold mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: freezing bite that slows prey [behavior] | rime-stiff hide and hoarfrost fur [body] | pack skirmish, darting in and out [behavior]
[concept] identity: The frost wolf is a hide-and-bone pack skirmisher that circles the kill zone in loose arcs, waiting for one wolf to dart in and sink freezing fangs into a hamstring before peeling away — each bite leaves a rime-caked wound that stiffens the prey's legs and drags its stride shorter. Round after round it repeats the feint-and-withdraw, letting the slowness compound and the pack close the ring, and it only stops toying when the quarry stops moving; a wolf at half its number or bloodied outright will break and run, then regroup and resume the slowing bites from the dark. Its fur is rime-stiff and coarse, its ribs show through a crust of hoarfrost, and the cold it carries lives in the hide that stiffens its prey, not in any breath or spell.
[concept] lore: Born in the white silence of a frozen range where nothing rots and every hunt is a lesson in patience, the frost wolf culls the slow from the herd and drags its frozen kills back to a den of rime-packed bone.
[reskin] print canon array: STR 14, DEX 16, CON 12, INT 3, WIS 12, CHA 6 — the Wolf's, DEX fitted to +5
[reskin] donor: skirmisher-3 -> CR 3
[reskin] seats: action <- "freezing bite that slows prey" | trait <- "rime-stiff hide and hoarfrost fur"
[reskin] [path] decides: twist on the Wolf (the matcher would have said homebrew)
[reskin] print canon: "a frost wolf whose bite slows its prey" heads on the Wolf — print's rows ride along; the seat stays
[reskin] ranged row off: Ranged Attack — this body is not a thrower, a caster, artillery, or a giant, and the concept claims no ranged mode (print: a claw-and-bite body has no ranged row)
[reskin] name_element answered: Rimewolf = literal
[reskin] named parts: Bite (slot) — the user's words, the engine's numbers
[reskin] energy rides the named weapon: "Bite" is a Piercing, so the blow stays Piercing and Cold rides it rather than folding into the blow (print: 11 of 53 weapon rows carry an energy rider)
[reskin] named parts landed: 1 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] class kit: none — the twist path takes no class kit
[reskin] inline declared: "the rimewolf" — the call's own answer (kind), built from the name
[reskin] inline form: "the rimewolf" — the model's own reading of the name
[reskin] the sheet's declared ask: curse — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a frost wolf whose bite slows its prey" -> has (mechanical) [asked: on_hit/condition] [askMechanic: curse]
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause; the call rolls unanchored as before
[reskin] idea unanchored: action — "When the rimewolf's Bite hits, freezing pith sinks into the wound and " names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The rimewolf's hide is crusted in hoarfrost, and the cold in it pools " names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 33 of 33 answered; not true of this body: gaze-single, snare, shield-bash, random-ray, spew, snare-bolt, blink, phase-slip, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, aberrant-ground, web-walker, energy-aura, noxious-aura, marking-light, relic-object, warded-mending, mimicry, gaze-aura, blurred-form, death-burst, hook-rider, life-drain
[reskin] signature idea (action): "When the rimewolf's Bite hits, freezing pith sinks into the wound and the prey's leg stiffens: the target's Speed is halved and it can't take the Dash or Disengage action until it regains Hit Points, and any creature that was already under this rime suffers it again with the cold biting deeper into the same joint." [rider/on_hit/movement] [family: mark] — menu: affliction, contagion, charge-push, pounce, isolation, charge (+ shelf: lure, ground-burst, sensory-strike, disarm, thrown-burst-seed, delayed-brand, slow-bolt, pacify, escalating-dread, terror-pulse, push-prone, reveal, rampage, patient-defense, second-wind, aggro-curse, self-invisibility, focus, feint-slip, coating, riposte, answering-strike)
[reskin] composed candidates: none action — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — curse: affliction, contagion
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does movement; leading: affliction (on_hit/condition), contagion (on_hit/condition), charge-push (on_hit/movement)
[reskin] keys would have bound: action — slow-bolt (slow, frost)
[reskin] classification handed to the fit call: shape=condition when=on_hit
[reskin] word match declined by the call: slow-bolt, contagion, charge-push, pounce, charge, disarm, isolation, pacify, rampage — the key word does not mean the mechanic here
[reskin] rider hold gate fell back to the text: "affliction" declares no condition record and a frame — the writer owes these fields
[reskin] signature rider: affliction -> Bite (appended; the Bite hit leaves a lingering condition on the target (Speed halved, can't Das [verb: wound:idea])
[reskin] trait gated by AC: "guarded-stance" is off the menu — AC 15 already beats print's 13 at CR 3, and print ships no persistent Disadvantage-to-be-hit trait (0 of 329)
[reskin] menu pruned: trait — guarded-stance (the sheet cannot render them)
[reskin] signature idea (trait): "The rimewolf's hide is crusted in hoarfrost, and the cold in it pools where it stands — the ground it circles turns slick and rimed, so that other creatures treat that ground as Difficult Terrain while the rimewolf itself crosses it with Pack Skirmish's ease." [trait/always/movement] [family: zone] — menu: phobia, terrain-walk, faultless-tracker, bloodied-fury, blood-frenzy, pack-tactics, uncanny-sense, berserk, shielded-mind, evasion, relentless-pursuit, bound, guarded-stance, undead-fortitude, truth-aura, fear-aura, assassinate, kill-denial
[reskin] composed candidates on the menu: trait — composed:zone:terrain (the zone family's options, built before the call looks)
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does movement; leading: terrain-walk (always/movement), relentless-pursuit (always/movement), bound (always/movement)
[reskin] classification handed to the fit call: shape=condition when=on_hit
[reskin] word match declined by the call: terrain-walk, composed:zone:terrain, relentless-pursuit, blood-frenzy, pack-tactics — the key word does not mean the mechanic here
[reskin] closest refused: trait — "composed:zone:terrain" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: applies a movement-reducing condition to the creature it bites)
[reskin] seat answered, but: the call said "the ground it circles turns slick and rimed, so that other creatures treat that ground as Difficult Terrain while the ri" is carried by "Hoarfrost Trail", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("applies a movement-reducing condition to the creature it bites") and wrote a trait instead: "Hoarfrost Trail" -> Traits. While the rimewolf is not Incapacitated, the ground within 10 feet of the rimewolf is rimed and slick, and other creatur
[reskin] authored row numbers: "Hoarfrost Trail" — the call declared 1 number(s) promised
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Hoarfrost Trail" ("The rimewolf's hide is crusted in hoarfrost, and the cold in it pools where it stands — the ground it circles turns slick and rimed, so that other creatures tre [authored: the catalog held no shape for it]")
[reskin] weapons answered: Bite = none
[reskin] print canon speed: 50 ft. -> 40 ft. — the Wolf's walk; the concept's other modes stay
[reskin] defenses by material: a frost body is vulnerable to Fire and never resists, absorbs, or ignores it (named by the GM's words, the call having named no material the table knows) — the resistance is withheld; the vulnerability is the GM's to type (the Frostmaw carried a Fire vulnerability nobody typed — the critic's second species read)
[reskin] languages held: None stands — INT 3 on a Beast speaks nothing, whatever the mind read said
[reskin] element immunity: Cold — the call read this creature's energy as Cold and print gives a body of its element immunity to it (Winter Wolf, Hell Hound, Remorhaz: 8 of 8 immune, 0 resistant); its melee rows stay physical
[reskin] element immunity: Cold (merged into the header write)
[reskin] immunities stamped for type: Beast -> Cold
[reskin] print canon trait: Pack Tactics — "a frost wolf whose bite slows its prey" is the Wolf (print's own row)
[reskin] print canon: chassis row leaves — Bonus Actions/"Fleet Agility" is the seat's, not the Wolf's
[reskin] print canon: chassis row leaves — Traits/"Pack Skirmish" is the seat's, not the Wolf's
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Hoarfrost Trail" [no template]
[reskin] ask vs row MISMATCH: "a frost wolf whose bite slows its prey" -> "Bite" — trigger: asked on_hit, row reads start_of_turn
[reskin] typed change asked: 0 kept, 1 refused
[reskin] typed change refused: damage_type Bite to Cold «frost wolf whose bite slows its prey» — the quote does not name the damage type
[reskin] lint: 0 findings
[reskin] element claim revoked: "Hoarfrost Trail" claims "freezing bite that slows prey" but the audit judged that nothing in the row carries it; the name advertises nothing, so the row stands as decoration
[reskin] sameness: 1 of 1 free row(s) express nothing their rules carry — counted as decoration ("Hoarfrost Trail")
[reskin] audit: [Hoarfrost Trail: The trait references 'Pack Skirmi…e rimewolf crosses it with Pack Skirmish's ease"), Bite: The wound-stacking clause implies a target c…ure and doesn't already have a rime-stiff wound"), Bite: The signature frost rider imposes only a dam…ing effect. *Constitution Saving Throw*: DC 12.")]
[reskin] audit defect: Traits/"Hoarfrost Trail" [model-written] high dead_reference — The trait references 'Pack Skirmish', a feature that does not exist anywhere in this statblock. — Remove the dead clause or replace it with a reference to an actual trait on this sheet. (about: "the rimewolf crosses it with Pack Skirmish's ease")
[reskin] audit defect: Actions/"Bite" [model-written] medium untrackable — The wound-stacking clause implies a target could have multiple wounds, but the cleansing rules ('the wound closes after...') give no way to reconcile or track multiple simultaneous wounds or their separate timers. — State that only one rime-stiff wound can be active on a creature at a time so the state is a simple binary the table can track. (about: "If the target is a creature and doesn't already have a rime-stiff wound")
[reskin] audit defect: Actions/"Bite" [model-written] high undelivered — The signature frost rider imposes only a damage-over-time effect with no condition or slow, so it does not deliver the 'slows its prey' the GM asked for. — Add a Speed reduction or Slowed-style consequence to the failed save so the bite visibly slows the prey. (about: "it is subjected to the following effect. *Constitution Saving Throw*: DC 12.")
[reskin] clause unresolved: "Hoarfrost Trail" carries "The ground the rimewolf circles is slick with hoarfrost.", which matches no clause on the sheet — no coverage credit by id
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 0 expressed, 1 decoration, 1 free · accepted picks lost: 0 of 0 · path twist
[reskin] done: "Rimewolf" — donor skirmisher-3, CR 3
[reskin] ledger: 1 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 1 mismatch, 0 open
```

---

## 05-siltwrought-sentinel

## 05. Siltwrought Sentinel — CR 6

**Input:** `a mud golem whose fists slow whoever they hit`
**Donor:** brute-5-juggernaut -> CR 6
**Signature:** library

### Block
```
Siltwrought Sentinel

Large Construct, Unaligned

AC 14
Initiative -1 (9)

HP 119 (14d10 + 42)

Speed 30 ft., Swim 30 ft.

MOD
SAVE
STR
18
+4
+7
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

Skills Athletics +7, Perception +3

Immunities Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned

Senses darkvision 60 ft.; Passive Perception 13

Languages Understands the languages of its creator but can't speak

CR 6 (XP 2,300; PB +3)

Traits

Immutable Form. The sentinel can't shape-shift.

Magic Resistance. The sentinel has Advantage on saving throws against spells and other magical effects.

Actions

Multiattack. The sentinel makes two Fists attacks. It can replace one attack with a use of Drying Clay if available.

Fists. Melee Attack Roll: +7, reach 5 ft. 22 (4d8 + 4) Bludgeoning damage.

Drying Clay (Recharge 5-6). The sentinel makes one Fists attack. If it hits a creature, that creature is subjected to the following effect. Strength Saving Throw: DC 14. Failure: The target has the Restrained condition until the end of its next turn.

Sunken Footfall. The sentinel makes one Fists attack. If it hits a creature, that creature is subjected to the following effect. Strength Saving Throw: DC 14. Failure: The target has the Restrained condition until the end of its next turn.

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

### Trace
```
[path] homebrew — "a mud golem whose fists slow whoever they hit" (call)
[route] brute-juggernaut type=Construct mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-juggernaut: ✓ ("mud golem") | brute-juggernaut: no line key in the words — the model's read of its quote
[concept] hints: golem→canon ✓ ("a mud golem whose fists slow")
[concept] resolve: archetype=brute type=Construct typeFrom=the route call themes=forged/grasping mind=mindless style=juggernaut energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: mire-slowing fists [behavior] | body of packed mud and walking-stones [body] | relentless, silent guardian patience [behavior]
[concept] identity: The mud golem wades into battle without finesse, opening with a lumbering charge and a heavy, slowing fist meant to pin a foe in place. Every round after, it hammers the same target or the nearest one, its mire-caked blows leaving limbs heavy and steps halting so nothing can escape its reach. It never flees or negotiates—pressure only makes it swing harder, grinding itself down as it fights to the last clod.
[concept] lore: A mage's hasty guardian poured from riverbank clay and walking-stones, it still patrols the flooded ruin it was set to guard, slowing intruders with every muddy strike until they sink and stay.
[reskin] mind tier held: INT stays 6 against "feeble" — the call read this creature as mindless, and the card's 6 is already that dim
[reskin] mind tier held: WIS stays 10 against "ordinary" — the card's 10 is already ordinary
[reskin] mind tier held: CHA stays 4 against "feeble" — the card's 4 is already feeble
[reskin] donor: brute-5-juggernaut -> CR 6
[reskin] seats: action <- "mire-slowing fists" | trait <- "body of packed mud and walking-stones"
[reskin] [path] decides: homebrew (the matcher would have said twist Flesh Golem)
[reskin] named parts: Fists (slot) — the user's words, the engine's numbers
[reskin] named parts landed: 1 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the sentinel" — the call's own answer (kind), built from the name
[reskin] inline form: "the sentinel" — the model's own reading of the name
[reskin] the sheet's declared ask: none — the route call named no mechanic
[reskin] alignment by mind: "Lawful Neutral" -> Unaligned — a Construct the call reads as mindless at INT 6 holds no ethics (owner's ruling, 2026-11-15)
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a mud golem whose fists slow whoever they hit" -> has (mechanical) [asked: on_hit/attack] [askMechanic: snare]
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause; the call rolls unanchored as before
[reskin] idea unanchored: action — "When the sentinel hits with a Fists attack, mire from its knuckles pac" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The sentinel wades through mud, marsh and flooded ruin as if it were o" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 32 of 32 answered; not true of this body: shield-bash, active-toll, random-ray, spew, herd, drain, shell-withdraw, rally, heated-body, absorption, bloodied-burst, resonant-body, spider-climb, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, relic-object, warded-mending, mimicry, gaze-aura, death-burst, kill-denial, hook-rider, life-drain
[reskin] signature idea (action): "When the sentinel hits with a Fists attack, mire from its knuckles packs into the wound and hardens — the target's Speed is halved and it can't take Reactions until the end of its next turn. A creature already slowed this way that is hit again has its Speed reduced to 0 instead, its legs set fast in drying clay." [rider/on_hit/condition] — menu: stunning-strike, charge-push, pounce (+ shelf: leap, throw-retrieve, ground-burst, escalating-dread, terror-pulse, push-prone, thrown-burst-seed, wind-up, second-wind, aggro-curse, self-invisibility, focus, coating, answering-strike)
[reskin] lead by this seat's own clause: action — "snare" from the clause this seat serves, not the sheet's "none"
[reskin] verb gate stands down: action — no template shares a verb, but 2 template(s) whose declared stamps match the idea (on_hit/condition): stunning-strike, pounce; the declared data is the warrant and the call is worth making
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does condition; leading: stunning-strike (on_hit/condition), pounce (on_hit/condition), charge-push (on_hit/movement)
[reskin] classification handed to the fit call: shape=attack when=on_hit
[reskin] word match declined by the call: pounce, charge-push — the key word does not mean the mechanic here
[reskin] closest refused: action — "stunning-strike" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: applies a slowing condition on a hit, escalating to Speed 0 if already)
[reskin] clause already answered: "a mud golem whose fists slow whoever they hit" is carried by "Miring Blow" — the seat read the sheet and declined to write a second row for it
[reskin] seat authored nothing: action — the call was asked to write an action for "When the sentinel hits with a Fists attack, mire from its knuckles pac" and wrote no row of that kind (refused: "Fists" — a rider says what the hit does: a condition, a forced movement, or a curse)
[reskin] seat asked again: action — the first answer was refused ("Fists" — a rider says what the hit does: a condition, a forced movement, or a curse); asking once more with the reason
[reskin] seat answered, but: the call said "When the sentinel hits with a Fists attack, mire from its knuckles packs into the wound and hardens — the target's Speed" is carried by "Drying Clay", and no such row is on this sheet — the clause stays open
[reskin] strike points at its attack: "Drying Clay" makes one Fists attack and adds a Strength save — Multiattack offers it in place of one attack, which is the exchange and the whole limit (owner's ruling, 21 November)
[reskin] seat landed on the second try: action — "Drying Clay" after ""Fists" — a rider says what the hit does: a condition, a forced movement, or a c"
[reskin] value check: "Drying Clay (Recharge 5-6)" EV 25.2 vs floor 0 (one attack of 2) — over the ceiling — gated Recharge 5-6
[reskin] signature authored: no template — the seat wrote it -> Actions/"Drying Clay (Recharge 5-6)" ("null")
[reskin] signature idea (trait): "The sentinel wades through mud, marsh and flooded ruin as if it were open ground, and after each of its turns the churned silt it leaves behind is difficult terrain for every other creature until the end of the encounter." [trait/always/movement] [family: zone] — menu: false-appearance, adhesive, phobia, terrain-walk, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura (+ shelf: weapon-lodge)
[reskin] composed candidates on the menu: trait — composed:zone:terrain (the zone family's options, built before the call looks)
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does movement; leading: terrain-walk (always/movement), relentless-pursuit (always/movement), bound (always/movement)
[reskin] keys would have bound: trait — terrain-walk (mud)
[reskin] classification handed to the fit call: shape=attack when=on_hit
[reskin] word match declined by the call: terrain-walk, relentless-pursuit, adhesive, composed:zone:terrain — the key word does not mean the mechanic here
[reskin] closest refused: trait — "composed:zone:terrain" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: applies a Speed-reducing condition to a target the creature's Fists hi)
[reskin] seat answered, but: the call said "The sentinel wades through mud, marsh and flooded ruin as if it were open ground, and after each of its turns the churne" is carried by "Sunken Footfall", and no such row is on this sheet — the clause stays open
[reskin] strike points at its attack: "Sunken Footfall" makes one Fists attack and adds a Strength save — Multiattack offers it in place of one attack, which is the exchange and the whole limit (owner's ruling, 21 November)
[reskin] free signature row: "Sunken Footfall" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] trait declined — the name is taken: "Sunken Footfall" already names a row on this sheet and there is no other name for it (it carries no template name); the engine will not mint one, so the row leaves and the fallback stands in
[reskin] weapons answered: Mudfist = none
[reskin] languages by body: a trap-line Construct with no voice in the concept
[reskin] absorption dropped: "Lightning Absorption" — the concept names no energy, so the chassis's organ has no warrant (a timber ram does not eat lightning; critic 2026-10-30)
[reskin] dead name still carried — "Lightning Absorption" names a row that is still on the sheet; no sweep
[reskin] immunities stamped for type: Construct -> Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned
[reskin] name-canon stands down: the path answered homebrew on "a mud golem whose fists slow whoever the" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] multiattack replacement clause: It can replace one attack with a use of Drying Clay (Recharge 5-6).
[reskin] free-row budget by card size: CR 6 sits in band 6-9, where print runs 3-5 rows (p20-p90, Multiattack excluded); this card already carries 5 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] ask vs row MISMATCH: "a mud golem whose fists slow whoever they hit" -> "Fists" — trigger: asked on_hit, row reads at_will
[reskin] sheet lint: citation-gate-mismatch: Multiattack: cites "Drying Clay", which is gated (Recharge 5-6), without "if available"
[reskin] lint: duplicate-entry: Actions/Sunken Footfall: identical text to "Drying Clay (Recharge 5-6)" — two names, one ability; rewrite this entry into something distinct | citation-gate-mismatch: Multiattack: cites "Drying Clay", which is gated (Recharge 5-6), without "if available"
[reskin] audit: [Sunken Footfall: Sunken Footfall is a verbatim dup…ained condition until the end of its next turn."), Fists: The GM asked for fists that slow whoever th…slow. (about: "22 (4d8 + 4) Bludgeoning damage."), Drying Clay (Recharge 5-6): The fiction of clay ha…ained condition until the end of its next turn.")]
[reskin] audit defect: Actions/"Sunken Footfall" [model-written] high misnamed — Sunken Footfall is a verbatim duplicate of Drying Clay, giving the block two differently named rows that do the identical thing and making the second row's name promise a distinct mechanic it never delivers. — Replace Sunken Footfall with a genuinely distinct action or fold it into Drying Clay rather than repeating the same attack-plus-Restrained text. (about: "The sentinel makes one Fists attack. If it hits a creature, that creature is subjected to the following effect. *Strength Saving Throw*: DC 14. *Failure:* The target has the Restrained condition until the end of its next turn.")
[reskin] audit defect: Actions/"Fists" [model-written] high undelivered — The GM asked for fists that slow whoever they hit, but Fists deal plain Bludgeoning damage with no Speed reduction or slowing rider, so the central requested payload is absent. — Add a slowing effect (e.g., Speed reduction) to the Fists hit, so the fists deliver the requested slow. (about: "22 (4d8 + 4) Bludgeoning damage.")
[reskin] audit defect: Actions/"Drying Clay" [model-written] medium other — The fiction of clay hardening into a slow is delivered as full Restrained (Speed 0) rather than a slow, which contradicts the requested slow effect and makes any later Speed reduction on the same body moot. — Express the hardening as a Speed reduction rather than Restrained, so it reads as slowing. (about: "The target has the Restrained condition until the end of its next turn.")
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] multiattack citation synced: "Multiattack" cites each row as the row is named — a gated row reads "if available" as print writes it, an ungated row reads bare
[reskin] sheet lint re-read at ship: 1 finding(s) stored before the audit and the derivation, 0 on the finished sheet
[reskin] done: "Siltwrought Sentinel" — donor brute-5-juggernaut, CR 6
[reskin] ledger: 1 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 1 mismatch, 0 open
```

---

## 06-venomfang-stalker

## 06. Venomfang Stalker — CR 2

**Input:** `a giant spider whose venom slows on a hit`
**Donor:** skirmisher-1 -> CR 2
**Signature:** library

### Block
```
Venomfang Stalker

Large Beast, Unaligned

AC 14
Initiative +3 (13)

HP 26 (4d10 + 4)

Speed 30 ft., Climb 30 ft.

MOD
SAVE
STR
14
+2
+2
INT
2
-4
-4
MOD
SAVE
DEX
16
+3
+3
WIS
11
+0
+0
MOD
SAVE
CON
12
+1
+1
CHA
4
-3
-3

Skills Perception +4, Stealth +7

Senses darkvision 60 ft.; Passive Perception 14

Languages None

CR 2 (XP 450; PB +2)

Traits

Spider Climb. The stalker can climb difficult surfaces, including along ceilings, without needing to make an ability check.

Web Walker. The stalker ignores movement restrictions caused by webs, and it knows the location of any other creature in contact with the same web.

Actions

Bite. Melee Attack Roll: +5, reach 5 ft. 7 (1d8 + 3) Piercing damage plus 7 (2d6) Poison damage.

Numbing Venom. The stalker makes one Bite attack. If it hits a creature, that creature is subjected to the following effect. Strength Saving Throw: DC 13. Failure: The target has the Restrained condition until the end of its next turn.

Web (Recharge 5-6). Dexterity Saving Throw: DC 13, one creature the stalker can see within 60 feet. Failure: The target has the Restrained condition until the web is destroyed (AC 10; HP 5; Vulnerability to Fire damage; Immunity to Poison and Psychic damage).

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

### Trace
```
[path] twist — Giant Spider (is) — "a giant spider" (call)
[route] skirmisher type=Beast mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | skirmisher: ✓ ("venom slows on a hit") | skirmisher: no line key in the words — the model's read of its quote
[concept] hints: spider→canon ✓ ("giant spider whose venom slows")
[concept] resolve: archetype=skirmisher type=Beast typeFrom=the route call themes=venomous/subterranean mind=bestial style=— energy=Poison mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: venom that slows the struck [behavior] | giant chitinous spider body [body] | webs and wallside ambush [behavior]
[concept] identity: A giant spider that stalks at the edge of torchlight, waiting for a single opening; its first bite drives venom into the wound that drags at muscle and reflex, turning a quick step into a stagger. It keeps pace with the slowed victim, darting in to nip at heels and herding them toward dense webbing or uneven ground, never committing while the prey can still lunge. If bloodied or faced with a foe that shrugs off the venom, it scrambles up stone and timber and retreats to the shadows rather than fight to the death.
[concept] lore: The sluggish venom of this giant spider is prized by hunters and poisoners, who bait traps with its own webbing to draw the creature out; it wants only a warm meal and a dark, cramped place to store the husks.
[reskin] print canon defenses: HP 45 -> 26, AC 15 -> 14 — the Giant Spider's at its own CR (a kobold sat at 21 HP where print is 7, critic form-ten 2026-10-01)
[reskin] print canon array: STR 14, DEX 16, CON 12, INT 2, WIS 11, CHA 4 — the Giant Spider's at its own CR; attack +5 -> +5, DC 13 (print's)
[reskin] donor: skirmisher-1 -> CR 2
[reskin] seats: action <- "venom that slows the struck" | trait <- "giant chitinous spider body"
[reskin] [path] decides: twist on the Giant Spider (the matcher agrees)
[reskin] print canon: "a giant spider whose venom slows on a hit" heads on the Giant Spider — print's rows ride along; the seat stays
[reskin] claim gate: CR 2 but a Beast body — the trait seat stays open (print: a material body carries a trait at every tier)
[reskin] ranged row off: Ranged Attack — this body is not a thrower, a caster, artillery, or a giant, and the concept claims no ranged mode (print: a claw-and-bite body has no ranged row)
[reskin] class kit: none — the twist path takes no class kit
[reskin] inline declared: "the stalker" — the call's own answer (kind), built from the name
[reskin] inline form: "the stalker" — the model's own reading of the name
[reskin] the sheet's declared ask: snare — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a giant spider whose venom slows on a hit" -> has (descriptive), head
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (1 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "The stalker's bite delivers a numbing venom that stiffens the joints a" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The stalker's chitinous legs end in hooked claws that let it cling to " names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 32 of 32 answered; not true of this body: gaze-single, shield-bash, snare-bolt, blink, phase-slip, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, terrain-walk, aberrant-ground, faultless-tracker, energy-aura, noxious-aura, uncanny-sense, marking-light, relic-object, warded-mending, mimicry, gaze-aura, blurred-form, death-burst, life-drain
[reskin] signature idea (action): "The stalker's bite delivers a numbing venom that stiffens the joints and dulls the reflexes. On a hit, the target must succeed on a Constitution saving throw or be Slowed until the end of its next turn, as its limbs grow heavy and unresponsive." [rider/on_hit/condition] [family: mark] — menu: contagion, charge-push, hook-rider, pounce, isolation, charge (+ shelf: trample, snare, lure, spew, sensory-strike, disarm, thrown-burst-seed, delayed-brand, rampage, patient-defense, second-wind, aggro-curse, self-invisibility, focus, feint-slip, coating, riposte, answering-strike)
[reskin] composed candidates: none action — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does condition; leading: contagion (on_hit/condition), pounce (on_hit/condition), charge-push (on_hit/movement)
[reskin] keys would have bound: action — delayed-brand, coating (venom)
[reskin] word match declined by the call: contagion, pounce, hook-rider — the key word does not mean the mechanic here
[reskin] closest refused: action — "contagion" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: on a hit, a failed Constitution save inflicts Slowed until the end of )
[reskin] seat answered, but: the call said "The stalker's bite delivers a numbing venom that stiffens the joints and dulls the reflexes. On a hit, the target must s" is carried by "Numbing Venom", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: action — the call was asked to write an action for "The stalker's bite delivers a numbing venom that stiffens the joints a" and wrote no row of that kind (refused: "Numbing Venom" — a strike says what the failed save costs: a condition, a forced movement, or a curse)
[reskin] seat asked again: action — the first answer was refused ("Numbing Venom" — a strike says what the failed save costs: a condition, a forced movement, or a curse); asking once more with the reason
[reskin] seat answered, but: the call said "The stalker's bite delivers a numbing venom that stiffens the joints and dulls the reflexes. On a hit, the target must s" is carried by "Numbing Venom", and no such row is on this sheet — the clause stays open
[reskin] strike points at its attack: "Numbing Venom" makes one Bite attack and adds a Constitution save — Multiattack offers it in place of one attack, which is the exchange and the whole limit (owner's ruling, 21 November)
[reskin] seat landed on the second try: action — "Numbing Venom" after ""Numbing Venom" — a strike says what the failed save costs: a condition, a force"
[reskin] seat takes its clause: "Numbing Venom" is HANDED "whose venom slows on a hit" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature authored: no template — the seat wrote it -> Actions/"Numbing Venom" ("null")
[reskin] signature idea (trait): "The stalker's chitinous legs end in hooked claws that let it cling to sheer surfaces and hang inverted from ceilings, waiting in perfect stillness for prey to pass beneath." [trait/always/movement] [family: breach] — menu: adhesive, spider-climb, phobia, web-walker, bloodied-fury, blood-frenzy, pack-tactics, berserk, shielded-mind, evasion, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura, assassinate, kill-denial
[reskin] composed candidates: none trait — the breach family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does movement; leading: spider-climb (always/movement), web-walker (always/movement), relentless-pursuit (always/movement)
[reskin] keys would have bound: trait — spider-climb, web-walker (spider)
[reskin] word match declined by the call: spider-climb, web-walker, relentless-pursuit, bound, adhesive, phobia, bloodied-fury, blood-frenzy, pack-tactics, berserk, shielded-mind, evasion, undead-fortitude, assassinate, kill-denial, truth-aura, fear-aura — the key word does not mean the mechanic here
[reskin] closest refused: trait — "adhesive" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: on a hit, the struck creature's speed is reduced until the end of its )
[reskin] seat answered, but: the call said "The stalker's chitinous legs end in hooked claws that let it cling to sheer surfaces and hang inverted from ceilings, wa" is carried by "Bite", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: trait — the call was asked to write a trait for "The stalker's chitinous legs end in hooked claws that let it cling to " and wrote no row of that kind (refused: "Bite" — a rider says what the hit does: a condition, a forced movement, or a curse)
[reskin] seat asked again: trait — the first answer was refused ("Bite" — a rider says what the hit does: a condition, a forced movement, or a curse); asking once more with the reason
[reskin] seat answered, but: the call said "The stalker's chitinous legs end in hooked claws that let it cling to sheer surfaces and hang inverted from ceilings, wa" is carried by "Hooked Talons", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: trait — the call was asked to write a trait for "The stalker's chitinous legs end in hooked claws that let it cling to " and wrote no row of that kind (refused: "Hooked Talons" — a strike says what the failed save costs: a condition, a forced movement, or a curse)
[reskin] seat refused twice: trait — first: "Bite" — a rider says what the hit does: a condition, a forced movement, or a curse; second: "Hooked Talons" — a strike says what the failed save costs: a condition, a forced movement; the seat stays empty
[reskin] decline reason: trait — the call answered none and names it "no_fit" — the GM's words key spider-climb, web-walker, which the pool did not offer for this idea's declared trigger (since 2026-10-27 the keys rank and gate but no longer inject)
[reskin] key match declined: trait — "spider-climb" is keyed by the GM's spider and was on the call's menu, which the call read as a collision, not the mechanic; since 2026-10-26 the words no longer seat it first — the idea's stamps order the menu — so this records a decline, not an overruled nomination
[reskin] signature miss: trait — "The stalker's chitinous legs end in hooked claws that let it cling to sheer surfaces and hang inverted from ceilings, waiting in perfect stillness for prey to pass beneath." [trait/always/movement] — the model found no template that holds it (offered: spider-climb, web-walker, relentless-pursuit, bound, adhesive, phobia, bloodied-fury, blood-frenzy, pack-tactics, berserk, shielded-mind, evasion, undead-fortitude, assassinate, kill-denial, truth-aura, fear-aura)
[reskin] concept-first trait skipped: spider-climb — the call read its match as a collision (the word is a modifier, or the sheet already answers it)
[reskin] concept-first trait skipped: web-walker — the call read its match as a collision (the word is a modifier, or the sheet already answers it)
[reskin] weapons answered: Bite = none
[reskin] speed by concept: added Climb 30 ft. — the concept's movement set decides
[reskin] print canon multiattack: "The stalker makes two Bite attacks." leaves — the Giant Spider makes ONE attack at its own CR (print names no Multiattack) and the sheet carries print's own row numbers
[reskin] languages held: None stands — INT 2 on a Beast speaks nothing, whatever the mind read said
[reskin] print canon saves: proficient in nothing — the Giant Spider's own set, at this sheet's stats and PB 2 (changed DEX)
[reskin] print canon skills: "Perception +2, Stealth +5" -> "Perception +4, Stealth +7" — the Giant Spider's own skills, each derived from this sheet's stat and PB
[reskin] name-canon trait stamped: Spider Climb (the name says so; print says what it does)
[reskin] print canon trait: Spider Climb — print's text replaces the chassis's (the Troll regenerates 15, not the chassis's 10 — critic's audit 2026-10-02)
[reskin] print canon trait: Web Walker — "a giant spider whose venom slows on a hit" is the Giant Spider (print's own row)
[reskin] print canon: chassis row leaves — Bonus Actions/"Fleet Agility" is the seat's, not the Giant Spider's
[reskin] print canon: chassis row leaves — Traits/"Skittering Steps" is the seat's, not the Giant Spider's
[reskin] print canon row: Actions/Web (Recharge 5-6) — the Giant Spider's own
[reskin] free-row budget by card size: CR 2 sits in band 0-2, where print runs 1-4 rows (p20-p90, Multiattack excluded); this card already carries 5 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] save re-derived after a retype: Actions/Numbing Venom — a Constitution save for a condition the row IMPOSES, which calls for Strength or Dexterity (A2: a condition the row merely requires does not pick the stat)
[reskin] typed change asked: 0 kept, 1 refused
[reskin] typed change refused: damage_type Bite to Poison «venom slows on a hit» — the quote does not name the damage type
[reskin] lint: spell-name-collision: "Web" is an SRD spell name on a non-spell entry — rename it
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] audit: [Numbing Venom: The GM asked for venom that slows o…ained condition until the end of its next turn."), Numbing Venom: The row makes an entire Bite attack… creature is subjected to the following effect."), Numbing Venom: The action costs the stalker's whol…te. (about: "The stalker makes one Bite attack.")]
[reskin] audit defect: Actions/"Numbing Venom" [model-written] high undelivered — The GM asked for venom that slows on a hit, but Restrained is a hard crowd-control lockdown, not a slow, so the name and the ask describe a different effect than the row delivers. — Replace the Restrained condition with a Speed reduction (or Slowed-style effect) delivered on the Bite hit, keeping the save and duration. (about: "The target has the Restrained condition until the end of its next turn.")
[reskin] audit defect: Actions/"Numbing Venom" [model-written] medium other — The row makes an entire Bite attack (including full piercing plus poison damage) and then adds a free Restrained on top, so the venom is not a layered rider but a second full attack with hard CC and no counterplay separate from the attack roll. — Frame it as a rider on a single Bite attack rather than its own attack-plus-save sequence. (about: "If it hits a creature, that creature is subjected to the following effect.")
[reskin] audit defect: Actions/"Numbing Venom" [model-written] low other — The action costs the stalker's whole action to make a Bite attack, but it does not state an attack roll or range itself, leaving the GM to infer it duplicates the Bite entry rather than resolving as written. — State explicitly that it makes a Bite attack using the Bite entry's attack roll and reach, or make the venom a rider appended to Bite. (about: "The stalker makes one Bite attack.")
[reskin] [gap] on a hit, the struck creature's speed is reduced until the end of its next turn — "The stalker's chitinous legs end in hooked claws that let it cling to sheer surfaces and hang inverted from ceilings, waiting in perfect stillness for prey to pass beneath." — Venomfang Stalker [seat: trait [trait/always/movement]] (closest offered: adhesive) [effect: movement] [menu: spider-climb web-walker relentless-pursuit bound adhesive phobia bloodied-fury blood-frenzy pack-tactics berserk shielded-mind evasion undead-fortitude assassinate kill-denial truth-aura fear-aura] [same-cell unoffered: blink terrain-walk aberrant-ground earth-glide tunneler self-invisibility rally focus feint-slip phase-slip] [same-seat rejected: false-appearance:body-verdict terrain-walk:body-verdict aberrant-ground:body-verdict faultless-tracker:body-verdict death-restoration:cr-range uncanny-sense:body-verdict earth-glide:movement tunneler:movement marking-light:body-verdict sealed-body:role relic-object:body-verdict guarded-stance:cr-range mimicry:body-verdict blurred-form:body-verdict death-burst:body-verdict] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path twist
[reskin] done: "Venomfang Stalker" — donor skirmisher-1, CR 2
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
```

---

## 07-widowroot-constrictor

## 07. Widowroot Constrictor — CR 4

**Input:** `a constrictor vine that crushes whatever it holds each turn`
**Donor:** brute-5-grappler -> CR 4
**Signature:** library

### Block
```
Widowroot Constrictor

Medium Plant, Unaligned

AC 14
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
10
+0
+0

Skills Athletics +6, Perception +4

Senses tremorsense 30 ft.; Passive Perception 14

Languages None

CR 4 (XP 1,100; PB +2)

Traits

Deadfall Ambush. While in an area of vegetation and motionless, the constrictor has Advantage on Dexterity (Stealth) checks to hide, and creatures have Disadvantage on Wisdom (Perception) checks to notice it before it moves.

Actions

Multiattack. The constrictor makes two Coil attacks. It can replace one attack with a use of Spine Shove.

Coil. Melee Attack Roll: +6, reach 5 ft. 8 (1d8 + 4) Bludgeoning damage plus 6 (1d12) Poison damage. If the target is a Large or smaller creature, it has the Grappled condition (escape DC 14). While Grappled, the target has the Restrained condition.

Spine Shove. The constrictor makes one Coil attack. If it hits a creature, that creature is subjected to the following effect. Strength Saving Throw: DC 13. Failure: The target has the Prone condition, and the target is pushed up to 10 feet straight away from the creature.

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

### Trace
```
[path] homebrew — "a constrictor vine that crushes whatever it holds each turn" (call)
[route] brute-grappler type=Plant mechanics=grapple, engulf — casts: the call reads no worked magic here | hold_shape: grip on the GM's own words "crushes whatever it holds each turn" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-grappler: ✓ ("crushes whatever it holds each turn") | brute-grappler: key "holds" (class verb)
[concept] hints: grappler→style ✓ ("crushes whatever it holds each turn")
[concept] resolve: archetype=brute type=Plant typeFrom=the route call themes=verdant/grasping mind=mindless style=grappler energy=Poison mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: grapple, engulf
[concept] signature elements: coils that crush every turn they hold [behavior] | thorned vine body masquerading as undergrowth [body] | toxic sap-slick barbs [aura]
[concept] identity: The constrictor vine lies coiled and low among the brush, indistinguishable from harmless greenery until prey wanders within reach, then it snaps shut around a limb or torso and begins to squeeze. Every round it holds a victim, it tightens incrementally, crushing bone and breath from a target that is already firmly caught rather than striking anew. It shows no fear and no negotiation — once something is in its coils it will keep tightening until the meat stops moving, then drag the body down into the leaf litter to slowly rot into its roots.
[concept] lore: A constrictor vine grows from a seed planted where something died in the undergrowth, and it hunts only to feed its buried root-ball the slow decay of what it crushes.
[reskin] mind tier held: INT stays 4 against "feeble" — the call read this creature as mindless, and the card's 4 is already that dim
[reskin] mind tier: WIS 10 -> 15 — the call read this creature as capable at CR 4
[reskin] mind tier: CHA 4 -> 10 — the call read this creature as ordinary at CR 4
[reskin] donor: brute-5-grappler -> CR 4
[reskin] seats: package <- "thorned vine body masquerading as undergrowth"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] engulf engine: Cocoon — the body's own verb
[reskin] engine interior scaled — CR 4 sits below the brute-5-grappler seat
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the constrictor" — the call's own answer (kind), built from the name
[reskin] inline form: "the constrictor" — the model's own reading of the name
[reskin] the sheet's declared ask: grapple — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a constrictor vine" -> has (descriptive), head | "crushes whatever it holds each turn" -> has (mechanical) [asked: start_of_turn/at_will/attack] [askMechanic: grapple]
[reskin] answered by the chassis: "crushes whatever it holds each turn" asks grapple and "Coil" already carries it (declared imposes) — no row is requested for it, and the row now carries the GM's words
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (1 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "When a creature fails a saving throw against the constrictor's Coil, t" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The Widowroot Constrictor's thorned vine body is indistinguishable fro" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 32 of 32 answered; not true of this body: shield-bash, active-toll, random-ray, spew, herd, drain, shell-withdraw, rally, heated-body, absorption, bloodied-burst, resonant-body, adhesive, terrain-walk, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, death-burst, kill-denial, life-drain
[reskin] engulf engine withheld: Bonus Actions/"Cocoon" leaves — the route call read this creature's hold as grip, not contain; the grapple stands and citations of the row are swept
[reskin] menu pruned: action — push-prone, exploiter (the sheet cannot render them)
[reskin] signature idea (action): "When a creature fails a saving throw against the constrictor's Coil, the constrictor can writhe its thorned body in a sudden, whip-like snap, hurling the creature away from it. The creature is thrown a short distance and lands Prone in the undergrowth." [action/save/movement] [family: sentinel] — menu: condition-payoff, ground-burst, escalating-dread, terror-pulse, thrown-burst-seed, wind-up, pull-through, slow-bolt, disarm (+ shelf: second-wind, aggro-curse, self-invisibility, focus, coating, answering-strike, charge-push, pounce)
[reskin] composed candidates: none action — the sentinel family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — grapple: pull-through
[reskin] menu ordered by the idea's stamps: action — idea fires save/does movement; leading: pull-through (save/movement), slow-bolt (save/movement), disarm (save/movement)
[reskin] keys would have bound: action — condition-payoff (crush)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=attack when=start_of_turn often=at_will
[reskin] word match declined by the call: pull-through, slow-bolt, disarm — the key word does not mean the mechanic here
[reskin] closest refused: action — "condition-payoff" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: recurring damage to each creature it is grappling at the start of its )
[reskin] seat answered, but: the call said "When a creature fails a saving throw against the constrictor's Coil, the constrictor can writhe its thorned body in a su" is carried by "Coil Toss", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: action — the call was asked to write an action for "When a creature fails a saving throw against the constrictor's Coil, t" and wrote no row of that kind
[reskin] seat asked again: action — the first answer was refused (you wrote no row of the kind asked for (an action)); asking once more with the reason
[reskin] seat answered, but: the call said "When a creature fails a saving throw against the constrictor's Coil, the constrictor can writhe its thorned body in a su" is carried by "Thornwhip Fling", and no such row is on this sheet — the clause stays open
[reskin] strike points at its attack: "Thornwhip Fling" makes one Coil attack and adds a Strength save — Multiattack offers it in place of one attack, which is the exchange and the whole limit (owner's ruling, 21 November)
[reskin] seat landed on the second try: action — "Thornwhip Fling" after "you wrote no row of the kind asked for (an action)"
[reskin] value check: "Thornwhip Fling" EV 11 vs floor 0 (one attack of 2) — worth the trade
[reskin] signature authored: no template — the seat wrote it -> Actions/"Thornwhip Fling" ("null")
[reskin] signature idea (trait): "The Widowroot Constrictor's thorned vine body is indistinguishable from ordinary undergrowth when it holds still. It has advantage on Dexterity (Stealth) checks made to hide in areas of vegetation, and creatures have disadvantage on Wisdom (Perception) checks to notice it before it moves." [trait/always/defense] [family: mark] — menu: false-appearance, spider-climb, phobia, bloodied-fury, blood-frenzy, pack-tactics, uncanny-sense, berserk, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura, evasion, guarded-stance (+ shelf: weapon-lodge)
[reskin] composed candidates: none trait — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does defense; leading: false-appearance (always/defense), bloodied-fury (always/defense), uncanny-sense (always/defense)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=attack when=start_of_turn often=at_will
[reskin] word match declined by the call: false-appearance — the key word does not mean the mechanic here
[reskin] closest refused: trait — "false-appearance" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: deals recurring damage to the creature it is holding at the start of e)
[reskin] seat answered, but: the call said "The Widowroot Constrictor's thorned vine body is indistinguishable from ordinary undergrowth when it holds still. It has" is carried by "Deadfall Ambush", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("deals recurring damage to the creature it is holding at the start of e") and wrote a trait instead: "Deadfall Ambush" -> Traits. While in an area of vegetation and motionless, the constrictor has Advantage on Dexterity (Stealth) checks to hide, and 
[reskin] authored row numbers: "Deadfall Ambush" — the call declared 0 number(s) promised
[reskin] free signature row: "Deadfall Ambush" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Deadfall Ambush" ("The Widowroot Constrictor's thorned vine body is indistinguishable from ordinary undergrowth when it holds still. It has advantage on Dexterity (Stealth) checks [authored: the catalog held no shape for it]")
[reskin] weapons answered: Coil = none
[reskin] speed by concept: added Climb 30 ft. — the concept's movement set decides
[reskin] languages held: None stands — INT 4 on a Plant speaks nothing, whatever the mind read said
[reskin] name-canon stands down: the path answered homebrew on "a constrictor vine that crushes whatever" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] multiattack replacement clause: It can replace one attack with a use of Thornwhip Fling.
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Deadfall Ambush" [no template]
[reskin] ask vs row MISMATCH: "crushes whatever it holds each turn" -> "Coil" — trigger: asked start_of_turn, row reads at_will
[reskin] lint: 0 findings
[reskin] element claim revoked: "Deadfall Ambush" claims "coils that crush every turn they hold" but the audit judged that nothing in the row carries it; the name advertises nothing, so the row stands as decoration
[reskin] sameness: 1 of 1 free row(s) express nothing their rules carry — counted as decoration ("Deadfall Ambush")
[reskin] audit: [Thornwhip Fling: The row is named for a thornwhip … creature is subjected to the following effect."), Thornwhip Fling: The typical target of this row is… up to 10 feet straight away from the creature."), Thornwhip Fling: A thornwhip is a lashing tendril …reels. (about: "straight away from the creature")]
[reskin] audit rename: "Thornwhip Fling" -> "Spine Shove"
[reskin] clause unresolved: "Deadfall Ambush" carries "The Widowroot Constrictor's thorned vine body is indisti", which matches no clause on the sheet — no coverage credit by id
[reskin] signature tally: 1 seat(s) -> 0 shape(s) on the sheet · 0 expressed, 1 decoration, 1 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] done: "Widowroot Constrictor" — donor brute-5-grappler, CR 4
[reskin] ledger: 1 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 1 mismatch, 0 open
```

---

## 08-abyssal-sucker-squid

## 08. Abyssal Sucker-Squid — CR 7

**Input:** `a giant squid that squeezes grappled sailors every round`
**Donor:** brute-5-grappler -> CR 7
**Signature:** dropped

### Block
```
Abyssal Sucker-Squid

Huge Beast, Unaligned

AC 14
Initiative -1 (9)

HP 133 (14d12 + 42)

Speed 30 ft., Swim 30 ft.

MOD
SAVE
STR
18
+4
+7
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

Skills Athletics +7, Perception +5

Senses darkvision 120 ft.; Passive Perception 15

Languages None

CR 7 (XP 2,900; PB +3)

Traits

Coiling Arms. While the sucker-squid has a creature Grappled, the sucker-squid moves at its full Speed while dragging the Grappled creature with it, and the Grappled creature takes 13 (3d8) Piercing damage at the start of each of the sucker-squid's turns as the hooked arms bite and wind tighter.

Actions

Multiattack. The sucker-squid makes two Tentacle attacks.

Tentacle. Melee Attack Roll: +7, reach 10 ft. 26 (5d8 + 4) Bludgeoning damage. If the target is a Large or smaller creature, it has the Grappled condition (escape DC 15). While Grappled, the target has the Restrained condition.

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

### Trace
```
[path] homebrew — "a giant squid that squeezes grappled sailors every round" (call)
[route] brute-grappler type=Beast mechanics=grapple, engulf — casts: the call reads no worked magic here | hold_shape: reach on the GM's own words "squeezes grappled sailors" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-grappler: ✓ ("squeezes grappled sailors every round") | brute-grappler: no line key in the words — the model's read of its quote
[concept] resolve: archetype=brute type=Beast typeFrom=the route call themes=aquatic/grasping mind=bestial style=grappler energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: grapple, engulf
[concept] signature elements: squeezing grappled prey each round [behavior] | eight hooked sucker-lined arms and two long feeding tentacles [body] | ink cloud escape [aura]
[concept] identity: A giant squid drifts in with the current, then lashes out with two long feeding tentacles to hook and haul a sailor within reach of its eight arms, clamping a ring of hooked suckers onto flesh so each round of constriction grinds and tears. Once it has a hold it does not let go to bite — it holds its catch tight against its mantle and squeezes while dragging it toward the beak, and against a true threat it retreats behind an ink cloud rather than fight in the open. It is a patient ambush hunter that treats grappling as a possession, but it will abandon a caught meal and flee when badly hurt.
[concept] lore: These deep-water hunters shadow the warm underbelly-currents beneath reef shelves and shipwrecks, seizing anything that bleeds into the water and crushing it until the struggling stops.
[reskin] mind tier held: INT stays 4 against "ordinary" — the call read this creature as bestial, so only "feeble" could lower its INT
[reskin] mind tier held: CHA stays 4 against "feeble" — the card's 4 is already feeble
[reskin] mind tier: WIS 10 -> 15 — the call read this creature as capable at CR 7
[reskin] donor: brute-5-grappler -> CR 7
[reskin] seats: action <- "squeezing grappled prey each round" | trait <- "eight hooked sucker-lined arms and two long feeding tentacles"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] engulf engine: Smother — the body's own verb
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the sucker-squid" — the call's own answer (kind), built from the name
[reskin] inline form: "the sucker-squid" — the model's own reading of the name
[reskin] the sheet's declared ask: grapple — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a giant squid" -> has (descriptive), head | "squeezes grappled sailors every round" -> has (mechanical) [asked: start_of_turn/at_will/condition] [askMechanic: grapple]
[reskin] answered by the chassis: "squeezes grappled sailors every round" asks grapple and "Tentacle" already carries it (declared imposes) — no row is requested for it, and the row now carries the GM's words
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (1 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "When a creature grappled by the sucker-squid tries to tear free, the s" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The sucker-squid's eight hooked arms wind and coil around a grappled f" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 32 of 32 answered; not true of this body: shield-bash, active-toll, random-ray, herd, drain, shell-withdraw, rally, coating, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, terrain-walk, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, death-burst, kill-denial, life-drain
[reskin] engulf engine withheld: Bonus Actions/"Smother" leaves — the route call read this creature's hold as reach, not contain; the grapple stands and citations of the row are swept
[reskin] menu pruned: action — push-prone, exploiter (the sheet cannot render them)
[reskin] signature idea (action): "When a creature grappled by the sucker-squid tries to tear free, the squid's hooked suckers bite deeper and grind; the target must succeed on a Strength saving throw or gain the Restrained condition for as long as it remains grappled, its escape DC increased by the sucker-squid's proficiency bonus." [action/save/condition] [family: mark] — menu: leap, condition-payoff, hook-drag, ground-burst, spew, escalating-dread, terror-pulse, thrown-burst-seed, wind-up, lure, pacify, sensory-strike, reveal (+ shelf: second-wind, aggro-curse, self-invisibility, focus, answering-strike, stunning-strike, charge-push, hook-rider, pounce)
[reskin] composed candidates: none action — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — grapple: hook-drag, hook-rider
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: hook-drag (save/movement), hook-rider (on_hit/movement), escalating-dread (save/condition)
[reskin] keys would have bound: action — hook-drag (grapple)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=condition when=start_of_turn often=at_will
[reskin] word match declined by the call: hook-drag, hook-rider, condition-payoff, ground-burst — the key word does not mean the mechanic here
[reskin] closest refused: action — "pacify" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: a save triggered only when the already-grappled creature tries to esca)
[reskin] seat answered, but: the call said "When a creature grappled by the sucker-squid tries to tear free, the squid's hooked suckers bite deeper and grind; the t" is carried by "Suckers Grind Deeper", and no such row is on this sheet — the clause stays open
[reskin] seat authoring refused: action — the authored row re-imposes Restrained, which this sheet's own attack row already applies; that fiction belongs in the attack's rider and the nearest template stands in
[reskin] seat asked again: action — the first answer was refused (the row re-imposes a condition this sheet's own attack already applies); asking once more with the reason
[reskin] seat answered, but: the call said "When a creature grappled by the sucker-squid tries to tear free, the squid's hooked suckers bite deeper and grind; the t" is carried by "Suckers Grind Deeper", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: action — the call was asked to write an action for "When a creature grappled by the sucker-squid tries to tear free, the s" and wrote no row of that kind
[reskin] seat refused twice: action — first: the row re-imposes a condition this sheet's own attack already applies; second: you wrote no row of the kind asked for (an action); the seat stays empty
[reskin] decline reason: action — the call answered none and names it "no_fit" — the GM's words key hook-drag, which the pool did not offer for this idea's declared trigger (since 2026-10-27 the keys rank and gate but no longer inject)
[reskin] key match declined: action — "hook-drag" is keyed by the GM's grapple and was on the call's menu, which the call read as a collision, not the mechanic; since 2026-10-26 the words no longer seat it first — the idea's stamps order the menu — so this records a decline, not an overruled nomination
[reskin] signature miss: action — "When a creature grappled by the sucker-squid tries to tear free, the squid's hooked suckers bite deeper and grind; the target must succeed on a Strength saving throw or gain the Restrained condition for as long as it remains grappled, its escape DC increased by the sucker-squid's proficiency bonus." [action/save/condition] — the model found no template that holds it (offered: hook-drag, hook-rider, escalating-dread, terror-pulse, lure, pacify, sensory-strike, reveal, leap, condition-payoff, ground-burst, spew, thrown-burst-seed, wind-up)
[reskin] signature seat empty — no template held the idea and the seat wrote no row; nothing stands in (owner, 2026-11-23)
[reskin] signature idea (trait): "The sucker-squid's eight hooked arms wind and coil around a grappled foe, and it can drag a grappled creature with it without spending extra movement, hauling its catch along the seabed or through the water." [trait/always/movement] [family: drag] — menu: adhesive, spider-climb, phobia, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura (+ shelf: weapon-lodge)
[reskin] verb gate stands down: trait — no template shares a verb, but 3 template(s) whose declared stamps match the idea (always/movement): spider-climb, relentless-pursuit, bound; the declared data is the warrant and the call is worth making
[reskin] composed candidates: none trait — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: trait — grapple: adhesive
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does movement; leading: adhesive (always/condition), spider-climb (always/movement), relentless-pursuit (always/movement)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=condition when=start_of_turn often=at_will
[reskin] word match declined by the call: spider-climb, relentless-pursuit, bound, phobia, blood-frenzy, bloodied-fury, pack-tactics, berserk, truth-aura, fear-aura — the key word does not mean the mechanic here
[reskin] closest refused: trait — "adhesive" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: deals damage each round to a creature it already has grappled)
[reskin] seat answered, but: the call said "The sucker-squid's eight hooked arms wind and coil around a grappled foe, and it can drag a grappled creature with it wi" is carried by "Coiling Arms", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("deals damage each round to a creature it already has grappled") and wrote a trait instead: "Coiling Arms" -> Traits. While the sucker-squid has a creature grappled, the sucker-squid moves at its full speed while dragging the grappled cre
[reskin] authored row numbers: "Coiling Arms" — the call declared 1 number(s) promised
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Coiling Arms" ("The sucker-squid's eight hooked arms wind and coil around a grappled foe, and it can drag a grappled creature with it without spending extra movement, hauling i [authored: the catalog held no shape for it]")
[reskin] weapons answered: Tentacle = none
[reskin] languages held: None stands — INT 4 on a Beast speaks nothing, whatever the mind read said
[reskin] name-canon stands down: the path answered homebrew on "a giant squid that squeezes grappled sai" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] reach follows the body: Actions/"Tentacle" reach 5 → 10 ft. on a Huge body (print's modal reach at that size)
[reskin] free-row budget by card size: CR 7 sits in band 6-9, where print runs 3-5 rows (p20-p90, Multiattack excluded); this card already carries 1 fixed row(s), so the free-row budget is 2 rather than 1 — the card is thin and can afford more
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 2) — "Coiling Arms" [no template]
[reskin] 2024 caps: "Coiling Arms" — a condition or game term shipped lowercase
[reskin] ask vs row MISMATCH: "squeezes grappled sailors every round" -> "Tentacle" — trigger: asked start_of_turn, row reads at_will
[reskin] lint fixed: term-caps — the lint's own deterministic surgery, applied before the gate reads the sheet
[reskin] lint: 0 findings
[reskin] element expressed: Coiling Arms carries "squeezing grappled prey each round" — "the Grappled creature takes 13 (3d8) Piercing damage at the start of each of the"
audit finding below confidence gate: Tentacle A Huge squid uses a 10-foot reach, shorter than its own body, so it cannot plausibly reach or coil a sailor at any distance representative of its arms.
[reskin] audit: [Coiling Arms: This movement is granted as an ongoi…ed while dragging the Grappled creature with it"), Tentacle: The Restrained rider has no exit of its …ppled, the target has the Restrained condition.")]
[reskin] audit defect: Traits/"Coiling Arms" [model-written] high open_ended — This movement is granted as an ongoing state with no action cost, no trigger, and no limit on how often per turn it happens, so the GM has no way to adjudicate when the squid actually moves. — Anchor the drag to a defined action or trigger (such as when it moves on its turn) and state one movement per turn. (about: "While the sucker-squid has a creature Grappled, the sucker-squid moves at its full Speed while dragging the Grappled creature with it")
[reskin] audit defect: Actions/"Tentacle" [catalog] medium open_ended — The Restrained rider has no exit of its own and is written independent of the escape DC, leaving the GM to guess whether escaping the Grapple also ends Restrained or whether a separate check is required. — Tie the Restrained condition to the Grapple and its escape DC so one escape ends both. (about: "While Grappled, the target has the Restrained condition.")
[reskin] clause unresolved: "Coiling Arms" carries "The sucker-squid's eight hooked arms wind and coil aroun", which matches no clause on the sheet — no coverage credit by id
[reskin] [gap] a save triggered only when the already-grappled creature tries to escape, which worsens the Restrained condition and rai — "When a creature grappled by the sucker-squid tries to tear free, the squid's hooked suckers bite deeper and grind; the target must succeed on a Strength saving throw or gain the Restrained condition for as long as it remains grappled, its escape DC increased by the sucker-squid's proficiency bonus." — Abyssal Sucker-Squid [seat: action [action/save/condition]] (closest offered: pacify) [effect: condition] [menu: hook-drag hook-rider escalating-dread terror-pulse lure pacify sensory-strike reveal leap condition-payoff ground-burst spew thrown-burst-seed wind-up] [same-cell unoffered: swallow gaze-single snare seal shield-bash random-ray snare-bolt push-prone exploiter] [same-seat rejected: swallow:hold-shape trample:style thrown-burst:style gaze-single:role snare:role reel:role execute:role seal:role shield-bash:body-verdict active-toll:body-verdict pull-through:role random-ray:body-verdict burrow-ambush:movement obstacle-pull:role snare-bolt:role slow-bolt:role disarm:role herd:body-verdict drain:body-verdict curse-debt:role blighted-ground:role] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path homebrew
[reskin] done: "Abyssal Sucker-Squid" — donor brute-5-grappler, CR 7
[reskin] ledger: 1 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 1 mismatch, 0 open
```

---

## 09-jailer-s-coil

## 09. Jailer's Coil — CR 5

**Input:** `an animated chain that grapples and burns what it holds each turn`
**Donor:** brute-5-grappler -> CR 5
**Signature:** library

### Block
```
Jailer's Coil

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

Immunities Fire, Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned

Senses darkvision 60 ft.; Passive Perception 13

Languages Understands the languages of its creator but can't speak

CR 5 (XP 1,800; PB +3)

Traits

Furnace-Mended Links. Whenever the coil takes Fire damage, the coil regains 9 (2d8) Hit Points.

Actions

Multiattack. The coil makes two Lashing Chain attacks.

Lashing Chain. Melee Attack Roll: +6, reach 5 ft. 12 (2d8 + 3) Bludgeoning damage plus 7 (2d6) Fire damage. If the target is a Large or smaller creature, it has the Grappled condition (escape DC 14). While Grappled, the target has the Restrained condition.

Bonus Actions

Reeling Haul. Constitution Saving Throw: DC 14, one creature within 5 feet. Failure: 21 (6d6) Fire damage.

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

### Trace
```
[path] homebrew — "an animated chain that grapples and burns" (call)
[route] brute-grappler type=Construct mechanics=grapple, engulf — casts: the call reads no worked magic here | hold_shape: reach on the GM's own words "an animated chain that grapples and burn" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-grappler: ✓ ("grapples and burns what it holds each tu") | brute-grappler: key "holds" (class verb)
[concept] hints: grappler→style ✓ ("grapples and burns what it holds")
[concept] resolve: archetype=brute type=Construct typeFrom=the route call themes=forged/grasping mind=mindless style=grappler energy=Fire mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: grapple, engulf
[concept] signature elements: constricting grapple that tightens each turn [behavior] | heat-then-burn on whatever it holds [behavior] | self-animated iron links [body]
[concept] identity: The chain lashes out to snare the nearest warm body, then reels its catch in tight; every round it holds, the links glow and sear, tightening until the victim's armor and flesh both cook. Wounded, it does not flee — it doubles its coils, dragging prey close to shield itself, and burns hotter the more it is struck. It is an instrument with one hunger: to close on something and never open.
[concept] lore: Forged in a long-dead jailer's furnace and strung to seal a cell whose occupant is long gone, the chain still follows its last command — bind and burn what wants out.
[reskin] mind tier held: INT stays 4 against "feeble" — the call read this creature as mindless, and the card's 4 is already that dim
[reskin] mind tier held: WIS stays 10 against "ordinary" — the card's 10 is already ordinary
[reskin] mind tier held: CHA stays 4 against "feeble" — the card's 4 is already feeble
[reskin] donor: brute-5-grappler -> CR 5
[reskin] seats: action <- "heat-then-burn on whatever it holds" | trait <- "self-animated iron links"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] alignment by body: Neutral -> Unaligned — a Construct at INT 4 (print: Oozes 4/4 Unaligned; every Construct at INT 3 or less, 7/7; the first aligned one is the Flesh Golem at INT 6)
[reskin] engulf engine: Cage — the body's own verb
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the coil" — the call's own answer (kind), built from the name
[reskin] inline form: "the coil" — the model's own reading of the name
[reskin] save dc derived: DC 13 -> 14 (8 + PB 3 + the sheet's best 3) — no stat on the sheet reached it
[reskin] the sheet's declared ask: grapple — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "an animated chain" -> has (descriptive), head | "grapples and burns what it holds each turn" -> has (mechanical) [asked: start_of_turn/once_per_turn/attack]
[reskin] open asks handed to the idea call: "grapples and burns what it holds each turn" (1 descriptive head(s) withheld — the call is shown asks, not the creature)
[reskin] idea unanchored: action — "The coil can spend its bonus action to wrench a creature it has Grappl" names none of the 1 open ask(s); it answered "0" and rolls as it did before R7
[reskin] idea unanchored: trait — "The chain is strung to a furnace-command that never dies: whenever the" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 32 of 32 answered; not true of this body: shield-bash, active-toll, random-ray, spew, herd, drain, shell-withdraw, rally, coating, false-appearance, absorption, bloodied-burst, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, noxious-aura, uncanny-sense, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, death-burst, life-drain
[reskin] engulf engine withheld: Bonus Actions/"Cage" leaves — the route call read this creature's hold as reach, not contain; the grapple stands and citations of the row are swept
[reskin] pick: "grapples and burns what it holds each turn" — crushing-hold (exact); kept
[reskin] pick tried in a seat: action — "grapples and burns what it holds each turn" -> crushing-hold
[reskin] signature idea (action): "grapples and burns what it holds each turn" [rider/on_hit/damage] — menu: crushing-hold
[reskin] declared mechanic leads the menu: action — grapple: crushing-hold
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does damage; leading: crushing-hold (on_hit/damage)
[reskin] classification handed to the fit call: shape=attack when=start_of_turn often=once_per_turn
[reskin] pick declined: action — the template step refused "crushing-hold" for "grapples and burns what it holds each turn" (no_fit: a repeating start-of-turn burn keyed to the coil's held or caged target, not to the initial hit); the seat is fitted with its invented idea as before
[reskin] menu pruned: action — push-prone, exploiter (the sheet cannot render them)
[reskin] signature idea (action): "The coil can spend its bonus action to wrench a creature it has Grappled upward and inward, choking the breath from it: the target must succeed on a Constitution saving throw or have the Grappled condition's grip tightened, taking Fire damage and being unable to speak or cast spells with verbal components until the start of the coil's next turn." [bonus_action/save/damage] [family: drag] — menu: second-wind, aggro-curse, self-invisibility, focus (+ shelf: leap, condition-payoff, hook-drag, ground-burst, escalating-dread, terror-pulse, thrown-burst-seed, wind-up, snare, obstacle-pull, trample, execute, curse-debt, answering-strike, stunning-strike, charge-push, pounce)
[reskin] composed candidates: none action — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires save/does damage; leading: thrown-burst-seed (save/damage), wind-up (save/damage), aggro-curse (save/movement)
[reskin] keys would have bound: action — hook-drag (chain, grapple)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=attack when=start_of_turn often=once_per_turn
[reskin] word match declined by the call: thrown-burst-seed, aggro-curse — the key word does not mean the mechanic here
[reskin] closest refused: action — "wind-up" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: a Constitution save each turn that keeps the gripped creature restrain)
[reskin] seat answered, but: the call said "The coil can spend its bonus action to wrench a creature it has Grappled upward and inward, choking the breath from it: " is carried by "Reeling Haul", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: action — the call refused every template for no_fit ("a Constitution save each turn that keeps the gripped creature restrain") and wrote a bonus action instead: "Reeling Haul" -> Bonus Actions. *Constitution Saving Throw*: DC 14, one creature within 5 feet. *Failure:* 21 (6d6) Fire damage.
[reskin] authored row numbers: "Reeling Haul" — the call declared (unanswered) number(s) promised
[reskin] value check: "Reeling Haul" EV 11.6 vs floor 2.9 (a bonus action (free)) — worth the trade
[reskin] signature authored: no template — the seat wrote it -> Bonus Actions/"Reeling Haul" ("The coil can spend its bonus action to wrench a creature it has Grappled upward and inward, choking the breath from it: the target must succeed on a Constitutio [authored: the catalog held no shape for it]")
[reskin] signature idea (trait): "The chain is strung to a furnace-command that never dies: whenever the coil takes Fire damage, it does not resist it but instead mends its links, regaining Hit Points equal to half the Fire damage dealt to it." [trait/on_being_hit/damage] [family: heal] — menu: heated-body, resonant-body, weapon-lodge (+ shelf: phobia, energy-aura, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, marking-light, undead-fortitude, truth-aura, fear-aura, kill-denial)
[reskin] composed candidates: none trait — the heal family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires on_being_hit/does damage; leading: heated-body (on_being_hit/damage), resonant-body (on_being_hit/damage), weapon-lodge (on_being_hit/resource)
[reskin] keys would have bound: trait — heated-body (burn)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=attack when=start_of_turn often=once_per_turn
[reskin] word match declined by the call: heated-body, resonant-body — the key word does not mean the mechanic here
[reskin] closest refused: trait — "heated-body" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: regains hit points instead of suffering Fire damage — self-healing tri)
[reskin] seat answered, but: the call said "The chain is strung to a furnace-command that never dies: whenever the coil takes Fire damage, it does not resist it but" is carried by "Furnace-Mended Links", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: trait — the call was asked to write a trait for "The chain is strung to a furnace-command that never dies: whenever the" and wrote no row of that kind (refused: "Furnace-Mended Links" — heal names no amount or no limit) (it belongs in the description)
[reskin] seat asked again: trait — the first answer was refused ("Furnace-Mended Links" — heal names no amount or no limit); asking once more with the reason
[reskin] seat answered, but: the call said "The chain is strung to a furnace-command that never dies: whenever the coil takes Fire damage, it does not resist it but" is carried by "Furnace-Mended Links", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("regains hit points instead of suffering Fire damage — self-healing tri") and wrote a trait instead: "Furnace-Mended Links" -> Traits. Whenever the coil takes Fire damage, the coil regains 9 (2d8) Hit Points.
[reskin] authored row numbers: "Furnace-Mended Links" — the call declared 1 number(s) promised
[reskin] seat landed on the second try: trait — "Furnace-Mended Links" after ""Furnace-Mended Links" — heal names no amount or no limit"
[reskin] free signature row: "Furnace-Mended Links" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Furnace-Mended Links" ("The chain is strung to a furnace-command that never dies: whenever the coil takes Fire damage, it does not resist it but instead mends its links, regaining Hit  [authored: the catalog held no shape for it]")
[reskin] sort: "grapples and burns what it holds each turn" — already on the sheet as "Lashing Chain" (attack grapples held target, adds fire damage)
[reskin] weapons answered: Lashing Chain = none
[reskin] languages by body: a trap-line Construct with no voice in the concept
[reskin] element immunity: Fire — the call read this creature's energy as Fire and print gives a body of its element immunity to it (Winter Wolf, Hell Hound, Remorhaz: 8 of 8 immune, 0 resistant); its melee rows stay physical
[reskin] element immunity: Fire (merged into the header write)
[reskin] immunities stamped for type: Construct -> Fire, Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned
[reskin] name-canon stands down: the path answered homebrew on "an animated chain that grapples and burn" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] vulnerability rejected — "Cold" has no warrant in the concept's own text (print's default is none)
[reskin] free row kept as one of its kind: Traits/"Furnace-Mended Links" stays — the first trait kept, and print's card for CR 5 has room for 4 (budget 1, 1 kept so far)
[reskin] free-row budget: 2 candidate(s) reached the finished sheet, 2 kept (budget 1) — "Reeling Haul" [no template], "Furnace-Mended Links" [no template]
[reskin] asked but unanswered: "grapples and burns what it holds each turn" asked for start_of_turn/once_per_turn and no row binds the clause
[reskin] lint: 0 findings
[reskin] element expressed: Furnace-Mended Links carries "heat-then-burn on whatever it holds" — "Whenever the coil takes Fire damage, the coil regains 9 (2d8) Hit Points."
[reskin] audit: [Reeling Haul: The row gives no action timing for t…ving Throw*: DC 14, one creature within 5 feet."), Reeling Haul: The GM asked for a coil that grapple…burn. (about: "*Failure:* 21 (6d6) Fire damage.")]
[reskin] audit defect: Bonus Actions/"Reeling Haul" [model-written] high open_ended — The row gives no action timing for the throw beyond being a bonus action and never states what triggers it, so the GM cannot tell whether it follows a hit, accompanies the grapple, or is simply usable every turn. — State the trigger and timing explicitly — e.g., that it is usable on a creature currently Grappled by the coil's Lashing Chain, or that it happens as part of that grapple. (about: "*Constitution Saving Throw*: DC 14, one creature within 5 feet.")
[reskin] audit defect: Bonus Actions/"Reeling Haul" [model-written] high undelivered — The GM asked for a coil that grapples and burns what it holds, but this bonus-action burn is a standalone 5-foot save that neither requires nor sustains the grapple, so the signature 'reel in and burn the held target' payload never appears. — Tie the damage to a target currently Grappled by the coil (or add a pull that establishes/extends the grapple) so the row delivers the requested held-target burn. (about: "*Failure:* 21 (6d6) Fire damage.")
[reskin] clause unresolved: "Reeling Haul" carries "The coil can spend its bonus action to wrench a creature", which matches no clause on the sheet — no coverage credit by id
[reskin] clause unresolved: "Furnace-Mended Links" carries "The chain is strung to a furnace-command that never dies", which matches no clause on the sheet — no coverage credit by id
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 2 expressed, 0 decoration, 2 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] done: "Jailer's Coil" — donor brute-5-grappler, CR 5
[reskin] ledger: 1 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 1 mismatch, 0 open
```

---

## 10-pit-ghoul

## 10. Pit-Ghoul — CR 3

**Input:** `a ghoul that heals when it kills`
**Donor:** brute-2 -> CR 3
**Signature:** library

### Block
```
Pit-Ghoul

Medium Undead, Chaotic Evil

AC 12
Initiative +2 (12)

HP 67 (15d8)

Speed 30 ft.

MOD
SAVE
STR
16
+3
+5
INT
7
-2
-2
MOD
SAVE
DEX
15
+2
+2
WIS
10
+0
+0
MOD
SAVE
CON
10
+0
+0
CHA
6
-2
-2

Skills Athletics +5, Perception +2

Immunities Poison; Charmed, Exhaustion, Poisoned

Senses darkvision 60 ft.; Passive Perception 12

Languages Common

CR 3 (XP 700; PB +2)

Traits

Grave Feast. When the pit-ghoul reduces a creature to 0 Hit Points, the pit-ghoul regains 24 (7d6) Hit Points.

Actions

Bite. Melee Attack Roll: +5, reach 5 ft. 12 (2d8 + 3) Piercing damage plus 3 (1d6) Necrotic damage.

Bonus Actions

Grave Feeding (2/Day). The pit-ghoul regains 24 (7d6) Hit Points.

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

### Trace
```
[path] twist — Ghoul (is) — "a ghoul" (call)
[route] brute-regenerator type=Undead mechanics=regeneration — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-regenerator: ✓ ("heals when it kills") | brute-regenerator: no line key in the words — the model's read of its quote
[concept] name: provided_name rejected — "a ghoul that heals when it kills…" is the description, not a name
[concept] resolve: archetype=brute type=Undead typeFrom=the route call themes=grave/devouring mind=bestial style=regenerator energy=Necrotic mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: regeneration
[concept] signature elements: feeds on the dead to heal its wounds [behavior] | rot-clotted undead flesh [body] | paralyzing grave-cold claws [body]
[concept] identity: The ghoul opens by lunging at the nearest living thing with grave-cold claws, and every bite that draws a killing wound knits its own rot-clotted flesh back together, trading fresh deaths for its own restoration. Each round it drives deeper into the pack, hungering for the next kill to mend what blades have opened, so the fight only turns when its prey stops feeding it. Under pressure it does not flee — it grows more ravenous and reckless, chasing the weakest target to feed.
[concept] lore: A corpse that starved in a plague pit and rose still craving the warmth of the living, it seeks the next kill the way a traveler seeks water, sure that one more death will finally sate it.
[reskin] print canon route: the Ghoul's body outranks the regenerator seat — no verb in the words names it; the plain brute line
[reskin] print canon route: the regenerator seat's organ leaves too — the Ghoul has no Regeneration of its own
[reskin] print canon array: STR 16, DEX 15, CON 10, INT 7, WIS 10, CHA 6 — the Ghoul's, STR fitted to +5
[reskin] donor: brute-2 -> CR 3
[reskin] seats: action <- "feeds on the dead to heal its wounds" | trait <- "rot-clotted undead flesh"
[reskin] [path] decides: twist on the Ghoul (the matcher agrees)
[reskin] print canon: "a ghoul that heals when it kills" heads on the Ghoul — print's rows ride along; the seat stays
[reskin] class kit: none — the twist path takes no class kit
[reskin] inline declared: "the pit-ghoul" — the call's own answer (kind), built from the name
[reskin] inline form: "the pit-ghoul" — the model's own reading of the name
[reskin] the sheet's declared ask: mend — the route call's one answer for the whole concept
[reskin] alignment by mind: "Neutral Evil" -> Unaligned — a Undead the call reads as bestial at INT 7 holds no ethics (owner's ruling, 2026-11-15)
[reskin] lacks asked: nothing taken away
[reskin] the clause is its own quote: limit "at_will" stands on "heals when it kills" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "a ghoul" -> has (descriptive), head | "heals when it kills" -> has (mechanical) [asked: on_death/at_will/heal] [askMechanic: mend]
[reskin] open asks handed to the idea call: "heals when it kills" [mend]
[reskin] idea anchored: action — "When the ghoul reduces a creature to 0 hit points with a melee attack," answers the GM's "heals when it kills"
[reskin] idea unanchored: trait — "Rot-clotted flesh drinks the warmth of the fallen: whenever a living c" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 33 of 33 answered; not true of this body: shield-bash, active-toll, random-ray, herd, shell-withdraw, rally, coating, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, aberrant-ground, web-walker, energy-aura, uncanny-sense, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, death-burst
[reskin] pick: "heals when it kills" — kill-mend (exact); kept
[reskin] pick tried in a seat: trait — "heals when it kills" -> kill-mend
[reskin] menu: taste stands down — action answers the GM's "heals when it kills", so role and style do not filter the menu (legality still does); 8 template(s) offered
[reskin] signature idea (action): "When the ghoul reduces a creature to 0 hit points with a melee attack, it tears a strip of the dying flesh free and swallows it; the ghoul regains hit points equal to the necrotic damage that attack dealt, and its wounds visibly knit with grave-rot as the corpse feeds it." [rider/on_hit/resource] [family: heal] — menu: affliction, contagion, charge-push, hook-rider, pounce, life-drain, charge, isolation (+ shelf: ground-burst, spew, escalating-dread, terror-pulse, push-prone, thrown-burst-seed, drain, wind-up, execute, lure, pacify, slow-bolt, sensory-strike, disarm, delayed-brand, curse-debt, reveal, rampage, second-wind, aggro-curse, self-invisibility, focus, patient-defense, lay-on-hands, feint-slip, answering-strike, riposte)
[reskin] composed candidates: none action — the heal family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does resource; leading: affliction (on_hit/condition), contagion (on_hit/condition), charge-push (on_hit/movement)
[reskin] keys would have bound: action — lay-on-hands (heal, heals, healing)
[reskin] classification handed to the fit call: shape=heal when=on_death often=at_will
[reskin] word match declined by the call: life-drain, contagion, affliction — the key word does not mean the mechanic here
[reskin] closest refused: action — "drain" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: grants the creature Hit Points when its attack drops a target to 0)
[reskin] seat authored nothing: action — the call was asked to write an action for "When the ghoul reduces a creature to 0 hit points with a melee attack," and wrote no row of that kind
[reskin] seat asked again: action — the first answer was refused (you wrote no row of the kind asked for (an action)); asking once more with the reason
[reskin] seat authored nothing: action — the call was asked to write an action for "When the ghoul reduces a creature to 0 hit points with a melee attack," and wrote no row of that kind
[reskin] seat refused twice: action — first: you wrote no row of the kind asked for (an action); second: you wrote no row of the kind asked for (an action); the seat stays empty
[reskin] the declared ask's own template lands: action — the sheet's declared ask is "mend", the seat that carries it ended with no row, and "second-wind" answers that mechanic and was not declined as a word mismatch (owner's R4)
[reskin] pick kept on the GM's own words: action — "second-wind" has no key-table verb, but the call quotes "heals when it kills" from the description
[reskin] signature template: second-wind -> Bonus Actions/"Grave Feeding (2/Day)" ("The idea is a self-heal triggered on a kill, which no offered template provides; [shape fit, no verb match]")
[reskin] signature idea (trait): "heals when it kills" [trait/always/resource] — menu: kill-mend
[reskin] declared mechanic leads the menu: trait — mend: kill-mend
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does resource; leading: kill-mend (always/resource)
[reskin] classification handed to the fit call: mechanic=mend shape=heal when=on_death often=at_will
[reskin] pick kept on the GM's own words: trait — "kill-mend" has no key-table verb, but the call quotes "heals when it kills" from the description
[reskin] pick accepted by the template step: trait — "heals when it kills" -> kill-mend as "Grave Feast" (Traits)
[reskin] picked from the catalog: trait — "heals when it kills" -> kill-mend as "Grave Feast" (Traits)
[reskin] signature template (trait): kill-mend -> Traits/"Grave Feast" ("heals when it kills [shape fit, no verb match]")
[reskin] weapons answered: Claw = none
[reskin] print canon type: the call answered type_source=user for undead, but the GM's words do not name it — the Ghoul's own type stands
[reskin] print canon alignment: Unaligned -> Chaotic Evil — the Ghoul's (the Kobold printed Chaotic Neutral — the critic's second species read)
[reskin] print canon languages: "None" -> "Common" — the Ghoul's
[reskin] print canon row: Actions/Claw — a chassis row already carries the Ghoul's own row name, so it IS that row: claimed as print's rather than skipped (it would otherwise leave as filler on a closed path)
[reskin] print canon attack: "Claw" -> "Bite" — the Ghoul's own row
[reskin] immunities stamped for type: Undead -> Poison; Exhaustion, Poisoned
[reskin] print canon defenses: immunities Poison; Exhaustion, Poisoned -> Poison; Charmed, Exhaustion, Poisoned — the Ghoul's own header lines
[reskin] vulnerability rejected — "Radiant" has no warrant in the concept's own text (print's default is none)
[reskin] ask vs row MISMATCH: "heals when it kills" -> "Grave Feast" — trigger: asked on_death, row reads at_will
[reskin] typed change asked: 0 kept, 0 refused
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
audit finding below confidence gate: Grave Feast Grave Feast and the 2/Day Grave Feeding bonus action grant the identical healing, so the bonus action adds no distinct payoff over the passive and is not worth spending a turn's bonus action on.
[reskin] audit: nothing flagged
[reskin] seed share: 0 of 2 signature row(s) came from a seed — the sameness metric
[reskin] [gap] grants the creature Hit Points when its attack drops a target to 0 — "When the ghoul reduces a creature to 0 hit points with a melee attack, it tears a strip of the dying flesh free and swallows it; the ghoul regains hit points equal to the necrotic damage that attack dealt, and its wounds visibly knit with grave-rot as the corpse feeds it." — Pit-Ghoul [seat: action [rider/on_hit/resource]] (closest offered: drain) [effect: resource] [menu: affliction contagion charge-push hook-rider pounce life-drain charge isolation drain disarm delayed-brand rampage] [same-cell unoffered: none] [same-seat rejected: stunning-strike:cr-range snatch:movement bolt-restrain:role bolt-drag:role bolt-mark:role] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 2 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path twist
[reskin] done: "Pit-Ghoul" — donor brute-2, CR 3
[reskin] ledger: 1 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 1 mismatch, 0 open
```

---

## 11-sanguine-oathsworn

## 11. Sanguine Oathsworn — CR 8

**Input:** `a blood knight who regains health each time he drops a foe`
**Donor:** defender-5 -> CR 8
**Signature:** library

### Block
```
Sanguine Oathsworn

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

Languages Common

CR 8 (XP 3,900; PB +3)

Traits

Blood Oath. When the oathsworn reduces a creature to 0 Hit Points, the oathsworn regains 27 (6d8) Hit Points.

Actions

Multiattack. The oathsworn makes two Longsword attacks. It can replace one attack with a use of Shield Bash.

Longsword. Melee Attack Roll: +8, reach 5 ft. 27 (5d8 + 5) Slashing damage.

Shield Bash. Strength Saving Throw: DC 16, one creature within 5 feet that the oathsworn can see. Failure: 27 (6d8) Bludgeoning damage. If the target is a Medium or smaller creature, it has the Prone condition. Success: Half damage only.

Bonus Actions

Sanguine Draught (2/Day). The oathsworn regains 27 (6d8) Hit Points.

Reactions

Riposte. Trigger: A creature within 5 feet of the oathsworn misses it with a melee attack roll. Response: The oathsworn makes one Longsword attack against that creature.

Parry. Trigger: The oathsworn is hit by a melee attack roll while holding a weapon. Response: The oathsworn adds 3 to its AC against that attack, possibly causing it to miss.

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

### Trace
```
[path] class_npc — class fighter — "knight" (call)
[route] defender type=Humanoid mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | defender: ✓ ("a blood knight who regains health each t") | defender: key "knight" (class verb)
[concept] name: provided_name rejected — "a blood knight who regains health each t…" is the description, not a name
[concept] resolve: archetype=defender type=Humanoid typeFrom=the route call themes=armed/grave mind=sapient style=— energy=Necrotic mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: healing through kills [behavior] | blood-forged body that drinks the fallen [body] | a knight's blade and shield [object]
[concept] identity: The blood knight wades into the thickest press and starts cutting, letting the spray of the fallen seal the wounds it takes; every foe it drops feeds it and drives it on. Each round it seeks another kill to keep the healing flowing, pushing past shields and lines to reach weaker bodies. It fights to the death when the blood is hot, only disengaging when its own veins run dry and no fresh kill is in reach.
[concept] lore: Once an oath-sworn champion who bound his life to a pact of blood, the knight now wanders battlefields and frontier roads, harvesting the fallen to keep his own heart beating.
[reskin] energy withheld: Necrotic on a Humanoid with no Necrotic in the concept's own words (fixed phrases read first)
[reskin] [path] class body: the fighter stands on the Gladiator — the class's own print block, nearest CR 8
[reskin] print canon array: STR 20, DEX 15, CON 16, INT 10, WIS 12, CHA 15 — the Gladiator's, STR fitted to +8
[reskin] donor: defender-5 -> CR 8
[reskin] row gated out: Guard Aura (aura) — the concept did not claim this mechanic
[reskin] seats: action <- "healing through kills" | trait <- "blood-forged body that drinks the fallen"
[reskin] [path] decides: class_npc on the Gladiator · class fighter (the matcher would have said homebrew)
[reskin] print canon: "a blood knight who regains health each time he drops a foe" heads on the Gladiator — print's rows ride along; the seat stays
[reskin] class kit: fighter — "knight": Riposte (riposte)
[reskin] inline declared: "the oathsworn" — the call's own answer (kind), built from the name
[reskin] inline form: "the oathsworn" — the model's own reading of the name
[reskin] save dc derived: DC 15 -> 16 (8 + PB 3 + the sheet's best 5) — no stat on the sheet reached it
[reskin] the sheet's declared ask: mend — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a blood knight" -> has (mechanical) | "regains health each time he drops a foe" -> has (mechanical) [asked: on_death/at_will/heal] [askMechanic: mend]
[reskin] open asks handed to the idea call: "regains health each time he drops a foe" [mend]
[reskin] idea anchored: action — "When the oathsworn reduces a creature to 0 Hit Points with a melee att" answers the GM's "regains health each time he drops a foe"
[reskin] idea unanchored: trait — "The oathsworn's blood-forged body drinks the dying: whenever a creatur" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 27 of 27 answered; not true of this body: seal, shield-bash, active-toll, random-ray, herd, shell-withdraw, rally, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, uncanny-sense, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, hook-rider
[reskin] pick: "regains health each time he drops a foe" — kill-mend (exact); kept
[reskin] pick tried in a seat: trait — "regains health each time he drops a foe" -> kill-mend
[reskin] menu: taste stands down — action answers the GM's "regains health each time he drops a foe", so role and style do not filter the menu (legality still does); 11 template(s) offered
[reskin] menu pruned: action — snap-shot (the sheet cannot render them)
[reskin] signature idea (action): "When the oathsworn reduces a creature to 0 Hit Points with a melee attack, it regains Hit Points equal to the damage dealt, and its eyes flash crimson as stolen vitality knits its wounds closed." [rider/on_hit/resource] [family: kill-growth] — menu: stunning-strike, charge-push, life-drain, affliction, contagion, pounce, isolation, bolt-restrain, bolt-drag, bolt-mark, charge (+ shelf: throw-retrieve, ground-burst, terror-pulse, slow-bolt, disarm, push-prone, curse-debt, reveal, wind-up, thrown-burst, execute, lure, pacify, escalating-dread, sensory-strike, thrown-burst-seed, delayed-brand, patient-defense, lay-on-hands, second-wind, aggro-curse, self-invisibility, rampage, focus, feint-slip)
[reskin] composed candidates: none action — the kill-growth family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — mend: lay-on-hands
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does resource; leading: lay-on-hands (always/resource), stunning-strike (on_hit/condition), charge-push (on_hit/movement)
[reskin] keys would have bound: action — rampage (bloodied, blood)
[reskin] classification handed to the fit call: shape=heal when=on_death often=at_will
[reskin] word match declined by the call: life-drain, lay-on-hands, contagion — the key word does not mean the mechanic here
[reskin] closest refused: action — "life-drain" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: heals the attacker when its hit drops a creature to 0 Hit Points, inst)
[reskin] seat authored nothing: action — the call was asked to write an action for "When the oathsworn reduces a creature to 0 Hit Points with a melee att" and wrote no row of that kind
[reskin] seat asked again: action — the first answer was refused (you wrote no row of the kind asked for (an action)); asking once more with the reason
[reskin] seat authored nothing: action — the call was asked to write an action for "When the oathsworn reduces a creature to 0 Hit Points with a melee att" and wrote no row of that kind (it belongs in the description)
[reskin] seat refused twice: action — first: you wrote no row of the kind asked for (an action); second: it belongs in the description; the seat stays empty
[reskin] closest refused — subject flipped: action — the call named "life-drain" nearest and judged its subject FLIPPED against the clause (heals the attacker when its hit drops a creature to 0 Hit Points, inst); a row that turns the clause around is worse than no row, so the seat stays empty (the critic's §3, homebrew40 2026-11-05)
[reskin] the declared ask's own template lands: action — the sheet's declared ask is "mend", the seat that carries it ended with no row, and "second-wind" answers that mechanic and was not declined as a word mismatch (owner's R4)
[reskin] free signature row: action — "second-wind" quotes nothing the GM typed and matches no key-table verb, but the call names the element it expresses: "healing through kills" — a receipt the trait seat can produce. Earns no clause credit; the twist/class path allows 1 and this is number 1
[reskin] seat takes its clause: "Sanguine Draught (2/Day)" is HANDED "regains health each time he drops a foe" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature template: second-wind -> Bonus Actions/"Sanguine Draught (2/Day)" ("The idea has the oathsworn regain Hit Points equal to damage dealt when its mele [shape fit, no verb match]")
[reskin] signature idea (trait): "regains health each time he drops a foe" [trait/always/resource] — menu: kill-mend
[reskin] declared mechanic leads the menu: trait — mend: kill-mend
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does resource; leading: kill-mend (always/resource)
[reskin] classification handed to the fit call: mechanic=mend shape=heal when=on_death often=at_will
[reskin] pick kept on the GM's own words: trait — "kill-mend" has no key-table verb, but the call quotes "regains health each time he drops a foe" from the description
[reskin] pick accepted by the template step: trait — "regains health each time he drops a foe" -> kill-mend as "Blood Oath" (Traits)
[reskin] picked from the catalog: trait — "regains health each time he drops a foe" -> kill-mend as "Blood Oath" (Traits)
[reskin] signature template (trait): kill-mend -> Traits/"Blood Oath" ("regains Hit Points whenever it reduces a creature to 0 Hit Points — healing thro [shape fit, no verb match]")
[reskin] sort: "a blood knight" — not something a row can do (creature kind/title, belongs at top of sheet)
[reskin] weapons answered: Longsword = longsword; Thrown Dagger = dagger
[reskin] weapon dice keep the budget's die: "Thrown Dagger" is a dagger (d4), but 9d4 passes print's largest d4 attack row (3d4) — "27 (5d8 + 5)" stands
[reskin] weapon table: "Thrown Dagger" — thrown, range 20/60
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] print canon attack: "Spear" keeps print's hybrid frame — reach 5 ft. or range 20/60 ft. (the Gladiator's weapon is thrown)
[reskin] print canon attack: "Longsword" -> "Spear" — the Gladiator's own row
[reskin] print canon rows: Thrown Dagger leave — the Gladiator has one melee row (Spear), and Multiattack reads print's
[reskin] print canon row priced: Shield Bash — dice 9 → 27
[reskin] print canon row: Actions/Shield Bash — the Gladiator's own
[reskin] print canon row: Reactions/Parry — the Gladiator's own
[reskin] class weapon: Actions/"Spear" -> "Longsword" — a fighter fights with a longsword, not the Gladiator's
[reskin] multiattack replacement clause: It can replace one attack with a use of Shield Bash.
[reskin] free-row budget by card size: CR 8 sits in band 6-9, where print runs 3-5 rows (p20-p90, Multiattack excluded); this card already carries 5 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] typed row kept over the budget: Bonus Actions/"Sanguine Draught" stays — it was written for the typed clause "regains health each time he drops a foe", and the budget limits only rows the engine invents
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 0) — "Sanguine Draught" [bonus_action/always/resource]
[reskin] ask vs row MISMATCH: "regains health each time he drops a foe" -> "Blood Oath" — trigger: asked on_death, row reads at_will
[reskin] lint: 0 findings
[reskin] audit sees the ask: 2 row(s) shown with the clause they were written for
[reskin] audit: nothing flagged
[reskin] seed share: 0 of 3 signature row(s) came from a seed — the sameness metric
[reskin] clause id by substring: "Riposte" carries "knight" which is not a whole clause — the seat surgery cut it; resolved to cl_kt2p5e
[reskin] [gap] heals the attacker when its hit drops a creature to 0 Hit Points, instead of reducing the target's Hit Point maximum — "When the oathsworn reduces a creature to 0 Hit Points with a melee attack, it regains Hit Points equal to the damage dealt, and its eyes flash crimson as stolen vitality knits its wounds closed." — Sanguine Oathsworn [seat: action [rider/on_hit/resource]] (closest offered: life-drain) [effect: resource] [menu: lay-on-hands stunning-strike charge-push life-drain affliction contagion pounce isolation bolt-restrain bolt-drag bolt-mark charge rampage execute sensory-strike] [same-cell unoffered: none] [same-seat rejected: hook-rider:body-verdict snatch:role] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 3 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path class_npc
[reskin] done: "Sanguine Oathsworn" — donor defender-5, CR 8
[reskin] ledger: 2 ask(s) — 1 answered (0 by receipt or anchor, 1 handed, 0 by the sort), 1 mismatch, 0 open
```

---

## 12-charnel-trench-tremor

## 12. Charnel Trench Tremor — CR 10

**Input:** `a demon that feeds on the dying to mend its wounds`
**Donor:** brute-10-regenerator -> CR 10 (invented — no printed peer)
**Signature:** library

### Block
```
Charnel Trench Tremor

Large Fiend, Neutral Evil

AC 15
Initiative +1 (11)

HP 180 (19d10 + 76)

Speed 30 ft.

MOD
SAVE
STR
20
+5
+9
INT
15
+2
+2
MOD
SAVE
DEX
12
+1
+1
WIS
20
+5
+5
MOD
SAVE
CON
18
+4
+8
CHA
10
+0
+0

Skills Athletics +9, Perception +9

Resistances Cold

Immunities Poison; Poisoned

Senses darkvision 120 ft.; Passive Perception 19

Languages Common

CR 10 (XP 5,900; PB +4)

Traits

Drink the Departing Breath. When a living creature within 30 feet of the trench tremor dies, the trench tremor regains 13 (3d8) Hit Points.

Regeneration. The trench tremor regains 15 Hit Points at the start of each of its turns. If the trench tremor takes Radiant damage, this trait doesn't function on the trench tremor's next turn. The trench tremor dies only if it starts its turn with 0 Hit Points and doesn't regenerate.

Actions

Multiattack. The trench tremor makes three Claw attacks.

Claw. Melee Attack Roll: +9, reach 10 ft. 14 (2d8 + 5) Slashing damage plus 9 (2d8) Necrotic damage. If the target is a creature and doesn't already have a weeping wound, it is subjected to the following effect. Constitution Saving Throw: DC 16. Failure: The target receives a weeping wound. While wounded, the target loses 10 (3d6) Hit Points at the start of each of its turns. The wound closes after 1 minute, after a spell restores Hit Points to the target, or after the target or a creature within 5 feet of it takes an action to stanch the wound, succeeding on a DC 16 Wisdom (Medicine) check.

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

### Trace
```
[path] homebrew — "a demon that feeds on the dying to mend its wounds" (call)
[route] brute-regenerator type=Fiend mechanics=regeneration — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-regenerator: ✓ ("feeds on the dying to mend its wounds") | brute-regenerator stands on the homebrew path: the call ranked it and quoted "feeds on the dying to mend its wounds" — the key "feeds on" is the menu, not the decision (step 7) | brute-regenerator: no line key in the words — the model's read of its quote
[concept] name: provided_name rejected — "a demon that feeds on the dying to mend …" is the description, not a name
[concept] hints: regenerator→style ✓ ("feeds on the dying to mend its wounds")
[concept] resolve: archetype=brute type=Fiend typeFrom=the route call themes=fiendish/grave mind=sapient style=regenerator energy=Necrotic mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: regeneration
[concept] signature elements: feeding on the dying to mend its wounds [behavior] | a body of clotting, reknitting blood [body] | an aura of slow death around the wounded [aura]
[concept] identity: A blood-fiend that wades into a fight and lets enemies open it up, because every wound it takes is bait: it fights beside dying foes, and each one that slips toward death is torn open and drunk down, sealing its own gashes mid-round. It seeks out crowded melees and presses the wounded, herding prey toward collapse rather than finishing them cleanly, and it does not flee — it grows stronger as the field fills with the dying, and only the killing of its dying thralls or a blow that denies it the feed can turn it. Under pressure it toyingly circles, letting lesser foes bleed themselves out, and it fights to the last so long as anything on the field is breathing its last.
[concept] lore: Born in the charnel trenches where battlefields are left unburied, this demon haunts sieges and plague-pits, drawn by the smell of slow death and feeding on the last breath of the dying to knit its own torn flesh.
[reskin] mind tier: INT 6 -> 15 — the call read this creature as capable at CR 10
[reskin] mind tier: WIS 8 -> 20 — the call read this creature as formidable at CR 10
[reskin] mind tier: CHA 6 -> 10 — the call read this creature as ordinary at CR 10
[reskin] regeneration off-switch: Radiant (foil of Necrotic)
[reskin] donor: brute-10-regenerator -> CR 10 (invented — no printed peer)
[reskin] seats: action <- "feeding on the dying to mend its wounds" | trait <- "an aura of slow death around the wounded"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the trench tremor" — the call's own answer (kind), built from the name
[reskin] inline form: "the trench tremor" — the model's own reading of the name
[reskin] the sheet's declared ask: mend — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a demon" -> has (descriptive), head | "feeds on the dying to mend its wounds" -> has (descriptive)
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (2 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "The trench tremor's claw strike tears a wound that will not close. The" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "Each time a living creature dies within a short distance of the trench" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 33 of 33 answered; not true of this body: shield-bash, active-toll, random-ray, herd, shell-withdraw, rally, coating, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, web-walker, energy-aura, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, death-burst
[reskin] signature idea (action): "The trench tremor's claw strike tears a wound that will not close. The target must succeed on a Constitution saving throw or take ongoing Necrotic damage at the start of each of its turns; the trench tremor regains Hit Points equal to that damage, sealing its own wounds with the target's seeping life. A creature can use its action to stanch the wound, ending the effect." [rider/on_hit/damage] [family: heal] — menu: affliction, contagion, stunning-strike, charge-push, hook-rider, pounce, life-drain, isolation, charge (+ shelf: leap, ground-burst, spew, escalating-dread, terror-pulse, push-prone, thrown-burst-seed, drain, wind-up, second-wind, aggro-curse, self-invisibility, focus, rampage, lay-on-hands, answering-strike)
[reskin] composed candidates: none action — the heal family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does damage; leading: isolation (on_hit/damage), charge (on_hit/damage), affliction (on_hit/condition)
[reskin] keys would have bound: action — lay-on-hands, drain, affliction, rampage (mends, feed, wound)
[reskin] classification handed to the fit call: mechanic=regeneration
[reskin] word match declined by the call: life-drain, drain, contagion — the key word does not mean the mechanic here
[reskin] rider hold gate fell back to the text: "affliction" declares no condition record and a frame — the writer owes these fields
[reskin] signature rider: affliction -> Claw (appended; The claw tears a wound that will not close; each round it deals ongoing Necrotic [verb: wound:concept])
[reskin] signature idea (trait): "Each time a living creature dies within a short distance of the trench tremor, it regains Hit Points as it drinks the departing breath. It does not choose to trigger this; it simply happens, knitting its flesh whenever the battlefield fills with the dying." [trait/always/resource] [family: kill-growth] — menu: phobia, terrain-walk, aberrant-ground, faultless-tracker, noxious-aura, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura, kill-denial (+ shelf: uncanny-sense, weapon-lodge)
[reskin] composed candidates: none trait — the kill-growth family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: trait — mend: death-restoration
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does resource; leading: death-restoration (always/defense), phobia (always/condition), terrain-walk (always/movement)
[reskin] keys would have bound: trait — bloodied-fury (wounded)
[reskin] classification handed to the fit call: mechanic=regeneration
[reskin] word match declined by the call: death-restoration, blood-frenzy, bloodied-fury, berserk — the key word does not mean the mechanic here
[reskin] closest refused: trait — "death-restoration" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: regains Hit Points when a nearby living creature dies)
[reskin] seat answered, but: the call said "Each time a living creature dies within a short distance of the trench tremor, it regains Hit Points as it drinks the de" is carried by "Drink the Departing Breath", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("regains Hit Points when a nearby living creature dies") and wrote a trait instead: "Drink the Departing Breath" -> Traits. When a living creature within 30 feet of the trench tremor dies, the trench tremor regains 13 (3d8) Hit Points.
[reskin] authored row numbers: "Drink the Departing Breath" — the call declared 1 number(s) promised
[reskin] free signature row: "Drink the Departing Breath" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Drink the Departing Breath" ("Each time a living creature dies within a short distance of the trench tremor, it regains Hit Points as it drinks the departing breath. It does not choose to tr [authored: the catalog held no shape for it]")
[reskin] weapons answered: Claw = none
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] immunities stamped for type: Fiend -> Poison; Poisoned
[reskin] resistances derived: Cold
[reskin] name-canon stands down: the path answered homebrew on "a demon that feeds on the dying to mend " and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] vulnerability rejected — "Radiant" has no warrant in the concept's own text (print's default is none)
[reskin] free-row budget by card size: CR 10 sits in band 10-12, where print runs 4-7 rows (p20-p90, Multiattack excluded); this card already carries 2 fixed row(s), so the free-row budget is 2 rather than 1 — the card is thin and can afford more
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 2) — "Drink the Departing Breath" [no template]
[reskin] row binds its clause: "Claw" answers "feeds on the dying to mend its wounds" — the keys it matched came from that clause, so the coverage credit has a receipt
[reskin] lint: 0 findings
audit finding below confidence gate: Claw The weeping wound is only applied on the first hit via a save rider, but nothing on the sheet tracks or names the 'weeping wound' state it references for the creature's own healing theme, and the wound deals no Necrotic damage despite the Necrotic clause preceding it.
[reskin] audit: [Drink the Departing Breath: The signature feeding … the trench tremor regains 13 (3d8) Hit Points.")]
[reskin] audit defect: Traits/"Drink the Departing Breath" [model-written] low weak — The signature feeding trait only pays off on a kill the creature rarely lands itself, and with Regeneration already restoring 15 HP each turn the paltry on-death heal is a dead payload not worth the theme it carries. — Make the trait bite harder or broaden its trigger so feeding is a real presence at the table. (about: "When a living creature within 30 feet of the trench tremor dies, the trench tremor regains 13 (3d8) Hit Points.")
[reskin] clause unresolved: "Drink the Departing Breath" carries "Each time a living creature dies within a short distance", which matches no clause on the sheet — no coverage credit by id
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] done: "Charnel Trench Tremor" — donor brute-10-regenerator, CR 10
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
```
