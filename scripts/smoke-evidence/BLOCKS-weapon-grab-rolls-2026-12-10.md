# BLOCKS — the weapon-grab feature run, three rolls (2026-12-10)

The eight entries of `scripts/smoke-batches/weapon-grab.json`, rolled live three times after `plans/HANDOFF-a-typed-weapon-wins-2026-12-10.md`. All 24 sheets generated; every one is below, by roll. Read in `HANDOFF-typed-weapon-report-2026-12-10.md`.

---

# Roll 1 (`smoke-out/weapon-grab-2026-12-01T05-36-37`)

---

## r1-01-pumpkin-king

## 01. Pumpkin King — CR 8

**Input:** `pumpkin king`
**Donor:** brute-8-grappler -> CR 8
**Signature:** library

### Block
```
Pumpkin King

Large Plant, Neutral Evil

AC 15
Initiative -1 (9)

HP 153 (18d10 + 54)

Speed 40 ft.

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
17
+3
+6
CHA
18
+4
+4

Skills Athletics +8, Perception +5

Immunities Fire

Senses Passive Perception 15

Languages Common

CR 8 (XP 3,900; PB +3)

Traits

Smoldering Trail. While the pumpkin king moves, each space the pumpkin king moves through becomes difficult terrain for other creatures until the end of the pumpkin king's next turn.

Actions

Multiattack. The pumpkin king makes two Vine-Hand attacks.

Vine-Hand. Melee Attack Roll: +8, reach 10 ft. 14 (2d8 + 5) Bludgeoning damage plus 11 (2d10) Fire damage. If the target is a Large or smaller creature, it has the Grappled condition (escape DC 16). While Grappled, the target has the Restrained condition.

Jack-o'-Lantern Burst (Recharge 5-6). Dexterity Saving Throw: DC 15, each creature in a 15-foot-radius Sphere centered on a point within 60 feet. Failure: 39 (6d12) Fire damage. Success: Half damage.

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
[concept] thin concept expanded before routing: pumpkin king — The Pumpkin King rises from a bonfire of its own harvest, opening with a bellowing command that terrifies those who trespass on its field before it heaves burning gourds and closes to crush with its gnarled vine-hands. Each round it strangles the nearest foe in creeping tendrils and h
[concept] expansion answered: type=Plant (type_source=inferred) material=rot size=Huge mind=sapient
[concept] expansion attack mode: mixed
[concept] expansion signature: snare
[path] homebrew — title king — "pumpkin king" (call)
[route] brute-grappler type=Plant mechanics=grapple, engulf, snare, thrown-weapon — casts: the call reads no worked magic here | hold_shape refused: the call answered reach but quoted "strangles the nearest foe in c", which is not in the GM's words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-grappler: ✓ ("Each round it strangles the nearest foe ") | brute-grappler: key "crush" (class verb) | bane refused: the words carry no weakness clause and the call did not claim one, so "fire" is a guess from what the creature is, not the GM's ask
[concept] resolve: archetype=brute type=Plant typeFrom=the route call themes=verdant/grave mind=sapient style=grappler energy=Fire mix=both identity=✓ lore=✓
[concept] name: provided "pumpkin king"
[concept] mechanics: grapple, engulf, snare, thrown-weapon
[concept] signature elements: burning patch of rotting vines and gourds [body] | hurled fire-filled jack-o'-lanterns [behavior] | tendrils that strangle and root prey [behavior]
[concept] identity: The Pumpkin King rises from a bonfire of its own harvest, opening with a bellowing command that terrifies those who trespass on its field before it heaves burning gourds and closes to crush with its gnarled vine-hands. Each round it strangles the nearest foe in creeping tendrils and hurls its grinning, fire-filled head at anyone who keeps their distance, regrowing a new crown from the bonfire it guards. When bloodied, its grin widens rather than falters — it toys with panicked prey, herding them through its burning rows, and fights to the last ember rather than abandon its throne.
[concept] lore: Born when a farmer burned an entire cursed harvest on the night of the dead, the Pumpkin King now holds court in the smoldering field of its birth, claiming the first fires of autumn and dragging any who reap its patch into the flames.
[reskin] mind tier: INT 4 -> 15 — the call read this creature as capable at CR 8
[reskin] mind tier: WIS 12 -> 15 — the call read this creature as capable at CR 8
[reskin] mind tier: CHA 6 -> 18 — the call read this creature as formidable at CR 8
[reskin] donor: brute-8-grappler -> CR 8
[reskin] seats: action <- "hurled fire-filled jack-o'-lanterns" | trait <- "burning patch of rotting vines and gourds"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] engulf engine: Cocoon — the body's own verb
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] proper noun: "pumpkin king" — the Name field is a person, not a kind (no print match, no article in the words)
[reskin] inline declared: "the pumpkin king" — the call's own answer (kind), built from the name
[reskin] inline form: "the pumpkin king" — the model's own reading of the name
[reskin] the sheet's declared ask: snare — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "pumpkin king" -> has (descriptive), head
[reskin] extraction: 11 of 12 model clauses quote nothing the user typed and leave the record ("rises from a bonfire", "bellowing command that terrifies", "heaves burning gourds", …)
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause; the call rolls unanchored as before
[reskin] idea unanchored: action — "The pumpkin king tears a grinning jack-o'-lantern from its own crown a" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The pumpkin king's smoldering field travels with it: the ground it wal" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 32 of 32 answered; not true of this body: shield-bash, active-toll, random-ray, spew, drain, rally, coating, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, faultless-tracker, web-walker, noxious-aura, uncanny-sense, sealed-body, relic-object, mimicry, gaze-aura, death-burst, life-drain
[reskin] engulf engine withheld: Bonus Actions/"Cocoon" leaves — the route call read this creature's hold as unanswered, not contain; the grapple stands and citations of the row are swept
[reskin] menu pruned: action — push-prone, exploiter (the sheet cannot render them)
[reskin] signature idea (action): "The pumpkin king tears a grinning jack-o'-lantern from its own crown and hurls it at a point it can see within range, where it bursts into a roiling column of fire. Each creature in a small area around that point must make a Dexterity saving throw, taking Fire damage and having the Blinded condition until the end of its next turn on a failure as burning seeds and cinders cling to its face." [action/save/damage] [family: nova] — menu: leap, condition-payoff, ground-burst, escalating-dread, terror-pulse, herd, thrown-burst-seed, wind-up, trample, thrown-burst, execute, curse-debt, blighted-ground (+ shelf: shell-withdraw, second-wind, aggro-curse, self-invisibility, focus, answering-strike, stunning-strike, charge-push, hook-rider, pounce)
[reskin] composed candidates: none action — the nova family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires save/does damage; leading: leap (save/damage), condition-payoff (save/damage), ground-burst (save/damage)
[reskin] classification handed to the fit call: mechanic=grapple, engulf, snare, thrown-weapon
[reskin] word match declined by the call: thrown-burst, ground-burst, wind-up, leap — the key word does not mean the mechanic here
[reskin] value check: "Jack-o'-Lantern Burst (Recharge 5-6)" EV 30.2 vs floor 29.8 (the whole Multiattack (2 attacks)) — dice 27 → 31 (nova budget); priced at the floor: dice 31 → 39
[reskin] signature template: thrown-burst-seed -> Actions/"Jack-o'-Lantern Burst (Recharge 5-6)" ("hurls it at a point it can see within range, where it bursts in a small area; ea [verb: hurl:idea, burst:idea, throw:idea]")
[reskin] signature idea (trait): "The pumpkin king's smoldering field travels with it: the ground it walks over is left seared and smoldering, and that ground is difficult terrain for other creatures until the end of the pumpkin king's next turn." [trait/always/movement] [family: zone] — menu: spider-climb, phobia, terrain-walk, aberrant-ground, energy-aura, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, marking-light, warded-mending, undead-fortitude, truth-aura, fear-aura, kill-denial (+ shelf: heated-body, weapon-lodge)
[reskin] composed candidates on the menu: trait — composed:zone:terrain (the zone family's options, built before the call looks)
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does movement; leading: spider-climb (always/movement), terrain-walk (always/movement), aberrant-ground (always/movement)
[reskin] classification handed to the fit call: mechanic=grapple, engulf, snare, thrown-weapon
[reskin] word match declined by the call: terrain-walk, energy-aura, warded-mending — the key word does not mean the mechanic here
[reskin] closest refused: trait — "aberrant-ground" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: leaves a lingering trail of difficult terrain behind the creature's pa)
[reskin] seat answered, but: the call said "The pumpkin king's smoldering field travels with it: the ground it walks over is left seared and smoldering, and that gr" is carried by "Smoldering Trail", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("leaves a lingering trail of difficult terrain behind the creature's pa") and wrote a trait instead: "Smoldering Trail" -> Traits. While the pumpkin king moves, each space the pumpkin king moves through becomes difficult terrain for other creatures un
[reskin] authored row numbers: "Smoldering Trail" — the call declared 0 number(s) promised
[reskin] free signature row: "Smoldering Trail" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Smoldering Trail" ("The pumpkin king's smoldering field travels with it: the ground it walks over is left seared and smoldering, and that ground is difficult terrain for other crea [authored: the catalog held no shape for it]")
[reskin] weapons answered: Vine-Hand = none
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] element immunity: Fire — the call read this creature's energy as Fire and print gives a body of its element immunity to it (Winter Wolf, Hell Hound, Remorhaz: 8 of 8 immune, 0 resistant); its melee rows stay physical
[reskin] element immunity: Fire (merged into the header write)
[reskin] immunities stamped for type: Plant -> Fire
[reskin] name-canon stands down: the path answered homebrew on "pumpkin king" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] vulnerability rejected — "Cold" has no warrant in the concept's own text (print's default is none)
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Smoldering Trail" [no template]
[reskin] lint: 0 findings
[reskin] audit: [Smoldering Trail: The GM must trace every 5-foot s…s until the end of the pumpkin king's next turn")]
[reskin] audit defect: Traits/"Smoldering Trail" [model-written] high untrackable — The GM must trace every 5-foot square the king crossed this turn and independently track each square's expiry on the following turn, with no marker or listed zone — an area the block never defines. — Reframe as a single defined aura/zone entered or a static trail area with one shared end timing so the table tracks one region rather than a path of per-square timers. (about: "each space the pumpkin king moves through becomes difficult terrain for other creatures until the end of the pumpkin king's next turn")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] clause id by substring: "Smoldering Trail" carries "The pumpkin king's smoldering field travels with" which is not a whole clause — the seat surgery cut it; resolved to cl_aq7han
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] done: "Pumpkin King" — donor brute-8-grappler, CR 8
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
```

---

## r1-02-pumpkin-king

## 02. Pumpkin King — CR 8

**Input:** `name: The Pumpkin King | lord of the harvest fields, a pumpkin-headed scarecrow with a great scythe and creeping vines`
**Donor:** lurker-8 -> CR 8
**Signature:** library

### Block
```
Pumpkin King

Large Plant, Lawful Neutral

AC 16
Initiative +5 (15)

HP 119 (14d10 + 42)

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
+5
MOD
SAVE
DEX
20
+5
+8
WIS
18
+4
+4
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

Skills Perception +7, Stealth +11

Senses Passive Perception 17

Languages Common

CR 8 (XP 3,900; PB +3)

Traits

Harvest Reclaimed. When a creature within 30 feet of the pumpkin king dies or drops to 0 Hit Points, the pumpkin king regains 9 (2d8) Hit Points, and the next time it hits with its Scythe before the end of its next turn, the attack deals an extra 9 (2d8) Poison damage.

Actions

Multiattack. The pumpkin king makes three Scythe attacks.

Scythe. Melee Attack Roll: +8, reach 10 ft. 10 (1d10 + 5) Slashing damage plus 7 (2d6) Poison damage.

Creeping Vines (Recharge 5-6). Dexterity Saving Throw: DC 15, one Huge or smaller creature the pumpkin king can see within 60 feet. Failure: The target is caught in vines and has the Restrained condition until the vines is destroyed (AC 12; HP 15; Vulnerability to Fire damage; Immunity to Poison and Psychic damage).

Bonus Actions

Umbral Step. While in Dim Light or Darkness, the pumpkin king takes the Hide action.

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
[path] homebrew — title King — "lord of the harvest fields, a pumpkin-headed scarecrow with a great scythe and c" (call)
[route] lurker type=Plant mechanics=grapple, snare — casts: the call reads no worked magic here | hold_shape: reach on the GM's own words "creeping vines" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | lurker-trap: ✓ ("a pumpkin-headed scarecrow") | lurker-trap: no line key in the words — the model's read of its quote | lurker-trap -> lurker: a trap is a mechanic engine and needs a key in the words — the model's read of its quote cannot land it
[concept] name: "Pumpkin King" — the Name field, beside a description; the field is the fact, the call is not asked
[concept] resolve: archetype=lurker type=Plant typeFrom=the route call themes=verdant/terror mind=sapient style=— energy=Poison mix=both identity=✓ lore=✓
[concept] name: provided "Pumpkin King"
[concept] mechanics: grapple, snare
[concept] signature elements: creeping vines that snare and drag prey [behavior] | the great scythe of the harvest lord [object] | a pumpkin head upon a scarecrow frame [body]
[concept] identity: The Pumpkin King waits hidden among its own rows until prey wanders within reach, then erupts from the stalks to open with a single sweeping scythe cut that leaves screaming victims reeling. Each round after, it flays with that great scythe while creeping vines whip out to snare legs and drag foes down into the field, using the crop as both cover and weapon. It is patient and lordly, toying with panicked harvesters rather than ever fleeing — a bloodied king simply retreats into the stalks and begins the hunt again.
[concept] lore: Grown from the first sheaf ever reaped by human hands, the Pumpkin King rises each autumn from the field's own soil to claim a tithe of those who take its harvest.
[reskin] mind tier: INT 13 -> 15 — the call read this creature as capable at CR 8
[reskin] mind tier: WIS 14 -> 18 — the call read this creature as formidable at CR 8
[reskin] mind tier: CHA 11 -> 18 — the call read this creature as formidable at CR 8
[reskin] donor: lurker-8 -> CR 8
[reskin] row gated out: Teleport (teleport) — the concept did not claim this mechanic
[reskin] seats: action <- "creeping vines that snare and drag prey" | trait <- "the great scythe of the harvest lord"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] ranged row off: Ranged Attack — this body is not a thrower, a caster, artillery, or a giant, and the concept claims no ranged mode (print: a claw-and-bite body has no ranged row)
[reskin] named parts: Scythe (slot) — the user's words, the engine's numbers
[reskin] energy rides the named weapon: "Scythe" is a scythe, so the blow stays Slashing and Poison rides it rather than folding into the blow (print: 11 of 53 weapon rows carry an energy rider)
[reskin] named parts landed: 1 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline by rule: "the pumpkin king" — the call answered "the king" (kind), which the name does not support
[reskin] inline form: "the king" — the model's own reading of the name
[reskin] the sheet's declared ask: snare — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "The Pumpkin King — lord of the harvest fields" -> has (descriptive), head | "a pumpkin-headed scarecrow with a great scythe and creeping vines" -> has (descriptive)
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (1 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "Thorned vines erupt from the soil in a line across the field, each cre" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "Roots and tendrils crawl from the harvest soil to mend the Pumpkin Kin" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 39 of 39 answered; not true of this body: seal, wail, active-toll, random-ray, spew, drain, zone-seed, blighted-ground, zone, blink, shell-withdraw, phase-slip, heated-body, absorption, bloodied-burst, resonant-body, adhesive, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, warded-mending, mimicry, gaze-aura, blurred-form, death-burst, life-drain
[reskin] signature idea (action): "Thorned vines erupt from the soil in a line across the field, each creature in the area must succeed on a Strength saving throw or be pulled up to its own reach toward the Pumpkin King and knocked Prone, its legs bound in creeping tendrils until it tears free." [action/save/condition] [family: drag] — menu: gaze-single, execute, lure, hook-drag, pull-through, ground-burst, obstacle-pull, pacify, escalating-dread, terror-pulse, snare-bolt, slow-bolt, sensory-strike, snare, push-prone, reveal (+ shelf: leap, delayed-brand, patient-defense, self-invisibility, focus, feint-slip, coating, riposte, answering-strike, affliction, contagion, stunning-strike, charge-push, hook-rider, pounce, isolation)
[reskin] composed candidates: none action — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — snare: snare-bolt, snare
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: snare-bolt (save/condition), snare (save/condition), gaze-single (save/condition)
[reskin] keys would have bound: action — snare-bolt, execute (vine, harvest)
[reskin] classification handed to the fit call: mechanic=grapple, snare
[reskin] word match declined by the call: snare-bolt, gaze-single, lure, pacify, escalating-dread, terror-pulse, sensory-strike, push-prone, reveal, execute, hook-drag, pull-through, ground-burst, obstacle-pull, slow-bolt, hook-rider — the key word does not mean the mechanic here
[reskin] pick kept on the GM's own words: action — "snare" has no key-table verb, but the call quotes "creeping vines" from the description
[reskin] value check: "Creeping Vines (Recharge 5-6)" EV 9.9 vs floor 9.4 (the whole Multiattack (3 attacks)) — worth the trade
[reskin] signature template: snare -> Actions/"Creeping Vines (Recharge 5-6)" ("Thorned vines erupt from the soil, each creature in the area must succeed on a S [shape fit, no verb match]")
[reskin] signature idea (trait): "Roots and tendrils crawl from the harvest soil to mend the Pumpkin King's wounds, so whenever a creature falls dead or dying within the field, the king regains Hit Points and its next Scythe attack deals additional Poison damage as the harvest is claimed in its name." [trait/always/resource] [family: heal] — menu: false-appearance, spider-climb, phobia, terrain-walk, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, shielded-mind, evasion, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura, assassinate, kill-denial
[reskin] composed candidates: none trait — the heal family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does resource; leading: false-appearance (always/defense), spider-climb (always/movement), phobia (always/condition)
[reskin] keys would have bound: trait — false-appearance (scarecrow)
[reskin] classification handed to the fit call: mechanic=grapple, snare
[reskin] word match declined by the call: kill-denial, blood-frenzy, death-restoration — the key word does not mean the mechanic here
[reskin] closest refused: trait — "kill-denial" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: regains Hit Points when a nearby creature drops, and its next scythe h)
[reskin] seat answered, but: the call said "Roots and tendrils crawl from the harvest soil to mend the Pumpkin King's wounds, so whenever a creature falls dead or d" is carried by "Harvest Reclaimed", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("regains Hit Points when a nearby creature drops, and its next scythe h") and wrote a trait instead: "Harvest Reclaimed" -> Traits. When a creature within 30 feet of the pumpkin king dies or drops to 0 Hit Points, the pumpkin king regains 9 (2d8) Hit P
[reskin] authored row numbers: "Harvest Reclaimed" — the call declared 2 number(s) promised
[reskin] free signature row: "Harvest Reclaimed" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Harvest Reclaimed" ("Roots and tendrils crawl from the harvest soil to mend the Pumpkin King's wounds, so whenever a creature falls dead or dying within the field, the king regains  [authored: the catalog held no shape for it]")
[reskin] weapons answered: Scythe = glaive
[reskin] weapon declared: "Scythe" is a glaive — the call's own answer
[reskin] weapon dice follow the weapon: the GM's "Scythe" is a glaive (d10) — "9 (1d8 + 5)" becomes "10 (1d10 + 5)"
[reskin] weapon reach follows the weapon: the GM's "Scythe" is a glaive — reach 5 ft becomes 10 ft
[reskin] speed by concept: added Climb 30 ft. — the concept's movement set decides
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] name-canon stands down: the path answered homebrew on "lord of the harvest fields, a pumpkin-he" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Harvest Reclaimed" [no template]
[reskin] lint: 0 findings
[reskin] element expressed: Harvest Reclaimed carries "the great scythe of the harvest lord" — "the next time it hits with its Scythe before the end of its next turn, the attac"
audit finding below confidence gate: Creeping Vines The row's only payload is a condition with no damage, and destroying 15 HP of vines costs a full attack—cheap enough that the Restrained condition often evaporates before it matters over a 60-foot reach.
audit finding below confidence gate: Creeping Vines The vines are the restraining force on a creature up to 60 feet away, but nothing establishes that any vine body exists at the target's location for a creature to attack.
[reskin] audit: [Creeping Vines (Recharge 5-6): Vines that restrain… damage; Immunity to Poison and Psychic damage)"), Creeping Vines (Recharge 5-6): The restrained targ…strained condition until the vines is destroyed"), Harvest Reclaimed: The trait triggers on any dying… the pumpkin king dies or drops to 0 Hit Points")]
[reskin] audit defect: Actions/"Creeping Vines" [catalog] medium other — Vines that restrain a target 60 feet away with no reach or tether described are not something this scythe-wielding king can plausibly have grown onto a distant creature, and the escape-by-destruction clause gives no rules for reaching the vines. — State where the vines physically sprout (ground or the target's space) so the GM knows what a creature attacks to destroy them. (about: "The target is caught in vines and has the Restrained condition until the vines is destroyed (AC 12; HP 15; Vulnerability to Fire damage; Immunity to Poison and Psychic damage)")
[reskin] audit defect: Actions/"Creeping Vines" [catalog] medium open_ended — The restrained target's own escape is undefined—no escape DC or repeat save is given, only the destruction of an object the restrained creature may not be able to reach or attack. — Give the restrained creature an agility-based escape clause (its own check or save) in addition to destroying the vines. (about: "The target is caught in vines and has the Restrained condition until the vines is destroyed")
[reskin] audit defect: Traits/"Harvest Reclaimed" [model-written] low other — The trait triggers on any dying creature within 30 feet with no qualification, so it fires just as readily from the party's own fallen allies as from the king's enemies. — Specify that the trigger creature must be an enemy of the pumpkin king, or note any creature so it is clear the healing is intentional. (about: "When a creature within 30 feet of the pumpkin king dies or drops to 0 Hit Points")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] clause unresolved: "Harvest Reclaimed" carries "Roots and tendrils crawl from the harvest soil to mend t", which matches no clause on the sheet — no coverage credit by id
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] done: "Pumpkin King" — donor lurker-8, CR 8
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
```

---

## r1-03-pierhead-bruiser

## 03. Pierhead Bruiser — CR 5

**Input:** `a dock enforcer with a lead pipe`
**Donor:** defender-5 -> CR 5
**Signature:** library

### Block
```
Pierhead Bruiser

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

Multiattack. The bruiser makes three Lead Pipe attacks. It can replace one attack with a use of Shield Bash.

Lead Pipe. Melee Attack Roll: +7, reach 5 ft. 13 (2d8 + 4) Bludgeoning damage.

Pipe Hook. Strength Saving Throw: DC 15, one creature within 5 feet. Failure: The target is pushed up to 15 feet away from the bruiser and has the Prone condition.

Shield Bash. Strength Saving Throw: DC 15, one creature within 5 feet that the bruiser can see. Failure: 9 (2d4 + 4) Bludgeoning damage. If the target is a Medium or smaller creature, it has the Prone condition.

Reactions

Pierhead Guard. Trigger: A creature within 5 feet of the bruiser moves away from him. Response: The bruiser makes one Lead Pipe attack against that creature; on a hit, the creature's Speed is reduced to 0 until the end of its turn.

Riposte. Trigger: A creature within 5 feet of the bruiser misses it with a melee attack roll. Response: The bruiser makes one Lead Pipe attack against that creature.

Parry. Trigger: The bruiser is hit by a melee attack roll while holding a weapon. Response: The bruiser adds 3 to its AC against that attack, possibly causing it to miss.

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
    at saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796102592001:1762:30)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796102592001:1587:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796102592001:664:5)
!! [ENRICHMENT] Failed to enrich Pumpkin King: TypeError: Failed to fetch
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs:246:26)
    at enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs:303:26)
    at saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796102592001:1762:30)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796102592001:1587:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796102592001:664:5)
[path] class_npc — class fighter — "dock enforcer" (call)
[route] defender type=Humanoid mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | defender: ✓ ("dock enforcer") | defender: no line key in the words — the model's read of its quote
[concept] resolve: archetype=defender type=Humanoid typeFrom=the route call themes=armed/grasping mind=sapient style=— energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: lead pipe swung in short brutal arcs [object] | holding the line at the pierhead, shoving intruders back [behavior] | a shield used as a wall and a battering ram [object]
[concept] identity: A broad-shouldered dockside bruiser who plants himself at the pierhead and lets the pipe do the talking — the first swing is a short, brutal hook meant to crack a kneecap and warn off the rest. Every round after that he holds his ground, battering anyone who lunges past him and shoving offenders back into the water with the flat of his shield. He does not chase; he does not run; he stands on the boards he was paid to hold and fights until the fight is over or he is.
[concept] lore: A wharf enforcer on a smuggler's payroll, he took the pipe and the pier-side oath because the dock syndicate pays in coin and broken bones — and he intends to be standing on this dock when the shift ends.
[reskin] [path] class body: the fighter stands on the Gladiator — the class's own print block, nearest CR 5
[reskin] print canon defenses: HP 78 -> 112, AC 19 -> 16 — the Gladiator's at its own CR (a kobold sat at 21 HP where print is 7, critic form-ten 2026-10-01)
[reskin] print canon armor: 16 (studded leather, shield) — print's Gear line; the 2014 sheet prints it (the Goblin Boss wore "splint", canaries 2026-10-12)
[reskin] print canon array: STR 18, DEX 15, CON 16, INT 10, WIS 12, CHA 15 — the Gladiator's at its own CR; attack +6 -> +7, DC 15 (print's)
[reskin] donor: defender-5 -> CR 5
[reskin] row gated out: Guard Aura (aura) — the concept did not claim this mechanic
[reskin] seats: action <- "holding the line at the pierhead, shoving intruders back" | trait <- "lead pipe swung in short brutal arcs"
[reskin] [path] decides: class_npc on the Gladiator · class fighter (the matcher would have said homebrew)
[reskin] print canon: "a dock enforcer with a lead pipe" heads on the Gladiator — print's rows ride along; the seat stays
[reskin] repair round 1: 1 defect(s) — rename for "Hybrid Attack" takes the shelf's own row name "Shield Bash" — that name belongs to a template this sheet may still receive; choose another
[reskin] class kit: fighter — "dock enforcer": Riposte (riposte)
[reskin] inline declared: "the bruiser" — the call's own answer (kind), built from the name
[reskin] inline form: "the bruiser" — the model's own reading of the name
[reskin] the sheet's declared ask: none — the route call named no mechanic
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a dock enforcer with a lead pipe" -> has (descriptive), head
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (1 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "The bruiser swings his pipe in a short, brutal hook at a creature he c" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The bruiser's feet are planted on the boards he was paid to hold. When" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 27 of 27 answered; not true of this body: seal, shield-bash, active-toll, random-ray, herd, shell-withdraw, rally, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, aberrant-ground, faultless-tracker, web-walker, uncanny-sense, marking-light, sealed-body, warded-mending, mimicry, gaze-aura, hook-rider, life-drain
[reskin] menu pruned: action — snap-shot (the sheet cannot render them)
[reskin] signature idea (action): "The bruiser swings his pipe in a short, brutal hook at a creature he can see within reach. The target must succeed on a Strength saving throw or be knocked Prone and shoved back; on a success, it is shoved back only halfway. Either way, the bruiser does not move from his spot." [action/save/condition] [family: sentinel] — menu: throw-retrieve, ground-burst, terror-pulse, slow-bolt, disarm, push-prone, curse-debt, reveal, wind-up, lure, pacify, escalating-dread, sensory-strike (+ shelf: patient-defense, lay-on-hands, second-wind, aggro-curse, self-invisibility, stunning-strike, charge-push)
[reskin] composed candidates: none action — the sentinel family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: terror-pulse (save/condition), push-prone (save/condition), reveal (save/condition)
[reskin] word match declined by the call: terror-pulse, reveal, lure, pacify, escalating-dread, sensory-strike, ground-burst, slow-bolt, disarm, curse-debt, wind-up, throw-retrieve — the key word does not mean the mechanic here
[reskin] seat takes its clause: "Pipe Hook" is HANDED "a dock enforcer with a lead pipe" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature template: push-prone -> Actions/"Pipe Hook" ("The target must succeed on a Strength saving throw or be knocked Prone and shove [verb: knock:idea]")
[reskin] trait gated by AC: "guarded-stance" is off the menu — AC 16 already beats print's 15 at CR 5, and print ships no persistent Disadvantage-to-be-hit trait (0 of 329)
[reskin] menu pruned: trait — guarded-stance (the sheet cannot render them)
[reskin] signature idea (trait): "The bruiser's feet are planted on the boards he was paid to hold. When a creature within his reach moves away from him, he can use his Reaction to make a Lead Pipe attack against it, and on a hit the creature's speed is reduced to 0 until the end of its turn. He never pursues beyond the pierhead." [trait/on_being_hit/movement] [family: sentinel] — menu: weapon-lodge (+ shelf: phobia, terrain-walk, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura, kill-denial)
[reskin] composed candidates: none trait — the sentinel family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires on_being_hit/does movement; leading: weapon-lodge (on_being_hit/resource), relentless-pursuit (always/movement)
[reskin] word match declined by the call: weapon-lodge, relentless-pursuit — the key word does not mean the mechanic here
[reskin] closest refused: trait — "relentless-pursuit" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: a reaction attack that stops a creature leaving its reach by setting t)
[reskin] seat answered, but: the call said "The bruiser's feet are planted on the boards he was paid to hold. When a creature within his reach moves away from him, " is carried by "Pierhead Guard", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("a reaction attack that stops a creature leaving its reach by setting t") and wrote a trait instead: "Pierhead Guard" -> Reactions. *Trigger:* A creature within 5 feet of the bruiser moves away from him. *Response:* The bruiser makes one Lead Pipe atta
[reskin] authored row numbers: "Pierhead Guard" — the call declared 1 number(s) promised
[reskin] free signature row: "Pierhead Guard" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] seat takes its clause: "Pierhead Guard" is HANDED "a dock enforcer with a lead pipe" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature authored (trait): no template — the seat wrote it -> Reactions/"Pierhead Guard" ("The bruiser's feet are planted on the boards he was paid to hold. When a creature within his reach moves away from him, he can use his Reaction to make a Lead P [authored: the catalog held no shape for it]")
[reskin] weapons answered: Lead Pipe = mace; Shield Bash = shield
[reskin] weapon declared: "Lead Pipe" is a mace — the call's own answer
[reskin] weapon dice follow the weapon: "Lead Pipe" is a mace (d6) — "17 (3d8 + 4)" becomes "18 (4d6 + 4)", print's rule of keeping the die and scaling the count
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] print canon alignment: Lawful Neutral -> Neutral — the Gladiator's (the Kobold printed Chaotic Neutral — the critic's second species read)
[reskin] print canon yields: "Lead Pipe" keeps its name — its name is the GM's own words; the Gladiator's Spear does not replace the GM's weapon
[reskin] print canon rows: Pipe Swing leave — the Gladiator has one melee row (Lead Pipe), and Multiattack reads print's
[reskin] print canon multiattack: "the bruiser makes three Spear attacks. It can replace one attack with a use of Shield Bash." — the Gladiator's own
[reskin] print canon saves: proficient in STR, DEX, CON, WIS — the Gladiator's own set, at this sheet's stats and PB 3 (changed DEX, WIS)
[reskin] print canon skills: "Athletics +7, Perception +4" -> "Athletics +10, Performance +5" — the Gladiator's own skills, each derived from this sheet's stat and PB
[reskin] print canon row: Actions/Shield Bash — the Gladiator's own
[reskin] print canon row: Reactions/Parry — the Gladiator's own
[reskin] multiattack reconciled: "Spear" is no row on this sheet — the Multiattack cites "Lead Pipe" instead
[reskin] dead name still carried — "Shield Bash" names a row that is still on the sheet; no sweep
[reskin] final price: print's Multiattack: the round ran 54 against the card's 40 — the attack rows re-solve at 78% (3 attacks off one row after a supersede)
[reskin] free-row budget by card size: CR 5 sits in band 3-5, where print runs 2-5 rows (p20-p90, Multiattack excluded); this card already carries 5 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 0) — "Pierhead Guard" [no template]
[reskin] lint: 0 findings
[reskin] audit sees the ask: 2 row(s) shown with the clause they were written for
[reskin] element expressed: Pierhead Guard carries "holding the line at the pierhead, shoving intruders back" — "the creature's Speed is reduced to 0 until the end of its turn"
audit finding below confidence gate: Pipe Hook Pipe Hook deals no damage and its only payload (push plus Prone) is strictly weaker than the Shield Bash already reachable inside Multiattack, so it is never worth replacing a Lead Pipe attack with it.
[reskin] audit: [Pierhead Guard: The trigger keys on a direction of…ithin 5 feet of the bruiser moves away from him"), Pierhead Guard: The reaction resolves after the cr…Speed is reduced to 0 until the end of its turn")]
[reskin] audit defect: Reactions/"Pierhead Guard" [model-written] medium untrackable — The trigger keys on a direction of movement ("moves away from him") with no grid or facing defined, so the GM must judge whether a step counted as away, and a creature that moves laterally out of reach never triggers it. — Anchor the trigger to something the table can check — leaving the bruiser's reach — rather than to an unmeasurable direction of travel. (about: "A creature within 5 feet of the bruiser moves away from him")
[reskin] audit defect: Reactions/"Pierhead Guard" [model-written] medium undelivered — The reaction resolves after the creature has already moved away, so the Speed-0 rider lands on a target that has spent its movement and does nothing; it only bites on a later turn, which the trigger cannot reach. — Apply the effect to the trigger's own movement — stop the creature where the attack lands by reducing its Speed before or during that move — so the reaction actually holds the line. (about: "on a hit, the creature's Speed is reduced to 0 until the end of its turn")
[reskin] seed share: 0 of 2 signature row(s) came from a seed — the sameness metric
[reskin] clause id by substring: "Riposte" carries "dock enforcer" which is not a whole clause — the seat surgery cut it; resolved to cl_6ydknv
[reskin] signature tally: 2 seat(s) -> 2 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path class_npc
[reskin] done: "Pierhead Bruiser" — donor defender-5, CR 5
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
```

---

## r1-04-grave-harvest-reaper

## 04. Grave Harvest Reaper — CR 7

**Input:** `a reaper with a scythe that drags the dying down into the earth`
**Donor:** brute-5-grappler -> CR 7
**Signature:** library

