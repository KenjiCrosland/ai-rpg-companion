# BLOCKS — the template twelve, live, after the pick (2026-12-04)

The twelve lines of `scripts/smoke-batches/template-twelve.json`, run once, live, after the pick landed. A reading instrument, not a gate; it reads against `BLOCKS-template-twelve-2026-12-03.md`. Sheets 02 and 09 timed out on the model service in the main run (no error, the trace stops at a model call; sheet 12 of the same run took 970 s and finished). Each was re-run alone and its sheet is appended at the end: 09 on the first re-run, 02 on the second (its first re-run timed out at the end-of-sheet check).

---

## 01-shoalcaller

## 01. Shoalcaller — CR 7

**Input:** `a siren whose song pulls sailors toward the rocks`
**Donor:** caster-8-binder -> CR 7
**Signature:** library

### Block
```
Shoalcaller

Medium Monstrosity, Neutral Evil

AC 15
Initiative +2 (12)

HP 110 (17d8 + 34)

Speed 30 ft., Swim 30 ft.

MOD
SAVE
STR
14
+2
+2
INT
14
+2
+2
MOD
SAVE
DEX
15
+2
+2
WIS
18
+4
+7
MOD
SAVE
CON
15
+2
+2
CHA
18
+4
+7

Skills Perception +7, Deception +7

Senses darkvision 60 ft.; Passive Perception 17

Languages Common

CR 7 (XP 2,900; PB +3)

Actions

Multiattack. The shoalcaller makes three attacks, using Talons or Siren's Note in any combination. It can replace one attack with a use of Brine Curse.

Talons. Melee Attack Roll: +7, reach 5 ft. 17 (3d8 + 4) Psychic damage.

Siren's Note. Ranged Attack Roll: +7, range 60 ft. 13 (2d8 + 4) Psychic damage.

Brine Curse. Constitution Saving Throw: DC 15, one creature within 60 feet. Failure: 14 (4d6) Psychic damage, and the target has the Deafened condition until the end of its next turn.

Spellcasting. The shoalcaller casts one of the following spells, requiring no Material components and using Charisma as the spellcasting ability (spell save DC 15):

- 1/Day Each: Charm Person, Hypnotic Pattern, Suggestion

Undertow Hymn. Strength Saving Throw: DC 15, each creature in a 60-foot Emanation originating from the shoalcaller. Failure: The target is pulled up to 15 feet straight toward the shoalcaller.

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
[path] homebrew — "a siren whose song pulls sailors toward the rocks" (call)
[route] caster-binder (controller) type=Monstrosity mechanics=none — casts: implied by the kind — "a siren whose song pulls sailors" | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | caster-binder: ✓ ("whose song pulls sailors toward the rock") | caster-binder: no line key in the words — the model's read of its quote
[concept] resolve: archetype=caster type=Monstrosity typeFrom=the route call themes=aquatic/voice mind=sapient style=binder energy=Psychic mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: the song that drags listeners toward the rocks [behavior] | brine-scaled predator body [body] | a voice that carries a curse [aura]
[concept] identity: The siren opens by singing from its rocky perch, its voice dragging every listener within earshot a step closer to the shoals; each round it sustains that compulsion while adding a cutting curse or a searing note to break the concentration of anyone resisting. It is a patient, magnetic predator that never closes to melee if it can help it — bloodied, it slips beneath the waves and keeps singing from cover, drawing prey onto the rocks until the sea finishes what its song began.
[concept] lore: Hatchery-born in a drowned reef of brine-crusted stone, the siren craves the wreckage its voice can harvest — every ship it lures onto the rocks leaves the sea with fresh bones to nest among.
[reskin] mind tier held: INT stays 14 against "capable" — the card's 14 is already capable
[reskin] mind tier held: CHA stays 18 against "formidable" — CHA is the attacking score
[reskin] mind tier: WIS 15 -> 18 — the call read this creature as formidable at CR 7
[reskin] donor: caster-8-binder -> CR 7
[reskin] seats: action <- "the song that drags listeners toward the rocks" | trait <- "brine-scaled predator body"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] repair round 1: 1 defect(s) — "Talons" is an anatomical name dealing Slashing on a mind-driven attacker (the attack bonus keys to CHA) — print pays physical damage on mental strikes with implement names (the Dryad's Vine Lash, the Rakshasa's Cursed Touch) or carries a magical type (the Mage's Arcane Burst deals Force); rename to a conjured implement or pick a magical type
[reskin] mental-anatomy stamp: "Talons" Slashing -> Psychic (repair exhausted; the engine picks the magical type)
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the shoalcaller" — the call's own answer (kind), built from the name
[reskin] inline form: "the shoalcaller" — the model's own reading of the name
[reskin] control spell gated to daily — Charm Person (level 1 control at will is print's CR 13+ shape; at CR 7 it is 1/Day)
[reskin] control spell gated to daily — Suggestion (level 2 control at will is print's CR 13+ shape; at CR 7 it is 1/Day)
[reskin] daily spell dropped — Blight (36 avg vs 17 per-hit; print's only daily damage spell is the Adult Red's Fireball at ~1.1x)
[reskin] spell DC coherence: DC 14 -> 15 off Charisma 18 (the stat makes the attack rolls)
[reskin] save dc derived: DC 14 -> 15 (8 + PB 3 + Charisma's 4) — no stat on the sheet reached it
[reskin] the sheet's declared ask: charm — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] the clause is its own quote: trigger "at_will" stands on "a siren whose song pulls sailors toward the rocks" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "a siren whose song pulls sailors toward the rocks" -> has (mechanical) [asked: at_will/movement] [askMechanic: charm]
[reskin] open asks handed to the idea call: "a siren whose song pulls sailors toward the rocks" [charm]
[reskin] idea anchored: action — "The shoalcaller pours its drowning-song outward in a rolling, brine-th" answers the GM's "a siren whose song pulls sailors toward the rocks"
[reskin] idea unanchored: trait — "Broken ground and shipwrecked stone are the shoalcaller's hunting floo" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 35 of 35 answered; not true of this body: seal, active-toll, random-ray, spew, snare-bolt, drain, zone-seed, blighted-ground, rally, phase-slip, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, sealed-body, relic-object, warded-mending, gaze-aura, blurred-form, death-burst, kill-denial, life-drain
[reskin] pick: "a siren whose song pulls sailors toward the rocks" — lure (partial); not acted on: called partial, not exact — missing: pulls sailors toward its song rather than toward rocks, and no shipwreck hazard
[reskin] menu: taste stands down — action answers the GM's "a siren whose song pulls sailors toward the rocks", so role and style do not filter the menu (legality still does); 20 template(s) offered
[reskin] signature idea (action): "The shoalcaller pours its drowning-song outward in a rolling, brine-thick wave — each creature that hears it is dragged a short distance toward the singer as though a tide were pulling at its ankles, and any creature that ends this movement on rough, sharp, or broken ground is knocked Prone and grappled by the sea-wrack heaped there. It may begin the song on its turn and sustain it on later turns," [action/save/movement] [family: drag] — menu: condition-payoff, wail, lure, ground-burst, pacify, escalating-dread, slow-bolt, sensory-strike, herd, thrown-burst-seed, curse-debt, reveal, wind-up, thrown-burst, execute, throw-retrieve, terror-pulse, disarm, push-prone, exploiter (+ shelf: delayed-brand, lay-on-hands, aggro-curse, self-invisibility, rampage, patient-defense, second-wind, focus, feint-slip, snap-shot, riposte, answering-strike, bolt-restrain, bolt-drag, bolt-mark, stunning-strike, charge-push, pounce, isolation, charge)
[reskin] composed candidates: none action — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — charm: lure, pacify
[reskin] menu ordered by the idea's stamps: action — idea fires save/does movement; leading: lure (save/condition), pacify (save/condition), slow-bolt (save/movement)
[reskin] keys would have bound: action — lure (song, siren)
[reskin] classification handed to the fit call: shape=movement when=at_will
[reskin] word match declined by the call: herd, lure — the key word does not mean the mechanic here
[reskin] closest refused: action — "herd" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: pulls every listener a short distance toward the singer on a failed sa)
[reskin] authored row answers the GM: action — "Undertow Hymn" was written for "a siren whose song pulls sailors toward the rocks", so it is NOT a free row and never competes for the free-row slot; the card ceiling still governs it
[reskin] seat authored the row: action — the call refused every template for no_fit ("pulls every listener a short distance toward the singer on a failed sa") and wrote an action instead: "Undertow Hymn" -> Actions. *Strength Saving Throw*: DC 15, each creature in a 60-foot Emanation originating from the shoalcaller. *Failure:* The ta
[reskin] authored row numbers: "Undertow Hymn" — the call declared (unanswered) number(s) promised
[reskin] value check: "Undertow Hymn" EV 18.7 vs floor 8.8 (one attack of 3) — over the ceiling but a control row (no damage, no KO) — print leaves these ungated
[reskin] signature authored: no template — the seat wrote it -> Actions/"Undertow Hymn" ("The shoalcaller pours its drowning-song outward in a rolling, brine-thick wave — each creature that hears it is dragged a short distance toward the singer as th [authored: the catalog held no shape for it]")
[reskin] signature idea (trait): "Broken ground and shipwrecked stone are the shoalcaller's hunting floor: it ignores difficult terrain made of rock, wreck, reef, or clinging weed, and it can see and hear any creature that is swimming, wading, or lying in water and call to it as if it were right beside it." [trait/always/defense] [family: breach] — menu: spider-climb, phobia, terrain-walk, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, shielded-mind, relentless-pursuit, bound, undead-fortitude, mimicry, truth-aura, fear-aura, evasion, guarded-stance
[reskin] composed candidates: none trait — the breach family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does defense; leading: bloodied-fury (always/defense), death-restoration (always/defense), shielded-mind (always/defense)
[reskin] classification handed to the fit call: shape=movement when=at_will
[reskin] word match declined by the call: mimicry, blood-frenzy, relentless-pursuit — the key word does not mean the mechanic here
[reskin] trait declined: "Wreck Stalker" — no receipt of any kind: no quote, no concept key, and the call named none of this creature's own elements for it (decoration, not a signature)
[reskin] weapons answered: Talons = none; Siren's Note = none; Brine Curse = none; Dragging Song = none
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] name-canon stands down: the path answered homebrew on "a siren whose song pulls sailors toward " and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] multiattack replacement clause: It can replace one attack with a use of Brine Curse.
[reskin] free-row budget by card size: CR 7 sits in band 6-9, where print runs 3-5 rows (p20-p90, Multiattack excluded); this card already carries 5 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] ask vs row ok: "a siren whose song pulls sailors toward the rocks" -> "Undertow Hymn" — trigger at_will
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] audit: [Undertow Hymn: Moves a target 15 feet with no dama… up to 15 feet straight toward the shoalcaller.")]
[reskin] audit defect: Actions/"Undertow Hymn" [model-written] medium weak — Moves a target 15 feet with no damage, no condition, and no follow-up, so the row spends an action only to reposition a creature the shoalcaller's own Siren's Note could already damage at range; the fiction of the song dragging sailors onto rocks pays no teeth. — Add a damage clause or a condition (e.g. Prone, or the target being drawn onto the creature's own reach for a follow-up) so the pull is worth resolving as one of the three Multiattack slots. (about: "The target is pulled up to 15 feet straight toward the shoalcaller.")
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] done: "Shoalcaller" — donor caster-8-binder, CR 7
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
```

---

## 02-a-marsh-light-that-lures-travellers-off-the-path

## 02. a marsh light that lures travellers off the path — CR 3  [TIMED OUT / no save]

**Input:** `a marsh light that lures travellers off the path`
**Donor:** —
**Signature:** —

### Block
```

```

### Trace
```
[path] homebrew — "a marsh light that lures travellers off the path" (call)
[route] lurker-trap type=Undead mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | lurker-trap: ✓ ("lures travellers off the path") | lurker-trap: no line key in the words — the model's read of its quote
[harness] at timeout: {"ready":"complete","generating":false,"url":"http://localhost:5173/"}
```

---

## 03-drowned-ford-maiden

## 03. Drowned Ford Maiden — CR 5

**Input:** `a river maiden who calls men into the water`
**Donor:** lurker-5-phantom -> CR 5
**Signature:** library

