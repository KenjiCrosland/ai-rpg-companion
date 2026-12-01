# BLOCKS — weapon-and-grab edge probe, two rolls (Fable, 2026-12-10)

Fable's check of `HANDOFF-typed-weapon-report-2026-12-10.md` before accepting it. Eight prompts where
the two new rules could misfire (batch `scripts/smoke-batches/weapon-grab-edges.json`), rolled live
twice after commit `9bf68579`. All 16 sheets generated; every one is below, by roll.

| # | Typed | Roll 1 attacks | Roll 2 attacks | Read |
|---|---|---|---|---|
| 01 | The Pumpkin King … great scythe, whose vines grab and hold trespassers | Scythe | Scythe | green: the scythe does not grab |
| 02 | a reaper with a scythe whose shadow seizes the living and will not let go | Scythe **grapples and carries** | Scythe **grapples and carries** | **flagged**: kept once because "Seized Shadow" needs a grappled target, once because the pass does not rewrite the carry sentence |
| 03 | a dock enforcer with a lead pipe who grabs people by the collar | Lead Pipe **grapples** | Lead Pipe **grapples** | **flagged**: kept because the GM asked for a grab; the grab rides the pipe |
| 04 | an ogre with a greatclub that snatches up halflings in its free hand | Greatclub, Javelin | Greatclub, Javelin | green: no grab on a weapon |
| 05 | a dire wolf with iron jaws | Iron Jaws grapples | Iron Jaws grapples | green: a body part; one attack row, no duplicate of print's Bite |
| 06 | an owlbear with a hooked beak and long claws | Hooked Beak, Claws | Hooked Beak, Claws | green: no duplicate of print's Rend |
| 07 | a troll with claws like scythes | **"Like Scythes"** | **"Like Scythes"** | **flagged**: the named-parts pass read the simile as a weapon and overwrote the call's "Scytheclaw" |
| 08 | an ogre with a rusty anchor | Anchor | Anchor, Javelin | green: the typed weapon kept its name |

Counted over these 16 and the 24 sheets of `BLOCKS-weapon-grab-rolls-2026-12-10.md`: the pass's swap
to Prone fired on 0 of 40 sheets; a weapon row still grapples on 4 of 16 here (02 and 03, both rolls).

---

# Roll 1 (`smoke-out/weapon-grab-edges-2026-12-01T06-21-15`)

---

## r1-01-pumpkin-king

## 01. Pumpkin King — CR 8

**Input:** `name: The Pumpkin King | a scarecrow lord with a great scythe, whose vines grab and hold trespassers`
**Donor:** brute-8-grappler -> CR 8
**Signature:** library

### Block
```
Pumpkin King

Large Plant, Neutral Evil

AC 15
Initiative -1 (9)

HP 153 (18d10 + 54)

Speed 40 ft., Burrow 30 ft.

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
17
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

Adhesive. The pumpkin king adheres to anything that touches it. A Huge or smaller creature adhered to the pumpkin king is also Grappled by it (escape DC 16). Ability checks made to escape this grapple have Disadvantage.

Actions

Multiattack. The pumpkin king makes two Scythe attacks.

Scythe. Melee Attack Roll: +8, reach 10 ft. 16 (2d10 + 5) Slashing damage plus 11 (2d10) Necrotic damage.

Binding Snare (Recharge 5-6). Dexterity Saving Throw: DC 15, one Huge or smaller creature the pumpkin king can see within 60 feet. Failure: The target is caught in brambles and has the Restrained condition until the brambles is destroyed (AC 12; HP 15; Vulnerability to Fire damage; Immunity to Poison and Psychic damage).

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
[path] homebrew — title King — "a scarecrow lord with a great scythe" (call)
[route] brute-grappler type=Plant mechanics=grapple, engulf — casts: the call reads no worked magic here | hold_shape: reach on the GM's own words "whose vines grab and hold trespassers" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-grappler: ✓ ("whose vines grab and hold trespassers") | brute-grappler: key "grab" (class verb) | bane refused: the words carry no weakness clause and the call did not claim one, so "fire" is a guess from what the creature is, not the GM's ask
[concept] name: "Pumpkin King" — the Name field, beside a description; the field is the fact, the call is not asked
[concept] hints: grappler→style ✓ ("vines grab and hold trespassers")
[concept] resolve: archetype=brute type=Plant typeFrom=the route call themes=verdant/terror mind=sapient style=grappler energy=Necrotic mix=both identity=✓ lore=✓
[concept] name: provided "Pumpkin King"
[concept] mechanics: grapple, engulf
[concept] signature elements: thorned vines that grab and hold trespassers [behavior] | great scythe of reaping [object] | the scarecrow lord crowned with a pumpkin [body]
[concept] identity: The Pumpkin King opens a fight by seeding the ground with thorned vine-tendrils that erupt and coil around the ankles and throats of anything that steps into its field, then closes with its great scythe in long reaping arcs while its captives writhe. Every round after it drags grappled prey inward to feed the rot at its roots, choosing the most entangled target and using pinned bodies as a wall while it harvests. It does not flee; when bloodied it hoists its scythe overhead and storms the field, toying with survivors by letting them run just far enough to feel the ground tighten again — a mindful, mocking lord of the harvest who wants devotion through terror, not blood alone.
[concept] lore: The Pumpkin King rises from a field sown with the buried dead, a scarecrow that found a crown among the bones and now demands the village feed its roots each autumn lest the vines take the children instead.
[reskin] mind tier: INT 4 -> 15 — the call read this creature as capable at CR 8
[reskin] mind tier: WIS 12 -> 18 — the call read this creature as formidable at CR 8
[reskin] mind tier: CHA 6 -> 18 — the call read this creature as formidable at CR 8
[reskin] donor: brute-8-grappler -> CR 8
[reskin] seats: action <- "thorned vines that grab and hold trespassers" | trait <- "great scythe of reaping"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] engulf engine: Cocoon — the body's own verb
[reskin] named parts: Scythe (slot) — the user's words, the engine's numbers
[reskin] energy rides the named weapon: "Scythe" is a scythe, so the blow stays Slashing and Necrotic rides it rather than folding into the blow (print: 11 of 53 weapon rows carry an energy rider)
[reskin] named parts landed: 1 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline by rule: "the pumpkin king" — the call answered "the pumpkin king" (kind), which the name does not support
[reskin] inline form: "the pumpkin king" — the model's own reading of the name
[reskin] the sheet's declared ask: grapple — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "The Pumpkin King — a scarecrow lord with a great scythe" -> has (descriptive), head | "whose vines grab and hold trespassers" -> has (mechanical) [asked: condition] [askMechanic: grapple]
[reskin] open asks handed to the idea call: "whose vines grab and hold trespassers" [grapple]
[reskin] idea anchored: action — "Thorned vine-tendrils erupt from the ground beneath each creature of t" answers the GM's "whose vines grab and hold trespassers"
[reskin] idea unanchored: trait — "The pumpkin king sows its field as it walks: the ground within its rea" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 32 of 32 answered; not true of this body: shield-bash, active-toll, random-ray, spew, herd, shell-withdraw, rally, heated-body, absorption, bloodied-burst, resonant-body, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, sealed-body, mimicry, death-burst
[reskin] engulf engine withheld: Bonus Actions/"Cocoon" leaves — the route call read this creature's hold as reach, not contain; the grapple stands and citations of the row are swept
[reskin] pick: "whose vines grab and hold trespassers" — snare (partial); not acted on: called partial, not exact — missing: the grabbing is a separate recharge action with a save, not a passive property of the vines; no ongo
[reskin] menu: taste stands down — action answers the GM's "whose vines grab and hold trespassers", so role and style do not filter the menu (legality still does); 24 template(s) offered
[reskin] menu pruned: action — push-prone, exploiter (the sheet cannot render them)
[reskin] signature idea (action): "Thorned vine-tendrils erupt from the ground beneath each creature of the pumpkin king's choosing that the king can see; the target must make a Dexterity saving throw or be Grappled (escape DC = the king's grapple DC) as the vines coil around its ankles and throat. A creature Grappled this way is also Restrained until it breaks free." [action/save/condition] [family: drag] — menu: condition-payoff, hook-drag, ground-burst, burrow-ambush, escalating-dread, terror-pulse, thrown-burst-seed, drain, wind-up, trample, thrown-burst, snare, reel, execute, lure, pull-through, obstacle-pull, pacify, snare-bolt, slow-bolt, sensory-strike, disarm, curse-debt, reveal (+ shelf: leap, delayed-brand, second-wind, aggro-curse, self-invisibility, focus, coating, rampage, patient-defense, lay-on-hands, feint-slip, answering-strike, riposte, affliction, contagion, stunning-strike, charge-push, pounce, life-drain, isolation, charge)
[reskin] composed candidates: none action — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — grapple: hook-drag, reel, pull-through
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: hook-drag (save/movement), reel (save/movement), pull-through (save/movement)
[reskin] keys would have bound: action — snare-bolt, pacify (vine, hold)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=condition
[reskin] word match declined by the call: hook-drag, reel, obstacle-pull, snare-bolt, escalating-dread, terror-pulse, lure, pacify, sensory-strike, pull-through — the key word does not mean the mechanic here
[reskin] pick kept on the GM's own words: action — "snare" has no key-table verb, but the call quotes "whose vines grab and hold trespassers" from the description
[reskin] value check: "Grasping Vines (Recharge 5-6)" EV 14.9 vs floor 14 (the whole Multiattack (2 attacks)) — worth the trade
[reskin] signature template: snare -> Actions/"Grasping Vines (Recharge 5-6)" ("Thorned vines erupt from the ground, grapple and restrain the target until broke [shape fit, no verb match]")
[reskin] signature idea (trait): "The pumpkin king sows its field as it walks: the ground within its reach becomes matted with thorned vine-tendrils, so it ignores difficult terrain and creatures entering the vine-choked ground must make a Strength saving throw or have their speed reduced to 0 by gripping vines until the start of their next turn." [trait/always/movement] [family: zone] — menu: false-appearance, adhesive, spider-climb, phobia, terrain-walk, aberrant-ground, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, earth-glide, tunneler, berserk, shielded-mind, relentless-pursuit, bound, relic-object, warded-mending, undead-fortitude, truth-aura, fear-aura, gaze-aura, kill-denial (+ shelf: weapon-lodge)
[reskin] composed candidates on the menu: trait — composed:zone:terrain (the zone family's options, built before the call looks)
[reskin] declared mechanic leads the menu: trait — grapple: adhesive
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does movement; leading: adhesive (always/condition), spider-climb (always/movement), terrain-walk (always/movement)
[reskin] keys would have bound: trait — false-appearance (scarecrow)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=condition
[reskin] word match declined by the call: terrain-walk, spider-climb, aberrant-ground, tunneler, earth-glide — the key word does not mean the mechanic here
[reskin] closest refused: trait — "adhesive" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: creatures entering the vine-choked ground must save or be held in plac)
[reskin] seat answered, but: the call said "The pumpkin king sows its field as it walks: the ground within its reach becomes matted with thorned vine-tendrils, so i" is carried by "Sown Field", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: trait — the call was asked to write a trait for "The pumpkin king sows its field as it walks: the ground within its rea" and wrote no row of that kind (refused: "Sown Field" — a trait cannot put the Restrained condition on another creature with no saving throw, and a trait has nowhere to hold one. Where it fires because the creature was HIT, answer in "reactions" with a trigger and a "save" object; where it fires on creatures NEAR it, answer in "auras") (it belongs in the description)
[reskin] seat asked again: trait — the first answer was refused ("Sown Field" — a trait cannot put the Restrained condition on another creature with no saving throw, and a tra); asking once more with the reason
[reskin] seat answered, but: the call said "The pumpkin king sows its field as it walks: the ground within its reach becomes matted with thorned vine-tendrils, so i" is carried by "Thorned Furrow", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: trait — the call was asked to write a trait for "The pumpkin king sows its field as it walks: the ground within its rea" and wrote no row of that kind (refused: "Thorned Furrow" — a reaction's save deals no damage here, so say what the target suffers as a condition or a forced movement, or write the response with no save)
[reskin] seat refused twice: trait — first: "Sown Field" — a trait cannot put the Restrained condition on another creature with no sav; second: "Thorned Furrow" — a reaction's save deals no damage here, so say what the target suffers ; the seat stays empty
[reskin] the declared ask's own template lands: trait — the sheet's declared ask is "grapple", the seat that carries it ended with no row, and "adhesive" answers that mechanic and was not declined as a word mismatch (owner's R4)
[reskin] trait renamed: "Grasping Vines" already names a row — the trait ships as "Adhesive", its template's own name
[reskin] signature template (trait): adhesive -> Traits/"Adhesive" ("The idea has the king ignore difficult terrain, but the core ask is that foes en [verb: grip:idea]")
[reskin] one mechanic, one name: Actions/"Grasping Vines (Recharge 5-6)" -> "Binding Snare (Recharge 5-6)" — this row is snare and does what every snare row does; a bespoke name would promise more than the text delivers
[reskin] sort: "whose vines grab and hold trespassers" — needs a row (Vines that grab and hold creatures is a distinct ability not covered by Adhesive or Binding Snare)
[reskin] pick at the catch-up point: "whose vines grab and hold trespassers" -> snare (partial) — not placed: the template is already on the sheet; the request goes to the catch-up call
[reskin] repair: 1 clause(s) with no row — "whose vines grab and hold trespassers"; one targeted call with the sheet as context
[reskin] repair answer: attacks 0, saves 0, traits 0, reactions 0, answered [{"clause":"whose vines grab and hold trespassers","row":"Binding Snare"}], unplaced []
[reskin] clause already answered: "whose vines grab and hold trespassers" is carried by "Binding Snare" in different words — the call read the sheet and declined to answer it twice
[reskin] repair: the answer held no rows — the clauses stay unplaced
[reskin] weapons answered: Scythe = glaive
[reskin] weapon declared: "Scythe" is a glaive — the call's own answer
[reskin] weapon dice follow the weapon: the GM's "Scythe" is a glaive (d10) — "14 (2d8 + 5)" becomes "16 (2d10 + 5)"
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] name-canon stands down: the path answered homebrew on "a scarecrow lord with a great scythe" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] lint: 0 findings
[reskin] audit: [Binding Snare (Recharge 5-6): The brambles are a b… damage; Immunity to Poison and Psychic damage)")]
[reskin] audit defect: Actions/"Binding Snare" [catalog] medium untrackable — The brambles are a breakable object that the rules never locate in space, so the table cannot tell whether a creature can reach it, target it, or whether it moves with the target. — State where the brambles appear and that they occupy the target's space or an adjacent square, so their reachability and targeting are defined. (about: "until the brambles is destroyed (AC 12; HP 15; Vulnerability to Fire damage; Immunity to Poison and Psychic damage)")
[reskin] seed share: 0 of 2 signature row(s) came from a seed — the sameness metric
[reskin] [gap] creatures entering the vine-choked ground must save or be held in place with speed 0 — "The pumpkin king sows its field as it walks: the ground within its reach becomes matted with thorned vine-tendrils, so it ignores difficult terrain and creatures entering the vine-choked ground must make a Strength saving throw or have their speed reduced to 0 by gripping vines until the start of their next turn." — Pumpkin King [seat: trait [trait/always/movement]] (closest offered: adhesive) [effect: condition] [menu: adhesive spider-climb terrain-walk aberrant-ground earth-glide tunneler relentless-pursuit bound false-appearance phobia bloodied-fury blood-frenzy pack-tactics death-restoration berserk shielded-mind relic-object undead-fortitude kill-denial composed:zone:terrain warded-mending truth-aura fear-aura gaze-aura] [same-cell unoffered: blink web-walker self-invisibility rally focus feint-slip phase-slip] [same-seat rejected: faultless-tracker:body-verdict web-walker:body-verdict uncanny-sense:body-verdict evasion:role marking-light:body-verdict sealed-body:body-verdict guarded-stance:role mimicry:body-verdict assassinate:role blurred-form:role death-burst:body-verdict] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 2 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path homebrew
[reskin] record reconciled: "Scythe" no longer imposes Grappled, Restrained — the clause left, so the record goes with it
[reskin] escape dc: Adhesive → DC 16 (8 + PB + STR; a late row wore another number)
[reskin] done: "Pumpkin King" — donor brute-8-grappler, CR 8
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[judge] 1 request(s): 1 yes, 0 part, 0 no
[judge] "whose vines grab and hold trespassers" — yes (Binding Snare) [engine: answered (Binding Snare)]
```

---

## r1-02-shadow-harvest-reaper

## 02. Shadow Harvest Reaper — CR 7

**Input:** `a reaper with a scythe whose shadow seizes the living and will not let go`
**Donor:** lurker-5-phantom -> CR 7
**Signature:** library

### Block
```
Shadow Harvest Reaper

Medium Undead, Neutral Evil

AC 13
Initiative +4 (14)

HP 105 (14d8 + 42)

Speed 5 ft., Fly 60 ft. (hover)

MOD
SAVE
STR
6
-2
-2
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
16
+3
+3
CHA
18
+4
+4

Skills Stealth +7

Resistances Bludgeoning, Piercing, Slashing

Immunities Poison; Charmed, Exhaustion, Grappled, Paralyzed, Petrified, Poisoned, Prone, Restrained

Senses darkvision 120 ft.; Passive Perception 14

Languages Common plus the languages it knew in life

CR 7 (XP 2,900; PB +3)

Traits

Seized Shadow. While a creature is Grappled by the harvest reaper's seized shadow, the harvest reaper's Scythe attacks against that creature cannot miss, and the harvest reaper can move at full Fly Speed while hauling any number of shadow-held victims along with it.

Incorporeal Movement. The harvest reaper can move through other creatures and objects as if they were Difficult Terrain. It takes 5 (1d10) Force damage if it ends its turn inside an object.

Sunlight Sensitivity. While in sunlight, the harvest reaper has Disadvantage on ability checks and attack rolls.

Actions

Multiattack. The harvest reaper makes two Scythe attacks.

Scythe. Melee Attack Roll: +7, reach 10 ft. 15 (2d10 + 4) Slashing damage plus 10 (3d6) Necrotic damage. If the target is a Medium or smaller creature, it has the Grappled condition (escape DC 14) and is carried by the harvest reaper; the harvest reaper can drop it as part of its movement, and a dropped target falls. This effect can be applied only once per turn.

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
[path] refused: print_body "Reaper" is not in the corpus
[path] homebrew — "a reaper with a scythe whose shadow seizes the living and will not let go" (call)
[route] lurker-phantom type=Undead mechanics=grapple — casts: the call reads no worked magic here | hold_shape: medium on the GM's own words "whose shadow seizes the living and will " | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | lurker-phantom: ✓ ("a reaper with a scythe whose shadow seiz") | brute-grappler: the call read "seizes" as not meaning that mechanic here — no override | lurker-phantom stands: every key that would override it was read as a figure of speech | lurker-phantom: no line key in the words — the model's read of its quote
[concept] hints: grappler→style ✓ ("shadow seizes the living")
[concept] resolve: archetype=lurker type=Undead typeFrom=the route call themes=grave/grasping mind=sapient style=phantom energy=Necrotic mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: grapple
[concept] signature elements: a living shadow that seizes and will not let go [behavior] | the reaper's scythe [object] | an incorporeal phantom that drifts through walls [body]
[concept] identity: The reaper opens by drifting through a wall or floor into reach, then swings its scythe on a tether of living shadow — every cut leaves the victim's own shade clutching at their ankles, so the wounded slow and stumble while the reaper circles. Each round it reaps the held: shadow-seized prey take the scythe's edge with no escape, and the reaper will not give up a catch to pursue a fresh one, dragging its rooted victims along its hunt. It is patient, deliberate and utterly without doubt — it fights to the death, and the death arrives on a shadow's timetable.
[concept] lore: A grave-tiller's soul that refused the afterlife bound itself to the blade it once swung, and now it wanders the world harvesting the living whose shadows it can grip first.
[reskin] mind tier: INT 12 -> 15 — the call read this creature as capable at CR 7
[reskin] mind tier: WIS 14 -> 18 — the call read this creature as formidable at CR 7
[reskin] mind tier: CHA 15 -> 18 — the call read this creature as formidable at CR 7
[reskin] donor: lurker-5-phantom -> CR 7
[reskin] seats: action <- "a living shadow that seizes and will not let go" | trait <- "the reaper's scythe"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] named parts: Scythe (slot) — the user's words, the engine's numbers
[reskin] energy rides the named weapon: "Scythe" is a scythe, so the blow stays Slashing and Necrotic rides it rather than folding into the blow (print: 11 of 53 weapon rows carry an energy rider)
[reskin] named parts landed: 1 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the harvest reaper" — the call's own answer (kind), built from the name
[reskin] inline form: "the harvest reaper" — the model's own reading of the name
[reskin] the sheet's declared ask: grapple — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] lacks not claimed: "will not let go" reads like a lack to the words, and the call's list did not name it
[reskin] asked field dropped: the call answered mechanic "grapple" for "will not let go" but quoted "will not let go", which is not the GM's own words
[reskin] the clause is its own quote: trigger "at_will" stands on "will not let go" — the call offered no separate quote and needs none (1b)
[reskin] the clause is its own quote: limit "at_will" stands on "will not let go" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "a reaper with a scythe whose shadow seizes the living" -> has (descriptive), head | "will not let go" -> has (mechanical) [asked: at_will/at_will/condition]
[reskin] open asks handed to the idea call: "will not let go"
[reskin] idea anchored: action — "When the harvest reaper hits a creature with its Scythe, the victim's " answers the GM's "will not let go"
[reskin] idea unanchored: trait — "While a creature is Grappled by its seized shadow, the harvest reaper'" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 20 of 37 answered; not true of this body: snare-bolt, uncanny-sense, faultless-tracker, energy-aura, zone-seed, false-appearance, blighted-ground, seal, wail, spew, gaze-aura, coating, adhesive
[reskin] pick: "will not let go" — snatch (partial); not acted on: called partial, not exact — missing: grabs and carries the target rather than a shadow that seizes and holds the living
[reskin] menu: taste stands down — action answers the GM's "will not let go", so role and style do not filter the menu (legality still does); 10 template(s) offered
[reskin] menu pruned: action — phase-slip (the sheet cannot render them)
[reskin] signature idea (action): "When the harvest reaper hits a creature with its Scythe, the victim's shadow peels from the floor and seizes it — the target is Grappled (escape DC normally derived) as its own shade clamps around its ankles, and the shadow drags with the victim wherever it moves. The Grapple ends only when the reaper is destroyed or the victim uses its action to tear free." [rider/on_hit/condition] [family: mark] — menu: affliction, contagion, stunning-strike, charge-push, hook-rider, pounce, isolation, life-drain, snatch, charge (+ shelf: lure, pull-through, ground-burst, pacify, escalating-dread, terror-pulse, slow-bolt, sensory-strike, delayed-brand, thrown-burst, execute, disarm, push-prone, thrown-burst-seed, curse-debt, reveal, wind-up, patient-defense, self-invisibility, focus, feint-slip, rampage, blink, lay-on-hands, second-wind, aggro-curse, riposte, answering-strike)
[reskin] composed candidates: none action — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — grapple: hook-rider, snatch
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does condition; leading: hook-rider (on_hit/movement), snatch (on_hit/condition), affliction (on_hit/condition)
[reskin] keys would have bound: action — blink (shadow)
[reskin] classification handed to the fit call: mechanic=grapple shape=condition when=at_will often=at_will
[reskin] word match declined by the call: hook-rider, charge-push, affliction, contagion, stunning-strike, pounce, life-drain, isolation, charge, execute, ground-burst — the key word does not mean the mechanic here
[reskin] pick kept on the GM's own words: action — "snatch" has no key-table verb, but the call quotes "a reaper with a scythe whose shadow seizes the living and will not let go" from the description
[reskin] rider gated: "snatch" imposes a hold with no save — once per turn
[reskin] signature rider: snatch -> Scythe (appended; On a hit, the target is Grappled by its own shadow and carried along wherever it [shape fit, no verb match])
[reskin] condition rider rides the attack: trait — the payoff family composes a rider, so the idea is re-seated trait/always -> rider/on_hit; a condition imposed on a hit belongs on the attack row, with print's escape DC
[reskin] signature idea (trait): "While a creature is Grappled by its seized shadow, the harvest reaper's Scythe attacks against that creature cannot miss — the rooted shade holds it still on the blade's path — and the reaper may move at full Fly speed while hauling any number of shadow-held victims along with it, their shades stretched taut behind it." [rider/on_hit/condition] [family: payoff] — menu: affliction, contagion, stunning-strike, charge-push, hook-rider, pounce, isolation, life-drain, snatch (+ shelf: spider-climb, phobia, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, shielded-mind, evasion, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura, assassinate, kill-denial, berserk)
[reskin] verb gate stands down: trait — no template shares a verb, but 6 template(s) whose declared stamps match the idea (on_hit/condition): affliction, contagion, stunning-strike, pounce, life-drain, snatch; the declared data is the warrant and the call is worth making
[reskin] composed candidates on the menu: trait — composed:payoff:condition (the payoff family's options, built before the call looks)
[reskin] declared mechanic leads the menu: trait — grapple: hook-rider, snatch
[reskin] menu ordered by the idea's stamps: trait — idea fires on_hit/does condition; leading: hook-rider (on_hit/movement), snatch (on_hit/condition), affliction (on_hit/condition)
[reskin] classification handed to the fit call: mechanic=grapple shape=condition when=at_will often=at_will
[reskin] word match declined by the call: hook-rider, affliction, contagion, stunning-strike, pounce, life-drain, composed:payoff:condition, charge-push, isolation — the key word does not mean the mechanic here
[reskin] closest refused: trait — "snatch" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: grapples the target so its Scythe attacks against it cannot miss and i)
[reskin] seat answered, but: the call said "While a creature is Grappled by its seized shadow, the harvest reaper's Scythe attacks against that creature cannot miss" is carried by "Seized Shadow", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("grapples the target so its Scythe attacks against it cannot miss and i") and wrote a trait instead: "Seized Shadow" -> Traits. While a creature is Grappled by the harvest reaper's seized shadow, the harvest reaper's Scythe attacks against that cre
[reskin] authored row numbers: "Seized Shadow" — the call declared 0 number(s) promised
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Seized Shadow" ("While a creature is Grappled by its seized shadow, the harvest reaper's Scythe attacks against that creature cannot miss — the rooted shade holds it still on th [authored: the catalog held no shape for it]")
[reskin] sort: "will not let go" — already on the sheet as "Seized Shadow" (grappled victims held and hauled)
[reskin] credit check: 1 request(s) — 0 yes, 1 part, 0 no
[reskin] weapons answered: Scythe = glaive
[reskin] weapon declared: "Scythe" is a glaive — the call's own answer
[reskin] weapon dice follow the weapon: the GM's "Scythe" is a glaive (d10) — "13 (2d8 + 4)" becomes "15 (2d10 + 4)"
[reskin] weapon reach follows the weapon: the GM's "Scythe" is a glaive — reach 5 ft becomes 10 ft
[reskin] languages by mind: "None" -> "Common plus the languages it knew in life" (sapient)
[reskin] immunities stamped for type: Undead + donor suite -> Poison; Charmed, Exhaustion, Grappled, Paralyzed, Petrified, Poisoned, Prone, Restrained
[reskin] resistances derived: Bludgeoning, Piercing, Slashing
[reskin] name-canon stands down: the path answered homebrew on "a reaper with a scythe whose shadow seiz" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] typed row kept over the budget: Traits/"Seized Shadow" stays — it was written for the typed clause "will not let go", and the budget limits only rows the engine invents
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Seized Shadow" [no template]
[reskin] asked but unanswered: "will not let go" asked for at_will/at_will and no row binds the clause
[reskin] lint fixed: term-caps — the lint's own deterministic surgery, applied before the gate reads the sheet
[reskin] lint: 0 findings
[reskin] element expressed: Seized Shadow carries "a living shadow that seizes and will not let go" — "While a creature is Grappled by the harvest reaper's seized shadow"
audit span not verbatim, dropped: Seized Shadow the harvest reaper can drop it as part of its movement, and a dropped target falls
[reskin] audit: [Seized Shadow: The grapple's escape DC only releas…any number of shadow-held victims along with it"), Seized Shadow: An attack that automatically hits c…cythe attacks against that creature cannot miss"), Scythe: A Scythe is swung, not a grabbing appendag…ape DC 14) and is carried by the harvest reaper")]
[reskin] audit defect: Traits/"Seized Shadow" [model-written] medium open_ended — The grapple's escape DC only releases the victim on the ground; Seized Shadow lets the reaper haul victims into the air at full speed with no altitude limit, and nothing states how a victim in midair resolves escape from a creature that is flying over open space, leaving a state with no rules-legal response for the held target. — Have the carried clause state the victim drops when the escape succeeds and that the reaper can only carry a victim over ground it could hover above, or add that the shadow-grapple carries the victim without lifting it off the surface. (about: "the harvest reaper can move at full Fly Speed while hauling any number of shadow-held victims along with it")
[reskin] audit defect: Traits/"Seized Shadow" [model-written] medium other — An attack that automatically hits contradicts the Scythe's own attack roll structure and removes the only counterplay against a Grappled victim's damage, so the trait's name promises a seize that is checked but the text delivers unmissable damage. — Make the trait grant Advantage on Scythe attacks against shadow-held victims rather than auto-hit, keeping the roll as the escape point. (about: "the harvest reaper's Scythe attacks against that creature cannot miss")
[reskin] audit defect: Actions/"Scythe" [model-written] medium other — A Scythe is swung, not a grabbing appendage, and the Grappled condition plus being carried is a shadow-seizure mechanic that the attack's own weapon fiction does not perform. — Have the shadow seize the target as a separate flourish of the Seized Shadow trait triggered by the Scythe hit, so the swing and the seizure are not the same verb. (about: "it has the Grappled condition (escape DC 14) and is carried by the harvest reaper")
[reskin] clause unresolved: "Seized Shadow" carries "While a creature is Grappled by its seized shadow, the h", which matches no clause on the sheet — no coverage credit by id
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] weapon keeps its hold: "Scythe" is a scythe and grapples, but "Seized Shadow" needs a creature it is grappling; the hold stays so that row can fire
[reskin] done: "Shadow Harvest Reaper" — donor lurker-5-phantom, CR 7
[reskin] ledger: 1 ask(s) — 1 answered (0 by receipt or anchor, 0 handed, 1 by the sort), 0 mismatch, 0 open
[judge] 1 request(s): 0 yes, 1 part, 0 no
[judge] "will not let go" — part (Scythe) — missing: it can drop the victim and they can escape, so it does not never let go [engine: answered (Seized Shadow)]
```

