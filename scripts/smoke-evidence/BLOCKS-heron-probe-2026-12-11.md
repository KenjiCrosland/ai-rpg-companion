# BLOCKS — the spot-check heron, four live rolls (Fable, 2026-12-11)

The owner's spot-check prompt, "Clockwork heron that guards a flooded archive" (2024, no CR set, no
description), generated live four times (batch `scripts/smoke-batches/heron.json`, run
`smoke-out/heron-2026-12-01T17-24-45`). All four generated. Read in
`HANDOFF-spot-check-heron-2026-12-11.md`.

| # | Sheet | The body's ward ability, as named | Save action | Offered as an attack swap? |
|---|---|---|---|---|
| 1 | Archive Wader | Reed Stance (2/Day) | none | n/a |
| 2 | Stacks Warden | Reed-Coat (2/Day) | Hold the Shallows (Prone, area) | yes |
| 3 | Ledger Lock | Riveted Bulwark (2/Day), after an audit rename from "Rivet Stance" | Shuddering Watermark (Frightened, area) | yes, after shedding its 2/Day |
| 4 | Tideward Heron | Interpose Harness (2/Day) | Undertow Wrench (push and Prone, area) | yes |

None of the four reproduced the owner's "Impaling Lunge (Recharge 5-6)". All four show the ward
ability named for the heron's own body while its text wards any creature within 60 feet.

---

## 01-archive-wader

## 01. Archive Wader — CR undefined

**Input:** `Clockwork heron that guards a flooded archive`
**Donor:** defender-3-warden -> CR 4 (invented — no printed peer)
**Signature:** dropped