### Block
```
Drowned Ford Maiden

Medium Fey, Neutral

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

Immunities Cold, Poison; Charmed, Exhaustion, Grappled, Paralyzed, Petrified, Poisoned, Prone, Restrained

Senses darkvision 60 ft.; Passive Perception 12

Languages Common

CR 5 (XP 1,800; PB +3)

Traits

Incorporeal Movement. The ford maiden can move through other creatures and objects as if they were Difficult Terrain. It takes 5 (1d10) Force damage if it ends its turn inside an object.

Sunlight Sensitivity. While in sunlight, the ford maiden has Disadvantage on ability checks and attack rolls.

Actions

Multiattack. The ford maiden makes two Claw attacks. It can replace one attack with a use of River's Call.

Claw. Melee Attack Roll: +6, reach 5 ft. 12 (2d8 + 3) Slashing damage plus 7 (2d6) Cold damage.

River's Call. Wisdom Saving Throw: DC 13, one creature within 60 feet that can see or hear the ford maiden's call. Failure: The target has the Charmed condition until the end of the ford maiden's next turn. While Charmed this way, if the target is more than 5 feet from the ford maiden, the target moves on its turn toward the ford maiden by the most direct route, trying to get within 5 feet of the ford maiden. It doesn't avoid Opportunity Attacks; however, before moving into damaging terrain and whenever it takes damage from a source other than the ford maiden, the target repeats the save, ending the effect on itself on a success.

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
    at generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796005617723:1221:31)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796005617723:664:5)
!! [concept] identity call failed — the routed line ships without prose: Failed to fetch
[concept] resolve: archetype=lurker type=Undead typeFrom=the route call themes=none mind=? style=trap energy=— mix=—
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[path] homebrew — "a river maiden who calls men into the water" (call)
[route] lurker-phantom type=Fey mechanics=none — casts: the call reads no worked magic here | hold_shape: medium on the GM's own words "calls men into the water" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | caster-binder: the call reads no worked magic in these words | lurker-trap: a Fey sets traps; it is not one | lurker-phantom: ✓ ("a river maiden who calls men into the wa") | lurker-phantom: no line key in the words — the model's read of its quote
[concept] name: provided_name rejected — "a river maiden who calls men into the wa…" is the description, not a name
[concept] resolve: archetype=lurker type=Fey typeFrom=the route call themes=beguiling/aquatic mind=sapient style=phantom energy=Cold mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: a voice that draws men into the water [behavior] | embrace of river-thorn and current that drowns [behavior] | the river itself as lair and weapon [aura]
[concept] identity: It waits beneath the river surface, singing a low, sweet call that only men hear; those who wade toward the voice find the water suddenly deep and the maiden's reed-cold arms around them. Each round it drags a victim under, draining warmth through its embrace while churning the current into a thorny snare. When badly hurt, it dissolves into the current and reforms downstream to begin the call again — it does not tire or relent, only relocates.
[concept] lore: A fey spirit of a drowned ford, born from a broken promise and the river's claim on a bridegroom; it calls the lonely and the oath-breakers to fill the water with their warmth.
[reskin] mind tier held: INT stays 12 against "ordinary" — the card's 12 is already ordinary
[reskin] mind tier held: WIS stays 14 against "capable" — the card's save DC 13 derives from WIS 14 and from no physical score
[reskin] mind tier held: CHA stays 15 against "formidable" — the card's save DC 13 derives from CHA 15 and from no physical score
[reskin] donor: lurker-5-phantom -> CR 5
[reskin] seats: action <- "a voice that draws men into the water" | trait <- "the river itself as lair and weapon"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the ford maiden" — the call's own answer (kind), built from the name
[reskin] inline form: "the ford maiden" — the model's own reading of the name
[reskin] the sheet's declared ask: charm — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a river maiden" -> has (descriptive), head | "calls men into the water" -> has (descriptive)
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (2 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "The ford maiden's low, sweet call threads through the air toward one c" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The drowned ford maiden's voice is the river's own, and it carries und" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 36 of 36 answered; not true of this body: seal, active-toll, random-ray, spew, snare-bolt, zone-seed, blighted-ground, shell-withdraw, coating, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, relic-object, warded-mending, gaze-aura, blurred-form, death-burst, kill-denial
[reskin] menu pruned: action — phase-slip (the sheet cannot render them)
[reskin] signature idea (action): "The ford maiden's low, sweet call threads through the air toward one creature she can see, and only men hear it truly — the target must succeed on a Wisdom saving throw or be Charmed by her, its feet already turning toward the sound of the water. While Charmed this way, the creature feels the river calling and wades freely into her reach, heedless of the cold." [action/save/condition] [family: mark] — menu: wail, lure, pull-through, ground-burst, pacify, escalating-dread, terror-pulse, slow-bolt, sensory-strike, drain, push-prone, reveal (+ shelf: delayed-brand, patient-defense, self-invisibility, focus, feint-slip, riposte, answering-strike, affliction, contagion, stunning-strike, charge-push, hook-rider, pounce, isolation, life-drain)
[reskin] composed candidates: none action — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — charm: lure, pacify
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: lure (save/condition), pacify (save/condition), escalating-dread (save/condition)
[reskin] keys would have bound: action — lure (call)
[reskin] word match declined by the call: pacify, escalating-dread, terror-pulse, sensory-strike, push-prone, reveal, pull-through, ground-burst, slow-bolt, drain, wail — the key word does not mean the mechanic here
[reskin] value check: "River's Call" EV 9.9 vs floor 9.4 (one attack of 2) — worth the trade
[reskin] signature template: lure -> Actions/"River's Call" ("The maiden's call charms one creature that can see or hear her, and the Charmed  [verb: call:concept]")
[reskin] keys spent by the action: call
[reskin] signature idea (trait): "The drowned ford maiden's voice is the river's own, and it carries under the water: she can be heard, and can …, through any depth of water separating her from a creature that can hear, and a Charmed creature takes no penalty for moving through water toward her voice." [trait/always/movement] [family: sentinel] — menu: phobia, terrain-walk, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, shielded-mind, evasion, relentless-pursuit, bound, undead-fortitude, mimicry, truth-aura, fear-aura, assassinate
[reskin] composed candidates: none trait — the sentinel family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does movement; leading: terrain-walk (always/movement), relentless-pursuit (always/movement), bound (always/movement)
[reskin] word match declined by the call: terrain-walk, relentless-pursuit, bound, phobia, mimicry — the key word does not mean the mechanic here
[reskin] closest refused: trait — "terrain-walk" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: charms a listener so it wades toward her voice through water without p)
[reskin] seat answered, but: the call said "The drowned ford maiden's voice is the river's own, and it carries under the water: she can be heard, and can charm, thr" is carried by "Voice Beneath the Ford", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: trait — the call was asked to write a trait for "The drowned ford maiden's voice is the river's own, and it carries und" and wrote no row of that kind (refused: "Voice Beneath the Ford" — a trait is not a save — the save form takes stat, target and effect as fields and the engine renders the sentence) (it belongs in the description)
[reskin] seat asked again: trait — the first answer was refused ("Voice Beneath the Ford" — a trait is not a save — the save form takes stat, target and effect as fields and t); asking once more with the reason
[reskin] seat answered, but: the call said "The drowned ford maiden's voice is the river's own, and it carries under the water: she can be heard, and can charm, thr" is carried by "Voice Beneath the Ford", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: trait — the call was asked to write a trait for "The drowned ford maiden's voice is the river's own, and it carries und" and wrote no row of that kind
[reskin] seat refused twice: trait — first: "Voice Beneath the Ford" — a trait is not a save — the save form takes stat, target and ef; second: you wrote no row of the kind asked for (a trait); the seat stays empty
[reskin] closest refused — subject flipped: trait — the call named "terrain-walk" nearest and judged its subject FLIPPED against the clause (charms a listener so it wades toward her voice through water without p); a row that turns the clause around is worse than no row, so the seat stays empty (the critic's §3, homebrew40 2026-11-05)
[reskin] decline reason: trait — the call answered none and names it "no_fit"
[reskin] signature miss: trait — "The drowned ford maiden's voice is the river's own, and it carries under the water: she can be heard, and can …, through any depth of water separating her from a creature that can hear, and a Charmed creature takes no penalty for moving through water toward her voice." [trait/always/movement] — the model found no template that holds it (offered: terrain-walk, relentless-pursuit, bound, phobia, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, shielded-mind, evasion, undead-fortitude, mimicry, assassinate, truth-aura, fear-aura)
[reskin] weapons answered: Claw = none
[reskin] speed by concept:  — the concept's movement set decides
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] element immunity: Cold — the call read this creature's energy as Cold and print gives a body of its element immunity to it (Winter Wolf, Hell Hound, Remorhaz: 8 of 8 immune, 0 resistant); its melee rows stay physical
[reskin] element immunity: Cold (merged into the header write)
[reskin] immunities stamped for type: Fey + donor suite -> Cold, Poison; Charmed, Exhaustion, Grappled, Paralyzed, Petrified, Poisoned, Prone, Restrained
[reskin] resistances derived: Bludgeoning, Piercing, Slashing
[reskin] name-canon stands down: the path answered homebrew on "a river maiden who calls men into the wa" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] multiattack replacement clause: It can replace one attack with a use of River's Call.
[reskin] row binds its clause: "River's Call" answers "calls men into the water" — the keys it matched came from that clause, so the coverage credit has a receipt
[reskin] lint: 0 findings
audit finding below confidence gate: Multiattack River's Call only pulls a creature toward the maiden and deals no damage, so swapping a Claw attack for it is a pure loss of damage; the row is not worth its action.
[reskin] audit: [River's Call: The Charmed condition ends on a fixe…n until the end of the ford maiden's next turn."), River's Call: The save repeats only when it moves …an the ford maiden, the target repeats the save")]
[reskin] audit defect: Actions/"River's Call" [catalog] high open_ended — The Charmed condition ends on a fixed timer but the movement compulsion has no escape save on its own turn, leaving a Charmed target no rules-legal response before the timer expires. — Add a repeat save at the end of each of the target's turns or an explicit clause the target can trigger to break the compulsion. (about: "The target has the Charmed condition until the end of the ford maiden's next turn.")
[reskin] audit defect: Actions/"River's Call" [catalog] medium open_ended — The save repeats only when it moves into damaging terrain or takes damage, so a target standing in place or not being hit has no timing for its escape save. — State a regular repeat-save timing, such as at the end of each of its turns. (about: "before moving into damaging terrain and whenever it takes damage from a source other than the ford maiden, the target repeats the save")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] [gap] charms a listener so it wades toward her voice through water without penalty — "The drowned ford maiden's voice is the river's own, and it carries under the water: she can be heard, and can …, through any depth of water separating her from a creature that can hear, and a Charmed creature takes no penalty for moving through water toward her voice." — Drowned Ford Maiden [seat: trait [trait/always/movement]] (closest offered: terrain-walk) [effect: condition] [menu: terrain-walk relentless-pursuit bound phobia bloodied-fury blood-frenzy pack-tactics death-restoration shielded-mind evasion undead-fortitude mimicry assassinate truth-aura fear-aura] [same-cell unoffered: blink spider-climb aberrant-ground web-walker earth-glide tunneler self-invisibility rally focus feint-slip phase-slip] [same-seat rejected: false-appearance:body-verdict adhesive:body-verdict spider-climb:body-verdict aberrant-ground:body-verdict faultless-tracker:body-verdict web-walker:body-verdict uncanny-sense:body-verdict earth-glide:movement tunneler:movement berserk:role marking-light:body-verdict sealed-body:role relic-object:body-verdict guarded-stance:role blurred-form:body-verdict death-burst:body-verdict kill-denial:body-verdict] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path homebrew
[reskin] done: "Drowned Ford Maiden" — donor lurker-5-phantom, CR 5
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
```

---

## 04-sanguine-warden

## 04. Sanguine Warden — CR 5

**Input:** `a bounty hunter who always finds whoever he has wounded`
**Donor:** lurker-5 -> CR 5
**Signature:** library

### Block
```
Sanguine Warden

Medium Humanoid, Neutral

AC 15
Initiative +3 (13)

HP 78 (12d8 + 24)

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

Skills Perception +3, Stealth +9

Senses Passive Perception 13

Languages Common, Thieves' cant

CR 5 (XP 1,800; PB +3)

Traits

Blood-Oath Quarry. When the warden damages another creature, it can choose that creature as its quarry, replacing any earlier one. The warden knows the direction and distance to its quarry as long as the two of them are on the same plane of existence.

Evasion. If the warden is subjected to an effect that allows it to make a Dexterity saving throw to take only half damage, the warden instead takes no damage if it succeeds on the save and only half damage if it fails. It can't use this trait if it has the Incapacitated condition.

Actions

Multiattack. The warden makes two Shortsword attacks. It can replace one attack with a use of Scarring Mark.

Shortsword. Melee Attack Roll: +6, reach 5 ft. 16 (3d8 + 3) Piercing damage.

Scarring Mark. Constitution Saving Throw: DC 13, one creature within 60 feet. Failure: The target's Speed is halved and it can't take Reactions until the end of the warden's next turn.

Bonus Actions

Cunning Action. The warden takes the Dash, Disengage, or Hide action.

Reactions

Parry. Trigger: The warden is hit by a melee attack roll while holding a weapon. Response: The warden adds 2 to its AC against that attack, possibly causing it to miss.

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
[path] class_npc — class rogue — "bounty hunter" (call)
[route] lurker type=Humanoid mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | lurker: ✓ ("always finds whoever he has wounded") | lurker: no line key in the words — the model's read of its quote
[concept] resolve: archetype=lurker type=Humanoid typeFrom=the route call themes=armed/terror mind=sapient style=— energy=Poison mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: the wound that marks and tracks its prey [behavior] | stalking the marked target from hiding [behavior] | an iron-hilted hunting blade [object]
[concept] identity: A patient humanoid stalker, this bounty hunter shadows his quarantined prey from cover, then opens with a single crippling strike meant to wound and mark rather than kill, so that the wound itself becomes the leash. Every round after that he stays hidden and harries the marked target from angles it cannot predict, reading its panic rather than trading blows. He never flees a hunt he has already claimed, but he also never brawls to the death — he simply outlasts, waiting for the wounded prey to tire and surrender.
[concept] lore: Sworn to a guild that pays only on proof of capture, this bounty hunter draws his knife not with the intent to kill but with the intent to scar — and it is that blood-oath that lets him find whoever he has wounded, no matter how far or how fast they run.
[reskin] energy withheld: Poison on a Humanoid with no Poison in the concept's own words (fixed phrases read first)
[reskin] [path] class body: the rogue stands on the Bandit Captain — the class's own print block, nearest CR 5
[reskin] print canon array: STR 15, DEX 16, CON 14, INT 14, WIS 11, CHA 14 — the Bandit Captain's, DEX fitted to +6
[reskin] donor: lurker-5 -> CR 5
[reskin] row gated out: Teleport (teleport) — the concept did not claim this mechanic
[reskin] seats: action <- "the wound that marks and tracks its prey" | trait <- "an iron-hilted hunting blade"
[reskin] [path] decides: class_npc on the Bandit Captain · class rogue (the matcher would have said homebrew)
[reskin] print canon: "a bounty hunter who always finds whoever he has wounded" heads on the Bandit Captain — print's rows ride along; the seat stays
[reskin] class kit: rogue — "bounty hunter": Cunning Action (Assassin/Cunning Action), Evasion (evasion)
[reskin] inline declared: "the warden" — the call's own answer (kind), built from the name
[reskin] inline form: "the warden" — the model's own reading of the name
[reskin] the sheet's declared ask: track — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a bounty hunter" -> has (descriptive), head | "always finds whoever he has wounded" -> has (mechanical) [asked: condition] [askMechanic: track]
[reskin] open asks handed to the idea call: "always finds whoever he has wounded" [track]
[reskin] idea anchored: action — "The warden makes a precise incision with his Scarring Knife. On a hit," answers the GM's "always finds whoever he has wounded"
[reskin] idea unanchored: trait — "The warden's iron-hilted blade is forged with a drop of his own blood;" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 35 of 35 answered; not true of this body: seal, wail, active-toll, random-ray, spew, snare-bolt, drain, zone-seed, blighted-ground, blink, shell-withdraw, phase-slip, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, terrain-walk, aberrant-ground, web-walker, marking-light, warded-mending, mimicry, gaze-aura, blurred-form, death-burst, kill-denial, hook-rider, life-drain
[reskin] pick: "always finds whoever he has wounded" — faultless-tracker (partial); not acted on: called partial, not exact — missing: only works after he damages the target; does not cover finding someone he wounded earlier or trackin
[reskin] menu: taste stands down — action answers the GM's "always finds whoever he has wounded", so role and style do not filter the menu (legality still does); 7 template(s) offered
[reskin] signature idea (action): "The warden makes a precise incision with his Scarring Knife. On a hit, the target takes Piercing damage, and the wound refuses to close: the target is marked until the warden is incapacitated or the wound is magically healed. While marked, the warden knows the target's exact location and can track it without error, and the target's blood leaves a trail only he can see." [rider/on_hit/condition] [family: mark] — menu: affliction, contagion, stunning-strike, charge-push, pounce, isolation, charge (+ shelf: gaze-single, execute, lure, ground-burst, pacify, escalating-dread, terror-pulse, slow-bolt, sensory-strike, delayed-brand, zone, disarm, push-prone, thrown-burst-seed, curse-debt, reveal, wind-up, patient-defense, self-invisibility, focus, feint-slip, coating, rampage, lay-on-hands, second-wind, aggro-curse, riposte, answering-strike)
[reskin] composed candidates: none action — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — track: stunning-strike, focus
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does condition; leading: stunning-strike (on_hit/condition), focus (always/movement), affliction (on_hit/condition)
[reskin] keys would have bound: action — rampage, affliction (wound)
[reskin] classification handed to the fit call: shape=condition
[reskin] word match declined by the call: stunning-strike, focus, contagion, pounce, charge-push, isolation, charge, reveal, rampage, lay-on-hands, delayed-brand, disarm, aggro-curse — the key word does not mean the mechanic here
[reskin] closest refused: action — "affliction" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: marks the struck target so the creature knows its exact location and t)
[reskin] clause already answered: "always finds whoever he has wounded" is carried by "Blood-Oath Mark" — the seat read the sheet and declined to write a second row for it
[reskin] seat stands down: action — "always finds whoever he has wounded" is already carried by a row on this sheet; no second row is written for it
[reskin] the declared ask's own template lands: action — the sheet's declared ask is "track", the seat that carries it ended with no row, and "slow-bolt" answers that mechanic and was not declined as a word mismatch (owner's R4)
[reskin] pick kept on the GM's own words: action — "slow-bolt" has no key-table verb, but the call quotes "always finds whoever he has wounded" from the description
[reskin] signature template: slow-bolt -> Actions/"Scarring Mark" ("The wound marks the target so the warden can track it unerringly; no offered tem [shape fit, no verb match]")
[reskin] signature idea (trait): "The warden's iron-hilted blade is forged with a drop of his own blood; when he hits a creature with it, the wound becomes a blood-oath. He always knows the direction and distance to any creature bearing that wound, as long as they remain on the same plane." [trait/always/movement] [family: mark] — menu: spider-climb, phobia, faultless-tracker, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, uncanny-sense, shielded-mind, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura, assassinate, berserk
[reskin] composed candidates: none trait — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: trait — track: faultless-tracker, uncanny-sense, bound, truth-aura
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does movement; leading: faultless-tracker (always/condition), uncanny-sense (always/defense), bound (always/movement)
[reskin] keys would have bound: trait — bloodied-fury (wounded)
[reskin] classification handed to the fit call: shape=condition
[reskin] word match declined by the call: bound, uncanny-sense — the key word does not mean the mechanic here
[reskin] signature template (trait): faultless-tracker -> Traits/"Blood-Oath Quarry" ("when he hits a creature with it, the wound becomes a blood-oath; he always knows [verb: always knows:idea]")
[reskin] sort: "always finds whoever he has wounded" — already on the sheet as "Blood-Oath Quarry" (tracks wounded quarry's location)
[reskin] weapons answered: Scarring Knife = dagger
[reskin] weapon dice keep the budget's die: "Scarring Knife" is a dagger (d4), but 5d4 passes print's largest d4 attack row (3d4) — "16 (3d8 + 3)" stands
[reskin] speed by concept: dropped Climb 30 ft. — the concept's movement set decides
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] print canon alignment: Lawful Neutral -> Neutral — the Bandit Captain's (the Kobold printed Chaotic Neutral — the critic's second species read)
[reskin] print canon languages: "Common" -> "Common, Thieves' cant" — the Bandit Captain's
[reskin] print canon attack: "Scarring Knife" -> "Scimitar" — the Bandit Captain's own row
[reskin] print canon: chassis row leaves — Bonus Actions/"Umbral Step" is the chassis's filler — on a class body the kit owns the class's rows
[reskin] print canon row: Reactions/Parry — the Bandit Captain's own
[reskin] class weapon: Actions/"Scimitar" -> "Shortsword" — a rogue fights with a shortsword, not the Bandit Captain's
[reskin] multiattack replacement clause: It can replace one attack with a use of Scarring Mark.
[reskin] free-row budget by card size: CR 5 sits in band 3-5, where print runs 2-5 rows (p20-p90, Multiattack excluded); this card already carries 6 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] lint: 0 findings
[reskin] audit: [Scarring Mark: The name promises a lasting mark th…ctions until the end of the warden's next turn.")]
[reskin] audit defect: Actions/"Scarring Mark" [catalog] medium misnamed — The name promises a lasting mark that tracks the target, but the effect is a one-turn slow, so the signature 'find whoever I wounded' identity lives only in the Blood-Oath Quarry trait and the named action delivers none of it. — Make the marked target become or remain the warden's quarry, or tie the mark to the Blood-Oath Quarry mechanic, so the named action actually delivers the tracking fantasy. (about: "The target's Speed is halved and it can't take Reactions until the end of the warden's next turn.")
[reskin] seed share: 0 of 3 signature row(s) came from a seed — the sameness metric
[reskin] clause id by substring: "Cunning Action" carries "bounty hunter" which is not a whole clause — the seat surgery cut it; resolved to cl_138y7me
[reskin] clause id by substring: "Evasion" carries "bounty hunter" which is not a whole clause — the seat surgery cut it; resolved to cl_138y7me
[reskin] [gap] marks the struck target so the creature knows its exact location and tracks it without error — "The warden makes a precise incision with his Scarring Knife. On a hit, the target takes Piercing damage, and the wound refuses to close: the target is marked until the warden is incapacitated or the wound is magically healed. While marked, the warden knows the target's exact location and can track it without error, and the target's blood leaves a trail only he can see." — Sanguine Warden [seat: action [rider/on_hit/condition]] (closest offered: affliction) [effect: condition] [menu: stunning-strike focus affliction contagion pounce charge-push isolation charge reveal rampage lay-on-hands delayed-brand disarm aggro-curse] [same-cell unoffered: life-drain snatch bolt-restrain bolt-mark] [same-seat rejected: hook-rider:body-verdict life-drain:body-verdict snatch:movement bolt-restrain:role bolt-drag:host-row bolt-mark:role] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 3 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path class_npc
[reskin] done: "Sanguine Warden" — donor lurker-5, CR 5
[reskin] ledger: 1 ask(s) — 1 answered (0 by receipt or anchor, 0 handed, 1 by the sort), 0 mismatch, 0 open
```

---

## 05-sanguine-trace-hound

## 05. Sanguine Trace Hound — CR 3

**Input:** `a hound that never loses a blood trail`
**Donor:** skirmisher-3 -> CR 3
**Signature:** library