---

## r1-03-grip-hound

## 03. Grip Hound — CR 5

**Input:** `a dock enforcer with a lead pipe who grabs people by the collar`
**Donor:** brute-5-grappler -> CR 5
**Signature:** library

### Block
```
Grip Hound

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

Splintering Finish. While the grip hound attacks a creature that has the Restrained or Blinded condition with its Lead Pipe, the grip hound's Lead Pipe attacks score a Critical Hit on a roll of 19 or 20, and a Lead Pipe attack against a creature that has the Restrained or Blinded condition deals an extra 9 (2d8) Bludgeoning damage.

Actions

Multiattack. The grip hound makes three Lead Pipe attacks. It can replace one attack with a use of Shield Bash.

Lead Pipe. Melee Attack Roll: +7, reach 5 ft. 13 (2d8 + 4) Bludgeoning damage. If the target is a Large or smaller creature, it has the Grappled condition (escape DC 15). While Grappled, the target has the Restrained condition.

Shield Bash. Strength Saving Throw: DC 15, one creature within 5 feet that the grip hound can see. Failure: 9 (2d4 + 4) Bludgeoning damage. If the target is a Medium or smaller creature, it has the Prone condition.

Reactions

Parry. Trigger: The grip hound is hit by a melee attack roll while holding a weapon. Response: The grip hound adds 3 to its AC against that attack, possibly causing it to miss.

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
[path] class_npc — class fighter — "dock enforcer" (call)
[route] brute-grappler type=Humanoid mechanics=grapple, engulf — casts: the call reads no worked magic here | hold_shape: grip on the GM's own words "grabs people by the collar" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-grappler: ✓ ("grabs people by the collar") | brute-grappler: key "grabs" (class verb)
[concept] hints: grappler→style ✓ ("grabs people by the collar")
[concept] resolve: archetype=brute type=Humanoid typeFrom=the route call themes=armed/grasping mind=sapient style=grappler energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: grapple, engulf
[concept] signature elements: seizing prey by the collar [behavior] | a lead pipe swung to soften and finish [object] | relentless grip that never lets go [behavior]
[concept] identity: It opens by wading in behind a loaded lead pipe, cracking ribs to soften a mark before it ever reaches out; once bloodied prey stumbles, it lurches forward and seizes a collar in a closed fist, hauling the victim up and holding them there while the pipe comes down again and again. It works the length of a dock like a man doing a job — patient, sure-handed, and utterly unwilling to let go of something it has already caught, so it fights to the death rather than release a grip.
[concept] lore: Dock enforcers are hired muscle from the wharf guilds, men who collect debts and disappear troublemakers at the waterline, and the lead pipe in their hand is less a weapon than a receipt.
[reskin] [path] class body: the fighter stands on the Gladiator — the class's own print block, nearest CR 5
[reskin] print canon defenses: HP 99 -> 112, AC 14 -> 16 — the Gladiator's at its own CR (a kobold sat at 21 HP where print is 7, critic form-ten 2026-10-01)
[reskin] print canon armor: 16 (studded leather, shield) — print's Gear line; the 2014 sheet prints it (the Goblin Boss wore "splint", canaries 2026-10-12)
[reskin] print canon array: STR 18, DEX 15, CON 16, INT 10, WIS 12, CHA 15 — the Gladiator's at its own CR; attack +6 -> +7, DC 15 (print's)
[reskin] donor: brute-5-grappler -> CR 5
[reskin] seats: action <- "seizing prey by the collar" | trait <- "a lead pipe swung to soften and finish"
[reskin] [path] decides: class_npc on the Gladiator · class fighter (the matcher would have said homebrew)
[reskin] print canon: "a dock enforcer with a lead pipe who grabs people by the collar" heads on the Gladiator — print's rows ride along; the seat stays
[reskin] engulf engine: Cage — the body's own verb
[reskin] class kit: riposte — the sheet cannot carry it here (role, CR band, movement or a denial)
[reskin] class kit: fighter — "dock enforcer": nothing to add — the sheet already answers it
[reskin] inline declared: "the grip hound" — the call's own answer (kind), built from the name
[reskin] inline form: "the grip hound" — the model's own reading of the name
[reskin] the sheet's declared ask: grapple — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a dock enforcer with a lead pipe" -> has (descriptive), head | "grabs people by the collar" -> has (mechanical) [asked: condition] [askMechanic: grapple]
[reskin] chassis answer withheld: "grabs people by the collar" asks grapple and the chassis's "Lead Pipe" carries it — but this sheet heads on the Gladiator, whose own rows do not, and that row ships as print's. The ask stays open for the seats
[reskin] open asks handed to the idea call: "grabs people by the collar" [grapple] (1 descriptive head(s) withheld — the call is shown asks, not the creature)
[reskin] idea anchored: action — "As a bonus action, the grip hound makes a Collar Grab against one crea" answers the GM's "grabs people by the collar"
[reskin] idea unanchored: trait — "A lead pipe swung to soften and finish: the grip hound's Lead Pipe att" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 29 of 29 answered; not true of this body: shield-bash, active-toll, random-ray, spew, herd, drain, shell-withdraw, rally, coating, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, aberrant-ground, faultless-tracker, web-walker, uncanny-sense, marking-light, sealed-body, warded-mending, mimicry, gaze-aura, death-burst, kill-denial, life-drain
[reskin] engulf engine withheld: Bonus Actions/"Cage" leaves — the route call read this creature's hold as grip, not contain; the grapple stands and citations of the row are swept
[reskin] pick: "grabs people by the collar" — none (none); not acted on: no template — missing: Already answered by the existing Lead Pipe row's Grappled-on-hit effect; no template does the collar
[reskin] menu: taste stands down — action answers the GM's "grabs people by the collar", so role and style do not filter the menu (legality still does); 8 template(s) offered
[reskin] menu pruned: action — push-prone, exploiter (the sheet cannot render them)
[reskin] signature idea (action): "As a bonus action, the grip hound makes a Collar Grab against one creature within reach: a Strength saving throw. On a failure, the target is Grappled (escape DC 15) and the grip hound can immediately drag it up to its Speed toward itself or along the ground, the victim's heels scraping the boards the whole way." [bonus_action/save/condition] — menu: second-wind, aggro-curse, self-invisibility, focus, rampage, patient-defense, lay-on-hands, feint-slip (+ shelf: condition-payoff, ground-burst, escalating-dread, terror-pulse, thrown-burst-seed, wind-up, execute, lure, pull-through, pacify, slow-bolt, sensory-strike, disarm, delayed-brand, curse-debt, reveal, answering-strike, riposte, stunning-strike, charge-push, pounce, isolation, charge)
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: aggro-curse (save/movement), thrown-burst-seed (save/damage), second-wind (always/resource)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=condition
[reskin] word match declined by the call: aggro-curse, thrown-burst-seed, second-wind, self-invisibility, focus, rampage, patient-defense, lay-on-hands, feint-slip — the key word does not mean the mechanic here
[reskin] closest refused: action — "feint-slip" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: a save-forced grapple that drags the victim along the ground)
[reskin] seat authoring refused: action — the authored row re-imposes Grappled, which this sheet's own attack row already applies; that fiction belongs in the attack's rider and the nearest template stands in
[reskin] seat asked again: action — the first answer was refused (the row re-imposes a condition this sheet's own attack already applies); asking once more with the reason
[reskin] seat authored nothing: action — the call was asked to write a bonus action for "As a bonus action, the grip hound makes a Collar Grab against one crea" and wrote no row of that kind
[reskin] seat refused twice: action — first: the row re-imposes a condition this sheet's own attack already applies; second: you wrote no row of the kind asked for (a bonus action); the seat stays empty
[reskin] the declared ask's own template lands: action — the sheet's declared ask is "grapple", the seat that carries it ended with no row, and "pull-through" answers that mechanic and was not declined as a word mismatch (owner's R4)
[reskin] free signature row: action — "pull-through" quotes nothing the GM typed and matches no key-table verb, but the call names the element it expresses: "seizing prey by the collar" — a receipt the trait seat can produce. Earns no clause credit; the twist/class path allows 1 and this is number 1
[reskin] seat takes its clause: "Collar Grab" is HANDED "grabs people by the collar" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] pull-through declined — no verb matched: "Collar Grab" fitted by shape alone, and this template is reached by a verb — through walls, drown, phase — because what it writes is a body passing through solid matter. The seat goes on as it does for any other miss (owner, 21 November)
[reskin] signature idea (trait): "A lead pipe swung to soften and finish: the grip hound's Lead Pipe attacks score a Critical Hit on a roll of 19 or 20, and against a creature that has the Restrained or Blinded condition it deals an extra 9 (2d8) Bludgeoning damage. It works the splinters into a mark that cannot fight back." [trait/always/damage] [family: payoff] — menu: phobia, terrain-walk, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura, assassinate (+ shelf: weapon-lodge)
[reskin] verb gate stands down: trait — no template shares a verb, but 3 template(s) whose declared stamps match the idea (always/damage): blood-frenzy, pack-tactics, assassinate; the declared data is the warrant and the call is worth making
[reskin] composed candidates: none trait — the payoff family composes a rider and this is the trait seat
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does damage; leading: blood-frenzy (always/damage), pack-tactics (always/damage), assassinate (always/damage)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=condition
[reskin] word match declined by the call: blood-frenzy, pack-tactics, assassinate, phobia, terrain-walk, bloodied-fury, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura — the key word does not mean the mechanic here
[reskin] closest refused: trait — "blood-frenzy" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: grabs a target and restrains it, letting its attacks hit the grabbed f)
[reskin] seat answered, but: the call said "A lead pipe swung to soften and finish: the grip hound's Lead Pipe attacks score a Critical Hit on a roll of 19 or 20, a" is carried by "Splintering Finish", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("grabs a target and restrains it, letting its attacks hit the grabbed f") and wrote a trait instead: "Splintering Finish" -> Traits. While the grip hound attacks a creature that has the Restrained or Blinded condition with its Lead Pipe, the grip hound'
[reskin] authored row numbers: "Splintering Finish" — the call declared 1 number(s) promised
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Splintering Finish" ("A lead pipe swung to soften and finish: the grip hound's Lead Pipe attacks score a Critical Hit on a roll of 19 or 20, and against a creature that has the Restr [authored: the catalog held no shape for it]")
[reskin] sort: "grabs people by the collar" — already on the sheet as "Lead Pipe" (grapple on hit with the pipe)
[reskin] credit check: 1 request(s) — 0 yes, 1 part, 0 no
[reskin] weapons answered: Lead Pipe = club
[reskin] weapon declared: "Lead Pipe" is a club — the call's own answer
[reskin] weapon dice keep the budget's die: "Lead Pipe" is a club (d4), but 5d4 passes print's largest d4 attack row (3d4) — "17 (3d8 + 4)" stands
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] print canon type: the call answered type_source=user for humanoid, but the GM's words do not name it — the Gladiator's own type stands
[reskin] print canon alignment: Neutral Evil -> Neutral — the Gladiator's (the Kobold printed Chaotic Neutral — the critic's second species read)
[reskin] print canon yields: "Lead Pipe" keeps its name — its name is the GM's own words; the Gladiator's Spear does not replace the GM's weapon
[reskin] print canon multiattack: "the grip hound makes three Spear attacks. It can replace one attack with a use of Shield Bash." — the Gladiator's own
[reskin] print canon saves: proficient in STR, DEX, CON, WIS — the Gladiator's own set, at this sheet's stats and PB 3 (changed DEX, CON, WIS)
[reskin] print canon skills: "Athletics +7, Perception +4" -> "Athletics +10, Performance +5" — the Gladiator's own skills, each derived from this sheet's stat and PB
[reskin] print canon row: Actions/Shield Bash — the Gladiator's own
[reskin] print canon row: Reactions/Parry — the Gladiator's own
[reskin] multiattack reconciled: "Spear" is no row on this sheet — the Multiattack cites "Lead Pipe" instead
[reskin] dead name still carried — "Shield Bash" names a row that is still on the sheet; no sweep
[reskin] final price: print's Multiattack: the round ran 51 against the card's 40 — the attack rows re-solve at 82% (3 attacks off one row after a supersede)
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Splintering Finish" [no template]
[reskin] lint: orphan-condition-ref: "Blinded" is referenced as a state but nothing on the sheet applies it
[reskin] element expressed: Splintering Finish carries "seizing prey by the collar" — "While the grip hound attacks a creature that has the Restrained or Blinded condi"
[reskin] audit: [Splintering Finish: The extra damage only triggers…ition deals an extra 9 (2d8) Bludgeoning damage"), Splintering Finish: The trait's Blinded clause ref…re that has the Restrained or Blinded condition")]
[reskin] audit defect: Traits/"Splintering Finish" [model-written] medium weak — The extra damage only triggers against Restrained or Blinded targets, yet Lead Pipe's own grapple creates Restrained from the same attack roll, so the extra dice can never apply on the hit that imposes the state and the trait delivers no additional payoff for seizing prey by the collar. — Make the extra damage apply on Lead Pipe hits against creatures the hound has already grappled, or after the collar-grab lands. (about: "a Lead Pipe attack against a creature that has the Restrained or Blinded condition deals an extra 9 (2d8) Bludgeoning damage")
[reskin] audit defect: Traits/"Splintering Finish" [model-written] high dead_reference — The trait's Blinded clause references a condition no entry in this block can impose, so half its trigger is dead and the row reads as if the creature blinds targets when it never does. — Strip the Blinded reference or add an ability that actually imposes Blinded. (about: "While the grip hound attacks a creature that has the Restrained or Blinded condition")
[reskin] clause unresolved: "Splintering Finish" carries "A lead pipe swung to soften and finish: the grip hound's", which matches no clause on the sheet — no coverage credit by id
[reskin] [gap] a save-forced grapple that drags the victim along the ground — "As a bonus action, the grip hound makes a Collar Grab against one creature within reach: a Strength saving throw. On a failure, the target is Grappled (escape DC 15) and the grip hound can immediately drag it up to its Speed toward itself or along the ground, the victim's heels scraping the boards the whole way." — Grip Hound [seat: action [bonus_action/save/condition]] (closest offered: feint-slip) [effect: condition] [menu: aggro-curse thrown-burst-seed second-wind self-invisibility focus rampage patient-defense lay-on-hands feint-slip] [same-cell unoffered: swallow gaze-single snare seal shield-bash lure random-ray pacify escalating-dread terror-pulse snare-bolt sensory-strike push-prone reveal exploiter] [same-seat rejected: none] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path class_npc
[reskin] weapon keeps its hold: "Lead Pipe" is a club and grapples, but the GM asked for the hold ("grabs people by the collar")
[reskin] done: "Grip Hound" — donor brute-5-grappler, CR 5
[reskin] ledger: 1 ask(s) — 1 answered (0 by receipt or anchor, 0 handed, 1 by the sort), 0 mismatch, 0 open
[judge] 1 request(s): 1 yes, 0 part, 0 no
[judge] "grabs people by the collar" — yes (Lead Pipe) [engine: answered (Lead Pipe)]
```

---

## r1-04-caravan-scoop-ogre

## 04. Caravan Scoop Ogre — CR 4

**Input:** `an ogre with a greatclub that snatches up halflings in its free hand`
**Donor:** brute-2 -> CR 4
**Signature:** library

