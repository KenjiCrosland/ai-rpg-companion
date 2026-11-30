# BLOCKS — the template twelve, live (2026-12-03)

Twelve new lines written toward the five fixed templates (lure, faultless-tracker, relentless-pursuit, wind-up, interpose), run once, live, with batch `scripts/smoke-batches/template-twelve.json`. A reading instrument, not a gate. Which template each drew is in `HANDOFF-template-fixes-landed-2026-12-03.md`.

---

## 01-brinebone-siren

## 01. Brinebone Siren — CR 7

**Input:** `a siren whose song pulls sailors toward the rocks`
**Donor:** caster-8-binder -> CR 7
**Signature:** library

### Block
```
Brinebone Siren

Medium Fey, Neutral Evil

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
10
+0
+3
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

Skills Perception +3, Deception +7

Senses darkvision 60 ft.; Passive Perception 13

Languages Common

CR 7 (XP 2,900; PB +3)

Actions

Multiattack. The siren makes three attacks, using Claw or Brine Bolt in any combination. It can replace one attack with a use of Undertow Note.

Claw. Melee Attack Roll: +7, reach 5 ft. 17 (3d8 + 4) Thunder damage.

Brine Bolt. Ranged Attack Roll: +7, range 80/320 ft. 13 (2d8 + 4) Thunder damage.

Undertow Note. Strength Saving Throw: DC 15, one creature within 60 feet. Failure: 14 (4d6) Thunder damage, and the target has the Prone condition.

Spellcasting. The siren casts one of the following spells, requiring no Material components and using Charisma as the spellcasting ability (spell save DC 15):

- At Will: Fog Cloud, Minor Illusion
- 1/Day Each: Shatter, Suggestion

Drag the Verse. Wisdom Saving Throw: DC 15, one creature within 60 feet that can see or hear the siren's song. Failure: The target has the Charmed condition until the end of its next turn. While Charmed this way, if the target is more than 5 feet from the siren, the target moves on its turn toward the siren by the most direct route, trying to get within 5 feet of the siren. It doesn't avoid Opportunity Attacks; however, before moving into damaging terrain and whenever it takes damage from a source other than the siren, the target repeats the save, ending the effect on itself on a success. While Charmed this way, the target can't take Reactions.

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
[path] refused: print_body "Siren" is not in the corpus
[path] homebrew — "a siren whose song pulls sailors toward the rocks" (call)
[route] caster-binder (controller) type=Fey mechanics=none — casts: implied by the kind — "a siren whose song" | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | caster-binder: ✓ ("whose song pulls sailors toward the rock") | caster-binder: no line key in the words — the model's read of its quote
[concept] resolve: archetype=caster type=Fey typeFrom=the route call themes=beguiling/aquatic mind=sapient style=binder energy=Thunder mix=energy identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: a song that drags hearers toward the rocks [behavior] | a body of tide-brine and surf [body] | the hunger to lead sailors down with her [behavior]
[concept] identity: The siren opens with a note that turns the shoreline into a trap — her brine-song drags every hearer a step toward the cliffs and the rocks, and those who fight the pull stagger as their own bodies betray them. Round after round she keeps singing from her perch, repositioning the whole fight by inches until the sea takes the survivors, and she falls back into tide-cut rock and water when threated, never trading blows if she can drown a foe far from where they stood. She toys with prey's effort and timing with delight, letting a sailor almost reach safety before a broken verse drags him back out.
[concept] lore: She is a tide-witch who was drowned for her singing and rose back out of the surf to see which of the living she can lead back down with her.
[reskin] mind tier held: INT stays 14 against "capable" — the card's 14 is already capable
[reskin] mind tier held: CHA stays 18 against "formidable" — CHA is the attacking score
[reskin] mind tier: WIS 15 -> 10 — the call read this creature as ordinary at CR 7
[reskin] donor: caster-8-binder -> CR 7
[reskin] seats: action <- "a song that drags hearers toward the rocks" | trait <- "a body of tide-brine and surf"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] repair round 1: 1 defect(s) — "Claw" is an anatomical name dealing Slashing on a mind-driven attacker (the attack bonus keys to CHA) — print pays physical damage on mental strikes with implement names (the Dryad's Vine Lash, the Rakshasa's Cursed Touch) or carries a magical type (the Mage's Arcane Burst deals Force); rename to a conjured implement or pick a magical type
[reskin] mental-anatomy stamp: "Claw" Slashing -> Thunder (repair exhausted; the engine picks the magical type)
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the siren" — the call's own answer (kind), built from the name
[reskin] inline form: "the siren" — the model's own reading of the name
[reskin] control spell gated to daily — Suggestion (level 2 control at will is print's CR 13+ shape; at CR 7 it is 1/Day)
[reskin] spell DC coherence: DC 14 -> 15 off Charisma 18 (the stat makes the attack rolls)
[reskin] save dc derived: DC 14 -> 15 (8 + PB 3 + Charisma's 4) — no stat on the sheet reached it
[reskin] the sheet's declared ask: charm — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] the clause is its own quote: trigger "at_will" stands on "a siren whose song pulls sailors toward the rocks" — the call offered no separate quote and needs none (1b)
[reskin] the clause is its own quote: limit "at_will" stands on "a siren whose song pulls sailors toward the rocks" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "a siren whose song pulls sailors toward the rocks" -> has (mechanical) [asked: at_will/at_will/movement] [askMechanic: shove]
[reskin] open asks handed to the idea call: "a siren whose song pulls sailors toward the rocks" [shove]
[reskin] idea anchored: action — "The siren sings a dragging verse at one creature she can see. The targ" answers the GM's "a siren whose song pulls sailors toward the rocks"
[reskin] idea unanchored: trait — "The siren's body is living brine and surf; whenever she is in water or" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 35 of 35 answered; not true of this body: seal, active-toll, random-ray, spew, snare-bolt, drain, zone-seed, blighted-ground, rally, phase-slip, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, spider-climb, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, sealed-body, relic-object, warded-mending, gaze-aura, death-burst, life-drain
[reskin] menu: taste stands down — action answers the GM's "a siren whose song pulls sailors toward the rocks", so role and style do not filter the menu (legality still does); 20 template(s) offered
[reskin] menu pruned: action — push-prone (the sheet cannot render them)
[reskin] signature idea (action): "The siren sings a dragging verse at one creature she can see. The target must succeed on a Wisdom saving throw; on a failure, it is charmed by her for a short time and, while charmed, its speed is reduced and it must spend its movement moving as directly as it can toward her (or toward the nearest dangerous drop or water she chooses), as the song pulls it toward the rocks." [action/save/condition] [family: drag] — menu: condition-payoff, wail, lure, ground-burst, pacify, escalating-dread, slow-bolt, sensory-strike, herd, thrown-burst-seed, curse-debt, reveal, wind-up, thrown-burst, zone, execute, throw-retrieve, terror-pulse, disarm, exploiter (+ shelf: delayed-brand, lay-on-hands, aggro-curse, self-invisibility, rampage, patient-defense, second-wind, focus, feint-slip, snap-shot, riposte, answering-strike, bolt-restrain, bolt-drag, bolt-mark, stunning-strike, charge-push, pounce, isolation, charge)
[reskin] lead by this seat's own clause: action — "shove" from the clause this seat serves, not the sheet's "charm"
[reskin] composed candidates: none action — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — shove: disarm
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: disarm (save/movement), lure (save/condition), pacify (save/condition)
[reskin] keys would have bound: action — lure (song, siren)
[reskin] classification handed to the fit call: shape=movement when=at_will often=at_will
[reskin] word match declined by the call: pacify, herd, bolt-drag — the key word does not mean the mechanic here
[reskin] value check: "Drag the Verse" EV 9.4 vs floor 8.8 (one attack of 3) — worth the trade
[reskin] signature template: lure -> Actions/"Drag the Verse" ("the siren sings a dragging verse at one creature; on failure it is charmed and m [verb: song:concept, siren:concept]")
[reskin] keys spent by the action: song
[reskin] signature idea (trait): "The siren's body is living brine and surf; whenever she is in water or heavy spray, she becomes lightly obscured and leaves no trail unless she wishes to, her form blurring into the tide around her." [trait/always/defense] [family: breach] — menu: phobia, terrain-walk, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, shielded-mind, relentless-pursuit, bound, undead-fortitude, mimicry, truth-aura, fear-aura, blurred-form, kill-denial, evasion, guarded-stance
[reskin] composed candidates: none trait — the breach family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does defense; leading: bloodied-fury (always/defense), death-restoration (always/defense), shielded-mind (always/defense)
[reskin] classification handed to the fit call: shape=movement when=at_will often=at_will
[reskin] word match declined by the call: blurred-form, mimicry, bound, terrain-walk, relentless-pursuit — the key word does not mean the mechanic here
[reskin] closest refused: trait — "blurred-form" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: forces a creature it can reach to move toward the siren or the rocks, )
[reskin] seat answered, but: the call said "whenever she is in water or heavy spray, she becomes lightly obscured and leaves no trail unless she wishes to, her form" is carried by "Siren's Undertow", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: trait — the call was asked to write a trait for "The siren's body is living brine and surf; whenever she is in water or" and wrote no row of that kind (refused: "Siren's Undertow" — a trait is not a save — the save form takes stat, target and effect as fields and the engine renders the sentence) (it belongs in the description)
[reskin] seat asked again: trait — the first answer was refused ("Siren's Undertow" — a trait is not a save — the save form takes stat, target and effect as fields and the eng); asking once more with the reason
[reskin] seat answered, but: the call said "whenever she is in water or heavy spray, she becomes lightly obscured and leaves no trail unless she wishes to, her form" is carried by "Drag the Verse", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: trait — the call was asked to write a trait for "The siren's body is living brine and surf; whenever she is in water or" and wrote no row of that kind
[reskin] seat refused twice: trait — first: "Siren's Undertow" — a trait is not a save — the save form takes stat, target and effect a; second: you wrote no row of the kind asked for (a trait); the seat stays empty
[reskin] closest refused — subject flipped: trait — the call named "blurred-form" nearest and judged its subject FLIPPED against the clause (forces a creature it can reach to move toward the siren or the rocks, ); a row that turns the clause around is worse than no row, so the seat stays empty (the critic's §3, homebrew40 2026-11-05)
[reskin] decline reason: trait — the call answered none and names it "no_fit"
[reskin] signature miss: trait — "The siren's body is living brine and surf; whenever she is in water or heavy spray, she becomes lightly obscured and leaves no trail unless she wishes to, her form blurring into the tide around her." [trait/always/defense] — the model found no template that holds it (offered: bloodied-fury, death-restoration, shielded-mind, undead-fortitude, mimicry, blurred-form, evasion, guarded-stance, phobia, terrain-walk, blood-frenzy, pack-tactics, relentless-pursuit, bound, kill-denial, truth-aura, fear-aura)
[reskin] sort: "a siren whose song pulls sailors toward the rocks" — not something a row can do (creature's story/flavor concept, not a table action)
[reskin] weapons answered: Claw = none; Brine Bolt = none; Undertow Note = none; Siren's Verse = none
[reskin] weapon declined: "Brine Bolt" reads crossbow from its name, but the call answered none — the row carries no weapon
[reskin] weapon table: "Brine Bolt" — a launcher, never thrown, range 80/320
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] name-canon stands down: the path answered homebrew on "a siren whose song pulls sailors toward " and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] multiattack replacement clause: It can replace one attack with a use of Undertow Note.
[reskin] free-row budget by card size: CR 7 sits in band 6-9, where print runs 3-5 rows (p20-p90, Multiattack excluded); this card already carries 5 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] row binds its clause: "Drag the Verse" answers "a siren whose song pulls sailors toward the rocks" — the keys it matched came from that clause, so the coverage credit has a receipt
[reskin] ask vs row ok: "a siren whose song pulls sailors toward the rocks" -> "Drag the Verse" — trigger at_will, limit at_will
[reskin] save re-derived after a retype: Actions/Undertow Note — a Constitution save for a condition the row IMPOSES, which calls for Strength or Dexterity (A2: a condition the row merely requires does not pick the stat)
[reskin] lint fixed: prone-duration — the lint's own deterministic surgery, applied before the gate reads the sheet
[reskin] lint: 0 findings
[reskin] audit: [Claw: A claw attack dealing Thunder damage has no …ng impact. (about: "17 (3d8 + 4) Thunder damage"), Brine Bolt: A brine/water projectile deals pure Th…: "range 80/320 ft. 13 (2d8 + 4) Thunder damage"), Undertow Note: The name promises an undertow that …damage, and the target has the Prone condition."), Drag the Verse: The trigger references "the siren'…n 60 feet that can see or hear the siren's song"), Drag the Verse: The entry is written as a save wit… 60 feet that can see or hear the siren's song.")]
[reskin] audit defect: Actions/"Claw" [catalog] high misnamed — A claw attack dealing Thunder damage has no shared physical cause with a slashing/bone strike, contradicting the entry's name and anatomy. — Change the damage type to Slashing, or rename the attack to reflect a sonic/bludgeoning impact. (about: "17 (3d8 + 4) Thunder damage")
[reskin] audit defect: Actions/"Brine Bolt" [catalog] high misnamed — A brine/water projectile deals pure Thunder damage, so the name and element promised by the entry are not delivered. — Deal Cold or Piercing damage, or rename to something sonic that matches the Thunder payload. (about: "range 80/320 ft. 13 (2d8 + 4) Thunder damage")
[reskin] audit defect: Actions/"Undertow Note" [catalog] high misnamed — The name promises an undertow that would drag a target, but the text only deals Thunder damage and knocks it Prone, delivering none of the pull the fiction implies. — Add forced movement toward the siren on a failed save, or rename the entry to describe the sonic knockdown. (about: "Strength Saving Throw: DC 15, one creature within 60 feet. Failure: 14 (4d6) Thunder damage, and the target has the Prone condition.")
[reskin] audit defect: Actions/"Drag the Verse" [catalog] high dead_reference — The trigger references "the siren's song," a state or effect that no entry defines or creates, leaving the GM unable to determine who qualifies. — Define the song as an ongoing state, or reword the target clause to reference the siren plainly. (about: "one creature within 60 feet that can see or hear the siren's song")
[reskin] audit defect: Actions/"Drag the Verse" [catalog] medium open_ended — The entry is written as a save without any action cost, trigger, or usage limit, so the GM cannot tell when it is spent or how often. — Bind it to an explicit action or to the Multiattack/one-per-turn structure, or state it as a passive on perception. (about: "*Wisdom Saving Throw:* DC 15, one creature within 60 feet that can see or hear the siren's song.")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] [gap] forces a creature it can reach to move toward the siren or the rocks, rather than merely concealing her own body — "The siren's body is living brine and surf; whenever she is in water or heavy spray, she becomes lightly obscured and leaves no trail unless she wishes to, her form blurring into the tide around her." — Brinebone Siren [seat: trait [trait/always/defense]] (closest offered: blurred-form) [effect: movement] [menu: bloodied-fury death-restoration shielded-mind undead-fortitude mimicry blurred-form evasion guarded-stance phobia terrain-walk blood-frenzy pack-tactics relentless-pursuit bound kill-denial truth-aura fear-aura] [same-cell unoffered: false-appearance shell-withdraw uncanny-sense patient-defense sealed-body relic-object] [same-seat rejected: false-appearance:body-verdict adhesive:role spider-climb:body-verdict aberrant-ground:body-verdict faultless-tracker:body-verdict web-walker:body-verdict uncanny-sense:body-verdict earth-glide:movement tunneler:movement berserk:role marking-light:body-verdict sealed-body:body-verdict relic-object:body-verdict assassinate:role death-burst:body-verdict] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path homebrew
[reskin] done: "Brinebone Siren" — donor caster-8-binder, CR 7
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
```

---

## 02-mire-lantern

## 02. Mire Lantern — CR 3

**Input:** `a marsh light that lures travellers off the path`
**Donor:** lurker-2-trap -> CR 3
**Signature:** library