### Block
```
Grave Harvest Reaper

Medium Undead, Neutral

AC 14
Initiative -1 (9)

HP 135 (18d8 + 54)

Speed 30 ft., Burrow 30 ft.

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
+3
CHA
4
-3
-3

Skills Athletics +7, Perception +7

Immunities Poison; Exhaustion, Poisoned

Senses darkvision 60 ft.; Passive Perception 17

Languages Common plus the languages it knew in life

CR 7 (XP 2,900; PB +3)

Traits

Blood in the Furrow. While the harvest reaper makes a melee attack against a creature that has fewer than its Hit Point maximum, the harvest reaper has Advantage on the attack roll and, on a hit, the attack deals an extra 13 (3d8) Necrotic damage.

Actions

Multiattack. The harvest reaper makes two Scythe attacks.

Scythe. Melee Attack Roll: +7, reach 5 ft. 13 (2d8 + 4) Slashing damage plus 10 (3d6) Necrotic damage.

Grave Eruption (Recharge 5-6). If the harvest reaper is burrowing, it erupts from the ground at a point within 5 feet of one creature. Dexterity Saving Throw: DC 14, that creature. Failure: 13 (3d8) Necrotic damage, and the target has the Prone condition. The harvest reaper then makes one Scythe attack against the target.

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
[route] brute-grappler type=Undead mechanics=grapple, engulf — casts: the call reads no worked magic here | hold_shape: grip on the GM's own words "drags the dying down into the earth" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-grappler: ✓ ("drags the dying down into the earth") | brute-grappler: no line key in the words — the model's read of its quote
[concept] name: provided_name rejected — "reaper" is written in lowercase inside a description; the generator names it
[concept] resolve: archetype=brute type=Undead typeFrom=the route call themes=grave/grasping mind=sapient style=grappler energy=Necrotic mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: grapple, engulf
[concept] signature elements: scythe that drags the dying under the earth [object] | bursts up from the grave-soil beneath its prey [behavior] | hunts only the wounded, drawn to the dying [behavior]
[concept] identity: The reaper opens combat by rising out of the ground beneath the healthiest foe it can reach, swinging its scythe in a wide reap to draw first blood; thereafter it haunts the edges of the fight, singling out whoever is already wounded. Every round it works its hook into a bleeding foe — the scythe's blade dragging them down as the earth softens underfoot — and a target it has seized is pulled under in a single continuous motion rather than held in place. It is patient and joyless, indifferent to injury, and never flees; it follows the dying as a hound follows a scent, ignoring the whole and hacking the hurt.
[concept] lore: A reaper is a grave-stamped harvest-spirit born where rich farmland was ploughed over the old plague pits, and it rises to drag the dying into the soil before their time, believing the earth is owed its harvest.
[reskin] mind tier held: CHA stays 4 against "feeble" — the card's 4 is already feeble
[reskin] mind tier: INT 4 -> 15 — the call read this creature as capable at CR 7
[reskin] mind tier: WIS 10 -> 18 — the call read this creature as formidable at CR 7
[reskin] donor: brute-5-grappler -> CR 7
[reskin] seats: action <- "bursts up from the grave-soil beneath its prey" | trait <- "scythe that drags the dying under the earth"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] engulf engine: Entomb — the body's own verb
[reskin] named parts: Scythe (slot) — the user's words, the engine's numbers
[reskin] energy rides the named weapon: "Scythe" is a scythe, so the blow stays Slashing and Necrotic rides it rather than folding into the blow (print: 11 of 53 weapon rows carry an energy rider)
[reskin] named parts landed: 1 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the harvest reaper" — the call's own answer (kind), built from the name
[reskin] inline form: "the harvest reaper" — the model's own reading of the name
[reskin] the sheet's declared ask: grapple — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] the clause is its own quote: trigger "at_will" stands on "drags the dying down into the earth" — the call offered no separate quote and needs none (1b)
[reskin] the clause is its own quote: limit "at_will" stands on "drags the dying down into the earth" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "a reaper with a scythe" -> has (descriptive), head | "drags the dying down into the earth" -> has (mechanical) [asked: at_will/at_will/condition] [askMechanic: grapple]
[reskin] open asks handed to the idea call: "drags the dying down into the earth" [grapple]
[reskin] idea anchored: action — "The harvest reaper bursts up from the grave-soil beneath a creature wi" answers the GM's "drags the dying down into the earth"
[reskin] idea unanchored: trait — "The harvest reaper is drawn to what bleeds: it has Advantage on melee " names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 33 of 33 answered; not true of this body: shield-bash, active-toll, random-ray, spew, herd, shell-withdraw, rally, coating, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, web-walker, energy-aura, noxious-aura, marking-light, sealed-body, warded-mending, mimicry, gaze-aura, death-burst
[reskin] engulf engine withheld: Bonus Actions/"Entomb" leaves — the route call read this creature's hold as grip, not contain; the grapple stands and citations of the row are swept
[reskin] pick: "drags the dying down into the earth" — none (none); not acted on: no template — missing: No template drags a dying creature down into the earth; pull-through burrows only through a wall/flo
[reskin] menu: taste stands down — action answers the GM's "drags the dying down into the earth", so role and style do not filter the menu (legality still does); 19 template(s) offered
[reskin] menu pruned: action — push-prone, exploiter (the sheet cannot render them)
[reskin] signature idea (action): "The harvest reaper bursts up from the grave-soil beneath a creature within reach, splintering the ground. That creature must succeed on a Dexterity saving throw or be knocked Prone as the soil softens and gives way underfoot, the reaper's scythe already sweeping down toward it." [action/save/condition] [family: nova] — menu: condition-payoff, ground-burst, burrow-ambush, escalating-dread, terror-pulse, thrown-burst-seed, drain, wind-up, thrown-burst, execute, lure, pull-through, pacify, slow-bolt, sensory-strike, disarm, curse-debt, reveal, blighted-ground (+ shelf: delayed-brand, second-wind, aggro-curse, self-invisibility, focus, rampage, patient-defense, lay-on-hands, feint-slip, answering-strike, riposte, affliction, contagion, stunning-strike, charge-push, hook-rider, pounce, life-drain, isolation, charge)
[reskin] composed candidates: none action — the nova family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — grapple: pull-through
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: pull-through (save/movement), escalating-dread (save/condition), terror-pulse (save/condition)
[reskin] keys would have bound: action — hook-rider (drag, drags)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=condition when=at_will often=at_will
[reskin] word match declined by the call: drain, pull-through, condition-payoff — the key word does not mean the mechanic here
[reskin] value check: "Grave Eruption (Recharge 5-6)" EV 26.8 vs floor 13 (the whole Multiattack (2 attacks)) — worth the trade
[reskin] signature template: burrow-ambush -> Actions/"Grave Eruption (Recharge 5-6)" ("it erupts from the ground beneath the creature, splintering the soil and knockin [verb: earth:concept, beneath:idea]")
[reskin] signature idea (trait): "The harvest reaper is drawn to what bleeds: it has Advantage on melee attacks against any creature that has fewer than its hit point maximum, and its scythe deals additional Necrotic damage to such a creature as the blade drinks the wound." [trait/always/damage] [family: payoff] — menu: phobia, terrain-walk, aberrant-ground, faultless-tracker, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, uncanny-sense, earth-glide, tunneler, berserk, shielded-mind, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura, kill-denial, assassinate (+ shelf: weapon-lodge)
[reskin] composed candidates: none trait — the payoff family composes a rider and this is the trait seat
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does damage; leading: blood-frenzy (always/damage), pack-tactics (always/damage), assassinate (always/damage)
[reskin] keys would have bound: trait — earth-glide (earth)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=condition when=at_will often=at_will
[reskin] word match declined by the call: blood-frenzy, relentless-pursuit, kill-denial, earth-glide, tunneler — the key word does not mean the mechanic here
[reskin] closest refused: trait — "bound" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: grabs a wounded target and pulls it down into the ground, holding it t)
[reskin] seat answered, but: the call said "The harvest reaper is drawn to what bleeds: it has Advantage on melee attacks against any creature that has fewer than i" is carried by "Blood in the Furrow", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("grabs a wounded target and pulls it down into the ground, holding it t") and wrote a trait instead: "Blood in the Furrow" -> Traits. While the harvest reaper makes a melee attack against a creature that has fewer than its hit point maximum, the harvest 
[reskin] authored row numbers: "Blood in the Furrow" — the call declared 1 number(s) promised
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Blood in the Furrow" ("The harvest reaper is drawn to what bleeds: it has Advantage on melee attacks against any creature that has fewer than its hit point maximum, and its scythe dea [authored: the catalog held no shape for it]")
[reskin] sort: "drags the dying down into the earth" — not something a row can do (Fiction/flavor of the reaper pulling victims under, no mechanical action this turn)
[reskin] weapons answered: Scythe = scythe
[reskin] languages by mind: "None" -> "Common plus the languages it knew in life" (sapient)
[reskin] immunities stamped for type: Undead -> Poison; Exhaustion, Poisoned
[reskin] name-canon stands down: the path answered homebrew on "a reaper with a scythe that drags the dy" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Blood in the Furrow" [no template]
[reskin] row binds its clause: "Grave Eruption" answers "drags the dying down into the earth" — the keys it matched came from that clause, so the coverage credit has a receipt
[reskin] ask vs row MISMATCH: "drags the dying down into the earth" -> "Grave Eruption" — limit: asked at_will, row reads recharge
[reskin] lint fixed: term-caps — the lint's own deterministic surgery, applied before the gate reads the sheet
[reskin] lint: 0 findings
[reskin] element expressed: Blood in the Furrow carries "scythe that drags the dying under the earth" — "on a hit, the attack deals an extra 13 (3d8) Necrotic damage"
[reskin] audit: [Blood in the Furrow: The extra Necrotic damage is …ature that has fewer than its Hit Point maximum")]
[reskin] audit defect: Traits/"Blood in the Furrow" [model-written] medium undelivered — The extra Necrotic damage is effectively always on in any real fight, so the trait is a flat damage boost rather than the wounded-prey payday its name and furrow imagery promise, and nothing about it expresses dragging the dying anywhere. — Tie the payoff to a state the reaper's own kit creates (a Bloodied or Poisoned-by-this-row target, or a creature that failed against Grave Eruption) so the clause reads as a grim harvest rather than a constant rider. (about: "While the harvest reaper makes a melee attack against a creature that has fewer than its Hit Point maximum")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] clause unresolved: "Blood in the Furrow" carries "The harvest reaper is drawn to what bleeds: it has Advan", which matches no clause on the sheet — no coverage credit by id
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] record reconciled: "Scythe" no longer imposes Grappled, Restrained — the clause left, so the record goes with it
[reskin] done: "Grave Harvest Reaper" — donor brute-5-grappler, CR 7
[reskin] ledger: 1 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 1 mismatch, 0 open
[judge] 1 request(s): 0 yes, 0 part, 1 no
[judge] "drags the dying down into the earth" — no — missing: does not drag dying creatures down into the earth [engine: mismatch (Grave Eruption)]
```

---

## r1-05-rotted-writ

## 05. Rotted Writ — CR 6

**Input:** `an executioner with a headsman's axe who seizes prisoners`
**Donor:** brute-5-grappler -> CR 6
**Signature:** library

### Block
```
Rotted Writ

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
10
+0
+0

Skills Athletics +7, Perception +5

Senses Passive Perception 15

Languages Common

CR 6 (XP 2,300; PB +3)

Actions

Multiattack. The writ makes two attacks, using Headsman's Axe or Warder's Grip in any combination.

Headsman's Axe. Melee Attack Roll: +7, reach 5 ft. 23 (3d12 + 4) Slashing damage, and the writ has Advantage on its next attack roll against the target before the end of its next turn.

Merciless Strike (Recharge 5-6). The writ hauls the captive to the block. Dexterity Saving Throw: DC 14, one creature within 30 feet. Failure: 21 (6d6) Slashing damage. If the target already has the Grappled condition, it also has the Prone condition. Success: Half damage.

Warder's Grip. Melee Attack Roll: +7, reach 5 ft. 22 (4d8 + 4) Bludgeoning damage. If the target is a Large or smaller creature, it has the Grappled condition (escape DC 15).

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
[concept] name: provided_name rejected — "executioner with a headsman's axe who se" is written in lowercase inside a description; the generator names it
[concept] hints: grappler→style ✓ ("seizes prisoners")
[concept] resolve: archetype=brute type=Humanoid typeFrom=the route call themes=armed/grasping mind=sapient style=grappler energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: grapple, engulf
[concept] signature elements: the headsman's axe [object] | seizing and holding prisoners [behavior] | dragging the condemned to the block [behavior]
[concept] identity: The executioner opens by advancing behind the headsman's axe, choosing one target and driving it back with wide, bone-splitting sweeps until it can pin the victim against cover. Every round after that it trades reach for the seizure: an iron-mailed hand clamps the prey's throat or collar, drags it close, and the axe comes down at a range too tight for escape, while a bloodied headsman hauls his captive along as a shield rather than fleeing. It fights to the death only when the sentence is unfinished, and once it has a hold it will not let go, killing methodically and dragging the body toward the block.
[concept] lore: A headsman's office that outlived its town, this executioner now runs down the condemned no court has named, seizing prisoners to finish sentences whose scrolls have long since rotted.
[reskin] mind tier: INT 4 -> 15 — the call read this creature as capable at CR 6
[reskin] mind tier: WIS 10 -> 15 — the call read this creature as capable at CR 6
[reskin] mind tier: CHA 4 -> 10 — the call read this creature as ordinary at CR 6
[reskin] donor: brute-5-grappler -> CR 6
[reskin] seats: action <- "seizing and holding prisoners" | trait <- "the headsman's axe"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] repair round 1: 1 defect(s) — engulf_style "grapple" is not on the menu — swallow, engulf, smother, whelm, cage, entomb, or cocoon
[reskin] repair round 2: 1 defect(s) — engulf_style "grapple" is not on the menu — swallow, engulf, smother, whelm, cage, entomb, or cocoon
[reskin] named parts: Headsman's Axe (slot) — the user's words, the engine's numbers
[reskin] named parts landed: 1 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] features: Vex on Headsman's Axe — the feature table, no call
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the writ" — the call's own answer (kind), built from the name; the rules would have said "Writ"
[reskin] inline on stamped rows: "Writ" -> "the writ" on 1 row — they were written before the name's form was settled
[reskin] inline form: "the writ" — the model's own reading of the name
[reskin] the sheet's declared ask: grapple — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] the clause is its own quote: trigger "at_will" stands on "an executioner with a headsman's axe" — the call offered no separate quote and needs none (1b)
[reskin] the clause is its own quote: limit "at_will" stands on "an executioner with a headsman's axe" — the call offered no separate quote and needs none (1b)
[reskin] the clause is its own quote: trigger "on_hit" stands on "seizes prisoners" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "an executioner with a headsman's axe" -> has (mechanical) [asked: at_will/at_will/attack] | "seizes prisoners" -> has (mechanical) [asked: on_hit/condition] [askMechanic: grapple]
[reskin] open asks handed to the idea call: "seizes prisoners" [grapple]
[reskin] idea anchored: action — "When the writ hits a creature with its Headsman's Axe, it can seize th" answers the GM's "seizes prisoners"
[reskin] idea unanchored: trait — "The writ's sentence is never finished. Once per turn, when it hits a c" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 29 of 29 answered; not true of this body: shield-bash, active-toll, random-ray, herd, drain, shell-withdraw, rally, coating, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, uncanny-sense, marking-light, sealed-body, warded-mending, mimicry, gaze-aura, death-burst, life-drain
[reskin] engulf engine withheld: Bonus Actions/"Swallow" leaves — the route call read this creature's hold as grip, not contain; the grapple stands and citations of the row are swept
[reskin] pick: "seizes prisoners" — none (none); not acted on: no template — missing: no template seizes, grabs, or restrains a prisoner; grapple/restraint capture behavior is not among 
[reskin] menu: taste stands down — action answers the GM's "seizes prisoners", so role and style do not filter the menu (legality still does); 18 template(s) offered
[reskin] menu pruned: action — push-prone, exploiter (the sheet cannot render them)
[reskin] signature idea (action): "When the writ hits a creature with its Headsman's Axe, it can seize the target by the collar instead of dealing damage: the target must succeed on a Strength saving throw or have the Grappled condition (escape DC equal to the writ's grapple DC). While the writ has a creature grappled this way, its Headsman's Axe attacks against that creature have Advantage, and the writ can drag the captive with i" [action/save/condition] [family: mark] — menu: condition-payoff, throw-retrieve, ground-burst, spew, escalating-dread, terror-pulse, thrown-burst-seed, wind-up, thrown-burst, execute, lure, pull-through, pacify, slow-bolt, sensory-strike, disarm, curse-debt, reveal (+ shelf: delayed-brand, second-wind, aggro-curse, self-invisibility, focus, rampage, patient-defense, lay-on-hands, feint-slip, answering-strike, riposte, affliction, contagion, stunning-strike, charge-push, pounce, isolation, charge)
[reskin] composed candidates: none action — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — grapple: pull-through
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: pull-through (save/movement), escalating-dread (save/condition), terror-pulse (save/condition)
[reskin] keys would have bound: action — throw-retrieve (axe)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=attack when=at_will often=at_will
[reskin] word match declined by the call: pull-through, escalating-dread, terror-pulse, lure, pacify, sensory-strike, reveal, disarm, slow-bolt, execute — the key word does not mean the mechanic here
[reskin] pick kept on the GM's own words: action — "condition-payoff" has no key-table verb, but the call quotes "seizes prisoners" from the description
[reskin] value check: "Seize the Condemned (Recharge 5-6)" EV 27.8 vs floor 10.9 (the whole Multiattack (2 attacks)) — worth the trade
[reskin] signature template: condition-payoff -> Actions/"Seize the Condemned (Recharge 5-6)" ("The writ seizes a creature with its axe (grapple), then its axe attacks against  [shape fit, no verb match]")
[reskin] signature idea (trait): "The writ's sentence is never finished. Once per turn, when it hits a creature with its Headsman's Axe, it can deal no damage to instead clamp an iron-mailed hand on the target's throat — the target must succeed on a Constitution saving throw or be unable to speak or cast spells with verbal components until the start of the writ's next turn, as the executioner reads a sentence only it remembers." [trait/always/condition] [family: mark] — menu: phobia, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura, kill-denial (+ shelf: weapon-lodge)
[reskin] verb gate stands down: trait — no template shares a verb, but 3 template(s) whose declared stamps match the idea (always/condition): phobia, berserk, kill-denial; the declared data is the warrant and the call is worth making
[reskin] composed candidates: none trait — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does condition; leading: phobia (always/condition), berserk (always/condition), kill-denial (always/condition)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=attack when=at_will often=at_will
[reskin] word match declined by the call: phobia, berserk, kill-denial, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, shielded-mind, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura — the key word does not mean the mechanic here
[reskin] closest refused: trait — "relic-object" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: an on-hit rider that silences the target's speech and verbal casting u)
[reskin] seat answered, but: the call said "The writ's sentence is never finished. Once per turn, when it hits a creature with its Headsman's Axe, it can deal no da" is carried by "Unfinished Sentence", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: trait — the call was asked to write a trait for "The writ's sentence is never finished. Once per turn, when it hits a c" and wrote no row of that kind (refused: "Unfinished Sentence" — a strike says what the failed save costs: a condition, a forced movement, or a curse)
[reskin] seat asked again: trait — the first answer was refused ("Unfinished Sentence" — a strike says what the failed save costs: a condition, a forced movement, or a curse); asking once more with the reason
[reskin] seat authored nothing: trait — the call was asked to write a trait for "The writ's sentence is never finished. Once per turn, when it hits a c" and wrote no row of that kind (it belongs in the description)
[reskin] seat refused twice: trait — first: "Unfinished Sentence" — a strike says what the failed save costs: a condition, a forced mo; second: it belongs in the description; the seat stays empty
[reskin] decline reason: trait — the call answered none and names it "no_fit"
[reskin] signature miss: trait — "The writ's sentence is never finished. Once per turn, when it hits a creature with its Headsman's Axe, it can deal no damage to instead clamp an iron-mailed hand on the target's throat — the target must succeed on a Constitution saving throw or be unable to speak or cast spells with verbal components until the start of the writ's next turn, as the executioner reads a sentence only it remembers." [trait/always/condition] — the model found no template that holds it (offered: phobia, berserk, kill-denial, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, shielded-mind, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura)
[reskin] one mechanic, one name: Actions/"Seize the Condemned (Recharge 5-6)" -> "Merciless Strike (Recharge 5-6)" — this row is condition-payoff and does what every condition-payoff row does; a bespoke name would promise more than the text delivers
[reskin] sort: "seizes prisoners" — needs a row (grabbing/seizing a prisoner in play is not covered; Merciless Strike assumes a captive but does not seize one)
[reskin] credit check: 2 request(s) — 1 yes, 1 part, 0 no
[reskin] repair: 1 clause(s) with no row — "seizes prisoners"; one targeted call with the sheet as context
[reskin] repair answer: attacks 1, saves 0, traits 0, reactions 0, answered [], unplaced []
[reskin] repaired sheet: 2 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] weapons answered: Headsman's Axe = Greataxe
[reskin] weapon declared: "Headsman's Axe" is a greataxe — the call's own answer (the name alone read handaxe)
[reskin] weapon dice follow the weapon: the GM's "Headsman's Axe" is a greataxe (d12) — "22 (4d8 + 4)" becomes "23 (3d12 + 4)"
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] name-canon stands down: the path answered homebrew on "an executioner with a headsman's axe who" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] ask vs row ok: "an executioner with a headsman's axe" -> "Headsman's Axe" — trigger at_will, limit at_will
[reskin] ask vs row MISMATCH: "seizes prisoners" -> "Warder's Grip" — trigger: asked on_hit, row reads at_will
[reskin] lint fixed: prone-duration — the lint's own deterministic surgery, applied before the gate reads the sheet
[reskin] lint: 0 findings
audit finding below confidence gate: Merciless Strike Against a grappled target the Prone rider adds nothing meaningful, since a grappled creature is already pinned in place and the row leans on Warder's Grip's grapple for its only conditional payoff.
[reskin] audit: [Merciless Strike (Recharge 5-6): The name and flav…bout: "The writ hauls the captive to the block."), Headsman's Axe: The self-granted Advantage rider i…inst the target before the end of its next turn")]
[reskin] audit defect: Actions/"Merciless Strike" [catalog] medium undelivered — The name and flavor promise hauling a seized captive to execution, but the mechanics are a plain ranged Dexterity save with only a bonus Prone rider and no dependency on an existing grapple, so the 'captive' framing is never delivered by the rules. — Rework the trigger so the effect actually follows from a held/grappled target, or reflavor the introductory clause to match a free-standing strike. (about: "The writ hauls the captive to the block.")
[reskin] audit defect: Actions/"Headsman's Axe" [model-written] low untrackable — The self-granted Advantage rider is a conditional state the GM must track across the creature's own turn boundary with no marker, and it stacks awkwardly with Multiattack's two attacks in any combination. — State the rider as applying to a specific named follow-up attack or drop it, so no cross-turn tracking is needed. (about: "the writ has Advantage on its next attack roll against the target before the end of its next turn")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] [gap] an on-hit rider that silences the target's speech and verbal casting until the start of its next turn — "The writ's sentence is never finished. Once per turn, when it hits a creature with its Headsman's Axe, it can deal no damage to instead clamp an iron-mailed hand on the target's throat — the target must succeed on a Constitution saving throw or be unable to speak or cast spells with verbal components until the start of the writ's next turn, as the executioner reads a sentence only it remembers." — Rotted Writ [seat: trait [trait/always/condition]] (closest offered: relic-object) [effect: condition] [menu: phobia berserk kill-denial bloodied-fury blood-frenzy pack-tactics death-restoration shielded-mind relentless-pursuit bound relic-object undead-fortitude truth-aura fear-aura] [same-cell unoffered: adhesive faultless-tracker marking-light drowning-grip] [same-seat rejected: false-appearance:body-verdict adhesive:body-verdict spider-climb:body-verdict terrain-walk:body-verdict aberrant-ground:body-verdict faultless-tracker:body-verdict web-walker:body-verdict uncanny-sense:body-verdict earth-glide:movement tunneler:movement evasion:role marking-light:body-verdict sealed-body:body-verdict guarded-stance:role mimicry:body-verdict assassinate:role blurred-form:role death-burst:body-verdict] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path homebrew
[reskin] record reconciled: "Headsman's Axe" no longer imposes Grappled, Restrained — the clause left, so the record goes with it
[reskin] done: "Rotted Writ" — donor brute-5-grappler, CR 6
[reskin] ledger: 2 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 1 mismatch, 0 open
[judge] 2 request(s): 2 yes, 0 part, 0 no
[judge] "an executioner with a headsman's axe" — yes (Headsman's Axe) [engine: answered (Headsman's Axe)]
[judge] "seizes prisoners" — yes (Warder's Grip) [engine: mismatch (Warder's Grip)]
```

---

## r1-06-tallyman

## 06. Tallyman — CR 5

**Input:** `a drowned fisherman with a gaff hook that hauls people under`
**Donor:** brute-5-grappler -> CR 5
**Signature:** library

### Block
```
Tallyman

Medium Undead, Unaligned

AC 14
Initiative -1 (9)

HP 97 (13d8 + 39)

Speed 30 ft., Swim 30 ft.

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

Skills Athletics +6, Perception +5

Immunities Poison; Exhaustion, Poisoned

Senses darkvision 60 ft.; Passive Perception 15

Languages None

CR 5 (XP 1,800; PB +3)

Traits

Drowned Man's Patience. The tallyman can climb sheer surfaces and cling to ceilings and walls as easily as a riverbed, and moving through any depth of water costs it no extra movement; while submerged, its movement provokes no Opportunity Attacks.

Actions

Multiattack. The tallyman makes two Gaff Hook attacks. It can replace one attack with a use of Reel.

Gaff Hook. Melee Attack Roll: +6, reach 5 ft. 12 (2d8 + 3) Piercing damage plus 7 (2d6) Necrotic damage. If the target is a Large or smaller creature, it has the Grappled condition (escape DC 14). While Grappled, the target has the Restrained condition.

Reel. Strength Saving Throw: DC 13, one Medium or smaller creature within 30 feet. Failure: 9 (2d8) Necrotic damage, and the target is pulled up to 15 feet straight toward the tallyman. Success: Half damage only.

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
[route] brute-grappler type=Undead mechanics=grapple, engulf — casts: the call reads no worked magic here | hold_shape: reach on the GM's own words "a gaff hook that hauls people under" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-grappler: ✓ ("a gaff hook that hauls people under") | lurker-phantom: the call read "drowned" as not meaning that mechanic here — no override | brute-grappler stands: every key that would override it was read as a figure of speech | brute-grappler: no line key in the words — the model's read of its quote
[concept] name: provided_name rejected — "drowned fisherman" is written in lowercase inside a description; the generator names it
[concept] resolve: archetype=brute type=Undead typeFrom=the route call themes=grave/aquatic mind=bestial style=grappler energy=Necrotic mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: grapple, engulf
[concept] signature elements: the gaff hook that snags and hauls [object] | dragging prey under the water to drown [behavior] | swollen, waterlogged corpse-flesh [body]
[concept] identity: The drowned fisherman works its gaff hook from the bank first, snagging a leg or collar and hauling the victim down into the black water in one long practiced yank. Every round after that it stays submerged and strikes from below, hooking ankles and dragging prey under to hold them there until the drowning finishes the job. It is patient, ceaseless, and unafraid — it does not flee a fight, because the water it fights in is already its grave.
[concept] lore: A fisherman lost over the side in a squall, now dragging the living down to the riverbed where he drowned, still counting out the catch he never landed.
[reskin] mind tier held: INT stays 4 against "ordinary" — the call read this creature as bestial, so only "feeble" could lower its INT
[reskin] mind tier held: CHA stays 4 against "feeble" — the card's 4 is already feeble
[reskin] mind tier: WIS 10 -> 15 — the call read this creature as capable at CR 5
[reskin] donor: brute-5-grappler -> CR 5
[reskin] seats: package <- "the gaff hook that snags and hauls"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] engulf engine: Whelm — the body's own verb
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the tallyman" — the call's own answer (kind), built from the name
[reskin] inline form: "the tallyman" — the model's own reading of the name
[reskin] the sheet's declared ask: grapple — the route call's one answer for the whole concept
[reskin] alignment by mind: "Neutral" -> Unaligned — a Undead the call reads as bestial at INT 4 holds no ethics (owner's ruling, 2026-11-15)
[reskin] clauses: "a drowned fisherman with a gaff hook" -> has (descriptive), head | "hauls people under" -> has (mechanical) [asked: condition] [askMechanic: grapple]
[reskin] answered by the chassis: "hauls people under" asks grapple and "Gaff Hook" already carries it (declared imposes) — no row is requested for it, and the row now carries the GM's words
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (1 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "The tallyman reels in a creature it has hooked. One creature it has th" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The tallyman's unnatural grip and hooked limbs let it climb sheer surf" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 32 of 32 answered; not true of this body: shield-bash, active-toll, random-ray, spew, herd, shell-withdraw, rally, coating, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, sealed-body, warded-mending, mimicry, gaze-aura, death-burst
[reskin] engulf engine withheld: Bonus Actions/"Whelm" leaves — the route call read this creature's hold as reach, not contain; the grapple stands and citations of the row are swept
[reskin] menu pruned: action — push-prone, exploiter (the sheet cannot render them)
[reskin] signature idea (action): "The tallyman reels in a creature it has hooked. One creature it has the Grappled condition on must make a Strength saving throw; on a failure, it is pulled into any unoccupied space of the tallyman's choice within its reach, and the tallyman can immediately make one Gaff Hook attack against it with Advantage. A creature pulled into water or other difficult terrain has the Prone condition after the" [action/save/movement] [family: drag] — menu: condition-payoff, hook-drag, ground-burst, escalating-dread, terror-pulse, thrown-burst-seed, drain, wind-up, pull-through, reel, lure, obstacle-pull, pacify, slow-bolt, sensory-strike (+ shelf: second-wind, aggro-curse, self-invisibility, focus, answering-strike, affliction, contagion, stunning-strike, charge-push, hook-rider, pounce, life-drain)
[reskin] composed candidates: none action — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — grapple: hook-drag, pull-through, reel
[reskin] menu ordered by the idea's stamps: action — idea fires save/does movement; leading: hook-drag (save/movement), pull-through (save/movement), reel (save/movement)
[reskin] keys would have bound: action — hook-drag, hook-rider (hook, haul, under, hooks, gaff)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=condition
[reskin] word match declined by the call: pull-through, hook-drag, obstacle-pull — the key word does not mean the mechanic here
[reskin] value check: "Reel In" EV 9.5 vs floor 9.4 (one attack of 2) — added Success: Half
[reskin] signature template: reel -> Actions/"Reel In" ("The tallyman hauls a creature it has hooked straight toward itself [verb: haul:concept, hook:concept, reel:idea, pull:idea]")
[reskin] keys spent by the action: haul, hook
[reskin] signature idea (trait): "The tallyman's unnatural grip and hooked limbs let it climb sheer surfaces and move across any depth of water without penalty, and it does not provoke Opportunity Attacks when it moves while submerged. It can cling to ceilings and walls as easily as a riverbed, waiting with the patience of a drowned man." [trait/always/movement] [family: breach] — menu: spider-climb, phobia, terrain-walk, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura, kill-denial (+ shelf: weapon-lodge)
[reskin] composed candidates: none trait — the breach family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does movement; leading: spider-climb (always/movement), terrain-walk (always/movement), relentless-pursuit (always/movement)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=condition
[reskin] word match declined by the call: spider-climb, terrain-walk — the key word does not mean the mechanic here
[reskin] closest refused: trait — "spider-climb" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: applies a condition that holds a grabbed victim in place so the monste)
[reskin] seat answered, but: the call said "The tallyman's unnatural grip and hooked limbs let it climb sheer surfaces and move across any depth of water without pe" is carried by "Drowned Man's Patience", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("applies a condition that holds a grabbed victim in place so the monste") and wrote a trait instead: "Drowned Man's Patience" -> Traits. The tallyman can climb sheer surfaces and cling to ceilings and walls as easily as a riverbed, and moving through any de
[reskin] authored row numbers: "Drowned Man's Patience" — the call declared 0 number(s) promised
[reskin] free signature row: "Drowned Man's Patience" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Drowned Man's Patience" ("The tallyman's unnatural grip and hooked limbs let it climb sheer surfaces and move across any depth of water without penalty, and it does not provoke Opportuni [authored: the catalog held no shape for it]")
[reskin] one mechanic, one name: Actions/"Reel In" -> "Reel" — this row is reel and does what every reel row does; a bespoke name would promise more than the text delivers
[reskin] credit check: 1 request(s) — 0 yes, 1 part, 0 no
[reskin] weapons answered: Gaff Hook = none
[reskin] languages held: None stands — INT 4 on a Undead speaks nothing, whatever the mind read said
[reskin] immunities stamped for type: Undead -> Poison; Exhaustion, Poisoned
[reskin] name-canon stands down: the path answered homebrew on "a drowned fisherman with a gaff hook tha" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] vulnerability rejected — "Radiant" has no warrant in the concept's own text (print's default is none)
[reskin] multiattack replacement clause: It can replace one attack with a use of Reel.
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Drowned Man's Patience" [no template]
[reskin] row binds its clause: "Reel" answers "hauls people under" — the keys it matched came from that clause, so the coverage credit has a receipt
[reskin] lint: 0 findings
[reskin] audit: [Drowned Man's Patience: This clause grants nothing…d, its movement provokes no Opportunity Attacks")]
[reskin] audit defect: Traits/"Drowned Man's Patience" [model-written] low other — This clause grants nothing beyond what being submerged already implies at most tables and adds a conditional benefit the trait's name doesn't promise, while the trait's real payload (climbing, water movement) is sound. — Drop the Opportunity Attack clause and keep the climbing/water-movement benefits. (about: "while submerged, its movement provokes no Opportunity Attacks")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] clause unresolved: "Drowned Man's Patience" carries "The tallyman's unnatural grip and hooked limbs let it cl", which matches no clause on the sheet — no coverage credit by id
[reskin] signature tally: 1 seat(s) -> 1 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] done: "Tallyman" — donor brute-5-grappler, CR 5
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[judge] 1 request(s): 0 yes, 1 part, 0 no
[judge] "hauls people under" — part (Reel) — missing: pulls them toward it rather than under, and is separate from the Gaff Hook hit [engine: answered (Gaff Hook)]
```

---

## r1-07-warden-of-the-empty-cell

## 07. Warden of the Empty Cell — CR 6

**Input:** `a jailer who binds intruders with a length of chain`
**Donor:** brute-5-grappler -> CR 6
**Signature:** library

### Block
```
Warden of the Empty Cell

Medium Humanoid, Lawful Neutral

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
10
+0
+0

Skills Athletics +7, Perception +5

Senses Passive Perception 15

Languages Common

CR 6 (XP 2,300; PB +3)

Actions

Multiattack. The warden makes two Chain attacks. It can replace one attack with a use of Chain Hook.

Chain. Melee Attack Roll: +7, reach 5 ft. 22 (4d8 + 4) Bludgeoning damage.

Chain Hook. Strength Saving Throw: DC 14, one creature within 30 feet. Failure: The target is pulled up to 25 feet straight toward the warden by a length of chain and has the Grappled condition (escape DC 15).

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
[route] brute-grappler type=Humanoid mechanics=grapple, engulf, snare — casts: the call reads no worked magic here | hold_shape: reach on the GM's own words "binds intruders with a length of chain" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-grappler: ✓ ("binds intruders with a length of chain") | brute-grappler: no line key in the words — the model's read of its quote
[concept] hints: binder→style ✓ ("binds intruders with a length of chain")
[concept] resolve: archetype=brute type=Humanoid typeFrom=the route call themes=armed/grasping mind=sapient style=grappler energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: grapple, engulf, snare
[concept] signature elements: a length of iron chain used to bind and drag [object] | hauling prisoners in like a jailer collecting escapees [behavior] | the chain-wrapped hold that keeps prey cinched close [behavior]
[concept] identity: The jailer opens by cracking its length of chain across a room to hook the nearest intruder and haul them to its feet, then every round after it whips the chain back, wraps, and cinches the victim against itself while the slack whistles toward anyone who comes to cut them free. It fights methodically and without panic, stepping back out of reach and reeling the bound prey closer whenever it is pressed — it wants prisoners subdued and still, not corpses, so a bloodied jailer hauls its catch toward the door rather than dying in place.
[concept] lore: Bound in iron decades ago by a vanished warden, the jailer carries its chain of office and still counts every unshackled stranger as an escape in progress, dragging them back toward a cell that no longer exists.
[reskin] mind tier: INT 4 -> 10 — the call read this creature as ordinary at CR 6
[reskin] mind tier: WIS 10 -> 15 — the call read this creature as capable at CR 6
[reskin] mind tier: CHA 4 -> 10 — the call read this creature as ordinary at CR 6
[reskin] donor: brute-5-grappler -> CR 6
[reskin] seats: action <- "hauling prisoners in like a jailer collecting escapees" | trait <- "a length of iron chain used to bind and drag"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] engulf engine: Cage — the body's own verb
[reskin] named parts: Chain (slot) — the user's words, the engine's numbers
[reskin] named parts landed: 1 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline by rule: "the warden" — the call answered "the empty cell" (kind), which the name does not support
[reskin] the sheet's declared ask: snare — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a jailer" -> has (descriptive), head | "binds intruders with a length of chain" -> has (mechanical) [asked: on_hit/condition] [askMechanic: grapple]
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (1 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "The warden lashes its chain at a creature within reach that it has not" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The chain of office is a second set of senses: while any creature is G" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 29 of 29 answered; not true of this body: shield-bash, active-toll, random-ray, spew, herd, drain, shell-withdraw, rally, coating, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, uncanny-sense, marking-light, sealed-body, warded-mending, mimicry, gaze-aura, death-burst, kill-denial, life-drain
[reskin] engulf engine withheld: Bonus Actions/"Cage" leaves — the route call read this creature's hold as reach, not contain; the grapple stands and citations of the row are swept
[reskin] menu pruned: action — push-prone, exploiter (the sheet cannot render them)
[reskin] signature idea (action): "The warden lashes its chain at a creature within reach that it has not yet bound, hooking collar, ankle, or harness, and hauls the victim along the chain to a space adjacent to itself. A creature Grappled by this warden can be reeled in the same way as a bonus action, pulled along the chain regardless of difficult terrain, its struggles only tightening the links." [bonus_action/save/movement] [family: drag] — menu: second-wind, aggro-curse, self-invisibility, focus (+ shelf: condition-payoff, hook-drag, ground-burst, escalating-dread, terror-pulse, thrown-burst-seed, wind-up, snare, obstacle-pull, reel, lure, pull-through, pacify, slow-bolt, sensory-strike, answering-strike, stunning-strike, charge-push, pounce)
[reskin] composed candidates: none action — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires save/does movement; leading: aggro-curse (save/movement), hook-drag (save/movement), obstacle-pull (save/movement)
[reskin] keys would have bound: action — snare (bind, chain)
[reskin] classification handed to the fit call: mechanic=grapple, engulf, snare shape=condition when=on_hit
[reskin] word match declined by the call: reel, obstacle-pull, aggro-curse — the key word does not mean the mechanic here
[reskin] value check: "Chain Hook" EV 11.6 vs floor 10.9 (one attack of 2) — worth the trade
[reskin] signature template: hook-drag -> Actions/"Chain Hook" ("The warden hooks a creature it has not yet bound and hauls it along the chain to [verb: chain:concept, hook:idea, grapple:idea, reel:idea, pull:idea, haul:idea]")
[reskin] keys spent by the action: chain
[reskin] signature idea (trait): "The … of office is a second set of senses: while any creature is Grappled by the warden or Caged within it, the warden knows precisely where that creature is and which way it is trying to go, and cannot be surprised by it. The iron remembers every prisoner it has ever held." [trait/always/condition] [family: sentinel] — menu: phobia, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura (+ shelf: weapon-lodge)
[reskin] lead by this seat's own clause: trait — "grapple" from the clause this seat serves, not the sheet's "snare"
[reskin] verb gate stands down: trait — no template shares a verb, but 2 template(s) whose declared stamps match the idea (always/condition): phobia, berserk; the declared data is the warrant and the call is worth making
[reskin] composed candidates: none trait — the sentinel family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does condition; leading: phobia (always/condition), berserk (always/condition), bloodied-fury (always/defense)
[reskin] classification handed to the fit call: mechanic=grapple, engulf, snare shape=condition when=on_hit
[reskin] word match declined by the call: phobia, bound, relic-object, relentless-pursuit, pack-tactics, blood-frenzy — the key word does not mean the mechanic here
[reskin] closest refused: trait — "bound" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: marks the grappled or caged creature so the warden always knows its lo)
[reskin] seat answered, but: the call said "while any creature is Grappled by the warden or Caged within it, the warden knows precisely where that creature is and w" is carried by "Iron Remembers", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("marks the grappled or caged creature so the warden always knows its lo") and wrote a trait instead: "Iron Remembers" -> Traits. While a creature is Grappled by the warden or Caged within it, the warden knows the precise location of that creature an
[reskin] authored row numbers: "Iron Remembers" — the call declared 0 number(s) promised
[reskin] free signature row: "Iron Remembers" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Iron Remembers" ("The … of office is a second set of senses: while any creature is Grappled by the warden or Caged within it, the warden knows precisely where that creature is an [authored: the catalog held no shape for it]")
[reskin] credit check: 1 request(s) — 0 yes, 1 part, 0 no
[reskin] weapons answered: Chain Whip = chain
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] name-canon stands down: the path answered homebrew on "a jailer who binds intruders with a leng" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] multiattack replacement clause: It can replace one attack with a use of Chain Hook.
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Iron Remembers" [no template]
[reskin] row binds its clause: "Chain Hook" answers "binds intruders with a length of chain" — the keys it matched came from that clause, so the coverage credit has a receipt
[reskin] ask vs row MISMATCH: "binds intruders with a length of chain" -> "Chain" — trigger: asked on_hit, row reads at_will
[reskin] lint actuator: dropped "Iron Remembers" — its only sentence minted "surprised"
[reskin] lint: 0 findings
audit finding below confidence gate: Chain Hook Nothing in the block says how the chain holds a target at 30 feet reach or keeps them grappled at range, yet the grapple is imposed by a ranged chain and the warden can only melee at 5 ft., so the fiction of the binding and the reach of the grapple are never tied together.
[reskin] audit: [Chain Hook: The forced movement has no defined bou…straight toward the warden by a length of chain")]
[reskin] audit defect: Actions/"Chain Hook" [catalog] medium other — The forced movement has no defined boundary — it is unclear whether the pull stops short of the warden, can overshoot it, or is blocked by intervening creatures or obstacles, leaving the GM to invent the resolution. — State that the target is pulled toward the warden and stops in the nearest unoccupied space, and whether the movement provokes or is blocked. (about: "pulled up to 25 feet straight toward the warden by a length of chain")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 0 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] record reconciled: "Chain" no longer imposes Grappled, Restrained — the clause left, so the record goes with it
[reskin] record reconciled: "Chain Hook" keeps Grappled and drops Restrained — only those clauses left
[reskin] escape dc: Chain Hook → DC 15 (8 + PB + STR; a late row wore another number)
[reskin] record recounted: free_rows 1 -> 0, expressed_rows 0 -> 0 — a pass after the budget removed a free row, and the record is the finished sheet's
[reskin] done: "Warden of the Empty Cell" — donor brute-5-grappler, CR 6
[reskin] ledger: 1 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 1 mismatch, 0 open
[judge] 1 request(s): 1 yes, 0 part, 0 no
[judge] "binds intruders with a length of chain" — yes (Chain Hook) [engine: mismatch (Chain)]
```