### Block
```
Caravan Scoop Ogre

Large Giant, Chaotic Evil

AC 13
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

Greatclub. Melee Attack Roll: +6, reach 5 ft. 26 (5d8 + 4) Bludgeoning damage, and if the target is Large or smaller, it is pushed up to 10 feet straight away from the scoop ogre.

Javelin. Melee or Ranged Attack Roll: +6, reach 5 ft. or range 30/120 ft. 26 (5d8 + 4) Piercing damage, and if the target is Large or smaller, it is pushed up to 10 feet straight away from the scoop ogre.

Snatching Hand. Dexterity Saving Throw: DC 13, one creature within 5 feet. Failure: The target has the Grappled condition (escape DC 14).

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
[path] twist — Ogre (is) — "an ogre" (call)
[route] brute-grappler type=Giant mechanics=grapple, engulf — casts: the call reads no worked magic here | hold_shape: grip on the GM's own words "snatches up halflings in its free hand" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-grappler: ✓ ("snatches up halflings in its free hand") | brute-grappler: no line key in the words — the model's read of its quote
[concept] resolve: archetype=brute type=Giant typeFrom=the route call themes=bestial/grasping mind=bestial style=grappler energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: grapple, engulf
[concept] signature elements: snatching small prey in one free hand [behavior] | the greatclub swung in crushing arcs [object] | thick ogre hide that shrugs off blows [body]
[concept] identity: It wades in swinging the greatclub in wide, shattering arcs to scatter the front rank, then spends every round after that reaching past the fighters with its free hand to scoop up the smallest enemy it can see and hold them kicking overhead as a living shield. Thick hide shrugs off the party's answer and it never backs down, grinding the grabbed prey against its slab of a belly while the club keeps the rest at bay — too dim to plot, too stubborn to flee, and happy to squeeze the fight out of anyone it catches.
[concept] lore: Mountain ogres that learned a club is worth more than a fist grew fond of raiding halfling caravan roads, and now the tribe's biggest brute keeps a pouch of snatched travelers as a badge of rank and a snack between fights.
[reskin] print canon route: the Ogre's body outranks the grappler seat — no verb in the words names it; the plain brute line
[reskin] print canon array: STR 19, DEX 8, CON 16, INT 5, WIS 7, CHA 7 — the Ogre's, STR fitted to +6
[reskin] donor: brute-2 -> CR 4
[reskin] seats: action <- "snatching small prey in one free hand" | trait <- "the greatclub swung in crushing arcs"
[reskin] [path] decides: twist on the Ogre (the matcher agrees)
[reskin] print canon: "an ogre with a greatclub that snatches up halflings in its free hand" heads on the Ogre — print's rows ride along; the seat stays
[reskin] named parts: Greatclub (slot) — the user's words, the engine's numbers
[reskin] named parts landed: 1 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] features: Push on Greatclub — the feature table, no call
[reskin] class kit: none — the twist path takes no class kit
[reskin] inline declared: "the scoop ogre" — the call's own answer (kind), built from the name
[reskin] inline form: "the scoop ogre" — the model's own reading of the name
[reskin] the sheet's declared ask: grapple — the route call's one answer for the whole concept
[reskin] alignment by mind: "Chaotic Neutral" -> Unaligned — a Giant the call reads as bestial at INT 5 holds no ethics (owner's ruling, 2026-11-15)
[reskin] lacks asked: nothing taken away
[reskin] clauses: "an ogre with a greatclub" -> has (descriptive), head | "snatches up halflings in its free hand" -> has (mechanical) [asked: condition] [askMechanic: grapple]
[reskin] open asks handed to the idea call: "snatches up halflings in its free hand" [grapple]
[reskin] idea anchored: action — "The ogre's free hand darts past the front rank and seizes the smallest" answers the GM's "snatches up halflings in its free hand"
[reskin] idea unanchored: trait — "The greatclub never swings at a lone target — whenever the scoop ogre " names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 33 of 33 answered; not true of this body: shield-bash, active-toll, random-ray, spew, herd, drain, shell-withdraw, rally, coating, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, sealed-body, warded-mending, mimicry, gaze-aura, death-burst, kill-denial, life-drain
[reskin] pick: "snatches up halflings in its free hand" — none (none); not acted on: no template — missing: seizing a halfling in its free hand; no template grabs or restrains a creature
[reskin] menu: taste stands down — action answers the GM's "snatches up halflings in its free hand", so role and style do not filter the menu (legality still does); 17 template(s) offered
[reskin] signature idea (action): "The ogre's free hand darts past the front rank and seizes the smallest creature it can see that is not already in its grip — a Medium or smaller creature — forcing it to make a Dexterity saving throw. On a failure the target is Grappled (escape DC) and yanked into the ogre's space, held overhead; while the ogre has a creature Grappled this way, it can't use that hand for anything else." [action/save/condition] [family: drag] — menu: trample, leap, ground-burst, escalating-dread, terror-pulse, push-prone, thrown-burst-seed, wind-up, execute, lure, pull-through, pacify, slow-bolt, sensory-strike, disarm, curse-debt, reveal (+ shelf: delayed-brand, rampage, second-wind, aggro-curse, self-invisibility, focus, patient-defense, lay-on-hands, feint-slip, answering-strike, riposte, charge-push, hook-rider, pounce, charge, isolation)
[reskin] composed candidates: none action — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — grapple: pull-through, hook-rider
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: pull-through (save/movement), hook-rider (on_hit/movement), escalating-dread (save/condition)
[reskin] keys would have bound: action — disarm (snatch)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=condition
[reskin] word match declined by the call: pull-through, hook-rider, reveal, slow-bolt, disarm — the key word does not mean the mechanic here
[reskin] closest refused: action — "push-prone" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: grapples one small creature and yanks it into the creature's space to )
[reskin] authored row answers the GM: action — "Snatching Hand" was written for "snatches up halflings in its free hand", so it is NOT a free row and never competes for the free-row slot; the card ceiling still governs it
[reskin] seat authored the row: action — the call refused every template for no_fit ("grapples one small creature and yanks it into the creature's space to ") and wrote an action instead: "Snatching Hand" -> Actions. *Dexterity Saving Throw*: DC 13, one creature within 5 feet. *Failure:* The target has the Grappled condition (escape DC
[reskin] authored row numbers: "Snatching Hand" — the call declared (unanswered) number(s) promised
[reskin] signature authored: no template — the seat wrote it -> Actions/"Snatching Hand" ("The ogre's free hand darts past the front rank and seizes the smallest creature it can see that is not already in its grip — a Medium or smaller creature — forc [authored: the catalog held no shape for it]")
[reskin] signature idea (trait): "The greatclub never swings at a lone target — whenever the scoop ogre attacks with its Greatclub, it can sweep the arc wide, forcing every creature of its choosing within the club's reach to make a Dexterity saving throw, taking the club's bludgeoning damage on a failure and half as much on a success while the front rank scatters." [trait/always/damage] [family: nova] — menu: phobia, terrain-walk, bloodied-fury, blood-frenzy, pack-tactics, berserk, shielded-mind, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura, assassinate (+ shelf: weapon-lodge)
[reskin] composed candidates: none trait — the nova family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does damage; leading: blood-frenzy (always/damage), pack-tactics (always/damage), assassinate (always/damage)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=condition
[reskin] word match declined by the call: blood-frenzy, pack-tactics, assassinate, bloodied-fury, berserk, relentless-pursuit, undead-fortitude, relic-object, bound, shielded-mind, phobia, terrain-walk, fear-aura — the key word does not mean the mechanic here
[reskin] closest refused: trait — "truth-aura" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: forces every chosen creature in reach to make a Dexterity saving throw)
[reskin] seat answered, but: the call said "whenever the scoop ogre attacks with its Greatclub, it can sweep the arc wide, forcing every creature of its choosing wi" is carried by "Sweeping Arc", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: trait — the call was asked to write a trait for "The greatclub never swings at a lone target — whenever the scoop ogre " and wrote no row of that kind
[reskin] seat asked again: trait — the first answer was refused (you wrote no row of the kind asked for (a trait)); asking once more with the reason
[reskin] seat answered, but: the call said "whenever the scoop ogre attacks with its Greatclub, it can sweep the arc wide, forcing every creature of its choosing wi" is carried by "Sweeping Arc", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: trait — the call was asked to write a trait for "The greatclub never swings at a lone target — whenever the scoop ogre " and wrote no row of that kind (refused: "Sweeping Arc" — a trait is not a save — the save form takes stat, target and effect as fields and the engine renders the sentence) (it belongs in the description)
[reskin] seat refused twice: trait — first: you wrote no row of the kind asked for (a trait); second: "Sweeping Arc" — a trait is not a save — the save form takes stat, target and effect as fi; the seat stays empty
[reskin] decline reason: trait — the call answered none and names it "no_fit"
[reskin] signature miss: trait — "The greatclub never swings at a lone target — whenever the scoop ogre attacks with its Greatclub, it can sweep the arc wide, forcing every creature of its choosing within the club's reach to make a Dexterity saving throw, taking the club's bludgeoning damage on a failure and half as much on a success while the front rank scatters." [trait/always/damage] — the model found no template that holds it (offered: blood-frenzy, pack-tactics, assassinate, phobia, terrain-walk, bloodied-fury, berserk, shielded-mind, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura)
[reskin] credit check: 1 request(s) — 0 yes, 1 part, 0 no
[reskin] weapons answered: Greatclub = greatclub
[reskin] weapon dice follow the weapon: the GM's "Greatclub" is a greatclub (d8) — "28 (7d6 + 4)" becomes "26 (5d8 + 4)"
[reskin] print canon type: the call answered type_source=user for giant, but the GM's words do not name it — the Ogre's own type stands
[reskin] print canon alignment: Unaligned -> Chaotic Evil — the Ogre's (the Kobold printed Chaotic Neutral — the critic's second species read)
[reskin] print canon languages: "None" -> "Common, Giant" — the Ogre's
[reskin] print canon speed: 30 ft. -> 40 ft. — the Ogre's walk; the concept's other modes stay
[reskin] print canon row frame: "Javelin" keeps print's thrown frame — reach 5 ft. or range 30/120 ft.
[reskin] print canon row: Actions/Javelin — the Ogre's second melee row, beside the chassis's
[reskin] typed change asked: 0 kept, 0 refused
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] audit: [Snatching Hand: The grapple imposes no size gate a…rget has the Grappled condition (escape DC 14)."), Snatching Hand: The row is named for a snatch that…rget has the Grappled condition (escape DC 14)."), Snatching Hand: A snatch by a giant hand is a feat…ving Throw*: DC 13, one creature within 5 feet.")]
[reskin] audit defect: Actions/"Snatching Hand" [model-written] medium other — The grapple imposes no size gate and no condition on the ogre's own capacity, so it can seize a creature of any size in the same hand it allegedly snatches halflings with, while the fiction and the Greatclub/Javelin rows both treat Large-or-smaller as the scoop's working size. — Add a size limit to the target line consistent with the scoop fiction, and state that the ogre's hand is occupied while it holds a creature. (about: "*Failure:* The target has the Grappled condition (escape DC 14).")
[reskin] audit defect: Actions/"Snatching Hand" [model-written] high undelivered — The row is named for a snatch that removes the target from its feet and carries it off, but the payload is only Grappled in place — no pull into the ogre's space, no Restrained, no movement — so nothing about the effect distinguishes it from an ordinary grab and it delivers none of the 'snatches up' fantasy. — Give the grab a movement rider (pull the target adjacent/into the ogre's space) or a stronger state so the snatch reads as a scoop rather than a handshake. (about: "*Failure:* The target has the Grappled condition (escape DC 14).")
[reskin] audit defect: Actions/"Snatching Hand" [model-written] medium other — A snatch by a giant hand is a feat of grip and mass, not of the victim's footwork, so the Dexterity save contradicts the fiction of being grabbed and hoisted; the stat keyed does not match what the save represents. — Key the save to Strength, since resisting being scooped up is a matter of mass and bracing rather than agility. (about: "*Dexterity Saving Throw*: DC 13, one creature within 5 feet.")
[reskin] [gap] forces every chosen creature in reach to make a Dexterity saving throw against the club's damage, which the user also wa — "The greatclub never swings at a lone target — whenever the scoop ogre attacks with its Greatclub, it can sweep the arc wide, forcing every creature of its choosing within the club's reach to make a Dexterity saving throw, taking the club's bludgeoning damage on a failure and half as much on a success while the front rank scatters." — Caravan Scoop Ogre [seat: trait [trait/always/damage]] (closest offered: truth-aura) [effect: condition] [menu: blood-frenzy pack-tactics assassinate phobia terrain-walk bloodied-fury berserk shielded-mind relentless-pursuit bound relic-object undead-fortitude truth-aura fear-aura] [same-cell unoffered: throw-retrieve death-burst siege-monster bloodlust zone-seed coating] [same-seat rejected: false-appearance:body-verdict adhesive:body-verdict spider-climb:body-verdict aberrant-ground:body-verdict faultless-tracker:body-verdict web-walker:body-verdict death-restoration:cr-range uncanny-sense:body-verdict earth-glide:movement tunneler:movement evasion:role marking-light:body-verdict sealed-body:body-verdict guarded-stance:role mimicry:body-verdict blurred-form:role death-burst:body-verdict kill-denial:body-verdict] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path twist
[reskin] done: "Caravan Scoop Ogre" — donor brute-2, CR 4
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[judge] 1 request(s): 1 yes, 0 part, 0 no
[judge] "snatches up halflings in its free hand" — yes (Snatching Hand) [engine: answered (Snatching Hand)]
```

---

## r1-05-ironjaw-dire-wolf

## 05. Ironjaw Dire Wolf — CR 3

**Input:** `a dire wolf with iron jaws`
**Donor:** brute-2 -> CR 3
**Signature:** dropped

### Block
```
Ironjaw Dire Wolf

Large Beast, Unaligned

AC 12
Initiative +2 (12)

HP 67 (9d10 + 18)

Speed 50 ft.

MOD
SAVE
STR
17
+3
+5
INT
3
-4
-4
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
15
+2
+2
CHA
7
-2
-2

Skills Athletics +5, Perception +3

Senses darkvision 60 ft.; Passive Perception 13

Languages None

CR 3 (XP 700; PB +2)

Traits

Steel-Capped Grudge. When a creature escapes the Grappled condition from Iron Jaws, the escaping creature takes 13 (3d8) Piercing damage and has Disadvantage on the next attack roll it makes before the end of its next turn.

Pack Tactics. The dire wolf has Advantage on an attack roll against a creature if at least one of the dire wolf's allies is within 5 feet of the creature and the ally doesn't have the Incapacitated condition.

Actions

Iron Jaws. Melee Attack Roll: +5, reach 5 ft. 21 (4d8 + 3) Piercing damage. If the target is a Medium or smaller creature, it has the Grappled condition (escape DC 13).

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
[path] twist — Dire Wolf (is) — "a dire wolf" (call)
[route] brute-grappler type=Beast mechanics=grapple, engulf — casts: the call reads no worked magic here | hold_shape: grip on the GM's own words "iron jaws" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-grappler: ✓ ("iron jaws") | brute-grappler: no line key in the words — the model's read of its quote | bane refused: the words carry no weakness clause and the call did not claim one, so "iron" is a guess from what the creature is, not the GM's ask
[concept] name: provided_name rejected — "a dire wolf with iron jaws" is written in lowercase inside a description; the generator names it
[concept] resolve: archetype=brute type=Beast typeFrom=the route call themes=bestial/grasping mind=bestial style=grappler energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: grapple, engulf
[concept] signature elements: iron jaws that lock and drag [body] | pack tactics: cripple, pin, and pull down together [behavior] | thick coarse hide and low, weight-borne charges [body]
[concept] identity: Iron-jawed dire wolves run the pack down in a single rushing bite, the steel-capped jaws snapping shut on a leg or throat and locking; once bitten, the wolf plants its weight and thrashes, dragging the seized prey down into the teeth of the rest of the pack. It is a cunning pack hunter, not a mad beast — it goes for the hindquarters, pins and pulls until the quarry is crippled, and only circles off when the pack breaks rather than fight alone to the death.
[concept] lore: A smith's curse on the wild dogs of the border hills — every creature born of that bloodline grows iron teeth through its gums, and the pack treats the metal jaws as heirlooms, feeding first at kills beside the one that owns the heaviest bite.
[reskin] print canon route: the Dire Wolf's body outranks the grappler seat — no verb in the words names it; the plain brute line
[reskin] print canon array: STR 17, DEX 15, CON 15, INT 3, WIS 12, CHA 7 — the Dire Wolf's, STR fitted to +5
[reskin] donor: brute-2 -> CR 3
[reskin] seats: action <- "pack tactics: cripple, pin, and pull down together" | trait <- "iron jaws that lock and drag"
[reskin] [path] decides: twist on the Dire Wolf (the matcher agrees)
[reskin] print canon: "a dire wolf with iron jaws" heads on the Dire Wolf — print's rows ride along; the seat stays
[reskin] named parts: Iron Jaws (slot, Grappled) — the user's words, the engine's numbers
[reskin] named parts landed: 1 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] class kit: none — the twist path takes no class kit
[reskin] inline declared: "the dire wolf" — the call's own answer (kind), built from the name
[reskin] inline form: "the dire wolf" — the model's own reading of the name
[reskin] the sheet's declared ask: grapple — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a dire wolf with iron jaws" -> has (mechanical) [asked: on_hit/attack]
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause; the call rolls unanchored as before
[reskin] idea unanchored: action — "When the wolf hits a creature it already has Grappled with Iron Jaws, " names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The iron jaws never quite let go. A creature that escapes the wolf's I" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 33 of 33 answered; not true of this body: shield-bash, active-toll, random-ray, drain, shell-withdraw, rally, coating, heated-body, false-appearance, absorption, bloodied-burst, adhesive, spider-climb, aberrant-ground, web-walker, energy-aura, noxious-aura, marking-light, sealed-body, warded-mending, mimicry, gaze-aura, death-burst, life-drain
[reskin] menu pruned: action — push-prone (the sheet cannot render them)
[reskin] signature idea (action): "When the wolf hits a creature it already has Grappled with Iron Jaws, it plants its weight and hauls the seized prey across the ground, dragging it wherever the wolf moves. The dragged creature has the Prone condition and takes the wolf's bite damage again as the iron teeth worry and grind at the wound." [rider/on_hit/movement] [family: drag] — menu: affliction, contagion, charge-push, hook-rider, pounce, charge (+ shelf: trample, leap, condition-payoff, ground-burst, spew, escalating-dread, terror-pulse, herd, thrown-burst-seed, wind-up, exploiter, rampage, second-wind, aggro-curse, self-invisibility, focus, answering-strike)
[reskin] composed candidates: none action — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — grapple: hook-rider
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does movement; leading: hook-rider (on_hit/movement), charge-push (on_hit/movement), affliction (on_hit/condition)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=attack when=on_hit
[reskin] word match declined by the call: hook-rider, charge-push, affliction, contagion, pounce, charge, exploiter, rampage — the key word does not mean the mechanic here
[reskin] closest refused: action — "condition-payoff" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: hits a target it already has Grappled, moves that grappled creature wi)
[reskin] clause already answered: "a dire wolf with iron jaws" is carried by "Iron Jaws" — the seat read the sheet and declined to write a second row for it
[reskin] seat authored nothing: action — the call was asked to write an action for "When the wolf hits a creature it already has Grappled with Iron Jaws, " and wrote no row of that kind
[reskin] seat asked again: action — the first answer was refused (you wrote no row of the kind asked for (an action)); asking once more with the reason
[reskin] seat authored nothing: action — the call was asked to write an action for "When the wolf hits a creature it already has Grappled with Iron Jaws, " and wrote no row of that kind (it belongs in the description)
[reskin] seat refused twice: action — first: you wrote no row of the kind asked for (an action); second: it belongs in the description; the seat stays empty
[reskin] decline reason: action — the call answered none and names it "no_fit"
[reskin] signature miss: action — "When the wolf hits a creature it already has Grappled with Iron Jaws, it plants its weight and hauls the seized prey across the ground, dragging it wherever the wolf moves. The dragged creature has the Prone condition and takes the wolf's bite damage again as the iron teeth worry and grind at the wound." [rider/on_hit/movement] — the model found no template that holds it (offered: hook-rider, charge-push, affliction, contagion, pounce, charge, exploiter, condition-payoff, rampage)
[reskin] signature seat empty — no template held the idea and the seat wrote no row; nothing stands in (owner, 2026-11-23)
[reskin] condition rider rides the attack: trait — the payoff family composes a rider, so the idea is re-seated trait/always -> rider/on_hit; a condition imposed on a hit belongs on the attack row, with print's escape DC
[reskin] signature idea (trait): "The iron jaws never quite let go. A creature that escapes the wolf's Iron Jaws grapple is left bleeding from the steel-capped teeth — it takes Piercing damage and has disadvantage on the next attack roll it makes before the end of its next turn." [rider/on_hit/condition] [family: payoff] — menu: affliction, contagion, charge-push, hook-rider, pounce, charge (+ shelf: resonant-body, phobia, terrain-walk, faultless-tracker, bloodied-fury, blood-frenzy, pack-tactics, uncanny-sense, berserk, shielded-mind, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura, weapon-lodge, kill-denial)
[reskin] composed candidates on the menu: trait — composed:payoff:condition (the payoff family's options, built before the call looks)
[reskin] declared mechanic leads the menu: trait — grapple: hook-rider
[reskin] menu ordered by the idea's stamps: trait — idea fires on_hit/does condition; leading: hook-rider (on_hit/movement), affliction (on_hit/condition), contagion (on_hit/condition)
[reskin] keys would have bound: trait — resonant-body (iron)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=attack when=on_hit
[reskin] word match declined by the call: composed:payoff:condition, pounce, hook-rider, charge-push, charge, contagion — the key word does not mean the mechanic here
[reskin] closest refused: trait — "affliction" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: deals damage and imposes disadvantage when the target escapes a grappl)
[reskin] seat answered, but: the call said "A creature that escapes the wolf's Iron Jaws grapple is left bleeding from the steel-capped teeth — it takes Piercing da" is carried by "Steel-Capped Grudge", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("deals damage and imposes disadvantage when the target escapes a grappl") and wrote a trait instead: "Steel-Capped Grudge" -> Traits. When a creature escapes the Grappled condition from Iron Jaws, the escaping creature takes 13 (3d8) Piercing damage and 
[reskin] authored row numbers: "Steel-Capped Grudge" — the call declared 1 number(s) promised
[reskin] free signature row: "Steel-Capped Grudge" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Steel-Capped Grudge" ("The iron jaws never quite let go. A creature that escapes the wolf's Iron Jaws grapple is left bleeding from the steel-capped teeth — it takes Piercing damage a [authored: the catalog held no shape for it]")
[reskin] credit check: 1 request(s) — 1 yes, 0 part, 0 no
[reskin] weapons answered: Bite = none
[reskin] print canon speed: 30 ft. -> 50 ft. — the Dire Wolf's walk; the concept's other modes stay
[reskin] languages held: None stands — INT 3 on a Beast speaks nothing, whatever the mind read said
[reskin] print canon trait: Pack Tactics — "a dire wolf with iron jaws" is the Dire Wolf (print's own row)
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Steel-Capped Grudge" [no template]
[reskin] 2024 caps: "Steel-Capped Grudge" — a condition or game term shipped lowercase
[reskin] ask vs row MISMATCH: "a dire wolf with iron jaws" -> "Iron Jaws" — trigger: asked on_hit, row reads at_will
[reskin] typed change asked: 0 kept, 0 refused
[reskin] lint: 0 findings
[reskin] audit: [Steel-Capped Grudge: The trait's trigger keys off …e escapes the Grappled condition from Iron Jaws"), Steel-Capped Grudge: The GM must track a lingering…k roll it makes before the end of its next turn"), Steel-Capped Grudge: The name promises a held grud…actually performs. (about: "Steel-Capped Grudge")]
[reskin] audit rename blocked — "Steel-Capped Grudge" -> "Spiteful Bite" would drop the GM's own word "steel"
[reskin] audit defect: Traits/"Steel-Capped Grudge" [model-written] medium open_ended — The trait's trigger keys off Iron Jaws' grapple but Iron Jaws carries no rider limiting the grapple to persistent tracking state, and the trait grants no way for the escaping creature to sidestep the 13 Piercing damage and Disadvantage once it has legally escaped — the escape itself is punished with no save or reaction available. — Gate the payload behind a save or reaction, or state it applies only if the creature escapes without using the action or check described. (about: "When a creature escapes the Grappled condition from Iron Jaws")
[reskin] audit defect: Traits/"Steel-Capped Grudge" [model-written] low untrackable — The GM must track a lingering Disadvantage on a specific creature across the escape turn and into the next turn while running the wolf's own grapple and Jaws on subsequent turns, which is state the block gives no way to track. — Fold the Disadvantage into a condition with its own exit or a fixed, single-turn duration measured at the moment of escape. (about: "has Disadvantage on the next attack roll it makes before the end of its next turn")
[reskin] clause unresolved: "Steel-Capped Grudge" carries "The iron jaws never quite let go. A creature that escape", which matches no clause on the sheet — no coverage credit by id
[reskin] [gap] hits a target it already has Grappled, moves that grappled creature with the wolf's own movement, and re-deals the bite  — "When the wolf hits a creature it already has Grappled with Iron Jaws, it plants its weight and hauls the seized prey across the ground, dragging it wherever the wolf moves. The dragged creature has the Prone condition and takes the wolf's bite damage again as the iron teeth worry and grind at the wound." — Ironjaw Dire Wolf [seat: action [rider/on_hit/movement]] (closest offered: condition-payoff) [effect: movement] [menu: hook-rider charge-push affliction contagion pounce charge exploiter condition-payoff rampage] [same-cell unoffered: bolt-drag slowing-strike] [same-seat rejected: stunning-strike:cr-range isolation:role life-drain:body-verdict snatch:movement bolt-restrain:role bolt-drag:role bolt-mark:role] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path twist
[reskin] done: "Ironjaw Dire Wolf" — donor brute-2, CR 3
[reskin] ledger: 1 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 1 mismatch, 0 open
[judge] 1 request(s): 1 yes, 0 part, 0 no
[judge] "a dire wolf with iron jaws" — yes (Iron Jaws) [engine: mismatch (Iron Jaws)]
```

---

## r1-06-hookbeak-owlbear

## 06. Hookbeak Owlbear — CR 3

**Input:** `an owlbear with a hooked beak and long claws`
**Donor:** brute-2 -> CR 3
**Signature:** dropped