### Block
```
Mire Lantern

Small Undead, Neutral

AC 12
Initiative +1 (11)

HP 66 (12d6 + 24)

Speed 20 ft., Fly 20 ft. (hover)

MOD
SAVE
STR
17
+3
+5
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
+2
CHA
18
+4
+4

Skills Stealth +5

Immunities Poison; Exhaustion, Poisoned

Senses darkvision 60 ft.; Passive Perception 14

Languages Common plus the languages it knew in life

CR 3 (XP 700; PB +2)

Traits

Adhesive Hide. The mire lantern adheres to anything that touches it. A Huge or smaller creature adhered to the mire lantern has the Grappled condition (escape DC 13).

Actions

Necrotic Claw. Melee Attack Roll: +5 (with Advantage if the target is Grappled by the mire lantern), reach 5 ft. 21 (4d8 + 3) Necrotic damage.

Marshlight Lure (Recharge 5-6). Wisdom Saving Throw: DC 12, one creature within 60 feet that can see or hear the mire lantern's cold glow. Failure: The target has the Charmed condition until the end of its next turn. While Charmed this way, if the target is more than 5 feet from the mire lantern, the target moves on its turn toward the mire lantern by the most direct route, trying to get within 5 feet of the mire lantern. It doesn't avoid Opportunity Attacks; however, before moving into damaging terrain and whenever it takes damage from a source other than the mire lantern, the target repeats the save, ending the effect on itself on a success.

Bonus Actions

False Form. The mire lantern shape-shifts to resemble a Medium or Small object while retaining its game statistics, or it returns to its true form. While it is motionless in its false form, it is indistinguishable from an ordinary object.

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
[route] lurker-trap type=Undead mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | lurker-trap: ✓ ("a marsh light that lures travellers off ") | lurker-trap: no line key in the words — the model's read of its quote
[concept] name: provided_name rejected — "a marsh light that lures travellers off …" is the description, not a name
[concept] resolve: archetype=lurker type=Undead typeFrom=the route call themes=grave/beguiling mind=sapient style=trap energy=Necrotic mix=energy identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: luring travellers off the path with false light [behavior] | a cold, pale glow over deadly mire [aura] | a body of rotting marsh-mist and drowned flesh [body]
[concept] identity: The marsh light hangs in the air as a pale, cold grave-glow thought to be swampfire, waiting in the fog over bad ground until travellers step off the path toward it. Then it drifts, retreating just ahead of reaching hands and drawing them deeper into dead water and sucking mire, growing colder but never brighter. It will not fight; if struck it flickers away through the reeds and mist, returning later to hang over the bog it drowned its last pilgrim in.
[concept] lore: A drowned soul that rotted into pure false hope, it glows only to lead the living down where it sank, because it cannot leave the mire until someone trade places with it.
[reskin] mind tier: INT 5 -> 15 — the call read this creature as capable at CR 3
[reskin] mind tier: WIS 13 -> 18 — the call read this creature as formidable at CR 3
[reskin] mind tier: CHA 8 -> 18 — the call read this creature as formidable at CR 3
[reskin] donor: lurker-2-trap -> CR 3
[reskin] row gated out: Swallow (engulf) — the concept did not claim this mechanic
[reskin] seats: action <- "luring travellers off the path with false light" | trait <- "a cold, pale glow over deadly mire"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] repair round 1: 1 defect(s) — "Grave-Chill Touch" deals Cold but this creature's energy is Necrotic — use Necrotic or a physical type
[reskin] repair round 2: 1 defect(s) — name "Grave-Chill Touch" claims an element its damage (Necrotic/Necrotic) does not pay
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the mire lantern" — the call's own answer (kind), built from the name
[reskin] inline form: "the mire lantern" — the model's own reading of the name
[reskin] the sheet's declared ask: charm — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a marsh light" -> has (descriptive), head | "lures travellers off the path" -> has (mechanical) [asked: condition] [askMechanic: charm]
[reskin] open asks handed to the idea call: "lures travellers off the path" [charm] (1 descriptive head(s) withheld — the call is shown asks, not the creature)
[reskin] idea anchored: action — "The mire lantern turns its cold glow fully on one creature it can see," answers the GM's "lures travellers off the path"
[reskin] idea unanchored: trait — "Mire Glow. The mire lantern sheds pale, cold light in a radius around " names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 34 of 34 answered; not true of this body: seal, wail, active-toll, random-ray, spew, snare-bolt, blighted-ground, shell-withdraw, coating, heated-body, absorption, bloodied-burst, resonant-body, spider-climb, aberrant-ground, faultless-tracker, web-walker, noxious-aura, uncanny-sense, relic-object, warded-mending, mimicry, gaze-aura, blurred-form, death-burst, kill-denial, hook-rider
[reskin] menu: taste stands down — action answers the GM's "lures travellers off the path", so role and style do not filter the menu (legality still does); 17 template(s) offered
[reskin] menu pruned: action — exploiter, push-prone, phase-slip (the sheet cannot render them)
[reskin] signature idea (action): "The mire lantern turns its cold glow fully on one creature it can see, and that creature must make a Wisdom saving throw; on a failure it is Charmed by the mire lantern for a time, its speed is halved as it feels the marshwater cold seep upward, and while Charmed in this way it moves willingly toward the mire lantern along whatever ground lies between, needing no further invitation to leave the pa" [action/save/condition] [family: mark] — menu: condition-payoff, lure, ground-burst, pacify, escalating-dread, terror-pulse, slow-bolt, sensory-strike, drain, zone-seed, execute, throw-retrieve, disarm, thrown-burst-seed, curse-debt, reveal, wind-up (+ shelf: delayed-brand, patient-defense, self-invisibility, focus, feint-slip, rampage, lay-on-hands, second-wind, aggro-curse, riposte, answering-strike, charge-push, pounce, isolation, life-drain, charge)
[reskin] composed candidates: none action — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — charm: lure, pacify
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: lure (save/condition), pacify (save/condition), escalating-dread (save/condition)
[reskin] keys would have bound: action — lure (lure, light)
[reskin] classification handed to the fit call: shape=condition
[reskin] word match declined by the call: pacify, escalating-dread, terror-pulse, sensory-strike, reveal, condition-payoff, slow-bolt, drain, execute, curse-debt — the key word does not mean the mechanic here
[reskin] value check: "Marshlight Lure" EV 12.7 vs floor 12 (one attack of 1) — worth the trade
[reskin] signature template: lure -> Actions/"Marshlight Lure" ("that creature must make a Wisdom saving throw; on a failure it is Charmed by the [verb: lure:concept, light:concept, lantern:idea, glow:idea]")
[reskin] keys spent by the action: lure
[reskin] signature idea (trait): "Mire Glow. The mire lantern sheds pale, cold light in a radius around it, and it drifts through the mist and across sucking mire, reeds and dead water as though they were open ground. The light is the …; the ease of movement is why a pilgrim who follows it can never close the distance." [trait/always/movement] [family: breach] — menu: phobia, terrain-walk, energy-aura, bloodied-fury, blood-frenzy, pack-tactics, shielded-mind, evasion, relentless-pursuit, bound, marking-light, undead-fortitude, truth-aura, fear-aura, assassinate, berserk
[reskin] composed candidates: none trait — the breach family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does movement; leading: terrain-walk (always/movement), relentless-pursuit (always/movement), bound (always/movement)
[reskin] keys would have bound: trait — terrain-walk (marsh)
[reskin] classification handed to the fit call: shape=condition
[reskin] word match declined by the call: terrain-walk, relentless-pursuit, energy-aura, fear-aura, marking-light — the key word does not mean the mechanic here
[reskin] closest refused: trait — "terrain-walk" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: draws creatures toward the light, pulling them off their route against)
[reskin] seat answered, but: the call said "Mire Glow." is carried by "Will-o'-Wisp Glow", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: trait — the call was asked to write a trait for "Mire Glow. The mire lantern sheds pale, cold light in a radius around " and wrote no row of that kind (refused: "Will-o'-Wisp Glow" — a trait is not a save — the save form takes stat, target and effect as fields and the engine renders the sentence) (it belongs in the description)
[reskin] seat asked again: trait — the first answer was refused ("Will-o'-Wisp Glow" — a trait is not a save — the save form takes stat, target and effect as fields and the en); asking once more with the reason
[reskin] seat answered, but: the call said "Mire Glow." is carried by "Pilgrim's Pull", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: trait — the call was asked to write a trait for "Mire Glow. The mire lantern sheds pale, cold light in a radius around " and wrote no row of that kind
[reskin] seat refused twice: trait — first: "Will-o'-Wisp Glow" — a trait is not a save — the save form takes stat, target and effect ; second: you wrote no row of the kind asked for (a trait); the seat stays empty
[reskin] closest refused — subject flipped: trait — the call named "terrain-walk" nearest and judged its subject FLIPPED against the clause (draws creatures toward the light, pulling them off their route against); a row that turns the clause around is worse than no row, so the seat stays empty (the critic's §3, homebrew40 2026-11-05)
[reskin] decline reason: trait — the call answered none and names it "no_fit" — the GM's words key terrain-walk, which the pool did not offer for this idea's declared trigger (since 2026-10-27 the keys rank and gate but no longer inject)
[reskin] key match declined: trait — "terrain-walk" is keyed by the GM's marsh and was on the call's menu, which the call read as a collision, not the mechanic; since 2026-10-26 the words no longer seat it first — the idea's stamps order the menu — so this records a decline, not an overruled nomination
[reskin] signature miss: trait — "Mire Glow. The mire lantern sheds pale, cold light in a radius around it, and it drifts through the mist and across sucking mire, reeds and dead water as though they were open ground. The light is the …; the ease of movement is why a pilgrim who follows it can never close the distance." [trait/always/movement] — the model found no template that holds it (offered: terrain-walk, relentless-pursuit, bound, phobia, bloodied-fury, blood-frenzy, pack-tactics, shielded-mind, evasion, marking-light, undead-fortitude, assassinate, berserk, energy-aura, truth-aura, fear-aura)
[reskin] seat owes nothing: the trap line was the model's read of its quote, not a key in the words (a hermit was handed Assassinate, day-one 2026-09-30)
[reskin] sort: "lures travellers off the path" — already on the sheet as "Marshlight Lure" (charms and drags creatures toward it)
[reskin] weapons answered: Grave-Chill Touch = none; Witching Glow = none
[reskin] languages by mind: "None" -> "Common plus the languages it knew in life" (sapient)
[reskin] immunities stamped for type: Undead -> Poison; Exhaustion, Poisoned
[reskin] name-canon stands down: the path answered homebrew on "a marsh light that lures travellers off " and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] vulnerability rejected — "Radiant" has no warrant in the concept's own text (print's default is none)
[reskin] dead control row: "Marshlight Lure (Recharge 5-6)" takes a Recharge — an at-will condition action with no Multiattack to join is a whole action for a condition, and print gates that shape
[reskin] row binds its clause: "Marshlight Lure" answers "lures travellers off the path" — the keys it matched came from that clause, so the coverage credit has a receipt
[reskin] lint: 0 findings
audit finding below confidence gate: Marshlight Lure The forced movement clause adds two nested repeat-save triggers and a damage-source comparison that force the GM to track who dealt each hit, making the row slow and ambiguous in play.
[reskin] audit: [Adhesive Hide: The trait imposes Grappled as a rid…tern has the Grappled condition (escape DC 13)."), Drowning Grasp: The name promises a drowning/grapp…e if the target is Grappled by the mire lantern"), Marshlight Lure (Recharge 5-6): The targeting sens…at can see or hear the mire lantern's cold glow")]
[reskin] audit rename: "Drowning Grasp" -> "Necrotic Claw"
[reskin] audit defect: Traits/"Adhesive Hide" [print] medium open_ended — The trait imposes Grappled as a rider on touching but gives no trigger timing for when contact counts or how a creature that merely brushes past is chosen. — State the trigger explicitly (a creature touches it, hits it with a melee attack, or is hit by its melee attack) so the GM knows when to apply the grapple. (about: "The mire lantern adheres to anything that touches it. A Huge or smaller creature adhered to the mire lantern has the Grappled condition (escape DC 13).")
[reskin] audit defect: Actions/"Marshlight Lure" [catalog] high wording — The targeting sense is inconsistent: a creature can see a glow, but 'hear' a glow makes no sense, so the trigger is ambiguous. — Use 'see or hear the mire lantern' or 'see its cold glow' only, so the sense used matches the lure. (about: "one creature within 60 feet that can see or hear the mire lantern's cold glow")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] [gap] draws creatures toward the light, pulling them off their route against their will — "Mire Glow. The mire lantern sheds pale, cold light in a radius around it, and it drifts through the mist and across sucking mire, reeds and dead water as though they were open ground. The light is the …; the ease of movement is why a pilgrim who follows it can never close the distance." — Mire Lantern [seat: trait [trait/always/movement]] (closest offered: terrain-walk) [effect: movement] [menu: terrain-walk relentless-pursuit bound phobia bloodied-fury blood-frenzy pack-tactics shielded-mind evasion marking-light undead-fortitude assassinate berserk energy-aura truth-aura fear-aura] [same-cell unoffered: blink spider-climb aberrant-ground web-walker earth-glide tunneler self-invisibility rally focus feint-slip phase-slip] [same-seat rejected: false-appearance:engine-family adhesive:engine-family spider-climb:body-verdict aberrant-ground:body-verdict faultless-tracker:body-verdict web-walker:body-verdict death-restoration:cr-range uncanny-sense:body-verdict earth-glide:movement tunneler:movement sealed-body:role relic-object:body-verdict guarded-stance:role mimicry:body-verdict blurred-form:body-verdict death-burst:body-verdict kill-denial:body-verdict] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path homebrew
[reskin] done: "Mire Lantern" — donor lurker-2-trap, CR 3
[reskin] ledger: 1 ask(s) — 1 answered (0 by receipt or anchor, 0 handed, 1 by the sort), 0 mismatch, 0 open
```

---

## 03-ford-maiden

## 03. Ford Maiden — CR 5

**Input:** `a river maiden who calls men into the water`
**Donor:** brute-5-grappler -> CR 5
**Signature:** library

### Block
```
Ford Maiden

Medium Fey, Neutral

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

Skills Athletics +6, Perception +7

Immunities Cold

Senses darkvision 60 ft.; Passive Perception 17

Languages Common

CR 5 (XP 1,800; PB +3)

Traits

Ripplesless Stride. The maiden can move across the surface of water as if it were solid ground and can submerge and emerge without a ripple, and while she is in water she leaves no wake and can take the Hide action even when only lightly obscured by the water, unless the observer can see through water.

Actions

Multiattack. The maiden makes two Grasping Arms attacks. It can replace one attack with a use of River's Call.

Grasping Arms. Melee Attack Roll: +6, reach 5 ft. 12 (2d8 + 3) Bludgeoning damage plus 7 (2d6) Cold damage. If the target is a Large or smaller creature, it has the Grappled condition (escape DC 14). While Grappled, the target has the Restrained condition.

River's Call. Wisdom Saving Throw: DC 13, one creature within 60 feet that can see or hear the Ford Maiden's song. Failure: The target has the Charmed condition until the end of the maiden's next turn. While Charmed this way, if the target is more than 5 feet from the maiden, the target moves on its turn toward the maiden by the most direct route, trying to get within 5 feet of the maiden. It doesn't avoid Opportunity Attacks; however, before moving into damaging terrain and whenever it takes damage from a source other than the maiden, the target repeats the save, ending the effect on itself on a success.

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
[path] homebrew — "a river maiden who calls men into the water" (call)
[route] brute-grappler type=Fey mechanics=grapple, engulf — casts: the call reads no worked magic here | hold_shape: grip on the GM's own words "calls men into the water" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-grappler: ✓ ("calls men into the water") | brute-grappler: no line key in the words — the model's read of its quote
[concept] resolve: archetype=brute type=Fey typeFrom=the route call themes=beguiling/aquatic mind=sapient style=grappler energy=Cold mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: grapple, engulf
[concept] signature elements: a song that draws men into the water [behavior] | dragging and holding prey beneath the surface [behavior] | a body of living river-water and trailing weed [body]
[concept] identity: The river maiden waits submerged at a ford or bend, singing with a voice made for drowning, and opens by luring the nearest man to step into the shallows on his own. Once he is knee-deep she rises in a coil of river-water and weed, seizing him with arms and a winding tail and dragging him under to hold him down until he stops fighting. She never leaves the water to chase and never toys with what she cannot reach — she sinks back into the current, bloodied or not, and sings again from below.
[concept] lore: She is the old bargain of the ford, a fey spirit born of drowned promises who keeps the river fed with men in exchange for the crossings it grants, and she wants only the one who steps in willingly.
[reskin] mind tier: INT 4 -> 15 — the call read this creature as capable at CR 5
[reskin] mind tier: WIS 10 -> 18 — the call read this creature as formidable at CR 5
[reskin] mind tier: CHA 4 -> 18 — the call read this creature as formidable at CR 5
[reskin] donor: brute-5-grappler -> CR 5
[reskin] seats: action <- "a song that draws men into the water" | trait <- "a body of living river-water and trailing weed"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] engulf engine: Whelm — the body's own verb
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the maiden" — the call's own answer (kind), built from the name
[reskin] inline form: "the maiden" — the model's own reading of the name
[reskin] the sheet's declared ask: charm — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] the clause is its own quote: trigger "at_will" stands on "calls men into the water" — the call offered no separate quote and needs none (1b)
[reskin] the clause is its own quote: limit "at_will" stands on "calls men into the water" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "a river maiden" -> has (descriptive), head | "calls men into the water" -> has (mechanical) [asked: at_will/at_will/save_single] [askMechanic: charm]
[reskin] open asks handed to the idea call: "calls men into the water" [charm] (1 descriptive head(s) withheld — the call is shown asks, not the creature)
[reskin] idea anchored: action — "The Ford Maiden begins to sing, and the song reaches down the bank and" answers the GM's "calls men into the water"
[reskin] idea unanchored: trait — "The Ford Maiden moves through water as if it were open air — walking o" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 32 of 32 answered; not true of this body: shield-bash, active-toll, random-ray, spew, drain, shell-withdraw, rally, coating, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, aberrant-ground, faultless-tracker, web-walker, noxious-aura, marking-light, sealed-body, relic-object, warded-mending, gaze-aura, death-burst, kill-denial, life-drain
[reskin] engulf engine withheld: Bonus Actions/"Whelm" leaves — the route call read this creature's hold as grip, not contain; the grapple stands and citations of the row are swept
[reskin] menu: taste stands down — action answers the GM's "calls men into the water", so role and style do not filter the menu (legality still does); 16 template(s) offered
[reskin] menu pruned: action — push-prone, exploiter (the sheet cannot render them)
[reskin] signature idea (action): "The Ford Maiden begins to sing, and the song reaches down the bank and into the water: each creature she chooses that can hear her must succeed on a Wisdom saving throw or be charmed for as long as she sings, its speed toward her increased, and it can do nothing on its turns but move toward the nearest bank or shallow water and wade in — a creature that enters the water is charmed to stand there, " [action/save/condition] [family: mark] — menu: condition-payoff, ground-burst, escalating-dread, terror-pulse, herd, thrown-burst-seed, wind-up, execute, lure, pull-through, pacify, slow-bolt, sensory-strike, disarm, curse-debt, reveal (+ shelf: delayed-brand, second-wind, aggro-curse, self-invisibility, focus, rampage, patient-defense, lay-on-hands, feint-slip, answering-strike, riposte, stunning-strike, charge-push, pounce, isolation, charge)
[reskin] composed candidates: none action — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — charm: lure, pacify
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: lure (save/condition), pacify (save/condition), escalating-dread (save/condition)
[reskin] keys would have bound: action — lure, herd (call)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=save_single when=at_will often=at_will
[reskin] word match declined by the call: pacify, escalating-dread, terror-pulse, sensory-strike, reveal, condition-payoff, ground-burst, herd, thrown-burst-seed, wind-up, execute, pull-through, slow-bolt, disarm, curse-debt — the key word does not mean the mechanic here
[reskin] value check: "River's Call" EV 9.9 vs floor 9.4 (one attack of 2) — worth the trade
[reskin] signature template: lure -> Actions/"River's Call" ("each creature that can hear her singing must succeed on a Wisdom saving throw or [verb: call:concept, song:idea]")
[reskin] keys spent by the action: call
[reskin] signature idea (trait): "The Ford Maiden moves through water as if it were open air — walking on the surface of a river or lake as easily as on dry ground, sinking into it and rising again without a ripple — and while she is in water she leaves no wake and can hide there from any creature that cannot see through water." [trait/always/movement] [family: breach] — menu: phobia, terrain-walk, energy-aura, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, uncanny-sense, berserk, shielded-mind, relentless-pursuit, bound, undead-fortitude, mimicry, truth-aura, fear-aura (+ shelf: weapon-lodge)
[reskin] verb gate stands down: trait — no template shares a verb, but 3 template(s) whose declared stamps match the idea (always/movement): terrain-walk, relentless-pursuit, bound; the declared data is the warrant and the call is worth making
[reskin] composed candidates: none trait — the breach family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does movement; leading: terrain-walk (always/movement), relentless-pursuit (always/movement), bound (always/movement)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=save_single when=at_will often=at_will
[reskin] word match declined by the call: terrain-walk, bound, mimicry, uncanny-sense, death-restoration — the key word does not mean the mechanic here
[reskin] closest refused: trait — "terrain-walk" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: a save that drags a chosen victim down into the water and holds it the)
[reskin] seat answered, but: the call said "The maiden moves through water as if it were open air — walking on the surface of a river or lake as easily as on dry gr" is carried by "Ripplesless Stride", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("a save that drags a chosen victim down into the water and holds it the") and wrote a trait instead: "Ripplesless Stride" -> Traits. The maiden can move across the surface of water as if it were solid ground and can submerge and emerge without a ripple,
[reskin] authored row numbers: "Ripplesless Stride" — the call declared 0 number(s) promised
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Ripplesless Stride" ("The Ford Maiden moves through water as if it were open air — walking on the surface of a river or lake as easily as on dry ground, sinking into it and rising ag [authored: the catalog held no shape for it]")
[reskin] sort: "calls men into the water" — already on the sheet as "River's Call" (Draws creatures toward the maiden)
[reskin] weapons answered: Grasping Arms = none
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] element immunity: Cold — the call read this creature's energy as Cold and print gives a body of its element immunity to it (Winter Wolf, Hell Hound, Remorhaz: 8 of 8 immune, 0 resistant); its melee rows stay physical
[reskin] element immunity: Cold (merged into the header write)
[reskin] immunities stamped for type: Fey -> Cold
[reskin] name-canon stands down: the path answered homebrew on "a river maiden who calls men into the wa" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] multiattack replacement clause: It can replace one attack with a use of River's Call.
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Ripplesless Stride" [no template]
[reskin] row binds its clause: "River's Call" answers "calls men into the water" — the keys it matched came from that clause, so the coverage credit has a receipt
[reskin] ask vs row ok: "calls men into the water" -> "River's Call" — trigger at_will, limit at_will
[reskin] lint: 0 findings
[reskin] element claim revoked: "Ripplesless Stride" claims "a song that draws men into the water" but the audit judged that nothing in the row carries it; the name advertises nothing, so the row stands as decoration
[reskin] sameness: 1 of 1 free row(s) express nothing their rules carry — counted as decoration ("Ripplesless Stride")
[reskin] audit: [Ripplesless Stride: The trait is named for silent …ater, unless the observer can see through water"), River's Call: The charm ends only on the maiden's …er than the maiden, the target repeats the save"), River's Call: The row's fiction is luring men into…ndition until the end of the maiden's next turn")]
[reskin] audit defect: Traits/"Ripplesless Stride" [model-written] medium weak — The trait is named for silent rippling yet its mechanical payload is a Hide permission that duplicates nothing thematic and duplicates the water-surface feature with a stealth perk the creature's own song (audible to 60 feet) immediately undercuts. — Give the trait a payload tied to drawing creatures into the water, or drop the Hide clause rather than leave the water-walking trait also carrying stealth. (about: "can take the Hide action even when only lightly obscured by the water, unless the observer can see through water")
[reskin] audit defect: Actions/"River's Call" [catalog] high other — The charm ends only on the maiden's next turn, so the repeat-save triggers ('before moving into damaging terrain', 'whenever it takes damage from a source other than the maiden') can essentially never fire within the charm's one-round lifetime, making the escape clause dead weight a GM must still adjudicate. — Extend the charm duration so the listed repeat-save triggers have a window to occur, or drop the triggers. (about: "before moving into damaging terrain and whenever it takes damage from a source other than the maiden, the target repeats the save")
[reskin] audit defect: Actions/"River's Call" [catalog] high undelivered — The row's fiction is luring men into the water, but the effect merely pulls the target to within 5 feet on its own turn for one round and grants no water entry, no drowning, no restraint — the lure never delivers a threat. — Add a consequence that triggers when the charmed target reaches the maiden or enters water, so the call actually draws victims in. (about: "The target has the Charmed condition until the end of the maiden's next turn")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] clause unresolved: "Ripplesless Stride" carries "The maiden moves through water as if it were open air — ", which matches no clause on the sheet — no coverage credit by id
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 0 expressed, 1 decoration, 1 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] done: "Ford Maiden" — donor brute-5-grappler, CR 5
[reskin] ledger: 1 ask(s) — 1 answered (0 by receipt or anchor, 0 handed, 1 by the sort), 0 mismatch, 0 open
```