---

## r1-08-rusted-fence-warden

## 08. Rusted Fence Warden — CR 4

**Input:** `a scarecrow with a pitchfork that pins its victims`
**Donor:** brute-5-grappler -> CR 4
**Signature:** dropped

### Block
```
Rusted Fence Warden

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
10
+0
+0

Skills Athletics +6, Perception +4

Immunities Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned

Senses darkvision 60 ft.; Passive Perception 14

Languages Understands the languages of its creator but can't speak

CR 4 (XP 1,100; PB +2)

Actions

Multiattack. The warden makes two Pitchfork attacks.

Pitchfork. Melee Attack Roll: +6, reach 5 ft. 13 (2d8 + 4) Piercing damage. If the target is a Large or smaller creature, it has the Grappled condition (escape DC 14). While Grappled, the target has the Restrained condition.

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
[route] brute-grappler type=Construct mechanics=grapple, engulf, snare — casts: the call reads no worked magic here | hold_shape: reach on the GM's own words "a pitchfork that pins its victims" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-grappler: ✓ ("a pitchfork that pins its victims") | brute-grappler: no line key in the words — the model's read of its quote | bane refused: the words carry no weakness clause and the call did not claim one, so "fire" is a guess from what the creature is, not the GM's ask
[concept] resolve: archetype=brute type=Construct typeFrom=the route call themes=armed/forged mind=mindless style=grappler energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: grapple, engulf, snare
[concept] signature elements: pinning prey with its pitchfork [behavior] | stuffed hide and straw over a timber frame [body] | the rusted pitchfork it never lets go of [object]
[concept] identity: A scarecrow of stuffed hide and straw over a warped timber frame, it opens by stumping forward with its pitchfork lowered, driving the tines through a victim's clothes or shield-arm to pin them in place. Every round after, it uses that pinned body as an anchor — wrenching the fork downward to drag prey close, then hammering them with its free fist of packed straw and hide, all while a cold, quiet patience keeps it fixing the next target. It does not flee and does not gloat; when bloodied it simply stops holding back, pinning with brutal speed and riding a foe to the ground until the field is still.
[concept] lore: A boundary-ward woven by a lone hedge-witch who died before she could release it, the scarecrow still keeps her field — and it counts anything that comes within the rusted fence line as a crow to be speared and held down.
[reskin] mind tier held: INT stays 4 against "feeble" — the call read this creature as mindless, and the card's 4 is already that dim
[reskin] mind tier: WIS 10 -> 15 — the call read this creature as capable at CR 4
[reskin] mind tier: CHA 4 -> 10 — the call read this creature as ordinary at CR 4
[reskin] donor: brute-5-grappler -> CR 4
[reskin] seats: action <- "pinning prey with its pitchfork" | trait <- "stuffed hide and straw over a timber frame"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] engulf engine: Cage — the body's own verb
[reskin] engine interior scaled — CR 4 sits below the brute-5-grappler seat
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the warden" — the call's own answer (kind), built from the name
[reskin] inline form: "the warden" — the model's own reading of the name
[reskin] the sheet's declared ask: snare — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] the clause is its own quote: trigger "on_hit" stands on "pins its victims" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "a scarecrow with a pitchfork" -> has (descriptive), head | "pins its victims" -> has (mechanical) [asked: on_hit/condition] [askMechanic: grapple]
[reskin] answered by the chassis: "pins its victims" asks grapple and "Pitchfork" already carries it (declared imposes) — no row is requested for it, and the row now carries the GM's words
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (1 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "The warden drives its pitchfork through a foe's clothes or shield-arm " names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "Stuffed hide and straw over a warped timber frame give the warden no b" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 32 of 32 answered; not true of this body: shield-bash, active-toll, random-ray, spew, herd, drain, shell-withdraw, rally, coating, heated-body, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, aberrant-ground, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, sealed-body, warded-mending, mimicry, gaze-aura, death-burst, kill-denial, life-drain
[reskin] engulf engine withheld: Bonus Actions/"Cage" leaves — the route call read this creature's hold as reach, not contain; the grapple stands and citations of the row are swept
[reskin] menu pruned: action — push-prone, exploiter (the sheet cannot render them)
[reskin] signature idea (action): "The warden drives its pitchfork through a foe's clothes or shield-arm and twists, planting the tines in the ground and leaving the creature spitted in place. The target has the Restrained condition until it or an ally uses an action to wrench free (Strength check against the warden's save DC), ending the condition early; the warden can maintain this on only one creature at a time and the fork is n" [rider/on_hit/condition] [family: sentinel] — menu: affliction, contagion, charge-push, pounce (+ shelf: condition-payoff, hook-drag, ground-burst, escalating-dread, terror-pulse, thrown-burst-seed, wind-up, lure, pacify, sensory-strike, reveal, second-wind, aggro-curse, self-invisibility, focus, answering-strike)
[reskin] composed candidates: none action — the sentinel family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does condition; leading: affliction (on_hit/condition), contagion (on_hit/condition), pounce (on_hit/condition)
[reskin] keys would have bound: action — pounce (pin, pins)
[reskin] classification handed to the fit call: mechanic=grapple, engulf, snare shape=condition when=on_hit
[reskin] word match declined by the call: affliction, contagion, pounce, charge-push, sensory-strike — the key word does not mean the mechanic here
[reskin] closest refused: action — "affliction" was named nearest, but the call declined it for already_answered ("already_answered") — the sheet already answers this; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: pins the target in place with an escape check that only an action can )
[reskin] decline reason: action — the call answered none and names it "already_answered" — the GM's words key pounce, which the pool did not offer for this idea's declared trigger (since 2026-10-27 the keys rank and gate but no longer inject)
[reskin] key match declined: action — "pounce" is keyed by the GM's pin+pins and was on the call's menu, which the call read as a collision, not the mechanic; since 2026-10-26 the words no longer seat it first — the idea's stamps order the menu — so this records a decline, not an overruled nomination
[reskin] signature miss: action — "The warden drives its pitchfork through a foe's clothes or shield-arm and twists, planting the tines in the ground and leaving the creature spitted in place. The target has the Restrained condition until it or an ally uses an action to wrench free (Strength check against the warden's save DC), ending the condition early; the warden can maintain this on only one creature at a time and the fork is n" [rider/on_hit/condition] — the model found no template that holds it (offered: affliction, contagion, pounce, charge-push, sensory-strike)
[reskin] signature seat empty — no template held the idea and the seat wrote no row; nothing stands in (owner, 2026-11-23)
[reskin] signature idea (trait): "Stuffed hide and straw over a warped timber frame give the warden no blood to spill and no vitals to find; while it has not taken Fire damage since the end of its last turn, piercing and slashing wounds knit as straw settles back into place, and it regains hit points at the start of each of its turns. Fire scorches the stuffing and halts this mending until the warden's next turn." [trait/start_of_turn/resource] [family: heal] — menu: false-appearance, phobia, terrain-walk, faultless-tracker, bloodied-fury, blood-frenzy, pack-tactics, berserk, shielded-mind, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura (+ shelf: weapon-lodge)
[reskin] composed candidates: none trait — the heal family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires start_of_turn/does resource; leading: truth-aura (start_of_turn/condition), fear-aura (start_of_turn/condition), false-appearance (always/defense)
[reskin] keys would have bound: trait — false-appearance (scarecrow)
[reskin] classification handed to the fit call: mechanic=grapple, engulf, snare shape=condition when=on_hit
[reskin] word match declined by the call: relentless-pursuit, berserk, blood-frenzy, pack-tactics, faultless-tracker — the key word does not mean the mechanic here
[reskin] closest refused: trait — "undead-fortitude" was named nearest, but the call declined it for already_answered ("already_answered") — the sheet already answers this; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: regains hit points each turn unless it took Fire damage since the end )
[reskin] decline reason: trait — the call answered none and names it "already_answered" — the GM's words key false-appearance, which the pool did not offer for this idea's declared trigger (since 2026-10-27 the keys rank and gate but no longer inject)
[reskin] key match declined: trait — "false-appearance" is keyed by the GM's scarecrow and was on the call's menu, which the call read as no fit; since 2026-10-26 the words no longer seat it first — the idea's stamps order the menu — so this records a decline, not an overruled nomination
[reskin] signature miss: trait — "Stuffed hide and straw over a warped timber frame give the warden no blood to spill and no vitals to find; while it has not taken Fire damage since the end of its last turn, piercing and slashing wounds knit as straw settles back into place, and it regains hit points at the start of each of its turns. Fire scorches the stuffing and halts this mending until the warden's next turn." [trait/start_of_turn/resource] — the model found no template that holds it (offered: truth-aura, fear-aura, false-appearance, phobia, terrain-walk, faultless-tracker, bloodied-fury, blood-frenzy, pack-tactics, berserk, shielded-mind, relentless-pursuit, bound, relic-object, undead-fortitude)
[reskin] concept-first trait skipped: false-appearance — the GM's words key it, but the call was offered it on this seat's menu and declined
[reskin] credit check: 1 request(s) — 1 yes, 0 part, 0 no
[reskin] weapons answered: Pitchfork = pitchfork; Fist = none
[reskin] languages by body: a trap-line Construct with no voice in the concept
[reskin] immunities stamped for type: Construct -> Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned
[reskin] name-canon stands down: the path answered homebrew on "a scarecrow with a pitchfork that pins i" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] ask vs row MISMATCH: "pins its victims" -> "Pitchfork" — trigger: asked on_hit, row reads at_will
[reskin] lint: 0 findings
[reskin] audit: [Pitchfork: The Grappled/Restrained pairing keys to…ppled, the target has the Restrained condition.")]
[reskin] audit defect: Actions/"Pitchfork" [catalog] medium open_ended — The Grappled/Restrained pairing keys to escape DC 14, but nothing pins the target in place while the warden walks away or drops the pitchfork, leaving a Restrained target with no stated release trigger; the pinned-victim ask also lacks any positional clause showing the weapon is anchored. — State that the Restrained condition ends when the grapple ends or when the warden releases the pitchfork, and clarify the warden can end the grapple at will. (about: "While Grappled, the target has the Restrained condition.")
[reskin] [gap] pins the target in place with an escape check that only an action can end — "The warden drives its pitchfork through a foe's clothes or shield-arm and twists, planting the tines in the ground and leaving the creature spitted in place. The target has the Restrained condition until it or an ally uses an action to wrench free (Strength check against the warden's save DC), ending the condition early; the warden can maintain this on only one creature at a time and the fork is n" — Rusted Fence Warden [seat: action [rider/on_hit/condition]] (closest offered: affliction) [effect: condition] [menu: affliction contagion pounce charge-push sensory-strike] [same-cell unoffered: stunning-strike life-drain snatch bolt-restrain bolt-mark] [same-seat rejected: stunning-strike:cr-range hook-rider:body-verdict isolation:role life-drain:body-verdict snatch:movement bolt-restrain:role bolt-drag:role bolt-mark:role charge:style] [row dropped]
[reskin] [gap] regains hit points each turn unless it took Fire damage since the end of its last turn — "Stuffed hide and straw over a warped timber frame give the warden no blood to spill and no vitals to find; while it has not taken Fire damage since the end of its last turn, piercing and slashing wounds knit as straw settles back into place, and it regains hit points at the start of each of its turns. Fire scorches the stuffing and halts this mending until the warden's next turn." — Rusted Fence Warden [seat: trait [trait/start_of_turn/resource]] (closest offered: undead-fortitude) [effect: resource] [menu: truth-aura fear-aura false-appearance phobia terrain-walk faultless-tracker bloodied-fury blood-frenzy pack-tactics berserk shielded-mind relentless-pursuit bound relic-object undead-fortitude] [same-cell unoffered: warded-mending] [same-seat rejected: energy-aura:body-verdict noxious-aura:body-verdict warded-mending:body-verdict gaze-aura:body-verdict] [row dropped]
[reskin] signature outcome: 2 of 2 accepted signature pick(s) never reached the sheet — 2x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 2 of 2 (2x the call named no template for the pick) · path homebrew
[reskin] weapon keeps its hold: "Pitchfork" is a weapon (the call's answer) and grapples, but the GM asked for the hold ("pins its victims")
[reskin] done: "Rusted Fence Warden" — donor brute-5-grappler, CR 4
[reskin] ledger: 1 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 1 mismatch, 0 open
[judge] 1 request(s): 1 yes, 0 part, 0 no
[judge] "pins its victims" — yes (Pitchfork) [engine: mismatch (Pitchfork)]
```

---

# Roll 2 (`smoke-out/weapon-grab-2026-12-01T05-43-24`)

---

## r2-01-pumpkin-king

## 01. Pumpkin King — CR 8

**Input:** `pumpkin king`
**Donor:** skirmisher-8-hurler -> CR 8 (invented — no printed peer)
**Signature:** library

### Block
```
Pumpkin King

Large Plant, Neutral Evil

AC 17
Initiative +5 (15)

HP 136 (16d10 + 48)

Speed 50 ft.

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
20
+5
+8
WIS
18
+4
+7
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

Skills Perception +7, Stealth +8

Immunities Fire

Senses Passive Perception 17

Languages Common

CR 8 (XP 3,900; PB +3)

Traits

Fear Aura. The pumpkin king emanates an aura in a 20-foot Emanation while it doesn't have the Incapacitated condition. Wisdom Saving Throw: DC 15, any enemy that starts its turn in the aura. Failure: The target has the Frightened condition until the end of its next turn. Success: The target is immune to this creature's aura for 24 hours.

Root-Sway. The pumpkin king ignores Difficult Terrain, and Opportunity Attacks against it are made with Disadvantage.

Actions

Multiattack. The pumpkin king makes three attacks, using Scythe-Vine or Gourd-Cask in any combination. It can replace one attack with a use of Binding Snare.

Scythe-Vine. Melee Attack Roll: +8, reach 5 ft. 9 (1d8 + 5) Slashing damage plus 6 (1d12) Fire damage.

Gourd-Cask. Ranged Attack Roll: +8, range 20/60 ft. 14 (2d8 + 5) Bludgeoning damage.

Seed-Fire Cask (Recharge 5-6). The pumpkin king hurls a gourd-cask at a point it can see within 90 feet. Dexterity Saving Throw: DC 15, each creature in a 5-foot-radius Sphere centered on that point. Failure: 49 (14d6) Fire damage. If the target is Large or smaller, it has the Prone condition. Success: Half damage.

Binding Snare. Dexterity Saving Throw: DC 15, one Huge or smaller creature the pumpkin king can see within 60 feet. Failure: The target is caught in shoots and has the Restrained condition until the shoots is destroyed (AC 12; HP 15; Vulnerability to Slashing damage; Immunity to Poison and Psychic damage).

Bonus Actions

Fleet Agility. The pumpkin king takes the Dash or Disengage action.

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
[concept] thin concept expanded before routing: pumpkin king — The Pumpkin King opens with a crown-lantern glare that freezes lesser hearts, then wades in swinging a scythe-vine of hardened rind while rooting the ground around its foes in grasping pumpkin-shoots. Every round it flings a gourd-cask of burning seed-flesh that bursts into fire, and 
[concept] expansion answered: type=Plant (type_source=inferred) material=thorn size=Large mind=sapient
[concept] expansion attack mode: mixed
[concept] expansion signature: snare
[path] homebrew — title king — "pumpkin king" (call)
[route] skirmisher-hurler type=Plant mechanics=thrown-weapon, gaze, snare — casts: the call reads no worked magic here | hold_shape refused: the call answered medium but quoted "rooting the ground around its ", which is not in the GM's words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | skirmisher-hurler: ✓ ("Every round it flings a gourd-cask of bu") | skirmisher-hurler: key "flings" (class verb)
[concept] resolve: archetype=skirmisher type=Plant typeFrom=the route call themes=verdant/terror mind=sapient style=hurler energy=Fire mix=both identity=✓ lore=✓
[concept] name: provided "pumpkin king"
[concept] mechanics: thrown-weapon, gaze, snare
[concept] signature elements: crown of lantern-glare [aura] | burning seed-cask thrown at foes [object] | rooting pumpkin-vine snare [behavior]
[concept] identity: The Pumpkin King opens with a crown-lantern glare that freezes lesser hearts, then wades in swinging a scythe-vine of hardened rind while rooting the ground around its foes in grasping pumpkin-shoots. Every round it flings a gourd-cask of burning seed-flesh that bursts into fire, and it never leaves its patch willingly — when bloodied it drags itself back into the soil, birthing shriveled pumpkin-kin to cover its retreat.
[concept] lore: A hollowed sovereign grown fat on the buried harvests of a forgotten autumn kingdom, it rules the overripe fields it was made to guard and demands the living be planted as tribute.
[reskin] mind tier: INT 10 -> 15 — the call read this creature as capable at CR 8
[reskin] mind tier: WIS 14 -> 18 — the call read this creature as formidable at CR 8
[reskin] mind tier: CHA 10 -> 18 — the call read this creature as formidable at CR 8
[reskin] donor: skirmisher-8-hurler -> CR 8 (invented — no printed peer)
[reskin] seats: action <- "rooting pumpkin-vine snare" | trait <- "crown of lantern-glare"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] proper noun: "pumpkin king" — the Name field is a person, not a kind (no print match, no article in the words)
[reskin] inline declared: "the pumpkin king" — the call's own answer (kind), built from the name
[reskin] inline form: "the pumpkin king" — the model's own reading of the name
[reskin] returning clause dropped: "Gourd-Cask" throws a gourd-cask — the call did not say this projectile is a single object the creature must recover (projectile_supply: ambient), so it stays where it lands; print writes a returning weapon 4 times in 1291 rows
[reskin] the sheet's declared ask: snare — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "pumpkin king" -> has (descriptive), head
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause; the call rolls unanchored as before
[reskin] idea unanchored: action — "The pumpkin king drives a hardened scythe-vine into the earth beneath " names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The crown-lantern atop the king's hollow head burns with the glare of " names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 29 of 29 answered; not true of this body: shield-bash, coating, phase-slip, heated-body, false-appearance, absorption, bloodied-burst, adhesive, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, relic-object, warded-mending, mimicry, blurred-form, death-burst, life-drain
[reskin] menu pruned: action — thrown-burst-seed, push-prone (the sheet cannot render them)
[reskin] signature idea (action): "The pumpkin king drives a hardened scythe-vine into the earth beneath a foe, and the soil erupts with a ring of grasping pumpkin-shoots. The target must succeed on a Strength saving throw or have the Restrained condition as the shoots coil its ankles and drag it partway into the patch; it can use its action to make a Strength check to tear free." [action/save/condition] [family: zone] — menu: snare, condition-payoff, throw-retrieve, lure, snare-bolt, sensory-strike, disarm, exploiter, gaze-single, seal, pacify, escalating-dread, terror-pulse (+ shelf: delayed-brand, patient-defense, second-wind, aggro-curse, self-invisibility, focus, feint-slip, snap-shot, riposte, answering-strike, affliction, contagion, stunning-strike, charge-push, hook-rider, pounce, isolation, bolt-mark)
[reskin] composed candidates: none action — the zone family composes a trait and this is the action seat
[reskin] declared mechanic leads the menu: action — snare: snare, snare-bolt
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: snare (save/condition), snare-bolt (save/condition), lure (save/condition)
[reskin] classification handed to the fit call: mechanic=thrown-weapon, gaze, snare
[reskin] word match declined by the call: snare-bolt, lure, gaze-single, exploiter, condition-payoff — the key word does not mean the mechanic here
[reskin] pick kept on the GM's own words: action — "snare" has no key-table verb, but the call quotes "pumpkin king" from the description
[reskin] one nova: "Grasping Pumpkin Shoots" arrived gated on a sheet whose chassis already carries a Recharge nova — the gate leaves and the row prices at the ceiling (the wyrm's Shattering Ice Snare, step 7)
[reskin] value check: "Grasping Pumpkin Shoots" EV 8.3 vs floor 7.8 (one attack of 3) — worth the trade
[reskin] signature template: snare -> Actions/"Grasping Pumpkin Shoots" ("the shoots coil its ankles and drag it partway into the patch, holding it until  [shape fit, no verb match]")
[reskin] trait gated by AC: "guarded-stance" is off the menu — AC 17 already beats print's 16 at CR 8, and print ships no persistent Disadvantage-to-be-hit trait (0 of 329)
[reskin] menu pruned: trait — guarded-stance (the sheet cannot render them)
[reskin] signature idea (trait): "The crown-lantern atop the king's hollow head burns with the glare of a harvest moon, shedding dim light and forcing any creature that starts its turn within the light to make a Wisdom saving throw or have the Frightened condition until the end of its next turn — the dread of the overripe field, seen too plainly." [trait/start_of_turn/condition] [family: zone] — menu: spider-climb, phobia, terrain-walk, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, evasion, relentless-pursuit, bound, marking-light, guarded-stance, undead-fortitude, truth-aura, fear-aura, gaze-aura, assassinate, kill-denial
[reskin] composed candidates on the menu: trait — composed:zone:condition:frightened (the zone family's options, built before the call looks)
[reskin] menu ordered by the idea's stamps: trait — idea fires start_of_turn/does condition; leading: truth-aura (start_of_turn/condition), fear-aura (start_of_turn/condition), gaze-aura (start_of_turn/condition)
[reskin] classification handed to the fit call: mechanic=thrown-weapon, gaze, snare
[reskin] word match declined by the call: truth-aura, gaze-aura, composed:zone:condition:frightened, marking-light — the key word does not mean the mechanic here
[reskin] seat owes nothing: the hurler line was the model's read of its quote, not a key in the words (a hermit was handed Assassinate, day-one 2026-09-30)
[reskin] free signature row: "Harvest Moon Glare" — the trait seat cannot quote the GM, but the call names the element it expresses: "crown of lantern-glare". Earns no clause credit; the homebrew path allows 1 and this is number 1
[reskin] signature template (trait): fear-aura -> Traits/"Harvest Moon Glare" ("forcing any creature that starts its turn within the light to make a Wisdom savi [verb: dread:idea, frightens:idea, frightening:idea]")
[reskin] one mechanic, one name: Traits/"Harvest Moon Glare" -> "Fear Aura" — this row is fear-aura and does what every fear-aura row does; a bespoke name would promise more than the text delivers
[reskin] one mechanic, one name: Actions/"Grasping Pumpkin Shoots" -> "Binding Snare" — this row is snare and does what every snare row does; a bespoke name would promise more than the text delivers
[reskin] weapons answered: Scythe-Vine = none; Gourd-Cask = none
[reskin] weapon table: "Gourd-Cask" — range 30/90 ft. is not a print range; an unlisted thrown thing is 20/60, a hurled mass 60/240 (the critic's third species read)
[reskin] chassis nova: "Seed-Fire Cask (Recharge 5-6)" — the skirmisher-8-hurler's own nova row (its "Hurled Burst", renamed by the model); geometry, cap and rider lines below are its edits
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] element immunity: Fire — the call read this creature's energy as Fire and print gives a body of its element immunity to it (Winter Wolf, Hell Hound, Remorhaz: 8 of 8 immune, 0 resistant); its melee rows stay physical
[reskin] element immunity: Fire (merged into the header write)
[reskin] immunities stamped for type: Plant -> Fire
[reskin] name-canon stands down: the path answered homebrew on "pumpkin king" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] vulnerability rejected — "Cold" has no warrant in the concept's own text (print's default is none)
[reskin] multiattack replacement clause: It can replace one attack with a use of Binding Snare.
[reskin] free-row budget by card size: CR 8 sits in band 6-9, where print runs 3-5 rows (p20-p90, Multiattack excluded); this card already carries 6 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 0) — "Fear Aura" [trait/start_of_turn/condition]
[reskin] darkvision withheld: a Plant with no species kit granting it, no word for it in the GM's own text, and no print body that has it — print gives darkvision to 1 of 26 Humanoids ("darkvision 60 ft.; Passive Perception 17" -> "Passive Perception 17")
[reskin] lint: 0 findings
[reskin] element claim revoked: "Fear Aura" claims "crown of lantern-glare" but the audit judged that nothing in the row carries it; the name advertises nothing, so the row stands as decoration
[reskin] sameness: 1 of 1 free row(s) express nothing their rules carry — counted as decoration ("Fear Aura")
[reskin] audit: [Fear Aura: A named aura with no creation rules; th…in king emanates an aura in a 20-foot Emanation"), Fear Aura: Frightened for a single turn with no la…int at. (about: "until the end of its next turn")]
[reskin] audit defect: Traits/"Fear Aura" [model-written] high untrackable — A named aura with no creation rules; the text describes a fixed 20-foot emanation that nothing on the sheet turns on or sets a source for, so 'while it doesn't have the Incapacitated condition' is the only end condition and the GM has no defined trigger for when the aura begins. — State the aura as an always-on emanation from the pumpkin king with its area unchanged, or tie it to an action/trigger that creates it. (about: "The pumpkin king emanates an aura in a 20-foot Emanation")
[reskin] audit defect: Traits/"Fear Aura" [model-written] medium weak — Frightened for a single turn with no lasting payload: the condition fades before the target's own turn ends, so on a failed save the target suffers only speed 0 and disadvantage on its immediately-following attack or check, making the aura a nuisance rather than the 'king of terror' threat the fiction promises. — Give the failure a concrete consequence while Frightened (or extend the duration) so the state is worth the save and the GM has teeth to point at. (about: "until the end of its next turn")
[reskin] seed share: 0 of 2 signature row(s) came from a seed — the sameness metric
[reskin] signature tally: 2 seat(s) -> 2 shape(s) on the sheet · 0 expressed, 1 decoration, 1 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] done: "Pumpkin King" — donor skirmisher-8-hurler, CR 8
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
```

---

## r2-02-pumpkin-king

## 02. Pumpkin King — CR 8

**Input:** `name: The Pumpkin King | lord of the harvest fields, a pumpkin-headed scarecrow with a great scythe and creeping vines`
**Donor:** brute-5 -> CR 8
**Signature:** library

### Block
```
Pumpkin King

Medium Plant, Neutral Evil

AC 15
Initiative -1 (9)

HP 150 (20d8 + 60)

Speed 40 ft., Climb 40 ft.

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

Skills Athletics +8, Perception +7

Senses Passive Perception 17

Languages Common

CR 8 (XP 3,900; PB +3)

Traits

Harvest Stride. Difficult Terrain composed of the harvest fields it claims doesn't cost the pumpkin king extra movement, and the pumpkin king can move across the harvest fields it claims without needing to make an ability check.

Actions

Multiattack. The pumpkin king makes two Scythe attacks.

Scythe. Melee Attack Roll: +8, reach 10 ft. 16 (2d10 + 5) Slashing damage plus 11 (2d10) Necrotic damage.

Snaring Vines (Recharge 5-6). Strength Saving Throw: DC 15, one creature within 20 feet. Failure: The target is pulled up to 20 feet straight toward the pumpkin king, and the target has the Restrained condition until the end of its next turn.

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
[path] homebrew — title King — "lord of the harvest fields, a pumpkin-headed scarecrow with a great scythe and c" (call)
[route] brute type=Plant mechanics=snare — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute: ✓ ("a great scythe") | brute: no line key in the words — the model's read of its quote
[concept] name: "Pumpkin King" — the Name field, beside a description; the field is the fact, the call is not asked
[concept] resolve: archetype=brute type=Plant typeFrom=the route call themes=verdant/terror mind=sapient style=— energy=Necrotic mix=both identity=✓ lore=✓
[concept] name: provided "Pumpkin King"
[concept] mechanics: snare
[concept] signature elements: creeping vines that snare and drag prey [behavior] | pumpkin head atop a scarecrow frame [body] | a great harvest scythe [object]
[concept] identity: The Pumpkin King opens by seeding the field — creeping vines lash out from the soil to snare and drag its prey toward its waiting scythe, then closes to full reach and carves in wide, patient arcs while the vines hold the wounded in place. It fights to the death with a harvest-lord's cold certainty, never hurrying and never letting a fleeing creature leave the field it has claimed. Under bloodied pressure it only grows more deliberate, tightening its grasp until nothing in reach can slip free.
[concept] lore: Within the last field cut before winter, a scarecrow endured centuries of offerings and oaths until the dead stalks rooted into it and crowned it king — it wants every living thing in its fields gathered in, one harvest at a time.
[reskin] mind tier: INT 6 -> 15 — the call read this creature as capable at CR 8
[reskin] mind tier: WIS 10 -> 18 — the call read this creature as formidable at CR 8
[reskin] mind tier: CHA 6 -> 18 — the call read this creature as formidable at CR 8
[reskin] donor: brute-5 -> CR 8
[reskin] seats: action <- "creeping vines that snare and drag prey" | trait <- "pumpkin head atop a scarecrow frame"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] ranged row off: Ranged Attack — this body is not a thrower, a caster, artillery, or a giant, and the concept claims no ranged mode (print: a claw-and-bite body has no ranged row)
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
[reskin] idea unanchored: action — "The pumpkin king rakes its scythe low and the soil answers — a creep o" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The king's roots run through the field it has claimed: earth and under" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 35 of 35 answered; not true of this body: shield-bash, active-toll, random-ray, spew, herd, zone, zone-seed, shell-withdraw, rally, coating, heated-body, absorption, bloodied-burst, resonant-body, adhesive, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, sealed-body, warded-mending, mimicry, gaze-aura, death-burst, kill-denial
[reskin] signature idea (action): "The pumpkin king rakes its scythe low and the soil answers — a creep of vines lashes up from the ground beneath a creature it can see, seizing it and hauling it along the ground toward the king's waiting reach. A creature snared this way is dragged to a space of the king's choosing within its reach and held there, Restrained until it tears free." [action/save/condition] [family: drag] — menu: thrown-burst, ground-burst, escalating-dread, terror-pulse, push-prone, thrown-burst-seed, drain, wind-up, execute, lure, pacify, sensory-strike, reveal (+ shelf: rampage, second-wind, aggro-curse, self-invisibility, focus, answering-strike, affliction, contagion, stunning-strike, charge-push, hook-rider, pounce, life-drain, charge)
[reskin] composed candidates: none action — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: escalating-dread (save/condition), terror-pulse (save/condition), push-prone (save/condition)
[reskin] keys would have bound: action — execute (harvest)
[reskin] classification handed to the fit call: mechanic=snare
[reskin] word match declined by the call: escalating-dread, terror-pulse, lure, pacify, sensory-strike, reveal — the key word does not mean the mechanic here
[reskin] closest refused: action — "push-prone" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: grabs the target, drags it to the king's reach and holds it Restrained)
[reskin] clause already answered: "The Pumpkin King — lord of the harvest fields" is carried by "Snaring Vines" — the seat read the sheet and declined to write a second row for it
[reskin] seat authored the row: action — the call refused every template for no_fit ("grabs the target, drags it to the king's reach and holds it Restrained") and wrote an action instead: "Snaring Vines (Recharge 5-6)" -> Actions. *Strength Saving Throw*: DC 15, one creature within 20 feet. *Failure:* The target is pulled up to 20 feet straight towa
[reskin] authored row numbers: "Snaring Vines (Recharge 5-6)" — the call declared (unanswered) number(s) promised
[reskin] value check: "Snaring Vines (Recharge 5-6)" EV 14.9 vs floor 14 (the whole Multiattack (2 attacks)) — worth the trade
[reskin] signature authored: no template — the seat wrote it -> Actions/"Snaring Vines (Recharge 5-6)" ("The pumpkin king rakes its scythe low and the soil answers — a creep of vines lashes up from the ground beneath a creature it can see, seizing it and hauling it [authored: the catalog held no shape for it]")
[reskin] signature idea (trait): "The king's roots run through the field it has claimed: earth and undergrowth within its domain do not slow it, and it leaves no trail as it strides, the vines closing over its path behind it — a creature tracking the king through its own harvest must do so by other senses than sight of its footprints." [trait/always/movement] [family: breach] — menu: spider-climb, phobia, terrain-walk, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura (+ shelf: false-appearance, weapon-lodge)
[reskin] composed candidates: none trait — the breach family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does movement; leading: spider-climb (always/movement), terrain-walk (always/movement), relentless-pursuit (always/movement)
[reskin] keys would have bound: trait — false-appearance (scarecrow)
[reskin] classification handed to the fit call: mechanic=snare
[reskin] signature template (trait): terrain-walk -> Traits/"Harvest Stride" ("earth and undergrowth within its domain do not slow it, and it leaves no trail a [verb: undergrowth:idea]")
[reskin] weapons answered: Scythe = glaive
[reskin] weapon declared: "Scythe" is a glaive — the call's own answer
[reskin] weapon dice follow the weapon: the GM's "Scythe" is a glaive (d10) — "14 (2d8 + 5)" becomes "16 (2d10 + 5)"
[reskin] chassis nova: "Snaring Vines (Recharge 5-6)" — the brute-5's own nova row (its "Signature Slot", renamed by the model); geometry, cap and rider lines below are its edits
[reskin] speed by concept: added Climb 40 ft. — the concept's movement set decides
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] name-canon stands down: the path answered homebrew on "lord of the harvest fields, a pumpkin-he" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Snaring Vines" [no template]
[reskin] lint: 0 findings
[reskin] element expressed: Snaring Vines carries "creeping vines that snare and drag prey" — "The target is pulled up to 20 feet straight toward the pumpkin king, and the tar"
[reskin] audit: [Snaring Vines (Recharge 5-6): The Restrained condi… up to 20 feet straight toward the pumpkin king")]
[reskin] audit defect: Actions/"Snaring Vines" [model-written] high open_ended — The Restrained condition imposed by the vines is lifted automatically at the end of the target's next turn, so a creature entangled by creeping vines has no escape action, repeat save, or means to break free — it simply sheds the vines. — Give the Restrained state an escape route (a Strength (Athletics) check against the save DC, an escape DC, or a repeat save at the start of each turn) so the snare is something a creature must actively get out of. (about: "The target is pulled up to 20 feet straight toward the pumpkin king")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] clause unresolved: "Snaring Vines (Recharge 5-6)" carries "The pumpkin king rakes its scythe low and the soil answe", which matches no clause on the sheet — no coverage credit by id
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] done: "Pumpkin King" — donor brute-5, CR 8
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
```