### Block
```
Hookbeak Owlbear

Large Monstrosity, Unaligned

AC 13
Initiative +1 (11)

HP 59 (7d10 + 21)

Speed 40 ft., Climb 40 ft.

MOD
SAVE
STR
20
+5
+5
INT
3
-4
-4
MOD
SAVE
DEX
12
+1
+1
WIS
12
+1
+1
MOD
SAVE
CON
17
+3
+3
CHA
7
-2
-2

Skills Perception +5

Senses darkvision 60 ft.; Passive Perception 15

Languages None

CR 3 (XP 700; PB +2)

Actions

Multiattack. The owlbear makes two Hooked Beak attacks.

Hooked Beak. Melee Attack Roll: +7, reach 5 ft. 14 (2d8 + 5) Piercing damage.

Claws. Melee Attack Roll: +7, reach 5 ft. 14 (2d8 + 5) Slashing damage.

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
[path] twist — Owlbear (is) — "an owlbear" (call)
[route] brute type=Monstrosity mechanics=grapple — casts: the call reads no worked magic here | hold_shape: grip on the GM's own words "long claws" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute: ✓ ("an owlbear with a hooked beak and long c") | brute: no line key in the words — the model's read of its quote
[concept] resolve: archetype=brute type=Monstrosity typeFrom=the route call themes=bestial/grasping mind=bestial style=— energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: grapple
[concept] signature elements: hooked beak that punches through and hooks prey [body] | long raking claws [body] | crushing grapple-and-grind brawl [behavior]
[concept] identity: The owlbear opens with explosive aggression, charging and immediately locking onto a target with a crushing grapple from its hooked beak. Every round after that it stands and grinds — hooked beak punching through armor and long claws raking the grappled prey in the same motion — settling into a relentless, grinding brawl. Bloodied, it refuses to disengage, dragging its prey down with it in a final surge of violent stubbornness; it fights to the death.
[concept] lore: An aberrant crossbreed of owl and bear that haunts deep old-growth forest edges, staking a territory it will defend against anything that steps inside it.
[reskin] print canon defenses: HP 66 -> 59, AC 12 -> 13 — the Owlbear's at its own CR (a kobold sat at 21 HP where print is 7, critic form-ten 2026-10-01)
[reskin] print canon array: STR 20, DEX 12, CON 17, INT 3, WIS 12, CHA 7 — the Owlbear's at its own CR; attack +5 -> +7, DC 15 (print's)
[reskin] donor: brute-2 -> CR 3
[reskin] seats: action <- "crushing grapple-and-grind brawl" | trait <- "hooked beak that punches through and hooks prey"
[reskin] [path] decides: twist on the Owlbear (the matcher agrees)
[reskin] print canon: "an owlbear with a hooked beak and long claws" heads on the Owlbear — print's rows ride along; the seat stays
[reskin] named parts: Hooked Beak (slot), Claws (clone) — the user's words, the engine's numbers
[reskin] named parts landed: 2 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] class kit: none — the twist path takes no class kit
[reskin] inline declared: "the owlbear" — the call's own answer (kind), built from the name
[reskin] inline form: "the owlbear" — the model's own reading of the name
[reskin] save dc derived: DC 12 -> 15 (8 + PB 2 + the sheet's best 5) — no stat on the sheet reached it
[reskin] the sheet's declared ask: none — the route call named no mechanic
[reskin] lacks asked: nothing taken away
[reskin] clauses: "an owlbear with a hooked beak and long claws" -> has (mechanical) [asked: attack]
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause; the call rolls unanchored as before
[reskin] idea unanchored: action — "The owlbear's hooked beak punches through armor and hooks deep; when i" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The owlbear's hooked beak grinds into prey it has grappled; at the sta" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 33 of 33 answered; not true of this body: shield-bash, active-toll, random-ray, spew, herd, drain, shell-withdraw, rally, coating, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, terrain-walk, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, death-burst, kill-denial, life-drain
[reskin] signature idea (action): "The owlbear's hooked beak punches through armor and hooks deep; when it hits with its Hooked Beak, the target is Grappled (escape DC equal to the owlbear's grapple DC)." [rider/on_hit/condition] — menu: affliction, contagion, charge-push, hook-rider, pounce, charge (+ shelf: trample, leap, ground-burst, escalating-dread, terror-pulse, push-prone, thrown-burst-seed, wind-up, rampage, second-wind, aggro-curse, self-invisibility, focus, answering-strike)
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does condition; leading: affliction (on_hit/condition), contagion (on_hit/condition), pounce (on_hit/condition)
[reskin] keys would have bound: action — hook-rider (hook, hooks)
[reskin] classification handed to the fit call: mechanic=grapple shape=attack
[reskin] word match declined by the call: affliction, contagion, pounce, charge-push, hook-rider, charge — the key word does not mean the mechanic here
[reskin] closest refused: action — "hook-rider" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: grabs and holds the target in place with the beak, letting it escape w)
[reskin] clause already answered: "an owlbear with a hooked beak and long claws" is carried by "Hooked Beak" — the seat read the sheet and declined to write a second row for it
[reskin] seat authored nothing: action — the call was asked to write an action for "The owlbear's hooked beak punches through armor and hooks deep; when i" and wrote no row of that kind
[reskin] seat asked again: action — the first answer was refused (you wrote no row of the kind asked for (an action)); asking once more with the reason
[reskin] clause already answered: "an owlbear with a hooked beak and long claws" is carried by "Hooked Beak" — the seat read the sheet and declined to write a second row for it
[reskin] strike refused: "Gutting Grip" — this creature has no Multiattack, and the exchange in Multiattack is the only thing that limits a strike to once a turn — write it as a save, a trait or a reaction instead
[reskin] seat authoring refused: action — this creature has no Multiattack, and the exchange in Multiattack is the only thing that limits a strike to once a turn — write it as a save, a trait or a reaction instead
[reskin] seat refused twice: action — first: you wrote no row of the kind asked for (an action); second: this creature has no Multiattack, and the exchange in Multiattack is the only thing that l; the seat stays empty
[reskin] decline reason: action — the call answered none and names it "no_fit" — the GM's words key hook-rider, which the pool did not offer for this idea's declared trigger (since 2026-10-27 the keys rank and gate but no longer inject)
[reskin] key match declined: action — "hook-rider" is keyed by the GM's hook+hooks and was on the call's menu, which the call read as a collision, not the mechanic; since 2026-10-26 the words no longer seat it first — the idea's stamps order the menu — so this records a decline, not an overruled nomination
[reskin] signature miss: action — "The owlbear's hooked beak punches through armor and hooks deep; when it hits with its Hooked Beak, the target is Grappled (escape DC equal to the owlbear's grapple DC)." [rider/on_hit/condition] — the model found no template that holds it (offered: affliction, contagion, pounce, charge-push, hook-rider, charge)
[reskin] signature seat empty — no template held the idea and the seat wrote no row; nothing stands in (owner, 2026-11-23)
[reskin] signature idea (trait): "The owlbear's hooked beak grinds into prey it has grappled; at the start of each of its turns, a creature it is grappling takes piercing damage and its speed is reduced to 0 until the grapple ends." [trait/start_of_turn/damage] [family: mark] — menu: spider-climb, phobia, bloodied-fury, blood-frenzy, pack-tactics, berserk, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura (+ shelf: weapon-lodge)
[reskin] signature miss: trait — "The owlbear's hooked beak grinds into prey it has grappled; at the start of each of its turns, a creature it is grappling takes piercing damage and its speed is reduced to 0 until the grapple ends." [trait/start_of_turn/damage] — no template on the shelf shares a verb with the concept or the idea (offered: spider-climb, phobia, bloodied-fury, blood-frenzy, pack-tactics, berserk, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura, weapon-lodge)
[reskin] credit check: 1 request(s) — 1 yes, 0 part, 0 no
[reskin] weapons answered: Beak = none; Claw Rake = none
[reskin] speed by concept: added Climb 30 ft. — the concept's movement set decides
[reskin] print canon speed: 30 ft. -> 40 ft. — the Owlbear's walk; the concept's other modes stay
[reskin] print canon speed: Climb -> 40 ft. — the Owlbear's own
[reskin] print canon multiattack: "the owlbear makes two Rend attacks." — the Owlbear's own, added (the chassis carried none; the Owlbear makes two Rend attacks — canaries 2026-10-12)
[reskin] languages held: None stands — INT 3 on a Monstrosity speaks nothing, whatever the mind read said
[reskin] print canon saves: proficient in nothing — the Owlbear's own set, at this sheet's stats and PB 2 (changed STR)
[reskin] print canon skills: "Athletics +7, Perception +3" -> "Perception +5" — the Owlbear's own skills, each derived from this sheet's stat and PB
[reskin] multiattack reconciled: "Rend" is no row on this sheet — the Multiattack cites "Hooked Beak" instead
[reskin] final price: print's Multiattack: the round ran 46 against the card's 25 — the attack rows re-solve at 57% (2 attacks off one row after a supersede)
[reskin] typed change asked: 0 kept, 0 refused
[reskin] lint: 0 findings
[reskin] audit: nothing flagged
[reskin] [gap] grabs and holds the target in place with the beak, letting it escape with a check — "The owlbear's hooked beak punches through armor and hooks deep; when it hits with its Hooked Beak, the target is Grappled (escape DC equal to the owlbear's grapple DC)." — Hookbeak Owlbear [seat: action [rider/on_hit/condition]] (closest offered: hook-rider) [effect: condition] [menu: affliction contagion pounce charge-push hook-rider charge] [same-cell unoffered: stunning-strike life-drain snatch bolt-restrain bolt-mark] [same-seat rejected: stunning-strike:cr-range isolation:role life-drain:body-verdict snatch:movement bolt-restrain:role bolt-drag:role bolt-mark:role] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path twist
[reskin] done: "Hookbeak Owlbear" — donor brute-2, CR 3
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[judge] 1 request(s): 0 yes, 1 part, 0 no
[judge] "an owlbear with a hooked beak and long claws" — part (Claws) — missing: long claws [engine: answered (Hooked Beak)]
```

---

## r1-07-scytheclaw-troll

## 07. Scytheclaw Troll — CR 5

**Input:** `a troll with claws like scythes`
**Donor:** brute-5 -> CR 5
**Signature:** library

### Block
```
Scytheclaw Troll

Large Giant, Chaotic Evil

AC 15
Initiative +1 (11)

HP 94 (9d10 + 45)

Speed 30 ft.

MOD
SAVE
STR
18
+4
+4
INT
7
-2
-2
MOD
SAVE
DEX
13
+1
+1
WIS
9
-1
-1
MOD
SAVE
CON
20
+5
+5
CHA
7
-2
-2

Skills Perception +5

Senses darkvision 60 ft.; Passive Perception 15

Languages Giant

CR 5 (XP 1,800; PB +3)

Traits

Reaping Arc. While the scytheclaw troll is Bloodied, its Like Scythes attacks score their reaping arc against every creature within its reach as it sweeps both blades in one wide pass rather than choosing a target.

Regeneration. The scytheclaw troll regains 15 Hit Points at the start of each of its turns. If the scytheclaw troll takes Acid or Fire damage, this trait doesn't function on the scytheclaw troll's next turn. The scytheclaw troll dies only if it starts its turn with 0 Hit Points and doesn't regenerate.

Loathsome Limbs (4/Day). If the scytheclaw troll ends any turn Bloodied and took 15+ Slashing damage during that turn, one of the scytheclaw troll's limbs is severed, falls into the scytheclaw troll's space, and becomes a Troll Limb. The limb acts immediately after the scytheclaw troll's turn. The scytheclaw troll has 1 Exhaustion level for each missing limb, and it grows replacement limbs the next time it regains Hit Points.

Actions

Multiattack. The scytheclaw troll makes three Like Scythes attacks.

Like Scythes. Melee Attack Roll: +7, reach 10 ft. 13 (2d8 + 4) Slashing damage. If the target is a creature and doesn't already have a gaping scythe wound, it is subjected to the following effect. Constitution Saving Throw: DC 16. Failure: The target receives a gaping scythe wound. While wounded, the target loses 4 (1d8) Hit Points at the start of each of its turns. The wound closes after 1 minute, after a spell restores Hit Points to the target, or after the target or a creature within 5 feet of it takes an action to stanch the wound, succeeding on a DC 16 Wisdom (Medicine) check.

Bonus Actions

Charge. The scytheclaw troll moves up to half its Speed straight toward an enemy it can see.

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
[path] twist — Troll (is) — "troll" (call)
[route] brute-regenerator type=Giant mechanics=regeneration — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-regenerator: ✓ ("a troll with claws like scythes") | brute-regenerator: no line key in the words — the model's read of its quote | bane refused: the words carry no weakness clause and the call did not claim one, so "fire" is a guess from what the creature is, not the GM's ask
[concept] hints: troll→canon ✓ ("a troll with claws like scythes")
[concept] resolve: archetype=brute type=Giant typeFrom=the route call themes=bestial/grasping mind=bestial style=regenerator energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: regeneration
[concept] signature elements: scythe-like claw-arms [body] | wounds that close as fast as they open [behavior] | relentless forward reaping advance [behavior]
[concept] identity: A hulking scythe-clawed troll lopes in behind its own regenerating bulk, sweeping both arm-blades in a wide, low reaping arc that opens the fight by shearing through whatever stands in front of it. Round after round it simply wades in and cuts, trusting its closing wounds to outlast the prey's guard, and it never bothers to dodge what will knit shut anyway. Wounded and bleeding, it only grows more eager — a creature that has never learned to retreat and fights until the bane of its kind finally puts it down.
[concept] lore: These brutes grow in the deep fern-hollows where the old stone bites, and they want nothing more than to reap a warm-blooded clearing and eat at leisure, wounds sealing all the while.
[reskin] print canon route: the Troll's body outranks the regenerator seat — no verb in the words names it; the plain brute line
[reskin] print canon defenses: HP 99 -> 94, AC 14 -> 15 — the Troll's at its own CR (a kobold sat at 21 HP where print is 7, critic form-ten 2026-10-01)
[reskin] print canon array: STR 18, DEX 13, CON 20, INT 7, WIS 9, CHA 7 — the Troll's at its own CR; attack +6 -> +7, DC 16 (print's)
[reskin] regeneration organ injected — 10/turn
[reskin] donor: brute-5 -> CR 5
[reskin] seats: action <- "wounds that close as fast as they open" | trait <- "scythe-like claw-arms"
[reskin] [path] decides: twist on the Troll (the matcher agrees)
[reskin] print canon: "a troll with claws like scythes" heads on the Troll — print's rows ride along; the seat stays
[reskin] ranged row off: Ranged Attack — this body is not a thrower, a caster, artillery, or a giant, and the concept claims no ranged mode (print: a claw-and-bite body has no ranged row)
[reskin] named parts: Like Scythes (slot) — the user's words, the engine's numbers
[reskin] named parts landed: 1 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] class kit: none — the twist path takes no class kit
[reskin] inline declared: "the scytheclaw troll" — the call's own answer (kind), built from the name
[reskin] inline form: "the scytheclaw troll" — the model's own reading of the name
[reskin] save dc derived: DC 13 -> 16 (8 + PB 3 + the sheet's best 5) — no stat on the sheet reached it
[reskin] the sheet's declared ask: none — the route call named no mechanic
[reskin] alignment by mind: "Neutral Evil" -> Unaligned — a Giant the call reads as bestial at INT 7 holds no ethics (owner's ruling, 2026-11-15)
[reskin] lacks asked: nothing taken away
[reskin] lacks refused: "never bothers to dodge" quotes nothing the user typed
[reskin] the clause is its own quote: limit "at_will" stands on "a troll with claws like scythes" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "a troll with claws like scythes" -> has (mechanical) [asked: at_will/attack]
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause; the call rolls unanchored as before
[reskin] idea unanchored: action — "When the scytheclaw troll hits a creature, its claw-blades catch and d" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The scytheclaw troll's arm-blades never truly retract; when it is Bloo" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 33 of 33 answered; not true of this body: shield-bash, active-toll, random-ray, herd, drain, shell-withdraw, rally, coating, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, aberrant-ground, web-walker, energy-aura, noxious-aura, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, death-burst, life-drain
[reskin] signature idea (action): "When the scytheclaw troll hits a creature, its claw-blades catch and drag the wound wide instead of shearing clean — the target must make a Constitution saving throw; on a failure its wound stays open, and at the start of each of its turns it takes Slashing damage that its own healing cannot close until the wound is bound with an action. The troll's prey learns that the cut is the leash." [rider/on_hit/damage] [family: mark] — menu: affliction, contagion, stunning-strike, charge-push, hook-rider, pounce, charge, isolation (+ shelf: trample, leap, ground-burst, spew, escalating-dread, terror-pulse, push-prone, thrown-burst-seed, wind-up, rampage, second-wind, aggro-curse, self-invisibility, focus, answering-strike)
[reskin] composed candidates: none action — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does damage; leading: charge (on_hit/damage), isolation (on_hit/damage), affliction (on_hit/condition)
[reskin] classification handed to the fit call: mechanic=regeneration shape=attack often=at_will
[reskin] word match declined by the call: charge, isolation, contagion, stunning-strike, charge-push, hook-rider, pounce, thrown-burst-seed, rampage — the key word does not mean the mechanic here
[reskin] free signature row: "Reaping Wound" — a print body takes only what the user's words ask, but the call names the element it expresses: "scythe-like claw-arms". Earns no clause credit; the budget settles on the finished sheet
[reskin] free signature row: "Reaping Wound" — a rider rides the user's own attack, so it needs the user's own ask, but the call names the element it expresses: "scythe-like claw-arms". Earns no clause credit; the budget settles on the finished sheet
[reskin] rider hold gate fell back to the text: "affliction" declares no condition record and a frame — the writer owes these fields
[reskin] signature rider: affliction -> Like Scythes (appended; on a hit the target must make a Constitution save; on a failure the wound stays  [verb: wound:idea])
[reskin] signature idea (trait): "The scytheclaw troll's arm-blades never truly retract; when it is Bloodied, its claws rasp against each other as it hunches, and its Like Scythes attacks score their reaping arc against every creature within its reach as it sweeps both blades in one wide pass rather than choosing a target." [trait/always/damage] [family: payoff] — menu: phobia, terrain-walk, faultless-tracker, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, uncanny-sense, berserk, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura, kill-denial, assassinate (+ shelf: weapon-lodge)
[reskin] composed candidates: none trait — the payoff family composes a rider and this is the trait seat
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does damage; leading: blood-frenzy (always/damage), pack-tactics (always/damage), assassinate (always/damage)
[reskin] classification handed to the fit call: mechanic=regeneration shape=attack often=at_will
[reskin] word match declined by the call: blood-frenzy, bloodied-fury, berserk, kill-denial — the key word does not mean the mechanic here
[reskin] closest refused: trait — "blood-frenzy" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: hits every creature within reach without choosing a target)
[reskin] seat answered, but: the call said "The scytheclaw troll's arm-blades never truly retract; when it is Bloodied, its claws rasp against each other as it hunc" is carried by "Reaping Arc", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("hits every creature within reach without choosing a target") and wrote a trait instead: "Reaping Arc" -> Traits. While the scytheclaw troll is Bloodied, its Like Scythes attacks score their reaping arc against every creature within i
[reskin] authored row numbers: "Reaping Arc" — the call declared 0 number(s) promised
[reskin] free signature row: "Reaping Arc" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Reaping Arc" ("The scytheclaw troll's arm-blades never truly retract; when it is Bloodied, its claws rasp against each other as it hunches, and its Like Scythes attacks score  [authored: the catalog held no shape for it]")
[reskin] credit check: 1 request(s) — 1 yes, 0 part, 0 no
[reskin] weapons answered: Scytheclaw = none
[reskin] print canon alignment: Unaligned -> Chaotic Evil — the Troll's (the Kobold printed Chaotic Neutral — the critic's second species read)
[reskin] print canon languages: "None" -> "Giant" — the Troll's
[reskin] print canon speed: 40 ft. -> 30 ft. — the Troll's walk; the concept's other modes stay
[reskin] print canon multiattack: "the scytheclaw troll makes three Rend attacks." — the Troll's own
[reskin] print canon saves: proficient in nothing — the Troll's own set, at this sheet's stats and PB 3 (changed STR, CON)
[reskin] print canon skills: "Athletics +7, Perception +2" -> "Perception +5" — the Troll's own skills, each derived from this sheet's stat and PB
[reskin] print canon trait: Loathsome Limbs (4/Day) — "a troll with claws like scythes" is the Troll (print's own row)
[reskin] print canon trait: Regeneration — print's text replaces the chassis's (the Troll regenerates 15, not the chassis's 10 — critic's audit 2026-10-02)
[reskin] print canon row: Bonus Actions/Charge — the Troll's own
[reskin] multiattack reconciled: "Rend" is no row on this sheet — the Multiattack cites "Like Scythes" instead
[reskin] final price: print's Multiattack: the round ran 66 against the card's 40 — the attack rows re-solve at 64% (3 attacks off one row after a supersede)
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Reaping Arc" [no template]
[reskin] ask vs row ok: "a troll with claws like scythes" -> "Like Scythes" — limit at_will
[reskin] typed change asked: 0 kept, 0 refused
[reskin] lint: 0 findings
[reskin] element expressed: Reaping Arc carries "scythe-like claw-arms" — "as it sweeps both blades in one wide pass"
[reskin] audit: [Like Scythes: The wound is applied on a failed sav…re:* The target receives a gaping scythe wound."), Reaping Arc: The trait invokes an undefined 'reapi… in one wide pass rather than choosing a target"), Loathsome Limbs (4/Day): No Troll Limb statblock o…s immediately after the scytheclaw troll's turn"), Like Scythes: The wound's 1d8-per-turn bleed is tr… succeeding on a DC 16 Wisdom (Medicine) check.")]
[reskin] audit defect: Actions/"Like Scythes" [model-written] high other — The wound is applied on a failed save regardless of whether the attack hit, so a miss still imposes the ongoing HP-loss state with no attack-roll counterplay. — Gate the save-and-wound behind a hit with this attack, so a missed attack cannot inflict the wound. (about: "If the target is a creature and doesn't already have a gaping scythe wound, it is subjected to the following effect. *Constitution Saving Throw*: DC 16. *Failure:* The target receives a gaping scythe wound.")
[reskin] audit defect: Traits/"Reaping Arc" [model-written] high untrackable — The trait invokes an undefined 'reaping arc' mechanic and rewrites Like Scythes' targeting without specifying whether each creature requires its own attack roll or saving throw, leaving the GM unable to adjudicate the Bloodied sweep. — State the sweep as a defined procedure: either one attack roll against each creature in reach or a single save with a stated DC and damage. (about: "its Like Scythes attacks score their reaping arc against every creature within its reach as it sweeps both blades in one wide pass rather than choosing a target")
[reskin] audit defect: Traits/"Loathsome Limbs" [print] high dead_reference — No Troll Limb statblock or entry exists in this block, so the severed limb's actions, defenses, and duration cannot be run. — Reference an existing limb statblock carried by the sheet, or inline what the Troll Limb is and does. (about: "becomes a Troll Limb. The limb acts immediately after the scytheclaw troll's turn")
[reskin] audit defect: Actions/"Like Scythes" [model-written] medium weak — The wound's 1d8-per-turn bleed is trivial against the action it costs to stanch or the fact that any healing spell ends it, so the signature scythe wound carries no teeth in practice. — Give the wound a payload worth reacting to — such as a condition or a larger recurring effect — so stanching it is a real decision. (about: "The wound closes after 1 minute, after a spell restores Hit Points to the target, or after the target or a creature within 5 feet of it takes an action to stanch the wound, succeeding on a DC 16 Wisdom (Medicine) check.")
[reskin] clause unresolved: "Reaping Arc" carries "When it is Bloodied, its arm-blades rasp and it sweeps b", which matches no clause on the sheet — no coverage credit by id
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path twist
[reskin] done: "Scytheclaw Troll" — donor brute-5, CR 5
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[judge] 1 request(s): 1 yes, 0 part, 0 no
[judge] "a troll with claws like scythes" — yes (Like Scythes) [engine: answered (Like Scythes)]
```

---

## r1-08-anchor-dragging-ogre

## 08. Anchor-Dragging Ogre — CR 2

**Input:** `an ogre with a rusty anchor`
**Donor:** brute-2 -> CR 2
**Signature:** library