---

## 04-sanguine-bounty

## 04. Sanguine Bounty — CR 5

**Input:** `a bounty hunter who always finds whoever he has wounded`
**Donor:** lurker-5 -> CR 5
**Signature:** library

### Block
```
Sanguine Bounty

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

Faultless Tracker. When the bounty damages another creature, it can choose that creature as its quarry, replacing any earlier one. The bounty knows the direction and distance to its quarry as long as the two of them are on the same plane of existence.

Actions

Multiattack. The bounty makes three Longsword attacks. It can replace one attack with a use of Shield Bash.

Longsword. Melee Attack Roll: +7, reach 5 ft. 11 (2d6 + 4) Slashing damage.

Shield Bash. Strength Saving Throw: DC 15, one creature within 5 feet that the bounty can see. Failure: 9 (2d4 + 4) Bludgeoning damage. If the target is a Medium or smaller creature, it has the Prone condition.

Bonus Actions

Sanguine Quarry (2/Day). The bounty has Advantage on the next attack roll it makes before the end of its turn.

Reactions

Riposte. Trigger: A creature within 5 feet of the bounty misses it with a melee attack roll. Response: The bounty makes one Longsword attack against that creature.

Parry. Trigger: The bounty is hit by a melee attack roll while holding a weapon. Response: The bounty adds 3 to its AC against that attack, possibly causing it to miss.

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
[path] class_npc — class fighter — "bounty hunter" (call)
[route] lurker type=Humanoid mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | lurker: ✓ ("always finds whoever he has wounded") | lurker: no line key in the words — the model's read of its quote
[concept] name: provided_name rejected — "a bounty hunter who always finds whoever…" is the description, not a name
[concept] resolve: archetype=lurker type=Humanoid typeFrom=the route call themes=armed/mind mind=sapient style=— energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: never losing a wounded mark [behavior] | scarred iron blade and finding-mark [object] | the cold certainty of the chase [aura]
[concept] identity: The bounty hunter opens by striking from cover at a target he has already wounded before, and from that instant the wound itself becomes the leash — blood or iron-mark left on the prey pulses in his own veins, so he always knows the bearing and distance to it. Each round after, he shadows his quarry's movements and closes only where the path is forced, striking to wound again rather than to kill, because a fleeing wounded target carries his mark farther and a live one is worth more coin. He is patient and businesslike under pressure, never toying, and he withdraws — but never abandons the mark — if the fight turns against him, circling to wound from a new angle.
[concept] lore: A scarred tracker who sells his finding-mark to whoever pays, he draws a sliver of iron across his palm at the contract's signing and can thereafter sense every creature whose wound his iron has tasted, following them across kingdoms until the debt of blood is collected.
[reskin] [path] class body: the fighter stands on the Gladiator — the class's own print block, nearest CR 5
[reskin] print canon defenses: HP 81 -> 112, AC 15 -> 16 — the Gladiator's at its own CR (a kobold sat at 21 HP where print is 7, critic form-ten 2026-10-01)
[reskin] print canon armor: 16 (studded leather, shield) — print's Gear line; the 2014 sheet prints it (the Goblin Boss wore "splint", canaries 2026-10-12)
[reskin] print canon array: STR 18, DEX 15, CON 16, INT 10, WIS 12, CHA 15 — the Gladiator's at its own CR; attack +6 -> +7, DC 15 (print's)
[reskin] donor: lurker-5 -> CR 5
[reskin] row gated out: Teleport (teleport) — the concept did not claim this mechanic
[reskin] seats: action <- "never losing a wounded mark" | trait <- "scarred iron blade and finding-mark"
[reskin] [path] decides: class_npc on the Gladiator · class fighter (the matcher would have said homebrew)
[reskin] print canon: "a bounty hunter who always finds whoever he has wounded" heads on the Gladiator — print's rows ride along; the seat stays
[reskin] class kit: fighter — "bounty hunter": Riposte (riposte)
[reskin] inline declared: "the bounty" — the call's own answer (kind), built from the name
[reskin] inline form: "the bounty" — the model's own reading of the name
[reskin] the sheet's declared ask: track — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a bounty hunter" -> has (mechanical) [asked: condition] [askMechanic: track] | "always finds whoever he has wounded" -> has (mechanical) [asked: condition] [askMechanic: track]
[reskin] open asks handed to the idea call: "always finds whoever he has wounded" [track]
[reskin] idea anchored: action — "The bounty marks one creature he can see as his Quarry, etching a blee" answers the GM's "always finds whoever he has wounded"
[reskin] idea unanchored: trait — "Iron-tasted blood sings back to him: whenever a creature within reach " names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 35 of 35 answered; not true of this body: gaze-single, seal, wail, active-toll, random-ray, spew, snare-bolt, drain, zone-seed, blighted-ground, blink, shell-withdraw, phase-slip, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, terrain-walk, aberrant-ground, web-walker, marking-light, warded-mending, mimicry, gaze-aura, blurred-form, death-burst, hook-rider, life-drain
[reskin] menu: taste stands down — action answers the GM's "always finds whoever he has wounded", so role and style do not filter the menu (legality still does); 15 template(s) offered
[reskin] signature idea (action): "The bounty marks one creature he can see as his Quarry, etching a bleeding iron sigil into the air before him; while the mark lasts, he always knows which direction and how far away the Quarry is, even across planes, and his Iron Blade attacks against the marked target score a critical hit on a roll of 19 or 20." [action/always/condition] [family: mark] — menu: execute, lure, ground-burst, pacify, escalating-dread, terror-pulse, slow-bolt, sensory-strike, zone, disarm, push-prone, thrown-burst-seed, curse-debt, reveal, wind-up (+ shelf: delayed-brand, patient-defense, self-invisibility, focus, feint-slip, coating, rampage, lay-on-hands, second-wind, aggro-curse, affliction, contagion, stunning-strike, charge-push, pounce, isolation, charge)
[reskin] composed candidates: none action — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — track: slow-bolt
[reskin] menu ordered by the idea's stamps: action — idea fires always/does condition; leading: slow-bolt (save/movement), lure (save/condition), pacify (save/condition)
[reskin] keys would have bound: action — affliction, rampage (wound)
[reskin] classification handed to the fit call: shape=condition
[reskin] word match declined by the call: slow-bolt, lure, pacify, escalating-dread, terror-pulse, sensory-strike, zone, push-prone, affliction, execute, ground-burst, disarm, thrown-burst-seed, curse-debt, wind-up, delayed-brand, aggro-curse — the key word does not mean the mechanic here
[reskin] closest refused: action — "reveal" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: marks one target so the creature always knows its direction and distan)
[reskin] seat authored nothing: action — the call was asked to write an action for "The bounty marks one creature he can see as his Quarry, etching a blee" and wrote no row of that kind
[reskin] seat asked again: action — the first answer was refused (you wrote no row of the kind asked for (an action)); asking once more with the reason
[reskin] seat authored nothing: action — the call was asked to write an action for "The bounty marks one creature he can see as his Quarry, etching a blee" and wrote no row of that kind (refused: "Bloody Summons" — the row does nothing on a failed save — say what the target suffers: a condition it gains, a forced movement, or damage)
[reskin] seat refused twice: action — first: you wrote no row of the kind asked for (an action); second: "Bloody Summons" — the row does nothing on a failed save — say what the target suffers: a ; the seat stays empty
[reskin] the declared ask's own template lands: action — the sheet's declared ask is "track", the seat that carries it ended with no row, and "focus" answers that mechanic and was not declined as a word mismatch (owner's R4)
[reskin] pick kept on the GM's own words: action — "focus" has no key-table verb, but the call quotes "a bounty hunter who always finds whoever he has wounded" from the description
[reskin] seat takes its clause: "Sanguine Quarry (2/Day)" is HANDED "always finds whoever he has wounded" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature template: focus -> Bonus Actions/"Sanguine Quarry (2/Day)" ("The idea wants a lasting mark that lets the hunter always know and find his woun [shape fit, no verb match]")
[reskin] signature idea (trait): "Iron-tasted blood sings back to him: whenever a creature within reach takes Slashing damage from his Iron Blade, he senses its exact position and condition until the end of his next turn, and it cannot hide from him by mundane means. He has advantage on any check to follow its trail." [trait/always/movement] [family: sentinel] — menu: spider-climb, phobia, faultless-tracker, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, uncanny-sense, shielded-mind, evasion, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura, assassinate, kill-denial, berserk
[reskin] composed candidates: none trait — the sentinel family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: trait — track: faultless-tracker, uncanny-sense, bound, truth-aura
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does movement; leading: faultless-tracker (always/condition), uncanny-sense (always/defense), bound (always/movement)
[reskin] keys would have bound: trait — bloodied-fury (wounded)
[reskin] classification handed to the fit call: shape=condition
[reskin] word match declined by the call: uncanny-sense, bound, relentless-pursuit — the key word does not mean the mechanic here
[reskin] trait renamed: "Sanguine Quarry" already names a row — the trait ships as "Faultless Tracker", its template's own name
[reskin] signature template (trait): faultless-tracker -> Traits/"Faultless Tracker" ("whenever a creature takes Slashing damage from his Iron Blade, he senses its exa [verb: trail:idea, follows:idea, cannot hide:idea]")
[reskin] sort: "a bounty hunter" — not something a row can do (creature kind/identity, part of its description)
[reskin] weapons answered: Iron Blade = dagger
[reskin] weapon declared: "Iron Blade" is a dagger — the call's own answer (the name alone read longsword)
[reskin] weapon dice keep the budget's die: "Iron Blade" is a dagger (d4), but 5d4 passes print's largest d4 attack row (3d4) — "17 (3d8 + 4)" stands
[reskin] speed by concept: dropped Climb 30 ft. — the concept's movement set decides
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] print canon type: the call answered type_source=user for humanoid, but the GM's words do not name it — the Gladiator's own type stands
[reskin] print canon attack: "Spear" keeps print's hybrid frame — reach 5 ft. or range 20/60 ft. (the Gladiator's weapon is thrown)
[reskin] print canon attack: "Iron Blade" -> "Spear" — the Gladiator's own row
[reskin] print canon multiattack: "the bounty makes three Spear attacks. It can replace one attack with a use of Shield Bash." — the Gladiator's own
[reskin] print canon saves: proficient in STR, DEX, CON, WIS — the Gladiator's own set, at this sheet's stats and PB 3 (changed STR, CON, WIS)
[reskin] print canon skills: "Perception +4, Stealth +8" -> "Athletics +10, Performance +5" — the Gladiator's own skills, each derived from this sheet's stat and PB
[reskin] print canon: chassis row leaves — Bonus Actions/"Umbral Step" is the chassis's filler — on a class body the kit owns the class's rows
[reskin] print canon row: Actions/Shield Bash — the Gladiator's own
[reskin] print canon row: Reactions/Parry — the Gladiator's own
[reskin] class weapon: Actions/"Spear" -> "Longsword" — a fighter fights with a longsword, not the Gladiator's
[reskin] dead name still carried — "Shield Bash" names a row that is still on the sheet; no sweep
[reskin] free-row budget by card size: CR 5 sits in band 3-5, where print runs 2-5 rows (p20-p90, Multiattack excluded); this card already carries 6 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] audit: [Sanguine Quarry (2/Day): The name promises the qua…ttack roll it makes before the end of its turn."), Sanguine Quarry (2/Day): This row was written for …ttack roll it makes before the end of its turn."), Sanguine Quarry (2/Day): The entry has no target, …ttack roll it makes before the end of its turn.")]
[reskin] audit rename held — "Sanguine Quarry" was written for the GM's own clause (cl_1fpvpqc), so "Hunter's Focus" does not land; the finding stands as logged
[reskin] audit defect: Bonus Actions/"Sanguine Quarry" [catalog] high undelivered — This row was written for 'always finds whoever he has wounded' but grants no tracking, marking, or find effect at all — it is only a dead Advantage payload. — Give it teeth tied to the wound-tracking ask: a persistent link to the wounded target that the bounty can exploit, rather than a single Advantage roll. (about: "The bounty has Advantage on the next attack roll it makes before the end of its turn.")
[reskin] audit defect: Bonus Actions/"Sanguine Quarry" [catalog] medium untrackable — The entry has no target, range, or condition tying it to a wounded creature, so a GM cannot tell who the Advantage applies against or what qualifies as the 'quarry' — the 'sanguine' and 'quarry' framing floats free of any defined state. — State the target selection (a creature the bounty has damaged) and that the Advantage applies against that creature before the turn ends. (about: "The bounty has Advantage on the next attack roll it makes before the end of its turn.")
[reskin] seed share: 0 of 3 signature row(s) came from a seed — the sameness metric
[reskin] clause id by substring: "Riposte" carries "bounty hunter" which is not a whole clause — the seat surgery cut it; resolved to cl_138y7me
[reskin] [gap] marks one target so the creature always knows its direction and distance, unable to be lost — "The bounty marks one creature he can see as his Quarry, etching a bleeding iron sigil into the air before him; while the mark lasts, he always knows which direction and how far away the Quarry is, even across planes, and his Iron Blade attacks against the marked target score a critical hit on a roll of 19 or 20." — Sanguine Bounty [seat: action [action/always/condition]] (closest offered: reveal) [effect: condition] [menu: slow-bolt lure pacify escalating-dread terror-pulse sensory-strike zone push-prone reveal affliction execute ground-burst disarm thrown-burst-seed curse-debt wind-up delayed-brand aggro-curse] [same-cell unoffered: adhesive phobia faultless-tracker berserk marking-light kill-denial] [same-seat rejected: throw-retrieve:role zone-seed:body-verdict] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 3 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path class_npc
[reskin] done: "Sanguine Bounty" — donor lurker-5, CR 5
[reskin] ledger: 2 ask(s) — 2 answered (0 by receipt or anchor, 2 handed, 0 by the sort), 0 mismatch, 0 open
```

---

## 05-bloodhound

## 05. Bloodhound — CR 3

**Input:** `a hound that never loses a blood trail`
**Donor:** lurker-2 -> CR 3
**Signature:** library