### Block
```
Archive Wader

Medium Construct, Unaligned

AC 16
Initiative -1 (9)

HP 84 (13d8 + 26)

Speed 30 ft., Swim 30 ft.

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
18
+4
+4
MOD
SAVE
CON
14
+2
+4
CHA
5
-3
-3

Skills Perception +6

Immunities Lightning, Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned

Senses darkvision 60 ft.; Passive Perception 16

Languages Understands the languages of its creator but can't speak

CR 4 (XP 1,100; PB +2)

Traits

Thunder-Cured Glass. When the wader would take Lightning damage, the wader takes no Lightning damage and instead gains 6 (1d12) Temporary Hit Points.

Regeneration. The wader regains 5 Hit Points at the start of each of its turns if it has at least 1 Hit Point. If the wader takes Thunder damage, this trait doesn't function at the start of the wader's next turn.

Actions

Multiattack. The wader makes two Beak attacks.

Beak. Melee Attack Roll: +6, reach 5 ft. 8 (1d8 + 4) Piercing damage plus 4 (1d8) Lightning damage.

Reed Stance (2/Day). The wader targets itself or one creature it can see within 60 feet. The target gains 11 (2d10) Temporary Hit Points, and its AC increases by 2 until the end of the wader's next turn.

Reactions

Interpose. Trigger: An ally within 5 feet of the wader is hit by an attack roll. Response: The attack hits the wader instead, and the wader has Resistance to the attack's damage.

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
[path] homebrew — "Clockwork heron that guards a flooded archive" (call)
[route] defender-warden type=Construct mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | defender-warden: ✓ ("guards a flooded archive") | defender-warden: key "guards" (class verb)
[concept] cr from the words: 4 — the user set none and no print name heads the words; a fixed ladder, never the model's read (critic form-ten 2026-10-01)
[concept] name: provided_name rejected — "Clockwork Heron" is written in lowercase inside a description; the generator names it
[concept] resolve: archetype=defender type=Construct typeFrom=the route call themes=forged/aquatic mind=mindless style=warden energy=Lightning mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: piston-driven spear beak striking from stillness [behavior] | guarding the flooded archive to the death [behavior] | iron frame plated in green glass and rust-stained joints [body]
[concept] identity: The Clockwork Heron stands motionless in the shallows of its flooded archive, one glass-and-iron leg locked, waiting for intruders to wade within the reach of its neck; then it strikes — a piston-driven spear of a beak driven down faster than the eye can follow. Every round after that it fights like a wading bird defending a nest: it steps back onto one leg to yield ground without abandoning its post, sweeps the water with its beak to keep prey between it and the shelves, and never pursues a fleeing foe past the archive's threshold. It does not toy and it does not tire — it fights until broken, because its charge is the only thing it knows.
[concept] lore: Built by an archivist who feared drowning more than thieves, the heron was wound to patrol the flooded stacks forever, and it still wades the drowned aisles convinced the books beneath the water must be kept dry and unread.
[reskin] mind tier held: INT stays 6 against "capable" — the call read this creature as mindless, so only "feeble" could lower its INT
[reskin] mind tier held: CHA stays 5 against "feeble" — the card's 5 is already feeble
[reskin] mind tier: WIS 12 -> 18 — the call read this creature as formidable at CR 4
[reskin] regeneration off-switch: Thunder (foil of Lightning)
[reskin] donor: defender-3-warden -> CR 4 (invented — no printed peer)
[reskin] seats: action <- "piston-driven spear beak striking from stillness" | trait <- "iron frame plated in green glass and rust-stained joints"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the wader" — the call's own answer (kind), built from the name
[reskin] inline form: "the wader" — the model's own reading of the name
[reskin] save dc derived: DC 13 -> 14 (8 + PB 2 + the sheet's best 4) — no stat on the sheet reached it
[reskin] the sheet's declared ask: relic — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "Clockwork heron" -> has (descriptive), head | "guards a flooded archive" -> has (descriptive)
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (2 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "The wader waits, and the strike comes from stillness: if the wader has" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "Green glass plaques sheathe the wader's iron ribs, and lightning plays" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 31 of 31 answered; not true of this body: seal, shield-bash, active-toll, random-ray, herd, shell-withdraw, rally, heated-body, bloodied-burst, adhesive, spider-climb, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, sealed-body, relic-object, mimicry, gaze-aura, kill-denial, hook-rider, life-drain
[reskin] signature idea (action): "The wader waits, and the strike comes from stillness: if the wader has not moved since the start of its last turn, its Beak attack against a creature within reach is made with Advantage, and on a hit the piston drives through and the target is knocked Prone as the water folds over it." [rider/on_hit/condition] [family: payoff] — menu: charge-push, affliction, contagion, pounce (+ shelf: ground-burst, terror-pulse, slow-bolt, disarm, push-prone, curse-debt, reveal, wind-up, patient-defense, lay-on-hands, second-wind, aggro-curse, self-invisibility, ward-retaliation, riposte, answering-strike, interpose)
[reskin] composed candidates on the menu: action — composed:payoff:condition (the payoff family's options, built before the call looks)
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does condition; leading: affliction (on_hit/condition), contagion (on_hit/condition), pounce (on_hit/condition)
[reskin] keys would have bound: action — ward-retaliation (guard, guards)
[reskin] word match declined by the call: pounce, charge-push, affliction, contagion, composed:payoff:condition — the key word does not mean the mechanic here
[reskin] closest refused: action — "push-prone" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: grants Advantage on the Beak when the wader has not moved and knocks t)
[reskin] seat answered, but: the call said "on a hit the piston drives through and the target is knocked Prone as the water folds over it" is carried by "Rider on Beak: knocks target Prone on a hit", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: action — the call was asked to write an action for "The wader waits, and the strike comes from stillness: if the wader has" and wrote no row of that kind
[reskin] seat asked again: action — the first answer was refused (you wrote no row of the kind asked for (an action)); asking once more with the reason
[reskin] seat answered, but: the call said "on a hit the piston drives through and the target is knocked Prone as the water folds over it" is carried by "Skewering Thrust, a strike on Beak: Strength save or Prone", and no such row is on this sheet — the clause stays open
[reskin] row refused — the name is taken: "Skewering Thrust" collides with a row on this sheet and there is no other name for it (it carries no template name); the engine will not mint one
[reskin] strike not landed — the name is taken: "Skewering Thrust" already names a row on this sheet and a strike carries no template name to fall back on; the seat is asked again rather than shipping two rows with one name
[reskin] seat authored nothing: action — the call was asked to write an action for "The wader waits, and the strike comes from stillness: if the wader has" and wrote no row of that kind
[reskin] seat refused twice: action — first: you wrote no row of the kind asked for (an action); second: you wrote no row of the kind asked for (an action); the seat stays empty
[reskin] decline reason: action — the call answered none and names it "no_fit" — the GM's words key ward-retaliation, which the pool did not offer for this idea's declared trigger (since 2026-10-27 the keys rank and gate but no longer inject)
[reskin] key match declined: action — "ward-retaliation" is keyed by the GM's guard+guards and was on the call's menu, which the call read as no fit; since 2026-10-26 the words no longer seat it first — the idea's stamps order the menu — so this records a decline, not an overruled nomination
[reskin] signature miss: action — "The wader waits, and the strike comes from stillness: if the wader has not moved since the start of its last turn, its Beak attack against a creature within reach is made with Advantage, and on a hit the piston drives through and the target is knocked Prone as the water folds over it." [rider/on_hit/condition] — the model found no template that holds it (offered: affliction, contagion, pounce, composed:payoff:condition, charge-push, push-prone, patient-defense)
[reskin] signature seat empty — no template held the idea and the seat wrote no row; nothing stands in (owner, 2026-11-23)
[reskin] trait gated by AC: "guarded-stance" is off the menu — AC 16 already beats print's 14 at CR 4, and print ships no persistent Disadvantage-to-be-hit trait (0 of 329)
[reskin] menu pruned: trait — guarded-stance (the sheet cannot render them)
[reskin] signature idea (trait): "Green glass plaques sheathe the wader's iron ribs, and lightning plays across them: the wader ignores Lightning damage, and whenever it would take Lightning damage, the charge sinks into the glass and the wader gains Temporary Hit Points instead." [trait/always/defense] [family: heal] — menu: false-appearance, phobia, terrain-walk, bloodied-fury, blood-frenzy, pack-tactics, berserk, shielded-mind, relentless-pursuit, bound, warded-mending, guarded-stance, undead-fortitude, truth-aura, fear-aura, evasion (+ shelf: absorption, resonant-body, weapon-lodge)
[reskin] composed candidates: none trait — the heal family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does defense; leading: false-appearance (always/defense), bloodied-fury (always/defense), shielded-mind (always/defense)
[reskin] word match declined by the call: false-appearance, undead-fortitude, evasion, guarded-stance, shielded-mind, bloodied-fury — the key word does not mean the mechanic here
[reskin] closest refused: trait — "resonant-body" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: absorbs incoming Lightning damage into Temporary Hit Points instead of)
[reskin] seat answered, but: the call said "Green glass plaques sheathe the wader's iron ribs, and lightning plays across them: the wader ignores Lightning damage, " is carried by "Thunder-Cured Glass", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("absorbs incoming Lightning damage into Temporary Hit Points instead of") and wrote a trait instead: "Thunder-Cured Glass" -> Traits. When the wader would take Lightning damage, the wader takes no Lightning damage and instead gains 6 (1d12) Temporary Hit
[reskin] authored row numbers: "Thunder-Cured Glass" — the call declared 1 number(s) promised
[reskin] seat default: warden owes interpose by print — it seats before the idea
[reskin] signature template (trait): interpose -> Reactions/"Interpose" ("the seat owes it by print")
[reskin] free signature row: "Thunder-Cured Glass" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Thunder-Cured Glass" ("Green glass plaques sheathe the wader's iron ribs, and lightning plays across them: the wader ignores Lightning damage, and whenever it would take Lightning dam [authored: the catalog held no shape for it]")
[reskin] weapons answered: Beak = none
[reskin] languages by body: a trap-line Construct with no voice in the concept
[reskin] element immunity: Lightning — the call read this creature's energy as Lightning and print gives a body of its element immunity to it (Winter Wolf, Hell Hound, Remorhaz: 8 of 8 immune, 0 resistant); its melee rows stay physical
[reskin] element immunity: Lightning (merged into the header write)
[reskin] immunities stamped for type: Construct -> Lightning, Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned
[reskin] name-canon stands down: the path answered homebrew on "Clockwork heron that guards a flooded ar" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Thunder-Cured Glass" [no template]
[reskin] row binds its clause: "Interpose" answers "guards a flooded archive" — the keys it matched came from that clause, so the coverage credit has a receipt
[reskin] lint: 0 findings
audit finding below confidence gate: Reed Stance The 11 Temporary Hit Points have no duration while the +2 AC lasts only a turn, so the row delivers a split payload a GM must track on two different clocks with no fiction explaining the mismatch.
[reskin] audit: [Thunder-Cured Glass: The wader is immune to Lightn…nd instead gains 6 (1d12) Temporary Hit Points."), Reed Stance (2/Day): A heron that guards a flooded…self or one creature it can see within 60 feet."), Interpose: The Archive Wader is a solo guardian wi…n 5 feet of the wader is hit by an attack roll.")]
[reskin] audit defect: Traits/"Thunder-Cured Glass" [model-written] high dead_reference — The wader is immune to Lightning, so this trait's trigger can never fire (it would take no Lightning damage anyway), making the granted Temporary Hit Points unreachable by any means in the block. — Rework the trigger so it keys off an event the statblock can actually produce — e.g. a self- or ally-granted shock, or a condition other than Lightning damage. (about: "When the wader would take Lightning damage, the wader takes no Lightning damage and instead gains 6 (1d12) Temporary Hit Points.")
[reskin] audit defect: Actions/"Reed Stance" [catalog] medium undelivered — A heron that guards a flooded archive has no thematic or mechanical hook to grant an arbitrary visible creature Temporary Hit Points; nothing in the block or ask establishes a ward it can place, so the GM cannot justify the state or explain it to players. — Ground the effect in something the creature does — e.g. it must touch/stand over the target, or limit it to allies or to creatures within its reach. (about: "The wader targets itself or one creature it can see within 60 feet.")
[reskin] audit defect: Reactions/"Interpose" [catalog] medium dead_reference — The Archive Wader is a solo guardian with no allies on the sheet, so this reaction can never trigger in the encounter it is written to headline. — Broaden the trigger to a creature the wader is protecting (adjacent or within its reach), or drop the reaction. (about: "An ally within 5 feet of the wader is hit by an attack roll.")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] clause unresolved: "Thunder-Cured Glass" carries "Green glass plaques sheathe the wader's iron ribs, and l", which matches no clause on the sheet — no coverage credit by id
[reskin] [gap] grants Advantage on the Beak when the wader has not moved and knocks the target Prone without moving it out of reach — "The wader waits, and the strike comes from stillness: if the wader has not moved since the start of its last turn, its Beak attack against a creature within reach is made with Advantage, and on a hit the piston drives through and the target is knocked Prone as the water folds over it." — Archive Wader [seat: action [rider/on_hit/condition]] (closest offered: push-prone) [effect: condition] [menu: affliction contagion pounce composed:payoff:condition charge-push push-prone patient-defense] [same-cell unoffered: stunning-strike life-drain snatch bolt-restrain bolt-mark] [same-seat rejected: stunning-strike:cr-range hook-rider:body-verdict isolation:role life-drain:body-verdict snatch:role bolt-restrain:role bolt-drag:role bolt-mark:role charge:role] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path homebrew
[reskin] done: "Archive Wader" — donor defender-3-warden, CR 4
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
```

