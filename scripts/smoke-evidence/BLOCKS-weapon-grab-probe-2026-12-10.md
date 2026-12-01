# BLOCKS — weapon-and-grab probe (Fable, 2026-12-10)

Eight creatures that hold a weapon and might also grab, run live once each (batch
`scripts/smoke-batches/weapon-grab.json`, run `smoke-out/weapon-grab-2026-12-01T04-57-25`). A probe
for `plans/HANDOFF-a-typed-weapon-wins-2026-12-10.md`, after the owner's Pumpkin King shipped a Scythe
that grapples. All eight generated. Read by hand, one roll each:

| # | Typed | Attack rows | What it shows |
|---|---|---|---|
| 01 | pumpkin king | Vine Lash, Gourd Fist | no weapon named; no grab |
| 02 | The Pumpkin King … great scythe and creeping vines | Scythe | the call answered "glaive"; the row's weapon label is "scythe", which is not on the weapons table |
| 03 | a dock enforcer with a lead pipe | **Longsword** | **flagged**: the typed lead pipe was renamed to the Gladiator's Spear, then a fighter's Longsword |
| 04 | a reaper with a scythe that drags the dying down | Scythe | weapon label "scythe"; no grab on it |
| 05 | an executioner with a headsman's axe who seizes prisoners | Headsman's Axe | no grab on the axe |
| 06 | a drowned fisherman with a gaff hook that hauls people under | Gaff, Hook Line | the call answered "a hooked gaff, treated as a spear" |
| 07 | a jailer who binds intruders with a length of chain | Chain | the call answered "none" for the chain |
| 08 | a scarecrow with a pitchfork that pins its victims | Pitchfork | **the Pitchfork grapples and restrains**; the GM asked for the pin; the call answered "pitchfork", which the engine dropped |

---

## 01-pumpkin-king

## 01. Pumpkin King — CR 8

**Input:** `pumpkin king`
**Donor:** defender-8-leader -> CR 8 (invented — no printed peer)
**Signature:** dropped

### Block
```
Pumpkin King

Large Plant, Neutral Evil

AC 17
Initiative +2 (12)

HP 136 (16d10 + 48)

Speed 30 ft.

MOD
SAVE
STR
20
+5
+5
INT
15
+2
+2
MOD
SAVE
DEX
14
+2
+2
WIS
15
+2
+2
MOD
SAVE
CON
16
+3
+6
CHA
18
+4
+7

Skills Athletics +8, Persuasion +7

Immunities Fire

Senses Passive Perception 12

Languages Common

CR 8 (XP 3,900; PB +3)

Traits

Pack Tactics. The pumpkin king has Advantage on an attack roll against a target if at least one of the pumpkin king's allies is within 5 feet of that target and the ally doesn't have the Incapacitated condition.

Aura of Authority. While in a 10-foot Emanation originating from the pumpkin king, the pumpkin king and its allies have Advantage on attack rolls and saving throws, provided the pumpkin king doesn't have the Incapacitated condition.

Actions

Multiattack. The pumpkin king makes three attacks, using Vine Lash or Gourd Fist in any combination.

Vine Lash. Melee Attack Roll: +8, reach 5 ft. 9 (1d8 + 5) Slashing damage plus 7 (2d6) Fire damage.

Gourd Fist. Melee Attack Roll: +8, reach 5 ft. 18 (3d8 + 5) Bludgeoning damage.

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
[concept] thin concept expanded before routing: pumpkin king — The Pumpkin King rises from its field as a shambling colossus of vine, rind, and grinning harvest-light, opening with a swelling aura of harvest-fire that sets the ground smoldering beneath its foes. Every round it fights with lashing vine-whips and crushing gourd fists that carry its
[concept] expansion answered: type=Plant (type_source=inferred) material=thorn size=Huge mind=sapient
[concept] expansion attack mode: melee
[concept] expansion signature: aura
[path] homebrew — title king — "pumpkin king" (call)
[route] defender-leader type=Plant mechanics=aura, grapple — casts: the call reads no worked magic here | hold_shape refused: the call answered reach but quoted "lashing vine-whips", which is not in the GM's words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | defender-leader: ✓ ("taunting and commanding its brood") | defender-leader: key "commanding" (class verb) | bane refused: the words carry no weakness clause and the call did not claim one, so "fire" is a guess from what the creature is, not the GM's ask
[concept] resolve: archetype=defender type=Plant typeFrom=the route call themes=verdant/terror mind=sapient style=leader energy=Fire mix=both identity=✓ lore=✓
[concept] name: provided "pumpkin king"
[concept] mechanics: aura, grapple
[concept] signature elements: crowned harvest colossus of rind and vine [body] | harvest-fire aura that smolders the ground [aura] | blooms new servants from the slain [behavior]
[concept] identity: The Pumpkin King rises from its field as a shambling colossus of vine, rind, and grinning harvest-light, opening with a swelling aura of harvest-fire that sets the ground smoldering beneath its foes. Every round it fights with lashing vine-whips and crushing gourd fists that carry its burning sap, and when a foe falls it tears them open and blooms fresh servants from the corpse in a burst of seeds and embers. It never flees — a wounded king simply burns brighter, taunting and commanding its brood while it drags the fight toward the thing it guards, because a crown that falls must fall on its own throne of vines.
[concept] lore: A pumpkin king is what grows when a season's worth of harvest offerings, bonfire ash, and the covetous love of a village are buried together and left to sprout — a crowned warden of the field that wants one thing: for the harvest to never end and no soul to ever leave its patch.
[reskin] mind tier held: CHA stays 18 against "formidable" — the card's save DC 15 derives from CHA 18 and from no physical score
[reskin] mind tier: INT 12 -> 15 — the call read this creature as capable at CR 8
[reskin] mind tier: WIS 13 -> 15 — the call read this creature as capable at CR 8
[reskin] donor: defender-8-leader -> CR 8 (invented — no printed peer)
[reskin] seats: action <- "blooms new servants from the slain" | trait <- "crowned harvest colossus of rind and vine"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] ranged row off: "Hybrid Attack" keeps its melee half only
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] proper noun: "pumpkin king" — the Name field is a person, not a kind (no print match, no article in the words)
[reskin] inline declared: "the pumpkin king" — the call's own answer (kind), built from the name
[reskin] inline form: "the pumpkin king" — the model's own reading of the name
[reskin] the sheet's declared ask: command — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "pumpkin king" -> has (descriptive), head
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause; the call rolls unanchored as before
[reskin] idea unanchored: action — "The pumpkin king tears open a creature it has just slain, and from the" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The pumpkin king's rind splits and smolders with every wound; when it " names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 31 of 31 answered; not true of this body: seal, shield-bash, active-toll, random-ray, shell-withdraw, false-appearance, absorption, resonant-body, adhesive, terrain-walk, aberrant-ground, faultless-tracker, web-walker, noxious-aura, uncanny-sense, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, life-drain
[reskin] signature idea (action): "The pumpkin king tears open a creature it has just slain, and from the hollowed corpse a new servant blooms — a lesser pumpkin-thing that rises with a wet crackle and stands ready to obey. The corpse must have been killed by the king's own attack or by one of its servants this turn." [action/once_per_fight/movement] [family: kill-growth] — menu: throw-retrieve, ground-burst, terror-pulse, slow-bolt, disarm, push-prone, herd, curse-debt, reveal, wind-up (+ shelf: patient-defense, lay-on-hands, second-wind, volley-order, aggro-curse, self-invisibility, rally, riposte, answering-strike, stunning-strike, charge-push, hook-rider)
[reskin] composed candidates: none action — the kill-growth family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — command: herd
[reskin] menu ordered by the idea's stamps: action — idea fires once_per_fight/does movement; leading: herd (save/damage), slow-bolt (save/movement), disarm (save/movement)
[reskin] classification handed to the fit call: mechanic=aura, grapple
[reskin] word match declined by the call: herd, slow-bolt, disarm, throw-retrieve, ground-burst, terror-pulse, push-prone, curse-debt, reveal, wind-up, riposte — the key word does not mean the mechanic here
[reskin] closest refused: action — "curse-debt" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: raises a servant from a creature it just killed)
[reskin] seat answered, but: the call said "The pumpkin king tears open a creature it has just slain, and from the hollowed corpse a new servant blooms — a lesser p" is carried by "Hollow Harvest", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: action — the call was asked to write an action for "The pumpkin king tears open a creature it has just slain, and from the" and wrote no row of that kind
[reskin] seat asked again: action — the first answer was refused (you wrote no row of the kind asked for (an action)); asking once more with the reason
[reskin] seat authored nothing: action — the call was asked to write an action for "The pumpkin king tears open a creature it has just slain, and from the" and wrote no row of that kind (it belongs in the description)
[reskin] seat refused twice: action — first: you wrote no row of the kind asked for (an action); second: it belongs in the description; the seat stays empty
[reskin] closest refused — subject flipped: action — the call named "curse-debt" nearest and judged its subject FLIPPED against the clause (raises a servant from a creature it just killed); a row that turns the clause around is worse than no row, so the seat stays empty (the critic's §3, homebrew40 2026-11-05)
[reskin] the declared ask's own template lands: action — the sheet's declared ask is "command", the seat that carries it ended with no row, and "volley-order" answers that mechanic and was not declined as a word mismatch (owner's R4)
[reskin] signature miss: action — "volley-order" quotes nothing the GM typed, matches no key-table verb, and the call named none of this creature's own elements for it: decoration, not a signature
[reskin] signature seat empty — no template held the idea and the seat wrote no row; nothing stands in (owner, 2026-11-23)
[reskin] trait gated by AC: "guarded-stance" is off the menu — AC 17 already beats print's 16 at CR 8, and print ships no persistent Disadvantage-to-be-hit trait (0 of 329)
[reskin] menu pruned: trait — guarded-stance (the sheet cannot render them)
[reskin] signature idea (trait): "The pumpkin king's rind splits and smolders with every wound; when it is Bloodied, its harvest-fire spills out in a blinding flare. Each creature of its choice within its Aura of Authority must succeed on a Dexterity saving throw or be Blinded until the end of its next turn." [trait/always/condition] — menu: spider-climb, phobia, energy-aura, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, marking-light, guarded-stance, undead-fortitude, truth-aura, fear-aura, kill-denial (+ shelf: heated-body, bloodied-burst, weapon-lodge)
[reskin] declared mechanic leads the menu: trait — command: pack-tactics
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does condition; leading: pack-tactics (always/damage), phobia (always/condition), berserk (always/condition)
[reskin] classification handed to the fit call: mechanic=aura, grapple
[reskin] word match declined by the call: fear-aura, truth-aura, energy-aura, blood-frenzy, bloodied-fury — the key word does not mean the mechanic here
[reskin] closest refused: trait — "bloodied-burst" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: releases a one-time blinding flare from its rind when first Bloodied)
[reskin] seat answered, but: the call said "The pumpkin king's rind splits and smolders with every wound; when it is Bloodied, its harvest-fire spills out in a blin" is carried by "Harvest-Fire Flare", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: trait — the call was asked to write a trait for "The pumpkin king's rind splits and smolders with every wound; when it " and wrote no row of that kind (refused: "Harvest-Fire Flare" — a trait is not a save — the save form takes stat, target and effect as fields and the engine renders the sentence) (it belongs in the description)
[reskin] seat asked again: trait — the first answer was refused ("Harvest-Fire Flare" — a trait is not a save — the save form takes stat, target and effect as fields and the e); asking once more with the reason
[reskin] seat answered, but: the call said "The pumpkin king's rind splits and smolders with every wound; when it is Bloodied, its harvest-fire spills out in a blin" is carried by "Harvest-Fire Flare", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: trait — the call was asked to write a trait for "The pumpkin king's rind splits and smolders with every wound; when it " and wrote no row of that kind
[reskin] seat refused twice: trait — first: "Harvest-Fire Flare" — a trait is not a save — the save form takes stat, target and effect; second: you wrote no row of the kind asked for (a trait); the seat stays empty
[reskin] the declared ask's own template lands: trait — the sheet's declared ask is "command", the seat that carries it ended with no row, and "pack-tactics" answers that mechanic and was not declined as a word mismatch (owner's R4)
[reskin] pick kept on the GM's own words: trait — "pack-tactics" has no key-table verb, but the call quotes "pumpkin king" from the description
[reskin] signature template (trait): pack-tactics -> Traits/"Rind Flare" ("The idea describes a Bloodied-triggered blinding flare affecting creatures in an [shape fit, no verb match]")
[reskin] one mechanic, one name: Traits/"Rind Flare" -> "Pack Tactics" — this row is pack-tactics and does what every pack-tactics row does; a bespoke name would promise more than the text delivers
[reskin] weapons answered: Vine Lash = none; Gourd Fist = none
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] element immunity: Fire — the call read this creature's energy as Fire and print gives a body of its element immunity to it (Winter Wolf, Hell Hound, Remorhaz: 8 of 8 immune, 0 resistant); its melee rows stay physical
[reskin] element immunity: Fire (merged into the header write)
[reskin] immunities stamped for type: Plant -> Fire
[reskin] name-canon stands down: the path answered homebrew on "pumpkin king" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] lint: 0 findings
audit finding below confidence gate: Vine Lash The vine only deals Fire as a tacked-on rider, and the pumpkin king's own Fire Immunity and Plant nature give no in-block reason to swing a burning vine over its larger Bludgeoning fist; the row is outclassed by Gourd Fist for its own action.
[reskin] audit: [Aura of Authority: The emanation's origin point an… king doesn't have the Incapacitated condition."), Pack Tactics: Pack Tactics demands an ally within …n king's allies is within 5 feet of that target")]
[reskin] audit defect: Traits/"Aura of Authority" [print] medium open_ended — The emanation's origin point and area are stated but the aura gives no timing or trigger for when the Advantage applies (no 'when it enters' or 'while it remains'), leaving the GM to adjudicate a passive buff with no stated activation frame. — State plainly that the benefit applies while a creature is inside the emanation and that entering or leaving the area is the only change in status, with no further save or action. (about: "While in a 10-foot Emanation originating from the pumpkin king, the pumpkin king and its allies have Advantage on attack rolls and saving throws, provided the pumpkin king doesn't have the Incapacitated condition.")
[reskin] audit defect: Traits/"Pack Tactics" [catalog] medium dead_reference — Pack Tactics demands an ally within 5 feet of the target, but the block gives the pumpkin king no ability to create or summon allies of its own; the trait is dead on a solo king whose only listed companions must be supplied by the encounter, and it refers to a pack the entry never establishes. — Replace with a trait that grants advantage from the king's own reach or from an ally the block creates, or drop it from a creature designed to fight alone. (about: "The pumpkin king has Advantage on an attack roll against a target if at least one of the pumpkin king's allies is within 5 feet of that target")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] [gap] raises a servant from a creature it just killed — "The pumpkin king tears open a creature it has just slain, and from the hollowed corpse a new servant blooms — a lesser pumpkin-thing that rises with a wet crackle and stands ready to obey. The corpse must have been killed by the king's own attack or by one of its servants this turn." — Pumpkin King [seat: action [action/once_per_fight/movement]] (closest offered: curse-debt) [effect: resource] [menu: herd slow-bolt disarm throw-retrieve ground-burst terror-pulse push-prone curse-debt reveal wind-up riposte] [same-cell unoffered: none] [same-seat rejected: zone:role wail:role] [row dropped]
[reskin] [gap] releases a one-time blinding flare from its rind when first Bloodied — "The pumpkin king's rind splits and smolders with every wound; when it is Bloodied, its harvest-fire spills out in a blinding flare. Each creature of its choice within its Aura of Authority must succeed on a Dexterity saving throw or be Blinded until the end of its next turn." — Pumpkin King [seat: trait [trait/always/condition]] (closest offered: bloodied-burst) [effect: condition] [menu: pack-tactics phobia berserk marking-light kill-denial spider-climb bloodied-fury blood-frenzy death-restoration shielded-mind relentless-pursuit bound guarded-stance undead-fortitude truth-aura fear-aura energy-aura bloodied-burst heated-body] [same-cell unoffered: adhesive faultless-tracker drowning-grip] [same-seat rejected: false-appearance:body-verdict adhesive:body-verdict terrain-walk:body-verdict aberrant-ground:body-verdict faultless-tracker:body-verdict web-walker:body-verdict uncanny-sense:body-verdict earth-glide:movement tunneler:movement evasion:role sealed-body:body-verdict relic-object:body-verdict mimicry:body-verdict assassinate:role blurred-form:role death-burst:role] [row dropped]
[reskin] signature outcome: 2 of 2 accepted signature pick(s) never reached the sheet — 2x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 2 of 2 (2x the call named no template for the pick) · path homebrew
[reskin] done: "Pumpkin King" — donor defender-8-leader, CR 8
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
```