### Block
```
Bloodhound

Medium Beast, Unaligned

AC 14
Initiative +3 (13)

HP 45 (7d8 + 14)

Speed 30 ft.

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

Skills Perception +6, Stealth +7

Senses darkvision 60 ft.; Passive Perception 16

Languages None

CR 3 (XP 700; PB +2)

Traits

Mark Quarry. When the bloodhound damages another creature, it can choose that creature as its quarry, replacing any earlier one. The bloodhound knows the direction and distance to its quarry as long as the two of them are on the same plane of existence.

Actions

Multiattack. The bloodhound makes two Bite attacks.

Bite. Melee Attack Roll: +5 (with Advantage during the first round of each combat), reach 5 ft. 12 (2d8 + 3) Piercing damage.

Bonus Actions

Umbral Step. While in Dim Light or Darkness, the bloodhound takes the Hide action.

Blood Trail (2/Day). The bloodhound has Advantage on the next attack roll it makes before the end of its turn.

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
[path] refused: relation "null" is neither is nor resembles — read as resembles
[path] homebrew — Dire Wolf (resembles) — "a hound that never loses a blood trail" (call)
[route] lurker type=Beast mechanics=none — casts: the call reads no worked magic here | hold_shape: grip on the GM's own words "a hound that never loses a blood trail" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | lurker: ✓ ("never loses a blood trail") | lurker: no line key in the words — the model's read of its quote
[concept] resolve: archetype=lurker type=Beast typeFrom=the route call themes=bestial/terror mind=bestial style=— energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: never loses a blood trail [behavior] | harrying strikes that reopen wounds [behavior] | a body of living, scent-reeking blood [body]
[concept] identity: The blood hound does not chase — it already knows where you are bleeding, and it opens every hunt by circling out of sight downwind and driving a shoulder into the wound-side flank, where the scent is loudest and the guard weakest. Each round after that it harries in a tight ring, snapping at calves and hamstrings to open fresh flow it can taste, never committing to a stand-up fight until its quarry's strides grow short and wet. It is patient to the point of cruelty — it will let wounded prey limp for miles rather than risk a bite, and it does not flee when bloodied, because blood is exactly what it is here for.
[concept] lore: Bred in the kennels of a hunt-god whose huntsman was never satisfied, the blood hound follows any wound that has been opened in its territory and will not stop until the trail itself runs out of blood.
[reskin] mind tier held: INT stays 11 against "ordinary" — the call read this creature as bestial, so only "feeble" could lower its INT
[reskin] mind tier: WIS 12 -> 18 — the call read this creature as formidable at CR 3
[reskin] mind tier: CHA 12 -> 6 — the call read this creature as feeble at CR 3
[reskin] donor: lurker-2 -> CR 3
[reskin] row gated out: Teleport (teleport) — the concept did not claim this mechanic
[reskin] seats: action <- "never loses a blood trail" | trait <- "a body of living, scent-reeking blood"
[reskin] [path] decides: homebrew (the matcher would have said homebrew)
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the bloodhound" — the call's own answer (kind), built from the name
[reskin] inline form: "the bloodhound" — the model's own reading of the name
[reskin] the sheet's declared ask: track — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] lacks not claimed: "never loses a blood trail" reads like a lack to the words, and the call's list did not name it
[reskin] clauses: "a hound" -> has (descriptive), head | "never loses a blood trail" -> has (mechanical) [askMechanic: track]
[reskin] open asks handed to the idea call: "never loses a blood trail" [track] (1 descriptive head(s) withheld — the call is shown asks, not the creature)
[reskin] idea anchored: action — "The bloodhound fixes its gaze on a creature it can see and marks it as" answers the GM's "never loses a blood trail"
[reskin] idea unanchored: trait — "The bloodhound can smell the blood of any creature that is Bloodied or" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 38 of 38 answered; not true of this body: seal, active-toll, random-ray, snare-bolt, drain, zone-seed, blighted-ground, shell-withdraw, coating, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, web-walker, energy-aura, noxious-aura, marking-light, relic-object, warded-mending, mimicry, gaze-aura, blurred-form, death-burst, hook-rider, life-drain
[reskin] menu: taste stands down — action answers the GM's "never loses a blood trail", so role and style do not filter the menu (legality still does); 9 template(s) offered
[reskin] menu pruned: action — phase-slip (the sheet cannot render them)
[reskin] signature idea (action): "The bloodhound fixes its gaze on a creature it can see and marks it as its quarry. Until the start of the hound's next turn, the hound knows the exact location of the marked creature if it is within range, and the hound's Bite attacks against that creature ignore the effects of the Invisible condition." [bonus_action/always/condition] [family: mark] — menu: blink, patient-defense, self-invisibility, focus, feint-slip, rampage, lay-on-hands, second-wind, aggro-curse (+ shelf: gaze-single, execute, wail, lure, pull-through, ground-burst, spew, pacify, escalating-dread, terror-pulse, slow-bolt, sensory-strike, delayed-brand, zone, disarm, push-prone, thrown-burst-seed, curse-debt, reveal, wind-up, riposte, answering-strike, affliction, contagion, charge-push, pounce, isolation, charge)
[reskin] composed candidates: none action — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — track: focus, feint-slip
[reskin] menu ordered by the idea's stamps: action — idea fires always/does condition; leading: focus (always/movement), feint-slip (always/movement), blink (always/movement)
[reskin] keys would have bound: action — rampage (bloodied, blood)
[reskin] word match declined by the call: gaze-single, reveal, delayed-brand — the key word does not mean the mechanic here
[reskin] closest refused: action — "aggro-curse" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: a bonus-action mark on one seen creature that lets the hound know its )
[reskin] clause already answered: "never loses a blood trail" is carried by "Blood-Scent Harrow" — the seat read the sheet and declined to write a second row for it
[reskin] seat stands down: action — "never loses a blood trail" is already carried by a row on this sheet; no second row is written for it
[reskin] the declared ask's own template lands: action — the sheet's declared ask is "track", the seat that carries it ended with no row, and "focus" answers that mechanic and was not declined as a word mismatch (owner's R4)
[reskin] free signature row: action — "focus" quotes nothing the GM typed and matches no key-table verb, but the call names the element it expresses: "never loses a blood trail" — a receipt the trait seat can produce. Earns no clause credit; the homebrew path allows 1 and this is number 1
[reskin] value check: "Blood Trail (2/Day)" EV 2 vs floor 0 (a bonus action (free)) — worth the trade
[reskin] signature template: focus -> Bonus Actions/"Blood Trail (2/Day)" ("The idea marks one creature as quarry so the hound tracks its exact location and [shape fit, no verb match]")
[reskin] signature idea (trait): "The bloodhound can smell the blood of any creature that is Bloodied or missing hit points. It knows the direction and distance to every such creature within range, even if they are hidden or behind cover." [trait/always/resource] [family: payoff] — menu: phobia, faultless-tracker, bloodied-fury, blood-frenzy, pack-tactics, uncanny-sense, shielded-mind, evasion, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura, assassinate, kill-denial
[reskin] composed candidates: none trait — the payoff family composes a rider and this is the trait seat
[reskin] declared mechanic leads the menu: trait — track: faultless-tracker, uncanny-sense, bound, truth-aura
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does resource; leading: faultless-tracker (always/condition), uncanny-sense (always/defense), bound (always/movement)
[reskin] keys would have bound: trait — faultless-tracker (trail, hound)
[reskin] word match declined by the call: uncanny-sense, bound, relentless-pursuit, blood-frenzy — the key word does not mean the mechanic here
[reskin] signature template (trait): faultless-tracker -> Traits/"Mark Quarry" ("The bloodhound picks one creature as its quarry and always knows the direction a [verb: trail:concept, hound:concept, bloodhound:idea]")
[reskin] sort: "never loses a blood trail" — already on the sheet as "Mark Quarry" (tracks its chosen quarry unerringly)
[reskin] weapons answered: Bite = none
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Blood Trail" [bonus_action/always/movement]
[reskin] row binds its clause: "Mark Quarry" answers "never loses a blood trail" — the keys it matched came from that clause, so the coverage credit has a receipt
[reskin] lint: beast-intelligence: type Beast with INT 11 — beasts cap at INT 8 (Giant Owl); a genius predator is a Monstrosity
audit finding below confidence gate: Umbral Step Requires the GM to adjudicate whether the hound is 'in Dim Light or Darkness' at an unspecified token position every time, with no light-state defined by the block — a spatial check the statblock never expresses.
[reskin] audit: [Mark Quarry: The hound tracks its quarry across pl…two of them are on the same plane of existence."), Bite: The 'first round of each combat' trigger is …Advantage during the first round of each combat"), Blood Trail (2/Day): A 2/Day bonus action that gra…ttack roll it makes before the end of its turn.")]
[reskin] audit defect: Traits/"Mark Quarry" [catalog] medium open_ended — The hound tracks its quarry across planes in the premise but the tracking is disabled the moment the quarry leaves the plane, so it is a tracker that loses the trail the instant the trail crosses a planar boundary — and nothing distinguishes this from the DM asking 'which way is the one I bit?' with no lock. — Make the quarry-lock survive planar travel or state plainly that it does not, and clarify whether the direction/distance is one-way. (about: "The bloodhound knows the direction and distance to its quarry as long as the two of them are on the same plane of existence.")
[reskin] audit defect: Actions/"Bite" [catalog] medium untrackable — The 'first round of each combat' trigger is not adjudicable without tracking combat rounds from a table that may have entered mid-initiative, and it grants a benefit no entry on the sheet otherwise expresses — no quarry, no trail, just a flat round-1 rider. — Key the Advantage to a condition the table can check (e.g., against its current quarry, or while it has not yet acted this combat). (about: "with Advantage during the first round of each combat")
[reskin] audit defect: Bonus Actions/"Blood Trail" [model-written] medium weak — A 2/Day bonus action that grants only Advantage on one attack — no damage, no condition, no trail state — is a dead payload for a 3 CR hound whose Bite already carries a first-round Advantage rider, so the row is worth neither its action nor its slot. — Give it teeth that match a hound pressing a wounded quarry, e.g. a bleeding/tracked state on the hit or a Bite this turn without spending the bonus action. (about: "The bloodhound has Advantage on the next attack roll it makes before the end of its turn.")
[reskin] seed share: 0 of 2 signature row(s) came from a seed — the sameness metric
[reskin] [gap] a bonus-action mark on one seen creature that lets the hound know its exact position within range and ignore its Invisib — "The bloodhound fixes its gaze on a creature it can see and marks it as its quarry. Until the start of the hound's next turn, the hound knows the exact location of the marked creature if it is within range, and the hound's Bite attacks against that creature ignore the effects of the Invisible condition." — Bloodhound [seat: action [bonus_action/always/condition]] (closest offered: aggro-curse) [effect: condition] [menu: focus feint-slip blink patient-defense self-invisibility lay-on-hands second-wind gaze-single reveal rampage aggro-curse delayed-brand] [same-cell unoffered: adhesive phobia faultless-tracker berserk marking-light kill-denial] [same-seat rejected: shell-withdraw:body-verdict volley-order:role rally:role coating:body-verdict] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 2 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path homebrew
[reskin] done: "Bloodhound" — donor lurker-2, CR 3
[reskin] ledger: 1 ask(s) — 1 answered (0 by receipt or anchor, 0 handed, 1 by the sort), 0 mismatch, 0 open
```

---

## 06-shroudbound-runner

## 06. Shroudbound Runner — CR 6

**Input:** `a revenant that cannot be slowed while it runs down wounded prey`
**Donor:** brute-5-charger -> CR 6
**Signature:** dropped

### Block
```
Shroudbound Runner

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

Relentless Pursuit. While the runner is moving toward a Bloodied creature, the runner's Speed can't be reduced and Difficult Terrain doesn't cost it extra movement.

Actions

Multiattack. The runner makes two Claw attacks.

Claw. Melee Attack Roll: +7, reach 5 ft. 8 (1d8 + 4) Slashing damage plus 6 (1d12) Necrotic damage. If the target is a Large or smaller creature and the runner moved 20+ feet straight toward it immediately before the hit, the target takes an extra 9 (2d8) Slashing damage and has the Prone condition.

Grave-Wind Shriek (Recharge 5-6). Constitution Saving Throw: DC 14, each creature in a 30-foot Cone. Failure: 36 (8d8) Necrotic damage, and the target has the Frightened condition until the end of its next turn. Success: Half damage only.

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
[path] refused: print_body "Revenant" is not in the corpus
[path] homebrew — "a revenant that cannot be slowed while it runs down wounded prey" (call)
[route] brute-charger type=Undead mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-charger: ✓ ("cannot be slowed while it runs down woun") | brute-charger: key "runs down" (class verb)
[concept] hints: charger→style ✓ ("runs down wounded prey")
[concept] resolve: archetype=brute type=Undead typeFrom=the route call themes=grave/terror mind=sapient style=charger energy=Necrotic mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: unbroken charge that cannot be slowed [behavior] | grave-wrapped revenant body [body] | gore and trample the prone [behavior]
[concept] identity: The revenant does not hunt — it arrives, already moving, bursting through undergrowth and barricades in an unbroken straight rush at whatever it has marked as wounded; its body is grave-wrapped bone and tangled grave-cloth that shrugs off anything that would slow a living pursuer. Each round it closes the distance without pause, and the last few feet of every charge end in a goring, trampling blow that grinds a prone target into the ground rather than striking and withdrawing. It does not toy and it does not tire; only the extinction of its quarry — or its own destruction — ends the run, and its hatred is loud enough to be heard working in the air around it.
[concept] lore: A revenant raised from a shroud-bound grave, it rises only to run down the one who wronged it and any wounded soul unlucky enough to be between them, and it will not rest while breath remains in its quarry.
[reskin] mind tier: INT 4 -> 10 — the call read this creature as ordinary at CR 6
[reskin] mind tier: WIS 12 -> 15 — the call read this creature as capable at CR 6
[reskin] mind tier: CHA 4 -> 18 — the call read this creature as formidable at CR 6
[reskin] donor: brute-5-charger -> CR 6
[reskin] seats: action <- "unbroken charge that cannot be slowed" | trait <- "grave-wrapped revenant body"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the runner" — the call's own answer (kind), built from the name; the rules would have said "Runner"
[reskin] inline on stamped rows: "Runner" -> "the runner" on 0 rows — they were written before the name's form was settled
[reskin] inline form: "the runner" — the model's own reading of the name
[reskin] the sheet's declared ask: charge — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a revenant" -> has (descriptive), head | "cannot be slowed while it runs down wounded prey" -> has (header)
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (1 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "It does not slow; it wraps and drives. When the runner moves at least " names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "Grave-cloth and shroudstuff trail from its body; each time the runner " names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 30 of 30 answered; not true of this body: shield-bash, herd, drain, shell-withdraw, rally, coating, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, aberrant-ground, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, death-burst, kill-denial, life-drain
[reskin] menu pruned: action — push-prone, thrown-burst-seed (the sheet cannot render them)
[reskin] signature idea (action): "It does not slow; it wraps and drives. When the runner moves at least half its speed in a straight line, it can enter difficult terrain and move through spaces occupied by creatures, and it doesn't provoke Opportunity Attacks from any creature that has the Prone or Frightened condition." [action/always/movement] [family: breach] — menu: condition-payoff, escalating-dread, terror-pulse, exploiter (+ shelf: second-wind, aggro-curse, self-invisibility, focus, rampage, feint-slip, answering-strike, affliction, contagion, stunning-strike, hook-rider)
[reskin] composed candidates: none action — the breach family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires always/does movement; leading: aggro-curse (save/movement), condition-payoff (save/damage), escalating-dread (save/condition)
[reskin] keys would have bound: action — exploiter, rampage, affliction (downed, wound)
[reskin] word match declined by the call: condition-payoff, escalating-dread, terror-pulse, aggro-curse, exploiter — the key word does not mean the mechanic here
[reskin] closest refused: action — "condition-payoff" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: a passive trait letting it charge through difficult terrain, occupied )
[reskin] seat answered, but: the call said "It does not slow; it wraps and drives. When the runner moves at least half its speed in a straight line, it can enter di" is carried by "Shroud-Driven Charge", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: action — the call was asked to write an action for "It does not slow; it wraps and drives. When the runner moves at least " and wrote no row of that kind
[reskin] seat asked again: action — the first answer was refused (you wrote no row of the kind asked for (an action)); asking once more with the reason
[reskin] seat answered, but: the call said "It does not slow; it wraps and drives. When the runner moves at least half its speed in a straight line, it can enter di" is carried by "Shroud-Driven Charge", and no such row is on this sheet — the clause stays open
[reskin] seat authoring refused: action — the authored row re-imposes Prone, which this sheet's own attack row already applies; that fiction belongs in the attack's rider and the nearest template stands in
[reskin] seat refused twice: action — first: you wrote no row of the kind asked for (an action); second: the row re-imposes a condition this sheet's own attack already applies; the seat stays empty
[reskin] closest refused — subject flipped: action — the call named "condition-payoff" nearest and judged its subject FLIPPED against the clause (a passive trait letting it charge through difficult terrain, occupied ); a row that turns the clause around is worse than no row, so the seat stays empty (the critic's §3, homebrew40 2026-11-05)
[reskin] decline reason: action — the call answered none and names it "no_fit" — the GM's words key exploiter, rampage, affliction, which the pool did not offer for this idea's declared trigger (since 2026-10-27 the keys rank and gate but no longer inject)
[reskin] key match declined: action — "exploiter" is keyed by the GM's downed and was on the call's menu, which the call read as a collision, not the mechanic; since 2026-10-26 the words no longer seat it first — the idea's stamps order the menu — so this records a decline, not an overruled nomination
[reskin] signature miss: action — "It does not slow; it wraps and drives. When the runner moves at least half its speed in a straight line, it can enter difficult terrain and move through spaces occupied by creatures, and it doesn't provoke Opportunity Attacks from any creature that has the Prone or Frightened condition." [action/always/movement] — the model found no template that holds it (offered: aggro-curse, condition-payoff, escalating-dread, terror-pulse, exploiter)
[reskin] signature seat empty — no template held the idea and the seat wrote no row; nothing stands in (owner, 2026-11-23)
[reskin] signature idea (trait): "Grave-cloth and shroudstuff trail from its body; each time the runner ends its turn after moving, the tangled grave-wraps lash out at one creature within reach that has the Prone or Frightened condition, attempting to Grapple it and drag it along in the runner's next rush." [trait/start_of_turn/condition] [family: drag] — menu: phobia, terrain-walk, faultless-tracker, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura (+ shelf: weapon-lodge)
[reskin] composed candidates: none trait — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: trait — charge: relentless-pursuit
[reskin] menu ordered by the idea's stamps: trait — idea fires start_of_turn/does condition; leading: relentless-pursuit (always/movement), truth-aura (start_of_turn/condition), fear-aura (start_of_turn/condition)
[reskin] keys would have bound: trait — bloodied-fury (wounded)
[reskin] word match declined by the call: fear-aura, truth-aura, blood-frenzy, terrain-walk — the key word does not mean the mechanic here
[reskin] pick kept on the GM's own words: trait — "relentless-pursuit" has no key-table verb, but the call quotes "a revenant that cannot be slowed while it runs down wounded prey" from the description
[reskin] signature template (trait): relentless-pursuit -> Traits/"Relentless Pursuit" ("the runner cannot be slowed while it runs down wounded prey — its Speed can't be [shape fit, no verb match]")
[reskin] weapons answered: Claw = none; Grave-Wind Shriek = none; Wounded Mark = none
[reskin] chassis nova: "Grave-Wind Shriek (Recharge 5-6)" — the brute-5-charger's own nova row (its "Area Breath Attack", renamed by the model); geometry, cap and rider lines below are its edits
[reskin] languages by mind: "None" -> "Common plus the languages it knew in life" (sapient)
[reskin] immunities stamped for type: Undead -> Poison; Exhaustion, Poisoned
[reskin] name-canon stands down: the path answered homebrew on "a revenant that cannot be slowed while i" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] vulnerability rejected — "Radiant" has no warrant in the concept's own text (print's default is none)
[reskin] save stat from print grammar: Bonus Actions/Trample imposes Prone by its own text — no record on the row, so the grammar stood in (A2 gap)
[reskin] lint: 0 findings
audit finding below confidence gate: Relentless Pursuit The trait's entire payload is un-slowability, but it grants no way to reach the prey — no bonus to closing distance, no extra movement, no charge rider — so it does nothing until the runner already has the Bloodied target in reach, where speed reduction rarely matters.
[reskin] audit: [Grave-Wind Shriek (Recharge 5-6): The Frightened c…tened condition until the end of its next turn.")]
[reskin] audit defect: Actions/"Grave-Wind Shriek" [catalog] medium wording — The Frightened condition needs a defined source to adjudicate what the target is afraid of, and the row never states which creature the condition keys to. — State that the creature is the source of the Frightened condition. (about: "and the target has the Frightened condition until the end of its next turn.")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] [gap] a passive trait letting it charge through difficult terrain, occupied spaces and away from opportunity attacks without s — "It does not slow; it wraps and drives. When the runner moves at least half its speed in a straight line, it can enter difficult terrain and move through spaces occupied by creatures, and it doesn't provoke Opportunity Attacks from any creature that has the Prone or Frightened condition." — Shroudbound Runner [seat: action [action/always/movement]] (closest offered: condition-payoff) [effect: movement] [menu: aggro-curse condition-payoff escalating-dread terror-pulse exploiter] [same-cell unoffered: blink spider-climb terrain-walk aberrant-ground web-walker earth-glide tunneler relentless-pursuit bound self-invisibility rally focus feint-slip phase-slip] [same-seat rejected: throw-retrieve:requires-row zone-seed:role] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path homebrew
[reskin] done: "Shroudbound Runner" — donor brute-5-charger, CR 6
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
```