---

## 02-stacks-warden

## 02. Stacks Warden — CR undefined

**Input:** `Clockwork heron that guards a flooded archive`
**Donor:** defender-3-warden -> CR 4 (invented — no printed peer)
**Signature:** library

### Block
```
Stacks Warden

Medium Construct, Neutral

AC 16
Initiative -1 (9)

HP 84 (13d8 + 26)

Speed 30 ft., Swim 30 ft.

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
14
+2
+4
CHA
5
-3
-3

Skills Perception +4

Immunities Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned

Senses darkvision 60 ft.; Passive Perception 14

Languages Common

CR 4 (XP 1,100; PB +2)

Traits

Spindle Reach. When the warden hits a creature with its Beak, the warden can redirect that hit to a different creature it can see along a straight line from itself, within 20 feet, ignoring the original target's position.

Regeneration. The warden regains 5 Hit Points at the start of each of its turns if it has at least 1 Hit Point.

Actions

Multiattack. The warden makes two Beak attacks. It can replace one attack with a use of Hold the Shallows.

Beak. Melee Attack Roll: +6, reach 5 ft. 11 (2d6 + 4) Piercing damage.

Reed-Coat (2/Day). The warden targets itself or one creature it can see within 60 feet. The target gains 11 (2d10) Temporary Hit Points, and its AC increases by 2 until the end of the warden's next turn.

Hold the Shallows. Strength Saving Throw: DC 14, each creature in a 10-foot Emanation originating from the warden. Failure: The target has the Prone condition.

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
[path] homebrew — "Clockwork heron that guards a flooded archive" (call)
[route] defender-warden type=Construct mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | defender-warden: ✓ ("guards a flooded archive") | defender-warden: key "guards" (class verb)
[concept] cr from the words: 4 — the user set none and no print name heads the words; a fixed ladder, never the model's read (critic form-ten 2026-10-01)
[concept] resolve: archetype=defender type=Construct typeFrom=the route call themes=forged/aquatic mind=sapient style=warden energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: spearing beak on a spindle neck [body] | wading patrol of the flooded archive aisles [behavior] | mainspring-and-gear body that winds down rather than bleeds [body]
[concept] identity: The clockwork heron wades the flooded stacks on spindle-thin legs, still as a figurehead until an intruder breaks the water's hush — then its brass beak spears down and its counterweight governor drums the tide with a warning clamor. Every round after it walks its patrol without haste, driving the trespasser along the shelved aisles with stabbing thrusts and pinning boots beneath its heavy clockwork feet, striking flanks and tenders with the flat of its gears and beak until the intruder falls back above the floodline. It never pursues beyond the water it was wound to keep, does not toy with prey, and fights until its mainspring runs down or its legs are broken — there is no retreat in a thing that cannot want one.
[concept] lore: Built by drowned archivists as a heron of sprung iron to keep the flooded stacks from thieves and rot, it still wades the drowned rows, winding down only to rewind itself at the slow millwheel it was forged to serve.
[reskin] mind tier held: CHA stays 5 against "feeble" — the card's 5 is already feeble
[reskin] mind tier: INT 6 -> 10 — the call read this creature as ordinary at CR 4
[reskin] mind tier: WIS 12 -> 15 — the call read this creature as capable at CR 4
[reskin] donor: defender-3-warden -> CR 4 (invented — no printed peer)
[reskin] seats: action <- "wading patrol of the flooded archive aisles" | trait <- "spearing beak on a spindle neck"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the warden" — the call's own answer (kind), built from the name
[reskin] inline form: "the warden" — the model's own reading of the name
[reskin] save dc derived: DC 13 -> 14 (8 + PB 2 + the sheet's best 4) — no stat on the sheet reached it
[reskin] the sheet's declared ask: none — the route call named no mechanic
[reskin] alignment by mind: Unaligned -> Neutral — a Construct with INT 10 can hold an ethic (print: 0 of 329 Unaligned blocks speak)
[reskin] lacks asked: nothing taken away
[reskin] clauses: "Clockwork heron" -> has (descriptive), head | "guards a flooded archive" -> has (mechanical) [asked: save_single] [askMechanic: zone]
[reskin] open asks handed to the idea call: "guards a flooded archive" [zone] (1 descriptive head(s) withheld — the call is shown asks, not the creature)
[reskin] idea anchored: action — "The warden drives its beak down and holds it planted in the shallows, " answers the GM's "guards a flooded archive"
[reskin] idea unanchored: trait — "The warden's spindle neck strikes before the body arrives: when the wa" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 31 of 31 answered; not true of this body: seal, shield-bash, random-ray, herd, shell-withdraw, rally, heated-body, absorption, bloodied-burst, adhesive, spider-climb, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, relic-object, mimicry, gaze-aura, kill-denial, hook-rider, life-drain
[reskin] pick: "guards a flooded archive" — none (none); not acted on: no template — missing: guarding a location is flavor, not a mechanic any template provides
[reskin] menu: taste stands down — action answers the GM's "guards a flooded archive", so role and style do not filter the menu (legality still does); 15 template(s) offered
[reskin] signature idea (action): "The warden drives its beak down and holds it planted in the shallows, and the water it was wound to keep answers: each creature of its choice standing on the flooded floor within reach must succeed on a Strength saving throw or be knocked Prone as the surge shoves at its knees, and the flooded squares it commands are difficult terrain for those creatures until the start of the warden's next turn." [action/save/condition] [family: zone] — menu: active-toll, ground-burst, terror-pulse, slow-bolt, disarm, push-prone, curse-debt, reveal, wind-up, execute, lure, pacify, escalating-dread, sensory-strike, thrown-burst-seed (+ shelf: delayed-brand, patient-defense, lay-on-hands, second-wind, aggro-curse, self-invisibility, rampage, focus, feint-slip, coating, ward-retaliation, riposte, answering-strike, interpose, charge-push, affliction, contagion, pounce, isolation, charge)
[reskin] lead by this seat's own clause: action — "zone" from the clause this seat serves, not the sheet's "none"
[reskin] composed candidates: none action — the zone family composes a trait and this is the action seat
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: terror-pulse (save/condition), push-prone (save/condition), reveal (save/condition)
[reskin] keys would have bound: action — ward-retaliation (guard, guards)
[reskin] classification handed to the fit call: shape=save_single
[reskin] word match declined by the call: terror-pulse, reveal, lure, pacify, escalating-dread, sensory-strike — the key word does not mean the mechanic here
[reskin] closest refused: action — "push-prone" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: knocks the target Prone and leaves the flooded squares difficult terra)
[reskin] authored row answers the GM: action — "Hold the Shallows" was written for "guards a flooded archive", so it is NOT a free row and never competes for the free-row slot; the card ceiling still governs it
[reskin] seat authored the row: action — the call refused every template for no_fit ("knocks the target Prone and leaves the flooded squares difficult terra") and wrote an action instead: "Hold the Shallows" -> Actions. *Strength Saving Throw*: DC 14, each creature in a 10-foot Emanation originating from the warden. *Failure:* The target 
[reskin] authored row numbers: "Hold the Shallows" — the call declared (unanswered) number(s) promised
[reskin] value check: "Hold the Shallows" EV 12.1 vs floor 5.7 (one attack of 2) — over the ceiling but a control row (no damage, no KO) — print leaves these ungated
[reskin] signature authored: no template — the seat wrote it -> Actions/"Hold the Shallows" ("The warden drives its beak down and holds it planted in the shallows, and the water it was wound to keep answers: each creature of its choice standing on the fl [authored: the catalog held no shape for it]")
[reskin] trait gated by AC: "guarded-stance" is off the menu — AC 16 already beats print's 14 at CR 4, and print ships no persistent Disadvantage-to-be-hit trait (0 of 329)
[reskin] menu pruned: trait — guarded-stance (the sheet cannot render them)
[reskin] condition rider rides the attack: trait — the payoff family composes a rider, so the idea is re-seated trait/always -> rider/on_hit; a condition imposed on a hit belongs on the attack row, with print's escape DC
[reskin] signature idea (trait): "The warden's spindle neck strikes before the body arrives: when the warden hits with its Beak, it can shift its reach to any creature along the line of its neck, spearing a target in the flooded aisles beyond its normal reach without moving its feet." [rider/on_hit/condition] [family: payoff] — menu: charge-push, affliction, contagion, pounce (+ shelf: false-appearance, resonant-body, phobia, terrain-walk, bloodied-fury, blood-frenzy, pack-tactics, berserk, shielded-mind, relentless-pursuit, bound, sealed-body, warded-mending, undead-fortitude, truth-aura, fear-aura, weapon-lodge)
[reskin] composed candidates on the menu: trait — composed:payoff:condition (the payoff family's options, built before the call looks)
[reskin] menu ordered by the idea's stamps: trait — idea fires on_hit/does condition; leading: affliction (on_hit/condition), contagion (on_hit/condition), pounce (on_hit/condition)
[reskin] keys would have bound: trait — sealed-body (clockwork)
[reskin] classification handed to the fit call: shape=save_single
[reskin] word match declined by the call: contagion, pounce, composed:payoff:condition, charge-push — the key word does not mean the mechanic here
[reskin] closest refused: trait — "affliction" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: extends the attack's reach along a line to hit a distant creature inst)
[reskin] seat answered, but: the call said "The warden's spindle neck strikes before the body arrives: when the warden hits with its Beak, it can shift its reach to" is carried by "Spindle Reach", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("extends the attack's reach along a line to hit a distant creature inst") and wrote a trait instead: "Spindle Reach" -> Traits. When the warden hits a creature with its Beak, the warden can redirect that hit to a different creature it can see along
[reskin] authored row numbers: "Spindle Reach" — the call declared 1 number(s) promised
[reskin] seat default withheld: warden owes interpose by print, and the sheet still has 1 unanswered ask(s) of the GM's own — print carries zero traits on 126 of 329 blocks, so the slot stays empty rather than shipping shape-picked filler
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Spindle Reach" ("The warden's spindle neck strikes before the body arrives: when the warden hits with its Beak, it can shift its reach to any creature along the line of its neck [authored: the catalog held no shape for it]")
[reskin] credit check: 1 request(s) — 0 yes, 1 part, 0 no
[reskin] weapons answered: Beak = none; Reed-Coat = none; Clamor Warning = none
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] immunities stamped for type: Construct -> Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned
[reskin] name-canon stands down: the path answered homebrew on "Clockwork heron that guards a flooded ar" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] multiattack replacement clause: It can replace one attack with a use of Hold the Shallows.
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Spindle Reach" [no template]
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] element expressed: Spindle Reach carries "spearing beak on a spindle neck" — "redirect that hit to a different creature it can see along a straight line from "
[reskin] audit: [Spindle Reach: The trait lets the warden redirect …about: "ignoring the original target's position"), Hold the Shallows: Hold the Shallows only knocks t…e. (about: "The target has the Prone condition."), Reed-Coat (2/Day): Reed-Coat targets any creature …self or one creature it can see within 60 feet."), Spindle Reach: The redirect requires the warden to…ong a straight line from itself, within 20 feet")]
[reskin] audit defect: Traits/"Spindle Reach" [model-written] high other — The trait lets the warden redirect a hit that lands to a creature it can see within 20 feet while ignoring the original target's position, but it never states a hit was scored against the original target — the redirected creature takes damage from an attack that never targeted or hit it, and the reach of the redirect (20 feet) contradicts the Beak's reach (5 feet) with no mechanic bridging the two. — Rewrite so the warden's Beak attack can instead strike a second creature along the line from a nearer creature, making the redirected target the attack's actual target and keeping ranges consistent with Beak's reach or explicitly extending it. (about: "ignoring the original target's position")
[reskin] audit defect: Actions/"Hold the Shallows" [model-written] medium undelivered — Hold the Shallows only knocks targets Prone, and the Prone condition carries its own escape (standing up), but the row is named for the flooded archive's deep water where a prone creature should be at risk — as written it delivers nothing a construct in shallows would do beyond a nuisance trip. — Add a payload tied to the shallow water the name promises (e.g. a condition or effect that matters while prone in the water), so the row is worth its action and matches the guard's premise. (about: "The target has the Prone condition.")
[reskin] audit defect: Actions/"Reed-Coat" [catalog] medium other — Reed-Coat targets any creature within 60 feet with no restriction to allies or itself, letting the warden buff an enemy; the name and fiction (a coat of reeds on a heron) imply self-only or an ally ward, not an arbitrary distant target. — Restrict the target to the warden itself or an ally it can see, matching the coat/ward fiction. (about: "The warden targets itself or one creature it can see within 60 feet.")
[reskin] audit defect: Traits/"Spindle Reach" [model-written] medium untrackable — The redirect requires the warden to determine which creatures lie along a straight line to a point 20 feet away, but the original target's position is explicitly ignored, leaving the GM no anchor for the line or for who is obstructed. — Anchor the line to a defined origin (the warden and the redirected creature) or state that the warden chooses a creature within 20 feet without a line requirement. (about: "along a straight line from itself, within 20 feet")
[reskin] clause unresolved: "Spindle Reach" carries "When the warden hits with its Beak, it can strike a crea", which matches no clause on the sheet — no coverage credit by id
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] done: "Stacks Warden" — donor defender-3-warden, CR 4
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[judge] 1 request(s): 0 yes, 0 part, 1 no
[judge] "guards a flooded archive" — no — missing: guarding a flooded archive; no archive-guarding behavior [engine: answered (Hold the Shallows)]
```