---

## 02-pumpkin-king

## 02. Pumpkin King — CR 8

**Input:** `name: The Pumpkin King | lord of the harvest fields, a pumpkin-headed scarecrow with a great scythe and creeping vines`
**Donor:** brute-5-regenerator -> CR 8
**Signature:** library

### Block
```
Pumpkin King

Large Plant, Neutral

AC 15
Initiative +1 (11)

HP 153 (18d10 + 54)

Speed 30 ft.

MOD
SAVE
STR
20
+5
+8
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
15
+2
+2
MOD
SAVE
CON
16
+3
+6
CHA
18
+4
+4

Skills Athletics +8, Perception +5

Senses Passive Perception 15

Languages Common

CR 8 (XP 3,900; PB +3)

Traits

Harvest Momentum. When the pumpkin king reduces a creature to 0 Hit Points or Restrains a creature with Vine Snare, until the end of its next turn, the pumpkin king has Advantage on Scythe attacks against creatures other than the fallen or Restrained one.

Regeneration. The pumpkin king regains 10 Hit Points at the start of each of its turns. If the pumpkin king takes Radiant damage, this trait doesn't function on the pumpkin king's next turn. The pumpkin king dies only if it starts its turn with 0 Hit Points and doesn't regenerate.

Actions

Multiattack. The pumpkin king makes three Scythe attacks. It can replace one attack with a use of Vine Snare if available.

Scythe. Melee Attack Roll: +8, reach 10 ft. 10 (1d10 + 5) Slashing damage plus 7 (2d6) Necrotic damage.

Vine Snare (Recharge 5-6). The pumpkin king makes one Scythe attack. If it hits a creature, that creature is subjected to the following effect. Strength Saving Throw: DC 15. Failure: The target has the Restrained condition until the end of its next turn.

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
[path] refused: print_body "Scarecrow" is not in the corpus
[path] homebrew — title King — "lord of the harvest fields, a pumpkin-headed scarecrow with a great scythe and c" (call)
[route] brute-regenerator type=Plant mechanics=regeneration, snare — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-regenerator: ✓ ("creeping vines") | brute-regenerator: no line key in the words — the model's read of its quote
[concept] name: "Pumpkin King" — the Name field, beside a description; the field is the fact, the call is not asked
[concept] resolve: archetype=brute type=Plant typeFrom=the route call themes=verdant/terror mind=sapient style=regenerator energy=Necrotic mix=both identity=✓ lore=✓
[concept] name: provided "Pumpkin King"
[concept] mechanics: regeneration, snare
[concept] signature elements: the great scythe and its reaping arcs [object] | creeping vines that seize and drag down prey [behavior] | a rotting pumpkin head that grins and knits back together [body]
[concept] identity: The Pumpkin King strides into the field swinging its great scythe in wide, reaping arcs that leave furrows of severed stalks and bleeding foes, then lets the creeping vines it trails seize and drag down anything that survives the first pass. Every round it plants its scarecrow bulk, sends vines writhing out to grapple and crush, and harrows the entangled with the scythe, its pumpkin head grinning all the while. Wounds knit shut as fast as they are cut — it does not flee, does not tire, and treats the fight as a harvest it intends to finish.
[concept] lore: The Pumpkin King is the spirit of the last field left unharvested, a scarecrow that woke when its farmer abandoned the crop and now walks the autumn roads demanding that every living thing be gathered in.
[reskin] mind tier: INT 6 -> 15 — the call read this creature as capable at CR 8
[reskin] mind tier: WIS 8 -> 15 — the call read this creature as capable at CR 8
[reskin] mind tier: CHA 6 -> 18 — the call read this creature as formidable at CR 8
[reskin] regeneration off-switch: Radiant (foil of Necrotic)
[reskin] donor: brute-5-regenerator -> CR 8
[reskin] seats: action <- "creeping vines that seize and drag down prey" | trait <- "the great scythe and its reaping arcs"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] named parts: Scythe (slot) — the user's words, the engine's numbers
[reskin] energy rides the named weapon: "Scythe" is a scythe, so the blow stays Slashing and Necrotic rides it rather than folding into the blow (print: 11 of 53 weapon rows carry an energy rider)
[reskin] named parts landed: 1 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline by rule: "the pumpkin king" — the call answered "the pumpkin king" (kind), which the name does not support
[reskin] inline form: "the pumpkin king" — the model's own reading of the name
[reskin] the sheet's declared ask: snare — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "The Pumpkin King — lord of the harvest fields" -> has (descriptive), head | "a pumpkin-headed scarecrow with a great scythe and creeping vines" -> has (descriptive)
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (1 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "When the pumpkin king hits with its Scythe, it can forgo the Necrotic " names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The pumpkin king's reaping arcs are a harvest; when it drops a creatur" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 35 of 35 answered; not true of this body: shield-bash, active-toll, random-ray, spew, herd, drain, zone, zone-seed, shell-withdraw, rally, coating, heated-body, absorption, bloodied-burst, resonant-body, adhesive, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, sealed-body, warded-mending, mimicry, death-burst, kill-denial
[reskin] signature idea (action): "When the pumpkin king hits with its Scythe, it can forgo the Necrotic damage to bury the blade's haft in the earth and send a knot of vines bursting from the ground beneath a creature within reach; the target must succeed on a Strength saving throw or be pulled prone and Restrained as the vines lash it to the soil, taking Necrotic damage at the start of each of its turns until it breaks free with " [rider/on_hit/condition] [family: drag] — menu: affliction, contagion, stunning-strike, charge-push, hook-rider, pounce, life-drain (+ shelf: leap, ground-burst, escalating-dread, terror-pulse, push-prone, thrown-burst-seed, wind-up, execute, second-wind, aggro-curse, self-invisibility, focus, answering-strike)
[reskin] composed candidates: none action — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does condition; leading: affliction (on_hit/condition), contagion (on_hit/condition), stunning-strike (on_hit/condition)
[reskin] keys would have bound: action — execute (harvest)
[reskin] classification handed to the fit call: mechanic=regeneration, snare
[reskin] word match declined by the call: contagion, stunning-strike, pounce, life-drain, hook-rider — the key word does not mean the mechanic here
[reskin] closest refused: action — "affliction" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: Knocks the target prone and Restrained, holds it in place, and deals r)
[reskin] seat answered, but: the call said "When the pumpkin king hits with its Scythe, it can forgo the Necrotic damage to bury the blade's haft in the earth and s" is carried by "Vine Snare", and no such row is on this sheet — the clause stays open
[reskin] strike points at its attack: "Vine Snare" makes one Scythe attack and adds a Strength save — Multiattack offers it in place of one attack, which is the exchange and the whole limit (owner's ruling, 21 November)
[reskin] value check: "Vine Snare (Recharge 5-6)" EV 21.6 vs floor 0 (one attack of 3) — over the ceiling — gated Recharge 5-6
[reskin] signature authored: no template — the seat wrote it -> Actions/"Vine Snare (Recharge 5-6)" ("null")
[reskin] signature idea (trait): "The pumpkin king's reaping arcs are a harvest; when it drops a creature to 0 Hit Points or Restrains one with its creeping vines, its Scythe attacks against other creatures land with a wounded, hungry momentum — the vine drags the fallen along as it swings and the next foe is pulled into the furrow." [trait/always/condition] [family: kill-growth] — menu: false-appearance, spider-climb, phobia, terrain-walk, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura, gaze-aura (+ shelf: weapon-lodge)
[reskin] composed candidates: none trait — the kill-growth family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does condition; leading: phobia (always/condition), berserk (always/condition), false-appearance (always/defense)
[reskin] keys would have bound: trait — false-appearance (scarecrow)
[reskin] classification handed to the fit call: mechanic=regeneration, snare
[reskin] word match declined by the call: phobia, berserk, false-appearance, relic-object, death-restoration, fear-aura, gaze-aura — the key word does not mean the mechanic here
[reskin] closest refused: trait — "blood-frenzy" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: after the king drops or restrains a creature, its later Scythe attacks)
[reskin] seat answered, but: the call said "The pumpkin king's reaping arcs are a harvest; when it drops a creature to 0 Hit Points or Restrains one with its creepi" is carried by "Harvest Momentum", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("after the king drops or restrains a creature, its later Scythe attacks") and wrote a trait instead: "Harvest Momentum" -> Traits. When the pumpkin king reduces a creature to 0 Hit Points or Restrains a creature with Vine Snare, until the end of its n
[reskin] authored row numbers: "Harvest Momentum" — the call declared 0 number(s) promised
[reskin] free signature row: "Harvest Momentum" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Harvest Momentum" ("The pumpkin king's reaping arcs are a harvest; when it drops a creature to 0 Hit Points or Restrains one with its creeping vines, its Scythe attacks against oth [authored: the catalog held no shape for it]")
[reskin] weapons answered: Scythe = glaive
[reskin] weapon declared: "Scythe" is a glaive — the call's own answer
[reskin] weapon dice follow the weapon: the GM's "Scythe" is a glaive (d10) — "9 (1d8 + 5)" becomes "10 (1d10 + 5)"
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] name-canon stands down: the path answered homebrew on "lord of the harvest fields, a pumpkin-he" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] multiattack replacement clause: It can replace one attack with a use of Vine Snare (Recharge 5-6).
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Harvest Momentum" [no template]
[reskin] 2024 caps: "Harvest Momentum" — a condition or game term shipped lowercase
[reskin] sheet lint: citation-gate-mismatch: Multiattack: cites "Vine Snare", which is gated (Recharge 5-6), without "if available"
[reskin] lint: citation-gate-mismatch: Multiattack: cites "Vine Snare", which is gated (Recharge 5-6), without "if available"
[reskin] element expressed: Harvest Momentum carries "the great scythe and its reaping arcs" — "has Advantage on Scythe attacks against creatures other than the fallen or Restr"
[reskin] audit: [Harvest Momentum: The trait rewards reaping, but i… Points or Restrains a creature with Vine Snare")]
[reskin] audit defect: Traits/"Harvest Momentum" [model-written] medium undelivered — The trait rewards reaping, but it triggers only off Vine Snare failing a save or a kill — the scythe's own killing is already handled, and nothing about its reaping arcs is expressed; the trigger is narrow and the name promises a momentum mechanic the text barely delivers. — Widen the trigger so any creature brought low or entangled by the pumpkin king's own attacks feeds the trait. (about: "When the pumpkin king reduces a creature to 0 Hit Points or Restrains a creature with Vine Snare")
[reskin] clause unresolved: "Harvest Momentum" carries "The pumpkin king's reaping arcs are a harvest; when it d", which matches no clause on the sheet — no coverage credit by id
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] multiattack citation synced: "Multiattack" cites each row as the row is named — a gated row reads "if available" as print writes it, an ungated row reads bare
[reskin] sheet lint re-read at ship: 1 finding(s) stored before the audit and the derivation, 0 on the finished sheet
[reskin] done: "Pumpkin King" — donor brute-5-regenerator, CR 8
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
```