---

## 07-hollow-march-warden

## 07. Hollow March Warden — CR 8

**Input:** `a juggernaut that ignores rough ground when it charges the weakest foe`
**Donor:** brute-5-charger -> CR 8
**Signature:** library

### Block
```
Hollow March Warden

Large Construct, Unaligned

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

Immunities Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned

Senses darkvision 60 ft.; Passive Perception 15

Languages Understands the languages of its creator but can't speak

CR 8 (XP 3,900; PB +3)

Actions

Multiattack. The march warden makes two Iron Ram attacks. It can replace one attack with a use of Unbroken Shove.

Iron Ram. Melee Attack Roll: +8, reach 5 ft. 18 (3d8 + 5) Bludgeoning damage. If the target is a Large or smaller creature and the march warden moved 20+ feet straight toward it immediately before the hit, the target takes an extra 9 (2d8) Bludgeoning damage and has the Prone condition.

Crushing Wake (Recharge 5-6). Constitution Saving Throw: DC 16, each creature in a 30-foot Cone. Failure: 49 (14d6) Bludgeoning damage, and the target has the Prone condition. Success: Half damage only.

Unbroken Shove. Dexterity Saving Throw: DC 16, one creature within 30 feet. Failure: 22 (5d8) Bludgeoning damage, and the target is pushed up to 10 feet straight away from the march warden.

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
[route] brute-charger type=Construct mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-charger: ✓ ("ignores rough ground when it charges the") | brute-charger: key "charges" (class verb)
[concept] hints: charger→style ✓ ("ignores rough ground when it charges")
[concept] resolve: archetype=brute type=Construct typeFrom=the route call themes=forged/terror mind=mindless style=charger energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: a dead-straight charge that ignores rough ground [behavior] | fixating on and running down the weakest foe [behavior] | a body of riveted iron mass [body]
[concept] identity: The juggernaut opens by fixing on the weakest body in the field and charging it in a dead-straight line, grinding over rubble, mire, and scree without slowing a step. Every round thereafter it re-selects the frailest target and repeats the rush, its iron mass hitting hardest at the end of the run and trampling anything already on the ground. It never retreats and never toys — a wound only sharpens its fixation on the softest prey it can see.
[concept] lore: A siege-frame built to run down fleeing conscripts, it was fitted with an iron hunter's brain that still reads the battlefield as a list of the weak, and it walks the old war roads looking for someone smaller than last time.
[reskin] mind tier held: INT stays 4 against "feeble" — the call read this creature as mindless, and the card's 4 is already that dim
[reskin] mind tier: WIS 12 -> 15 — the call read this creature as capable at CR 8
[reskin] mind tier: CHA 4 -> 10 — the call read this creature as ordinary at CR 8
[reskin] donor: brute-5-charger -> CR 8
[reskin] seats: action <- "a dead-straight charge that ignores rough ground" | trait <- "a body of riveted iron mass"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] alignment by body: Neutral -> Unaligned — a Construct at INT 4 (print: Oozes 4/4 Unaligned; every Construct at INT 3 or less, 7/7; the first aligned one is the Flesh Golem at INT 6)
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the march warden" — the call's own answer (kind), built from the name
[reskin] inline form: "the march warden" — the model's own reading of the name
[reskin] save dc derived: DC 15 -> 16 (8 + PB 3 + the sheet's best 5) — no stat on the sheet reached it
[reskin] the sheet's declared ask: charge — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a juggernaut" -> has (descriptive), head | "ignores rough ground when it charges the weakest foe" -> has (mechanical) [asked: movement] [askMechanic: charge]
[reskin] open asks handed to the idea call: "ignores rough ground when it charges the weakest foe" [charge] (1 descriptive head(s) withheld — the call is shown asks, not the creature)
[reskin] idea anchored: action — "When the march warden moves at least half its speed straight toward a " answers the GM's "ignores rough ground when it charges the weakest foe"
[reskin] idea unanchored: trait — "The march warden's iron hunter-brain reads the field as a list of the " names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: none returned for 29 requirements — falling back to each template's own keys
[reskin] menu: taste stands down — action answers the GM's "ignores rough ground when it charges the weakest foe", so role and style do not filter the menu (legality still does); 12 template(s) offered
[reskin] menu pruned: action — thrown-burst-seed (the sheet cannot render them)
[reskin] signature idea (action): "When the march warden moves at least half its speed straight toward a creature, it ignores difficult terrain for that move and can pass through spaces occupied by other creatures; each creature whose space it moves through must succeed on a Dexterity saving throw or take Bludgeoning damage and be pushed out of its path into an adjacent space, while the march warden's stride never breaks." [action/always/movement] [family: breach] — menu: condition-payoff, escalating-dread, terror-pulse, exploiter, execute, lure, pacify, slow-bolt, sensory-strike, disarm, curse-debt, reveal (+ shelf: delayed-brand, second-wind, aggro-curse, self-invisibility, focus, rampage, patient-defense, lay-on-hands, feint-slip, answering-strike, riposte, stunning-strike, isolation)
[reskin] composed candidates: none action — the breach family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires always/does movement; leading: slow-bolt (save/movement), disarm (save/movement), condition-payoff (save/damage)
[reskin] classification handed to the fit call: shape=movement
[reskin] word match declined by the call: slow-bolt, disarm, condition-payoff, escalating-dread, terror-pulse, exploiter, execute, lure, pacify, sensory-strike, curse-debt, reveal — the key word does not mean the mechanic here
[reskin] closest refused: action — "slow-bolt" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: the creature's own movement ignores difficult terrain and passes throu)
[reskin] authored row answers the GM: action — "Unbroken Stride" was written for "ignores rough ground when it charges the weakest foe", so it is NOT a free row and never competes for the free-row slot; the card ceiling still governs it
[reskin] seat authored the row: action — the call refused every template for no_fit ("the creature's own movement ignores difficult terrain and passes throu") and wrote an action instead: "Unbroken Stride" -> Actions. *Dexterity Saving Throw*: DC 16, one creature within 30 feet. *Failure:* 22 (5d8) Bludgeoning damage, and the target is 
[reskin] authored row numbers: "Unbroken Stride" — the call declared (unanswered) number(s) promised
[reskin] value check: "Unbroken Stride" EV 14.9 vs floor 10.4 (one attack of 2) — worth the trade
[reskin] signature authored: no template — the seat wrote it -> Actions/"Unbroken Stride" ("When the march warden moves at least half its speed straight toward a creature, it ignores difficult terrain for that move and can pass through spaces occupied  [authored: the catalog held no shape for it]")
[reskin] signature idea (trait): "The march warden's iron hunter-brain reads the field as a list of the weak: it always knows the location of the creature with the fewest hit points within its line of sight, and while that creature is visible it is not Surprised and cannot lose track of it." [trait/always/condition] [family: mark] — menu: phobia, terrain-walk, aberrant-ground, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura (+ shelf: heated-body, resonant-body, weapon-lodge)
[reskin] composed candidates: none trait — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: trait — charge: relentless-pursuit
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does condition; leading: relentless-pursuit (always/movement), phobia (always/condition), berserk (always/condition)
[reskin] keys would have bound: trait — terrain-walk (rough ground)
[reskin] classification handed to the fit call: shape=movement
[reskin] word match declined by the call: relentless-pursuit, terrain-walk, bound, blood-frenzy, phobia — the key word does not mean the mechanic here
[reskin] closest refused: trait — "relentless-pursuit" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: ignores difficult terrain when charging whatever it has targeted, not )
[reskin] seat answered, but: the call said "The march warden's iron hunter-brain reads the field as a list of the weak: it always knows the location of the creature" is carried by "Weakest Signal Lock", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("ignores difficult terrain when charging whatever it has targeted, not ") and wrote a trait instead: "Weakest Signal Lock" -> Traits. While the creature with the fewest hit points within its line of sight is visible to the march warden, the march warden 
[reskin] authored row numbers: "Weakest Signal Lock" — the call declared 0 number(s) promised
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Weakest Signal Lock" ("The march warden's iron hunter-brain reads the field as a list of the weak: it always knows the location of the creature with the fewest hit points within its l [authored: the catalog held no shape for it]")
[reskin] weapons answered: Iron Ram = none; Crushing Wake = none; Weakest Mark = none
[reskin] chassis nova: "Crushing Wake (Recharge 5-6)" — the brute-5-charger's own nova row (its "Area Breath Attack", renamed by the model); geometry, cap and rider lines below are its edits
[reskin] languages by body: a trap-line Construct with no voice in the concept
[reskin] immunities stamped for type: Construct -> Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned
[reskin] name-canon stands down: the path answered homebrew on "a juggernaut that ignores rough ground w" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] multiattack replacement clause: It can replace one attack with a use of Unbroken Stride.
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Weakest Signal Lock" [no template]
[reskin] 2024 caps: "Weakest Signal Lock" — a condition or game term shipped lowercase
[reskin] name follows content: Actions/"Unbroken Stride" promises movement the row never delivers — "Unbroken Shove" (the call's modifier kept, the claim word swapped for a noun the row earns)
[reskin] citation follows the rename: "Multiattack" cited "Unbroken Stride", which is still on this sheet as "Unbroken Shove" — the citation re-points rather than going
[reskin] save stat from print grammar: Bonus Actions/Trample imposes Prone by its own text — no record on the row, so the grammar stood in (A2 gap)
[reskin] lint fixed: prone-duration — the lint's own deterministic surgery, applied before the gate reads the sheet
[reskin] lint actuator: dropped "Weakest Signal Lock" — its only sentence minted "surprised"
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
audit finding below confidence gate: Crushing Wake Crushing Wake is an area effect that applies Prone alongside dice damage to every creature in a 30-foot cone, with only a recharge gate and no per-target exit beyond the saving throw itself.
[reskin] audit: [Unbroken Shove: Shove deals 5d8 damage but its onl… to 10 feet straight away from the march warden")]
[reskin] audit defect: Actions/"Unbroken Shove" [model-written] medium weak — Shove deals 5d8 damage but its only control is a 10-foot push that does not stop the target attacking, moving back, or charging again, so it is a weaker Iron Ram in every use. — Give the push a consequence that matters on the warden's follow-up turn (e.g. knock Prone or prevent the target from closing) rather than just displacement. (about: "the target is pushed up to 10 feet straight away from the march warden")
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 0 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] record recounted: free_rows 1 -> 0, expressed_rows 0 -> 0 — a pass after the budget removed a free row, and the record is the finished sheet's
[reskin] done: "Hollow March Warden" — donor brute-5-charger, CR 8
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
```

---

## 08-ironburst-golem

## 08. Ironburst Golem — CR 7

**Input:** `a golem that charges up for a turn and then bursts with force`
**Donor:** brute-5-charger -> CR 7
**Signature:** dropped