---

## 03-ledger-lock

## 03. Ledger Lock — CR undefined

**Input:** `Clockwork heron that guards a flooded archive`
**Donor:** defender-3-warden -> CR 4 (invented — no printed peer)
**Signature:** library

### Block
```
Ledger Lock

Medium Construct, Neutral

AC 16
Initiative -1 (9)

HP 84 (13d8 + 26)

Speed 30 ft., Swim 30 ft.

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
14
+2
+4
CHA
5
-3
-3

Skills Perception +6

Immunities Lightning, Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned

Senses darkvision 60 ft.; Passive Perception 16

Languages Common

CR 4 (XP 1,100; PB +2)

Traits

Perfect Register. The lock always knows the location of any creature carrying or wearing a book, scroll, or written thing, and it never loses the trail of a creature that has disturbed its shelves.

Regeneration. The lock regains 5 Hit Points at the start of each of its turns if it has at least 1 Hit Point. If the lock takes Thunder damage, this trait doesn't function at the start of the lock's next turn.

Bound. The lock is bound to its flooded archive. It can't willingly move more than 120 feet from its flooded archive, and it always knows the direction and distance to its flooded archive.

Actions

Multiattack. The lock makes two Beak attacks. It can replace one attack with a use of Shuddering Watermark.

Beak. Melee Attack Roll: +6, reach 5 ft. 8 (1d8 + 4) Piercing damage plus 4 (1d8) Lightning damage.

Riveted Bulwark (2/Day). The lock targets itself or one creature it can see within 60 feet. The target gains 11 (2d10) Temporary Hit Points, and its AC increases by 2 until the end of the lock's next turn.

Shuddering Watermark. Wisdom Saving Throw: DC 14, each creature of the lock's choice in a 30-foot Emanation originating from the lock that can see or hear it. Failure: The target has the Frightened condition until the start of the lock's next turn. Success: The target is immune to this creature's terror for 24 hours.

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
[path] homebrew — "Clockwork heron that guards a flooded archive" (call)
[route] defender-warden type=Construct mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | defender-warden: ✓ ("guards a flooded archive") | defender-warden: key "guards" (class verb)
[concept] cr from the words: 4 — the user set none and no print name heads the words; a fixed ladder, never the model's read (critic form-ten 2026-10-01)
[concept] name: provided_name rejected — "Clockwork heron" is written in lowercase inside a description; the generator names it
[concept] resolve: archetype=defender type=Construct typeFrom=the route call themes=forged/aquatic mind=sapient style=warden energy=Lightning mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: a long iron beak driven down like a stiletto [body] | patrolling the flooded aisles of its archive [behavior] | clockwork gears ticking in its stilt legs [body]
[concept] identity: The clockwork heron stands motionless in the shallows of its drowned stacks, one glass eye fixed on the intruder, and opens the fight by driving its long iron beak down like a stiletto — a single precise strike aimed at whoever comes nearest the shelves. Every round thereafter it stalks through the flooded aisles on stilt-thin legs, herding trespassers into the deep water and stabbing at anyone who reaches for the archive, and it never pursues a thief past the waterline. It does not tire and does not rage; wounded, it simply retreats deeper into the flooded dark and waits, patient as a machine, for the intruder to overreach.
[concept] lore: Wound by the archivists of a drowned library and left as its last living lock, the heron has guarded its waterlogged shelves for centuries, counting every volume and spearing anyone who disturbs the count.
[reskin] mind tier held: CHA stays 5 against "feeble" — the card's 5 is already feeble
[reskin] mind tier: INT 6 -> 15 — the call read this creature as capable at CR 4
[reskin] mind tier: WIS 12 -> 18 — the call read this creature as formidable at CR 4
[reskin] regeneration off-switch: Thunder (foil of Lightning)
[reskin] donor: defender-3-warden -> CR 4 (invented — no printed peer)
[reskin] seats: action <- "patrolling the flooded aisles of its archive" | trait <- "a long iron beak driven down like a stiletto"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the lock" — the call's own answer (kind), built from the name
[reskin] inline form: "the lock" — the model's own reading of the name
[reskin] save dc derived: DC 13 -> 14 (8 + PB 2 + the sheet's best 4) — no stat on the sheet reached it
[reskin] the sheet's declared ask: relic — the route call's one answer for the whole concept
[reskin] alignment by mind: Unaligned -> Neutral — a Construct with INT 15 can hold an ethic (print: 0 of 329 Unaligned blocks speak)
[reskin] lacks asked: nothing taken away
[reskin] clauses: "Clockwork heron" -> has (mechanical) [asked: attack] | "guards a flooded archive" -> has (mechanical) [asked: buff_self] [askMechanic: relic]
[reskin] open asks handed to the idea call: "Clockwork heron" · "guards a flooded archive" [relic]
[reskin] idea anchored: action — "The lock plucks a single volume from the flooded shelves and holds it " answers the GM's "guards a flooded archive"
[reskin] idea unanchored: trait — "Its glass eye is a perfect register: it always knows the location of a" names none of the 2 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 31 of 31 answered; not true of this body: seal, shield-bash, active-toll, random-ray, herd, shell-withdraw, rally, heated-body, absorption, bloodied-burst, adhesive, spider-climb, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, sealed-body, relic-object, mimicry, gaze-aura, kill-denial, hook-rider, life-drain
[reskin] pick: "Clockwork heron" — false-appearance (partial); not acted on: called partial, not exact — missing: only makes it look like something when motionless; doesn't make it a clockwork heron
[reskin] pick: "guards a flooded archive" — bound (partial); not acted on: called partial, not exact — missing: anchors it to a place but doesn't say it guards the archive
[reskin] menu: taste stands down — action answers the GM's "guards a flooded archive", so role and style do not filter the menu (legality still does); 14 template(s) offered
[reskin] signature idea (action): "The lock plucks a single volume from the flooded shelves and holds it aloft; each creature it can see must make a Wisdom saving throw or become Frightened until the end of the lock's next turn, as the watermark on the page shudders awake and the heron's glass eye clicks onto its face." [action/save/condition] [family: mark] — menu: ground-burst, terror-pulse, slow-bolt, disarm, push-prone, curse-debt, reveal, wind-up, execute, lure, pacify, escalating-dread, sensory-strike, thrown-burst-seed (+ shelf: delayed-brand, patient-defense, lay-on-hands, second-wind, aggro-curse, self-invisibility, rampage, focus, feint-slip, ward-retaliation, riposte, answering-strike, interpose, charge-push, affliction, contagion, pounce, isolation, charge)
[reskin] composed candidates: none action — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: terror-pulse (save/condition), push-prone (save/condition), reveal (save/condition)
[reskin] keys would have bound: action — ward-retaliation (guard, guards)
[reskin] classification handed to the fit call: shape=attack
[reskin] word match declined by the call: push-prone, reveal, lure, pacify, escalating-dread, sensory-strike, ground-burst, slow-bolt, disarm, curse-debt, wind-up, execute, thrown-burst-seed — the key word does not mean the mechanic here
[reskin] pick kept on the GM's own words: action — "terror-pulse" has no key-table verb, but the call quotes "clockwork heron that guards a flooded archive" from the description
[reskin] value check: "Shuddering Watermark (2/Day)" EV 6.1 vs floor 5.7 (the whole Multiattack (2 attacks)) — worth the trade
[reskin] signature template: terror-pulse -> Actions/"Shuddering Watermark (2/Day)" ("each creature it can see must make a Wisdom saving throw or become Frightened un [shape fit, no verb match]")
[reskin] trait gated by AC: "guarded-stance" is off the menu — AC 16 already beats print's 14 at CR 4, and print ships no persistent Disadvantage-to-be-hit trait (0 of 329)
[reskin] menu pruned: trait — guarded-stance (the sheet cannot render them)
[reskin] signature idea (trait): "Its glass eye is a perfect register: it always knows the location of any creature carrying or wearing a book, scroll, or written thing, and it never loses the trail of a creature that has disturbed its shelves — the count is the hunt." [trait/always/defense] [family: mark] — menu: false-appearance, phobia, terrain-walk, bloodied-fury, blood-frenzy, pack-tactics, berserk, shielded-mind, relentless-pursuit, bound, warded-mending, guarded-stance, undead-fortitude, truth-aura, fear-aura, evasion (+ shelf: resonant-body, weapon-lodge)
[reskin] composed candidates: none trait — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does defense; leading: false-appearance (always/defense), bloodied-fury (always/defense), shielded-mind (always/defense)
[reskin] classification handed to the fit call: shape=attack
[reskin] word match declined by the call: false-appearance, bloodied-fury, guarded-stance — the key word does not mean the mechanic here
[reskin] closest refused: trait — "bound" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: picks one target and always knows its direction and distance)
[reskin] seat answered, but: the call said "Its glass eye is a perfect register: it always knows the location of any creature carrying or wearing a book, scroll, or" is carried by "Perfect Register", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("picks one target and always knows its direction and distance") and wrote a trait instead: "Perfect Register" -> Traits. The lock always knows the location of any creature carrying or wearing a book, scroll, or written thing, and it never lo
[reskin] authored row numbers: "Perfect Register" — the call declared 0 number(s) promised
[reskin] seat default withheld: warden owes interpose by print, and the sheet still has 2 unanswered ask(s) of the GM's own — print carries zero traits on 126 of 329 blocks, so the slot stays empty rather than shipping shape-picked filler
[reskin] free signature row: "Perfect Register" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Perfect Register" ("Its glass eye is a perfect register: it always knows the location of any creature carrying or wearing a book, scroll, or written thing, and it never loses the t [authored: the catalog held no shape for it]")
[reskin] sort: "Clockwork heron" — not something a row can do (creature kind and look, flavor at top of sheet)
[reskin] sort: "guards a flooded archive" — needs a row (guarding behavior no ability covers)
[reskin] pick at the catch-up point: "guards a flooded archive" -> bound (partial) — placed as "Bound" (Traits)
[reskin] weapons answered: Beak = none
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] element immunity: Lightning — the call read this creature's energy as Lightning and print gives a body of its element immunity to it (Winter Wolf, Hell Hound, Remorhaz: 8 of 8 immune, 0 resistant); its melee rows stay physical
[reskin] element immunity: Lightning (merged into the header write)
[reskin] immunities stamped for type: Construct -> Lightning, Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned
[reskin] name-canon stands down: the path answered homebrew on "Clockwork heron that guards a flooded ar" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] dead control row: "Shuddering Watermark" sheds its gate — no damage, no KO condition; it joins the Multiattack menu instead
[reskin] multiattack replacement clause: It can replace one attack with a use of Shuddering Watermark.
[reskin] free-row budget by card size: CR 4 sits in band 3-5, where print runs 2-5 rows (p20-p90, Multiattack excluded); this card already carries 5 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 0) — "Perfect Register" [no template]
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] audit: [Rivet Stance (2/Day): A riveting, anchoring stance…self or one creature it can see within 60 feet."), Perfect Register: The ability to 'never lose the t…il of a creature that has disturbed its shelves"), Perfect Register: The trait's location sense keys …ing or wearing a book, scroll, or written thing")]
[reskin] audit rename: "Rivet Stance (2/Day)" -> "Riveted Bulwark (2/Day)"
[reskin] audit defect: Traits/"Perfect Register" [model-written] medium open_ended — The ability to 'never lose the trail' of a creature grants an open-ended, unbounded tracking sense with no range, duration, or condition under which the trail can be lost, giving the GM no way to adjudicate concealment, misdirection, or how long the knowledge persists. — Bound the trail to a stated range and duration and to creatures that have disturbed the shelves within a stated recent window. (about: "it never loses the trail of a creature that has disturbed its shelves")
[reskin] audit defect: Traits/"Perfect Register" [model-written] low untrackable — The trait's location sense keys off carrying 'a written thing,' which is effectively any creature in most scenes, making the sense untrackable and giving the GM no boundary for when the lock does or does not sense a creature. — Restrict the sense to a defined class of object (books, scrolls, tomes) that the GM can check at a glance. (about: "any creature carrying or wearing a book, scroll, or written thing")
[reskin] seed share: 0 of 2 signature row(s) came from a seed — the sameness metric
[reskin] clause unresolved: "Perfect Register" carries "Its glass eye is a perfect register: it always knows the", which matches no clause on the sheet — no coverage credit by id
[reskin] signature tally: 2 seat(s) -> 2 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] done: "Ledger Lock" — donor defender-3-warden, CR 4
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open; 1 not a row
[judge] 1 request(s): 1 yes, 0 part, 0 no
[judge] "guards a flooded archive" — yes (Bound) [engine: answered (Bound)]
```