---

## 03-wharf-ledger

## 03. Wharf Ledger — CR 5

**Input:** `a dock enforcer with a lead pipe`
**Donor:** brute-5 -> CR 5
**Signature:** dropped

### Block
```
Wharf Ledger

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

CR 5 (XP 1,800; PB +3)

Actions

Multiattack. The ledger makes three Longsword attacks. It can replace one attack with a use of Shield Bash.

Longsword. Melee Attack Roll: +7, reach 5 ft. 11 (2d6 + 4) Slashing damage.

Shield Bash. Strength Saving Throw: DC 15, one creature within 5 feet that the ledger can see. Failure: 9 (2d4 + 4) Bludgeoning damage. If the target is a Medium or smaller creature, it has the Prone condition.

Reactions

Parry. Trigger: The ledger is hit by a melee attack roll while holding a weapon. Response: The ledger adds 3 to its AC against that attack, possibly causing it to miss.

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
!! Error generating response: TypeError: Failed to fetch
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs:246:26)
    at enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs:303:26)
    at saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796099124427:1762:30)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796099124427:1587:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796099124427:664:5)
!! [ENRICHMENT] Failed to enrich Pumpkin King: TypeError: Failed to fetch
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs:246:26)
    at enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs:303:26)
    at saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796099124427:1762:30)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796099124427:1587:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796099124427:664:5)
[path] class_npc — class fighter — "dock enforcer" (call)
[route] brute type=Humanoid mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute: ✓ ("dock enforcer") | brute: no line key in the words — the model's read of its quote
[concept] name: provided_name rejected — "a dock enforcer with a lead pipe" is written in lowercase inside a description; the generator names it
[concept] resolve: archetype=brute type=Humanoid typeFrom=the route call themes=armed/grasping mind=sapient style=— energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: the lead pipe, swung flat and low [object] | grabbing and hauling prey toward the pilings [behavior] | wharf-tough who trades blows and never backs off [behavior]
[concept] identity: A broad-shouldered dockhand who steps off the pier with a length of lead pipe already swinging, opening every fight with a flat crack to the ribs that knocks the breath out of whoever's on the receiving end. After that it settles into a slow circling trade — take a hit, give a worse one, plant its boots and dare you to come inside the pipe's reach. It never runs; when bloodied it gets calm and methodical, shepherding prey toward the water's edge and the pilings it knows the footing of.
[concept] lore: Hired muscle from the wharf gangs, men who took the lead pipe as their badge and never quite stopped being dockhands — they work the piers for whoever pays, and beat the rest out of the deep water.
[reskin] [path] class body: the fighter stands on the Gladiator — the class's own print block, nearest CR 5
[reskin] print canon defenses: HP 99 -> 112, AC 14 -> 16 — the Gladiator's at its own CR (a kobold sat at 21 HP where print is 7, critic form-ten 2026-10-01)
[reskin] print canon armor: 16 (studded leather, shield) — print's Gear line; the 2014 sheet prints it (the Goblin Boss wore "splint", canaries 2026-10-12)
[reskin] print canon array: STR 18, DEX 15, CON 16, INT 10, WIS 12, CHA 15 — the Gladiator's at its own CR; attack +6 -> +7, DC 15 (print's)
[reskin] donor: brute-5 -> CR 5
[reskin] seats: action <- "grabbing and hauling prey toward the pilings" | trait <- "the lead pipe, swung flat and low"
[reskin] [path] decides: class_npc on the Gladiator · class fighter (the matcher would have said homebrew)
[reskin] print canon: "a dock enforcer with a lead pipe" heads on the Gladiator — print's rows ride along; the seat stays
[reskin] class kit: riposte — the sheet cannot carry it here (role, CR band, movement or a denial)
[reskin] class kit: fighter — "dock enforcer": nothing to add — the sheet already answers it
[reskin] inline declared: "the ledger" — the call's own answer (kind), built from the name
[reskin] inline form: "the ledger" — the model's own reading of the name
[reskin] the sheet's declared ask: none — the route call named no mechanic
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a dock enforcer with a lead pipe" -> has (descriptive), head
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (1 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "The ledger hooks a creature with the crook of its lead pipe and hauls " names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "Planting its boots, the ledger fights like it owns the ground under it" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 30 of 30 answered; not true of this body: shield-bash, active-toll, random-ray, spew, herd, drain, shell-withdraw, rally, coating, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, aberrant-ground, faultless-tracker, web-walker, uncanny-sense, marking-light, sealed-body, warded-mending, mimicry, gaze-aura, death-burst, life-drain
[reskin] signature idea (action): "The ledger hooks a creature with the crook of its lead pipe and hauls it bodily along the fight, dragging it up to its speed toward the nearest water's edge or piling; a creature it has Grappled this way is pulled with it, boots scraping, and lands Prone at the end of the haul." [action/save/movement] [family: drag] — menu: throw-retrieve, ground-burst, escalating-dread, terror-pulse, push-prone, thrown-burst-seed, wind-up, slow-bolt, disarm (+ shelf: rampage, second-wind, aggro-curse, self-invisibility, focus, answering-strike, stunning-strike, charge-push, hook-rider, pounce, charge)
[reskin] composed candidates: none action — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires save/does movement; leading: slow-bolt (save/movement), disarm (save/movement), ground-burst (save/damage)
[reskin] word match declined by the call: disarm, push-prone — the key word does not mean the mechanic here
[reskin] seat takes its clause: "Pipe Hook" is HANDED "a dock enforcer with a lead pipe" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] seat takes its clause: "Pipe Hook" is HANDED "a dock enforcer with a lead pipe" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] rider refused — a push that undoes its own row: "hook-rider" moves the target away from "Lead Pipe", which swings 2x a round; the slot leaves and the seat looks elsewhere
[reskin] signature seat empty — no template held the idea and the seat wrote no row; nothing stands in (owner, 2026-11-23)
[reskin] condition rider rides the attack: trait — the payoff family composes a rider, so the idea is re-seated trait/always -> rider/on_hit; a condition imposed on a hit belongs on the attack row, with print's escape DC
[reskin] signature idea (trait): "Planting its boots, the ledger fights like it owns the ground under it: while it hasn't moved on its own turn it holds its footing against being shoved, knocked down, or dragged, and it strikes with the flat, low swing that drops a target Prone on a hit." [rider/on_hit/condition] [family: payoff] — menu: stunning-strike, charge-push, hook-rider, pounce, charge, bolt-restrain, bolt-mark (+ shelf: phobia, terrain-walk, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura, weapon-lodge, kill-denial)
[reskin] composed candidates on the menu: trait — composed:payoff:condition (the payoff family's options, built before the call looks)
[reskin] menu ordered by the idea's stamps: trait — idea fires on_hit/does condition; leading: stunning-strike (on_hit/condition), pounce (on_hit/condition), bolt-restrain (on_hit/condition)
[reskin] word match declined by the call: stunning-strike, bolt-restrain, bolt-mark, composed:payoff:condition, charge-push, hook-rider, charge — the key word does not mean the mechanic here
[reskin] closest refused: trait — "pounce" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: grants advantage on saves/checks against being shoved, knocked down, o)
[reskin] seat answered, but: the call said "Planting its boots, the ledger fights like it owns the ground under it: while it hasn't moved on its own turn it holds i" is carried by "Owns the Ground", and no such row is on this sheet — the clause stays open
[reskin] seat authoring refused: trait - the idea is a condition on a hit (re-seated trait/always -> rider/on_hit) and the authored row imposes Prone as a TRAIT; a condition imposed on a hit rides the attack row with its escape DC, never a trait (owner's ruling)
[reskin] seat asked again: trait — the first answer was refused (a condition imposed on a hit rides the attack row, never a trait); asking once more with the reason
[reskin] seat answered, but: the call said "Planting its boots, the ledger fights like it owns the ground under it: while it hasn't moved on its own turn it holds i" is carried by "Owns the Ground", and no such row is on this sheet — the clause stays open
[reskin] rider welded onto its attack: "Lead Pipe" carries the seat's Prone — a light effect adds no row (owner's ruling)
[reskin] seat landed on the second try: trait — "Lead Pipe" after "a condition imposed on a hit rides the attack row, never a trait"
[reskin] free signature row: "Lead Pipe" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] seat takes its clause: "Lead Pipe" is HANDED "a dock enforcer with a lead pipe" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] trait declined — the name is taken: "Lead Pipe" already names a row on this sheet and there is no other name for it (it carries no template name); the engine will not mint one, so the row leaves and the fallback stands in
[reskin] weapons answered: Lead Pipe = mace (lead pipe); Belaying Pin = club (belaying pin)
[reskin] weapon declared: "Lead Pipe" is a mace — the call's own answer
[reskin] weapon dice follow the weapon: "Lead Pipe" is a mace (d6) — "17 (3d8 + 4)" becomes "18 (4d6 + 4)", print's rule of keeping the die and scaling the count
[reskin] weapon reach follows the weapon: "Lead Pipe" is a mace — reach 10 ft becomes 5 ft (the table's own)
[reskin] weapon declared: "Belaying Pin" is a club — the call's own answer
[reskin] weapon dice keep the budget's die: "Belaying Pin" is a club (d4), but 5d4 passes print's largest d4 attack row (3d4) — "17 (3d8 + 4)" stands
[reskin] speed by body: a Humanoid walks 30 ft. (print's people; a hermit ran 50 — critic's audit 2026-10-02)
[reskin] speed by concept:  — the concept's movement set decides
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] print canon attack: "Spear" keeps print's hybrid frame — reach 5 ft. or range 20/60 ft. (the Gladiator's weapon is thrown)
[reskin] print canon attack: "Lead Pipe" -> "Spear" — the Gladiator's own row
[reskin] print canon multiattack: "the ledger makes three Spear attacks. It can replace one attack with a use of Shield Bash." — the Gladiator's own
[reskin] ranged row off: "Belaying Pin" leaves — the Gladiator carries no ranged row and the words name none
[reskin] print canon saves: proficient in STR, DEX, CON, WIS — the Gladiator's own set, at this sheet's stats and PB 3 (changed DEX, WIS)
[reskin] print canon skills: "Athletics +7, Perception +4" -> "Athletics +10, Performance +5" — the Gladiator's own skills, each derived from this sheet's stat and PB
[reskin] print canon row: Actions/Shield Bash — the Gladiator's own
[reskin] print canon row: Reactions/Parry — the Gladiator's own
[reskin] class weapon: Actions/"Spear" -> "Longsword" — a fighter fights with a longsword, not the Gladiator's
[reskin] dead name still carried — "Shield Bash" names a row that is still on the sheet; no sweep
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
audit finding below confidence gate: Shield Bash A dock enforcer wielding a lead pipe has no shield, so a Shield Bash action is not something this creature can plausibly perform as written.
[reskin] audit: [Shield Bash: The creature is described in the ask …r smaller creature, it has the Prone condition.")]
[reskin] audit defect: Actions/"Shield Bash" [print] medium undelivered — The creature is described in the ask as a dock enforcer with a lead pipe, but it carries a shield and a longsword; the Shield Bash name implies a shield the fiction never establishes, and no lead pipe appears anywhere. — Replace the shield/longsword loadout language with a lead-pipe implement so the entries match the requested creature. (about: "If the target is a Medium or smaller creature, it has the Prone condition.")
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 0 of 0 · path class_npc
[reskin] done: "Wharf Ledger" — donor brute-5, CR 5
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
```