### Block
```
Ironburst Golem

Large Construct, Unaligned

AC 14
Initiative +0 (10)

HP 136 (16d10 + 48)

Speed 40 ft.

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
10
+0
+0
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
18
+4
+4

Skills Athletics +7, Perception +4

Immunities Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned

Senses darkvision 60 ft.; Passive Perception 14

Languages Understands the languages of its creator but can't speak

CR 7 (XP 2,900; PB +3)

Traits

Furnace Charge. When the ironburst golem has not used Force Detonation since the end of its last turn, the golem sheds dim light in a 10-foot radius; at the start of its next turn, it must use Force Detonation if it can, and it can always tell where the most creatures are massed within its sight.

Actions

Multiattack. The ironburst golem makes two Piston Fist attacks.

Piston Fist. Melee Attack Roll: +7, reach 5 ft. 11 (2d6 + 4) Bludgeoning damage plus 7 (2d6) Force damage. If the target is a Large or smaller creature and the ironburst golem moved 20+ feet straight toward it immediately before the hit, the target takes an extra 9 (2d8) Bludgeoning damage and has the Prone condition.

Force Detonation (Recharge 5-6). Constitution Saving Throw: DC 14, each creature in a 30-foot Cone. Failure: 42 (12d6) Force damage, and the target has the Prone condition. Success: Half damage only.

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
[path] homebrew — "a golem that charges up for a turn and then bursts with force" (call)
[route] brute-charger type=Construct mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-charger: ✓ ("charges up for a turn and then bursts wi") | brute-charger: key "charges" (class verb)
[concept] hints: golem→canon ✓ ("a golem that charges up") | charger→style ✗ ("charges up for a turn")
[concept] resolve: archetype=brute type=Construct typeFrom=the route call themes=forged/elemental mind=mindless style=charger energy=Force mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: charging up a turn then bursting with force [behavior] | iron-plated golem body [body] | concussive shockwave that knocks prey prone [aura]
[concept] identity: The Ironburst Golem stalks the field in a slow, deliberate advance, seizing prey in its dead-eyed lock before locking itself down to charge: coils of furnace-red force build in its iron seams, its plates flare, and on the following round the vessel shatters outward in a concussive blast that hurls anything nearby off its feet. Between bursts it wades back into the smoke, probing with heavy piston-fists for prone and stunned targets, and it never negotiates, never feints, and never breaks — it will fight to the scrap even when cracked and bleeding sparks.
[concept] lore: A battlefield automaton built by a siege-artificer to breach castle gates, the Ironburst still honors its task: it seeks out the largest concentration of living bodies it can find, floods its core, and detonates itself upon them.
[reskin] mind tier held: INT stays 4 against "feeble" — the call read this creature as mindless, and the card's 4 is already that dim
[reskin] mind tier held: WIS stays 12 against "ordinary" — the card's 12 is already ordinary
[reskin] mind tier: CHA 4 -> 18 — the call read this creature as formidable at CR 7
[reskin] donor: brute-5-charger -> CR 7
[reskin] seats: action <- "charging up a turn then bursting with force" | trait <- "iron-plated golem body"
[reskin] [path] decides: homebrew (the matcher would have said twist Clay Golem)
[reskin] name_element answered: Ironburst Golem = imagery
[reskin] alignment by body: Neutral -> Unaligned — a Construct at INT 4 (print: Oozes 4/4 Unaligned; every Construct at INT 3 or less, 7/7; the first aligned one is the Flesh Golem at INT 6)
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the ironburst golem" — the call's own answer (kind), built from the name
[reskin] inline form: "the ironburst golem" — the model's own reading of the name
[reskin] the sheet's declared ask: burst — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a golem" -> has (descriptive), head | "charges up for a turn" -> has (mechanical) [asked: save_single] | "bursts with force" -> has (mechanical) [asked: save_area] [askMechanic: burst]
[reskin] open asks handed to the idea call: "charges up for a turn" · "bursts with force" [burst] (1 descriptive head(s) withheld — the call is shown asks, not the creature)
[reskin] idea anchored: action — "The ironburst golem spends its turn bracing and flooding its core, gai" answers the GM's "charges up for a turn"
[reskin] idea unanchored: trait — "The golem's iron seams glow furnace-red whenever it holds its charge, " names none of the 2 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 29 of 29 answered; not true of this body: herd, drain, shell-withdraw, rally, coating, heated-body, false-appearance, absorption, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, noxious-aura, uncanny-sense, relic-object, warded-mending, mimicry, gaze-aura, kill-denial, hook-rider, life-drain
[reskin] menu: taste stands down — action answers the GM's "charges up for a turn", so role and style do not filter the menu (legality still does); 19 template(s) offered
[reskin] menu pruned: action — thrown-burst-seed (the sheet cannot render them)
[reskin] signature idea (action): "The ironburst golem spends its turn bracing and flooding its core, gaining the Charmed condition's opposite — it cannot take reactions and its Speed drops while furnace-red force coils visibly in its seams, then at the start of its next turn it detonates even without recharging, hurting and knocking down everything close. In other words, it always gets to choose to trade a turn of stillness for a " [trait/start_of_turn/damage] [family: nova] — menu: phobia, energy-aura, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, marking-light, sealed-body, undead-fortitude, truth-aura, fear-aura, death-burst, evasion, guarded-stance, assassinate (+ shelf: condition-payoff, escalating-dread, terror-pulse, exploiter, execute, lure, pacify, slow-bolt, sensory-strike, disarm, delayed-brand, curse-debt, reveal, second-wind, aggro-curse, self-invisibility, focus, rampage, patient-defense, lay-on-hands, feint-slip, answering-strike, riposte, stunning-strike, isolation)
[reskin] composed candidates: none action — the nova family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — burst: death-burst
[reskin] menu ordered by the idea's stamps: action — idea fires start_of_turn/does damage; leading: death-burst (always/damage), energy-aura (start_of_turn/damage), truth-aura (start_of_turn/condition)
[reskin] keys would have bound: action — death-burst (burst)
[reskin] classification handed to the fit call: shape=save_single
[reskin] word match declined by the call: truth-aura, fear-aura, blood-frenzy, pack-tactics, assassinate, phobia, death-burst — the key word does not mean the mechanic here
[reskin] closest refused: action — "energy-aura" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: holds the burst until the golem's next turn as a visible charge, then )
[reskin] seat authored nothing: action — the call was asked to write a trait for "The ironburst golem spends its turn bracing and flooding its core, gai" and wrote no row of that kind (refused: "Furnace Coil" — a trait is not a save — the save form takes stat, target and effect as fields and the engine renders the sentence) (it belongs in the description)
[reskin] seat asked again: action — the first answer was refused ("Furnace Coil" — a trait is not a save — the save form takes stat, target and effect as fields and the engine ); asking once more with the reason
[reskin] seat authored nothing: action — the call was asked to write a trait for "The ironburst golem spends its turn bracing and flooding its core, gai" and wrote no row of that kind (it belongs in the description)
[reskin] seat refused twice: action — first: "Furnace Coil" — a trait is not a save — the save form takes stat, target and effect as fi; second: it belongs in the description; the seat stays empty
[reskin] decline reason: action — the call answered none and names it "no_fit" — the GM's words key death-burst, which the pool did not offer for this idea's declared trigger (since 2026-10-27 the keys rank and gate but no longer inject)
[reskin] key match declined: action — "death-burst" is keyed by the GM's burst and was on the call's menu, which the call read as a collision, not the mechanic; since 2026-10-26 the words no longer seat it first — the idea's stamps order the menu — so this records a decline, not an overruled nomination
[reskin] signature miss: action — "The ironburst golem spends its turn bracing and flooding its core, gaining the Charmed condition's opposite — it cannot take reactions and its Speed drops while furnace-red force coils visibly in its seams, then at the start of its next turn it detonates even without recharging, hurting and knocking down everything close. In other words, it always gets to choose to trade a turn of stillness for a " [trait/start_of_turn/damage] — the model found no template that holds it (offered: death-burst, energy-aura, truth-aura, fear-aura, blood-frenzy, pack-tactics, assassinate, phobia, bloodied-fury, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, marking-light, sealed-body, undead-fortitude, evasion, guarded-stance, exploiter, pacify, disarm)
[reskin] signature seat empty — no template held the idea and the seat wrote no row; nothing stands in (owner, 2026-11-23)
[reskin] signature idea (trait): "The golem's iron seams glow furnace-red whenever it holds its charge, shedding dim light and making its built-up force plain to any who watch — but it never stops tracking the largest knot of warm bodies, and it can always tell where the most creatures are massed within its sight." [trait/always/defense] [family: zone] — menu: phobia, energy-aura, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, marking-light, sealed-body, undead-fortitude, truth-aura, fear-aura, death-burst, evasion, guarded-stance (+ shelf: bloodied-burst, resonant-body, weapon-lodge)
[reskin] composed candidates: none trait — the zone family has no payload that does "defense" (it offers damage, condition, movement)
[reskin] declared mechanic leads the menu: trait — burst: death-burst
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does defense; leading: death-burst (always/damage), bloodied-fury (always/defense), death-restoration (always/defense)
[reskin] keys would have bound: trait — death-burst, bloodied-burst (burst)
[reskin] classification handed to the fit call: shape=save_single
[reskin] word match declined by the call: energy-aura, bloodied-fury, death-restoration, resonant-body — the key word does not mean the mechanic here
[reskin] closest refused: trait — "death-burst" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: charges for a turn, then bursts in a save-for-half force area on its n)
[reskin] seat answered, but: the call said "The golem's iron seams glow furnace-red whenever it holds its charge, shedding dim light and making its built-up force p" is carried by "Furnace Charge", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("charges for a turn, then bursts in a save-for-half force area on its n") and wrote a trait instead: "Furnace Charge" -> Traits. When the ironburst golem has not used Force Detonation since the end of its last turn, the golem sheds dim light in a 10
[reskin] authored row numbers: "Furnace Charge" — the call declared 1 number(s) promised
[reskin] free signature row: "Furnace Charge" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Furnace Charge" ("The golem's iron seams glow furnace-red whenever it holds its charge, shedding dim light and making its built-up force plain to any who watch — but it never sto [authored: the catalog held no shape for it]")
[reskin] sort: "charges up for a turn" — already on the sheet as "Furnace Charge" (one-turn buildup before detonation)
[reskin] sort: "bursts with force" — already on the sheet as "Force Detonation" (cone of force damage)
[reskin] weapons answered: Piston Fist = none; Force Detonation = none; Core Lock = none
[reskin] chassis nova: "Force Detonation (Recharge 5-6)" — the brute-5-charger's own nova row (its "Area Breath Attack", renamed by the model); geometry, cap and rider lines below are its edits
[reskin] languages by body: a trap-line Construct with no voice in the concept
[reskin] immunities stamped for type: Construct -> Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned
[reskin] name-canon stands down: the path answered homebrew on "a golem that charges up for a turn and t" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] typed row kept over the budget: Traits/"Furnace Charge" stays — it was written for the typed clause "charges up for a turn", and the budget limits only rows the engine invents
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Furnace Charge" [no template]
[reskin] save stat from print grammar: Bonus Actions/Trample imposes Prone by its own text — no record on the row, so the grammar stood in (A2 gap)
[reskin] lint fixed: prone-duration — the lint's own deterministic surgery, applied before the gate reads the sheet
[reskin] lint: 0 findings
[reskin] element expressed: Furnace Charge carries "charging up a turn then bursting with force" — "at the start of its next turn, it must use Force Detonation if it can"
[reskin] audit: [Furnace Charge: The trait grants perfect targeting… the most creatures are massed within its sight"), Furnace Charge: The charge trigger is keyed to an …Force Detonation since the end of its last turn"), Furnace Charge: The trait compels the golem to fir…(about: "it must use Force Detonation if it can")]
[reskin] audit defect: Traits/"Furnace Charge" [model-written] high untrackable — The trait grants perfect targeting knowledge of where creatures are massed but supplies no range, area, or mechanism, so the GM has nothing to adjudicate against (and it exists only to chase the 30-foot cone, which has a fixed direction the golem cannot aim). — Replace the massing-sense clause with a concrete, bounded sense (e.g., a stated range and the information it yields) or drop it; the charge itself should not depend on unstated targeting info. (about: "it can always tell where the most creatures are massed within its sight")
[reskin] audit defect: Traits/"Furnace Charge" [model-written] high open_ended — The charge trigger is keyed to an unbounded past window ('since the end of its last turn') while the forced detonation fires 'at the start of its next turn,' producing conflicting timing that neither the GM nor a player can reliably sequence. — Rewrite as a single self-contained cycle: state exactly when the glow begins and exactly when the detonation must occur, using one clock. (about: "has not used Force Detonation since the end of its last turn")
[reskin] audit defect: Traits/"Furnace Charge" [model-written] medium other — The trait compels the golem to fire a 30-foot Cone but gives it no way to choose that cone's direction other than the unadjudicable massing sense; the forced trigger and the cone's fixed shape contradict each other. — Either let the golem aim the cone as part of the forced detonation, or change the forced effect to something that does not require aiming. (about: "it must use Force Detonation if it can")
[reskin] clause unresolved: "Furnace Charge" carries "The golem's iron seams glow furnace-red whenever it hold", which matches no clause on the sheet — no coverage credit by id
[reskin] [gap] holds the burst until the golem's next turn as a visible charge, then explodes once on its own — "The ironburst golem spends its turn bracing and flooding its core, gaining the Charmed condition's opposite — it cannot take reactions and its Speed drops while furnace-red force coils visibly in its seams, then at the start of its next turn it detonates even without recharging, hurting and knocking down everything close. In other words, it always gets to choose to trade a turn of stillness for a " — Ironburst Golem [seat: action [trait/start_of_turn/damage]] (closest offered: energy-aura) [effect: damage] [menu: death-burst energy-aura truth-aura fear-aura blood-frenzy pack-tactics assassinate phobia bloodied-fury death-restoration berserk shielded-mind relentless-pursuit bound marking-light sealed-body undead-fortitude evasion guarded-stance exploiter pacify disarm] [same-cell unoffered: delayed-brand] [same-seat rejected: noxious-aura:body-verdict warded-mending:body-verdict gaze-aura:body-verdict] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path homebrew
[reskin] done: "Ironburst Golem" — donor brute-5-charger, CR 7
[reskin] ledger: 2 ask(s) — 2 answered (0 by receipt or anchor, 0 handed, 2 by the sort), 0 mismatch, 0 open
```

---

## 09-tempest-wraith

## 09. Tempest Wraith — CR 6

**Input:** `a storm spirit that gathers lightning before it lets go`
**Donor:** lurker-5-phantom -> CR 6
**Signature:** library

### Block
```
Tempest Wraith

Medium Elemental, Neutral

AC 13
Initiative +4 (14)

HP 82 (11d8 + 33)

Speed 5 ft., Fly 60 ft. (hover)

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
18
+4
+7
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
18
+4
+4

Skills Stealth +7

Resistances Bludgeoning, Piercing, Slashing

Immunities Lightning, Poison; Charmed, Exhaustion, Grappled, Paralyzed, Petrified, Poisoned, Prone, Restrained

Senses darkvision 60 ft.; Passive Perception 12

Languages Primordial

CR 6 (XP 2,300; PB +3)

Traits

Incorporeal Movement. The wraith can move through other creatures and objects as if they were Difficult Terrain. It takes 5 (1d10) Force damage if it ends its turn inside an object.

Sunlight Sensitivity. While in sunlight, the wraith has Disadvantage on ability checks and attack rolls.

Actions

Multiattack. The wraith makes two Wracking Touch attacks.

Wracking Touch. Melee Attack Roll: +7, reach 5 ft. 22 (4d8 + 4) Lightning damage.

Shattering Discharge (Recharge 5-6). The wraith begins gathering destructive power, its storm-body crackling and swelling with held lightning. At the end of its next turn, the power erupts. Dexterity Saving Throw: DC 14, each creature in a 20-foot Emanation originating from the wraith. Failure: 31 (9d6) Lightning damage. Success: Half damage.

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
[route] lurker-phantom type=Elemental mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | lurker-phantom: ✓ ("storm spirit") | lurker-phantom: no line key in the words — the model's read of its quote | bane refused: the words carry no weakness clause and the call did not claim one, so "thunder" is a guess from what the creature is, not the GM's ask
[concept] name: provided_name rejected — "a storm spirit that gathers lightning be…" is the description, not a name
[concept] resolve: archetype=lurker type=Elemental typeFrom=the route call themes=elemental/aerial mind=sapient style=phantom energy=Lightning mix=energy identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: gathering charge in a swelling storm-body [body] | one shattering release of lightning [behavior] | draining warmth from the living to recharge [behavior]
[concept] identity: The storm spirit drifts through walls and rain to pace its prey, banking charge in a swelling knot of black cloud until its body hums and crackles; then it lets go in one shattering release of lightning, and must gather all over again while it reels. Between strikes it clings to walls and ceilings, draining warmth from the living to hasten its charge, and it fights to the last spark rather than flee — but a spirit emptied of charge turns wary and shadow-quiet, preferring to lurk and recharge before it rejoins the hunt.
[concept] lore: Born where a killing storm struck a place of old grief, the spirit wanders in search of living warmth to feed the lightning it can never fully hold, and it is drawn to any gathering of people as a thunderhead is drawn to a hilltop.
[reskin] mind tier held: INT stays 12 against "ordinary" — the card's 12 is already ordinary
[reskin] mind tier held: WIS stays 14 against "capable" — the card's 14 is already capable
[reskin] mind tier: CHA 15 -> 18 — the call read this creature as formidable at CR 6
[reskin] donor: lurker-5-phantom -> CR 6
[reskin] seats: action <- "one shattering release of lightning" | trait <- "gathering charge in a swelling storm-body"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the wraith" — the call's own answer (kind), built from the name
[reskin] inline form: "the wraith" — the model's own reading of the name
[reskin] the sheet's declared ask: burst — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a storm spirit" -> has (descriptive), head | "gathers lightning before it lets go" -> has (mechanical) [asked: save_single] [askMechanic: burst]
[reskin] open asks handed to the idea call: "gathers lightning before it lets go" [burst] (1 descriptive head(s) withheld — the call is shown asks, not the creature)
[reskin] idea anchored: action — "The wraith releases the charge banked in its storm-body in a shatterin" answers the GM's "gathers lightning before it lets go"
[reskin] idea unanchored: trait — "The wraith gathers charge every moment it is not releasing it, its sto" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 36 of 36 answered; not true of this body: seal, wail, random-ray, spew, snare-bolt, zone-seed, blighted-ground, shell-withdraw, coating, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, terrain-walk, aberrant-ground, faultless-tracker, web-walker, energy-aura, uncanny-sense, marking-light, relic-object, warded-mending, mimicry, gaze-aura, blurred-form, death-burst, kill-denial, hook-rider
[reskin] menu: taste stands down — action answers the GM's "gathers lightning before it lets go", so role and style do not filter the menu (legality still does); 17 template(s) offered
[reskin] menu pruned: action — phase-slip (the sheet cannot render them)
[reskin] signature idea (action): "The wraith releases the charge banked in its storm-body in a shattering discharge: each creature in an emanation of crackling lightning centered on the wraith must make a Dexterity saving throw, taking Lightning damage and being Blinded until the end of its next turn on a failure (half damage only on a success). After the release the wraith's body is spent and dark, and it cannot use this again un" [action/save/damage] [family: nova] — menu: lure, active-toll, ground-burst, pacify, escalating-dread, terror-pulse, slow-bolt, sensory-strike, drain, thrown-burst, execute, disarm, push-prone, thrown-burst-seed, curse-debt, reveal, wind-up (+ shelf: delayed-brand, patient-defense, self-invisibility, focus, feint-slip, rampage, lay-on-hands, second-wind, aggro-curse, riposte, answering-strike, stunning-strike, charge-push, pounce, isolation, life-drain, charge)
[reskin] composed candidates: none action — the nova family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — burst: active-toll, ground-burst, thrown-burst, thrown-burst-seed
[reskin] menu ordered by the idea's stamps: action — idea fires save/does damage; leading: active-toll (save/damage), ground-burst (save/damage), thrown-burst (save/damage)
[reskin] keys would have bound: action — wind-up (gather, gathering, storm)
[reskin] classification handed to the fit call: shape=save_single
[reskin] word match declined by the call: active-toll, ground-burst, thrown-burst, thrown-burst-seed — the key word does not mean the mechanic here
[reskin] value check: "Shattering Discharge (Recharge 5-6)" EV 24 vs floor 23.2 (the whole Multiattack (2 attacks)) — priced at the floor: dice 24 → 31
[reskin] signature template: wind-up -> Actions/"Shattering Discharge (Recharge 5-6)" ("the wraith gathers lightning in its storm-body and then releases it as one shatt [verb: gather:concept, gathering:concept, storm:concept]")
[reskin] keys spent by the action: gather, gathering, storm
[reskin] signature idea (trait): "The wraith gathers charge every moment it is not releasing it, its …-body swelling and humming louder as it drains warmth from the living; when it begins its turn crackling and swollen with gathered lightning, its Wracking Touch deals extra Lightning damage and creatures struck shed bright light until the end of their next turn, betraying them to the hunt." [trait/start_of_turn/damage] [family: payoff] — menu: spider-climb, phobia, noxious-aura, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, shielded-mind, evasion, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura, assassinate
[reskin] signature miss: trait — "The wraith gathers charge every moment it is not releasing it, its …-body swelling and humming louder as it drains warmth from the living; when it begins its turn crackling and swollen with gathered lightning, its Wracking Touch deals extra Lightning damage and creatures struck shed bright light until the end of their next turn, betraying them to the hunt." [trait/start_of_turn/damage] — no template on the shelf shares a verb with the concept or the idea (offered: spider-climb, phobia, noxious-aura, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, shielded-mind, evasion, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura, assassinate)
[reskin] sort: "gathers lightning before it lets go" — already on the sheet as "Shattering Discharge" (gathers then releases lightning)
[reskin] weapons answered: Wracking Touch = none
[reskin] languages by mind: "None" -> "Primordial" (sapient)
[reskin] element immunity: Lightning — the call read this creature's energy as Lightning and print gives a body of its element immunity to it (Winter Wolf, Hell Hound, Remorhaz: 8 of 8 immune, 0 resistant); its melee rows stay physical
[reskin] element immunity: Lightning (merged into the header write)
[reskin] immunities stamped for type: Elemental + donor suite -> Lightning, Poison; Charmed, Exhaustion, Grappled, Paralyzed, Petrified, Poisoned, Prone, Restrained
[reskin] resistances derived: Bludgeoning, Piercing, Slashing
[reskin] name-canon stands down: the path answered homebrew on "a storm spirit that gathers lightning be" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] row binds its clause: "Shattering Discharge" answers "gathers lightning before it lets go" — the keys it matched came from that clause, so the coverage credit has a receipt
[reskin] lint: 0 findings
[reskin] audit: [Shattering Discharge (Recharge 5-6): The emanation…"At the end of its next turn, the power erupts.")]
[reskin] audit defect: Actions/"Shattering Discharge" [catalog] medium untrackable — The emanation's origin is "the wraith" but the wraith has Fly 60 ft. and hover and can move freely (including through objects), so the resolution point's position is untrackable — the trigger does not fix where the wraith must be when the power erupts. — Anchor the eruption to a position the wraith commits to at use time, or state that the wraith must remain where it began gathering for the eruption to resolve. (about: "At the end of its next turn, the power erupts.")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] done: "Tempest Wraith" — donor lurker-5-phantom, CR 6
[reskin] ledger: 1 ask(s) — 1 answered (0 by receipt or anchor, 0 handed, 1 by the sort), 0 mismatch, 0 open
```