---

## r2-03-pier-boss

## 03. Pier Boss — CR 5

**Input:** `a dock enforcer with a lead pipe`
**Donor:** brute-5 -> CR 5
**Signature:** library

### Block
```
Pier Boss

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

Traits

Measured Stance. At the start of the boss's turn, if he did not move on his previous turn, the boss gains a read on the nearest creature; until the end of the turn, the next Lead Pipe attack he makes against that creature that hits also forces it to drop whatever it is holding.

Actions

Multiattack. The boss makes three Lead Pipe attacks. It can replace one attack with a use of Shield Bash.

Lead Pipe. Melee Attack Roll: +7, reach 5 ft. 13 (2d8 + 4) Bludgeoning damage.

Shoulder Pin. The boss makes one Lead Pipe attack. If it hits a creature, that creature is subjected to the following effect. Strength Saving Throw: DC 15. Failure: The target has the Prone condition, and the target is pushed up to 10 feet straight away from the creature.

Shield Bash. Strength Saving Throw: DC 15, one creature within 5 feet that the boss can see. Failure: 9 (2d4 + 4) Bludgeoning damage. If the target is a Medium or smaller creature, it has the Prone condition.

Reactions

Parry. Trigger: The boss is hit by a melee attack roll while holding a weapon. Response: The boss adds 3 to its AC against that attack, possibly causing it to miss.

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
    at saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796102592001:1762:30)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796102592001:1587:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796102592001:664:5)
!! [ENRICHMENT] Failed to enrich Pumpkin King: TypeError: Failed to fetch
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs:246:26)
    at enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs:303:26)
    at saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796102592001:1762:30)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796102592001:1587:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796102592001:664:5)
[path] class_npc — class fighter — "dock enforcer" (call)
[route] brute type=Humanoid mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute: ✓ ("dock enforcer with a lead pipe") | brute: no line key in the words — the model's read of its quote
[concept] name: provided_name rejected — "dock enforcer with a lead pipe" is written in lowercase inside a description; the generator names it
[concept] resolve: archetype=brute type=Humanoid typeFrom=the route call themes=armed/forged mind=sapient style=— energy=— mix=— identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] identity: He opens by stepping into reach with the pipe already cocked, not swinging wild but measuring, then stands in the doorway of the fight and trades — head, knee, and that flat lead bar in a rhythm like drumming nails. Every round he works the same brutal cadence: a short jab to break the guard, a two-handed swing for the ribs, and a shoulder to press the enemy back toward the wall he picked before the first blow. Under pressure he doesn't rage outward, he tightens — the pipe comes up close and short and he refuses to give ground, taking a hit to land two, and he only breaks and runs when his own frame is about to fail him.
[concept] lore: A dockhand who traded a black eye for a lead bar and then the bar for a small empire of wharfside debts, he now rents his fists to the people who own the cranes, collecting from anyone who forgot which pier they owe.
[reskin] [path] class body: the fighter stands on the Gladiator — the class's own print block, nearest CR 5
[reskin] print canon defenses: HP 99 -> 112, AC 14 -> 16 — the Gladiator's at its own CR (a kobold sat at 21 HP where print is 7, critic form-ten 2026-10-01)
[reskin] print canon armor: 16 (studded leather, shield) — print's Gear line; the 2014 sheet prints it (the Goblin Boss wore "splint", canaries 2026-10-12)
[reskin] print canon array: STR 18, DEX 15, CON 16, INT 10, WIS 12, CHA 15 — the Gladiator's at its own CR; attack +6 -> +7, DC 15 (print's)
[reskin] donor: brute-5 -> CR 5
[reskin] [path] decides: class_npc on the Gladiator · class fighter (the matcher would have said homebrew)
[reskin] print canon: "a dock enforcer with a lead pipe" heads on the Gladiator — print's rows ride along; the seat stays
[reskin] class kit: riposte — the sheet cannot carry it here (role, CR band, movement or a denial)
[reskin] class kit: fighter — "dock enforcer": nothing to add — the sheet already answers it
[reskin] inline declared: "the boss" — the call's own answer (kind), built from the name
[reskin] inline form: "the boss" — the model's own reading of the name
[reskin] the sheet's declared ask: none — the route call named no mechanic
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a dock enforcer with a lead pipe" -> has (descriptive), head
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (1 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "The boss's Lead Pipe cracks against a creature and, instead of followi" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The boss measures before he commits: at the start of his turn, if he d" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 30 of 30 answered; not true of this body: shield-bash, active-toll, random-ray, spew, herd, drain, shell-withdraw, rally, coating, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, aberrant-ground, faultless-tracker, web-walker, uncanny-sense, marking-light, sealed-body, warded-mending, mimicry, gaze-aura, death-burst, kill-denial, hook-rider, life-drain
[reskin] signature idea (action): "The boss's Lead Pipe cracks against a creature and, instead of following through, he rolls his shoulder into it and drives it toward the wall he chose before the first blow — the target must succeed on a Strength saving throw or be shoved back and knocked Prone; on a success it is pushed half as far and stays standing." [rider/on_hit/condition] [family: drag] — menu: affliction, contagion, stunning-strike, charge-push, pounce, charge, bolt-restrain, bolt-mark (+ shelf: throw-retrieve, ground-burst, escalating-dread, terror-pulse, push-prone, thrown-burst-seed, wind-up, rampage, second-wind, aggro-curse, self-invisibility, focus, answering-strike)
[reskin] composed candidates: none action — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does condition; leading: affliction (on_hit/condition), contagion (on_hit/condition), stunning-strike (on_hit/condition)
[reskin] word match declined by the call: charge-push, charge, pounce, affliction, contagion, stunning-strike, bolt-restrain, thrown-burst-seed — the key word does not mean the mechanic here
[reskin] closest refused: action — "push-prone" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: moves the target away from the creature and knocks it Prone on a faile)
[reskin] seat answered, but: the call said "The boss's Lead Pipe cracks against a creature and, instead of following through, he rolls his shoulder into it and driv" is carried by "Shoulder Pin", and no such row is on this sheet — the clause stays open
[reskin] strike points at its attack: "Shoulder Pin" makes one Lead Pipe attack and adds a Strength save — Multiattack offers it in place of one attack, which is the exchange and the whole limit (owner's ruling, 21 November)
[reskin] seat takes its clause: "Shoulder Pin" is HANDED "a dock enforcer with a lead pipe" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature authored: no template — the seat wrote it -> Actions/"Shoulder Pin" ("null")
[reskin] condition rider rides the attack: trait — the payoff family composes a rider, so the idea is re-seated trait/start_of_turn -> rider/on_hit; a condition imposed on a hit belongs on the attack row, with print's escape DC
[reskin] signature idea (trait): "The boss measures before he commits: at the start of his turn, if he did not move, he gains a read on the nearest foe, and the next Lead Pipe swing that turn adds his full sweep to break the guard — a hit that lands while he stands his ground also leaves the target's weapon arm numb, and it drops what it holds. He does not give up the doorway; he drums nails into it." [rider/on_hit/condition] [family: payoff] — menu: affliction, contagion, stunning-strike, charge-push, pounce, charge, bolt-restrain, bolt-mark (+ shelf: phobia, terrain-walk, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura, weapon-lodge)
[reskin] verb gate stands down: trait — no template shares a verb, but 6 template(s) whose declared stamps match the idea (on_hit/condition): affliction, contagion, stunning-strike, pounce, bolt-restrain, bolt-mark; the declared data is the warrant and the call is worth making
[reskin] composed candidates on the menu: trait — composed:payoff:condition (the payoff family's options, built before the call looks)
[reskin] menu ordered by the idea's stamps: trait — idea fires on_hit/does condition; leading: affliction (on_hit/condition), contagion (on_hit/condition), stunning-strike (on_hit/condition)
[reskin] word match declined by the call: charge, charge-push, pounce, bolt-restrain, bolt-mark, contagion, affliction, composed:payoff:condition — the key word does not mean the mechanic here
[reskin] closest refused: trait — "stunning-strike" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: on a hit, forces the target to drop what it is holding)
[reskin] seat answered, but: the call said "The boss measures before he commits: at the start of his turn, if he did not move, he gains a read on the nearest foe .." is carried by "Measured Stance", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("on a hit, forces the target to drop what it is holding") and wrote a trait instead: "Measured Stance" -> Traits. At the start of the boss's turn, if he did not move on his previous turn, the boss gains a read on the nearest creature;
[reskin] authored row numbers: "Measured Stance" — the call declared 0 number(s) promised
[reskin] seat takes its clause: "Measured Stance" is HANDED "a dock enforcer with a lead pipe" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Measured Stance" ("The boss measures before he commits: at the start of his turn, if he did not move, he gains a read on the nearest foe, and the next Lead Pipe swing that turn ad [authored: the catalog held no shape for it]")
[reskin] weapons answered: Lead Pipe = mace; Hurled Hook = none
[reskin] weapon declared: "Lead Pipe" is a mace — the call's own answer
[reskin] weapon dice follow the weapon: "Lead Pipe" is a mace (d6) — "17 (3d8 + 4)" becomes "18 (4d6 + 4)", print's rule of keeping the die and scaling the count
[reskin] weapon reach follows the weapon: "Lead Pipe" is a mace — reach 10 ft becomes 5 ft (the table's own)
[reskin] speed by body: a Humanoid walks 30 ft. (print's people; a hermit ran 50 — critic's audit 2026-10-02)
[reskin] speed by concept:  — the concept's movement set decides
[reskin] print canon alignment: Neutral Evil -> Neutral — the Gladiator's (the Kobold printed Chaotic Neutral — the critic's second species read)
[reskin] print canon yields: "Lead Pipe" keeps its name — its name is the GM's own words; the Gladiator's Spear does not replace the GM's weapon
[reskin] print canon multiattack: "the boss makes three Spear attacks. It can replace one attack with a use of Shield Bash." — the Gladiator's own
[reskin] ranged row off: "Hurled Hook" leaves — the Gladiator carries no ranged row and the words name none
[reskin] print canon saves: proficient in STR, DEX, CON, WIS — the Gladiator's own set, at this sheet's stats and PB 3 (changed DEX, WIS)
[reskin] print canon skills: "Athletics +7, Perception +4" -> "Athletics +10, Performance +5" — the Gladiator's own skills, each derived from this sheet's stat and PB
[reskin] print canon row: Actions/Shield Bash — the Gladiator's own
[reskin] print canon row: Reactions/Parry — the Gladiator's own
[reskin] multiattack reconciled: "Spear" is no row on this sheet — the Multiattack cites "Lead Pipe" instead
[reskin] dead name still carried — "Shield Bash" names a row that is still on the sheet; no sweep
[reskin] final price: print's Multiattack: the round ran 54 against the card's 40 — the attack rows re-solve at 78% (3 attacks off one row after a supersede)
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Measured Stance" [no template]
[reskin] lint: 0 findings
[reskin] audit sees the ask: 2 row(s) shown with the clause they were written for
[reskin] audit: [Measured Stance: The trait keys off whether the bo…about: "if he did not move on his previous turn"), Shoulder Pin: Shoulder Pin's fiction is pinning a … up to 10 feet straight away from the creature."), Shoulder Pin: A shoulder pin cannot drive a creatu…d up to 10 feet straight away from the creature"), Shoulder Pin: Shoulder Pin is not in the Multiatta… creature is subjected to the following effect.")]
[reskin] audit defect: Traits/"Measured Stance" [model-written] medium untrackable — The trait keys off whether the boss moved on his previous turn, but the only way to satisfy it is to stand still for a full round, and the read is granted against 'the nearest creature' at the start of the turn with no way to know which creature that will be before the player acts. — Anchor the trigger to something observable this round (e.g. 'if the boss hasn't moved since the start of his last turn' is still fine, but tie the target to one he can see and is aware of) so the GM can resolve it without reconstructing prior-turn positions. (about: "if he did not move on his previous turn")
[reskin] audit defect: Actions/"Shoulder Pin" [model-written] high weak — Shoulder Pin's fiction is pinning a target down, but the push actually moves the target out of the boss's reach, so the other two Multiattack attacks (reach 5 ft.) can no longer hit it, and the boss has traded a full attack for a save-gated shove. — Drop the push or replace it with a Restrained-style hold so the pinned target stays in the boss's reach. (about: "The target has the Prone condition, and the target is pushed up to 10 feet straight away from the creature.")
[reskin] audit defect: Actions/"Shoulder Pin" [model-written] high misnamed — A shoulder pin cannot drive a creature 10 feet away — the name describes holding a target in place, while the text shoves it out of reach. — Either drop the push or rename to a shove/body-check that matches the forced movement. (about: "the target is pushed up to 10 feet straight away from the creature")
[reskin] audit defect: Actions/"Shoulder Pin" [model-written] high weak — Shoulder Pin is not in the Multiattack options, so the boss must spend a whole turn on one pipe hit plus a save that does Prone plus a push — weaker than three pipe hits, meaning the signature row is never chosen. — Make Shoulder Pin usable as part of Multiattack, like Shield Bash, so the signature action is actually a viable option on the boss's turn. (about: "The boss makes one Lead Pipe attack. If it hits a creature, that creature is subjected to the following effect.")
[reskin] signature tally: 0 seat(s) -> 0 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path class_npc
[reskin] done: "Pier Boss" — donor brute-5, CR 5
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
```

---

## r2-04-moor-reaper

## 04. Moor Reaper — CR 7

**Input:** `a reaper with a scythe that drags the dying down into the earth`
**Donor:** brute-5-grappler -> CR 7
**Signature:** library

### Block
```
Moor Reaper

Medium Undead, Neutral Evil

AC 14
Initiative -1 (9)

HP 135 (18d8 + 54)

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

Immunities Poison; Exhaustion, Poisoned

Senses darkvision 60 ft.; Passive Perception 15

Languages Common plus the languages it knew in life

CR 7 (XP 2,900; PB +3)

Traits

Bloodhunt. While any creature that is missing Hit Points is on the same plane, the reaper knows the location of every creature missing Hit Points within 1 mile, even through earth or walls, and on its turn moves toward the nearest such creature if no creature it can see is within reach.

Actions

Multiattack. The reaper makes two Scythe attacks. It can replace one attack with a use of Graveward Haul.

Scythe. Melee Attack Roll: +7, reach 5 ft. 13 (2d8 + 4) Slashing damage plus 10 (3d6) Necrotic damage.

Graveward Haul. The reaper makes one Scythe attack. If it hits a creature, that creature is subjected to the following effect. Strength Saving Throw: DC 14. Failure: The target has the Prone condition, and the target is pulled up to 5 feet straight away from the creature.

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
[route] brute-grappler type=Undead mechanics=grapple, engulf — casts: the call reads no worked magic here | hold_shape: grip on the GM's own words "drags the dying down into the earth" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-grappler: ✓ ("drags the dying down into the earth") | brute-grappler: no line key in the words — the model's read of its quote
[concept] name: provided_name rejected — "a reaper with a scythe that drags the dy" is written in lowercase inside a description; the generator names it
[concept] resolve: archetype=brute type=Undead typeFrom=the route call themes=grave/armed mind=sapient style=grappler energy=Necrotic mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: grapple, engulf
[concept] signature elements: scythe that drags prey down [object] | drags the dying into the earth [behavior] | grave-soil that swallows the wounded [aura]
[concept] identity: A gaunt undead reaper strides into a fight and opens by sweeping its scythe in a wide, low arc meant to open a wound and set the hook, then spends every round after dragging itself closer to the bleeding and the dying, seizing the weakest prey and hauling it shrieking down into the earth where it feeds. It is patient and deliberate rather than savage, savoring the harvest and never breaking off for fear, only for hunger — it fights to the last of its prey's blood, not its own.
[concept] lore: It is the grave's own harvester, a corpse given a scythe's office, risen where the dying were left unburied; it wants only to fill the earth with what is already half-dead, and it can smell the bloodied from a mile across the moor.
[reskin] mind tier: INT 4 -> 15 — the call read this creature as capable at CR 7
[reskin] mind tier: WIS 10 -> 15 — the call read this creature as capable at CR 7
[reskin] mind tier: CHA 4 -> 18 — the call read this creature as formidable at CR 7
[reskin] donor: brute-5-grappler -> CR 7
[reskin] seats: action <- "drags the dying into the earth" | trait <- "scythe that drags prey down"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] engulf engine: Entomb — the body's own verb
[reskin] named parts: Scythe (slot) — the user's words, the engine's numbers
[reskin] energy rides the named weapon: "Scythe" is a scythe, so the blow stays Slashing and Necrotic rides it rather than folding into the blow (print: 11 of 53 weapon rows carry an energy rider)
[reskin] named parts landed: 1 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the reaper" — the call's own answer (kind), built from the name
[reskin] inline form: "the reaper" — the model's own reading of the name
[reskin] the sheet's declared ask: grapple — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a reaper with a scythe" -> has (descriptive), head | "drags the dying down into the earth" -> has (mechanical) [asked: condition] [askMechanic: grapple]
[reskin] open asks handed to the idea call: "drags the dying down into the earth" [grapple]
[reskin] idea anchored: action — "When the reaper hits a creature with its Scythe, the blade hooks and d" answers the GM's "drags the dying down into the earth"
[reskin] idea unanchored: trait — "The reaper's scythe leaves a wound that does not close, and the reaper" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 33 of 33 answered; not true of this body: shield-bash, active-toll, random-ray, spew, herd, blighted-ground, shell-withdraw, rally, coating, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, aberrant-ground, web-walker, energy-aura, noxious-aura, marking-light, sealed-body, warded-mending, mimicry, gaze-aura, death-burst
[reskin] engulf engine withheld: Bonus Actions/"Entomb" leaves — the route call read this creature's hold as grip, not contain; the grapple stands and citations of the row are swept
[reskin] pick: "drags the dying down into the earth" — none (none); not acted on: no template — missing: dragging a dying creature down into the earth: no template buries, sinks, or imprisons a downed targ
[reskin] menu: taste stands down — action answers the GM's "drags the dying down into the earth", so role and style do not filter the menu (legality still does); 9 template(s) offered
[reskin] menu pruned: action — push-prone, exploiter (the sheet cannot render them)
[reskin] signature idea (action): "When the reaper hits a creature with its Scythe, the blade hooks and drags the target, pulling it into a space within reach and leaving it Prone as the earth yawns beneath it; a creature already bleeding from the Scythe's necrotic wound is pulled further, hauled toward the reaper's own square rather than simply knocked down, until the hook has it." [rider/on_hit/movement] [family: drag] — menu: affliction, contagion, stunning-strike, charge-push, hook-rider, pounce, life-drain, isolation, charge (+ shelf: condition-payoff, ground-burst, escalating-dread, terror-pulse, thrown-burst-seed, drain, wind-up, thrown-burst, execute, lure, pull-through, pacify, slow-bolt, sensory-strike, disarm, delayed-brand, curse-debt, reveal, second-wind, aggro-curse, self-invisibility, focus, rampage, patient-defense, lay-on-hands, feint-slip, answering-strike, riposte)
[reskin] composed candidates: none action — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — grapple: hook-rider
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does movement; leading: hook-rider (on_hit/movement), charge-push (on_hit/movement), affliction (on_hit/condition)
[reskin] keys would have bound: action — hook-rider (drag, drags)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=condition
[reskin] word match declined by the call: pounce, charge, charge-push, life-drain, isolation, affliction, contagion, stunning-strike, condition-payoff, rampage — the key word does not mean the mechanic here
[reskin] closest refused: action — "hook-rider" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: pulls the target in and leaves it Prone, with a further haul for an al)
[reskin] strike points at its attack: "Graveward Haul" makes one Scythe attack and adds a Strength save — Multiattack offers it in place of one attack, which is the exchange and the whole limit (owner's ruling, 21 November)
[reskin] value check: "Graveward Haul" EV 19.7 vs floor 0 (one attack of 2) — worth the trade
[reskin] signature authored: no template — the seat wrote it -> Actions/"Graveward Haul" ("null")
[reskin] signature idea (trait): "The reaper's scythe leaves a wound that does not close, and the reaper can smell it: it knows the location of any creature that is missing hit points, even through earth or walls, and moves toward the nearest such creature on its turn if no more immediate prey is in reach." [trait/always/movement] [family: sentinel] — menu: phobia, terrain-walk, faultless-tracker, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, uncanny-sense, berserk, shielded-mind, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura, kill-denial (+ shelf: weapon-lodge)
[reskin] composed candidates: none trait — the sentinel family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does movement; leading: terrain-walk (always/movement), relentless-pursuit (always/movement), bound (always/movement)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=condition
[reskin] word match declined by the call: terrain-walk, relentless-pursuit, bound, phobia, faultless-tracker — the key word does not mean the mechanic here
[reskin] closest refused: trait — "faultless-tracker" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: knows location of wounded creatures and pulls them down toward it)
[reskin] seat answered, but: the call said "The reaper's scythe leaves a wound that does not close, and the reaper can smell it: it knows the location of any creatu" is carried by "Bloodhunt", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("knows location of wounded creatures and pulls them down toward it") and wrote a trait instead: "Bloodhunt" -> Traits. While any creature that is missing hit points is on the same plane, the reaper knows the location of every creature miss
[reskin] authored row numbers: "Bloodhunt" — the call declared 1 number(s) promised
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Bloodhunt" ("The reaper's scythe leaves a wound that does not close, and the reaper can smell it: it knows the location of any creature that is missing hit points, even thro [authored: the catalog held no shape for it]")
[reskin] credit check: 1 request(s) — 0 yes, 1 part, 0 no
[reskin] weapons answered: Scythe = scythe
[reskin] languages by mind: "None" -> "Common plus the languages it knew in life" (sapient)
[reskin] immunities stamped for type: Undead -> Poison; Exhaustion, Poisoned
[reskin] name-canon stands down: the path answered homebrew on "a reaper with a scythe that drags the dy" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] multiattack replacement clause: It can replace one attack with a use of Graveward Haul.
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Bloodhunt" [no template]
[reskin] 2024 caps: "Bloodhunt" — a condition or game term shipped lowercase
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] element claim revoked: "Bloodhunt" claims "drags the dying into the earth" but the audit judged that nothing in the row carries it; the name advertises nothing, so the row stands as decoration
[reskin] sameness: 1 of 1 free row(s) express nothing their rules carry — counted as decoration ("Bloodhunt")
[reskin] audit: [Graveward Haul: The GM asked for a reaper that dra…ed up to 5 feet straight away from the creature"), Graveward Haul: The save has no stated trigger tim…llowing effect. *Strength Saving Throw*: DC 14."), Bloodhunt: This is a mandatory movement clause wit…ature if no creature it can see is within reach"), Scythe: A scythe is a two-handed long-hafted weapo…cythe the creature wields. (about: "reach 5 ft.")]
[reskin] audit defect: Actions/"Graveward Haul" [model-written] high undelivered — The GM asked for a reaper that drags the dying down into the earth, but the haul pushes the target 5 feet AWAY and downward is never delivered — the creature cannot pull anything into the ground. — Make the forced movement pull the target toward the reaper or downward into earth/ground it controls, matching the drag-into-the-earth ask. (about: "the target is pulled up to 5 feet straight away from the creature")
[reskin] audit defect: Actions/"Graveward Haul" [model-written] low wording — The save has no stated trigger timing relative to the hit resolve cleanly — it should be 'the target makes a Strength saving throw' as an explicit consequence of the hit, not a detached 'subjected to the following effect' block. — Rewrite so the saving throw is clearly the immediate result of the hit. (about: "that creature is subjected to the following effect. *Strength Saving Throw*: DC 14.")
[reskin] audit defect: Traits/"Bloodhunt" [model-written] medium open_ended — This is a mandatory movement clause with no way for the monster to decline it and no resolution when no qualifying creature exists or the path is blocked — the GM must adjudicate a forced move with no fallback. — State what happens when the nearest trackable creature is unreachable (e.g. the clause simply does not apply). (about: "on its turn moves toward the nearest such creature if no creature it can see is within reach")
[reskin] audit defect: Actions/"Scythe" [model-written] low other — A scythe is a two-handed long-hafted weapon that would naturally have reach, but the reach matches a plain weapon and contradicts nothing else — however a reaper's signature scythe reading as a short-reach weapon undercuts the fiction of a sweeping harvest blade. — Consider reach 10 ft. to match the long-hafted scythe the creature wields. (about: "reach 5 ft.")
[reskin] clause unresolved: "Bloodhunt" carries "The reaper's scythe leaves a wound that does not close, ", which matches no clause on the sheet — no coverage credit by id
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 0 expressed, 1 decoration, 1 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] record reconciled: "Scythe" no longer imposes Grappled, Restrained — the clause left, so the record goes with it
[reskin] done: "Moor Reaper" — donor brute-5-grappler, CR 7
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[judge] 1 request(s): 0 yes, 0 part, 1 no
[judge] "drags the dying down into the earth" — no — missing: does not drag the dying down into the earth; it only knocks prone and pulls 5 feet away [engine: answered (Graveward Haul)]
```

---

## r2-05-ironheadsman

## 05. Ironheadsman — CR 6

**Input:** `an executioner with a headsman's axe who seizes prisoners`
**Donor:** brute-5-grappler -> CR 6
**Signature:** library

### Block
```
Ironheadsman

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

Instrument of Sentence. When the ironheadsman attacks a target that has the Grappled, Restrained, or Prone condition, the ironheadsman has Advantage on the attack roll, and a hit that would reduce the target to 0 Hit Points kills it outright instead.

Actions

Multiattack. The ironheadsman makes three Headsman's Axe attacks. It can replace one attack with a use of Shield Bash.

Headsman's Axe. Melee Attack Roll: +7, reach 5 ft. 17 (3d8 + 4) Slashing damage, and the ironheadsman has Advantage on its next attack roll against the target before the end of its next turn.

Shield Bash. Strength Saving Throw: DC 15, one creature within 5 feet that the ironheadsman can see. Failure: 9 (2d4 + 4) Bludgeoning damage. If the target is a Medium or smaller creature, it has the Prone condition.

Reactions

Parry. Trigger: The ironheadsman is hit by a melee attack roll while holding a weapon. Response: The ironheadsman adds 3 to its AC against that attack, possibly causing it to miss.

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
[path] class_npc — class fighter — "executioner" (call)
[route] brute-grappler type=Humanoid mechanics=grapple, engulf — casts: the call reads no worked magic here | hold_shape: grip on the GM's own words "seizes prisoners" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-grappler: ✓ ("seizes prisoners") | brute-grappler: key "seizes" (class verb)
[concept] name: provided_name rejected — "an executioner with a headsman's axe who" is written in lowercase inside a description; the generator names it
[concept] hints: grappler→style ✓ ("seizes prisoners")
[concept] resolve: archetype=brute type=Humanoid typeFrom=the route call themes=armed/grave mind=sapient style=grappler energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: grapple, engulf
[concept] signature elements: seizing prisoners and holding them for the axe [behavior] | the headsman's axe [object] | iron-banded arms and shoulders [body]
[concept] identity: A headsman works the battlefield like a scaffold: it opens by seizing a prisoner in one iron-banded hand, pinning them against its bulk, and only then brings the axe down on a held target. Every round it shoves a new victim into that grip, using the prisoner as a shield and a fixed mark, and it never swings at anything it hasn't already caught. It does not flee when bloodied — it drags its current prize backward and finishes the sentence before dying.
[concept] lore: Hired from the black courts where sentences are carried out in iron, the executioner has outlived its office and now collects prisoners the way it once collected fees — certain every neck it takes was sentenced somewhere.
[reskin] [path] class body: the fighter stands on the Gladiator — the class's own print block, nearest CR 6
[reskin] print canon defenses: HP 116 -> 112, AC 14 -> 16 — the Gladiator's at its own CR (a kobold sat at 21 HP where print is 7, critic form-ten 2026-10-01)
[reskin] print canon armor: 16 (studded leather, shield) — print's Gear line; the 2014 sheet prints it (the Goblin Boss wore "splint", canaries 2026-10-12)
[reskin] print canon array: STR 18, DEX 15, CON 16, INT 10, WIS 12, CHA 15 — the Gladiator's at its own CR; attack +7 -> +7, DC 15 (print's)
[reskin] donor: brute-5-grappler -> CR 6
[reskin] seats: action <- "seizing prisoners and holding them for the axe" | trait <- "the headsman's axe"
[reskin] [path] decides: class_npc on the Gladiator · class fighter (the matcher would have said homebrew)
[reskin] print canon: "an executioner with a headsman's axe who seizes prisoners" heads on the Gladiator — print's rows ride along; the seat stays
[reskin] engulf engine: Cage — the body's own verb
[reskin] named parts: Headsman's Axe (slot) — the user's words, the engine's numbers
[reskin] named parts landed: 1 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] features: Vex on Headsman's Axe — the feature table, no call
[reskin] class kit: riposte — the sheet cannot carry it here (role, CR band, movement or a denial)
[reskin] class kit: fighter — "executioner": nothing to add — the sheet already answers it
[reskin] inline declared: "the ironheadsman" — the call's own answer (kind), built from the name; the rules would have said "Ironheadsman"
[reskin] inline form: "the ironheadsman" — the model's own reading of the name
[reskin] the sheet's declared ask: grapple — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "an executioner with a headsman's axe" -> has (mechanical) [asked: attack] | "seizes prisoners" -> has (mechanical) [asked: condition] [askMechanic: grapple]
[reskin] open asks handed to the idea call: "seizes prisoners" [grapple]
[reskin] idea anchored: action — "The ironheadsman lashes out with one iron-banded hand and seizes a cre" answers the GM's "seizes prisoners"
[reskin] idea unanchored: trait — "The ironheadsman's axe is an instrument of sentence, not of battle: wh" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 29 of 29 answered; not true of this body: shield-bash, active-toll, random-ray, spew, herd, drain, shell-withdraw, rally, coating, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, uncanny-sense, marking-light, sealed-body, warded-mending, mimicry, gaze-aura, death-burst, life-drain
[reskin] engulf engine withheld: Bonus Actions/"Cage" leaves — the route call read this creature's hold as grip, not contain; the grapple stands and citations of the row are swept
[reskin] pick: "seizes prisoners" — none (none); not acted on: no template — missing: grabbing or restraining a creature (imposing the Grappled condition); no template captures or seizes
[reskin] menu: taste stands down — action answers the GM's "seizes prisoners", so role and style do not filter the menu (legality still does); 7 template(s) offered
[reskin] menu pruned: action — push-prone, exploiter (the sheet cannot render them)
[reskin] signature idea (action): "The ironheadsman lashes out with one iron-banded hand and seizes a creature by the throat, clamping it in place. The target is Grappled (escape DC equals the grapple's own), and a creature Grappled by the ironheadsman is Silenced as the band closes — it cannot cast spells with a verbal component while its neck is in the grip." [rider/on_hit/condition] [family: mark] — menu: affliction, contagion, stunning-strike, charge-push, pounce, isolation, charge (+ shelf: condition-payoff, throw-retrieve, ground-burst, escalating-dread, terror-pulse, thrown-burst-seed, wind-up, thrown-burst, execute, lure, pull-through, pacify, slow-bolt, sensory-strike, disarm, delayed-brand, curse-debt, reveal, second-wind, aggro-curse, self-invisibility, focus, rampage, patient-defense, lay-on-hands, feint-slip, answering-strike, riposte)
[reskin] composed candidates: none action — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does condition; leading: affliction (on_hit/condition), contagion (on_hit/condition), stunning-strike (on_hit/condition)
[reskin] keys would have bound: action — throw-retrieve (axe)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=condition
[reskin] word match declined by the call: stunning-strike, contagion, pounce, charge-push, isolation, charge, pacify — the key word does not mean the mechanic here
[reskin] closest refused: action — "affliction" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: applies the Grappled condition (escape DC) and Silenced while grappled)
[reskin] seat authored nothing: action — the call was asked to write an action for "The ironheadsman lashes out with one iron-banded hand and seizes a cre" and wrote no row of that kind (refused: "Seize Prisoner" — it names "the Silenced condition", which is not a condition in this game) (it belongs in the description)
[reskin] seat asked again: action — the first answer was refused ("Seize Prisoner" — it names "the Silenced condition", which is not a condition in this game); asking once more with the reason
[reskin] seat authored nothing: action — the call was asked to write an action for "The ironheadsman lashes out with one iron-banded hand and seizes a cre" and wrote no row of that kind (it belongs in the description)
[reskin] seat refused twice: action — first: "Seize Prisoner" — it names "the Silenced condition", which is not a condition in this gam; second: it belongs in the description; the seat stays empty
[reskin] the declared ask's own template lands: action — the sheet's declared ask is "grapple", the seat that carries it ended with no row, and "pull-through" answers that mechanic and was not declined as a word mismatch (owner's R4)
[reskin] pick kept on the GM's own words: action — "pull-through" has no key-table verb, but the call quotes "seizes prisoners" from the description
[reskin] pull-through declined — no verb matched: "Throat Grip" fitted by shape alone, and this template is reached by a verb — through walls, drown, phase — because what it writes is a body passing through solid matter. The seat goes on as it does for any other miss (owner, 21 November)
[reskin] signature idea (trait): "The ironheadsman's axe is an instrument of sentence, not of battle: when it hits a target that is Grappled, Restrained, or Prone, the axe has Advantage on that attack roll, and a hit against such a target that would reduce it to 0 hit points kills it outright instead." [trait/always/damage] [family: payoff] — menu: phobia, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura, kill-denial, assassinate (+ shelf: weapon-lodge)
[reskin] verb gate stands down: trait — no template shares a verb, but 3 template(s) whose declared stamps match the idea (always/damage): blood-frenzy, pack-tactics, assassinate; the declared data is the warrant and the call is worth making
[reskin] composed candidates: none trait — the payoff family composes a rider and this is the trait seat
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does damage; leading: blood-frenzy (always/damage), pack-tactics (always/damage), assassinate (always/damage)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=condition
[reskin] word match declined by the call: blood-frenzy, pack-tactics, phobia, bloodied-fury, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, relic-object, undead-fortitude, kill-denial, truth-aura, fear-aura — the key word does not mean the mechanic here
[reskin] closest refused: trait — "assassinate" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: grants Advantage and a kill-on-0 effect against a target the creature )
[reskin] seat answered, but: the call said "The ironheadsman's axe is an instrument of sentence, not of battle: when it hits a target that is Grappled, Restrained, " is carried by "Instrument of Sentence", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("grants Advantage and a kill-on-0 effect against a target the creature ") and wrote a trait instead: "Instrument of Sentence" -> Traits. When the ironheadsman attacks a target that has the Grappled, Restrained, or Prone condition, the ironheadsman has Advan
[reskin] authored row numbers: "Instrument of Sentence" — the call declared 0 number(s) promised
[reskin] seat takes its clause: "Instrument of Sentence" is HANDED "seizes prisoners" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Instrument of Sentence" ("The ironheadsman's axe is an instrument of sentence, not of battle: when it hits a target that is Grappled, Restrained, or Prone, the axe has Advantage on that  [authored: the catalog held no shape for it]")
[reskin] credit check: 2 request(s) — 1 yes, 1 part, 0 no
[reskin] weapons answered: Headsman's Axe = greataxe
[reskin] weapon declared: "Headsman's Axe" is a greataxe — the call's own answer (the name alone read handaxe)
[reskin] weapon dice follow the weapon: the GM's "Headsman's Axe" is a greataxe (d12) — "22 (4d8 + 4)" becomes "23 (3d12 + 4)"
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] print canon alignment: Lawful Neutral -> Neutral — the Gladiator's (the Kobold printed Chaotic Neutral — the critic's second species read)
[reskin] print canon multiattack: "the ironheadsman makes three Spear attacks. It can replace one attack with a use of Shield Bash." — the Gladiator's own
[reskin] print canon saves: proficient in STR, DEX, CON, WIS — the Gladiator's own set, at this sheet's stats and PB 3 (changed DEX, CON, WIS)
[reskin] print canon skills: "Athletics +7, Perception +4" -> "Athletics +10, Performance +5" — the Gladiator's own skills, each derived from this sheet's stat and PB
[reskin] print canon row: Actions/Shield Bash — the Gladiator's own
[reskin] print canon row: Reactions/Parry — the Gladiator's own
[reskin] multiattack reconciled: "Spear" is no row on this sheet — the Multiattack cites "Headsman's Axe" instead
[reskin] dead name still carried — "Shield Bash" names a row that is still on the sheet; no sweep
[reskin] final price: print's Multiattack: the round ran 69 against the card's 45 — the attack rows re-solve at 68% (3 attacks off one row after a supersede)
[reskin] typed row kept over the budget: Traits/"Instrument of Sentence" stays — it was written for the typed clause "seizes prisoners", and the budget limits only rows the engine invents
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Instrument of Sentence" [no template]
[reskin] lint: orphan-condition-ref: "Grappled" is referenced as a state but nothing on the sheet applies it | orphan-condition-ref: "Restrained" is referenced as a state but nothing on the sheet applies it
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] element expressed: Instrument of Sentence carries "seizing prisoners and holding them for the axe" — "attacks a target that has the Grappled, Restrained, or Prone condition"
audit finding below confidence gate: Multiattack Shield Bash is a Strength saving throw rather than an attack, so the Multiattack's 'replace one attack' phrasing references nothing the creature actually makes as an attack.
[reskin] audit: nothing flagged
[reskin] [gap] applies the Grappled condition (escape DC) and Silenced while grappled, lasting until the target escapes rather than hea — "The ironheadsman lashes out with one iron-banded hand and seizes a creature by the throat, clamping it in place. The target is Grappled (escape DC equals the grapple's own), and a creature Grappled by the ironheadsman is Silenced as the band closes — it cannot cast spells with a verbal component while its neck is in the grip." — Ironheadsman [seat: action [rider/on_hit/condition]] (closest offered: affliction) [effect: condition] [menu: affliction contagion stunning-strike pounce charge-push isolation charge pacify] [same-cell unoffered: life-drain snatch bolt-restrain bolt-mark] [same-seat rejected: hook-rider:body-verdict life-drain:body-verdict snatch:movement bolt-restrain:role bolt-drag:role bolt-mark:role] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path class_npc
[reskin] record reconciled: "Headsman's Axe" no longer imposes Grappled, Restrained — the clause left, so the record goes with it
[reskin] done: "Ironheadsman" — donor brute-5-grappler, CR 6
[reskin] ledger: 2 ask(s) — 2 answered (1 by receipt or anchor, 1 handed, 0 by the sort), 0 mismatch, 0 open
[judge] 2 request(s): 1 yes, 0 part, 1 no
[judge] "an executioner with a headsman's axe" — yes (Headsman's Axe) [engine: answered (Headsman's Axe)]
[judge] "seizes prisoners" — no — missing: no way to grapple, restrain, or capture prisoners [engine: answered (Instrument of Sentence)]
```