### Block
```
Sanguine Trace Hound

Medium Monstrosity, Neutral

AC 15
Initiative +3 (13)

HP 60 (11d8 + 11)

Speed 50 ft.

MOD
SAVE
STR
12
+1
+1
INT
8
-1
-1
MOD
SAVE
DEX
16
+3
+5
WIS
18
+4
+4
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

Skills Perception +6, Stealth +5

Senses darkvision 60 ft.; Passive Perception 16

Languages Common

CR 3 (XP 700; PB +2)

Traits

Unfailing Scent of the Wound. While tracking or locating a creature that has taken damage from its Bite, the trace hound has Advantage on Wisdom (Perception) checks to find that creature and can follow its trail by scent across water and open ground without penalty.

Pack Wheel. The trace hound ignores Difficult Terrain, and Opportunity Attacks against it are made with Disadvantage.

Actions

Multiattack. The trace hound makes two Bite attacks. It can replace one attack with a use of Blood Trace.

Bite. Melee Attack Roll: +5, reach 5 ft. 12 (2d8 + 3) Piercing damage.

Blood Trace. Constitution Saving Throw: DC 13, one creature within 60 feet. Failure: 6 (1d12) Piercing damage, and the target's Speed is halved and it can't take Reactions until the end of the trace hound's next turn.

Bonus Actions

Fleet Agility. The trace hound takes the Dash or Disengage action.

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
[path] homebrew — "a hound that never loses a blood trail" (call)
[route] skirmisher type=Beast mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | skirmisher: ✓ ("a hound that never loses a blood trail") | skirmisher: no line key in the words — the model's read of its quote
[concept] name: provided_name rejected — "a hound that never loses a blood trail…" is the description, not a name
[concept] resolve: archetype=skirmisher type=Beast typeFrom=the route call themes=bestial/grasping mind=sapient style=— energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: never losing a blood trail once it has tasted blood [behavior] | a lean, brindled blood-tracking hound's body [body] | darting in to slash and wheeling back out of reach [behavior]
[concept] identity: A lean, brindled beast-hound of muscle and hide that fights as a skirmisher pack, circling prey in a loose crescent and darting in to slash at flanks and hocks before wheeling back out of reach. It carries no weapon but its own teeth and its uncanny nose: once it has tasted an enemy's blood, every movement and hesitation the prey makes is a beacon, and the pack tightens its rhythm to herd the wounded one from the rest. Under pressure it does not rout — a bloodied hound only grows more intent, harrying the same quarry to the last drop rather than fighting to a standstill.
[concept] lore: Bloodhounds of the Sanguine Trace are whelped in hidden kennels where hounds are fed on the wounds of trespassers, and their only want is the taste of a fresh cut to lock onto and never let go.
[reskin] mind tier held: INT stays 8 against "ordinary" — the card's 8 is already ordinary
[reskin] mind tier: WIS 12 -> 18 — the call read this creature as formidable at CR 3
[reskin] mind tier: CHA 8 -> 6 — the call read this creature as feeble at CR 3
[reskin] donor: skirmisher-3 -> CR 3
[reskin] seats: action <- "never losing a blood trail once it has tasted blood" | trait <- "a lean, brindled blood-tracking hound's body"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] ranged row off: Ranged Attack — this body is not a thrower, a caster, artillery, or a giant, and the concept claims no ranged mode (print: a claw-and-bite body has no ranged row)
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the trace hound" — the call's own answer (kind), built from the name
[reskin] inline form: "the trace hound" — the model's own reading of the name
[reskin] save dc derived: DC 12 -> 13 (8 + PB 2 + the sheet's best 3) — no stat on the sheet reached it
[reskin] the sheet's declared ask: track — the route call's one answer for the whole concept
[reskin] sapient is no Beast: Beast -> Monstrosity — the call reads this creature as sapient, and print's Beasts are Unaligned and speechless (owner's ruling, 2026-11-15)
[reskin] alignment by mind: Unaligned -> Neutral — a Beast with INT 8 can hold an ethic (print: 0 of 329 Unaligned blocks speak)
[reskin] lacks asked: nothing taken away
[reskin] lacks not claimed: "never loses a blood trail" reads like a lack to the words, and the call's list did not name it
[reskin] clauses: "a hound" -> has (descriptive), head | "never loses a blood trail" -> has (mechanical) [asked: save_single] [askMechanic: track]
[reskin] open asks handed to the idea call: "never loses a blood trail" [track] (1 descriptive head(s) withheld — the call is shown asks, not the creature)
[reskin] idea anchored: action — "The trace hound lunges at a creature it can smell, forcing it to make " answers the GM's "never loses a blood trail"
[reskin] idea unanchored: trait — "The Sanguine Trace Hound has advantage on Wisdom (Perception) checks t" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 33 of 33 answered; not true of this body: gaze-single, snare, shield-bash, random-ray, snare-bolt, blink, coating, phase-slip, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, web-walker, energy-aura, noxious-aura, marking-light, relic-object, warded-mending, mimicry, gaze-aura, blurred-form, death-burst, hook-rider, life-drain
[reskin] pick: "never loses a blood trail" — faultless-tracker (partial); not acted on: called partial, not exact — missing: tracks a damaged creature it chooses, not inherently a blood trail on any wounded creature; no scent
[reskin] menu: taste stands down — action answers the GM's "never loses a blood trail", so role and style do not filter the menu (legality still does); 15 template(s) offered
[reskin] signature idea (action): "The trace hound lunges at a creature it can smell, forcing it to make a Wisdom saving throw as the hound's nose locks the scent of its blood into its skull. On a failure, the target is marked by the scent — the hound knows exactly where it is and how it moves, and the mark lingers until the hound is slain or the prey's wounds are healed." [action/save/condition] [family: mark] — menu: lure, ground-burst, spew, sensory-strike, disarm, thrown-burst-seed, execute, pacify, escalating-dread, terror-pulse, slow-bolt, push-prone, curse-debt, reveal, wind-up (+ shelf: delayed-brand, rampage, patient-defense, second-wind, aggro-curse, self-invisibility, focus, feint-slip, lay-on-hands, riposte, answering-strike, affliction, contagion, charge-push, pounce, isolation, charge)
[reskin] composed candidates: none action — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — track: slow-bolt
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: slow-bolt (save/movement), lure (save/condition), sensory-strike (save/condition)
[reskin] keys would have bound: action — rampage (bloodied, blood)
[reskin] classification handed to the fit call: shape=save_single
[reskin] word match declined by the call: lure, sensory-strike, pacify, escalating-dread, terror-pulse, reveal, aggro-curse, delayed-brand — the key word does not mean the mechanic here
[reskin] closest refused: action — "reveal" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: marks one target so the hound always knows where it is and where it mo)
[reskin] clause already answered: "never loses a blood trail" is carried by "Bloodlock" — the seat read the sheet and declined to write a second row for it
[reskin] seat stands down: action — "never loses a blood trail" is already carried by a row on this sheet; no second row is written for it
[reskin] the declared ask's own template lands: action — the sheet's declared ask is "track", the seat that carries it ended with no row, and "slow-bolt" answers that mechanic and was not declined as a word mismatch (owner's R4)
[reskin] pick kept on the GM's own words: action — "slow-bolt" has no key-table verb, but the call quotes "a hound that never loses a blood trail" from the description
[reskin] value check: "Blood Trace" EV 5 vs floor 6.2 (one attack of 2) — half a hit added: 6 (1d12) Piercing damage on a failed save — half of one 12-damage hit, the attack this row stands in place of; still under — needs a condition from the worth-an-attack list (logged)
[reskin] signature under the floor, and kept: "Blood Trace" — the ladder could not lift it and nothing stands in, so the row the model wrote stays as written
[reskin] signature template: slow-bolt -> Actions/"Blood Trace" ("The idea is a save-or-be-marked effect: the mark lets the hound track the prey's [shape fit, no verb match]")
[reskin] trait gated by AC: "guarded-stance" is off the menu — AC 15 already beats print's 13 at CR 3, and print ships no persistent Disadvantage-to-be-hit trait (0 of 329)
[reskin] menu pruned: trait — guarded-stance (the sheet cannot render them)
[reskin] signature idea (trait): "The Sanguine Trace Hound has advantage on Wisdom (Perception) checks to locate a creature that has taken damage from a bite, and it can follow such a creature's trail by scent without penalty, even across water or open ground. It never loses a blood trail it has tasted." [trait/always/defense] [family: mark] — menu: phobia, faultless-tracker, bloodied-fury, blood-frenzy, pack-tactics, uncanny-sense, berserk, shielded-mind, evasion, relentless-pursuit, bound, guarded-stance, undead-fortitude, truth-aura, fear-aura, assassinate, kill-denial
[reskin] composed candidates: none trait — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: trait — track: faultless-tracker, uncanny-sense, bound, truth-aura
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does defense; leading: faultless-tracker (always/condition), uncanny-sense (always/defense), bound (always/movement)
[reskin] keys would have bound: trait — faultless-tracker (trail, hound)
[reskin] classification handed to the fit call: shape=save_single
[reskin] word match declined by the call: faultless-tracker, relentless-pursuit, blood-frenzy — the key word does not mean the mechanic here
[reskin] closest refused: trait — "uncanny-sense" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: grants advantage or auto-success on Perception and tracking against cr)
[reskin] seat answered, but: the call said "The Sanguine Trace Hound has advantage on Wisdom (Perception) checks to locate a creature that has taken damage from a b" is carried by "Unfailing Scent of the Wound", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("grants advantage or auto-success on Perception and tracking against cr") and wrote a trait instead: "Unfailing Scent of the Wound" -> Traits. While tracking or locating a creature that has taken damage from its Bite, the trace hound has Advantage on Wisdom (Perc
[reskin] authored row numbers: "Unfailing Scent of the Wound" — the call declared 0 number(s) promised
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Unfailing Scent of the Wound" ("The Sanguine Trace Hound has advantage on Wisdom (Perception) checks to locate a creature that has taken damage from a bite, and it can follow such a creature's [authored: the catalog held no shape for it]")
[reskin] sort: "never loses a blood trail" — already on the sheet as "Unfailing Scent of the Wound" (Tracks wounded prey by scent without penalty)
[reskin] weapons answered: Bite = none
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] name-canon stands down: the path answered homebrew on "a hound that never loses a blood trail" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] multiattack replacement clause: It can replace one attack with a use of Blood Trace.
[reskin] typed row kept over the budget: Traits/"Unfailing Scent of the Wound" stays — it was written for the typed clause "never loses a blood trail", and the budget limits only rows the engine invents
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Unfailing Scent of the Wound" [no template]
[reskin] lint: 0 findings
[reskin] element expressed: Unfailing Scent of the Wound carries "never losing a blood trail once it has tasted blood" — "can follow its trail by scent across water and open ground without penalty"
audit finding below confidence gate: Blood Trace The Speed-halving and Reaction lock have a fixed end (the hound's next turn) but no save-based or action-based exit and no range-independent escape; a target that fails the save is simply debuffed with no rules-legal response of its own — though the fixed duration bounds it, the entry gives the target no agency to shake it off early.
audit finding below confidence gate: Multiattack Blood Trace targets a creature within 60 feet while Bite has reach 5 ft., so the GM must adjudicate a Multiattack that mixes a melee attack at 5 ft. with a 60-ft. save in the same turn — workable but requires tracking two ranges and a save mid-sequence.
[reskin] audit: [Unfailing Scent of the Wound: The trait's trigger … a creature that has taken damage from its Bite"), Unfailing Scent of the Wound: The name promises an…nt across water and open ground without penalty")]
[reskin] audit defect: Traits/"Unfailing Scent of the Wound" [model-written] medium untrackable — The trait's trigger is a past event with no tracking mechanism on the sheet — the GM has no way to know whether a given creature was ever bitten by this hound once combat is over or the bite was healed, so the advantage either always applies or is unverifiable. — Anchor the trigger to something the table can check in the moment, such as a creature currently missing HP or marked by Blood Trace, rather than an unbounded historical Bite. (about: "While tracking or locating a creature that has taken damage from its Bite")
[reskin] audit defect: Traits/"Unfailing Scent of the Wound" [model-written] high undelivered — The name promises an unfailing blood trail, but the rules only grant Advantage on checks and waive terrain penalties — there is no clause preventing the hound from losing the trail or making the follow automatic, so the trait delivers far less than its name states. — Add a clause that the hound cannot lose the trail (or auto-succeeds on tracking checks for a creature it has bitten) so the mechanic matches the name. (about: "has Advantage on Wisdom (Perception) checks to find that creature and can follow its trail by scent across water and open ground without penalty")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] clause unresolved: "Unfailing Scent of the Wound" carries "The Sanguine Trace Hound has advantage on Wisdom (Percep", which matches no clause on the sheet — no coverage credit by id
[reskin] [gap] marks one target so the hound always knows where it is and where it moves, until the hound dies or the target is healed — "The trace hound lunges at a creature it can smell, forcing it to make a Wisdom saving throw as the hound's nose locks the scent of its blood into its skull. On a failure, the target is marked by the scent — the hound knows exactly where it is and how it moves, and the mark lingers until the hound is slain or the prey's wounds are healed." — Sanguine Trace Hound [seat: action [action/save/condition]] (closest offered: reveal) [effect: condition] [menu: slow-bolt lure sensory-strike pacify escalating-dread terror-pulse push-prone reveal ground-burst spew disarm thrown-burst-seed execute curse-debt wind-up aggro-curse affliction rampage lay-on-hands delayed-brand] [same-cell unoffered: swallow gaze-single snare seal shield-bash random-ray snare-bolt exploiter] [same-seat rejected: swallow:hold-shape trample:size leap:size thrown-burst:cr-range gaze-single:body-verdict snare:body-verdict reel:hold-shape condition-payoff:needs-imposed seal:role shield-bash:body-verdict hook-drag:role active-toll:role pull-through:role random-ray:body-verdict burrow-ambush:movement obstacle-pull:role snare-bolt:body-verdict herd:role drain:role exploiter:needs-imposed blighted-ground:role] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path homebrew
[reskin] done: "Sanguine Trace Hound" — donor skirmisher-3, CR 3
[reskin] ledger: 1 ask(s) — 1 answered (0 by receipt or anchor, 0 handed, 1 by the sort), 0 mismatch, 0 open
```

---

## 06-oathsworn-penitent

## 06. Oathsworn Penitent — CR 6

**Input:** `a revenant that cannot be slowed while it runs down wounded prey`
**Donor:** brute-5-charger -> CR 6
**Signature:** dropped