---

## 10-boiler-furnace

## 10. Boiler Furnace — CR 5

**Input:** `a furnace construct that builds pressure and vents it`
**Donor:** brute-5-juggernaut -> CR 5
**Signature:** library

### Block
```
Boiler Furnace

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
10
+0
+0

Skills Athletics +6, Perception +3

Immunities Fire, Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned

Senses darkvision 60 ft.; Passive Perception 13

Languages Understands the languages of its creator but can't speak

CR 5 (XP 1,800; PB +3)

Traits

Pressure Buildup. While the furnace has taken no damage since the end of its last turn, its internal pressure rises, and it gains resistance to all damage except Thunder until the start of its next turn.

Fire Absorption. Whenever the furnace is subjected to Fire damage, it takes no damage and instead regains a number of Hit Points equal to the Fire damage dealt.

Immutable Form. The furnace can't shape-shift.

Magic Resistance. The furnace has Advantage on saving throws against spells and other magical effects.

Actions

Multiattack. The furnace makes two Iron Fist attacks.

Iron Fist. Melee Attack Roll: +6, reach 5 ft. 16 (3d8 + 3) Fire damage.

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
[path] homebrew — "a furnace construct that builds pressure and vents it" (call)
[route] brute-juggernaut type=Construct mechanics=aura — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-juggernaut: ✓ ("a furnace construct") | brute-juggernaut: no line key in the words — the model's read of its quote
[concept] resolve: archetype=brute type=Construct typeFrom=the route call themes=forged/elemental mind=mindless style=juggernaut energy=Fire mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: aura
[concept] signature elements: pressure building toward a violent vent [behavior] | riveted iron furnace chassis [body] | blistering steam-jet discharge [aura]
[concept] identity: The furnace construct wades in with slow, deliberate strides, its iron belly glowing hotter with every round it stays in combat, ignoring the first hits to build a head of steam. When its pressure peaks it vents a searing jet through the cracks in its own plating, then slams shut and stokes again — a cycle of gathering and releasing rather than a single trick. It fights to the death, never fleeing, and grows more frantic and dangerous as its body groans toward rupture.
[concept] lore: Forge-born from a dwarven boiler that outlived its makers, this walking furnace still feeds itself from coal seams and dry timber, and it shoves its way toward any plunder of fuel it senses.
[reskin] mind tier held: INT stays 6 against "feeble" — the call read this creature as mindless, and the card's 6 is already that dim
[reskin] mind tier held: WIS stays 10 against "ordinary" — the card's 10 is already ordinary
[reskin] mind tier: CHA 4 -> 10 — the call read this creature as ordinary at CR 5
[reskin] donor: brute-5-juggernaut -> CR 5
[reskin] seats: action <- "pressure building toward a violent vent" | trait <- "riveted iron furnace chassis"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] name_element answered: Pressure Vent = imagery
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the furnace" — the call's own answer (kind), built from the name
[reskin] inline form: "the furnace" — the model's own reading of the name
[reskin] save dc derived: DC 13 -> 14 (8 + PB 3 + the sheet's best 3) — no stat on the sheet reached it
[reskin] the sheet's declared ask: burst — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a furnace construct" -> has (mechanical) [asked: save_single] [askMechanic: escalate] | "builds pressure and vents it" -> has (mechanical) [asked: save_single] [askMechanic: escalate]
[reskin] open asks handed to the idea call: "a furnace construct" [escalate] · "builds pressure and vents it" [escalate]
[reskin] idea anchored: action — "The furnace's belly plates ratchet open and it vents a searing jet of " answers the GM's "builds pressure and vents it"
[reskin] idea unanchored: trait — "The furnace's riveted iron chassis never truly cools; while it has tak" names none of the 2 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 32 of 32 answered; not true of this body: shield-bash, active-toll, random-ray, herd, drain, shell-withdraw, rally, coating, false-appearance, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, uncanny-sense, relic-object, warded-mending, mimicry, gaze-aura, hook-rider, life-drain
[reskin] menu: taste stands down — action answers the GM's "builds pressure and vents it", so role and style do not filter the menu (legality still does); 18 template(s) offered
[reskin] signature idea (action): "The furnace's belly plates ratchet open and it vents a searing jet of steam in a line that scorches everything in its path; creatures caught in the blast are pushed back and left Blinded by the scalding cloud." [action/save/damage] [family: nova] — menu: leap, throw-retrieve, ground-burst, spew, escalating-dread, terror-pulse, push-prone, thrown-burst-seed, wind-up, trample, execute, lure, pacify, slow-bolt, sensory-strike, disarm, curse-debt, reveal (+ shelf: delayed-brand, second-wind, aggro-curse, self-invisibility, focus, rampage, patient-defense, lay-on-hands, feint-slip, answering-strike, riposte, stunning-strike, charge-push, pounce, isolation, charge)
[reskin] lead by this seat's own clause: action — "escalate" from the clause this seat serves, not the sheet's "burst"
[reskin] composed candidates: none action — the nova family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — escalate: wind-up, execute
[reskin] menu ordered by the idea's stamps: action — idea fires save/does damage; leading: wind-up (save/damage), execute (save/damage), leap (save/damage)
[reskin] keys would have bound: action — wind-up (build)
[reskin] classification handed to the fit call: mechanic=aura shape=save_single
[reskin] word match declined by the call: sensory-strike, ground-burst — the key word does not mean the mechanic here
[reskin] free signature row: action — "spew" quotes nothing the GM typed and matches no key-table verb, but the call names the element it expresses: "blistering steam-jet discharge" — a receipt the trait seat can produce. Earns no clause credit; the homebrew path allows 1 and this is number 1
[reskin] free signature row: "Steam Vent (Recharge 5-6)" — a whole-round ability the GM never asked for, but the call names the element it expresses: "blistering steam-jet discharge". Earns no clause credit; the budget settles on the finished sheet
[reskin] value check: "Steam Vent (Recharge 5-6)" EV 23.9 vs floor 9.4 (the whole Multiattack (2 attacks)) — worth the trade
[reskin] signature template: spew -> Actions/"Steam Vent (Recharge 5-6)" ("a searing jet of steam that conceals targets in a scalding cloud; Constitution s [shape fit, no verb match]")
[reskin] signature idea (trait): "The furnace's riveted iron chassis never truly cools; while it has taken no damage since the end of its last turn, its internal pressure rises, and it gains resistance to all damage except Thunder until the start of its next turn." [trait/start_of_turn/defense] [family: kill-growth] — menu: phobia, energy-aura, noxious-aura, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, marking-light, undead-fortitude, truth-aura, fear-aura, death-burst, kill-denial (+ shelf: heated-body, absorption, bloodied-burst, resonant-body, weapon-lodge)
[reskin] lead by this seat's own clause: trait — "escalate" from the clause this seat serves, not the sheet's "burst"
[reskin] composed candidates: none trait — the kill-growth family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: trait — escalate: bloodied-fury, blood-frenzy, berserk
[reskin] menu ordered by the idea's stamps: trait — idea fires start_of_turn/does defense; leading: bloodied-fury (always/defense), blood-frenzy (always/damage), berserk (always/condition)
[reskin] keys would have bound: trait — heated-body, energy-aura (furnace)
[reskin] classification handed to the fit call: mechanic=aura shape=save_single
[reskin] word match declined by the call: energy-aura, noxious-aura, heated-body, resonant-body — the key word does not mean the mechanic here
[reskin] closest refused: trait — "energy-aura" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: builds pressure that vents as a burst of steam when struck or at thres)
[reskin] seat answered, but: the call said "The furnace's riveted iron chassis never truly cools; while it has taken no damage since the end of its last turn, its i" is carried by "Pressure Buildup", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("builds pressure that vents as a burst of steam when struck or at thres") and wrote a trait instead: "Pressure Buildup" -> Traits. While the furnace has taken no damage since the end of its last turn, its internal pressure rises, and it gains resistan
[reskin] authored row numbers: "Pressure Buildup" — the call declared 0 number(s) promised
[reskin] free signature row: "Pressure Buildup" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Pressure Buildup" ("The furnace's riveted iron chassis never truly cools; while it has taken no damage since the end of its last turn, its internal pressure rises, and it gains res [authored: the catalog held no shape for it]")
[reskin] sort: "a furnace construct" — not something a row can do (creature kind, belongs at sheet top)
[reskin] sort: "builds pressure and vents it" — needs a row (pressure buildup and venting not fully covered)
[reskin] repair: 1 clause(s) with no row — "builds pressure and vents it"; one targeted call with the sheet as context
[reskin] authored trait refused: "Vent Overflow" — a trait is not a save — the save form takes stat, target and effect as fields and the engine renders the sentence. This fires in RESPONSE to something — being hit, damaged or moved — which print writes as a REACTION: answer in "reactions" with a trigger and a response, and put the save in the response's "save" object (${reactionSaveSpec()}); the clause folds to description
[reskin] repair answer: attacks 0, saves 0, traits 0, reactions 0, answered [{"clause":"builds pressure and vents it","row":"Pressure Buildup"}], unplaced ["description:builds pressure and vents it"]
[reskin] clause already answered: "builds pressure and vents it" is carried by "Pressure Buildup" in different words — the call read the sheet and declined to answer it twice
[reskin] clause answered in prose: "builds pressure and vents it" — the call read the sheet and judged it description, not a row; the words reach the description instead
[reskin] repair: the answer held no rows — the clauses stay unplaced
[reskin] weapons answered: Iron Fist = none
[reskin] languages by body: a trap-line Construct with no voice in the concept
[reskin] absorption re-keyed: Lightning -> Fire (the donor organ obeys the concept energy)
[reskin] element immunity: Fire — the call read this creature's energy as Fire and print gives a body of its element immunity to it (Winter Wolf, Hell Hound, Remorhaz: 8 of 8 immune, 0 resistant); its melee rows stay physical
[reskin] element immunity: Fire (merged into the header write)
[reskin] immunities stamped for type: Construct -> Fire, Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned
[reskin] name-canon stands down: the path answered homebrew on "a furnace construct that builds pressure" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] free row over budget: Actions/"Steam Vent" leaves at ship — this sheet's free-row budget (1) is spent by a row that SHIPPED
[reskin] free-row budget: 2 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Pressure Buildup" [no template]
[reskin] lint: 0 findings
audit finding below confidence gate: Iron Fist An iron fist that deals only Fire damage has no physical payload, so a GM describing a metal strike has to narrate fire coming from a fist that never actually bludgeons.
[reskin] audit: [Pressure Buildup: A pressure-vessel trait grants b…t gains resistance to all damage except Thunder")]
[reskin] audit defect: Traits/"Pressure Buildup" [model-written] high undelivered — A pressure-vessel trait grants broad resistance but never vents or expresses that pressure, so the 'builds pressure and vents it' fiction has no vent and the trait reads as a generic damage-resistance blanket. — Add a vent/release clause (e.g. a burst or line of Thunder damage with a save and area) so the built pressure actually escapes on the sheet. (about: "it gains resistance to all damage except Thunder")
[reskin] clause unresolved: "Pressure Buildup" carries "The furnace's riveted iron chassis never truly cools; wh", which matches no clause on the sheet — no coverage credit by id
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] done: "Boiler Furnace" — donor brute-5-juggernaut, CR 5
[reskin] ledger: 1 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 1 open (1 claimed); 1 not a row
```

---

## 11-oathsworn-bulwark

## 11. Oathsworn Bulwark — CR 4

**Input:** `a bodyguard who takes blows meant for the one beside him`
**Donor:** defender-3 -> CR 4
**Signature:** library

### Block
```
Oathsworn Bulwark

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

Oath-Ward's Aegis. While a creature the bulwark is sworn to protect is within 5 feet of it, that creature has half cover against attacks that originate from a direction the bulwark is facing.

Actions

Multiattack. The bulwark makes two Longsword attacks.

Longsword. Melee Attack Roll: +6, reach 5 ft. 15 (2d10 + 4) Slashing damage.

Reactions

Riposte. Trigger: A creature within 5 feet of the bulwark misses it with a melee attack roll.

Shield the Beside. Trigger: A creature the bulwark can see makes an attack roll against a creature other than the bulwark within 5 feet of it. Response: The bulwark interposes its shield, becoming the target of that attack instead.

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
[path] class_npc — class fighter — "bodyguard" (call)
[route] defender type=Humanoid mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | defender: ✓ ("a bodyguard who takes blows meant for th") | defender: key "bodyguard" (class verb)
[concept] name: provided_name rejected — "a bodyguard who takes blows meant for th…" is the description, not a name
[concept] resolve: archetype=defender type=Humanoid typeFrom=the route call themes=armed/forged mind=sapient style=— energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: interposing its body to absorb strikes meant for its ward [behavior] | shield-and-armor iron plating [body] | unbreakable oath to the one it guards [behavior]
[concept] identity: The bodyguard opens a fight by planting itself at its ward's shoulder and stepping into every arc of attack, shield-first, so foes must chew through it to reach the one it shields. Each round it stays locked in that stance, intercepting strikes aimed at its charge and hammering back with shield rim and blade at anyone who presses the line or tries to slip past. It does not flee while its ward lives — it spends its own body like coin, taking wounds that would have landed elsewhere, and only breaks when the one it guards is beyond saving.
[concept] lore: Sworn in iron and blood to a single master, the bodyguard exists to be the blow that never reaches the one beside it, and it will die before it lets that oath break.
[reskin] [path] class body: the fighter stands on the Guard Captain — the class's own print block, nearest CR 4
[reskin] print canon defenses: HP 65 -> 75, AC 19 -> 18 — the Guard Captain's at its own CR (a kobold sat at 21 HP where print is 7, critic form-ten 2026-10-01)
[reskin] print canon armor: 18 (breastplate, shield) — print's Gear line; the 2014 sheet prints it (the Goblin Boss wore "splint", canaries 2026-10-12)
[reskin] print canon array: STR 18, DEX 14, CON 16, INT 12, WIS 14, CHA 13 — the Guard Captain's at its own CR; attack +6 -> +6, DC 14 (print's)
[reskin] donor: defender-3 -> CR 4
[reskin] row gated out: Guard Aura (aura) — the concept did not claim this mechanic
[reskin] seats: action <- "interposing its body to absorb strikes meant for its ward" | trait <- "shield-and-armor iron plating"
[reskin] [path] decides: class_npc on the Guard Captain · class fighter (the matcher would have said homebrew)
[reskin] print canon: "a bodyguard who takes blows meant for the one beside him" heads on the Guard Captain — print's rows ride along; the seat stays
[reskin] class kit: fighter — "bodyguard": Riposte (riposte)
[reskin] inline declared: "the bulwark" — the call's own answer (kind), built from the name; the rules would have said "Bulwark"
[reskin] inline on stamped rows: "Bulwark" -> "the bulwark" on 1 row — they were written before the name's form was settled
[reskin] inline form: "the bulwark" — the model's own reading of the name
[reskin] the sheet's declared ask: retaliate — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a bodyguard" -> has (mechanical) [asked: on_hit/resist] [askMechanic: retaliate] | "takes blows meant for the one beside him" -> has (mechanical) [asked: on_hit/resist] [askMechanic: retaliate]
[reskin] open asks handed to the idea call: "takes blows meant for the one beside him" [retaliate]
[reskin] idea anchored: action — "When a creature the bulwark can see makes an attack roll against a cre" answers the GM's "takes blows meant for the one beside him"
[reskin] idea unanchored: trait — "The bulwark's oath shields its ward: while a creature it is sworn to p" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 27 of 27 answered; not true of this body: seal, active-toll, random-ray, herd, shell-withdraw, rally, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, uncanny-sense, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, kill-denial, hook-rider, life-drain
[reskin] menu: taste stands down — action answers the GM's "takes blows meant for the one beside him", so role and style do not filter the menu (legality still does); 1 template(s) offered
[reskin] signature idea (action): "When a creature the bulwark can see makes an attack roll against a creature other than the bulwark within 5 feet of it, the bulwark can use its reaction to interpose its shield, becoming the target of that attack instead." [reaction/on_being_hit/defense] [family: sentinel] — menu: snap-shot (+ shelf: throw-retrieve, shield-bash, ground-burst, terror-pulse, slow-bolt, disarm, push-prone, curse-debt, reveal, wind-up, execute, lure, pacify, escalating-dread, sensory-strike, thrown-burst-seed, delayed-brand, patient-defense, lay-on-hands, second-wind, aggro-curse, self-invisibility, rampage, focus, feint-slip, charge-push, affliction, contagion, pounce, isolation, bolt-restrain, bolt-drag, bolt-mark, charge)
[reskin] composed candidates: none action — the sentinel family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — retaliate: snap-shot
[reskin] menu ordered by the idea's stamps: action — idea fires on_being_hit/does defense; leading: snap-shot (on_being_hit/damage)
[reskin] keys would have bound: action — disarm (take)
[reskin] classification handed to the fit call: shape=resist when=on_hit
[reskin] word match declined by the call: snap-shot — the key word does not mean the mechanic here
[reskin] closest refused: action — "snap-shot" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: redirects an incoming attack roll to target the creature instead of it)
[reskin] authored row answers the GM: action — "Shield the Beside" was written for "takes blows meant for the one beside him", so it is NOT a free row and never competes for the free-row slot; the card ceiling still governs it
[reskin] seat authored the row: action — the call refused every template for no_fit ("redirects an incoming attack roll to target the creature instead of it") and wrote a reaction instead: "Shield the Beside" -> Reactions. *Trigger:* A creature the bulwark can see makes an attack roll against a creature other than the bulwark within 5 feet o
[reskin] authored row numbers: "Shield the Beside" — the call declared 0 number(s) promised
[reskin] seat takes its clause: "Shield the Beside" is HANDED "takes blows meant for the one beside him" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature authored: no template — the seat wrote it -> Reactions/"Shield the Beside" ("When a creature the bulwark can see makes an attack roll against a creature other than the bulwark within 5 feet of it, the bulwark can use its reaction to inte [authored: the catalog held no shape for it]")
[reskin] trait gated by AC: "guarded-stance" is off the menu — AC 18 already beats print's 14 at CR 4, and print ships no persistent Disadvantage-to-be-hit trait (0 of 329)
[reskin] menu pruned: trait — guarded-stance (the sheet cannot render them)
[reskin] signature idea (trait): "The bulwark's oath shields its ward: while a creature it is sworn to protect is within 5 feet of it, that creature has half cover against attacks that originate from a direction the bulwark is facing." [trait/always/defense] [family: sentinel] — menu: phobia, bloodied-fury, blood-frenzy, pack-tactics, berserk, shielded-mind, relentless-pursuit, bound, guarded-stance, undead-fortitude, truth-aura, fear-aura, evasion
[reskin] verb gate stands down: trait — no template shares a verb, but 4 template(s) whose declared stamps match the idea (always/defense): bloodied-fury, shielded-mind, undead-fortitude, evasion; the declared data is the warrant and the call is worth making
[reskin] composed candidates: none trait — the sentinel family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does defense; leading: bloodied-fury (always/defense), shielded-mind (always/defense), guarded-stance (always/defense)
[reskin] classification handed to the fit call: shape=resist when=on_hit
[reskin] word match declined by the call: bound, pack-tactics, blood-frenzy — the key word does not mean the mechanic here
[reskin] closest refused: trait — "guarded-stance" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: redirects an attack that hits the adjacent ward so the bulwark takes t)
[reskin] seat answered, but: the call said "The bulwark's oath shields its ward: while a creature it is sworn to protect is within 5 feet of it, that creature has h" is carried by "Oath-Ward's Aegis", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("redirects an attack that hits the adjacent ward so the bulwark takes t") and wrote a trait instead: "Oath-Ward's Aegis" -> Traits. While a creature the bulwark is sworn to protect is within 5 feet of it, that creature has half cover against attacks th
[reskin] authored row numbers: "Oath-Ward's Aegis" — the call declared 1 number(s) promised
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Oath-Ward's Aegis" ("The bulwark's oath shields its ward: while a creature it is sworn to protect is within 5 feet of it, that creature has half cover against attacks that originate [authored: the catalog held no shape for it]")
[reskin] sort: "a bodyguard" — not something a row can do (role and personality, not a table ability)
[reskin] weapons answered: Shield Rim = shield (improvised); Javelin = javelin
[reskin] weapon dice follow the weapon: "Javelin" is a javelin (d6) — "13 (2d8 + 4)" becomes "14 (3d6 + 4)", print's rule of keeping the die and scaling the count
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] print canon alignment: Lawful Good -> Neutral — the Guard Captain's (the Kobold printed Chaotic Neutral — the critic's second species read)
[reskin] print canon row: Actions/Longsword — the Guard Captain's second melee row, beside the chassis's
[reskin] print canon: chassis row leaves — Actions/"Shield Rim" — the Guard Captain prints no row for it (2 melee, 0 ranged)
[reskin] multiattack re-read — "Shield Rim" left; "Multiattack" now reads "The bulwark makes two attacks, using, Javelin, or Longsword in any combination."
[reskin] dead wildcard name swept — "Shield Rim" cited in "Riposte"; the sentence drops
[reskin] print canon multiattack: "the bulwark makes two attacks, using Javelin or Longsword in any combination." — the Guard Captain's own
[reskin] ranged row off: "Javelin" leaves — the Guard Captain carries no ranged row and the words name none
[reskin] multiattack re-read — "Javelin" left; "Multiattack" now reads "the bulwark makes two Longsword attacks."
[reskin] print canon saves: proficient in nothing — the Guard Captain's own set, at this sheet's stats and PB 2 (changed CON, WIS)
[reskin] class weapon: "longsword" already names a row on this body — no row is renamed to it (fix F: one name, one row)
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Oath-Ward's Aegis" [no template]
[reskin] asked but unanswered: "a bodyguard" asked for on_hit and no row binds the clause
[reskin] ask vs row MISMATCH: "takes blows meant for the one beside him" -> "Shield the Beside" — trigger: asked on_hit, row reads at_will
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] element expressed: Oath-Ward's Aegis carries "interposing its body to absorb strikes meant for its ward" — "that creature has half cover against attacks that originate from a direction the"
[reskin] audit: [Oath-Ward's Aegis: Facing is not a state the rules…riginate from a direction the bulwark is facing"), Oath-Ward's Aegis: The trait references a sworn wa…ut: "a creature the bulwark is sworn to protect"), Riposte: The entry has a trigger and name but no r…the bulwark misses it with a melee attack roll."), Shield the Beside: The reaction has no reach or ra…ut: "becoming the target of that attack instead"), Shield the Beside: Interposing only redirects the …ld, becoming the target of that attack instead.")]
[reskin] audit defect: Traits/"Oath-Ward's Aegis" [model-written] high untrackable — Facing is not a state the rules track, so the GM cannot adjudicate which attacks the half cover applies to. — Replace the directional facing clause with a positional condition the table can check, such as the ward being between the bulwark and the attacker. (about: "against attacks that originate from a direction the bulwark is facing")
[reskin] audit defect: Traits/"Oath-Ward's Aegis" [model-written] high dead_reference — The trait references a sworn ward that nothing in the block defines or creates, so it has no target. — Define the ward on the sheet (or name the specific creature/setup that establishes it) so the aura has a concrete subject. (about: "a creature the bulwark is sworn to protect")
[reskin] audit defect: Reactions/"Riposte" [catalog] high open_ended — The entry has a trigger and name but no rules text, so the reaction has no stated effect. — Add a response clause stating what the bulwark does when the trigger fires. (about: "***Riposte.*** *Trigger:* A creature within 5 feet of the bulwark misses it with a melee attack roll.")
[reskin] audit defect: Reactions/"Shield the Beside" [model-written] medium open_ended — The reaction has no reach or range of its own and no limit on which attack it can intercept, leaving the GM unable to tell what it can actually cover. — State the range at which the bulwark can interpose and any restriction on the attack it can redirect. (about: "becoming the target of that attack instead")
[reskin] audit defect: Reactions/"Shield the Beside" [model-written] medium weak — Interposing only redirects the attack roll to the bulwark with no defensive benefit; it lacks any reduction, deflection, or protection for the ward. — Give the interposed attack a concrete defensive effect, such as imposing disadvantage on the attack roll or reducing its damage against the ward. (about: "The bulwark interposes its shield, becoming the target of that attack instead.")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] clause unresolved: "Oath-Ward's Aegis" carries "The bulwark's oath shields its ward: while a creature it", which matches no clause on the sheet — no coverage credit by id
[reskin] clause id by substring: "Riposte" carries "bodyguard" which is not a whole clause — the seat surgery cut it; resolved to cl_hgx1dw
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path class_npc
[reskin] done: "Oathsworn Bulwark" — donor defender-3, CR 4
[reskin] ledger: 2 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 2 mismatch, 0 open
```