---

## r2-06-drowned-fisherman

## 06. Drowned Fisherman — CR 5

**Input:** `a drowned fisherman with a gaff hook that hauls people under`
**Donor:** lurker-5-phantom -> CR 5
**Signature:** library

### Block
```
Drowned Fisherman

Medium Undead, Neutral

AC 13
Initiative +3 (13)

HP 67 (9d8 + 27)

Speed 5 ft., Fly 60 ft. (hover), Swim 30 ft.

MOD
SAVE
STR
6
-2
-2
INT
12
+1
+1
MOD
SAVE
DEX
16
+3
+6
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
15
+2
+2

Skills Stealth +6

Resistances Bludgeoning, Piercing, Slashing

Immunities Poison; Charmed, Exhaustion, Grappled, Paralyzed, Petrified, Poisoned, Prone, Restrained

Senses darkvision 60 ft.; Passive Perception 12

Languages Common plus the languages it knew in life

CR 5 (XP 1,800; PB +3)

Traits

The Line Is Still Out. While the drowned fisherman has a creature Grappled and either that creature is in water or the fisherman is submerged in water above it, the drowned fisherman has Advantage on attack rolls against that creature, which cannot hold its breath while Grappled and submerged.

Incorporeal Movement. The drowned fisherman can move through other creatures and objects as if they were Difficult Terrain. It takes 5 (1d10) Force damage if it ends its turn inside an object.

Sunlight Sensitivity. While in sunlight, the drowned fisherman has Disadvantage on ability checks and attack rolls.

Actions

Multiattack. The drowned fisherman makes two Gaff Hook attacks. It can replace one attack with a use of Gaff Hook Drag.

Gaff Hook. Melee Attack Roll: +6, reach 5 ft. 12 (2d8 + 3) Piercing damage plus 7 (2d6) Necrotic damage.

Gaff Hook Drag. Strength Saving Throw: DC 13, one creature within 30 feet. Failure: The target is pulled up to 20 feet straight toward the drowned fisherman by the gaff hook and has the Grappled condition (escape DC 13).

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
[route] lurker-phantom type=Undead mechanics=grapple — casts: the call reads no worked magic here | hold_shape: reach on the GM's own words "a gaff hook that hauls people under" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | lurker-phantom: ✓ ("drowned fisherman") | lurker-phantom: key "drowned" (class body)
[concept] resolve: archetype=lurker type=Undead typeFrom=the route call themes=grave/aquatic mind=sapient style=phantom energy=Necrotic mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: grapple
[concept] signature elements: gaff hook that hauls victims under [object] | drags prey down to drown it [behavior] | lurks unseen in dark water until it strikes [behavior]
[concept] identity: The drowned fisherman drifts in silence until a shape breaks the surface above, then lunges to bury its gaff hook and set the barb. Every round after, it hauls the hooked victim down toward the bottom, letting the drowning and the black water finish what the iron began; it does not surface to duel. Cornered or turned from its catch, it drags its prey deeper rather than flee, sulking in the silt until the light above goes out.
[concept] lore: A fisherman who went under with his line still taut, he keeps hauling at anything that touches the water, patiently filling a net of the drowned that will never be landed.
[reskin] mind tier held: INT stays 12 against "ordinary" — the card's 12 is already ordinary
[reskin] mind tier held: WIS stays 14 against "capable" — the card's save DC 13 derives from WIS 14 and from no physical score
[reskin] mind tier held: CHA stays 15 against "feeble" — the card's save DC 13 derives from CHA 15 and from no physical score
[reskin] donor: lurker-5-phantom -> CR 5
[reskin] seats: action <- "drags prey down to drown it" | trait <- "gaff hook that hauls victims under"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline by rule: "the drowned fisherman" — the call answered "the fisherman" (kind), which the name does not support
[reskin] inline on stamped rows: "the fisherman" -> "the drowned fisherman" on 0 rows — they were written before the name's form was settled
[reskin] inline form: "the fisherman" — the model's own reading of the name
[reskin] the sheet's declared ask: grapple — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] the clause is its own quote: trigger "at_will" stands on "hauls people under" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "a drowned fisherman with a gaff hook" -> has (descriptive), head | "hauls people under" -> has (mechanical) [asked: at_will/save_single] [askMechanic: grapple]
[reskin] open asks handed to the idea call: "hauls people under" [grapple] (1 descriptive head(s) withheld — the call is shown asks, not the creature)
[reskin] idea anchored: action — "When the drowned fisherman hits a creature with its Gaff Hook, the bar" answers the GM's "hauls people under"
[reskin] idea unanchored: trait — "The drowned fisherman's line is still out. Whenever a creature it has " names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 36 of 36 answered; not true of this body: seal, wail, active-toll, random-ray, spew, zone-seed, blighted-ground, shell-withdraw, coating, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, relic-object, warded-mending, mimicry, gaze-aura, blurred-form, death-burst, kill-denial
[reskin] pick: "hauls people under" — hook-rider (partial); not acted on: called partial, not exact — missing: doesn't drag the victim underwater or otherwise 'under'
[reskin] menu: taste stands down — action answers the GM's "hauls people under", so role and style do not filter the menu (legality still does); 9 template(s) offered
[reskin] menu pruned: action — phase-slip (the sheet cannot render them)
[reskin] signature idea (action): "When the drowned fisherman hits a creature with its Gaff Hook, the barb sets and the line goes taut: the target must succeed on a Strength saving throw or be Grappled (escape DC equal to the fisherman's grapple DC) as the hook roots into it. While Grappled this way, the target is pulled along with the fisherman's movement and dragged one step downward whenever the fisherman moves, hauled toward th" [rider/on_hit/condition] [family: drag] — menu: affliction, contagion, stunning-strike, charge-push, hook-rider, pounce, isolation, life-drain, charge (+ shelf: lure, hook-drag, pull-through, ground-burst, obstacle-pull, pacify, escalating-dread, terror-pulse, snare-bolt, slow-bolt, sensory-strike, drain, delayed-brand, reel, execute, disarm, push-prone, thrown-burst-seed, curse-debt, reveal, wind-up, patient-defense, self-invisibility, focus, feint-slip, rampage, lay-on-hands, second-wind, aggro-curse, riposte, answering-strike)
[reskin] composed candidates: none action — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — grapple: hook-rider, hook-drag, reel
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does condition; leading: hook-rider (on_hit/movement), hook-drag (save/movement), reel (save/movement)
[reskin] keys would have bound: action — hook-rider, hook-drag (hook, hooks, gaff, haul, under)
[reskin] classification handed to the fit call: mechanic=grapple shape=save_single when=at_will
[reskin] word match declined by the call: hook-rider, reel, affliction, contagion, stunning-strike, pounce, life-drain — the key word does not mean the mechanic here
[reskin] value check: "Gaff Hook Drag" EV 9.9 vs floor 9.4 (one attack of 2) — worth the trade
[reskin] signature template: hook-drag -> Actions/"Gaff Hook Drag" ("the gaff hook roots into the target, which is Grappled and pulled along with the [verb: hook:concept, haul:concept, under:concept, drag:idea, grapple:idea, pull:idea]")
[reskin] keys spent by the action: hook, haul, under
[reskin] signature idea (trait): "The drowned fisherman's line is still out. Whenever a creature it has Grappled is in the water, or the fisherman is submerged in water above its Grappled prey, the fisherman has Advantage on attack rolls against that creature and the target cannot hold its breath — each turn it spends Grappled and submerged, it begins to drown as the black water finishes what the iron began." [trait/always/condition] [family: drag] — menu: phobia, terrain-walk, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, shielded-mind, evasion, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura, assassinate, berserk
[reskin] verb gate stands down: trait — no template shares a verb, but 2 template(s) whose declared stamps match the idea (always/condition): phobia, berserk; the declared data is the warrant and the call is worth making
[reskin] composed candidates: none trait — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does condition; leading: phobia (always/condition), berserk (always/condition), terrain-walk (always/movement)
[reskin] classification handed to the fit call: mechanic=grapple shape=save_single when=at_will
[reskin] word match declined by the call: phobia, berserk, terrain-walk, bloodied-fury, death-restoration, evasion, relentless-pursuit, bound, undead-fortitude, assassinate, truth-aura, fear-aura, pack-tactics, shielded-mind — the key word does not mean the mechanic here
[reskin] closest refused: trait — "blood-frenzy" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: grants Advantage against a target the creature has Grappled and makes )
[reskin] seat answered, but: the call said "The drowned fisherman's line is still out. Whenever a creature it has Grappled is in the water, or the fisherman is subm" is carried by "The Line Is Still Out", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("grants Advantage against a target the creature has Grappled and makes ") and wrote a trait instead: "The Line Is Still Out" -> Traits. While the drowned fisherman has a creature Grappled and either that creature is in water or the fisherman is submerged i
[reskin] authored row numbers: "The Line Is Still Out" — the call declared 0 number(s) promised
[reskin] free signature row: "The Line Is Still Out" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"The Line Is Still Out" ("The drowned fisherman's line is still out. Whenever a creature it has Grappled is in the water, or the fisherman is submerged in water above its Grappled prey,  [authored: the catalog held no shape for it]")
[reskin] sort: "hauls people under" — needs a row (dragging grappled prey into water not covered)
[reskin] pick at the catch-up point: "hauls people under" -> hook-rider (partial) — not placed: it moves the target, and "Gaff Hook" holds the target or is repeated by the Multiattack; the request goes to the catch-up call
[reskin] repair: 1 clause(s) with no row — "hauls people under"; one targeted call with the sheet as context
[reskin] repair answer: attacks 0, saves 0, traits 0, reactions 0, answered [{"clause":"hauls people under","row":"The Line Is Still Out"}], unplaced []
[reskin] clause already answered: "hauls people under" is carried by "The Line Is Still Out" in different words — the call read the sheet and declined to answer it twice
[reskin] repair: the answer held no rows — the clauses stay unplaced
[reskin] weapons answered: Gaff Hook = none
[reskin] speed by concept:  — the concept's movement set decides
[reskin] languages by mind: "None" -> "Common plus the languages it knew in life" (sapient)
[reskin] immunities stamped for type: Undead + donor suite -> Poison; Charmed, Exhaustion, Grappled, Paralyzed, Petrified, Poisoned, Prone, Restrained
[reskin] resistances derived: Bludgeoning, Piercing, Slashing
[reskin] name-canon stands down: the path answered homebrew on "a drowned fisherman with a gaff hook tha" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] multiattack replacement clause: It can replace one attack with a use of Gaff Hook Drag.
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "The Line Is Still Out" [no template]
[reskin] row binds its clause: "Gaff Hook Drag" answers "hauls people under" — the keys it matched came from that clause, so the coverage credit has a receipt
[reskin] ask vs row ok: "hauls people under" -> "Gaff Hook Drag" — trigger at_will
[reskin] lint: 0 findings
[reskin] audit: [The Line Is Still Out: The trait sets no action co…or the fisherman is submerged in water above it"), Gaff Hook Drag: This is the row written to deliver… and has the Grappled condition (escape DC 13).")]
[reskin] audit defect: Traits/"The Line Is Still Out" [model-written] medium untrackable — The trait sets no action cost or check for the fisherman submerging, but its advantage hinges on a positional state ('submerged above it') that nothing in the block grants or tracks, so the GM cannot adjudicate when the condition holds. — Ground the advantage in a state the block can actually produce (e.g., tie it to the Grappled creature being pulled underwater by a named action) or remove the submerged-positional clause. (about: "and either that creature is in water or the fisherman is submerged in water above it")
[reskin] audit defect: Actions/"Gaff Hook Drag" [catalog] high undelivered — This is the row written to deliver the ask ('hauls people under'), but it only drags along the surface toward the fisherman and never submerges the target, so the drowning fiction the trait depends on is never produced. — Have the drag also pull the target underwater (or into the fisherman's water-filled aura) so its drowning/advantage clause can actually trigger. (about: "The target is pulled up to 20 feet straight toward the drowned fisherman by the gaff hook and has the Grappled condition (escape DC 13).")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] clause unresolved: "The Line Is Still Out" carries "The drowned fisherman's line is still out. Whenever a cr", which matches no clause on the sheet — no coverage credit by id
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] record reconciled: "Gaff Hook Drag" keeps Grappled and drops Restrained — only those clauses left
[reskin] done: "Drowned Fisherman" — donor lurker-5-phantom, CR 5
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[judge] 1 request(s): 1 yes, 0 part, 0 no
[judge] "hauls people under" — yes (Gaff Hook Drag) [engine: answered (Gaff Hook Drag)]
```

---

## r2-07-oubliette-turnkey

## 07. Oubliette Turnkey — CR 6

**Input:** `a jailer who binds intruders with a length of chain`
**Donor:** brute-5-grappler -> CR 6
**Signature:** library

### Block
```
Oubliette Turnkey

Medium Humanoid, Lawful Neutral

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
10
+0
+0

Skills Athletics +7, Perception +5

Senses Passive Perception 15

Languages Common

CR 6 (XP 2,300; PB +3)

Traits

Lashed Fast. When the turnkey hits a creature with its Chain attack, the target's Speed is reduced by 10 feet until the end of its next turn as the binding tightens.

Actions

Multiattack. The turnkey makes two Chain attacks. It can replace one attack with a use of Reel.

Chain. Melee Attack Roll: +7, reach 5 ft. 22 (4d8 + 4) Bludgeoning damage.

Reel. Strength Saving Throw: DC 14, one Large or smaller creature within 30 feet. Failure: 11 (2d10) Bludgeoning damage, and the target is pulled up to 20 feet straight toward the turnkey. Success: Half damage only.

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
[concept] signature elements: the binding length of chain [object] | hauling the bound captive in close [behavior] | the jailer's endless rounds of the oubliette [behavior]
[concept] identity: The jailer opens by hurling a length of iron chain that whips around a limb and locks, then closes to haul the bound intruder in and beat them senseless with the loose end. Every round after that it keeps one chain on the victim and one swinging, dragging the helpless toward a holding-cell it never lets them reach, and it fights to the death rather than loose a prisoner — patient, deliberate, treating restraint as the whole point of the work.
[concept] lore: Once a turnkey of an iron-walled oubliette, the jailer was sealed inside with its charges and rose again still doing its rounds, convinced every living thing it meets is an escapee to be chained and filed back where it belongs.
[reskin] mind tier: INT 4 -> 10 — the call read this creature as ordinary at CR 6
[reskin] mind tier: WIS 10 -> 15 — the call read this creature as capable at CR 6
[reskin] mind tier: CHA 4 -> 10 — the call read this creature as ordinary at CR 6
[reskin] donor: brute-5-grappler -> CR 6
[reskin] seats: action <- "hauling the bound captive in close" | trait <- "the binding length of chain"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] engulf engine: Cage — the body's own verb
[reskin] named parts: Chain (slot) — the user's words, the engine's numbers
[reskin] named parts landed: 1 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the turnkey" — the call's own answer (kind), built from the name
[reskin] inline form: "the turnkey" — the model's own reading of the name
[reskin] the sheet's declared ask: grapple — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] the clause is its own quote: limit "at_will" stands on "a jailer" — the call offered no separate quote and needs none (1b)
[reskin] the clause is its own quote: limit "at_will" stands on "binds intruders with a length of chain" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "a jailer" -> has (mechanical) [asked: on_hit/at_will/attack] [askMechanic: grapple] | "binds intruders with a length of chain" -> has (mechanical) [asked: on_hit/at_will/attack] [askMechanic: grapple]
[reskin] open asks handed to the idea call: "a jailer" [grapple]
[reskin] idea anchored: action — "The turnkey lashes its chain around a creature's leg and hauls, draggi" answers the GM's "a jailer"
[reskin] idea unanchored: trait — "A chain lashed around a creature's limb stays fast; when the turnkey h" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 29 of 29 answered; not true of this body: shield-bash, active-toll, random-ray, spew, herd, drain, shell-withdraw, rally, coating, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, uncanny-sense, marking-light, sealed-body, warded-mending, mimicry, gaze-aura, death-burst, kill-denial, life-drain
[reskin] engulf engine withheld: Bonus Actions/"Cage" leaves — the route call read this creature's hold as reach, not contain; the grapple stands and citations of the row are swept
[reskin] pick: "a jailer" — none (none); not acted on: no template — missing: no template establishes the creature's role or identity as a jailer; the only jailer-flavored option
[reskin] menu: taste stands down — action answers the GM's "a jailer", so role and style do not filter the menu (legality still does); 20 template(s) offered
[reskin] menu pruned: action — push-prone, exploiter (the sheet cannot render them)
[reskin] signature idea (action): "The turnkey lashes its chain around a creature's leg and hauls, dragging the target toward it in a straight line; the creature must succeed on a Strength saving throw or be pulled adjacent to the turnkey and knocked Prone." [action/save/movement] [family: drag] — menu: condition-payoff, hook-drag, ground-burst, escalating-dread, terror-pulse, thrown-burst-seed, wind-up, thrown-burst, snare, reel, execute, lure, pull-through, obstacle-pull, pacify, slow-bolt, sensory-strike, disarm, curse-debt, reveal (+ shelf: delayed-brand, second-wind, aggro-curse, self-invisibility, focus, rampage, patient-defense, lay-on-hands, feint-slip, answering-strike, riposte, stunning-strike, charge-push, pounce, isolation, charge)
[reskin] composed candidates: none action — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — grapple: hook-drag, reel, pull-through
[reskin] menu ordered by the idea's stamps: action — idea fires save/does movement; leading: hook-drag (save/movement), reel (save/movement), pull-through (save/movement)
[reskin] keys would have bound: action — snare (bind, chain)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=attack when=on_hit often=at_will
[reskin] word match declined by the call: hook-drag, snare, obstacle-pull, pull-through — the key word does not mean the mechanic here
[reskin] value check: "Chain Haul" EV 11.4 vs floor 10.9 (one attack of 2) — added Success: Half
[reskin] signature template: reel -> Actions/"Chain Haul" ("a length of chain lashes around the target and hauls it straight toward the turn [verb: pull:idea, drag:idea, haul:idea, line:idea]")
[reskin] signature idea (trait): "A chain lashed around a creature's limb stays fast; when the turnkey hits with its Chain attack, the target's Speed is reduced by 10 feet until the end of its next turn as the binding tightened." [trait/always/condition] [family: mark] — menu: phobia, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura (+ shelf: weapon-lodge)
[reskin] verb gate stands down: trait — no template shares a verb, but 2 template(s) whose declared stamps match the idea (always/condition): phobia, berserk; the declared data is the warrant and the call is worth making
[reskin] composed candidates: none trait — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does condition; leading: phobia (always/condition), berserk (always/condition), bloodied-fury (always/defense)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=attack when=on_hit often=at_will
[reskin] word match declined by the call: relentless-pursuit, bound, blood-frenzy — the key word does not mean the mechanic here
[reskin] closest refused: trait — "relentless-pursuit" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: a hit that slows the target's Speed by 10 feet)
[reskin] clause already answered: "binds intruders with a length of chain" is carried by "Chain" — the seat read the sheet and declined to write a second row for it
[reskin] seat authored nothing: trait — the call was asked to write a trait for "A chain lashed around a creature's limb stays fast; when the turnkey h" and wrote no row of that kind (refused: "Chain" — a rider says what the hit does: a condition, a forced movement, or a curse)
[reskin] seat asked again: trait — the first answer was refused ("Chain" — a rider says what the hit does: a condition, a forced movement, or a curse); asking once more with the reason
[reskin] seat answered, but: the call said "A chain lashed around a creature's limb stays fast; when the turnkey hits with its Chain attack, the target's Speed is r" is carried by "Lashed Fast", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("a hit that slows the target's Speed by 10 feet") and wrote a trait instead: "Lashed Fast" -> Traits. When the turnkey hits a creature with its Chain attack, the target's Speed is reduced by 10 feet until the end of its ne
[reskin] authored row numbers: "Lashed Fast" — the call declared 1 number(s) promised
[reskin] seat landed on the second try: trait — "Lashed Fast" after ""Chain" — a rider says what the hit does: a condition, a forced movement, or a c"
[reskin] free signature row: "Lashed Fast" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Lashed Fast" ("A chain lashed around a creature's limb stays fast; when the turnkey hits with its Chain attack, the target's Speed is reduced by 10 feet until the end of its n [authored: the catalog held no shape for it]")
[reskin] one mechanic, one name: Actions/"Chain Haul" -> "Reel" — this row is reel and does what every reel row does; a bespoke name would promise more than the text delivers
[reskin] sort: "a jailer" — not something a row can do (creature identity/kind, belongs in the description)
[reskin] credit check: 1 request(s) — 0 yes, 1 part, 0 no
[reskin] weapons answered: Chain = none
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] name-canon stands down: the path answered homebrew on "a jailer who binds intruders with a leng" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] multiattack replacement clause: It can replace one attack with a use of Reel.
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Lashed Fast" [no template]
[reskin] darkvision withheld: a Humanoid with no species kit granting it, no word for it in the GM's own text, and no print body that has it — print gives darkvision to 1 of 26 Humanoids ("darkvision 60 ft.; Passive Perception 15" -> "Passive Perception 15")
[reskin] asked but unanswered: "a jailer" asked for on_hit/at_will and no row binds the clause
[reskin] ask vs row MISMATCH: "binds intruders with a length of chain" -> "Chain" — trigger: asked on_hit, row reads at_will
[reskin] lint: 0 findings
[reskin] element expressed: Lashed Fast carries "the binding length of chain" — "the target's Speed is reduced by 10 feet until the end of its next turn"
audit finding below confidence gate: Reel This is a Strength save against a pull, which is fine in isolation, but the row feeds the Multiattack replacement 'use of Reel' yet grants no reach or chain link to the pull — the creature's Chain is reach 5 ft. while Reel reaches 30 ft., so the 'length of chain' fiction is expressed only as an unexplained ranged tug with no visible implement or tether.
[reskin] audit: [Lashed Fast: The chain 'binding tightens' to slow …sponse. (about: "until the end of its next turn"), Lashed Fast: The trait references a 'binding' that…thing creates. (about: "as the binding tightens")]
[reskin] audit defect: Traits/"Lashed Fast" [model-written] high open_ended — The chain 'binding tightens' to slow the target, but nothing imposes the Grappled or Restrained state the ask requires and there is no escape DC, break, or save — the binding is a pure rider with no legal way for the target to shed it, and it hands the target no agency over being bound. — Ground the binding in an escape-checkable state (e.g., Grappled with escape DC) rather than only a Speed penalty, so a bound target has a rules-legal response. (about: "until the end of its next turn")
[reskin] audit defect: Traits/"Lashed Fast" [model-written] high dead_reference — The trait references a 'binding' that no entry in the block creates — no chain bind, grapple, or restraint exists anywhere on the sheet — so the GM cannot tell what state the target is in or what the flavor clause attaches to. — Either define the binding state here (with its escape/end condition) or remove the orphaned clause referencing a state nothing creates. (about: "as the binding tightens")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] clause unresolved: "Lashed Fast" carries "A chain lashed around a creature's limb stays fast; when", which matches no clause on the sheet — no coverage credit by id
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] record reconciled: "Chain" no longer imposes Grappled, Restrained — the clause left, so the record goes with it
[reskin] done: "Oubliette Turnkey" — donor brute-5-grappler, CR 6
[reskin] ledger: 1 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 1 mismatch, 0 open; 1 not a row
[judge] 1 request(s): 0 yes, 1 part, 0 no
[judge] "binds intruders with a length of chain" — part (Lashed Fast) — missing: does not truly bind or restrain intruders; it only reduces Speed [engine: mismatch (Chain)]
```

---

## r2-08-fencepost-warden

## 08. Fencepost Warden — CR 4

**Input:** `a scarecrow with a pitchfork that pins its victims`
**Donor:** lurker-2 -> CR 4
**Signature:** library

### Block
```
Fencepost Warden

Medium Construct, Neutral

AC 15
Initiative +4 (14)

HP 52 (8d8 + 16)

Speed 30 ft.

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
+6
WIS
18
+4
+4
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

Skills Perception +6, Stealth +8

Immunities Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned

Senses darkvision 60 ft.; Passive Perception 16

Languages Common

CR 4 (XP 1,100; PB +2)

Actions

Multiattack. The warden makes two Pitchfork attacks. It can replace one attack with a use of Restraining Jab.

Pitchfork. Melee Attack Roll: +6 (with Advantage during the first round of each combat), reach 5 ft. 13 (2d8 + 4) Piercing damage.

Impaled. Strength Saving Throw: DC 14, one creature within 5 feet. Failure: The target has the Restrained condition until the end of its next turn.

Restraining Jab. The warden makes one Pitchfork attack. If it hits a creature, that creature is subjected to the following effect. Strength Saving Throw: DC 14. Failure: The target has the Restrained condition until the end of its next turn.

Bonus Actions

Umbral Step. While in Dim Light or Darkness, the warden takes the Hide action.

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
[path] homebrew — "a scarecrow with a pitchfork that pins its victims" (call)
[route] lurker type=Construct mechanics=grapple — casts: the call reads no worked magic here | hold_shape: reach on the GM's own words "a pitchfork that pins its victims" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | lurker-trap: ✓ ("a scarecrow") | lurker-trap: no line key in the words — the model's read of its quote | lurker-trap -> lurker: a trap is a mechanic engine and needs a key in the words — the model's read of its quote cannot land it
[concept] name: provided_name rejected — "a scarecrow with a pitchfork that pins i" is written in lowercase inside a description; the generator names it
[concept] resolve: archetype=lurker type=Construct typeFrom=the route call themes=grave/armed mind=sapient style=— energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: grapple
[concept] signature elements: pinning victims to the earth with its pitchfork [behavior] | a body of iron wire, sackcloth, and straw [body] | the pitchfork it wields [object]
[concept] identity: A field-sentinel construct of wire, sackcloth, and straw, it waits motionless among the rows until something walks past — then drives its pitchfork through the target's body and pins them to the earth, tines buried. Each round it yanks the fork free and re-plants it, choosing victims who are already bleeding and alone, and it never gives ground: it holds its field to the last bundle, standing motionless until the noise of the fight dies and the next fool crosses the fence.
[concept] lore: A scarecrow built to protect a field from crows and children, it kept its post after the farm died and now pins anything that crosses the fence, waiting for a farmer who will never come to collect the harvest.
[reskin] mind tier: INT 11 -> 15 — the call read this creature as capable at CR 4
[reskin] mind tier: WIS 12 -> 18 — the call read this creature as formidable at CR 4
[reskin] mind tier: CHA 12 -> 6 — the call read this creature as feeble at CR 4
[reskin] donor: lurker-2 -> CR 4
[reskin] row gated out: Teleport (teleport) — the concept did not claim this mechanic
[reskin] seats: action <- "pinning victims to the earth with its pitchfork" | trait <- "a body of iron wire, sackcloth, and straw"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the warden" — the call's own answer (kind), built from the name
[reskin] inline form: "the warden" — the model's own reading of the name
[reskin] save dc derived: DC 13 -> 14 (8 + PB 2 + the sheet's best 4) — no stat on the sheet reached it
[reskin] the sheet's declared ask: snare — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] the clause is its own quote: limit "at_will" stands on "pins its victims" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "a scarecrow with a pitchfork" -> has (descriptive), head | "pins its victims" -> has (mechanical) [asked: on_hit/at_will/condition] [askMechanic: snare]
[reskin] open asks handed to the idea call: "pins its victims" [snare] (1 descriptive head(s) withheld — the call is shown asks, not the creature)
[reskin] idea anchored: action — "The warden drives its pitchfork through a target it has just hit, pinn" answers the GM's "pins its victims"
[reskin] idea unanchored: trait — "The warden was built to stand where the rows end and the wild begins. " names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 38 of 38 answered; not true of this body: gaze-single, seal, wail, active-toll, random-ray, spew, snare-bolt, drain, zone-seed, blighted-ground, blink, shell-withdraw, coating, phase-slip, heated-body, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, warded-mending, mimicry, gaze-aura, blurred-form, death-burst, kill-denial, hook-rider, life-drain
[reskin] pick: "pins its victims" — none (none); not acted on: no template — missing: nothing pins or restrains a target; affliction and hook-drag only wound or grapple, not pin
[reskin] menu: taste stands down — action answers the GM's "pins its victims", so role and style do not filter the menu (legality still does); 6 template(s) offered
[reskin] signature idea (action): "The warden drives its pitchfork through a target it has just hit, pinning them to the earth. A creature hit by the warden's Pitchfork must succeed on a Strength saving throw or be Restrained as the tines bury deep; it can repeat the save on each of its turns, and the warden can use a bonus action to yank the fork free, ending the Restraint." [rider/on_hit/condition] — menu: affliction, contagion, charge-push, pounce, isolation, charge (+ shelf: execute, lure, hook-drag, pull-through, ground-burst, obstacle-pull, pacify, escalating-dread, terror-pulse, slow-bolt, sensory-strike, delayed-brand, reel, zone, disarm, push-prone, thrown-burst-seed, curse-debt, reveal, wind-up, patient-defense, self-invisibility, focus, feint-slip, rampage, lay-on-hands, second-wind, aggro-curse, riposte, answering-strike)
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does condition; leading: affliction (on_hit/condition), contagion (on_hit/condition), pounce (on_hit/condition)
[reskin] keys would have bound: action — pounce (pin, pins)
[reskin] classification handed to the fit call: mechanic=grapple shape=condition when=on_hit often=at_will
[reskin] word match declined by the call: contagion, pounce, charge, charge-push, reel, obstacle-pull, isolation, execute — the key word does not mean the mechanic here
[reskin] closest refused: action — "affliction" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: Strength save restraining the hit target, repeatable each turn, ended )
[reskin] row refused — the name is taken: "Pinned to the Earth" collides with a row on this sheet and there is no other name for it (it carries no template name); the engine will not mint one
[reskin] strike not landed — the name is taken: "Pinned to the Earth" already names a row on this sheet and a strike carries no template name to fall back on; the seat is asked again rather than shipping two rows with one name
[reskin] seat authored nothing: action — the call was asked to write an action for "The warden drives its pitchfork through a target it has just hit, pinn" and wrote no row of that kind
[reskin] seat asked again: action — the first answer was refused (you wrote no row of the kind asked for (an action)); asking once more with the reason
[reskin] authored row answers the GM: action — "Impaled" was written for "pins its victims", so it is NOT a free row and never competes for the free-row slot; the card ceiling still governs it
[reskin] seat authored the row: action — the call refused every template for no_fit ("Strength save restraining the hit target, repeatable each turn, ended ") and wrote an action instead: "Impaled" -> Actions. *Strength Saving Throw*: DC 14, one creature within 5 feet. *Failure:* The target has the Restrained condition until the
[reskin] authored row numbers: "Impaled" — the call declared (unanswered) number(s) promised
[reskin] seat landed on the second try: action — "Impaled" after "you wrote no row of the kind asked for (an action)"
[reskin] value check: "Impaled" EV 7.7 vs floor 7.3 (one attack of 2) — worth the trade
[reskin] signature authored: no template — the seat wrote it -> Actions/"Impaled" ("The warden drives its pitchfork through a target it has just hit, pinning them to the earth. A creature hit by the warden's Pitchfork must succeed on a Strength [authored: the catalog held no shape for it]")
[reskin] signature idea (trait): "The warden was built to stand where the rows end and the wild begins. It ignores difficult terrain made of mud, briars, or low crops, and moving through such ground never costs it extra movement." [trait/always/movement] [family: breach] — menu: false-appearance, phobia, terrain-walk, bloodied-fury, blood-frenzy, pack-tactics, shielded-mind, evasion, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura, assassinate, berserk
[reskin] composed candidates: none trait — the breach family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does movement; leading: terrain-walk (always/movement), relentless-pursuit (always/movement), bound (always/movement)
[reskin] keys would have bound: trait — false-appearance (scarecrow)
[reskin] classification handed to the fit call: mechanic=grapple shape=condition when=on_hit often=at_will
[reskin] word match declined by the call: terrain-walk, relentless-pursuit, bound, false-appearance — the key word does not mean the mechanic here
[reskin] closest refused: trait — "terrain-walk" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: a save or hit that grapples and pins the target in place on a successf)
[reskin] seat answered, but: the call said "The warden was built to stand where the rows end and the wild begins. It ignores difficult terrain made of mud, briars, " is carried by "Wild Boundary", and no such row is on this sheet — the clause stays open
[reskin] seat answered, but: the call said "a save or hit that grapples and pins the target in place on a successful Pitchfork attack" is carried by "Pinned to the Furrow", and no such row is on this sheet — the clause stays open
[reskin] strike points at its attack: "Pinned to the Furrow" makes one Pitchfork attack and adds a Strength save — Multiattack offers it in place of one attack, which is the exchange and the whole limit (owner's ruling, 21 November)
[reskin] free signature row: "Pinned to the Furrow" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] trait declined — the name is taken: "Pinned to the Furrow" already names a row on this sheet and there is no other name for it (it carries no template name); the engine will not mint one, so the row leaves and the fallback stands in
[reskin] credit check: 1 request(s) — 0 yes, 1 part, 0 no
[reskin] weapons answered: Pitchfork = trident
[reskin] weapon declared: "Pitchfork" is a trident — the call's own answer
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] immunities stamped for type: Construct -> Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned
[reskin] name-canon stands down: the path answered homebrew on "a scarecrow with a pitchfork that pins i" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] multiattack replacement clause: It can replace one attack with a use of Pinned to the Furrow.
[reskin] ask vs row MISMATCH: "pins its victims" -> "Impaled" — trigger: asked on_hit, row reads at_will
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
audit finding below confidence gate: Umbral Step A scarecrow Fencepost Warden has no shadow or stealth substance in the fiction of its body, and this catalog body row is shared with every creature built on it—so on this sheet it reads as an ability its physical form cannot plausibly perform.
[reskin] audit: [Pinned to the Furrow: The entry is named for pinni…ained condition until the end of its next turn."), Impaled: Pinned to the Furrow already imposes exac…ained condition until the end of its next turn.")]
[reskin] audit rename: "Pinned to the Furrow" -> "Restraining Jab"
[reskin] audit defect: Actions/"Impaled" [model-written] high weak — Pinned to the Furrow already imposes exactly this effect through a Pitchfork hit, so Impaled is a redundant action that offers nothing new and will never be chosen over the multiattack rider. — Give Impaled a distinct payload from Pinned to the Furrow or fold it into that entry. (about: "The target has the Restrained condition until the end of its next turn.")
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] done: "Fencepost Warden" — donor lurker-2, CR 4
[reskin] ledger: 1 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 1 mismatch, 0 open
[judge] 1 request(s): 1 yes, 0 part, 0 no
[judge] "pins its victims" — yes (Restraining Jab) [engine: mismatch (Impaled)]
```