### Block
```
Oathsworn Penitent

Medium Undead, Neutral

AC 14
Initiative +0 (10)

HP 112 (15d8 + 45)

Speed 40 ft.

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
10
+0
+0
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

Skills Athletics +7, Perception +5

Immunities Poison; Exhaustion, Poisoned

Senses darkvision 60 ft.; Passive Perception 15

Languages Common plus the languages it knew in life

CR 6 (XP 2,300; PB +3)

Traits

Relentless Pursuit. While the penitent is moving toward a Bloodied creature, the penitent's Speed can't be reduced and Difficult Terrain doesn't cost it extra movement.

Actions

Multiattack. The penitent makes two Gore attacks.

Gore. Melee Attack Roll: +7, reach 5 ft. 8 (1d8 + 4) Piercing damage plus 6 (1d12) Necrotic damage. If the target is a Large or smaller creature and the penitent moved 20+ feet straight toward it immediately before the hit, the target takes an extra 9 (2d8) Piercing damage and has the Prone condition.

Grave-Soil Spew (Recharge 5-6). Constitution Saving Throw: DC 14, each creature in a 30-foot Cone. Failure: 36 (8d8) Necrotic damage, and the target has the Frightened condition until the end of its next turn. Success: Half damage only.

Bonus Actions

Trample. Dexterity Saving Throw: DC 14, one creature within 5 feet that has the Prone condition. Failure: 13 (3d8) Bludgeoning damage. Success: Half damage.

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
[path] homebrew — "a revenant that cannot be slowed while it runs down wounded prey" (call)
[route] brute-charger type=Undead mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-charger: ✓ ("runs down wounded prey") | brute-charger: key "runs down" (class verb)
[concept] hints: charger→style ✓ ("cannot be slowed while it runs down woun")
[concept] resolve: archetype=brute type=Undead typeFrom=the route call themes=grave/terror mind=sapient style=charger energy=Necrotic mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: relentless pursuit of the wounded [behavior] | corpse-soil body that reknits [body] | trampling charge that gores the prone [behavior]
[concept] identity: A grave-swollen revenant that locks onto wounded prey and never stops moving, running them down in a relentless, unbroken stride; its ruined body is packed with corpse-soil that splits and reknits, shrugging off anything that would slow it. Every round it closes the gap, gaining momentuuntil the final trampling charge gores and knocks prone anyone it catches, then grinds over them without breaking pace. It does not toy or retreat — bloodied only makes it faster, and it fights to the absolute destruction of its quarry or itself.
[concept] lore: Buried in unconsecrated ground with its oath unpaid, the revenant rises each dusk to run its killers to earth, and wounded prey only draws the hunt toward its bloody end.
[reskin] mind tier: INT 4 -> 10 — the call read this creature as ordinary at CR 6
[reskin] mind tier: WIS 12 -> 15 — the call read this creature as capable at CR 6
[reskin] mind tier: CHA 4 -> 18 — the call read this creature as formidable at CR 6
[reskin] donor: brute-5-charger -> CR 6
[reskin] seats: action <- "relentless pursuit of the wounded" | trait <- "corpse-soil body that reknits"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the penitent" — the call's own answer (kind), built from the name; the rules would have said "Penitent"
[reskin] inline on stamped rows: "Penitent" -> "the penitent" on 0 rows — they were written before the name's form was settled
[reskin] inline form: "the penitent" — the model's own reading of the name
[reskin] the sheet's declared ask: charge — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a revenant" -> has (descriptive), head | "cannot be slowed while it runs down wounded prey" -> has (header)
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (1 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "As a bonus action, the penitent fixes its quarry with its hollow gaze " names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The penitent moves in an unbroken stride that nothing broken ground ca" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 30 of 30 answered; not true of this body: shield-bash, herd, shell-withdraw, rally, coating, heated-body, false-appearance, absorption, resonant-body, adhesive, spider-climb, aberrant-ground, web-walker, energy-aura, noxious-aura, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, kill-denial, hook-rider
[reskin] menu pruned: action — push-prone, thrown-burst-seed (the sheet cannot render them)
[reskin] signature idea (action): "As a bonus action, the penitent fixes its quarry with its hollow gaze and names the hunt: one creature it can see gains no benefit from the Dash action's extra speed and cannot take the Disengage action while it remains so marked, the mark ending if the penitent is destroyed or the creature escapes its line of sight. Wounded prey runs, but it does not get away." [bonus_action/always/condition] [family: mark] — menu: second-wind, aggro-curse, self-invisibility, focus, rampage (+ shelf: condition-payoff, escalating-dread, terror-pulse, drain, exploiter, answering-strike, affliction, contagion, stunning-strike, life-drain)
[reskin] composed candidates: none action — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires always/does condition; leading: second-wind (always/resource), self-invisibility (always/movement), focus (always/movement)
[reskin] keys would have bound: action — rampage, exploiter, affliction (wound, downed)
[reskin] word match declined by the call: focus, rampage, second-wind, self-invisibility — the key word does not mean the mechanic here
[reskin] closest refused: action — "aggro-curse" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: marks one target so it cannot outrun the hunter, ending only when the )
[reskin] seat answered, but: the call said "As a bonus action, the penitent fixes its quarry with its hollow gaze and names the hunt: one creature it can see gains " is carried by "Hunter's Hollow Gaze", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: action — the call was asked to write a bonus action for "As a bonus action, the penitent fixes its quarry with its hollow gaze " and wrote no row of that kind (refused: "Hunter's Hollow Gaze" — the row does nothing on a failed save — say what the target suffers: a condition it gains, a forced movement, or damage)
[reskin] seat asked again: action — the first answer was refused ("Hunter's Hollow Gaze" — the row does nothing on a failed save — say what the target suffers: a condition it g); asking once more with the reason
[reskin] seat answered, but: the call said "As a bonus action, the penitent fixes its quarry with its hollow gaze and names the hunt: one creature it can see gains " is carried by "Hunter's Hollow Gaze", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: action — the call was asked to write a bonus action for "As a bonus action, the penitent fixes its quarry with its hollow gaze " and wrote no row of that kind
[reskin] seat refused twice: action — first: "Hunter's Hollow Gaze" — the row does nothing on a failed save — say what the target suffe; second: you wrote no row of the kind asked for (a bonus action); the seat stays empty
[reskin] decline reason: action — the call answered none and names it "no_fit" — the GM's words key rampage, exploiter, affliction, which the pool did not offer for this idea's declared trigger (since 2026-10-27 the keys rank and gate but no longer inject)
[reskin] key match declined: action — "rampage" is keyed by the GM's wound and was on the call's menu, which the call read as a collision, not the mechanic; since 2026-10-26 the words no longer seat it first — the idea's stamps order the menu — so this records a decline, not an overruled nomination
[reskin] signature miss: action — "As a bonus action, the penitent fixes its quarry with its hollow gaze and names the hunt: one creature it can see gains no benefit from the Dash action's extra speed and cannot take the Disengage action while it remains so marked, the mark ending if the penitent is destroyed or the creature escapes its line of sight. Wounded prey runs, but it does not get away." [bonus_action/always/condition] — the model found no template that holds it (offered: second-wind, self-invisibility, focus, aggro-curse, rampage)
[reskin] signature seat empty — no template held the idea and the seat wrote no row; nothing stands in (owner, 2026-11-23)
[reskin] signature idea (trait): "The penitent moves in an unbroken stride that nothing broken ground can break — it ignores difficult terrain, and while it has moved toward a creature that is missing any hit points it does not provoke Opportunity Attacks from that creature." [trait/always/movement] [family: breach] — menu: phobia, terrain-walk, faultless-tracker, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, uncanny-sense, berserk, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura, death-burst (+ shelf: bloodied-burst, weapon-lodge)
[reskin] composed candidates: none trait — the breach family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: trait — charge: relentless-pursuit
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does movement; leading: relentless-pursuit (always/movement), terrain-walk (always/movement), bound (always/movement)
[reskin] keys would have bound: trait — bloodied-fury, bloodied-burst (wounded)
[reskin] word match declined by the call: terrain-walk, bound, faultless-tracker, bloodied-fury, pack-tactics — the key word does not mean the mechanic here
[reskin] pick kept on the GM's own words: trait — "relentless-pursuit" has no key-table verb, but the call quotes "a revenant that cannot be slowed while it runs down wounded prey" from the description
[reskin] signature template (trait): relentless-pursuit -> Traits/"Relentless Pursuit" ("the creature's movement can't be reduced and difficult terrain doesn't impede it [shape fit, no verb match]")
[reskin] weapons answered: Gore = none; Grave-Soil Spew = none; Signature Slot = none
[reskin] chassis nova: "Grave-Soil Spew (Recharge 5-6)" — the brute-5-charger's own nova row (its "Area Breath Attack", renamed by the model); geometry, cap and rider lines below are its edits
[reskin] languages by mind: "None" -> "Common plus the languages it knew in life" (sapient)
[reskin] immunities stamped for type: Undead -> Poison; Exhaustion, Poisoned
[reskin] name-canon stands down: the path answered homebrew on "a revenant that cannot be slowed while i" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] vulnerability rejected — "Radiant" has no warrant in the concept's own text (print's default is none)
[reskin] save stat from print grammar: Bonus Actions/Trample imposes Prone by its own text — no record on the row, so the grammar stood in (A2 gap)
[reskin] lint: 0 findings
audit finding below confidence gate: Relentless Pursuit The trait only ignores movement penalties while approaching a Bloodied creature, but the block grants no way to slow a pursuer in the first place, so the immunity protects against a state nothing on the sheet or in the fiction establishes.
[reskin] audit: [Gore: 'Moved 20+ feet straight toward it immediate…t straight toward it immediately before the hit")]
[reskin] audit defect: Actions/"Gore" [catalog] medium untrackable — 'Moved 20+ feet straight toward it immediately before the hit' requires the table to reconstruct the penitent's earlier positions and facing within the turn, information the block gives no way to track. — State the knock-down trigger as a condition checkable at the moment of the attack, such as the penitent having moved at least 20 feet this turn. (about: "if the target is a Large or smaller creature and the penitent moved 20+ feet straight toward it immediately before the hit")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] [gap] marks one target so it cannot outrun the hunter, ending only when the hunter dies or loses sight — "As a bonus action, the penitent fixes its quarry with its hollow gaze and names the hunt: one creature it can see gains no benefit from the Dash action's extra speed and cannot take the Disengage action while it remains so marked, the mark ending if the penitent is destroyed or the creature escapes its line of sight. Wounded prey runs, but it does not get away." — Oathsworn Penitent [seat: action [bonus_action/always/condition]] (closest offered: aggro-curse) [effect: condition] [menu: second-wind self-invisibility focus aggro-curse rampage] [same-cell unoffered: adhesive phobia faultless-tracker berserk marking-light kill-denial] [same-seat rejected: blink:role shell-withdraw:body-verdict patient-defense:role lay-on-hands:role volley-order:role rally:body-verdict feint-slip:role coating:body-verdict phase-slip:role] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path homebrew
[reskin] done: "Oathsworn Penitent" — donor brute-5-charger, CR 6
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
```

---

## 07-siegebreaker-juggernaut

## 07. Siegebreaker Juggernaut — CR 8

**Input:** `a juggernaut that ignores rough ground when it charges the weakest foe`
**Donor:** brute-5-charger -> CR 8
**Signature:** library

### Block
```
Siegebreaker Juggernaut

Large Monstrosity, Unaligned

AC 15
Initiative +0 (10)

HP 153 (18d10 + 54)

Speed 40 ft.

MOD
SAVE
STR
20
+5
+8
INT
4
-3
-3
MOD
SAVE
DEX
10
+0
+0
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
10
+0
+0

Skills Athletics +8, Perception +5

Senses darkvision 60 ft.; Passive Perception 15

Languages None

CR 8 (XP 3,900; PB +3)

Traits

Crushing Stride. Difficult Terrain composed of briar, scree, or muck doesn't cost the juggernaut extra movement, and the juggernaut can move across briar, scree, or muck without needing to make an ability check.

Actions

Multiattack. The juggernaut makes two Gore attacks. It can replace one attack with a use of Plow the Line.

Gore. Melee Attack Roll: +8, reach 5 ft. 18 (3d8 + 5) Piercing damage. If the target is a Large or smaller creature and the juggernaut moved 20+ feet straight toward it immediately before the hit, the target takes an extra 9 (2d8) Piercing damage and has the Prone condition.

Hoof Shove (Recharge 5-6). Constitution Saving Throw: DC 16, each creature in a 30-foot Cone. Failure: 49 (14d6) Bludgeoning damage, and the target has the Prone condition. Success: Half damage only.

Plow the Line. Strength Saving Throw: DC 16, each creature in a 40-foot-long, 5-foot-wide Line. Failure: 14 (4d6) Bludgeoning damage, and the target is pushed up to 10 feet straight away from the juggernaut. Success: Half damage only.

Bonus Actions

Trample. Dexterity Saving Throw: DC 16, one creature within 5 feet that has the Prone condition. Failure: 13 (3d8) Bludgeoning damage. Success: Half damage.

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
[path] homebrew — "a juggernaut that ignores rough ground when it charges the weakest foe" (call)
[route] brute-charger type=Monstrosity mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-charger: ✓ ("ignores rough ground when it charges the") | brute-charger: key "charges" (class verb)
[concept] hints: charger→style ✓ ("charges the weakest foe")
[concept] resolve: archetype=brute type=Monstrosity typeFrom=the route call themes=bestial/terror mind=bestial style=charger energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: charges the weakest foe [behavior] | ignores rough ground mid-charge [behavior] | thick hide-plated body [body]
[concept] identity: A hide-plated juggernaut that reads the field in a heartbeat and always breaks toward the frailest thing on it, lowering its skull and driving through briar, scree, and sucking muck as if the ground were flagstones. It never circles and never slows: each round it picks the weakest target in reach and charges, and anything it knocks down gets gored and trampled where it lies. It does not flee and does not toy — once bloodied it simply charges harder, hunting the wounded and the small until nothing weak is left standing.
[concept] lore: Bred in the old border wars as a living siege-beast, the thing slipped its handlers and now roams the rough country between keeps, hoarding no treasure and wanting only to run down whatever it judges least able to survive the impact.
[reskin] mind tier held: INT stays 4 against "feeble" — the call read this creature as bestial, and the card's 4 is already that dim
[reskin] mind tier: WIS 12 -> 15 — the call read this creature as capable at CR 8
[reskin] mind tier: CHA 4 -> 10 — the call read this creature as ordinary at CR 8
[reskin] donor: brute-5-charger -> CR 8
[reskin] seats: action <- "charges the weakest foe" | trait <- "thick hide-plated body"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] repair round 1: 1 defect(s) — name "Hoof Stampede" promises movement but the row never delivers it — name what the rule does, or drop the claim word
[reskin] repair round 2: 1 defect(s) — name "Hoof Stampede" promises movement but the row never delivers it — name what the rule does, or drop the claim word
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the juggernaut" — the call's own answer (kind), built from the name
[reskin] inline form: "the juggernaut" — the model's own reading of the name
[reskin] save dc derived: DC 15 -> 16 (8 + PB 3 + the sheet's best 5) — no stat on the sheet reached it
[reskin] the sheet's declared ask: charge — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a juggernaut" -> has (descriptive), head | "ignores rough ground when it charges the weakest foe" -> has (mechanical) [asked: movement] [askMechanic: climb]
[reskin] open asks handed to the idea call: "ignores rough ground when it charges the weakest foe" [climb] (1 descriptive head(s) withheld — the call is shown asks, not the creature)
[reskin] idea anchored: action — "The juggernaut lowers its skull and goes through the battlefield in a " answers the GM's "ignores rough ground when it charges the weakest foe"
[reskin] idea unanchored: trait — "The juggernaut's hide is plate over bone over stubborn muscle; wheneve" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 29 of 29 answered; not true of this body: herd, drain, shell-withdraw, rally, coating, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, aberrant-ground, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, death-burst, kill-denial, hook-rider, life-drain
[reskin] pick: "ignores rough ground when it charges the weakest foe" — relentless-pursuit (partial); not acted on: called partial, not exact — missing: only ignores difficult terrain toward Bloodied creatures, not rough ground on a charge at the weakes
[reskin] menu: taste stands down — action answers the GM's "ignores rough ground when it charges the weakest foe", so role and style do not filter the menu (legality still does); 12 template(s) offered
[reskin] menu pruned: action — thrown-burst-seed (the sheet cannot render them)
[reskin] signature idea (action): "The juggernaut lowers its skull and goes through the battlefield in a dead straight line — it moves up to its Speed in a straight line, ignoring Difficult Terrain, and each creature whose space it enters or passes through must succeed on a Strength saving throw or take Bludgeoning damage and be pushed aside; the creature it judges weakest makes the throw at Disadvantage." [action/save/movement] [family: breach] — menu: condition-payoff, escalating-dread, terror-pulse, exploiter, execute, lure, pacify, slow-bolt, sensory-strike, disarm, curse-debt, reveal (+ shelf: delayed-brand, second-wind, aggro-curse, self-invisibility, focus, rampage, patient-defense, lay-on-hands, feint-slip, answering-strike, riposte, affliction, contagion, stunning-strike, isolation)
[reskin] composed candidates: none action — the breach family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires save/does movement; leading: slow-bolt (save/movement), disarm (save/movement), condition-payoff (save/damage)
[reskin] classification handed to the fit call: shape=movement
[reskin] word match declined by the call: slow-bolt, disarm, condition-payoff, escalating-dread, terror-pulse, exploiter, execute, lure, pacify, sensory-strike, curse-debt, reveal — the key word does not mean the mechanic here
[reskin] closest refused: action — "disarm" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: a movement row that carries the creature along a straight line through)
[reskin] authored row answers the GM: action — "Plow the Line" was written for "ignores rough ground when it charges the weakest foe", so it is NOT a free row and never competes for the free-row slot; the card ceiling still governs it
[reskin] seat authored the row: action — the call refused every template for no_fit ("a movement row that carries the creature along a straight line through") and wrote an action instead: "Plow the Line" -> Actions. *Strength Saving Throw*: DC 16, each creature in a 40-foot Line. *Failure:* 28 (8d6) Bludgeoning damage, and the target 
[reskin] authored row numbers: "Plow the Line" — the call declared (unanswered) number(s) promised
[reskin] value check: "Plow the Line" EV 54.6 vs floor 10.4 (one attack of 2) — dice 28 → 21 (scaled down to the ceiling); a nova already stands — kept ungated, dice to 21 at the ceiling
[reskin] signature authored: no template — the seat wrote it -> Actions/"Plow the Line" ("The juggernaut lowers its skull and goes through the battlefield in a dead straight line — it moves up to its Speed in a straight line, ignoring Difficult Terra [authored: the catalog held no shape for it]")
[reskin] signature idea (trait): "The juggernaut's hide is plate over bone over stubborn muscle; whenever it would be knocked Prone, Restrained, or Grappled it may shrug the effect off instead, and it leaves cracked flagstone where it walks — Difficult Terrain formed of briar, scree, or muck simply slows it not at all." [trait/always/defense] [family: breach] — menu: phobia, terrain-walk, faultless-tracker, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura, evasion, guarded-stance (+ shelf: weapon-lodge)
[reskin] composed candidates: none trait — the breach family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: trait — charge: relentless-pursuit
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does defense; leading: relentless-pursuit (always/movement), bloodied-fury (always/defense), death-restoration (always/defense)
[reskin] keys would have bound: trait — terrain-walk (rough ground)
[reskin] classification handed to the fit call: shape=movement
[reskin] signature template (trait): terrain-walk -> Traits/"Crushing Stride" ("Difficult Terrain doesn't cost it extra movement — the juggernaut plows through  [verb: rough ground:concept, scree:idea]")
[reskin] weapons answered: Gore = none; Hoof Stampede = none; Weakest Prey = none
[reskin] chassis nova: "Hoof Stampede (Recharge 5-6)" — the brute-5-charger's own nova row (its "Area Breath Attack", renamed by the model); geometry, cap and rider lines below are its edits
[reskin] languages held: None stands — INT 4 on a Monstrosity speaks nothing, whatever the mind read said
[reskin] name-canon stands down: the path answered homebrew on "a juggernaut that ignores rough ground w" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] multiattack replacement clause: It can replace one attack with a use of Plow the Line.
[reskin] free-row budget by card size: CR 8 sits in band 6-9, where print runs 3-5 rows (p20-p90, Multiattack excluded); this card already carries 5 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] area swap priced at half a hit: "Plow the Line" is offered in an attack's place AT WILL and dealt 21 against a whole hit of 27; the ceiling is half a hit (14) with a save for half — print offers 15 area rows in an attack's place and none deals damage (owner's R1)
[reskin] row binds its clause: "Crushing Stride" answers "ignores rough ground when it charges the weakest foe" — the keys it matched came from that clause, so the coverage credit has a receipt
[reskin] name follows content: Actions/"Hoof Stampede" promises movement the row never delivers — "Hoof Shove" (the call's modifier kept, the claim word swapped for a noun the row earns)
[reskin] save stat from print grammar: Bonus Actions/Trample imposes Prone by its own text — no record on the row, so the grammar stood in (A2 gap)
[reskin] lint fixed: prone-duration, line-dimensions — the lint's own deterministic surgery, applied before the gate reads the sheet
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] audit: [Plow the Line: Plow the Line is a dedicated charge…up to 10 feet straight away from the juggernaut"), Plow the Line: The GM asked for a juggernaut that …ch creature in a 40-foot-long, 5-foot-wide Line")]
[reskin] audit defect: Actions/"Plow the Line" [model-written] medium weak — Plow the Line is a dedicated charge-flavored row that deals less damage than a Gore and does nothing the juggernaut could not already do with two Gore attacks, so its only distinct payload — a 10-foot shove down a 5-foot-wide line — has no teeth against a creature that can just stand up and walk back. — Give the line a payload worth its action slot: knock targets Prone on failure (so the charger's own Trample and Gore follow-up matter) or push them further than a normal step, rather than a small shove with no lasting state. (about: "and the target is pushed up to 10 feet straight away from the juggernaut")
[reskin] audit defect: Actions/"Plow the Line" [model-written] high undelivered — The GM asked for a juggernaut that ignores rough ground when it charges, but Plow the Line is a standalone ranged-shaped line attack with no movement attached — it does not require, grant, or interact with a charge, so the charge-ignores-rough-ground ask is only half delivered and the rough-ground trait never connects to this row. — Tie the row to a charge: require the juggernaut to move in a straight line before using it and let the movement ignore difficult terrain, so Plow the Line reads as the charge it is meant to be. (about: "each creature in a 40-foot-long, 5-foot-wide Line")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] done: "Siegebreaker Juggernaut" — donor brute-5-charger, CR 8
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
```