---

## 04-gravefield-harrower

## 04. Gravefield Harrower — CR 7

**Input:** `a reaper with a scythe that drags the dying down into the earth`
**Donor:** brute-5 -> CR 7
**Signature:** dropped

### Block
```
Gravefield Harrower

Medium Undead, Neutral Evil

AC 14
Initiative -1 (9)

HP 135 (18d8 + 54)

Speed 40 ft., Burrow 30 ft.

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
8
-1
-1
WIS
18
+4
+4
MOD
SAVE
CON
16
+3
+6
CHA
18
+4
+4

Skills Athletics +7, Perception +7

Immunities Poison; Exhaustion, Poisoned

Senses tremorsense 60 ft.; Passive Perception 17

Languages Common plus the languages it knew in life

CR 7 (XP 2,900; PB +3)

Traits

Grave-Soil. Strength Saving Throw: DC 14, any creature that starts its turn in a 10-foot Emanation originating from the harrower. Failure: The target has the Prone condition. Success: The target is immune to this harrower's Grave-Soil for 24 hours.

Actions

Multiattack. The harrower makes two Scythe attacks.

Scythe. Melee Attack Roll: +7, reach 10 ft. 13 (2d8 + 4) Slashing damage plus 10 (3d6) Necrotic damage.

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
[path] homebrew — "a reaper with a scythe that drags the dying down into the earth" (call)
[route] brute type=Undead mechanics=grapple — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute: ✓ ("a reaper with a scythe") | brute: no line key in the words — the model's read of its quote
[concept] name: provided_name rejected — "Reaper" is written in lowercase inside a description; the generator names it
[concept] resolve: archetype=brute type=Undead typeFrom=the route call themes=grave/grasping mind=sapient style=— energy=Necrotic mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: grapple
[concept] signature elements: a scythe that drags the dying down into the earth [behavior] | body of griping grave-dirt and burial soil [body] | the scythe blade itself [object]
[concept] identity: The reaper opens by marking the weakest soul in reach — the bloodied, the downed, the faltering — and scythes wide to carve it open, not to finish it but to set the hook. Every round after, its scythe-blade drinks the spilled hurt of anything wounded near it and drags that failing life into the soil beneath its feet, rooting the victim knee-deep in griping grave-dirt until it drowns standing; those it fells it takes down whole, and the patch of torn earth they sink into stays raw and hungry. It fights to the death with a patient, silent certainty, never hurrying, because every round the ground gets more of them.
[concept] lore: It is what grew out of a battlefield's mass grave that was never given rites — a harvest-thing that still believes the dying belong to the soil and comes to collect the ones that linger.
[reskin] mind tier: INT 6 -> 15 — the call read this creature as capable at CR 7
[reskin] mind tier: WIS 10 -> 18 — the call read this creature as formidable at CR 7
[reskin] mind tier: CHA 6 -> 18 — the call read this creature as formidable at CR 7
[reskin] donor: brute-5 -> CR 7
[reskin] seats: action <- "a scythe that drags the dying down into the earth" | trait <- "body of griping grave-dirt and burial soil"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] ranged row off: Ranged Attack — this body is not a thrower, a caster, artillery, or a giant, and the concept claims no ranged mode (print: a claw-and-bite body has no ranged row)
[reskin] named parts: Scythe (slot) — the user's words, the engine's numbers
[reskin] energy rides the named weapon: "Scythe" is a scythe, so the blow stays Slashing and Necrotic rides it rather than folding into the blow (print: 11 of 53 weapon rows carry an energy rider)
[reskin] named parts landed: 1 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the harrower" — the call's own answer (kind), built from the name
[reskin] inline form: "the harrower" — the model's own reading of the name
[reskin] the sheet's declared ask: grapple — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] the clause is its own quote: trigger "at_will" stands on "drags the dying down into the earth" — the call offered no separate quote and needs none (1b)
[reskin] the clause is its own quote: limit "at_will" stands on "drags the dying down into the earth" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "a reaper with a scythe" -> has (descriptive), head | "drags the dying down into the earth" -> has (mechanical) [asked: at_will/at_will/save_single] [askMechanic: snare]
[reskin] open asks handed to the idea call: "drags the dying down into the earth" [snare]
[reskin] idea anchored: action — "When the Harrower hits a creature with its Scythe, grave-dirt boils up" answers the GM's "drags the dying down into the earth"
[reskin] idea unanchored: trait — "The ground beneath the Harrower's feet is raw, griping grave-soil, and" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 34 of 34 answered; not true of this body: shield-bash, active-toll, random-ray, spew, herd, shell-withdraw, rally, coating, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, faultless-tracker, web-walker, energy-aura, noxious-aura, marking-light, sealed-body, warded-mending, mimicry, gaze-aura, death-burst
[reskin] pick: "drags the dying down into the earth" — none (none); not acted on: no template — missing: pulling a dying creature down into the earth; no template buries, drags, or imprisons a creature und
[reskin] menu: taste stands down — action answers the GM's "drags the dying down into the earth", so role and style do not filter the menu (legality still does); 9 template(s) offered
[reskin] signature idea (action): "When the Harrower hits a creature with its Scythe, grave-dirt boils up around the wound and grips fast: the target must succeed on a Strength (Athletics) check or be Grappled (escape DC equal to the harrower's grapple DC) as soil roots it knee-deep. Until the grapple ends the target's speed is halved and it cannot stand from Prone or rise above the dirt, and the harrower drags it with its own move" [rider/on_hit/condition] [family: drag] — menu: affliction, contagion, stunning-strike, charge-push, hook-rider, pounce, life-drain, charge, isolation (+ shelf: thrown-burst, ground-burst, burrow-ambush, escalating-dread, terror-pulse, push-prone, thrown-burst-seed, drain, wind-up, execute, lure, pacify, slow-bolt, sensory-strike, disarm, delayed-brand, curse-debt, reveal, blighted-ground, rampage, second-wind, aggro-curse, self-invisibility, focus, patient-defense, lay-on-hands, feint-slip, answering-strike, riposte)
[reskin] lead by this seat's own clause: action — "snare" from the clause this seat serves, not the sheet's "grapple"
[reskin] composed candidates: none action — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does condition; leading: affliction (on_hit/condition), contagion (on_hit/condition), stunning-strike (on_hit/condition)
[reskin] keys would have bound: action — hook-rider (drag, drags)
[reskin] classification handed to the fit call: mechanic=grapple shape=save_single when=at_will often=at_will
[reskin] word match declined by the call: affliction, contagion, stunning-strike, pounce, life-drain, charge-push, charge, isolation, pacify, blighted-ground, execute, rampage — the key word does not mean the mechanic here
[reskin] closest refused: action — "hook-rider" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: restrains the target in place as a grapple the creature can drag along)
[reskin] clause already answered: "drags the dying down into the earth" is carried by "Sinking Grasp" — the seat read the sheet and declined to write a second row for it
[reskin] seat stands down: action — "drags the dying down into the earth" is already carried by a row on this sheet; no second row is written for it
[reskin] decline reason: action — the call answered none and names it "no_fit" — the GM's words key hook-rider, which the pool did not offer for this idea's declared trigger (since 2026-10-27 the keys rank and gate but no longer inject)
[reskin] key match declined: action — "hook-rider" is keyed by the GM's drag+drags and was on the call's menu, which the call read as no fit; since 2026-10-26 the words no longer seat it first — the idea's stamps order the menu — so this records a decline, not an overruled nomination
[reskin] signature miss: action — "When the Harrower hits a creature with its Scythe, grave-dirt boils up around the wound and grips fast: the target must succeed on a Strength (Athletics) check or be Grappled (escape DC equal to the harrower's grapple DC) as soil roots it knee-deep. Until the grapple ends the target's speed is halved and it cannot stand from Prone or rise above the dirt, and the harrower drags it with its own move" [rider/on_hit/condition] — the model found no template that holds it (offered: affliction, contagion, stunning-strike, pounce, life-drain, charge-push, hook-rider, charge, isolation, pacify, blighted-ground, execute, rampage)
[reskin] signature seat empty — no template held the idea and the seat wrote no row; nothing stands in (owner, 2026-11-23)
[reskin] signature idea (trait): "The ground beneath the Harrower's feet is raw, griping grave-soil, and it spreads where it walks: any creature that starts its turn in the torn earth must succeed on a Strength saving throw or be knocked Prone as the soil clutches at its ankles, and a creature that is already Prone there has its speed reduced until it stands clear of the patch." [trait/start_of_turn/condition] [family: zone] — menu: phobia, terrain-walk, aberrant-ground, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, uncanny-sense, earth-glide, tunneler, berserk, shielded-mind, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura, kill-denial (+ shelf: weapon-lodge)
[reskin] menu ordered by the idea's stamps: trait — idea fires start_of_turn/does condition; leading: truth-aura (start_of_turn/condition), fear-aura (start_of_turn/condition), phobia (always/condition)
[reskin] keys would have bound: trait — earth-glide (earth)
[reskin] classification handed to the fit call: mechanic=grapple shape=save_single when=at_will often=at_will
[reskin] word match declined by the call: truth-aura, fear-aura, phobia, berserk, kill-denial, terrain-walk, tunneler, undead-fortitude — the key word does not mean the mechanic here
[reskin] closest refused: trait — "aberrant-ground" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: a Strength save for creatures starting their turn in the patch or be k)
[reskin] seat answered, but: the call said "The ground beneath the Harrower's feet is raw, griping grave-soil, and it spreads where it walks: any creature that star" is carried by "Grave-Soil", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: trait — the call was asked to write a trait for "The ground beneath the Harrower's feet is raw, griping grave-soil, and" and wrote no row of that kind (refused: "Grave-Soil" — a trait is not a save — the save form takes stat, target and effect as fields and the engine renders the sentence) (it belongs in the description)
[reskin] seat asked again: trait — the first answer was refused ("Grave-Soil" — a trait is not a save — the save form takes stat, target and effect as fields and the engine re); asking once more with the reason
[reskin] seat answered, but: the call said "any creature that starts its turn in the torn earth must succeed on a Strength saving throw or be knocked Prone as the s" is carried by "Grave-Soil", and no such row is on this sheet — the clause stays open
[reskin] aura written from print's own form: "Grave-Soil" — a 10-foot Emanation, Prone until the start of the target's next turn, with print's immunity line (the Ghast's Stench)
[reskin] seat landed on the second try: trait — "Grave-Soil" after ""Grave-Soil" — a trait is not a save — the save form takes stat, target and effe"
[reskin] free signature row: "Grave-Soil" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] trait declined — the name is taken: "Grave-Soil" already names a row on this sheet and there is no other name for it (it carries no template name); the engine will not mint one, so the row leaves and the fallback stands in
[reskin] sort: "drags the dying down into the earth" — needs a row (dragging the dying into earth is a table effect no listed ability performs)
[reskin] repair: 1 clause(s) with no row — "drags the dying down into the earth"; one targeted call with the sheet as context
[reskin] authored trait refused: "Earth-Swallowing" — a trait cannot put the Restrained condition on another creature with no saving throw, and a trait has nowhere to hold one. Where it fires because the creature was HIT, answer in "reactions" with a trigger and a "save" object; where it fires on creatures NEAR it, answer in "auras"; the clause folds to description
[reskin] repair answer: attacks 0, saves 0, traits 0, reactions 0, answered [], unplaced ["description:drags the dying down into the earth"]
[reskin] clause answered in prose: "drags the dying down into the earth" — the call read the sheet and judged it description, not a row; the words reach the description instead
[reskin] repair: the answer held no rows — the clauses stay unplaced
[reskin] weapons answered: Scythe = scythe
[reskin] languages by mind: "None" -> "Common plus the languages it knew in life" (sapient)
[reskin] immunities stamped for type: Undead -> Poison; Exhaustion, Poisoned
[reskin] name-canon stands down: the path answered homebrew on "a reaper with a scythe that drags the dy" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] free-row budget by card size: CR 7 sits in band 6-9, where print runs 3-5 rows (p20-p90, Multiattack excluded); this card already carries 1 fixed row(s), so the free-row budget is 2 rather than 1 — the card is thin and can afford more
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 2) — "Grave-Soil" [no template]
[reskin] asked but unanswered: "drags the dying down into the earth" asked for at_will/at_will and no row binds the clause
[reskin] lint fixed: prone-duration — the lint's own deterministic surgery, applied before the gate reads the sheet
[reskin] lint: 0 findings
[reskin] audit: [Grave-Soil: The Emanation has no positioning rule …10-foot Emanation originating from the harrower")]
[reskin] audit defect: Traits/"Grave-Soil" [model-written] low untrackable — The Emanation has no positioning rule tied to a trigger and the trait never states whether the harrower can exclude itself or allies, leaving the GM to adjudicate a moving aura per creature per turn with no anchor timing. — State the aura as a static radius that resolves at the start of each creature's turn, with an explicit exclusion clause for the harrower itself. (about: "any creature that starts its turn in a 10-foot Emanation originating from the harrower")
[reskin] [gap] restrains the target in place as a grapple the creature can drag along — "When the Harrower hits a creature with its Scythe, grave-dirt boils up around the wound and grips fast: the target must succeed on a Strength (Athletics) check or be Grappled (escape DC equal to the harrower's grapple DC) as soil roots it knee-deep. Until the grapple ends the target's speed is halved and it cannot stand from Prone or rise above the dirt, and the harrower drags it with its own move" — Gravefield Harrower [seat: action [rider/on_hit/condition]] (closest offered: hook-rider) [effect: condition] [menu: affliction contagion stunning-strike pounce life-drain charge-push hook-rider charge isolation pacify blighted-ground execute rampage] [same-cell unoffered: snatch bolt-restrain bolt-mark] [same-seat rejected: snatch:movement bolt-restrain:role bolt-drag:role bolt-mark:role] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path homebrew
[reskin] done: "Gravefield Harrower" — donor brute-5, CR 7
[reskin] ledger: 1 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 1 open (1 never-written)
[judge] 1 request(s): 0 yes, 0 part, 1 no
[judge] "drags the dying down into the earth" — no — missing: does not drag dying creatures down into the earth [engine: open]
```