---

# Roll 3 (`smoke-out/weapon-grab-2026-12-01T05-49-27`)

---

## r3-01-pumpkin-king

## 01. Pumpkin King — CR 8

**Input:** `pumpkin king`
**Donor:** skirmisher-8-hurler -> CR 8 (invented — no printed peer)
**Signature:** dropped

### Block
```
Pumpkin King

Large Plant, Neutral Evil

AC 17
Initiative +5 (15)

HP 136 (16d10 + 48)

Speed 50 ft.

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
20
+5
+8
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
18
+4
+4

Skills Perception +5, Stealth +8

Immunities Fire

Senses Passive Perception 15

Languages Common

CR 8 (XP 3,900; PB +3)

Traits

Furnace Heart. When it takes Fire or Slashing damage, the pumpkin king regains 7 (2d6) Hit Points.

Ash Walker. The pumpkin king ignores Difficult Terrain, and Opportunity Attacks against it are made with Disadvantage.

Actions

Multiattack. The pumpkin king makes three attacks, using Burning Fist or Crownstone Hurl in any combination.

Burning Fist. Melee Attack Roll: +8, reach 5 ft. 9 (1d8 + 5) Bludgeoning damage plus 6 (1d12) Fire damage.

Crownstone Hurl. Ranged Attack Roll: +8, range 20/60 ft. 14 (2d8 + 5) Bludgeoning damage.

Crown Scatter (Recharge 5-6). The pumpkin king hurls its gourd-fire at a point it can see within 90 feet. Dexterity Saving Throw: DC 15, each creature in a 5-foot-radius Sphere centered on that point. Failure: 49 (14d6) Fire damage. If the target is Large or smaller, it has the Prone condition. Success: Half damage.

Bonus Actions

Fleet Agility. The pumpkin king takes the Dash or Disengage action.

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
[concept] thin concept expanded before routing: pumpkin king — The Pumpkin King opens by kindling crown-fire that blooms into a ring of burning jack-o'-lanterns, hemming foes into a circle of grinning light before it lumbers in to break the line. Each round it hurls gourd-fire from its crown and drags burning vines through the ring, and it fights
[concept] expansion answered: type=Plant (type_source=inferred) material=thorn size=Large mind=sapient
[concept] expansion attack mode: mixed
[concept] expansion signature: aura
[path] homebrew — title king — "pumpkin king" (call)
[route] skirmisher-hurler type=Plant mechanics=thrown-weapon, aura — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | skirmisher-hurler: ✓ ("Each round it hurls gourd-fire from its ") | skirmisher-hurler: key "hurls" (class verb)
[concept] resolve: archetype=skirmisher type=Plant typeFrom=the route call themes=verdant/terror mind=sapient style=hurler energy=Fire mix=both identity=✓ lore=✓
[concept] name: provided "pumpkin king"
[concept] mechanics: thrown-weapon, aura
[concept] signature elements: a crown of burning jack-o'-lanterns that ring the field in fire [behavior] | gourd-bodied rind and hollow furnace-heart [body] | throne of ash and harvest-tribute [aura]
[concept] identity: The Pumpkin King opens by kindling crown-fire that blooms into a ring of burning jack-o'-lanterns, hemming foes into a circle of grinning light before it lumbers in to break the line. Each round it hurls gourd-fire from its crown and drags burning vines through the ring, and it fights to the last with regal patience, never fleeing and never hurrying — a king who knows the harvest comes to him. When bloodied it burns brightest, shedding its outer rind to bare a hollow furnace-heart that sets the whole field alight.
[concept] lore: A crowned harvest-tyrant grown from a burnt field's last pumpkin, it rises each autumn to claim a throne of ash and demands the countryside's tribute in fire.
[reskin] mind tier held: WIS stays 14 against "capable" — the card's 14 is already capable
[reskin] mind tier: INT 10 -> 15 — the call read this creature as capable at CR 8
[reskin] mind tier: CHA 10 -> 18 — the call read this creature as formidable at CR 8
[reskin] donor: skirmisher-8-hurler -> CR 8 (invented — no printed peer)
[reskin] seats: action <- "a crown of burning jack-o'-lanterns that ring the field in fire" | trait <- "gourd-bodied rind and hollow furnace-heart"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] name_element answered: Burning Fist = literal; Gourd-Fire = literal; Burning Vine = literal
[reskin] repair round 1: 1 defect(s) — name "Gourd-Fire" claims an element its damage (Bludgeoning) does not pay
[reskin] name_element answered: Burning Fist = literal; Gourd-Fire = literal; Burning Vine = literal
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] proper noun: "pumpkin king" — the Name field is a person, not a kind (no print match, no article in the words)
[reskin] inline declared: "the pumpkin king" — the call's own answer (kind), built from the name
[reskin] inline form: "the pumpkin king" — the model's own reading of the name
[reskin] returning clause dropped: "Crownstone Hurl" throws its gourd-fire — the call did not say this projectile is a single object the creature must recover (projectile_supply: ambient), so it stays where it lands; print writes a returning weapon 4 times in 1291 rows
[reskin] the sheet's declared ask: zone — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "pumpkin king" -> has (descriptive), head
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause; the call rolls unanchored as before
[reskin] idea unanchored: action — "As a Bonus Action, the pumpkin king splits a blazing gourd from its ow" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The rind of the pumpkin king is hollow and dry, its inner furnace-hear" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 29 of 29 answered; not true of this body: snare, shield-bash, snare-bolt, coating, phase-slip, false-appearance, absorption, adhesive, spider-climb, aberrant-ground, faultless-tracker, web-walker, noxious-aura, uncanny-sense, relic-object, warded-mending, mimicry, gaze-aura, blurred-form, hook-rider, life-drain
[reskin] trait gated by AC: "guarded-stance" is off the menu — AC 17 already beats print's 16 at CR 8, and print ships no persistent Disadvantage-to-be-hit trait (0 of 329)
[reskin] menu pruned: action — thrown-burst-seed, guarded-stance (the sheet cannot render them)
[reskin] signature idea (action): "As a Bonus Action, the pumpkin king splits a blazing gourd from its own hollow heart and hurls it, and it bursts at a point it can see into a lingering pool of burning oil that clings and spreads across the ground; a creature that starts its turn in the fire takes Fire damage and has the Prone condition as the slick rind gives way beneath it." [trait/start_of_turn/damage] [family: zone] — menu: phobia, terrain-walk, energy-aura, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, evasion, relentless-pursuit, bound, marking-light, guarded-stance, undead-fortitude, truth-aura, fear-aura, assassinate, death-burst, kill-denial (+ shelf: condition-payoff, throw-retrieve, lure, sensory-strike, disarm, delayed-brand, exploiter, patient-defense, second-wind, aggro-curse, self-invisibility, focus, feint-slip, snap-shot, riposte, answering-strike, stunning-strike, charge-push, pounce, isolation, bolt-mark)
[reskin] composed candidates on the menu: action — composed:zone:damage (the zone family's options, built before the call looks)
[reskin] declared mechanic leads the menu: action — zone: energy-aura
[reskin] menu ordered by the idea's stamps: action — idea fires start_of_turn/does damage; leading: energy-aura (start_of_turn/damage), composed:zone:damage (start_of_turn/damage), truth-aura (start_of_turn/condition)
[reskin] classification handed to the fit call: mechanic=thrown-weapon, aura
[reskin] word match declined by the call: death-burst, energy-aura, composed:zone:damage, condition-payoff — the key word does not mean the mechanic here
[reskin] closest refused: action — "energy-aura" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: a hurled gourd that bursts into a lingering flammable pool at a chosen)
[reskin] seat answered, but: the call said "As a Bonus Action, the pumpkin king splits a blazing gourd from its own hollow heart and hurls it, and it bursts at a po" is carried by "Blazing Gourd", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: action — the call was asked to write a trait for "As a Bonus Action, the pumpkin king splits a blazing gourd from its ow" and wrote no row of that kind (it belongs in the description)
[reskin] decline reason: action — the call answered none and names it "no_fit"
[reskin] signature miss: action — "As a Bonus Action, the pumpkin king splits a blazing gourd from its own hollow heart and hurls it, and it bursts at a point it can see into a lingering pool of burning oil that clings and spreads across the ground; a creature that starts its turn in the fire takes Fire damage and has the Prone condition as the slick rind gives way beneath it." [trait/start_of_turn/damage] — the model found no template that holds it (offered: energy-aura, composed:zone:damage, truth-aura, fear-aura, blood-frenzy, pack-tactics, assassinate, death-burst, condition-payoff, phobia, terrain-walk, bloodied-fury, death-restoration, berserk, shielded-mind, evasion, relentless-pursuit, bound, marking-light, guarded-stance, undead-fortitude, kill-denial, disarm, exploiter)
[reskin] signature seat empty — no template held the idea and the seat wrote no row; nothing stands in (owner, 2026-11-23)
[reskin] trait gated by AC: "guarded-stance" is off the menu — AC 17 already beats print's 16 at CR 8, and print ships no persistent Disadvantage-to-be-hit trait (0 of 329)
[reskin] menu pruned: trait — guarded-stance (the sheet cannot render them)
[reskin] signature idea (trait): "The rind of the pumpkin king is hollow and dry, its inner furnace-heart roaring; whenever it takes Fire damage, firelight surges through every crack in its shell and its flame-fed heart flares, and it regains Hit Points equal to a fraction of the damage. Slashing damage that tears its outer rind only stokes the furnace further." [trait/on_being_hit/resource] [family: heal] — menu: heated-body, bloodied-burst, resonant-body, weapon-lodge (+ shelf: phobia, terrain-walk, energy-aura, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, evasion, relentless-pursuit, bound, marking-light, undead-fortitude, truth-aura, fear-aura, assassinate, death-burst, kill-denial)
[reskin] composed candidates: none trait — the heal family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: trait — zone: energy-aura
[reskin] menu ordered by the idea's stamps: trait — idea fires on_being_hit/does resource; leading: energy-aura (start_of_turn/damage), weapon-lodge (on_being_hit/resource), heated-body (on_being_hit/damage)
[reskin] classification handed to the fit call: mechanic=thrown-weapon, aura
[reskin] word match declined by the call: energy-aura, heated-body, bloodied-burst, resonant-body — the key word does not mean the mechanic here
[reskin] closest refused: trait — "weapon-lodge" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: regains Hit Points when it takes Fire or slashing damage)
[reskin] seat answered, but: the call said "whenever it takes Fire damage ... it regains Hit Points equal to a fraction of the damage. Slashing damage that tears it" is carried by "Furnace Heart", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: trait — the call was asked to write a trait for "The rind of the pumpkin king is hollow and dry, its inner furnace-hear" and wrote no row of that kind (refused: "Furnace Heart" — heal names no amount or no limit) (it belongs in the description)
[reskin] seat asked again: trait — the first answer was refused ("Furnace Heart" — heal names no amount or no limit); asking once more with the reason
[reskin] seat answered, but: the call said "whenever it takes Fire damage ... it regains Hit Points equal to a fraction of the damage. Slashing damage that tears it" is carried by "Furnace Heart", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("regains Hit Points when it takes Fire or slashing damage") and wrote a trait instead: "Furnace Heart" -> Traits. When it takes Fire or Slashing damage, the pumpkin king regains 7 (2d6) Hit Points.
[reskin] authored row numbers: "Furnace Heart" — the call declared 1 number(s) promised
[reskin] seat landed on the second try: trait — "Furnace Heart" after ""Furnace Heart" — heal names no amount or no limit"
[reskin] free signature row: "Furnace Heart" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Furnace Heart" ("The rind of the pumpkin king is hollow and dry, its inner furnace-heart roaring; whenever it takes Fire damage, firelight surges through every crack in its shel [authored: the catalog held no shape for it]")
[reskin] weapons answered: Burning Fist = none; Gourd-Fire = none; Crown Scatter = none; Burning Vine = none
[reskin] weapon table: "Crownstone Hurl" — range 30/90 ft. is not a print range; an unlisted thrown thing is 20/60, a hurled mass 60/240 (the critic's third species read)
[reskin] chassis nova: "Crown Scatter (Recharge 5-6)" — the skirmisher-8-hurler's own nova row (its "Hurled Burst", renamed by the model); geometry, cap and rider lines below are its edits
[reskin] languages by mind: "understands the Common tongue but cannot speak (it speaks through the crackle of its flame)" -> "Common" (sapient)
[reskin] element immunity: Fire — the call read this creature's energy as Fire and print gives a body of its element immunity to it (Winter Wolf, Hell Hound, Remorhaz: 8 of 8 immune, 0 resistant); its melee rows stay physical
[reskin] element immunity: Fire (merged into the header write)
[reskin] immunities stamped for type: Plant -> Fire
[reskin] name-canon stands down: the path answered homebrew on "pumpkin king" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] vulnerability rejected — "Cold" has no warrant in the concept's own text (print's default is none)
[reskin] free-row budget by card size: CR 8 sits in band 6-9, where print runs 3-5 rows (p20-p90, Multiattack excluded); this card already carries 5 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 0) — "Furnace Heart" [no template]
[reskin] darkvision withheld: a Plant with no species kit granting it, no word for it in the GM's own text, and no print body that has it — print gives darkvision to 1 of 26 Humanoids ("darkvision 60 ft.; Passive Perception 15" -> "Passive Perception 15")
[reskin] lint: 0 findings
[reskin] element expressed: Furnace Heart carries "gourd-bodied rind and hollow furnace-heart" — "When it takes Fire or Slashing damage, the pumpkin king regains 7 (2d6) Hit Poin"
audit finding below confidence gate: Crownstone Hurl A crowned gourd-thrower whose signature move is hurling fire-gourds has a shorter long range than most thrown-weapon creatures, making the throw physically implausible for the fiction and forcing it into melee where its burning-fist kit is already stronger.
audit finding below confidence gate: Crown Scatter On a successful save the target takes damage but avoids the Prone condition entirely, making the Large-or-smaller clause purely a failure-side rider; that is fine, but the action's name promises a scatter of multiple gourd-fire projectiles while the text resolves as a single 5-foot sphere, so the read at the table is a generic fireball rather than the creature's signature.
audit finding below confidence gate: Fleet Agility Fleet Agility is a Bonus Action that grants the Dash or Disengage action, but the creature's Speed is already 50 ft. and its actions are a three-attack Multiattack or Crown Scatter, so at the table the Bonus Action almost always goes unused; it doesn't advance the fire/thrown-gourd identity and is a wasted entry.
[reskin] audit: [Crownstone Hurl: The entry promises a hurled 'crow…heme. (about: "14 (2d8 + 5) Bludgeoning damage."), Furnace Heart: The trigger is open-ended in the wa…e, the pumpkin king regains 7 (2d6) Hit Points."), Furnace Heart: Fire immunity and Fire-triggered he…e, the pumpkin king regains 7 (2d6) Hit Points.")]
[reskin] audit defect: Actions/"Crownstone Hurl" [catalog] medium misnamed — The entry promises a hurled 'crownstone' gourd but deals no Fire damage and applies no effect, so the throw resolves as a plain rock and the name's gourd-fire element is undelivered; the block's fire identity lives only in Burning Fist and Crown Scatter. — Deliver the name by converting part of the payload to Fire damage or adding a fire rider consistent with the creature's fire theme. (about: "14 (2d8 + 5) Bludgeoning damage.")
[reskin] audit defect: Traits/"Furnace Heart" [model-written] medium open_ended — The trigger is open-ended in the way that matters at the table: it doesn't say whether the healing resolves before or after the triggering damage, so a fire-immune pumpkin king taking Fire damage is a legal trigger that must be adjudicated on the fly every turn; more importantly, the trait has no stated per-turn or per-instance limit, letting the GM who reads it strictly heal on every Slashing hit within a Multiattack. — State the timing relative to the triggering damage and add an instance limit, or convert to a reaction with a trigger and cost. (about: "When it takes Fire or Slashing damage, the pumpkin king regains 7 (2d6) Hit Points.")
[reskin] audit defect: Traits/"Furnace Heart" [model-written] high other — Fire immunity and Fire-triggered healing contradict each other: the block grants Immunity to Fire, so the Fire-trigger clause can never fire through actual Fire damage, and the 'Furnace Heart' name's fire angle is dead text; only the Slashing half functions. — Replace the Fire trigger with one the block can actually deliver, or key the heal to a state the creature can reach. (about: "When it takes Fire or Slashing damage, the pumpkin king regains 7 (2d6) Hit Points.")
[reskin] clause id by substring: "Furnace Heart" carries "The rind of the pumpkin king is hollow and dry, " which is not a whole clause — the seat surgery cut it; resolved to cl_aq7han
[reskin] [gap] a hurled gourd that bursts into a lingering flammable pool at a chosen point, damaging and prone-ing creatures that star — "As a Bonus Action, the pumpkin king splits a blazing gourd from its own hollow heart and hurls it, and it bursts at a point it can see into a lingering pool of burning oil that clings and spreads across the ground; a creature that starts its turn in the fire takes Fire damage and has the Prone condition as the slick rind gives way beneath it." — Pumpkin King [seat: action [trait/start_of_turn/damage]] (closest offered: energy-aura) [effect: condition] [menu: energy-aura composed:zone:damage truth-aura fear-aura blood-frenzy pack-tactics assassinate death-burst condition-payoff phobia terrain-walk bloodied-fury death-restoration berserk shielded-mind evasion relentless-pursuit bound marking-light guarded-stance undead-fortitude kill-denial disarm exploiter] [same-cell unoffered: delayed-brand] [same-seat rejected: noxious-aura:body-verdict warded-mending:body-verdict gaze-aura:body-verdict] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path homebrew
[reskin] done: "Pumpkin King" — donor skirmisher-8-hurler, CR 8
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
```

---

## r3-02-pumpkin-king

## 02. Pumpkin King — CR 8

**Input:** `name: The Pumpkin King | lord of the harvest fields, a pumpkin-headed scarecrow with a great scythe and creeping vines`
**Donor:** brute-5 -> CR 8
**Signature:** library

### Block
```
Pumpkin King

Large Plant, Neutral

AC 15
Initiative -1 (9)

HP 153 (18d10 + 54)

Speed 40 ft., Climb 40 ft.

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
+6
CHA
18
+4
+4

Skills Athletics +8, Perception +5

Immunities Fire

Senses Passive Perception 15

Languages Common

CR 8 (XP 3,900; PB +3)

Traits

Rooted Stalker. While the pumpkin king is on a field or natural ground, difficult terrain of that kind costs it no extra movement, it moves across it without leaving a trace, and it has Advantage on checks to hide among crops or stalks when it holds still.

Actions

Multiattack. The pumpkin king makes two Scythe attacks. It can replace one attack with a use of Harvest Root.

Scythe. Melee Attack Roll: +8, reach 10 ft. 16 (2d10 + 5) Slashing damage plus 11 (2d10) Fire damage.

Harvest Root. Strength Saving Throw: DC 15, one creature within 30 feet. Failure: The target has the Restrained condition until the end of its next turn.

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
[route] brute type=Plant mechanics=snare, grapple — casts: the call reads no worked magic here | hold_shape: reach on the GM's own words "creeping vines" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute: ✓ ("a pumpkin-headed scarecrow with a great ") | brute: no line key in the words — the model's read of its quote | bane refused: the words carry no weakness clause and the call did not claim one, so "fire" is a guess from what the creature is, not the GM's ask
[concept] name: "Pumpkin King" — the Name field, beside a description; the field is the fact, the call is not asked
[concept] resolve: archetype=brute type=Plant typeFrom=the route call themes=verdant/terror mind=sapient style=— energy=Fire mix=both identity=✓ lore=✓
[concept] name: provided "Pumpkin King"
[concept] mechanics: snare, grapple
[concept] signature elements: great reaping scythe [object] | creeping vines that bind and drag [behavior] | carved, firelit pumpkin head [body]
[concept] identity: The Pumpkin King strides in with its great scythe laid across the field, hobbling the nearest foe with creeping vines before the first cut; each round thereafter it works the scythe in wide, slow arcs while its vines drag victims down and bind their reach, fighting methodically and never hurrying. It is proud and theatrical, roaring at the rows as though they are an audience, and it does not flee — it retreats only as far as the next row of ground it can seed, fighting to the last hollow rind. The body that carries this is grown, not worn: a scarecrow frame of netted vines and tottering pole-work crowned by a carved, firelit gourd, and it speaks in a rattling harvest voice that demands tribute.
[concept] lore: On the night the last sheaf falls, the fields' watching scarecrow takes root in its own stakes and rises as the Pumpkin King, come to collect the harvest the farmers forgot to give — their firstfruits, their fingers, or their names.
[reskin] mind tier: INT 6 -> 10 — the call read this creature as ordinary at CR 8
[reskin] mind tier: WIS 10 -> 15 — the call read this creature as capable at CR 8
[reskin] mind tier: CHA 6 -> 18 — the call read this creature as formidable at CR 8
[reskin] donor: brute-5 -> CR 8
[reskin] seats: action <- "creeping vines that bind and drag" | trait <- "great reaping scythe"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] ranged row off: Ranged Attack — this body is not a thrower, a caster, artillery, or a giant, and the concept claims no ranged mode (print: a claw-and-bite body has no ranged row)
[reskin] named parts: Scythe (slot) — the user's words, the engine's numbers
[reskin] energy rides the named weapon: "Scythe" is a scythe, so the blow stays Slashing and Fire rides it rather than folding into the blow (print: 11 of 53 weapon rows carry an energy rider)
[reskin] named parts landed: 1 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline by rule: "the pumpkin king" — the call answered "the pumpkin king" (kind), which the name does not support
[reskin] inline form: "the pumpkin king" — the model's own reading of the name
[reskin] the sheet's declared ask: snare — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "The Pumpkin King — lord of the harvest fields" -> has (descriptive), head | "a pumpkin-headed scarecrow with a great scythe and creeping vines" -> has (descriptive)
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (1 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "The Pumpkin King drives its scythe into the earth and the field answer" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The Pumpkin King roots itself in the soil of any field or natural grou" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 35 of 35 answered; not true of this body: shield-bash, active-toll, random-ray, spew, herd, zone, zone-seed, shell-withdraw, rally, coating, absorption, bloodied-burst, resonant-body, adhesive, aberrant-ground, faultless-tracker, web-walker, noxious-aura, uncanny-sense, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, death-burst, life-drain
[reskin] signature idea (action): "The Pumpkin King drives its scythe into the earth and the field answers: creeping vines erupt beneath a creature it can see, wrapping its legs. On a failed Strength saving throw the target is Restrained, and while Restrained this way it is dragged along behind the King as it strides; the target may repeat the save at the end of each of its turns, and the King can only drag one creature so bound at" [action/save/condition] [family: drag] — menu: trample, thrown-burst, hook-drag, ground-burst, escalating-dread, terror-pulse, push-prone, thrown-burst-seed, drain, wind-up, execute, lure, pacify, sensory-strike, reveal (+ shelf: leap, rampage, second-wind, aggro-curse, self-invisibility, focus, answering-strike, affliction, contagion, stunning-strike, charge-push, hook-rider, pounce, charge)
[reskin] composed candidates: none action — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: escalating-dread (save/condition), terror-pulse (save/condition), push-prone (save/condition)
[reskin] keys would have bound: action — execute (harvest)
[reskin] classification handed to the fit call: mechanic=snare, grapple
[reskin] word match declined by the call: hook-drag — the key word does not mean the mechanic here
[reskin] closest refused: action — "hook-drag" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: applies Restrained on a failed save with a repeat save each turn and d)
[reskin] seat answered, but: the call said "The Pumpkin King drives its scythe into the earth and the field answers: creeping vines erupt beneath a creature it can " is carried by "Harvest Root", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: action — the call refused every template for no_fit ("applies Restrained on a failed save with a repeat save each turn and d") and wrote an action instead: "Harvest Root" -> Actions. *Strength Saving Throw*: DC 15, one creature within 30 feet. *Failure:* The target has the Restrained condition until th
[reskin] authored row numbers: "Harvest Root" — the call declared (unanswered) number(s) promised
[reskin] value check: "Harvest Root" EV 14.9 vs floor 14 (one attack of 2) — worth the trade
[reskin] signature authored: no template — the seat wrote it -> Actions/"Harvest Root" ("The Pumpkin King drives its scythe into the earth and the field answers: creeping vines erupt beneath a creature it can see, wrapping its legs. On a failed Stre [authored: the catalog held no shape for it]")
[reskin] signature idea (trait): "The Pumpkin King roots itself in the soil of any field or natural ground: difficult terrain of that kind costs it no extra movement, it moves across it without leaving a trace, and it has advantage on checks to hide among crops or stalks when it holds still — a scarecrow returning to its post." [trait/always/movement] [family: breach] — menu: false-appearance, spider-climb, phobia, terrain-walk, energy-aura, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, marking-light, undead-fortitude, truth-aura, fear-aura, kill-denial (+ shelf: heated-body, weapon-lodge)
[reskin] composed candidates: none trait — the breach family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does movement; leading: spider-climb (always/movement), terrain-walk (always/movement), relentless-pursuit (always/movement)
[reskin] keys would have bound: trait — false-appearance (scarecrow)
[reskin] classification handed to the fit call: mechanic=snare, grapple
[reskin] word match declined by the call: terrain-walk, spider-climb, relentless-pursuit, bound, false-appearance, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, marking-light, undead-fortitude, kill-denial, energy-aura, truth-aura, fear-aura — the key word does not mean the mechanic here
[reskin] closest refused: trait — "terrain-walk" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: roots or vines that grab a creature and hold it in place so it is Grap)
[reskin] seat answered, but: the call said "The Pumpkin King roots itself in the soil of any field or natural ground: difficult terrain of that kind costs it no ext" is carried by "Rooted Stalker", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("roots or vines that grab a creature and hold it in place so it is Grap") and wrote a trait instead: "Rooted Stalker" -> Traits. While the pumpkin king is on a field or natural ground, difficult terrain of that kind costs it no extra movement, it mo
[reskin] authored row numbers: "Rooted Stalker" — the call declared 0 number(s) promised
[reskin] free signature row: "Rooted Stalker" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Rooted Stalker" ("The Pumpkin King roots itself in the soil of any field or natural ground: difficult terrain of that kind costs it no extra movement, it moves across it without  [authored: the catalog held no shape for it]")
[reskin] weapons answered: Scythe = glaive; Creeping Vines = none
[reskin] weapon declared: "Scythe" is a glaive — the call's own answer
[reskin] weapon dice follow the weapon: the GM's "Scythe" is a glaive (d10) — "14 (2d8 + 5)" becomes "16 (2d10 + 5)"
[reskin] speed by concept: added Climb 40 ft. — the concept's movement set decides
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] element immunity: Fire — the call read this creature's energy as Fire and print gives a body of its element immunity to it (Winter Wolf, Hell Hound, Remorhaz: 8 of 8 immune, 0 resistant); its melee rows stay physical
[reskin] element immunity: Fire (merged into the header write)
[reskin] immunities stamped for type: Plant -> Fire
[reskin] name-canon stands down: the path answered homebrew on "lord of the harvest fields, a pumpkin-he" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] multiattack replacement clause: It can replace one attack with a use of Harvest Root.
[reskin] free-row budget by card size: CR 8 sits in band 6-9, where print runs 3-5 rows (p20-p90, Multiattack excluded); this card already carries 1 fixed row(s), so the free-row budget is 2 rather than 1 — the card is thin and can afford more
[reskin] free-row budget: 2 candidate(s) reached the finished sheet, 2 kept (budget 2) — "Harvest Root" [no template], "Rooted Stalker" [no template]
[reskin] 2024 caps: "Rooted Stalker" — a condition or game term shipped lowercase
[reskin] lint: 0 findings
[reskin] element expressed: Harvest Root carries "creeping vines that bind and drag" — "The target has the Restrained condition until the end of its next turn."
[reskin] audit: [Harvest Root: The row is named and themed for cree…ing Throw*: DC 15, one creature within 30 feet.")]
[reskin] audit defect: Actions/"Harvest Root" [model-written] medium undelivered — The row is named and themed for creeping vines that bind and drag, but its text only restrains and never moves the target, so the 'drag' half of the fantasy is absent. — Add a movement clause that pulls or drags the restrained target toward the pumpkin king. (about: "*Strength Saving Throw*: DC 15, one creature within 30 feet.")
[reskin] clause unresolved: "Harvest Root" carries "The Pumpkin King drives its scythe into the earth and th", which matches no clause on the sheet — no coverage credit by id
[reskin] clause unresolved: "Rooted Stalker" carries "The pumpkin king roots itself in the soil of any field o", which matches no clause on the sheet — no coverage credit by id
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 2 expressed, 0 decoration, 2 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] done: "Pumpkin King" — donor brute-5, CR 8
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
```

---

## r3-03-toll-gate-enforcer

## 03. Toll-Gate Enforcer — CR 5

**Input:** `a dock enforcer with a lead pipe`
**Donor:** defender-5 -> CR 5
**Signature:** dropped