---

## 08-pressure-hull

## 08. Pressure Hull — CR 7

**Input:** `a golem that charges up for a turn and then bursts with force`
**Donor:** brute-5-juggernaut -> CR 7
**Signature:** library

### Block
```
Pressure Hull

Medium Construct, Unaligned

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

Immunities Force, Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned

Senses darkvision 60 ft.; Passive Perception 13

Languages Understands the languages of its creator but can't speak

CR 7 (XP 2,900; PB +3)

Traits

Force Absorption. Whenever the hull is subjected to Force damage, it takes no damage and instead regains a number of Hit Points equal to the Force damage dealt.

Immutable Form. The hull can't shape-shift.

Magic Resistance. The hull has Advantage on saving throws against spells and other magical effects.

Actions

Multiattack. The hull makes two Slam attacks.

Slam. Melee Attack Roll: +7, reach 5 ft. 26 (5d8 + 4) Bludgeoning damage.

Pressure Burst (Recharge 5-6). The hull begins gathering destructive power, its plates cracking apart as pressure builds. At the end of its next turn, the power erupts. Dexterity Saving Throw: DC 14, each creature in a 20-foot Emanation originating from the hull. Failure: 36 (8d8) Force damage. Success: Half damage.

Reactions

Sealed Pressure. Trigger: A creature hits the hull with a melee attack while the hull's plates are drawn closed and the hull has not moved since the end of its last turn. Response—Strength Saving Throw: DC 14, the triggering creature. Failure: The target is pushed up to 15 feet straight away from the hull. Success: The creature is pushed up to 5 feet instead.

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
[path] homebrew — "a golem that charges up for a turn and then bursts with force" (call)
[route] brute-juggernaut type=Construct mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-juggernaut: ✓ ("a golem that charges up for a turn and t") | brute-charger: the call read "charges" as not meaning that mechanic here — no override | brute-juggernaut stands: every key that would override it was read as a figure of speech | brute-juggernaut: no line key in the words — the model's read of its quote
[concept] hints: charger→style ✓ ("charges up for a turn") | golem→canon ✓ ("a golem that charges up")
[concept] resolve: archetype=brute type=Construct typeFrom=the route call themes=forged/elemental mind=mindless style=juggernaut energy=Force mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: charging up for a turn [behavior] | concussive burst of force [aura] | iron plated body [body]
[concept] identity: The golem spends a round winding itself tight — seams glowing, plates drawing together as pressure builds behind its iron skin — then erupts in a concussive burst of force that hurls everything nearby off its feet. Between detonations it wades into the thickest press of foes, soaking blows and recharging, patient as an anvil. It never flees and never toys; it simply walks forward, bursts, and walks forward again until nothing stands.
[concept] lore: A siege-foundry experiment that outlived its makers, the charging golem seeks only the next great impact, hunting crowds and crumbling walls to feel the pressure release.
[reskin] mind tier held: INT stays 6 against "feeble" — the call read this creature as mindless, and the card's 6 is already that dim
[reskin] mind tier held: WIS stays 10 against "ordinary" — the card's 10 is already ordinary
[reskin] mind tier held: CHA stays 4 against "feeble" — the card's 4 is already feeble
[reskin] donor: brute-5-juggernaut -> CR 7
[reskin] seats: action <- "charging up for a turn" | trait <- "concussive burst of force"
[reskin] [path] decides: homebrew (the matcher would have said twist Clay Golem)
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the hull" — the call's own answer (kind), built from the name
[reskin] inline form: "the hull" — the model's own reading of the name
[reskin] the sheet's declared ask: burst — the route call's one answer for the whole concept
[reskin] alignment by mind: "Neutral" -> Unaligned — a Construct the call reads as mindless at INT 6 holds no ethics (owner's ruling, 2026-11-15)
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a golem" -> has (mechanical) [asked: once_per_fight/save_area] [askMechanic: burst] | "charges up for a turn" -> has (mechanical) [asked: once_per_fight/save_area] [askMechanic: burst] | "bursts with force" -> has (mechanical) [asked: once_per_fight/save_area] [askMechanic: burst]
[reskin] open asks handed to the idea call: "a golem" [burst] · "charges up for a turn" [burst] · "bursts with force" [burst]
[reskin] idea anchored: action — "The hull cracks its plates apart and vents a shrieking pressure wave. " answers the GM's "bursts with force"
[reskin] idea unanchored: trait — "While it holds its plates drawn closed and does not move, pressure bui" names none of the 3 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 32 of 32 answered; not true of this body: shield-bash, random-ray, herd, drain, rally, coating, heated-body, false-appearance, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, noxious-aura, uncanny-sense, relic-object, warded-mending, mimicry, gaze-aura, kill-denial, hook-rider, life-drain
[reskin] pick: "a golem" — none (none); not acted on: no template — missing: no template makes it a golem; construct/golem nature is not covered
[reskin] pick: "charges up for a turn" — wind-up (exact); kept
[reskin] pick: "bursts with force" — wind-up (exact); not acted on: "wind-up" was already kept for an earlier request
[reskin] pick not tried: "charges up for a turn" -> wind-up: every seat that could carry it answers a different request
[reskin] menu: taste stands down — action answers the GM's "bursts with force", so role and style do not filter the menu (legality still does); 18 template(s) offered
[reskin] signature idea (action): "The hull cracks its plates apart and vents a shrieking pressure wave. Each creature within a radius must make a Constitution saving throw, taking Force damage and being knocked Prone and pushed away from the hull on a failure." [action/save/damage] [family: nova] — menu: throw-retrieve, active-toll, ground-burst, spew, escalating-dread, terror-pulse, push-prone, thrown-burst-seed, wind-up, thrown-burst, execute, lure, pacify, slow-bolt, sensory-strike, disarm, curse-debt, reveal (+ shelf: delayed-brand, shell-withdraw, second-wind, aggro-curse, self-invisibility, focus, rampage, patient-defense, lay-on-hands, feint-slip, answering-strike, riposte, stunning-strike, charge-push, pounce, isolation, charge)
[reskin] composed candidates: none action — the nova family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — burst: throw-retrieve, active-toll, ground-burst, thrown-burst-seed, thrown-burst
[reskin] menu ordered by the idea's stamps: action — idea fires save/does damage; leading: throw-retrieve (always/damage), active-toll (save/damage), ground-burst (save/damage)
[reskin] keys would have bound: action — thrown-burst-seed, thrown-burst, ground-burst, charge (burst, charge)
[reskin] classification handed to the fit call: shape=save_area often=once_per_fight
[reskin] word match declined by the call: active-toll, spew, thrown-burst, thrown-burst-seed, ground-burst — the key word does not mean the mechanic here
[reskin] pick kept on the GM's own words: action — "wind-up" has no key-table verb, but the call quotes "a golem that charges up for a turn and then bursts with force" from the description
[reskin] value check: "Pressure Burst (Recharge 5-6)" EV 27.9 vs floor 27.6 (the whole Multiattack (2 attacks)) — priced at the floor: dice 31 → 36
[reskin] signature template: wind-up -> Actions/"Pressure Burst (Recharge 5-6)" ("charges up for a turn and then bursts with force — the eruption is the second-tu [shape fit, no verb match]")
[reskin] signature idea (trait): "While it holds its plates drawn closed and does not move, pressure builds inside the hull; any creature that strikes it in melee in that state feels the seams bite back, and on its next turn the built pressure rages to be released." [trait/on_being_hit/condition] [family: body-reaction] — menu: absorption, bloodied-burst, resonant-body, weapon-lodge (+ shelf: phobia, energy-aura, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, marking-light, undead-fortitude, truth-aura, fear-aura, death-burst)
[reskin] composed candidates on the menu: trait — composed:body-reaction:condition:t0:poisoned, composed:body-reaction:condition:t0:deafened, composed:body-reaction:condition:t1:poisoned, composed:body-reaction:condition:t1:deafened, composed:body-reaction:condition:t2:poisoned, composed:body-reaction:condition:t2:deafened (the body-reaction family's options, built before the call looks)
[reskin] declared mechanic leads the menu: trait — burst: bloodied-burst
[reskin] menu ordered by the idea's stamps: trait — idea fires on_being_hit/does condition; leading: bloodied-burst (on_being_hit/damage), composed:body-reaction:condition:t0:poisoned (on_being_hit/condition), composed:body-reaction:condition:t0:deafened (on_being_hit/condition)
[reskin] keys would have bound: trait — bloodied-burst, death-burst (burst)
[reskin] classification handed to the fit call: shape=save_area often=once_per_fight
[reskin] word match declined by the call: composed:body-reaction:condition:t0:poisoned, composed:body-reaction:condition:t0:deafened, composed:body-reaction:condition:t1:poisoned, composed:body-reaction:condition:t1:deafened, composed:body-reaction:condition:t2:poisoned, composed:body-reaction:condition:t2:deafened, resonant-body, absorption, weapon-lodge, bloodied-fury — the key word does not mean the mechanic here
[reskin] closest refused: trait — "bloodied-burst" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: releases stored pressure in a saving-throw area burst after a turn of )
[reskin] seat answered, but: the call said "While it holds its plates drawn closed and does not move, pressure builds inside the hull; any creature that strikes it " is carried by "Sealed Pressure", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: trait — the call was asked to write a trait for "While it holds its plates drawn closed and does not move, pressure bui" and wrote no row of that kind (refused: "Sealed Pressure" — the call counts 2 mechanics in one row — one row, one mechanic) (it belongs in the description)
[reskin] seat asked again: trait — the first answer was refused ("Sealed Pressure" — the call counts 2 mechanics in one row — one row, one mechanic); asking once more with the reason
[reskin] seat answered, but: the call said "While it holds its plates drawn closed and does not move, pressure builds inside the hull; any creature that strikes it " is carried by "Sealed Pressure", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("releases stored pressure in a saving-throw area burst after a turn of ") and wrote a trait instead: "Sealed Pressure" -> Reactions. *Trigger:* A creature hits the hull with a melee attack while the hull's plates are drawn closed and the hull has not mo
[reskin] authored row numbers: "Sealed Pressure" — the call declared (unanswered) number(s) promised
[reskin] seat landed on the second try: trait — "Sealed Pressure" after ""Sealed Pressure" — the call counts 2 mechanics in one row — one row, one mechan"
[reskin] free signature row: "Sealed Pressure" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] signature authored (trait): no template — the seat wrote it -> Reactions/"Sealed Pressure" ("While it holds its plates drawn closed and does not move, pressure builds inside the hull; any creature that strikes it in melee in that state feels the seams b [authored: the catalog held no shape for it]")
[reskin] sort: "a golem" — not something a row can do (creature kind, belongs at top of sheet)
[reskin] sort: "charges up for a turn" — already on the sheet as "Pressure Burst" (gathers power, erupts next turn)
[reskin] sort: "bursts with force" — already on the sheet as "Pressure Burst" (erupts with Force damage)
[reskin] weapons answered: Slam = none
[reskin] languages by body: a trap-line Construct with no voice in the concept
[reskin] absorption re-keyed: Lightning -> Force (the donor organ obeys the concept energy)
[reskin] immunities stamped for type: Construct -> Force, Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned
[reskin] name-canon stands down: the path answered homebrew on "a golem that charges up for a turn and t" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] free-row budget by card size: CR 7 sits in band 6-9, where print runs 3-5 rows (p20-p90, Multiattack excluded); this card already carries 5 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 0) — "Sealed Pressure" [no template]
[reskin] asked but unanswered: "a golem" asked for once_per_fight and no row binds the clause
[reskin] asked but unanswered: "charges up for a turn" asked for once_per_fight and no row binds the clause
[reskin] asked but unanswered: "bursts with force" asked for once_per_fight and no row binds the clause
[reskin] lint: 0 findings
[reskin] element expressed: Sealed Pressure carries "concussive burst of force" — "The target is pushed up to 15 feet straight away from the hull."
[reskin] audit: [Sealed Pressure: Nothing on the sheet defines a 'p…ll has not moved since the end of its last turn"), Pressure Burst (Recharge 5-6): The hull's plate st…: "its plates cracking apart as pressure builds"), Sealed Pressure: A reaction that hinges on the hul…ll has not moved since the end of its last turn")]
[reskin] audit defect: Reactions/"Sealed Pressure" [model-written] high untrackable — Nothing on the sheet defines a 'plates drawn closed' state or marks when it begins or ends, and whether the hull moved since the end of its last turn is a fact a GM must reconstruct without any on-sheet marker, so the trigger cannot be checked at the table. — Replace the plate-state clause with a condition the GM can read off the current turn (e.g. tied to whether the hull took the Pressure Burst action), and drop the memory-of-last-turn movement requirement. (about: "while the hull's plates are drawn closed and the hull has not moved since the end of its last turn")
[reskin] audit defect: Actions/"Pressure Burst" [catalog] high dead_reference — The hull's plate state governs the Sealed Pressure reaction, but Pressure Burst never says the plates open or when they close again, so the one row that could define the state contradicts its being 'drawn closed'. — State in Pressure Burst that the plates open while gathering and snap shut at the end of the following turn, making plate state readable from the action itself. (about: "its plates cracking apart as pressure builds")
[reskin] audit defect: Reactions/"Sealed Pressure" [model-written] medium other — A reaction that hinges on the hull having stood still is odd for a charging-up burst golem whose signature action encourages it to spend turns building pressure rather than positioning, and it punishes the exact plant-and-charge play the creature is built around. — Key the reaction to the plate state alone (or to being hit while charging) rather than to prior movement. (about: "the hull has not moved since the end of its last turn")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] clause unresolved: "Sealed Pressure" carries "While it holds its plates drawn closed and does not move", which matches no clause on the sheet — no coverage credit by id
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] done: "Pressure Hull" — donor brute-5-juggernaut, CR 7
[reskin] ledger: 2 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 2 mismatch, 0 open; 1 not a row
```

---

## 09-a-storm-spirit-that-gathers-lightning-before-it-

## 09. a storm spirit that gathers lightning before it lets go — CR 6  [TIMED OUT / no save]

**Input:** `a storm spirit that gathers lightning before it lets go`
**Donor:** skirmisher-3-winged -> CR 6 (invented — no printed peer)
**Signature:** —

### Block
```
AC 16
HP ~95
CR 6 (XP 2,300; PB +3)
```

### Trace
```
[path] homebrew — "a storm spirit that gathers lightning before it lets go" (call)
[route] skirmisher-winged type=Elemental mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | caster: the call reads no worked magic in these words | skirmisher-winged: ✓ ("a storm spirit") | skirmisher-winged: no line key in the words — the model's read of its quote
[concept] resolve: archetype=skirmisher type=Elemental typeFrom=the route call themes=elemental/aerial mind=sapient style=winged energy=Lightning mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: banking lightning before releasing it in one forking discharge [behavior] | a body of churning stormcloud and stored charge [body] | the crackling luminous aura that swells as it gathers [aura]
[concept] identity: A storm spirit that banks its own lightning, crackling brighter and louder each round it stays aloft — it opens by wheeling overhead and gathering charge, then releases it as a forking bolt that arcs down onto the densest cluster of foes. Between discharges it swoops on the wing, striking with concentrated barbs of static and peeling away before closing blows can land; once bloodied and finally spent it does not flee but empties itself in one last blinding, thunderclapping detonation and reforms, ragged and flickering, to start again.
[concept] lore: Born where a killing squall stalled over a mountain spire for a season, the spirit believes the sky's charge is its hoard and will not leave a storm-front unspent.
[reskin] mind tier held: INT stays 8 against "ordinary" — the card's 8 is already ordinary
[reskin] mind tier: WIS 12 -> 15 — the call read this creature as capable at CR 6
[reskin] mind tier: CHA 8 -> 18 — the call read this creature as formidable at CR 6
[reskin] donor: skirmisher-3-winged -> CR 6 (invented — no printed peer)
[reskin] seats: action <- "banking lightning before releasing it in one forking discharge" | trait <- "a body of churning stormcloud and stored charge"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] ranged row off: Ranged Attack — this body is not a thrower, a caster, artillery, or a giant, and the concept claims no ranged mode (print: a claw-and-bite body has no ranged row)
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the charger" — the call's own answer (kind), built from the name
[reskin] inline form: "the charger" — the model's own reading of the name
[reskin] save dc derived: DC 14 -> 15 (8 + PB 3 + the sheet's best 4) — no stat on the sheet reached it
[reskin] the sheet's declared ask: burst — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a storm spirit" -> has (descriptive), head | "gathers lightning before it lets go" -> has (mechanical) [asked: buff_self] [askMechanic: escalate]
[reskin] open asks handed to the idea call: "gathers lightning before it lets go" [escalate] (1 descriptive head(s) withheld — the call is shown asks, not the creature)
[harness] at timeout: {"ready":"complete","generating":false,"url":"http://localhost:5173/"}
```