### Block
```
Anchor-Dragging Ogre

Large Giant, Unaligned

AC 12
Initiative -1 (9)

HP 52 (7d10 + 14)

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
8
-1
-1
WIS
8
-1
-1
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

Skills Athletics +5, Perception +1

Senses darkvision 60 ft.; Passive Perception 11

Languages None

CR 2 (XP 450; PB +2)

Actions

Anchor. Melee Attack Roll: +5, reach 5 ft. 12 (2d8 + 3) Bludgeoning damage. If the target is a Large or smaller creature, it is pulled up to 10 feet straight toward the ogre.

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
[concept] thin but a print creature — keeping route-first: an ogre with a rusty anchor
[path] homebrew — "an ogre with a rusty anchor" (call)
[route] brute type=Giant mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute: ✓ ("an ogre with a rusty anchor") | brute: no line key in the words — the model's read of its quote
[concept] name: provided_name rejected — "ogre with a rusty anchor" is written in lowercase inside a description; the generator names it
[concept] resolve: archetype=brute type=Giant typeFrom=the route call themes=grasping/aquatic mind=bestial style=— energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: the rusted anchor on a chain [object] | hurling the anchor and reeling it back [behavior] | salt-crusted, barnacled hide [body]
[concept] identity: The anchor-ogre wades in with a low, two-handed sweep, using the rusted anchor's fluke and shank to hook and drag its first victim off balance. Every round after it plants its feet and swings in wide, heavy arcs, hurling the anchor at range when prey tries to kite it, then reeling the chain back to swing again. It fights to the death in stubborn, grunting silence, never retreating once blood is drawn.
[concept] lore: A dockhand giant driven inland by a sunken fleet's curse, it hauls its rusted anchor from dry riverbeds to the nearest road, dragging down anything that crosses its path so it can feel the weight of a catch again.
[reskin] mind tier held: INT stays 6 against "feeble" — the call read this creature as bestial, and the card's 6 is already that dim
[reskin] mind tier held: WIS stays 8 against "ordinary" — the card's 8 is already ordinary
[reskin] mind tier held: CHA stays 6 against "feeble" — the card's 6 is already feeble
[reskin] donor: brute-2 -> CR 2
[reskin] seats: action <- "hurling the anchor and reeling it back" | trait <- "the rusted anchor on a chain"
[reskin] [path] decides: homebrew (the matcher would have said twist Ogre)
[reskin] claim gate: CR 2 but a Giant body — the trait seat stays open (print: a material body carries a trait at every tier)
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the ogre" — the call's own answer (kind), built from the name
[reskin] inline form: "the ogre" — the model's own reading of the name
[reskin] the sheet's declared ask: none — the route call named no mechanic
[reskin] alignment by mind: "Neutral" -> Unaligned — a Giant the call reads as bestial at INT 6 holds no ethics (owner's ruling, 2026-11-15)
[reskin] lacks asked: nothing taken away
[reskin] lacks refused: "stubborn, grunting silence" quotes nothing the user typed
[reskin] clauses: "an ogre with a rusty anchor" -> has (descriptive), head
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause; the call rolls unanchored as before
[reskin] idea unanchored: action — "The ogre hurls its anchor on its chain at a creature it can see, and w" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The ogre drags its rusted anchor. Ground it crosses is gouged into dif" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 32 of 32 answered; not true of this body: shield-bash, active-toll, spew, herd, drain, shell-withdraw, rally, coating, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, sealed-body, warded-mending, mimicry, gaze-aura, death-burst, kill-denial, life-drain
[reskin] signature idea (action): "The ogre hurls its anchor on its chain at a creature it can see, and whether the fluke bites or not, it hauls the chain back — dragging the struck or grappled target toward it, and pulling the anchor itself home to its hands so the next swing never waits. The sea always gives back what it takes." [action/save/movement] [family: drag] — menu: trample, throw-retrieve, escalating-dread, terror-pulse, push-prone, thrown-burst-seed, wind-up, slow-bolt, disarm (+ shelf: rampage, second-wind, aggro-curse, self-invisibility, focus, answering-strike, charge-push, hook-rider, pounce, charge)
[reskin] composed candidates: none action — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires save/does movement; leading: slow-bolt (save/movement), disarm (save/movement), trample (save/damage)
[reskin] keys would have bound: action — throw-retrieve (anchor)
[reskin] word match declined by the call: throw-retrieve, slow-bolt, push-prone — the key word does not mean the mechanic here
[reskin] free signature row: "Chain Reel" — a rider rides the user's own attack, so it needs the user's own ask, but the call names the element it expresses: "hurling the anchor and reeling it back". Earns no clause credit; the budget settles on the finished sheet
[reskin] rider hold gate fell back to the text: "hook-rider" declares no condition record and a frame — the writer owes these fields
[reskin] signature rider: hook-rider -> Anchor (appended; whether the fluke bites or not, it hauls the chain back — dragging the struck ta [verb: drag:idea, drags:idea])
[reskin] signature idea (trait): "The ogre drags its rusted anchor. Ground it crosses is gouged into difficult terrain behind it, and a creature it has hooked or grappled is dragged along with it when it moves, its speed reduced while the chain is taut." [trait/always/movement] [family: drag] — menu: phobia, bloodied-fury, blood-frenzy, pack-tactics, berserk, shielded-mind, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura (+ shelf: weapon-lodge)
[reskin] verb gate stands down: trait — no template shares a verb, but 2 template(s) whose declared stamps match the idea (always/movement): relentless-pursuit, bound; the declared data is the warrant and the call is worth making
[reskin] composed candidates: none trait — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does movement; leading: relentless-pursuit (always/movement), bound (always/movement), phobia (always/condition)
[reskin] word match declined by the call: bound, relic-object, phobia — the key word does not mean the mechanic here
[reskin] closest refused: trait — "relentless-pursuit" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: leaves difficult terrain in the squares it crosses and drags a grapple)
[reskin] seat answered, but: the call said "The ogre drags its rusted anchor. Ground it crosses is gouged into difficult terrain behind it, and a creature it has ho" is carried by "Dragged Anchor", and no such row is on this sheet — the clause stays open
[reskin] seat authoring refused: trait — the authored row needs its target to have Grappled and no row on this sheet imposes it, so its trigger could never fire (the Chalk-Hound's Daubing Cling, forty #2)
[reskin] seat asked again: trait — the first answer was refused (the row needs its target to have a condition no row on this sheet imposes); asking once more with the reason
[reskin] seat answered, but: the call said "The ogre drags its rusted anchor. Ground it crosses is gouged into difficult terrain behind it, and a creature it has ho" is carried by "Dragged Anchor", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: trait — the call was asked to write a trait for "The ogre drags its rusted anchor. Ground it crosses is gouged into dif" and wrote no row of that kind (refused: "Dragged Anchor" — a trait cannot put the Grappled condition on another creature with no saving throw, and a trait has nowhere to hold one. Where it fires because the creature was HIT, answer in "reactions" with a trigger and a "save" object; where it fires on creatures NEAR it, answer in "auras") (it belongs in the description)
[reskin] seat refused twice: trait — first: the row needs its target to have a condition no row on this sheet imposes; second: "Dragged Anchor" — a trait cannot put the Grappled condition on another creature with no s; the seat stays empty
[reskin] closest refused — subject flipped: trait — the call named "relentless-pursuit" nearest and judged its subject FLIPPED against the clause (leaves difficult terrain in the squares it crosses and drags a grapple); a row that turns the clause around is worse than no row, so the seat stays empty (the critic's §3, homebrew40 2026-11-05)
[reskin] decline reason: trait — the call answered none and names it "no_fit"
[reskin] signature miss: trait — "The ogre drags its rusted anchor. Ground it crosses is gouged into difficult terrain behind it, and a creature it has hooked or grappled is dragged along with it when it moves, its speed reduced while the chain is taut." [trait/always/movement] — the model found no template that holds it (offered: relentless-pursuit, bound, phobia, bloodied-fury, blood-frenzy, pack-tactics, berserk, shielded-mind, relic-object, undead-fortitude, truth-aura, fear-aura)
[reskin] weapons answered: Anchor = none
[reskin] name-canon stands down: the path answered homebrew on "an ogre with a rusty anchor" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] lint: 0 findings
[reskin] audit: nothing flagged
[reskin] [gap] leaves difficult terrain in the squares it crosses and drags a grappled creature along when it moves — "The ogre drags its rusted anchor. Ground it crosses is gouged into difficult terrain behind it, and a creature it has hooked or grappled is dragged along with it when it moves, its speed reduced while the chain is taut." — Anchor-Dragging Ogre [seat: trait [trait/always/movement]] (closest offered: relentless-pursuit) [effect: movement] [menu: relentless-pursuit bound phobia bloodied-fury blood-frenzy pack-tactics berserk shielded-mind relic-object undead-fortitude truth-aura fear-aura] [same-cell unoffered: blink spider-climb terrain-walk aberrant-ground web-walker earth-glide tunneler self-invisibility rally focus feint-slip phase-slip] [same-seat rejected: false-appearance:body-verdict adhesive:body-verdict spider-climb:body-verdict terrain-walk:body-verdict aberrant-ground:body-verdict faultless-tracker:body-verdict web-walker:body-verdict death-restoration:cr-range uncanny-sense:body-verdict earth-glide:movement tunneler:movement evasion:role marking-light:body-verdict sealed-body:body-verdict guarded-stance:role mimicry:body-verdict assassinate:role blurred-form:role death-burst:body-verdict kill-denial:body-verdict] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path homebrew
[reskin] done: "Anchor-Dragging Ogre" — donor brute-2, CR 2
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
```

---

# Roll 2 (`smoke-out/weapon-grab-edges-2026-12-01T06-29-42`)

---

## r2-01-pumpkin-king

## 01. Pumpkin King — CR 8

**Input:** `name: The Pumpkin King | a scarecrow lord with a great scythe, whose vines grab and hold trespassers`
**Donor:** brute-8-grappler -> CR 8
**Signature:** library

### Block
```
Pumpkin King

Large Plant, Neutral Evil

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

Senses Passive Perception 15

Languages understands Common but can't speak

CR 8 (XP 3,900; PB +3)

Actions

Multiattack. The pumpkin king makes two Scythe attacks.

Scythe. Melee Attack Roll: +8, reach 10 ft. 14 (2d8 + 5) Slashing damage plus 11 (2d10) Poison damage.

Binding Snare (Recharge 5-6). Dexterity Saving Throw: DC 15, one Huge or smaller creature the pumpkin king can see within 60 feet. Failure: The target is caught in vines and has the Restrained condition until the vines is destroyed (AC 12; HP 15; Vulnerability to Fire damage; Immunity to Poison and Psychic damage).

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
[path] homebrew — title King — "a scarecrow lord with a great scythe, whose vines grab and hold trespassers" (call)
[route] brute-grappler type=Plant mechanics=grapple, engulf, snare — casts: the call reads no worked magic here | hold_shape: medium on the GM's own words "whose vines grab and hold trespassers" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-grappler: ✓ ("whose vines grab and hold trespassers") | brute-grappler: key "grab" (class verb)
[concept] name: "Pumpkin King" — the Name field, beside a description; the field is the fact, the call is not asked
[concept] hints: grappler→style ✓ ("whose vines grab and hold trespassers")
[concept] resolve: archetype=brute type=Plant typeFrom=the route call themes=verdant/grasping mind=sapient style=grappler energy=Poison mix=both identity=✓ lore=✓
[concept] name: provided "Pumpkin King"
[concept] mechanics: grapple, engulf, snare
[concept] signature elements: thorned vines that grab and hold trespassers [behavior] | the great scythe [object] | scarecrow made of rot and thorn [body]
[concept] identity: The Pumpkin King opens a fight by flinging its thorned vines across the field to snare the nearest trespassers, then strides in with its great scythe to harrow the ones it has not yet bound. Every round after that it drags held prey into reach, sawing at the grappled while its vines choke down any who try to break away. It is a jealous lord of its patch: it does not flee when bloodied, but toys with what it has caught, letting them think they might escape before the scythe comes down.
[concept] lore: A scarecrow raised from a field of rot and thorn to guard a dead lord's overgrown acres, the Pumpkin King keeps every intruder it catches — planted up to the neck in its vines, feeding the harvest.
[reskin] mind tier: INT 4 -> 15 — the call read this creature as capable at CR 8
[reskin] mind tier: WIS 12 -> 15 — the call read this creature as capable at CR 8
[reskin] mind tier: CHA 6 -> 18 — the call read this creature as formidable at CR 8
[reskin] donor: brute-8-grappler -> CR 8
[reskin] seats: action <- "thorned vines that grab and hold trespassers" | trait <- "the great scythe"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] name_element answered: Thorned Snare = imagery
[reskin] name_element answered: Thorned Snare = imagery
[reskin] named parts: Scythe (slot) — the user's words, the engine's numbers
[reskin] energy rides the named weapon: "Scythe" is a scythe, so the blow stays Slashing and Poison rides it rather than folding into the blow (print: 11 of 53 weapon rows carry an energy rider)
[reskin] named parts landed: 1 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline by rule: "the pumpkin king" — the call answered "the pumpkin king" (kind), which the name does not support
[reskin] inline form: "the pumpkin king" — the model's own reading of the name
[reskin] the sheet's declared ask: grapple — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "The Pumpkin King — a scarecrow lord with a great scythe" -> has (descriptive), head | "whose vines grab and hold trespassers" -> has (mechanical) [asked: condition] [askMechanic: grapple]
[reskin] open asks handed to the idea call: "whose vines grab and hold trespassers" [grapple]
[reskin] idea anchored: action — "The pumpkin king lashes a long thorned vine from its wrist at one crea" answers the GM's "whose vines grab and hold trespassers"
[reskin] idea unanchored: trait — "Every thorn, tendril and splinter of the pumpkin king's body is steepe" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 32 of 32 answered; not true of this body: shield-bash, active-toll, random-ray, herd, drain, shell-withdraw, rally, heated-body, absorption, bloodied-burst, resonant-body, adhesive, aberrant-ground, faultless-tracker, web-walker, energy-aura, uncanny-sense, marking-light, sealed-body, relic-object, warded-mending, mimicry, death-burst
[reskin] engulf engine withheld: Bonus Actions/"Swallow" leaves — the route call read this creature's hold as medium, not contain; the grapple stands and citations of the row are swept
[reskin] pick: "whose vines grab and hold trespassers" — snare (exact); kept
[reskin] pick tried in a seat: action — "whose vines grab and hold trespassers" -> snare
[reskin] signature idea (action): "whose vines grab and hold trespassers" [action/save/condition] — menu: snare
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: snare (save/condition)
[reskin] classification handed to the fit call: mechanic=grapple shape=condition
[reskin] pick kept on the GM's own words: action — "snare" has no key-table verb, but the call quotes "whose vines grab and hold trespassers" from the description
[reskin] pick accepted by the template step: action — "whose vines grab and hold trespassers" -> snare as "Grasping Vines (Recharge 5-6)" (Actions)
[reskin] picked from the catalog: action — "whose vines grab and hold trespassers" -> snare as "Grasping Vines (Recharge 5-6)" (Actions)
[reskin] value check: "Grasping Vines (Recharge 5-6)" EV 14.9 vs floor 14 (the whole Multiattack (2 attacks)) — worth the trade
[reskin] signature template: snare -> Actions/"Grasping Vines (Recharge 5-6)" ("vines grab and hold trespassers — a physical restraint the party can cut, Restra [shape fit, no verb match]")
[reskin] condition rider rides the attack: trait — the payoff family composes a rider, so the idea is re-seated trait/start_of_turn -> rider/on_hit; a condition imposed on a hit belongs on the attack row, with print's escape DC
[reskin] signature idea (trait): "Every thorn, tendril and splinter of the pumpkin king's body is steeped in the rot of its field: a creature that starts its turn Grappled by the king or Prone within the king's reach feels the vines tighten and sap its strength, having the Poisoned condition until the start of its next turn." [rider/on_hit/condition] [family: payoff] — menu: affliction, contagion, stunning-strike, charge-push, pounce, life-drain (+ shelf: false-appearance, spider-climb, phobia, terrain-walk, noxious-aura, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura, gaze-aura, weapon-lodge, kill-denial)
[reskin] composed candidates on the menu: trait — composed:payoff:condition (the payoff family's options, built before the call looks)
[reskin] menu ordered by the idea's stamps: trait — idea fires on_hit/does condition; leading: affliction (on_hit/condition), contagion (on_hit/condition), stunning-strike (on_hit/condition)
[reskin] keys would have bound: trait — false-appearance (scarecrow)
[reskin] classification handed to the fit call: mechanic=grapple, engulf, snare shape=condition
[reskin] word match declined by the call: affliction, contagion, stunning-strike, pounce, life-drain, composed:payoff:condition, charge-push — the key word does not mean the mechanic here
[reskin] closest refused: trait — "noxious-aura" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: triggers at the start of a turn on creatures already Grappled by the k)
[reskin] seat answered, but: the call said "Every thorn, tendril and splinter of the pumpkin king's body is steeped in the rot of its field: a creature that starts " is carried by "Field-Rot", and no such row is on this sheet — the clause stays open
[reskin] seat authoring refused: trait - the idea is a condition on a hit (re-seated trait/start_of_turn -> rider/on_hit) and the authored row imposes Poisoned as a TRAIT; a condition imposed on a hit rides the attack row with its escape DC, never a trait (owner's ruling)
[reskin] seat asked again: trait — the first answer was refused (a condition imposed on a hit rides the attack row, never a trait); asking once more with the reason
[reskin] seat authored nothing: trait — the call was asked to write a trait for "Every thorn, tendril and splinter of the pumpkin king's body is steepe" and wrote no row of that kind (it belongs in the description)
[reskin] seat refused twice: trait — first: a condition imposed on a hit rides the attack row, never a trait; second: it belongs in the description; the seat stays empty
[reskin] decline reason: trait — the call answered none and names it "no_fit" — the GM's words key false-appearance, which the pool did not offer for this idea's declared trigger (since 2026-10-27 the keys rank and gate but no longer inject)
[reskin] key match declined: trait — "false-appearance" is keyed by the GM's scarecrow and was on the call's menu, which the call read as no fit; since 2026-10-26 the words no longer seat it first — the idea's stamps order the menu — so this records a decline, not an overruled nomination
[reskin] signature miss: trait — "Every thorn, tendril and splinter of the pumpkin king's body is steeped in the rot of its field: a creature that starts its turn Grappled by the king or Prone within the king's reach feels the vines tighten and sap its strength, having the Poisoned condition until the start of its next turn." [rider/on_hit/condition] — the model found no template that holds it (offered: affliction, contagion, stunning-strike, pounce, life-drain, composed:payoff:condition, charge-push, noxious-aura)
[reskin] one mechanic, one name: Actions/"Grasping Vines (Recharge 5-6)" -> "Binding Snare (Recharge 5-6)" — this row is snare and does what every snare row does; a bespoke name would promise more than the text delivers
[reskin] weapons answered: Greatscythe = glaive
[reskin] speed by concept: added Climb 40 ft. — the concept's movement set decides
[reskin] name-canon stands down: the path answered homebrew on "a scarecrow lord with a great scythe, wh" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] darkvision withheld: a Plant with no species kit granting it, no word for it in the GM's own text, and no print body that has it — print gives darkvision to 1 of 26 Humanoids ("darkvision 60 ft.; Passive Perception 15" -> "Passive Perception 15")
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] audit: [Binding Snare (Recharge 5-6): Subject-verb disagre… subject. (about: "until the vines is destroyed"), Scythe: A plain physical scythe deals Poison damag…5) Slashing damage plus 11 (2d10) Poison damage")]
[reskin] audit defect: Actions/"Binding Snare" [catalog] high wording — Subject-verb disagreement (plural vines with singular verb is). — Agree the verb with the plural subject. (about: "until the vines is destroyed")
[reskin] audit defect: Actions/"Scythe" [model-written] medium other — A plain physical scythe deals Poison damage with no poison-delivering medium described on the creature or the weapon. — Give the poison a visible source (venom on the blade) in the row or strip the Poison damage from a mundane scythe. (about: "14 (2d8 + 5) Slashing damage plus 11 (2d10) Poison damage")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] [gap] triggers at the start of a turn on creatures already Grappled by the king or Prone within its reach, rather than on anyo — "Every thorn, tendril and splinter of the pumpkin king's body is steeped in the rot of its field: a creature that starts its turn Grappled by the king or Prone within the king's reach feels the vines tighten and sap its strength, having the Poisoned condition until the start of its next turn." — Pumpkin King [seat: trait [rider/on_hit/condition]] (closest offered: noxious-aura) [effect: condition] [menu: affliction contagion stunning-strike pounce life-drain composed:payoff:condition charge-push noxious-aura] [same-cell unoffered: snatch bolt-restrain bolt-mark] [same-seat rejected: hook-rider:body-verdict isolation:role snatch:movement bolt-restrain:role bolt-drag:role bolt-mark:role charge:style] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path homebrew
[reskin] record reconciled: "Scythe" no longer imposes Grappled, Restrained — the clause left, so the record goes with it
[reskin] done: "Pumpkin King" — donor brute-8-grappler, CR 8
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[judge] 1 request(s): 1 yes, 0 part, 0 no
[judge] "whose vines grab and hold trespassers" — yes (Binding Snare) [engine: answered (Binding Snare)]
```

---

## r2-02-grave-shadow-reaper

## 02. Grave-Shadow Reaper — CR 7

**Input:** `a reaper with a scythe whose shadow seizes the living and will not let go`
**Donor:** lurker-5-phantom -> CR 7
**Signature:** library

### Block
```
Grave-Shadow Reaper

Medium Undead, Neutral Evil

AC 13
Initiative +4 (14)

HP 105 (14d8 + 42)

Speed 5 ft., Fly 60 ft. (hover)

MOD
SAVE
STR
6
-2
-2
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
16
+3
+3
CHA
18
+4
+4

Skills Stealth +7

Resistances Bludgeoning, Piercing, Slashing

Immunities Poison; Charmed, Exhaustion, Grappled, Paralyzed, Petrified, Poisoned, Prone, Restrained

Senses darkvision 120 ft.; Passive Perception 14

Languages Common plus the languages it knew in life

CR 7 (XP 2,900; PB +3)

Traits

Incorporeal Movement. The reaper can move through other creatures and objects as if they were Difficult Terrain. It takes 5 (1d10) Force damage if it ends its turn inside an object.

Sunlight Sensitivity. While in sunlight, the reaper has Disadvantage on ability checks and attack rolls.

Actions

Multiattack. The reaper makes two Scythe attacks.

Scythe. Melee Attack Roll: +7, reach 5 ft. 13 (2d8 + 4) Slashing damage plus 10 (3d6) Necrotic damage. If the target is a Medium or smaller creature, it has the Grappled condition (escape DC 14) and is carried by the reaper; the reaper can drop it as part of its movement, and a dropped target falls. This effect can be applied only once per turn.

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
[path] homebrew — "a reaper with a scythe whose shadow seizes the living and will not let go" (call)
[route] lurker-phantom type=Undead mechanics=grapple — casts: the call reads no worked magic here | hold_shape: reach on the GM's own words "whose shadow seizes the living and will " | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | lurker-phantom: ✓ ("a reaper with a scythe whose shadow seiz") | lurker-phantom stands on the homebrew path: the call ranked it and quoted "a reaper with a scythe whose shadow seiz" — the key "seizes" is the menu, not the decision (step 7) | lurker-phantom: no line key in the words — the model's read of its quote
[concept] hints: grappler→style ✓ ("whose shadow seizes the living")
[concept] resolve: archetype=lurker type=Undead typeFrom=the route call themes=grave/grasping mind=sapient style=phantom energy=Necrotic mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: grapple
[concept] signature elements: shadow that seizes the living [behavior] | scythe of grave-iron [object] | drifting through walls and the lightless dead [body]
[concept] identity: The reaper opens by drifting through a wall or floor to get behind a living target, then drives its scythe home while its shadow lashes out and pins the victim's own shadow to the ground — a seized quarry cannot run, and the reaper harvests it at leisure. Every round after, it drags one pinned soul along like an anchor, using the grapple to feed and to keep the fight at arm's length, and it hangs its shadow on a fresh target the moment the last is spent. It is patient and unhurried, withdrawing only into darkness when true daylight threatens it — never from fear of a wound — and it kills any living thing it can reach, feeding in no particular hurry.
[concept] lore: The reaper is what becomes of a soul too spiteful to leave the graveyard, coalescing into a body of grave-shadow that waits in old burial grounds for the living to wander close enough to harvest.
[reskin] mind tier: INT 12 -> 15 — the call read this creature as capable at CR 7
[reskin] mind tier: WIS 14 -> 18 — the call read this creature as formidable at CR 7
[reskin] mind tier: CHA 15 -> 18 — the call read this creature as formidable at CR 7
[reskin] donor: lurker-5-phantom -> CR 7
[reskin] seats: action <- "shadow that seizes the living" | trait <- "scythe of grave-iron"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] named parts: Scythe (slot) — the user's words, the engine's numbers
[reskin] energy rides the named weapon: "Scythe" is a scythe, so the blow stays Slashing and Necrotic rides it rather than folding into the blow (print: 11 of 53 weapon rows carry an energy rider)
[reskin] named parts landed: 1 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the reaper" — the call's own answer (kind), built from the name
[reskin] inline form: "the reaper" — the model's own reading of the name
[reskin] the sheet's declared ask: grapple — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] lacks not claimed: "will not let go" reads like a lack to the words, and the call's list did not name it
[reskin] asked field dropped: the call answered mechanic "grapple" for "will not let go" but quoted "will not let go", which is not the GM's own words
[reskin] clauses: "a reaper with a scythe whose shadow seizes the living" -> has (descriptive), head | "will not let go" -> has (mechanical) [asked: condition]
[reskin] open asks handed to the idea call: "will not let go"
[reskin] idea anchored: action — "When the reaper hits a living creature with its Scythe, the victim's s" answers the GM's "will not let go"
[reskin] idea unanchored: trait — "The grave-iron scythe shears through the stuff of life itself: creatur" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 37 of 37 answered; not true of this body: seal, wail, active-toll, random-ray, spew, snare-bolt, zone-seed, blighted-ground, shell-withdraw, coating, blink, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, terrain-walk, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, relic-object, warded-mending, mimicry, gaze-aura, death-burst, hook-rider
[reskin] pick: "will not let go" — snatch (partial); not acted on: called partial, not exact — missing: a shadow that seizes a target on a scythe hit; snatch has no shadow flavor and is a rider on an atta
[reskin] menu: taste stands down — action answers the GM's "will not let go", so role and style do not filter the menu (legality still does); 9 template(s) offered
[reskin] menu pruned: action — phase-slip (the sheet cannot render them)
[reskin] signature idea (action): "When the reaper hits a living creature with its Scythe, the victim's shadow tears free of its feet and pins itself to the ground, the target's own silhouette holding it fast; the target must succeed on a Strength saving throw or have the Grappled condition (escape DC equals the reaper's spell save DC) as long as the reaper remains within reach of that shadow. The reaper can drag the pinned shadow " [rider/on_hit/condition] [family: mark] — menu: affliction, contagion, stunning-strike, charge-push, pounce, isolation, life-drain, snatch, charge (+ shelf: lure, hook-drag, pull-through, ground-burst, obstacle-pull, pacify, escalating-dread, terror-pulse, slow-bolt, sensory-strike, drain, delayed-brand, thrown-burst, reel, execute, disarm, push-prone, thrown-burst-seed, curse-debt, reveal, wind-up, patient-defense, self-invisibility, focus, feint-slip, rampage, lay-on-hands, second-wind, aggro-curse, riposte, answering-strike)
[reskin] composed candidates: none action — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — grapple: snatch, hook-drag, reel
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does condition; leading: snatch (on_hit/condition), hook-drag (save/movement), reel (save/movement)
[reskin] classification handed to the fit call: mechanic=grapple shape=condition
[reskin] word match declined by the call: hook-drag, reel, charge-push, obstacle-pull, pounce — the key word does not mean the mechanic here
[reskin] pick kept on the GM's own words: action — "snatch" has no key-table verb, but the call quotes "a reaper with a scythe whose shadow seizes the living and will not let go" from the description
[reskin] rider gated: "snatch" imposes a hold with no save — once per turn
[reskin] signature rider: snatch -> Scythe (appended; the reaper's Scythe hit grapples the victim via its shadow, and the reaper can d [shape fit, no verb match])
[reskin] signature idea (trait): "The grave-iron scythe shears through the stuff of life itself: creatures the reaper has Grappled or Restrained take its Necrotic damage even at the start of each of the reaper's turns, the blade drinking warmth through the shadow that binds them." [trait/start_of_turn/damage] [family: payoff] — menu: spider-climb, phobia, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, shielded-mind, evasion, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura, assassinate, blurred-form, kill-denial, berserk
[reskin] signature miss: trait — "The grave-iron scythe shears through the stuff of life itself: creatures the reaper has Grappled or Restrained take its Necrotic damage even at the start of each of the reaper's turns, the blade drinking warmth through the shadow that binds them." [trait/start_of_turn/damage] — no template on the shelf shares a verb with the concept or the idea (offered: spider-climb, phobia, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, shielded-mind, evasion, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura, assassinate, blurred-form, kill-denial, berserk)
[reskin] sort: "will not let go" — already on the sheet as "Scythe" (grapple effect keeps target held)
[reskin] credit check: 1 request(s) — 0 yes, 1 part, 0 no
[reskin] weapons answered: Scythe = scythe
[reskin] languages by mind: "None" -> "Common plus the languages it knew in life" (sapient)
[reskin] immunities stamped for type: Undead + donor suite -> Poison; Charmed, Exhaustion, Grappled, Paralyzed, Petrified, Poisoned, Prone, Restrained
[reskin] resistances derived: Bludgeoning, Piercing, Slashing
[reskin] name-canon stands down: the path answered homebrew on "a reaper with a scythe whose shadow seiz" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] vulnerability rejected — "Radiant" has no warrant in the concept's own text (print's default is none)
[reskin] lint: 0 findings
[reskin] audit: [Scythe: The Grappled rider adds a carried/held sta…wn move cost. (about: "is carried by the reaper"), Scythe: A hovering incorporeal reaper that can mov… the reaper can drop it as part of its movement")]
[reskin] audit defect: Actions/"Scythe" [model-written] medium open_ended — The Grappled rider adds a carried/held state with no written limit on how many creatures it can hold or what happens to the carried creature's movement, so the effect's carrier state has no rules-legal degree of restraint beyond the bare escape DC. — Express the carry as the published Grappled-plus-transport pattern with an explicit cap and the carrier's own move cost. (about: "is carried by the reaper")
[reskin] audit defect: Actions/"Scythe" [model-written] medium other — A hovering incorporeal reaper that can move through objects and creatures as difficult terrain 'carries' a victim through them, which the body cannot practically do as written. — State whether the carried creature moves with the reaper through objects and what happens to it if the reaper ends inside an object. (about: "and is carried by the reaper; the reaper can drop it as part of its movement")
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] weapon keeps its hold: "Scythe" is a scythe and grapples in a sentence this pass does not rewrite; left as it is
[reskin] done: "Grave-Shadow Reaper" — donor lurker-5-phantom, CR 7
[reskin] ledger: 1 ask(s) — 1 answered (0 by receipt or anchor, 0 handed, 1 by the sort), 0 mismatch, 0 open
[judge] 1 request(s): 1 yes, 0 part, 0 no
[judge] "will not let go" — yes (Scythe) [engine: answered (Scythe)]
```