---

## 05-gallowren-the-condemned

## 05. Gallowren the Condemned — CR 6

**Input:** `an executioner with a headsman's axe who seizes prisoners`
**Donor:** brute-5-grappler -> CR 6
**Signature:** library

### Block
```
Gallowren the Condemned

Medium Humanoid, Neutral

AC 14
Initiative -1 (9)

HP 112 (15d8 + 45)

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
18
+4
+4

Skills Athletics +7, Perception +5

Senses Passive Perception 15

Languages Common

CR 6 (XP 2,300; PB +3)

Actions

Multiattack. Gallowren makes two Headsman's Axe attacks.

Headsman's Axe. Melee Attack Roll: +7, reach 5 ft. 23 (3d12 + 4) Slashing damage, and Gallowren has Advantage on its next attack roll against the target before the end of its next turn.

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
[path] homebrew — "an executioner with a headsman's axe who seizes prisoners" (call)
[route] brute-grappler type=Humanoid mechanics=grapple, engulf — casts: the call reads no worked magic here | hold_shape: grip on the GM's own words "seizes prisoners" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-grappler: ✓ ("seizes prisoners") | brute-grappler: key "seizes" (class verb)
[concept] hints: grappler→style ✓ ("seizes prisoners")
[concept] resolve: archetype=brute type=Humanoid typeFrom=the route call themes=armed/grave mind=sapient style=grappler energy=Necrotic mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: grapple, engulf
[concept] signature elements: seizing prisoners in a hooked gauntlet [behavior] | the headsman's axe [object] | cold iron chains and hide [body]
[concept] identity: The executioner opens by seizing a prisoner with a hooked gauntlet of cold iron, then drags the struggling captive into position and brings the headsman's axe down — the grapple is the wind-up, not a holding contest. Every round after, it re-grips a fresh victim while its burdened chain and iron-hard hide shrug off interruption, favoring prey it has already marked as condemned. It does not flee; it is patient, ceremonial, and quietly certain, and will trade hits just to complete one more lawful beheading.
[concept] lore: A condemned man who took the headsman's oath to survive the block, he now works the gallows-road for the crown's forgotten debts, taking prisoners because the sentence is not complete until the axe has spoken.
[reskin] energy withheld: Necrotic on a Humanoid with no Necrotic in the concept's own words (fixed phrases read first)
[reskin] mind tier: INT 4 -> 15 — the call read this creature as capable at CR 6
[reskin] mind tier: WIS 10 -> 15 — the call read this creature as capable at CR 6
[reskin] mind tier: CHA 4 -> 18 — the call read this creature as formidable at CR 6
[reskin] donor: brute-5-grappler -> CR 6
[reskin] seats: action <- "seizing prisoners in a hooked gauntlet" | trait <- "the headsman's axe"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] engulf engine: Cage — the body's own verb
[reskin] named parts: Headsman's Axe (slot) — the user's words, the engine's numbers
[reskin] named parts landed: 1 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] features: Vex on Headsman's Axe — the feature table, no call
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "Gallowren" — the call's own answer (person), built from the name
[reskin] inline form: "Gallowren" — the model's own reading of the name
[reskin] the sheet's declared ask: grapple — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] the clause is its own quote: trigger "at_will" stands on "an executioner with a headsman's axe" — the call offered no separate quote and needs none (1b)
[reskin] the clause is its own quote: trigger "at_will" stands on "seizes prisoners" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "an executioner with a headsman's axe" -> has (mechanical) [asked: at_will/attack] | "seizes prisoners" -> has (mechanical) [asked: at_will/attack] [askMechanic: grapple]
[reskin] open asks handed to the idea call: "seizes prisoners" [grapple]
[reskin] idea anchored: action — "Gallowren lashes out with the hooked gauntlet at one creature in reach" answers the GM's "seizes prisoners"
[reskin] idea unanchored: trait — "Gallowren's guilt is a sentence not yet read: the first time each turn" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 29 of 29 answered; not true of this body: shield-bash, active-toll, random-ray, spew, herd, drain, shell-withdraw, rally, coating, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, uncanny-sense, marking-light, sealed-body, warded-mending, mimicry, gaze-aura, death-burst, life-drain
[reskin] engulf engine withheld: Bonus Actions/"Cage" leaves — the route call read this creature's hold as grip, not contain; the grapple stands and citations of the row are swept
[reskin] pick: "seizes prisoners" — none (none); not acted on: no template — missing: grabbing or holding a prisoner; no template applies a grapple or capture
[reskin] menu: taste stands down — action answers the GM's "seizes prisoners", so role and style do not filter the menu (legality still does); 17 template(s) offered
[reskin] menu pruned: action — push-prone, exploiter (the sheet cannot render them)
[reskin] signature idea (action): "Gallowren lashes out with the hooked gauntlet at one creature in reach; on a failed Strength save the target is Grappled and hooked, and the hook drags it up to its speed toward Gallowren as part of the same motion. A creature hooked this way can be caged or hauled into position, and the iron hook leaves the target unable to slip free by ordinary means." [action/save/condition] [family: drag] — menu: condition-payoff, throw-retrieve, ground-burst, escalating-dread, terror-pulse, thrown-burst-seed, wind-up, thrown-burst, execute, lure, pull-through, pacify, slow-bolt, sensory-strike, disarm, curse-debt, reveal (+ shelf: delayed-brand, second-wind, aggro-curse, self-invisibility, focus, rampage, patient-defense, lay-on-hands, feint-slip, answering-strike, riposte, affliction, contagion, stunning-strike, charge-push, pounce, isolation, charge)
[reskin] composed candidates: none action — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — grapple: pull-through
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: pull-through (save/movement), escalating-dread (save/condition), terror-pulse (save/condition)
[reskin] keys would have bound: action — throw-retrieve (axe)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=attack when=at_will
[reskin] word match declined by the call: lure, pacify, sensory-strike, escalating-dread, terror-pulse, reveal, curse-debt, condition-payoff — the key word does not mean the mechanic here
[reskin] closest refused: action — "pull-through" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: on a failed save, grabs the target and drags it close so it can be cag)
[reskin] seat answered, but: the call said "seizes prisoners" is carried by "Cage", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: action — the call was asked to write an action for "Gallowren lashes out with the hooked gauntlet at one creature in reach" and wrote no row of that kind
[reskin] seat asked again: action — the first answer was refused (you wrote no row of the kind asked for (an action)); asking once more with the reason
[reskin] seat authored nothing: action — the call was asked to write an action for "Gallowren lashes out with the hooked gauntlet at one creature in reach" and wrote no row of that kind (it belongs in the description)
[reskin] seat refused twice: action — first: you wrote no row of the kind asked for (an action); second: it belongs in the description; the seat stays empty
[reskin] the declared ask's own template lands: action — the sheet's declared ask is "grapple", the seat that carries it ended with no row, and "pull-through" answers that mechanic and was not declined as a word mismatch (owner's R4)
[reskin] free signature row: action — "pull-through" quotes nothing the GM typed and matches no key-table verb, but the call names the element it expresses: "seizing prisoners in a hooked gauntlet" — a receipt the trait seat can produce. Earns no clause credit; the homebrew path allows 1 and this is number 1
[reskin] value check: "Hooked Gauntlet" EV 11.4 vs floor 10.9 (one attack of 2) — added Success: Half
[reskin] pull-through declined — no verb matched: "Hooked Gauntlet" fitted by shape alone, and this template is reached by a verb — through walls, drown, phase — because what it writes is a body passing through solid matter. The seat goes on as it does for any other miss (owner, 21 November)
[reskin] signature idea (trait): "Gallowren's guilt is a sentence not yet read: the first time each turn a creature within reach escapes a grapple or moves away from him, the chain and hook swing to reclaim it — the creature must succeed on a Dexterity save or be dragged back and Grappled again, its flight ending in cold iron." [trait/start_of_turn/condition] [family: sentinel] — menu: phobia, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura, kill-denial (+ shelf: weapon-lodge)
[reskin] verb gate stands down: trait — no template shares a verb, but 2 template(s) whose declared stamps match the idea (start_of_turn/condition): truth-aura, fear-aura; the declared data is the warrant and the call is worth making
[reskin] composed candidates: none trait — the sentinel family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires start_of_turn/does condition; leading: truth-aura (start_of_turn/condition), fear-aura (start_of_turn/condition), phobia (always/condition)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=attack when=at_will
[reskin] word match declined by the call: truth-aura, phobia, bound — the key word does not mean the mechanic here
[reskin] closest refused: trait — "fear-aura" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: reactive saving throw when a creature escapes the grapple or moves awa)
[reskin] seat answered, but: the call said "Gallowren's guilt is a sentence not yet read: the first time each turn a creature within reach escapes a grapple or move" is carried by "Cold Iron Reclaim", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: trait — the call was asked to write a trait for "Gallowren's guilt is a sentence not yet read: the first time each turn" and wrote no row of that kind (refused: "Cold Iron Reclaim" — the call counts 2 number(s) the row promises and only 1 are written — a promised amount, area or bonus with no number cannot be run)
[reskin] seat asked again: trait — the first answer was refused ("Cold Iron Reclaim" — the call counts 2 number(s) the row promises and only 1 are written — a promised amount,); asking once more with the reason
[reskin] seat answered, but: the call said "Gallowren's guilt is a sentence not yet read: the first time each turn a creature within reach escapes a grapple or move" is carried by "Cold Iron Reclaim", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: trait — the call was asked to write a trait for "Gallowren's guilt is a sentence not yet read: the first time each turn" and wrote no row of that kind (refused: "Cold Iron Reclaim" — it fires "the first time each turn", which print never writes (0 of 329))
[reskin] seat refused twice: trait — first: "Cold Iron Reclaim" — the call counts 2 number(s) the row promises and only 1 are written ; second: "Cold Iron Reclaim" — it fires "the first time each turn", which print never writes (0 of ; the seat stays empty
[reskin] decline reason: trait — the call answered none and names it "no_fit"
[reskin] signature miss: trait — "Gallowren's guilt is a sentence not yet read: the first time each turn a creature within reach escapes a grapple or moves away from him, the chain and hook swing to reclaim it — the creature must succeed on a Dexterity save or be dragged back and Grappled again, its flight ending in cold iron." [trait/start_of_turn/condition] — the model found no template that holds it (offered: truth-aura, fear-aura, phobia, berserk, kill-denial, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, shielded-mind, relentless-pursuit, bound, relic-object, undead-fortitude)
[reskin] sort: "seizes prisoners" — needs a row (grappling/seizing prisoners is a table action no ability covers)
[reskin] credit check: 2 request(s) — 1 yes, 0 part, 1 no
[reskin] repair: 1 clause(s) with no row — "seizes prisoners"; one targeted call with the sheet as context
[reskin] authored trait refused: "Headsman's Axe" — "Headsman's Axe" is not an attack on this sheet — name one of: (none); the clause folds to description
[reskin] repair answer: attacks 0, saves 0, traits 0, reactions 0, answered [], unplaced []
[reskin] repair: the answer held no rows — the clauses stay unplaced
[reskin] weapons answered: Headsman's Axe = greataxe
[reskin] weapon declared: "Headsman's Axe" is a greataxe — the call's own answer (the name alone read handaxe)
[reskin] weapon dice follow the weapon: the GM's "Headsman's Axe" is a greataxe (d12) — "22 (4d8 + 4)" becomes "23 (3d12 + 4)"
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] name-canon stands down: the path answered homebrew on "an executioner with a headsman's axe who" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] free-row budget by card size: CR 6 sits in band 6-9, where print runs 3-5 rows (p20-p90, Multiattack excluded); this card already carries 1 fixed row(s), so the free-row budget is 2 rather than 1 — the card is thin and can afford more
[reskin] ask vs row ok: "an executioner with a headsman's axe" -> "Headsman's Axe" — trigger at_will
[reskin] asked but unanswered: "seizes prisoners" asked for at_will and no row binds the clause
[reskin] lint: 0 findings
[reskin] audit: [Headsman's Axe: The row grants Advantage on Gallow…inst the target before the end of its next turn")]
[reskin] audit defect: Actions/"Headsman's Axe" [model-written] medium weak — The row grants Advantage on Gallowren's NEXT attack against the target, but it makes two of these attacks in a Multiattack, so the self-granted Advantage either feeds the same action's second swing or evaporates — the fiction of aiming a headsman's blow after a hit never lands as a distinct payoff. — Make the rider a distinct payoff the player can feel (e.g. the follow-up Advantage should apply to a clearly separate attack or produce a tangible threat), or drop it in favor of a clean damage row. (about: "Gallowren has Advantage on its next attack roll against the target before the end of its next turn")
[reskin] [gap] on a failed save, grabs the target and drags it close so it can be caged or repositioned — "Gallowren lashes out with the hooked gauntlet at one creature in reach; on a failed Strength save the target is Grappled and hooked, and the hook drags it up to its speed toward Gallowren as part of the same motion. A creature hooked this way can be caged or hauled into position, and the iron hook leaves the target unable to slip free by ordinary means." — Gallowren the Condemned [seat: action [action/save/condition]] (closest offered: pull-through) [effect: movement] [menu: pull-through escalating-dread terror-pulse lure pacify sensory-strike reveal condition-payoff ground-burst thrown-burst-seed wind-up thrown-burst execute slow-bolt disarm curse-debt throw-retrieve feint-slip] [same-cell unoffered: swallow gaze-single snare seal shield-bash random-ray snare-bolt push-prone exploiter] [same-seat rejected: swallow:deny-type trample:style leap:size gaze-single:role snare:role reel:role seal:role shield-bash:body-verdict hook-drag:hold-shape active-toll:body-verdict random-ray:body-verdict spew:body-verdict burrow-ambush:movement obstacle-pull:role snare-bolt:role herd:body-verdict drain:body-verdict blighted-ground:role] [row dropped]
[reskin] [gap] reactive saving throw when a creature escapes the grapple or moves away, dragging it back and re-grappling it — "Gallowren's guilt is a sentence not yet read: the first time each turn a creature within reach escapes a grapple or moves away from him, the chain and hook swing to reclaim it — the creature must succeed on a Dexterity save or be dragged back and Grappled again, its flight ending in cold iron." — Gallowren the Condemned [seat: trait [trait/start_of_turn/condition]] (closest offered: fear-aura) [effect: movement] [menu: truth-aura fear-aura phobia berserk kill-denial bloodied-fury blood-frenzy pack-tactics death-restoration shielded-mind relentless-pursuit bound relic-object undead-fortitude] [same-cell unoffered: noxious-aura gaze-aura] [same-seat rejected: energy-aura:deny-type noxious-aura:deny-type warded-mending:body-verdict gaze-aura:body-verdict] [row dropped]
[reskin] signature outcome: 2 of 2 accepted signature pick(s) never reached the sheet — 2x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 2 of 2 (2x the call named no template for the pick) · path homebrew
[reskin] record reconciled: "Headsman's Axe" no longer imposes Grappled, Restrained — the clause left, so the record goes with it
[reskin] done: "Gallowren the Condemned" — donor brute-5-grappler, CR 6
[reskin] ledger: 2 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 1 open (1 never-written)
[judge] 2 request(s): 1 yes, 0 part, 1 no
[judge] "an executioner with a headsman's axe" — yes (Headsman's Axe) [engine: answered (Headsman's Axe)]
[judge] "seizes prisoners" — no — missing: no ability to seize or capture prisoners [engine: open]
```