---

## 10-boilvault-sentinel

## 10. Boilvault Sentinel — CR 5

**Input:** `a furnace construct that builds pressure and vents it`
**Donor:** brute-5-juggernaut -> CR 5
**Signature:** library

### Block
```
Boilvault Sentinel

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
10
+0
+0

Skills Athletics +6, Perception +5

Immunities Fire, Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned

Senses darkvision 60 ft.; Passive Perception 15

Languages Understands the languages of its creator but can't speak

CR 5 (XP 1,800; PB +3)

Traits

Fire Absorption. Whenever the sentinel is subjected to Fire damage, it takes no damage and instead regains a number of Hit Points equal to the Fire damage dealt.

Immutable Form. The sentinel can't shape-shift.

Magic Resistance. The sentinel has Advantage on saving throws against spells and other magical effects.

Actions

Multiattack. The sentinel makes two Slam attacks.

Slam. Melee Attack Roll: +6, reach 5 ft. 12 (2d8 + 3) Bludgeoning damage plus 7 (2d6) Fire damage.

Scalding Vent (Recharge 5-6). Dexterity Saving Throw: DC 13, each creature in a 15-foot Cone. Failure: 26 (4d12) Fire damage. Success: Half damage.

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
    at http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796005617723:1441:31
    at callLLM (http://localhost:5173/src/tools/statblock-generator/reskin/generate.mjs?t=1796005617723:3444:24)
    at generateReskin (http://localhost:5173/src/tools/statblock-generator/reskin/generate.mjs?t=1796005617723:6866:29)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796005617723:1360:22)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796005617723:664:5)
[reskin] network retry: Failed to fetch — retrying the call once
[path] homebrew — "a furnace construct that builds pressure and vents it" (call)
[route] brute-juggernaut type=Construct mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-juggernaut: ✓ ("a furnace construct") | brute-juggernaut: no line key in the words — the model's read of its quote
[concept] resolve: archetype=brute type=Construct typeFrom=the route call themes=forged/elemental mind=mindless style=juggernaut energy=Fire mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: pressure building to a violent vent [behavior] | a riveted iron furnace body [body] | vented scalding steam and fire [aura]
[concept] identity: The furnace construct wades into the thick of a fight, its iron belly stoking hotter each round until its seams glow and shriek with trapped pressure. Every second turn it wrenches open a vent and lets the built-up heat scream out as a cone of fire and scalding steam, then slams shut to rebuild. Under pressure it only burns hotter — it never retreats, cracking its own plates apart to vent when the pressure climbs past what its shell can hold.
[concept] lore: Forge-priests poured it to tend the deepest boiler-vaults, and now it strides through the tunnels feeding on any fuel it can crush, building a furnace-debt it must eventually vent or burst.
[reskin] mind tier held: INT stays 6 against "feeble" — the call read this creature as mindless, and the card's 6 is already that dim
[reskin] mind tier: WIS 10 -> 15 — the call read this creature as capable at CR 5
[reskin] mind tier: CHA 4 -> 10 — the call read this creature as ordinary at CR 5
[reskin] donor: brute-5-juggernaut -> CR 5
[reskin] seats: action <- "pressure building to a violent vent" | trait <- "a riveted iron furnace body"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the sentinel" — the call's own answer (kind), built from the name
[reskin] inline form: "the sentinel" — the model's own reading of the name
[reskin] the sheet's declared ask: escalate — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a furnace construct" -> has (descriptive), head | "builds pressure and vents it" -> has (mechanical) [asked: buff_self] [askMechanic: escalate]
[reskin] open asks handed to the idea call: "builds pressure and vents it" [escalate] (1 descriptive head(s) withheld — the call is shown asks, not the creature)
[reskin] idea anchored: action — "The sentinel drags open a glowing seam in its belly and vents a scaldi" answers the GM's "builds pressure and vents it"
[reskin] idea unanchored: trait — "Boilvault's iron shell is riveted around a furnace belly: whenever it " names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 32 of 32 answered; not true of this body: shield-bash, active-toll, random-ray, herd, drain, shell-withdraw, rally, coating, false-appearance, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, uncanny-sense, relic-object, warded-mending, mimicry, gaze-aura, hook-rider, life-drain
[reskin] pick: "builds pressure and vents it" — wind-up (partial); not acted on: called partial, not exact — missing: pressure-building and venting as its own mechanic; wind-up only telegraphs then erupts a one-off bur
[reskin] menu: taste stands down — action answers the GM's "builds pressure and vents it", so role and style do not filter the menu (legality still does); 19 template(s) offered
[reskin] signature idea (action): "The sentinel drags open a glowing seam in its belly and vents a scalding cone of fire and steam. Each creature in the cone must make a Dexterity saving throw, taking Fire damage on a failure and half on a success; until the end of its next turn, the vented sentinel's Slam attacks deal no Fire damage, and its seams reseal as pressure builds again." [action/save/damage] [family: nova] — menu: leap, throw-retrieve, ground-burst, spew, escalating-dread, terror-pulse, push-prone, thrown-burst-seed, wind-up, trample, execute, wail, lure, pacify, slow-bolt, sensory-strike, disarm, curse-debt, reveal (+ shelf: delayed-brand, second-wind, aggro-curse, self-invisibility, focus, rampage, patient-defense, lay-on-hands, feint-slip, answering-strike, riposte, stunning-strike, charge-push, pounce, isolation, charge)
[reskin] composed candidates: none action — the nova family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — escalate: wind-up, execute
[reskin] menu ordered by the idea's stamps: action — idea fires save/does damage; leading: wind-up (save/damage), execute (save/damage), leap (save/damage)
[reskin] keys would have bound: action — wind-up (build)
[reskin] classification handed to the fit call: shape=buff_self
[reskin] word match declined by the call: wind-up, spew — the key word does not mean the mechanic here
[reskin] free signature row: action — "ground-burst" quotes nothing the GM typed and matches no key-table verb, but the call names the element it expresses: "pressure building to a violent vent" — a receipt the trait seat can produce. Earns no clause credit; the homebrew path allows 1 and this is number 1
[reskin] free signature row: "Scalding Vent (Recharge 5-6)" — a whole-round ability the GM never asked for, but the call names the element it expresses: "pressure building to a violent vent". Earns no clause credit; the budget settles on the finished sheet
[reskin] value check: "Scalding Vent (Recharge 5-6)" EV 20.2 vs floor 19.9 (the whole Multiattack (2 attacks)) — dice 18 → 21 (nova budget); priced at the floor: dice 21 → 26
[reskin] signature template: ground-burst -> Actions/"Scalding Vent (Recharge 5-6)" ("The sentinel vents a scalding cone of fire and steam; each creature in the cone  [shape fit, no verb match]")
[reskin] signature idea (trait): "Boilvault's iron shell is riveted around a furnace belly: whenever it is subjected to Fire damage, it regains Hit Points equal to half the damage instead of being harmed, as the heat is swallowed and stoked into pressure." [trait/always/resource] [family: heal] — menu: phobia, energy-aura, noxious-aura, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, marking-light, undead-fortitude, truth-aura, fear-aura, death-burst, kill-denial, evasion, guarded-stance (+ shelf: heated-body, absorption, bloodied-burst, resonant-body, weapon-lodge)
[reskin] composed candidates: none trait — the heal family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: trait — escalate: bloodied-fury, blood-frenzy, berserk
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does resource; leading: bloodied-fury (always/defense), blood-frenzy (always/damage), berserk (always/condition)
[reskin] keys would have bound: trait — heated-body, energy-aura (furnace)
[reskin] classification handed to the fit call: shape=buff_self
[reskin] word match declined by the call: energy-aura, heated-body — the key word does not mean the mechanic here
[reskin] closest refused: trait — "heated-body" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: regain Hit Points equal to half the Fire damage taken instead of being)
[reskin] seat answered, but: the call said "whenever it is subjected to Fire damage, it regains Hit Points equal to half the damage instead of being harmed" is carried by "Furnace Belly", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: trait — the call was asked to write a trait for "Boilvault's iron shell is riveted around a furnace belly: whenever it " and wrote no row of that kind (refused: "Furnace Belly" — heal names no amount or no limit) (it belongs in the description)
[reskin] seat asked again: trait — the first answer was refused ("Furnace Belly" — heal names no amount or no limit); asking once more with the reason
[reskin] seat answered, but: the call said "whenever it is subjected to Fire damage, it regains Hit Points equal to half the damage instead of being harmed" is carried by "Furnace Belly", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: trait — the call was asked to write a trait for "Boilvault's iron shell is riveted around a furnace belly: whenever it " and wrote no row of that kind (refused: "Furnace Belly" — heal names no amount or no limit) (it belongs in the description)
[reskin] seat refused twice: trait — first: "Furnace Belly" — heal names no amount or no limit; second: "Furnace Belly" — heal names no amount or no limit; the seat stays empty
[reskin] closest refused — subject flipped: trait — the call named "heated-body" nearest and judged its subject FLIPPED against the clause (regain Hit Points equal to half the Fire damage taken instead of being); a row that turns the clause around is worse than no row, so the seat stays empty (the critic's §3, homebrew40 2026-11-05)
[reskin] the declared ask's own template lands: trait — the sheet's declared ask is "escalate", the seat that carries it ended with no row, and "bloodied-fury" answers that mechanic and was not declined as a word mismatch (owner's R4)
[reskin] signature miss: trait — "bloodied-fury" quotes nothing the GM typed, matches no key-table verb, and the call named none of this creature's own elements for it: decoration, not a signature
[reskin] sort: "builds pressure and vents it" — needs a row (pressure buildup and venting not yet an ability)
[reskin] repair: 1 clause(s) with no row — "builds pressure and vents it"; one targeted call with the sheet as context
[reskin] authored trait refused: "Pressure Vessel" — a trait is not a save — the save form takes stat, target and effect as fields and the engine renders the sentence. This fires in RESPONSE to something — being hit, damaged or moved — which print writes as a REACTION: answer in "reactions" with a trigger and a response, and put the save in the response's "save" object (${reactionSaveSpec()}); the clause folds to description
[reskin] repair answer: attacks 0, saves 0, traits 0, reactions 0, answered [], unplaced ["description:builds pressure and vents it"]
[reskin] clause answered in prose: "builds pressure and vents it" — the call read the sheet and judged it description, not a row; the words reach the description instead
[reskin] repair: the answer held no rows — the clauses stay unplaced
[reskin] weapons answered: Slam = none
[reskin] languages by body: a trap-line Construct with no voice in the concept
[reskin] absorption re-keyed: Lightning -> Fire (the donor organ obeys the concept energy)
[reskin] element immunity: Fire — the call read this creature's energy as Fire and print gives a body of its element immunity to it (Winter Wolf, Hell Hound, Remorhaz: 8 of 8 immune, 0 resistant); its melee rows stay physical
[reskin] element immunity: Fire (merged into the header write)
[reskin] immunities stamped for type: Construct -> Fire, Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned
[reskin] name-canon stands down: the path answered homebrew on "a furnace construct that builds pressure" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Scalding Vent" [action/save/damage]
[reskin] lint: 0 findings
[reskin] element expressed: Scalding Vent carries "pressure building to a violent vent" — "each creature in a 15-foot Cone"
[reskin] audit: nothing flagged
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] [gap] regain Hit Points equal to half the Fire damage taken instead of being harmed — "Boilvault's iron shell is riveted around a furnace belly: whenever it is subjected to Fire damage, it regains Hit Points equal to half the damage instead of being harmed, as the heat is swallowed and stoked into pressure." — Boilvault Sentinel [seat: trait [trait/always/resource]] (closest offered: heated-body) [effect: resource] [menu: bloodied-fury blood-frenzy berserk phobia pack-tactics death-restoration shielded-mind relentless-pursuit bound marking-light undead-fortitude death-burst kill-denial evasion guarded-stance energy-aura noxious-aura truth-aura fear-aura heated-body resonant-body] [same-cell unoffered: lay-on-hands second-wind volley-order] [same-seat rejected: false-appearance:body-verdict adhesive:body-verdict spider-climb:body-verdict terrain-walk:body-verdict aberrant-ground:body-verdict faultless-tracker:body-verdict web-walker:body-verdict uncanny-sense:body-verdict earth-glide:movement tunneler:movement sealed-body:engine-family relic-object:body-verdict mimicry:body-verdict assassinate:role blurred-form:role] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path homebrew
[reskin] done: "Boilvault Sentinel" — donor brute-5-juggernaut, CR 5
[reskin] ledger: 1 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 1 open (1 never-written)
```

---

## 11-shieldpair-oathkeeper

## 11. Shieldpair Oathkeeper — CR 4

**Input:** `a bodyguard who takes blows meant for the one beside him`
**Donor:** defender-3 -> CR 4
**Signature:** library

### Block
```
Shieldpair Oathkeeper

Medium Humanoid, Lawful Neutral

AC 19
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
11
+0
+0
MOD
SAVE
DEX
11
+0
+0
WIS
15
+2
+4
MOD
SAVE
CON
14
+2
+4
CHA
10
+0
+0

Skills Athletics +6, Perception +4

Senses Passive Perception 14

Languages Common

CR 4 (XP 1,100; PB +2)

Actions

Multiattack. The oathkeeper makes two attacks, using Shortsword or Javelin in any combination.

Shortsword. Melee Attack Roll: +6, reach 5 ft. 14 (3d6 + 4) Piercing damage.

Javelin. Ranged Attack Roll: +6, range 30/120 ft. 14 (3d6 + 4) Piercing damage.

Reactions

Shieldpair Interpose. Trigger: An ally within 5 feet of the oathkeeper is hit by an attack roll. Response: The attack hits the oathkeeper instead, and the oathkeeper has Resistance to the attack's damage.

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
[path] homebrew — "a bodyguard who takes blows meant for the one beside him" (call)
[route] defender type=Humanoid mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | defender: ✓ ("a bodyguard who takes blows meant for th") | defender: key "bodyguard" (class verb)
[concept] resolve: archetype=defender type=Humanoid typeFrom=the route call themes=armed mind=sapient style=— energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: interposing its body and shield for an ally [behavior] | riveted iron harness and tower shield [object] | the oath-bound pair it will not abandon [aura]
[concept] identity: A living soldier who fights as a wall beside another, stepping into the path of every swing aimed at the ally at their shoulder and turning the impact into a counterstrike of shield-rim and short blade. Each round it stays locked to its ward's flank, intercepting blows and shoving back anyone who tries to slip past, and it never breaks off the pair no matter how badly it is cut. Bloodied, it does not flee — it plants harder and lets the wounds pile up, because a bodyguard that steps away has already failed.
[concept] lore: These soldiers are sworn pairs from the shield-cities, bound by oath and drilled until taking a comrade's blow is reflex, and they will hold that post until the ward falls or they do.
[reskin] mind tier held: INT stays 11 against "ordinary" — the card's 11 is already ordinary
[reskin] mind tier: WIS 12 -> 15 — the call read this creature as capable at CR 4
[reskin] mind tier: CHA 14 -> 10 — the call read this creature as ordinary at CR 4
[reskin] donor: defender-3 -> CR 4
[reskin] row gated out: Guard Aura (aura) — the concept did not claim this mechanic
[reskin] seats: action <- "interposing its body and shield for an ally" | trait <- "riveted iron harness and tower shield"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the oathkeeper" — the call's own answer (kind), built from the name; the rules would have said "Shieldpair"
[reskin] inline on stamped rows: "Shieldpair" -> "the oathkeeper" on 0 rows — they were written before the name's form was settled
[reskin] inline form: "the oathkeeper" — the model's own reading of the name
[reskin] save dc derived: DC 13 -> 14 (8 + PB 2 + the sheet's best 4) — no stat on the sheet reached it
[reskin] the sheet's declared ask: retaliate — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a bodyguard" -> has (mechanical) [asked: on_being_hit] [askMechanic: retaliate] | "takes blows meant for the one beside him" -> has (mechanical) [asked: on_being_hit] [askMechanic: retaliate]
[reskin] open asks handed to the idea call: "a bodyguard" [retaliate] · "takes blows meant for the one beside him" [retaliate]
[reskin] idea anchored: action — "When a creature the oathkeeper can see makes an attack roll against it" answers the GM's "a bodyguard"
[reskin] idea unanchored: trait — "The oathkeeper's riveted iron harness and tower shield make it a wall " names none of the 2 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 27 of 27 answered; not true of this body: seal, active-toll, random-ray, herd, shell-withdraw, rally, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, uncanny-sense, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, kill-denial, hook-rider, life-drain
[reskin] pick: "a bodyguard" — none (none); not acted on: no template — missing: being a bodyguard is a role/flavor, not a rules ability any template provides
[reskin] pick: "takes blows meant for the one beside him" — interpose (exact); kept
[reskin] pick tried in a seat: trait — "takes blows meant for the one beside him" -> interpose
[reskin] menu: taste stands down — action answers the GM's "a bodyguard", so role and style do not filter the menu (legality still does); 3 template(s) offered
[reskin] signature idea (action): "When a creature the oathkeeper can see makes an attack roll against its sworn ward, the oathkeeper can thrust its shield arm across the blow's path, imposing Disadvantage on that attack roll; if the attack still hits, the oathkeeper takes the damage instead of the ward and may immediately make one Shortsword attack against the attacker as part of the same reaction." [reaction/on_being_hit/damage] [family: sentinel] — menu: snap-shot, riposte, answering-strike (+ shelf: throw-retrieve, shield-bash, ground-burst, terror-pulse, slow-bolt, disarm, push-prone, curse-debt, reveal, wind-up, execute, lure, pacify, escalating-dread, sensory-strike, thrown-burst-seed, delayed-brand, patient-defense, lay-on-hands, second-wind, aggro-curse, self-invisibility, rampage, focus, feint-slip, charge-push, affliction, contagion, pounce, isolation, bolt-restrain, bolt-drag, bolt-mark, charge)
[reskin] composed candidates: none action — the sentinel family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — retaliate: snap-shot, riposte, answering-strike
[reskin] menu ordered by the idea's stamps: action — idea fires on_being_hit/does damage; leading: snap-shot (on_being_hit/damage), riposte (on_being_hit/damage), answering-strike (on_being_hit/damage)
[reskin] keys would have bound: action — disarm (take)
[reskin] word match declined by the call: snap-shot, riposte, answering-strike, aggro-curse — the key word does not mean the mechanic here
[reskin] closest refused: action — "riposte" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: redirects the attack against the ward onto itself and imposes Disadvan)
[reskin] authored row answers the GM: action — "Sworn Ward's Shield" was written for "a bodyguard", so it is NOT a free row and never competes for the free-row slot; the card ceiling still governs it
[reskin] seat authored the row: action — the call refused every template for no_fit ("redirects the attack against the ward onto itself and imposes Disadvan") and wrote a reaction instead: "Sworn Ward's Shield" -> Reactions. *Trigger:* A creature the oathkeeper can see makes an attack roll against its sworn ward. *Response:* The oathkeeper thr
[reskin] authored row numbers: "Sworn Ward's Shield" — the call declared 0 number(s) promised
[reskin] value check: "Sworn Ward's Shield" EV 13.3 vs floor 2.3 (a reaction (free)) — worth the trade
[reskin] signature authored: no template — the seat wrote it -> Reactions/"Sworn Ward's Shield" ("When a creature the oathkeeper can see makes an attack roll against its sworn ward, the oathkeeper can thrust its shield arm across the blow's path, imposing Di [authored: the catalog held no shape for it]")
[reskin] signature idea (trait): "takes blows meant for the one beside him" [reaction/on_being_hit/defense] — menu: interpose
[reskin] declared mechanic leads the menu: trait — retaliate: interpose
[reskin] menu ordered by the idea's stamps: trait — idea fires on_being_hit/does defense; leading: interpose (on_being_hit/defense)
[reskin] keys would have bound: trait — interpose (bodyguard)
[reskin] classification handed to the fit call: mechanic=retaliate when=on_being_hit
[reskin] pick accepted by the template step: trait — "takes blows meant for the one beside him" -> interpose as "Shieldpair Interpose" (Reactions)
[reskin] picked from the catalog: trait — "takes blows meant for the one beside him" -> interpose as "Shieldpair Interpose" (Reactions)
[reskin] slot yields: reaction — the chassis's "Sworn Ward's Shield" leaves; "Shieldpair Interpose" holds the slot
[reskin] signature template (trait): interpose -> Reactions/"Shieldpair Interpose" ("takes blows meant for the one beside him — an ally within 5 feet is hit, and the [verb: bodyguard:concept]")
[reskin] sort: "a bodyguard" — not something a row can do (creature's role/story, not a table ability)
[reskin] weapons answered: Shortsword = shortsword; Javelin = javelin
[reskin] weapon dice follow the weapon: "Shortsword" is a shortsword (d6) — "13 (2d8 + 4)" becomes "14 (3d6 + 4)", print's rule of keeping the die and scaling the count
[reskin] weapon dice follow the weapon: "Javelin" is a javelin (d6) — "13 (2d8 + 4)" becomes "14 (3d6 + 4)", print's rule of keeping the die and scaling the count
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] name-canon stands down: the path answered homebrew on "a bodyguard who takes blows meant for th" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] asked but unanswered: "a bodyguard" asked for on_being_hit and no row binds the clause
[reskin] ask vs row ok: "takes blows meant for the one beside him" -> "Shieldpair Interpose" — trigger on_being_hit
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] audit: [Shieldpair Interpose: The trigger reverses the out…eet of the oathkeeper is hit by an attack roll.")]
[reskin] audit defect: Reactions/"Shieldpair Interpose" [catalog] high open_ended — The trigger reverses the outcome of an attack that already hit, but gives no way to determine whether the attack's roll would still hit the oathkeeper's AC or whether riders (poison, grapple, forced movement on hit) carry over — the GM must improvise an entire resolution not written in the entry. — State that the attack is rerolled against the oathkeeper's AC (or that it simply misses the ally and hits the oathkeeper regardless), and state whether on-hit riders apply. (about: "An ally within 5 feet of the oathkeeper is hit by an attack roll.")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] done: "Shieldpair Oathkeeper" — donor defender-3, CR 4
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open; 1 not a row
(enrichment did not settle within 20s — moving on)
```