---

## r2-03-quay-collector

## 03. Quay Collector — CR 5

**Input:** `a dock enforcer with a lead pipe who grabs people by the collar`
**Donor:** brute-5-grappler -> CR 5
**Signature:** library

### Block
```
Quay Collector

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

Multiattack. The collector makes three Lead Pipe attacks. It can replace one attack with a use of Shield Bash.

Lead Pipe. Melee Attack Roll: +7, reach 5 ft. 13 (2d8 + 4) Bludgeoning damage. If the target is a Large or smaller creature, it has the Grappled condition (escape DC 15). While Grappled, the target has the Restrained condition.

Shield Bash. Strength Saving Throw: DC 15, one creature within 5 feet that the collector can see. Failure: 9 (2d4 + 4) Bludgeoning damage. If the target is a Medium or smaller creature, it has the Prone condition.

Reactions

Parry. Trigger: The collector is hit by a melee attack roll while holding a weapon. Response: The collector adds 3 to its AC against that attack, possibly causing it to miss.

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
[path] class_npc — class fighter — "enforcer" (call)
[route] brute-grappler type=Humanoid mechanics=grapple, engulf — casts: the call reads no worked magic here | hold_shape: grip on the GM's own words "grabs people by the collar" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-grappler: ✓ ("grabs people by the collar") | brute-grappler: key "grabs" (class verb)
[concept] hints: grappler→style ✓ ("grabs people by the collar")
[concept] resolve: archetype=brute type=Humanoid typeFrom=the route call themes=armed/grasping mind=sapient style=grappler energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: grapple, engulf
[concept] signature elements: seizing prey by the collar to hold and drag them [behavior] | a lead pipe swung in close, practiced arcs [object] | the collected menace of a man who breaks debts for a living [aura]
[concept] identity: A dock enforcer opens a brawl by closing distance and seizing a collar in an iron fist, then keeping the victim pinned at arm's length while the lead pipe swings in short, practiced arcs that crack ribs and teeth. Every round it stays latched, dragging its captive along the wharf, using the victim as a shield against allies and slamming them into crates and pilings before the pipe comes down again. It is a working brute with a bookie's timing — it fights to subdue and collect, never flees while it still has a grip, and gets crueler once the coin is lost.
[concept] lore: A dock enforcer is a waterfront leg-breaker who traded his name to the harbor syndicate for a pipe and a corner of the quay, and he breaks collars and kneecaps until every debt on the wharf is paid in full.
[reskin] [path] class body: the fighter stands on the Gladiator — the class's own print block, nearest CR 5
[reskin] print canon defenses: HP 99 -> 112, AC 14 -> 16 — the Gladiator's at its own CR (a kobold sat at 21 HP where print is 7, critic form-ten 2026-10-01)
[reskin] print canon armor: 16 (studded leather, shield) — print's Gear line; the 2014 sheet prints it (the Goblin Boss wore "splint", canaries 2026-10-12)
[reskin] print canon array: STR 18, DEX 15, CON 16, INT 10, WIS 12, CHA 15 — the Gladiator's at its own CR; attack +6 -> +7, DC 15 (print's)
[reskin] donor: brute-5-grappler -> CR 5
[reskin] seats: action <- "seizing prey by the collar to hold and drag them" | trait <- "a lead pipe swung in close, practiced arcs"
[reskin] [path] decides: class_npc on the Gladiator · class fighter (the matcher would have said homebrew)
[reskin] print canon: "a dock enforcer with a lead pipe who grabs people by the collar" heads on the Gladiator — print's rows ride along; the seat stays
[reskin] engulf engine: Cage — the body's own verb
[reskin] class kit: riposte — the sheet cannot carry it here (role, CR band, movement or a denial)
[reskin] class kit: fighter — "enforcer": nothing to add — the sheet already answers it
[reskin] inline declared: "the collector" — the call's own answer (kind), built from the name
[reskin] inline form: "the collector" — the model's own reading of the name
[reskin] the sheet's declared ask: grapple — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] the clause is its own quote: trigger "on_hit" stands on "grabs people by the collar" — the call offered no separate quote and needs none (1b)
[reskin] the clause is its own quote: limit "at_will" stands on "grabs people by the collar" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "a dock enforcer with a lead pipe" -> has (descriptive), head | "grabs people by the collar" -> has (mechanical) [asked: on_hit/at_will/condition] [askMechanic: grapple]
[reskin] chassis answer withheld: "grabs people by the collar" asks grapple and the chassis's "Lead Pipe" carries it — but this sheet heads on the Gladiator, whose own rows do not, and that row ships as print's. The ask stays open for the seats
[reskin] open asks handed to the idea call: "grabs people by the collar" [grapple] (1 descriptive head(s) withheld — the call is shown asks, not the creature)
[reskin] idea anchored: action — "When the collector hits with Lead Pipe, it can instead of dealing dama" answers the GM's "grabs people by the collar"
[reskin] idea unanchored: trait — "The collector is at home on the wharf, and its collar-grip does not lo" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 29 of 29 answered; not true of this body: shield-bash, active-toll, random-ray, spew, herd, drain, shell-withdraw, rally, coating, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, aberrant-ground, faultless-tracker, web-walker, uncanny-sense, marking-light, sealed-body, warded-mending, mimicry, gaze-aura, death-burst, kill-denial, life-drain
[reskin] engulf engine withheld: Bonus Actions/"Cage" leaves — the route call read this creature's hold as grip, not contain; the grapple stands and citations of the row are swept
[reskin] pick: "grabs people by the collar" — none (none); not acted on: no template — missing: the sheet's Lead Pipe attack already applies Grappled (escape DC 15) on a hit, so the collar grab is
[reskin] menu: taste stands down — action answers the GM's "grabs people by the collar", so role and style do not filter the menu (legality still does); 5 template(s) offered
[reskin] menu pruned: action — push-prone, exploiter (the sheet cannot render them)
[reskin] signature idea (action): "When the collector hits with Lead Pipe, it can instead of dealing damage seize the target by the collar and haul it along: the target has the Grappled condition (escape DC 15) and is dragged with the collector on each of the collector's moves, taking 2d6 Bludgeoning damage at the end of each such move as it is slammed through crates, pilings, and wharf stone while the collector keeps walking." [rider/on_hit/condition] [family: drag] — menu: stunning-strike, charge-push, pounce, isolation, charge (+ shelf: condition-payoff, ground-burst, escalating-dread, terror-pulse, thrown-burst-seed, wind-up, execute, lure, pull-through, pacify, slow-bolt, sensory-strike, disarm, delayed-brand, curse-debt, reveal, second-wind, aggro-curse, self-invisibility, focus, rampage, patient-defense, lay-on-hands, feint-slip, answering-strike, riposte)
[reskin] composed candidates: none action — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does condition; leading: stunning-strike (on_hit/condition), pounce (on_hit/condition), charge-push (on_hit/movement)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=condition when=on_hit often=at_will
[reskin] word match declined by the call: stunning-strike, charge, charge-push, isolation, pacify, execute — the key word does not mean the mechanic here
[reskin] closest refused: action — "pounce" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: applies Grappled with an escape DC and hauls the grappled target along)
[reskin] clause already answered: "grabs people by the collar" is carried by "Collar Grip" — the seat read the sheet and declined to write a second row for it
[reskin] seat stands down: action — "grabs people by the collar" is already carried by a row on this sheet; no second row is written for it
[reskin] the declared ask's own template lands: action — the sheet's declared ask is "grapple", the seat that carries it ended with no row, and "pull-through" answers that mechanic and was not declined as a word mismatch (owner's R4)
[reskin] pick kept on the GM's own words: action — "pull-through" has no key-table verb, but the call quotes "grabs people by the collar" from the description
[reskin] pull-through declined — no verb matched: "Collar Haul" fitted by shape alone, and this template is reached by a verb — through walls, drown, phase — because what it writes is a body passing through solid matter. The seat goes on as it does for any other miss (owner, 21 November)
[reskin] signature idea (trait): "The collector is at home on the wharf, and its collar-grip does not loosen for footing: moving a Grappled creature it can drag does not cost it extra movement, and the creature's feet skid and catch on slick planks and wet stone as if the quay itself helped the collector hold on." [trait/always/movement] [family: drag] — menu: phobia, terrain-walk, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura (+ shelf: weapon-lodge)
[reskin] verb gate stands down: trait — no template shares a verb, but 3 template(s) whose declared stamps match the idea (always/movement): terrain-walk, relentless-pursuit, bound; the declared data is the warrant and the call is worth making
[reskin] composed candidates: none trait — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does movement; leading: terrain-walk (always/movement), relentless-pursuit (always/movement), bound (always/movement)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=condition when=on_hit often=at_will
[reskin] word match declined by the call: terrain-walk, relentless-pursuit, bound — the key word does not mean the mechanic here
[reskin] closest refused: trait — "terrain-walk" was named nearest, but the call declined it for already_answered ("already_answered") — the sheet already answers this; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: an on-hit collar grab that grapples the target, or dragging a grappled)
[reskin] closest refused — subject flipped: trait — the call named "terrain-walk" nearest and judged its subject FLIPPED against the clause (an on-hit collar grab that grapples the target, or dragging a grappled); a row that turns the clause around is worse than no row, so the seat stays empty (the critic's §3, homebrew40 2026-11-05)
[reskin] decline reason: trait — the call answered none and names it "already_answered"
[reskin] signature miss: trait — "The collector is at home on the wharf, and its collar-grip does not loosen for footing: moving a Grappled creature it can drag does not cost it extra movement, and the creature's feet skid and catch on slick planks and wet stone as if the quay itself helped the collector hold on." [trait/always/movement] — the model found no template that holds it (offered: terrain-walk, relentless-pursuit, bound, phobia, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relic-object, undead-fortitude, truth-aura, fear-aura)
[reskin] sort: "grabs people by the collar" — already on the sheet as "Lead Pipe" (the grapple on hit does the grabbing)
[reskin] credit check: 1 request(s) — 0 yes, 1 part, 0 no
[reskin] weapons answered: Lead Pipe = club
[reskin] weapon declared: "Lead Pipe" is a club — the call's own answer
[reskin] weapon dice keep the budget's die: "Lead Pipe" is a club (d4), but 5d4 passes print's largest d4 attack row (3d4) — "17 (3d8 + 4)" stands
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] print canon type: the call answered type_source=user for humanoid, but the GM's words do not name it — the Gladiator's own type stands
[reskin] print canon alignment: Neutral Evil -> Neutral — the Gladiator's (the Kobold printed Chaotic Neutral — the critic's second species read)
[reskin] print canon yields: "Lead Pipe" keeps its name — its name is the GM's own words; the Gladiator's Spear does not replace the GM's weapon
[reskin] print canon multiattack: "the collector makes three Spear attacks. It can replace one attack with a use of Shield Bash." — the Gladiator's own
[reskin] print canon saves: proficient in STR, DEX, CON, WIS — the Gladiator's own set, at this sheet's stats and PB 3 (changed DEX, CON, WIS)
[reskin] print canon skills: "Athletics +7, Perception +4" -> "Athletics +10, Performance +5" — the Gladiator's own skills, each derived from this sheet's stat and PB
[reskin] print canon row: Actions/Shield Bash — the Gladiator's own
[reskin] print canon row: Reactions/Parry — the Gladiator's own
[reskin] multiattack reconciled: "Spear" is no row on this sheet — the Multiattack cites "Lead Pipe" instead
[reskin] dead name still carried — "Shield Bash" names a row that is still on the sheet; no sweep
[reskin] final price: print's Multiattack: the round ran 51 against the card's 40 — the attack rows re-solve at 82% (3 attacks off one row after a supersede)
[reskin] asked but unanswered: "grabs people by the collar" asked for on_hit/at_will and no row binds the clause
[reskin] lint: 0 findings
audit finding below confidence gate: Lead Pipe The grapple escape clause only exists once per hit, but the Restrained condition is stacked on top with no separate duration or re-check — the target is told it is Grappled but no clause tells it the Restrained condition ends when the grapple breaks.
[reskin] audit: nothing flagged
[reskin] [gap] applies Grappled with an escape DC and hauls the grappled target along with the creature's moves, damaging it at the end — "When the collector hits with Lead Pipe, it can instead of dealing damage seize the target by the collar and haul it along: the target has the Grappled condition (escape DC 15) and is dragged with the collector on each of the collector's moves, taking 2d6 Bludgeoning damage at the end of each such move as it is slammed through crates, pilings, and wharf stone while the collector keeps walking." — Quay Collector [seat: action [rider/on_hit/condition]] (closest offered: pounce) [effect: condition] [menu: stunning-strike pounce charge-push isolation charge pacify execute] [same-cell unoffered: affliction contagion life-drain snatch bolt-restrain bolt-mark] [same-seat rejected: affliction:requires-row contagion:requires-row hook-rider:body-verdict life-drain:body-verdict snatch:movement bolt-restrain:role bolt-drag:role bolt-mark:role] [row dropped]
[reskin] [gap] an on-hit collar grab that grapples the target, or dragging a grappled creature without extra movement — "The collector is at home on the wharf, and its collar-grip does not loosen for footing: moving a Grappled creature it can drag does not cost it extra movement, and the creature's feet skid and catch on slick planks and wet stone as if the quay itself helped the collector hold on." — Quay Collector [seat: trait [trait/always/movement]] (closest offered: terrain-walk) [effect: condition] [menu: terrain-walk relentless-pursuit bound phobia bloodied-fury blood-frenzy pack-tactics death-restoration berserk shielded-mind relic-object undead-fortitude truth-aura fear-aura] [same-cell unoffered: blink spider-climb aberrant-ground web-walker earth-glide tunneler self-invisibility rally focus feint-slip phase-slip] [same-seat rejected: false-appearance:body-verdict adhesive:body-verdict spider-climb:body-verdict aberrant-ground:body-verdict faultless-tracker:body-verdict web-walker:body-verdict uncanny-sense:body-verdict earth-glide:movement tunneler:movement evasion:role marking-light:body-verdict sealed-body:body-verdict guarded-stance:role mimicry:body-verdict assassinate:role blurred-form:role death-burst:body-verdict kill-denial:body-verdict] [row dropped]
[reskin] signature outcome: 2 of 2 accepted signature pick(s) never reached the sheet — 2x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 2 of 2 (2x the call named no template for the pick) · path class_npc
[reskin] weapon keeps its hold: "Lead Pipe" is a club and grapples, but the GM asked for the hold ("grabs people by the collar")
[reskin] done: "Quay Collector" — donor brute-5-grappler, CR 5
[reskin] ledger: 1 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 1 mismatch, 0 open
[judge] 1 request(s): 1 yes, 0 part, 0 no
[judge] "grabs people by the collar" — yes (Lead Pipe) [engine: mismatch (Lead Pipe)]
```

---

## r2-04-bone-yard-snatcher

## 04. Bone-Yard Snatcher — CR 4

**Input:** `an ogre with a greatclub that snatches up halflings in its free hand`
**Donor:** brute-2 -> CR 4
**Signature:** library

### Block
```
Bone-Yard Snatcher

Large Giant, Chaotic Evil

AC 13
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

Greatclub. Melee Attack Roll: +6, reach 5 ft. 26 (5d8 + 4) Bludgeoning damage, and if the target is Large or smaller, it is pushed up to 10 feet straight away from the snatcher.

Javelin. Melee or Ranged Attack Roll: +6, reach 5 ft. or range 30/120 ft. 26 (5d8 + 4) Piercing damage, and if the target is Large or smaller, it is pushed up to 10 feet straight away from the snatcher.

Clamp to the Chest. Dexterity Saving Throw: DC 13, one creature within 5 feet. Failure: The target has the Grappled condition (escape DC 14).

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
[path] twist — Ogre (is) — "ogre" (call)
[route] brute-grappler type=Giant mechanics=grapple, engulf — casts: the call reads no worked magic here | hold_shape: grip on the GM's own words "snatches up halflings in its free hand" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-grappler: ✓ ("snatches up halflings in its free hand") | brute-grappler: no line key in the words — the model's read of its quote
[concept] name: provided_name rejected — "Ogre" is written in lowercase inside a description; the generator names it
[concept] resolve: archetype=brute type=Giant typeFrom=the route call themes=bestial/grasping mind=bestial style=grappler energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: grapple, engulf
[concept] signature elements: snatching small prey in its free hand [behavior] | greatclub swung in wide arcs [object] | thick, leathery hide [body]
[concept] identity: A hulking, thick-hided ogre that opens every fight by swinging its greatclub in wide, bone-breaking arcs, then commits its free hand to snatching up a halfling or other small foe and clamping them to its chest, using the grabbed prey as a living shield while the club keeps swinging. It fights to the death over its prize, never fleeing while it has something in its grip, and will hurl the emptied body aside to grab another the moment its hand comes free.
[concept] lore: Mountain ogres of the bone-yard hills learned that raiding halfling villages yields easy meat that swings back only weakly, and now the biggest of them carry a greatclub in one hand and empty hope in the other.
[reskin] print canon route: the Ogre's body outranks the grappler seat — no verb in the words names it; the plain brute line
[reskin] print canon array: STR 19, DEX 8, CON 16, INT 5, WIS 7, CHA 7 — the Ogre's, STR fitted to +6
[reskin] donor: brute-2 -> CR 4
[reskin] seats: action <- "snatching small prey in its free hand" | trait <- "greatclub swung in wide arcs"
[reskin] [path] decides: twist on the Ogre (the matcher agrees)
[reskin] print canon: "an ogre with a greatclub that snatches up halflings in its free hand" heads on the Ogre — print's rows ride along; the seat stays
[reskin] named parts: Greatclub (slot) — the user's words, the engine's numbers
[reskin] named parts landed: 1 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] features: Push on Greatclub — the feature table, no call
[reskin] class kit: none — the twist path takes no class kit
[reskin] inline declared: "the snatcher" — the call's own answer (kind), built from the name
[reskin] inline form: "the snatcher" — the model's own reading of the name
[reskin] the sheet's declared ask: grapple — the route call's one answer for the whole concept
[reskin] alignment by mind: "Chaotic Neutral" -> Unaligned — a Giant the call reads as bestial at INT 5 holds no ethics (owner's ruling, 2026-11-15)
[reskin] lacks asked: nothing taken away
[reskin] the clause is its own quote: trigger "at_will" stands on "snatches up halflings in its free hand" — the call offered no separate quote and needs none (1b)
[reskin] the clause is its own quote: limit "at_will" stands on "snatches up halflings in its free hand" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "an ogre with a greatclub" -> has (descriptive), head | "snatches up halflings in its free hand" -> has (mechanical) [asked: at_will/at_will/condition] [askMechanic: grapple]
[reskin] open asks handed to the idea call: "snatches up halflings in its free hand" [grapple]
[reskin] idea anchored: action — "The snatcher lunges with its free hand and seizes one Small or smaller" answers the GM's "snatches up halflings in its free hand"
[reskin] idea unanchored: trait — "The greatclub is too heavy for careful work, so the Snatcher swings it" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 33 of 33 answered; not true of this body: shield-bash, active-toll, random-ray, spew, herd, drain, shell-withdraw, rally, coating, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, death-burst, kill-denial, life-drain
[reskin] pick: "snatches up halflings in its free hand" — none (none); not acted on: no template — missing: no template grabs/holds a creature in a free hand; light-fingers only takes carried objects
[reskin] menu: taste stands down — action answers the GM's "snatches up halflings in its free hand", so role and style do not filter the menu (legality still does); 17 template(s) offered
[reskin] signature idea (action): "The snatcher lunges with its free hand and seizes one Small or smaller creature it can see within its reach: the target must succeed on a Dexterity saving throw or be Grappled and pulled into the ogre's chest, held there so the ogre's greatclub arm stays clear. While it has a creature clamped to it, the snatcher has half cover against attacks from the front, and the snatched prey takes the bludgeo" [action/save/condition] [family: drag] — menu: trample, leap, ground-burst, escalating-dread, terror-pulse, push-prone, thrown-burst-seed, wind-up, execute, lure, pull-through, pacify, slow-bolt, sensory-strike, disarm, curse-debt, reveal (+ shelf: delayed-brand, rampage, second-wind, aggro-curse, self-invisibility, focus, patient-defense, lay-on-hands, feint-slip, answering-strike, riposte, charge-push, hook-rider, pounce, charge, isolation)
[reskin] composed candidates: none action — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — grapple: pull-through
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: pull-through (save/movement), escalating-dread (save/condition), terror-pulse (save/condition)
[reskin] keys would have bound: action — disarm (snatch)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=condition when=at_will often=at_will
[reskin] word match declined by the call: pull-through, push-prone, escalating-dread, terror-pulse, pacify, sensory-strike, disarm — the key word does not mean the mechanic here
[reskin] closest refused: action — "push-prone" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: grabs one small creature, pulls it against the snatcher's chest, and k)
[reskin] authored row answers the GM: action — "Clamp to the Chest" was written for "snatches up halflings in its free hand", so it is NOT a free row and never competes for the free-row slot; the card ceiling still governs it
[reskin] seat authored the row: action — the call refused every template for no_fit ("grabs one small creature, pulls it against the snatcher's chest, and k") and wrote an action instead: "Clamp to the Chest" -> Actions. *Dexterity Saving Throw*: DC 13, one creature within 5 feet. *Failure:* The target has the Grappled condition (escape DC
[reskin] authored row numbers: "Clamp to the Chest" — the call declared (unanswered) number(s) promised
[reskin] signature authored: no template — the seat wrote it -> Actions/"Clamp to the Chest" ("The snatcher lunges with its free hand and seizes one Small or smaller creature it can see within its reach: the target must succeed on a Dexterity saving throw [authored: the catalog held no shape for it]")
[reskin] signature idea (trait): "The greatclub is too heavy for careful work, so the Snatcher swings it in wide, heedless arcs that sweep through its whole reach: once on each of its turns it can make a Greatclub attack against every creature within reach rather than one, and any creature it misses with that swing is still shoved off balance and has disadvantage on its next attack against the ogre. The bone-yard brute does not ai" [trait/start_of_turn/damage] [family: nova] — menu: phobia, bloodied-fury, blood-frenzy, pack-tactics, berserk, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura (+ shelf: weapon-lodge)
[reskin] signature miss: trait — "The greatclub is too heavy for careful work, so the Snatcher swings it in wide, heedless arcs that sweep through its whole reach: once on each of its turns it can make a Greatclub attack against every creature within reach rather than one, and any creature it misses with that swing is still shoved off balance and has disadvantage on its next attack against the ogre. The bone-yard brute does not ai" [trait/start_of_turn/damage] — no template on the shelf shares a verb with the concept or the idea (offered: phobia, bloodied-fury, blood-frenzy, pack-tactics, berserk, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura, weapon-lodge)
[reskin] credit check: 1 request(s) — 0 yes, 1 part, 0 no
[reskin] weapons answered: Greatclub = greatclub
[reskin] weapon dice follow the weapon: the GM's "Greatclub" is a greatclub (d8) — "28 (7d6 + 4)" becomes "26 (5d8 + 4)"
[reskin] print canon type: the call answered type_source=user for giant, but the GM's words do not name it — the Ogre's own type stands
[reskin] print canon alignment: Unaligned -> Chaotic Evil — the Ogre's (the Kobold printed Chaotic Neutral — the critic's second species read)
[reskin] print canon languages: "None" -> "Common, Giant" — the Ogre's
[reskin] print canon speed: 30 ft. -> 40 ft. — the Ogre's walk; the concept's other modes stay
[reskin] print canon row frame: "Javelin" keeps print's thrown frame — reach 5 ft. or range 30/120 ft.
[reskin] print canon row: Actions/Javelin — the Ogre's second melee row, beside the chassis's
[reskin] ask vs row ok: "snatches up halflings in its free hand" -> "Clamp to the Chest" — trigger at_will, limit at_will
[reskin] typed change asked: 0 kept, 0 refused
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] audit: [Clamp to the Chest: The grab costs the snatcher no…rget has the Grappled condition (escape DC 14)."), Clamp to the Chest: The trigger is a Dexterity sav…sical grab. (about: "one creature within 5 feet")]
[reskin] audit defect: Actions/"Clamp to the Chest" [model-written] medium undelivered — The grab costs the snatcher nothing and imposes no penalty on itself, so a target grabbed by the 'free hand' can still be beaten by the greatclub without the grab ever mattering beyond a condition with a standard escape — the 'snatches up' ask implies lifting/restraining the halfling, but the row only applies Grappled with no follow-up or restraint escalation. — Add a follow-up clause that makes the clamped target meaningfully held (e.g., Restrained while clamped, or the snatcher can't use that hand), and note the halfling must be Small or smaller. (about: "*Failure:* The target has the Grappled condition (escape DC 14).")
[reskin] audit defect: Actions/"Clamp to the Chest" [model-written] medium other — The trigger is a Dexterity save, which reads as dodging, but the fiction is being physically seized by a giant hand — a Strength (Athletics) contest or a save matching being grabbed would be the adjudicable stat; more importantly, no size cap is stated, so the ogre can clamp a Huge dragon 'to the chest'. — State a size limit (Small or smaller, matching the halfling ask) and use the stat the fiction demands for resisting a physical grab. (about: "one creature within 5 feet")
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 0 of 0 · path twist
[reskin] done: "Bone-Yard Snatcher" — donor brute-2, CR 4
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[judge] 1 request(s): 1 yes, 0 part, 0 no
[judge] "snatches up halflings in its free hand" — yes (Clamp to the Chest) [engine: answered (Clamp to the Chest)]
```