---

## 06-drowned-gaffer

## 06. Drowned Gaffer — CR 5

**Input:** `a drowned fisherman with a gaff hook that hauls people under`
**Donor:** skirmisher-8-hurler -> CR 5 (invented — no printed peer)
**Signature:** dropped

### Block
```
Drowned Gaffer

Medium Undead, Neutral

AC 16
Initiative +3 (13)

HP 90 (12d8 + 36)

Speed 40 ft., Swim 40 ft.

MOD
SAVE
STR
18
+4
+4
INT
10
+0
+0
MOD
SAVE
DEX
16
+3
+6
WIS
14
+2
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

Skills Perception +5, Stealth +6

Immunities Poison; Exhaustion, Poisoned

Senses darkvision 60 ft.; Passive Perception 15

Languages None

CR 5 (XP 1,800; PB +3)

Traits

Wading Stride. The gaffer ignores Difficult Terrain, and Opportunity Attacks against it are made with Disadvantage.

Actions

Multiattack. The gaffer makes three attacks, using Gaff or Hook Line in any combination.

Gaff. Melee Attack Roll: +6, reach 5 ft. 6 (1d6 + 3) Piercing damage plus 4 (1d8) Necrotic damage.

Hook Line. Ranged Attack Roll: +6, range 20/60 ft. 7 (1d8 + 3) Piercing damage. Hit or Miss: Immediately after the attack, its barnacled gaff returns to the gaffer's grasp.

Snagged Reel (Recharge 5-6). The gaffer hurls its barnacled gaff at a point it can see within 90 feet. Dexterity Saving Throw: DC 13, each creature in a 5-foot-radius Sphere centered on that point. Failure: 31 (9d6) Necrotic damage. If the target is Large or smaller, it has the Prone condition. Success: Half damage.

Bonus Actions

Fleet Agility. The gaffer takes the Dash or Disengage action.

Reactions

Drowned Hand. Trigger: A creature the gaffer can see within 5 feet of it hits it with a melee attack or tries to escape a grapple it is in. Response—Strength Saving Throw: DC 13, the triggering creature. Failure: The target has the Grappled condition (escape DC 15). Success: The gaffer doesn't grapple the creature.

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
[path] homebrew — "a drowned fisherman with a gaff hook that hauls people under" (call)
[route] skirmisher-hurler type=Undead mechanics=thrown-weapon, grapple — casts: the call reads no worked magic here | hold_shape: reach on the GM's own words "a gaff hook that hauls people under" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | skirmisher-hurler: ✓ ("a gaff hook that hauls people under") | lurker-phantom: the call read "drowned" as not meaning that mechanic here — no override | skirmisher-hurler stands: every key that would override it was read as a figure of speech | skirmisher-hurler: no line key in the words — the model's read of its quote
[concept] name: provided_name rejected — "Drowned Fisherman" is written in lowercase inside a description; the generator names it
[concept] resolve: archetype=skirmisher type=Undead typeFrom=the route call themes=grave/aquatic mind=bestial style=hurler energy=Necrotic mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: thrown-weapon, grapple
[concept] signature elements: gaff hook that snares and hauls prey under [object] | coiled reeling line of barnacled rope [object] | the pull into deep water and the drowning grip [behavior]
[concept] identity: The drowned fisherman wades into a fight casting its gaff line — a barnacled rope coiled in its rotted hand — to snag a victim and reel them thrashing into the shallows, where the water and its own waterlogged grip do the real killing. Every round after that it circles, dragging slack, jerking the hook to rip and trip, only committing its own barnacle-encrusted body to a grapple once prey is already spent and choking. It is patient and methodical the way a man gutting a catch is patient, never toying, never fleeing — it has all the time the deep gives it and simply reels until nothing pulls back.
[concept] lore: A fisherman who went under with his line still hooked to something, he rose again with the gaff as the only thing he remembers how to use, and now he fishes the shallows for anything warm enough to drown.
[reskin] mind tier held: INT stays 10 against "ordinary" — the call read this creature as bestial, so only "feeble" could lower its INT
[reskin] mind tier held: WIS stays 14 against "capable" — the card's save DC 13 derives from WIS 14 and from no physical score
[reskin] mind tier: CHA 10 -> 6 — the call read this creature as feeble at CR 5
[reskin] donor: skirmisher-8-hurler -> CR 5 (invented — no printed peer)
[reskin] seats: action <- "the pull into deep water and the drowning grip" | trait <- "gaff hook that snares and hauls prey under"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the gaffer" — the call's own answer (kind), built from the name; the rules would have said "Gaffer"
[reskin] inline on stamped rows: "Gaffer" -> "the gaffer" on 0 rows — they were written before the name's form was settled
[reskin] inline form: "the gaffer" — the model's own reading of the name
[reskin] the sheet's declared ask: grapple — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a drowned fisherman with a gaff hook" -> has (descriptive), head | "hauls people under" -> has (mechanical) [asked: save_single] [askMechanic: grapple]
[reskin] open asks handed to the idea call: "hauls people under" [grapple] (1 descriptive head(s) withheld — the call is shown asks, not the creature)
[reskin] idea anchored: action — "When the gaffer hits a creature with Gaff, it can sink the barb and re" answers the GM's "hauls people under"
[reskin] idea unanchored: trait — "Drowned Hand. The gaffer's barnacled grip is a fisherman's grip: it ha" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 29 of 29 answered; not true of this body: shield-bash, coating, phase-slip, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, warded-mending, mimicry, gaze-aura, blurred-form, death-burst, kill-denial
[reskin] pick: "hauls people under" — hook-drag (partial); not acted on: called partial, not exact — missing: Grabs and drags the target to the gaffer, but doesn't haul it under the water (no submersion or drow
[reskin] menu: taste stands down — action answers the GM's "hauls people under", so role and style do not filter the menu (legality still does); 19 template(s) offered
[reskin] menu pruned: action — thrown-burst-seed, push-prone (the sheet cannot render them)
[reskin] signature idea (action): "When the gaffer hits a creature with Gaff, it can sink the barb and reel: the target makes a Strength saving throw (DC 13), and on a failure it is Grappled (escape DC 13) and pulled into the gaffer's space or the nearest body of water the gaffer can see. While Grappled this way, the target can't breathe and takes necrotic damage at the start of each of its turns as the gaffer holds it under." [action/save/condition] [family: drag] — menu: snare, reel, condition-payoff, throw-retrieve, lure, snare-bolt, sensory-strike, disarm, exploiter, execute, hook-drag, pull-through, obstacle-pull, pacify, escalating-dread, terror-pulse, slow-bolt, curse-debt, reveal (+ shelf: delayed-brand, patient-defense, second-wind, aggro-curse, self-invisibility, focus, feint-slip, rampage, lay-on-hands, snap-shot, riposte, answering-strike, affliction, contagion, stunning-strike, charge-push, hook-rider, pounce, isolation, life-drain, bolt-mark, bolt-restrain, bolt-drag, charge)
[reskin] composed candidates: none action — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — grapple: reel, hook-drag, pull-through, hook-rider
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: reel (save/movement), hook-drag (save/movement), pull-through (save/movement)
[reskin] keys would have bound: action — hook-drag, hook-rider (hook, haul, under, hooks, gaff)
[reskin] classification handed to the fit call: mechanic=thrown-weapon, grapple shape=save_single
[reskin] word match declined by the call: hook-drag, reel, bolt-drag, snare, pull-through, obstacle-pull — the key word does not mean the mechanic here
[reskin] rider refused — a push that undoes its own row: "hook-rider" moves the target away from "Gaff", which swings 3x a round; the slot leaves and the seat looks elsewhere
[reskin] signature seat empty — no template held the idea and the seat wrote no row; nothing stands in (owner, 2026-11-23)
[reskin] trait gated by AC: "guarded-stance" is off the menu — AC 16 already beats print's 15 at CR 5, and print ships no persistent Disadvantage-to-be-hit trait (0 of 329)
[reskin] menu pruned: trait — guarded-stance (the sheet cannot render them)
[reskin] signature idea (trait): "Drowned Hand. The gaffer's barnacled grip is a fisherman's grip: it has Advantage on Strength (Athletics) checks to maintain a grapple, and it can grapple a creature up to one size larger than itself. A creature Grappled by the gaffer has its Speed reduced to 0 and can't take Reactions." [trait/always/condition] [family: drag] — menu: spider-climb, phobia, terrain-walk, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, evasion, relentless-pursuit, bound, relic-object, guarded-stance, undead-fortitude, truth-aura, fear-aura, assassinate
[reskin] verb gate stands down: trait — no template shares a verb, but 2 template(s) whose declared stamps match the idea (always/condition): phobia, berserk; the declared data is the warrant and the call is worth making
[reskin] composed candidates: none trait — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does condition; leading: phobia (always/condition), berserk (always/condition), spider-climb (always/movement)
[reskin] classification handed to the fit call: mechanic=thrown-weapon, grapple shape=save_single
[reskin] word match declined by the call: bound, terrain-walk, spider-climb — the key word does not mean the mechanic here
[reskin] closest refused: trait — "relentless-pursuit" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: a grappled creature's Speed is reduced to 0 and it can't take Reaction)
[reskin] seat answered, but: the call said "The gaffer's barnacled grip is a fisherman's grip: it has Advantage on Strength (Athletics) checks to maintain a grapple" is carried by "Drowned Hand", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: trait — the call was asked to write a trait for "Drowned Hand. The gaffer's barnacled grip is a fisherman's grip: it ha" and wrote no row of that kind (refused: "Drowned Hand" — a trait cannot put the Grappled condition on another creature with no saving throw, and a trait has nowhere to hold one. Where it fires because the creature was HIT, answer in "reactions" with a trigger and a "save" object; where it fires on creatures NEAR it, answer in "auras") (it belongs in the description)
[reskin] seat asked again: trait — the first answer was refused ("Drowned Hand" — a trait cannot put the Grappled condition on another creature with no saving throw, and a tra); asking once more with the reason
[reskin] seat answered, but: the call said "The gaffer's barnacled grip is a fisherman's grip: it has Advantage on Strength (Athletics) checks to maintain a grapple" is carried by "Drowned Hand", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("a grappled creature's Speed is reduced to 0 and it can't take Reaction") and wrote a trait instead: "Drowned Hand" -> Reactions. *Trigger:* A creature the gaffer can see within 5 feet of it hits it with a melee attack or tries to escape a grapple it
[reskin] authored row numbers: "Drowned Hand" — the call declared (unanswered) number(s) promised
[reskin] seat landed on the second try: trait — "Drowned Hand" after ""Drowned Hand" — a trait cannot put the Grappled condition on another creature w"
[reskin] free signature row: "Drowned Hand" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] signature authored (trait): no template — the seat wrote it -> Reactions/"Drowned Hand" ("Drowned Hand. The gaffer's barnacled grip is a fisherman's grip: it has Advantage on Strength (Athletics) checks to maintain a grapple, and it can grapple a cre [authored: the catalog held no shape for it]")
[reskin] sort: "hauls people under" — not something a row can do (thematic description of story, not a table mechanic)
[reskin] weapons answered: Gaff = a hooked gaff, treated as a spear; Hook Line = none
[reskin] weapon declared: "Gaff" is a spear — the call's own answer
[reskin] weapon dice follow the weapon: "Gaff" is a spear (d6) — "7 (1d8 + 3)" becomes "6 (1d6 + 3)", print's rule of keeping the die and scaling the count
[reskin] weapon table: "Hook Line" — range 30/90 ft. is not a print range; an unlisted thrown thing is 20/60, a hurled mass 60/240 (the critic's third species read)
[reskin] chassis nova: "Snagged Reel (Recharge 5-6)" — the skirmisher-8-hurler's own nova row (its "Hurled Burst", renamed by the model); geometry, cap and rider lines below are its edits
[reskin] speed by concept: dropped Climb 40 ft. — the concept's movement set decides
[reskin] immunities stamped for type: Undead -> Poison; Exhaustion, Poisoned
[reskin] name-canon stands down: the path answered homebrew on "a drowned fisherman with a gaff hook tha" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] free-row budget by card size: CR 5 sits in band 3-5, where print runs 2-5 rows (p20-p90, Multiattack excluded); this card already carries 5 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 0) — "Drowned Hand" [no template]
[reskin] lint: 0 findings
[reskin] audit: [Hook Line: The gaff is hurlable only through this …s barnacled gaff returns to the gaffer's grasp."), Snagged Reel (Recharge 5-6): The gaff is thrown to…cled gaff at a point it can see within 90 feet.")]
[reskin] audit defect: Actions/"Hook Line" [catalog] medium other — The gaff is hurlable only through this attack, but Snagged Reel also hurls the same gaff while this row makes no claim on it, so nothing defines whether the gaff is in hand for either row or where it is between them. — State the gaff's location explicitly, either by giving it a ranged property that returns it or by naming when it is thrown in both rows, so both throw-rows share one definition of where the weapon is. (about: "*Hit or Miss:* Immediately after the attack, its barnacled gaff returns to the gaffer's grasp.")
[reskin] audit defect: Actions/"Snagged Reel" [catalog] medium open_ended — The gaff is thrown to a point and then must 'return,' but this row never says how or when it comes back — Hook Line's return clause belongs to a different attack — so after a Snagged Reel the GM cannot tell if the gaffer is disarmed until it is recovered by an unstated mechanic. — Add the recovery clause to this row (the gaff returns at the end of the throw, or the gaffer reels it back as part of the action) so the weapon's state is closed within the entry. (about: "The gaffer hurls its barnacled gaff at a point it can see within 90 feet.")
[reskin] clause unresolved: "Drowned Hand" carries "The gaffer's barnacled grip is a fisherman's grip: it ha", which matches no clause on the sheet — no coverage credit by id
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] done: "Drowned Gaffer" — donor skirmisher-8-hurler, CR 5
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open; 1 not a row
```