---

## 12-iron-intercessor

## 12. Iron Intercessor — CR 6

**Input:** `a shield construct that steps in front of its master`
**Donor:** defender-3-warden -> CR 6 (invented — no printed peer)
**Signature:** library

### Block
```
Iron Intercessor

Medium Construct, Lawful Neutral

AC 16
Initiative -1 (9)

HP 117 (18d8 + 36)

Speed 30 ft.

MOD
SAVE
STR
18
+4
+4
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
+5
CHA
10
+0
+0

Skills Perception +5

Immunities Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned

Senses blindsight 30 ft.; Passive Perception 15

Languages Common

CR 6 (XP 2,300; PB +3)

Traits

Forge of the Passing Bolt. When a ranged attack or a spell targets a creature within the iron intercessor's reach, the iron intercessor becomes the target of that attack or spell instead, and it cannot choose to allow this.

Regeneration. The iron intercessor regains 5 Hit Points at the start of each of its turns if it has at least 1 Hit Point.

Actions

Multiattack. The iron intercessor makes two Bulwark Slam attacks.

Bulwark Slam. Melee Attack Roll: +7, reach 5 ft. 8 (1d8 + 4) Bludgeoning damage plus 7 (2d6) Force damage.

Warding Oath (2/Day). The iron intercessor targets itself or one creature it can see within 60 feet. The target gains 17 (5d6) Temporary Hit Points, and its AC increases by 2 until the end of the iron intercessor's next turn.

Reactions

Interposing Bulwark. Trigger: An ally within 5 feet of the iron intercessor is hit by an attack roll. Response: The attack hits the iron intercessor instead, and the iron intercessor has Resistance to the attack's damage.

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
    at saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796005617723:1762:30)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796005617723:1587:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796005617723:664:5)
!! [ENRICHMENT] Failed to enrich Shieldpair Oathkeeper: TypeError: Failed to fetch
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs:246:26)
    at enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs:303:26)
    at saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796005617723:1762:30)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796005617723:1587:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796005617723:664:5)
[path] homebrew — "a shield construct that steps in front of its master" (call)
[route] defender-warden type=Construct mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | defender-warden: ✓ ("a shield construct that steps in front o") | defender-warden: no line key in the words — the model's read of its quote
[concept] resolve: archetype=defender type=Construct typeFrom=the route call themes=forged/armed mind=sapient style=warden energy=Force mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: interposing itself between master and threat [behavior] | a slab-bodied iron shield-frame [body] | the bound charge it will die for [aura]
[concept] identity: The shield construct opens a fight by interposing itself bodily between its master and the nearest threat, taking up a braced stance that invites blows onto its own iron face. Every round after that it shadows its charge, slamming its slab-like body into anything that closes and bodily shoving enemies off its master's flanks, never ranging more than a stride from the one it guards. It is absolutely single-minded: it never flees, never negotiates, and will stand taking hits until its frame is scrap metal, because the ward it was forged around is the only thought it has.
[concept] lore: Hammered from a single iron plate and bound with a dying guard's oath, a shield construct is made to be the blow its master does not take, and it wants nothing more than to earn that death in their place.
[reskin] mind tier held: INT stays 6 against "feeble" — the card's 6 is already feeble
[reskin] mind tier: WIS 12 -> 15 — the call read this creature as capable at CR 6
[reskin] mind tier: CHA 5 -> 10 — the call read this creature as ordinary at CR 6
[reskin] donor: defender-3-warden -> CR 6 (invented — no printed peer)
[reskin] seats: action <- "interposing itself between master and threat" | trait <- "a slab-bodied iron shield-frame"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the iron intercessor" — the call's own answer (kind), built from the name
[reskin] inline form: "the iron intercessor" — the model's own reading of the name
[reskin] save dc derived: DC 14 -> 15 (8 + PB 3 + the sheet's best 4) — no stat on the sheet reached it
[reskin] the sheet's declared ask: none — the route call named no mechanic
[reskin] lacks asked: nothing taken away
[reskin] lacks refused: "never negotiates" quotes nothing the user typed
[reskin] clauses: "a shield construct" -> has (mechanical) | "steps in front of its master" -> has (mechanical) [asked: movement] [askMechanic: harden]
[reskin] open asks handed to the idea call: "a shield construct" · "steps in front of its master" [harden]
[reskin] idea anchored: action — "As part of its attack, the iron intercessor may force itself between i" answers the GM's "steps in front of its master"
[reskin] idea unanchored: trait — "The iron intercessor's slab of a body is forged to catch what is aimed" names none of the 2 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 31 of 31 answered; not true of this body: seal, active-toll, random-ray, herd, shell-withdraw, rally, heated-body, false-appearance, absorption, bloodied-burst, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, relic-object, mimicry, gaze-aura, kill-denial, hook-rider, life-drain
[reskin] pick: "a shield construct" — none (none); not acted on: no template — missing: no template makes a creature a shield construct; Warding Oath already wards, but nothing gives it a 
[reskin] pick: "steps in front of its master" — interpose (exact); kept
[reskin] pick tried in a seat: action — "steps in front of its master" -> interpose
[reskin] signature idea (action): "steps in front of its master" [reaction/on_being_hit/defense] — menu: interpose
[reskin] lead by this seat's own clause: action — "harden" from the clause this seat serves, not the sheet's "none"
[reskin] menu ordered by the idea's stamps: action — idea fires on_being_hit/does defense; leading: interpose (on_being_hit/defense)
[reskin] keys would have bound: action — interpose (shields)
[reskin] classification handed to the fit call: mechanic=harden shape=movement
[reskin] pick accepted by the template step: action — "steps in front of its master" -> interpose as "Interposing Bulwark" (Reactions)
[reskin] picked from the catalog: action — "steps in front of its master" -> interpose as "Interposing Bulwark" (Reactions)
[reskin] value check: "Interposing Bulwark" EV 0 vs floor 0 (a reaction (free)) — worth the trade
[reskin] signature template: interpose -> Reactions/"Interposing Bulwark" ("steps in front of its master — the attack strikes the construct instead, and it  [verb: shields:concept]")
[reskin] keys spent by the action: shields
[reskin] trait gated by AC: "guarded-stance" is off the menu — AC 16 already beats print's 15 at CR 6, and print ships no persistent Disadvantage-to-be-hit trait (0 of 329)
[reskin] menu pruned: trait — guarded-stance (the sheet cannot render them)
[reskin] signature idea (trait): "The iron intercessor's slab of a body is forged to catch what is aimed past it: ranged attacks and spells that target a creature within its reach pass through it first, and it interposes itself, becoming the target instead. It cannot choose to allow this." [trait/always/defense] [family: payoff] — menu: phobia, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, sealed-body, warded-mending, guarded-stance, undead-fortitude, truth-aura, fear-aura, evasion (+ shelf: resonant-body, weapon-lodge)
[reskin] composed candidates: none trait — the payoff family composes a rider and this is the trait seat
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does defense; leading: bloodied-fury (always/defense), death-restoration (always/defense), shielded-mind (always/defense)
[reskin] classification handed to the fit call: shape=movement
[reskin] word match declined by the call: bound, warded-mending, pack-tactics — the key word does not mean the mechanic here
[reskin] closest refused: trait — "guarded-stance" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: redirects a ranged attack or spell aimed at a covered ally so the cons)
[reskin] seat answered, but: the call said "The iron intercessor's slab of a body is forged to catch what is aimed past it: ranged attacks and spells that target a " is carried by "Forge of the Passing Bolt", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("redirects a ranged attack or spell aimed at a covered ally so the cons") and wrote a trait instead: "Forge of the Passing Bolt" -> Traits. When a ranged attack or a spell targets a creature within the iron intercessor's reach, the iron intercessor becomes the
[reskin] authored row numbers: "Forge of the Passing Bolt" — the call declared 0 number(s) promised
[reskin] seat default withheld: warden owes interpose by print, and the sheet still has 2 unanswered ask(s) of the GM's own — print carries zero traits on 126 of 329 blocks, so the slot stays empty rather than shipping shape-picked filler
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Forge of the Passing Bolt" ("The iron intercessor's slab of a body is forged to catch what is aimed past it: ranged attacks and spells that target a creature within its reach pass through i [authored: the catalog held no shape for it]")
[reskin] sort: "a shield construct" — not something a row can do (creature kind/description, belongs in the stat block header)
[reskin] weapons answered: Bulwark Slam = none
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] immunities stamped for type: Construct -> Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned
[reskin] name-canon stands down: the path answered homebrew on "a shield construct that steps in front o" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Forge of the Passing Bolt" [no template]
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] element expressed: Forge of the Passing Bolt carries "interposing itself between master and threat" — "the iron intercessor becomes the target of that attack or spell instead"
[reskin] audit: [Forge of the Passing Bolt: The trigger references … a creature within the iron intercessor's reach"), Forge of the Passing Bolt: The name and the GM's a… a creature within the iron intercessor's reach"), Forge of the Passing Bolt: This clause is a payloa…wn. (about: "and it cannot choose to allow this")]
[reskin] audit defect: Traits/"Forge of the Passing Bolt" [model-written] high untrackable — The trigger references the intercessor's reach but gives no reach value (its only reach is on a melee attack, and the trait does not say which space or range it protects), and 'cannot choose to allow this' leaves the GM no way to tell whether the construct can decline — the whole redirect has no defined area, range, or end. — State a concrete range (e.g. 'within 5 feet of the iron intercessor') and remove or define the opt-in clause so the trigger is checkable. (about: "When a ranged attack or a spell targets a creature within the iron intercessor's reach")
[reskin] audit defect: Traits/"Forge of the Passing Bolt" [model-written] medium undelivered — The name and the GM's ask promise stepping in front of its master, but the rule protects ANY creature and does not single out an ally or master — nothing in the text expresses the bodyguard relationship the row was written for. — Restrict the protection to an ally (or the designated master) rather than any creature. (about: "targets a creature within the iron intercessor's reach")
[reskin] audit defect: Traits/"Forge of the Passing Bolt" [model-written] low other — This clause is a payload dead end: it mandates that the creature cannot decline, which only matters if declining were ever possible — as written it removes a choice nothing else grants, so the clause carries no rule. — Delete the clause; the redirect stands on its own. (about: "and it cannot choose to allow this")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] clause unresolved: "Forge of the Passing Bolt" carries "The iron intercessor's slab of a body is forged to catch", which matches no clause on the sheet — no coverage credit by id
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] done: "Iron Intercessor" — donor defender-3-warden, CR 6
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open; 1 not a row
(enrichment did not settle within 20s — moving on)
```


---

# Re-run alone: sheet 09

---

## 01-lumeneth-the-gathering

## 01. Lumeneth the Gathering — CR 6

**Input:** `a storm spirit that gathers lightning before it lets go`
**Donor:** brute-5-juggernaut -> CR 6
**Signature:** library