---

## r2-05-ironjaw-direwolf

## 05. Ironjaw Direwolf — CR 3

**Input:** `a dire wolf with iron jaws`
**Donor:** brute-2 -> CR 3
**Signature:** dropped

### Block
```
Ironjaw Direwolf

Large Beast, Unaligned

AC 12
Initiative +2 (12)

HP 67 (9d10 + 18)

Speed 50 ft.

MOD
SAVE
STR
17
+3
+5
INT
3
-4
-4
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
15
+2
+2
CHA
7
-2
-2

Skills Athletics +5, Perception +3

Senses darkvision 60 ft.; Passive Perception 13

Languages None

CR 3 (XP 700; PB +2)

Traits

Pack Tactics. The direwolf has Advantage on an attack roll against a creature if at least one of the direwolf's allies is within 5 feet of the creature and the ally doesn't have the Incapacitated condition.

Actions

Iron Jaws. Melee Attack Roll: +5, reach 5 ft. 21 (4d8 + 3) Piercing damage. If the target is a Medium or smaller creature, it has the Grappled condition (escape DC 13).

Reactions

Iron Grip. Trigger: A creature Grappled by Iron Jaws moves out of the direwolf's reach. Response: The creature tows the direwolf along as it moves, dragging the wolf's whole weight after it, and the direwolf immediately makes one Iron Jaws attack against that creature.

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
[path] twist — Dire Wolf (is) — "dire wolf" (call)
[route] brute-grappler type=Beast mechanics=grapple, engulf — casts: the call reads no worked magic here | hold_shape: grip on the GM's own words "iron jaws" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-grappler: ✓ ("iron jaws") | brute-grappler: no line key in the words — the model's read of its quote
[concept] mind promoted to sapient — the identity asserts performance/taunting
[concept] resolve: archetype=brute type=Beast typeFrom=the route call themes=bestial/forged mind=sapient style=grappler energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: grapple, engulf
[concept] signature elements: iron-cased jaws that lock shut [body] | clamping bite that holds and drags prey [behavior] | pack-drive that presses wounded quarry to death [behavior]
[concept] identity: A dire wolf whose jaws have been cased and studded in scavenged iron, it opens by lunging for a leg or throat and clamping down with a bite that stays shut. Each round after that it worries and drags its seized prey, wrenching heavier and heavier until something tears loose, and it keeps the grip even as it is struck, only breaking off to circle when the fight turns against the pack. It is an animal first — it hunts with the pack, reads fear, and presses a wounded target to the death, but it does not taunt and cannot be reasoned with.
[concept] lore: Wolves that gnaw the iron-shod dead of old battlefields sometimes grow jaws to match their meal, and the pack that takes one takes the roads and the shepherds with it.
[reskin] print canon route: the Dire Wolf's body outranks the grappler seat — no verb in the words names it; the plain brute line
[reskin] print canon array: STR 17, DEX 15, CON 15, INT 3, WIS 12, CHA 7 — the Dire Wolf's, STR fitted to +5
[reskin] donor: brute-2 -> CR 3
[reskin] seats: action <- "clamping bite that holds and drags prey" | trait <- "iron-cased jaws that lock shut"
[reskin] [path] decides: twist on the Dire Wolf (the matcher agrees)
[reskin] print canon: "a dire wolf with iron jaws" heads on the Dire Wolf — print's rows ride along; the seat stays
[reskin] named parts: Iron Jaws (slot, Grappled) — the user's words, the engine's numbers
[reskin] named parts landed: 1 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] class kit: none — the twist path takes no class kit
[reskin] inline declared: "the direwolf" — the call's own answer (kind), built from the name
[reskin] inline form: "the direwolf" — the model's own reading of the name
[reskin] the sheet's declared ask: grapple — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a dire wolf with iron jaws" -> has (mechanical) [asked: on_hit/attack]
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause; the call rolls unanchored as before
[reskin] idea unanchored: action — "When the Ironjaw Direwolf hits with Iron Jaws, it can immediately drag" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The Ironjaw Direwolf can never truly be shaken once it has bitten in: " names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 33 of 33 answered; not true of this body: shield-bash, active-toll, random-ray, drain, shell-withdraw, coating, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, aberrant-ground, web-walker, energy-aura, noxious-aura, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, death-burst, life-drain
[reskin] menu pruned: action — push-prone (the sheet cannot render them)
[reskin] signature idea (action): "When the Ironjaw Direwolf hits with Iron Jaws, it can immediately drag the Grappled creature up to half its Speed without provoking Opportunity Attacks, and every creature's hold on the ground counts as difficult terrain to a dragging wolf — the seized prey is hauled off its feet and left Prone at the end of the drag, still gripped. The jaws never open; the wolf simply takes its catch with it." [rider/on_hit/movement] [family: drag] — menu: affliction, contagion, charge-push, hook-rider, pounce, charge (+ shelf: trample, leap, condition-payoff, ground-burst, spew, escalating-dread, terror-pulse, herd, thrown-burst-seed, wind-up, exploiter, rampage, second-wind, aggro-curse, self-invisibility, rally, focus, answering-strike)
[reskin] composed candidates: none action — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — grapple: hook-rider
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does movement; leading: hook-rider (on_hit/movement), charge-push (on_hit/movement), affliction (on_hit/condition)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=attack when=on_hit
[reskin] word match declined by the call: charge-push, pounce, contagion, affliction — the key word does not mean the mechanic here
[reskin] closest refused: action — "hook-rider" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: drags a grappled creature half its speed and leaves it prone)
[reskin] clause already answered: "a dire wolf with iron jaws" is carried by "Iron Jaws" — the seat read the sheet and declined to write a second row for it
[reskin] seat authored nothing: action — the call was asked to write an action for "When the Ironjaw Direwolf hits with Iron Jaws, it can immediately drag" and wrote no row of that kind
[reskin] seat asked again: action — the first answer was refused (you wrote no row of the kind asked for (an action)); asking once more with the reason
[reskin] seat authored nothing: action — the call was asked to write an action for "When the Ironjaw Direwolf hits with Iron Jaws, it can immediately drag" and wrote no row of that kind (it belongs in the description)
[reskin] seat refused twice: action — first: you wrote no row of the kind asked for (an action); second: it belongs in the description; the seat stays empty
[reskin] the declared ask's own template lands: action — the sheet's declared ask is "grapple", the seat that carries it ended with no row, and "hook-rider" answers that mechanic and was not declined as a word mismatch (owner's R4)
[reskin] rider refused — a push that undoes its own row: "hook-rider" moves the target away from "Iron Jaws", which holds it Grappled; the slot leaves and the seat looks elsewhere
[reskin] signature seat empty — no template held the idea and the seat wrote no row; nothing stands in (owner, 2026-11-23)
[reskin] signature idea (trait): "The Ironjaw Direwolf can never truly be shaken once it has bitten in: a creature Grappled by its Iron Jaws that tries to break free by moving out of reach instead tows the wolf along, its iron-cased jaws dragging the wolf's whole weight after the fleeing prey — and the wolf may immediately make a Bite attack against that creature as a Reaction. The grip only opens when the wolf chooses to let go, " [trait/always/condition] [family: drag] — menu: phobia, terrain-walk, faultless-tracker, bloodied-fury, blood-frenzy, pack-tactics, uncanny-sense, berserk, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura, kill-denial (+ shelf: weapon-lodge)
[reskin] composed candidates: none trait — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does condition; leading: phobia (always/condition), faultless-tracker (always/condition), berserk (always/condition)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=attack when=on_hit
[reskin] word match declined by the call: phobia, kill-denial, bound, uncanny-sense, relentless-pursuit, undead-fortitude — the key word does not mean the mechanic here
[reskin] closest refused: trait — "faultless-tracker" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: a grappled creature that escapes moves and drags the wolf with it, and)
[reskin] seat answered, but: the call said "The Ironjaw Direwolf can never truly be shaken once it has bitten in: a creature Grappled by its Iron Jaws that tries to" is carried by "Iron Grip", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("a grappled creature that escapes moves and drags the wolf with it, and") and wrote a trait instead: "Iron Grip" -> Reactions. *Trigger:* A creature Grappled by Iron Jaws moves out of the direwolf's reach. *Response:* The creature tows the direwol
[reskin] authored row numbers: "Iron Grip" — the call declared 0 number(s) promised
[reskin] free signature row: "Iron Grip" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] signature authored (trait): no template — the seat wrote it -> Reactions/"Iron Grip" ("The Ironjaw Direwolf can never truly be shaken once it has bitten in: a creature Grappled by its Iron Jaws that tries to break free by moving out of reach inste [authored: the catalog held no shape for it]")
[reskin] credit check: 1 request(s) — 1 yes, 0 part, 0 no
[reskin] weapons answered: Bite = none
[reskin] print canon type: the call answered type_source=user for beast, but the GM's words do not name it — the Dire Wolf's own type stands
[reskin] print canon speed: 30 ft. -> 50 ft. — the Dire Wolf's walk; the concept's other modes stay
[reskin] languages held: None stands — INT 3 on a Beast speaks nothing, whatever the mind read said
[reskin] print canon trait: Pack Tactics — "a dire wolf with iron jaws" is the Dire Wolf (print's own row)
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Iron Grip" [no template]
[reskin] ask vs row MISMATCH: "a dire wolf with iron jaws" -> "Iron Jaws" — trigger: asked on_hit, row reads at_will
[reskin] typed change asked: 0 kept, 0 refused
[reskin] lint: 0 findings
[reskin] audit: [Iron Grip: The reaction mandates that the wolf be …oves, dragging the wolf's whole weight after it"), Iron Grip: Drag-along on move reproduces, but wors…by Iron Jaws moves out of the direwolf's reach."), Iron Grip: The reaction's payload is a repeat of t…kes one Iron Jaws attack against that creature."), Iron Grip: A Large wolf being towed by a Medium or…out: "dragging the wolf's whole weight after it")]
[reskin] audit defect: Reactions/"Iron Grip" [model-written] high untrackable — The reaction mandates that the wolf be dragged along with the escaping creature but gives no rules for where the wolf ends up, whether it moves with the target, or how that forced movement is adjudicated, leaving the GM to improvise a spatial result the block never defines. — State the wolf's resulting position or movement explicitly (e.g. it moves with the creature up to its Speed) so the GM can place both creatures without inventing rules. (about: "The creature tows the direwolf along as it moves, dragging the wolf's whole weight after it")
[reskin] audit defect: Reactions/"Iron Grip" [model-written] medium other — Drag-along on move reproduces, but worse, the function of a grapple escape: the Grappled condition's own exit is the DC 13 check, and being 'towed' is not a rules-legal way for the grappled creature to leave reach, so the trigger contradicts the Grappled condition's escape clause. — Rewrite the trigger to fire only on a successful escape or forced movement by a third party, not on the grappled creature simply moving away. (about: "A creature Grappled by Iron Jaws moves out of the direwolf's reach.")
[reskin] audit defect: Reactions/"Iron Grip" [model-written] medium weak — The reaction's payload is a repeat of the bite that applied the grapple, re-grappling the target with the same escape DC it is already under, so the row delivers no new state and no new threat for its cost. — Give the reaction a distinct consequence (extra damage, a knockdown, or a different condition) so it is not a duplicate bite. (about: "the direwolf immediately makes one Iron Jaws attack against that creature.")
[reskin] audit defect: Reactions/"Iron Grip" [model-written] medium other — A Large wolf being towed by a Medium or smaller creature it outweighs contradicts the physical sense of the fiction — the direction of the drag is backwards relative to mass. — Re-render the reaction as the wolf holding or being pulled by its jaws (an anchor effect) rather than the wolf being towed along. (about: "dragging the wolf's whole weight after it")
[reskin] clause unresolved: "Iron Grip" carries "A creature Grappled by Iron Jaws that moves out of the w", which matches no clause on the sheet — no coverage credit by id
[reskin] [gap] drags a grappled creature half its speed and leaves it prone — "When the Ironjaw Direwolf hits with Iron Jaws, it can immediately drag the Grappled creature up to half its Speed without provoking Opportunity Attacks, and every creature's hold on the ground counts as difficult terrain to a dragging wolf — the seized prey is hauled off its feet and left Prone at the end of the drag, still gripped. The jaws never open; the wolf simply takes its catch with it." — Ironjaw Direwolf [seat: action [rider/on_hit/movement]] (closest offered: hook-rider) [effect: movement] [menu: hook-rider charge-push affliction contagion pounce charge aggro-curse exploiter condition-payoff] [same-cell unoffered: bolt-drag slowing-strike] [same-seat rejected: stunning-strike:cr-range isolation:role life-drain:body-verdict snatch:movement bolt-restrain:role bolt-drag:role bolt-mark:role] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path twist
[reskin] done: "Ironjaw Direwolf" — donor brute-2, CR 3
[reskin] ledger: 1 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 1 mismatch, 0 open
[judge] 1 request(s): 1 yes, 0 part, 0 no
[judge] "a dire wolf with iron jaws" — yes (Iron Jaws) [engine: mismatch (Iron Jaws)]
```

---

## r2-06-hook-beaked-owlbear

## 06. Hook-Beaked Owlbear — CR 3

**Input:** `an owlbear with a hooked beak and long claws`
**Donor:** brute-2 -> CR 3
**Signature:** dropped

### Block
```
Hook-Beaked Owlbear

Large Monstrosity, Unaligned

AC 12
Initiative -1 (9)

HP 67 (9d10 + 18)

Speed 30 ft., Climb 30 ft.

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
15
+2
+2
CHA
10
+0
+0

Skills Athletics +5, Perception +4

Senses darkvision 60 ft.; Passive Perception 14

Languages None

CR 3 (XP 700; PB +2)

Traits

Spider Climb. The owlbear can climb difficult surfaces, including along ceilings, without needing to make an ability check.

Actions

Hooked Beak. Melee Attack Roll: +5, reach 5 ft. 21 (4d8 + 3) Piercing damage.

Claws. Melee Attack Roll: +5, reach 5 ft. 21 (4d8 + 3) Slashing damage.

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
[path] homebrew — "an owlbear with a hooked beak and long claws" (call)
[route] brute type=Monstrosity mechanics=grapple — casts: the call reads no worked magic here | hold_shape: grip on the GM's own words "long claws" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute: ✓ ("an owlbear with a hooked beak and long c") | brute: no line key in the words — the model's read of its quote
[concept] resolve: archetype=brute type=Monstrosity typeFrom=the route call themes=bestial/terror mind=bestial style=— energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: grapple
[concept] signature elements: grappling hook-beak dig [behavior] | long raking claws [body] | savage bloodied final stand [behavior]
[concept] identity: The hook-beaked owlbear crashes in with a ground-shaking roar, raking its long claws to drag prey into reach before driving its curved beak through skull and shoulder. Every round it stays locked in a grinding grapple, hooking and tearing rather than biting clean, and it savages anything that tries to pull away. Bloodied, it does not flee — it digs in and doubles down, fighting until one side is torn apart.
[concept] lore: These monstrosities are bred in the tangled deep woods where bears and owls cross paths, and a hooked-beak variant wants only to feed its roaring hunger on anything that wanders into its territory.
[reskin] mind tier held: INT stays 6 against "feeble" — the call read this creature as bestial, and the card's 6 is already that dim
[reskin] mind tier: WIS 8 -> 15 — the call read this creature as capable at CR 3
[reskin] mind tier: CHA 6 -> 10 — the call read this creature as ordinary at CR 3
[reskin] donor: brute-2 -> CR 3
[reskin] seats: action <- "grappling hook-beak dig" | trait <- "long raking claws"
[reskin] [path] decides: homebrew (the matcher would have said twist Owlbear)
[reskin] named parts: Hooked Beak (slot), Claws (clone) — the user's words, the engine's numbers
[reskin] named parts landed: 2 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the owlbear" — the call's own answer (kind), built from the name
[reskin] inline form: "the owlbear" — the model's own reading of the name
[reskin] the sheet's declared ask: grapple — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "an owlbear with a hooked beak and long claws" -> has (mechanical) [asked: attack]
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause; the call rolls unanchored as before
[reskin] idea unanchored: action — "The owlbear's beak hooks into a creature it already has grappled. The " names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The owlbear's long claws find purchase on any surface, letting it clim" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 33 of 33 answered; not true of this body: shield-bash, active-toll, random-ray, herd, drain, shell-withdraw, rally, coating, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, terrain-walk, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, death-burst, life-drain
[reskin] signature idea (action): "The owlbear's beak hooks into a creature it already has grappled. The target must succeed on a Strength saving throw or take piercing damage and have the beak lodged in its flesh; until the grapple ends, the owlbear can't use its beak against another target, but the hooked creature has disadvantage on checks to escape the grapple." [action/save/condition] [family: drag] — menu: trample, leap, ground-burst, spew, escalating-dread, terror-pulse, push-prone, thrown-burst-seed, wind-up, lure, pacify, sensory-strike, reveal (+ shelf: rampage, second-wind, aggro-curse, self-invisibility, focus, answering-strike, affliction, contagion, charge-push, hook-rider, pounce, charge)
[reskin] composed candidates: none action — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — grapple: hook-rider
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: hook-rider (on_hit/movement), escalating-dread (save/condition), terror-pulse (save/condition)
[reskin] keys would have bound: action — hook-rider (hook, hooks)
[reskin] classification handed to the fit call: mechanic=grapple shape=attack
[reskin] word match declined by the call: hook-rider, escalating-dread, terror-pulse, lure, pacify, sensory-strike, reveal — the key word does not mean the mechanic here
[reskin] closest refused: action — "push-prone" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: hooks the beak into a creature it already grapples after a failed save)
[reskin] seat answered, but: the call said "The owlbear's beak hooks into a creature it already has grappled. The target must succeed on a Strength saving throw or " is carried by "Lodged Hook", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: action — the call was asked to write an action for "The owlbear's beak hooks into a creature it already has grappled. The " and wrote no row of that kind (refused: "Lodged Hook" — a strike says what the failed save costs: a condition, a forced movement, or a curse)
[reskin] seat asked again: action — the first answer was refused ("Lodged Hook" — a strike says what the failed save costs: a condition, a forced movement, or a curse); asking once more with the reason
[reskin] seat answered, but: the call said "The owlbear's beak hooks into a creature it already has grappled. The target must succeed on a Strength saving throw or " is carried by "Lodged Hook", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: action — the call was asked to write an action for "The owlbear's beak hooks into a creature it already has grappled. The " and wrote no row of that kind (refused: "Lodged Hook" — a trait is not a save, and this fires on creatures NEAR the creature at the start of their turns — that is an aura, which print writes as a trait (the Ghast's Stench). Answer in "auras" with "name", "stat", "radius" (5, 10, 20 or 30) and "condition" (one of Poisoned/Frightened/Charmed/Prone). The engine writes the sentence, the DC, the ending and the immunity line) (it belongs in the description)
[reskin] seat refused twice: action — first: "Lodged Hook" — a strike says what the failed save costs: a condition, a forced movement, ; second: "Lodged Hook" — a trait is not a save, and this fires on creatures NEAR the creature at th; the seat stays empty
[reskin] decline reason: action — the call answered none and names it "no_fit" — the GM's words key hook-rider, which the pool did not offer for this idea's declared trigger (since 2026-10-27 the keys rank and gate but no longer inject)
[reskin] key match declined: action — "hook-rider" is keyed by the GM's hook+hooks and was on the call's menu, which the call read as a collision, not the mechanic; since 2026-10-26 the words no longer seat it first — the idea's stamps order the menu — so this records a decline, not an overruled nomination
[reskin] signature miss: action — "The owlbear's beak hooks into a creature it already has grappled. The target must succeed on a Strength saving throw or take piercing damage and have the beak lodged in its flesh; until the grapple ends, the owlbear can't use its beak against another target, but the hooked creature has disadvantage on checks to escape the grapple." [action/save/condition] — the model found no template that holds it (offered: hook-rider, escalating-dread, terror-pulse, push-prone, lure, pacify, sensory-strike, reveal, trample, leap, ground-burst, spew, thrown-burst-seed, wind-up)
[reskin] signature seat empty — no template held the idea and the seat wrote no row; nothing stands in (owner, 2026-11-23)
[reskin] signature idea (trait): "The owlbear's long claws find purchase on any surface, letting it climb sheer walls and hang from ceilings without a check. When it hits a prone or grappled creature with its Claws, the target is also restrained until the start of the owlbear's next turn as the claws pin it in place." [trait/always/condition] [family: sentinel] — menu: spider-climb, phobia, bloodied-fury, blood-frenzy, pack-tactics, berserk, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura, kill-denial (+ shelf: weapon-lodge)
[reskin] composed candidates: none trait — the sentinel family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does condition; leading: phobia (always/condition), berserk (always/condition), kill-denial (always/condition)
[reskin] classification handed to the fit call: mechanic=grapple shape=attack
[reskin] word match declined by the call: phobia, kill-denial, bound, blood-frenzy, pack-tactics — the key word does not mean the mechanic here
[reskin] free signature row: "Hooked Climb" — the trait seat cannot quote the GM, but the call names the element it expresses: "long raking claws". Earns no clause credit; the homebrew path allows 1 and this is number 1
[reskin] signature template (trait): spider-climb -> Traits/"Hooked Climb" ("The owlbear's long claws find purchase on any surface, letting it climb sheer wa [verb: climb:idea, climbs:idea, climbing:idea, ceilings:idea, walls:idea, wall:idea, sheer:idea]")
[reskin] one mechanic, one name: Traits/"Hooked Climb" -> "Spider Climb" — this row is spider-climb and does what every spider-climb row does; a bespoke name would promise more than the text delivers
[reskin] credit check: 1 request(s) — 1 yes, 0 part, 0 no
[reskin] weapons answered: Claw = none
[reskin] speed by concept: added Climb 30 ft. — the concept's movement set decides
[reskin] name-canon stands down: the path answered homebrew on "an owlbear with a hooked beak and long c" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Spider Climb" [trait/always/movement]
[reskin] lint: 0 findings
[reskin] element claim revoked: "Spider Climb" claims "long raking claws" but the audit judged that nothing in the row carries it; the name advertises nothing, so the row stands as decoration
[reskin] sameness: 1 of 1 free row(s) express nothing their rules carry — counted as decoration ("Spider Climb")
[reskin] audit: nothing flagged
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] [gap] hooks the beak into a creature it already grapples after a failed save, dealing piercing damage and imposing disadvantag — "The owlbear's beak hooks into a creature it already has grappled. The target must succeed on a Strength saving throw or take piercing damage and have the beak lodged in its flesh; until the grapple ends, the owlbear can't use its beak against another target, but the hooked creature has disadvantage on checks to escape the grapple." — Hook-Beaked Owlbear [seat: action [action/save/condition]] (closest offered: push-prone) [effect: condition] [menu: hook-rider escalating-dread terror-pulse push-prone lure pacify sensory-strike reveal trample leap ground-burst spew thrown-burst-seed wind-up] [same-cell unoffered: swallow gaze-single snare seal shield-bash random-ray snare-bolt exploiter] [same-seat rejected: swallow:hold-shape thrown-burst:cr-range gaze-single:role snare:role reel:role condition-payoff:needs-imposed execute:role seal:role shield-bash:body-verdict hook-drag:hold-shape active-toll:body-verdict pull-through:role random-ray:body-verdict burrow-ambush:movement obstacle-pull:role snare-bolt:role slow-bolt:role disarm:role herd:body-verdict drain:body-verdict curse-debt:role exploiter:needs-imposed blighted-ground:role] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 0 expressed, 1 decoration, 1 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path homebrew
[reskin] done: "Hook-Beaked Owlbear" — donor brute-2, CR 3
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[judge] 1 request(s): 0 yes, 1 part, 0 no
[judge] "an owlbear with a hooked beak and long claws" — part (Claws) — missing: long claws [engine: answered (Hooked Beak)]
```