### Block
```
Toll-Gate Enforcer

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

Traits

Bloodied Fury. While Bloodied, the toll-gate enforcer has Advantage on attack rolls.

Actions

Multiattack. The toll-gate enforcer makes three Pipe attacks. It can replace one attack with a use of Shield Bash.

Pipe. Melee Attack Roll: +7, reach 5 ft. 13 (2d8 + 4) Bludgeoning damage.

Shield Bash. Strength Saving Throw: DC 15, one creature within 5 feet that the toll-gate enforcer can see. Failure: 9 (2d4 + 4) Bludgeoning damage. If the target is a Medium or smaller creature, it has the Prone condition.

Reactions

Riposte. Trigger: A creature within 5 feet of the toll-gate enforcer misses it with a melee attack roll. Response: The toll-gate enforcer makes one Pipe attack against that creature.

Parry. Trigger: The toll-gate enforcer is hit by a melee attack roll while holding a weapon. Response: The toll-gate enforcer adds 3 to its AC against that attack, possibly causing it to miss.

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
    at saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796102592001:1762:30)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796102592001:1587:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796102592001:664:5)
!! [ENRICHMENT] Failed to enrich Pumpkin King: TypeError: Failed to fetch
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs:246:26)
    at enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs:303:26)
    at saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796102592001:1762:30)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796102592001:1587:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796102592001:664:5)
[path] class_npc — class fighter — "enforcer" (call)
[route] defender type=Humanoid mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | defender: ✓ ("a dock enforcer with a lead pipe") | defender: no line key in the words — the model's read of its quote
[concept] resolve: archetype=defender type=Humanoid typeFrom=the route call themes=armed/grasping mind=sapient style=— energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: a dock enforcer holding a toll-gate with a lead pipe [behavior] | the heavy lead pipe [object] | iron-shielded brute holding the line [body]
[concept] identity: The enforcer plants itself across the dock's mouth, shield high and lead pipe cocked, and opens by letting an intruder commit — then swings for the knee and the ledge, punishing any body that tries to slip past. Every round it holds that line, shoving, tripping, and cracking the pipe across hands and skulls, and it fights to the death once the gate is behind it because retreat is the one order it will not follow.
[concept] lore: A guild or syndicate hires a dock enforcer to guard the pier's toll-gate, and the man carries a lead pipe because it hurts without spilling the cargo; he wants the cut of every crate that crosses the boards and a reputation that makes the next crew pay without a fight.
[reskin] [path] class body: the fighter stands on the Gladiator — the class's own print block, nearest CR 5
[reskin] print canon defenses: HP 78 -> 112, AC 19 -> 16 — the Gladiator's at its own CR (a kobold sat at 21 HP where print is 7, critic form-ten 2026-10-01)
[reskin] print canon armor: 16 (studded leather, shield) — print's Gear line; the 2014 sheet prints it (the Goblin Boss wore "splint", canaries 2026-10-12)
[reskin] print canon array: STR 18, DEX 15, CON 16, INT 10, WIS 12, CHA 15 — the Gladiator's at its own CR; attack +6 -> +7, DC 15 (print's)
[reskin] donor: defender-5 -> CR 5
[reskin] row gated out: Guard Aura (aura) — the concept did not claim this mechanic
[reskin] seats: action <- "a dock enforcer holding a toll-gate with a lead pipe" | trait <- "the heavy lead pipe"
[reskin] [path] decides: class_npc on the Gladiator · class fighter (the matcher would have said homebrew)
[reskin] print canon: "a dock enforcer with a lead pipe" heads on the Gladiator — print's rows ride along; the seat stays
[reskin] class kit: fighter — "enforcer": Riposte (riposte)
[reskin] inline declared: "the toll-gate enforcer" — the call's own answer (kind), built from the name
[reskin] inline form: "the toll-gate enforcer" — the model's own reading of the name
[reskin] the sheet's declared ask: none — the route call named no mechanic
[reskin] lacks asked: nothing taken away
[reskin] the clause is its own quote: trigger "at_will" stands on "a dock enforcer with a lead pipe" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "a dock enforcer with a lead pipe" -> has (mechanical) [asked: at_will/condition] [askMechanic: escalate]
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause; the call rolls unanchored as before
[reskin] idea unanchored: action — "When the enforcer hits a creature that is Prone or Frightened, the tar" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The enforcer's lead pipe is so heavy that any creature that misses it " names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 27 of 27 answered; not true of this body: seal, active-toll, random-ray, herd, shell-withdraw, rally, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, aberrant-ground, faultless-tracker, web-walker, uncanny-sense, marking-light, sealed-body, warded-mending, mimicry, gaze-aura, kill-denial, hook-rider, life-drain
[reskin] menu pruned: action — snap-shot (the sheet cannot render them)
[reskin] signature idea (action): "When the enforcer hits a creature that is Prone or Frightened, the target must make a Constitution saving throw. On a failure, its speed is halved and it has disadvantage on attack rolls until the end of its next turn, as the pipe cracks across its knee and pins it to the boards." [rider/on_hit/condition] [family: payoff] — menu: stunning-strike, charge-push, pounce, bolt-restrain, bolt-mark (+ shelf: throw-retrieve, shield-bash, ground-burst, terror-pulse, slow-bolt, disarm, push-prone, curse-debt, reveal, wind-up, lure, pacify, escalating-dread, sensory-strike, patient-defense, lay-on-hands, second-wind, aggro-curse, self-invisibility)
[reskin] lead by this seat's own clause: action — "escalate" from the clause this seat serves, not the sheet's "none"
[reskin] composed candidates on the menu: action — composed:payoff:condition (the payoff family's options, built before the call looks)
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does condition; leading: stunning-strike (on_hit/condition), pounce (on_hit/condition), bolt-restrain (on_hit/condition)
[reskin] classification handed to the fit call: shape=condition when=at_will
[reskin] word match declined by the call: pounce, bolt-restrain, bolt-mark, charge-push, composed:payoff:condition, pacify, sensory-strike, curse-debt — the key word does not mean the mechanic here
[reskin] closest refused: action — "stunning-strike" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: a conditional save that halves the target's speed and gives it disadva)
[reskin] clause already answered: "a dock enforcer with a lead pipe" is carried by "Belt Cut" — the seat read the sheet and declined to write a second row for it
[reskin] seat authored nothing: action — the call was asked to write an action for "When the enforcer hits a creature that is Prone or Frightened, the tar" and wrote no row of that kind (refused: "Belt Cut" — a strike says what the failed save costs: a condition, a forced movement, or a curse)
[reskin] seat asked again: action — the first answer was refused ("Belt Cut" — a strike says what the failed save costs: a condition, a forced movement, or a curse); asking once more with the reason
[reskin] clause already answered: "a dock enforcer with a lead pipe" is carried by "Belt Cut" — the seat read the sheet and declined to write a second row for it
[reskin] row refused — the name is taken: "Belt Cut" collides with a row on this sheet and there is no other name for it (it carries no template name); the engine will not mint one
[reskin] strike not landed — the name is taken: "Belt Cut" already names a row on this sheet and a strike carries no template name to fall back on; the seat is asked again rather than shipping two rows with one name
[reskin] seat authored nothing: action — the call was asked to write an action for "When the enforcer hits a creature that is Prone or Frightened, the tar" and wrote no row of that kind
[reskin] seat refused twice: action — first: "Belt Cut" — a strike says what the failed save costs: a condition, a forced movement, or ; second: you wrote no row of the kind asked for (an action); the seat stays empty
[reskin] the declared ask's own template lands: action — the sheet's declared ask is "escalate", the seat that carries it ended with no row, and "wind-up" answers that mechanic and was not declined as a word mismatch (owner's R4)
[reskin] signature miss: action — "wind-up" quotes nothing the GM typed, matches no key-table verb, and the call named none of this creature's own elements for it: decoration, not a signature
[reskin] signature seat empty — no template held the idea and the seat wrote no row; nothing stands in (owner, 2026-11-23)
[reskin] trait gated by AC: "guarded-stance" is off the menu — AC 16 already beats print's 15 at CR 5, and print ships no persistent Disadvantage-to-be-hit trait (0 of 329)
[reskin] menu pruned: trait — guarded-stance (the sheet cannot render them)
[reskin] signature idea (trait): "The enforcer's lead pipe is so heavy that any creature that misses it with a melee attack while within reach must succeed on a Strength saving throw or have its weapon knocked from its grasp, clattering to the ground. The enforcer can then use its reaction to make a Pipe attack against that creature." [trait/on_being_hit/condition] [family: body-reaction] — menu: weapon-lodge (+ shelf: phobia, terrain-walk, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura)
[reskin] lead by this seat's own clause: trait — "escalate" from the clause this seat serves, not the sheet's "none"
[reskin] verb gate stands down: trait — no template shares a verb, but a template declaring the mechanic the GM asked for (escalate): bloodied-fury, blood-frenzy, berserk; the declared data is the warrant and the call is worth making
[reskin] composed candidates on the menu: trait — composed:body-reaction:condition:t0:poisoned, composed:body-reaction:condition:t0:deafened, composed:body-reaction:condition:t1:poisoned, composed:body-reaction:condition:t1:deafened, composed:body-reaction:condition:t2:poisoned, composed:body-reaction:condition:t2:deafened (the body-reaction family's options, built before the call looks)
[reskin] menu ordered by the idea's stamps: trait — idea fires on_being_hit/does condition; leading: composed:body-reaction:condition:t0:poisoned (on_being_hit/condition), composed:body-reaction:condition:t0:deafened (on_being_hit/condition), composed:body-reaction:condition:t1:poisoned (on_being_hit/condition)
[reskin] classification handed to the fit call: shape=condition when=at_will
[reskin] closest refused: trait — "composed:body-reaction:condition:t0:deaf" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: forces a Strength save or the attacker drops its weapon, then a Pipe s)
[reskin] seat answered, but: the call said "The enforcer's lead pipe is so heavy that any creature that misses it with a melee attack while within reach must succee" is carried by "Disarming Weight", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: trait — the call was asked to write a trait for "The enforcer's lead pipe is so heavy that any creature that misses it " and wrote no row of that kind (refused: "Disarming Weight" — a reaction's save deals no damage here, so say what the target suffers as a condition or a forced movement, or write the response with no save)
[reskin] seat asked again: trait — the first answer was refused ("Disarming Weight" — a reaction's save deals no damage here, so say what the target suffers as a condition or ); asking once more with the reason
[reskin] seat answered, but: the call said "The enforcer's lead pipe is so heavy that any creature that misses it with a melee attack while within reach must succee" is carried by "Disarming Weight", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: trait — the call was asked to write a trait for "The enforcer's lead pipe is so heavy that any creature that misses it " and wrote no row of that kind (refused: "Disarming Weight" — the response writes a saving throw as prose — put it in the "save" object (stat, target, condition, movement, success — a Reaction's save hands out a condition or a forced movement and deals NO damage) and the engine renders it after "Response", as print does)
[reskin] seat refused twice: trait — first: "Disarming Weight" — a reaction's save deals no damage here, so say what the target suffer; second: "Disarming Weight" — the response writes a saving throw as prose — put it in the "save" ob; the seat stays empty
[reskin] the declared ask's own template lands: trait — the sheet's declared ask is "escalate", the seat that carries it ended with no row, and "bloodied-fury" answers that mechanic and was not declined as a word mismatch (owner's R4)
[reskin] pick kept on the GM's own words: trait — "bloodied-fury" has no key-table verb, but the call quotes "a dock enforcer with a lead pipe" from the description
[reskin] signature template (trait): bloodied-fury -> Traits/"Lead Pipe Sweep" ("The idea is a STR save or drop your weapon, plus a Pipe attack — a save-gated di [shape fit, no verb match]")
[reskin] one mechanic, one name: Traits/"Lead Pipe Sweep" -> "Bloodied Fury" — this row is bloodied-fury and does what every bloodied-fury row does; a bespoke name would promise more than the text delivers
[reskin] sort: "a dock enforcer with a lead pipe" — needs a row (dock enforcer identity and lead pipe weapon not represented)
[reskin] repair: 1 clause(s) with no row — "a dock enforcer with a lead pipe"; one targeted call with the sheet as context
[reskin] repair answer: attacks 0, saves 0, traits 0, reactions 0, answered [{"clause":"a dock enforcer with a lead pipe","row":"Pipe"}], unplaced []
[reskin] clause already answered: "a dock enforcer with a lead pipe" is carried by "Pipe" in different words — the call read the sheet and declined to answer it twice
[reskin] repair: the answer held no rows — the clauses stay unplaced
[reskin] weapons answered: Pipe = mace (lead pipe); Ledger = none
[reskin] weapon declared: "Pipe" is a mace — the call's own answer
[reskin] weapon dice follow the weapon: "Pipe" is a mace (d6) — "17 (3d8 + 4)" becomes "18 (4d6 + 4)", print's rule of keeping the die and scaling the count
[reskin] print canon type: the call answered type_source=user for humanoid, but the GM's words do not name it — the Gladiator's own type stands
[reskin] print canon alignment: Lawful Neutral -> Neutral — the Gladiator's (the Kobold printed Chaotic Neutral — the critic's second species read)
[reskin] print canon yields: "Pipe" keeps its name — its name is the GM's own words; the Gladiator's Spear does not replace the GM's weapon
[reskin] print canon rows: Ledger leave — the Gladiator has one melee row (Pipe), and Multiattack reads print's
[reskin] print canon multiattack: "the toll-gate enforcer makes three Spear attacks. It can replace one attack with a use of Shield Bash." — the Gladiator's own
[reskin] print canon saves: proficient in STR, DEX, CON, WIS — the Gladiator's own set, at this sheet's stats and PB 3 (changed DEX, WIS)
[reskin] print canon skills: "Athletics +7, Perception +4" -> "Athletics +10, Performance +5" — the Gladiator's own skills, each derived from this sheet's stat and PB
[reskin] print canon row: Actions/Shield Bash — the Gladiator's own
[reskin] print canon row: Reactions/Parry — the Gladiator's own
[reskin] multiattack reconciled: "Spear" is no row on this sheet — the Multiattack cites "Pipe" instead
[reskin] dead name still carried — "Shield Bash" names a row that is still on the sheet; no sweep
[reskin] final price: print's Multiattack: the round ran 54 against the card's 40 — the attack rows re-solve at 78% (3 attacks off one row after a supersede)
[reskin] free-row budget by card size: CR 5 sits in band 3-5, where print runs 2-5 rows (p20-p90, Multiattack excluded); this card already carries 5 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] ask vs row ok: "a dock enforcer with a lead pipe" -> "Pipe" — trigger at_will
[reskin] lint: 0 findings
audit finding below confidence gate: Bloodied Fury A dock enforcer with a lead pipe has no fury mechanic tied to its fiction, and the trait grants nothing when the enforcer is at full strength, leaving the creature's listed Performance and shield elements unexpressed — the passive contributes no identity to the statblock's story.
[reskin] audit: [Shield Bash: The shield bash is a save-based effec…hin 5 feet that the toll-gate enforcer can see.")]
[reskin] audit defect: Actions/"Shield Bash" [print] medium open_ended — The shield bash is a save-based effect with no stated action cost or timing hook tying it to a use, so a GM cannot tell whether it is an action, part of Multiattack, or a reaction — the Multiattack row's 'replace one attack with a use of Shield Bash' is the only timing and this entry never states it. — State in the entry that it resolves as part of an attack or action, matching how Multiattack consumes it. (about: "*Strength Saving Throw*: DC 15, one creature within 5 feet that the toll-gate enforcer can see.")
[reskin] seed share: 0 of 2 signature row(s) came from a seed — the sameness metric
[reskin] clause id by substring: "Riposte" carries "enforcer" which is not a whole clause — the seat surgery cut it; resolved to cl_6ydknv
[reskin] [gap] a conditional save that halves the target's speed and gives it disadvantage on attack rolls — "When the enforcer hits a creature that is Prone or Frightened, the target must make a Constitution saving throw. On a failure, its speed is halved and it has disadvantage on attack rolls until the end of its next turn, as the pipe cracks across its knee and pins it to the boards." — Toll-Gate Enforcer [seat: action [rider/on_hit/condition]] (closest offered: stunning-strike) [effect: condition] [menu: stunning-strike pounce bolt-restrain bolt-mark composed:payoff:condition charge-push pacify sensory-strike curse-debt] [same-cell unoffered: affliction contagion life-drain snatch] [same-seat rejected: affliction:role contagion:role hook-rider:body-verdict isolation:role life-drain:body-verdict snatch:role bolt-drag:role charge:role] [row dropped]
[reskin] [gap] forces a Strength save or the attacker drops its weapon, then a Pipe strike — "The enforcer's lead pipe is so heavy that any creature that misses it with a melee attack while within reach must succeed on a Strength saving throw or have its weapon knocked from its grasp, clattering to the ground. The enforcer can then use its reaction to make a Pipe attack against that creature." — Toll-Gate Enforcer [seat: trait [trait/on_being_hit/condition]] (closest offered: composed:body-reaction:condition:t0:deaf — NOT ON THE MENU) [effect: condition] [menu: composed:body-reaction:condition:t0:poisoned composed:body-reaction:condition:t0:deafened composed:body-reaction:condition:t1:poisoned composed:body-reaction:condition:t1:deafened composed:body-reaction:condition:t2:poisoned composed:body-reaction:condition:t2:deafened weapon-lodge] [same-cell unoffered: none] [same-seat rejected: heated-body:deny-type absorption:body-verdict bloodied-burst:body-verdict resonant-body:body-verdict] [row dropped]
[reskin] signature outcome: 2 of 2 accepted signature pick(s) never reached the sheet — 2x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 2 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 2 of 2 (2x the call named no template for the pick) · path class_npc
[reskin] done: "Toll-Gate Enforcer" — donor defender-5, CR 5
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[judge] 1 request(s): 1 yes, 0 part, 0 no
[judge] "a dock enforcer with a lead pipe" — yes (Pipe) [engine: answered (Pipe)]
```

---

## r3-04-furrow-reaper

## 04. Furrow Reaper — CR 7

**Input:** `a reaper with a scythe that drags the dying down into the earth`
**Donor:** brute-5-grappler -> CR 7
**Signature:** library

### Block
```
Furrow Reaper

Medium Undead, Neutral Evil

AC 14
Initiative -1 (9)

HP 135 (18d8 + 54)

Speed 30 ft., Burrow 30 ft.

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
+3
CHA
18
+4
+4

Skills Athletics +7, Perception +7

Immunities Poison; Exhaustion, Poisoned

Senses darkvision 60 ft.; Passive Perception 17

Languages Common plus the languages it knew in life

CR 7 (XP 2,900; PB +3)

Traits

Earth Glide. The reaper can burrow through nonmagical, unworked earth and stone. While doing so, the reaper doesn't disturb the material it moves through.

Actions

Multiattack. The reaper makes two Scythe attacks. It can replace one attack with a use of Hooking Drag.

Scythe. Melee Attack Roll: +7, reach 5 ft. 14 (3d6 + 4) Slashing damage plus 10 (3d6) Necrotic damage.

Hooking Drag. Strength Saving Throw: DC 14, one creature within 30 feet. Failure: The target is pulled up to 25 feet straight toward the reaper by the scythe's hook and has the Grappled condition (escape DC 15).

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
[route] brute-grappler type=Undead mechanics=grapple, engulf — casts: the call reads no worked magic here | hold_shape: reach on the GM's own words "a scythe that drags the dying down into " | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-grappler: ✓ ("drags the dying down into the earth") | brute-grappler: no line key in the words — the model's read of its quote
[concept] resolve: archetype=brute type=Undead typeFrom=the route call themes=grave/grasping mind=sapient style=grappler energy=Necrotic mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: grapple, engulf
[concept] signature elements: dragging the dying down into the earth [behavior] | the scythe that hooks and hauls [object] | a body of grave-soil and root [body]
[concept] identity: The reaper opens by sweeping its scythe in a wide, low arc that leaves a bleeding wound and hooks the victim toward it, then plants a heel and drags the dying down through the soil as if the earth were a grave it is digging in reverse. Each round it uses its scythe like a shepherd's crook — pinning, hauling, and herding the wounded toward open earth — and once it has a bleeding target in reach it refuses to let go, drawing them under while it parries with the haft. It fights to the death and calmly, treating the battlefield as a harvest: it ignores the healthy, marks the hurt, and never abandons a body it has begun to pull under.
[concept] lore: A reaper is what rises from ground where the unburied dead were tilled into the soil — a harvest-hand of the grave that drags the dying beneath the earth to take their place in the furrow and be raised again as more of its kind.
[reskin] mind tier: INT 4 -> 15 — the call read this creature as capable at CR 7
[reskin] mind tier: WIS 10 -> 18 — the call read this creature as formidable at CR 7
[reskin] mind tier: CHA 4 -> 18 — the call read this creature as formidable at CR 7
[reskin] donor: brute-5-grappler -> CR 7
[reskin] seats: action <- "dragging the dying down into the earth" | trait <- "the scythe that hooks and hauls"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] engulf engine: Entomb — the body's own verb
[reskin] named parts: Scythe (slot) — the user's words, the engine's numbers
[reskin] energy rides the named weapon: "Scythe" is a scythe, so the blow stays Slashing and Necrotic rides it rather than folding into the blow (print: 11 of 53 weapon rows carry an energy rider)
[reskin] named parts landed: 1 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the reaper" — the call's own answer (kind), built from the name
[reskin] inline form: "the reaper" — the model's own reading of the name
[reskin] the sheet's declared ask: grapple — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] the clause is its own quote: trigger "at_will" stands on "drags the dying down into the earth" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "a reaper with a scythe" -> has (descriptive), head | "drags the dying down into the earth" -> has (mechanical) [asked: at_will/condition] [askMechanic: grapple]
[reskin] open asks handed to the idea call: "drags the dying down into the earth" [grapple]
[reskin] idea anchored: action — "When the reaper hits a creature with its Scythe, the blade's hook catc" answers the GM's "drags the dying down into the earth"
[reskin] idea unanchored: trait — "The Furrow Reaper can burrow through solid earth and stone, leaving no" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 33 of 33 answered; not true of this body: shield-bash, active-toll, random-ray, spew, herd, shell-withdraw, rally, coating, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, death-burst
[reskin] engulf engine withheld: Bonus Actions/"Entomb" leaves — the route call read this creature's hold as reach, not contain; the grapple stands and citations of the row are swept
[reskin] pick: "drags the dying down into the earth" — hook-drag (partial); not acted on: called partial, not exact — missing: not tied to the dying or to dragging them underground; it's a pull with Grappled, not earth-dragging
[reskin] menu: taste stands down — action answers the GM's "drags the dying down into the earth", so role and style do not filter the menu (legality still does); 9 template(s) offered
[reskin] menu pruned: action — push-prone, exploiter (the sheet cannot render them)
[reskin] signature idea (action): "When the reaper hits a creature with its Scythe, the blade's hook catches the wound and hauls the target toward it — the target must succeed on a Strength saving throw or be pulled to a space of the reaper's choice within its reach and have the Grappled condition (escape DC equal to the reaper's grapple DC). While Grappled this way the target takes Necrotic damage at the start of each of its turns" [rider/on_hit/condition] [family: payoff] — menu: affliction, contagion, stunning-strike, charge-push, hook-rider, pounce, life-drain, isolation, charge (+ shelf: condition-payoff, hook-drag, ground-burst, burrow-ambush, escalating-dread, terror-pulse, thrown-burst-seed, drain, wind-up, thrown-burst, reel, execute, lure, pull-through, obstacle-pull, pacify, slow-bolt, sensory-strike, disarm, delayed-brand, curse-debt, reveal, blighted-ground, second-wind, aggro-curse, self-invisibility, focus, rampage, patient-defense, lay-on-hands, feint-slip, answering-strike, riposte)
[reskin] composed candidates on the menu: action — composed:payoff:condition (the payoff family's options, built before the call looks)
[reskin] declared mechanic leads the menu: action — grapple: hook-rider, hook-drag, reel
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does condition; leading: hook-rider (on_hit/movement), hook-drag (save/movement), reel (save/movement)
[reskin] keys would have bound: action — hook-rider (drag, drags)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=condition when=at_will
[reskin] word match declined by the call: affliction, contagion, stunning-strike, pounce, life-drain, composed:payoff:condition, hook-rider, reel, obstacle-pull — the key word does not mean the mechanic here
[reskin] closest refused: action — "hook-drag" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: applies Grappled with a Strength save and deals recurring Necrotic dam)
[reskin] seat answered, but: the call said "drags the dying down into the earth" is carried by "Entomb", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: action — the call was asked to write an action for "When the reaper hits a creature with its Scythe, the blade's hook catc" and wrote no row of that kind
[reskin] seat asked again: action — the first answer was refused (you wrote no row of the kind asked for (an action)); asking once more with the reason
[reskin] seat authoring refused: action — the authored row re-imposes Grappled, which this sheet's own attack row already applies; that fiction belongs in the attack's rider and the nearest template stands in
[reskin] seat refused twice: action — first: you wrote no row of the kind asked for (an action); second: the row re-imposes a condition this sheet's own attack already applies; the seat stays empty
[reskin] the declared ask's own template lands: action — the sheet's declared ask is "grapple", the seat that carries it ended with no row, and "hook-drag" answers that mechanic and was not declined as a word mismatch (owner's R4)
[reskin] value check: "Hooking Drag" EV 13.8 vs floor 13 (one attack of 2) — worth the trade
[reskin] signature template: hook-drag -> Actions/"Hooking Drag" ("The idea is a save-or-grappled drag plus ongoing Necrotic damage at the start of [verb: drag:concept, hook:idea, grapple:idea, pull:idea, haul:idea]")
[reskin] keys spent by the action: drag
[reskin] signature idea (trait): "The Furrow Reaper can burrow through solid earth and stone, leaving no tunnel, and while it does so the ground above roils — a creature standing on ground the reaper passes beneath must succeed on a Dexterity saving throw or be knocked Prone and Grappled as soil closes around its legs." [trait/always/movement] [family: breach] — menu: phobia, terrain-walk, aberrant-ground, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, earth-glide, tunneler, berserk, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura, kill-denial (+ shelf: weapon-lodge)
[reskin] composed candidates: none trait — the breach family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does movement; leading: terrain-walk (always/movement), aberrant-ground (always/movement), earth-glide (always/movement)
[reskin] keys would have bound: trait — earth-glide (earth)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=condition when=at_will
[reskin] word match declined by the call: terrain-walk, tunneler, kill-denial — the key word does not mean the mechanic here
[reskin] signature template (trait): earth-glide -> Traits/"Earth Glide" ("The reaper burrows through earth and stone leaving no tunnel — the ground it pas [verb: earth:concept, stone:idea]")
[reskin] sort: "drags the dying down into the earth" — needs a row (nothing pulls dying creatures underground)
[reskin] pick at the catch-up point: "drags the dying down into the earth" -> hook-drag (partial) — not placed: the template is already on the sheet; the request goes to the catch-up call
[reskin] repair: 1 clause(s) with no row — "drags the dying down into the earth"; one targeted call with the sheet as context
[reskin] authored trait refused: "Grave Claim" — a trait is not a save — the save form takes stat, target and effect as fields and the engine renders the sentence; the clause folds to description
[reskin] repair answer: attacks 0, saves 0, traits 0, reactions 0, answered [], unplaced ["description:drags the dying down into the earth"]
[reskin] clause answered in prose: "drags the dying down into the earth" — the call read the sheet and judged it description, not a row; the words reach the description instead
[reskin] repair: the answer held no rows — the clauses stay unplaced
[reskin] weapons answered: Scythe = greatsword
[reskin] weapon declared: "Scythe" is a greatsword — the call's own answer
[reskin] weapon dice follow the weapon: the GM's "Scythe" is a greatsword (d6) — "13 (2d8 + 4)" becomes "14 (3d6 + 4)"
[reskin] languages by mind: "None" -> "Common plus the languages it knew in life" (sapient)
[reskin] immunities stamped for type: Undead -> Poison; Exhaustion, Poisoned
[reskin] name-canon stands down: the path answered homebrew on "a reaper with a scythe that drags the dy" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] multiattack replacement clause: It can replace one attack with a use of Hooking Drag.
[reskin] row binds its clause: "Hooking Drag" answers "drags the dying down into the earth" — the keys it matched came from that clause, so the coverage credit has a receipt
[reskin] row binds its clause: "Earth Glide" answers "drags the dying down into the earth" — the keys it matched came from that clause, so the coverage credit has a receipt
[reskin] ask vs row ok: "drags the dying down into the earth" -> "Hooking Drag" — trigger at_will
[reskin] lint: 0 findings
[reskin] audit: [Hooking Drag: The pull drags the target up to 25 f…out: "has the Grappled condition (escape DC 14)"), Hooking Drag: The fiction asks for the dying being…straight toward the reaper by the scythe's hook"), Scythe: The reaper is built around dragging the dy…echanic. (about: "plus 10 (3d6) Necrotic damage")]
[reskin] audit defect: Actions/"Hooking Drag" [catalog] medium untrackable — The pull drags the target up to 25 feet toward the reaper from up to 30 feet away, but nothing prevents the target from being pulled directly into or through the reaper's own space or into the ground the reaper burrows through, and the grapple's reach is undefined once the target is dragged adjacent. — State where the target ends up relative to the reaper (e.g. 'into an unoccupied space within 5 feet of the reaper') so the pull has a defined landing. (about: "has the Grappled condition (escape DC 14)")
[reskin] audit defect: Actions/"Hooking Drag" [catalog] high undelivered — The fiction asks for the dying being dragged down into the earth, but the drag only closes distance on the surface; the creature's Burrow Speed and Earth Glide are never used to pull a target under, so the signature 'drags the dying down into the earth' premise is not delivered by any row. — Add a clause letting the reaper drag a Grappled target down through the earth (e.g. moving the grapple underground) so the drag matches the creature's earth-glide identity. (about: "The target is pulled up to 25 feet straight toward the reaper by the scythe's hook")
[reskin] audit defect: Actions/"Scythe" [model-written] medium weak — The reaper is built around dragging the dying down but nothing in its kit interacts with a creature at 0 HP or dying; the scythe is a plain damage attack with no reaping payload or finish-the-dying rider. — Add a rider tied to bringing a creature to 0 HP or to downed targets so the 'reaper' name and scythe carry a mechanic. (about: "plus 10 (3d6) Necrotic damage")
[reskin] seed share: 0 of 2 signature row(s) came from a seed — the sameness metric
[reskin] [gap] applies Grappled with a Strength save and deals recurring Necrotic damage each turn to the held creature — "When the reaper hits a creature with its Scythe, the blade's hook catches the wound and hauls the target toward it — the target must succeed on a Strength saving throw or be pulled to a space of the reaper's choice within its reach and have the Grappled condition (escape DC equal to the reaper's grapple DC). While Grappled this way the target takes Necrotic damage at the start of each of its turns" — Furrow Reaper [seat: action [rider/on_hit/condition]] (closest offered: hook-drag) [effect: condition] [menu: hook-rider hook-drag reel affliction contagion stunning-strike pounce life-drain composed:payoff:condition charge-push isolation charge obstacle-pull thrown-burst-seed thrown-burst disarm rampage] [same-cell unoffered: snatch bolt-restrain bolt-mark] [same-seat rejected: snatch:movement bolt-restrain:role bolt-drag:role bolt-mark:role] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 2 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path homebrew
[reskin] record reconciled: "Scythe" no longer imposes Grappled, Restrained — the clause left, so the record goes with it
[reskin] record reconciled: "Hooking Drag" keeps Grappled and drops Restrained — only those clauses left
[reskin] escape dc: Hooking Drag → DC 15 (8 + PB + STR; a late row wore another number)
[reskin] done: "Furrow Reaper" — donor brute-5-grappler, CR 7
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[judge] 1 request(s): 0 yes, 0 part, 1 no
[judge] "drags the dying down into the earth" — no — missing: Nothing drags the dying down into the earth; Hooking Drag only pulls a creature toward the reaper, and Earth Glide only moves the reaper through earth. [engine: answered (Hooking Drag)]
```

---

## r3-05-headsman-of-hollow-court

## 05. Headsman of Hollow Court — CR 6

**Input:** `an executioner with a headsman's axe who seizes prisoners`
**Donor:** brute-5-grappler -> CR 6
**Signature:** dropped

### Block
```
Headsman of Hollow Court

Medium Humanoid, Lawful Neutral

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
18
+4
+4

Skills Athletics +7, Perception +5

Senses Passive Perception 15

Languages Common

CR 6 (XP 2,300; PB +3)

Traits

Docket of the Doomed. While the headsman attacks a creature that has the Grappled, Restrained, Prone, or Blinded condition, the headsman's axe attacks score a Critical Hit on a roll of 19 or 20, and it can aim its blow wherever it will.

Actions

Multiattack. The headsman makes two attacks, using Headsman's Axe or Prisoner's Hook in any combination.

Headsman's Axe. Melee Attack Roll: +7, reach 5 ft. 23 (3d12 + 4) Slashing damage, and the headsman has Advantage on its next attack roll against the target before the end of its next turn.

Prisoner's Hook. Melee Attack Roll: +7, reach 5 ft. 22 (4d8 + 4) Piercing damage. If the target is a Large or smaller creature, it has the Grappled condition (escape DC 15).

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
[concept] resolve: archetype=brute type=Humanoid typeFrom=the route call themes=armed/terror mind=sapient style=grappler energy=Necrotic mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: grapple, engulf
[concept] signature elements: seizing prisoners before the killing blow [behavior] | iron hook-hand that clamps and holds [object] | the headsman's axe [object]
[concept] identity: The headsman opens by locking eyes and naming a sentence, then surges forward to seize a prisoner by the collar or throat with an iron hook-hand. Every round after, it drags its quarry toward the raised block and keeps the axe in motion — one hand holding, one hand chopping — treating the fight as a public execution it is performing, not a battle it is trying to win. It never flees bloodied; it toys with the crowd's attention, switching to a fresh prisoner when the last one stops moving.
[concept] lore: A condemned headsman who kept taking sentences into their own hands after the law abandoned the scaffold, it now wanders the roads collecting 'prisoners' for a tribunal only it can see.
[reskin] energy withheld: Necrotic on a Humanoid with no Necrotic in the concept's own words (fixed phrases read first)
[reskin] mind tier: INT 4 -> 10 — the call read this creature as ordinary at CR 6
[reskin] mind tier: WIS 10 -> 15 — the call read this creature as capable at CR 6
[reskin] mind tier: CHA 4 -> 18 — the call read this creature as formidable at CR 6
[reskin] donor: brute-5-grappler -> CR 6
[reskin] seats: action <- "seizing prisoners before the killing blow" | trait <- "iron hook-hand that clamps and holds"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] engulf engine: Cage — the body's own verb
[reskin] named parts: Headsman's Axe (slot) — the user's words, the engine's numbers
[reskin] named parts landed: 1 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] features: Vex on Headsman's Axe — the feature table, no call
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline by rule: "the headsman" — the call answered "the court" (kind), which the name does not support
[reskin] the sheet's declared ask: grapple — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] the clause is its own quote: trigger "at_will" stands on "an executioner with a headsman's axe" — the call offered no separate quote and needs none (1b)
[reskin] the clause is its own quote: limit "at_will" stands on "an executioner with a headsman's axe" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "an executioner with a headsman's axe" -> has (mechanical) [asked: at_will/at_will/attack] | "seizes prisoners" -> has (mechanical) [asked: on_hit/condition] [askMechanic: grapple]
[reskin] open asks handed to the idea call: "seizes prisoners" [grapple]
[reskin] idea anchored: action — "The headsman lashes out with its iron hook-hand at a creature within r" answers the GM's "seizes prisoners"
[reskin] idea unanchored: trait — "The headsman reads its quarry like a docket: against any creature that" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 29 of 29 answered; not true of this body: shield-bash, active-toll, random-ray, spew, herd, drain, shell-withdraw, rally, coating, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, uncanny-sense, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, death-burst, life-drain
[reskin] engulf engine withheld: Bonus Actions/"Cage" leaves — the route call read this creature's hold as grip, not contain; the grapple stands and citations of the row are swept
[reskin] pick: "seizes prisoners" — none (none); not acted on: no template — missing: no template restrains, grapples, or captures a target; the closest (crushing-hold, drowning-grip) on
[reskin] menu: taste stands down — action answers the GM's "seizes prisoners", so role and style do not filter the menu (legality still does); 17 template(s) offered
[reskin] menu pruned: action — push-prone, exploiter (the sheet cannot render them)
[reskin] signature idea (action): "The headsman lashes out with its iron hook-hand at a creature within reach, seizing it by the collar or throat: the target must succeed on a Dexterity saving throw or be Grappled (escape DC equal to the headsman's grapple). Until this grapple ends, the headsman can drag the target with it at half its speed." [action/save/condition] [family: drag] — menu: condition-payoff, throw-retrieve, ground-burst, escalating-dread, terror-pulse, thrown-burst-seed, wind-up, thrown-burst, execute, lure, pull-through, pacify, slow-bolt, sensory-strike, disarm, curse-debt, reveal (+ shelf: delayed-brand, second-wind, aggro-curse, self-invisibility, focus, rampage, patient-defense, lay-on-hands, feint-slip, answering-strike, riposte, affliction, contagion, stunning-strike, charge-push, pounce, isolation, charge)
[reskin] composed candidates: none action — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — grapple: pull-through
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: pull-through (save/movement), escalating-dread (save/condition), terror-pulse (save/condition)
[reskin] keys would have bound: action — throw-retrieve (axe)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=attack when=at_will often=at_will
[reskin] word match declined by the call: pull-through, slow-bolt, disarm, condition-payoff — the key word does not mean the mechanic here
[reskin] closest refused: action — "disarm" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: applies the Grappled condition on a failed save and lets the headsman )
[reskin] seat authoring refused: action — the authored row re-imposes Grappled, which this sheet's own attack row already applies; that fiction belongs in the attack's rider and the nearest template stands in
[reskin] seat asked again: action — the first answer was refused (the row re-imposes a condition this sheet's own attack already applies); asking once more with the reason
[reskin] seat answered, but: the call said "seizes prisoners" is carried by "Cage", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: action — the call was asked to write an action for "The headsman lashes out with its iron hook-hand at a creature within r" and wrote no row of that kind
[reskin] seat refused twice: action — first: the row re-imposes a condition this sheet's own attack already applies; second: you wrote no row of the kind asked for (an action); the seat stays empty
[reskin] decline reason: action — the call answered none and names it "no_fit" — the GM's words key throw-retrieve, which the pool did not offer for this idea's declared trigger (since 2026-10-27 the keys rank and gate but no longer inject)
[reskin] key match declined: action — "throw-retrieve" is keyed by the GM's axe and was on the call's menu, which the call read as no fit; since 2026-10-26 the words no longer seat it first — the idea's stamps order the menu — so this records a decline, not an overruled nomination
[reskin] signature miss: action — "The headsman lashes out with its iron hook-hand at a creature within reach, seizing it by the collar or throat: the target must succeed on a Dexterity saving throw or be Grappled (escape DC equal to the headsman's grapple). Until this grapple ends, the headsman can drag the target with it at half its speed." [action/save/condition] — the model found no template that holds it (offered: pull-through, escalating-dread, terror-pulse, lure, pacify, sensory-strike, reveal, condition-payoff, ground-burst, thrown-burst-seed, wind-up, thrown-burst, execute, slow-bolt, disarm, curse-debt, throw-retrieve)
[reskin] signature seat empty — no template held the idea and the seat wrote no row; nothing stands in (owner, 2026-11-23)
[reskin] signature idea (trait): "The headsman reads its quarry like a docket: against any creature that is Grappled, Restrained, prone, or Blinded, its axe attacks score a Critical Hit on a roll of 19 or 20, and it can aim its blow wherever it will. The headsman never hesitates over a prisoner already sentenced." [trait/always/damage] [family: payoff] — menu: phobia, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura, kill-denial, assassinate (+ shelf: weapon-lodge)
[reskin] verb gate stands down: trait — no template shares a verb, but 3 template(s) whose declared stamps match the idea (always/damage): blood-frenzy, pack-tactics, assassinate; the declared data is the warrant and the call is worth making
[reskin] composed candidates: none trait — the payoff family composes a rider and this is the trait seat
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does damage; leading: blood-frenzy (always/damage), pack-tactics (always/damage), assassinate (always/damage)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=attack when=at_will often=at_will
[reskin] word match declined by the call: blood-frenzy, pack-tactics, assassinate — the key word does not mean the mechanic here
[reskin] closest refused: trait — "blood-frenzy" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: expands critical hit range and lets it choose where to strike against )
[reskin] seat answered, but: the call said "The headsman reads its quarry like a docket: against any creature that is Grappled, Restrained, prone, or Blinded, its a" is carried by "Docket of the Doomed", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("expands critical hit range and lets it choose where to strike against ") and wrote a trait instead: "Docket of the Doomed" -> Traits. While the headsman attacks a creature that has the Grappled, Restrained, Prone, or Blinded condition, the headsman's axe
[reskin] authored row numbers: "Docket of the Doomed" — the call declared 0 number(s) promised
[reskin] free signature row: "Docket of the Doomed" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Docket of the Doomed" ("The headsman reads its quarry like a docket: against any creature that is Grappled, Restrained, prone, or Blinded, its axe attacks score a Critical Hit on a rol [authored: the catalog held no shape for it]")
[reskin] sort: "seizes prisoners" — needs a row (grabbing/prisoner-taking not covered by any ability)
[reskin] credit check: 2 request(s) — 1 yes, 1 part, 0 no
[reskin] repair: 1 clause(s) with no row — "seizes prisoners"; one targeted call with the sheet as context
[reskin] repair answer: attacks 1, saves 0, traits 0, reactions 0, answered [], unplaced []
[reskin] repaired sheet: 2 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] weapons answered: Headsman's Axe = greataxe
[reskin] weapon declared: "Headsman's Axe" is a greataxe — the call's own answer (the name alone read handaxe)
[reskin] weapon dice follow the weapon: the GM's "Headsman's Axe" is a greataxe (d12) — "22 (4d8 + 4)" becomes "23 (3d12 + 4)"
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] name-canon stands down: the path answered homebrew on "an executioner with a headsman's axe who" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Docket of the Doomed" [no template]
[reskin] ask vs row ok: "an executioner with a headsman's axe" -> "Headsman's Axe" — trigger at_will, limit at_will
[reskin] ask vs row MISMATCH: "seizes prisoners" -> "Prisoner's Hook" — trigger: asked on_hit, row reads at_will
[reskin] lint: orphan-condition-ref: "Blinded" is referenced as a state but nothing on the sheet applies it | orphan-condition-ref: "Restrained" is referenced as a state but nothing on the sheet applies it
audit span not verbatim, dropped: Headsman's Axe it can aim its blow wherever it will
[reskin] audit: [Docket of the Doomed: The trait's condition list i…appled, Restrained, Prone, or Blinded condition"), Docket of the Doomed: This trait is written as the…or 20, and it can aim its blow wherever it will")]
[reskin] audit defect: Traits/"Docket of the Doomed" [model-written] high dead_reference — The trait's condition list includes Restrained and Blinded, but nothing on this sheet ever applies Restrained or Blinded, so two of the four trigger conditions are dead references. — Trim the condition list to the states this block actually creates, or add an entry that imposes the missing ones. (about: "While the headsman attacks a creature that has the Grappled, Restrained, Prone, or Blinded condition")
[reskin] audit defect: Traits/"Docket of the Doomed" [model-written] low misnamed — This trait is written as the executioner payoff, but it delivers only crit range against a target the headsman has already seized, which rewards focus fire while promising a targeted killing blow it never describes. — Have the trait actually convert the seized target into an execution: state a concrete effect against the grabbed or downed creature rather than a crit-range bump. (about: "the headsman's axe attacks score a Critical Hit on a roll of 19 or 20, and it can aim its blow wherever it will")
[reskin] clause unresolved: "Docket of the Doomed" carries "The headsman reads its quarry like a docket: against any", which matches no clause on the sheet — no coverage credit by id
[reskin] [gap] applies the Grappled condition on a failed save and lets the headsman drag the seized creature with it — "The headsman lashes out with its iron hook-hand at a creature within reach, seizing it by the collar or throat: the target must succeed on a Dexterity saving throw or be Grappled (escape DC equal to the headsman's grapple). Until this grapple ends, the headsman can drag the target with it at half its speed." — Headsman of Hollow Court [seat: action [action/save/condition]] (closest offered: disarm) [effect: condition] [menu: pull-through escalating-dread terror-pulse lure pacify sensory-strike reveal condition-payoff ground-burst thrown-burst-seed wind-up thrown-burst execute slow-bolt disarm curse-debt throw-retrieve] [same-cell unoffered: swallow gaze-single snare seal shield-bash random-ray snare-bolt push-prone exploiter] [same-seat rejected: swallow:deny-type trample:style leap:size gaze-single:role snare:role reel:role seal:role shield-bash:body-verdict hook-drag:hold-shape active-toll:body-verdict random-ray:body-verdict spew:body-verdict burrow-ambush:movement obstacle-pull:role snare-bolt:role herd:body-verdict drain:body-verdict blighted-ground:role] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path homebrew
[reskin] record reconciled: "Headsman's Axe" no longer imposes Grappled, Restrained — the clause left, so the record goes with it
[reskin] done: "Headsman of Hollow Court" — donor brute-5-grappler, CR 6
[reskin] ledger: 2 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 1 mismatch, 0 open
[judge] 2 request(s): 2 yes, 0 part, 0 no
[judge] "an executioner with a headsman's axe" — yes (Headsman's Axe) [engine: answered (Headsman's Axe)]
[judge] "seizes prisoners" — yes (Prisoner's Hook) [engine: mismatch (Prisoner's Hook)]
```