---

## 04-tideward-heron

## 04. Tideward Heron — CR undefined

**Input:** `Clockwork heron that guards a flooded archive`
**Donor:** defender-3-warden -> CR 4 (invented — no printed peer)
**Signature:** library

### Block
```
Tideward Heron

Medium Construct, Lawful Neutral

AC 16
Initiative -1 (9)

HP 84 (13d8 + 26)

Speed 30 ft., Swim 30 ft.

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
14
+2
+4
CHA
5
-3
-3

Skills Perception +6

Immunities Lightning, Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned

Senses darkvision 60 ft.; Passive Perception 16

Languages Common

CR 4 (XP 1,100; PB +2)

Traits

Tideward Sense. The tideward heron can pinpoint the location of water and everything touching it within 60 feet of itself.

Regeneration. The tideward heron regains 5 Hit Points at the start of each of its turns if it has at least 1 Hit Point. If the tideward heron takes Thunder damage, this trait doesn't function at the start of the tideward heron's next turn.

Actions

Multiattack. The tideward heron makes two Beak attacks. It can replace one attack with a use of Undertow Wrench.

Beak. Melee Attack Roll: +6, reach 5 ft. 8 (1d8 + 4) Piercing damage plus 4 (1d8) Lightning damage.

Interpose Harness (2/Day). The tideward heron targets itself or one creature it can see within 60 feet. The target gains 11 (2d10) Temporary Hit Points, and its AC increases by 2 until the end of the tideward heron's next turn.

Undertow Wrench. Strength Saving Throw: DC 14, each creature in a 15-foot Emanation originating from the tideward heron. Failure: The target is pushed up to 10 feet straight away from the tideward heron, and the target has the Prone condition.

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
[path] homebrew — "Clockwork heron that guards a flooded archive" (call)
[route] defender-warden type=Construct mechanics=none — casts: the call reads no worked magic here | hold_shape: grip on the GM's own words "guards a flooded archive" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | defender-warden: ✓ ("guards a flooded archive") | defender-warden: key "guards" (class verb)
[concept] cr from the words: 4 — the user set none and no print name heads the words; a fixed ladder, never the model's read (critic form-ten 2026-10-01)
[concept] name: provided_name rejected — "Clockwork heron" is written in lowercase inside a description; the generator names it
[concept] resolve: archetype=defender type=Construct typeFrom=the route call themes=forged/aquatic mind=sapient style=warden energy=Lightning mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: iron beak and feather-plates [body] | guarding a flooded archive [behavior] | standing watch in the deep shelves [aura]
[concept] identity: The clockwork heron opens a fight by wading forward on stilt-legs and spearing with its beak, then every round works to pin intruders within the flood room — its body a low wall of iron feathers between the deep shelves and the door. It fights to the last gear, never fleeing, and reads the water's ripples for threats long before they enter its reach.
[concept] lore: A drowned archive's curator built this iron heron to stand over the lowest stacks and spear any who let the floodwaters rise further; it still counts the lockers and patrols the shallows, waiting for a keeper who will never return.
[reskin] mind tier held: CHA stays 5 against "feeble" — the card's 5 is already feeble
[reskin] mind tier: INT 6 -> 15 — the call read this creature as capable at CR 4
[reskin] mind tier: WIS 12 -> 18 — the call read this creature as formidable at CR 4
[reskin] regeneration off-switch: Thunder (foil of Lightning)
[reskin] donor: defender-3-warden -> CR 4 (invented — no printed peer)
[reskin] seats: action <- "guarding a flooded archive" | trait <- "iron beak and feather-plates"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the tideward heron" — the call's own answer (kind), built from the name
[reskin] inline form: "the tideward heron" — the model's own reading of the name
[reskin] save dc derived: DC 13 -> 14 (8 + PB 2 + the sheet's best 4) — no stat on the sheet reached it
[reskin] the sheet's declared ask: none — the route call named no mechanic
[reskin] lacks asked: nothing taken away
[reskin] clauses: "Clockwork heron" -> has (descriptive), head | "guards a flooded archive" -> has (mechanical) [asked: at_will/buff_self] [askMechanic: zone]
[reskin] open asks handed to the idea call: "guards a flooded archive" [zone] (1 descriptive head(s) withheld — the call is shown asks, not the creature)
[reskin] idea anchored: action — "The tideward heron drives its beak down into the flood and wrenches it" answers the GM's "guards a flooded archive"
[reskin] idea unanchored: trait — "The tideward heron reads the water rather than the air: it knows the e" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 31 of 31 answered; not true of this body: seal, shield-bash, random-ray, herd, shell-withdraw, rally, heated-body, false-appearance, absorption, bloodied-burst, adhesive, spider-climb, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, marking-light, sealed-body, relic-object, mimicry, gaze-aura, kill-denial, hook-rider, life-drain
[reskin] pick: "guards a flooded archive" — none (none); not acted on: no template — missing: no template gives a guardian role tied to a flooded archive; the existing Interpose Harness already 
[reskin] menu: taste stands down — action answers the GM's "guards a flooded archive", so role and style do not filter the menu (legality still does); 16 template(s) offered
[reskin] signature idea (action): "The tideward heron drives its beak down into the flood and wrenches it sideways, and the water answers — a ring of churned current and crackling charge surges out from where it struck, and each creature of its choice in that area must succeed on a Strength saving throw or be knocked Prone and pushed away from the heron, its footing lost in the sudden surge." [action/save/condition] [family: zone] — menu: active-toll, ground-burst, terror-pulse, slow-bolt, disarm, push-prone, curse-debt, reveal, wind-up, execute, lure, pull-through, pacify, escalating-dread, sensory-strike, thrown-burst-seed (+ shelf: delayed-brand, patient-defense, lay-on-hands, second-wind, aggro-curse, self-invisibility, rampage, focus, feint-slip, ward-retaliation, riposte, answering-strike, interpose, charge-push, affliction, contagion, pounce, isolation, charge)
[reskin] lead by this seat's own clause: action — "zone" from the clause this seat serves, not the sheet's "none"
[reskin] composed candidates: none action — the zone family composes a trait and this is the action seat
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: terror-pulse (save/condition), push-prone (save/condition), reveal (save/condition)
[reskin] keys would have bound: action — ward-retaliation (guard, guards)
[reskin] classification handed to the fit call: shape=buff_self often=at_will
[reskin] word match declined by the call: ground-burst, active-toll, thrown-burst-seed, ward-retaliation, answering-strike — the key word does not mean the mechanic here
[reskin] closest refused: action — "push-prone" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: an area surge of churned current forcing each chosen creature in it to)
[reskin] authored row answers the GM: action — "Undertow Wrench" was written for "guards a flooded archive", so it is NOT a free row and never competes for the free-row slot; the card ceiling still governs it
[reskin] seat authored the row: action — the call refused every template for no_fit ("an area surge of churned current forcing each chosen creature in it to") and wrote an action instead: "Undertow Wrench" -> Actions. *Strength Saving Throw*: DC 14, each creature in a 15-foot Emanation originating from the tideward heron. *Failure:* The
[reskin] authored row numbers: "Undertow Wrench" — the call declared (unanswered) number(s) promised
[reskin] value check: "Undertow Wrench" EV 12.1 vs floor 5.7 (one attack of 2) — over the ceiling but a control row (no damage, no KO) — print leaves these ungated
[reskin] signature authored: no template — the seat wrote it -> Actions/"Undertow Wrench" ("The tideward heron drives its beak down into the flood and wrenches it sideways, and the water answers — a ring of churned current and crackling charge surges o [authored: the catalog held no shape for it]")
[reskin] trait gated by AC: "guarded-stance" is off the menu — AC 16 already beats print's 14 at CR 4, and print ships no persistent Disadvantage-to-be-hit trait (0 of 329)
[reskin] menu pruned: trait — guarded-stance (the sheet cannot render them)
[reskin] signature idea (trait): "The tideward heron reads the water rather than the air: it knows the exact position of every creature touching the same water it stands in, seeing them as though they were in plain view even if hidden, invisible, or beyond its darkvision, so long as they stand in the flood." [trait/always/condition] [family: sentinel] — menu: phobia, terrain-walk, bloodied-fury, blood-frenzy, pack-tactics, uncanny-sense, berserk, shielded-mind, relentless-pursuit, bound, warded-mending, guarded-stance, undead-fortitude, truth-aura, fear-aura, evasion (+ shelf: resonant-body, weapon-lodge)
[reskin] composed candidates: none trait — the sentinel family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does condition; leading: phobia (always/condition), berserk (always/condition), terrain-walk (always/movement)
[reskin] classification handed to the fit call: shape=buff_self often=at_will
[reskin] word match declined by the call: phobia, berserk, terrain-walk, bloodied-fury, blood-frenzy, pack-tactics, shielded-mind, relentless-pursuit, guarded-stance, evasion, truth-aura, fear-aura, warded-mending, resonant-body — the key word does not mean the mechanic here
[reskin] free signature row: trait — "uncanny-sense" quotes nothing the GM typed and matches no key-table verb, but the call names the element it expresses: "guarding a flooded archive" — a receipt the trait seat can produce. Earns no clause credit; the homebrew path allows 1 and this is number 1
[reskin] seat default withheld: warden owes interpose by print, and the sheet still has 1 unanswered ask(s) of the GM's own — print carries zero traits on 126 of 329 blocks, so the slot stays empty rather than shipping shape-picked filler
[reskin] free signature row: "Tideward Sense" — the trait seat cannot quote the GM, but the call names the element it expresses: "guarding a flooded archive". Earns no clause credit; the homebrew path allows 1 and this is number 2
[reskin] signature template (trait): uncanny-sense -> Traits/"Tideward Sense" ("it pinpoints the location of anything of a chosen kind nearby, mirroring the ide [shape fit, no verb match]")
[reskin] credit check: 1 request(s) — 0 yes, 1 part, 0 no
[reskin] weapons answered: Beak = none
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] element immunity: Lightning — the call read this creature's energy as Lightning and print gives a body of its element immunity to it (Winter Wolf, Hell Hound, Remorhaz: 8 of 8 immune, 0 resistant); its melee rows stay physical
[reskin] element immunity: Lightning (merged into the header write)
[reskin] immunities stamped for type: Construct -> Lightning, Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned
[reskin] name-canon stands down: the path answered homebrew on "Clockwork heron that guards a flooded ar" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] multiattack replacement clause: It can replace one attack with a use of Undertow Wrench.
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Tideward Sense" [trait/always/defense]
[reskin] ask vs row ok: "guards a flooded archive" -> "Undertow Wrench" — limit at_will
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] element expressed: Tideward Sense carries "guarding a flooded archive" — "can pinpoint the location of water and everything touching it within 60 feet of "
[reskin] audit: [Tideward Sense: The trait detects 'everything touc…verything touching it within 60 feet of itself."), Interpose Harness (2/Day): The harness grants Temp…tself or one creature it can see within 60 feet"), Undertow Wrench: An 'undertow' is water pulling a …o 10 feet straight away from the tideward heron"), Undertow Wrench: The heron's only area control lea…(about: "and the target has the Prone condition")]
[reskin] audit rename held — "Undertow Wrench" was written for the GM's own clause (cl_dwe6ry: "guards a flooded archive"), so "Breach Slam" does not land; the finding stands as logged
[reskin] audit defect: Traits/"Tideward Sense" [model-written] medium untrackable — The trait detects 'everything touching' the water with no limit on what counts as touching (submerged, standing on the surface, a droplet on a boot) and no stated effect on concealment, so the GM cannot adjudicate who is sensed or what 'pinpoint' grants at the table. — Define precisely what counts as touching (e.g. in contact with or submerged in the water) and state the resulting benefit (e.g. knows their location, negates hidden status from it) so it is resolvable. (about: "The tideward heron can pinpoint the location of water and everything touching it within 60 feet of itself.")
[reskin] audit defect: Actions/"Interpose Harness" [catalog] medium weak — The harness grants Temporary HP and AC to any creature the heron can see, so its intended 'interpose' between attacker and ward is never enforced and any target is as good as a protected one; nothing links the ward to the heron's body or position, making the entry's protective fiction unplayable. — Restrict the ward to a creature adjacent to the heron or require the heron to be between the ward and the attacker, so the protective posture is mechanically expressed. (about: "targets itself or one creature it can see within 60 feet")
[reskin] audit defect: Actions/"Undertow Wrench" [model-written] low weak — The heron's only area control leaves each target Prone but imposes no lasting restraint or difficult terrain, so in a flooded archive where a prone creature could be in water nothing in the row punishes going down or keeps a target from simply standing and walking off. — Add a state that persists past standing (e.g. difficult terrain from churned water, or a condition until the end of the target's next turn) if the row is meant to guard and control ground. (about: "and the target has the Prone condition")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] done: "Tideward Heron" — donor defender-3-warden, CR 4
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[judge] 1 request(s): 1 yes, 0 part, 0 no
[judge] "guards a flooded archive" — yes (Tideward Sense) [engine: answered (Undertow Wrench)]
```