### Block
```
Lumeneth the Gathering

Medium Elemental, Neutral

AC 14
Initiative -1 (9)

HP 105 (14d8 + 42)

Speed 30 ft., Fly 30 ft. (hover)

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
+6
CHA
18
+4
+4

Skills Athletics +7, Perception +5

Immunities Lightning, Poison; Exhaustion, Poisoned

Senses darkvision 60 ft.; Passive Perception 15

Languages Primordial

CR 6 (XP 2,300; PB +3)

Traits

Lightning Absorption. Whenever Lumeneth is subjected to Lightning damage, it takes no damage and instead regains a number of Hit Points equal to the Lightning damage dealt.

Magic Resistance. Lumeneth has Advantage on saving throws against spells and other magical effects.

Actions

Multiattack. Lumeneth makes two Arc attacks.

Arc. Melee Attack Roll: +7, reach 5 ft. 22 (4d8 + 4) Lightning damage.

Gathered Discharge (Recharge 5-6). Lumeneth begins gathering destructive power, its whole frame tensing. At the end of its next turn, the power erupts. Dexterity Saving Throw: DC 14, each creature in a 20-foot Emanation originating from Lumeneth. Failure: 31 (9d6) Lightning damage. Success: Half damage.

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
[path] homebrew — "a storm spirit that gathers lightning before it lets go" (call)
[route] brute-juggernaut type=Elemental mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-juggernaut: ✓ ("a storm spirit") | brute-juggernaut: no line key in the words — the model's read of its quote
[concept] resolve: archetype=brute type=Elemental typeFrom=the route call themes=elemental/aerial mind=sapient style=juggernaut energy=Lightning mix=energy identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: gathering lightning before releasing it [behavior] | the churning storm-skin body [body] | the ruinous discharging surge [aura]
[concept] identity: The storm spirit circles at a distance, hauling arcs of lightning into itself until its storm-skin glows and thrums — then it closes and lets go, dumping the whole accumulated charge in one ruinous discharge. Between surges it drifts and looses smaller bolts to keep the pressure on, always judging the moment to spend its gathered violence. Under attack it refuses to be rushed, hoarding its charge even while breaking, and only flees if it has spent everything and has nothing left to give.
[concept] lore: Born where a great storm's fury pooled and curdled over broken ground, it hungers for the moment of release — drifting through thunderheads and ruined spires, gathering every spark it can hold until something worthy stands in its path.
[reskin] mind tier: INT 6 -> 10 — the call read this creature as ordinary at CR 6
[reskin] mind tier: WIS 10 -> 15 — the call read this creature as capable at CR 6
[reskin] mind tier: CHA 4 -> 18 — the call read this creature as formidable at CR 6
[reskin] donor: brute-5-juggernaut -> CR 6
[reskin] seats: action <- "gathering lightning before releasing it" | trait <- "the churning storm-skin body"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] name_element answered: Lumeneth = imagery
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "Lumeneth" — the call's own answer (person), built from the name
[reskin] inline form: "Lumeneth" — the model's own reading of the name
[reskin] the sheet's declared ask: burst — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a storm spirit" -> has (descriptive), head | "gathers lightning before it lets go" -> has (mechanical) [asked: buff_self]
[reskin] open asks handed to the idea call: "gathers lightning before it lets go" (1 descriptive head(s) withheld — the call is shown asks, not the creature)
[reskin] idea anchored: action — "Lumeneth can spend its gathered charge as a single discharge: a pulse " answers the GM's "gathers lightning before it lets go"
[reskin] idea unanchored: trait — "Lumeneth's storm-skin churns and pulls stray sparks from the air — whe" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 32 of 32 answered; not true of this body: shield-bash, random-ray, spew, herd, drain, shell-withdraw, rally, coating, heated-body, false-appearance, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, noxious-aura, uncanny-sense, relic-object, warded-mending, mimicry, gaze-aura, kill-denial, hook-rider, life-drain
[reskin] pick: "gathers lightning before it lets go" — wind-up (partial); not acted on: called partial, not exact — missing: wind-up telegraphs a gathering and then bursts area damage; the GM's storm spirit gathers lightning 
[reskin] menu: taste stands down — action answers the GM's "gathers lightning before it lets go", so role and style do not filter the menu (legality still does); 14 template(s) offered
[reskin] signature idea (action): "Lumeneth can spend its gathered charge as a single discharge: a pulse of lightning erupts from its storm-skin in a sphere centered on itself, and the creature chooses any number of creatures in that sphere to be caught, expanding further under the open sky and contracting where the air is boxed in." [action/save/damage] [family: nova] — menu: active-toll, ground-burst, escalating-dread, terror-pulse, push-prone, wind-up, execute, lure, pacify, slow-bolt, sensory-strike, disarm, curse-debt, reveal (+ shelf: throw-retrieve, thrown-burst-seed, thrown-burst, delayed-brand, second-wind, aggro-curse, self-invisibility, focus, rampage, patient-defense, lay-on-hands, feint-slip, answering-strike, riposte, stunning-strike, charge-push, pounce, isolation, charge)
[reskin] composed candidates: none action — the nova family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — burst: active-toll, ground-burst
[reskin] menu ordered by the idea's stamps: action — idea fires save/does damage; leading: active-toll (save/damage), ground-burst (save/damage), wind-up (save/damage)
[reskin] keys would have bound: action — wind-up (gather, gathering, storm)
[reskin] classification handed to the fit call: shape=buff_self
[reskin] word match declined by the call: active-toll, ground-burst, reveal, charge — the key word does not mean the mechanic here
[reskin] value check: "Gathered Discharge (Recharge 5-6)" EV 24 vs floor 23.2 (the whole Multiattack (2 attacks)) — priced at the floor: dice 24 → 31
[reskin] signature template: wind-up -> Actions/"Gathered Discharge (Recharge 5-6)" ("gathers lightning before it lets go — a delayed discharge that erupts at the end [verb: gather:concept, gathering:concept, storm:concept]")
[reskin] keys spent by the action: gather, gathering, storm
[reskin] signature idea (trait): "Lumeneth's …-skin churns and pulls stray sparks from the air — whenever it starts its turn with no charge gathered (as struck by a hostile effect that grounded or spent it), it gathers instantly, its skin flaring so that light-marked foes know they are being measured." [trait/start_of_turn/resource] [family: payoff] — menu: phobia, energy-aura, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, marking-light, undead-fortitude, truth-aura, fear-aura, death-burst, evasion, guarded-stance (+ shelf: absorption, bloodied-burst, resonant-body, weapon-lodge)
[reskin] verb gate stands down: trait — no template shares a verb, but a template declaring the mechanic the GM asked for (burst): death-burst, bloodied-burst; the declared data is the warrant and the call is worth making
[reskin] composed candidates: none trait — the payoff family composes a rider and this is the trait seat
[reskin] declared mechanic leads the menu: trait — burst: death-burst
[reskin] menu ordered by the idea's stamps: trait — idea fires start_of_turn/does resource; leading: death-burst (always/damage), energy-aura (start_of_turn/damage), truth-aura (start_of_turn/condition)
[reskin] classification handed to the fit call: shape=buff_self
[reskin] word match declined by the call: energy-aura, bloodied-fury, guarded-stance, berserk, death-restoration — the key word does not mean the mechanic here
[reskin] closest refused: trait — "energy-aura" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: regains a charge at the start of its turn when it has none, instead of)
[reskin] clause already answered: "gathers lightning before it lets go" is carried by "Gathered Discharge" — the seat read the sheet and declined to write a second row for it
[reskin] seat authored the row: trait — the call refused every template for no_fit ("regains a charge at the start of its turn when it has none, instead of") and wrote a trait instead: "Gathered Discharge" -> Traits. If Lumeneth starts its turn with no charge gathered (after a hostile effect grounded or spent it), Lumeneth regains its 
[reskin] authored row numbers: "Gathered Discharge" — the call declared 0 number(s) promised
[reskin] free signature row: "Gathered Discharge" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] trait declined — the name is taken: "Gathered Discharge" already names a row on this sheet and there is no other name for it (it carries no template name); the engine will not mint one, so the row leaves and the fallback stands in
[reskin] weapons answered: Arc = none
[reskin] trait stripped: Traits/Immutable Form — a golem's trait on a Elemental
[reskin] languages by mind: "None" -> "Primordial" (sapient)
[reskin] element immunity: Lightning — the call read this creature's energy as Lightning and print gives a body of its element immunity to it (Winter Wolf, Hell Hound, Remorhaz: 8 of 8 immune, 0 resistant); its melee rows stay physical
[reskin] element immunity: Lightning (merged into the header write)
[reskin] immunities stamped for type: Elemental -> Lightning, Poison; Exhaustion, Poisoned
[reskin] name-canon stands down: the path answered homebrew on "a storm spirit that gathers lightning be" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] lint: 0 findings
audit finding below confidence gate: Gathered Discharge (Recharge 5-6) The charge takes a full round to build while the discharge then bursts from the creature's own body, but nothing in the block tells the GM or players what the charging state looks or does mechanically, leaving a turn of unstated fiction that the table must improvise around.
[reskin] audit: [Gathered Discharge (Recharge 5-6): The charge has …"At the end of its next turn, the power erupts.")]
[reskin] audit defect: Actions/"Gathered Discharge" [catalog] medium other — The charge has no in-between state and no way for anyone to break, interrupt, or mitigate it before it fires, so the only legal response to a telegraphed build-up is to walk away — there is no counterplay to the gathering itself, which is the creature's whole identity. — Give the gathering state a defined, breakable condition (e.g. a stated way to disrupt the charge or that the creature is visibly vulnerable until the discharge) so targets and the GM have a rules-legal response window. (about: "At the end of its next turn, the power erupts.")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] done: "Lumeneth the Gathering" — donor brute-5-juggernaut, CR 6
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
```


---

# Re-run alone: sheet 02 (second re-run)

---

## 01-drowned-promise

## 01. Drowned Promise — CR 3

**Input:** `a marsh light that lures travellers off the path`
**Donor:** lurker-2 -> CR 3
**Signature:** library

### Block
```
Drowned Promise

Tiny Fey, Neutral Evil

AC 14
Initiative +3 (13)

HP 40 (9d4 + 18)

Speed 30 ft., Fly 30 ft. (hover)

MOD
SAVE
STR
12
+1
+1
INT
11
+0
+0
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
14
+2
+2
CHA
18
+4
+4

Skills Perception +4, Stealth +7

Senses darkvision 120 ft.; Passive Perception 14

Languages Common

CR 3 (XP 700; PB +2)

Traits

Lost Lantern Glow. Wisdom Saving Throw: DC 12, any creature that starts its turn in a 10-foot Emanation originating from the drowned promise. Failure: The target has the Charmed condition until the start of its next turn. Success: The target is immune to this drowned promise's Lost Lantern Glow for 24 hours.

Actions

Multiattack. The drowned promise makes two Glare attacks. It can replace one attack with a use of Guttering Allure.

Glare. Melee Attack Roll: +5 (with Advantage during the first round of each combat), reach 5 ft. 12 (2d8 + 3) Radiant damage.

Guttering Allure. Wisdom Saving Throw: DC 12, one creature within 60 feet that can see or hear the drowned promise. Failure: The target has the Charmed condition until the end of its next turn. While Charmed this way, if the target is more than 5 feet from the drowned promise, the target moves on its turn toward the drowned promise by the most direct route, trying to get within 5 feet of the drowned promise. It doesn't avoid Opportunity Attacks; however, before moving into damaging terrain and whenever it takes damage from a source other than the drowned promise, the target repeats the save, ending the effect on itself on a success.

Bonus Actions

Umbral Step. While in Dim Light or Darkness, the drowned promise takes the Hide action.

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
[path] homebrew — "a marsh light that lures travellers off the path" (call)
[route] lurker type=Fey mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | caster-binder: the call reads no worked magic in these words | lurker: ✓ ("a marsh light that lures travellers off ") | lurker: no line key in the words — the model's read of its quote
[concept] name: provided_name rejected — "a marsh light that lures travellers off …" is the description, not a name
[concept] resolve: archetype=lurker type=Fey typeFrom=the route call themes=beguiling/fey mind=sapient style=— energy=Radiant mix=energy identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: luring travellers off the path [behavior] | a floating body of cold marsh-light [body] | the false safe-glow at the edge of sight [aura]
[concept] identity: A drifting mote of living marsh-light, it hovers ahead of a traveller at the edge of sight, mimicking the safe path's glow until their feet leave the trail. Once they are mired in the fen it strikes from the unlit dark, flaring to blind and bleeding a searing white glare through a body of pure light, then dims and slips back out of sight to shadow them again. It is patient and playful in a cold fey way, never killing outright what it can lead deeper into the bog, and it only draws fully close when its prey is too exhausted to flee.
[concept] lore: A will-o'-wisp born from a drowned promise — every traveller it lures into the marsh feeds the light it was made from, and it will never let a soul leave the fen it died in.
[reskin] mind tier held: INT stays 11 against "ordinary" — the card's 11 is already ordinary
[reskin] mind tier: WIS 12 -> 15 — the call read this creature as capable at CR 3
[reskin] mind tier: CHA 12 -> 18 — the call read this creature as formidable at CR 3
[reskin] donor: lurker-2 -> CR 3
[reskin] row gated out: Teleport (teleport) — the concept did not claim this mechanic
[reskin] seats: action <- "luring travellers off the path" | trait <- "a floating body of cold marsh-light"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the drowned promise" — the call's own answer (kind), built from the name; the rules would have said "Promise"
[reskin] inline on stamped rows: "Promise" -> "the drowned promise" on 0 rows — they were written before the name's form was settled
[reskin] inline form: "the drowned promise" — the model's own reading of the name
[reskin] the sheet's declared ask: charm — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] the clause is its own quote: trigger "at_will" stands on "a marsh light" — the call offered no separate quote and needs none (1b)
[reskin] the clause is its own quote: trigger "at_will" stands on "lures travellers off the path" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "a marsh light" -> has (mechanical) [asked: at_will/save_single] [askMechanic: charm] | "lures travellers off the path" -> has (mechanical) [asked: at_will/save_single] [askMechanic: charm]
[reskin] open asks handed to the idea call: "a marsh light" [charm] · "lures travellers off the path" [charm]
[reskin] idea anchored: action — "Guttering Allure. One creature within range that can see the drowned p" answers the GM's "a marsh light"
[reskin] idea unanchored: trait — "It is a cold marsh-light made to be followed. A creature that starts i" names none of the 2 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 38 of 38 answered; not true of this body: seal, wail, active-toll, random-ray, spew, snare-bolt, drain, zone-seed, blighted-ground, blink, shell-withdraw, coating, phase-slip, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, aberrant-ground, faultless-tracker, web-walker, noxious-aura, uncanny-sense, relic-object, warded-mending, mimicry, gaze-aura, death-burst, kill-denial, hook-rider, life-drain
[reskin] pick: "a marsh light" — none (none); not acted on: no template — missing: being a marsh light / glowing light source is not any template's text; marking-light only affects cr
[reskin] pick: "lures travellers off the path" — lure (exact); kept
[reskin] pick not tried: "lures travellers off the path" -> lure: every seat that could carry it answers a different request
[reskin] menu: taste stands down — action answers the GM's "a marsh light", so role and style do not filter the menu (legality still does); 16 template(s) offered
[reskin] signature idea (action): "Guttering Allure. One creature within range that can see the drowned promise must succeed on a Wisdom saving throw or be charmed until the end of its next turn; while charmed, it must move at least half its speed toward the promise on each of its turns and cannot take the Disengage action." [action/save/condition] [family: mark] — menu: gaze-single, execute, lure, ground-burst, pacify, escalating-dread, terror-pulse, slow-bolt, sensory-strike, zone, disarm, push-prone, thrown-burst-seed, curse-debt, reveal, wind-up (+ shelf: delayed-brand, patient-defense, self-invisibility, focus, feint-slip, rampage, lay-on-hands, second-wind, aggro-curse, riposte, answering-strike, charge-push, pounce, isolation, charge)
[reskin] composed candidates: none action — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — charm: lure, pacify
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: lure (save/condition), pacify (save/condition), gaze-single (save/condition)
[reskin] keys would have bound: action — lure (lure, light)
[reskin] classification handed to the fit call: shape=save_single when=at_will
[reskin] word match declined by the call: gaze-single, escalating-dread, terror-pulse, pacify, sensory-strike, slow-bolt — the key word does not mean the mechanic here
[reskin] value check: "Guttering Allure" EV 6.6 vs floor 6.2 (one attack of 2) — worth the trade
[reskin] signature template: lure -> Actions/"Guttering Allure" ("a marsh light that draws travellers toward it and off the path — the Charmed tar [verb: lure:concept, light:concept]")
[reskin] keys spent by the action: lure
[reskin] signature idea (trait): "It is a cold marsh-light made to be followed. A creature that starts its turn within the drowned promise's bright glow is drawn after it, and the marsh itself seems to help — the promise's light never reveals the edge of the path, only the promise itself." [trait/always/movement] [family: zone] — menu: phobia, terrain-walk, energy-aura, bloodied-fury, blood-frenzy, pack-tactics, shielded-mind, evasion, relentless-pursuit, bound, marking-light, undead-fortitude, truth-aura, fear-aura, assassinate, blurred-form
[reskin] composed candidates on the menu: trait — composed:zone:terrain (the zone family's options, built before the call looks)
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does movement; leading: terrain-walk (always/movement), relentless-pursuit (always/movement), bound (always/movement)
[reskin] keys would have bound: trait — terrain-walk (marsh)
[reskin] classification handed to the fit call: shape=save_single when=at_will
[reskin] word match declined by the call: terrain-walk, relentless-pursuit, bound, composed:zone:terrain, fear-aura — the key word does not mean the mechanic here
[reskin] closest refused: trait — "fear-aura" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: at-will save that forces the target to follow the creature's glow and )
[reskin] seat answered, but: the call said "A creature that starts its turn within the drowned promise's bright glow is drawn after it, and the marsh itself seems t" is carried by "Lost Lantern Glow", and no such row is on this sheet — the clause stays open
[reskin] aura written from print's own form: "Lost Lantern Glow" — a 10-foot Emanation, Charmed until the start of the target's next turn, with print's immunity line (the Ghast's Stench)
[reskin] free signature row: "Lost Lantern Glow" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] trait declined — the name is taken: "Lost Lantern Glow" already names a row on this sheet and there is no other name for it (it carries no template name); the engine will not mint one, so the row leaves and the fallback stands in
[reskin] sort: "a marsh light" — not something a row can do (creature description/appearance)
[reskin] sort: "lures travellers off the path" — needs a row (luring ability not covered)
[reskin] repair: 1 clause(s) with no row — "lures travellers off the path"; one targeted call with the sheet as context
[reskin] authored trait refused: "Siren's Beckoning" — a trait is not a save — the save form takes stat, target and effect as fields and the engine renders the sentence; the clause folds to description
[reskin] repair answer: attacks 0, saves 0, traits 0, reactions 0, answered [], unplaced ["description:lures travellers off the path"]
[reskin] clause answered in prose: "lures travellers off the path" — the call read the sheet and judged it description, not a row; the words reach the description instead
[reskin] repair: the answer held no rows — the clauses stay unplaced
[reskin] weapons answered: Glare = none
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] name-canon stands down: the path answered homebrew on "a marsh light that lures travellers off " and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] multiattack replacement clause: It can replace one attack with a use of Guttering Allure.
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Lost Lantern Glow" [no template]
[reskin] row binds its clause: "Guttering Allure" answers "a marsh light" — the keys it matched came from that clause, so the coverage credit has a receipt
[reskin] ask vs row ok: "a marsh light" -> "Guttering Allure" — trigger at_will
[reskin] asked but unanswered: "lures travellers off the path" asked for at_will and no row binds the clause
[reskin] lint: 0 findings
!! Failed to load resource: the server responded with a status of 500 (Internal Server Error)
!! Error generating response: Error: HTTP 500: 
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs:266:25)
    at async callLLM (http://localhost:5173/src/tools/statblock-generator/reskin/generate.mjs?t=1796005617723:3444:18)
    at async generateReskin (http://localhost:5173/src/tools/statblock-generator/reskin/generate.mjs?t=1796005617723:12539:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796005617723:1360:22)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796005617723:664:5)
[reskin] audit skipped — HTTP 500: 
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 0 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] record recounted: free_rows 1 -> 1, expressed_rows undefined -> 1 — a pass after the budget removed a free row, and the record is the finished sheet's
[reskin] done: "Drowned Promise" — donor lurker-2, CR 3
[reskin] ledger: 2 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 1 open (1 never-written)
```