---

## r2-07-scythe-hided-giant

## 07. Scythe-Hided Giant — CR 5

**Input:** `a troll with claws like scythes`
**Donor:** brute-5 -> CR 5
**Signature:** library

### Block
```
Scythe-Hided Giant

Large Giant, Chaotic Evil

AC 15
Initiative +1 (11)

HP 94 (9d10 + 45)

Speed 30 ft.

MOD
SAVE
STR
18
+4
+4
INT
7
-2
-2
MOD
SAVE
DEX
13
+1
+1
WIS
9
-1
-1
MOD
SAVE
CON
20
+5
+5
CHA
7
-2
-2

Skills Perception +5

Senses darkvision 60 ft.; Passive Perception 15

Languages Giant

CR 5 (XP 1,800; PB +3)

Traits

Regeneration. The scythe-hided giant regains 15 Hit Points at the start of each of its turns. If the scythe-hided giant takes Acid or Fire damage, this trait doesn't function on the scythe-hided giant's next turn. The scythe-hided giant dies only if it starts its turn with 0 Hit Points and doesn't regenerate.

Loathsome Limbs (4/Day). If the scythe-hided giant ends any turn Bloodied and took 15+ Slashing damage during that turn, one of the scythe-hided giant's limbs is severed, falls into the scythe-hided giant's space, and becomes a Troll Limb. The limb acts immediately after the scythe-hided giant's turn. The scythe-hided giant has 1 Exhaustion level for each missing limb, and it grows replacement limbs the next time it regains Hit Points.

Actions

Multiattack. The scythe-hided giant makes three Like Scythes attacks.

Like Scythes. Melee Attack Roll: +7, reach 10 ft. 13 (2d8 + 4) Slashing damage.

Bonus Actions

Charge. The scythe-hided giant moves up to half its Speed straight toward an enemy it can see.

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
[path] twist — Troll (is) — "troll" (call)
[route] brute-regenerator type=Giant mechanics=regeneration — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-regenerator: ✓ ("a troll with claws like scythes") | brute-regenerator: no line key in the words — the model's read of its quote
[concept] name: provided_name rejected — "troll with claws like scythes" is written in lowercase inside a description; the generator names it
[concept] hints: troll→canon ✓ ("a troll with claws like scythes")
[concept] resolve: archetype=brute type=Giant typeFrom=the route call themes=bestial/grasping mind=bestial style=regenerator energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: regeneration
[concept] signature elements: scythe-bladed claws [body] | wounds that reknit as fast as they open [behavior] | reaping sweeps that gather and pin prey [behavior]
[concept] identity: A hill-sized giant of knotted hide and gristle that leads with one sweeping scythe-claw to open a foe's guard, then plants itself in the wound and simply refuses to close — every slash it takes scabs over as fast as it lands, so it keeps trading blows in a slow, patient grind. Once bloodied it does not flee; it hunkers down and starts sweeping both claws in wide reaping arcs, shredding everything that comes within reach until either the prey stops moving or its bane finds it, wearing down attackers with the stamina of a thing that has never needed to dodge.
[concept] lore: Scythe-hided giants grow from the soil of old, over-farmed battlefields, and they wander those same fields still, reaping whatever walks across them and never noticing their own cuts for long.
[reskin] print canon route: the Troll's body outranks the regenerator seat — no verb in the words names it; the plain brute line
[reskin] print canon defenses: HP 99 -> 94, AC 14 -> 15 — the Troll's at its own CR (a kobold sat at 21 HP where print is 7, critic form-ten 2026-10-01)
[reskin] print canon array: STR 18, DEX 13, CON 20, INT 7, WIS 9, CHA 7 — the Troll's at its own CR; attack +6 -> +7, DC 16 (print's)
[reskin] regeneration organ injected — 10/turn
[reskin] donor: brute-5 -> CR 5
[reskin] seats: action <- "reaping sweeps that gather and pin prey" | trait <- "scythe-bladed claws"
[reskin] [path] decides: twist on the Troll (the matcher agrees)
[reskin] print canon: "a troll with claws like scythes" heads on the Troll — print's rows ride along; the seat stays
[reskin] ranged row off: Ranged Attack — this body is not a thrower, a caster, artillery, or a giant, and the concept claims no ranged mode (print: a claw-and-bite body has no ranged row)
[reskin] named parts: Like Scythes (slot) — the user's words, the engine's numbers
[reskin] named parts landed: 1 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] class kit: none — the twist path takes no class kit
[reskin] inline declared: "the scythe-hided giant" — the call's own answer (kind), built from the name
[reskin] inline form: "the scythe-hided giant" — the model's own reading of the name
[reskin] save dc derived: DC 13 -> 16 (8 + PB 3 + the sheet's best 5) — no stat on the sheet reached it
[reskin] the sheet's declared ask: none — the route call named no mechanic
[reskin] alignment by mind: "Neutral" -> Unaligned — a Giant the call reads as bestial at INT 7 holds no ethics (owner's ruling, 2026-11-15)
[reskin] lacks asked: nothing taken away
[reskin] the clause is its own quote: trigger "at_will" stands on "a troll with claws like scythes" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "a troll with claws like scythes" -> has (mechanical) [asked: at_will/attack]
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause; the call rolls unanchored as before
[reskin] idea unanchored: action — "The scythe-hided giant sweeps both claws in a wide, low reaping arc; e" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The giant's claws are living scythe-blades: whenever it hits a creatur" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 33 of 33 answered; not true of this body: shield-bash, active-toll, random-ray, spew, herd, drain, shell-withdraw, rally, coating, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, death-burst, kill-denial, life-drain
[reskin] signature idea (action): "The scythe-hided giant sweeps both claws in a wide, low reaping arc; each creature of its choice in a cone in front of it must make a Dexterity saving throw. On a failure, the target takes Slashing damage and is knocked Prone, the giant's blade hooking through its legs and gathering it into the mown swath where the giant can pin it underfoot." [action/save/condition] [family: nova] — menu: trample, leap, ground-burst, escalating-dread, terror-pulse, push-prone, thrown-burst-seed, wind-up, lure, pacify, sensory-strike, reveal (+ shelf: rampage, second-wind, aggro-curse, self-invisibility, focus, answering-strike, affliction, contagion, stunning-strike, charge-push, hook-rider, pounce, charge)
[reskin] composed candidates: none action — the nova family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: escalating-dread (save/condition), terror-pulse (save/condition), push-prone (save/condition)
[reskin] classification handed to the fit call: mechanic=regeneration shape=attack when=at_will
[reskin] word match declined by the call: trample, leap, push-prone, pounce, hook-rider, escalating-dread, terror-pulse, lure, pacify, sensory-strike, reveal, thrown-burst-seed, wind-up — the key word does not mean the mechanic here
[reskin] closest refused: action — "ground-burst" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: a cone-wide Dexterity save that both deals Slashing damage and knocks )
[reskin] seat answered, but: the call said "The scythe-hided giant sweeps both claws in a wide, low reaping arc; each creature of its choice in a cone in front of i" is carried by "Mowing Arc", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: action — the call refused every template for no_fit ("a cone-wide Dexterity save that both deals Slashing damage and knocks ") and wrote an action instead: "Mowing Arc (Recharge 5-6)" -> Actions. *Dexterity Saving Throw*: DC 16, each creature in a 15-foot Cone. *Failure:* 24 (7d6) Slashing damage, and the target ha
[reskin] authored row numbers: "Mowing Arc (Recharge 5-6)" — the call declared (unanswered) number(s) promised
[reskin] signature authored: no template — the seat wrote it -> Actions/"Mowing Arc (Recharge 5-6)" ("The scythe-hided giant sweeps both claws in a wide, low reaping arc; each creature of its choice in a cone in front of it must make a Dexterity saving throw. On [authored: the catalog held no shape for it]")
[reskin] condition rider rides the attack: trait — the payoff family composes a rider, so the idea is re-seated trait/always -> rider/on_hit; a condition imposed on a hit belongs on the attack row, with print's escape DC
[reskin] signature idea (trait): "The giant's claws are living scythe-blades: whenever it hits a creature with a Like Scythes attack, the wound is a reaping cut that will not close, and the target can regain no Hit Points until it or an ally spends an action to staunch the bleeding." [rider/on_hit/condition] [family: payoff] — menu: affliction, contagion, stunning-strike, charge-push, hook-rider, pounce, charge (+ shelf: phobia, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura, weapon-lodge)
[reskin] composed candidates on the menu: trait — composed:payoff:condition (the payoff family's options, built before the call looks)
[reskin] menu ordered by the idea's stamps: trait — idea fires on_hit/does condition; leading: affliction (on_hit/condition), contagion (on_hit/condition), stunning-strike (on_hit/condition)
[reskin] classification handed to the fit call: mechanic=regeneration shape=attack when=at_will
[reskin] word match declined by the call: contagion, stunning-strike, pounce, composed:payoff:condition, charge-push, hook-rider, charge, bloodied-fury — the key word does not mean the mechanic here
[reskin] free signature row: "Reaping Cut" — the trait seat cannot quote the GM, but the call names the element it expresses: "scythe-bladed claws". Earns no clause credit; the twist/class path allows 1 and this is number 2
[reskin] trait declined — it needs a hit: "Reaping Cut" is a affliction row, whose own declared trigger is on_hit — as a trait it is a saving throw with no target and nothing saying when it fires, so the seat goes on as it does for any other miss (fault 3). It is not welded here: which attack it would ride is a choice the engine does not get to make, and the rider form exists for a call that answers it
[reskin] credit check: 1 request(s) — 0 yes, 0 part, 1 no
[reskin] credit check reopened: "a troll with claws like scythes" — "Like Scythes" no longer answers it (the row stays); the call says the sheet does not do it: it is a giant with scythe-like attacks, but nothing states it is a troll or has troll regeneration/traits tied to trolls; also scythe claws are an attack, not clearly claws
[reskin] repair: 1 clause(s) with no row — "a troll with claws like scythes"; one targeted call with the sheet as context
[reskin] repair answer: attacks 0, saves 0, traits 0, reactions 0, answered [{"clause":"a troll with claws like scythes","row":"Like Scythes"}], unplaced []
[reskin] clause already answered: "a troll with claws like scythes" is carried by "Like Scythes" in different words — the call read the sheet and declined to answer it twice
[reskin] repair: the answer held no rows — the clauses stay unplaced
[reskin] weapons answered: Scythe-Claw = none
[reskin] chassis nova: "Mowing Arc (Recharge 5-6)" — the brute-5's own nova row; geometry, cap and rider lines below are its edits
[reskin] print canon size: Huge -> Large — the Troll's
[reskin] print canon alignment: Unaligned -> Chaotic Evil — the Troll's (the Kobold printed Chaotic Neutral — the critic's second species read)
[reskin] print canon languages: "None" -> "Giant" — the Troll's
[reskin] print canon speed: 40 ft. -> 30 ft. — the Troll's walk; the concept's other modes stay
[reskin] print canon multiattack: "the scythe-hided giant makes three Rend attacks." — the Troll's own
[reskin] print canon saves: proficient in nothing — the Troll's own set, at this sheet's stats and PB 3 (changed STR, CON)
[reskin] print canon skills: "Athletics +7, Perception +2" -> "Perception +5" — the Troll's own skills, each derived from this sheet's stat and PB
[reskin] print canon trait: Loathsome Limbs (4/Day) — "a troll with claws like scythes" is the Troll (print's own row)
[reskin] print canon trait: Regeneration — print's text replaces the chassis's (the Troll regenerates 15, not the chassis's 10 — critic's audit 2026-10-02)
[reskin] print canon: chassis row leaves — Actions/"Mowing Arc (Recharge 5-6)" is the chassis's own nova (the model renamed it), not the Troll's
[reskin] print canon row: Bonus Actions/Charge — the Troll's own
[reskin] multiattack reconciled: "Rend" is no row on this sheet — the Multiattack cites "Like Scythes" instead
[reskin] final price: print's Multiattack: the round ran 66 against the card's 40 — the attack rows re-solve at 64% (3 attacks off one row after a supersede)
[reskin] ask vs row ok: "a troll with claws like scythes" -> "Like Scythes" — trigger at_will
[reskin] typed change asked: 0 kept, 0 refused
[reskin] lint: 0 findings
[reskin] audit: [Loathsome Limbs (4/Day): The trait conjures a Trol…e-hided giant's space, and becomes a Troll Limb")]
[reskin] audit defect: Traits/"Loathsome Limbs" [print] high dead_reference — The trait conjures a Troll Limb creature that is not defined anywhere in this block, so the GM has no statblock to run and cannot resolve the severed limb. — Reference a limb statblock the block actually carries, or state the limb's AC, HP, and action inline. (about: "falls into the scythe-hided giant's space, and becomes a Troll Limb")
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 0 of 0 · path twist
[reskin] done: "Scythe-Hided Giant" — donor brute-5, CR 5
[reskin] ledger: 1 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 1 open (1 judged-not-done)
[judge] 1 request(s): 0 yes, 1 part, 0 no
[judge] "a troll with claws like scythes" — part (Like Scythes) — missing: claws; it has scythe-like attacks but not explicitly claws [engine: open]
```

---

## r2-08-tidewrack-ogre

## 08. Tidewrack Ogre — CR 2

**Input:** `an ogre with a rusty anchor`
**Donor:** brute-2 -> CR 2
**Signature:** library

### Block
```
Tidewrack Ogre

Large Giant, Chaotic Evil

AC 11
Initiative -1 (9)

HP 68 (8d10 + 24)

Speed 40 ft.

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

CR 2 (XP 450; PB +2)

Actions

Anchor. Melee Attack Roll: +6, reach 5 ft. 13 (2d8 + 4) Bludgeoning damage.

Javelin. Melee or Ranged Attack Roll: +6, reach 5 ft. or range 30/120 ft. 11 (2d6 + 4) Piercing damage.

Anchor Sweep (Recharge 5-6). Strength Saving Throw: DC 14, one creature within 5 feet. Failure: The target is pushed up to 15 feet away from the tidewrack ogre and has the Prone condition.

Reactions

Haul the Chain. Trigger: A creature the tidewrack ogre can see moves out of its reach. Response: The tidewrack ogre hauls on its chain and steps up to its Speed toward that creature, ignoring difficult ground made of mud, water, or wreckage.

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
[concept] thin but a print creature — keeping route-first: an ogre with a rusty anchor
[path] twist — Ogre (is) — "ogre" (call)
[route] brute type=Giant mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute: ✓ ("an ogre with a rusty anchor") | brute: no line key in the words — the model's read of its quote
[concept] resolve: archetype=brute type=Giant typeFrom=the route call themes=bestial/armed mind=bestial style=— energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: a ship's anchor swung on a length of chain [object] | wading out of tidal shallows to clear a wide arc [behavior] | thick hides crusted with salt and rust [body]
[concept] identity: An ogre of the tidal flats, it wades out of the shallows swinging a ship's anchor on a length of rotted chain, opening with a broad horizontal sweep that clears a whole rank before the fight has properly begun. Every round after that it plants a foot and hauls the anchor back for another wide arc, shrugging off blows and stepping forward rather than around — the chain makes it slow to turn, so it simply never stops coming. It fights to the death once bloodied, more enraged by its own wounds than afraid of them, and it will happily keep swinging at a corpse for a few seconds past the point of necessity.
[concept] lore: A giant spawned among the rusted hulks of a wreck-strewn estuary, it claims the anchor of a drowned ship as its club and wades out to drive off anything that dares fish its strand.
[reskin] print canon defenses: HP 50 -> 68, AC 12 -> 11 — the Ogre's at its own CR (a kobold sat at 21 HP where print is 7, critic form-ten 2026-10-01)
[reskin] print canon array: STR 19, DEX 8, CON 16, INT 5, WIS 7, CHA 7 — the Ogre's at its own CR; attack +5 -> +6, DC 14 (print's)
[reskin] donor: brute-2 -> CR 2
[reskin] seats: action <- "wading out of tidal shallows to clear a wide arc" | trait <- "a ship's anchor swung on a length of chain"
[reskin] [path] decides: twist on the Ogre (the matcher agrees)
[reskin] print canon: "an ogre with a rusty anchor" heads on the Ogre — print's rows ride along; the seat stays
[reskin] claim gate: CR 2 but a Giant body — the trait seat stays open (print: a material body carries a trait at every tier)
[reskin] class kit: none — the twist path takes no class kit
[reskin] inline by rule: "the tidewrack ogre" — the call answered "the wrack ogre" (kind), which the name does not support
[reskin] save dc derived: DC 12 -> 14 (8 + PB 2 + the sheet's best 4) — no stat on the sheet reached it
[reskin] the sheet's declared ask: none — the route call named no mechanic
[reskin] alignment by mind: "Neutral" -> Unaligned — a Giant the call reads as bestial at INT 5 holds no ethics (owner's ruling, 2026-11-15)
[reskin] lacks asked: nothing taken away
[reskin] clauses: "an ogre with a rusty anchor" -> has (descriptive), head
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (1 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "When it first plants its feet among the shallows, the Tidewrack Ogre h" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The chain hauls the Tidewrack Ogre forward even as it spins the anchor" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 32 of 32 answered; not true of this body: shield-bash, active-toll, spew, herd, drain, shell-withdraw, rally, coating, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, sealed-body, warded-mending, mimicry, gaze-aura, death-burst, kill-denial, life-drain
[reskin] signature idea (action): "When it first plants its feet among the shallows, the Tidewrack Ogre hauls the anchor in a full circle on its chain, forcing every creature within reach to make a Dexterity saving throw; on a failure the target is knocked Prone and shoved out of the ogre's reach, the receding wave of iron clearing a rank before the fight is joined." [action/save/condition] [family: nova] — menu: trample, throw-retrieve, escalating-dread, terror-pulse, push-prone, thrown-burst-seed, wind-up, gaze-single, snare, seal, lure, pacify, snare-bolt (+ shelf: rampage, second-wind, aggro-curse, self-invisibility, focus, answering-strike, charge-push, hook-rider, pounce, charge)
[reskin] composed candidates: none action — the nova family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: escalating-dread (save/condition), terror-pulse (save/condition), push-prone (save/condition)
[reskin] keys would have bound: action — throw-retrieve (anchor)
[reskin] word match declined by the call: escalating-dread, terror-pulse, gaze-single, lure, pacify — the key word does not mean the mechanic here
[reskin] seat takes its clause: "Anchor Sweep" is HANDED "with a rusty anchor" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature template: push-prone -> Actions/"Anchor Sweep" ("A Dexterity save forces every creature within reach to be knocked Prone and shov [verb: knock:idea]")
[reskin] signature idea (trait): "The chain hauls the Tidewrack Ogre forward even as it spins the anchor; when a creature it can see within the ogre's reach moves away, the ogre can haul on the chain to step up to its speed toward that creature, ignoring difficult ground made of mud, water, or wreckage as it wades after its prey." [trait/always/movement] [family: sentinel] — menu: phobia, terrain-walk, bloodied-fury, blood-frenzy, pack-tactics, berserk, shielded-mind, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura (+ shelf: weapon-lodge)
[reskin] composed candidates: none trait — the sentinel family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does movement; leading: terrain-walk (always/movement), relentless-pursuit (always/movement), bound (always/movement)
[reskin] word match declined by the call: bound, relic-object, phobia, bloodied-fury, blood-frenzy, pack-tactics, berserk, shielded-mind, undead-fortitude, truth-aura, fear-aura — the key word does not mean the mechanic here
[reskin] closest refused: trait — "terrain-walk" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: a reactive step toward a creature that moves out of reach, ignoring mu)
[reskin] seat answered, but: the call said "The chain hauls the Tidewrack Ogre forward even as it spins the anchor; when a creature it can see within the ogre's rea" is carried by "Haul the Chain", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("a reactive step toward a creature that moves out of reach, ignoring mu") and wrote a trait instead: "Haul the Chain" -> Reactions. *Trigger:* A creature the tidewrack ogre can see moves out of its reach. *Response:* The tidewrack ogre hauls on its cha
[reskin] authored row numbers: "Haul the Chain" — the call declared 1 number(s) promised
[reskin] free signature row: "Haul the Chain" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] seat takes its clause: "Haul the Chain" is HANDED "with a rusty anchor" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature authored (trait): no template — the seat wrote it -> Reactions/"Haul the Chain" ("The chain hauls the Tidewrack Ogre forward even as it spins the anchor; when a creature it can see within the ogre's reach moves away, the ogre can haul on the  [authored: the catalog held no shape for it]")
[reskin] weapons answered: Anchor = none
[reskin] print canon modes: swim off — the Ogre has no such mode and the words name none
[reskin] speed by concept: dropped Swim 30 ft. — the concept's movement set decides
[reskin] print canon type: the call answered type_source=user for giant, but the GM's words do not name it — the Ogre's own type stands
[reskin] print canon alignment: Unaligned -> Chaotic Evil — the Ogre's (the Kobold printed Chaotic Neutral — the critic's second species read)
[reskin] print canon languages: "None" -> "Common, Giant" — the Ogre's
[reskin] print canon speed: 30 ft. -> 40 ft. — the Ogre's walk; the concept's other modes stay
[reskin] print canon row frame: "Javelin" keeps print's thrown frame — reach 5 ft. or range 30/120 ft.
[reskin] print canon row: Actions/Javelin — the Ogre's second melee row, beside the chassis's
[reskin] print canon yields: "Anchor" keeps its name — its name is the GM's own words; the Ogre's Greatclub does not replace the GM's weapon
[reskin] print canon saves: proficient in nothing — the Ogre's own set, at this sheet's stats and PB 2 (changed STR)
[reskin] dead control row: "Anchor Sweep (Recharge 5-6)" takes a Recharge — an at-will condition action with no Multiattack to join is a whole action for a condition, and print gates that shape
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Haul the Chain" [no template]
[reskin] typed change asked: 0 kept, 0 refused
[reskin] lint fixed: term-caps — the lint's own deterministic surgery, applied before the gate reads the sheet
[reskin] lint: 0 findings
[reskin] audit sees the ask: 2 row(s) shown with the clause they were written for
[reskin] element expressed: Haul the Chain carries "a ship's anchor swung on a length of chain" — "hauls on its chain and steps up to its Speed toward that creature"
[reskin] audit: [Anchor Sweep (Recharge 5-6): The name promises a s…the tidewrack ogre and has the Prone condition.")]
[reskin] audit rename held — "Anchor Sweep" was written for the GM's own clause (cl_1lbp34n), so "Anchor Shove" does not land; the finding stands as logged
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path twist
[reskin] done: "Tidewrack Ogre" — donor brute-2, CR 2
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
```