---

## 07-iron-warden

## 07. Iron Warden — CR 6

**Input:** `a jailer who binds intruders with a length of chain`
**Donor:** brute-5-grappler -> CR 6
**Signature:** library

### Block
```
Iron Warden

Medium Humanoid, Neutral Evil

AC 14
Initiative -1 (9)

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
15
+2
+2

Skills Athletics +7, Perception +5

Senses Passive Perception 15

Languages Common

CR 6 (XP 2,300; PB +3)

Traits

Hooked Chain. While a creature is within reach of the warden's Chain, that creature can't move farther away from the warden unless it first succeeds on a Strength (Athletics) or Dexterity (Acrobatics) check against DC 14; on a failure, the warden pulls it up to 5 feet straight toward itself.

Actions

Multiattack. The warden makes two Chain attacks.

Chain. Melee Attack Roll: +7, reach 5 ft. 22 (4d8 + 4) Bludgeoning damage.

Skidding Chain (Recharge 5-6). Dexterity Saving Throw: DC 14, one Huge or smaller creature the warden can see within 60 feet. Failure: The target is caught in chain and has the Restrained condition until the chain is destroyed (AC 12; HP 15; Vulnerability to Bludgeoning damage; Immunity to Poison and Psychic damage).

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
[path] homebrew — "a jailer who binds intruders with a length of chain" (call)
[route] brute-grappler type=Humanoid mechanics=grapple, engulf — casts: the call reads no worked magic here | hold_shape: reach on the GM's own words "binds intruders with a length of chain" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-grappler: ✓ ("binds intruders with a length of chain") | brute-grappler: no line key in the words — the model's read of its quote
[concept] resolve: archetype=brute type=Humanoid typeFrom=the route call themes=grasping/forged mind=sapient style=grappler energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: grapple, engulf
[concept] signature elements: a length of chain used to bind and drag [object] | the hooking sweep that drops a running intruder [behavior] | an unbroken will to hold every captive [behavior]
[concept] identity: The jailer opens by swinging its length of chain in a low sweep to hook an ankle and drop the intruder, then every round after it reels the catch in close and wraps the chain tight for a slow crushing squeeze — dragging bound prey along as a living leash. It does not rage or flee: it is a methodical keeper, patient and patient-stubborn, and it will fight to the death inside its own corridors rather than let a single captive walk free.
[concept] lore: Bound to the iron cells it once guarded, the jailer's chain outlived its keys, and now it walks the old corridors looking for anyone to lock down — because a jailer with no prisoners is no jailer at all.
[reskin] mind tier: INT 4 -> 10 — the call read this creature as ordinary at CR 6
[reskin] mind tier: WIS 10 -> 15 — the call read this creature as capable at CR 6
[reskin] mind tier: CHA 4 -> 15 — the call read this creature as capable at CR 6
[reskin] donor: brute-5-grappler -> CR 6
[reskin] seats: action <- "the hooking sweep that drops a running intruder" | trait <- "a length of chain used to bind and drag"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] engulf engine: Cage — the body's own verb
[reskin] named parts: Chain (slot) — the user's words, the engine's numbers
[reskin] named parts landed: 1 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the warden" — the call's own answer (kind), built from the name
[reskin] inline form: "the warden" — the model's own reading of the name
[reskin] the sheet's declared ask: grapple — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] the clause is its own quote: limit "at_will" stands on "binds intruders with a length of chain" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "a jailer" -> has (descriptive), head | "binds intruders with a length of chain" -> has (mechanical) [asked: on_hit/at_will/condition] [askMechanic: grapple]
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (1 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "The warden lashes its chain out in a flat, skidding sweep across the g" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The warden never truly lets go of what it has hooked: a creature withi" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 29 of 29 answered; not true of this body: shield-bash, active-toll, random-ray, spew, herd, drain, shell-withdraw, rally, coating, false-appearance, absorption, bloodied-burst, adhesive, spider-climb, aberrant-ground, faultless-tracker, web-walker, uncanny-sense, marking-light, sealed-body, warded-mending, mimicry, gaze-aura, death-burst, kill-denial, life-drain
[reskin] engulf engine withheld: Bonus Actions/"Cage" leaves — the route call read this creature's hold as reach, not contain; the grapple stands and citations of the row are swept
[reskin] menu pruned: action — push-prone, exploiter (the sheet cannot render them)
[reskin] signature idea (action): "The warden lashes its chain out in a flat, skidding sweep across the ground in a wide line. Each creature in that line must succeed on a Dexterity saving throw or be knocked Prone and have its Speed halved until it escapes the chain, which the warden flicks loose when it chooses." [action/save/condition] [family: zone] — menu: condition-payoff, hook-drag, ground-burst, escalating-dread, terror-pulse, thrown-burst-seed, wind-up, snare, obstacle-pull, lure, pacify, sensory-strike, reveal (+ shelf: second-wind, aggro-curse, self-invisibility, focus, answering-strike, stunning-strike, charge-push, pounce)
[reskin] composed candidates: none action — the zone family composes a trait and this is the action seat
[reskin] declared mechanic leads the menu: action — grapple: hook-drag
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: hook-drag (save/movement), escalating-dread (save/condition), terror-pulse (save/condition)
[reskin] keys would have bound: action — snare (bind, chain)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=condition when=on_hit often=at_will
[reskin] word match declined by the call: hook-drag, pacify, sensory-strike, escalating-dread — the key word does not mean the mechanic here
[reskin] value check: "Skidding Chain (Recharge 5-6)" EV 11.6 vs floor 10.9 (the whole Multiattack (2 attacks)) — worth the trade
[reskin] signature template: snare -> Actions/"Skidding Chain (Recharge 5-6)" ("the chain skidding across the ground binds each creature in its line, halving Sp [verb: bind:concept, chain:concept]")
[reskin] keys spent by the action: bind, chain
[reskin] signature idea (trait): "The warden never truly lets go of what it has hooked: a creature within reach of its … can't move farther away from the warden unless it first succeeds on a Strength (Athletics) or Dexterity (Acrobatics) check, and the … reels it back a step on a failure." [trait/always/movement] [family: drag] — menu: phobia, terrain-walk, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura (+ shelf: resonant-body, weapon-lodge)
[reskin] verb gate stands down: trait — no template shares a verb, but 3 template(s) whose declared stamps match the idea (always/movement): terrain-walk, relentless-pursuit, bound; the declared data is the warrant and the call is worth making
[reskin] composed candidates: none trait — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does movement; leading: terrain-walk (always/movement), relentless-pursuit (always/movement), bound (always/movement)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=condition when=on_hit often=at_will
[reskin] word match declined by the call: terrain-walk, relentless-pursuit, phobia, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relic-object, truth-aura, fear-aura — the key word does not mean the mechanic here
[reskin] closest refused: trait — "bound" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: restrains or hooks a target on a hit so it can't move away, reeling it)
[reskin] seat answered, but: the call said "The warden never truly lets go of what it has hooked: a creature within reach of its … can't move farther away from the " is carried by "Hooked Chain", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("restrains or hooks a target on a hit so it can't move away, reeling it") and wrote a trait instead: "Hooked Chain" -> Traits. While a creature is within reach of the warden's Chain, that creature can't move farther away from the warden unless it 
[reskin] authored row numbers: "Hooked Chain" — the call declared 2 number(s) promised
[reskin] free signature row: "Hooked Chain" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Hooked Chain" ("The warden never truly lets go of what it has hooked: a creature within reach of its … can't move farther away from the warden unless it first succeeds on a Str [authored: the catalog held no shape for it]")
[reskin] credit check: 1 request(s) — 1 yes, 0 part, 0 no
[reskin] weapons answered: Chain = none
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] name-canon stands down: the path answered homebrew on "a jailer who binds intruders with a leng" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Hooked Chain" [no template]
[reskin] row binds its clause: "Skidding Chain" answers "binds intruders with a length of chain" — the keys it matched came from that clause, so the coverage credit has a receipt
[reskin] ask vs row MISMATCH: "binds intruders with a length of chain" -> "Chain" — trigger: asked on_hit, row reads at_will
[reskin] lint: 0 findings
[reskin] element expressed: Hooked Chain carries "a length of chain used to bind and drag" — "the warden pulls it up to 5 feet straight toward itself"
[reskin] audit: [Hooked Chain: The reach-locking clause has no timi…) or Dexterity (Acrobatics) check against DC 14"), Hooked Chain: The trait keys its lock to being 'wi… creature is within reach of the warden's Chain")]
[reskin] audit defect: Traits/"Hooked Chain" [model-written] high open_ended — The reach-locking clause has no timing — it is silent on whether the check costs an action, a reaction, or is free, so the GM cannot adjudicate when a creature attempts to flee. — State when the check is made (e.g. as part of the move that would carry it out of reach) so the escape has a defined cost. (about: "that creature can't move farther away from the warden unless it first succeeds on a Strength (Athletics) or Dexterity (Acrobatics) check against DC 14")
[reskin] audit defect: Traits/"Hooked Chain" [model-written] medium untrackable — The trait keys its lock to being 'within reach of the warden's Chain', but reach is only defined on the Chain attack (reach 5 ft.) and nothing states the trait's own range, leaving the trigger area ambiguous. — Give the trait its own stated reach instead of referring to an attack's reach. (about: "While a creature is within reach of the warden's Chain")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] clause unresolved: "Hooked Chain" carries "The warden never truly lets go of what it has hooked: a ", which matches no clause on the sheet — no coverage credit by id
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] record reconciled: "Chain" no longer imposes Grappled, Restrained — the clause left, so the record goes with it
[reskin] done: "Iron Warden" — donor brute-5-grappler, CR 6
[reskin] ledger: 1 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 1 mismatch, 0 open
[judge] 1 request(s): 1 yes, 0 part, 0 no
[judge] "binds intruders with a length of chain" — yes (Skidding Chain) [engine: mismatch (Chain)]
```