---

## 12-tomb-ward-sentry

## 12. Tomb-Ward Sentry — CR 6

**Input:** `a shield construct that steps in front of its master`
**Donor:** defender-3-warden -> CR 6 (invented — no printed peer)
**Signature:** library

### Block
```
Tomb-Ward Sentry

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
15
+2
+5
CHA
5
-3
-3

Skills Perception +5

Immunities Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned

Senses darkvision 60 ft.; Passive Perception 15

Languages Common

CR 6 (XP 2,300; PB +3)

Traits

Iron-Skinned Ward. Whenever it takes damage from a nonmagical weapon, the sentry reduces the damage taken by an amount equal to its Constitution modifier (minimum 1).

Regeneration. The sentry regains 5 Hit Points at the start of each of its turns if it has at least 1 Hit Point.

Actions

Multiattack. The sentry makes two Slab Slam attacks.

Slab Slam. Melee Attack Roll: +7, reach 5 ft. 8 (1d8 + 4) Bludgeoning damage plus 7 (2d6) Force damage.

Warding Bond (2/Day). The sentry targets itself or one creature it can see within 60 feet. The target gains 17 (5d6) Temporary Hit Points, and its AC increases by 2 until the end of the sentry's next turn.

Reactions

Warding Interposition. Trigger: A creature within 5 feet of the sentry makes an attack against the sentry's charge. Response: The sentry interposes its slab-like body, imposing Disadvantage on that attack roll, and on a hit the attacker takes 9 (2d8) Force damage.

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
[path] homebrew — "a shield construct that steps in front of its master" (call)
[route] defender-warden type=Construct mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | defender-warden: ✓ ("a shield construct that steps in front o") | defender-warden: no line key in the words — the model's read of its quote
[concept] name: provided_name rejected — "a shield construct that steps in front o…" is the description, not a name
[concept] resolve: archetype=defender type=Construct typeFrom=the route call themes=forged/armed mind=sapient style=warden energy=Force mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: interposing its own body to absorb hits meant for its charge [behavior] | a slab-like iron body built as a living shield [body] | unbreakable vigil over its bound master [behavior]
[concept] identity: The shield construct opens a fight by planting itself in the line of fire, walking its slab-like body into the first incoming strike and absorbing it without flinching, then locking its bulk between its charge and the nearest threat. Every round it shadows its master's steps, interposing, shoving attackers aside, and slamming the flat of its own body into whoever presses the gap it guards. It never retreats while its charge stands, and if that charge falls it fights on with methodical, murderous patience until every threat is broken or it is.
[concept] lore: Forged in a tomb-workshop to stand between a dead lord and the knives that came for him, it still waits for a master to guard and will adopt the first creature that claims it.
[reskin] mind tier held: CHA stays 5 against "feeble" — the card's 5 is already feeble
[reskin] mind tier: INT 6 -> 10 — the call read this creature as ordinary at CR 6
[reskin] mind tier: WIS 12 -> 15 — the call read this creature as capable at CR 6
[reskin] donor: defender-3-warden -> CR 6 (invented — no printed peer)
[reskin] seats: action <- "interposing its own body to absorb hits meant for its charge" | trait <- "a slab-like iron body built as a living shield"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] repair round 1: 1 defect(s) — rename for "Aegis" takes the shelf's own row name "Interpose" — that name belongs to a template this sheet may still receive; choose another
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the sentry" — the call's own answer (kind), built from the name
[reskin] inline form: "the sentry" — the model's own reading of the name
[reskin] save dc derived: DC 14 -> 15 (8 + PB 3 + the sheet's best 4) — no stat on the sheet reached it
[reskin] the sheet's declared ask: retaliate — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a shield construct" -> has (mechanical) | "steps in front of its master" -> has (mechanical) [asked: buff_ally] [askMechanic: harden]
[reskin] open asks handed to the idea call: "a shield construct" · "steps in front of its master" [harden]
[reskin] idea anchored: action — "When a creature within 5 feet of the sentry makes an attack against th" answers the GM's "steps in front of its master"
[reskin] idea unanchored: trait — "The sentry's iron body absorbs impact: whenever it takes damage from a" names none of the 2 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 31 of 31 answered; not true of this body: seal, active-toll, random-ray, herd, shell-withdraw, rally, heated-body, false-appearance, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, sealed-body, relic-object, mimicry, gaze-aura, kill-denial, hook-rider, life-drain
[reskin] menu: taste stands down — action answers the GM's "steps in front of its master", so role and style do not filter the menu (legality still does); 4 template(s) offered
[reskin] signature idea (action): "When a creature within 5 feet of the sentry makes an attack against the sentry's charge, the sentry can interpose its slab-like body, imposing Disadvantage on that attack roll. On a hit, the target takes Force damage equal to the sentry's slab slam damage." [reaction/on_being_hit/damage] [family: body-reaction] — menu: ward-retaliation, riposte, answering-strike, interpose (+ shelf: shield-bash, ground-burst, terror-pulse, slow-bolt, disarm, push-prone, curse-debt, reveal, wind-up, thrown-burst, execute, lure, pacify, escalating-dread, sensory-strike, thrown-burst-seed, delayed-brand, patient-defense, lay-on-hands, second-wind, aggro-curse, self-invisibility, rampage, focus, feint-slip, stunning-strike, charge-push, pounce, isolation, charge)
[reskin] composed candidates: none action — the body-reaction family composes a trait and this is the reaction seat
[reskin] declared mechanic leads the menu: action — retaliate: ward-retaliation, riposte, answering-strike, interpose
[reskin] menu ordered by the idea's stamps: action — idea fires on_being_hit/does damage; leading: ward-retaliation (on_being_hit/damage), riposte (on_being_hit/damage), answering-strike (on_being_hit/damage)
[reskin] keys would have bound: action — interpose (shields)
[reskin] classification handed to the fit call: shape=buff_ally
[reskin] word match declined by the call: ward-retaliation, riposte, answering-strike — the key word does not mean the mechanic here
[reskin] closest refused: action — "interpose" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: imposes Disadvantage on the attack roll against the charge and deals F)
[reskin] authored row answers the GM: action — "Warding Interposition" was written for "steps in front of its master", so it is NOT a free row and never competes for the free-row slot; the card ceiling still governs it
[reskin] seat authored the row: action — the call refused every template for no_fit ("imposes Disadvantage on the attack roll against the charge and deals F") and wrote a reaction instead: "Warding Interposition" -> Reactions. *Trigger:* A creature within 5 feet of the sentry makes an attack against the sentry's charge. *Response:* The sentry in
[reskin] authored row numbers: "Warding Interposition" — the call declared 1 number(s) promised
[reskin] value check: "Warding Interposition" EV 10.1 vs floor 2.8 (a reaction (free)) — worth the trade
[reskin] signature authored: no template — the seat wrote it -> Reactions/"Warding Interposition" ("When a creature within 5 feet of the sentry makes an attack against the sentry's charge, the sentry can interpose its slab-like body, imposing Disadvantage on t [authored: the catalog held no shape for it]")
[reskin] trait gated by AC: "guarded-stance" is off the menu — AC 16 already beats print's 15 at CR 6, and print ships no persistent Disadvantage-to-be-hit trait (0 of 329)
[reskin] menu pruned: trait — guarded-stance (the sheet cannot render them)
[reskin] signature idea (trait): "The sentry's iron body absorbs impact: whenever it takes damage from a nonmagical weapon, it can reduce the damage by an amount equal to its Constitution modifier (minimum 1)." [trait/always/defense] [family: body-reaction] — menu: phobia, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, warded-mending, guarded-stance, undead-fortitude, truth-aura, fear-aura, evasion (+ shelf: absorption, weapon-lodge)
[reskin] composed candidates: none trait — the body-reaction family has no payload that does "defense" (it offers damage, condition, movement)
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does defense; leading: bloodied-fury (always/defense), death-restoration (always/defense), shielded-mind (always/defense)
[reskin] classification handed to the fit call: shape=buff_ally
[reskin] word match declined by the call: bloodied-fury, guarded-stance, undead-fortitude — the key word does not mean the mechanic here
[reskin] closest refused: trait — "absorption" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: a flat reduction of incoming weapon damage rather than immunity tied t)
[reskin] seat answered, but: the call said "The sentry's iron body absorbs impact: whenever it takes damage from a nonmagical weapon, it can reduce the damage by an" is carried by "Iron-Skinned Ward", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("a flat reduction of incoming weapon damage rather than immunity tied t") and wrote a trait instead: "Iron-Skinned Ward" -> Traits. Whenever it takes damage from a nonmagical weapon, the sentry reduces the damage taken by an amount equal to its Constit
[reskin] authored row numbers: "Iron-Skinned Ward" — the call declared 1 number(s) promised
[reskin] seat default withheld: warden owes interpose by print, and the sheet still has 2 unanswered ask(s) of the GM's own — print carries zero traits on 126 of 329 blocks, so the slot stays empty rather than shipping shape-picked filler
[reskin] free signature row: "Iron-Skinned Ward" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Iron-Skinned Ward" ("The sentry's iron body absorbs impact: whenever it takes damage from a nonmagical weapon, it can reduce the damage by an amount equal to its Constitution modifi [authored: the catalog held no shape for it]")
[reskin] sort: "a shield construct" — not something a row can do (kind and description, not a table action)
[reskin] weapons answered: Slab Slam = none
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] immunities stamped for type: Construct -> Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned
[reskin] name-canon stands down: the path answered homebrew on "a shield construct that steps in front o" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Iron-Skinned Ward" [no template]
[reskin] lint: trait-mitigation: Blanket damage mitigation as a passive trait in Traits/Iron-Skinned Ward — the chassis already prices defenses; single-attack mitigation must be a Reaction (once per round)
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] element expressed: Iron-Skinned Ward carries "a slab-like iron body built as a living shield" — "reduces the damage taken by an amount equal to its Constitution modifier"
[reskin] audit: [Warding Interposition: The reaction's trigger depe…t: "makes an attack against the sentry's charge"), Warding Interposition: A single reaction applies D…n a hit the attacker takes 9 (2d8) Force damage"), Warding Interposition: The reaction only imposes D…bout: "The sentry interposes its slab-like body"), Warding Interposition: A construct whose fiction i…ntry. (about: "disadvantage on that attack roll")]
[reskin] audit defect: Reactions/"Warding Interposition" [model-written] high dead_reference — The reaction's trigger depends on a 'charge' that no entry on the sheet defines or creates, so the GM has no statblock basis for deciding who qualifies. — Define the protected creature in the entry itself (e.g., a creature the sentry is bonded to), or replace the referent with a state the sheet establishes. (about: "makes an attack against the sentry's charge")
[reskin] audit defect: Reactions/"Warding Interposition" [model-written] medium wording — A single reaction applies Disadvantage to one roll and then separately checks 'on a hit' for the same attack, leaving the GM unsure whether the damage follows the disadvantaged roll's outcome or a distinct hit check. — Fold the damage into one resolution clause tied to the attack roll's result instead of stacking two conditions on one roll. (about: "imposing Disadvantage on that attack roll, and on a hit the attacker takes 9 (2d8) Force damage")
[reskin] audit defect: Reactions/"Warding Interposition" [model-written] high undelivered — The reaction only imposes Disadvantage and retaliatory damage; it never directs the attack onto the sentry, so it does not actually step in front of the attack as the name and the GM's ask require. — Have the sentry become the target of the attack (or otherwise take the hit in the charge's place) so the interposition is real. (about: "The sentry interposes its slab-like body")
[reskin] audit defect: Reactions/"Warding Interposition" [model-written] medium other — A construct whose fiction is a shield mass moving between bodies cannot impose disadvantage on an attack coming from any direction within 5 feet of the sentry rather than along the line to its charge, so the trigger's geometry does not match the interposition fiction. — Gate the trigger on the attack being against a creature the sentry can physically cover (adjacency/line), not merely any creature near the sentry. (about: "disadvantage on that attack roll")
[reskin] clause unresolved: "Iron-Skinned Ward" carries "The sentry's iron body absorbs impact: whenever it takes", which matches no clause on the sheet — no coverage credit by id
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] done: "Tomb-Ward Sentry" — donor defender-3-warden, CR 6
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open; 1 not a row
```