---

## r3-06-gaffhook-drowner

## 06. Gaffhook Drowner — CR 5

**Input:** `a drowned fisherman with a gaff hook that hauls people under`
**Donor:** brute-5-grappler -> CR 5
**Signature:** library

### Block
```
Gaffhook Drowner

Medium Undead, Neutral

AC 14
Initiative -1 (9)

HP 97 (13d8 + 39)

Speed 30 ft., Swim 30 ft.

MOD
SAVE
STR
16
+3
+6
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
4
-3
-3

Skills Athletics +6, Perception +5

Immunities Cold, Poison; Exhaustion, Poisoned

Senses darkvision 60 ft.; Passive Perception 15

Languages Common plus the languages it knew in life

CR 5 (XP 1,800; PB +3)

Traits

Reads the Water. The drowner knows the exact position of any creature standing in or touching a body of water within its darkvision, even one that is hidden, and treats such a creature as visible to it for the purpose of attacking it while Blinded or in Darkness.

Actions

Multiattack. The drowner makes two Gaff Hook attacks. It can replace one attack with a use of Reel the Line.

Gaff Hook. Melee Attack Roll: +6, reach 5 ft. 12 (2d8 + 3) Piercing damage plus 7 (2d6) Cold damage. If the target is a Large or smaller creature, it has the Grappled condition (escape DC 14). While Grappled, the target has the Restrained condition.

Reel the Line. Strength Saving Throw: DC 13, one Medium or smaller creature the drowner is touching. Failure: 9 (2d8) Cold damage, and the drowner drags the target up to 15 feet through a wall, floor, or other solid object it can pass through; the target emerges Prone in the nearest unoccupied space at the far side. If no such space is within 15 feet, the target is not moved. Success: Half damage only.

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
[route] brute-grappler type=Undead mechanics=grapple, engulf — casts: the call reads no worked magic here | hold_shape: reach on the GM's own words "a gaff hook that hauls people under" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-grappler: ✓ ("a gaff hook that hauls people under") | lurker-phantom: the call read "drowned" as not meaning that mechanic here — no override | brute-grappler stands: every key that would override it was read as a figure of speech | brute-grappler: no line key in the words — the model's read of its quote
[concept] resolve: archetype=brute type=Undead typeFrom=the route call themes=grave/aquatic mind=sapient style=grappler energy=Cold mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: grapple, engulf
[concept] signature elements: gaff hook that hauls prey under [object] | drags victims into deep drowned water to smother them [behavior] | waterlogged corpse bloated with rot [body]
[concept] identity: It waits in the shallows among snags and drowned pilings, then lunges to sink its gaff hook into a leg or collar and haul the victim off the bank into deep water. Every round after that it reels the hooked prey down and holds it under, patient and unhurried, letting rot and drowning do the killing while it braces against the drag. It does not flee when bloodied — it drags its catch deeper and deeper, and only lets go when the body stops pulling.
[concept] lore: A fisherman who drowned in his own flooded grounds, still working his hook on anyone who wades too near the drowned water he now calls home.
[reskin] mind tier held: CHA stays 4 against "feeble" — the card's 4 is already feeble
[reskin] mind tier: INT 4 -> 10 — the call read this creature as ordinary at CR 5
[reskin] mind tier: WIS 10 -> 15 — the call read this creature as capable at CR 5
[reskin] donor: brute-5-grappler -> CR 5
[reskin] seats: package <- "gaff hook that hauls prey under"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] engulf engine: Whelm — the body's own verb
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the drowner" — the call's own answer (kind), built from the name
[reskin] inline form: "the drowner" — the model's own reading of the name
[reskin] the sheet's declared ask: grapple — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a drowned fisherman with a gaff hook" -> has (descriptive), head | "hauls people under" -> has (mechanical) [asked: movement] [askMechanic: grapple]
[reskin] answered by the chassis: "hauls people under" asks grapple and "Gaff Hook" already carries it (declared imposes) — no row is requested for it, and the row now carries the GM's words
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (1 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "The drowner hauls on its gaff line, dragging every creature it has hoo" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The drowner reads the water rather than the air — it can always locate" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 32 of 32 answered; not true of this body: shield-bash, active-toll, random-ray, spew, herd, shell-withdraw, rally, coating, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, marking-light, sealed-body, warded-mending, mimicry, gaze-aura, death-burst
[reskin] engulf engine withheld: Bonus Actions/"Whelm" leaves — the route call read this creature's hold as reach, not contain; the grapple stands and citations of the row are swept
[reskin] menu pruned: action — push-prone, exploiter (the sheet cannot render them)
[reskin] signature idea (action): "The drowner hauls on its gaff line, dragging every creature it has hooked across the ground toward it. Each creature Grappled by the drowner must succeed on a Strength saving throw or be pulled up to its full speed straight toward the drowner, and a creature hauled into the drowner's space is Whelmed instead if it is small enough to fit." [action/save/movement] [family: drag] — menu: condition-payoff, hook-drag, ground-burst, escalating-dread, terror-pulse, thrown-burst-seed, drain, wind-up, pull-through, reel, obstacle-pull, slow-bolt, disarm (+ shelf: second-wind, aggro-curse, self-invisibility, focus, feint-slip, answering-strike, affliction, contagion, stunning-strike, charge-push, hook-rider, pounce, life-drain)
[reskin] composed candidates: none action — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — grapple: hook-drag, pull-through, reel, hook-rider
[reskin] menu ordered by the idea's stamps: action — idea fires save/does movement; leading: hook-drag (save/movement), pull-through (save/movement), reel (save/movement)
[reskin] keys would have bound: action — hook-drag, hook-rider (hook, haul, under, hooks, gaff)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=movement
[reskin] word match declined by the call: hook-drag, reel, hook-rider — the key word does not mean the mechanic here
[reskin] closest refused: action — "hook-drag" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: hauls every creature it already has grappled, pulling each up to its f)
[reskin] seat answered, but: the call said "The drowner hauls on its gaff line, dragging every creature it has hooked across the ground toward it. Each creature Gra" is carried by "Reel In", and no such row is on this sheet — the clause stays open
[reskin] seat authoring refused: action — the authored row re-imposes Grappled, which this sheet's own attack row already applies; that fiction belongs in the attack's rider and the nearest template stands in
[reskin] seat asked again: action — the first answer was refused (the row re-imposes a condition this sheet's own attack already applies); asking once more with the reason
[reskin] seat answered, but: the call said "The drowner hauls on its gaff line, dragging every creature it has hooked across the ground toward it. Each creature Gra" is carried by "Reel In", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: action — the call was asked to write an action for "The drowner hauls on its gaff line, dragging every creature it has hoo" and wrote no row of that kind (refused: "Reel In" — the row does nothing on a failed save — say what the target suffers: a condition it gains, a forced movement, or damage)
[reskin] seat refused twice: action — first: the row re-imposes a condition this sheet's own attack already applies; second: "Reel In" — the row does nothing on a failed save — say what the target suffers: a conditi; the seat stays empty
[reskin] the declared ask's own template lands: action — the sheet's declared ask is "grapple", the seat that carries it ended with no row, and "pull-through" answers that mechanic and was not declined as a word mismatch (owner's R4)
[reskin] value check: "Reel the Line" EV 9.5 vs floor 9.4 (one attack of 2) — added Success: Half
[reskin] signature template: pull-through -> Actions/"Reel the Line" ("The drowner hauls on its gaff line, dragging every creature it has hooked across the ground toward it. Each creature Grappled by the drowner must succeed on a S [verb: drown:concept]")
[reskin] keys spent by the action: drown
[reskin] signature idea (trait): "The drowner reads the water rather than the air — it can always locate any creature standing in or touching a body of water within its darkvision, even a hidden one, and gains no penalty for attacking that creature while Blinded or in Darkness." [trait/always/condition] [family: mark] — menu: phobia, terrain-walk, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, uncanny-sense, berserk, shielded-mind, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura, kill-denial (+ shelf: weapon-lodge)
[reskin] verb gate stands down: trait — no template shares a verb, but 3 template(s) whose declared stamps match the idea (always/condition): phobia, berserk, kill-denial; the declared data is the warrant and the call is worth making
[reskin] composed candidates: none trait — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does condition; leading: phobia (always/condition), berserk (always/condition), kill-denial (always/condition)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=movement
[reskin] word match declined by the call: uncanny-sense, bound, relentless-pursuit — the key word does not mean the mechanic here
[reskin] closest refused: trait — "bound" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: drag a grappled creature down into the water it is standing in, holdin)
[reskin] seat answered, but: the call said "The drowner reads the water rather than the air — it can always locate any creature standing in or touching a body of wa" is carried by "Reads the Water", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("drag a grappled creature down into the water it is standing in, holdin") and wrote a trait instead: "Reads the Water" -> Traits. The drowner knows the exact position of any creature standing in or touching a body of water within its darkvision, even
[reskin] authored row numbers: "Reads the Water" — the call declared 0 number(s) promised
[reskin] free signature row: "Reads the Water" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Reads the Water" ("The drowner reads the water rather than the air — it can always locate any creature standing in or touching a body of water within its darkvision, even a hidden [authored: the catalog held no shape for it]")
[reskin] credit check: 1 request(s) — 0 yes, 0 part, 1 no
[reskin] credit check reopened: "hauls people under" — "Gaff Hook" no longer answers it (the row stays); the call says the sheet does not do it: nothing drags a grappled target into water or under it; the closest row pulls through solid walls, not under water
[reskin] repair: 1 clause(s) with no row — "hauls people under"; one targeted call with the sheet as context
[reskin] repair answer: attacks 0, saves 0, traits 0, reactions 0, answered [{"clause":"hauls people under","row":"Reel the Line"}], unplaced []
[reskin] clause already answered: "hauls people under" is carried by "Reel the Line" in different words — the call read the sheet and declined to answer it twice
[reskin] repair: the answer held no rows — the clauses stay unplaced
[reskin] weapons answered: Gaff Hook = none
[reskin] languages by mind: "None" -> "Common plus the languages it knew in life" (sapient)
[reskin] element immunity: Cold — the call read this creature's energy as Cold and print gives a body of its element immunity to it (Winter Wolf, Hell Hound, Remorhaz: 8 of 8 immune, 0 resistant); its melee rows stay physical
[reskin] element immunity: Cold (merged into the header write)
[reskin] immunities stamped for type: Undead -> Cold, Poison; Exhaustion, Poisoned
[reskin] name-canon stands down: the path answered homebrew on "a drowned fisherman with a gaff hook tha" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] multiattack replacement clause: It can replace one attack with a use of Reel the Line.
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Reads the Water" [no template]
[reskin] lint: orphan-condition-ref: "Blinded" is referenced as a state but nothing on the sheet applies it
audit finding below confidence gate: Reel the Line The drowner is a Medium reach-5 creature with no defined underwater lair, so 'through a wall, floor, or other solid object' has no terrain to resolve against and the row requires the GM to invent geometry mid-turn.
[reskin] audit: [Reads the Water: The trait reverses the Blinded co…se of attacking it while Blinded or in Darkness"), Reel the Line: The drowner's Speed is 30 ft. walki…loor, or other solid object it can pass through"), Reel the Line: The trait and the fantasy are about…ium or smaller creature the drowner is touching")]
[reskin] audit defect: Traits/"Reads the Water" [model-written] high untrackable — The trait reverses the Blinded condition's own effect (Blinded already means the creature can't see and its attacks have Disadvantage), so a GM cannot adjudicate whether the drowner attacks normally or with Disadvantage while Blinded. — State the mechanical override plainly, e.g. that the drowner doesn't suffer the Blinded condition's penalty to its attack rolls against creatures in water, rather than recasting hidden creatures as visible. (about: "even one that is hidden, and treats such a creature as visible to it for the purpose of attacking it while Blinded or in Darkness")
[reskin] audit defect: Actions/"Reel the Line" [catalog] high undelivered — The drowner's Speed is 30 ft. walking and swimming with no burrow or phasing, so nothing on the sheet lets it pass through a wall to drag a target through one. — Either give the drowner an explicit ability to move through solid matter (a trait granting that movement) or change the pull to open water/the surface it occupies. (about: "drags the target up to 15 feet through a wall, floor, or other solid object it can pass through")
[reskin] audit defect: Actions/"Reel the Line" [catalog] medium undelivered — The trait and the fantasy are about hauling grappled prey, but this save targets any touched creature with no link to the Grappled condition the Gaff Hook creates, so the row reads as a separate unrelated ability. — Tie the trigger to a creature Grappled by the drowner (or otherwise restrained by its hook) so the hook-and-reel action the creature is named for is what the row delivers. (about: "one Medium or smaller creature the drowner is touching")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] clause unresolved: "Reads the Water" carries "The drowner reads the water rather than the air; it can ", which matches no clause on the sheet — no coverage credit by id
[reskin] [gap] hauls every creature it already has grappled, pulling each up to its full speed and whelming any hauled into its space — "The drowner hauls on its gaff line, dragging every creature it has hooked across the ground toward it. Each creature Grappled by the drowner must succeed on a Strength saving throw or be pulled up to its full speed straight toward the drowner, and a creature hauled into the drowner's space is Whelmed instead if it is small enough to fit." — Gaffhook Drowner [seat: action [action/save/movement]] (closest offered: hook-drag) [effect: condition] [menu: hook-drag pull-through reel hook-rider obstacle-pull slow-bolt disarm condition-payoff ground-burst escalating-dread terror-pulse thrown-burst-seed drain wind-up] [same-cell unoffered: aggro-curse] [same-seat rejected: swallow:hold-shape trample:style leap:size thrown-burst:style gaze-single:role snare:role execute:role seal:role shield-bash:body-verdict lure:role active-toll:body-verdict random-ray:body-verdict spew:body-verdict burrow-ambush:movement pacify:role snare-bolt:role sensory-strike:role herd:body-verdict curse-debt:role reveal:role blighted-ground:role] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 1 seat(s) -> 1 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path homebrew
[reskin] done: "Gaffhook Drowner" — donor brute-5-grappler, CR 5
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[judge] 1 request(s): 0 yes, 1 part, 0 no
[judge] "hauls people under" — part (Reel the Line) — missing: does not haul people underwater; it drags them through solid objects [engine: answered (Reel the Line)]
```

---

## r3-07-warden-of-the-old-road

## 07. Warden of the Old Road — CR 6

**Input:** `a jailer who binds intruders with a length of chain`
**Donor:** brute-5-grappler -> CR 6
**Signature:** library

### Block
```
Warden of the Old Road

Medium Humanoid, Lawful Neutral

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
18
+4
+4

Skills Athletics +7, Perception +5

Senses Passive Perception 15

Languages Common

CR 6 (XP 2,300; PB +3)

Traits

A Sentence, Not a Hold. While the warden has a creature Grappled, the Grappled creature has Disadvantage on ability checks made to escape the grapple, and the warden moves at full Speed while dragging it without spending extra movement.

Actions

Multiattack. The warden makes two Chain attacks. It can replace one attack with a use of Reeling Chain.

Chain. Melee Attack Roll: +7, reach 5 ft. 22 (4d8 + 4) Bludgeoning damage.

Reeling Chain. Strength Saving Throw: DC 14, one creature within 30 feet. Failure: The target is pulled up to 25 feet straight toward the warden by chain and has the Grappled condition (escape DC 15).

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
[concept] resolve: archetype=brute type=Humanoid typeFrom=the route call themes=armed/grasping mind=sapient style=grappler energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: grapple, engulf
[concept] signature elements: thrown chain that binds and reels in intruders [behavior] | iron shackles and plated bulk [object]
[concept] identity: The jailer opens with a thrown coil of chain, wrapping a limb or throat and reeling the intruder off their feet before closing to crush them against its plated bulk. Every round it keeps its prey bound and drags them inward, using shackle-to-shackle leverage to pin limbs while it batters and squeezes, and it never lets go of a catch to chase another. It fights to the death on its own ground, patient and gloating, certain its chains will outlast any struggle.
[concept] lore: The Jailer was once the warden of a collapsed prison, fused to its own irons by the sentence he refused to stop serving, and it now binds travelers on the old road as new inmates for a cellblock only it remembers.
[reskin] mind tier: INT 4 -> 10 — the call read this creature as ordinary at CR 6
[reskin] mind tier: WIS 10 -> 15 — the call read this creature as capable at CR 6
[reskin] mind tier: CHA 4 -> 18 — the call read this creature as formidable at CR 6
[reskin] donor: brute-5-grappler -> CR 6
[reskin] seats: action <- "thrown chain that binds and reels in intruders" | trait <- "iron shackles and plated bulk"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] engulf engine: Cage — the body's own verb
[reskin] named parts: Chain (slot) — the user's words, the engine's numbers
[reskin] named parts landed: 1 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the warden" — the call's own answer (kind), built from the name
[reskin] inline form: "the warden" — the model's own reading of the name
[reskin] the sheet's declared ask: grapple — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] the clause is its own quote: trigger "on_hit" stands on "binds intruders with a length of chain" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "a jailer" -> has (descriptive), head | "binds intruders with a length of chain" -> has (mechanical) [asked: on_hit/condition] [askMechanic: grapple]
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (1 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "The warden hurls a weighted coil of chain at one creature it can see. " names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The warden's plated bulk and shackle-to-shackle leverage make it impos" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 29 of 29 answered; not true of this body: shield-bash, active-toll, random-ray, spew, herd, drain, shell-withdraw, rally, coating, false-appearance, absorption, bloodied-burst, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, uncanny-sense, marking-light, sealed-body, warded-mending, mimicry, gaze-aura, death-burst, kill-denial, life-drain
[reskin] engulf engine withheld: Bonus Actions/"Cage" leaves — the route call read this creature's hold as reach, not contain; the grapple stands and citations of the row are swept
[reskin] menu pruned: action — push-prone, exploiter (the sheet cannot render them)
[reskin] signature idea (action): "The warden hurls a weighted coil of chain at one creature it can see. The target must succeed on a Dexterity saving throw or be pulled up to the warden's reach, knocked Prone, and have the Grappled condition (escape DC equal to the warden's grapple DC). While Grappled this way, the target is reeled in whenever the warden moves, dragged along the ground like a hooked fish." [action/save/condition] [family: drag] — menu: condition-payoff, hook-drag, ground-burst, escalating-dread, terror-pulse, thrown-burst-seed, wind-up, snare, obstacle-pull, lure, pacify, snare-bolt, sensory-strike, reveal (+ shelf: second-wind, aggro-curse, self-invisibility, focus, answering-strike, stunning-strike, charge-push, pounce)
[reskin] composed candidates: none action — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — grapple: hook-drag
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: hook-drag (save/movement), escalating-dread (save/condition), terror-pulse (save/condition)
[reskin] keys would have bound: action — snare (bind, chain)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=condition when=on_hit
[reskin] word match declined by the call: snare, snare-bolt, obstacle-pull, lure, pacify — the key word does not mean the mechanic here
[reskin] value check: "Reeling Chain" EV 11.6 vs floor 10.9 (one attack of 2) — worth the trade
[reskin] signature template: hook-drag -> Actions/"Reeling Chain" ("The warden hurls a weighted coil of chain at one creature it can see; on a faile [verb: chain:concept, hook:idea, drag:idea, grapple:idea, reel:idea, pull:idea]")
[reskin] keys spent by the action: chain
[reskin] condition rider rides the attack: trait — the payoff family composes a rider, so the idea is re-seated trait/always -> rider/on_hit; a condition imposed on a hit belongs on the attack row, with print's escape DC
[reskin] signature idea (trait): "The warden's plated bulk and shackle-to-shackle leverage make it impossible to prise free once it has hold: a creature Grappled by the warden has disadvantage on ability checks to escape the grapple, and the warden can move at full speed while dragging a Grappled creature without spending extra movement. The warden's grip is a sentence, not a hold." [rider/on_hit/condition] [family: payoff] — menu: stunning-strike, charge-push, pounce (+ shelf: resonant-body, phobia, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura, weapon-lodge)
[reskin] composed candidates on the menu: trait — composed:payoff:condition (the payoff family's options, built before the call looks)
[reskin] menu ordered by the idea's stamps: trait — idea fires on_hit/does condition; leading: stunning-strike (on_hit/condition), pounce (on_hit/condition), composed:payoff:condition (on_hit/condition)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=condition when=on_hit
[reskin] word match declined by the call: stunning-strike, pounce, charge-push, resonant-body — the key word does not mean the mechanic here
[reskin] closest refused: trait — "composed:payoff:condition" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: makes escape checks harder and lets the grappler drag at full speed)
[reskin] seat answered, but: the call said "a creature Grappled by the warden has disadvantage on ability checks to escape the grapple, and the warden can move at f" is carried by "A Sentence, Not a Hold", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("makes escape checks harder and lets the grappler drag at full speed") and wrote a trait instead: "A Sentence, Not a Hold" -> Traits. While the warden has a creature Grappled, the Grappled creature has disadvantage on ability checks made to escape the gr
[reskin] authored row numbers: "A Sentence, Not a Hold" — the call declared 0 number(s) promised
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"A Sentence, Not a Hold" ("The warden's plated bulk and shackle-to-shackle leverage make it impossible to prise free once it has hold: a creature Grappled by the warden has disadvantage o [authored: the catalog held no shape for it]")
[reskin] credit check: 1 request(s) — 1 yes, 0 part, 0 no
[reskin] weapons answered: Chain = none
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] name-canon stands down: the path answered homebrew on "a jailer who binds intruders with a leng" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] multiattack replacement clause: It can replace one attack with a use of Reeling Chain.
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "A Sentence, Not a Hold" [no template]
[reskin] 2024 caps: "A Sentence, Not a Hold" — a condition or game term shipped lowercase
[reskin] row binds its clause: "Reeling Chain" answers "binds intruders with a length of chain" — the keys it matched came from that clause, so the coverage credit has a receipt
[reskin] ask vs row MISMATCH: "binds intruders with a length of chain" -> "Chain" — trigger: asked on_hit, row reads at_will
[reskin] lint fixed: term-caps — the lint's own deterministic surgery, applied before the gate reads the sheet
[reskin] lint: 0 findings
[reskin] element expressed: A Sentence, Not a Hold carries "thrown chain that binds and reels in intruders" — "the Grappled creature has Disadvantage on ability checks made to escape the grap"
[reskin] audit: [Reeling Chain: Reeling Chain names no restriction …ary 30 ft. (about: "one creature within 30 feet")]
[reskin] audit defect: Actions/"Reeling Chain" [catalog] medium other — Reeling Chain names no restriction on target size, so the 5 ft.-reach chain weapon that the warden swings to grapple reels in any creature within 30 feet, including one it could never physically bind with a length of chain. — Constrain the target to a creature the warden could reach or drag with the chain, matching the chain's physical reach rather than an arbitrary 30 ft. (about: "one creature within 30 feet")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] clause unresolved: "A Sentence, Not a Hold" carries "The warden's plated bulk and shackle-to-shackle leverage", which matches no clause on the sheet — no coverage credit by id
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] record reconciled: "Chain" no longer imposes Grappled, Restrained — the clause left, so the record goes with it
[reskin] record reconciled: "Reeling Chain" keeps Grappled and drops Restrained — only those clauses left
[reskin] escape dc: Reeling Chain → DC 15 (8 + PB + STR; a late row wore another number)
[reskin] done: "Warden of the Old Road" — donor brute-5-grappler, CR 6
[reskin] ledger: 1 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 1 mismatch, 0 open
[judge] 1 request(s): 1 yes, 0 part, 0 no
[judge] "binds intruders with a length of chain" — yes (Reeling Chain) [engine: mismatch (Chain)]
```

---

## r3-08-sown-warden

## 08. Sown Warden — CR 4

**Input:** `a scarecrow with a pitchfork that pins its victims`
**Donor:** brute-5-grappler -> CR 4
**Signature:** dropped

### Block
```
Sown Warden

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
10
+0
+0

Skills Athletics +6, Perception +4

Immunities Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned

Senses darkvision 60 ft.; Passive Perception 14

Languages Understands the languages of its creator but can't speak

CR 4 (XP 1,100; PB +2)

Traits

Inevitable Tread. While the warden has a creature Grappled within its reach, the warden ignores difficult terrain, and its Speed cannot be reduced and it cannot be given the Restrained condition or moved against its will; any creature it pulls along is dragged with it.

Actions

Multiattack. The warden makes two Pitchfork attacks.

Pitchfork. Melee Attack Roll: +6, reach 5 ft. 8 (1d8 + 4) Piercing damage plus 6 (1d12) Necrotic damage. If the target is a Large or smaller creature, it has the Grappled condition (escape DC 14). While Grappled, the target has the Restrained condition.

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
[route] brute-grappler type=Construct mechanics=grapple, engulf, snare — casts: the call reads no worked magic here | hold_shape: reach on the GM's own words "a pitchfork that pins its victims" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-grappler: ✓ ("a pitchfork that pins its victims") | brute-grappler: no line key in the words — the model's read of its quote
[concept] resolve: archetype=brute type=Construct typeFrom=the route call themes=forged/grave mind=mindless style=grappler energy=Necrotic mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: grapple, engulf, snare
[concept] signature elements: pitchfork that pins victims in place [object] | straw-and-bone body stitched into a scarecrow shell [body] | relentless ward-keeper that never abandons its field [behavior]
[concept] identity: The scarecrow opens a fight by simply walking at its mark, pitchfork leveled, ignoring anything that does not move to flee. Every round after, it jabs to pin: a struck victim is skewered to the ground or a wall and the scarecrow leans its burlap weight onto the haft, then grinds the tines deeper or wrenches them free for the next body. It never retreats — a broken construct keeps the field, still dragging its fork across the ground toward the nearest moving thing, patient and silent as bad weather.
[concept] lore: Raised by a ward-hungry hedge-witch who stuffed a condemned murderer's bones into a crow-scared shell, the scarecrow keeps the field it was sown to keep — and keeps whatever crosses it nailed there for the next harvest.
[reskin] mind tier held: INT stays 4 against "feeble" — the call read this creature as mindless, and the card's 4 is already that dim
[reskin] mind tier: WIS 10 -> 15 — the call read this creature as capable at CR 4
[reskin] mind tier: CHA 4 -> 10 — the call read this creature as ordinary at CR 4
[reskin] donor: brute-5-grappler -> CR 4
[reskin] seats: action <- "relentless ward-keeper that never abandons its field" | trait <- "pitchfork that pins victims in place"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] alignment by body: Neutral Evil -> Unaligned — a Construct at INT 4 (print: Oozes 4/4 Unaligned; every Construct at INT 3 or less, 7/7; the first aligned one is the Flesh Golem at INT 6)
[reskin] engulf engine: Cage — the body's own verb
[reskin] engine interior scaled — CR 4 sits below the brute-5-grappler seat
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the warden" — the call's own answer (kind), built from the name
[reskin] inline form: "the warden" — the model's own reading of the name
[reskin] the sheet's declared ask: snare — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] the clause is its own quote: trigger "on_hit" stands on "pins its victims" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "a scarecrow with a pitchfork" -> has (descriptive), head | "pins its victims" -> has (mechanical) [asked: on_hit/attack] [askMechanic: grapple]
[reskin] answered by the chassis: "pins its victims" asks grapple and "Pitchfork" already carries it (declared imposes) — no row is requested for it, and the row now carries the GM's words
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (1 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "The warden drags its pitchfork across the ground in a wide, grinding a" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The warden ignores difficult terrain and cannot be slowed, restrained," names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 32 of 32 answered; not true of this body: shield-bash, active-toll, random-ray, spew, herd, shell-withdraw, rally, coating, heated-body, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, sealed-body, mimicry, gaze-aura, death-burst
[reskin] engulf engine withheld: Bonus Actions/"Cage" leaves — the route call read this creature's hold as reach, not contain; the grapple stands and citations of the row are swept
[reskin] menu pruned: action — push-prone, exploiter (the sheet cannot render them)
[reskin] signature idea (action): "The warden drags its pitchfork across the ground in a wide, grinding arc, tearing a furrow of blighted soil. Each creature in the area must succeed on a Dexterity saving throw or take Necrotic damage and be knocked Prone as the tines catch and trip it." [action/save/damage] [family: zone] — menu: condition-payoff, hook-drag, ground-burst, escalating-dread, terror-pulse, thrown-burst-seed, drain, wind-up, execute, curse-debt (+ shelf: second-wind, aggro-curse, self-invisibility, focus, answering-strike, affliction, contagion, charge-push, pounce, life-drain)
[reskin] composed candidates: none action — the zone family composes a trait and this is the action seat
[reskin] menu ordered by the idea's stamps: action — idea fires save/does damage; leading: condition-payoff (save/damage), ground-burst (save/damage), thrown-burst-seed (save/damage)
[reskin] keys would have bound: action — pounce (pin, pins)
[reskin] classification handed to the fit call: mechanic=grapple, engulf, snare shape=attack when=on_hit
[reskin] word match declined by the call: condition-payoff, ground-burst, wind-up, execute — the key word does not mean the mechanic here
[reskin] closest refused: action — "hook-drag" was named nearest, but the call declined it for collision ("collision") — the word suggests this mechanic and the row does not carry it; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: knocks prone in an area after a save, then holds the target in place)
[reskin] decline reason: action — the call answered none and names it "collision" — the GM's words key pounce, which the pool did not offer for this idea's declared trigger (since 2026-10-27 the keys rank and gate but no longer inject)
[reskin] key match declined: action — "pounce" is keyed by the GM's pin+pins and was on the call's menu, which the call read as no fit; since 2026-10-26 the words no longer seat it first — the idea's stamps order the menu — so this records a decline, not an overruled nomination
[reskin] signature miss: action — "The warden drags its pitchfork across the ground in a wide, grinding arc, tearing a furrow of blighted soil. Each creature in the area must succeed on a Dexterity saving throw or take Necrotic damage and be knocked Prone as the tines catch and trip it." [action/save/damage] — the model found no template that holds it (offered: condition-payoff, ground-burst, thrown-burst-seed, drain, wind-up, execute, curse-debt, hook-drag, escalating-dread, terror-pulse)
[reskin] signature seat empty — no template held the idea and the seat wrote no row; nothing stands in (owner, 2026-11-23)
[reskin] signature idea (trait): "The warden ignores difficult terrain and cannot be slowed, restrained, or moved against its will while any creature it has grappled remains within reach; it simply keeps walking, dragging the pinned body with it." [trait/always/defense] [family: drag] — menu: false-appearance, phobia, terrain-walk, bloodied-fury, blood-frenzy, pack-tactics, berserk, shielded-mind, relentless-pursuit, bound, relic-object, warded-mending, undead-fortitude, truth-aura, fear-aura, kill-denial, evasion, guarded-stance (+ shelf: weapon-lodge)
[reskin] lead by this seat's own clause: trait — "grapple" from the clause this seat serves, not the sheet's "snare"
[reskin] composed candidates: none trait — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does defense; leading: false-appearance (always/defense), bloodied-fury (always/defense), shielded-mind (always/defense)
[reskin] keys would have bound: trait — false-appearance (scarecrow)
[reskin] classification handed to the fit call: mechanic=grapple, engulf, snare shape=attack when=on_hit
[reskin] word match declined by the call: terrain-walk, bound, blood-frenzy — the key word does not mean the mechanic here
[reskin] closest refused: trait — "relentless-pursuit" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: ignores Difficult Terrain and can't be slowed, restrained, or moved wh)
[reskin] seat answered, but: the call said "The warden ignores difficult terrain and cannot be slowed, restrained, or moved against its will while any creature it h" is carried by "Inevitable Tread", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("ignores Difficult Terrain and can't be slowed, restrained, or moved wh") and wrote a trait instead: "Inevitable Tread" -> Traits. While the warden has a creature grappled within its reach, the warden ignores difficult terrain, and its speed cannot be
[reskin] authored row numbers: "Inevitable Tread" — the call declared 0 number(s) promised
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Inevitable Tread" ("The warden ignores difficult terrain and cannot be slowed, restrained, or moved against its will while any creature it has grappled remains within reach; it sim [authored: the catalog held no shape for it]")
[reskin] credit check: 1 request(s) — 1 yes, 0 part, 0 no
[reskin] weapons answered: Pitchfork = trident
[reskin] weapon declared: "Pitchfork" is a trident — the call's own answer
[reskin] languages by body: a trap-line Construct with no voice in the concept
[reskin] immunities stamped for type: Construct -> Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned
[reskin] name-canon stands down: the path answered homebrew on "a scarecrow with a pitchfork that pins i" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Inevitable Tread" [no template]
[reskin] 2024 caps: "Inevitable Tread" — a condition or game term shipped lowercase
[reskin] ask vs row MISMATCH: "pins its victims" -> "Pitchfork" — trigger: asked on_hit, row reads at_will
[reskin] lint fixed: term-caps — the lint's own deterministic surgery, applied before the gate reads the sheet
[reskin] lint: type-damage-affinity: Actions/Pitchfork: Necrotic damage on Construct — no official Construct deals Necrotic; re-theme the damage to the creature's substance (or the type itself is wrong)
[reskin] element expressed: Inevitable Tread carries "pitchfork that pins victims in place" — "any creature it pulls along is dragged with it"
[reskin] audit: [Inevitable Tread: The trait references a pull that…"any creature it pulls along is dragged with it")]
[reskin] audit defect: Traits/"Inevitable Tread" [model-written] high dead_reference — The trait references a pull that no entry in the block performs — Pitchfork grapples on a hit and never moves the target — so the dragging clause can never trigger. — Either give Pitchfork (or the trait) an actual pull/move-along action, or cut the dragging clause and keep the ignore-difficult-terrain/speed-lock portion. (about: "any creature it pulls along is dragged with it")
[reskin] clause unresolved: "Inevitable Tread" carries "The warden ignores difficult terrain and cannot be slowe", which matches no clause on the sheet — no coverage credit by id
[reskin] [gap] knocks prone in an area after a save, then holds the target in place — "The warden drags its pitchfork across the ground in a wide, grinding arc, tearing a furrow of blighted soil. Each creature in the area must succeed on a Dexterity saving throw or take Necrotic damage and be knocked Prone as the tines catch and trip it." — Sown Warden [seat: action [action/save/damage]] (closest offered: hook-drag) [effect: condition] [menu: condition-payoff ground-burst thrown-burst-seed drain wind-up execute curse-debt hook-drag escalating-dread terror-pulse] [same-cell unoffered: trample leap thrown-burst active-toll spew burrow-ambush herd blighted-ground] [same-seat rejected: swallow:hold-shape trample:style leap:size thrown-burst:style gaze-single:role snare:role reel:role seal:role shield-bash:body-verdict lure:role active-toll:body-verdict pull-through:role random-ray:body-verdict spew:body-verdict burrow-ambush:movement obstacle-pull:role pacify:role snare-bolt:role slow-bolt:role sensory-strike:role disarm:role herd:body-verdict reveal:role blighted-ground:role] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path homebrew
[reskin] weapon keeps its hold: "Pitchfork" is a trident and grapples, but the GM asked for the hold ("pins its victims")
[reskin] done: "Sown Warden" — donor brute-5-grappler, CR 4
[reskin] ledger: 1 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 1 mismatch, 0 open
[judge] 1 request(s): 1 yes, 0 part, 0 no
[judge] "pins its victims" — yes (Pitchfork) [engine: mismatch (Pitchfork)]
```