---

## 08-row-harrow

## 08. Row-Harrow — CR 4

**Input:** `a scarecrow with a pitchfork that pins its victims`
**Donor:** brute-5-grappler -> CR 4
**Signature:** library

### Block
```
Row-Harrow

Medium Construct, Unaligned

AC 14
Initiative -1 (9)

HP 82 (11d8 + 33)

Speed 30 ft.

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

Immunities Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned

Senses darkvision 60 ft.; Passive Perception 14

Languages Understands the languages of its creator but can't speak

CR 4 (XP 1,100; PB +2)

Traits

Split-Timber Gait. The row-harrow ignores Difficult Terrain made of crop, brush, mud, or broken ground.

Actions

Multiattack. The row-harrow makes two Pitchfork attacks.

Pitchfork. Melee Attack Roll: +6, reach 5 ft. 13 (2d8 + 4) Piercing damage. If the target is a Large or smaller creature, it has the Grappled condition (escape DC 14). While Grappled, the target has the Restrained condition. If the target already has the Grappled condition, the Grappled condition on the target lasts until the end of the row-harrow's next turn.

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
[path] refused: print_body "Scarecrow" is not in the corpus
[path] homebrew — "a scarecrow with a pitchfork that pins its victims" (call)
[route] brute-grappler type=Construct mechanics=grapple, engulf — casts: the call reads no worked magic here | hold_shape: reach on the GM's own words "a pitchfork that pins its victims" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-grappler: ✓ ("pins its victims") | brute-grappler: no line key in the words — the model's read of its quote
[concept] resolve: archetype=brute type=Construct typeFrom=the route call themes=forged/grasping mind=mindless style=grappler energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: grapple, engulf
[concept] signature elements: pitchfork that pins prey to the ground [object] | iron-wound scarecrow frame bound to guard a field [body] | relentless leaning press on the pinned victim [behavior]
[concept] identity: A farm-built hunter of iron-wound straw and split-timber limbs, it opens by charging the nearest body and driving its pitchfork through cloth and flesh to pin the victim to the ground. Every round after it braces the fork's haft with a foot and leans its whole straw-and-iron weight onto the trapped prey, methodically twisting the tines while alert for a second target — it never releases a pin to chase. It is tireless and joyless, fighting to the death without fear or negotiation, and it will drag a pinned corpse back toward the field it was bound to guard.
[concept] lore: Stitched together on a hanging-tree frame and set to guard a field after its makers died, this scarecrow's binding command has curdled into a standing order to harvest every warm body that crosses the rows.
[reskin] mind tier held: INT stays 4 against "ordinary" — the call read this creature as mindless, so only "feeble" could lower its INT
[reskin] mind tier held: CHA stays 4 against "feeble" — the card's 4 is already feeble
[reskin] mind tier: WIS 10 -> 15 — the call read this creature as capable at CR 4
[reskin] donor: brute-5-grappler -> CR 4
[reskin] seats: action <- "relentless leaning press on the pinned victim" | trait <- "pitchfork that pins prey to the ground"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] alignment by body: Neutral -> Unaligned — a Construct at INT 4 (print: Oozes 4/4 Unaligned; every Construct at INT 3 or less, 7/7; the first aligned one is the Flesh Golem at INT 6)
[reskin] engulf engine: Smother — the body's own verb
[reskin] engine interior scaled — CR 4 sits below the brute-5-grappler seat
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline by rule: "the row-harrow" — the call answered "the harrow" (kind), which the name does not support
[reskin] the sheet's declared ask: snare — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] the clause is its own quote: trigger "on_hit" stands on "pins its victims" — the call offered no separate quote and needs none (1b)
[reskin] the clause is its own quote: limit "at_will" stands on "pins its victims" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "a scarecrow with a pitchfork" -> has (descriptive), head | "pins its victims" -> has (mechanical) [asked: on_hit/at_will/condition] [askMechanic: grapple]
[reskin] answered by the chassis: "pins its victims" asks grapple and "Pitchfork" already carries it (declared imposes) — no row is requested for it, and the row now carries the GM's words
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (1 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "The row-harrow plants the butt of its fork and leans its full straw-an" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The row-harrow's split-timber gait parts rows and hedges alike — it ig" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 32 of 32 answered; not true of this body: shield-bash, active-toll, random-ray, spew, herd, drain, shell-withdraw, rally, coating, heated-body, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, sealed-body, warded-mending, mimicry, gaze-aura, death-burst, kill-denial, life-drain
[reskin] engulf engine withheld: Bonus Actions/"Smother" leaves — the route call read this creature's hold as reach, not contain; the grapple stands and citations of the row are swept
[reskin] menu pruned: action — push-prone, exploiter (the sheet cannot render them)
[reskin] condition rider rides the attack: action — the payoff family composes a rider, so the idea is re-seated bonus_action/save -> rider/on_hit; a condition imposed on a hit belongs on the attack row, with print's escape DC
[reskin] signature idea (action): "The row-harrow plants the butt of its fork and leans its full straw-and-iron weight against a creature Restrained by its Pitchfork, pouring on the press. The target must succeed on a Strength saving throw or take Bludgeoning damage and have the Prone condition as the tines grind it into the furrows; there is no release in it — it simply does not stop leaning." [rider/on_hit/condition] [family: payoff] — menu: affliction, contagion, charge-push, pounce (+ shelf: condition-payoff, hook-drag, ground-burst, escalating-dread, terror-pulse, thrown-burst-seed, wind-up, lure, pacify, sensory-strike, reveal, second-wind, aggro-curse, self-invisibility, focus, answering-strike)
[reskin] composed candidates on the menu: action — composed:payoff:condition (the payoff family's options, built before the call looks)
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does condition; leading: affliction (on_hit/condition), contagion (on_hit/condition), pounce (on_hit/condition)
[reskin] keys would have bound: action — pounce (pin, pins)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=condition when=on_hit often=at_will
[reskin] word match declined by the call: affliction, contagion, pounce, charge-push, condition-payoff, pacify, thrown-burst-seed — the key word does not mean the mechanic here
[reskin] row composed from the family's own options: action — composed:payoff:condition: the call picked it off the menu (what no printed template did: unstated)
[reskin] pick kept on the GM's own words: action — "composed:payoff:condition" has no key-table verb, but the call quotes "pins its victims" from the description
[reskin] rider hold gate fell back to the text: "composed:payoff:condition" declares no condition record and no frame — the writer owes these fields
[reskin] signature rider: composed:payoff:condition -> Pitchfork (appended; If the target already has the Grappled condition, the condition on the target la [shape fit, no verb match])
[reskin] signature idea (trait): "The row-harrow's split-timber gait parts rows and hedges alike — it ignores Difficult Terrain made of stands of crop, brush, mud, or broken ground, pressing straight across the field toward whatever is warm without breaking stride." [trait/always/movement] [family: breach] — menu: false-appearance, phobia, terrain-walk, bloodied-fury, blood-frenzy, pack-tactics, berserk, shielded-mind, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura (+ shelf: weapon-lodge)
[reskin] lead by this seat's own clause: trait — "grapple" from the clause this seat serves, not the sheet's "snare"
[reskin] composed candidates: none trait — the breach family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does movement; leading: terrain-walk (always/movement), relentless-pursuit (always/movement), bound (always/movement)
[reskin] keys would have bound: trait — false-appearance (scarecrow)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=condition when=on_hit often=at_will
[reskin] word match declined by the call: terrain-walk, relentless-pursuit, bound — the key word does not mean the mechanic here
[reskin] closest refused: trait — "terrain-walk" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: on a pitchfork hit, seizes the target so it is pinned in place until i)
[reskin] seat authored the row: trait — the call refused every template for no_fit ("on a pitchfork hit, seizes the target so it is pinned in place until i") and wrote a trait instead: "Split-Timber Gait" -> Traits. The row-harrow ignores Difficult Terrain made of crop, brush, mud, or broken ground.
[reskin] authored row numbers: "Split-Timber Gait" — the call declared 0 number(s) promised
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Split-Timber Gait" ("The row-harrow's split-timber gait parts rows and hedges alike — it ignores Difficult Terrain made of stands of crop, brush, mud, or broken ground, pressing str [authored: the catalog held no shape for it]")
[reskin] credit check: 1 request(s) — 1 yes, 0 part, 0 no
[reskin] weapons answered: Pitchfork = pitchfork
[reskin] languages by body: a trap-line Construct with no voice in the concept
[reskin] immunities stamped for type: Construct -> Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned
[reskin] name-canon stands down: the path answered homebrew on "a scarecrow with a pitchfork that pins i" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Split-Timber Gait" [no template]
[reskin] ask vs row MISMATCH: "pins its victims" -> "Pitchfork" — trigger: asked on_hit, row reads at_will
[reskin] lint: 0 findings
[reskin] element claim revoked: "Split-Timber Gait" claims "pitchfork that pins prey to the ground" but the audit judged that nothing in the row carries it; the name advertises nothing, so the row stands as decoration
[reskin] sameness: 1 of 1 free row(s) express nothing their rules carry — counted as decoration ("Split-Timber Gait")
[reskin] audit: [Pitchfork: The escape is only written for Grappled…appled, the target has the Restrained condition"), Pitchfork: The re-application clause extends only …ts until the end of the row-harrow's next turn."), Split-Timber Gait: The trait only grants a narrow …rain made of crop, brush, mud, or broken ground"), Split-Timber Gait: The row was written for the pit…ain made of crop, brush, mud, or broken ground.")]
[reskin] audit defect: Actions/"Pitchfork" [catalog] medium open_ended — The escape is only written for Grappled, while Restrained is the state actually imposed by the pin, and the double-condition stack plus the re-application clause leaves unclear how a target escapes the Restrained pin. — State a single escape DC for the pin that ends whichever condition(s) the row-harrow has applied, so one check frees the target of both. (about: "it has the Grappled condition (escape DC 14). While Grappled, the target has the Restrained condition")
[reskin] audit defect: Actions/"Pitchfork" [catalog] high open_ended — The re-application clause extends only Grappled while leaving Restrained untimed, so a pinned target can end up Restrained with no stated duration or escape on that condition. — Tie the whole pin (Grappled and Restrained) to one end condition, e.g. escape DC or end of the row-harrow's next turn. (about: "If the target already has the Grappled condition, the Grappled condition on the target lasts until the end of the row-harrow's next turn.")
[reskin] audit defect: Traits/"Split-Timber Gait" [model-written] medium weak — The trait only grants a narrow terrain immunity with no other payoff, and the named terrain types are not a tracked game state, so at most tables it will never matter. — Either fold this into a pin/movement payoff (e.g. advantage on the grab while in that terrain) or drop the trait and give the sheet a scarer's signature passive. (about: "ignores Difficult Terrain made of crop, brush, mud, or broken ground")
[reskin] audit defect: Traits/"Split-Timber Gait" [model-written] medium undelivered — The row was written for the pitchfork-that-pins ask but its rules carry none of the pin feature — it is pure terrain movement. — Replace the terrain-ignoring clause with text that supports the pitchfork pin (e.g. a movement or grab rider tied to the pinned target). (about: "The row-harrow ignores Difficult Terrain made of crop, brush, mud, or broken ground.")
[reskin] clause unresolved: "Split-Timber Gait" carries "The row-harrow's split-timber gait parts rows and hedges", which matches no clause on the sheet — no coverage credit by id
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 0 expressed, 1 decoration, 1 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] done: "Row-Harrow" — donor brute-5-grappler, CR 4
[reskin] ledger: 1 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 1 mismatch, 0 open
[judge] 1 request(s): 1 yes, 0 part, 0 no
[judge] "pins its victims" — yes (Pitchfork) [engine: mismatch (Pitchfork)]
```

