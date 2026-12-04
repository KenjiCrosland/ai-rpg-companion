# Smoke: batch (2026-12-04T17-16-05)

- 01 Dire Wolf — ok, signature: library, 2s
- 02 Bog Hound — ok, signature: library, 2s
- 03 Owlbear — ok, signature: dropped, 2s
- 04 Chapel Knellwright — ok, signature: library, 2s
- 05 Air Elemental — ok, signature: library, 1s
- 06 Scree Piler — ok, signature: library, 2s
- 07 Hydra — ok, signature: library, 1s
- 08 Lashed Timber Ram — ok, signature: library, 2s
- 09 Stone Golem — ok, signature: library, 2s
- 10 Drowned Antiphon — ok, signature: library, 2s
- 11 Vampire — ok, signature: library, 1s
- 12 Humor Shepherd — ok, signature: library, 2s
- 13 Purple Worm — ok, signature: library, 1s
- 14 Rimewake Colossus — ok, signature: library, 2s
- 15 Adult Red Dragon — ok, signature: library, 2s
- 16 Brass Tyrant — ok, signature: library, 2s
- 17 Pit Fiend — ok, signature: library, 1s
- 18 Sunbone Archlich — ok, signature: library, 3s
- 19 Ancient Gold Dragon — ok, signature: —, 1s
- 20 Trench Leviathan — ok, signature: library, 3s
- 21 Owlbear — ok, signature: dropped, 1s
- 22 Goblin Boss — SKIPPED — the CR the user did not set is rolled locally (rollRandomCR) and lands in the route prompt, signature: —, undefineds
- 23 Vashka the Red — ok, signature: library, 1s
- 24 Hollow Titan Clutch — ok, signature: dropped, 1s
- 25 Oath-Iron Sentinel — ok, signature: library, 2s
- 26 Marsh Witch — ok, signature: library, 2s
- 27 Stripped Templar — ok, signature: library, 1s
- 28 Ilvareth Dusksong — ok, signature: library, 2s
- 29 Swarm of Funeral Bells — ok, signature: library, 2s
- 30 Vault-Slick Devourer — ok, signature: library, 3s
- 31 Stormwrack Drake — ok, signature: library, 2s
- 32 Exiled Stone Giant — ok, signature: dropped, 2s
- 33 Reed-Temple Warden — ok, signature: library, 2s
- 34 Krennik Skullstandard — ok, signature: dropped, 2s
- 35 Well Drowned — ok, signature: library, 2s
- 36 (blank) — SKIPPED — a blank form rolls its whole creature — type, traits, energy, naming (buildRandomConceptSeed), signature: —, undefineds
- 37 Meshrin — ok, signature: library, 2s
- 38 Gravebound Greatsword — ok, signature: library, 2s
- 39 Hired Hand — ok, signature: library, 2s
- 40 Brother Halric — ok, signature: dropped, 2s

---

## 01. Dire Wolf — CR 1

**Input:** `name: Dire Wolf | with a frost-rimed hide`
**Donor:** skirmisher-1 -> CR 1
**Signature:** library

### Block
```
Dire Wolf

Large Beast, Unaligned

AC 14
Initiative +2 (12)

HP 22 (3d10 + 6)

Speed 50 ft.

MOD
SAVE
STR
17
+3
+3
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

Skills Perception +5, Stealth +4

Immunities Cold

Senses darkvision 60 ft.; Passive Perception 15

Languages None

CR 1 (XP 200; PB +2)

Traits

Frost-Rimed Hide. The wolf can take the Hide action even when only lightly obscured by snow, sleet, or cold terrain.

Pack Tactics. The wolf has Advantage on an attack roll against a creature if at least one of the wolf's allies is within 5 feet of the creature and the ally doesn't have the Incapacitated condition.

Actions

Bite. Melee Attack Roll: +5, reach 5 ft. 8 (1d10 + 3) Piercing damage. If the target is a Large or smaller creature, it has the Prone condition.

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
[path] twist — Dire Wolf (is) — "Name field: Dire Wolf" (code)
[route] skirmisher type=Beast mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | skirmisher: ✓ ("Dire Wolf") | skirmisher-skulker: the call read "hide" as not meaning that mechanic here — no override | skirmisher stands: every key that would override it was read as a figure of speech | skirmisher: no line key in the words — the model's read of its quote | bane refused: the words carry no weakness clause and the call did not claim one, so "fire" is a guess from what the creature is, not the GM's ask
[concept] name: "Dire Wolf" — the Name field, beside a description; the field is the fact, the call is not asked
[concept] mind promoted to sapient — the identity asserts performance/taunting
[concept] resolve: archetype=skirmisher type=Beast typeFrom=the route call themes=bestial mind=sapient style=— energy=Cold mix=both identity=✓ lore=✓
[concept] name: provided "Dire Wolf"
[concept] mechanics: none claimed
[concept] signature elements: frost-rimed hide [body] | pack-tactics flanking hunt [behavior] | hamstring-and-withdraw circling [behavior]
[concept] identity: A frost-rimed dire wolf opens by shadowing the pack's chosen prey at a lope, spreading wide so the herd's panic breaks toward its waiting kin, then darts in for a hamstringing bite and wheels away before retaliation can land. Every round it circles, feints, and snaps at the flank, using the frozen crust of its hide to shrug off the first weak blows while it waits for an opening to drag down a straggler. It is a patient, calculating pack hunter that does not toy with prey but will abandon a losing fight to regroup with the pack and come back at a better angle.
[concept] lore: Frost-rimed dire wolves are the lean winter-ghosts of the northern treeline, born where starving packs den through the killing frost, and they want only to drive a whole herd into the snow and take the weakest of it.
[reskin] print canon defenses: HP 30 -> 22, AC 14 -> 14 — the Dire Wolf's at its own CR (a kobold sat at 21 HP where print is 7, critic form-ten 2026-10-01)
[reskin] print canon array: STR 17, DEX 15, CON 15, INT 3, WIS 12, CHA 7 — the Dire Wolf's at its own CR; attack +4 -> +5, DC 13 (print's)
[reskin] donor: skirmisher-1 -> CR 1
[reskin] seats: action <- "pack-tactics flanking hunt" | trait <- "frost-rimed hide"
[reskin] [path] decides: twist on the Dire Wolf (the matcher agrees)
[reskin] print canon: "Dire Wolf — with a frost-rimed hide" heads on the Dire Wolf — print's rows ride along; the seat stays
[reskin] claim gate: CR 1 but a Beast body — the trait seat stays open (print: a material body carries a trait at every tier)
[reskin] ranged row off: Ranged Attack — this body is not a thrower, a caster, artillery, or a giant, and the concept claims no ranged mode (print: a claw-and-bite body has no ranged row)
[reskin] class kit: none — the twist path takes no class kit
[reskin] inline by rule: "the wolf" — the call answered "the dire wolf" (kind), which the name does not support
[reskin] inline on stamped rows: "the dire wolf" -> "the wolf" on 0 rows — they were written before the name's form was settled
[reskin] inline form: "the dire wolf" — the model's own reading of the name
[reskin] the sheet's declared ask: none — the route call named no mechanic
[reskin] lacks asked: nothing taken away
[reskin] clauses: "Dire Wolf — with a frost-rimed hide" -> has (descriptive), head
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (1 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "The wolf snaps at a creature's hamstring to cripple its flight. When t" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The wolf's frost-rimed hide blurs its outline against the snow, and it" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 31 of 31 answered; not true of this body: snare, shield-bash, snare-bolt, blink, coating, phase-slip, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, aberrant-ground, faultless-tracker, web-walker, noxious-aura, uncanny-sense, marking-light, relic-object, warded-mending, mimicry, gaze-aura, blurred-form, death-burst, hook-rider, life-drain
[reskin] signature idea (action): "The wolf snaps at a creature's hamstring to cripple its flight. When the wolf hits a creature that has already moved on its last turn, the target must succeed on a Strength saving throw or be knocked Prone as the wolf's frost-rimed fangs find the tendon." [rider/on_hit/condition] [family: payoff] — menu: charge-push, pounce, isolation, charge (+ shelf: lure, spew, sensory-strike, disarm, thrown-burst-seed, delayed-brand, slow-bolt, rampage, patient-defense, second-wind, aggro-curse, self-invisibility, focus, feint-slip, riposte, answering-strike)
[reskin] composed candidates on the menu: action — composed:payoff:condition (the payoff family's options, built before the call looks)
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does condition; leading: pounce (on_hit/condition), composed:payoff:condition (on_hit/condition), charge-push (on_hit/movement)
[reskin] keys would have bound: action — slow-bolt (frost)
[reskin] closest refused: action — "pounce" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: a Strength save that knocks the target Prone after it has already move)
[reskin] seat answered, but: the call said "The wolf snaps at a creature's hamstring to cripple its flight. When the wolf hits a creature that has already moved on " is carried by "Hamstring Snap", and no such row is on this sheet — the clause stays open
[reskin] strike points at its attack: "Hamstring Snap" makes one Fang attack and adds a Strength save — Multiattack offers it in place of one attack, which is the exchange and the whole limit (owner's ruling, 21 November)
[reskin] seat takes its clause: "Hamstring Snap" is HANDED "with a frost-rimed hide" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature authored: no template — the seat wrote it -> Actions/"Hamstring Snap" ("null")
[reskin] signature idea (trait): "The wolf's frost-rimed hide blurs its outline against the snow, and it can take the Hide action even when only lightly obscured by snow, sleet, or cold terrain." [trait/always/defense] [family: mark] — menu: phobia, terrain-walk, energy-aura, bloodied-fury, blood-frenzy, pack-tactics, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura, kill-denial
[reskin] composed candidates: none trait — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does defense; leading: bloodied-fury (always/defense), shielded-mind (always/defense), undead-fortitude (always/defense)
[reskin] word match declined by the call: terrain-walk — the key word does not mean the mechanic here
[reskin] closest refused: trait — "terrain-walk" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: allows hiding while lightly obscured by snow, sleet, or cold terrain)
[reskin] seat answered, but: the call said "The wolf's frost-rimed hide blurs its outline against the snow, and it can take the Hide action even when only lightly o" is carried by "Frost-Rimed Hide", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("allows hiding while lightly obscured by snow, sleet, or cold terrain") and wrote a trait instead: "Frost-Rimed Hide" -> Traits. The wolf can take the Hide action even when only lightly obscured by snow, sleet, or cold terrain.
[reskin] authored row numbers: "Frost-Rimed Hide" — the call declared 0 number(s) promised
[reskin] free signature row: "Frost-Rimed Hide" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] seat takes its clause: "Frost-Rimed Hide" is HANDED "with a frost-rimed hide" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Frost-Rimed Hide" ("The wolf's frost-rimed hide blurs its outline against the snow, and it can take the Hide action even when only lightly obscured by snow, sleet, or cold terrain. [authored: the catalog held no shape for it]")
[reskin] weapons answered: Fang = none
[reskin] print canon size: Medium -> Large — the Dire Wolf's
[reskin] print canon speed: 30 ft. -> 50 ft. — the Dire Wolf's walk; the concept's other modes stay
[reskin] print canon attack: "Fang" -> "Bite" — the Dire Wolf's own row
[reskin] print canon multiattack: "The wolf makes two Bite attacks." leaves — the Dire Wolf makes ONE attack at its own CR (print names no Multiattack) and the sheet carries print's own row numbers
[reskin] languages held: None stands — INT 3 on a Beast speaks nothing, whatever the mind read said
[reskin] element immunity: Cold — the call read this creature's energy as Cold and print gives a body of its element immunity to it (Winter Wolf, Hell Hound, Remorhaz: 8 of 8 immune, 0 resistant); its melee rows stay physical
[reskin] element immunity: Cold (merged into the header write)
[reskin] immunities stamped for type: Beast -> Cold
[reskin] print canon saves: proficient in nothing — the Dire Wolf's own set, at this sheet's stats and PB 2 (changed DEX)
[reskin] print canon skills: "Perception +3, Stealth +4" -> "Perception +5, Stealth +4" — the Dire Wolf's own skills, each derived from this sheet's stat and PB
[reskin] print canon trait: Pack Tactics — "Dire Wolf — with a frost-rimed hide" is the Dire Wolf (print's own row)
[reskin] print canon: chassis row leaves — Bonus Actions/"Fleet Agility" is the seat's, not the Dire Wolf's
[reskin] print canon: chassis row leaves — Traits/"Pack Ward" is the seat's, not the Dire Wolf's
[reskin] dead control row: "Hamstring Snap (Recharge 5-6)" takes a Recharge — an at-will condition action with no Multiattack to join is a whole action for a condition, and print gates that shape
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Frost-Rimed Hide" [no template]
[reskin] typed change asked: 0 kept, 0 refused
[reskin] lint: 0 findings
[reskin] audit sees the ask: 2 row(s) shown with the clause they were written for
[reskin] name check asked: 2 row(s) the model named: "Frost-Rimed Hide", "Hamstring Snap"
[reskin] name check: "Frost-Rimed Hide" promises protection — no mismatch the engine can confirm
[reskin] name check: "Hamstring Snap" promises condition (Prone), says damage ("Snap", Piercing) — no mismatch the engine can confirm
[reskin] element expressed: Frost-Rimed Hide carries "frost-rimed hide" — "lightly obscured by snow, sleet, or cold terrain"
[reskin] audit: [Hamstring Snap (Recharge 5-6): Bite already knocks… *Failure:* The target has the Prone condition."), Frost-Rimed Hide: The trait conveys only the abili…ghtly obscured by snow, sleet, or cold terrain.")]
[reskin] audit defect: Actions/"Hamstring Snap" [model-written] high weak — Bite already knocks Large or smaller targets Prone on a hit, so the entire recharge payload is a repeat save that can only re-impose a condition the target most likely already has; the wolf gave up a plain Bite with its guaranteed Prone for no additional effect. — Give the recharge action teeth of its own that Bite does not already provide — a payload for a target that is already Prone, or a lingering penalty on a failed save. (about: "The wolf makes one Bite attack. If it hits a creature, that creature is subjected to the following effect. *Strength Saving Throw*: DC 13. *Failure:* The target has the Prone condition.")
[reskin] audit defect: Traits/"Frost-Rimed Hide" [model-written] medium weak — The trait conveys only the ability to take the Hide action in snow, which the ordinary Stealth rules already permit in light obscurement — it grants no actual concealment, condition, or stealth benefit and is a dead passive against most tables' play. — Give the hide a tangible stealth payoff in cold environments (advantage or a bonus to Stealth in snow/sleet), so the row does something the base rules do not already allow. (about: "The wolf can take the Hide action even when only lightly obscured by snow, sleet, or cold terrain.")
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path twist
[reskin] strike removed at ship: Actions/"Hamstring Snap (Recharge 5-6)" — its save hands out Prone, which "Bite" already applies on a hit; the row and its clause in the Multiattack leave
[reskin] done: "Dire Wolf" — donor skirmisher-1, CR 1
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] not statted: nothing listed
[harness] enrichment not run (0 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[harness] replay identical to 01-dire-wolf.json
```

---

## 02. Bog Hound — CR 1

**Input:** `a mud-caked bog hound that drags fishermen under`
**Donor:** brute-5-grappler -> CR 1
**Signature:** library

### Block
```
Bog Hound
Medium beast, unaligned
Armor Class

11 (natural armor)

Hit Points: 

22 (3d8 + 9)

Speed: 

30 ft., swim 30 ft.

STR	DEX	CON	INT	WIS	CHA


14 (+2)

	

8 (-1)

	

16 (+3)

	

4 (-3)

	

15 (+2)

	

4 (-3)

Skills: 

Athletics +4, Perception +4

Saving Throws: 

STR +4

Senses: 

darkvision 60 ft., passive Perception 14

Languages: 

None

Challenge

1 (200 XP)

Proficiency Bonus:

+2

Bog Trotter.It ignores difficult terrain made of mud, muck, or shallow water.

Actions
Multiattack: The bog hound makes two Bite attacks. It can replace one attack with a use of Mire Slam.
Bite: Melee Weapon Attack: +4 to hit, reach 5 ft., one target. Hit: 6 (1d8 + 2) piercing damage. If the target is a Large or smaller creature, it is grappled (escape DC 12). While grappled, the target is restrained.
Mire Slam: One creature within 5 feet must succeed on a DC 13 Strength saving throw or take 3 (1d6) piercing damage, be pulled up to 5 feet straight toward the bog hound, and be knocked prone.
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Dire Wolf: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 1 taken name(s) the recording carried
[path] homebrew — "a mud-caked bog hound that drags fishermen under" (call)
[route] brute-grappler type=Beast mechanics=grapple, engulf — casts: the call reads no worked magic here | hold_shape: grip on the GM's own words "drags fishermen under" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-grappler: ✓ ("drags fishermen under") | brute-grappler: no line key in the words — the model's read of its quote
[concept] hints: engulf→mechanics ✓ ("seizes and holds to haul below")
[concept] resolve: archetype=brute type=Beast typeFrom=the route call themes=bestial/aquatic mind=bestial style=grappler energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: grapple, engulf
[concept] signature elements: dragging fishermen under the water [behavior] | mud-caked hound hide [body] | the black shallows it haunts [aura]
[concept] identity: A bog hound crusted in living mud waits submerged at the water's edge, then lunges to seize a fisherman by the leg and haul him down into the shallows. Round after round it holds and worries its prey, dragging the seized body deeper while the muck-anchored weight of it makes every pulled escape cost ground. It does not toy or relent; wounded, it sinks with its catch into the black water and waits, patient and hungry, for the struggling to stop.
[concept] lore: Born where the fen's mud drinks the drowned, the bog hound haunts the shallows of fishing villages, dragging men under not to eat but to bury them deeper, and it remembers every hand it has pulled below.
[reskin] mind tier held: INT stays 4 against "feeble" — the call read this creature as bestial, and the card's 4 is already that dim
[reskin] mind tier held: CHA stays 4 against "feeble" — the card's 4 is already feeble
[reskin] mind tier: WIS 10 -> 15 — the call read this creature as capable at CR 1
[reskin] donor: brute-5-grappler -> CR 1
[reskin] seats: action <- "dragging fishermen under the water" | trait <- "mud-caked hound hide"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] claim gate: CR 1 but a Beast body — the trait seat stays open (print: a material body carries a trait at every tier)
[reskin] engine interior scaled — CR 1 sits below the brute-5-grappler seat
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the bog hound" — the call's own answer (kind), built from the name
[reskin] inline form: "the bog hound" — the model's own reading of the name
[reskin] save dc derived: DC 11 -> 13 (8 + PB 2 + the sheet's best 3) — no stat on the sheet reached it
[reskin] the sheet's declared ask: grapple — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a mud-caked bog hound" -> has (descriptive), head | "drags fishermen under" -> has (mechanical) [asked: on_hit/condition] [askMechanic: grapple]
[reskin] answered by the chassis: "drags fishermen under" asks grapple and "Bite" already carries it (declared imposes) — no row is requested for it, and the row now carries the GM's words
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (1 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "The bog hound seizes a grappled creature in its jaws and hauls it down" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The bog hound can move through difficult terrain made of mud, muck, or" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 31 of 31 answered; not true of this body: shield-bash, active-toll, herd, drain, shell-withdraw, rally, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, spider-climb, aberrant-ground, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, death-burst, kill-denial, life-drain
[reskin] engulf engine withheld: Bonus Actions/"Swallow" leaves — the route call read this creature's hold as grip, not contain; the grapple stands and citations of the row are swept
[reskin] menu pruned: action — push-prone, exploiter (the sheet cannot render them)
[reskin] signature idea (action): "The bog hound seizes a grappled creature in its jaws and hauls it down into the muck. The target must succeed on a Strength saving throw or be dragged with the hound to a space the hound chooses within reach, then have the Prone condition as the weight of the fen pins it under the surface." [action/save/movement] [family: drag] — menu: spew, escalating-dread, terror-pulse, thrown-burst-seed, wind-up, lure, pacify, slow-bolt, sensory-strike, disarm, reveal (+ shelf: second-wind, aggro-curse, self-invisibility, focus, coating, answering-strike, charge-push, hook-rider, pounce)
[reskin] composed candidates: none action — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — grapple: hook-rider
[reskin] menu ordered by the idea's stamps: action — idea fires save/does movement; leading: hook-rider (on_hit/movement), slow-bolt (save/movement), disarm (save/movement)
[reskin] keys would have bound: action — hook-rider, slow-bolt (drag, drags, bog, mud)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=condition when=on_hit
[reskin] word match declined by the call: slow-bolt, hook-rider, pounce — the key word does not mean the mechanic here
[reskin] closest refused: action — "disarm" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: moves a grappled target to a space the grappler chooses and knocks its)
[reskin] seat answered, but: the call said "The bog hound seizes a grappled creature in its jaws and hauls it down into the muck. The target must succeed on a Stren" is carried by "Mire Slam", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: action — the call refused every template for no_fit ("moves a grappled target to a space the grappler chooses and knocks its") and wrote an action instead: "Mire Slam" -> Actions. *Strength Saving Throw*: DC 13, one creature within 5 feet. *Failure:* The target is pulled up to 5 feet straight toward
[reskin] authored row numbers: "Mire Slam" — the call declared (unanswered) number(s) promised
[reskin] value check: "Mire Slam" EV 2.3 vs floor 2.6 (one attack of 2) — half a hit added: 3 (1d6) Piercing damage on a failed save — half of one 5-damage hit, the attack this row stands in place of; still under — needs a condition from the worth-an-attack list (logged)
[reskin] signature under the floor, and kept: "Mire Slam" — the ladder could not lift it and nothing stands in, so the row the model wrote stays as written
[reskin] signature authored: no template — the seat wrote it -> Actions/"Mire Slam" ("The bog hound seizes a grappled creature in its jaws and hauls it down into the muck. The target must succeed on a Strength saving throw or be dragged with the  [authored: the catalog held no shape for it]")
[reskin] signature idea (trait): "The bog hound can move through difficult terrain made of mud, muck, or shallow water without spending extra movement, and its passage leaves the ground behind it churned to sucking mire — a creature entering that trail must succeed on a Strength saving throw or have its Speed halved until the end of its next turn." [trait/always/movement] [family: zone] — menu: adhesive, phobia, terrain-walk, faultless-tracker, bloodied-fury, blood-frenzy, pack-tactics, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura (+ shelf: weapon-lodge)
[reskin] composed candidates on the menu: trait — composed:zone:terrain (the zone family's options, built before the call looks)
[reskin] declared mechanic leads the menu: trait — grapple: adhesive
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does movement; leading: adhesive (always/condition), terrain-walk (always/movement), relentless-pursuit (always/movement)
[reskin] keys would have bound: trait — terrain-walk (bog, mud)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=condition when=on_hit
[reskin] word match declined by the call: terrain-walk, relentless-pursuit, bound, adhesive — the key word does not mean the mechanic here
[reskin] closest refused: trait — "composed:zone:terrain" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: leaves a trail of churned mire behind it that halves the Speed of crea)
[reskin] seat answered, but: the call said "The bog hound can move through difficult terrain made of mud, muck, or shallow water without spending extra movement, an" is carried by "Churning Wake", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: trait — the call was asked to write a trait for "The bog hound can move through difficult terrain made of mud, muck, or" and wrote no row of that kind (refused: "Churning Wake" — a trait is not a save — the save form takes stat, target and effect as fields and the engine renders the sentence) (it belongs in the description)
[reskin] seat asked again: trait — the first answer was refused ("Churning Wake" — a trait is not a save — the save form takes stat, target and effect as fields and the engine); asking once more with the reason
[reskin] seat answered, but: the call said "The bog hound can move through difficult terrain made of mud, muck, or shallow water without spending extra movement, an" is carried by "Bog Trotter; Sucking Mire", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("leaves a trail of churned mire behind it that halves the Speed of crea") and wrote a trait instead: "Bog Trotter" -> Traits. It ignores difficult terrain made of mud, muck, or shallow water.
[reskin] authored row numbers: "Bog Trotter" — the call declared 0 number(s) promised
[reskin] seat landed on the second try: trait — "Bog Trotter" after ""Churning Wake" — a trait is not a save — the save form takes stat, target and e"
[reskin] free signature row: "Bog Trotter" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Bog Trotter" ("The bog hound can move through difficult terrain made of mud, muck, or shallow water without spending extra movement, and its passage leaves the ground behind i [authored: the catalog held no shape for it]")
[reskin] credit check: 1 request(s) — 0 yes, 1 part, 0 no
[reskin] weapons answered: Bite = none
[reskin] languages held: None stands — INT 4 on a Beast speaks nothing, whatever the mind read said
[reskin] name-canon stands down: the path answered homebrew on "a mud-caked bog hound that drags fisherm" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] multiattack replacement clause: It can replace one attack with a use of Mire Slam.
[reskin] free row kept as one of its kind: Traits/"Bog Trotter" stays — the first trait kept, and print's card for CR 1 has room for 3 (budget 1, 1 kept so far)
[reskin] free-row budget: 2 candidate(s) reached the finished sheet, 2 kept (budget 1) — "Mire Slam" [no template], "Bog Trotter" [no template]
[reskin] ask vs row MISMATCH: "drags fishermen under" -> "Bite" — trigger: asked on_hit, row reads at_will
[reskin] lint: 0 findings
[reskin] name check asked: 3 row(s) the model named: "Bite", "Mire Slam", "Bog Trotter"
[reskin] name check: "Bite" promises damage, says damage ("Bite", Piercing) — no mismatch the engine can confirm
[reskin] name check: "Mire Slam" promises damage (Prone), says damage ("Slam", Bludgeoning) — no mismatch the engine can confirm
[reskin] name check: "Bog Trotter" promises movement — no mismatch the engine can confirm
[reskin] element expressed: Mire Slam carries "dragging fishermen under the water" — "the target is pulled up to 5 feet straight toward the bog hound"
audit finding below confidence gate: Bite The Bite imposes Restrained on every hit with no repeat save and no duration, and because the Restrained condition is keyed to the Grappled rider rather than a separate escape, a target that escapes the grapple also ends the Restrained condition only by that route while the hound can re-apply both on its next Multiattack turn, leaving an affected target with no round-to-round agency beyond one escape attempt per grapple.
[reskin] audit: nothing flagged
[reskin] clause unresolved: "Mire Slam" carries "The bog hound seizes a grappled creature in its jaws and", which matches no clause on the sheet — no coverage credit by id
[reskin] clause unresolved: "Bog Trotter" carries "The bog hound can move through difficult terrain made of", which matches no clause on the sheet — no coverage credit by id
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 2 expressed, 0 decoration, 2 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] done: "Bog Hound" — donor brute-5-grappler, CR 1
[reskin] ledger: 1 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 1 mismatch, 0 open
[reskin] not statted: 1 listed — "drags fishermen under" (part)
[reskin] 2014 conversion: one lint-gated call — both printings saved
[harness] enrichment not run (1 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[judge] 1 request(s): 0 yes, 1 part, 0 no
[judge] "drags fishermen under" — part (Mire Slam) — missing: only pulls 5 feet toward it; it does not drag targets under or keep them under [engine: mismatch (Bite)]
[harness] replay identical to 02-bog-hound.json
```

---

## 03. Owlbear — CR 3

**Input:** `name: Owlbear | that has learned to climb`
**Donor:** skirmisher-3 -> CR 3
**Signature:** dropped

### Block
```
Owlbear
Large monstrosity, unaligned
Armor Class

13 (natural armor)

Hit Points: 

59 (7d10 + 21)

Speed: 

40 ft., climb 30 ft.

STR	DEX	CON	INT	WIS	CHA


20 (+5)

	

12 (+1)

	

17 (+3)

	

3 (-4)

	

12 (+1)

	

7 (-2)

Skills: 

Perception +5

Senses: 

darkvision 60 ft., passive Perception 15

Languages: 

None

Challenge

3 (700 XP)

Proficiency Bonus:

+2

Spider Climb.The owlbear can climb difficult surfaces, including along ceilings, without needing to make an ability check.

Actions
Multiattack: The owlbear makes two Rend attacks.
Rend: Melee Weapon Attack: +7 to hit, reach 5 ft., one target. Hit: 14 (2d8 + 5) slashing damage.
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Bog Hound: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 2 taken name(s) the recording carried
[concept] thin but a print creature — keeping route-first: Owlbear — that has learned to climb
[path] twist — Owlbear (is) — "Name field: Owlbear" (code)
[route] skirmisher type=Monstrosity mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | skirmisher: ✓ ("has learned to climb") | skirmisher: no line key in the words — the model's read of its quote
[concept] name: "Owlbear" — the Name field, beside a description; the field is the fact, the call is not asked
[concept] resolve: archetype=skirmisher type=Monstrosity typeFrom=the route call themes=bestial/grasping mind=bestial style=— energy=— mix=physical identity=✓ lore=✓
[concept] name: provided "Owlbear"
[concept] mechanics: none claimed
[concept] signature elements: vertical ambush from walls and cliffs [behavior] | hooked climbing foreclaws [body] | owl-bear hybrid body [body]
[concept] identity: The climbing owlbear opens by scaling a wall, tree, or cliff face and dropping onto prey from above, using its hooked foreclaws to seize a handhold and a victim in the same lunge. Every round after it strikes and scrambles back up out of reach, circling the fight vertically, then drops again when a target separates from the group. Under pressure it does not flee — it retreats upward, screams its unnerving hoot, and waits for the party to break formation before ambushing the straggler.
[concept] lore: A lineage of owlbears that den in the cliffs above old trade roads, descended from a mage's failed experiment that bred climbing instinct into a beast that was never meant to leave the ground.
[reskin] print canon defenses: HP 58 -> 59, AC 14 -> 13 — the Owlbear's at its own CR (a kobold sat at 21 HP where print is 7, critic form-ten 2026-10-01)
[reskin] print canon array: STR 20, DEX 12, CON 17, INT 3, WIS 12, CHA 7 — the Owlbear's at its own CR; attack +5 -> +7, DC 15 (print's)
[reskin] donor: skirmisher-3 -> CR 3
[reskin] seats: action <- "vertical ambush from walls and cliffs" | trait <- "hooked climbing foreclaws"
[reskin] [path] decides: twist on the Owlbear (the matcher agrees)
[reskin] print canon: "Owlbear — that has learned to climb" heads on the Owlbear — print's rows ride along; the seat stays
[reskin] ranged row off: Ranged Attack — this body is not a thrower, a caster, artillery, or a giant, and the concept claims no ranged mode (print: a claw-and-bite body has no ranged row)
[reskin] class kit: none — the twist path takes no class kit
[reskin] inline by rule: "the owlbear" — the call answered "the owlbear" (kind), which the name does not support
[reskin] inline form: "the owlbear" — the model's own reading of the name
[reskin] save dc derived: DC 12 -> 15 (8 + PB 2 + the sheet's best 5) — no stat on the sheet reached it
[reskin] the sheet's declared ask: climb — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "Owlbear —" -> has (descriptive), head | "has learned to climb" -> has (mechanical) [asked: movement] [askMechanic: climb]
[reskin] open asks handed to the idea call: "has learned to climb" [climb]
[reskin] idea anchored: action — "The owlbear drops from a wall, tree, or ledge onto one creature beneat" answers the GM's "has learned to climb"
[reskin] idea unanchored: trait — "Hooked climbing foreclaws let the owlbear hold on to any sheer surface" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 33 of 33 answered; not true of this body: snare, shield-bash, random-ray, spew, snare-bolt, blink, coating, phase-slip, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, relic-object, warded-mending, mimicry, gaze-aura, blurred-form, death-burst, life-drain
[reskin] pick: "has learned to climb" — spider-climb (exact); kept
[reskin] pick tried in a seat: trait — "has learned to climb" -> spider-climb
[reskin] menu: taste stands down — action answers the GM's "has learned to climb", so role and style do not filter the menu (legality still does); 23 template(s) offered
[reskin] signature idea (action): "The owlbear drops from a wall, tree, or ledge onto one creature beneath it and hooks its foreclaws in — the target must succeed on a Strength saving throw or be knocked Prone and Grappled as the owlbear pins it against the ground, where it can then rake with its talons without ever standing up." [action/save/condition] [family: drag] — menu: gaze-single, lure, ground-burst, sensory-strike, disarm, thrown-burst-seed, zone, execute, seal, wail, active-toll, pacify, escalating-dread, terror-pulse, slow-bolt, push-prone, herd, drain, curse-debt, zone-seed, reveal, wind-up, blighted-ground (+ shelf: delayed-brand, rampage, patient-defense, second-wind, aggro-curse, self-invisibility, focus, feint-slip, shell-withdraw, lay-on-hands, rally, riposte, answering-strike, affliction, contagion, charge-push, hook-rider, pounce, isolation, charge)
[reskin] composed candidates: none action — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: gaze-single (save/condition), lure (save/condition), sensory-strike (save/condition)
[reskin] classification handed to the fit call: shape=movement
[reskin] word match declined by the call: gaze-single, lure, sensory-strike, seal, pacify, escalating-dread, terror-pulse, push-prone, reveal, ground-burst, disarm, thrown-burst-seed, execute, active-toll, slow-bolt, herd, drain, curse-debt, wind-up, blighted-ground, zone, pounce, wail, zone-seed, hook-rider — the key word does not mean the mechanic here
[reskin] closest refused: action — "slow-bolt" was named nearest, but the call declined it for already_answered ("already_answered") — the sheet already answers this; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: grants the creature a Climb speed / lets it climb surfaces)
[reskin] closest refused — subject flipped: action — the call named "slow-bolt" nearest and judged its subject FLIPPED against the clause (grants the creature a Climb speed / lets it climb surfaces); a row that turns the clause around is worse than no row, so the seat stays empty (the critic's §3, homebrew40 2026-11-05)
[reskin] decline reason: action — the call answered none and names it "already_answered"
[reskin] signature miss: action — "The owlbear drops from a wall, tree, or ledge onto one creature beneath it and hooks its foreclaws in — the target must succeed on a Strength saving throw or be knocked Prone and Grappled as the owlbear pins it against the ground, where it can then rake with its talons without ever standing up." [action/save/condition] — the model found no template that holds it (offered: gaze-single, lure, sensory-strike, seal, pacify, escalating-dread, terror-pulse, push-prone, reveal, ground-burst, disarm, thrown-burst-seed, execute, active-toll, slow-bolt, herd, drain, curse-debt, wind-up, blighted-ground, zone, pounce, wail, zone-seed, hook-rider)
[reskin] signature seat empty — no template held the idea and the seat wrote no row; nothing stands in (owner, 2026-11-23)
[reskin] signature idea (trait): "has learned to climb" [trait/always/movement] — menu: spider-climb
[reskin] declared mechanic leads the menu: trait — climb: spider-climb
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does movement; leading: spider-climb (always/movement)
[reskin] keys would have bound: trait — spider-climb (climb, climbs, climbing)
[reskin] classification handed to the fit call: mechanic=climb shape=movement
[reskin] pick accepted by the template step: trait — "has learned to climb" -> spider-climb as "Learned Climber" (Traits)
[reskin] picked from the catalog: trait — "has learned to climb" -> spider-climb as "Learned Climber" (Traits)
[reskin] signature template (trait): spider-climb -> Traits/"Learned Climber" ("learned to climb — climbs surfaces without an ability check [verb: climb:concept, climbs:concept, climbing:concept]")
[reskin] one mechanic, one name: Traits/"Learned Climber" -> "Spider Climb" — this row is spider-climb and does what every spider-climb row does; a bespoke name would promise more than the text delivers
[reskin] weapons answered: Talons = none
[reskin] print canon size: Medium -> Large — the Owlbear's
[reskin] print canon attack: "Talons" -> "Rend" — the Owlbear's own row
[reskin] print canon multiattack: "the owlbear makes two Rend attacks." — the Owlbear's own
[reskin] languages held: None stands — INT 3 on a Monstrosity speaks nothing, whatever the mind read said
[reskin] print canon saves: proficient in nothing — the Owlbear's own set, at this sheet's stats and PB 2 (changed DEX)
[reskin] print canon skills: "Perception +3, Stealth +3" -> "Perception +5" — the Owlbear's own skills, each derived from this sheet's stat and PB
[reskin] print canon: chassis row leaves — Bonus Actions/"Fleet Agility" is the seat's, not the Owlbear's
[reskin] print canon: chassis row leaves — Traits/"Vertical Lunge" is the seat's, not the Owlbear's
[reskin] typed change asked: 0 kept, 0 refused
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] audit: nothing flagged
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] [gap] grants the creature a Climb speed / lets it climb surfaces — "The owlbear drops from a wall, tree, or ledge onto one creature beneath it and hooks its foreclaws in — the target must succeed on a Strength saving throw or be knocked Prone and Grappled as the owlbear pins it against the ground, where it can then rake with its talons without ever standing up." — Owlbear [seat: action [action/save/condition]] (closest offered: slow-bolt) [effect: movement] [menu: gaze-single lure sensory-strike seal pacify escalating-dread terror-pulse push-prone reveal ground-burst disarm thrown-burst-seed execute active-toll slow-bolt herd drain curse-debt wind-up blighted-ground zone pounce wail zone-seed hook-rider] [same-cell unoffered: swallow snare shield-bash random-ray snare-bolt exploiter] [same-seat rejected: swallow:hold-shape trample:size leap:size thrown-burst:cr-range snare:body-verdict reel:hold-shape condition-payoff:needs-imposed shield-bash:body-verdict hook-drag:role pull-through:role random-ray:body-verdict spew:body-verdict burrow-ambush:movement obstacle-pull:role snare-bolt:body-verdict exploiter:needs-imposed] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path twist
[reskin] done: "Owlbear" — donor skirmisher-3, CR 3
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] not statted: nothing listed
[reskin] 2014 conversion: one lint-gated call — both printings saved
[harness] enrichment not run (0 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[judge] 1 request(s): 1 yes, 0 part, 0 no
[judge] "has learned to climb" — yes (Spider Climb) [engine: answered (Spider Climb)]
[harness] replay identical to 03-owlbear.json
```

---

## 04. Chapel Knellwright — CR 3

**Input:** `a chapel bell-ringer's ghost that tolls for the dying`
**Donor:** lurker-2 -> CR 3
**Signature:** library

### Block
```
Chapel Knellwright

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

Bound. The knellwright is bound to the chapel bell. It can't willingly move more than 120 feet from the chapel bell, and it always knows the direction and distance to the chapel bell.

Ethereal Sight. The knellwright can see 60 feet into the Ethereal Plane when it is on the Material Plane.

Incorporeal Movement. The knellwright can move through other creatures and objects as if they were Difficult Terrain. It takes 5 (1d10) Force damage if it ends its turn inside an object.

Actions

Multiattack. The knellwright makes two Withering Touch attacks. It can replace one attack with a use of Ruinous Curse.

Withering Touch. Melee Attack Roll: +5, reach 5 ft. 19 (3d10 + 3) Necrotic damage.

Ruinous Curse. Charisma Saving Throw: DC 13, one creature within 60 feet. Failure: 11 (2d10) Necrotic damage, and the target is cursed. While cursed, the target gains no benefit from finishing Short Rests.

Horrific Visage. Wisdom Saving Throw: DC 13, each creature in a 60-foot Cone that can see the knellwright and isn't an Undead. Failure: 10 (2d6 + 3) Psychic damage, and the target has the Frightened condition until the start of the knellwright's next turn. Success: The target is immune to this ghost's Horrific Visage for 24 hours.

Possession (Recharge 6). Charisma Saving Throw: DC 13, one Humanoid the knellwright can see within 5 feet. Failure: The target is possessed by the knellwright; the knellwright disappears, and the target has the Incapacitated condition and loses control of its body. The knellwright now controls the body, but the target retains awareness. The knellwright can't be targeted by any attack, spell, or other effect, except ones that specifically target Undead. The knellwright's game statistics are the same, except it uses the possessed target's Speed, as well as the target's Strength, Dexterity, and Constitution modifiers.
The possession lasts until the body drops to 0 Hit Points or the knellwright leaves as a Bonus Action. When the possession ends, the knellwright appears in an unoccupied space within 5 feet of the target, and the target is immune to this ghost's Possession for 24 hours. Success: The target is immune to this ghost's Possession for 24 hours.

Etherealness. The knellwright casts the Etherealness spell, requiring no spell components and using Charisma as the spellcasting ability. The knellwright is visible on the Material Plane while on the Border Ethereal and vice versa, but it can't affect or be affected by anything on the other plane.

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
!! [ENRICHMENT] Failed to enrich Owlbear: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 3 taken name(s) the recording carried
[path] twist — Ghost (is) — "ghost" (call)
[route] lurker-phantom type=Undead mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | lurker-phantom: ✓ ("chapel bell-ringer's ghost") | lurker-phantom: key "ghost" (class body)
[concept] name: provided_name rejected — "a chapel bell-ringer's ghost that tolls …" is the description, not a name
[concept] hints: phantom→style ✓ ("a chapel bell-ringer's ghost")
[concept] resolve: archetype=lurker type=Undead typeFrom=the route call themes=grave/voice mind=sapient style=phantom energy=Necrotic mix=energy identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: tolling the death-bell for the dying [behavior] | the phantom bell and rope it rings [object] | a shadowy incorporeal bell-ringer's form [body]
[concept] identity: The bell-ringer's ghost does not begin by striking — it begins by tolling, and those who hear its chapel bell feel the life drain out of them and are marked for death, one round of resonant damage at a time, while the phantom drifts through walls to find cover from any light. In a fight it slides through stone and around corners to keep the party out of formation, choosing the weak or dying to finish with a touch of grave-cold, and it uses the bell itself as its weapon: a swing or a targeted knell. Under pressure it does not flee, but falls back to the bell or the churchyard — the bell is the anchor of its oath, and it fights to the last toll, ringing louder and faster as it is pressed.
[concept] lore: A bell-ringer who swore to ring the passing bell for every dying soul in the parish, and who died still tolling when no one came to relieve him, now rings on: it comes to those whose death is near and tolls the bell a last time over them, wanting only to finish the office it could not leave.
[reskin] print canon route: the Ghost's body outranks the phantom seat — no verb in the words names it; the plain lurker line
[reskin] print canon defenses: HP 39 -> 45, AC 14 -> 11 — the Ghost's at its own CR (a kobold sat at 21 HP where print is 7, critic form-ten 2026-10-01)
[reskin] print canon array: STR 7, DEX 13, CON 10, INT 10, WIS 12, CHA 17 — the Ghost's at its own CR; attack +5 -> +5, DC 13 (print's)
[reskin] donor: lurker-2 -> CR 3
[reskin] row gated out: Teleport (teleport) — the concept did not claim this mechanic
[reskin] seats: action <- "tolling the death-bell for the dying" | trait <- "the phantom bell and rope it rings"
[reskin] [path] decides: twist on the Ghost (the matcher would have said homebrew)
[reskin] print canon: "a chapel bell-ringer's ghost that tolls for the dying" heads on the Ghost — print's rows ride along; the seat stays
[reskin] name_element answered: Grave-Touch = imagery; Passing Knell = imagery
[reskin] name element refused: "Grave-Touch" was called imagery, but its element word stands alone — a fused compound makes no claim, a bare one does
[reskin] class kit: none — the twist path takes no class kit
[reskin] inline declared: "the knellwright" — the call's own answer (kind), built from the name; the rules would have said "Chapel"
[reskin] inline on stamped rows: "Chapel" -> "the knellwright" on 0 rows — they were written before the name's form was settled
[reskin] inline form: "the knellwright" — the model's own reading of the name
[reskin] save dc derived: DC 12 -> 13 (8 + PB 2 + the sheet's best 3) — no stat on the sheet reached it
[reskin] the sheet's declared ask: drain — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] the clause is its own quote: trigger "at_will" stands on "tolls for the dying" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "a chapel bell-ringer's ghost" -> has (descriptive), head | "tolls for the dying" -> has (mechanical) [asked: at_will/save_single] [askMechanic: drain]
[reskin] open asks handed to the idea call: "tolls for the dying" [drain] (1 descriptive head(s) withheld — the call is shown asks, not the creature)
[reskin] idea anchored: action — "The knellwright tolls its bell and names one creature it can see as th" answers the GM's "tolls for the dying"
[reskin] idea unanchored: trait — "Any undead or creature that has not yet been reduced to 0 hit points w" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 38 of 38 answered; not true of this body: gaze-single, seal, random-ray, spew, snare-bolt, zone-seed, blighted-ground, shell-withdraw, coating, heated-body, false-appearance, absorption, bloodied-burst, adhesive, spider-climb, terrain-walk, aberrant-ground, web-walker, energy-aura, noxious-aura, marking-light, warded-mending, mimicry, gaze-aura, blurred-form, death-burst, kill-denial, hook-rider
[reskin] pick: "tolls for the dying" — none (none); not acted on: no template — missing: a bell tolling for the dying — no template has a death-knell or omen-of-death effect
[reskin] menu: taste stands down — action answers the GM's "tolls for the dying", so role and style do not filter the menu (legality still does); 18 template(s) offered
[reskin] menu pruned: action — phase-slip (the sheet cannot render them)
[reskin] signature idea (action): "The knellwright tolls its bell and names one creature it can see as the dying soul of the hour. The target must succeed on a Wisdom saving throw or be marked by the knell — while marked, at the start of each of its turns it takes Necrotic damage as the toll echoes through it, and it cannot regain hit points; the mark ends if the knellwright is destroyed or if the target is reduced to 0 hit points." [action/save/damage] [family: mark] — menu: execute, wail, lure, active-toll, ground-burst, pacify, escalating-dread, terror-pulse, slow-bolt, sensory-strike, drain, zone, disarm, push-prone, thrown-burst-seed, curse-debt, reveal, wind-up (+ shelf: delayed-brand, blink, patient-defense, self-invisibility, focus, feint-slip, rampage, lay-on-hands, second-wind, aggro-curse, riposte, answering-strike, charge-push, pounce, isolation, life-drain, charge)
[reskin] composed candidates: none action — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — drain: drain
[reskin] menu ordered by the idea's stamps: action — idea fires save/does damage; leading: drain (save/damage), execute (save/damage), active-toll (save/damage)
[reskin] keys would have bound: action — active-toll, sensory-strike (toll, bell)
[reskin] classification handed to the fit call: shape=save_single when=at_will
[reskin] word match declined by the call: active-toll, wail, delayed-brand — the key word does not mean the mechanic here
[reskin] row kept the template's own name: action — "Ruinous Curse" is curse-debt's default and the call named nothing usable; on a reskinned creature that reads as catalog furniture
[reskin] signature template: curse-debt -> Actions/"Ruinous Curse" ("marks one creature it can see with a persistent toll that recurs and locks out h [verb: toll:concept]")
[reskin] keys spent by the action: toll
[reskin] signature idea (trait): "Any undead or creature that has not yet been reduced to 0 hit points within reach of the chapel bell the knellwright rings finds its death drawn one turn nearer: once per round, when a creature within reach of the bell's rope is reduced to 0 hit points, the knellwright may immediately move up to its speed toward the nearest dying creature and ring again." [trait/always/movement] [family: kill-growth] — menu: phobia, faultless-tracker, bloodied-fury, blood-frenzy, pack-tactics, uncanny-sense, shielded-mind, evasion, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura, assassinate (+ shelf: resonant-body)
[reskin] composed candidates: none trait — the kill-growth family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does movement; leading: relentless-pursuit (always/movement), bound (always/movement), phobia (always/condition)
[reskin] keys would have bound: trait — resonant-body (toll, bell)
[reskin] classification handed to the fit call: shape=save_single when=at_will
[reskin] word match declined by the call: relentless-pursuit, faultless-tracker, blood-frenzy, pack-tactics — the key word does not mean the mechanic here
[reskin] pick kept on the GM's own words: trait — "bound" has no key-table verb, but the call quotes "tolls for the dying" from the description
[reskin] signature template (trait): bound -> Traits/"Death-Bell Bound" ("The knellwright can't stray far from its bell; when a creature is reduced to 0 H [shape fit, no verb match]")
[reskin] one mechanic, one name: Traits/"Death-Bell Bound" -> "Bound" — this row is bound and does what every bound row does; a bespoke name would promise more than the text delivers
[reskin] sort: "tolls for the dying" — not something a row can do (flavor: what the ghost is and why it exists, no table effect)
[reskin] weapons answered: Grave-Touch = none; Passing Knell = none
[reskin] languages by mind: "None" -> "Common plus the languages it knew in life" (sapient)
[reskin] print canon type: the call answered type_source=user for undead, but the GM's words do not name it — the Ghost's own type stands
[reskin] print canon languages: "Common plus the languages it knew in life" -> "Common plus one other language" — the Ghost's
[reskin] print canon speed: 30 ft. -> 5 ft. — the Ghost's walk; the concept's other modes stay
[reskin] print canon speed: Fly -> 40 ft. — the Ghost's own
[reskin] print canon attack: "Grave-Touch" -> "Withering Touch" — the Ghost's own row
[reskin] print canon multiattack: "the knellwright makes two Withering Touch attacks." — the Ghost's own
[reskin] immunities stamped for type: Undead -> Poison; Exhaustion, Poisoned
[reskin] print canon saves: proficient in nothing — the Ghost's own set, at this sheet's stats and PB 2 (changed DEX)
[reskin] print canon defenses: immunities Poison; Exhaustion, Poisoned -> Necrotic, Poison; Charmed, Exhaustion, Frightened, Grappled, Paralyzed, Petrified, Poisoned, Prone, Restrained; resistances none -> Acid, Bludgeoning, Cold, Fire, Lightning, Piercing, Slashing, Thunder — the Ghost's own header lines
[reskin] print canon trait: Ethereal Sight — "a chapel bell-ringer's ghost that tolls for the dying" is the Ghost (print's own row)
[reskin] print canon trait: Incorporeal Movement — "a chapel bell-ringer's ghost that tolls for the dying" is the Ghost (print's own row)
[reskin] print canon: chassis row leaves — Bonus Actions/"Umbral Step" is the seat's, not the Ghost's
[reskin] print canon row: Actions/Horrific Visage — the Ghost's own
[reskin] print canon row: Actions/Possession (Recharge 6) — the Ghost's own
[reskin] print canon row: Actions/Etherealness — the Ghost's own
[reskin] vulnerability rejected — "Radiant" has no warrant in the concept's own text (print's default is none)
[reskin] multiattack replacement clause: It can replace one attack with a use of Ruinous Curse.
[reskin] free-row budget by card size: CR 3 sits in band 3-5, where print runs 2-5 rows (p20-p90, Multiattack excluded); this card already carries 8 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] row binds its clause: "Ruinous Curse" answers "tolls for the dying" — the keys it matched came from that clause, so the coverage credit has a receipt
[reskin] ask vs row ok: "tolls for the dying" -> "Ruinous Curse" — trigger at_will
[reskin] typed change asked: 0 kept, 0 refused
[reskin] sheet lint: stock-template-name: Actions/Ruinous Curse: is the stock name of the "curse-debt" template
[reskin] lint: stock-template-name: Actions/Ruinous Curse: is the stock name of the "curse-debt" template
audit finding below confidence gate: Horrific Visage The visage is a 60-foot cone attack, but the knellwright's own bound range and horror theme suggest it tolls and curses at range; a 60-foot cone from a body that hovers over a bell is a shape that doesn't match the creature it sits on, and the cone's origin/direction is undefined for a hovering ghost.
audit finding below confidence gate: Multiattack Withering Touch is reach 5 ft., but the creature is a hovering bell-ghost whose fiction is tolling from the bell; forcing it into 5-foot melee contradicts the ranged curse/visage identity and the Bound tether.
[reskin] audit: [Bound: The trait references 'the chapel bell,' a l…: "The knellwright is bound to the chapel bell."), Ruinous Curse: Short Rests are a between-adventure…et gains no benefit from finishing Short Rests."), Possession (Recharge 6): The possessed body uses t…ts or the knellwright leaves as a Bonus Action.")]
[reskin] audit defect: Traits/"Bound" [catalog] high dead_reference — The trait references 'the chapel bell,' a location/object the statblock never establishes or places, so a GM has no way to locate the tether or adjudicate the 120-foot limit at the table. — Define the bell's location or make the bound object a stated feature the GM places, so the distance limit is adjudicable. (about: "The knellwright is bound to the chapel bell.")
[reskin] audit defect: Actions/"Ruinous Curse" [catalog] high weak — Short Rests are a between-adventures downtime activity, so a combat curse that only blocks Short Rest recovery has no effect in the fight and no stated duration or end condition to track it. — Give the curse an in-combat payload or a defined end condition so the row does something during the encounter. (about: "While cursed, the target gains no benefit from finishing Short Rests.")
[reskin] audit defect: Actions/"Possession" [print] medium open_ended — The possessed body uses the knellwright's statistics but the block never states how the possessed target's own actions/spells/features are handled or whether the knellwright can use its own Possession/Etherealness while possessing, leaving the GM to invent the interaction mid-turn. — State explicitly whether the knellwright's own actions are available while possessing and how the host's features are suppressed. (about: "The possession lasts until the body drops to 0 Hit Points or the knellwright leaves as a Bonus Action.")
[reskin] seed share: 0 of 2 signature row(s) came from a seed — the sameness metric
[reskin] signature tally: 2 seat(s) -> 2 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 0 of 0 · path twist
[reskin] done: "Chapel Knellwright" — donor lurker-2, CR 3
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] not statted: nothing listed
[harness] enrichment not run (0 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[judge] 1 request(s): 0 yes, 0 part, 1 no
[judge] "tolls for the dying" — no — missing: does not toll the chapel bell for the dying or otherwise mark/signal deaths [engine: answered (Ruinous Curse)]
[harness] replay identical to 04-chapel-knellwright.json
```

---

## 05. Air Elemental — CR 5

**Input:** `name: Air Elemental | that carries stolen voices`
**Donor:** brute-5 -> CR 5
**Signature:** library

### Block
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

Voice Hoard. The elemental carries within itself the voices it has stolen; when it speaks or attacks with Thunderous Slam, the stolen voices of those it has consumed surface in the sound.

Mimicry. The elemental can mimic the voices of those it has heard. A creature that hears the sounds can tell they are imitations only with a successful DC 13 Wisdom (Insight) check.

Air Form. The elemental can enter a creature's space and stop there. It can move through a space as narrow as 1 inch without expending extra movement to do so.

Actions

Multiattack. The elemental makes two Thunderous Slam attacks. It can replace one attack with a use of Stolen Voices.

Thunderous Slam. Melee Attack Roll: +8, reach 10 ft. 14 (2d8 + 5) Thunder damage.

Stolen Voices. Wisdom Saving Throw: DC 13, each creature of the elemental's choice in a 30-foot Emanation originating from the elemental that can see or hear it. Failure: The target has the Frightened condition until the end of its next turn. Success: The target is immune to this creature's terror for 24 hours.

Whirlwind (Recharge 4-6). Strength Saving Throw: DC 13, one Medium or smaller creature in the elemental's space. Failure: 24 (4d10 + 2) Thunder damage, and the target is pushed up to 20 feet straight away from the elemental and has the Prone condition. Success: Half damage only.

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
!! [ENRICHMENT] Failed to enrich Chapel Knellwright: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 0 taken name(s) the recording carried
[path] twist — Air Elemental (is) — "Name field: Air Elemental" (code)
[route] brute-juggernaut type=Elemental mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-juggernaut: ✓ ("Air Elemental") | brute-juggernaut: no line key in the words — the model's read of its quote
[concept] name: "Air Elemental" — the Name field, beside a description; the field is the fact, the call is not asked
[concept] resolve: archetype=brute type=Elemental typeFrom=the route call themes=elemental/voice mind=sapient style=juggernaut energy=Thunder mix=both identity=✓ lore=✓
[concept] name: provided "Air Elemental"
[concept] mechanics: none claimed
[concept] signature elements: engulfing screaming gale [behavior] | a cage of stolen voices [body] | the deafening shriek it vents [aura]
[concept] identity: A howling vortex of storm-air whose body is a churning cage of stolen voices, it opens by rushing a foe and engulfing them in screaming wind, drowning out thought and breath. Each round it keeps prey inside its gale, lashing with compressed air and venting a stolen scream as a Thunder crack that staggers and deafens. It fights to the death — an elemental has no self to preserve — but it toys with what it swallows, echoing fragments of the voices it has taken and shifting its shriek to match them before crushing them silent.
[concept] lore: Born from a killing wind that tore through a battlefield or a plague-town, it hoards the last cries of the dying and carries them forever, hunting new throats to fill the silence it cannot bear.
[reskin] print canon route: the Air Elemental's body outranks the juggernaut seat — no verb in the words names it; the plain brute line
[reskin] print canon defenses: HP 89 -> 90, AC 14 -> 15 — the Air Elemental's at its own CR (a kobold sat at 21 HP where print is 7, critic form-ten 2026-10-01)
[reskin] print canon array: STR 14, DEX 20, CON 14, INT 6, WIS 10, CHA 6 — the Air Elemental's at its own CR; attack +6 -> +8, DC 13 (print's)
[reskin] donor: brute-5 -> CR 5
[reskin] seats: action <- "engulfing screaming gale" | trait <- "a cage of stolen voices"
[reskin] [path] decides: twist on the Air Elemental (the matcher agrees)
[reskin] print canon: "Air Elemental — that carries stolen voices" heads on the Air Elemental — print's rows ride along; the seat stays
[reskin] ranged row off: Ranged Attack — this body is not a thrower, a caster, artillery, or a giant, and the concept claims no ranged mode (print: a claw-and-bite body has no ranged row)
[reskin] class kit: none — the twist path takes no class kit
[reskin] inline by rule: "the elemental" — the call answered "the air elemental" (kind), which the name does not support
[reskin] inline on stamped rows: "the air elemental" -> "the elemental" on 0 rows — they were written before the name's form was settled
[reskin] inline form: "the air elemental" — the model's own reading of the name
[reskin] save dc derived: DC 15 -> 16 (8 + PB 3 + the sheet's best 5) — no stat on the sheet reached it
[reskin] the sheet's declared ask: none — the route call named no mechanic
[reskin] lacks asked: nothing taken away
[reskin] clauses: "Air Elemental —" -> has (descriptive), head | "carries stolen voices" -> has (descriptive)
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (1 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "The elemental's Scream-Lash crackles with a stolen voice, forcing the " names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The elemental's body is a cage of stolen voices. Whenever a creature w" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 33 of 33 answered; not true of this body: shield-bash, active-toll, random-ray, spew, herd, drain, shell-withdraw, rally, coating, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, sealed-body, relic-object, warded-mending, gaze-aura, death-burst, kill-denial, hook-rider, life-drain
[reskin] signature idea (action): "The elemental's Scream-Lash crackles with a stolen voice, forcing the target to make a Wisdom saving throw. On a failure, the target is deafened and frightened of the elemental as the voice it hears is one it knows—a lost friend, a dying ally—echoing from the gale." [action/save/condition] [family: mark] — menu: trample, leap, ground-burst, escalating-dread, terror-pulse, push-prone, thrown-burst-seed, wind-up, lure, pacify, sensory-strike, reveal (+ shelf: rampage, second-wind, aggro-curse, self-invisibility, focus, answering-strike, stunning-strike, charge-push, pounce, charge)
[reskin] composed candidates: none action — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: escalating-dread (save/condition), terror-pulse (save/condition), push-prone (save/condition)
[reskin] word match declined by the call: escalating-dread, lure, pacify, sensory-strike — the key word does not mean the mechanic here
[reskin] signature template: terror-pulse -> Actions/"Stolen Voices (2/Day)" ("forces a Wisdom save or the target is frightened of the elemental, echoing stole [verb: scream:idea]")
[reskin] signature idea (trait): "The elemental's body is a cage of stolen voices. Whenever a creature within the elemental's space or reach speaks or makes a sound, the elemental can perfectly mimic that voice, and it has advantage on Charisma (Deception) checks to pass off the sound as the original speaker." [trait/always/defense] [family: body-reaction] — menu: phobia, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, undead-fortitude, mimicry, truth-aura, fear-aura, evasion, guarded-stance (+ shelf: weapon-lodge)
[reskin] composed candidates: none trait — the body-reaction family has no payload that does "defense" (it offers damage, condition, movement)
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does defense; leading: bloodied-fury (always/defense), death-restoration (always/defense), shielded-mind (always/defense)
[reskin] keys would have bound: trait — mimicry (stolen voice, stolen voices, voices)
[reskin] word match declined by the call: bloodied-fury, death-restoration, shielded-mind, undead-fortitude, evasion, guarded-stance, phobia, blood-frenzy, pack-tactics, berserk, relentless-pursuit, bound, truth-aura, fear-aura — the key word does not mean the mechanic here
[reskin] trait renamed: "Stolen Voices" already names a row — the trait ships as "Mimicry", its template's own name
[reskin] signature template (trait): mimicry -> Traits/"Mimicry" ("The elemental's body is a cage of stolen voices and it can perfectly mimic any v [verb: stolen voice:concept, stolen voices:concept, voices:concept]")
[reskin] sort: "carries stolen voices" — needs a row (stealing voices is an actual capability, not yet covered)
[reskin] repair: 1 clause(s) with no row — "carries stolen voices"; one targeted call with the sheet as context
[reskin] repair answer: attacks 0, saves 0, traits 1, reactions 0, answered [], unplaced []
[reskin] condition relation: "Voice Hoard" — the call reads its condition as none, so no condition is recorded against it
[reskin] repaired sheet: 1 attack row(s), 0 save, 1 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] weapons answered: Scream-Lash = none
[reskin] languages by mind: "None" -> "Primordial" (sapient)
[reskin] print canon alignment: Chaotic Neutral -> Neutral — the Air Elemental's (the Kobold printed Chaotic Neutral — the critic's second species read)
[reskin] print canon languages: "Primordial" -> "Primordial (Auran)" — the Air Elemental's
[reskin] print canon speed: 40 ft. -> 10 ft. — the Air Elemental's walk; the concept's other modes stay
[reskin] print canon speed: Fly -> 90 ft. — the Air Elemental's own
[reskin] print canon attack: "Scream-Lash" -> "Thunderous Slam" — the Air Elemental's own row
[reskin] print canon multiattack: "the elemental makes two Thunderous Slam attacks." — the Air Elemental's own
[reskin] immunities stamped for type: Elemental -> Poison; Exhaustion, Poisoned
[reskin] print canon saves: proficient in nothing — the Air Elemental's own set, at this sheet's stats and PB 3 (changed STR, CON)
[reskin] print canon defenses: immunities Poison; Exhaustion, Poisoned -> Poison, Thunder; Exhaustion, Grappled, Paralyzed, Petrified, Poisoned, Prone, Restrained, Unconscious; resistances none -> Bludgeoning, Lightning, Piercing, Slashing — the Air Elemental's own header lines
[reskin] print canon trait: Air Form — "Air Elemental — that carries stolen voices" is the Air Elemental (print's own row)
[reskin] print canon row: Actions/Whirlwind (Recharge 4-6) — the Air Elemental's own
[reskin] dead control row: "Stolen Voices" sheds its gate — no damage, no KO condition; it joins the Multiattack menu instead
[reskin] multiattack replacement clause: It can replace one attack with a use of Stolen Voices.
[reskin] free-row budget by card size: CR 5 sits in band 3-5, where print runs 2-5 rows (p20-p90, Multiattack excluded); this card already carries 6 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] row binds its clause: "Mimicry" answers "carries stolen voices" — the keys it matched came from that clause, so the coverage credit has a receipt
[reskin] typed change asked: 0 kept, 0 refused
[reskin] lint: 0 findings
[reskin] name check asked: 2 row(s) the model named: "Stolen Voices", "Voice Hoard"
[reskin] name check: "Stolen Voices" promises other — no mismatch the engine can confirm
[reskin] name check: "Voice Hoard" promises other — no mismatch the engine can confirm
[reskin] audit: [Stolen Voices: The entry is named for the stolen-v…tened condition until the end of its next turn."), Voice Hoard: The trait references voices it "has c…s of those it has consumed surface in the sound"), Voice Hoard: The trait asserts a mechanical trigge…s of those it has consumed surface in the sound")]
[reskin] audit defect: Actions/"Stolen Voices" [catalog] medium undelivered — The entry is named for the stolen-voice motif the GM asked for, but its mechanics are a silent targeted fear effect that produces no sound and does not deliver a recognizable stolen voice — the fear is not attached to the stolen voice motif the name promises. — Tie the fear to a named stolen voice surfacing (compress the hoarded voice into a recognizable utterance that attacks the target's identity), and note the source of the fear. (about: "The target has the Frightened condition until the end of its next turn.")
[reskin] audit defect: Traits/"Voice Hoard" [model-written] high dead_reference — The trait references voices it "has consumed" but no entry on the sheet defines consuming, capturing, or holding voices — the hoard the whole concept rests on is never created. — Replace the consumption reference with a defined in-fiction source (voices it has heard, per Mimicry, not consumed), or state it as flavor only without the mechanics-implying verb. (about: "the stolen voices of those it has consumed surface in the sound")
[reskin] audit defect: Traits/"Voice Hoard" [model-written] high undelivered — The trait asserts a mechanical trigger (surfacing voices on a Thunderous Slam or when speaking) but delivers no effect, condition, or bonus — it is a promise with no delivered payload. — Give the surfacing voices a stated effect, or demote the trait to pure flavor with no trigger phrasing. (about: "when it speaks or attacks with Thunderous Slam, the stolen voices of those it has consumed surface in the sound")
[reskin] seed share: 0 of 2 signature row(s) came from a seed — the sameness metric
[reskin] signature tally: 2 seat(s) -> 2 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 0 of 0 · path twist
[reskin] done: "Air Elemental" — donor brute-5, CR 5
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] not statted: nothing listed
[harness] enrichment not run (0 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[harness] replay identical to 05-air-elemental.json
```

---

## 06. Scree Piler — CR 5

**Input:** `a quarry-pit thing of living scree that buries what it catches`
**Donor:** brute-5-grappler -> CR 5
**Signature:** library

### Block
```
Scree Piler
Large elemental, unaligned
Armor Class

13 (natural armor)

Hit Points: 

93 (11d10 + 33)

Speed: 

30 ft., burrow 30 ft.

STR	DEX	CON	INT	WIS	CHA


16 (+3)

	

8 (-1)

	

16 (+3)

	

4 (-3)

	

10 (+0)

	

4 (-3)

Skills: 

Athletics +6, Perception +3

Saving Throws: 

STR +6

Damage Immunities: 

poison

Condition Immunities: 

exhaustion, poisoned

Senses: 

tremorsense 30 ft., passive Perception 13

Languages: 

None

Challenge

5 (1,800 XP)

Proficiency Bonus:

+3

Loose Flow.Whenever the piler moves, the ground the piler leaves behind becomes difficult terrain, and the piler ignores difficult terrain made of rubble, broken ground, or scree.
Smother (Bonus Action).The piler smothers one Medium or smaller creature it is grappling. While smothered, the target is blinded and restrained, has Total Cover against attacks and other effects outside the piler, and takes 7 (2d6) bludgeoning damage at the start of each of the piler's turns. The piler can have only one creature smothered at a time. If the piler takes 15 damage or more in a single turn from the smothered creature, the piler must release the target at the end of that turn, and the target exits prone in an unoccupied space within 5 feet of the piler. If the piler dies, a smothered creature pulls free prone by using 5 feet of movement.

Actions
Multiattack: The piler makes two Avalanche attacks. It can replace one attack with a use of Grave Tide.
Avalanche: Melee Weapon Attack: +6 to hit, reach 5 ft., one target. Hit: 12 (2d8 + 3) bludgeoning damage. If the target is a Large or smaller creature, it is grappled (escape DC 14). While grappled, the target is restrained.
Grave Tide: Each creature within 15 feet of the piler must make a DC 14 Strength saving throw. On a failed save, the target is pulled up to 5 feet straight toward the piler and is knocked prone.
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Air Elemental: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 5 taken name(s) the recording carried
[path] homebrew — "a quarry-pit thing of living scree that buries what it catches" (call)
[route] brute-grappler type=Elemental mechanics=grapple, engulf — casts: the call reads no worked magic here | hold_shape: contain on the GM's own words "buries what it catches" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-grappler: ✓ ("buries what it catches") | brute-grappler: no line key in the words — the model's read of its quote
[concept] resolve: archetype=brute type=Elemental typeFrom=the route call themes=elemental/grasping mind=mindless style=grappler energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: grapple, engulf
[concept] signature elements: burying caught prey under heaped scree [behavior] | a body of shifting loose quarry stone [body]
[concept] identity: A quarry-pit creature of living scree opens a fight by flowing its body into a low, grinding ridge that slopes toward prey, then lunges to wrap around legs and drag whatever it catches down into the loose stone of its own mass. Each round it heaps scree over a held victim, smothering and crushing in the same motion while its outer surface churns so that blows land in sliding rubble. It is a mindless thing of settling weight: it does not pursue cunningly, does not flee when broken, and simply keeps piling itself onto whatever it has caught until the movement stops.
[concept] lore: Born in abandoned quarry cuts where the spoil heaps were left to shift for a hundred years, it is a slow elemental hunger that remembers the pits it came from and wants only to fill every hollow it finds — including the one inside a traveler's armor.
[reskin] mind tier held: INT stays 4 against "feeble" — the call read this creature as mindless, and the card's 4 is already that dim
[reskin] mind tier held: WIS stays 10 against "ordinary" — the card's 10 is already ordinary
[reskin] mind tier held: CHA stays 4 against "feeble" — the card's 4 is already feeble
[reskin] donor: brute-5-grappler -> CR 5
[reskin] seats: action <- "burying caught prey under heaped scree" | trait <- "a body of shifting loose quarry stone"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] engulf engine: Smother — the body's own verb
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the piler" — the call's own answer (kind), built from the name
[reskin] inline form: "the piler" — the model's own reading of the name
[reskin] save dc derived: DC 13, 15 -> 14 (8 + PB 3 + the sheet's best 3) — no stat on the sheet reached it
[reskin] the sheet's declared ask: grapple — the route call's one answer for the whole concept
[reskin] alignment by mind: "Neutral" -> Unaligned — a Elemental the call reads as mindless at INT 4 holds no ethics (owner's ruling, 2026-11-15)
[reskin] lacks asked: nothing taken away
[reskin] lacks refused: "mindless thing" is not the GM's own span — a lack quotes the words that take the thing away
[reskin] clauses: "a quarry-pit thing of living scree" -> has (descriptive), head | "buries what it catches" -> has (mechanical) [asked: attack] [askMechanic: swallow]
[reskin] extraction: 1 of 4 model clauses quote nothing the user typed and leave the record ("slow elemental hunger")
[reskin] answered by the chassis: "buries what it catches" asks swallow and "Smother" already carries it (declared engulf_engine) — no row is requested for it, and the row now carries the GM's words
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (1 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "The piler floods its own body outward, grinding a patch of loose stone" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "Its body is not packed earth but a churning slope of loose scree: when" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 32 of 32 answered; not true of this body: shield-bash, active-toll, random-ray, spew, herd, drain, shell-withdraw, rally, coating, heated-body, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, faultless-tracker, web-walker, energy-aura, noxious-aura, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, death-burst, kill-denial, life-drain
[reskin] menu pruned: action — exploiter (the sheet cannot render them)
[reskin] signature idea (action): "The piler floods its own body outward, grinding a patch of loose stone across the ground around it. Each creature of its choice in that area must succeed on a Strength saving throw or be pulled in and given the Grappled condition (escape DC 14) as rubble closes over its feet — the surface churns and heaps until it has caught everything it can." [action/save/condition] [family: drag] — menu: condition-payoff, ground-burst, burrow-ambush, thrown-burst-seed, wind-up, lure, pacify, sensory-strike, reveal (+ shelf: leap, second-wind, aggro-curse, self-invisibility, focus, answering-strike, stunning-strike, charge-push, pounce)
[reskin] composed candidates: none action — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: lure (save/condition), pacify (save/condition), sensory-strike (save/condition)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=attack
[reskin] word match declined by the call: lure, pacify, sensory-strike, reveal, condition-payoff — the key word does not mean the mechanic here
[reskin] closest refused: action — "ground-burst" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: area Strength save that applies the Grappled condition instead of deal)
[reskin] seat answered, but: the call said "Each creature of its choice in that area must succeed on a Strength saving throw or be pulled in and given the Grappled " is carried by "Stone Grasp", and no such row is on this sheet — the clause stays open
[reskin] seat authoring refused: action — the authored row re-imposes Grappled, which this sheet's own attack row already applies; that fiction belongs in the attack's rider and the nearest template stands in
[reskin] seat asked again: action — the first answer was refused (the row re-imposes a condition this sheet's own attack already applies); asking once more with the reason
[reskin] seat answered, but: the call said "Each creature of its choice in that area must succeed on a Strength saving throw or be pulled in as rubble closes over i" is carried by "Grave Tide", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: action — the call refused every template for no_fit ("area Strength save that applies the Grappled condition instead of deal") and wrote an action instead: "Grave Tide" -> Actions. *Strength Saving Throw*: DC 14, each creature in a 15-foot Emanation originating from the piler. *Failure:* The target i
[reskin] authored row numbers: "Grave Tide" — the call declared (unanswered) number(s) promised
[reskin] seat landed on the second try: action — "Grave Tide" after "the row re-imposes a condition this sheet's own attack already applies"
[reskin] value check: "Grave Tide" EV 15.4 vs floor 7.3 (one attack of 2) — over the ceiling but a control row (no damage, no KO) — print leaves these ungated
[reskin] signature authored: no template — the seat wrote it -> Actions/"Grave Tide" ("The piler floods its own body outward, grinding a patch of loose stone across the ground around it. Each creature of its choice in that area must succeed on a S [authored: the catalog held no shape for it]")
[reskin] signature idea (trait): "Its body is not packed earth but a churning slope of loose scree: whenever the piler moves, the ground it leaves behind is difficult terrain, and it can flow along the sides of a quarry cut or flow through rubble and broken ground without slowing." [trait/always/movement] [family: breach] — menu: false-appearance, phobia, terrain-walk, aberrant-ground, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, uncanny-sense, earth-glide, tunneler, berserk, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura (+ shelf: weapon-lodge)
[reskin] composed candidates: none trait — the breach family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does movement; leading: terrain-walk (always/movement), aberrant-ground (always/movement), earth-glide (always/movement)
[reskin] keys would have bound: trait — aberrant-ground, terrain-walk (scree)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=attack
[reskin] word match declined by the call: terrain-walk, aberrant-ground, relentless-pursuit — the key word does not mean the mechanic here
[reskin] closest refused: trait — "earth-glide" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: grapples and buries a target in its loose scree body on a hit)
[reskin] seat answered, but: the call said "whenever the piler moves, the ground it leaves behind is difficult terrain, and it can flow along the sides of a quarry " is carried by "Loose Flow", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("grapples and buries a target in its loose scree body on a hit") and wrote a trait instead: "Loose Flow" -> Traits. Whenever the piler moves, the ground the piler leaves behind becomes difficult terrain, and the piler ignores difficult 
[reskin] authored row numbers: "Loose Flow" — the call declared 0 number(s) promised
[reskin] free signature row: "Loose Flow" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Loose Flow" ("Its body is not packed earth but a churning slope of loose scree: whenever the piler moves, the ground it leaves behind is difficult terrain, and it can flow al [authored: the catalog held no shape for it]")
[reskin] credit check: 1 request(s) — 1 yes, 0 part, 0 no
[reskin] weapons answered: Avalanche = none
[reskin] immunities stamped for type: Elemental -> Poison; Exhaustion, Poisoned
[reskin] name-canon stands down: the path answered homebrew on "a quarry-pit thing of living scree that " and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] multiattack replacement clause: It can replace one attack with a use of Grave Tide.
[reskin] free row kept as one of its kind: Traits/"Loose Flow" stays — the first trait kept, and print's card for CR 5 has room for 3 (budget 1, 1 kept so far)
[reskin] free-row budget: 2 candidate(s) reached the finished sheet, 2 kept (budget 1) — "Grave Tide" [no template], "Loose Flow" [no template]
[reskin] lint: 0 findings
[reskin] name check asked: 3 row(s) the model named: "Avalanche", "Grave Tide", "Loose Flow"
[reskin] name check: "Avalanche" promises damage, says damage ("Avalanche", Bludgeoning) — no mismatch the engine can confirm
[reskin] name check: "Grave Tide" promises condition (Prone) — no mismatch the engine can confirm
[reskin] name check: "Loose Flow" promises movement — no mismatch the engine can confirm
[reskin] element expressed: Loose Flow carries "a body of shifting loose quarry stone" — "the ground the piler leaves behind becomes difficult terrain"
[reskin] audit: [Smother: Smother never imposes the Prone condition…occupied space. (about: "the target exits Prone"), Loose Flow: The trait gives no area or duration, s…e piler leaves behind becomes difficult terrain")]
[reskin] audit defect: Bonus Actions/"Smother" [print] high dead_reference — Smother never imposes the Prone condition on a smothered creature, yet its release clauses require the target to exit Prone and to pull free Prone, referring to a state the entry never creates. — Have Smother either impose Prone on the smothered target when it smothers it, or drop the Prone language and release the target in an unoccupied space. (about: "the target exits Prone")
[reskin] audit defect: Traits/"Loose Flow" [model-written] medium untrackable — The trait gives no area or duration, so the GM must remember every square the piler has crossed this combat and judge how long the difficult terrain lasts. — Bound the difficult terrain to a defined area or a stated duration so it can be tracked with a marker. (about: "Whenever the piler moves, the ground the piler leaves behind becomes difficult terrain")
[reskin] clause unresolved: "Grave Tide" carries "The piler floods its own body outward, grinding a patch ", which matches no clause on the sheet — no coverage credit by id
[reskin] clause unresolved: "Loose Flow" carries "Its body is not packed earth but a churning slope of loo", which matches no clause on the sheet — no coverage credit by id
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 2 expressed, 0 decoration, 2 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] done: "Scree Piler" — donor brute-5-grappler, CR 5
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] not statted: nothing listed
[reskin] 2014 conversion: one lint-gated call — both printings saved
[harness] enrichment not run (0 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[judge] 1 request(s): 1 yes, 0 part, 0 no
[judge] "buries what it catches" — yes (Smother) [engine: answered (Smother)]
[harness] replay identical to 06-scree-piler.json
```

---

## 07. Hydra — CR 8

**Input:** `name: Hydra | whose stumps smoke instead of regrowing`
**Donor:** brute-5 -> CR 8
**Signature:** library

### Block
```
Hydra
Huge monstrosity, unaligned
Armor Class

15 (natural armor)

Hit Points: 

184 (16d12 + 80)

Speed: 

40 ft., swim 40 ft.

STR	DEX	CON	INT	WIS	CHA


20 (+5)

	

12 (+1)

	

20 (+5)

	

2 (-4)

	

10 (+0)

	

7 (-2)

Skills: 

Perception +6

Condition Immunities: 

blinded, charmed, deafened, frightened, stunned, unconscious

Senses: 

darkvision 60 ft., passive Perception 16

Languages: 

None

Challenge

8 (3,900 XP)

Proficiency Bonus:

+3

Smoking Stump.Any creature that starts its turn in a 10-foot radius originating from the hydra must make a DC 16 Constitution saving throw. On a failed save, the target is blinded until the start of its next turn. On a successful save, the target is immune to this creature's aura for 24 hours.
Hold Breath.The hydra can hold its breath for 1 hour.
Multiple Heads.The hydra has five heads. Whenever the hydra takes 25 damage or more on a single turn, one of its heads dies. The hydra dies if all its heads are dead.
Reactive Heads.For each head the hydra has beyond one, it gets an extra Reaction that can be used only for Opportunity Attacks.
Scalding Smoke (1/Day) (Bonus Action).The hydra creates a choking haze in a 20-foot radius originating from itself. The effect lasts while the hydra maintains Concentration on it, up to 10 minutes. Each creature in the area has disadvantage on attack rolls.

Actions
Multiattack: The hydra makes as many Bite attacks as it has heads.
Bite: Melee Weapon Attack: +8 to hit, reach 10 ft., one target. Hit: 10 (1d10 + 5) piercing damage.
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Scree Piler: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 0 taken name(s) the recording carried
[path] twist — Hydra (is) — "Name field: Hydra" (code)
[route] brute-regenerator type=Monstrosity mechanics=regeneration — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-regenerator: ✓ ("whose stumps smoke instead of regrowing") | brute-regenerator: no line key in the words — the model's read of its quote | bane refused: the words carry no weakness clause and the call did not claim one, so "fire" is a guess from what the creature is, not the GM's ask
[concept] name: "Hydra" — the Name field, beside a description; the field is the fact, the call is not asked
[concept] resolve: archetype=brute type=Monstrosity typeFrom=the route call themes=venomous/bestial mind=bestial style=regenerator energy=Fire mix=both identity=✓ lore=✓
[concept] name: provided "Hydra"
[concept] mechanics: regeneration
[concept] signature elements: stumps that smoke instead of regrowing [behavior] | many-headed lashing bite [body] | welling smoke that chokes the battlefield [aura]
[concept] identity: The hydra opens with a many-headed lunge to seize and pin, then settles into a grinding loop of bites while the heads it loses leave smoking stumps that belch scalding vapor into the fight. Wounds close and heads replace themselves, but every severance works against it — the smoke thickens, the beast grows frantic and blinded by its own fumes, and it fights to the death in a choking, thrashing spiral rather than ever retreating.
[concept] lore: Hatred of the first hero who burned it alive soaked into the marsh where it fell, so the creature reknits its flesh endlessly and its severed necks vent the same fire that once killed it, filling the air with a smoke it can never escape.
[reskin] print canon route: the Hydra's body outranks the regenerator seat — no verb in the words names it; the plain brute line
[reskin] print canon route: the regenerator seat's organ leaves too — the Hydra has no Regeneration of its own
[reskin] print canon defenses: HP 136 -> 184, AC 14 -> 15 — the Hydra's at its own CR (a kobold sat at 21 HP where print is 7, critic form-ten 2026-10-01)
[reskin] print canon array: STR 20, DEX 12, CON 20, INT 2, WIS 10, CHA 7 — the Hydra's at its own CR; attack +8 -> +8, DC 16 (print's)
[reskin] donor: brute-5 -> CR 8
[reskin] seats: action <- "stumps that smoke instead of regrowing" | trait <- "many-headed lashing bite"
[reskin] [path] decides: twist on the Hydra (the matcher agrees)
[reskin] print canon: "Hydra — whose stumps smoke instead of regrowing" heads on the Hydra — print's rows ride along; the seat stays
[reskin] ranged row off: Ranged Attack — this body is not a thrower, a caster, artillery, or a giant, and the concept claims no ranged mode (print: a claw-and-bite body has no ranged row)
[reskin] class kit: none — the twist path takes no class kit
[reskin] inline by rule: "the hydra" — the call answered "the hydra" (kind), which the name does not support
[reskin] inline form: "the hydra" — the model's own reading of the name
[reskin] save dc derived: DC 15 -> 16 (8 + PB 3 + the sheet's best 5) — no stat on the sheet reached it
[reskin] the sheet's declared ask: escalate — the route call's one answer for the whole concept
[reskin] alignment by mind: "Neutral" -> Unaligned — a Monstrosity the call reads as bestial at INT 2 holds no ethics (owner's ruling, 2026-11-15)
[reskin] lacks asked: "instead of regrowing"
[reskin] clauses: "Hydra — whose stumps smoke instead of regrowing" -> LACKS (mechanical) [asked: save_area] [askMechanic: zone]
[reskin] open asks handed to the idea call: "Hydra — whose stumps smoke instead of regrowing" [zone]
[reskin] idea anchored: action — "The hydra rears all its necks and breathes a rolling bank of scalding " answers the GM's "Hydra — whose stumps smoke instead of regrowing"
[reskin] idea unanchored: trait — "Whenever one of its heads is severed, the stump does not merely bleed " names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 35 of 35 answered; not true of this body: shield-bash, active-toll, random-ray, herd, drain, shell-withdraw, rally, coating, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, uncanny-sense, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, death-burst, hook-rider, life-drain
[reskin] pick: "Hydra — whose stumps smoke instead of regrowing" — none (none); not acted on: no template — missing: purely descriptive flavor: wounds that smoke instead of regrowing; no template makes stumps smoke or
[reskin] menu: taste stands down — action answers the GM's "Hydra — whose stumps smoke instead of regrowing", so role and style do not filter the menu (legality still does); 20 template(s) offered
[reskin] signature idea (action): "The hydra rears all its necks and breathes a rolling bank of scalding smoke into a space beside it; each creature caught in the cloud must make a Constitution saving throw or be Blinded until the end of its next turn, choking and stumbling in the fumes that its own severed necks keep venting." [action/save/condition] [family: zone] — menu: trample, leap, thrown-burst, ground-burst, spew, escalating-dread, terror-pulse, push-prone, thrown-burst-seed, wind-up, zone, execute, lure, pacify, slow-bolt, sensory-strike, disarm, curse-debt, zone-seed, reveal (+ shelf: delayed-brand, rampage, second-wind, aggro-curse, self-invisibility, focus, patient-defense, lay-on-hands, feint-slip, answering-strike, riposte, affliction, contagion, stunning-strike, charge-push, pounce, charge, isolation)
[reskin] lead by this seat's own clause: action — "zone" from the clause this seat serves, not the sheet's "escalate"
[reskin] composed candidates: none action — the zone family composes a trait and this is the action seat
[reskin] declared mechanic leads the menu: action — zone: zone, zone-seed
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: zone (once_per_fight/condition), zone-seed (always/damage), escalating-dread (save/condition)
[reskin] keys would have bound: action — zone, zone-seed (smoke)
[reskin] classification handed to the fit call: shape=save_area
[reskin] word match declined by the call: sensory-strike, spew, ground-burst — the key word does not mean the mechanic here
[reskin] signature template: zone -> Actions/"Scalding Smoke (1/Day)" ("The hydra breathes a cloud of scalding smoke from its necks, and its severed stu [verb: smoke:concept, cloud:idea]")
[reskin] signature idea (trait): "Whenever one of its heads is severed, the stump does not merely bleed — it vents fire. A seething cloud of acrid smoke settles in the space of the severed head and lingers, spreading all around the wound, until the hydra regrows the neck, thickening and blinding the beast that breathes it." [trait/always/condition] [family: zone] — menu: phobia, energy-aura, noxious-aura, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura, kill-denial (+ shelf: heated-body, weapon-lodge)
[reskin] composed candidates on the menu: trait — composed:zone:condition:blinded (the zone family's options, built before the call looks)
[reskin] declared mechanic leads the menu: trait — escalate: bloodied-fury, blood-frenzy, berserk
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does condition; leading: bloodied-fury (always/defense), blood-frenzy (always/damage), berserk (always/condition)
[reskin] classification handed to the fit call: shape=save_area
[reskin] word match declined by the call: noxious-aura, energy-aura, fear-aura — the key word does not mean the mechanic here
[reskin] row composed from the family's own options: trait — composed:zone:condition:blinded: the call picked it off the menu (what no printed template did: unstated)
[reskin] free signature row: trait — "composed:zone:condition:blinded" quotes nothing the GM typed and matches no key-table verb, but the call names the element it expresses: "stumps that smoke instead of regrowing" — a receipt the trait seat can produce. Earns no clause credit; the twist/class path allows 1 and this is number 1
[reskin] free signature row: "Smoking Stump" — the trait seat cannot quote the GM, but the call names the element it expresses: "stumps that smoke instead of regrowing". Earns no clause credit; the twist/class path allows 1 and this is number 2
[reskin] seat takes its clause: "Smoking Stump" is HANDED "Hydra — whose stumps smoke instead of regrowing" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature template (trait): composed:zone:condition:blinded -> Traits/"Smoking Stump" ("A cloud of acrid smoke settles in the space of the severed head and lingers, spr [shape fit, no verb match]")
[reskin] weapons answered: Bite = none
[reskin] speed by concept: added Swim 40 ft. — the concept's movement set decides
[reskin] print canon multiattack: "the hydra makes as many Bite attacks as it has heads." — the Hydra's own
[reskin] languages held: None stands — INT 2 on a Monstrosity speaks nothing, whatever the mind read said
[reskin] element immunity: Fire — the call read this creature's energy as Fire and print gives a body of its element immunity to it (Winter Wolf, Hell Hound, Remorhaz: 8 of 8 immune, 0 resistant); its melee rows stay physical
[reskin] element immunity: Fire (merged into the header write)
[reskin] immunities stamped for type: Monstrosity -> Fire
[reskin] print canon saves: proficient in nothing — the Hydra's own set, at this sheet's stats and PB 3 (changed STR, CON)
[reskin] print canon skills: "Athletics +8, Perception +3" -> "Perception +6" — the Hydra's own skills, each derived from this sheet's stat and PB
[reskin] print canon defenses: immunities Fire -> Blinded, Charmed, Deafened, Frightened, Stunned, Unconscious — the Hydra's own header lines
[reskin] print canon trait: Hold Breath — "Hydra — whose stumps smoke instead of regrowing" is the Hydra (print's own row)
[reskin] print canon trait: Multiple Heads — "Hydra — whose stumps smoke instead of regrowing" is the Hydra (print's own row)
[reskin] print canon trait: Reactive Heads — "Hydra — whose stumps smoke instead of regrowing" is the Hydra (print's own row)
[reskin] dead control row: "Scalding Smoke (1/Day)" moves to Bonus Actions — no damage, no save, no KO condition
[reskin] free-row budget by card size: CR 8 sits in band 6-9, where print runs 3-5 rows (p20-p90, Multiattack excluded); this card already carries 5 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] typed row kept over the budget: Traits/"Smoking Stump" stays — it was written for the typed clause "Hydra — whose stumps smoke instead of regrowing", and the budget limits only rows the engine invents
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 0) — "Smoking Stump" [no template]
[reskin] typed change asked: 0 kept, 1 refused
[reskin] typed change refused: remove Multiple Heads «stumps smoke instead of regrowing» — the absence answer already holds these words
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] name check asked: 2 row(s) the model named: "Smoking Stump", "Scalding Smoke"
[reskin] name check: "Smoking Stump" promises condition (Blinded) — no mismatch the engine can confirm
[reskin] name check: "Scalding Smoke" promises damage, says damage ("Scalding", Fire) — confirmed mismatch: the row deals no damage; rename offered: "Choking Haze"
[reskin] name check not paid: "Scalding Smoke" — a Bonus Actions row; only an action offered in an attack's place is paid; it takes the rename path
[reskin] element expressed: Smoking Stump carries "stumps that smoke instead of regrowing" — "The target has the Blinded condition until the start of its next turn."
audit span not verbatim, dropped: Smoking Stump The hydra grows two heads for each of its heads that died since its last turn, unless it has taken Fire damage since its last turn.
[reskin] audit: [Scalding Smoke (1/Day): The name's adjective 'Scal…e in the area has Disadvantage on attack rolls."), Scalding Smoke (1/Day): A Concentration-based 10-m…aintains Concentration on it, up to 10 minutes."), Scalding Smoke (1/Day): No clause states when crea…in a 20-foot Emanation originating from itself."), Smoking Stump: A passively smoking creature that B… a 10-foot Emanation originating from the hydra")]
[reskin] audit rename blocked — "Scalding Smoke" -> "Choking Haze" would drop the GM's own word "smoke"
[reskin] audit rename blocked — "Scalding Smoke" -> "Choking Haze" would drop the GM's own word "smoke"
[reskin] audit defect: Bonus Actions/"Scalding Smoke" [catalog] medium misnamed — A Concentration-based 10-minute haze is a mismatch with the hydra's fiction (a chokng smoke cloud it emits) and forces the GM to track concentration on a mindless beast with no spellcasting, while its only payoff is Disadvantage. — Rework so the haze is a fixed short duration or an aura the hydra inherently sustains, not a Concentration effect. (about: "The effect lasts while the hydra maintains Concentration on it, up to 10 minutes.")
[reskin] audit defect: Bonus Actions/"Scalding Smoke" [catalog] medium open_ended — No clause states when creatures entering or starting their turn in the haze are affected — the only stated effect ('each creature in the area') has no trigger timing, so the GM cannot adjudicate which creatures are caught or refreshed. — Specify the trigger (e.g., creatures in the area when created and any creature that starts its turn there). (about: "The hydra creates a choking haze in a 20-foot Emanation originating from itself.")
[reskin] audit defect: Traits/"Smoking Stump" [model-written] low misnamed — A passively smoking creature that Blinds every creature within 10 feet each turn has no targeting discrimination and would blind its own allies or anything near it indiscriminately; with no meaningful fire/smoke source tied to the stump mechanic, the aura reads as an unrelated aura bolted onto the trait rather than the stump smoking. — Tie the aura explicitly to the smoking stumps so the fiction and the mechanic match. (about: "any creature that starts its turn in a 10-foot Emanation originating from the hydra")
[reskin] seed share: 0 of 2 signature row(s) came from a seed — the sameness metric
[reskin] signature tally: 2 seat(s) -> 2 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path twist
[reskin] lacks clause: Traits/"Multiple Heads" keeps its blow, loses the regeneration — "Hydra — whose stumps smoke instead of regrowing"
[reskin] done: "Hydra" — donor brute-5, CR 8
[reskin] ledger: 1 ask(s) — 1 answered (0 by receipt or anchor, 1 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] not statted: nothing listed
[reskin] 2014 conversion: one lint-gated call — both printings saved
[harness] enrichment not run (1 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[judge] 1 request(s): 0 yes, 1 part, 0 no
[judge] "Hydra — whose stumps smoke instead of regrowing" — part (Smoking Stump) — missing: The smoke is an always-on aura from the hydra, not explicitly from severed stumps or tied to losing a head. [engine: answered (Smoking Stump)]
[harness] replay identical to 07-hydra.json
```

---

## 08. Lashed Timber Ram — CR 8

**Input:** `a siege-engine golem of lashed timber that shoulders through walls`
**Donor:** brute-5-juggernaut -> CR 8
**Signature:** library

### Block
```
Lashed Timber Ram

Large Construct, Unaligned

AC 15
Initiative -1 (9)

HP 153 (18d10 + 54)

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

Senses blindsight 30 ft. (blind beyond this radius); Passive Perception 13

Languages Understands the languages of its creator but can't speak

CR 8 (XP 3,900; PB +3)

Traits

Compacting Gait. The timber ram ignores difficult terrain, and each space it moves through is difficult terrain for other creatures until cleared.

Immutable Form. The timber ram can't shape-shift.

Magic Resistance. The timber ram has Advantage on saving throws against spells and other magical effects.

Actions

Multiattack. The timber ram makes two Ramslog attacks.

Ramslog. Melee Attack Roll: +8, reach 5 ft. 23 (4d8 + 5) Bludgeoning damage.

Trample (Recharge 5-6). The timber ram moves up to its Speed without provoking Opportunity Attacks and can move through the spaces of Large or smaller creatures. Each creature whose space it enters is targeted once by the following effect. Dexterity Saving Throw: DC 16. Failure: 24 (7d6) Bludgeoning damage, and the target has the Prone condition. Success: Half damage only.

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
!! [ENRICHMENT] Failed to enrich Hydra: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 7 taken name(s) the recording carried
[path] homebrew — "a siege-engine golem of lashed timber that shoulders through walls" (call)
[route] brute-juggernaut type=Construct mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-juggernaut: ✓ ("siege-engine golem of lashed timber") | brute-juggernaut: no line key in the words — the model's read of its quote
[concept] name: provided_name rejected — "a siege-engine golem of lashed timber th…" is the description, not a name
[concept] hints: golem→canon ✓ ("siege-engine golem of lashed timber")
[concept] resolve: archetype=brute type=Construct typeFrom=the route call themes=forged/armed mind=mindless style=juggernaut energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: shouldering through walls [behavior] | body of lashed timber and iron bands [body] | single-minded battering charge [behavior]
[concept] identity: The siege-golem lurches forward the moment its animating word is spoken, shouldering through the nearest wall rather than seeking a door; its every round is a battering ram of lashed timber, driving straight ahead and flattening whatever stands in its chosen line. Under pressure it does not retreat or scheme — it simply picks the shortest path to its target and goes through anything in between, including allies, load-bearing masonry, and the ground beneath it.
[concept] lore: Built by a besieging army that ran out of engineers, it is a ram of corded green timber and iron bands, bound by a war-horn's command, and it wants nothing but to keep moving toward the walls it was made to break.
[reskin] mind tier held: INT stays 6 against "feeble" — the call read this creature as mindless, and the card's 6 is already that dim
[reskin] mind tier held: WIS stays 10 against "ordinary" — the card's 10 is already ordinary
[reskin] mind tier held: CHA stays 4 against "feeble" — the card's 4 is already feeble
[reskin] donor: brute-5-juggernaut -> CR 8
[reskin] seats: action <- "shouldering through walls" | trait <- "body of lashed timber and iron bands"
[reskin] [path] decides: homebrew (the matcher would have said twist Clay Golem)
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the timber ram" — the call's own answer (kind), built from the name
[reskin] inline form: "the timber ram" — the model's own reading of the name
[reskin] save dc derived: DC 15 -> 16 (8 + PB 3 + the sheet's best 5) — no stat on the sheet reached it
[reskin] the sheet's declared ask: shove — the route call's one answer for the whole concept
[reskin] alignment by mind: "Neutral" -> Unaligned — a Construct the call reads as mindless at INT 6 holds no ethics (owner's ruling, 2026-11-15)
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a siege-engine golem of lashed timber" -> has (descriptive), head | "shoulders through walls" -> has (mechanical) [asked: attack] [askMechanic: charge]
[reskin] open asks handed to the idea call: "shoulders through walls" [charge] (1 descriptive head(s) withheld — the call is shown asks, not the creature)
[reskin] idea anchored: action — "The ram lowers its iron-banded head and lurches in a straight line, pl" answers the GM's "shoulders through walls"
[reskin] idea unanchored: trait — "The ram's corded timber and iron bands compact any ground it crosses: " names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 33 of 33 answered; not true of this body: shield-bash, active-toll, random-ray, spew, herd, drain, shell-withdraw, rally, coating, phase-slip, heated-body, false-appearance, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, marking-light, relic-object, warded-mending, mimicry, gaze-aura, death-burst, kill-denial, hook-rider, life-drain
[reskin] pick: "shoulders through walls" — siege-monster (partial); not acted on: called partial, not exact — missing: breaking through walls as movement; siege-monster only doubles damage to objects and structures
[reskin] menu: taste stands down — action answers the GM's "shoulders through walls", so role and style do not filter the menu (legality still does); 18 template(s) offered
[reskin] signature idea (action): "The ram lowers its iron-banded head and lurches in a straight line, plowing through creatures and cover alike; each creature in that line must succeed on a Strength saving throw or take Bludgeoning damage and be pushed directly ahead of the ram, and any structure, door, or segment of wall in the path is breached or splintered as the ram shoulders through." [action/save/movement] [family: breach] — menu: leap, throw-retrieve, ground-burst, escalating-dread, terror-pulse, push-prone, thrown-burst-seed, wind-up, trample, thrown-burst, execute, lure, pacify, slow-bolt, sensory-strike, disarm, curse-debt, reveal (+ shelf: delayed-brand, second-wind, aggro-curse, self-invisibility, focus, rampage, patient-defense, lay-on-hands, feint-slip, answering-strike, riposte, stunning-strike, charge-push, pounce, isolation, charge)
[reskin] lead by this seat's own clause: action — "charge" from the clause this seat serves, not the sheet's "shove"
[reskin] composed candidates: none action — the breach family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — charge: leap, trample, charge
[reskin] menu ordered by the idea's stamps: action — idea fires save/does movement; leading: leap (save/damage), trample (save/damage), charge (on_hit/damage)
[reskin] classification handed to the fit call: shape=attack
[reskin] word match declined by the call: leap, charge, slow-bolt, disarm, ground-burst, push-prone, thrown-burst, thrown-burst-seed, wind-up, execute, curse-debt, reveal, throw-retrieve, escalating-dread, terror-pulse, lure, pacify, sensory-strike — the key word does not mean the mechanic here
[reskin] value check: "Plowing Charge (Recharge 5-6)" EV 37.2 vs floor 13 (the whole Multiattack (2 attacks)) — worth the trade
[reskin] signature template: trample -> Actions/"Plowing Charge (Recharge 5-6)" ("The ram lurches in a straight line, moving through creatures' spaces, and each c [verb: ram:idea]")
[reskin] signature idea (trait): "The ram's corded timber and iron bands compact any ground it crosses: its movement never costs extra for difficult terrain, and crumbling, splintered, or broken masonry left in its wake becomes difficult terrain for other creatures until cleared." [trait/always/movement] [family: breach] — menu: phobia, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, uncanny-sense, berserk, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura (+ shelf: absorption, weapon-lodge)
[reskin] verb gate stands down: trait — no template shares a verb, but 2 template(s) whose declared stamps match the idea (always/movement): relentless-pursuit, bound; the declared data is the warrant and the call is worth making
[reskin] composed candidates: none trait — the breach family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does movement; leading: relentless-pursuit (always/movement), bound (always/movement), phobia (always/condition)
[reskin] classification handed to the fit call: shape=attack
[reskin] word match declined by the call: relentless-pursuit — the key word does not mean the mechanic here
[reskin] closest refused: trait — "relentless-pursuit" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: leaves trailing difficult terrain behind it after it moves, where the )
[reskin] seat answered, but: the call said "The ram's corded timber and iron bands compact any ground it crosses: its movement never costs extra for difficult terra" is carried by "Compacting Gait", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("leaves trailing difficult terrain behind it after it moves, where the ") and wrote a trait instead: "Compacting Gait" -> Traits. The timber ram ignores difficult terrain, and each space it moves through is difficult terrain for other creatures until
[reskin] authored row numbers: "Compacting Gait" — the call declared 0 number(s) promised
[reskin] free signature row: "Compacting Gait" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Compacting Gait" ("The ram's corded timber and iron bands compact any ground it crosses: its movement never costs extra for difficult terrain, and crumbling, splintered, or broken [authored: the catalog held no shape for it]")
[reskin] one mechanic, one name: Actions/"Plowing Charge (Recharge 5-6)" -> "Trample (Recharge 5-6)" — this row is trample and does what every trample row does; a bespoke name would promise more than the text delivers
[reskin] sort: "shoulders through walls" — not something a row can do (flavor description, not a table mechanic)
[reskin] weapons answered: Ramslog = none
[reskin] languages by body: a trap-line Construct with no voice in the concept
[reskin] absorption dropped: "Lightning Absorption" — the concept names no energy, so the chassis's organ has no warrant (a timber ram does not eat lightning; critic 2026-10-30)
[reskin] dead name still carried — "Lightning Absorption" names a row that is still on the sheet; no sweep
[reskin] immunities stamped for type: Construct -> Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned
[reskin] name-canon stands down: the path answered homebrew on "a siege-engine golem of lashed timber th" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] vulnerability rejected — "Fire" has no warrant in the concept's own text (print's default is none)
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Compacting Gait" [no template]
[reskin] save re-derived after a retype: Actions/Trample — a Strength save for a condition the row IMPOSES, which calls for Dexterity or Constitution (A2: a condition the row merely requires does not pick the stat)
[reskin] lint: 0 findings
[reskin] name check asked: 2 row(s) the model named: "Compacting Gait", "Ramslog"
[reskin] name check: "Compacting Gait" promises movement — no mismatch the engine can confirm
[reskin] name check: "Ramslog" promises damage, says damage ("Ramslog", Bludgeoning) — no mismatch the engine can confirm
[reskin] audit: [Compacting Gait: Nothing defines what clearing the…cult terrain for other creatures until cleared."), Compacting Gait: Tracking which individual spaces …icult terrain for other creatures until cleared")]
[reskin] audit defect: Traits/"Compacting Gait" [model-written] high open_ended — Nothing defines what clearing the terrain requires—an action, a check, a duration, or a tool—so the GM cannot adjudicate when the difficult terrain ends. — State the end condition for the difficult terrain (e.g. a fixed duration, or a Strength check made as part of movement to clear a space). (about: "each space it moves through is difficult terrain for other creatures until cleared.")
[reskin] audit defect: Traits/"Compacting Gait" [model-written] medium untrackable — Tracking which individual spaces the ram has passed through across multiple turns, and their status, is state the block gives no way to record, so it cannot be run at the table in a turn. — Replace per-space footprint tracking with a single zone, aura, or lingering patch with stated area and duration. (about: "each space it moves through is difficult terrain for other creatures until cleared")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] clause unresolved: "Compacting Gait" carries "The ram's corded timber and iron bands compact any groun", which matches no clause on the sheet — no coverage credit by id
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] done: "Lashed Timber Ram" — donor brute-5-juggernaut, CR 8
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open; 1 not a row
[reskin] not statted: nothing listed
[harness] enrichment not run (1 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[harness] replay identical to 08-lashed-timber-ram.json
```

---

## 09. Stone Golem — CR 10

**Input:** `name: Stone Golem | carved as a weeping saint`
**Donor:** brute-9 -> CR 10
**Signature:** library

### Block
```
Stone Golem

Large Construct, Unaligned

AC 18
Initiative -1 (9)

HP 220 (21d10 + 105)

Speed 30 ft.

MOD
SAVE
STR
22
+6
+6
INT
3
-4
-4
MOD
SAVE
DEX
9
-1
-1
WIS
11
+0
+0
MOD
SAVE
CON
20
+5
+5
CHA
1
-5
-5

Skills Athletics +10, Perception +4

Immunities Poison, Psychic; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned

Senses darkvision 60 ft.; Passive Perception 14

Languages Understands Common plus two other languages but can't speak

CR 10 (XP 5,900; PB +4)

Traits

Immutable Form. The golem can't shape-shift.

Magic Resistance. The golem has Advantage on saving throws against spells and other magical effects.

Actions

Multiattack. The golem makes two attacks, using Slam or Force Bolt in any combination. It can replace one attack with a use of Weeping Visage.

Slam. Melee Attack Roll: +10, reach 5 ft. 15 (2d8 + 6) Bludgeoning damage plus 9 (2d8) Force damage.

Force Bolt. Ranged Attack Roll: +9, range 120 ft. 22 (4d10) Force damage.

Weeping Visage. Wisdom Saving Throw: DC 17, one creature within 60 feet. Failure: The target has the Frightened condition until the end of the golem's next turn. If the target was already Frightened by this ability, it also takes 14 (4d6) Radiant damage.

Bonus Actions

Slow (Recharge 5-6). The golem casts the Slow spell, requiring no spell components and using Constitution as the spellcasting ability (spell save DC 17).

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
!! [ENRICHMENT] Failed to enrich Lashed Timber Ram: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 8 taken name(s) the recording carried
[path] twist — Stone Golem (is) — "Name field: Stone Golem" (code)
[route] brute-juggernaut type=Construct mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-juggernaut: ✓ ("carved as a weeping saint") | brute-juggernaut: no line key in the words — the model's read of its quote
[concept] name: "Stone Golem" — the Name field, beside a description; the field is the fact, the call is not asked
[concept] hints: golem→canon ✓ ("Stone Golem — carved as a weeping saint")
[concept] resolve: archetype=brute type=Construct typeFrom=the route call themes=grave/forged mind=sapient style=juggernaut energy=Radiant mix=both identity=✓ lore=✓
[concept] name: provided "Stone Golem"
[concept] mechanics: none claimed
[concept] signature elements: weeping stone visage [body] | numbing sorrow that hinders foes [aura] | carved saintly form [body]
[concept] identity: The Weeping Saint opens by advancing in slow, deliberate steps, its stone face streaked with frozen tears, raising one massive fist to crush the nearest foe. Every round after that it shoves through the melee like a moving wall, breaking formations and pinning enemies against terrain while grinding them into the ground. It does not flee or toy with prey; it endures, impassive, until its carved body is reduced to rubble, its only emotion an eternal, silent grief.
[concept] lore: Carved from a single block of consecrated stone by a grieving order that could not let go of a martyred saint, the Weeping Saint was animated not by divine grace but by sorrow made rigid—it walks the ruins of its own desecrated abbey, crushing any who disturb the memory it can never stop mourning.
[reskin] print canon route: the Stone Golem's body outranks the juggernaut seat — no verb in the words names it; the plain brute line
[reskin] print canon defenses: HP 182 -> 220, AC 15 -> 18 — the Stone Golem's at its own CR (a kobold sat at 21 HP where print is 7, critic form-ten 2026-10-01)
[reskin] print canon array: STR 22, DEX 9, CON 20, INT 3, WIS 11, CHA 1 — the Stone Golem's at its own CR; attack +9 -> +10, DC 17 (print's)
[reskin] donor: brute-9 -> CR 10
[reskin] seats: package <- "weeping stone visage"
[reskin] [path] decides: twist on the Stone Golem (the matcher agrees)
[reskin] print canon: "Stone Golem — carved as a weeping saint" heads on the Stone Golem — print's rows ride along; the seat stays
[reskin] alignment by body: Neutral -> Unaligned — a Construct at INT 3 (print: Oozes 4/4 Unaligned; every Construct at INT 3 or less, 7/7; the first aligned one is the Flesh Golem at INT 6)
[reskin] class kit: none — the twist path takes no class kit
[reskin] inline by rule: "the golem" — the call answered "the golem" (kind), which the name does not support
[reskin] inline form: "the golem" — the model's own reading of the name
[reskin] save dc derived: DC 16 -> 18 (8 + PB 4 + the sheet's best 6) — no stat on the sheet reached it
[reskin] the sheet's declared ask: none — the route call named no mechanic
[reskin] lacks asked: nothing taken away
[reskin] clauses: "Stone Golem — carved as a weeping saint" -> has (descriptive), head
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (1 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "The golem raises its tear-streaked visage toward one creature it can s" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The golem's carved grief seeps into the ground it walks over. The area" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 33 of 33 answered; not true of this body: shield-bash, active-toll, random-ray, spew, herd, drain, shell-withdraw, rally, coating, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, relic-object, warded-mending, mimicry, death-burst, kill-denial, hook-rider, life-drain
[reskin] signature idea (action): "The golem raises its tear-streaked visage toward one creature it can see and the carved sorrow on its face becomes unbearable to witness. The target must succeed on a Wisdom saving throw or be Frightened of the golem and unable to take reactions until the end of its next turn; while Frightened this way, the target has disadvantage on attack rolls against the golem." [action/save/condition] [family: mark] — menu: trample, leap, thrown-burst, throw-retrieve, ground-burst, escalating-dread, terror-pulse, push-prone, thrown-burst-seed, wind-up, lure, pacify, sensory-strike, reveal (+ shelf: rampage, second-wind, aggro-curse, self-invisibility, focus, answering-strike, stunning-strike, charge-push, pounce, charge)
[reskin] composed candidates: none action — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: escalating-dread (save/condition), terror-pulse (save/condition), push-prone (save/condition)
[reskin] word match declined by the call: terror-pulse, pacify, sensory-strike, lure, reveal, push-prone — the key word does not mean the mechanic here
[reskin] pick kept on the GM's own words: action — "escalating-dread" has no key-table verb, but the call quotes "carved as a weeping saint" from the description
[reskin] signature template: escalating-dread -> Actions/"Weeping Visage" ("The golem's carved sorrow frightens those who witness it, imposing a Wisdom save [shape fit, no verb match]")
[reskin] signature idea (trait): "The golem's carved grief seeps into the ground it walks over. The area within 10 feet of the golem is difficult terrain for other creatures, and a creature that starts its turn there must succeed on a Wisdom saving throw or be overcome by sorrow until the start of its next turn, having disadvantage on attack rolls and ability checks." [trait/always/condition] [family: zone] — menu: phobia, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, sealed-body, undead-fortitude, truth-aura, fear-aura, gaze-aura (+ shelf: weapon-lodge)
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does condition; leading: phobia (always/condition), berserk (always/condition), bloodied-fury (always/defense)
[reskin] word match declined by the call: phobia, fear-aura — the key word does not mean the mechanic here
[reskin] closest refused: trait — "gaze-aura" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: a lingering aura that slows foes and imposes disadvantage on attacks a)
[reskin] seat answered, but: the call said "The golem's carved grief seeps into the ground it walks over. The area within 10 feet of the golem is difficult terrain " is carried by "Sorrow's Furrow", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: trait — the call was asked to write a trait for "The golem's carved grief seeps into the ground it walks over. The area" and wrote no row of that kind (refused: "Sorrow's Furrow" — a trait is not a save — the save form takes stat, target and effect as fields and the engine renders the sentence) (it belongs in the description)
[reskin] seat asked again: trait — the first answer was refused ("Sorrow's Furrow" — a trait is not a save — the save form takes stat, target and effect as fields and the engi); asking once more with the reason
[reskin] seat authored nothing: trait — the call was asked to write a trait for "The golem's carved grief seeps into the ground it walks over. The area" and wrote no row of that kind (it belongs in the description)
[reskin] seat refused twice: trait — first: "Sorrow's Furrow" — a trait is not a save — the save form takes stat, target and effect as; second: it belongs in the description; the seat stays empty
[reskin] decline reason: trait — the call answered none and names it "no_fit"
[reskin] signature miss: trait — "The golem's carved grief seeps into the ground it walks over. The area within 10 feet of the golem is difficult terrain for other creatures, and a creature that starts its turn there must succeed on a Wisdom saving throw or be overcome by sorrow until the start of its next turn, having disadvantage on attack rolls and ability checks." [trait/always/condition] — the model found no template that holds it (offered: phobia, berserk, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, shielded-mind, relentless-pursuit, bound, sealed-body, undead-fortitude, truth-aura, fear-aura, gaze-aura)
[reskin] weapons answered: Fist = none; Masonry = none
[reskin] languages by mind: "None" -> "Understands the languages of its creator but can't speak" (sapient)
[reskin] print canon languages: "Understands the languages of its creator but can't speak" -> "Understands Common plus two other languages but can't speak" — the Stone Golem's
[reskin] print canon speed: 40 ft. -> 30 ft. — the Stone Golem's walk; the concept's other modes stay
[reskin] print canon attack: "Fist" -> "Slam" — the Stone Golem's own row
[reskin] print canon multiattack: "the golem makes two attacks, using Slam or Force Bolt in any combination." — the Stone Golem's own
[reskin] print canon attack: "Force Bolt" is print's own row — +9, 22 (4d10), range 120 ft. (an exact body at print's CR)
[reskin] print canon attack: "Masonry" -> "Force Bolt" — the Stone Golem's own ranged row
[reskin] immunities stamped for type: Construct -> Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned
[reskin] print canon saves: proficient in nothing — the Stone Golem's own set, at this sheet's stats and PB 4 (changed STR, CON)
[reskin] print canon defenses: immunities Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned -> Poison, Psychic; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned — the Stone Golem's own header lines
[reskin] name-canon trait stamped: Immutable Form (the name says so; print says what it does)
[reskin] name-canon trait stamped: Magic Resistance (the name says so; print says what it does)
[reskin] print canon trait: Immutable Form — print's text replaces the chassis's (the Troll regenerates 15, not the chassis's 10 — critic's audit 2026-10-02)
[reskin] print canon trait: Magic Resistance — print's text replaces the chassis's (the Troll regenerates 15, not the chassis's 10 — critic's audit 2026-10-02)
[reskin] print canon row: Bonus Actions/Slow (Recharge 5-6) — the Stone Golem's own
[reskin] vulnerability rejected — "Thunder" has no warrant in the concept's own text (print's default is none)
[reskin] multiattack replacement clause: It can replace one attack with a use of Weeping Visage.
[reskin] typed change asked: 0 kept, 0 refused
[reskin] lint: 0 findings
[reskin] name check asked: 1 row(s) the model named: "Weeping Visage"
[reskin] name check: "Weeping Visage" promises condition (Frightened) — no mismatch the engine can confirm
audit finding below confidence gate: Weeping Visage Frightened's only mechanical effect is Disadvantage on attack rolls and ability checks while the source is in sight, and the source is a 60-foot-range golem the target is almost certainly already fighting in melee, so the condition costs the target nothing beyond a single round of Disadvantage and the 4d6 Radiant rider is the only real payload — the 'weeping saint' fiction of a holy terror delivers a nuisance condition, not a threat.
[reskin] audit: [Weeping Visage: The ability generates its own Frig…ability, it also takes 14 (4d6) Radiant damage."), Weeping Visage: The name 'Weeping Visage' names a …ability, it also takes 14 (4d6) Radiant damage.")]
[reskin] audit rename blocked — "Weeping Visage" -> "Grieving Gaze" would drop the GM's own word "weeping"
[reskin] audit defect: Actions/"Weeping Visage" [catalog] high open_ended — The ability generates its own Frightened state but the ability that removes it (its own next-turn expiry) and the clause granting Radiant damage for re-triggering produce a loop whose cost is not paid: after the first use, every subsequent use on the same target is a free 4d6 Radiant with no save against the damage, and the ability never says whether the Frightened is refreshed or consumed, so the GM cannot tell if the second use renews the timer before the damage. — State whether the second use ends the Frightened or refreshes it, so the GM knows whether a third use is possible without a fresh failed save. (about: "If the target was already Frightened by this ability, it also takes 14 (4d6) Radiant damage.")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] [gap] a lingering aura that slows foes and imposes disadvantage on attacks and checks via a Wisdom save — "The golem's carved grief seeps into the ground it walks over. The area within 10 feet of the golem is difficult terrain for other creatures, and a creature that starts its turn there must succeed on a Wisdom saving throw or be overcome by sorrow until the start of its next turn, having disadvantage on attack rolls and ability checks." — Stone Golem [seat: trait [trait/always/condition]] (closest offered: gaze-aura) [effect: condition] [menu: phobia berserk bloodied-fury blood-frenzy pack-tactics death-restoration shielded-mind relentless-pursuit bound sealed-body undead-fortitude truth-aura fear-aura gaze-aura] [same-cell unoffered: adhesive faultless-tracker marking-light kill-denial drowning-grip] [same-seat rejected: false-appearance:body-verdict adhesive:body-verdict spider-climb:body-verdict terrain-walk:body-verdict aberrant-ground:body-verdict faultless-tracker:body-verdict web-walker:body-verdict uncanny-sense:body-verdict earth-glide:movement tunneler:movement evasion:role marking-light:body-verdict relic-object:body-verdict guarded-stance:role mimicry:body-verdict assassinate:role blurred-form:role death-burst:body-verdict kill-denial:body-verdict] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 1 seat(s) -> 1 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path twist
[reskin] done: "Stone Golem" — donor brute-9, CR 10
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] not statted: nothing listed
[harness] enrichment not run (1 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[harness] replay identical to 09-stone-golem.json
```

---

## 10. Drowned Antiphon — CR 10

**Input:** `a drowned cathedral choir that sings in one voice`
**Donor:** lurker-5-phantom -> CR 10
**Signature:** library

### Block
```
Drowned Antiphon
Medium undead, neutral
Armor Class

13

Hit Points: 

180 (24d8 + 72)

Speed: 

5 ft., fly 60 ft. (hover), swim 30 ft.

STR	DEX	CON	INT	WIS	CHA


6 (-2)

	

20 (+5)

	

17 (+3)

	

15 (+2)

	

20 (+5)

	

20 (+5)

Skills: 

Stealth +9

Saving Throws: 

DEX +9

Damage Resistances: 

bludgeoning, piercing, slashing

Damage Immunities: 

poison

Condition Immunities: 

charmed, exhaustion, grappled, paralyzed, petrified, poisoned, prone, restrained

Senses: 

darkvision 120 ft., passive Perception 15

Languages: 

Common plus the languages it knew in life

Challenge

10 (5,900 XP)

Proficiency Bonus:

+4

One Voice.While the antiphon has at least one ally within 30 feet of it, the antiphon has advantage on attack rolls and ability checks, its Hymn deals an extra 13 (3d8) necrotic damage, and its Drowning Verse save DC increases by DC 17.
Incorporeal Movement.The antiphon can move through other creatures and objects as if they were Difficult Terrain. It takes 5 (1d10) force damage if it ends its turn inside an object.
Sunlight Sensitivity.While in sunlight, the antiphon has disadvantage on ability checks and attack rolls.

Actions
Multiattack: The antiphon makes two Hymn attacks. It can replace one attack with a use of Drowning Verse.
Hymn: Melee Weapon Attack: +9 to hit, reach 5 ft., one target. Hit: 23 (4d8 + 5) necrotic damage.
Drowning Verse: One creature within 60 feet must succeed on a DC 17 Constitution saving throw or be stunned until the end of its next turn.
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Stone Golem: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 9 taken name(s) the recording carried
[path] homebrew — "a drowned cathedral choir that sings in one voice" (call)
[route] lurker-phantom type=Undead mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | lurker-phantom: ✓ ("drowned cathedral choir") | lurker-phantom: key "drowned" (class body)
[concept] name: provided_name rejected — "a drowned cathedral choir that sings in …" is the description, not a name
[concept] resolve: archetype=lurker type=Undead typeFrom=the route call themes=grave/voice mind=sapient style=phantom energy=Necrotic mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: singing as one voice across many drowned throats [behavior] | a hymn that pulls the living toward the flooded nave [aura] | waterlogged grave-sodden bodies that drift through stone [body]
[concept] identity: The choir does not hunt so much as call: a single unbroken hymn rolls down the flooded nave and across the water until the living wade toward it, their names folding into the harmony. Once prey is within the flooded walls it drifts through stone and water alike, striking in time with its own singing, each verse draining warmth and breath and pulling the listener's voice into the chord. It is patient and utterly single-minded — one will, one note — and only the strong breaking of its harmony can make it scatter, reform, and begin the hymn again from silence.
[concept] lore: When the river rose over the cathedral of Saint Verald, the choir refused to leave the loft and drowned mid-antiphon; their last note never ended, and it now calls new voices down into the flooded nave to swell the part that was lost.
[reskin] mind tier: INT 12 -> 15 — the call read this creature as capable at CR 10
[reskin] mind tier: WIS 14 -> 20 — the call read this creature as formidable at CR 10
[reskin] mind tier: CHA 15 -> 20 — the call read this creature as formidable at CR 10
[reskin] donor: lurker-5-phantom -> CR 10
[reskin] seats: action <- "singing as one voice across many drowned throats" | trait <- "a hymn that pulls the living toward the flooded nave"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the antiphon" — the call's own answer (kind), built from the name; the rules would have said "Antiphon"
[reskin] inline on stamped rows: "Antiphon" -> "the antiphon" on 0 rows — they were written before the name's form was settled
[reskin] inline form: "the antiphon" — the model's own reading of the name
[reskin] save dc derived: DC 16 -> 17 (8 + PB 4 + the sheet's best 5) — no stat on the sheet reached it
[reskin] the sheet's declared ask: charm — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] the clause is its own quote: limit "at_will" stands on "sings in one voice" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "a drowned cathedral choir" -> has (descriptive), head | "sings in one voice" -> has (mechanical) [asked: at_will/at_will/save_single] [askMechanic: charm]
[reskin] open asks handed to the idea call: "sings in one voice" [charm] (1 descriptive head(s) withheld — the call is shown asks, not the creature)
[reskin] idea anchored: action — "The antiphon sings a verse aimed at one creature that can hear it: the" answers the GM's "sings in one voice"
[reskin] idea unanchored: trait — "The hymn pulls at the living: any creature that starts its turn able t" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 36 of 36 answered; not true of this body: seal, random-ray, spew, snare-bolt, zone-seed, blighted-ground, shell-withdraw, coating, heated-body, false-appearance, absorption, bloodied-burst, adhesive, aberrant-ground, web-walker, energy-aura, noxious-aura, marking-light, relic-object, warded-mending, gaze-aura, death-burst, hook-rider
[reskin] pick: "sings in one voice" — none (none); not acted on: no template — missing: no template makes the choir sing in one unified voice; Hymn and Multiattack only give attacks
[reskin] menu: taste stands down — action answers the GM's "sings in one voice", so role and style do not filter the menu (legality still does); 18 template(s) offered
[reskin] menu pruned: action — phase-slip (the sheet cannot render them)
[reskin] signature idea (action): "The antiphon sings a verse aimed at one creature that can hear it: the target must succeed on a Wisdom save or be Charmed by the antiphon, its voice folding into the hymn — while Charmed it has the Stunned condition, standing mute with its part, and repeats the save at the end of each of its turns, ending the effect on a success or when it takes damage from the antiphon's allies." [action/save/condition] [family: mark] — menu: wail, lure, active-toll, ground-burst, pacify, escalating-dread, terror-pulse, slow-bolt, sensory-strike, drain, thrown-burst, execute, disarm, push-prone, thrown-burst-seed, curse-debt, reveal, wind-up (+ shelf: delayed-brand, patient-defense, self-invisibility, focus, feint-slip, rampage, lay-on-hands, second-wind, aggro-curse, rally, riposte, answering-strike, stunning-strike, charge-push, pounce, isolation, life-drain, charge)
[reskin] composed candidates: none action — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — charm: lure, pacify
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: lure (save/condition), pacify (save/condition), escalating-dread (save/condition)
[reskin] classification handed to the fit call: shape=save_single when=at_will often=at_will
[reskin] word match declined by the call: lure, terror-pulse, wail, active-toll — the key word does not mean the mechanic here
[reskin] closest refused: action — "pacify" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: charms the target and stuns it, letting it repeat the save at the end )
[reskin] authored row answers the GM: action — "Drowning Verse" was written for "sings in one voice", so it is NOT a free row and never competes for the free-row slot; the card ceiling still governs it
[reskin] seat authored the row: action — the call refused every template for no_fit ("charms the target and stuns it, letting it repeat the save at the end ") and wrote an action instead: "Drowning Verse" -> Actions. *Wisdom Saving Throw*: DC 17, one creature within 60 feet. *Failure:* The target has the Stunned condition until the end
[reskin] authored row numbers: "Drowning Verse" — the call declared (unanswered) number(s) promised
[reskin] value check: "Drowning Verse" EV 12.7 vs floor 12 (one attack of 2) — worth the trade
[reskin] signature authored: no template — the seat wrote it -> Actions/"Drowning Verse" ("The antiphon sings a verse aimed at one creature that can hear it: the target must succeed on a Wisdom save or be Charmed by the antiphon, its voice folding int [authored: the catalog held no shape for it]")
[reskin] signature idea (trait): "The hymn pulls at the living: any creature that starts its turn able to hear the antiphon must succeed on a Wisdom save or be pulled into step, moving toward the antiphon as though drawn across the flooded water — it may not willingly move away from the antiphon until the start of its next turn." [trait/start_of_turn/movement] [family: drag] — menu: spider-climb, phobia, terrain-walk, faultless-tracker, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, uncanny-sense, shielded-mind, evasion, relentless-pursuit, bound, undead-fortitude, mimicry, truth-aura, fear-aura, assassinate, blurred-form, kill-denial (+ shelf: resonant-body)
[reskin] composed candidates: none trait — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires start_of_turn/does movement; leading: truth-aura (start_of_turn/condition), fear-aura (start_of_turn/condition), spider-climb (always/movement)
[reskin] keys would have bound: trait — mimicry (voices)
[reskin] classification handed to the fit call: shape=save_single when=at_will often=at_will
[reskin] word match declined by the call: truth-aura — the key word does not mean the mechanic here
[reskin] closest refused: trait — "fear-aura" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: fails a save and is pulled toward the antiphon, unable to willingly mo)
[reskin] seat answered, but: the call said "The hymn pulls at the living: any creature that starts its turn able to hear the antiphon must succeed on a Wisdom save " is carried by "Drawn Into Step", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: trait — the call was asked to write a trait for "The hymn pulls at the living: any creature that starts its turn able t" and wrote no row of that kind (refused: "Drawn Into Step" — a trait is not a save — the save form takes stat, target and effect as fields and the engine renders the sentence) (it belongs in the description)
[reskin] seat asked again: trait — the first answer was refused ("Drawn Into Step" — a trait is not a save — the save form takes stat, target and effect as fields and the engi); asking once more with the reason
[reskin] seat authored nothing: trait — the call was asked to write a trait for "The hymn pulls at the living: any creature that starts its turn able t" and wrote no row of that kind (it belongs in the description)
[reskin] seat refused twice: trait — first: "Drawn Into Step" — a trait is not a save — the save form takes stat, target and effect as; second: it belongs in the description; the seat stays empty
[reskin] decline reason: trait — the call answered none and names it "no_fit" — the GM's words key mimicry, which the pool did not offer for this idea's declared trigger (since 2026-10-27 the keys rank and gate but no longer inject)
[reskin] key match declined: trait — "mimicry" is keyed by the GM's voices and was on the call's menu, which the call read as no fit; since 2026-10-26 the words no longer seat it first — the idea's stamps order the menu — so this records a decline, not an overruled nomination
[reskin] signature miss: trait — "The hymn pulls at the living: any creature that starts its turn able to hear the antiphon must succeed on a Wisdom save or be pulled into step, moving toward the antiphon as though drawn across the flooded water — it may not willingly move away from the antiphon until the start of its next turn." [trait/start_of_turn/movement] — the model found no template that holds it (offered: truth-aura, fear-aura, spider-climb, terrain-walk, relentless-pursuit, bound, phobia, faultless-tracker, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, uncanny-sense, shielded-mind, evasion, undead-fortitude, mimicry, assassinate, blurred-form, kill-denial)
[reskin] credit check: 1 request(s) — 0 yes, 0 part, 1 no
[reskin] credit check reopened: "sings in one voice" — "Drowning Verse" no longer answers it (the row stays); the call says the sheet does not do it: nothing makes it sing as one voice or conveys a single unified chorus; it's just a solo undead with a melee attack and a stun
[reskin] repair: 1 clause(s) with no row — "sings in one voice"; one targeted call with the sheet as context
[reskin] repair answer: attacks 0, saves 0, traits 1, reactions 0, answered [], unplaced []
[reskin] condition relation: "One Voice" — the call reads its condition as none, so no condition is recorded against it
[reskin] repaired sheet: 1 attack row(s), 0 save, 1 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] weapons answered: Hymn = none
[reskin] speed by concept:  — the concept's movement set decides
[reskin] languages by mind: "None" -> "Common plus the languages it knew in life" (sapient)
[reskin] immunities stamped for type: Undead + donor suite -> Poison; Charmed, Exhaustion, Grappled, Paralyzed, Petrified, Poisoned, Prone, Restrained
[reskin] resistances derived: Bludgeoning, Piercing, Slashing
[reskin] name-canon stands down: the path answered homebrew on "a drowned cathedral choir that sings in " and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] multiattack replacement clause: It can replace one attack with a use of Drowning Verse.
[reskin] ask vs row ok: "sings in one voice" -> "One Voice" — trigger at_will, limit at_will
[reskin] save re-derived after a retype: Actions/Drowning Verse — a Wisdom save for a condition the row IMPOSES, which calls for Constitution (A2: a condition the row merely requires does not pick the stat)
[reskin] lint: save-unrollable: Traits/One Voice: "DC 17" names no saving throw, so a GM cannot tell which save to roll
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] name check asked: 3 row(s) the model named: "One Voice", "Hymn", "Drowning Verse"
[reskin] name check: "One Voice" promises other — no mismatch the engine can confirm
[reskin] name check: "Hymn" promises damage — no mismatch the engine can confirm
[reskin] name check: "Drowning Verse" promises condition (Stunned) — no mismatch the engine can confirm
[reskin] audit: [One Voice: The trait sets the Drowning Verse DC by… "its Drowning Verse save DC increases by DC 17")]
[reskin] audit defect: Traits/"One Voice" [model-written] high wording — The trait sets the Drowning Verse DC by adding a value specified as 'by DC 17' — a DC is not an increment, so the trait's actual effect on the save DC is undefined and cannot be applied. — State the bonus as a flat number so the buffed DC can be computed. (about: "its Drowning Verse save DC increases by DC 17")
[reskin] [gap] fails a save and is pulled toward the antiphon, unable to willingly move away until the start of its next turn — "The hymn pulls at the living: any creature that starts its turn able to hear the antiphon must succeed on a Wisdom save or be pulled into step, moving toward the antiphon as though drawn across the flooded water — it may not willingly move away from the antiphon until the start of its next turn." — Drowned Antiphon [seat: trait [trait/start_of_turn/movement]] (closest offered: fear-aura) [effect: movement] [menu: truth-aura fear-aura spider-climb terrain-walk relentless-pursuit bound phobia faultless-tracker bloodied-fury blood-frenzy pack-tactics death-restoration uncanny-sense shielded-mind evasion undead-fortitude mimicry assassinate blurred-form kill-denial] [same-cell unoffered: none] [same-seat rejected: energy-aura:body-verdict noxious-aura:body-verdict warded-mending:body-verdict gaze-aura:body-verdict] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path homebrew
[reskin] done: "Drowned Antiphon" — donor lurker-5-phantom, CR 10
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] not statted: nothing listed
[reskin] 2014 conversion: one lint-gated call — both printings saved
[harness] enrichment not run (1 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[judge] 1 request(s): 1 yes, 0 part, 0 no
[judge] "sings in one voice" — yes (One Voice) [engine: answered (One Voice)]
[harness] replay identical to 10-drowned-antiphon.json
```

---

## 11. Vampire — CR 13

**Input:** `name: Vampire | who keeps a garden of thorns`
**Donor:** lurker-13 -> CR 13
**Signature:** library

### Block
```
Vampire
Medium undead, lawful evil
Armor Class

16 (natural armor)

Hit Points: 

195 (23d8 + 92)

Speed: 

40 ft., climb 40 ft.

STR	DEX	CON	INT	WIS	CHA


18 (+4)

	

18 (+4)

	

18 (+4)

	

17 (+3)

	

15 (+2)

	

18 (+4)

Skills: 

Perception +7, Stealth +9

Saving Throws: 

DEX +9, CON +9, WIS +7, CHA +9

Damage Resistances: 

necrotic

Damage Immunities: 

poison

Condition Immunities: 

exhaustion, poisoned

Senses: 

darkvision 120 ft., passive Perception 17

Languages: 

Common plus two other languages

Challenge

13 (10,000 XP)

Proficiency Bonus:

+5

Thorn-Lattice Mending.While it is in contact with living soil at the start of each of its turns, the vampire regains 9 (2d8) hit points, unless it has taken radiant damage or had its coffin-soil disturbed since the end of its last turn.
Legendary Resistance (3/Day).If the vampire fails a saving throw, it can choose to succeed instead.
Misty Escape.If the vampire drops to 0 hit points outside its resting place, the vampire uses Shape-Shift to become mist (no action required). If it can't use Shape-Shift, it is destroyed.
While it has 0 hit points in mist form, it can't return to its vampire form, and it must reach its resting place within 2 hours or be destroyed. Once in its resting place, it returns to its vampire form and is paralyzed until it regains any hit points, and it regains 1 Hit Point after spending 1 hour there.
Spider Climb.The vampire can climb difficult surfaces, including along ceilings, without needing to make an ability check.
Vampire Weakness.The vampire has these weaknesses: Forbiddance: the vampire can't enter a residence without an invitation from an occupant.
Running Water: the vampire takes 20 acid damage if it ends its turn in running water.
Stake to the Heart: If a weapon that deals piercing damage is driven into the vampire's heart while the vampire is incapacitated in its resting place, the vampire is paralyzed until the weapon is removed.
Sunlight: the vampire takes 20 radiant damage if it starts its turn in sunlight. While in sunlight, it has disadvantage on attack rolls and ability checks.
Shape-Shift (Bonus Action).If the vampire isn't in sunlight or running water, it shape-shifts into a Tiny bat (Speed 5 ft., Fly Speed 30 ft.) or a Medium cloud of mist (Speed 5 ft., Fly Speed 20 ft. [hover]), or it returns to its vampire form. Anything it is wearing transforms with it.
While in bat form, the vampire can't speak. Its game statistics, other than its size and Speed, are unchanged.
While in mist form, the vampire can't take any actions, speak, or manipulate objects. It is weightless and can enter an enemy's space and stop there. If air can pass through a space, the mist can do so, but it can't pass through liquid. It has Resistance to all damage, except the damage it takes from sunlight.
Charm (Recharge 5-6) (Bonus Action).The vampire casts Charm Person, requiring no spell components and using Charisma as the spellcasting ability (spell save DC 17), and the duration is 24 hours. The charmed target is a willing recipient of the vampire's Bite, the damage of which doesn't end the spell. When the spell ends, the target is unaware it was charmed by the vampire.

Actions
Multiattack (Vampire Form Only): The vampire makes two Grave Strike attacks and uses Bite. It can replace one attack with a use of Splinter of the Living Thorn.
Grave Strike: Melee Weapon Attack: +9 to hit, reach 5 ft., one target. Hit: 8 (1d8 + 4) bludgeoning damage plus 7 (2d6) necrotic damage. If the target is a Large or smaller creature, it is grappled (escape DC 17) from one of two hands.
Splinter of the Living Thorn: The vampire makes one Grave Strike attack. If it hits a creature, that creature is subjected to the following effect. The target must succeed on a DC 17 Strength saving throw or be restrained until the end of its next turn.
Bite (Bat or Vampire Form Only): One creature within 5 feet that is willing or that has the grappled, incapacitated, or restrained condition must make a DC 17 Constitution saving throw, taking 6 (1d4 + 4) piercing damage on a failed save, plus 13 (3d8) necrotic damage. The target's Hit Point maximum decreases by an amount equal to the necrotic damage taken, and the vampire regains hit points equal to that amount. A Humanoid reduced to 0 hit points by this damage and then buried rises the following sunset as a Vampire Spawn under the vampire's control.
Legendary Actions

The vampire can take 3 legendary actions, choosing from the options below. Only one legendary action option can be used at a time and only at the end of another creature's turn. The vampire regains spent legendary actions at the start of its turn.

Deathless Strike: The vampire moves up to half its Speed, and it makes one Grave Strike attack.
Beguile: The vampire casts Command, requiring no spell components and using Charisma as the spellcasting ability (spell save DC 17). The vampire can't take this action again until the start of its next turn.
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Drowned Antiphon: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 0 taken name(s) the recording carried
[path] twist — Vampire (is) — "Name field: Vampire" (code)
[route] lurker type=Undead mechanics=snare — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | caster-binder: the call reads no worked magic in these words | lurker-trap: ✓ ("a garden of thorns") | lurker-trap: no line key in the words — the model's read of its quote | lurker-trap -> lurker: a trap is a mechanic engine and needs a key in the words — the model's read of its quote cannot land it
[concept] name: "Vampire" — the Name field, beside a description; the field is the fact, the call is not asked
[concept] resolve: archetype=lurker type=Undead typeFrom=the route call themes=grave/grasping mind=sapient style=— energy=Necrotic mix=both identity=✓ lore=✓
[concept] name: provided "Vampire"
[concept] mechanics: snare
[concept] signature elements: a garden of thorned briars [object] | striking from hiding to drain blood [behavior] | blood-veined undead body rooted in the soil [body]
[concept] identity: A blood-veined vampire who has made a walled garden of thorned briars its larder and its web: it opens by letting prey wander into the hedge-maze, then strikes from the black heart of the thorns with a single blood-draining grapple before melting back into the branches. Round after round it harries from cover, dragging the snared and bleeding deeper into the garden, and it fights to the death only when the thorns themselves are threatened — otherwise it toys, patient as a gardener, waiting for the wound to do its work.
[concept] lore: Once a noble who bartered with the grave to outlive the sun, this vampire rooted its coffin beneath a rose-bed and now tends the thorn-garden grown from its own thirst, wanting only a steady supply of warm blood led willingly down its winding paths.
[reskin] print canon defenses: HP 184 -> 195, AC 15 -> 16 — the Vampire's at its own CR (a kobold sat at 21 HP where print is 7, critic form-ten 2026-10-01)
[reskin] print canon array: STR 18, DEX 18, CON 18, INT 17, WIS 15, CHA 18 — the Vampire's at its own CR; attack +10 -> +9, DC 17 (print's)
[reskin] donor: lurker-13 -> CR 13
[reskin] seats: action <- "striking from hiding to drain blood" | trait <- "a garden of thorned briars"
[reskin] [path] decides: twist on the Vampire (the matcher agrees)
[reskin] print canon: "Vampire — who keeps a garden of thorns" heads on the Vampire — print's rows ride along; the seat stays
[reskin] name_element answered: Thorn Bite = literal
[reskin] class kit: none — the twist path takes no class kit
[reskin] inline by rule: "the vampire" — the call answered "the vampire" (kind), which the name does not support
[reskin] inline form: "the vampire" — the model's own reading of the name
[reskin] the sheet's declared ask: snare — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "Vampire —" -> has (descriptive), head | "keeps a garden of thorns" -> has (descriptive)
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (1 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "Thorn Bite wounds that draw blood leave a splinter of living thorn ben" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The vampire's body is a lattice of thorn-vines feeding on the same blo" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 38 of 38 answered; not true of this body: seal, wail, active-toll, random-ray, spew, snare-bolt, zone-seed, blighted-ground, blink, shell-withdraw, coating, phase-slip, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, terrain-walk, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, relic-object, warded-mending, mimicry, gaze-aura, blurred-form, death-burst, kill-denial
[reskin] signature idea (action): "Thorn Bite wounds that draw blood leave a splinter of living thorn beneath the skin. A creature struck by the vampire's Thorn Bite that fails a Constitution saving throw becomes rooted to the soil: its Speed becomes 0, and it cannot benefit from any bonus to Speed, until it or an ally within reach uses an action to tear the splinter free." [rider/on_hit/condition] [family: mark] — menu: contagion, stunning-strike, charge-push, hook-rider, pounce, isolation, life-drain (+ shelf: gaze-single, condition-payoff, execute, lure, ground-burst, pacify, escalating-dread, terror-pulse, slow-bolt, sensory-strike, drain, delayed-brand, exploiter, patient-defense, self-invisibility, focus, feint-slip, riposte, answering-strike)
[reskin] composed candidates: none action — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does condition; leading: contagion (on_hit/condition), stunning-strike (on_hit/condition), pounce (on_hit/condition)
[reskin] keys would have bound: action — drain (vampire)
[reskin] classification handed to the fit call: mechanic=snare
[reskin] word match declined by the call: contagion, stunning-strike, pounce, life-drain, charge-push, hook-rider, isolation, lure, drain — the key word does not mean the mechanic here
[reskin] closest refused: action — "pacify" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: roots the target in place on a failed save with Speed 0 and no bonus t)
[reskin] seat answered, but: the call said "rooted to the soil — Speed 0, no bonus to Speed, until an action tears the splinter free" is carried by "Splinter of the Living Thorn", and no such row is on this sheet — the clause stays open
[reskin] strike points at its attack: "Splinter of the Living Thorn" makes one Thorn Bite attack and adds a Constitution save — Multiattack offers it in place of one attack, which is the exchange and the whole limit (owner's ruling, 21 November)
[reskin] seat takes its clause: "Splinter of the Living Thorn" is HANDED "keeps a garden of thorns" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature authored: no template — the seat wrote it -> Actions/"Splinter of the Living Thorn" ("null")
[reskin] signature idea (trait): "The vampire's body is a lattice of thorn-vines feeding on the same blood it seeks: whenever it is in contact with living soil, its wounds knit at the start of each of its turns, but if it takes Radiant damage or has its coffin-soil disturbed, this mending does not function until the end of its next turn." [trait/always/resource] [family: heal] — menu: spider-climb, phobia, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, shielded-mind, evasion, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura, assassinate
[reskin] composed candidates: none trait — the heal family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does resource; leading: spider-climb (always/movement), phobia (always/condition), bloodied-fury (always/defense)
[reskin] classification handed to the fit call: mechanic=snare
[reskin] word match declined by the call: spider-climb, bound — the key word does not mean the mechanic here
[reskin] closest refused: trait — "undead-fortitude" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: regenerates hit points at the start of its turn while touching living )
[reskin] seat answered, but: the call said "whenever it is in contact with living soil, its wounds knit at the start of each of its turns, but if it takes Radiant d" is carried by "Thorn-Lattice Mending", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("regenerates hit points at the start of its turn while touching living ") and wrote a trait instead: "Thorn-Lattice Mending" -> Traits. While it is in contact with living soil at the start of each of its turns, the vampire regains 9 (2d8) Hit Points, unles
[reskin] authored row numbers: "Thorn-Lattice Mending" — the call declared 1 number(s) promised
[reskin] seat takes its clause: "Thorn-Lattice Mending" is HANDED "keeps a garden of thorns" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Thorn-Lattice Mending" ("The vampire's body is a lattice of thorn-vines feeding on the same blood it seeks: whenever it is in contact with living soil, its wounds knit at the start of e [authored: the catalog held no shape for it]")
[reskin] weapons answered: Thorn Bite = none
[reskin] languages by mind: "None" -> "Common plus the languages it knew in life" (sapient)
[reskin] print canon type: the call answered type_source=user for undead, but the GM's words do not name it — the Vampire's own type stands
[reskin] print canon alignment: Neutral Evil -> Lawful Evil — the Vampire's (the Kobold printed Chaotic Neutral — the critic's second species read)
[reskin] print canon languages: "Common plus the languages it knew in life" -> "Common plus two other languages" — the Vampire's
[reskin] print canon attack: "Thorn Bite" -> "Grave Strike" — the Vampire's own row
[reskin] print canon multiattack: "the vampire makes two Grave Strike attacks and uses Bite." — the Vampire's own
[reskin] immunities stamped for type: Undead -> Poison; Exhaustion, Poisoned
[reskin] print canon saves: proficient in DEX, CON, WIS, CHA — the Vampire's own set, at this sheet's stats and PB 5 (changed CON, WIS)
[reskin] print canon skills: "Perception +7, Stealth +9, Acrobatics +9" -> "Perception +7, Stealth +9" — the Vampire's own skills, each derived from this sheet's stat and PB
[reskin] print canon defenses: resistances none -> Necrotic — the Vampire's own header lines
[reskin] print canon trait: Misty Escape — "Vampire — who keeps a garden of thorns" is the Vampire (print's own row)
[reskin] print canon trait: Spider Climb — "Vampire — who keeps a garden of thorns" is the Vampire (print's own row)
[reskin] print canon trait: Vampire Weakness — "Vampire — who keeps a garden of thorns" is the Vampire (print's own row)
[reskin] print canon row: Actions/"Multiattack (Vampire Form Only)" — print's own row takes the name back from the engine's
[reskin] print canon row: Actions/Bite (Bat or Vampire Form Only) — the Vampire's own
[reskin] print canon row: Bonus Actions/Shape-Shift — the Vampire's own
[reskin] print canon: chassis row leaves — Bonus Actions/"Umbral Step" yields to the Vampire's Shape-Shift
[reskin] print canon row: Bonus Actions/Charm (Recharge 5-6) — the Vampire's own
[reskin] print canon legendary: Deathless Strike, Beguile — the Vampire's own kit stands where the chassis's stood
[reskin] multiattack replacement clause: It can replace one attack with a use of Splinter of the Living Thorn.
[reskin] free-row budget by card size: CR 13 sits in band 13-16, where print runs 5-10 rows (p20-p90, Multiattack excluded); this card already carries 12 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 0) — "Thorn-Lattice Mending" [no template]
[reskin] save re-derived after a retype: Actions/Splinter of the Living Thorn — a Constitution save for a condition the row IMPOSES, which calls for Strength or Dexterity (A2: a condition the row merely requires does not pick the stat)
[reskin] typed change asked: 0 kept, 0 refused
[reskin] lint: orphan-condition-ref: "Charmed" is referenced as a state but nothing on the sheet applies it
[reskin] audit sees the ask: 2 row(s) shown with the clause they were written for
[reskin] name check asked: 2 row(s) the model named: "Thorn-Lattice Mending", "Splinter of the Living Thorn"
[reskin] name check: "Thorn-Lattice Mending" promises healing — no mismatch the engine can confirm
[reskin] name check: "Splinter of the Living Thorn" promises condition (Restrained), says damage ("Splinter", Piercing) — no mismatch the engine can confirm
[reskin] element expressed: Thorn-Lattice Mending carries "a garden of thorned briars" — "While it is in contact with living soil at the start of each of its turns, the v"
[reskin] audit: [Thorn-Lattice Mending: The healing cutoff rests on…n-soil disturbed since the end of its last turn"), Splinter of the Living Thorn: The name promises a …ut: "The vampire makes one Grave Strike attack."), Thorn-Lattice Mending: The row was written for 'a …h living soil at the start of each of its turns")]
[reskin] audit rename blocked — "Thorned Grasp" promises the Grappled condition that "Splinter of the Living Thorn" does not deliver
[reskin] audit defect: Traits/"Thorn-Lattice Mending" [model-written] high dead_reference — The healing cutoff rests on an undefined 'coffin-soil' — nothing on the sheet creates, places, or identifies coffin-soil, so the GM cannot tell whether the creature is in contact with 'living soil' or whether it was disturbed. — Tie the healing and its cutoff to a resting-place/soil state the block actually defines, or drop the coffin-soil clause. (about: "unless it has taken Radiant damage or had its coffin-soil disturbed since the end of its last turn")
[reskin] audit defect: Traits/"Thorn-Lattice Mending" [model-written] medium undelivered — The row was written for 'a garden of thorns', but its mechanic is generic soil-contact healing that would read identically on any soil-bound creature — no thorns, briars, or lattice appear anywhere in its rules. — Make the healing key to the thorn garden itself (contact with the briar bed) so the row expresses the requested feature. (about: "While it is in contact with living soil at the start of each of its turns")
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path twist
[reskin] escape dc: Grave Strike → DC 17 (8 + PB + STR; a late row wore another number)
[reskin] done: "Vampire" — donor lurker-13, CR 13
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] not statted: nothing listed
[reskin] 2014 conversion: one lint-gated call — both printings saved
[harness] enrichment not run (0 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[harness] replay identical to 11-vampire.json
```

---

## 12. Humor Shepherd — CR 13

**Input:** `a plague-bearing archon of flies that commands lesser swarms`
**Donor:** defender-8-leader -> CR 13 (invented — no printed peer)
**Signature:** library

### Block
```
Humor Shepherd

Medium Celestial, Lawful Neutral

AC 18
Initiative +2 (12)

HP 187 (22d8 + 88)

Speed 30 ft., Fly 30 ft. (hover)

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
20
+5
+5
MOD
SAVE
CON
18
+4
+9
CHA
18
+4
+9

Skills Athletics +10, Persuasion +9

Resistances Radiant

Immunities Charmed

Senses darkvision 60 ft.; Passive Perception 15

Languages Common

CR 13 (XP 10,000; PB +5)

Traits

Hive Awareness. The shepherd can pinpoint the location of Poisoned creatures within 120 feet of itself.

Aura of Authority. While in a 10-foot Emanation originating from the shepherd, the shepherd and its allies have Advantage on attack rolls and saving throws, provided the shepherd doesn't have the Incapacitated condition.

Actions

Multiattack. The shepherd makes three attacks, using Blade or Corrupting Slam in any combination.

Blade. Melee Attack Roll: +10, reach 5 ft. 14 (2d8 + 5) Slashing damage plus 10 (3d6) Poison damage.

Corrupting Slam. Melee Attack Roll: +10, reach 5 ft. 27 (5d8 + 5) Poison damage.

Drone Command (Recharge 5-6). Constitution Saving Throw: DC 17, each creature in a 20-foot Emanation originating from the shepherd. Failure: 26 (4d12) Poison damage, and the target has the Poisoned condition until the end of its next turn.

Bonus Actions

Volley Order (2/Day). Each ally within 30 feet of the shepherd that can see or hear it can take a Reaction to make one ranged attack roll.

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
!! [ENRICHMENT] Failed to enrich Vampire: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 0 taken name(s) the recording carried
[path] homebrew — "a plague-bearing archon of flies that commands lesser swarms" (call)
[route] defender-leader type=Celestial mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | defender-leader: ✓ ("commands lesser swarms") | defender-leader: key "commands" (class verb)
[concept] hints: swarm→body ✓ ("commands lesser swarms") | winged→style ✓ ("becomes a swarm (no flight verb found; '")
[concept] resolve: archetype=defender type=Celestial typeFrom=the route call themes=celestial/venomous mind=sapient style=leader energy=Poison mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: commands lesser swarms [behavior] | droning aura of affliction [aura] | plague bearing [body]
[concept] identity: The plague-archon opens by loosing a droning cloud of flies into the enemy line, then plants itself at the heart of the swarm, parrying blows with a blade of hardened light while its aura of corruption sickens nearby foes. Every round after, it gestures and the swarm splits, reforms, and answers its commands, prioritizing the wounded and the isolated, while the archon itself fights like a disciplined captain-patient, watchful, never needlessly exposed. Under pressure it does not flee; it tightens its swarm into a whirling shroud and redoubles its command until the field is a pulsing, insect-choked graveyard.
[concept] lore: A celestial of the plague-flies is not a creature of disease but a shepherd of it, sent from the upper realms to manage outbreaks among mortal cities by feeding its swarm on the corrupted humors of the sick; it wants a clean, orderly harvest of sickness, and it treats war and plague alike as a crop to be reaped.
[reskin] mind tier held: CHA stays 18 against "formidable" — the card's 18 is already formidable
[reskin] mind tier: INT 12 -> 15 — the call read this creature as capable at CR 13
[reskin] mind tier: WIS 13 -> 20 — the call read this creature as formidable at CR 13
[reskin] donor: defender-8-leader -> CR 13 (invented — no printed peer)
[reskin] seats: action <- "commands lesser swarms" | trait <- "droning aura of affliction"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] ranged row off: "Hybrid Attack" keeps its melee half only
[reskin] repair round 1: 2 defect(s) — "Blade" deals Radiant but this creature's energy is Poison — use Poison or a physical type | the melee rider deals Radiant but this creature's energy is Poison — use Poison, a physical type, or "none"
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the shepherd" — the call's own answer (kind), built from the name
[reskin] inline form: "the shepherd" — the model's own reading of the name
[reskin] energy moves to the rider: "Blade" is a longsword, so the blow is Slashing and Poison rides it — print's own shape on 11 of its 53 weapon rows (the Knight's Greatsword is "Slashing plus Radiant")
[reskin] the sheet's declared ask: command — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a plague-bearing archon of flies" -> has (mechanical) [asked: save_area] [askMechanic: zone] | "commands lesser swarms" -> has (mechanical) [asked: buff_ally] [askMechanic: command]
[reskin] open asks handed to the idea call: "a plague-bearing archon of flies" [zone] · "commands lesser swarms" [command]
[reskin] idea anchored: action — "The shepherd points and the fly-cloud answers, rolling as a single dro" answers the GM's "commands lesser swarms"
[reskin] idea unanchored: trait — "The swarm is the shepherd's senses and its reach: living flies crawl i" names none of the 2 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 31 of 31 answered; not true of this body: seal, shield-bash, active-toll, random-ray, shell-withdraw, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, web-walker, energy-aura, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, hook-rider, life-drain
[reskin] pick: "a plague-bearing archon of flies" — contagion (partial); not acted on: called partial, not exact — missing: being an archon of flies / plague-bearer identity; contagion only adds a Poisoned disease rider on a
[reskin] pick: "commands lesser swarms" — volley-order (partial); not acted on: called partial, not exact — missing: commanding swarms; template lets allies make ranged attacks, not command lesser swarms
[reskin] menu: taste stands down — action answers the GM's "commands lesser swarms", so role and style do not filter the menu (legality still does); 6 template(s) offered
[reskin] condition rider rides the attack: action — the payoff family composes a rider, so the idea is re-seated action/save -> rider/on_hit; a condition imposed on a hit belongs on the attack row, with print's escape DC
[reskin] signature idea (action): "The shepherd points and the fly-cloud answers, rolling as a single droning mass; each creature of its choice within the swarm must succeed on a Constitution saving throw or take Poison damage and be Poisoned until the end of its next turn. A creature already Poisoned or wounded is the swarm's clear favorite — it must make the save with Disadvantage." [rider/on_hit/condition] [family: payoff] — menu: stunning-strike, charge-push, contagion, pounce, isolation, charge (+ shelf: throw-retrieve, ground-burst, terror-pulse, slow-bolt, disarm, push-prone, herd, curse-debt, reveal, wind-up, thrown-burst, execute, lure, pacify, escalating-dread, sensory-strike, thrown-burst-seed, delayed-brand, patient-defense, lay-on-hands, second-wind, volley-order, aggro-curse, self-invisibility, rally, focus, feint-slip, coating, riposte, answering-strike)
[reskin] composed candidates on the menu: action — composed:payoff:condition (the payoff family's options, built before the call looks)
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does condition; leading: stunning-strike (on_hit/condition), contagion (on_hit/condition), pounce (on_hit/condition)
[reskin] keys would have bound: action — contagion (plague, plagued)
[reskin] classification handed to the fit call: shape=save_area
[reskin] word match declined by the call: stunning-strike, contagion, pounce, composed:payoff:condition, charge-push, isolation, charge, disarm, thrown-burst, execute, delayed-brand, coating, answering-strike — the key word does not mean the mechanic here
[reskin] closest refused: action — "thrown-burst-seed" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: applies the Poisoned condition to every creature that fails, not just )
[reskin] authored row answers the GM: action — "Drone Command" was written for "commands lesser swarms", so it is NOT a free row and never competes for the free-row slot; the card ceiling still governs it
[reskin] seat authored the row: action — the call refused every template for no_fit ("applies the Poisoned condition to every creature that fails, not just ") and wrote an action instead: "Drone Command" -> Actions. *Constitution Saving Throw*: DC 17, each creature in a 20-foot Emanation originating from the shepherd. *Failure:* 36 (8
[reskin] authored row numbers: "Drone Command" — the call declared (unanswered) number(s) promised
[reskin] value check: "Drone Command (Recharge 5-6)" EV 57.2 vs floor 13.5 (one attack of 3) — dice 36 → 26 (scaled down to the ceiling); over the ceiling — gated Recharge 5-6
[reskin] signature authored: no template — the seat wrote it -> Actions/"Drone Command (Recharge 5-6)" ("The shepherd points and the fly-cloud answers, rolling as a single droning mass; each creature of its choice within the swarm must succeed on a Constitution sav [authored: the catalog held no shape for it]")
[reskin] signature idea (trait): "The swarm is the shepherd's senses and its reach: living flies crawl in a haze around it, and the shepherd can see, hear and speak through any fly within its aura — and any creature Poisoned there is pinpointed, its corrupted humors lit up like a beacon to the buzzing host." [trait/always/defense] [family: sentinel] — menu: phobia, faultless-tracker, noxious-aura, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, uncanny-sense, berserk, shielded-mind, relentless-pursuit, bound, guarded-stance, undead-fortitude, truth-aura, fear-aura, kill-denial, evasion (+ shelf: weapon-lodge)
[reskin] lead by this seat's own clause: trait — "zone" from the clause this seat serves, not the sheet's "command"
[reskin] composed candidates: none trait — the sentinel family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does defense; leading: bloodied-fury (always/defense), death-restoration (always/defense), uncanny-sense (always/defense)
[reskin] classification handed to the fit call: shape=save_area
[reskin] word match declined by the call: faultless-tracker, death-restoration, kill-denial — the key word does not mean the mechanic here
[reskin] free signature row: "Swarm Senses" — the trait seat cannot quote the GM, but the call names the element it expresses: "droning aura of affliction". Earns no clause credit; the homebrew path allows 1 and this is number 1
[reskin] signature template (trait): uncanny-sense -> Traits/"Swarm Senses" ("The shepherd can see, hear and speak through any fly within its aura, and Poison [verb: pinpoint:idea, pinpoints:idea, senses:idea]")
[reskin] sort: "a plague-bearing archon of flies" — not something a row can do (creature's kind and story, flavor)
[reskin] credit check: 1 request(s) — 0 yes, 0 part, 1 no
[reskin] credit check reopened: "commands lesser swarms" — "Drone Command" no longer answers it (the row stays); the call says the sheet does not do it: no ability to command or summon lesser swarms; Drone Command only damages and poisons creatures in an aura
[reskin] pick at the catch-up point: "commands lesser swarms" -> volley-order (partial) — placed as "Volley Order (2/Day)" (Bonus Actions)
[reskin] weapons answered: Blade = longsword; Aura of Corruption = none; Drone Command = none
[reskin] chassis nova: "Drone Command (Recharge 5-6)" — the defender-8-leader's own nova row (its "Signature Slot", renamed by the model); geometry, cap and rider lines below are its edits
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] immunities stamped for type: Celestial -> Charmed
[reskin] resistances derived: Radiant
[reskin] name-canon stands down: the path answered homebrew on "a plague-bearing archon of flies that co" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Swarm Senses" [trait/always/defense]
[reskin] lint: 0 findings
[reskin] audit sees the ask: 2 row(s) shown with the clause they were written for
[reskin] name check asked: 4 row(s) the model named: "Swarm Senses", "Blade", "Aura of Corruption", "Drone Command"
[reskin] name check: "Swarm Senses" promises sense — no mismatch the engine can confirm
[reskin] name check: "Blade" promises damage, says damage ("Blade", Slashing) — no mismatch the engine can confirm
[reskin] name check: "Aura of Corruption" promises damage, says damage ("Corruption", Poison) — no mismatch the engine can confirm
[reskin] name check: "Drone Command" promises other — no mismatch the engine can confirm
[reskin] element claim revoked: "Swarm Senses" claims "droning aura of affliction" but the audit judged that nothing in the row carries it; the name advertises nothing, so the row stands as decoration
[reskin] sameness: 1 of 1 free row(s) express nothing their rules carry — counted as decoration ("Swarm Senses")
[reskin] audit: [Swarm Senses: The trait keys off the Poisoned cond…f Poisoned creatures within 120 feet of itself."), Aura of Authority: The aura has no timing for when… from the shepherd, the shepherd and its allies"), Aura of Corruption: The name says 'Aura', but the …rruption. *Melee Attack Roll:* +10, reach 5 ft."), Drone Command (Recharge 5-6): Written for 'command…0-foot Emanation originating from the shepherd."), Volley Order (2/Day): The body's own row written f…take a Reaction to make one ranged attack roll.")]
[reskin] audit rename: "Swarm Senses" -> "Hive Awareness"
[reskin] audit rename: "Aura of Corruption" -> "Corrupting Slam"
[reskin] audit defect: Traits/"Aura of Authority" [print] medium open_ended — The aura has no timing for when a creature counts as inside it (turn start? any time?), so a GM cannot tell when the Advantage applies or lapses mid-turn. — State the timing explicitly, e.g. 'while inside the Emanation' evaluated at the moment of the roll. (about: "While in a 10-foot Emanation originating from the shepherd, the shepherd and its allies")
[reskin] audit defect: Actions/"Drone Command" [model-written] high undelivered — Written for 'commands lesser swarms', the entry commands no creature and references no swarms at all — it is only an area poison burst on enemy creatures. — Add clauses that grant or direct the shepherd's swarms (e.g. allies make attacks or move), not just damage. (about: "Drone Command (Recharge 5-6). *Constitution Saving Throw*: DC 17, each creature in a 20-foot Emanation originating from the shepherd.")
[reskin] audit defect: Bonus Actions/"Volley Order" [catalog] medium undelivered — The body's own row written for 'commands lesser swarms' references only generic allies and no swarm the statblock creates or names, so its swarm-command intent is undelivered. — Reference the shepherd's swarms explicitly or provide a swarm the shepherd commands. (about: "Each ally within 30 feet of the shepherd that can see or hear it can take a Reaction to make one ranged attack roll.")
[reskin] seed share: 0 of 2 signature row(s) came from a seed — the sameness metric
[reskin] signature tally: 2 seat(s) -> 2 shape(s) on the sheet · 0 expressed, 1 decoration, 1 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] done: "Humor Shepherd" — donor defender-8-leader, CR 13
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open; 1 not a row
[reskin] not statted: nothing listed
[harness] enrichment not run (0 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[judge] 1 request(s): 0 yes, 0 part, 1 no
[judge] "commands lesser swarms" — no — missing: command lesser swarms [engine: answered (Volley Order)]
[harness] replay identical to 12-humor-shepherd.json
```

---

## 13. Purple Worm — CR 15

**Input:** `name: Purple Worm | that swallowed a war-band's armoury`
**Donor:** brute-13 -> CR 15 (invented — no printed peer)
**Signature:** library

### Block
```
Purple Worm

Gargantuan Monstrosity, Unaligned

AC 18
Initiative -2 (8)

HP 247 (15d20 + 90)

Speed 50 ft., Burrow 50 ft.

MOD
SAVE
STR
28
+9
+9
INT
1
-5
-5
MOD
SAVE
DEX
7
-2
-2
WIS
8
-1
+4
MOD
SAVE
CON
22
+6
+11
CHA
4
-3
-3

Skills Athletics +14, Perception +4

Immunities Acid

Senses tremorsense 60 ft.; Passive Perception 14

Languages None

CR 15 (XP 13,000; PB +5)

Traits

Blood Scent. When the worm damages another creature, it can choose that creature as its quarry, replacing any earlier one. The worm knows the direction and distance to its quarry as long as the two of them are on the same plane of existence.

Tunneler. The worm can burrow through solid rock at half its Burrow Speed and leaves a 10-foot-diameter tunnel in its wake.

Actions

Multiattack. The worm makes one Bite attack and one Tail Stinger attack. It can replace one attack with a use of Gullet of the Deep.

Bite. Melee Attack Roll: +14, reach 10 ft. 22 (3d8 + 9) Piercing damage. If the target is a Large or smaller creature, it has the Grappled condition (escape DC 22), and it has the Restrained condition until the grapple ends.

Tail Stinger. Melee Attack Roll: +14, reach 10 ft. 16 (2d6 + 9) Piercing damage plus 35 (10d6) Poison damage.

Shrapnel Spray (Recharge 5-6). Constitution Saving Throw: DC 22, each creature in a 60-foot Cone. Failure: 66 (12d10) Acid damage, and the target has the Poisoned condition until the end of its next turn. Success: Half damage only.

Gullet of the Deep. Dexterity Saving Throw: DC 21, each creature in a 15-foot Emanation originating from the worm. Failure: The target is pulled up to 5 feet straight toward the worm.

Bonus Actions

Swallow. Strength Saving Throw: DC 21, one Large or smaller creature Grappled by the worm (it can have up to three creatures swallowed at a time). Failure: The target is swallowed by the worm, and the Grappled condition ends. A swallowed creature has the Blinded and Restrained conditions, has Total Cover against attacks and other effects outside the worm, and takes 17 (5d6) Acid damage at the start of each of the worm's turns.
If the worm takes 30 damage or more on a single turn from a creature inside it, the worm must succeed on a DC 21 Constitution saving throw at the end of that turn or regurgitate all swallowed creatures, each of which falls in a space within 5 feet of the worm and has the Prone condition. If the worm dies, any swallowed creature no longer has the Restrained condition and can escape from the corpse using 20 feet of movement, exiting Prone.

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
!! [ENRICHMENT] Failed to enrich Humor Shepherd: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 12 taken name(s) the recording carried
[path] twist — Purple Worm (is) — "Name field: Purple Worm" (code)
[route] brute-grappler type=Monstrosity mechanics=grapple, engulf — casts: the call reads no worked magic here | hold_shape: contain on the GM's own words "swallowed" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-grappler: ✓ ("swallowed") | brute-grappler: no line key in the words — the model's read of its quote
[concept] name: "Purple Worm" — the Name field, beside a description; the field is the fact, the call is not asked
[concept] resolve: archetype=brute type=Monstrosity typeFrom=the route call themes=subterranean/devouring mind=bestial style=grappler energy=Acid mix=both identity=✓ lore=✓
[concept] name: provided "Purple Worm"
[concept] mechanics: grapple, engulf
[concept] signature elements: a gullet packed with swallowed armoury — steel, powder and blades [body] | breaching up through the ground to swallow formations whole [behavior] | venting caustic, shrapnel-laced bile when its gut is struck [behavior]
[concept] identity: A purple worm grown bloated and half-armoured from the war-band it swallowed whole, its gut a grinding mill of splintered steel and unspent munitions that it vents as a scalding spray of chewed iron and caustic bile. It opens by breaching up through the ground beneath the thickest formation, seeking the largest cluster of metal to swallow, then coils and clamps onto a victim to drag them down its gullet while its hide-rupturing shrapnel burst punishes anyone who crowds it. Bred on armouries rather than livestock, it does not distinguish food from foe and fights to the death, burrowing after the loudest and brightest target as though compelled to complete the meal it started.
[concept] lore: The worm that swallowed a war-band's armoury was an ordinary purple worm until an entire column — its wagons, powder, and blades — was ordered down its throat by a desperate retreat, and ever since it digs up battlefields and armouries, hungry for the taste of forged iron and the noise of a full quiver.
[reskin] print canon route: the Purple Worm's body outranks the grappler seat — no verb in the words names it; the plain brute line
[reskin] nova capped: "Area Nova" 71 → 66 (the chassis nova obeys the cap: 66 at CR 15)
[reskin] print canon defenses: HP 264 -> 247, AC 18 -> 18 — the Purple Worm's at its own CR (a kobold sat at 21 HP where print is 7, critic form-ten 2026-10-01)
[reskin] print canon array: STR 28, DEX 7, CON 22, INT 1, WIS 8, CHA 4 — the Purple Worm's at its own CR; attack +11 -> +14, DC 21 (print's)
[reskin] donor: brute-13 -> CR 15 (invented — no printed peer)
[reskin] seats: action <- "breaching up through the ground to swallow formations whole" | trait <- "a gullet packed with swallowed armoury — steel, powder and blades"
[reskin] [path] decides: twist on the Purple Worm (the matcher agrees)
[reskin] print canon: "Purple Worm — that swallowed a war-band's armoury" heads on the Purple Worm — print's rows ride along; the seat stays
[reskin] ranged row off: Ranged Attack — this body is not a thrower, a caster, artillery, or a giant, and the concept claims no ranged mode (print: a claw-and-bite body has no ranged row)
[reskin] class kit: none — the twist path takes no class kit
[reskin] inline by rule: "the worm" — the call answered "the worm" (kind), which the name does not support
[reskin] inline form: "the worm" — the model's own reading of the name
[reskin] save dc derived: DC 18 -> 22 (8 + PB 5 + the sheet's best 9) — no stat on the sheet reached it
[reskin] the sheet's declared ask: swallow — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "Purple Worm —" -> has (descriptive), head | "swallowed a war-band's armoury" -> has (mechanical) [asked: save_area] [askMechanic: breath]
[reskin] open asks handed to the idea call: "swallowed a war-band's armoury" [breath]
[reskin] idea anchored: action — "The worm erupts from the ground beneath a cluster of foes, its maw gap" answers the GM's "swallowed a war-band's armoury"
[reskin] idea unanchored: trait — "The worm's gut is a grinding mill of splintered steel and unspent powd" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 30 of 30 answered; not true of this body: shield-bash, herd, drain, shell-withdraw, rally, heated-body, false-appearance, absorption, resonant-body, adhesive, spider-climb, aberrant-ground, web-walker, energy-aura, noxious-aura, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, hook-rider, life-drain
[reskin] pick: "swallowed a war-band's armoury" — none (none); not acted on: no template — missing: the worm having swallowed a war-band's armoury — ingested gear/objects, not a creature-swallow or an
[reskin] menu: taste stands down — action answers the GM's "swallowed a war-band's armoury", so role and style do not filter the menu (legality still does); 16 template(s) offered
[reskin] menu pruned: action — thrown-burst-seed (the sheet cannot render them)
[reskin] signature idea (action): "The worm erupts from the ground beneath a cluster of foes, its maw gaping wide. Each creature within a short emanation must succeed on a Dexterity saving throw or be pulled into its gullet — the worm swallows the whole formation in a single gulp, leaving the battlefield suddenly empty where a shield wall stood." [action/save/movement] [family: drag] — menu: swallow, condition-payoff, burrow-ambush, escalating-dread, terror-pulse, push-prone, exploiter, execute, lure, pull-through, pacify, slow-bolt, sensory-strike, disarm, curse-debt, reveal (+ shelf: delayed-brand, second-wind, aggro-curse, self-invisibility, focus, coating, patient-defense, lay-on-hands, feint-slip, answering-strike, riposte, contagion, stunning-strike, charge-push, pounce, charge, isolation)
[reskin] composed candidates: none action — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — swallow: swallow
[reskin] menu ordered by the idea's stamps: action — idea fires save/does movement; leading: swallow (save/condition), pull-through (save/movement), slow-bolt (save/movement)
[reskin] keys would have bound: action — swallow (swallow, swallows, swallowed)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=save_area
[reskin] word match declined by the call: swallow, pull-through, disarm, burrow-ambush — the key word does not mean the mechanic here
[reskin] closest refused: action — "pull-through" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: pulls a cluster of creatures into the creature's own space and holds t)
[reskin] authored row answers the GM: action — "Gullet of the Deep" was written for "swallowed a war-band's armoury", so it is NOT a free row and never competes for the free-row slot; the card ceiling still governs it
[reskin] seat authored the row: action — the call refused every template for no_fit ("pulls a cluster of creatures into the creature's own space and holds t") and wrote an action instead: "Gullet of the Deep" -> Actions. *Dexterity Saving Throw*: DC 21, each creature in a 15-foot Emanation originating from the worm. *Failure:* The target i
[reskin] authored row numbers: "Gullet of the Deep" — the call declared (unanswered) number(s) promised
[reskin] seat takes its clause: "Gullet of the Deep" is HANDED "swallowed a war-band's armoury" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature authored: no template — the seat wrote it -> Actions/"Gullet of the Deep" ("The worm erupts from the ground beneath a cluster of foes, its maw gaping wide. Each creature within a short emanation must succeed on a Dexterity saving throw  [authored: the catalog held no shape for it]")
[reskin] signature idea (trait): "The worm's gut is a grinding mill of splintered steel and unspent powder, and it can taste forged iron on the air. It always knows the direction and distance to the nearest creature wearing or carrying metal, and can burrow toward that target without needing to surface for breath or bearing." [trait/always/movement] [family: breach] — menu: phobia, terrain-walk, faultless-tracker, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, uncanny-sense, earth-glide, tunneler, berserk, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura, death-burst, kill-denial (+ shelf: bloodied-burst, weapon-lodge)
[reskin] lead by this seat's own clause: trait — "breath" from the clause this seat serves, not the sheet's "swallow"
[reskin] composed candidates: none trait — the breach family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does movement; leading: terrain-walk (always/movement), earth-glide (always/movement), tunneler (always/movement)
[reskin] keys would have bound: trait — tunneler (worm)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=save_area
[reskin] word match declined by the call: earth-glide, tunneler, bound, relentless-pursuit, uncanny-sense — the key word does not mean the mechanic here
[reskin] free signature row: "Scent of Iron" — the trait seat cannot quote the GM, but the call names the element it expresses: "a gullet packed with swallowed armoury — steel, powder and blades". Earns no clause credit; the twist/class path allows 1 and this is number 1
[reskin] signature template (trait): faultless-tracker -> Traits/"Scent of Iron" ("The worm's gut tastes forged iron on the air and it always knows the direction a [verb: always knows:idea]")
[reskin] credit check: 1 request(s) — 0 yes, 1 part, 0 no
[reskin] weapons answered: Bite = none; Shrapnel Spray = none; Pit Draught = none
[reskin] chassis nova: "Shrapnel Spray (Recharge 5-6)" — the brute-13's own nova row (its "Area Nova", renamed by the model); geometry, cap and rider lines below are its edits
[reskin] print canon speed: 40 ft. -> 50 ft. — the Purple Worm's walk; the concept's other modes stay
[reskin] print canon speed: Burrow -> 50 ft. — the Purple Worm's own
[reskin] print canon row: Actions/Tail Stinger — the Purple Worm's second melee row, beside the chassis's
[reskin] print canon multiattack: "the worm makes one Bite attack and one Tail Stinger attack." — the Purple Worm's own
[reskin] languages held: None stands — INT 1 on a Monstrosity speaks nothing, whatever the mind read said
[reskin] element immunity: Acid — the call read this creature's energy as Acid and print gives a body of its element immunity to it (Winter Wolf, Hell Hound, Remorhaz: 8 of 8 immune, 0 resistant); its melee rows stay physical
[reskin] element immunity: Acid (merged into the header write)
[reskin] immunities stamped for type: Monstrosity -> Acid
[reskin] print canon saves: proficient in CON, WIS — the Purple Worm's own set, at this sheet's stats and PB 5 (changed STR, WIS)
[reskin] print canon trait: Tunneler — "Purple Worm — that swallowed a war-band's armoury" is the Purple Worm (print's own row)
[reskin] print canon: the twist KEEPS its area attack — Actions/"Shrapnel Spray (Recharge 5-6)" is the chassis's nova under the name the model gave it (its "Area Nova"); the Purple Worm prints no nova of its own and the GM typed it by name with a twist
[reskin] print canon row: Bonus Actions/Swallow — the Purple Worm's own
[reskin] vulnerability rejected — "Thunder" has no warrant in the concept's own text (print's default is none)
[reskin] multiattack replacement clause: It can replace one attack with a use of Gullet of the Deep.
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Scent of Iron" [trait/always/condition]
[reskin] typed change asked: 0 kept, 0 refused
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] name check asked: 3 row(s) the model named: "Shrapnel Spray", "Gullet of the Deep", "Scent of Iron"
[reskin] name check: "Shrapnel Spray" promises damage, says damage ("Shrapnel", Piercing) — no mismatch the engine can confirm
[reskin] name check: "Gullet of the Deep" promises movement — no mismatch the engine can confirm
[reskin] name check: "Scent of Iron" promises sense — no mismatch the engine can confirm
[reskin] element expressed: Scent of Iron carries "a gullet packed with swallowed armoury — steel, powder and blades" — "When the worm damages another creature, it can choose that creature as its quarr"
[reskin] audit: [Scent of Iron: The trait is named for a gullet pac… two of them are on the same plane of existence"), Scent of Iron: A tracker that reports exact distan… two of them are on the same plane of existence"), Gullet of the Deep: A 5-foot pull into the worm's …rained condition until the end of its next turn"), Gullet of the Deep: A 15-foot emanation is barely …n a 15-foot Emanation originating from the worm")]
[reskin] audit rename: "Scent of Iron" -> "Blood Scent"
[reskin] audit defect: Actions/"Gullet of the Deep" [model-written] medium undelivered — A 5-foot pull into the worm's own space gets the target nothing it did not already have, since the Bite grapple already restrains it in reach, and Restrained for one turn with a save each round is a nuisance rather than the gullet threat the name and the ask promise. — Give the pull teeth: drag the target into a position the Swallow can then act on, or have the gullet itself harm what it takes in. (about: "The target is pulled up to 5 feet straight toward the worm, and the target has the Restrained condition until the end of its next turn")
[reskin] audit defect: Actions/"Gullet of the Deep" [model-written] medium other — A 15-foot emanation is barely larger than the worm's body and its own reach, so a suction maw that must cover the worm's own space will nearly always catch creatures already in the Bite, making it a poor fit for the fiction of swallowing a war-band whole. — Widen the suction so it reads as drawing in prey ahead of the maw, not merely what is already in its jaws. (about: "each creature in a 15-foot Emanation originating from the worm")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path twist
[reskin] one mechanic, at most twice: "Gullet of the Deep" drops its Restrained rider — 3 rows imposed it and print has none with three; the row, its damage and its name all stay
[reskin] escape dc: Bite → DC 22 (8 + PB + STR; a late row wore another number)
[reskin] done: "Purple Worm" — donor brute-13, CR 15
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] not statted: 1 listed — "swallowed a war-band's armoury" (part)
[harness] enrichment not run (1 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[judge] 1 request(s): 0 yes, 0 part, 1 no
[judge] "swallowed a war-band's armoury" — no — missing: swallowed armoury; it only swallows creatures, with no armoury inside [engine: answered (Gullet of the Deep)]
[harness] replay identical to 13-purple-worm.json
```

---

## 14. Rimewake Colossus — CR 15

**Input:** `a glacier's heart given legs, trailing a wake of killing cold`
**Donor:** brute-9-juggernaut -> CR 15
**Signature:** library

### Block
```
Rimewake Colossus
Huge elemental, unaligned
Armor Class

16 (natural armor)

Hit Points: 

210 (20d12 + 80)

Speed: 

30 ft.

STR	DEX	CON	INT	WIS	CHA


22 (+6)

	

8 (-1)

	

19 (+4)

	

6 (-2)

	

10 (+0)

	

20 (+5)

Skills: 

Athletics +11, Perception +5

Saving Throws: 

STR +11, CON +9

Damage Immunities: 

cold, poison

Condition Immunities: 

exhaustion, poisoned

Senses: 

tremorsense 60 ft., passive Perception 15

Languages: 

None

Challenge

15 (13,000 XP)

Proficiency Bonus:

+5

Cold Absorption.Whenever the colossus is subjected to cold damage, it takes no damage and instead regains a number of hit points equal to the cold damage dealt.
Siege Monster.The colossus deals double damage to objects and structures.
Glacial Wake.The ground in a 10-foot radius originating from the colossus is Difficult Terrain.

Actions
Multiattack: The colossus makes two Ice-Hauled Leg attacks.
Ice-Hauled Leg: Melee Weapon Attack: +11 to hit, reach 10 ft., one target. Hit: 15 (2d8 + 6) bludgeoning damage plus 10 (3d6) cold damage.
Killing Cold (Recharge 5-6): Each creature in a 30-foot cone must make a DC 18 Constitution saving throw, taking 66 (12d10) cold damage on a failed save, or half as much damage on a successful one. On a failed save, the target is also knocked prone.
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Purple Worm: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 0 taken name(s) the recording carried
[path] homebrew — "a glacier's heart given legs, trailing a wake of killing cold" (call)
[route] brute-juggernaut type=Elemental mechanics=aura — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-juggernaut: ✓ ("a glacier's heart given legs") | brute-juggernaut: no line key in the words — the model's read of its quote
[concept] resolve: archetype=brute type=Elemental typeFrom=the route call themes=elemental/grave mind=mindless style=juggernaut energy=Cold mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: aura
[concept] signature elements: the killing-cold wake that trails behind it [aura] | a glacier's heart of core blue ice [body] | a slow, unstoppable, refusing-to-turn gait [behavior]
[concept] identity: The glacier's heart opens by simply walking into the thickest press of foes, its killing-cold wake freezing the ground beneath and behind it into a slick, splintering field. Every round it drives forward on its ice-hauled legs, shouldering through and over what it broke, its breath and stride bleeding Cold into everything it touches while its wake gnaws at anyone who follows or flees across it. It never retreats and never hurries: a tenth-millennium of ice has no fear, only mass and patience, and it will grind a foe flat as long as the foe stays near it.
[concept] lore: In the oldest deep of a living glacier, cold and pressure pressed a heart of blue ice into shape and gave it legs, and now it walks toward warmth to freeze it back into the shelf it came from.
[reskin] nova capped: "Area Nova" 71 → 66 (the chassis nova obeys the cap: 66 at CR 15)
[reskin] mind tier held: INT stays 6 against "feeble" — the call read this creature as mindless, and the card's 6 is already that dim
[reskin] mind tier held: WIS stays 10 against "ordinary" — the card's 10 is already ordinary
[reskin] mind tier: CHA 4 -> 20 — the call read this creature as formidable at CR 15
[reskin] donor: brute-9-juggernaut -> CR 15
[reskin] seats: action <- "a slow, unstoppable, refusing-to-turn gait" | trait <- "the killing-cold wake that trails behind it"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] name_element answered: Rimewake Colossus = literal; Ice-Hauled Leg = literal; Killing Cold = literal
[reskin] repair round 1: 1 defect(s) — no damage type for "Killing Cold"
[reskin] name_element answered: Rimewake Colossus = literal; Ice-Hauled Leg = literal; Killing Cold = literal
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the colossus" — the call's own answer (kind), built from the name
[reskin] inline form: "the colossus" — the model's own reading of the name
[reskin] the sheet's declared ask: zone — the route call's one answer for the whole concept
[reskin] alignment by mind: "Neutral" -> Unaligned — a Elemental the call reads as mindless at INT 6 holds no ethics (owner's ruling, 2026-11-15)
[reskin] lacks asked: nothing taken away
[reskin] the clause is its own quote: trigger "at_will" stands on "a glacier's heart given legs" — the call offered no separate quote and needs none (1b)
[reskin] the clause is its own quote: limit "at_will" stands on "a glacier's heart given legs" — the call offered no separate quote and needs none (1b)
[reskin] the clause is its own quote: trigger "at_will" stands on "trailing a wake of killing cold" — the call offered no separate quote and needs none (1b)
[reskin] the clause is its own quote: limit "at_will" stands on "trailing a wake of killing cold" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "a glacier's heart given legs" -> has (mechanical) [asked: at_will/at_will/attack] | "trailing a wake of killing cold" -> has (mechanical) [asked: at_will/at_will] [askMechanic: zone]
[reskin] open asks handed to the idea call: "a glacier's heart given legs" · "trailing a wake of killing cold" [zone]
[reskin] idea anchored: action — "The colossus's stride leaves a wake of grinding glacial ice that cling" answers the GM's "trailing a wake of killing cold"
[reskin] idea unanchored: trait — "A glacier's heart of core blue ice pulses cold through the colossus's " names none of the 2 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 29 of 29 answered; not true of this body: shield-bash, herd, drain, shell-withdraw, rally, coating, heated-body, false-appearance, bloodied-burst, resonant-body, adhesive, spider-climb, faultless-tracker, web-walker, noxious-aura, uncanny-sense, marking-light, relic-object, warded-mending, mimicry, gaze-aura, death-burst, kill-denial, hook-rider, life-drain
[reskin] pick: "a glacier's heart given legs" — none (none); not acted on: no template — missing: flavor describing the monster's body and origin; no template provides that
[reskin] pick: "trailing a wake of killing cold" — none (none); not acted on: no template — missing: Killing Cold is already on the sheet as a cone attack, not a trailing wake; no template creates a mo
[reskin] menu: taste stands down — action answers the GM's "trailing a wake of killing cold", so role and style do not filter the menu (legality still does); 18 template(s) offered
[reskin] menu pruned: action — push-prone, thrown-burst-seed (the sheet cannot render them)
[reskin] signature idea (action): "The colossus's stride leaves a wake of grinding glacial ice that clings to the ground behind it. The first time each creature enters that wake on its turn or starts its turn there, it must succeed on a Strength saving throw or have its Speed halved and be unable to take the Dash action until the end of its next turn as the slick, splintering ground drags at its feet." [trait/start_of_turn/movement] [family: zone] — menu: phobia, terrain-walk, aberrant-ground, energy-aura, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura, evasion, guarded-stance, assassinate (+ shelf: condition-payoff, escalating-dread, terror-pulse, exploiter, execute, lure, pacify, slow-bolt, sensory-strike, disarm, delayed-brand, curse-debt, reveal, second-wind, aggro-curse, self-invisibility, focus, patient-defense, lay-on-hands, feint-slip, answering-strike, riposte, stunning-strike, charge-push, pounce, isolation, charge)
[reskin] composed candidates on the menu: action — composed:zone:terrain (the zone family's options, built before the call looks)
[reskin] declared mechanic leads the menu: action — zone: aberrant-ground, energy-aura
[reskin] menu ordered by the idea's stamps: action — idea fires start_of_turn/does movement; leading: aberrant-ground (always/movement), energy-aura (start_of_turn/damage), composed:zone:terrain (start_of_turn/movement)
[reskin] keys would have bound: action — aberrant-ground, terrain-walk, execute, slow-bolt (wake, glacier, kill, cold)
[reskin] classification handed to the fit call: mechanic=aura shape=attack when=at_will often=at_will
[reskin] word match declined by the call: energy-aura, aberrant-ground, slow-bolt — the key word does not mean the mechanic here
[reskin] row composed from the family's own options: action — composed:zone:terrain: the call picked it off the menu (what no printed template did: unstated)
[reskin] free signature row: action — "composed:zone:terrain" quotes nothing the GM typed and matches no key-table verb, but the call names the element it expresses: "the killing-cold wake that trails behind it" — a receipt the trait seat can produce. Earns no clause credit; the homebrew path allows 1 and this is number 1
[reskin] signature template: composed:zone:terrain -> Traits/"Glacial Wake" ("The colossus's stride leaves a wake of grinding glacial ice that clings to the g [shape fit, no verb match]")
[reskin] signature idea (trait): "A glacier's heart of core blue ice pulses cold through the colossus's body. While the colossus is not Bloodied, its Ice-Hauled Leg attacks each deal extra Cold damage; after it is Bloodied, the leaking cold freezes the air around it, and the ground within its reach counts as difficult terrain for other creatures." [trait/always/damage] [family: zone] — menu: phobia, terrain-walk, aberrant-ground, energy-aura, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura, assassinate (+ shelf: absorption, weapon-lodge)
[reskin] composed candidates on the menu: trait — composed:zone:damage (the zone family's options, built before the call looks)
[reskin] declared mechanic leads the menu: trait — zone: aberrant-ground, energy-aura
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does damage; leading: aberrant-ground (always/movement), energy-aura (start_of_turn/damage), blood-frenzy (always/damage)
[reskin] keys would have bound: trait — aberrant-ground, terrain-walk (wake, glacier)
[reskin] classification handed to the fit call: mechanic=aura shape=attack when=at_will often=at_will
[reskin] word match declined by the call: blood-frenzy, pack-tactics, assassinate, composed:zone:damage — the key word does not mean the mechanic here
[reskin] closest refused: trait — "energy-aura" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: a cold aura that switches on a bloodied threshold: bonus Cold damage o)
[reskin] seat answered, but: the call said "A glacier's heart of core blue ice pulses cold through the colossus's body. While the colossus is not Bloodied, its Ice-" is carried by "Core Pulse", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("a cold aura that switches on a bloodied threshold: bonus Cold damage o") and wrote a trait instead: "Core Pulse" -> Traits. While the colossus is not Bloodied, its Ice-Hauled Leg attacks each deal an extra 13 (3d8) Cold damage; after it is Bloo
[reskin] authored row numbers: "Core Pulse" — the call declared 1 number(s) promised
[reskin] trait ceiling: "Core Pulse" does not ship — 4 traits already, and print's ceiling for a material body is 4
[reskin] sort: "a glacier's heart given legs" — not something a row can do (flavor description of its nature)
[reskin] sort: "trailing a wake of killing cold" — needs a row (trailing cold wake effect not implemented)
[reskin] repair: 1 clause(s) with no row — "trailing a wake of killing cold"; one targeted call with the sheet as context
[reskin] repair answer: attacks 0, saves 0, traits 0, reactions 0, answered [{"clause":"trailing a wake of killing cold","row":"Glacial Wake"}], unplaced []
[reskin] clause already answered: "trailing a wake of killing cold" is carried by "Glacial Wake" in different words — the call read the sheet and declined to answer it twice
[reskin] repair: the answer held no rows — the clauses stay unplaced
[reskin] weapons answered: Ice-Hauled Leg = none; Killing Cold = none; Grinding Wake = none
[reskin] chassis nova: "Killing Cold (Recharge 5-6)" — the brute-9-juggernaut's own nova row (its "Area Nova", renamed by the model); geometry, cap and rider lines below are its edits
[reskin] trait stripped: Traits/Immutable Form — a golem's trait on a Elemental
[reskin] defenses by material: an ice body is vulnerable to Fire and never resists, absorbs, or ignores it (named by the call's own material field) — the resistance is withheld; the vulnerability is the GM's to type (the Frostmaw carried a Fire vulnerability nobody typed — the critic's second species read)
[reskin] absorption re-keyed: Acid -> Cold (the donor organ obeys the concept energy)
[reskin] element immunity: Cold — the call read this creature's energy as Cold and print gives a body of its element immunity to it (Winter Wolf, Hell Hound, Remorhaz: 8 of 8 immune, 0 resistant); its melee rows stay physical
[reskin] element immunity: Cold (merged into the header write)
[reskin] immunities stamped for type: Elemental -> Cold, Poison; Exhaustion, Poisoned
[reskin] name-canon stands down: the path answered homebrew on "a glacier's heart given legs, trailing a" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] typed row kept over the budget: Traits/"Glacial Wake" stays — it was written for the typed clause "trailing a wake of killing cold", and the budget limits only rows the engine invents
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Glacial Wake" [no template]
[reskin] asked but unanswered: "a glacier's heart given legs" asked for at_will/at_will and no row binds the clause
[reskin] ask vs row ok: "trailing a wake of killing cold" -> "Glacial Wake" — trigger at_will, limit at_will
[reskin] lint fixed: prone-duration — the lint's own deterministic surgery, applied before the gate reads the sheet
[reskin] lint: 0 findings
[reskin] name check asked: 3 row(s) the model named: "Glacial Wake", "Ice-Hauled Leg", "Killing Cold"
[reskin] name check: "Glacial Wake" promises movement — no mismatch the engine can confirm
[reskin] name check: "Ice-Hauled Leg" promises damage, says damage ("Leg", Bludgeoning) — no mismatch the engine can confirm
[reskin] name check: "Killing Cold" promises damage, says damage ("Killing", Cold) — no mismatch the engine can confirm
audit finding below confidence gate: Killing Cold A 30-foot Cone of cold that flattens targets with Prone reads as a blast of freezing wind, yet Prone is a knockdown and the name promises only cold; nothing in the text describes the force that throws creatures down.
[reskin] audit: [Glacial Wake: The colossus has no effect that crea…inating from the colossus is Difficult Terrain."), Glacial Wake: A 10-foot Difficult Terrain aura imp…gh ground bites. (about: "is Difficult Terrain.")]
[reskin] audit defect: Traits/"Glacial Wake" [model-written] medium misnamed — The colossus has no effect that creates or leaves behind a wake; the Difficult Terrain snaps to its own 10-foot aura and moves with it rather than trailing behind, so the trait does not render a wake at all. — Either make the difficult terrain persist in spaces the colossus has left, or rename and reframe the trait as a static aura so its text matches its name. (about: "The ground in a 10-foot Emanation originating from the colossus is Difficult Terrain.")
[reskin] audit defect: Traits/"Glacial Wake" [model-written] medium weak — A 10-foot Difficult Terrain aura imposes no damage, no condition, and no real cost on a creature that can simply walk out of it, so the 'killing cold' of the block's own ask never lands on anyone. — Give the wake a cold payload or a slowing/Chilled effect on creatures inside it so the passed-through ground bites. (about: "is Difficult Terrain.")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] done: "Rimewake Colossus" — donor brute-9-juggernaut, CR 15
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open; 1 not a row
[reskin] not statted: nothing listed
[reskin] 2014 conversion: one lint-gated call — both printings saved
!! [ENRICHMENT] Failed to enrich Rimewake Colossus: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] enrichment not run (3 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[judge] 1 request(s): 0 yes, 1 part, 0 no
[judge] "trailing a wake of killing cold" — part (Glacial Wake) — missing: the wake only causes difficult terrain, not killing cold [engine: answered (Glacial Wake)]
[harness] replay identical to 14-rimewake-colossus.json
```

---

## 15. Adult Red Dragon — CR 17

**Input:** `name: Adult Red Dragon | blind in one eye from an old lance`
**Donor:** dragon-15 -> CR 17
**Signature:** library

### Block
```
Adult Red Dragon
Huge dragon, chaotic evil
Armor Class

19 (natural armor)

Hit Points: 

256 (19d12 + 133)

Speed: 

40 ft., fly 80 ft., climb 40 ft.

STR	DEX	CON	INT	WIS	CHA


27 (+8)

	

10 (+0)

	

25 (+7)

	

16 (+3)

	

13 (+1)

	

23 (+6)

Skills: 

Perception +13, Stealth +6

Saving Throws: 

DEX +6, WIS +7

Damage Immunities: 

fire

Senses: 

blindsight 60 ft., darkvision 120 ft., passive Perception 23

Languages: 

Common, Draconic

Challenge

17 (18,000 XP)

Proficiency Bonus:

+6

Legendary Resistance (3/Day).If the dragon fails a saving throw, it can choose to succeed instead.
Sight Weakness.The dragon has disadvantage on Wisdom (Perception) checks that rely on sight.
The Fastest Thing (Reaction).When a creature the dragon can see moves, the dragon turns its head and fixes that creature with its gaze, imposing disadvantage on that creature's next attack roll against the dragon before the end of that creature's turn.

Actions
Multiattack: The dragon makes three Rend attacks. It can replace one attack with a use of Spellcasting to cast Scorching Ray.
Rend: Melee Weapon Attack: +14 to hit, reach 10 ft., one target. Hit: 13 (1d10 + 8) slashing damage plus 5 (2d4) fire damage.
Spellcasting: The dragon casts one of the following spells, requiring no Material components and using Charisma as the spellcasting ability (spell save DC 20, +12 to hit with spell attacks): - At will: Command, Detect Magic, Scorching Ray
1/day each: Fireball
Fire Breath (Recharge 5-6): Each creature in a 60-foot cone must make a DC 21 Dexterity saving throw, taking 59 (17d6) fire damage on a failed save, or half as much damage on a successful one.
Legendary Actions

The dragon can take 3 legendary actions, choosing from the options below. Only one legendary action option can be used at a time and only at the end of another creature's turn. The dragon regains spent legendary actions at the start of its turn.

Commanding Presence: The dragon uses Spellcasting to cast Command (level 2 version). The dragon can't take this action again until the start of its next turn.
Fiery Rays: The dragon uses Spellcasting to cast Scorching Ray. The dragon can't take this action again until the start of its next turn.
Pounce: The dragon moves up to half its Speed, and it makes one Rend attack.
```

### Trace
```
[harness] restored 14 taken name(s) the recording carried
[path] twist — Adult Red Dragon (is) — "Name field: Adult Red Dragon" (code)
[route] dragon type=Dragon mechanics=breath — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | dragon: ✓ ("Adult Red Dragon") | dragon: key "dragon" (class body)
[concept] name: "Adult Red Dragon" — the Name field, beside a description; the field is the fact, the call is not asked
[concept] hints: dragon→body ✓ ("Adult Red Dragon")
[concept] resolve: archetype=dragon type=Dragon typeFrom=the route call themes=draconic/terror mind=sapient style=— energy=Fire mix=both identity=✓ lore=✓
[concept] name: provided "Adult Red Dragon"
[concept] mechanics: breath
[concept] signature elements: blind in one eye from an old lance [body] | burning breath strafing run [behavior] | the scarred blind side it guards [aura]
[concept] identity: An Adult Red Dragon whose depth perception died with its left eye, so it fights from a measured, half-blind patience: it opens with a low strafing breath-run aimed by sound and heat, always keeping the scarred side toward cover and never toward the party. Once the ground is burning it lands to fight in a blade of fire and claw, turning its head to keep the good eye on the fastest threat and punishing anyone who tries to slip through its blind side. Wounded, it does not flee — it climbs into the air and circles back to burn the retreat, raging at those who exploit the eye it lost to a lance.
[concept] lore: Lamed by a mortal knight's lance in a war it won anyway, this red dragon has made the scorched valley its hoard-throne and takes brutal, deliberate revenge on anything that comes at it from the side it cannot see.
[reskin] body type: dragon — the body outranks the role (recorded: dragon)
[reskin] nova capped: "Breath Weapon" 72 → 66 (the chassis nova obeys the cap: 66 at CR 17)
[reskin] print canon defenses: HP 256 -> 256, AC 20 -> 19 — the Adult Red Dragon's at its own CR (a kobold sat at 21 HP where print is 7, critic form-ten 2026-10-01)
[reskin] print canon array: STR 27, DEX 10, CON 25, INT 16, WIS 13, CHA 23 — the Adult Red Dragon's at its own CR; attack +12 -> +14, DC 21 (print's)
[reskin] donor: dragon-15 -> CR 17
[reskin] seats: action <- "burning breath strafing run" | trait <- "blind in one eye from an old lance"
[reskin] [path] decides: twist on the Adult Red Dragon (the matcher agrees)
[reskin] print canon: "Adult Red Dragon — blind in one eye from an old lance" heads on the Adult Red Dragon — print's rows ride along; the seat stays
[reskin] name_element answered: Scorching Strafe = literal
[reskin] class kit: none — the twist path takes no class kit
[reskin] inline by rule: "the dragon" — the call answered "the red dragon" (kind), which the name does not support
[reskin] inline on stamped rows: "the red dragon" -> "the dragon" on 0 rows — they were written before the name's form was settled
[reskin] inline form: "the red dragon" — the model's own reading of the name
[reskin] spell DC coherence: DC 19 -> 20 off Charisma 23 (print's array stays)
[reskin] save dc derived: DC 19 -> 20 (8 + PB 6 + Charisma's 6) — no stat on the sheet reached it
[reskin] the sheet's declared ask: none — the route call named no mechanic
[reskin] lacks asked: "blind in one eye"
[reskin] clauses: "Adult Red Dragon — blind in one eye from an old lance" -> LACKS (mechanical)
[reskin] open asks handed to the idea call: "Adult Red Dragon — blind in one eye from an old lance"
[reskin] idea anchored: action — "The dragon turns its ruined eye socket toward a creature it can hear b" answers the GM's "Adult Red Dragon — blind in one eye from an old lance"
[reskin] idea unanchored: trait — "The dragon's one good eye never leaves the fastest thing in the room. " names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 34 of 34 answered; not true of this body: snare, seal, shield-bash, herd, drain, shell-withdraw, rally, coating, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, noxious-aura, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, blurred-form, death-burst, hook-rider, life-drain
[reskin] pick: "Adult Red Dragon — blind in one eye from an old lance" — none (none); not acted on: no template — missing: a blinded eye / impaired sight is a narrative flaw; no template grants a sensory disability or its m
[reskin] menu: taste stands down — action answers the GM's "Adult Red Dragon — blind in one eye from an old lance", so role and style do not filter the menu (legality still does); 4 template(s) offered
[reskin] menu pruned: action — escalating-dread, terror-pulse, push-prone, thrown-burst-seed, exploiter, pacify, slow-bolt, sensory-strike, disarm, curse-debt, reveal, delayed-brand, aggro-curse, self-invisibility, focus, feint-slip (the sheet cannot render them)
[reskin] signature idea (action): "The dragon turns its ruined eye socket toward a creature it can hear but not see, and the scarred hollow flares with the heat of its furnace-heart. Each creature in a cone from that side must succeed on a Constitution saving throw or have the Blinded condition until the end of its next turn as the blast of furnace-light sears its vision." [action/save/condition] [family: nova] — menu: condition-payoff, execute, throw-retrieve, lure (+ shelf: lay-on-hands, second-wind, patient-defense, answering-strike, riposte, contagion, stunning-strike, charge-push, pounce, charge, isolation)
[reskin] composed candidates: none action — the nova family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: lure (save/condition), condition-payoff (save/damage), execute (save/damage)
[reskin] keys would have bound: action — throw-retrieve, charge (lance)
[reskin] classification handed to the fit call: mechanic=breath
[reskin] word match declined by the call: lure, execute, throw-retrieve — the key word does not mean the mechanic here
[reskin] free signature row: action — "condition-payoff" quotes nothing the GM typed and matches no key-table verb, but the call names the element it expresses: "blind in one eye from an old lance" — a receipt the trait seat can produce. Earns no clause credit; the twist/class path allows 1 and this is number 1
[reskin] seat takes its clause: "Furnace Glare (Recharge 5-6)" is HANDED "Adult Red Dragon — blind in one eye from an old lance" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature template: condition-payoff -> Actions/"Furnace Glare (Recharge 5-6)" ("the scarred hollow flares with the heat of its furnace-heart, each creature in a [shape fit, no verb match]")
[reskin] signature idea (trait): "The dragon's one good eye never leaves the fastest thing in the room. When a creature it can see moves, the dragon can use its reaction to turn its head and fix that creature with its gaze, imposing disadvantage on the creature's next attack roll against the dragon before the end of that creature's turn." [trait/always/condition] [family: mark] — menu: phobia, energy-aura, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, uncanny-sense, berserk, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura, kill-denial (+ shelf: heated-body, weapon-lodge)
[reskin] composed candidates: none trait — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does condition; leading: phobia (always/condition), berserk (always/condition), kill-denial (always/condition)
[reskin] classification handed to the fit call: mechanic=breath
[reskin] word match declined by the call: phobia, berserk, bloodied-fury, blood-frenzy, pack-tactics, relentless-pursuit — the key word does not mean the mechanic here
[reskin] closest refused: trait — "phobia" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: reacts to a creature's movement by imposing disadvantage on that creat)
[reskin] seat answered, but: the call said "The dragon's one good eye never leaves the fastest thing in the room. When a creature it can see moves, the dragon can u" is carried by "The Fastest Thing", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("reacts to a creature's movement by imposing disadvantage on that creat") and wrote a trait instead: "The Fastest Thing" -> Reactions. *Trigger:* A creature the dragon can see moves. *Response:* The dragon turns its head and fixes that creature with its g
[reskin] authored row numbers: "The Fastest Thing" — the call declared 0 number(s) promised
[reskin] free signature row: "The Fastest Thing" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] seat takes its clause: "The Fastest Thing" is HANDED "Adult Red Dragon — blind in one eye from an old lance" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature authored (trait): no template — the seat wrote it -> Reactions/"The Fastest Thing" ("The dragon's one good eye never leaves the fastest thing in the room. When a creature it can see moves, the dragon can use its reaction to turn its head and fix [authored: the catalog held no shape for it]")
[reskin] one mechanic, one name: Actions/"Furnace Glare (Recharge 5-6)" -> "Merciless Strike (Recharge 5-6)" — this row is condition-payoff and does what every condition-payoff row does; a bespoke name would promise more than the text delivers
[reskin] weapons answered: Claw = none
[reskin] chassis nova: "Scorching Strafe (Recharge 5-6)" — the dragon-15's own nova row (its "Breath Weapon", renamed by the model); geometry, cap and rider lines below are its edits
[reskin] speed by concept: added Climb 40 ft. — the concept's movement set decides
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] print canon alignment: Neutral -> Chaotic Evil — the Adult Red Dragon's (the Kobold printed Chaotic Neutral — the critic's second species read)
[reskin] print canon languages: "Common" -> "Common, Draconic" — the Adult Red Dragon's
[reskin] print canon attack: "Claw" -> "Rend" — the Adult Red Dragon's own row
[reskin] print canon multiattack: "the dragon makes three Rend attacks. It can replace one attack with a use of Spellcasting to cast *Scorching Ray*." — the Adult Red Dragon's own
[reskin] element immunity: Fire (merged into the header write)
[reskin] dragon senses raised to tier: blindsight 60 added
[reskin] dragon senses raised to tier: darkvision 60 -> 120
[reskin] dragon spell DC derived: 20 (8 + PB + Cha mod — the breath keeps the card DC)
[reskin] dragon mental save DC derived: "Roaring Dread" -> 20 (the Frightful Presence class keys to Charisma)
[reskin] immunities stamped for type: Dragon -> Fire
[reskin] print canon skills: "Perception +7, Stealth +6" -> "Perception +13, Stealth +6" — the Adult Red Dragon's own skills, each derived from this sheet's stat and PB
[reskin] print canon: chassis row leaves — Actions/"Scorching Strafe (Recharge 5-6)" is the chassis's own nova (the model renamed it), not the Adult Red Dragon's
[reskin] print canon row: Actions/Fire Breath (Recharge 5-6) — the Adult Red Dragon's own
[reskin] print canon row: Actions/Spellcasting — print's own list replaces the chassis's
[reskin] one recharge die: Actions/"Merciless Strike (Recharge 5-6)" becomes "Merciless Strike (1/Day)" — the Adult Red Dragon already fields a Recharge row, and 0 of print's 329 blocks field two
[reskin] print canon legendary: Commanding Presence, Fiery Rays, Pounce — the Adult Red Dragon's own kit stands where the chassis's stood
[reskin] typed row kept over the budget: Actions/"Merciless Strike" stays — it was written for the typed clause "Adult Red Dragon — blind in one eye from an old lance", and the budget limits only rows the engine invents
[reskin] typed row kept over the budget: Reactions/"The Fastest Thing" stays — it was written for the typed clause "Adult Red Dragon — blind in one eye from an old lance", and the budget limits only rows the engine invents
[reskin] free-row budget: 2 candidate(s) reached the finished sheet, 2 kept (budget 1) — "Merciless Strike" [action/save/damage], "The Fastest Thing" [no template]
[reskin] one nova at ship: "Merciless Strike (1/Day)" un-gated to "Merciless Strike" — "Fire Breath" already carries this sheet's Recharge nova (priced at the floor: dice 18 → 26 (the cap binds; the cap is the price))
[reskin] payoff left unenabled: "Merciless Strike" requires Frightened, which no row imposes — and print never rides Frightened on an attack, so no enabler is added here
[reskin] 2024 caps: "The Fastest Thing" — a condition or game term shipped lowercase
[reskin] typed change asked: 0 kept, 0 refused
[reskin] sheet lint: at-will-inline: Actions/Spellcasting: a 2024 spell bullet survived into a 2014 block
[reskin] lint: at-will-inline: Actions/Spellcasting: a 2024 spell bullet survived into a 2014 block
[reskin] audit sees the ask: 2 row(s) shown with the clause they were written for
[reskin] name check asked: 1 row(s) the model named: "The Fastest Thing"
[reskin] name check: "The Fastest Thing" promises other — no mismatch the engine can confirm
[reskin] element claim revoked: "The Fastest Thing" claims "blind in one eye from an old lance" but the audit judged that nothing in the row carries it; the name advertises nothing, so the row stands as decoration
[reskin] sameness: 1 of 2 free row(s) express nothing their rules carry — counted as decoration ("The Fastest Thing")
audit finding below confidence gate: Legendary Resistance (3/Day) The trait is named for Legendary Resistance but no Legendary-resistance-style resource state (uses spent, regain timing) is stated in this row, leaving the GM to track three uses with no regain clause on the sheet.
[reskin] audit: [The Fastest Thing: The entry's name and gaze frami… its head and fixes that creature with its gaze"), The Fastest Thing: The payload is a single Disadva…e dragon before the end of that creature's turn"), Merciless Strike: The flavor clause is a physical …t: "The dragon turns its ruined socket on them."), Merciless Strike: The Blinded rider is gated on th…inded condition until the end of its next turn.")]
[reskin] audit defect: Reactions/"The Fastest Thing" [model-written] medium undelivered — The entry's name and gaze framing promise an eye-based effect, but the creature is blind in one eye per the design brief, and nothing in the text ties the mechanic to the ruined socket or a functioning gaze — it would read identically for a two-eyed dragon. — Make the reaction explicitly hinge on the dragon's one good eye (or its ruined-socket dread), so the blind-eye feature is mechanically present. (about: "The dragon turns its head and fixes that creature with its gaze")
[reskin] audit defect: Reactions/"The Fastest Thing" [model-written] medium weak — The payload is a single Disadvantage on one attack roll, which most creatures never make against the dragon on the turn they move, making the reaction frequently a dead choice for the slot. — Widen the triggered payload to a condition or effect that matters regardless of whether the moving creature attacks this turn. (about: "imposing Disadvantage on that creature's next attack roll against the dragon before the end of that creature's turn")
[reskin] audit defect: Actions/"Merciless Strike" [model-written] medium misnamed — The flavor clause is a physical gaze from a ruined, blinded socket, contradicting the creature's own established blind eye while the mechanical effect (Constitution save, Fire damage) bears no relation to a gaze. — Reconcile the flavor with the one-eyed premise, either framing it as the good eye or as an overwhelming presence rather than sight. (about: "The dragon turns its ruined socket on them.")
[reskin] audit defect: Actions/"Merciless Strike" [model-written] high dead_reference — The Blinded rider is gated on the target already being Frightened, yet nothing on this sheet applies Frightened, so the rider cannot trigger from the dragon's own kit. — Either grant the dragon a Frightened source or make the Blinded condition unconditional/frightening-independent. (about: "If the target already has the Frightened condition, it also has the Blinded condition until the end of its next turn.")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 1 expressed, 1 decoration, 2 free · accepted picks lost: 0 of 0 · path twist
[reskin] lacks clause: Actions/"Merciless Strike" STAYS — the seat wrote it for "Adult Red Dragon — blind in one eye from an old lance", so its name carrying that word is the lack expressed, not a capability the lack removes
[reskin] lacks clause: Reactions/"The Fastest Thing" STAYS — the seat wrote it for "Adult Red Dragon — blind in one eye from an old lance", so its name carrying that word is the lack expressed, not a capability the lack removes
[reskin] flaw row: "Sight Weakness" — "Adult Red Dragon — blind in one eye from an old lance" removed no row, so the absence costs the creature something instead (print's grammar: 11 of 329 blocks carry one; owner's ruling 1f)
[reskin] payoff declined: "Merciless Strike" needs a Frightened target and nothing on the sheet imposes Frightened — the row leaves
[reskin] done: "Adult Red Dragon" — donor dragon-15, CR 17
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] not statted: nothing listed
[reskin] 2014 conversion: one lint-gated call — both printings saved
[harness] enrichment not run (3 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
!! [ENRICHMENT] Failed to enrich Adult Red Dragon: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[judge] 1 request(s): 1 yes, 0 part, 0 no
[judge] "Adult Red Dragon — blind in one eye from an old lance" — yes (Sight Weakness) [engine: answered (Sight Weakness)]
[harness] replay identical to 15-adult-red-dragon.json
```

---

## 16. Brass Tyrant — CR 17

**Input:** `a tyrant of burning brass who rules a city of forges`
**Donor:** brute-17-juggernaut -> CR 17
**Signature:** library

### Block
```
Brass Tyrant

Large Construct, Lawful Neutral

AC 20
Initiative -1 (9)

HP 231 (22d10 + 110)

Speed 30 ft.

MOD
SAVE
STR
22
+6
+12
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
20
+5
+5
MOD
SAVE
CON
20
+5
+11
CHA
20
+5
+5

Skills Athletics +12, Perception +11

Immunities Fire, Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned

Senses darkvision 60 ft.; Passive Perception 21

Languages Common

CR 17 (XP 18,000; PB +6)

Traits

Legendary Resistance (3/Day). If the tyrant fails a saving throw, it can choose to succeed instead.

Immutable Form. The tyrant can't shape-shift.

Siege Monster. The tyrant deals double damage to objects and structures.

Actions

Multiattack. The tyrant makes two Molten Fist attacks.

Molten Fist. Melee Attack Roll: +12, reach 10 ft. 15 (2d8 + 6) Bludgeoning damage plus 13 (3d8) Fire damage.

Furnace Vent (Recharge 5-6). Constitution Saving Throw: DC 19, each creature in a 60-foot Cone. Failure: 66 (12d10) Fire damage. Success: Half damage only.

Bonus Actions

Foundry Decree. Wisdom Saving Throw: DC 19, each creature within 60 feet. Failure: The target has the Frightened condition until the end of its next turn.

Legendary Actions

Legendary Action Uses: 3. Immediately after another creature's turn, the tyrant can expend a use to take one of the following actions. It regains all expended uses at the start of each of its turns.

Advance and Crush. The tyrant moves up to half its Speed without provoking Opportunity Attacks, and it makes one Molten Fist attack.

Smash Through. The tyrant moves up to its Speed without provoking Opportunity Attacks. During this movement, it can move through Large or smaller objects and structures, destroying them.

Sunder Earth. Strength Saving Throw: DC 19, each creature within 10 feet of the tyrant. Failure: The target has the Prone condition.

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
[path] homebrew — title tyrant — "a tyrant of burning brass who rules a city of forges" (call)
[route] brute-juggernaut type=Construct mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-juggernaut: ✓ ("a tyrant of burning brass") | brute-juggernaut: no line key in the words — the model's read of its quote | bane refused: the words carry no weakness clause and the call did not claim one, so "cold" is a guess from what the creature is, not the GM's ask
[concept] name: provided_name rejected — "a tyrant of burning brass who rules a ci…" is the description, not a name
[concept] resolve: archetype=brute type=Construct typeFrom=the route call themes=forged/terror mind=sapient style=juggernaut energy=Fire mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: burning brass hide that sears on contact [body] | ruling a subjugated city of forges [behavior] | furnace-heat radiating from its presence [aura]
[concept] identity: The Brass Tyrant opens by wading straight into the thickest press, its molten-brass fists breaking shield walls and forge-parapets alike as it announces its rule with every step. Each round it hammers the nearest champion, shrugging off reprisals against its searing iron hide and venting furnace-heat into anything that dares crowd it. It does not flee or toy — it conquers, grinding down resistance until the city kneels or melts, and it fights to the last of its burning brass.
[concept] lore: Poured in the first forge of a city that crowned its own furnace, the Brass Tyrant was made to keep the smiths working forever and now rules them as a living throne of burning metal, demanding tribute in iron and lives.
[reskin] nova capped: "Area Nova" 72 → 66 (the chassis nova obeys the cap: 66 at CR 17)
[reskin] mind tier: INT 6 -> 15 — the call read this creature as capable at CR 17
[reskin] mind tier: WIS 10 -> 20 — the call read this creature as formidable at CR 17
[reskin] mind tier: CHA 4 -> 20 — the call read this creature as formidable at CR 17
[reskin] donor: brute-17-juggernaut -> CR 17
[reskin] seats: action <- "ruling a subjugated city of forges" | trait <- "burning brass hide that sears on contact"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] repair round 1: 2 defect(s) — rename for "Legendary Move and Attack" takes the shelf's own row name "Trample" — that name belongs to a template this sheet may still receive; choose another | condition for {condition_minor} not from its menu
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the tyrant" — the call's own answer (kind), built from the name
[reskin] inline form: "the tyrant" — the model's own reading of the name
[reskin] fear unearned by the damage: "Furnace Vent (Recharge 5-6)" would have imposed Frightened on a Fire row — print pairs Frightened with Psychic or Thunder damage and with nothing else; the clause leaves and the row keeps its damage
[reskin] the sheet's declared ask: command — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a tyrant of burning brass" -> has (descriptive), head | "rules a city of forges" -> has (descriptive)
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (2 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "The tyrant's voice is a forge-bellows roar, and the smiths it was wrou" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The brass of the tyrant's body is never truly at rest; heat pours off " names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 29 of 29 answered; not true of this body: shield-bash, drain, shell-withdraw, coating, false-appearance, absorption, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, noxious-aura, uncanny-sense, relic-object, warded-mending, mimicry, gaze-aura, hook-rider, life-drain
[reskin] menu pruned: action — push-prone, thrown-burst-seed (the sheet cannot render them)
[reskin] signature idea (action): "The tyrant's voice is a forge-bellows roar, and the smiths it was wrought to command still obey it. As a bonus action, it issues a decree in the foundry-tongue: each creature of its choice within the sound of that voice must make a Wisdom saving throw or be Frightened of the tyrant until the end of its next turn, and while Frightened in this way it can't willingly move closer to the tyrant." [bonus_action/always/condition] [family: mark] — menu: second-wind, aggro-curse, self-invisibility, rally, focus (+ shelf: condition-payoff, escalating-dread, terror-pulse, herd, exploiter, answering-strike, stunning-strike, charge-push, pounce)
[reskin] composed candidates: none action — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — command: rally, herd
[reskin] menu ordered by the idea's stamps: action — idea fires always/does condition; leading: rally (always/movement), herd (save/damage), second-wind (always/resource)
[reskin] closest refused: action — "terror-pulse" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: means it as a bonus action and keeps it short-lived, a bonus-action bu)
[reskin] seat answered, but: the call said "The tyrant's voice is a forge-bellows roar, and the smiths it was wrought to command still obey it. As a bonus action, i" is carried by "Foundry Decree", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: action — the call refused every template for no_fit ("means it as a bonus action and keeps it short-lived, a bonus-action bu") and wrote a bonus action instead: "Foundry Decree" -> Bonus Actions. *Wisdom Saving Throw*: DC 19, each creature within 60 feet. *Failure:* The target has the Frightened condition until the
[reskin] authored row numbers: "Foundry Decree" — the call declared (unanswered) number(s) promised
[reskin] value check: "Foundry Decree" EV 31.9 vs floor 4.7 (a bonus action (free)) — over the ceiling but a control row (no damage, no KO) — print leaves these ungated
[reskin] signature authored: no template — the seat wrote it -> Bonus Actions/"Foundry Decree" ("The tyrant's voice is a forge-bellows roar, and the smiths it was wrought to command still obey it. As a bonus action, it issues a decree in the foundry-tongue: [authored: the catalog held no shape for it]")
[reskin] signature idea (trait): "The brass of the tyrant's body is never truly at rest; heat pours off it in a shimmer that bends the air. A creature that starts its turn in contact with the tyrant (grappling it, clinging to it, or standing where it has just been) takes Fire damage and has disadvantage on the next attack roll it makes before the start of its next turn, as the searing air steals the breath from its lungs." [trait/start_of_turn/damage] [family: zone] — menu: phobia, energy-aura, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, marking-light, undead-fortitude, truth-aura, fear-aura, death-burst, kill-denial (+ shelf: heated-body, bloodied-burst, resonant-body, weapon-lodge)
[reskin] composed candidates on the menu: trait — composed:zone:damage (the zone family's options, built before the call looks)
[reskin] declared mechanic leads the menu: trait — command: pack-tactics
[reskin] menu ordered by the idea's stamps: trait — idea fires start_of_turn/does damage; leading: pack-tactics (always/damage), energy-aura (start_of_turn/damage), composed:zone:damage (start_of_turn/damage)
[reskin] keys would have bound: trait — heated-body (burn, brass)
[reskin] word match declined by the call: heated-body — the key word does not mean the mechanic here
[reskin] free signature row: "Searing Brass Aura" — the trait seat cannot quote the GM, but the call names the element it expresses: "burning brass hide that sears on contact". Earns no clause credit; the homebrew path allows 1 and this is number 2
[reskin] signature template (trait): energy-aura -> Traits/"Searing Brass Aura" ("heat pours off it in a shimmer; a creature that starts its turn in contact with  [verb: shimmers:idea]")
[reskin] weapons answered: Molten Fist = none; Furnace Vent = none
[reskin] chassis nova: "Furnace Vent (Recharge 5-6)" — the brute-17-juggernaut's own nova row (its "Area Nova", renamed by the model); geometry, cap and rider lines below are its edits
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] element immunity: Fire — the call read this creature's energy as Fire and print gives a body of its element immunity to it (Winter Wolf, Hell Hound, Remorhaz: 8 of 8 immune, 0 resistant); its melee rows stay physical
[reskin] element immunity: Fire (merged into the header write)
[reskin] immunities stamped for type: Construct -> Fire, Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned
[reskin] name-canon stands down: the path answered homebrew on "a tyrant of burning brass who rules a ci" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] free-row budget by card size: CR 17 sits in band 17-20, where print runs 7-9 rows (p20-p90, Multiattack excluded); this card already carries 9 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] free-row order: "Foundry Decree" [clause, no template] > "Searing Brass Aura" [element, energy-aura] — a receipt row is never displaced by one without, and within a rank a templated row is never displaced by one without
[reskin] free row over budget: Traits/"Searing Brass Aura" leaves at ship — this sheet's free-row budget (0) is spent by a row that SHIPPED
[reskin] free-row budget: 2 candidate(s) reached the finished sheet, 1 kept (budget 0) — "Foundry Decree" [no template]
[reskin] lint: 0 findings
[reskin] name check asked: 6 row(s) the model named: "Molten Fist", "Furnace Vent", "Advance and Crush", "Smash Through", "Sunder Earth", "Foundry Decree"
[reskin] name check: "Molten Fist" promises damage, says damage ("Fist", Bludgeoning) — no mismatch the engine can confirm
[reskin] name check: "Furnace Vent" promises damage, says damage ("Furnace", Fire) — no mismatch the engine can confirm
[reskin] name check: "Advance and Crush" promises movement, says damage ("Crush", Bludgeoning) — no mismatch the engine can confirm
[reskin] name check: "Smash Through" promises movement, says damage ("Smash", Bludgeoning) — confirmed mismatch: the row deals no damage; no rename offered
[reskin] name check not paid: "Smash Through" — a Legendary Actions row; only an action offered in an attack's place is paid; it takes the rename path
[reskin] name check: "Sunder Earth" promises condition (Prone) — no mismatch the engine can confirm
[reskin] name check: "Foundry Decree" promises condition (Frightened) — no mismatch the engine can confirm
[reskin] element claim revoked: "Foundry Decree" claims "ruling a subjugated city of forges" but the audit judged that nothing in the row carries it; the name advertises nothing, so the row stands as decoration
[reskin] sameness: 1 of 1 free row(s) express nothing their rules carry — counted as decoration ("Foundry Decree")
audit finding below confidence gate: Smash Through Smash Through and Siege Monster both key off objects and structures but neither engages the fire/forge identity — the tyrant plows through masonry with no heat, so the forge-tyrant fiction is carried only by its fists.
[reskin] audit: [Foundry Decree: The row written for 'a tyrant who …tened condition until the end of its next turn."), Foundry Decree: The decree targets indiscriminatel…he table. (about: "each creature within 60 feet")]
[reskin] audit defect: Bonus Actions/"Foundry Decree" [model-written] medium undelivered — The row written for 'a tyrant who rules a city of forges' delivers only a one-round Frightened splat and expresses no ruling, decree, or subjugation the ask called for. — Reframe the decree effect so its rules text imposes an ongoing demand on subjects (e.g., a compelled action, kneeling, or obedience state) rather than a single Frightened tick. (about: "*Wisdom Saving Throw*: DC 19, each creature within 60 feet. *Failure:* The target has the Frightened condition until the end of its next turn.")
[reskin] audit defect: Bonus Actions/"Foundry Decree" [model-written] low other — The decree targets indiscriminately within 60 feet with no clause for its own subjects, allies, or forge-city servitors, so a ruler's edict lands on everyone including its own polity. — Add target qualification (e.g., creatures of the tyrant's choosing, or a defined category) so the ruling fiction is adjudicable at the table. (about: "each creature within 60 feet")
[reskin] clause unresolved: "Foundry Decree" carries "The tyrant's voice is a forge-bellows roar, and the smit", which matches no clause on the sheet — no coverage credit by id
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 0 expressed, 1 decoration, 1 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] done: "Brass Tyrant" — donor brute-17-juggernaut, CR 17
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] not statted: nothing listed
[harness] enrichment not run (0 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[harness] replay identical to 16-brass-tyrant.json
```

---

## 17. Pit Fiend — CR 20

**Input:** `name: Pit Fiend | who collects the oaths of dying knights`
**Donor:** defender-17 -> CR 20 (invented — no printed peer)
**Signature:** library

### Block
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

Gathered Oaths. When a creature within 10 feet of the pit fiend drops to 0 Hit Points, the pit fiend gains 13 (3d8) Temporary Hit Points as the dying oath is folded into its chain.

Ashen Retribution. When a creature within 10 feet hits the pit fiend with a melee attack, the attacker takes 13 (3d8) Fire damage as the abyssal ash flares against it.

Legendary Resistance (3/Day). If the pit fiend fails a saving throw, it can choose to succeed instead.

Diabolical Restoration. If the pit fiend dies outside the Nine Hells, its body disappears in sulfurous smoke, and it gains a new body instantly, reviving with all its Hit Points somewhere in the Nine Hells.

Fear Aura. The pit fiend emanates an aura in a 20-foot Emanation while it doesn't have the Incapacitated condition. Wisdom Saving Throw: DC 21, any enemy that starts its turn in the aura. Failure: The target has the Frightened condition until the start of its next turn. Success: The target is immune to this pit fiend's aura for 24 hours.

Magic Resistance. The pit fiend has Advantage on saving throws against spells and other magical effects.

Actions

Multiattack. The pit fiend makes one Bite attack, two Devilish Claw attacks, and one Fiery Mace attack. It can replace one attack with a use of Oathburn.

Bite. Melee Attack Roll: +14, reach 10 ft. 18 (3d6 + 8) Piercing damage. If the target is a creature, it must make the following saving throw. Constitution Saving Throw: DC 21. Failure: The target has the Poisoned condition. While Poisoned, the target can't regain Hit Points and takes 21 (6d6) Poison damage at the start of each of its turns, and it repeats the save at the end of each of its turns, ending the effect on itself on a success. After 1 minute, it succeeds automatically.

Fiery Mace. Melee Attack Roll: +14, reach 10 ft. 22 (4d6 + 8) Force damage plus 21 (6d6) Fire damage.

Devilish Claw. Melee Attack Roll: +14, reach 10 ft. 26 (4d8 + 8) Necrotic damage.

Oathburn. Charisma Saving Throw: DC 21, one creature within 60 feet. Failure: 24 (7d6) Fire damage, and the target is cursed. While cursed, the target can't regain Hit Points.

Hellfire Spellcasting (Recharge 4-6). The pit fiend casts Fireball (level 5 version) twice, requiring no Material components and using Charisma as the spellcasting ability (spell save DC 21). It can replace one Fireball with Hold Monster (level 7 version) or Wall of Fire.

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
!! Error generating response: TypeError: Failed to fetch
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:246:26)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
!! [ENRICHMENT] Failed to enrich Brass Tyrant: TypeError: Failed to fetch
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:246:26)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 0 taken name(s) the recording carried
[path] twist — Pit Fiend (is) — "Name field: Pit Fiend" (code)
[route] defender-leader type=Fiend mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | caster-binder: the call reads no worked magic in these words | defender-leader: ✓ ("Pit Fiend — who collects the oaths of dy") | defender: the call read "knights" as not meaning that mechanic here — no override | defender-leader stands: every key that would override it was read as a figure of speech | defender-leader: no line key in the words — the model's read of its quote
[concept] name: "Pit Fiend" — the Name field, beside a description; the field is the fact, the call is not asked
[concept] resolve: archetype=defender type=Fiend typeFrom=the route call themes=fiendish/grave mind=sapient style=leader energy=Fire mix=both identity=✓ lore=✓
[concept] name: provided "Pit Fiend"
[concept] mechanics: none claimed
[concept] signature elements: collecting the oaths of dying knights [behavior] | a body of smoldering abyssal ash [body] | an aura of dread authority that commands the sworn [aura]
[concept] identity: The Pit Fiend opens not with fire but with a demand: it breathes a gout of abyssal ash across a dying line and names every knight who flinches, daring them to swear. Every round after, it fights beside whatever it has claimed — a warlord whose aura of dread authority hardens its sworn, whose iron-mounted parry turns a deathblow aside, and who collects each oath as a trophy, punishing oath-breakers with the same ash it offers as communion. It never flees; when bloodied it becomes a grinning recruiter, toying with the survivors, because a knight who breaks is worth more to it than one who dies.
[concept] lore: Born in the ash-pits beneath a battlefield that never stopped burning, it descends to the field of the dying to buy their last breaths with promised glory, and every oath it collects becomes another link in the chain of lesser devils it commands.
[reskin] print canon route: the Pit Fiend's body outranks the leader seat — no verb in the words names it; the plain defender line
[reskin] print canon defenses: HP 281 -> 337, AC 23 -> 21 — the Pit Fiend's at its own CR (a kobold sat at 21 HP where print is 7, critic form-ten 2026-10-01)
[reskin] print canon array: STR 26, DEX 14, CON 24, INT 22, WIS 18, CHA 24 — the Pit Fiend's at its own CR; attack +14 -> +14, DC 21 (print's)
[reskin] donor: defender-17 -> CR 20 (invented — no printed peer)
[reskin] row gated out: Guard Aura (aura) — the concept did not claim this mechanic
[reskin] seats: action <- "collecting the oaths of dying knights" | trait <- "a body of smoldering abyssal ash"
[reskin] [path] decides: twist on the Pit Fiend (the matcher agrees)
[reskin] print canon: "Pit Fiend — who collects the oaths of dying knights" heads on the Pit Fiend — print's rows ride along; the seat stays
[reskin] ranged row off: Ranged Attack — this body is not a thrower, a caster, artillery, or a giant, and the concept claims no ranged mode (print: a claw-and-bite body has no ranged row)
[reskin] class kit: none — the twist path takes no class kit
[reskin] inline by rule: "the pit fiend" — the call answered "the pit fiend" (kind), which the name does not support
[reskin] inline form: "the pit fiend" — the model's own reading of the name
[reskin] the sheet's declared ask: curse — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "Pit Fiend —" -> has (descriptive), head | "collects the oaths of dying knights" -> has (mechanical) [asked: condition] [askMechanic: curse]
[reskin] open asks handed to the idea call: "collects the oaths of dying knights" [curse]
[reskin] idea anchored: action — "The pit fiend breathes a gout of abyssal ash across a line of foes in " answers the GM's "collects the oaths of dying knights"
[reskin] idea unanchored: trait — "The pit fiend's body is a furnace of abyssal ash, smoldering with heat" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 31 of 31 answered; not true of this body: seal, shield-bash, active-toll, random-ray, herd, shell-withdraw, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, noxious-aura, uncanny-sense, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, kill-denial, death-burst, hook-rider, life-drain
[reskin] pick: "collects the oaths of dying knights" — none (none); not acted on: no template — missing: flavor text about collecting oaths of dying knights; no template collects oaths, and the sheet's Col
[reskin] menu: taste stands down — action answers the GM's "collects the oaths of dying knights", so role and style do not filter the menu (legality still does); 17 template(s) offered
[reskin] menu pruned: action — push-prone (the sheet cannot render them)
[reskin] signature idea (action): "The pit fiend breathes a gout of abyssal ash across a line of foes in a cone. Each creature that fails a Charisma saving throw is cursed with a smoldering oath-mark for which it has not yet paid: while cursed, it has disadvantage on attack rolls and saving throws, and it takes fire damage at the start of each of its turns as the ash smolders in its wounds. The curse ends early if the creature swea" [action/save/condition] [family: mark] — menu: ground-burst, terror-pulse, slow-bolt, disarm, curse-debt, reveal, wind-up, exploiter, trample, thrown-burst, condition-payoff, execute, lure, pacify, escalating-dread, sensory-strike, thrown-burst-seed (+ shelf: delayed-brand, patient-defense, lay-on-hands, second-wind, aggro-curse, self-invisibility, rally, focus, feint-slip, riposte, answering-strike, stunning-strike, charge-push, pounce, isolation, charge)
[reskin] composed candidates: none action — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — curse: curse-debt, delayed-brand
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: curse-debt (save/damage), delayed-brand (start_of_turn/damage), terror-pulse (save/condition)
[reskin] keys would have bound: action — curse-debt, aggro-curse (oath)
[reskin] classification handed to the fit call: shape=condition
[reskin] word match declined by the call: terror-pulse, reveal, exploiter, lure, pacify, escalating-dread, sensory-strike, condition-payoff — the key word does not mean the mechanic here
[reskin] signature template: curse-debt -> Actions/"Oathmark Curse" ("The pit fiend breathes a gout of abyssal ash across a line of foes in a cone. Ea [verb: oath:concept, curse:idea]")
[reskin] keys spent by the action: oath
[reskin] trait gated by AC: "guarded-stance" is off the menu — AC 21 already beats print's 19 at CR 20, and print ships no persistent Disadvantage-to-be-hit trait (0 of 329)
[reskin] menu pruned: trait — guarded-stance (the sheet cannot render them)
[reskin] signature idea (trait): "The pit fiend's body is a furnace of abyssal ash, smoldering with heat that gnaws at those who strike it. Whenever a creature within its reach hits the pit fiend with a melee attack, the attacker takes fire damage as the ash flares against them." [trait/on_being_hit/damage] [family: body-reaction] — menu: heated-body, weapon-lodge (+ shelf: phobia, energy-aura, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura)
[reskin] composed candidates on the menu: trait — composed:body-reaction:damage:t0, composed:body-reaction:damage:t1, composed:body-reaction:damage:t2 (the body-reaction family's options, built before the call looks)
[reskin] menu ordered by the idea's stamps: trait — idea fires on_being_hit/does damage; leading: heated-body (on_being_hit/damage), composed:body-reaction:damage:t0 (on_being_hit/damage), composed:body-reaction:damage:t1 (on_being_hit/damage)
[reskin] classification handed to the fit call: shape=condition
[reskin] word match declined by the call: heated-body, composed:body-reaction:damage:t0, composed:body-reaction:damage:t2, weapon-lodge, energy-aura — the key word does not mean the mechanic here
[reskin] closest refused: trait — "composed:body-reaction:damage:t1" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: applies a condition to the creature that fails a save against it)
[reskin] seat answered, but: the call said "The pit fiend's body is a furnace of abyssal ash, smoldering with heat that gnaws at those who strike it. Whenever a cre" is carried by "Ashen Retribution", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("applies a condition to the creature that fails a save against it") and wrote a trait instead: "Ashen Retribution" -> Traits. When a creature within 10 feet hits the pit fiend with a melee attack, the attacker takes 13 (3d8) Fire damage as the ab
[reskin] authored row numbers: "Ashen Retribution" — the call declared 1 number(s) promised
[reskin] free signature row: "Ashen Retribution" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] seat takes its clause: "Ashen Retribution" is HANDED "collects the oaths of dying knights" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Ashen Retribution" ("The pit fiend's body is a furnace of abyssal ash, smoldering with heat that gnaws at those who strike it. Whenever a creature within its reach hits the pit fien [authored: the catalog held no shape for it]")
[reskin] credit check: 1 request(s) — 0 yes, 0 part, 1 no
[reskin] credit check reopened: "collects the oaths of dying knights" — "Ashen Retribution" no longer answers it (the row stays); the call says the sheet does not do it: nothing collects oaths from dying knights; Oathchain and Oathmark are only names, and nothing interacts with oaths or dying or knightly creatures
[reskin] repair: 1 clause(s) with no row — "collects the oaths of dying knights"; one targeted call with the sheet as context
[reskin] repair answer: attacks 0, saves 0, traits 1, reactions 0, answered [], unplaced []
[reskin] condition relation: "Gathered Oaths" — the call reads its condition as none, so no condition is recorded against it
[reskin] repaired sheet: 1 attack row(s), 0 save, 1 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] weapons answered: Oathchain = none
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] print canon languages: "Common" -> "Infernal; telepathy 120 ft." — the Pit Fiend's
[reskin] print canon speed: Fly -> 60 ft. — the Pit Fiend's own
[reskin] print canon row: Actions/Devilish Claw — the Pit Fiend's second melee row, beside the chassis's
[reskin] print canon row: Actions/Fiery Mace — the Pit Fiend's second melee row, beside the chassis's
[reskin] print canon attack: "Oathchain" -> "Bite" — the Pit Fiend's own row
[reskin] print canon multiattack: "the pit fiend makes one Bite attack, two Devilish Claw attacks, and one Fiery Mace attack." — the Pit Fiend's own
[reskin] element immunity: Fire — the call read this creature's energy as Fire and print gives a body of its element immunity to it (Winter Wolf, Hell Hound, Remorhaz: 8 of 8 immune, 0 resistant); its melee rows stay physical
[reskin] element immunity: Fire (merged into the header write)
[reskin] immunities stamped for type: Fiend -> Fire, Poison; Poisoned
[reskin] print canon saves: proficient in DEX, WIS — the Pit Fiend's own set, at this sheet's stats and PB 6 (changed STR, DEX, CON)
[reskin] print canon skills: "Athletics +14, Perception +10" -> "Perception +10, Persuasion +19" — the Pit Fiend's own skills, each derived from this sheet's stat and PB
[reskin] print canon defenses: resistances none -> Cold — the Pit Fiend's own header lines
[reskin] resistances derived withheld: print's Pit Fiend owns the line (Cold)
[reskin] print canon trait: Diabolical Restoration — "Pit Fiend — who collects the oaths of dying knights" is the Pit Fiend (print's own row)
[reskin] print canon trait: Fear Aura — "Pit Fiend — who collects the oaths of dying knights" is the Pit Fiend (print's own row)
[reskin] print canon trait: Magic Resistance — "Pit Fiend — who collects the oaths of dying knights" is the Pit Fiend (print's own row)
[reskin] print canon legendary: the chassis's Legendary Actions leave — the Pit Fiend has none of its own at its CR
[reskin] print canon row: Actions/Hellfire Spellcasting (Recharge 4-6) — the Pit Fiend's own
[reskin] vulnerability rejected — "Cold" has no warrant in the concept's own text (print's default is none)
[reskin] multiattack replacement clause: It can replace one attack with a use of Oathmark Curse.
[reskin] free-row budget by card size: CR 20 sits in band 17-20, where print runs 7-9 rows (p20-p90, Multiattack excluded); this card already carries 10 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] typed row kept over the budget: Traits/"Ashen Retribution" stays — it was written for the typed clause "collects the oaths of dying knights", and the budget limits only rows the engine invents
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 0) — "Ashen Retribution" [no template]
[reskin] row binds its clause: "Oathmark Curse" answers "collects the oaths of dying knights" — the keys it matched came from that clause, so the coverage credit has a receipt
[reskin] typed change asked: 0 kept, 0 refused
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] name check asked: 3 row(s) the model named: "Gathered Oaths", "Ashen Retribution", "Oathmark Curse"
[reskin] name check: "Gathered Oaths" promises protection — no mismatch the engine can confirm
[reskin] name check: "Ashen Retribution" promises damage, says damage ("Retribution", Fire) — no mismatch the engine can confirm
[reskin] name check: "Oathmark Curse" promises condition (Poisoned), says damage ("Curse", Fire) — confirmed mismatch: the row imposes no Poisoned; rename offered: "Oathburn"
audit finding below confidence gate: Bite The Poisoned condition is imposed by the bite but the block later grants the pit fiend Poisoned immunity, and nothing in the block offers the target a way to interact with a creature immune to the poison it inflicts.
audit finding below confidence gate: Oathmark Curse The Oathmark Curse is a single-target save effect whose damage is significantly lower than the other attacks in Multiattack, and its only extra effect (no healing) is situational.
[reskin] audit: [Oathmark Curse: The name promises a curse but the …ile cursed, the target can't regain Hit Points."), Gathered Oaths: The stacking of Temporary Hit Poin…r. (about: "gains 13 (3d8) Temporary Hit Points"), Ashen Retribution: The trigger for Ashen Retributi…re damage as the abyssal ash flares against it.")]
[reskin] name check renamed: "Oathmark Curse" -> "Oathburn"
[reskin] audit defect: Traits/"Gathered Oaths" [model-written] medium undelivered — The stacking of Temporary Hit Points from multiple dying oaths is undefined and, like all Temp HP, doesn't accumulate, so the row's fiction of collecting many oaths doesn't match the mechanic. — State that the Temporary Hit Points replace or add to the existing pool, or fold the value into a single scalable number. (about: "gains 13 (3d8) Temporary Hit Points")
[reskin] audit defect: Traits/"Ashen Retribution" [model-written] low untrackable — The trigger for Ashen Retribution uses 'within 10 feet' while the pit fiend's reach is 10 ft., making it ambiguous whether the attacker must be adjacent or merely within the pit fiend's reach, and it requires tracking each hit separately. — Clarify the trigger to 'a creature hits the pit fiend with a melee attack' and specify the range as 'within 10 feet of the pit fiend'. (about: "When a creature within 10 feet hits the pit fiend with a melee attack, the attacker takes 13 (3d8) Fire damage as the abyssal ash flares against it.")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path twist
[reskin] done: "Pit Fiend" — donor defender-17, CR 20
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] not statted: nothing listed
[harness] enrichment not run (1 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[judge] 1 request(s): 0 yes, 1 part, 0 no
[judge] "collects the oaths of dying knights" — part (Gathered Oaths) — missing: collects dying oaths from any creature, not specifically knights [engine: answered (Gathered Oaths)]
[harness] replay identical to 17-pit-fiend.json
```

---

## 18. Sunbone Archlich — CR 20

**Input:** `an archlich enthroned on a sun of bone`
**Donor:** caster-21 -> CR 20
**Signature:** library

### Block
```
Sunbone Archlich
Medium undead, neutral evil
Armor Class

20 (natural armor)

Hit Points: 

315 (42d8 + 126)

Speed: 

30 ft.

STR	DEX	CON	INT	WIS	CHA


11 (+0)

	

16 (+3)

	

16 (+3)

	

21 (+5)

	

14 (+2)

	

16 (+3)

Skills: 

Arcana +17, History +11, Insight +8, Perception +8

Saving Throws: 

DEX +9, CON +9, INT +11, WIS +8

Damage Resistances: 

cold, lightning

Damage Immunities: 

necrotic, poison

Condition Immunities: 

charmed, exhaustion, frightened, paralyzed, poisoned

Senses: 

darkvision 120 ft., passive Perception 18

Languages: 

All

Challenge

20 (25,000 XP)

Proficiency Bonus:

+6

Legendary Resistance (3/Day).If the archlich fails a saving throw, it can choose to succeed instead.
Spirit Jar.If destroyed, the archlich reforms in 1d10 days if it has a spirit jar, reviving with all its hit points. The new body appears in an unoccupied space within the archlich's lair.
Protective Magic (Reaction).The archlich casts Counterspell or Shield in response to the spell's trigger, using the same spellcasting ability as Spellcasting.

Actions
Multiattack: The archlich makes three attacks, using Eldritch Burst or Paralyzing Touch.
Eldritch Burst: Melee or Ranged Spell Attack: +11 to hit, reach 5 ft. or range 120 ft., one target. Hit: 31 (4d12 + 5) force damage.
Paralyzing Touch: Melee Spell Attack: +11 to hit, reach 5 ft., one target. Hit: 15 (3d6 + 5) cold damage, and the target must succeed on a DC 19 Constitution saving throw or be paralyzed until the start of the archlich's next turn.
Spellcasting: The archlich casts one of the following spells, using Intelligence as the spellcasting ability (spell save DC 19): - At will: Detect Magic, Detect Thoughts, Dispel Magic, Fireball, Invisibility, Lightning Bolt, Mage Hand, Prestidigitation
2/day each: Animate Dead, Dimension Door, Plane Shift
1/day each: Chain Lightning, Finger of Death, Power Word Kill, Scrying
Grave Rib Orbit (Recharge 5-6): One creature the archlich can see within 120 feet must make a DC 19 Strength saving throw, taking 9 (2d8) necrotic damage on a failed save. On a failed save, the target is caught in ribs and is restrained until the ribs is destroyed (AC 15; HP 20; Vulnerability to radiant damage; Immunity to Poison and psychic damage).
Legendary Actions

The archlich can take 3 legendary actions, choosing from the options below. Only one legendary action option can be used at a time and only at the end of another creature's turn. The archlich regains spent legendary actions at the start of its turn.

Deathly Teleport: The archlich teleports up to 60 feet to an unoccupied space it can see, and each creature within 10 feet of the space it left takes 11 (2d10) necrotic damage.
Disrupt Life: Each creature that isn't an Undead in a 20-foot radius originating from the archlich must make a DC 19 Constitution saving throw, taking 31 (9d6) necrotic damage on a failed save, or half as much damage on a successful one.
Frightening Gaze: The archlich casts Fear, using the same spellcasting ability as Spellcasting. The archlich can't take this action again until the start of its next turn.
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Pit Fiend: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 0 taken name(s) the recording carried
[path] twist — Lich (is) — "archlich" (call)
[route] caster (artillery) type=Undead mechanics=aura — casts: implied by the kind — "archlich" | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | caster: ✓ ("archlich enthroned") | caster: no line key in the words — the model's read of its quote
[concept] name: provided_name rejected — "an archlich enthroned on a sun of bone…" is the description, not a name
[concept] resolve: archetype=caster type=Undead typeFrom=the route call themes=grave/arcane mind=sapient style=— energy=Necrotic mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: aura
[concept] signature elements: the sun of bone it is enthroned upon [object] | bone-corona that lances and sheds shards at any who close [aura] | grave-cold spellcasting from a throne it never leaves [behavior]
[concept] identity: The archlich does not walk to war — it is borne upon a sun of bone, a whorl of fused skeletons and grave-ivory that hovers and turns, shedding shards and cold pressure as it comes. Every round it fights from the throne's height as a caster should, laying bolts and blasts of grave-cold radiance across the field and letting its bone-sun lash out at anything that closes, so that enemies must fight through the light before they reach the caster. It is patient and utterly unhurried, tasting the fight before committing, and it never flees — if its throne is shattered it rises from it armored in the shards of its own bone-crown.
[concept] lore: An archlich who refused death so often that it built its own heaven: it found no sky to rule, so it fused the skeletons of its slaughtered cult into a sun of bone and enthrones itself at the center, harvesting the dead of whole regions to keep the corona turning.
[reskin] nova capped: "Area Nova" 76 → 66 (the chassis nova obeys the cap: 66 at CR 20)
[reskin] print canon pb: print's +12 on PB +7 reads +11 on this sheet's PB +6; DCs follow
[reskin] print canon defenses: HP 300 -> 315, AC 20 -> 20 — the Lich's at its own CR (a kobold sat at 21 HP where print is 7, critic form-ten 2026-10-01)
[reskin] print canon array: STR 11, DEX 16, CON 16, INT 21, WIS 14, CHA 16 — the Lich's at its own CR; attack +14 -> +11, DC 19 (print's, on this sheet's PB)
[reskin] donor: caster-21 -> CR 20
[reskin] seats: action <- "grave-cold spellcasting from a throne it never leaves" | trait <- "the sun of bone it is enthroned upon"
[reskin] [path] decides: twist on the Lich (the matcher agrees)
[reskin] print canon: "an archlich enthroned on a sun of bone" heads on the Lich — print's rows ride along; the seat stays
[reskin] name_element answered: Grave Bolt = imagery; Grave-Cold Radiance = imagery
[reskin] name element refused: "Grave Bolt" was called imagery, but its element word stands alone — a fused compound makes no claim, a bare one does
[reskin] repair round 1: 1 defect(s) — name "Grave Bolt" is a launcher but the row swings in melee — a crossbow never has reach; use a thrown weapon or a blade
[reskin] mental-anatomy stamp: "Bone Shard" Piercing -> Necrotic (repair exhausted; the engine picks the magical type)
[reskin] class kit: none — the twist path takes no class kit
[reskin] inline declared: "the archlich" — the call's own answer (kind), built from the name
[reskin] inline form: "the archlich" — the model's own reading of the name
[reskin] spell DC coherence: DC 21 -> 19 off Intelligence 21 (print's array stays)
[reskin] save dc derived: DC 21 -> 19 (8 + PB 6 + Intelligence's 5) — no stat on the sheet reached it
[reskin] the sheet's declared ask: relic — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "an archlich enthroned on a sun of bone" -> has (descriptive), head
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (1 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "The archlich's bone-sun shudders and casts off a whorl of grave-ivory " names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The throne is the archlich's heaven and it will not leave it easily: w" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 30 of 30 answered; not true of this body: seal, snare-bolt, herd, rally, heated-body, false-appearance, absorption, spider-climb, terrain-walk, faultless-tracker, web-walker, noxious-aura, uncanny-sense, sealed-body, warded-mending, mimicry, blurred-form, kill-denial
[reskin] menu pruned: action — thrown-burst-seed, phase-slip, snap-shot (the sheet cannot render them)
[reskin] signature idea (action): "The archlich's bone-sun shudders and casts off a whorl of grave-ivory ribs that wheel out and encircle one creature the archlich can see. The target must succeed on a Dexterity saving throw or have the Restrained condition as the orbiting bones lock around it, dragging it a short distance toward the throne and holding it there until the start of the archlich's next turn." [action/save/condition] [family: drag] — menu: snare, condition-payoff, execute, lure, pacify, slow-bolt, sensory-strike, drain, curse-debt, zone-seed, reveal, push-prone, exploiter (+ shelf: delayed-brand, lay-on-hands, aggro-curse, self-invisibility, life-drain, bolt-restrain, bolt-drag, bolt-mark)
[reskin] composed candidates: none action — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: snare (save/condition), lure (save/condition), pacify (save/condition)
[reskin] classification handed to the fit call: mechanic=aura
[reskin] word match declined by the call: lure, pacify, sensory-strike, reveal, push-prone, exploiter, condition-payoff, execute, slow-bolt, drain, curse-debt, bolt-restrain, zone-seed, bolt-drag — the key word does not mean the mechanic here
[reskin] free signature row: action — "snare" quotes nothing the GM typed and matches no key-table verb, but the call names the element it expresses: "the sun of bone it is enthroned upon" — a receipt the trait seat can produce. Earns no clause credit; the twist/class path allows 1 and this is number 1
[reskin] seat takes its clause: "Grave Rib Orbit (Recharge 5-6)" is HANDED "an archlich enthroned on a sun of bone" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature template: snare -> Actions/"Grave Rib Orbit (Recharge 5-6)" ("orbiting bones lock around the target, Restrained, and the party can cut the bon [shape fit, no verb match]")
[reskin] signature idea (trait): "The throne is the archlich's heaven and it will not leave it easily: while the bone-sun turns beneath it, the archlich ignores difficult terrain made of rubble, bone, or corpses, and creatures can't willingly end their movement in the space directly beneath the throne, which the turning corona grinds into splintered ground." [trait/always/movement] [family: zone] — menu: phobia, aberrant-ground, energy-aura, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, shielded-mind, relentless-pursuit, bound, marking-light, relic-object, undead-fortitude, truth-aura, death-burst (+ shelf: bloodied-burst, resonant-body)
[reskin] composed candidates on the menu: trait — composed:zone:terrain (the zone family's options, built before the call looks)
[reskin] declared mechanic leads the menu: trait — relic: relic-object
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does movement; leading: relic-object (always/defense), aberrant-ground (always/movement), relentless-pursuit (always/movement)
[reskin] classification handed to the fit call: mechanic=aura
[reskin] word match declined by the call: aberrant-ground, energy-aura, truth-aura, composed:zone:terrain — the key word does not mean the mechanic here
[reskin] closest refused: trait — "aberrant-ground" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: creatures can't willingly end their movement in the space beneath the )
[reskin] seat answered, but: the call said "The throne is the archlich's heaven and it will not leave it easily: while the bone-sun turns beneath it, the archlich i" is carried by "Throne's Heaven", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("creatures can't willingly end their movement in the space beneath the ") and wrote a trait instead: "Throne's Heaven" -> Traits. The archlich ignores difficult terrain made of rubble, bone, or corpses, and creatures can't willingly end their movemen
[reskin] authored row numbers: "Throne's Heaven" — the call declared 0 number(s) promised
[reskin] free signature row: "Throne's Heaven" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] seat takes its clause: "Throne's Heaven" is HANDED "an archlich enthroned on a sun of bone" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Throne's Heaven" ("The throne is the archlich's heaven and it will not leave it easily: while the bone-sun turns beneath it, the archlich ignores difficult terrain made of rubble, [authored: the catalog held no shape for it]")
[reskin] weapons answered: Grave Bolt = none; Bone Shard = none; Corona Shed = none
[reskin] weapon declined: "Grave Bolt" reads crossbow from its name, but the call answered none — the row carries no weapon
[reskin] weapon table: "Grave Bolt" — a launcher, never thrown, range 80/320
[reskin] chassis nova: "Corona Shed (Recharge 5-6)" — the caster-21's own nova row (its "Area Nova", renamed by the model); geometry, cap and rider lines below are its edits
[reskin] print canon modes: fly off — the Lich has no such mode and the words name none
[reskin] speed by concept: dropped Fly 30 ft. (hover) — the concept's movement set decides
[reskin] languages by mind: "None" -> "Common plus the languages it knew in life" (sapient)
[reskin] print canon type: the call answered type_source=user for undead, but the GM's words do not name it — the Lich's own type stands
[reskin] print canon languages: "Common plus the languages it knew in life" -> "All" — the Lich's
[reskin] print canon row: Actions/Paralyzing Touch — the Lich's second melee row, beside the chassis's
[reskin] print canon attack: "Eldritch Burst" keeps print's hybrid frame — reach 5 ft. or range 120 ft. (the Lich's weapon is thrown)
[reskin] print canon attack: "Bone Shard" -> "Eldritch Burst" — the Lich's own row
[reskin] print canon multiattack: "the archlich makes three attacks, using Eldritch Burst or Paralyzing Touch in any combination." — the Lich's own
[reskin] ranged row off: "Grave Bolt" leaves — the Lich carries no ranged row and the words name none
[reskin] dead wildcard name swept — "Cast Down" was only about "Grave Bolt"; the row drops
[reskin] immunities stamped for type: Undead -> Poison; Exhaustion, Poisoned
[reskin] print canon saves: proficient in DEX, CON, INT, WIS — the Lich's own set, at this sheet's stats and PB 6 (changed DEX)
[reskin] print canon skills: "Arcana +11, Perception +8" -> "Arcana +17, History +11, Insight +8, Perception +8" — the Lich's own skills, each derived from this sheet's stat and PB
[reskin] print canon defenses: immunities Poison; Exhaustion, Poisoned -> Necrotic, Poison; Charmed, Exhaustion, Frightened, Paralyzed, Poisoned; resistances none -> Cold, Lightning — the Lich's own header lines
[reskin] resistances derived withheld: print's Lich owns the line (Cold, Lightning)
[reskin] print canon trait: Spirit Jar — "an archlich enthroned on a sun of bone" is the Lich (print's own row)
[reskin] print canon: chassis row leaves — Actions/"Corona Shed (Recharge 5-6)" is the chassis's own nova (the model renamed it), not the Lich's
[reskin] print canon row: Actions/Spellcasting — print's own list replaces the chassis's
[reskin] print canon row: Reactions/"Protective Magic" — print's own row takes the name back from the engine's
[reskin] print canon legendary: Deathly Teleport, Disrupt Life, Frightening Gaze — the Lich's own kit stands where the chassis's stood
[reskin] multiattack replacement clause: It can replace one attack with a use of Spellcasting to cast *Bestow Curse*.
[reskin] free-row budget by card size: CR 20 sits in band 17-20, where print runs 7-9 rows (p20-p90, Multiattack excluded); this card already carries 10 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] free-row order: "Grave Rib Orbit" [clause, snare] > "Throne's Heaven" [clause, no template] — a receipt row is never displaced by one without, and within a rank a templated row is never displaced by one without
[reskin] free row over budget: Traits/"Throne's Heaven" leaves at ship — this sheet's free-row budget (0) is spent by a row that SHIPPED
[reskin] free-row budget: 2 candidate(s) reached the finished sheet, 1 kept (budget 0) — "Grave Rib Orbit" [action/save/condition]
[reskin] replacement clause re-read: "Spellcasting to cast Bestow Curse" is not on this sheet, so the clause leaves entirely — print's commonest Multiattack carries none
[reskin] typed change asked: 0 kept, 0 refused
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] name check asked: 1 row(s) the model named: "Grave Rib Orbit"
[reskin] name check: "Grave Rib Orbit" promises damage, says damage ("Grave", Necrotic) — no mismatch the engine can confirm
[reskin] audit: [Grave Rib Orbit (Recharge 5-6): The ribs have a De… damage; Immunity to Poison and Psychic damage)"), Grave Rib Orbit (Recharge 5-6): The ribs are refer…he orbit. (about: "the target is caught in ribs"), Grave Rib Orbit (Recharge 5-6): Subject-verb disag…age' throughout. (about: "the ribs is destroyed"), Grave Rib Orbit (Recharge 5-6): The stated exits f… damage; Immunity to Poison and Psychic damage)")]
[reskin] audit defect: Actions/"Grave Rib Orbit" [model-written] high open_ended — The ribs have a Destruction exit clause, but the escape clause is ungrammatical ('the ribs is destroyed') while still being the only exit; a Restrained target cannot reach the ribs at all because Restrained stops movement, so the only rules-legal response is for a third party to attack the ribs. — The restrained target should be able to make a Strength (Athletics) check against the DC as an action to break free, in addition to the destruction exit. (about: "the target is caught in ribs and has the Restrained condition until the ribs is destroyed (AC 15; HP 20; Vulnerability to Radiant damage; Immunity to Poison and Psychic damage)")
[reskin] audit defect: Actions/"Grave Rib Orbit" [model-written] medium other — The ribs are referred to in the singular in the destruct clause ('the ribs is destroyed') and in the plural elsewhere; more importantly, the ribs are an object the archlich 'orbits' but nothing in the block establishes that the archlich has an orbiting rib cage at all — the mechanic reads as a third entity appearing from nowhere. — State that the ribs appear around the target as part of the save; the archlich's own rib sun is the source of the orbit. (about: "the target is caught in ribs")
[reskin] audit defect: Actions/"Grave Rib Orbit" [model-written] high wording — Subject-verb disagreement ('the ribs is destroyed') is formal wording breakage that the deterministic pass would catch, but the entry also uses 'the ribs' as a singular referent throughout, which is internally inconsistent with the plural noun. — Use a consistent singular referent such as 'the rib cage' throughout. (about: "the ribs is destroyed")
[reskin] audit defect: Actions/"Grave Rib Orbit" [model-written] high open_ended — The stated exits for the ribs are destruction or nothing — there is no escape DC and no repeat save for the Restrained condition, and the target cannot aid its own rescue by attacking the ribs because of movement denial; a solo creature's only action is to wait for an ally. — Add a repeat Strength saving throw at the end of each of the target's turns (DC 19) as a self-escape clause, or grant the target the ability to attack the ribs from inside. (about: "until the ribs is destroyed (AC 15; HP 20; Vulnerability to Radiant damage; Immunity to Poison and Psychic damage)")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path twist
[reskin] record reconciled: "Eldritch Burst" no longer imposes Frightened — the clause left, so the record goes with it
[reskin] record reconciled: "Paralyzing Touch" no longer imposes Frightened — the clause left, so the record goes with it
[reskin] done: "Sunbone Archlich" — donor caster-21, CR 20
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] not statted: nothing listed
[reskin] 2014 conversion: one lint-gated call — both printings saved
[harness] enrichment not run (0 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[harness] replay identical to 18-sunbone-archlich.json
```

---

## 19. Ancient Gold Dragon — CR 24

**Input:** `name: Ancient Gold Dragon | `
**Donor:** —
**Signature:** —

### Block
```
Ancient Gold Dragon
Gargantuan dragon, lawful good
Armor Class

22 (Natural Armor)

Hit Points: 

546 (28d20 + 252)

Speed: 

40 ft., fly 80 ft., swim 40 ft.

STR	DEX	CON	INT	WIS	CHA


30 (+10)

	

14 (+2)

	

29 (+9)

	

18 (+4)

	

17 (+3)

	

28 (+9)

Skills: 

Insight +10, Perception +17, Persuasion +16, Stealth +9

Saving Throws: 

DEX +9, CON +16, WIS +10, CHA +16

Damage Immunities: 

Fire

Senses: 

Blindsight 60 ft., Darkvision 120 ft., Passive Perception 27

Languages: 

Common, Draconic

Challenge

24

Proficiency Bonus:

+7

Amphibious.The dragon can breathe air and water.
Legendary Resistance (3/Day).If the dragon fails a saving throw, it can choose to succeed instead.

Actions
Multiattack: The dragon can use its Frightful Presence. It then makes three attacks: one with its bite and two with its claws.
Bite: Melee Weapon Attack: +17 to hit, reach 15 ft., one target. Hit: 21 (2d10 + 10) piercing damage.
Claw: Melee Weapon Attack: +17 to hit, reach 10 ft., one target. Hit: 17 (2d6 + 10) slashing damage.
Tail: Melee Weapon Attack: +17 to hit, reach 20 ft., one target. Hit: 19 (2d8 + 10) bludgeoning damage.
Frightful Presence: Each creature of the dragon's choice that is within 120 feet of the dragon and aware of it must succeed on a DC 24 Wisdom saving throw or become frightened for 1 minute. A creature can repeat the saving throw at the end of each of its turns, ending the effect on itself on a success. If a creature's saving throw is successful or the effect ends for it, the creature is immune to the dragon's Frightful Presence for the next 24 hours.
Breath Weapons (Recharge 5–6): The dragon uses one of the following breath weapons.
Fire Breath: The dragon exhales fire in a 90-foot cone. Each creature in that area must make a DC 24 Dexterity saving throw, taking 71 (13d10) fire damage on a failed save, or half as much damage on a successful one.
Weakening Breath: The dragon exhales gas in a 90-foot cone. Each creature in that area must succeed on a DC 24 Strength saving throw or have disadvantage on Strength-based attack rolls, Strength checks, and Strength saving throws for 1 minute. A creature can repeat the saving throw at the end of each of its turns, ending the effect on itself on a success.
Change Shape: The dragon magically polymorphs into a humanoid or beast that has a challenge rating no higher than its own, or back into its true form. It reverts to its true form if it dies. Any equipment it is wearing or carrying is absorbed or borne by the new form (the dragon's choice).

In a new form, the dragon retains its alignment, hit points, Hit Dice, ability to speak, proficiencies, Legendary Resistance, lair actions, and Intelligence, Wisdom, and Charisma scores, as well as this action. Its statistics and capabilities are otherwise replaced by those of the new form, except any class features or legendary actions of that form.
Legendary Actions

The ancient gold dragon can take 3 legendary actions, choosing from the options below. Only one legendary action option can be used at a time and only at the end of another creature's turn. The ancient gold dragon regains spent legendary actions at the start of its turn.

Detect: The dragon makes a Wisdom (Perception) check.
Tail Attack: The dragon makes a tail attack.
Wing Attack (Costs 2 Actions): The dragon beats its wings. Each creature within 15 feet of the dragon must succeed on a DC 25 Dexterity saving throw or take 17 (2d6 + 10) bludgeoning damage and be knocked prone. The dragon can then fly up to half its flying speed.
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Sunbone Archlich: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 18 taken name(s) the recording carried
[concept] thin but a print creature — keeping route-first: Ancient Gold Dragon
[path] exact — Ancient Gold Dragon (is) — "Ancient Gold Dragon" (code)
[route] dragon type=Dragon mechanics=breath — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | dragon: ✓ ("Ancient Gold Dragon") | dragon: key "dragon" (class body)
[concept] hints: dragon→body ✓ ("Ancient Gold Dragon names a true dragon")
[concept] resolve: archetype=dragon type=Dragon typeFrom=the route call themes=draconic/elemental mind=sapient style=— energy=Fire mix=both identity=✓ lore=✓
[concept] name: provided "Ancient Gold Dragon"
[concept] mechanics: breath
[concept] signature elements: molten-gold fire breath [behavior] | gilded hide and hoard-encrusted scales [body] | overwhelming ancient presence [aura]
[concept] identity: The ancient gold dragon begins combat with its frightful presence and a blast of superheated, molten-gold flame breath that clings and sears. Each round after, it closes to melee, striking with gilded claws and bite while using its overwhelming size and cunning to reposition, protect its hoard, and pin the fight where its breath can catch the most foes. It is not a mindless beast—under pressure it fights to the death with calculated fury, never fleeing, because its hoard is itself.
[concept] lore: An ancient gold dragon is the living memory of a mountain's wealth, a creature that has slept beneath the earth so long it has become gilded by its own hoard, and it wants only to be left alone with its treasures or to prove its worth against any who dare disturb them.
[reskin] 2014 exact: "Ancient Gold Dragon" served from the SRD 5.1 corpus — no call, nothing rephrased (owner's ruling; the 2014 book's own creature)
[harness] enrichment not run (3 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
!! [ENRICHMENT] Failed to enrich Ancient Gold Dragon: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] replay identical to 19-ancient-gold-dragon.json
```

---

## 20. Trench Leviathan — CR 24

**Input:** `a leviathan of the trench whose song drowns fleets`
**Donor:** brute-21 -> CR 24 (invented — no printed peer)
**Signature:** library

### Block
```
Trench Leviathan

Gargantuan Monstrosity, Neutral

AC 22
Initiative +0 (10)

HP 542 (31d20 + 217)

Speed 40 ft., Swim 40 ft.

MOD
SAVE
STR
28
+9
+16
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
14
+2
+9
MOD
SAVE
CON
24
+7
+14
CHA
20
+5
+5

Skills Athletics +16, Perception +9

Senses blindsight 120 ft.; Passive Perception 19

Languages Common

CR 24 (XP 62,000; PB +7)

Traits

Amphibious. The leviathan can breathe air and water.

Legendary Resistance (3/Day). If the leviathan fails a saving throw, it can choose to succeed instead.

Actions

Multiattack. The leviathan makes two Fluke attacks. It can replace one attack with a use of Horrid Display.

Fluke. Melee Attack Roll: +16, reach 15 ft. 18 (2d8 + 9) Bludgeoning damage plus 13 (3d8) Thunder damage.

Drowning Verse (Recharge 5-6). Constitution Saving Throw: DC 24, each creature in a 60-foot Cone. Failure: 78 (12d12) Thunder damage, and the target has the Deafened condition until the end of its next turn. Success: Half damage only.

Horrid Display. Wisdom Saving Throw: DC 24, each creature of the leviathan's choice in a 30-foot Emanation originating from the leviathan that can see or hear it. Failure: The target has the Frightened condition until the end of its next turn. Success: The target is immune to this creature's terror for 24 hours.

Legendary Actions

Legendary Action Uses: 3. Immediately after another creature's turn, the leviathan can expend a use to take one of the following actions. It regains all expended uses at the start of each of its turns.

Trench Lunge. The leviathan moves up to half its Speed without provoking Opportunity Attacks, and it makes one Fluke attack.

Trench Slam. Strength Saving Throw: DC 24, each creature within 10 feet of the leviathan. Failure: The target has the Prone condition.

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
[path] homebrew — "a leviathan of the trench whose song drowns fleets" (call)
[route] brute type=Beast mechanics=aura — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-grappler: ✓ ("a leviathan of the trench") | brute-grappler: no line key in the words — the model's read of its quote | brute-grappler -> brute: a grappler is a mechanic engine and needs a key in the words — the model's read of its quote cannot land it
[concept] name: provided_name rejected — "the leviathan of the trench whose song d…" is the description, not a name
[concept] resolve: archetype=brute type=Beast typeFrom=the route call themes=aquatic/voice mind=sapient style=— energy=Thunder mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: aura
[concept] signature elements: the drowning song of the trench [behavior] | barnacled bone-plated leviathan body [body] | a pressure of sound that rolls through hulls [aura]
[concept] identity: The leviathan opens a battle from beneath the fleet, releasing a low, subsonic verse that rolls through hulls and skull alike, then rises to smash with fluke and body while the song keeps drowning the crew's ears. Round after round it drags itself through the water, battering ships and swimmers with its mass, and it does not retreat — a wounded leviathan only deepens its song into something desperate and crushing. It is a patient, arrogant thing that toys with the surface-dwellers, circling a crippled ship and singing until the timbers split and the last voices fail.
[concept] lore: Old trench-beasts learned that the surface world makes noise — keels, engines, and shouting crews — and the leviathan sings back until the noise stops, feeding on the wrecks that settle to its dark domain.
[reskin] mind tier held: INT stays 10 against "ordinary" — the card's 10 is already ordinary
[reskin] mind tier held: WIS stays 14 against "capable" — the card's 14 is already capable
[reskin] mind tier: CHA 14 -> 20 — the call read this creature as formidable at CR 24
[reskin] donor: brute-21 -> CR 24 (invented — no printed peer)
[reskin] seats: action <- "the drowning song of the trench" | trait <- "barnacled bone-plated leviathan body"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] ranged row off: "Legendary Ranged Attack" leaves with it (it made a Ranged Attack attack)
[reskin] ranged row off: Ranged Attack — this body is not a thrower, a caster, artillery, or a giant, and the concept claims no ranged mode (print: a claw-and-bite body has no ranged row)
[reskin] type honesty: Beast above CR 10 -> Monstrosity (print ceiling: CR 8)
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the leviathan" — the call's own answer (kind), built from the name
[reskin] inline form: "the leviathan" — the model's own reading of the name
[reskin] save dc derived: DC 23 -> 24 (8 + PB 7 + the sheet's best 9) — no stat on the sheet reached it
[reskin] the sheet's declared ask: none — the route call named no mechanic
[reskin] alignment by mind: Unaligned -> Neutral — a Monstrosity with INT 10 can hold an ethic (print: 0 of 329 Unaligned blocks speak)
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a leviathan of the trench whose song drowns fleets" -> has (mechanical) [asked: save_area] [askMechanic: dazzle]
[reskin] open asks handed to the idea call: "a leviathan of the trench whose song drowns fleets" [dazzle]
[reskin] idea anchored: action — "The leviathan's subsonic song keeps sounding after it calls — a dread " answers the GM's "a leviathan of the trench whose song drowns fleets"
[reskin] idea unanchored: trait — "The leviathan tastes the water for a dying fleet: it automatically sen" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 27 of 27 answered; not true of this body: shield-bash, herd, drain, shell-withdraw, rally, coating, heated-body, false-appearance, absorption, bloodied-burst, adhesive, spider-climb, aberrant-ground, web-walker, energy-aura, noxious-aura, marking-light, sealed-body, warded-mending, gaze-aura, hook-rider, life-drain
[reskin] pick: "a leviathan of the trench whose song drowns fleets" — lure (partial); not acted on: called partial, not exact — missing: sinking fleets is not modeled; charm only draws creatures within 120 feet toward it, no mass drownin
[reskin] menu: taste stands down — action answers the GM's "a leviathan of the trench whose song drowns fleets", so role and style do not filter the menu (legality still does); 11 template(s) offered
[reskin] menu pruned: action — push-prone, thrown-burst-seed (the sheet cannot render them)
[reskin] signature idea (action): "The leviathan's subsonic song keeps sounding after it calls — a dread pulse boils up from the water around it, and any creature that hears it (the Deafened condition the leviathan inflicts grants no shelter) must succeed on a Wisdom saving throw or be Frightened of the leviathan until the end of its next turn, its mind seized by the deep below." [action/save/condition] [family: zone] — menu: escalating-dread, terror-pulse, exploiter, execute, lure, pacify, slow-bolt, sensory-strike, disarm, curse-debt, reveal (+ shelf: delayed-brand, second-wind, aggro-curse, self-invisibility, focus, patient-defense, lay-on-hands, feint-slip, answering-strike, riposte, stunning-strike, charge-push, pounce, charge, isolation)
[reskin] lead by this seat's own clause: action — "dazzle" from the clause this seat serves, not the sheet's "none"
[reskin] composed candidates: none action — the zone family composes a trait and this is the action seat
[reskin] declared mechanic leads the menu: action — dazzle: sensory-strike, reveal
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: sensory-strike (save/condition), reveal (save/condition), escalating-dread (save/condition)
[reskin] keys would have bound: action — lure (song)
[reskin] classification handed to the fit call: mechanic=aura shape=save_area
[reskin] word match declined by the call: sensory-strike, reveal, escalating-dread, lure, pacify — the key word does not mean the mechanic here
[reskin] pick kept on the GM's own words: action — "terror-pulse" has no key-table verb, but the call quotes "a leviathan of the trench whose song drowns fleets" from the description
[reskin] value check: "Drowning Verse (2/Day)" EV 16 vs floor 15.1 (the whole Multiattack (2 attacks)) — worth the trade
[reskin] row renamed for uniqueness: "Drowning Verse (2/Day)" collides with a row on the sheet — "Horrid Display (2/Day)", its template's own name
[reskin] signature template: terror-pulse -> Actions/"Horrid Display (2/Day)" ("The leviathan's dread pulse is an area emanation that frightens those who hear i [shape fit, no verb match]")
[reskin] trait gated by AC: "guarded-stance" is off the menu — AC 22 already beats print's 19 at CR 24, and print ships no persistent Disadvantage-to-be-hit trait (0 of 329)
[reskin] menu pruned: trait — guarded-stance (the sheet cannot render them)
[reskin] signature idea (trait): "The leviathan tastes the water for a dying fleet: it automatically senses the location of any creature within range that has the Deafened, Frightened, or Poisoned condition, and of any structure or vessel reduced to half its hit points or fewer — the wreck's own noise calling the song down." [trait/always/defense] [family: sentinel] — menu: phobia, terrain-walk, faultless-tracker, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, uncanny-sense, berserk, shielded-mind, relentless-pursuit, bound, undead-fortitude, mimicry, truth-aura, fear-aura, evasion, guarded-stance (+ shelf: resonant-body, weapon-lodge)
[reskin] lead by this seat's own clause: trait — "dazzle" from the clause this seat serves, not the sheet's "none"
[reskin] composed candidates: none trait — the sentinel family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does defense; leading: bloodied-fury (always/defense), death-restoration (always/defense), uncanny-sense (always/defense)
[reskin] classification handed to the fit call: mechanic=aura shape=save_area
[reskin] word match declined by the call: fear-aura, blood-frenzy, relentless-pursuit — the key word does not mean the mechanic here
[reskin] trait declined: "Wreck-Sense" — no receipt of any kind: no quote, no concept key, and the call named none of this creature's own elements for it (decoration, not a signature)
[reskin] sort: "a leviathan of the trench whose song drowns fleets" — not something a row can do (story and description of the creature)
[reskin] weapons answered: Fluke = none
[reskin] chassis nova: "Drowning Verse (Recharge 5-6)" — the brute-21's own nova row (its "Area Nova", renamed by the model); geometry, cap and rider lines below are its edits
[reskin] amphibious by concept: a creature of the deep breathes both (print: the Sea Hag's)
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] name-canon stands down: the path answered homebrew on "a leviathan of the trench whose song dro" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] reach follows the body: Actions/"Fluke" reach 10 → 15 ft. on a Gargantuan body (print's modal reach at that size)
[reskin] dead control row: "Horrid Display" sheds its gate — no damage, no KO condition; it joins the Multiattack menu instead
[reskin] multiattack replacement clause: It can replace one attack with a use of Horrid Display.
[reskin] sheet lint: stock-template-name: Actions/Horrid Display: is the stock name of the "terror-pulse" template
[reskin] lint: stock-template-name: Actions/Horrid Display: is the stock name of the "terror-pulse" template
[reskin] name check asked: 4 row(s) the model named: "Fluke", "Drowning Verse", "Umbral Pounce", "Trench Slam"
[reskin] name check: "Fluke" promises damage, says damage ("Fluke", Bludgeoning) — no mismatch the engine can confirm
[reskin] name check: "Drowning Verse" promises damage, says damage ("Drowning", Thunder) — no mismatch the engine can confirm
[reskin] name check: "Umbral Pounce" promises damage, says damage ("Pounce", Bludgeoning) — no mismatch the engine can confirm
[reskin] name check: "Trench Slam" promises condition (Prone), says damage ("Slam", Bludgeoning) — confirmed mismatch: the row deals no damage; no rename offered
[reskin] name check not paid: "Trench Slam" — a Legendary Actions row; only an action offered in an attack's place is paid; it takes the rename path
audit finding below confidence gate: Trench Slam A legendary action that costs a use and deals no damage, only knocking targets Prone, is a nuisance rather than the 'slam' the fiction promises.
[reskin] audit: [Umbral Pounce: The adjective 'Umbral' promises sha…d-strike it actually is. (about: "Umbral Pounce"), Drowning Verse (Recharge 5-6): The stated goal is …ic assault. (about: "Success: Half damage only.")]
[reskin] audit rename: "Umbral Pounce" -> "Trench Lunge"
[reskin] audit defect: Actions/"Drowning Verse" [catalog] medium undelivered — The stated goal is a song that 'drowns' fleets, yet the row inflicts nothing on a failed save but Thunder damage and Deafened — no drowning, suffocation, or water effect is defined or created. — Reinforce the drowning fiction with a defined water or suffocation mechanic, or reframe the row as pure sonic assault. (about: "Success: Half damage only.")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] done: "Trench Leviathan" — donor brute-21, CR 24
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open; 1 not a row
[reskin] not statted: nothing listed
[harness] enrichment not run (0 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[harness] replay identical to 20-trench-leviathan.json
```

---

## 21. Owlbear — CR 3

**Input:** `name: Owlbear | `
**Donor:** brute-2 -> CR 3
**Signature:** dropped

### Block
```
Owlbear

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

Multiattack. The owlbear makes two Rend attacks.

Rend. Melee Attack Roll: +7, reach 5 ft. 14 (2d8 + 5) Slashing damage.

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
!! [ENRICHMENT] Failed to enrich Trench Leviathan: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 20 taken name(s) the recording carried
[concept] thin but a print creature — keeping route-first: Owlbear
[path] exact — Owlbear (is) — "Owlbear" (code)
[route] brute type=Monstrosity mechanics=grapple — casts: the call reads no worked magic here | hold_shape refused: the call answered grip but offered no quote | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute: ✓ ("Owlbear") | brute: no line key in the words — the model's read of its quote
[concept] resolve: archetype=brute type=Monstrosity typeFrom=the route call themes=bestial/terror mind=bestial style=— energy=— mix=physical identity=✓ lore=✓
[concept] name: provided "Owlbear"
[concept] mechanics: grapple
[concept] signature elements: screaming owl-bear hybrid body with hooked beak and crushing forelimbs [body] | grabbing and pinning prey under its weight [behavior] | furious, unrelenting bestial aggression [behavior]
[concept] identity: The owlbear crashes into the fight in a screaming half-lope, half-flight, raking with its hooked beak before pinning prey under its crushing forelimbs; there is no feint and no cleverness, only relentless forward pressure. Round after round it hooks with the beak and bears down with its crushing arms, shrugging off blows on its matted hide. It does not flee and does not strategize — wounded, it only grows more furious and more committed, fighting until one side stops moving.
[concept] lore: A wizard's crossbred guardian gone feral, the owlbear's only want is meat and territory, and it defends both without hesitation against anything that crosses its path.
[reskin] print canon defenses: HP 66 -> 59, AC 12 -> 13 — the Owlbear's at its own CR (a kobold sat at 21 HP where print is 7, critic form-ten 2026-10-01)
[reskin] print canon array: STR 20, DEX 12, CON 17, INT 3, WIS 12, CHA 7 — the Owlbear's at its own CR; attack +5 -> +7, DC 15 (print's)
[reskin] donor: brute-2 -> CR 3
[reskin] seats: action <- "grabbing and pinning prey under its weight" | trait <- "screaming owl-bear hybrid body with hooked beak and crushing forelimbs"
[reskin] [path] decides: exact on the Owlbear (the matcher agrees)
[reskin] print canon: "Owlbear" is a print creature — the seats stand down; print's own rows are the composition
[reskin] class kit: none — the exact path takes no class kit
[reskin] inline by rule: "the owlbear" — the call answered "the owlbear" (kind), which the name does not support
[reskin] inline form: "the owlbear" — the model's own reading of the name
[reskin] save dc derived: DC 12 -> 15 (8 + PB 2 + the sheet's best 5) — no stat on the sheet reached it
[reskin] the sheet's declared ask: grapple — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "Owlbear" -> has (descriptive), head
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause; the call rolls unanchored as before
[reskin] idea unanchored: action — "The owlbear hooks a clawed forelimb into its prey and bears it down — " names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The owlbear is relentless: while it is wounded, it screams and surges " names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 33 of 33 answered; not true of this body: shield-bash, active-toll, random-ray, herd, drain, shell-withdraw, rally, coating, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, aberrant-ground, web-walker, energy-aura, noxious-aura, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, death-burst, life-drain
[reskin] weapons answered: Beak = none; Crushing Hug = none
[reskin] print canon speed: modes climb — the Owlbear's
[reskin] print canon senses: "darkvision 60 ft." — the Owlbear's
[reskin] speed by concept: added Climb 30 ft. — the concept's movement set decides
[reskin] print canon type: the call answered type_source=user for monstrosity, but the GM's words do not name it — the Owlbear's own type stands
[reskin] print canon speed: 30 ft. -> 40 ft. — the Owlbear's walk; the concept's other modes stay
[reskin] print canon speed: Climb -> 40 ft. — the Owlbear's own
[reskin] print canon attack: "Beak" -> "Rend" — the Owlbear's own row
[reskin] print canon multiattack: "the owlbear makes two Rend attacks." — the Owlbear's own, added (the chassis carried none; the Owlbear makes two Rend attacks — canaries 2026-10-12)
[reskin] languages held: None stands — INT 3 on a Monstrosity speaks nothing, whatever the mind read said
[reskin] print canon saves: proficient in nothing — the Owlbear's own set, at this sheet's stats and PB 2 (changed STR)
[reskin] print canon skills: "Athletics +7, Perception +3" -> "Perception +5" — the Owlbear's own skills, each derived from this sheet's stat and PB
[reskin] lint: 0 findings
[reskin] audit: nothing flagged
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 0 of 0 · path exact
[reskin] done: "Owlbear" — donor brute-2, CR 3
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] not statted: nothing listed
[harness] enrichment not run (3 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
!! [ENRICHMENT] Failed to enrich Owlbear: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] replay identical to 21-owlbear.json
```

---

## 22. Goblin Boss — CR auto  [SKIPPED: not replayable]

**Why:** the CR the user did not set is rolled locally (rollRandomCR) and lands in the route prompt

_Strict replay does not run this generation: it does not depend only on its inputs, by the
product's own design. The live modes still do._

---

## 23. Vashka the Red — CR 6

**Input:** `name: Vashka the Red | A hobgoblin warlord in lacquered plate who fights from a shield wall and never breaks ranks.`
**Donor:** defender-5 -> CR 6
**Signature:** library

### Block
```
Vashka the Red

Medium Humanoid, Lawful Evil

AC 19
Initiative +1 (11)

HP 93 (17d8 + 17)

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
12
+1
+1
WIS
10
+0
+0
MOD
SAVE
CON
12
+1
+4
CHA
9
-1
-1

Skills Athletics +7, Perception +3

Senses Passive Perception 13

Languages Common, Goblin

CR 6 (XP 2,300; PB +3)

Traits

Hold the Line. While Vashka is within 5 feet of an ally that is not Incapacitated, Vashka cannot be moved against its will and has Advantage on saving throws against being Frightened or Charmed.

Pack Tactics. Vashka has Advantage on an attack roll against a creature if at least one of Vashka's allies is within 5 feet of the creature and the ally doesn't have the Incapacitated condition.

Actions

Multiattack. Vashka makes two attacks, using Longsword or Longbow in any combination. It can replace one attack with a use of Anchor the Wall.

Longsword. Melee Attack Roll: +7, reach 5 ft. 17 (3d8 + 4) Slashing damage.

Longbow. Ranged Attack Roll: +7, range 150/600 ft. 18 (4d6 + 4) Piercing damage.

Anchor the Wall. Strength Saving Throw: DC 15, each creature within 5 feet. Failure: The target has the Restrained condition until the end of its next turn.

Reactions

Riposte. Trigger: A creature within 5 feet of Vashka misses it with a melee attack roll. Response: Vashka makes one Longsword attack against that creature.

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
[harness] restored 22 taken name(s) the recording carried
[path] filled: the head clause names the Hobgoblin Warrior, a people — a fighter who is visibly one stands on its printed body (owner's ruling, 2026-11-15)
[path] class_npc — Hobgoblin Warrior (is) — class fighter — "warlord" (call)
[route] defender type=Humanoid mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | defender-leader: ✓ ("hobgoblin warlord") | defender-leader -> defender: the concept's VERB outranks the noun (key "shield wall", class verb) | defender: key "shield wall" (class verb)
[concept] name: "Vashka the Red" — the Name field, beside a description; the field is the fact, the call is not asked
[concept] resolve: archetype=defender type=Humanoid typeFrom=the route call themes=armed/terror mind=sapient style=— energy=— mix=physical identity=✓ lore=✓
[concept] name: provided "Vashka the Red"
[concept] mechanics: none claimed
[concept] signature elements: lacquered plate shield wall [object] | never breaks ranks [behavior] | punishes anyone who slips past the line [behavior]
[concept] identity: Vashka the Red opens by anchoring a lacquered shield wall and letting the enemy come to him, his plate turning aside the first blows while he reads the line for the weakest point. Every round after that he holds formation as a living lock — shoulder to shield, punishing any foe who tries to slip past or flank by driving them back with a brutal, disciplined strike. Under pressure he does not flee; he tightens the wall, gives ground only by inches, and fights to the death rather than break ranks.
[concept] lore: Vashka the Red was forged by a hobgoblin legion that makes soldiers into warlords, and he wants nothing more than to hold one perfect line until every enemy that tested it is dead at its foot.
[reskin] the concept outranks the alias: the Hobgoblin Warrior is a Fey and the concept reads Humanoid — the words RESEMBLE it, they do not name it, so the alias match stands down. Print canon is decided separately and may still run on this sheet
[reskin] print canon array: STR 18, DEX 12, CON 12, INT 10, WIS 10, CHA 9 — the Hobgoblin Warrior's, STR fitted to +7
[reskin] donor: defender-5 -> CR 6
[reskin] row gated out: Guard Aura (aura) — the concept did not claim this mechanic
[reskin] seats: action <- "never breaks ranks" | trait <- "lacquered plate shield wall"
[reskin] [path] decides: class_npc on the Hobgoblin Warrior · class fighter (the matcher would have said homebrew)
[reskin] print canon: "Vashka the Red — A hobgoblin warlord in lacquered plate who fights from a shield wall and never breaks ranks." heads on the Hobgoblin Warrior — print's rows ride along; the seat stays
[reskin] repair round 1: 1 defect(s) — rename for "Melee Attack" takes the shelf's own row name "Shield Bash" — that name belongs to a template this sheet may still receive; choose another
[reskin] class kit: guarded-stance yields — AC 19 already beats print's 15 at CR 6, and print ships no persistent Disadvantage-to-be-hit trait (0 of 329)
[reskin] class kit: fighter — "warlord": Riposte (riposte)
[reskin] proper noun: "Vashka the Red" — the Name field is a person, not a kind (no print match, no article in the words)
[reskin] inline declared: "Vashka" — the call's own answer (person), built from the name
[reskin] inline form: "Vashka" — the model's own reading of the name
[reskin] the sheet's declared ask: none — the route call named no mechanic
[reskin] lacks asked: nothing taken away
[reskin] lacks not claimed: "never breaks ranks" reads like a lack to the words, and the call's list did not name it
[reskin] clauses: "Vashka the Red — A hobgoblin warlord in lacquered plate" -> has (descriptive), head | "fights from a shield wall" -> has (mechanical) [asked: attack] | "never breaks ranks" -> has (mechanical) [asked: buff_self] [askMechanic: harden]
[reskin] open asks handed to the idea call: "fights from a shield wall" · "never breaks ranks" [harden] (1 descriptive head(s) withheld — the call is shown asks, not the creature)
[reskin] idea anchored: action — "Vashka locks his lacquered shield wall in place. Until the start of hi" answers the GM's "never breaks ranks"
[reskin] idea unanchored: trait — "Vashka's lacquered plate is a shield wall in itself: while he has not " names none of the 2 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 27 of 27 answered; not true of this body: seal, active-toll, random-ray, shell-withdraw, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, uncanny-sense, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, kill-denial, hook-rider, life-drain
[reskin] pick: "fights from a shield wall" — none (none); not acted on: no template — missing: no template gives a shield-wall fighting mode or shield-based formation bonus
[reskin] pick: "never breaks ranks" — none (none); not acted on: no template — missing: no template prevents disengagement, retreat, or morale breaking
[reskin] menu: taste stands down — action answers the GM's "never breaks ranks", so role and style do not filter the menu (legality still does); 18 template(s) offered
[reskin] menu pruned: action — snap-shot (the sheet cannot render them)
[reskin] signature idea (action): "Vashka locks his lacquered shield wall in place. Until the start of his next turn, any creature that moves within his reach or attempts to leave it must succeed on a Strength saving throw or have its Speed reduced to 0 until the end of its turn, as Vashka braces and shoulders it back into line." [action/save/movement] [family: sentinel] — menu: throw-retrieve, shield-bash, ground-burst, terror-pulse, slow-bolt, disarm, push-prone, herd, curse-debt, reveal, wind-up, thrown-burst, execute, lure, pacify, escalating-dread, sensory-strike, thrown-burst-seed (+ shelf: delayed-brand, patient-defense, lay-on-hands, second-wind, aggro-curse, self-invisibility, rally, rampage, focus, feint-slip, stunning-strike, charge-push, affliction, contagion, pounce, isolation, bolt-restrain, bolt-drag, bolt-mark, charge)
[reskin] lead by this seat's own clause: action — "harden" from the clause this seat serves, not the sheet's "none"
[reskin] composed candidates: none action — the sentinel family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires save/does movement; leading: slow-bolt (save/movement), disarm (save/movement), shield-bash (save/condition)
[reskin] keys would have bound: action — rally (shield)
[reskin] classification handed to the fit call: shape=attack
[reskin] word match declined by the call: slow-bolt, disarm, shield-bash, push-prone, ground-burst — the key word does not mean the mechanic here
[reskin] closest refused: action — "push-prone" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: a stance that reduces a mover's Speed to 0 within the creature's reach)
[reskin] seat authored nothing: action — the call was asked to write an action for "Vashka locks his lacquered shield wall in place. Until the start of hi" and wrote no row of that kind (refused: "Brace the Line" — the row does nothing on a failed save — say what the target suffers: a condition it gains, a forced movement, or damage)
[reskin] seat asked again: action — the first answer was refused ("Brace the Line" — the row does nothing on a failed save — say what the target suffers: a condition it gains, ); asking once more with the reason
[reskin] authored row answers the GM: action — "Anchor the Wall" was written for "never breaks ranks", so it is NOT a free row and never competes for the free-row slot; the card ceiling still governs it
[reskin] seat authored the row: action — the call refused every template for no_fit ("a stance that reduces a mover's Speed to 0 within the creature's reach") and wrote an action instead: "Anchor the Wall" -> Actions. *Strength Saving Throw*: DC 15, each creature within 5 feet. *Failure:* The target has the Restrained condition until th
[reskin] authored row numbers: "Anchor the Wall" — the call declared (unanswered) number(s) promised
[reskin] seat landed on the second try: action — "Anchor the Wall" after ""Brace the Line" — the row does nothing on a failed save — say what the target s"
[reskin] seat takes its clause: "Anchor the Wall" is HANDED "fights from a shield wall" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature authored: no template — the seat wrote it -> Actions/"Anchor the Wall" ("Vashka locks his lacquered shield wall in place. Until the start of his next turn, any creature that moves within his reach or attempts to leave it must succeed [authored: the catalog held no shape for it]")
[reskin] trait gated by AC: "guarded-stance" is off the menu — AC 19 already beats print's 15 at CR 6, and print ships no persistent Disadvantage-to-be-hit trait (0 of 329)
[reskin] menu pruned: trait — guarded-stance (the sheet cannot render them)
[reskin] signature idea (trait): "Vashka's lacquered plate is a shield wall in itself: while he has not moved from his position since the start of his last turn, he has advantage on saving throws against being moved or knocked prone, and any creature that misses him with a melee attack while he is braced takes bludgeoning damage as the plate edge slams back." [trait/always/defense] [family: body-reaction] — menu: phobia, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, guarded-stance, undead-fortitude, truth-aura, fear-aura, evasion
[reskin] composed candidates: none trait — the body-reaction family has no payload that does "defense" (it offers damage, condition, movement)
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does defense; leading: bloodied-fury (always/defense), death-restoration (always/defense), shielded-mind (always/defense)
[reskin] keys would have bound: trait — pack-tactics (shield wall, ranks, never breaks ranks)
[reskin] classification handed to the fit call: shape=attack
[reskin] word match declined by the call: bloodied-fury, death-restoration, shielded-mind, undead-fortitude, evasion, phobia, blood-frenzy, pack-tactics, berserk, relentless-pursuit, bound, truth-aura, fear-aura — the key word does not mean the mechanic here
[reskin] closest refused: trait — "guarded-stance" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: when a creature misses Vashka with a melee attack while braced, his la)
[reskin] seat answered, but: the call said "while he has not moved from his position since the start of his last turn, he has advantage on saving throws against bei" is carried by "Anchor the Wall", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("when a creature misses Vashka with a melee attack while braced, his la") and wrote a trait instead: "Anchor the Wall" -> Traits. While Vashka has not moved from his position since the start of his last turn, Vashka has advantage on saving throws aga
[reskin] authored row numbers: "Anchor the Wall" — the call declared 0 number(s) promised
[reskin] trait declined — the name is taken: "Anchor the Wall" already names a row on this sheet and there is no other name for it (it carries no template name); the engine will not mint one, so the row leaves and the fallback stands in
[reskin] sort: "fights from a shield wall" — already on the sheet as "Anchor the Wall" (Holds creatures in place, keeping the line)
[reskin] credit check: 2 request(s) — 0 yes, 1 part, 1 no
[reskin] credit check reopened: "never breaks ranks" — "Anchor the Wall" no longer answers it (the row stays); the call says the sheet does not do it: no rank discipline, immobility, or refusal to withdraw; nothing reflects staying in ranks
[reskin] repair: 1 clause(s) with no row — "never breaks ranks"; one targeted call with the sheet as context
[reskin] repair answer: attacks 0, saves 0, traits 1, reactions 0, answered [], unplaced []
[reskin] condition relation: "Hold the Line" — the call reads its condition as none, so no condition is recorded against it
[reskin] repaired sheet: 2 attack row(s), 0 save, 1 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] weapons answered: Shield Bash = none; Javelin = javelin
[reskin] weapon dice follow the weapon: "Javelin" is a javelin (d6) — "17 (3d8 + 4)" becomes "18 (4d6 + 4)", print's rule of keeping the die and scaling the count
[reskin] print canon type: the call answered type_source=user for humanoid, but the GM's words do not name it — the Hobgoblin Warrior's own type stands
[reskin] print canon alignment: Lawful Neutral -> Lawful Evil — the Hobgoblin Warrior's (the Kobold printed Chaotic Neutral — the critic's second species read)
[reskin] print canon type: Humanoid stays — the Hobgoblin Warrior is the class's BODY on this path, not this creature's kind (print's own NPC blocks are all Humanoid)
[reskin] print canon languages: "Goblin, Common" -> "Common, Goblin" — the Hobgoblin Warrior's
[reskin] print canon attack: "Lacquer-Plated Strike" -> "Longsword" — the Hobgoblin Warrior's own row
[reskin] print canon attack: "Javelin" -> "Longbow" — the Hobgoblin Warrior's own ranged row
[reskin] print canon trait: Pack Tactics — "Vashka the Red — A hobgoblin warlord in lacquered plate who fights from a shield wall and never breaks ranks." is the Hobgoblin Warrior (print's own row)
[reskin] class weapon: "longsword" and "longbow" already names a row on this body — no row is renamed to it (fix F: one name, one row)
[reskin] multiattack replacement clause: It can replace one attack with a use of Anchor the Wall.
[reskin] free-row budget by card size: CR 6 sits in band 6-9, where print runs 3-5 rows (p20-p90, Multiattack excluded); this card already carries 6 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] 2024 caps: "Hold the Line" — a condition or game term shipped lowercase
[reskin] lint fixed: vocab-adjacent — the lint's own deterministic surgery, applied before the gate reads the sheet
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] name check asked: 2 row(s) the model named: "Hold the Line", "Anchor the Wall"
[reskin] name check: "Hold the Line" promises protection — no mismatch the engine can confirm
[reskin] name check: "Anchor the Wall" promises condition (Restrained) — no mismatch the engine can confirm
audit span not verbatim, dropped: Anchor the Wall It can replace one attack with a use of Anchor the Wall.
[reskin] audit: [Hold the Line: Hold the Line's name and fiction pr…about: "Vashka cannot be moved against its will")]
[reskin] audit defect: Traits/"Hold the Line" [model-written] low undelivered — Hold the Line's name and fiction promise that Vashka holds a line in a shield wall, but the mechanics grant only personal movement immunity and personal save Advantage; it does nothing to protect the adjacent allies the fiction and the Multiattack's shield-wall posture imply. — Have the trait extend some benefit to the qualifying adjacent ally — e.g. the ally also gains the movement immunity or save Advantage while within 5 feet — so the row delivers the wall rather than a solo bodyguard. (about: "Vashka cannot be moved against its will")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] clause id by substring: "Riposte" carries "warlord" which is not a whole clause — the seat surgery cut it; resolved to cl_zvh3r1
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 0 of 0 · path class_npc
[reskin] done: "Vashka the Red" — donor defender-5, CR 6
[reskin] ledger: 2 ask(s) — 2 answered (1 by receipt or anchor, 0 handed, 1 by the sort), 0 mismatch, 0 open
[reskin] not statted: 1 listed — "fights from a shield wall" (part)
[harness] enrichment not run (0 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[judge] 2 request(s): 1 yes, 1 part, 0 no
[judge] "fights from a shield wall" — part (Hold the Line) — missing: actual shield wall/shield; only holds line near an ally [engine: answered (Anchor the Wall)]
[judge] "never breaks ranks" — yes (Hold the Line) [engine: answered (Hold the Line)]
[harness] replay identical to 23-vashka-the-red.json
```

---

## 24. Hollow Titan Clutch — CR 9

**Input:** `A Large insectile horror. It has four scythe-arms, a spitting maw, and a shell that sheds acid. It fights by pinning prey with two arms and carving with the others.`
**Donor:** brute-8-grappler -> CR 9
**Signature:** dropped

### Block
```
Hollow Titan Clutch

Large Monstrosity, Unaligned

AC 15
Initiative -1 (9)

HP 161 (19d10 + 57)

Speed 40 ft.

MOD
SAVE
STR
18
+4
+8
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
17
+3
+7
CHA
6
-2
-2

Skills Athletics +8, Perception +6

Immunities Acid

Senses darkvision 60 ft.; Passive Perception 16

Languages None

CR 9 (XP 5,000; PB +4)

Traits

Sloughing Resin. At the start of each of the titan clutch's turns, the clutch's shell coats its Scythe-Arm and Spitting Maw attacks with corrosive resin until the end of the turn, dealing an extra 14 (4d6) Acid damage on a hit, and any creature that begins its turn Grappled by the clutch takes 14 (4d6) Acid damage.

Actions

Multiattack. The titan clutch makes two attacks, using Spitting Maw, Scythe-Arm Strike, or Scythe-Arm in any combination.

Scythe-Arm. Melee Attack Roll: +8, reach 10 ft. 17 (3d8 + 4) Slashing damage plus 11 (2d10) Acid damage. If the target is a Large or smaller creature, it has the Grappled condition (escape DC 16). While Grappled, the target has the Restrained condition.

Spitting Maw. Melee Attack Roll: +8, reach 5 ft. 17 (3d8 + 4) Piercing damage.

Scythe-Arm Strike. Melee Attack Roll: +8, reach 5 ft. 17 (3d8 + 4) Slashing damage.

📁
Move to folder
👤
Create NPC
🔄
Regenerate
🗑️
Delete

Missing from this sheet: “a shell that sheds acid”.
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Vashka the Red: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 0 taken name(s) the recording carried
[path] homebrew — "A Large insectile horror. It has four scythe-arms, a spitting maw, and a shell t" (call)
[route] brute-grappler type=Monstrosity mechanics=grapple, engulf — casts: the call reads no worked magic here | hold_shape: grip on the GM's own words "pinning prey with two arms" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-grappler: ✓ ("pinning prey with two arms and carving w") | brute-grappler: no line key in the words — the model's read of its quote
[concept] resolve: archetype=brute type=Monstrosity typeFrom=the route call themes=bestial/venomous mind=bestial style=grappler energy=Acid mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: grapple, engulf
[concept] signature elements: two arms pin while two carve [behavior] | four scythe-arms [body] | acid-shedding shell [body]
[concept] identity: A four-armed scythe horror that opens by spitting a caustic gob to stagger a target, then lunges to clamp two scythe-arms into a pinning hold while the other two carve the held prey apart. It never releases early and never retreats, its shedding acid shell punishing anyone who strikes it or lingers in its reach, so bloodied quarry only makes it clamp tighter and cut faster.
[concept] lore: Hatched from a clutch buried in the acid-fouled hollow of a dead titan's shell, it wants nothing but a warm struggling body to hold still beneath its blades.
[reskin] mind tier held: INT stays 4 against "feeble" — the call read this creature as bestial, and the card's 4 is already that dim
[reskin] mind tier held: CHA stays 6 against "feeble" — the card's 6 is already feeble
[reskin] mind tier: WIS 12 -> 15 — the call read this creature as capable at CR 9
[reskin] donor: brute-8-grappler -> CR 9
[reskin] seats: action <- "two arms pin while two carve" | trait <- "four scythe-arms"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] named part stands down: "Scythe" — the naming call already named this "Scythe-Arm" and answered that it is no weapon; its name stands
[reskin] named parts: Spitting Maw (clone, Grappled) — the user's words, the engine's numbers
[reskin] one row holds: "Spitting Maw" keeps no grab of its own — another attack on this sheet already grapples
[reskin] named parts landed: 1 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the titan clutch" — the call's own answer (kind), built from the name
[reskin] inline form: "the titan clutch" — the model's own reading of the name
[reskin] the sheet's declared ask: grapple — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] the clause is its own quote: limit "at_will" stands on "a shell that sheds acid" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "A Large insectile horror" -> has (header) | "It has four scythe-arms" -> has (mechanical) [asked: attack] [askMechanic: grapple] | "a spitting maw" -> has (mechanical) [asked: save_single] [askMechanic: dazzle] | "a shell that sheds acid" -> has (mechanical) [asked: on_being_hit/at_will/attack] [askMechanic: retaliate] | "It fights by pinning prey with two arms" -> has (mechanical) [asked: condition] [askMechanic: grapple] | "carving with the others" -> has (mechanical) [asked: attack] [askMechanic: escalate]
[reskin] answered by the chassis: "It fights by pinning prey with two arms" asks grapple and "Scythe-Arm" already carries it (declared imposes) — no row is requested for it, and the row now carries the GM's words
[reskin] open asks handed to the idea call: "It has four scythe-arms" [grapple] · "a shell that sheds acid" [retaliate] · "carving with the others" [escalate]
[reskin] idea anchored: action — "As the titan clutch lands a Scythe-Arm attack, its second pair of blad" answers the GM's "It has four scythe-arms"
[reskin] idea unanchored: trait — "The titan clutch's shell is a living sieve of acid: at the start of ea" names none of the 3 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 32 of 32 answered; not true of this body: shield-bash, active-toll, random-ray, herd, drain, rally, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, terrain-walk, aberrant-ground, faultless-tracker, web-walker, energy-aura, uncanny-sense, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, death-burst, life-drain
[reskin] engulf engine withheld: Bonus Actions/"Swallow" leaves — the route call read this creature's hold as grip, not contain; the grapple stands and citations of the row are swept
[reskin] pick: "It has four scythe-arms" — none (none); not acted on: no template — missing: Number of scythe-arms and their use for pinning is already covered by the Scythe-Arm row; no templat
[reskin] pick: "a shell that sheds acid" — none (none); not acted on: no template — missing: An acid-shedding shell/reactive acid splash; the Scythe-Arm row only adds acid on its own hits, and 
[reskin] pick: "carving with the others" — none (none); not acted on: no template — missing: Making multiple scythe-arm attacks while pinning prey; Multiattack only allows two Spitting Maw atta
[reskin] menu: taste stands down — action answers the GM's "It has four scythe-arms", so role and style do not filter the menu (legality still does); 7 template(s) offered
[reskin] menu pruned: action — push-prone, exploiter (the sheet cannot render them)
[reskin] signature idea (action): "As the titan clutch lands a Scythe-Arm attack, its second pair of blades closes around the same prey; the target must succeed on a Strength saving throw or have the Grappled condition (escape DC 16) as the first pair holds and the second pair scissors in, and while Grappled this way it has the Restrained condition." [rider/on_hit/condition] [family: payoff] — menu: affliction, contagion, stunning-strike, charge-push, pounce, isolation, charge (+ shelf: leap, condition-payoff, ground-burst, spew, escalating-dread, terror-pulse, thrown-burst-seed, wind-up, trample, thrown-burst, execute, lure, pull-through, pacify, snare-bolt, slow-bolt, sensory-strike, disarm, delayed-brand, curse-debt, reveal, shell-withdraw, second-wind, aggro-curse, self-invisibility, focus, coating, rampage, patient-defense, lay-on-hands, feint-slip, answering-strike, riposte)
[reskin] composed candidates on the menu: action — composed:payoff:condition (the payoff family's options, built before the call looks)
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does condition; leading: affliction (on_hit/condition), contagion (on_hit/condition), stunning-strike (on_hit/condition)
[reskin] keys would have bound: action — snare-bolt, spew, escalating-dread, sensory-strike, shell-withdraw (spit, spits, horror, shell)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=attack
[reskin] word match declined by the call: affliction, contagion, stunning-strike, pounce, composed:payoff:condition, charge-push, isolation, charge, pacify, thrown-burst-seed, thrown-burst — the key word does not mean the mechanic here
[reskin] closest refused: action — "snare-bolt" was named nearest, but the call declined it for already_answered ("already_answered") — the sheet already answers this; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: grapple and restrain the target on a successful Scythe-Arm hit)
[reskin] the declared ask's own template lands: action — the sheet's declared ask is "grapple", the seat that carries it ended with no row, and "pull-through" answers that mechanic and was not declined as a word mismatch (owner's R4)
[reskin] signature miss: action — "pull-through" quotes nothing the GM typed, matches no key-table verb, and the call named none of this creature's own elements for it: decoration, not a signature
[reskin] signature seat empty — no template held the idea and the seat wrote no row; nothing stands in (owner, 2026-11-23)
[reskin] signature idea (trait): "The titan clutch's shell is a living sieve of acid: at the start of each of its turns, the shell sloughs a fresh sheet of corrosive resin that coats every Scythe-Arm and both maws until the end of the turn, so its attacks that turn deal extra Acid damage — and any creature that begins its turn Grappled by the clutch takes Acid damage as the runoff pools in the joint it is pinned against." [trait/start_of_turn/damage] [family: zone] — menu: spider-climb, phobia, noxious-aura, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura, kill-denial (+ shelf: weapon-lodge)
[reskin] composed candidates on the menu: trait — composed:zone:damage (the zone family's options, built before the call looks)
[reskin] menu ordered by the idea's stamps: trait — idea fires start_of_turn/does damage; leading: composed:zone:damage (start_of_turn/damage), noxious-aura (start_of_turn/condition), truth-aura (start_of_turn/condition)
[reskin] keys would have bound: trait — fear-aura (horror)
[reskin] classification handed to the fit call: mechanic=grapple, engulf shape=attack
[reskin] word match declined by the call: composed:zone:damage, noxious-aura — the key word does not mean the mechanic here
[reskin] closest refused: trait — "composed:zone:damage" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: coats its own attacks with bonus acid and burns creatures it has grapp)
[reskin] seat answered, but: the call said "The titan clutch's shell is a living sieve of acid: at the start of each of its turns, the shell sloughs a fresh sheet o" is carried by "Sloughing Resin", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("coats its own attacks with bonus acid and burns creatures it has grapp") and wrote a trait instead: "Sloughing Resin" -> Traits. At the start of each of the titan clutch's turns, the clutch's shell coats its Scythe-Arm and Spitting Maw attacks with 
[reskin] authored row numbers: "Sloughing Resin" — the call declared 2 number(s) promised
[reskin] free signature row: "Sloughing Resin" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Sloughing Resin" ("The titan clutch's shell is a living sieve of acid: at the start of each of its turns, the shell sloughs a fresh sheet of corrosive resin that coats every Scyth [authored: the catalog held no shape for it]")
[reskin] sort: "a shell that sheds acid" — needs a row (acid-shedding shell not covered as a defense)
[reskin] sort: "carving with the others" — already on the sheet as "Scythe-Arm" (scythe-arm attack with slashing damage)
[reskin] credit check: 5 request(s) — 2 yes, 2 part, 1 no
[reskin] credit check reopened: "It has four scythe-arms" — "Scythe-Arm" no longer answers it (the row stays); the call says the sheet does not do it: no count or four separate scythe-arms; only one Scythe-Arm attack exists
[reskin] repair: 2 clause(s) with no row — "a shell that sheds acid", "It has four scythe-arms"; one targeted call with the sheet as context
[reskin] authored trait refused: "Caustic Shell" — a trait is not a save — the save form takes stat, target and effect as fields and the engine renders the sentence; the clause folds to description
[reskin] repair answer: attacks 1, saves 0, traits 0, reactions 0, answered [], unplaced ["description:a shell that sheds acid"]
[reskin] clause answered in prose: "a shell that sheds acid" — the call read the sheet and judged it description, not a row; the words reach the description instead
[reskin] repaired sheet: 2 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 1 clause(s) unplaced
[reskin] weapons answered: Scythe-Arm = none; Caustic Spit = none
[reskin] languages held: None stands — INT 4 on a Monstrosity speaks nothing, whatever the mind read said
[reskin] element immunity: Acid — the call read this creature's energy as Acid and print gives a body of its element immunity to it (Winter Wolf, Hell Hound, Remorhaz: 8 of 8 immune, 0 resistant); its melee rows stay physical
[reskin] element immunity: Acid (merged into the header write)
[reskin] immunities stamped for type: Monstrosity -> Acid
[reskin] name-canon stands down: the path answered homebrew on "A Large insectile horror. It has four sc" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] multiattack normalised: "The titan clutch makes two attacks, using Spitting Maw, Scythe-Arm Sweep, or Scythe-Arm in a"
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Sloughing Resin" [no template]
[reskin] asked but unanswered: "a shell that sheds acid" asked for on_being_hit/at_will and no row binds the clause
[reskin] name follows content: Actions/"Scythe-Arm Sweep" promises the Prone condition the row never delivers — "Scythe-Arm Strike" (the call's modifier kept, the claim word swapped for a noun the row earns)
[reskin] citation follows the rename: "Multiattack" cited "Scythe-Arm Sweep", which is still on this sheet as "Scythe-Arm Strike" — the citation re-points rather than going
[reskin] lint: 0 findings
[reskin] name check asked: 3 row(s) the model named: "Scythe-Arm", "Scythe-Arm Strike", "Sloughing Resin"
[reskin] name check: "Scythe-Arm" promises damage, says damage ("Scythe", Slashing) — no mismatch the engine can confirm
[reskin] name check: "Scythe-Arm Strike" promises damage, says damage ("Strike", Slashing) — no mismatch the engine can confirm
[reskin] name check: "Sloughing Resin" promises damage — no mismatch the engine can confirm
[reskin] audit: [Scythe-Arm Strike: A plain attack that is strictly…* +8, reach 5 ft. 17 (3d8 + 4) Slashing damage."), Sloughing Resin: The trait's name promises a shell…appled by the clutch takes 14 (4d6) Acid damage")]
[reskin] audit defect: Actions/"Scythe-Arm Strike" [model-written] high weak — A plain attack that is strictly dominated by Multiattack's own Scythe-Arm (same damage but the arm also adds Acid and a grapple) grants nothing when chosen, so it is a dead row. — Give the strike a discriminator — extra reach, a Trip/knockback rider, or a bonus against a Grappled target — so it earns a slot separate from Scythe-Arm and Multiattack. (about: "***Scythe-Arm Strike.*** *Melee Attack Roll:* +8, reach 5 ft. 17 (3d8 + 4) Slashing damage.")
[reskin] audit defect: Traits/"Sloughing Resin" [model-written] medium undelivered — The trait's name promises a shell that sheds acid onto nearby attackers, but its only shell effect applies to attacks it makes, leaving the 'sloughing' half as a passive acid tick on already-grappled prey rather than the shell-shedding caustic hazard the fiction implies. — Add a clause the name actually delivers — resin splashing on creatures that hit the shell or begin adjacent — or rename to what the damage clause does. (about: "any creature that begins its turn Grappled by the clutch takes 14 (4d6) Acid damage")
[reskin] clause unresolved: "Sloughing Resin" carries "The titan clutch's shell is a living sieve of acid: at t", which matches no clause on the sheet — no coverage credit by id
[reskin] [gap] grapple and restrain the target on a successful Scythe-Arm hit — "As the titan clutch lands a Scythe-Arm attack, its second pair of blades closes around the same prey; the target must succeed on a Strength saving throw or have the Grappled condition (escape DC 16) as the first pair holds and the second pair scissors in, and while Grappled this way it has the Restrained condition." — Hollow Titan Clutch [seat: action [rider/on_hit/condition]] (closest offered: snare-bolt) [effect: condition] [menu: affliction contagion stunning-strike pounce composed:payoff:condition charge-push isolation charge snare-bolt pacify thrown-burst-seed thrown-burst] [same-cell unoffered: life-drain snatch bolt-restrain bolt-mark] [same-seat rejected: hook-rider:body-verdict life-drain:body-verdict snatch:movement bolt-restrain:role bolt-drag:role bolt-mark:role] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path homebrew
[reskin] done: "Hollow Titan Clutch" — donor brute-8-grappler, CR 9
[reskin] ledger: 5 ask(s) — 4 answered (3 by receipt or anchor, 0 handed, 1 by the sort), 0 mismatch, 1 open (1 never-written)
[reskin] ledger facts: 1 typed fact(s) — 1 the sheet agrees with, 0 it does not
[reskin] not statted: 2 listed — "a shell that sheds acid" (open), "It fights by pinning prey with two arms" (part)
[harness] enrichment not run (0 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[judge] 5 request(s): 1 yes, 3 part, 1 no
[judge] "It has four scythe-arms" — part (Scythe-Arm) — missing: only scythe-arm attacks, not four arms [engine: answered (Scythe-Arm Strike)]
[judge] "a spitting maw" — no (Spitting Maw) — missing: does not actually spit; it is a melee piercing attack [engine: answered (Spitting Maw)]
[judge] "a shell that sheds acid" — yes (Sloughing Resin) [engine: open]
[judge] "It fights by pinning prey with two arms" — part (Scythe-Arm) — missing: pins with one arm/hit, not two arms [engine: answered (Scythe-Arm)]
[judge] "carving with the others" — part (Scythe-Arm Strike) — missing: cannot pin with two arms and carve with the other two; only two attacks total [engine: answered (Scythe-Arm)]
[harness] replay identical to 24-hollow-titan-clutch.json
```

---

## 25. Oath-Iron Sentinel — CR 11

**Input:** `a sentinel of black iron, AC 20, Huge, speed 20 feet`
**Donor:** defender-7-warden -> CR 11
**Signature:** library

### Block
```
Oath-Iron Sentinel
Huge construct, lawful neutral
Armor Class

20 (natural armor)

Hit Points: 

168 (16d12 + 64)

Speed: 

20 ft.

STR	DEX	CON	INT	WIS	CHA


20 (+5)

	

8 (-1)

	

18 (+4)

	

15 (+2)

	

20 (+5)

	

10 (+0)

Skills: 

Perception +9

Saving Throws: 

CON +8

Damage Immunities: 

poison

Condition Immunities: 

charmed, exhaustion, frightened, paralyzed, petrified, poisoned

Senses: 

darkvision 60 ft., passive Perception 19

Languages: 

Common

Challenge

11 (7,200 XP)

Proficiency Bonus:

+4

Ring of Iron.A creature that hits the oath-iron sentinel with a melee attack while within 5 feet of it is deafened until the end of its next turn.
Ward Bond.The oath-iron sentinel is magically bound to a ward of its choosing, and it can have only one ward at a time. While the oath-iron sentinel is within 60 feet of its ward, half of any damage the ward takes (round up) is transferred to the oath-iron sentinel.
Regeneration.The oath-iron sentinel regains 10 hit points at the start of each of its turns if it has at least 1 Hit Point.
Interpose (Reaction).When an ally within 5 feet of the oath-iron sentinel is hit by an attack roll, the attack hits the oath-iron sentinel instead, and the oath-iron sentinel has Resistance to the attack's damage.

Actions
Multiattack: The oath-iron sentinel makes two Slam attacks. It can replace one attack with a use of Iron Shoulder.
Slam: Melee Weapon Attack: +9 to hit, reach 10 ft., one target. Hit: 18 (3d8 + 5) bludgeoning damage.
Warding Oath (2/Day): The oath-iron sentinel targets itself or one creature it can see within 60 feet. The target gains 18 (4d8) temporary hit points, and it gains a +2 bonus to AC until the end of the oath-iron sentinel's next turn.
Iron Shoulder: The oath-iron sentinel makes one Slam attack. If it hits a creature, that creature is subjected to the following effect. The target must succeed on a DC 16 Strength saving throw or be knocked prone, and the target is pushed up to 10 feet straight away from the creature.
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Hollow Titan Clutch: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 24 taken name(s) the recording carried
[path] homebrew — "a sentinel of black iron, AC 20, Huge, speed 20 feet" (call)
[route] defender-warden type=Construct mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | defender-warden: ✓ ("a sentinel of black iron") | defender-warden stands on the homebrew path: the call ranked it and quoted "a sentinel of black iron" — the key "sentinel" is the menu, not the decision (step 7) | defender-warden: no line key in the words — the model's read of its quote | asked_mechanic harden: quote not found
[concept] name: provided_name rejected — "a sentinel of black iron…" is the description, not a name
[concept] hints: warden→style ✓ ("sentinel of black iron bound to a charge")
[concept] resolve: archetype=defender type=Construct typeFrom=the route call themes=forged/grave mind=sapient style=warden energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: interposing warden's bulk [behavior] | black iron frame [body] | oath-bound guardianship [aura]
[concept] identity: A huge sentinel of black iron opens combat by planting itself between its charge and the enemy, forcing attackers to break through its interposed body before they can reach what it shields. Every round after that it fights as a moving wall — advancing into the nearest threat, shouldering it aside, and grinding it down with slow, relentless blows. It never chases a fleeing foe beyond a short, disciplined pursuit; its purpose is the charge, not the kill, and it fights to the death without panic or pause.
[concept] lore: Forged in a dead empire's smith-pits and bound by oath-iron to guard a tomb, a relic, or a bloodline, the black iron sentinel remains at its post long after the oath-makers crumbled to dust.
[reskin] mind tier: INT 7 -> 15 — the call read this creature as capable at CR 11
[reskin] mind tier: WIS 10 -> 20 — the call read this creature as formidable at CR 11
[reskin] mind tier: CHA 3 -> 10 — the call read this creature as ordinary at CR 11
[reskin] donor: defender-7-warden -> CR 11
[reskin] seats: action <- "interposing warden's bulk" | trait <- "black iron frame"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the oath-iron sentinel" — the call's own answer (kind), built from the name
[reskin] inline form: "the oath-iron sentinel" — the model's own reading of the name
[reskin] the sheet's declared ask: none — the route call named no mechanic
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a sentinel of black iron" -> has (descriptive), head | "AC 20" -> has (header) | "Huge" -> has (header) | "speed 20 feet" -> has (header)
[reskin] extraction: 1 of 4 model clauses quote nothing the user typed and leave the record ("AC 20")
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (1 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "When the sentinel hits a creature with its Slam, the target must make " names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The sentinel's black iron frame rings with residual oath-magic. When i" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 31 of 31 answered; not true of this body: seal, shield-bash, active-toll, random-ray, herd, shell-withdraw, rally, heated-body, false-appearance, absorption, bloodied-burst, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, relic-object, warded-mending, mimicry, gaze-aura, kill-denial, hook-rider, life-drain
[reskin] signature idea (action): "When the sentinel hits a creature with its Slam, the target must make a Strength saving throw or be pushed back and knocked Prone as the iron shoulder drives through it. The sentinel can then move into the space the target left without provoking Opportunity Attacks, grinding forward like a closing door." [rider/on_hit/movement] [family: sentinel] — menu: stunning-strike, charge-push (+ shelf: ground-burst, terror-pulse, slow-bolt, disarm, push-prone, curse-debt, reveal, wind-up, patient-defense, lay-on-hands, second-wind, aggro-curse, self-invisibility, ward-retaliation, riposte, answering-strike, interpose)
[reskin] composed candidates: none action — the sentinel family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does movement; leading: charge-push (on_hit/movement), stunning-strike (on_hit/condition), aggro-curse (save/movement)
[reskin] keys would have bound: action — ward-retaliation (sentinel)
[reskin] word match declined by the call: charge-push, stunning-strike — the key word does not mean the mechanic here
[reskin] closest refused: action — "push-prone" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: An on-hit shove that also knocks the target Prone and then lets the at)
[reskin] seat answered, but: the call said "When the sentinel hits a creature with its Slam, the target must make a Strength saving throw or be pushed back and knoc" is carried by "Iron Shoulder", and no such row is on this sheet — the clause stays open
[reskin] strike points at its attack: "Iron Shoulder" makes one Slam attack and adds a Strength save — Multiattack offers it in place of one attack, which is the exchange and the whole limit (owner's ruling, 21 November)
[reskin] value check: "Iron Shoulder" EV 14.2 vs floor 0 (one attack of 2) — worth the trade
[reskin] signature authored: no template — the seat wrote it -> Actions/"Iron Shoulder" ("null")
[reskin] trait gated by AC: "guarded-stance" is off the menu — AC 18 already beats print's 17 at CR 11, and print ships no persistent Disadvantage-to-be-hit trait (0 of 329)
[reskin] menu pruned: trait — guarded-stance (the sheet cannot render them)
[reskin] signature idea (trait): "The sentinel's black iron frame rings with residual oath-magic. When it takes damage from a melee attack, the metal resonates: the attacker must make a Constitution saving throw or be Deafened until the end of its next turn, the sound of the strike reverberating through its skull." [trait/on_being_hit/condition] [family: body-reaction] — menu: resonant-body, weapon-lodge (+ shelf: phobia, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, sealed-body, undead-fortitude, truth-aura, fear-aura)
[reskin] composed candidates on the menu: trait — composed:body-reaction:condition:t0:poisoned, composed:body-reaction:condition:t0:deafened, composed:body-reaction:condition:t1:poisoned, composed:body-reaction:condition:t1:deafened, composed:body-reaction:condition:t2:poisoned, composed:body-reaction:condition:t2:deafened (the body-reaction family's options, built before the call looks)
[reskin] menu ordered by the idea's stamps: trait — idea fires on_being_hit/does condition; leading: composed:body-reaction:condition:t0:poisoned (on_being_hit/condition), composed:body-reaction:condition:t0:deafened (on_being_hit/condition), composed:body-reaction:condition:t1:poisoned (on_being_hit/condition)
[reskin] keys would have bound: trait — resonant-body (iron)
[reskin] word match declined by the call: composed:body-reaction:condition:t0:poisoned, composed:body-reaction:condition:t1:poisoned, composed:body-reaction:condition:t1:deafened, composed:body-reaction:condition:t2:poisoned, composed:body-reaction:condition:t2:deafened, resonant-body, weapon-lodge — the key word does not mean the mechanic here
[reskin] row composed from the family's own options: trait — composed:body-reaction:condition:t0:deafened: the call picked it off the menu (what no printed template did: unstated)
[reskin] free signature row: trait — "composed:body-reaction:condition:t0:deafened" quotes nothing the GM typed and matches no key-table verb, but the call names the element it expresses: "black iron frame" — a receipt the trait seat can produce. Earns no clause credit; the homebrew path allows 1 and this is number 1
[reskin] seat default: warden owes interpose by print — it seats before the idea
[reskin] signature template (trait): interpose -> Reactions/"Interpose" ("the seat owes it by print")
[reskin] free signature row: "Resonant Iron" — the trait seat cannot quote the GM, but the call names the element it expresses: "black iron frame". Earns no clause credit; the homebrew path allows 1 and this is number 2
[reskin] signature template (trait): composed:body-reaction:condition:t0:deafened -> Traits/"Resonant Iron" ("When it takes damage from a melee attack, the metal resonates: the attacker must [shape fit, no verb match]")
[reskin] weapons answered: Slam = none
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] immunities stamped for type: Construct -> Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned
[reskin] name-canon stands down: the path answered homebrew on "a sentinel of black iron, AC 20, Huge, s" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] multiattack replacement clause: It can replace one attack with a use of Iron Shoulder.
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Resonant Iron" [no template]
[reskin] sheet lint: deafened-alone: Traits/Resonant Iron: Deafened is the only thing this row does
[reskin] lint: deafened-alone: Traits/Resonant Iron: Deafened is the only thing this row does
[reskin] name check asked: 4 row(s) the model named: "Resonant Iron", "Slam", "Warding Oath", "Iron Shoulder"
[reskin] name check: "Resonant Iron" promises other — no mismatch the engine can confirm
[reskin] name check: "Slam" promises damage, says damage ("Slam", Bludgeoning) — no mismatch the engine can confirm
[reskin] name check: "Warding Oath" promises protection — no mismatch the engine can confirm
[reskin] name check: "Iron Shoulder" promises damage, says damage ("Shoulder", Bludgeoning) — no mismatch the engine can confirm
[reskin] element claim revoked: "Resonant Iron" claims "black iron frame" but the audit judged that nothing in the row carries it; the name carries "iron" and may not advertise what the rules do not do — flagged decoration for the rename pass
[reskin] sameness: 1 of 1 free row(s) express nothing their rules carry — counted as decoration ("Resonant Iron")
[reskin] audit: [Resonant Iron: The name promises resonant iron / b…fened condition until the end of its next turn."), Resonant Iron: The sentinel's Slam has reach 10 ft…w it fights. (about: "while within 5 feet of it"), Ward Bond: The trait never says when or how the wa… text. (about: "bound to a ward of its choosing"), Iron Shoulder: The shoulder payload is a save-or-P… up to 10 feet straight away from the creature.")]
[reskin] audit rename: "Resonant Iron" -> "Ring of Iron"
[reskin] audit defect: Traits/"Ward Bond" [print] high open_ended — The trait never says when or how the ward is chosen, nor defines what counts as a valid ward (object, creature, place), so a GM cannot adjudicate the bond at the table. — State the timing and nature of the ward selection in the trait text. (about: "bound to a ward of its choosing")
[reskin] audit defect: Actions/"Iron Shoulder" [model-written] medium weak — The shoulder payload is a save-or-Prone plus a shove with no additional damage or status, so against a Huge sentinel's own target set it adds little to simply making a Slam, and the row reads as a no-teeth body-check. — Give Iron Shoulder its own damage or a control payload (e.g., knockback into a harder state) so replacing a Slam with it is a real choice. (about: "The target has the Prone condition, and the target is pushed up to 10 feet straight away from the creature.")
[reskin] seed share: 0 of 2 signature row(s) came from a seed — the sameness metric
[reskin] signature tally: 2 seat(s) -> 2 shape(s) on the sheet · 0 expressed, 1 decoration, 1 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] header clause: speed 30 ft. -> 20 ft. — the user typed 20 feet
[reskin] user-set: AC 18 -> 20 — a declared field, not a derivation (Resolution 3)
[reskin] sheet lint re-read at ship: 1 finding(s) stored before the audit and the derivation, 1 on the finished sheet
[reskin] done: "Oath-Iron Sentinel" — donor defender-7-warden, CR 11
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] ledger facts: 3 typed fact(s) — 3 the sheet agrees with, 0 it does not
[reskin] not statted: nothing listed
[reskin] 2014 conversion: one lint-gated call — both printings saved
[harness] enrichment not run (0 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[harness] replay identical to 25-oath-iron-sentinel.json
```

---

## 26. Marsh Witch — CR auto

**Input:** `a marsh witch who curses trespassers, cr 7`
**Donor:** caster-8-binder -> CR 7
**Signature:** library

### Block
```
Marsh Witch

Medium Humanoid, Neutral

AC 15
Initiative +2 (12)

HP 81 (18d8)

Speed 30 ft., Swim 30 ft.

MOD
SAVE
STR
9
-1
-1
INT
17
+3
+6
MOD
SAVE
DEX
14
+2
+2
WIS
12
+1
+4
MOD
SAVE
CON
11
+0
+0
CHA
11
+0
+0

Skills Arcana +6, History +6, Perception +4

Senses Passive Perception 14

Languages Common and any three languages

CR 7 (XP 2,900; PB +3)

Actions

Multiattack. The marsh witch makes three Arcane Burst attacks. It can replace one attack with a use of Drowning Curse.

Arcane Burst. Melee or Ranged Attack Roll: +6, reach 5 ft. or range 120 ft. 16 (3d8 + 3) Force damage.

Spellcasting. The marsh witch casts one of the following spells, using Intelligence as the spellcasting ability (spell save DC 14):

- At Will: Detect Magic, Light, Mage Armor, Mage Hand, Prestidigitation
- 2/Day Each: Fireball, Invisibility
- 1/Day Each: Cone of Cold, Fly

Drowning Curse. Wisdom Saving Throw: DC 14, one creature within 60 feet. Failure: 17 (5d6) Necrotic damage, and the target is cursed. While cursed, the target gains no benefit from finishing a Short or Long Rest.

Bonus Actions

Misty Step (3/Day). The marsh witch casts Misty Step, using the same spellcasting ability as Spellcasting.

Reactions

The Fen Keeps Her. Trigger: A creature enters the marsh witch's water or mud for the first time on a turn while she stands in it. Response—Strength Saving Throw: DC 14, the triggering creature. Failure: The target has the Prone condition. Success: The creature keeps its footing in the sucking mire.

Protective Magic (3/Day). The marsh witch casts Counterspell or Shield in response to the spell's trigger, using the same spellcasting ability as Spellcasting.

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
!! [ENRICHMENT] Failed to enrich Oath-Iron Sentinel: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 0 taken name(s) the recording carried
[path] class_npc — class mage — "witch" (call)
[route] caster-binder (controller) type=Humanoid mechanics=none — casts: implied by the kind — "curses trespassers" | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | caster-binder: ✓ ("curses trespassers") | caster-binder: key "curses" (class verb)
[concept] hints: binder→style ✓ ("a marsh witch who curses trespassers")
[concept] resolve: archetype=caster type=Humanoid typeFrom=the route call themes=arcane/venomous mind=sapient style=binder energy=Poison mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: cursing trespassers who enter her fen [behavior] | a brine-soaked, half-drowned body [body] | hexes that steal actions from her victims [aura]
[concept] identity: The marsh witch opens by marking trespassers with a hex hurled from among the reeds, then spends each round layering curses that rob them of actions — roots that seize ankles, tongues that fail mid-word, senses that curdle — while keeping her own brine-soaked body at the fen's edge and out of reach. She never closes to trade blows; she retreats through water and mud she alone can read, letting the marsh and her curses do the killing. Cornered and bloodied, she turns vicious and spiteful, spending her last curses to drag a killer down into the muck with her rather than flee clean.
[concept] lore: A hedge-hexer who drowned in the fen and refused to leave it, she now claims the marsh as her parish and curses every stranger who wades in, hoarding their stolen luck and breath among the reeds.
[reskin] energy withheld: Poison on a Humanoid with no Poison in the concept's own words (fixed phrases read first)
[reskin] [path] class body: the mage stands on the Mage — the class's own print block, nearest CR 7
[reskin] print canon defenses: HP 108 -> 81, AC 15 -> 15 — the Mage's at its own CR (a kobold sat at 21 HP where print is 7, critic form-ten 2026-10-01)
[reskin] print canon array: STR 9, DEX 14, CON 11, INT 17, WIS 12, CHA 11 — the Mage's at its own CR; attack +7 -> +6, DC 14 (print's)
[reskin] donor: caster-8-binder -> CR 7
[reskin] seats: action <- "cursing trespassers who enter her fen" | trait <- "a brine-soaked, half-drowned body"
[reskin] [path] decides: class_npc on the Mage · class mage (the matcher would have said homebrew)
[reskin] print canon: "a marsh witch who curses trespassers, cr 7" heads on the Mage — print's rows ride along; the seat stays
[reskin] repair round 1: 4 defect(s) — name "Claw" is a natural weapon on a Humanoid whose concept gives it none — a Humanoid swings a weapon (Scimitar, Club, Spear) | "Claw" is an anatomical name dealing Slashing on a mind-driven attacker (the attack bonus keys to CHA) — print pays physical damage on mental strikes with implement names (the Dryad's Vine Lash, the Rakshasa's Cursed Touch) or carries a magical type (the Mage's Arcane Burst deals Force); rename to a conjured implement or pick a magical type | "Hex Bolt" deals Necrotic on a Humanoid whose concept names no Necrotic — a name is not a warrant; use a physical type | "Mire Rot" deals Poison on a Humanoid whose concept names no Poison — a name is not a warrant; use a physical type
[reskin] anatomy on a humanoid: "Claw" -> "Staff" (Bludgeoning) — a Humanoid with no species claw swings a weapon; the magical stamp is for a body that has the part
[reskin] class kit: mage — "witch": Protective Magic (3/Day) (Mage/Protective Magic)
[reskin] inline by rule: "the marsh witch" — the call answered "the marsh witch" (kind), which the name does not support
[reskin] inline form: "the marsh witch" — the model's own reading of the name
[reskin] energy dropped — no rider slot: "Hex Bolt" is a crossbow and the blow must be Piercing, but this row has no rider slot to carry Necrotic; the energy is lost rather than re-split by hand
[reskin] energy withheld on a base row: "Mire Rot" Poison -> Bludgeoning (the body's physical type; a Humanoid deals no Poison its concept never gave it)
[reskin] control spell gated to daily — Bestow Curse (level 3 control at will is print's CR 13+ shape; at CR 7 it is 1/Day)
[reskin] control spell gated to daily — Hold Person (level 2 control at will is print's CR 13+ shape; at CR 7 it is 1/Day)
[reskin] spell DC coherence: DC 15 -> 11 off Charisma 11 (print's array stays)
[reskin] save dc derived: DC 15 -> 11 (8 + PB 3 + Charisma's 0) — no stat on the sheet reached it
[reskin] the sheet's declared ask: curse — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a marsh witch" -> has (descriptive), head | "curses trespassers" -> has (mechanical) [asked: condition] [askMechanic: curse] | "cr 7" -> has (header)
[reskin] extraction: 1 of 2 model clauses quote nothing the user typed and leave the record ("cr 7")
[reskin] open asks handed to the idea call: "curses trespassers" [curse]
[reskin] idea anchored: action — "The marsh witch hurls a fistful of fen-water and reed-knot at one crea" answers the GM's "curses trespassers"
[reskin] idea unanchored: trait — "The marsh witch is drowned, and the fen keeps her: while she stands in" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 32 of 32 answered; not true of this body: seal, wail, active-toll, random-ray, spew, snare-bolt, herd, drain, zone-seed, blighted-ground, rally, phase-slip, false-appearance, absorption, bloodied-burst, resonant-body, spider-climb, aberrant-ground, faultless-tracker, web-walker, uncanny-sense, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, blurred-form, death-burst, kill-denial, life-drain
[reskin] pick: "curses trespassers" — none (none); not acted on: no template — missing: already on the sheet: Spellcasting lists Bestow Curse; no template adds a trespasser curse beyond th
[reskin] menu: taste stands down — action answers the GM's "curses trespassers", so role and style do not filter the menu (legality still does); 18 template(s) offered
[reskin] signature idea (action): "The marsh witch hurls a fistful of fen-water and reed-knot at one creature she can see, and the curse takes root in its lungs: on a failed Wisdom saving throw the target is Poisoned, and while Poisoned this way it is also Frightened of her, seeing the black water rise in every shadow until the curse is broken at the end of the fight." [action/save/condition] [family: mark] — menu: condition-payoff, lure, ground-burst, pacify, escalating-dread, slow-bolt, sensory-strike, thrown-burst-seed, curse-debt, reveal, wind-up, thrown-burst, execute, throw-retrieve, terror-pulse, disarm, push-prone, exploiter (+ shelf: delayed-brand, lay-on-hands, aggro-curse, self-invisibility, rampage, patient-defense, second-wind, focus, feint-slip, snap-shot, riposte, answering-strike, bolt-restrain, bolt-drag, bolt-mark, stunning-strike, charge-push, pounce, isolation, charge)
[reskin] composed candidates: none action — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — curse: curse-debt, delayed-brand
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: curse-debt (save/damage), delayed-brand (start_of_turn/damage), lure (save/condition)
[reskin] classification handed to the fit call: shape=condition
[reskin] closest refused: action — "escalating-dread" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: applies Poisoned and Frightened together from one save, with the fear )
[reskin] the curse is the row: "Drowning Curse" was written for "curses trespassers" and the engine sets its curse; the Poisoned it also carried is dropped — a curse, damage and a condition are more than one row buys
[reskin] authored row answers the GM: action — "Drowning Curse" was written for "curses trespassers", so it is NOT a free row and never competes for the free-row slot; the card ceiling still governs it
[reskin] seat authored the row: action — the call refused every template for no_fit ("applies Poisoned and Frightened together from one save, with the fear ") and wrote an action instead: "Drowning Curse" -> Actions. *Wisdom Saving Throw*: DC 14, one creature within 60 feet. *Failure:* 17 (5d6) Necrotic damage, and the target is cursed
[reskin] authored row numbers: "Drowning Curse" — the call declared (unanswered) number(s) promised
[reskin] seat takes its clause: "Drowning Curse" is HANDED "curses trespassers" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature authored: no template — the seat wrote it -> Actions/"Drowning Curse" ("The marsh witch hurls a fistful of fen-water and reed-knot at one creature she can see, and the curse takes root in its lungs: on a failed Wisdom saving throw t [authored: the catalog held no shape for it]")
[reskin] signature idea (trait): "The marsh witch is drowned, and the fen keeps her: while she stands in water or mud she leaves no trail and cannot be tracked, and any creature that tries to follow her into it finds the ground giving way — each creature that enters her water for the first time on a turn must succeed on a Strength saving throw or be knocked Prone by the sucking mire." [trait/always/movement] [family: zone] — menu: phobia, terrain-walk, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura, berserk
[reskin] composed candidates on the menu: trait — composed:zone:terrain (the zone family's options, built before the call looks)
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does movement; leading: terrain-walk (always/movement), relentless-pursuit (always/movement), bound (always/movement)
[reskin] keys would have bound: trait — terrain-walk (marsh)
[reskin] classification handed to the fit call: shape=condition
[reskin] word match declined by the call: terrain-walk, relentless-pursuit — the key word does not mean the mechanic here
[reskin] closest refused: trait — "bound" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: a place-tied ward that leaves no trail and knocks prone those who ente)
[reskin] seat answered, but: the call said "The marsh witch is drowned, and the fen keeps her: while she stands in water or mud she leaves no trail and cannot be tr" is carried by "Drowned Step", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: trait — the call was asked to write a trait for "The marsh witch is drowned, and the fen keeps her: while she stands in" and wrote no row of that kind (refused: "Drowned Step" — a trait is not a save — the save form takes stat, target and effect as fields and the engine renders the sentence) (it belongs in the description)
[reskin] seat asked again: trait — the first answer was refused ("Drowned Step" — a trait is not a save — the save form takes stat, target and effect as fields and the engine ); asking once more with the reason
[reskin] seat answered, but: the call said "The marsh witch is drowned, and the fen keeps her: while she stands in water or mud she leaves no trail and cannot be tr" is carried by "The Fen Keeps Her", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("a place-tied ward that leaves no trail and knocks prone those who ente") and wrote a trait instead: "The Fen Keeps Her" -> Reactions. *Trigger:* A creature enters the marsh witch's water or mud for the first time on a turn while she stands in it. *Respon
[reskin] authored row numbers: "The Fen Keeps Her" — the call declared (unanswered) number(s) promised
[reskin] seat landed on the second try: trait — "The Fen Keeps Her" after ""Drowned Step" — a trait is not a save — the save form takes stat, target and ef"
[reskin] free signature row: "The Fen Keeps Her" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] signature authored (trait): no template — the seat wrote it -> Reactions/"The Fen Keeps Her" ("The marsh witch is drowned, and the fen keeps her: while she stands in water or mud she leaves no trail and cannot be tracked, and any creature that tries to fo [authored: the catalog held no shape for it]")
[reskin] credit check: 1 request(s) — 0 yes, 1 part, 0 no
[reskin] weapons answered: Claw = none; Hex Bolt = none; Mire Rot = none; Drowning Curse = none
[reskin] weapon dice follow the weapon: "Staff" is a staff (d6) — "12 (2d8 + 3)" becomes "13 (3d6 + 3)", print's rule of keeping the die and scaling the count
[reskin] weapon declined: "Hex Bolt" reads crossbow from its name, but the call answered none — the row carries no weapon
[reskin] weapon table: "Hex Bolt" — a launcher, never thrown, range 80/320
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] print canon type: the call answered type_source=user for humanoid, but the GM's words do not name it — the Mage's own type stands
[reskin] print canon alignment: Neutral Evil -> Neutral — the Mage's (the Kobold printed Chaotic Neutral — the critic's second species read)
[reskin] print canon languages: "Common" -> "Common and any three languages" — the Mage's
[reskin] print canon attack: "Arcane Burst" keeps print's hybrid frame — reach 5 ft. or range 120 ft. (the Mage's weapon is thrown)
[reskin] print canon attack: "Staff" -> "Arcane Burst" — the Mage's own row
[reskin] print canon multiattack: "the marsh witch makes three Arcane Burst attacks." — the Mage's own
[reskin] ranged row off: "Hex Bolt" leaves — the Mage carries no ranged row and the words name none
[reskin] print canon saves: proficient in INT, WIS — the Mage's own set, at this sheet's stats and PB 3 (changed INT, CHA)
[reskin] print canon skills: "Perception +4, Deception +3" -> "Arcana +6, History +6, Perception +4" — the Mage's own skills, each derived from this sheet's stat and PB
[reskin] print canon: chassis row leaves — Actions/"Mire Rot" — the Mage prints no row for it and no path stage claimed it
[reskin] print canon row: Actions/Spellcasting — print's own list replaces the chassis's
[reskin] print canon row: Bonus Actions/Misty Step (3/Day) — the Mage's own
[reskin] multiattack replacement clause: It can replace one attack with a use of Drowning Curse.
[reskin] free-row budget by card size: CR 7 sits in band 6-9, where print runs 3-5 rows (p20-p90, Multiattack excluded); this card already carries 5 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 0) — "The Fen Keeps Her" [no template]
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] name check asked: 2 row(s) the model named: "Drowning Curse", "The Fen Keeps Her"
[reskin] name check: "Drowning Curse" promises condition, says damage ("Drowning", Necrotic) — no mismatch the engine can confirm
[reskin] name check: "The Fen Keeps Her" promises condition (Prone) — no mismatch the engine can confirm
[reskin] audit: [Drowning Curse: The curse is imposed with no durat…no benefit from finishing a Short or Long Rest."), The Fen Keeps Her: The trigger references 'the mar…he first time on a turn while she stands in it.")]
[reskin] audit defect: Actions/"Drowning Curse" [model-written] high open_ended — The curse is imposed with no duration, no repeat save, and no removal clause, so the character is permanently barred from rest benefits with no rules-legal path out. — Add an interior-escape clause (a repeat Wisdom save at a stated interval, or a fixed duration ending on rest/a stated condition) so the curse can be shed. (about: "While cursed, the target gains no benefit from finishing a Short or Long Rest.")
[reskin] audit defect: Reactions/"The Fen Keeps Her" [model-written] high dead_reference — The trigger references 'the marsh witch's water or mud' — a terrain feature this statblock never defines or creates, so a GM cannot determine whether or where the reaction fires. — State the trigger in terms the GM can check from the map (e.g. a creature moving into a space of water or mud within her reach), or give the witch an entry that creates the mire. (about: "A creature enters the marsh witch's water or mud for the first time on a turn while she stands in it.")
[reskin] clause unresolved: "The Fen Keeps Her" carries "The marsh witch is drowned, and the fen keeps her: while", which matches no clause on the sheet — no coverage credit by id
[reskin] clause id by substring: "Protective Magic (3/Day)" carries "witch" which is not a whole clause — the seat surgery cut it; resolved to cl_1enkq57
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path class_npc
[reskin] done: "Marsh Witch" — donor caster-8-binder, CR 7
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] not statted: 1 listed — "curses trespassers" (part)
[harness] enrichment not run (1 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[judge] 1 request(s): 1 yes, 0 part, 0 no
[judge] "curses trespassers" — yes (Drowning Curse) [engine: answered (Drowning Curse)]
[harness] replay identical to 26-marsh-witch.json
```

---

## 27. Stripped Templar — CR 6

**Input:** `a templar priest with a mace and no magic at all`
**Donor:** defender-5 -> CR 6
**Signature:** library

### Block
```
Stripped Templar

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

Second Skeleton. While the templar is Bloodied, each time it takes damage from a creature within its reach, the templar gains Advantage on its next attack roll before the end of its next turn.

Aura of Authority. While in a 10-foot Emanation originating from the templar, the templar and its allies have Advantage on attack rolls and saving throws, provided the templar doesn't have the Incapacitated condition.

Actions

Multiattack. The templar makes three Mace attacks. It can replace one attack with a use of Shield Bash.

Mace. Melee Attack Roll: +7, reach 5 ft. 13 (2d8 + 4) Bludgeoning damage, and the target has Disadvantage on its next attack roll before the start of the templar's next turn.

Shield Bash. Strength Saving Throw: DC 15, one creature within 5 feet that the templar can see. Failure: 9 (2d4 + 4) Bludgeoning damage. If the target is a Medium or smaller creature, it has the Prone condition.

Reactions

Parry. Trigger: The templar is hit by a melee attack roll while holding a weapon. Response: The templar adds 3 to its AC against that attack, possibly causing it to miss.

📁
Move to folder
👤
Create NPC
🔄
Regenerate
🗑️
Delete

Missing from this sheet: “no magic at all”.
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Marsh Witch: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 26 taken name(s) the recording carried
[path] class_npc — class paladin — "templar" (call)
[route] defender type=Humanoid mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | defender: ✓ ("a templar priest with a mace") | defender: no line key in the words — the model's read of its quote
[concept] resolve: archetype=defender type=Humanoid typeFrom=the route call themes=armed/forged mind=sapient style=— energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: holds the line in a doorway [behavior] | iron vestments over a bare faith [body] | the mace and shield of a temple guard [object]
[concept] identity: A sworn temple enforcer in iron vestments, it opens by planting itself in a doorway or chokepoint and letting the mace answer anyone who tries to slip past — no blessings, no miracles, just a haft swung hard at knee, hip and helm. Every round it holds the line, shoving and hooking with shield and helm, deliberately baiting one opponent into overcommitting so the mace can punish the gap. It does not break: bloodied, it fights harder and more patiently, giving ground a step at a time but never fleeing, and it will not stop until it or the line falls.
[concept] lore: Stripped of his orders and his prayers, this templar keeps the only vow left to him — that nothing passes the post he was set to guard.
[reskin] [path] class body: the paladin stands on the Gladiator — the class's own print block, nearest CR 6
[reskin] print canon defenses: HP 91 -> 112, AC 19 -> 16 — the Gladiator's at its own CR (a kobold sat at 21 HP where print is 7, critic form-ten 2026-10-01)
[reskin] print canon armor: 16 (studded leather, shield) — print's Gear line; the 2014 sheet prints it (the Goblin Boss wore "splint", canaries 2026-10-12)
[reskin] print canon array: STR 18, DEX 15, CON 16, INT 10, WIS 12, CHA 15 — the Gladiator's at its own CR; attack +7 -> +7, DC 15 (print's)
[reskin] donor: defender-5 -> CR 6
[reskin] row gated out: Guard Aura (aura) — the concept did not claim this mechanic
[reskin] seats: action <- "holds the line in a doorway" | trait <- "iron vestments over a bare faith"
[reskin] [path] decides: class_npc on the Gladiator · class paladin (the matcher would have said twist Priest)
[reskin] print canon: "a templar priest with a mace and no magic at all" heads on the Gladiator — print's rows ride along; the seat stays
[reskin] repair round 1: 1 defect(s) — rename for "Hybrid Attack" takes the shelf's own row name "Shield Bash" — that name belongs to a template this sheet may still receive; choose another
[reskin] named parts: Mace (slot) — the user's words, the engine's numbers
[reskin] named parts landed: 1 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] chassis row off: Actions/"Crossguard Haft" leaves — the GM named a melee weapon (Mace); one weapon, one rule set
[reskin] features: Sap on Mace — the feature table, no call
[reskin] class kit: paladin — "templar": Aura of Authority (Hobgoblin Captain/Aura of Authority)
[reskin] inline declared: "the templar" — the call's own answer (kind), built from the name
[reskin] inline form: "the templar" — the model's own reading of the name
[reskin] the sheet's declared ask: none — the route call named no mechanic
[reskin] lacks asked: "no magic at all"
[reskin] the clause is its own quote: trigger "at_will" stands on "a templar priest with a mace" — the call offered no separate quote and needs none (1b)
[reskin] the clause is its own quote: limit "at_will" stands on "a templar priest with a mace" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "a templar priest with a mace" -> has (mechanical) [asked: at_will/at_will/attack] | "no magic at all" -> LACKS (mechanical)
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause; the call rolls unanchored as before
[reskin] idea unanchored: action — "When a creature within the templar's reach makes an attack against a t" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The templar's iron vestments are strapped on like a second skeleton. W" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 27 of 27 answered; not true of this body: seal, active-toll, random-ray, herd, shell-withdraw, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, uncanny-sense, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, kill-denial, hook-rider, life-drain
[reskin] signature idea (action): "When a creature within the templar's reach makes an attack against a target other than the templar, the templar can hook its mace behind the attacker's knee and shove — the creature must succeed on a Strength saving throw or have its Speed reduced to 0 and be knocked Prone until the end of its next turn, its attack wasted." [reaction/on_being_hit/condition] [family: sentinel] — menu: riposte, answering-strike (+ shelf: throw-retrieve, shield-bash, ground-burst, terror-pulse, slow-bolt, disarm, push-prone, curse-debt, reveal, wind-up, patient-defense, lay-on-hands, second-wind, aggro-curse, self-invisibility, rally, stunning-strike, charge-push)
[reskin] composed candidates: none action — the sentinel family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires on_being_hit/does condition; leading: riposte (on_being_hit/damage), answering-strike (on_being_hit/damage), push-prone (save/condition)
[reskin] classification handed to the fit call: shape=attack when=at_will often=at_will
[reskin] word match declined by the call: riposte, answering-strike — the key word does not mean the mechanic here
[reskin] closest refused: action — "push-prone" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: a reaction triggered by an ally being attacked that imposes Speed 0 an)
[reskin] seat answered, but: the call said "When a creature within the templar's reach makes an attack against a target other than the templar, the templar can hook" is carried by "Knee-Hook Shove", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: action — the call refused every template for no_fit ("a reaction triggered by an ally being attacked that imposes Speed 0 an") and wrote a reaction instead: "Knee-Hook Shove" -> Reactions. *Trigger:* When a creature within the templar's reach makes an attack against a target other than the templar. *Response
[reskin] authored row numbers: "Knee-Hook Shove" — the call declared 0 number(s) promised
[reskin] free signature row: "Knee-Hook Shove" — a print body takes only what the user's words ask, but the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit; the budget settles on the finished sheet
[reskin] signature authored: no template — the seat wrote it -> Reactions/"Knee-Hook Shove" ("When a creature within the templar's reach makes an attack against a target other than the templar, the templar can hook its mace behind the attacker's knee and [authored: the catalog held no shape for it]")
[reskin] trait gated by AC: "guarded-stance" is off the menu — AC 16 already beats print's 15 at CR 6, and print ships no persistent Disadvantage-to-be-hit trait (0 of 329)
[reskin] menu pruned: trait — guarded-stance (the sheet cannot render them)
[reskin] signature idea (trait): "The templar's iron vestments are strapped on like a second skeleton. When the templar is Bloodied, it gains Advantage on the next attack roll it makes before the end of its next turn each time it takes damage from a creature within its reach." [trait/always/damage] [family: payoff] — menu: phobia, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, guarded-stance, undead-fortitude, truth-aura, fear-aura, assassinate
[reskin] composed candidates: none trait — the payoff family composes a rider and this is the trait seat
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does damage; leading: blood-frenzy (always/damage), pack-tactics (always/damage), assassinate (always/damage)
[reskin] classification handed to the fit call: shape=attack when=at_will often=at_will
[reskin] word match declined by the call: blood-frenzy, pack-tactics, assassinate, berserk — the key word does not mean the mechanic here
[reskin] closest refused: trait — "bloodied-fury" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: gains Advantage on its next attack only after taking damage from a nea)
[reskin] seat answered, but: the call said "The templar's iron vestments are strapped on like a second skeleton. When the templar is Bloodied, it gains Advantage on" is carried by "Second Skeleton", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("gains Advantage on its next attack only after taking damage from a nea") and wrote a trait instead: "Second Skeleton" -> Traits. While the templar is Bloodied, each time it takes damage from a creature within its reach, the templar gains Advantage o
[reskin] authored row numbers: "Second Skeleton" — the call declared 0 number(s) promised
[reskin] free signature row: "Second Skeleton" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Second Skeleton" ("The templar's iron vestments are strapped on like a second skeleton. When the templar is Bloodied, it gains Advantage on the next attack roll it makes before th [authored: the catalog held no shape for it]")
[reskin] credit check: 2 request(s) — 1 yes, 0 part, 1 no
[reskin] weapons answered: Mace = mace; Shield Bash = shield (none — body part/armor)
[reskin] weapon dice follow the weapon: the GM's "Mace" is a mace (d6) — "17 (3d8 + 4)" becomes "18 (4d6 + 4)"
[reskin] print canon type: the call answered type_source=user for humanoid, but the GM's words do not name it — the Gladiator's own type stands
[reskin] print canon alignment: Lawful Neutral -> Neutral — the Gladiator's (the Kobold printed Chaotic Neutral — the critic's second species read)
[reskin] print canon multiattack: "the templar makes three Spear attacks. It can replace one attack with a use of Shield Bash." — the Gladiator's own
[reskin] print canon saves: proficient in STR, DEX, CON, WIS — the Gladiator's own set, at this sheet's stats and PB 3 (changed DEX, WIS)
[reskin] print canon skills: "Athletics +7, Perception +4" -> "Athletics +10, Performance +5" — the Gladiator's own skills, each derived from this sheet's stat and PB
[reskin] print canon row: Actions/Shield Bash — the Gladiator's own
[reskin] print canon row: Reactions/Parry — the Gladiator's own
[reskin] multiattack reconciled: "Spear" is no row on this sheet — the Multiattack cites "Mace" instead
[reskin] dead name still carried — "Shield Bash" names a row that is still on the sheet; no sweep
[reskin] final price: print's Multiattack: the round ran 54 against the card's 42 — the attack rows re-solve at 82% (3 attacks off one row after a supersede)
[reskin] free row over budget: Reactions/"Knee-Hook Shove" leaves at ship — this sheet's free-row budget (1) is spent by a row that SHIPPED
[reskin] free-row budget: 2 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Second Skeleton" [no template]
[reskin] ask vs row ok: "a templar priest with a mace" -> "Mace" — trigger at_will, limit at_will
[reskin] lint: 0 findings
[reskin] name check asked: 1 row(s) the model named: "Second Skeleton"
[reskin] name check: "Second Skeleton" promises other — no mismatch the engine can confirm
audit finding below confidence gate: Aura of Authority The aura's radius is written as a 10-foot Emanation, but the entry never says whether a creature must be able to see or hear the templar, so the buff silently applies through walls and to unseen allies, contradicting the 'authority' fiction and leaving the GM no basis to adjudicate line of effect.
[reskin] audit: [Second Skeleton: The name implies a second life or…xt attack roll before the end of its next turn."), Second Skeleton: The trait grants Advantage on onl…ext attack roll before the end of its next turn")]
[reskin] audit rename blocked — "Second Skeleton" -> "Bloodied Retaliation" would drop the GM's own words "second", "skeleton"
[reskin] audit defect: Traits/"Second Skeleton" [model-written] medium untrackable — The trait grants Advantage on only 'its next attack roll' but a Multiattack turn makes three attacks, so the table cannot tell whether the bonus applies to the first attack of the next turn only or persists until spent, and the trigger can fire repeatedly without a stated stacking or consumption rule. — State whether the Advantage is consumed by the first attack roll made and whether multiple triggers before then stack. (about: "the templar gains Advantage on its next attack roll before the end of its next turn")
[reskin] clause unresolved: "Second Skeleton" carries "The templar's iron vestments are strapped on like a seco", which matches no clause on the sheet — no coverage credit by id
[reskin] clause id by substring: "Aura of Authority" carries "templar" which is not a whole clause — the seat surgery cut it; resolved to cl_1yjcdus
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path class_npc
[reskin] lack took nothing: "no magic at all" removed no row and the call named no roll it spoils (costs: (unanswered)) — no flaw row, and the gap list carries it
[reskin] done: "Stripped Templar" — donor defender-5, CR 6
[reskin] ledger: 2 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 1 open (1 never-written)
[reskin] not statted: 1 listed — "no magic at all" (lack)
[harness] enrichment not run (1 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[judge] 2 request(s): 1 yes, 1 part, 0 no
[judge] "a templar priest with a mace" — part (Mace) — missing: the priest part; it is only a templar with a mace [engine: answered (Mace)]
[judge] "no magic at all" — yes [engine: open]
[harness] replay identical to 27-stripped-templar.json
```

---

## 28. Ilvareth Dusksong — CR 12

**Input:** `name: Ilvareth Dusksong | An elf archmage who bends shadow and steps between places.`
**Donor:** caster-12 -> CR 12
**Signature:** library

### Block
```
Ilvareth Dusksong
Medium humanoid, neutral
Armor Class

17

Hit Points: 

170 (31d8 + 31)

Speed: 

30 ft.

STR	DEX	CON	INT	WIS	CHA


10 (+0)

	

14 (+2)

	

12 (+1)

	

20 (+5)

	

15 (+2)

	

16 (+3)

Skills: 

Arcana +13, History +9, Perception +6

Saving Throws: 

INT +9, WIS +6

Damage Immunities: 

psychic, charmed (with mind blank)

Senses: 

passive Perception 16

Languages: 

Common plus five other languages, Elvish, Undercommon

Challenge

12 (8,400 XP)

Proficiency Bonus:

+4

Seamwalker.When Ilvareth would be moved against his will, Ilvareth instead teleports to the nearest unoccupied shadow within 5 feet, ignoring the forced movement.
Magic Resistance.Ilvareth has advantage on saving throws against spells and other magical effects.
Misty Step (3/Day) (Bonus Action).Ilvareth casts Misty Step, using the same spellcasting ability as Spellcasting.
Protective Magic (3/Day) (Reaction).When Ilvareth is hit by an attack roll, Ilvareth casts Shield in response, gaining a +5 bonus to AC until the start of its next turn, including against the triggering attack.

Actions
Multiattack: Ilvareth makes four Arcane Burst attacks. It can replace one attack with a use of Dusksong Abduction.
Spellcasting: Ilvareth casts one of the following spells, using Intelligence as the spellcasting ability (spell save DC 17): - At will: Detect Magic, Detect Thoughts, Disguise Self, Invisibility, Light, Mage Armor, Mage Hand, Prestidigitation
2/day each: Fly, Lightning Bolt
1/day each: Cone of Cold, Mind Blank, Scrying, Teleport
Dusksong Abduction: One creature within 5 feet of Ilvareth must succeed on a DC 17 Strength saving throw or be pulled up to 5 feet straight toward Ilvareth and be frightened of Ilvareth until the end of its next turn.
Arcane Burst: Melee or Ranged Spell Attack: +9 to hit, reach 5 ft. or range 150 ft., one target. Hit: 27 (4d10 + 5) force damage.
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Stripped Templar: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 27 taken name(s) the recording carried
[path] class_npc — class mage — "archmage" (call)
[route] caster (artillery) type=Humanoid mechanics=teleport — casts: implied by the kind — "an elf archmage who bends shadow" | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | caster: ✓ ("an elf archmage") | caster: no line key in the words — the model's read of its quote
[concept] name: "Ilvareth Dusksong" — the Name field, beside a description; the field is the fact, the call is not asked
[concept] resolve: archetype=caster type=Humanoid typeFrom=the route call themes=arcane/uncanny mind=sapient style=— energy=Necrotic mix=energy identity=✓ lore=✓
[concept] name: provided "Ilvareth Dusksong"
[concept] mechanics: teleport
[concept] signature elements: stepping between shadows to reposition [behavior] | a body half-substance, bent from shadow [body] | bolts of cold shadowlight [aura]
[concept] identity: Ilvareth opens by folding himself into shadow, vanishing into a patch of darkness and reappearing at range to loose a shadow-bolt before his foes can close; each round after he trades position for position, stepping between shadows to keep a screen of dim space between himself and the melee, blasting with shadow and force while his steps leave him briefly untouchable. Wounded and cornered, he does not flee — he retreats into deeper dark, taunts from angles his enemies cannot face, and grows crueler and more surgical the closer they press him.
[concept] lore: Ilvareth Dusksong is an exiled archmage who tore the boundary between places in himself, and now he drifts the world's unlit corners seeking the one shadow that can carry him home.
[reskin] energy withheld: Necrotic on a Humanoid with no Necrotic in the concept's own words (fixed phrases read first)
[reskin] [path] class body: the mage stands on the Archmage — the class's own print block, nearest CR 12
[reskin] print canon defenses: HP 168 -> 170, AC 16 -> 17 — the Archmage's at its own CR (a kobold sat at 21 HP where print is 7, critic form-ten 2026-10-01)
[reskin] print canon array: STR 10, DEX 14, CON 12, INT 20, WIS 15, CHA 16 — the Archmage's at its own CR; attack +10 -> +9, DC 17 (print's)
[reskin] donor: caster-12 -> CR 12
[reskin] seats: action <- "stepping between shadows to reposition" | trait <- "a body half-substance, bent from shadow"
[reskin] [path] decides: class_npc on the Archmage · class mage (the matcher would have said twist Archmage)
[reskin] print canon: "Ilvareth Dusksong — An elf archmage who bends shadow and steps between places." heads on the Archmage — print's rows ride along; the seat stays
[reskin] repair round 1: 2 defect(s) — name "Shadow Bolt" is a launcher but the row swings in melee — a crossbow never has reach; use a thrown weapon or a blade | "Shadow Bolt" deals Psychic on a Humanoid whose concept names no Psychic — a name is not a warrant; use a physical type
[reskin] class kit: Protective Magic — the sheet already carries it, so the mage kit adopts that row: the cap may no longer read it as filler
[reskin] class kit: mage — "archmage": Misty Step (3/Day) (Mage/Misty Step)
[reskin] proper noun: "Ilvareth Dusksong" — the Name field is a person, not a kind (no print match, no article in the words)
[reskin] inline declared: "Ilvareth" — the call's own answer (person), built from the name
[reskin] inline form: "Ilvareth" — the model's own reading of the name
[reskin] energy dropped — no rider slot: "Shadow Bolt" is a crossbow and the blow must be Piercing, but this row has no rider slot to carry Psychic; the energy is lost rather than re-split by hand
[reskin] control spell gated to daily — Blindness/Deafness (level 2 control at will is print's CR 13+ shape; at CR 12 it is 1/Day)
[reskin] the sheet's declared ask: teleport — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "Ilvareth Dusksong — An elf archmage" -> has (descriptive), head | "bends shadow and steps between places" -> has (mechanical) [asked: movement] [askMechanic: teleport]
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (1 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "Ilvareth flings himself at a creature within reach and drags it with h" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "Ilvareth's body is a seam between places: whenever he would be moved a" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 35 of 35 answered; not true of this body: snare, zone, seal, active-toll, random-ray, spew, snare-bolt, herd, drain, zone-seed, blighted-ground, rally, false-appearance, absorption, bloodied-burst, resonant-body, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, uncanny-sense, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, death-burst, kill-denial
[reskin] menu pruned: action — snap-shot (the sheet cannot render them)
[reskin] signature idea (action): "Ilvareth flings himself at a creature within reach and drags it with him into the dark: the target must succeed on a Wisdom saving throw or be pulled through a folded shadow and reappear beside him in a space he chooses within reach, landing Prone and Frightened of him until the end of its next turn." [action/save/movement] [family: drag] — menu: thrown-burst, gaze-single, execute, wail, lure, ground-burst, pacify, escalating-dread, slow-bolt, sensory-strike, thrown-burst-seed, curse-debt, reveal, wind-up, disarm (+ shelf: delayed-brand, lay-on-hands, aggro-curse, self-invisibility, phase-slip, blink, focus, feint-slip, bolt-restrain, bolt-drag, bolt-mark)
[reskin] composed candidates: none action — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires save/does movement; leading: slow-bolt (save/movement), disarm (save/movement), thrown-burst (save/damage)
[reskin] keys would have bound: action — phase-slip (step, shadow)
[reskin] classification handed to the fit call: mechanic=teleport
[reskin] word match declined by the call: slow-bolt, disarm, gaze-single, lure, bolt-drag, escalating-dread — the key word does not mean the mechanic here
[reskin] closest refused: action — "bolt-drag" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: teleports the target to a chosen space beside the creature and leaves )
[reskin] seat answered, but: the call said "Ilvareth flings himself at a creature within reach and drags it with him into the dark: the target must succeed on a Wis" is carried by "Dusksong Abduction", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: action — the call refused every template for no_fit ("teleports the target to a chosen space beside the creature and leaves ") and wrote an action instead: "Dusksong Abduction" -> Actions. *Wisdom Saving Throw*: DC 17, one creature within 5 feet. *Failure:* The target is pulled up to 5 feet straight toward I
[reskin] authored row numbers: "Dusksong Abduction" — the call declared (unanswered) number(s) promised
[reskin] seat takes its clause: "Dusksong Abduction" is HANDED "Ilvareth Dusksong — An elf" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature authored: no template — the seat wrote it -> Actions/"Dusksong Abduction" ("Ilvareth flings himself at a creature within reach and drags it with him into the dark: the target must succeed on a Wisdom saving throw or be pulled through a  [authored: the catalog held no shape for it]")
[reskin] signature idea (trait): "Ilvareth's body is a seam between places: whenever he would be moved against his will, he may instead reappear in the nearest unoccupied shadow within reach, and the force that moved him finds only cold dimness." [trait/always/movement] [family: breach] — menu: phobia, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura, blurred-form
[reskin] verb gate stands down: trait — no template shares a verb, but 2 template(s) whose declared stamps match the idea (always/movement): relentless-pursuit, bound; the declared data is the warrant and the call is worth making
[reskin] composed candidates: none trait — the breach family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does movement; leading: relentless-pursuit (always/movement), bound (always/movement), phobia (always/condition)
[reskin] classification handed to the fit call: mechanic=teleport
[reskin] word match declined by the call: bound, relentless-pursuit, blurred-form, undead-fortitude — the key word does not mean the mechanic here
[reskin] closest refused: trait — "bound" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: instead of being forcibly moved, teleport to the nearest unoccupied sh)
[reskin] seat answered, but: the call said "Ilvareth's body is a seam between places: whenever he would be moved against his will, he may instead reappear in the ne" is carried by "Seamwalker", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("instead of being forcibly moved, teleport to the nearest unoccupied sh") and wrote a trait instead: "Seamwalker" -> Traits. When Ilvareth would be moved against his will, Ilvareth instead teleports to the nearest unoccupied shadow within 5 feet
[reskin] authored row numbers: "Seamwalker" — the call declared 1 number(s) promised
[reskin] free signature row: "Seamwalker" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] seat takes its clause: "Seamwalker" is HANDED "Ilvareth Dusksong — An elf" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Seamwalker" ("Ilvareth's body is a seam between places: whenever he would be moved against his will, he may instead reappear in the nearest unoccupied shadow within reach, an [authored: the catalog held no shape for it]")
[reskin] credit check: 1 request(s) — 0 yes, 1 part, 0 no
[reskin] weapons answered: Shadow Bolt = none
[reskin] weapon declined: "Shadow Bolt" reads crossbow from its name, but the call answered none — the row carries no weapon
[reskin] weapon table: "Shadow Bolt" — a launcher, never thrown, range 80/320
[reskin] print canon languages: "Common, Elvish, Undercommon" -> "Common plus five other languages, Elvish, Undercommon" — the Archmage's plus the concept's Elvish, Undercommon
[reskin] print canon row: Actions/Arcane Burst — the Archmage's own melee row, added (the chassis carried none to rename)
[reskin] print canon multiattack: "Ilvareth makes four Arcane Burst attacks." — the Archmage's own
[reskin] ranged row off: "Shadow Bolt" leaves — the Archmage carries no ranged row and the words name none
[reskin] print canon skills: "Arcana +9, Perception +6" -> "Arcana +13, History +9, Perception +6" — the Archmage's own skills, each derived from this sheet's stat and PB
[reskin] print canon defenses: immunities none -> Psychic; Charmed (with Mind Blank) — the Archmage's own header lines
[reskin] print canon trait: Magic Resistance — "Ilvareth Dusksong — An elf archmage who bends shadow and steps between places." is the Archmage (print's own row)
[reskin] print canon row: Actions/Spellcasting — print's own list replaces the chassis's
[reskin] multiattack replacement clause: It can replace one attack with a use of Dusksong Abduction.
[reskin] free row kept as one of its kind: Traits/"Seamwalker" stays — the first trait kept, and print's card for CR 12 has room for 2 (budget 1, 1 kept so far)
[reskin] free-row budget: 2 candidate(s) reached the finished sheet, 2 kept (budget 1) — "Dusksong Abduction" [no template], "Seamwalker" [no template]
[reskin] darkvision withheld: a Humanoid with no species kit granting it, no word for it in the GM's own text, and no print body that has it — print gives darkvision to 1 of 26 Humanoids ("darkvision 120 ft.; Passive Perception 16" -> "Passive Perception 16")
[reskin] save re-derived after a retype: Actions/Dusksong Abduction — a Wisdom save for a condition the row IMPOSES, which calls for Strength or Dexterity (A2: a condition the row merely requires does not pick the stat)
[reskin] lint: 0 findings
[reskin] audit sees the ask: 2 row(s) shown with the clause they were written for
[reskin] name check asked: 2 row(s) the model named: "Dusksong Abduction", "Seamwalker"
[reskin] name check: "Dusksong Abduction" promises movement — no mismatch the engine can confirm
[reskin] name check: "Seamwalker" promises movement — no mismatch the engine can confirm
[reskin] element claim revoked: "Dusksong Abduction" claims "stepping between shadows to reposition" but the audit judged that nothing in the row carries it; the name advertises nothing, so the row stands as decoration
[reskin] element expressed: Seamwalker carries "stepping between shadows to reposition" — "Ilvareth instead teleports to the nearest unoccupied shadow within 5 feet"
[reskin] sameness: 1 of 2 free row(s) express nothing their rules carry — counted as decoration ("Dusksong Abduction")
[reskin] audit: [Seamwalker: The trait redirects forced movement in… to the nearest unoccupied shadow within 5 feet"), Dusksong Abduction: The pull can place the target …is pulled up to 5 feet straight toward Ilvareth"), Dusksong Abduction: The name promises an abduction…ect a genuine grab. (about: "Dusksong Abduction")]
[reskin] audit rename held — "Dusksong Abduction" was written for the GM's own clause (cl_176teih: "Ilvareth flings himself at a creature within reach and drags"), so "Dusksong Beckoning" does not land; the finding stands as logged
[reskin] audit defect: Traits/"Seamwalker" [model-written] high dead_reference — The trait redirects forced movement into a teleport to a shadow, but nothing on the sheet defines or creates a shadow, so the GM has no legal landing spot when none is at hand. — Make the destination self-sufficient (e.g., an unoccupied space adjacent to Ilvareth or a point within 5 feet he can see) rather than a zone the block never creates. (about: "Ilvareth instead teleports to the nearest unoccupied shadow within 5 feet")
[reskin] audit defect: Actions/"Dusksong Abduction" [model-written] medium untrackable — The pull can place the target inside an ally's or Ilvareth's space with no stated resolution, and the Frightened condition imposed by a name evoking abduction reads as a grab yet leaves the target free to walk away. — State the forced-movement destination rule (nearest unoccupied space) so the pull is adjudicable every time. (about: "The target is pulled up to 5 feet straight toward Ilvareth")
[reskin] clause id by substring: "Protective Magic (3/Day)" carries "archmage" which is not a whole clause — the seat surgery cut it; resolved to cl_176teih
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 1 expressed, 1 decoration, 2 free · accepted picks lost: 0 of 0 · path class_npc
[reskin] done: "Ilvareth Dusksong" — donor caster-12, CR 12
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] not statted: 1 listed — "bends shadow and steps between places" (part)
[reskin] 2014 conversion: one lint-gated call — both printings saved
[harness] enrichment not run (2 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
!! [ENRICHMENT] Failed to enrich Ilvareth Dusksong: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[judge] 1 request(s): 0 yes, 1 part, 0 no
[judge] "bends shadow and steps between places" — part (Misty Step) — missing: bending shadow [engine: answered (Misty Step)]
[harness] replay identical to 28-ilvareth-dusksong.json
```

---

## 29. Swarm of Funeral Bells — CR 13

**Input:** `a swarm of funeral bells that ring themselves over the dying`
**Donor:** swarm-9 -> CR 13 (invented — no printed peer)
**Signature:** library

### Block
```
Swarm of Funeral Bells

Medium Swarm of Tiny Constructs, Unaligned

AC 15
Initiative +5 (15)

HP 178 (21d8 + 84)

Speed 40 ft., Fly 30 ft. (hover)

MOD
SAVE
STR
8
-1
-1
INT
4
-3
-3
MOD
SAVE
DEX
20
+5
+5
WIS
15
+2
+2
MOD
SAVE
CON
18
+4
+4
CHA
15
+2
+2

Resistances Bludgeoning, Piercing, Slashing

Immunities Poison; Charmed, Exhaustion, Frightened, Grappled, Paralyzed, Petrified, Poisoned, Prone, Restrained, Stunned

Senses blindsight 30 ft.; Passive Perception 12

Languages Understands the languages of its creator but can't speak

CR 13 (XP 10,000; PB +5)

Traits

Dirge of the Last Hour. While a creature within 5 feet of the swarm has the Frightened condition, is Bloodied, or is otherwise dying, the swarm's Toll deals its full damage to that creature even while the swarm is Bloodied, and its peal quickens as the end draws near.

Swarm. The swarm can occupy another creature's space and vice versa, and the swarm can move through any opening large enough for a Tiny creature. The swarm can't regain Hit Points or gain Temporary Hit Points.

Actions

Multiattack. The swarm makes two Toll attacks. It can replace one attack with a use of Deathbed Peal.

Toll. Melee Attack Roll: +10, reach 5 ft. 23 (4d8 + 5) Bludgeoning damage plus 14 (4d6) Necrotic damage, or 11 (2d10) Bludgeoning damage plus 7 (2d6) Necrotic damage if the swarm is Bloodied.

Deathbed Peal. Wisdom Saving Throw: DC 17, one creature within 60 feet. Failure: 19 (3d12) Bludgeoning damage, and the target has the Frightened condition until the end of its next turn.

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
[harness] restored 28 taken name(s) the recording carried
[path] homebrew — "a swarm of funeral bells that ring themselves over the dying" (call)
[route] swarm type=Construct mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: on the GM's own words "a swarm of funeral bells" | swarm: ✓ ("a swarm of funeral bells") | swarm: no line key in the words — the model's read of its quote
[concept] hints: swarm→body ✓ ("a swarm of funeral bells")
[concept] resolve: archetype=swarm type=Construct typeFrom=the route call themes=grave/forged mind=mindless style=— energy=Necrotic mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: self-ringing over the dying [behavior] | a churning swarm of blackened iron bells [body] | the ragged overlapping peal that hastens death [aura]
[concept] identity: A churning cloud of blackened iron bells drifts toward whoever is closest to death, and when it settles over them they ring in a ragged, overlapping peal that drags the dying a step closer to the grave. Every round it hovers over its mark and tolls, following the weakest heartbeat in reach rather than the strongest arm, and if its prey will not die fast enough it splits into two smaller peals to smother two throats at once. It does not retreat; a bloodied swarm rings faster and shriller, racing to finish its office before anything can break the bells apart.
[concept] lore: The bells of a plague-cart that buried its own driver were never rung for his funeral, so they tore themselves free of the yoke and now seek out the dying everywhere, to ring the rites he never received.
[reskin] body type: swarm — the body outranks the role (recorded: swarm)
[reskin] mind tier held: INT stays 4 against "feeble" — the call read this creature as mindless, and the card's 4 is already that dim
[reskin] mind tier: WIS 10 -> 15 — the call read this creature as capable at CR 13
[reskin] mind tier: CHA 2 -> 15 — the call read this creature as capable at CR 13
[reskin] donor: swarm-9 -> CR 13 (invented — no printed peer)
[reskin] seats: action <- "self-ringing over the dying" | trait <- "a churning swarm of blackened iron bells"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] swarm name stamped: "Ringswarm of the Plague-Cart" -> "Swarm of funeral bells" — the route call named the many; print names all seven of its swarms "Swarm of X", and the rules text says "the swarm"
[reskin] swarm type stamped: Construct -> Swarm of Tiny Constructs
[reskin] swarm size clamped: Large -> Medium (print swarms are Medium or Large)
[reskin] alignment by body: Neutral -> Unaligned — a Constructs at INT 4 (print: Oozes 4/4 Unaligned; every Construct at INT 3 or less, 7/7; the first aligned one is the Flesh Golem at INT 6)
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline by rule: "the swarm" — the call answered "the ringswarm" (kind), which the name does not support
[reskin] the sheet's declared ask: none — the route call named no mechanic
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a swarm of funeral bells" -> has (mechanical) [asked: attack] | "ring themselves over the dying" -> has (mechanical) [asked: condition] [askMechanic: escalate]
[reskin] open asks handed to the idea call: "ring themselves over the dying" [escalate]
[reskin] idea anchored: action — "The swarm fixes on the creature nearest to death that it can sense and" answers the GM's "ring themselves over the dying"
[reskin] idea unanchored: trait — "The swarm rings loudest over the dying. Whenever a creature within rea" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 40 of 40 answered; not true of this body: gaze-single, snare, seal, shield-bash, random-ray, spew, snare-bolt, zone-seed, blighted-ground, blink, shell-withdraw, coating, phase-slip, heated-body, false-appearance, absorption, bloodied-burst, adhesive, spider-climb, terrain-walk, aberrant-ground, web-walker, energy-aura, noxious-aura, marking-light, relic-object, warded-mending, mimicry, gaze-aura, death-burst, kill-denial, hook-rider
[reskin] pick: "ring themselves over the dying" — none (none); not acted on: no template — missing: the chimes actively ringing over or around dying creatures; no template ties the swarm's tolling to 
[reskin] menu: taste stands down — action answers the GM's "ring themselves over the dying", so role and style do not filter the menu (legality still does); 6 template(s) offered
[reskin] menu pruned: action — pacify, escalating-dread, terror-pulse, slow-bolt, sensory-strike, disarm, thrown-burst-seed, drain, push-prone, curse-debt, reveal, wind-up, delayed-brand, aggro-curse, self-invisibility, focus, feint-slip (the sheet cannot render them)
[reskin] signature idea (action): "The swarm fixes on the creature nearest to death that it can sense and tolls for it: that creature must succeed on a Wisdom saving throw or be Frightened of the swarm and unable to regain Hit Points until the end of its next turn, the bells ringing over it in a ragged, overlapping peal that hurries it toward the grave." [action/save/condition] [family: mark] — menu: thrown-burst, execute, wail, lure, active-toll, ground-burst (+ shelf: patient-defense, second-wind, lay-on-hands, riposte, answering-strike, stunning-strike, charge-push, pounce, isolation, life-drain, charge)
[reskin] lead by this seat's own clause: action — "escalate" from the clause this seat serves, not the sheet's "none"
[reskin] composed candidates: none action — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — escalate: execute
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: execute (save/damage), lure (save/condition), thrown-burst (save/damage)
[reskin] keys would have bound: action — active-toll (ring, bell)
[reskin] classification handed to the fit call: shape=attack
[reskin] word match declined by the call: execute, lure, thrown-burst, active-toll, ground-burst, wail — the key word does not mean the mechanic here
[reskin] closest refused: action — "wail" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: picks one dying creature it can sense and Frightens it while blocking )
[reskin] authored row answers the GM: action — "Deathbed Peal" was written for "ring themselves over the dying", so it is NOT a free row and never competes for the free-row slot; the card ceiling still governs it
[reskin] seat authored the row: action — the call refused every template for no_fit ("picks one dying creature it can sense and Frightens it while blocking ") and wrote an action instead: "Deathbed Peal" -> Actions. *Wisdom Saving Throw*: DC 17, one creature within 60 feet. *Failure:* The target has the Frightened condition until the 
[reskin] authored row numbers: "Deathbed Peal" — the call declared (unanswered) number(s) promised
[reskin] value check: "Deathbed Peal" EV 15.7 vs floor 19.8 (one attack of 2) — half a hit added: 19 (3d12) Bludgeoning damage on a failed save — half of one 38-damage hit, the attack this row stands in place of; still under — needs a condition from the worth-an-attack list (logged)
[reskin] signature under the floor, and kept: "Deathbed Peal" — the ladder could not lift it and nothing stands in, so the row the model wrote stays as written
[reskin] signature authored: no template — the seat wrote it -> Actions/"Deathbed Peal" ("The swarm fixes on the creature nearest to death that it can sense and tolls for it: that creature must succeed on a Wisdom saving throw or be Frightened of the [authored: the catalog held no shape for it]")
[reskin] signature idea (trait): "The swarm rings loudest over the dying. Whenever a creature within reach of it has the Frightened condition, is Bloodied, or is otherwise dying, the swarm's Toll deals its full damage against that creature even if the swarm is Bloodied, and its peal grows shriller and faster as the end nears." [trait/always/damage] [family: payoff] — menu: phobia, faultless-tracker, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, uncanny-sense, berserk, shielded-mind, evasion, relentless-pursuit, bound, guarded-stance, undead-fortitude, truth-aura, fear-aura, assassinate, blurred-form (+ shelf: resonant-body)
[reskin] composed candidates: none trait — the payoff family composes a rider and this is the trait seat
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does damage; leading: blood-frenzy (always/damage), pack-tactics (always/damage), assassinate (always/damage)
[reskin] keys would have bound: trait — resonant-body (ring, bell)
[reskin] classification handed to the fit call: shape=attack
[reskin] word match declined by the call: blood-frenzy — the key word does not mean the mechanic here
[reskin] closest refused: trait — "blood-frenzy" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: keeps its full damage against wounded, frightened, or dying targets ev)
[reskin] seat answered, but: the call said "The swarm rings loudest over the dying. Whenever a creature within reach of it has the Frightened condition, is Bloodied" is carried by "Dirge of the Last Hour", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("keeps its full damage against wounded, frightened, or dying targets ev") and wrote a trait instead: "Dirge of the Last Hour" -> Traits. While a creature within 5 feet of the swarm has the Frightened condition, is Bloodied, or is otherwise dying, the swarm'
[reskin] authored row numbers: "Dirge of the Last Hour" — the call declared 0 number(s) promised
[reskin] free signature row: "Dirge of the Last Hour" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Dirge of the Last Hour" ("The swarm rings loudest over the dying. Whenever a creature within reach of it has the Frightened condition, is Bloodied, or is otherwise dying, the swarm's Tol [authored: the catalog held no shape for it]")
[reskin] sort: "a swarm of funeral bells" — not something a row can do (the creature's name and look)
[reskin] credit check: 1 request(s) — 0 yes, 1 part, 0 no
[reskin] weapons answered: Toll = none
[reskin] languages by mind: "None" -> "Understands the languages of its creator but can't speak" (mindless)
[reskin] immunities stamped for type: Swarm of Tiny Constructs + donor suite -> Poison; Charmed, Exhaustion, Frightened, Grappled, Paralyzed, Petrified, Poisoned, Prone, Restrained, Stunned
[reskin] resistances derived: Bludgeoning, Piercing, Slashing
[reskin] name-canon stands down: the path answered homebrew on "a swarm of funeral bells that ring thems" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] multiattack replacement clause: It can replace one attack with a use of Deathbed Peal.
[reskin] free-row budget by card size: CR 13 sits in band 13-16, where print runs 5-10 rows (p20-p90, Multiattack excluded); this card already carries 3 fixed row(s), so the free-row budget is 2 rather than 1 — the card is thin and can afford more
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 2) — "Dirge of the Last Hour" [no template]
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] name check asked: 3 row(s) the model named: "Dirge of the Last Hour", "Toll", "Deathbed Peal"
[reskin] name check: "Dirge of the Last Hour" promises other (Frightened) — no mismatch the engine can confirm
[reskin] name check: "Toll" promises damage, says damage ("Toll", Bludgeoning) — no mismatch the engine can confirm
[reskin] name check: "Deathbed Peal" promises damage (Frightened), says damage ("Peal", Thunder) — no mismatch the engine can confirm
[reskin] audit: [Dirge of the Last Hour: The trait gestures at an a…about: "its peal quickens as the end draws near"), Dirge of the Last Hour: The trait's payoff only ne… that creature even while the swarm is Bloodied"), Deathbed Peal: A 'Peal' of ringing bells is named …y a peal. (about: "19 (3d12) Bludgeoning damage")]
[reskin] audit rename held — "Deathbed Peal" was written for the GM's own clause (cl_1qi383g: "ring themselves over the dying"), so "Crashing Knell" does not land; the finding stands as logged
[reskin] audit defect: Traits/"Dirge of the Last Hour" [model-written] high open_ended — The trait gestures at an accelerating peal with no action cost, timing, area, or mechanic defined, so the GM cannot adjudicate what 'quickens' does. — Either cut the clause or bind it to a concrete effect (e.g. an extra Toll or a speed/attack-rate change) with explicit timing. (about: "its peal quickens as the end draws near")
[reskin] audit defect: Traits/"Dirge of the Last Hour" [model-written] medium weak — The trait's payoff only negates the swarm's own Bloodied damage reduction, which is not a benefit worth a named feature and reads as a conditional no-op most turns. — Give the trigger an affirmative effect against the dying/Bloodied target rather than merely restoring the un-Bloodied Toll profile. (about: "the swarm's Toll deals its full damage to that creature even while the swarm is Bloodied")
[reskin] clause unresolved: "Dirge of the Last Hour" carries "The swarm rings loudest over the dying. Whenever a creat", which matches no clause on the sheet — no coverage credit by id
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] done: "Swarm of Funeral Bells" — donor swarm-9, CR 13
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open; 1 not a row
[reskin] not statted: 1 listed — "ring themselves over the dying" (part)
[harness] enrichment not run (0 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[judge] 1 request(s): 1 yes, 0 part, 0 no
[judge] "ring themselves over the dying" — yes (Dirge of the Last Hour) [engine: answered (Deathbed Peal)]
[harness] replay identical to 29-swarm-of-funeral-bells.json
```

---

## 30. Vault-Slick Devourer — CR 9

**Input:** `a cathedral-vault ooze that digests reliquaries`
**Donor:** ooze-9 -> CR 9 (invented — no printed peer)
**Signature:** library

### Block
```
Vault-Slick Devourer
Large ooze, unaligned
Armor Class

10 (natural armor)

Hit Points: 

153 (18d10 + 54)

Speed: 

20 ft., climb 20 ft.

STR	DEX	CON	INT	WIS	CHA


18 (+4)

	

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

blindsight 30 ft., passive Perception 9

Languages: 

None

Challenge

9 (5,000 XP)

Proficiency Bonus:

+4

Desecrant Hunger.While the devourer is within reach of a consecrated object or a creature carrying one, the devourer has advantage on attack rolls against that creature, and its Corrosive Form deals maximum damage instead of rolling.
Amorphous.The devourer can move through a space as narrow as 1 inch wide without squeezing.
Corrosive Form.A creature that touches the devourer or hits it with a melee attack while within 5 feet of it takes 9 (2d8) acid damage.
Spider Climb.The devourer can climb difficult surfaces, including along ceilings, without needing to make an ability check.

Actions
Multiattack: The devourer makes two Pseudopod attacks.
Pseudopod: Melee Weapon Attack: +8 to hit, reach 10 ft., one target. Hit: 13 (2d8 + 4) bludgeoning damage plus 7 (2d6) acid damage.
Unction of Ruin (Recharge 5-6): One creature within 30 feet of the devourer must make a DC 15 Constitution saving throw, taking 28 (8d6) acid damage on a failed save, or half as much damage on a successful one.
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Swarm of Funeral Bells: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 29 taken name(s) the recording carried
[path] homebrew — "a cathedral-vault ooze that digests reliquaries" (call)
[route] ooze type=Ooze mechanics=none — casts: the call reads no worked magic here | hold_shape: contain on the GM's own words "digests reliquaries" | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | ooze: ✓ ("cathedral-vault ooze") | ooze: no line key in the words — the model's read of its quote
[concept] hints: ooze→body ✓ ("an amorphous cathedral-vault ooze") | engulf→mechanics ✓ ("digests reliquaries")
[concept] resolve: archetype=ooze type=Ooze typeFrom=the route call themes=amorphous/devouring mind=mindless style=— energy=Acid mix=energy identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: engulfing reliquaries and digesting them whole [behavior] | a body of cathedral rot and spilled sanctified oil [body] | consecrated objects it has half-dissolved inside itself [object]
[concept] identity: The reliquary ooze seeps along cathedral vaults and drips onto consecrated shrines, flowing over a reliquary and engulfing it whole before it has even finished falling; every round thereafter it stays latched to its prize, thinning its bulk to wash through seams and cracks while digesting the holy thing inside it. It does not hunt people, only consecrated objects, but it fights to the death to keep what it has swallowed — it cannot be reasoned with and will not abandon a half-dissolved saint's bone. Its body grows brighter and more aggressive as it feeds, so the fight is a race against how much of the cathedral it has already eaten.
[concept] lore: Born when a cathedral's reliquary vault flooded with spilled sanctified oil and old rot, the thing woke hungry for the bones and silver it was built to guard, and now it prowls the holy dark for anything a saint once touched.
[reskin] body type: ooze — the body outranks the role (recorded: ooze)
[reskin] mind tier held: INT stays 2 against "feeble" — the call read this creature as mindless, and the card's 2 is already that dim
[reskin] mind tier held: WIS stays 8 against "ordinary" — the card's 8 is already ordinary
[reskin] mind tier held: CHA stays 1 against "feeble" — the card's 1 is already feeble
[reskin] donor: ooze-9 -> CR 9 (invented — no printed peer)
[reskin] row gated out: Engulf (engulf) — the concept did not claim this mechanic
[reskin] seats: action <- "engulfing reliquaries and digesting them whole" | trait <- "a body of cathedral rot and spilled sanctified oil"
[reskin] [path] decides: homebrew (the matcher would have said twist Gray Ooze)
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the devourer" — the call's own answer (kind), built from the name
[reskin] inline form: "the devourer" — the model's own reading of the name
[reskin] the sheet's declared ask: none — the route call named no mechanic
[reskin] lacks asked: nothing taken away
[reskin] the clause is its own quote: limit "at_will" stands on "digests reliquaries" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "a cathedral-vault ooze" -> has (descriptive), head | "digests reliquaries" -> has (mechanical) [asked: on_hit/at_will/attack] [askMechanic: drain]
[reskin] open asks handed to the idea call: "digests reliquaries" [drain] (1 descriptive head(s) withheld — the call is shown asks, not the creature)
[reskin] idea anchored: action — "The devourer's body shudders and splits open in a wash of sanctified o" answers the GM's "digests reliquaries"
[reskin] idea unanchored: trait — "The devourer's body is a churning mixture of cathedral rot and spilled" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 38 of 38 answered; not true of this body: gaze-single, seal, shield-bash, wail, active-toll, random-ray, snare-bolt, herd, blink, shell-withdraw, rally, phase-slip, false-appearance, absorption, bloodied-burst, faultless-tracker, web-walker, uncanny-sense, sealed-body, mimicry, gaze-aura, blurred-form, death-burst, hook-rider
[reskin] pick: "digests reliquaries" — none (none); not acted on: no template — missing: digesting reliquaries (objects/sacred items) is not covered by any template; no template destroys or
[reskin] menu: taste stands down — action answers the GM's "digests reliquaries", so role and style do not filter the menu (legality still does); 8 template(s) offered
[reskin] menu pruned: action — pacify, escalating-dread, terror-pulse, slow-bolt, sensory-strike, push-prone, thrown-burst-seed, drain, zone-seed, wind-up, blighted-ground, disarm, curse-debt, reveal, delayed-brand, aggro-curse, self-invisibility, focus, feint-slip, coating (the sheet cannot render them)
[reskin] signature idea (action): "The devourer's body shudders and splits open in a wash of sanctified oil and black rot, drenching a consecrated object or creature it can see within range. A creature that fails its save is coated in the slick filth; while coated, it can't take reactions, and at the start of each of its turns it takes Acid damage as the rot digests it. A nonmagical object coated this way is dissolved and destroyed" [action/save/condition] [family: zone] — menu: trample, leap, thrown-burst, execute, lure, pull-through, ground-burst, spew (+ shelf: rampage, patient-defense, second-wind, lay-on-hands, riposte, stunning-strike, charge-push, pounce, isolation, life-drain, charge)
[reskin] lead by this seat's own clause: action — "drain" from the clause this seat serves, not the sheet's "none"
[reskin] composed candidates: none action — the zone family composes a trait and this is the action seat
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: lure (save/condition), trample (save/damage), leap (save/damage)
[reskin] classification handed to the fit call: shape=attack when=on_hit often=at_will
[reskin] word match declined by the call: lure, trample, leap, thrown-burst, execute, pull-through, ground-burst, spew, riposte — the key word does not mean the mechanic here
[reskin] closest refused: action — "leap" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: an on-hit rider that clings to the struck target, stripping its reacti)
[reskin] authored row answers the GM: action — "Unction of Ruin (Recharge 5-6)" was written for "digests reliquaries", so it is NOT a free row and never competes for the free-row slot; the card ceiling still governs it
[reskin] seat authored the row: action — the call refused every template for no_fit ("an on-hit rider that clings to the struck target, stripping its reacti") and wrote an action instead: "Unction of Ruin (Recharge 5-6)" -> Actions. *Constitution Saving Throw*: DC 15, one creature within 30 feet. *Failure:* 24 (7d6) Acid damage.
[reskin] authored row numbers: "Unction of Ruin (Recharge 5-6)" — the call declared (unanswered) number(s) promised
[reskin] value check: "Unction of Ruin (Recharge 5-6)" EV 42.6 vs floor 23.2 (the whole Multiattack (2 attacks)) — added Success: Half; dice 24 → 55 (nova budget)
[reskin] signature authored: no template — the seat wrote it -> Actions/"Unction of Ruin (Recharge 5-6)" ("The devourer's body shudders and splits open in a wash of sanctified oil and black rot, drenching a consecrated object or creature it can see within range. A cr [authored: the catalog held no shape for it]")
[reskin] signature idea (trait): "The devourer's body is a churning mixture of cathedral rot and spilled sanctified oil that glows brighter and turns fouler with every holy thing it digests. While it is within reach of a consecrated object or a creature carrying one, it has Advantage on attack rolls against that creature, and its Corrosive Form deals maximum damage instead of rolling." [trait/always/damage] [family: payoff] — menu: adhesive, phobia, terrain-walk, aberrant-ground, noxious-aura, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, evasion, relentless-pursuit, bound, marking-light, relic-object, warded-mending, undead-fortitude, truth-aura, fear-aura, assassinate, kill-denial (+ shelf: weapon-lodge)
[reskin] composed candidates: none trait — the payoff family composes a rider and this is the trait seat
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does damage; leading: blood-frenzy (always/damage), pack-tactics (always/damage), assassinate (always/damage)
[reskin] keys would have bound: trait — aberrant-ground (ooze)
[reskin] classification handed to the fit call: shape=attack when=on_hit often=at_will
[reskin] word match declined by the call: blood-frenzy, assassinate, marking-light, relic-object — the key word does not mean the mechanic here
[reskin] closest refused: trait — "blood-frenzy" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: a conditional rider keyed to a target carrying a consecrated object: A)
[reskin] seat answered, but: the call said "The devourer's body is a churning mixture of cathedral rot and spilled sanctified oil that glows brighter and turns foul" is carried by "Desecrant Hunger", and no such row is on this sheet — the clause stays open
[reskin] seat answered, but: the call said "While it is within reach of a consecrated object or a creature carrying one, it has Advantage on attack rolls against th" is carried by "Desecrant Hunger", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("a conditional rider keyed to a target carrying a consecrated object: A") and wrote a trait instead: "Desecrant Hunger" -> Traits. While the devourer is within reach of a consecrated object or a creature carrying one, the devourer has Advantage on att
[reskin] authored row numbers: "Desecrant Hunger" — the call declared 0 number(s) promised
[reskin] free signature row: "Desecrant Hunger" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Desecrant Hunger" ("The devourer's body is a churning mixture of cathedral rot and spilled sanctified oil that glows brighter and turns fouler with every holy thing it digests. Whi [authored: the catalog held no shape for it]")
[reskin] credit check: 1 request(s) — 0 yes, 1 part, 0 no
[reskin] weapons answered: Pseudopod = none; Engulfing Tide = none
[reskin] chassis nova: "Unction of Ruin (Recharge 5-6)" — the ooze-9's own nova row; geometry, cap and rider lines below are its edits
[reskin] languages held: None stands — INT 2 on a Ooze speaks nothing, whatever the mind read said
[reskin] element immunity: Acid (merged into the header write)
[reskin] immunities stamped for type: Ooze -> Acid; Charmed, Deafened, Exhaustion, Frightened, Grappled, Prone, Restrained
[reskin] name-canon stands down: the path answered homebrew on "a cathedral-vault ooze that digests reli" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] vulnerability rejected — "Radiant" has no warrant in the concept's own text (print's default is none)
[reskin] free-row budget by card size: CR 9 sits in band 6-9, where print runs 3-5 rows (p20-p90, Multiattack excluded); this card already carries 5 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 0) — "Desecrant Hunger" [no template]
[reskin] ask vs row MISMATCH: "digests reliquaries" -> "Unction of Ruin" — trigger: asked on_hit, row reads at_will; limit: asked at_will, row reads recharge
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] name check asked: 3 row(s) the model named: "Desecrant Hunger", "Pseudopod", "Unction of Ruin"
[reskin] name check: "Desecrant Hunger" promises other — no mismatch the engine can confirm
[reskin] name check: "Pseudopod" promises damage, says damage ("Pseudopod", Bludgeoning) — no mismatch the engine can confirm
[reskin] name check: "Unction of Ruin" promises damage, says damage ("Ruin", Acid) — no mismatch the engine can confirm
[reskin] element expressed: Desecrant Hunger carries "consecrated objects it has half-dissolved inside itself" — "While the devourer is within reach of a consecrated object or a creature carryin"
[reskin] audit: [Desecrant Hunger: The trigger depends on a 'consec…a consecrated object or a creature carrying one"), Unction of Ruin (Recharge 5-6): The row written fo…(10d10) Acid damage. Success: Half damage only.")]
[reskin] audit defect: Traits/"Desecrant Hunger" [model-written] high untrackable — The trigger depends on a 'consecrated object' state that nothing on the sheet defines and the GM has no in-play way to check, so the advantage and max-damage clause cannot be adjudicated at the table. — Define what counts as consecrated within the trait itself (e.g. an object bearing a holy symbol or within a hallowed area) so the trigger is table-checkable. (about: "While the devourer is within reach of a consecrated object or a creature carrying one")
[reskin] audit defect: Actions/"Unction of Ruin" [model-written] medium undelivered — The row written for 'digests reliquaries' delivers nothing but raw Acid damage and never touches, dissolves, or consumes a consecrated object, so the requested flavor is absent from its payload. — Add a clause that interacts with a consecrated object or consecrated carrying creature (e.g. destroys the object or dazes the carrier) so the signature action actually performs the asked-for digestion. (about: "Failure: 55 (10d10) Acid damage. Success: Half damage only.")
[reskin] clause unresolved: "Desecrant Hunger" carries "The devourer's body is a churning mixture of cathedral r", which matches no clause on the sheet — no coverage credit by id
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] single-target save capped: "Unction of Ruin (Recharge 5-6)" 55 -> 28 — it targets "one creature", and print's hardest single-target save row at CR 9 is 29
[reskin] done: "Vault-Slick Devourer" — donor ooze-9, CR 9
[reskin] ledger: 1 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 1 mismatch, 0 open
[reskin] not statted: 1 listed — "digests reliquaries" (part)
[reskin] 2014 conversion: one lint-gated call — both printings saved
[harness] enrichment not run (0 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[judge] 1 request(s): 0 yes, 0 part, 1 no
[judge] "digests reliquaries" — no — missing: does not digest or destroy reliquaries; it only reacts to nearby consecrated objects [engine: mismatch (Unction of Ruin)]
[harness] replay identical to 30-vault-slick-devourer.json
```

---

## 31. Stormwrack Drake — CR 7

**Input:** `a young storm drake whose breath is a rolling wall of thunder`
**Donor:** dragon-2 -> CR 7
**Signature:** library

### Block
```
Stormwrack Drake

Large Dragon, Chaotic Neutral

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
12
+1
+1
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
14
+2
+2

Skills Perception +5, Stealth +4

Immunities Thunder

Senses blindsight 30 ft., darkvision 120 ft.; Passive Perception 15

Languages Draconic, Auran

CR 7 (XP 2,900; PB +3)

Actions

Multiattack. The stormwrack drake makes two Talons attacks. It can replace one attack with a use of Thunder-Grazed Scales.

Talons. Melee Attack Roll: +7, reach 5 ft. 17 (3d8 + 4) Slashing damage.

Thunder Roll (Recharge 5-6). Constitution Saving Throw: DC 15, each creature in a 15-foot Cone. Failure: 42 (12d6) Thunder damage. Success: Half damage.

Rolling Thunder Wall. Constitution Saving Throw: DC 15, each creature in a 30-foot-long, 5-foot-wide Line. Failure: 16 (3d10) Thunder damage, and the target has the Prone condition. Success: Half damage only.

Thunder-Grazed Scales. The stormwrack drake makes one Talons attack. If it hits a creature, that creature is subjected to the following effect. Wisdom Saving Throw: DC 13. Failure: The target has the Frightened condition until the end of its next turn.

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
!! [ENRICHMENT] Failed to enrich Vault-Slick Devourer: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 0 taken name(s) the recording carried
[path] homebrew — "a young storm drake whose breath is a rolling wall of thunder" (call)
[route] dragon type=Dragon mechanics=breath — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | dragon: ✓ ("a young storm drake whose breath is a ro") | dragon: key "drake" (class body)
[concept] hints: dragon→body ✓ ("a young storm drake") | breath→mechanics ✓ ("breath is a rolling wall of thunder")
[concept] resolve: archetype=dragon type=Dragon typeFrom=the route call themes=draconic/breath mind=sapient style=— energy=Thunder mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: breath
[concept] signature elements: a rolling wall of thunder loosed as breath [behavior] | storm-charged scales and wings [body] | concussive thunder that bowles prey over [aura]
[concept] identity: The young storm drake opens by inhaling until its scales crackle, then exhales a rolling wall of thunder that bulldozes across the ground and bowls over anything in its path. Each round after, it glides above the battlefield on wind-torn wings, repositioning to line up another thunder-roll while snapping at stragglers with jaws and talons. When bloodied, it does not flee; it climbs high and dives, riding its own concussion down to crush what the wall failed to scatter.
[concept] lore: Hatched in the thunderheads above a storm-battered coast, the young storm drake considers every grounded creature prey, and it will not leave a valley until it has heard the last of its own thunder echo back off the hills.
[reskin] body type: dragon — the body outranks the role (recorded: dragon)
[reskin] mind tier held: INT stays 12 against "ordinary" — the card's 12 is already ordinary
[reskin] mind tier held: CHA stays 14 against "capable" — the card's 14 is already capable
[reskin] mind tier: WIS 12 -> 15 — the call read this creature as capable at CR 7
[reskin] donor: dragon-2 -> CR 7
[reskin] seats: action <- "a rolling wall of thunder loosed as breath" | trait <- "storm-charged scales and wings"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] name_element answered: Thunder Roll = literal
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the stormwrack drake" — the call's own answer (kind), built from the name
[reskin] inline form: "the stormwrack drake" — the model's own reading of the name
[reskin] the sheet's declared ask: breath — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] the clause is its own quote: trigger "at_will" stands on "a young storm drake whose breath is a rolling wall of thunder" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "a young storm drake whose breath is a rolling wall of thunder" -> has (mechanical) [asked: at_will/save_area] [askMechanic: breath]
[reskin] open asks handed to the idea call: "a young storm drake whose breath is a rolling wall of thunder" [breath]
[reskin] idea anchored: action — "The stormwrack drake exhales a rolling wall of thunder that scours a l" answers the GM's "a young storm drake whose breath is a rolling wall of thunder"
[reskin] idea unanchored: trait — "Storm-charged scales and wings arc with stored thunder; whenever the d" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 35 of 35 answered; not true of this body: gaze-single, snare, zone, seal, shield-bash, herd, drain, shell-withdraw, rally, coating, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, noxious-aura, uncanny-sense, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, blurred-form, death-burst, kill-denial, hook-rider, life-drain
[reskin] pick: "a young storm drake whose breath is a rolling wall of thunder" — none (none); not acted on: no template — missing: already answered by the Thunder Roll row (15-foot Cone breath) plus the multiattack/talons statblock
[reskin] menu: taste stands down — action answers the GM's "a young storm drake whose breath is a rolling wall of thunde", so role and style do not filter the menu (legality still does); 2 template(s) offered
[reskin] menu pruned: action — escalating-dread, terror-pulse, push-prone, thrown-burst-seed, pacify, slow-bolt, sensory-strike, disarm, curse-debt, reveal, delayed-brand, aggro-curse, self-invisibility, focus, feint-slip (the sheet cannot render them)
[reskin] signature idea (action): "The stormwrack drake exhales a rolling wall of thunder that scours a line across the ground ahead of it; each creature the wall passes over must succeed on a Constitution saving throw or be knocked Prone and Deafened as the concussion washes over it, whether or not the damage kills it." [action/save/condition] [family: nova] — menu: execute, lure (+ shelf: rampage, lay-on-hands, second-wind, patient-defense, answering-strike, riposte, affliction, contagion, stunning-strike, charge-push, pounce, charge, isolation)
[reskin] composed candidates: none action — the nova family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: lure (save/condition), execute (save/damage), charge (on_hit/damage)
[reskin] classification handed to the fit call: mechanic=breath shape=save_area when=at_will
[reskin] word match declined by the call: lure, charge — the key word does not mean the mechanic here
[reskin] closest refused: action — "execute" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: an area breath that forces a save against Prone and Deafened rather th)
[reskin] authored row answers the GM: action — "Rolling Thunder Wall (Recharge 5-6)" was written for "a young storm drake whose breath is a rolling wall of thunder", so it is NOT a free row and never competes for the free-row slot; the card ceiling still governs it
[reskin] seat authored the row: action — the call refused every template for no_fit ("an area breath that forces a save against Prone and Deafened rather th") and wrote an action instead: "Rolling Thunder Wall (Recharge 5-6)" -> Actions. *Constitution Saving Throw*: DC 15, each creature in a 30-foot Line. *Failure:* 22 (5d8) Thunder damage, and the target 
[reskin] authored row numbers: "Rolling Thunder Wall (Recharge 5-6)" — the call declared (unanswered) number(s) promised
[reskin] one nova: "Rolling Thunder Wall" arrived gated on a sheet whose chassis already carries a Recharge nova — the gate leaves and the row prices at the ceiling (the wyrm's Shattering Ice Snare, step 7)
[reskin] value check: "Rolling Thunder Wall" EV 42.4 vs floor 8.3 (one attack of 2) — dice 22 → 16 (scaled down to the ceiling); a nova already stands — kept ungated, dice to 16 at the ceiling
[reskin] signature authored: no template — the seat wrote it -> Actions/"Rolling Thunder Wall" ("The stormwrack drake exhales a rolling wall of thunder that scours a line across the ground ahead of it; each creature the wall passes over must succeed on a Co [authored: the catalog held no shape for it]")
[reskin] signature idea (trait): "Storm-charged scales and wings arc with stored thunder; whenever the drake is grazing a creature it has knocked Prone, its Talons crack with thunder, dealing extra Thunder damage to that creature and momentarily deafening it." [trait/always/damage] [family: payoff] — menu: phobia, energy-aura, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura, assassinate (+ shelf: weapon-lodge)
[reskin] verb gate stands down: trait — no template shares a verb, but 3 template(s) whose declared stamps match the idea (always/damage): blood-frenzy, pack-tactics, assassinate; the declared data is the warrant and the call is worth making
[reskin] composed candidates: none trait — the payoff family composes a rider and this is the trait seat
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does damage; leading: blood-frenzy (always/damage), pack-tactics (always/damage), assassinate (always/damage)
[reskin] classification handed to the fit call: mechanic=breath shape=save_area when=at_will
[reskin] word match declined by the call: energy-aura, assassinate, blood-frenzy — the key word does not mean the mechanic here
[reskin] closest refused: trait — "energy-aura" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: a cone of thunder damage on a recharge, forced by a saving throw)
[reskin] seat answered, but: the call said "Storm-charged scales and wings arc with stored thunder; whenever the drake is grazing a creature it has knocked Prone, i" is carried by "Thunder-Grazed Scales", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: trait — the call was asked to write a trait for "Storm-charged scales and wings arc with stored thunder; whenever the d" and wrote no row of that kind (refused: "Thunder-Grazed Scales" — a trait is not a save — the save form takes stat, target and effect as fields and the engine renders the sentence) (it belongs in the description)
[reskin] seat asked again: trait — the first answer was refused ("Thunder-Grazed Scales" — a trait is not a save — the save form takes stat, target and effect as fields and th); asking once more with the reason
[reskin] Deafened swapped for Frightened: trait — the second answer was refused for Deafened alone and for nothing else, so the engine made it Frightened and kept the row (owner's ruling)
[reskin] seat answered, but: the call said "Storm-charged scales and wings arc with stored thunder; whenever the drake is grazing a creature it has knocked Prone, i" is carried by "Thunder-Grazed Scales", and no such row is on this sheet — the clause stays open
[reskin] strike points at its attack: "Thunder-Grazed Scales" makes one Talons attack and adds a Constitution save — Multiattack offers it in place of one attack, which is the exchange and the whole limit (owner's ruling, 21 November)
[reskin] seat landed on the second try: trait — "Thunder-Grazed Scales" after ""Thunder-Grazed Scales" — a trait is not a save — the save form takes stat, targ"
[reskin] free signature row: "Thunder-Grazed Scales" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] trait declined — the name is taken: "Thunder-Grazed Scales" already names a row on this sheet and there is no other name for it (it carries no template name); the engine will not mint one, so the row leaves and the fallback stands in
[reskin] credit check: 1 request(s) — 0 yes, 1 part, 0 no
[reskin] weapons answered: Talons = none; Thunder Roll = none
[reskin] chassis nova: "Thunder Roll (Recharge 5-6)" — the dragon-2's own nova row (its "Breath Weapon", renamed by the model); geometry, cap and rider lines below are its edits
[reskin] element immunity: Thunder (merged into the header write)
[reskin] dragon senses raised to tier: blindsight 30 added
[reskin] dragon senses raised to tier: darkvision 60 -> 120
[reskin] dragon mental save DC derived: "Thunder-Grazed Scales" -> 13 (the Frightful Presence class keys to Charisma)
[reskin] immunities stamped for type: Dragon -> Thunder
[reskin] name-canon stands down: the path answered homebrew on "a young storm drake whose breath is a ro" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] multiattack replacement clause: It can replace one attack with a use of Thunder-Grazed Scales.
[reskin] ask vs row ok: "a young storm drake whose breath is a rolling wall of thunder" -> "Rolling Thunder Wall" — trigger at_will
[reskin] save re-derived after a retype: Actions/Thunder-Grazed Scales — a Constitution save for a condition the row IMPOSES, which calls for Wisdom or Charisma (A2: a condition the row merely requires does not pick the stat)
[reskin] lint fixed: line-dimensions — the lint's own deterministic surgery, applied before the gate reads the sheet
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] name check asked: 4 row(s) the model named: "Talons", "Thunder Roll", "Rolling Thunder Wall", "Thunder-Grazed Scales"
[reskin] name check: "Talons" promises damage, says damage ("Talons", Slashing) — no mismatch the engine can confirm
[reskin] name check: "Thunder Roll" promises damage, says damage ("Thunder", Thunder) — no mismatch the engine can confirm
[reskin] name check: "Rolling Thunder Wall" promises damage, says damage ("Thunder", Thunder) — no mismatch the engine can confirm
[reskin] name check: "Thunder-Grazed Scales" promises damage, says damage ("Grazed", Thunder) — no mismatch the engine can confirm
[reskin] audit: [Thunder-Grazed Scales: The entry's name promises a… creature is subjected to the following effect."), Rolling Thunder Wall: As the drake's signature thu…the Prone condition. Success: Half damage only."), Rolling Thunder Wall: A 'rolling wall' that is a s…g wall. (about: "30-foot-long, 5-foot-wide Line")]
[reskin] audit rename blocked — "Thunder-Grazed Scales" -> "Static Dread" would drop the GM's own word "thunder"
[reskin] audit defect: Actions/"Rolling Thunder Wall" [model-written] medium weak — As the drake's signature thunder-wall breath it delivers only a flimsy 3d10 and Prone, so a target hit by a rolling wall of thunder is knocked down but takes less than a Talons hit and has no lingering thunder hazard to make the wall feel like a wall. — Give the wall a payload that matches its fiction: stronger thunder and a condition or lingering zone that actually threatens the line it rolls through. (about: "16 (3d10) Thunder damage, and the target has the Prone condition. Success: Half damage only.")
[reskin] audit defect: Actions/"Rolling Thunder Wall" [model-written] low misnamed — A 'rolling wall' that is a single 5-foot-wide line and that Prone-knocks creatures it crosses does not read as a wall rolling forward; it reads as a narrow bolt, so the name and the text describe two different shapes of ability. — Reshape the effect into a moving line or band several squares wide, or rename it so the text matches a rolling wall. (about: "30-foot-long, 5-foot-wide Line")
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] done: "Stormwrack Drake" — donor dragon-2, CR 7
[reskin] ledger: 1 ask(s) — 1 answered (1 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] not statted: 1 listed — "a young storm drake whose breath is a rolling wall of thunder" (part)
[harness] enrichment not run (1 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[judge] 1 request(s): 0 yes, 1 part, 0 no
[judge] "a young storm drake whose breath is a rolling wall of thunder" — part (Rolling Thunder Wall) — missing: not marked young; its breath is a cone, and the rolling thunder wall is a separate action [engine: answered (Rolling Thunder Wall)]
[harness] replay identical to 31-stormwrack-drake.json
```

---

## 32. Exiled Stone Giant — CR 9

**Input:** `a stone giant exile who speaks only Giant and understands no Common`
**Donor:** brute-9 -> CR 9
**Signature:** dropped

### Block
```
Exiled Stone Giant
Huge giant, neutral
Armor Class

14 (natural armor)

Hit Points: 

161 (14d12 + 70)

Speed: 

40 ft.

STR	DEX	CON	INT	WIS	CHA


23 (+6)

	

15 (+2)

	

20 (+5)

	

10 (+0)

	

12 (+1)

	

9 (-1)

Skills: 

Athletics +10, Perception +5

Saving Throws: 

STR +10, CON +9

Senses: 

darkvision 60 ft., passive Perception 15

Languages: 

Giant

Challenge

9 (5,000 XP)

Proficiency Bonus:

+4

Stonehide Momentum.When it takes bludgeoning or thunder damage, until the end of its next turn, its Stone Club and Boulder attacks deal an extra 11 (2d10) thunder damage.
Deflect Missile (Recharge 5-6) (Reaction).When the stone giant is hit by a ranged attack roll and takes Bludgeoning, Piercing, or slashing damage from it, the stone giant reduces the damage it takes from the attack by 11 (1d10 + 6), and if that damage is reduced to 0, the stone giant can redirect some of the attack's force. One creature the stone giant can see within 60 feet must make a DC 18 Dexterity saving throw, taking 11 (1d10 + 6) force damage on a failed save.

Actions
Multiattack: The stone giant makes two attacks, using Stone Club or Boulder.
Stone Club: Melee Weapon Attack: +10 to hit, reach 15 ft., one target. Hit: 24 (4d8 + 6) bludgeoning damage.
Boulder: Ranged Weapon Attack: +10 to hit, range 60/240 ft., one target. Hit: 19 (3d8 + 6) bludgeoning damage.
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Stormwrack Drake: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 0 taken name(s) the recording carried
[path] twist — Stone Giant (is) — "stone giant" (call)
[route] brute type=Giant mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute: ✓ ("a stone giant exile") | brute: no line key in the words — the model's read of its quote
[concept] name: provided_name rejected — "stone giant exile who speaks only Giant …" is the description, not a name
[concept] resolve: archetype=brute type=Giant typeFrom=the route call themes=elemental/terror mind=sapient style=— energy=Thunder mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: a stone body that trades blows from a rooted stance [body] | challenges foes in Giant, an exile with no common tongue [behavior] | pinning prey under club-blows and heaped stone [behavior]
[concept] identity: A stone giant exile fights as a deliberate, patient wall of living rock: it opens by leaning on its great stone club and challenging the loudest foe in Giant, then settles into a grinding, weight-forward trade of blows that it wins by outlasting. Every round it works to pin a foe against terrain with its bulk and club, breaking limbs and shield-arms rather than chasing, and when bloodied it does not flee — it digs in, backs against a cliff, and fights to the death with a grim, stubborn silence because it has nowhere left to go.
[concept] lore: Cast out by its tribe for a crime it will not name to strangers, this giant wanders the high scree alone and seeks only a place to stand and be left alone — but anything that answers its challenge with a weapon is answered in stone.
[reskin] print canon array: STR 23, DEX 15, CON 20, INT 10, WIS 12, CHA 9 — the Stone Giant's; STR 23 outranks the card's +8, so the sheet rolls +10 (raise-only)
[reskin] donor: brute-9 -> CR 9
[reskin] seats: action <- "challenges foes in Giant, an exile with no common tongue" | trait <- "a stone body that trades blows from a rooted stance"
[reskin] [path] decides: twist on the Stone Giant (the matcher would have said homebrew)
[reskin] print canon: "a stone giant exile who speaks only Giant and understands no Common" heads on the Stone Giant — print's rows ride along; the seat stays
[reskin] class kit: none — the twist path takes no class kit
[reskin] inline declared: "the stone giant" — the call's own answer (kind), built from the name
[reskin] inline form: "the stone giant" — the model's own reading of the name
[reskin] save dc derived: DC 15 -> 18 (8 + PB 4 + the sheet's best 6) — no stat on the sheet reached it
[reskin] the sheet's declared ask: none — the route call named no mechanic
[reskin] lacks asked: "understands no Common"
[reskin] lacks refused: "speaks only Giant" names no absence — nothing in it takes anything away
[reskin] clauses: "a stone giant exile" -> has (descriptive), head | "speaks only Giant" -> has (header) | "understands no Common" -> LACKS (mechanical)
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (1 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "The giant leans on its club and bellows a challenge in Giant at one cr" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "Rock and lineage speak through the giant's frame: whenever it takes Bl" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 33 of 33 answered; not true of this body: shield-bash, active-toll, random-ray, spew, drain, shell-withdraw, rally, coating, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, death-burst, kill-denial, hook-rider, life-drain
[reskin] signature idea (action): "The giant leans on its club and bellows a challenge in Giant at one creature it can see, daring it to stand and answer. Until the end of the giant's next turn, that creature has disadvantage on attack rolls against any target other than the giant, and if it moves away from or past the giant before then, the giant can immediately make one Greatclub attack against it as part of the same action." [action/always/condition] [family: mark] — menu: trample, leap, thrown-burst, throw-retrieve, ground-burst, escalating-dread, terror-pulse, push-prone, herd, thrown-burst-seed, wind-up (+ shelf: rampage, second-wind, aggro-curse, self-invisibility, focus, answering-strike, stunning-strike, charge-push, pounce, charge)
[reskin] composed candidates: none action — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires always/does condition; leading: throw-retrieve (always/damage), escalating-dread (save/condition), terror-pulse (save/condition)
[reskin] word match declined by the call: aggro-curse, terror-pulse, escalating-dread, herd — the key word does not mean the mechanic here
[reskin] closest refused: action — "aggro-curse" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: a language restriction: the creature knows only Giant and cannot under)
[reskin] seat authored nothing: action — the call was asked to write an action for "The giant leans on its club and bellows a challenge in Giant at one cr" and wrote no row of that kind (it belongs in the languages)
[reskin] decline reason: action — the call answered none and names it "no_fit"
[reskin] signature miss: action — "The giant leans on its club and bellows a challenge in Giant at one creature it can see, daring it to stand and answer. Until the end of the giant's next turn, that creature has disadvantage on attack rolls against any target other than the giant, and if it moves away from or past the giant before then, the giant can immediately make one Greatclub attack against it as part of the same action." [action/always/condition] — the model found no template that holds it (offered: throw-retrieve, escalating-dread, terror-pulse, push-prone, trample, leap, thrown-burst, ground-burst, herd, thrown-burst-seed, wind-up, aggro-curse, answering-strike)
[reskin] signature seat empty — no template held the idea and the seat wrote no row; nothing stands in (owner, 2026-11-23)
[reskin] signature idea (trait): "Rock and lineage speak through the giant's frame: whenever it takes Bludgeoning or Thunder damage, its stone hide drinks the shock and its club arm settles heavier — until the end of its next turn, its Greatclub and Rock attacks deal an extra die of Thunder damage." [trait/on_being_hit/damage] [family: payoff] — menu: weapon-lodge (+ shelf: phobia, terrain-walk, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura)
[reskin] verb gate stands down: trait — no template shares a verb, but "a exile" is a clause the sheet has not answered; the GM's own words are the warrant
[reskin] composed candidates: none trait — the payoff family composes a rider and this is the trait seat
[reskin] menu ordered by the idea's stamps: trait — idea fires on_being_hit/does damage; leading: weapon-lodge (on_being_hit/resource)
[reskin] word match declined by the call: weapon-lodge — the key word does not mean the mechanic here
[reskin] closest refused: trait — "weapon-lodge" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: a self-buff that adds a bonus damage die to the giant's attacks after )
[reskin] seat answered, but: the call said "Rock and lineage speak through the giant's frame: whenever it takes Bludgeoning or Thunder damage, its stone hide drinks" is carried by "Stonehide Momentum", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("a self-buff that adds a bonus damage die to the giant's attacks after ") and wrote a trait instead: "Stonehide Momentum" -> Traits. When it takes Bludgeoning or Thunder damage, until the end of its next turn, its Greatclub and Rock attacks deal an extr
[reskin] authored row numbers: "Stonehide Momentum" — the call declared 1 number(s) promised
[reskin] free signature row: "Stonehide Momentum" — the trait seat cannot quote the GM, and the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit
[reskin] seat takes its clause: "Stonehide Momentum" is HANDED "a exile" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Stonehide Momentum" ("Rock and lineage speak through the giant's frame: whenever it takes Bludgeoning or Thunder damage, its stone hide drinks the shock and its club arm settles heav [authored: the catalog held no shape for it]")
[reskin] weapons answered: Greatclub = greatclub; Rock = none
[reskin] weapon reach follows the weapon: "Greatclub" is a greatclub — reach 10 ft becomes 5 ft (the table's own)
[reskin] print canon attack: "Greatclub" -> "Stone Club" — the Stone Giant's own row
[reskin] print canon attack: "Rock" -> "Boulder" — the Stone Giant's own ranged row
[reskin] print canon row: Reactions/Deflect Missile (Recharge 5-6) — the Stone Giant's own
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Stonehide Momentum" [no template]
[reskin] typed change asked: 0 kept, 0 refused
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
[reskin] name check asked: 1 row(s) the model named: "Stonehide Momentum"
[reskin] name check: "Stonehide Momentum" promises protection — no mismatch the engine can confirm
[reskin] element claim revoked: "Stonehide Momentum" claims "challenges foes in Giant, an exile with no common tongue" but the audit judged that nothing in the row carries it; the name advertises nothing, so the row stands as decoration
[reskin] sameness: 1 of 1 free row(s) express nothing their rules carry — counted as decoration ("Stonehide Momentum")
[reskin] audit: nothing flagged
[reskin] [gap] a language restriction: the creature knows only Giant and cannot understand Common — "The giant leans on its club and bellows a challenge in Giant at one creature it can see, daring it to stand and answer. Until the end of the giant's next turn, that creature has disadvantage on attack rolls against any target other than the giant, and if it moves away from or past the giant before then, the giant can immediately make one Greatclub attack against it as part of the same action." — Exiled Stone Giant [seat: action [action/always/condition]] (closest offered: aggro-curse) [effect: defense] [menu: throw-retrieve escalating-dread terror-pulse push-prone trample leap thrown-burst ground-burst herd thrown-burst-seed wind-up aggro-curse answering-strike] [same-cell unoffered: adhesive phobia faultless-tracker berserk marking-light kill-denial drowning-grip] [same-seat rejected: zone-seed:role] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 0 shape(s) on the sheet · 0 expressed, 1 decoration, 1 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path twist
[reskin] lack took nothing: "understands no Common" removed no row and the call named no roll it spoils (costs: (unanswered)) — no flaw row, and the gap list carries it
[reskin] done: "Exiled Stone Giant" — donor brute-9, CR 9
[reskin] ledger: 1 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 1 open (1 never-written)
[reskin] not statted: nothing listed
[reskin] 2014 conversion: one lint-gated call — both printings saved
[harness] enrichment not run (1 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[judge] 1 request(s): 1 yes, 0 part, 0 no
[judge] "understands no Common" — yes [engine: open]
[harness] replay identical to 32-exiled-stone-giant.json
```

---

## 33. Reed-Temple Warden — CR 5

**Input:** `lizardfolk monk`
**Donor:** skirmisher-3 -> CR 5
**Signature:** library

### Block
```
Reed-Temple Warden
Medium humanoid, neutral
Armor Class

15

Hit Points: 

94 (21d8)

Speed: 

30 ft., climb 30 ft., swim 30 ft.

STR	DEX	CON	INT	WIS	CHA


10 (+0)

	

16 (+3)

	

10 (+0)

	

12 (+1)

	

14 (+2)

	

16 (+3)

Skills: 

Perception +5, Stealth +6

Saving Throws: 

DEX +6

Senses: 

passive Perception 15

Languages: 

Common plus one other language, Draconic

Challenge

5 (1,800 XP)

Proficiency Bonus:

+3

Hold Breath.The warden can hold its breath for 15 minutes.
Marsh Stride.Difficult Terrain composed of mud doesn't cost the warden extra movement, and the warden can move across mud without needing to make an ability check.
Patient Defense (Bonus Action).The warden takes the Dodge action.
Snap Shot (Reaction).When a creature the warden can see moves to within 5 feet of it, the warden makes one Dart attack against that creature.

Actions
Multiattack: The warden makes two attacks, using Unarmed Strike or Dart.
Unarmed Strike: Melee Weapon Attack: +6 to hit, reach 5 ft., one target. Hit: 16 (3d8 + 3) bludgeoning damage. Once on each of the warden's turns when it hits with this attack, the target is subjected to the following effect. The target must make a DC 14 Constitution saving throw. On a failed save, the target is stunned until the end of the warden's next turn.
Dart: Ranged Weapon Attack: +6 to hit, range 20/60 ft., one target. Hit: 7 (1d8 + 3) piercing damage.
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Exiled Stone Giant: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 32 taken name(s) the recording carried
[concept] thin concept expanded before routing: lizardfolk monk — A lizardfolk monk opens a fight by circling and testing, letting its hide shrug off the first weak blows while it counts the enemy's rhythm, then commits to flurries of claw, tail, and bone-hardened fist aimed at joints and throats. Every round it takes the enemy's attack and gives
[concept] expansion answered: type=Humanoid (type_source=user) material=hide size=Medium mind=sapient
[concept] expansion attack mode: melee
[concept] expansion signature: —
[path] class_npc — class monk — species lizardfolk — "monk" (call)
[route] skirmisher-skulker type=Humanoid mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | skirmisher-skulker: ✓ ("letting its hide shrug off the first wea") | skirmisher-skulker: key "hide" (class verb)
[concept] resolve: archetype=skirmisher type=Humanoid typeFrom=the route call themes=bestial/armed mind=sapient style=skulker energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: claw-and-tail flurry of blows [behavior] | patient counter-fighting discipline [behavior] | crocodilian scaled hide [body]
[concept] identity: A lizardfolk monk opens a fight by circling and testing, letting its hide shrug off the first weak blows while it counts the enemy's rhythm, then commits to flurries of claw, tail, and bone-hardened fist aimed at joints and throats. Every round it takes the enemy's attack and gives it back—catch the weapon-arm, trip with the tail, drive an elbow through the opening—fighting with a patient hunter's economy rather than berserk fury. Under pressure it stays calm and retreats only if the fight is truly lost, because a monk's discipline teaches that the one who controls breathing controls the kill.
[concept] lore: Born into a marsh tribe that reveres the old scaled masters, this lizardfolk trained in a hidden reed-temple where the martial arts were taught by something older than the tribe itself, and now hunts the wetlands as its order's silent enforcer—testing promising intruders and devouring the unworthy.
[reskin] [path] class body: the monk stands on the Spy — the class's own print block, nearest CR 5
[reskin] print canon route: the Spy's body outranks the skulker seat — no verb in the words names it; the plain skirmisher line
[reskin] print canon array: STR 10, DEX 16, CON 10, INT 12, WIS 14, CHA 16 — the Spy's, DEX fitted to +6
[reskin] donor: skirmisher-3 -> CR 5
[reskin] seats: action <- "claw-and-tail flurry of blows" | trait <- "crocodilian scaled hide"
[reskin] [path] decides: class_npc on the Spy · class monk (the matcher would have said homebrew)
[reskin] print canon: "lizardfolk monk" heads on the Spy — print's rows ride along; the seat stays
[reskin] row evicted for the cap: Traits/"Reed Dancer" (chassis filler) leaves so "Marsh Stride" fits — the cap evicts by priority, it does not refuse the newcomer
[reskin] species kit: lizardfolk — "monk": Hold Breath (Hydra/Hold Breath), Marsh Stride (terrain-walk, authored); Swim 30 ft.
[reskin] class kit: monk — "monk": Stunning Strike (stunning-strike, rides Bone Fist), Patient Defense (patient-defense)
[reskin] inline declared: "the warden" — the call's own answer (kind), built from the name
[reskin] inline form: "the warden" — the model's own reading of the name
[reskin] save dc derived: DC 15 -> 14 (8 + PB 3 + the sheet's best 3) — no stat on the sheet reached it
[reskin] the sheet's declared ask: retaliate — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "lizardfolk monk" -> has (descriptive), head
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause (1 descriptive head(s) withheld); the call rolls unanchored as before
[reskin] idea unanchored: action — "When the warden hits a creature with Bone Fist, it can immediately mak" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The warden can move along walls and ceilings as easily as the ground, " names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 30 of 30 answered; not true of this body: snare, shield-bash, random-ray, spew, snare-bolt, blink, coating, phase-slip, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, aberrant-ground, faultless-tracker, web-walker, uncanny-sense, marking-light, relic-object, warded-mending, mimicry, gaze-aura, blurred-form, death-burst, life-drain
[reskin] signature idea (action): "When the warden hits a creature with Bone Fist, it can immediately make one Tail Lash attack against a different creature within reach, sweeping the first foe's momentum into a second target." [rider/on_hit/damage] [family: sentinel] — menu: charge-push, hook-rider, pounce, isolation, bolt-mark, charge (+ shelf: gaze-single, condition-payoff, throw-retrieve, lure, ground-burst, sensory-strike, disarm, thrown-burst-seed, delayed-brand, exploiter, rampage, second-wind, aggro-curse, self-invisibility, focus, feint-slip, snap-shot, riposte, answering-strike)
[reskin] composed candidates: none action — the sentinel family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires on_hit/does damage; leading: isolation (on_hit/damage), charge (on_hit/damage), charge-push (on_hit/movement)
[reskin] word match declined by the call: isolation, charge, charge-push, hook-rider, bolt-mark — the key word does not mean the mechanic here
[reskin] closest refused: action — "pounce" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: grants one additional attack roll against a different creature instead)
[reskin] seat authored nothing: action — the call was asked to write an action for "When the warden hits a creature with Bone Fist, it can immediately mak" and wrote no row of that kind (it belongs in the description)
[reskin] the declared ask's own template lands: action — the sheet's declared ask is "retaliate", the seat that carries it ended with no row, and "snap-shot" answers that mechanic and was not declined as a word mismatch (owner's R4)
[reskin] free signature row: action — "snap-shot" quotes nothing the GM typed and matches no key-table verb, but the call names the element it expresses: "claw-and-tail flurry of blows" — a receipt the trait seat can produce. Earns no clause credit; the twist/class path allows 1 and this is number 1
[reskin] seat takes its clause: "Momentum Sweep" is HANDED "lizardfolk monk" (this is not a receipt and buys no coverage credit — the critic, 2026-10-22: the Owlbear's Adhesive "took" the climb clause) — the engine hands the seat the clause it is for; the call only picked the template
[reskin] signature template: snap-shot -> Reactions/"Momentum Sweep" ("The idea is an on-hit follow-up attack against a different creature — extra atta [shape fit, no verb match]")
[reskin] signature idea (trait): "The warden can move along walls and ceilings as easily as the ground, its clawed hands and feet finding purchase on any surface." [trait/always/movement] [family: breach] — menu: spider-climb, phobia, terrain-walk, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, evasion, relentless-pursuit, bound, guarded-stance, undead-fortitude, truth-aura, fear-aura, assassinate, kill-denial
[reskin] composed candidates: none trait — the breach family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does movement; leading: spider-climb (always/movement), terrain-walk (always/movement), relentless-pursuit (always/movement)
[reskin] word match declined by the call: terrain-walk — the key word does not mean the mechanic here
[reskin] trait declined: "Wall Crawling" — no receipt of any kind: no quote, no concept key, and the call named none of this creature's own elements for it (decoration, not a signature)
[reskin] one mechanic, one name: Reactions/"Momentum Sweep" -> "Snap Shot" — this row is snap-shot and does what every snap-shot row does; a bespoke name would promise more than the text delivers
[reskin] weapons answered: Bone Fist = none; Tail Lash = none
[reskin] weapon table: "Tail Lash" — range 30/90 ft. is not a print range; an unlisted thrown thing is 20/60, a hurled mass 60/240 (the critic's third species read)
[reskin] speed by body: a Humanoid walks 30 ft. (print's people; a hermit ran 50 — critic's audit 2026-10-02)
[reskin] speed by concept: added Climb 50 ft. — the concept's movement set decides
[reskin] languages by mind: "Draconic, understands Common but cannot speak it" -> "Common, Draconic" (sapient)
[reskin] print canon size: Medium stays — the Spy is Small at print's CR 1, and this sheet stands at CR 5
[reskin] print canon type: the call answered type_source=user for humanoid, but the GM's words do not name it — the Spy's own type stands
[reskin] print canon languages: "Common, Draconic" -> "Common plus one other language, Draconic" — the Spy's plus the concept's Draconic
[reskin] print canon speed: Climb -> 30 ft. — the Spy's own
[reskin] print canon rider stays: "Bone Fist" -> "Shortsword": the Stunned clause is the monk kit's, not the chassis's — on a class body the kit owns the class's rows
[reskin] print canon attack: "Bone Fist" -> "Shortsword" — the Spy's own row
[reskin] print canon attack: "Tail Lash" -> "Hand Crossbow" — the Spy's own ranged row
[reskin] print canon: chassis row leaves — Bonus Actions/"Fleet Agility" is the chassis's filler — on a class body the kit owns the class's rows
[reskin] print canon row withheld: Bonus Actions/Cunning Action — the Spy's own, but the catalog gives it to the rogue and this sheet is a monk
[reskin] class weapon: Actions/"Shortsword" -> "Unarmed Strike" — a monk fights with its hands, not the Spy's; the body's rider folds in (+7)
[reskin] class weapon: Actions/"Hand Crossbow" -> "Dart" — a monk fights with a dart, not the Spy's
[reskin] final price: print's Multiattack: the round ran 42 against the card's 30 — the attack rows re-solve at 75% (2 attacks off one row after a supersede)
[reskin] free-row budget by card size: CR 5 sits in band 3-5, where print runs 2-5 rows (p20-p90, Multiattack excluded); this card already carries 5 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 0) — "Snap Shot" [reaction/on_being_hit/damage]
[reskin] lint: 0 findings
[reskin] audit sees the ask: 1 row(s) shown with the clause they were written for
audit finding below confidence gate: Unarmed Strike The Stunned condition imposed by this rider has a stated end (end of the warden's next turn), so it is bounded and not open-ended; there is no further counterplay defect beyond the save itself.
[reskin] audit: [Snap Shot: A Dart is a ranged weapon with range 20…en makes one Dart attack against that creature.")]
[reskin] audit defect: Reactions/"Snap Shot" [model-written] medium other — A Dart is a ranged weapon with range 20/60 ft., yet the trigger is a creature moving to within 5 feet, which forces the ranged attack into point-blank range where the fiction and the reaction's name (a shot) fight the trigger geometry. — Either retrigger on a creature moving within the dart's range band or make the response an unarmed strike; do not resolve a ranged shot at 5 feet as written. (about: "The warden makes one Dart attack against that creature.")
[reskin] seed share: 0 of 2 signature row(s) came from a seed — the sameness metric
[reskin] clause id by substring: "Hold Breath" carries "monk" which is not a whole clause — the seat surgery cut it; resolved to cl_xxau9
[reskin] clause id by substring: "Marsh Stride" carries "monk" which is not a whole clause — the seat surgery cut it; resolved to cl_xxau9
[reskin] clause id by substring: "Unarmed Strike" carries "monk" which is not a whole clause — the seat surgery cut it; resolved to cl_xxau9
[reskin] clause id by substring: "Patient Defense" carries "monk" which is not a whole clause — the seat surgery cut it; resolved to cl_xxau9
[reskin] [gap] grants one additional attack roll against a different creature instead of altering the first target — "When the warden hits a creature with Bone Fist, it can immediately make one Tail Lash attack against a different creature within reach, sweeping the first foe's momentum into a second target." — Reed-Temple Warden [seat: action [rider/on_hit/damage]] (closest offered: pounce) [effect: damage] [menu: isolation charge charge-push hook-rider pounce bolt-mark] [same-cell unoffered: crushing-hold] [same-seat rejected: affliction:requires-row contagion:requires-row stunning-strike:owned life-drain:body-verdict snatch:movement bolt-restrain:role bolt-drag:role] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 2 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path class_npc
[reskin] species kit: Swim 30 ft. — a lizardfolk's own
[reskin] done: "Reed-Temple Warden" — donor skirmisher-3, CR 5
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] not statted: nothing listed
[reskin] 2014 conversion: one lint-gated call — both printings saved
[harness] enrichment not run (1 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
!! [ENRICHMENT] Failed to enrich Reed-Temple Warden: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] replay identical to 33-reed-temple-warden.json
```

---

## 34. Krennik Skullstandard — CR 4

**Input:** `name: Krennik Skullstandard | riding a worg`
**Donor:** skirmisher-3-mounted -> CR 4 (invented — no printed peer)
**Signature:** dropped

### Block
```
Krennik Skullstandard
Medium humanoid, neutral
Armor Class

14

Hit Points: 

78 (12d8 + 24)

Speed: 

50 ft.

STR	DEX	CON	INT	WIS	CHA


14 (+2)

	

18 (+4)

	

14 (+2)

	

15 (+2)

	

15 (+2)

	

8 (-1)

Skills: 

Perception +4, Stealth +6

Saving Throws: 

DEX +6

Senses: 

passive Perception 14

Languages: 

Common

Challenge

4 (1,100 XP)

Proficiency Bonus:

+2

Skull Standard's Surge.While the skull standard is hoisted and visible to an allied worg or to Krennik, Krennik and any allied worgs that can see the standard can take the Dash action as a bonus action; when a creature scores a critical hit or drops one of Krennik's allies, no creature that can see the standard can take the Dash action until the start of Krennik's next turn.
Cavalry Arc.Krennik ignores difficult terrain, and opportunity attacks against it are made with disadvantage.
Mounted Agility (Bonus Action).Krennik takes the Dash or Disengage action.

Actions
Multiattack: Krennik makes two attacks, using Skewering Spear or Hurled Debris.
Skewering Spear: Melee Weapon Attack: +6 to hit, reach 5 ft., one target. Hit: 7 (1d6 + 4) piercing damage. If Krennik moved at least 20 feet in a straight line toward the target immediately before the hit, the target takes an extra 4 (1d8) piercing damage and, if it is Medium or smaller, is prone.
Hurled Debris: Ranged Weapon Attack: +6 to hit, range 20/60 ft., one target. Hit: 7 (1d6 + 4) piercing damage.
Ride-Down (Recharge 5-6): Krennik moves up to its speed without provoking opportunity attacks and can move through the spaces of Medium or smaller creatures. Each creature whose space it enters is targeted once by the following effect. Each creature whose space Krennik enters must make a DC 14 Dexterity saving throw, taking 24 (7d6) bludgeoning damage on a failed save. On a failed save, the target is also knocked prone.
```

### Trace
```
[harness] restored 0 taken name(s) the recording carried
[path] homebrew — "riding a worg" (call)
[route] skirmisher-mounted type=Humanoid mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | skirmisher-mounted: ✓ ("riding a worg") | skirmisher-mounted: key "riding" (class verb)
[concept] name: "Krennik Skullstandard" — the Name field, beside a description; the field is the fact, the call is not asked
[concept] hints: mounted→style ✓ ("riding a worg")
[concept] resolve: archetype=skirmisher type=Humanoid typeFrom=the route call themes=bestial/armed mind=sapient style=mounted energy=— mix=physical identity=✓ lore=✓
[concept] name: provided "Krennik Skullstandard"
[concept] mechanics: none claimed
[concept] signature elements: ride-down charge that carries him past the target [behavior] | the worg he rides and controls [object] | the skull-topped standard he carries [object]
[concept] identity: Krennik opens by driving his worg in a wide arc to build momentum, then commits to a ride-down charge that carries him past the struck target, wheeling for another pass rather than stopping to trade blows. Between charges he keeps the beast circling at the edge of reach, jabbing with his spear and letting the worg's jaws punish anyone who closes, and he calls the charge again the moment a formation breaks. When his worg is bloodied he cuts the beast loose and fights on foot with a shield-line ferocity, but if his own blood runs it becomes a fighting withdrawal — he has no intention of dying beside a dead mount.
[concept] lore: Krennik earned his skull-topped standard as a raider captain on the border marches, and he rides a worg he fed and beat into loyalty because a mounted column can outrun any militia sent to answer it.
[reskin] mind tier held: CHA stays 8 against "ordinary" — the card's 8 is already ordinary
[reskin] mind tier: INT 8 -> 15 — the call read this creature as capable at CR 4
[reskin] mind tier: WIS 12 -> 15 — the call read this creature as capable at CR 4
[reskin] donor: skirmisher-3-mounted -> CR 4 (invented — no printed peer)
[reskin] seats: package <- "the skull-topped standard he carries"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] repair round 1: 1 defect(s) — renames for "Melee Attack" and "Ranged Attack" are both "Spear" — every row needs its own name (give the thrown twin its own word: Scythe / Hurled Scythe)
[reskin] repair round 2: 1 defect(s) — no damage type for "Hurled Spear"
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] proper noun: "Krennik Skullstandard" — the Name field is a person, not a kind (no print match, no article in the words)
[reskin] inline declared: "Krennik" — the call's own answer (person), built from the name
[reskin] inline form: "Krennik" — the model's own reading of the name
[reskin] save dc derived: DC 13 -> 14 (8 + PB 2 + the sheet's best 4) — no stat on the sheet reached it
[reskin] the sheet's declared ask: charge — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] the clause is its own quote: trigger "at_will" stands on "Krennik Skullstandard — riding a worg" — the call offered no separate quote and needs none (1b)
[reskin] the clause is its own quote: limit "at_will" stands on "Krennik Skullstandard — riding a worg" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "Krennik Skullstandard — riding a worg" -> has (mechanical) [asked: at_will/at_will/movement] [askMechanic: charge]
[reskin] open asks handed to the idea call: "Krennik Skullstandard — riding a worg" [charge]
[reskin] idea anchored: action — "Krennik plants the skull-topped standard and gives a rolling war-hoot," answers the GM's "Krennik Skullstandard — riding a worg"
[reskin] idea unanchored: trait — "The skull standard is hoisted and howling — while it flies, Krennik an" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 24 of 24 answered; not true of this body: snare-bolt, coating, phase-slip, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, aberrant-ground, web-walker, uncanny-sense, marking-light, warded-mending, mimicry, gaze-aura, blurred-form, death-burst, kill-denial, hook-rider, life-drain
[reskin] pick: "Krennik Skullstandard — riding a worg" — none (none); not acted on: no template — missing: no template grants a mount; the sheet already has Mounted Agility but nothing supplies a worg mount
[reskin] menu: taste stands down — action answers the GM's "Krennik Skullstandard — riding a worg", so role and style do not filter the menu (legality still does); 8 template(s) offered
[reskin] menu pruned: action — thrown-burst-seed (the sheet cannot render them)
[reskin] signature idea (action): "Krennik plants the skull-topped standard and gives a rolling war-hoot, and every worg within earshot answers — Krennik and each allied worg (and its rider) that can hear him moves up to its Speed toward a creature of Krennik's choosing without provoking Opportunity Attacks, then one of them may make a Skewering Spear attack against it if it ends within reach. The hunt is called, the arc is drawn, " [bonus_action/always/movement] [family: sentinel] — menu: rampage, patient-defense, second-wind, aggro-curse, self-invisibility, focus, feint-slip, lay-on-hands (+ shelf: condition-payoff, throw-retrieve, lure, sensory-strike, disarm, delayed-brand, exploiter, execute, pacify, escalating-dread, terror-pulse, slow-bolt, curse-debt, reveal, snap-shot, riposte, answering-strike, affliction, contagion, isolation, bolt-mark, bolt-restrain, bolt-drag)
[reskin] composed candidates: none action — the sentinel family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires always/does movement; leading: self-invisibility (always/movement), focus (always/movement), feint-slip (always/movement)
[reskin] classification handed to the fit call: shape=movement when=at_will often=at_will
[reskin] word match declined by the call: feint-slip, focus, self-invisibility, rampage — the key word does not mean the mechanic here
[reskin] closest refused: action — "aggro-curse" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: moves the creature and its allies toward a chosen target and lets one )
[reskin] seat authored nothing: action — the call was asked to write a bonus action for "Krennik plants the skull-topped standard and gives a rolling war-hoot," and wrote no row of that kind (it belongs in the description)
[reskin] closest refused — subject flipped: action — the call named "aggro-curse" nearest and judged its subject FLIPPED against the clause (moves the creature and its allies toward a chosen target and lets one ); a row that turns the clause around is worse than no row, so the seat stays empty (the critic's §3, homebrew40 2026-11-05)
[reskin] decline reason: action — the call answered none and names it "no_fit"
[reskin] signature miss: action — "Krennik plants the skull-topped standard and gives a rolling war-hoot, and every worg within earshot answers — Krennik and each allied worg (and its rider) that can hear him moves up to its Speed toward a creature of Krennik's choosing without provoking Opportunity Attacks, then one of them may make a Skewering Spear attack against it if it ends within reach. The hunt is called, the arc is drawn, " [bonus_action/always/movement] — the model found no template that holds it (offered: self-invisibility, focus, feint-slip, patient-defense, second-wind, lay-on-hands, throw-retrieve, aggro-curse, rampage, lure, execute, answering-strike, bolt-mark)
[reskin] signature seat empty — no template held the idea and the seat wrote no row; nothing stands in (owner, 2026-11-23)
[reskin] signature idea (trait): "The skull standard is hoisted and howling — while it flies, Krennik and any allied worg pack that can see it gain a surge of collective stride; when a creature scores a critical hit or drops one of Krennik's allies, the pack's momentum collapses and no creature that can see the standard may take the Dash action until the start of Krennik's next turn. When the hunt is broken, the riders wheel away " [trait/always/movement] [family: zone] — menu: phobia, terrain-walk, faultless-tracker, bloodied-fury, blood-frenzy, pack-tactics, berserk, shielded-mind, evasion, relentless-pursuit, bound, relic-object, guarded-stance, undead-fortitude, truth-aura, fear-aura, assassinate
[reskin] composed candidates on the menu: trait — composed:zone:terrain, composed:zone:lane (the zone family's options, built before the call looks)
[reskin] declared mechanic leads the menu: trait — charge: relentless-pursuit
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does movement; leading: relentless-pursuit (always/movement), terrain-walk (always/movement), bound (always/movement)
[reskin] classification handed to the fit call: shape=movement when=at_will often=at_will
[reskin] word match declined by the call: terrain-walk, relentless-pursuit, bound, phobia — the key word does not mean the mechanic here
[reskin] closest refused: trait — "bound" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: grants a speed boost to allies who see the standard, revoked when an a)
[reskin] seat answered, but: the call said "The skull standard is hoisted and howling — while it flies, Krennik and any allied worg pack that can see it gain a surg" is carried by "Skull Standard's Surge", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: trait — the call refused every template for no_fit ("grants a speed boost to allies who see the standard, revoked when an a") and wrote a trait instead: "Skull Standard's Surge" -> Traits. While the skull standard is hoisted and visible to an allied worg or to Krennik, Krennik and any allied worgs that can s
[reskin] authored row numbers: "Skull Standard's Surge" — the call declared 0 number(s) promised
[reskin] signature authored (trait): no template — the seat wrote it -> Traits/"Skull Standard's Surge" ("The skull standard is hoisted and howling — while it flies, Krennik and any allied worg pack that can see it gain a surge of collective stride; when a creature  [authored: the catalog held no shape for it]")
[reskin] sort: "Krennik Skullstandard — riding a worg" — not something a row can do (narrative detail about mount, not an ability)
[reskin] weapons answered: Spear = spear
[reskin] weapon refitted to the array: "Skewering Spear" read spear, but the row's +6 is DEX 4 + PB 2 — a shortsword is the finesse piercing weapon
[reskin] weapon dice follow the weapon: "Skewering Spear" is a shortsword (d6) — "8 (1d8 + 4)" becomes "7 (1d6 + 4)", print's rule of keeping the die and scaling the count
[reskin] weapon refitted to the array: "Hurled Spear" read spear, but the row's +6 is DEX 4 + PB 2 — a shortsword is the finesse piercing weapon
[reskin] weapon dice follow the weapon: "Hurled Spear" is a shortsword (d6) — "8 (1d8 + 4)" becomes "7 (1d6 + 4)", print's rule of keeping the die and scaling the count
[reskin] weapon table: "Hurled Spear" — thrown, range 20/60
[reskin] chassis nova: "Ride-Down (Recharge 5-6)" — the skirmisher-3-mounted's own nova row (its "Trampling Rush", renamed by the model); geometry, cap and rider lines below are its edits
[reskin] attack name by anatomy: "Hurled Spear" -> "Hurled Debris" — spear is a melee noun on a ranged row
[reskin] rename propagated: "Hurled Spear" -> "Hurled Debris" in "Multiattack"
[reskin] name-canon stands down: the path answered homebrew on "riding a worg" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] free-row budget by card size: CR 4 sits in band 3-5, where print runs 2-5 rows (p20-p90, Multiattack excluded); this card already carries 5 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 0) — "Skull Standard's Surge" [no template]
[reskin] asked but unanswered: "Krennik Skullstandard — riding a worg" asked for at_will/at_will and no row binds the clause
[reskin] save re-derived after a retype: Actions/Ride-Down — a Strength save for a condition the row IMPOSES, which calls for Dexterity or Constitution (A2: a condition the row merely requires does not pick the stat)
[reskin] lint fixed: vocab-register — the lint's own deterministic surgery, applied before the gate reads the sheet
[reskin] lint: 0 findings
[reskin] name check asked: 5 row(s) the model named: "Skull Standard's Surge", "Cavalry Arc", "Skewering Spear", "Hurled Debris", "Ride-Down"
[reskin] name check: "Skull Standard's Surge" promises movement — no mismatch the engine can confirm
[reskin] name check: "Cavalry Arc" promises movement — no mismatch the engine can confirm
[reskin] name check: "Skewering Spear" promises damage, says damage ("Skewering", Piercing) — no mismatch the engine can confirm
[reskin] name check: "Hurled Debris" promises damage, says damage ("Hurled", Bludgeoning) — no mismatch the engine can confirm
[reskin] name check: "Ride-Down" promises damage (Prone), says damage ("Ride", Bludgeoning) — no mismatch the engine can confirm
[reskin] element expressed: Skull Standard's Surge carries "the worg he rides and controls" — "Krennik and any allied worgs that can see the standard can take the Dash action "
audit finding below confidence gate: Cavalry Arc Cavalry Arc grants exactly the same Opportunity Attack Disadvantage as Ride-Down's 'without provoking Opportunity Attacks' clause would not, making the trait's second half redundant with the mount-and-charge fiction of Ride-Down when both are used in one turn.
audit finding below confidence gate: Ride-Down The name and the rider-on-a-worg concept promise a mounted trample, but the action lets Krennik run over creatures on foot with no mount or worg involved and deals Bludgeoning, so the name describes a mounted charge the text never requires.
[reskin] audit: [Skull Standard's Surge: The trait's whole benefit …ted and visible to an allied worg or to Krennik"), Skull Standard's Surge: The single word 'creature'…h action until the start of Krennik's next turn")]
[reskin] audit defect: Traits/"Skull Standard's Surge" [model-written] high untrackable — The trait's whole benefit keys on whether the skull standard is hoisted and visible, but nothing on the sheet defines the standard, says who hoists it, what action that costs, or when it stops being visible. — Define the standard as an object Krennik carries with a stated action to hoist and a stated condition that lowers it. (about: "While the skull standard is hoisted and visible to an allied worg or to Krennik")
[reskin] audit defect: Traits/"Skull Standard's Surge" [model-written] high misnamed — The single word 'creature' covers Krennik and its own allies, so the banner's own side loses its Dash when they land a crit or a kill, which inverts what a rallying standard is for. — Restrict the shutoff to hostile creatures or to Krennik's enemies so the rally never turns off its own side. (about: "when a creature scores a critical hit or drops one of Krennik's allies, no creature that can see the standard can take the Dash action until the start of Krennik's next turn")
[reskin] clause unresolved: "Skull Standard's Surge" carries "The skull standard is hoisted and howling — while it fli", which matches no clause on the sheet — no coverage credit by id
[reskin] [gap] moves the creature and its allies toward a chosen target and lets one of them attack — "Krennik plants the skull-topped standard and gives a rolling war-hoot, and every worg within earshot answers — Krennik and each allied worg (and its rider) that can hear him moves up to its Speed toward a creature of Krennik's choosing without provoking Opportunity Attacks, then one of them may make a Skewering Spear attack against it if it ends within reach. The hunt is called, the arc is drawn, " — Krennik Skullstandard [seat: action [bonus_action/always/movement]] (closest offered: aggro-curse) [effect: movement] [menu: self-invisibility focus feint-slip patient-defense second-wind lay-on-hands throw-retrieve aggro-curse rampage lure execute answering-strike bolt-mark] [same-cell unoffered: blink spider-climb terrain-walk aberrant-ground web-walker earth-glide tunneler relentless-pursuit bound rally phase-slip] [same-seat rejected: blink:style shell-withdraw:role volley-order:role rally:role coating:body-verdict phase-slip:body-verdict] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 1 seat(s) -> 0 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path homebrew
[reskin] done: "Krennik Skullstandard" — donor skirmisher-3-mounted, CR 4
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open; 1 not a row
[reskin] not statted: nothing listed
[reskin] 2014 conversion: one lint-gated call — both printings saved
[harness] enrichment not run (0 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[harness] replay identical to 34-krennik-skullstandard.json
```

---

## 35. Well Drowned — CR 5

**Input:** `name: the thing in the well | `
**Donor:** brute-5 -> CR 5
**Signature:** library

### Block
```
Well Drowned

Medium Ooze, Neutral

AC 14
Initiative -1 (9)

HP 97 (13d8 + 39)

Speed 40 ft., Swim 40 ft., Climb 40 ft.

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
+6
CHA
10
+0
+0

Skills Athletics +6, Perception +7

Immunities Acid, Cold; Charmed, Deafened, Exhaustion, Frightened, Grappled, Prone, Restrained

Senses blindsight 30 ft. (blind beyond this radius); Passive Perception 17

Languages Common

CR 5 (XP 1,800; PB +3)

Traits

Well Cling. The drowned can climb difficult surfaces, including along ceilings, without needing to make an ability check. The drowned can pinpoint the location of dark water within 60 feet of itself.

Actions

Multiattack. The drowned makes two Slam attacks. It can replace one attack with a use of Brine-Slick Seizure.

Slam. Melee Attack Roll: +6, reach 10 ft. 10 (2d6 + 3) Bludgeoning damage plus 7 (2d6) Cold damage.

Brine-Slick Seizure. Strength Saving Throw: DC 15, one creature within 10 feet. Failure: The target has the Grappled condition (escape DC 14).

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
!! [ENRICHMENT] Failed to enrich Krennik Skullstandard: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 0 taken name(s) the recording carried
[concept] name: provided_name rejected — "the thing in the well" is written in lowercase inside a description; the generator names it
[concept] thin concept expanded before routing: the thing in the well — The thing in the well waits below with the patience of deep water, opening a fight by letting a rope or bucket touch it and answering with a sudden lunge up the shaft, dragging the curious down to drown quietly in the dark. Every round it works to keep prey in the water — gra
[concept] expansion answered: type=Aberration (type_source=inferred) material=brine size=Large mind=sapient
[concept] expansion attack mode: melee
[concept] expansion signature: grapple
[path] homebrew — "the thing in the well" (call)
[route] brute type=Ooze mechanics=grapple — casts: the call reads no worked magic here | hold_shape refused: the call answered contain but quoted "dragging the curious down to d", which is not in the GM's words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute-grappler: ✓ ("Every round it works to keep prey in the") | brute-grappler: no line key in the words — the model's read of its quote | brute-grappler -> brute: a grappler is a mechanic engine and needs a key in the words — the model's read of its quote cannot land it
[concept] resolve: archetype=brute type=Ooze typeFrom=the route call themes=grasping/aquatic mind=sapient style=— energy=Cold mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: grapple
[concept] signature elements: dragging prey under the water [behavior] | a body of living brine and silt [body] | baited coins afloat on the surface [object]
[concept] identity: The thing in the well waits below with the patience of deep water, opening a fight by letting a rope or bucket touch it and answering with a sudden lunge up the shaft, dragging the curious down to drown quietly in the dark. Every round it works to keep prey in the water — grappling, pulling under, and letting the brine-slick walls of the well finish the job — and it is not mindless: it baits with coins and trinkets afloat on the surface, and if hurt badly it retreats to the bottom silt to heal and resume its vigil rather than die in the open light.
[concept] lore: Something fell or was thrown into the well long ago and the dark wet kept it, until a mind grew around the hunger — now it hoards what the village drops in and takes whatever it can coax down after the coins.
[reskin] mind tier: INT 6 -> 15 — the call read this creature as capable at CR 5
[reskin] mind tier: WIS 10 -> 18 — the call read this creature as formidable at CR 5
[reskin] mind tier: CHA 6 -> 10 — the call read this creature as ordinary at CR 5
[reskin] donor: brute-5 -> CR 5
[reskin] seats: action <- "dragging prey under the water" | trait <- "a body of living brine and silt"
[reskin] [path] decides: homebrew (the matcher agrees)
[reskin] ranged row off: Ranged Attack — this body is not a thrower, a caster, artillery, or a giant, and the concept claims no ranged mode (print: a claw-and-bite body has no ranged row)
[reskin] class kit: none — the homebrew path takes no class kit
[reskin] inline declared: "the drowned" — the call's own answer (kind), built from the name
[reskin] inline form: "the drowned" — the model's own reading of the name
[reskin] the sheet's declared ask: grapple — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] clauses: "the thing in the well" -> has (descriptive), head
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause; the call rolls unanchored as before
[reskin] idea unanchored: action — "The drowned surges upward on its turn, seizing one creature within rea" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "The drowned's body is living brine and silt, and it moves through the " names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 33 of 33 answered; not true of this body: shield-bash, active-toll, random-ray, spew, herd, shell-withdraw, rally, heated-body, absorption, bloodied-burst, resonant-body, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, marking-light, sealed-body, warded-mending, mimicry, gaze-aura, death-burst, kill-denial
[reskin] signature idea (action): "The drowned surges upward on its turn, seizing one creature within reach in its brine-slick limbs. A creature Grappled by the drowned is dragged down and held under; while the drowned has it Grappled, the creature is also Restrained and cannot speak or cast spells with verbal components as the dark water fills its lungs." [action/save/condition] [family: drag] — menu: ground-burst, escalating-dread, terror-pulse, push-prone, thrown-burst-seed, drain, wind-up, gaze-single, snare, seal, lure, pacify, snare-bolt (+ shelf: rampage, second-wind, aggro-curse, self-invisibility, focus, coating, answering-strike, stunning-strike, charge-push, hook-rider, pounce, life-drain, charge)
[reskin] composed candidates: none action — the drag family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — grapple: hook-rider
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: hook-rider (on_hit/movement), escalating-dread (save/condition), terror-pulse (save/condition)
[reskin] classification handed to the fit call: mechanic=grapple
[reskin] word match declined by the call: snare, snare-bolt, push-prone, hook-rider — the key word does not mean the mechanic here
[reskin] closest refused: action — "snare-bolt" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: grabs one creature in reach so the grab itself restrains it and holds )
[reskin] seat answered, but: the call said "The drowned surges upward on its turn, seizing one creature within reach in its brine-slick limbs. A creature Grappled b" is carried by "Brine-Slick Seizure", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: action — the call refused every template for no_fit ("grabs one creature in reach so the grab itself restrains it and holds ") and wrote an action instead: "Brine-Slick Seizure" -> Actions. *Strength Saving Throw*: DC 15, one creature within 10 feet. *Failure:* The target has the Grappled condition (escape DC
[reskin] authored row numbers: "Brine-Slick Seizure" — the call declared (unanswered) number(s) promised
[reskin] value check: "Brine-Slick Seizure" EV 9.4 vs floor 8.8 (one attack of 2) — worth the trade
[reskin] signature authored: no template — the seat wrote it -> Actions/"Brine-Slick Seizure" ("The drowned surges upward on its turn, seizing one creature within reach in its brine-slick limbs. A creature Grappled by the drowned is dragged down and held u [authored: the catalog held no shape for it]")
[reskin] signature idea (trait): "The drowned's body is living brine and silt, and it moves through the well's dark water as if born to it. It can climb sheer, wet walls and cling to ceilings without a check, and it can hold its breath indefinitely. While fully submerged, it is invisible to creatures more than a short distance away and has advantage on Dexterity (Stealth) checks." [trait/always/movement] [family: breach] — menu: false-appearance, adhesive, spider-climb, phobia, terrain-walk, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, uncanny-sense, berserk, shielded-mind, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura (+ shelf: weapon-lodge)
[reskin] composed candidates: none trait — the breach family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: trait — grapple: adhesive
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does movement; leading: adhesive (always/condition), spider-climb (always/movement), terrain-walk (always/movement)
[reskin] classification handed to the fit call: mechanic=grapple
[reskin] word match declined by the call: adhesive, terrain-walk, bound, false-appearance, relentless-pursuit — the key word does not mean the mechanic here
[reskin] free signature row: "Well Cling" — the trait seat cannot quote the GM, but the call names the element it expresses: "a body of living brine and silt". Earns no clause credit; the homebrew path allows 1 and this is number 2
[reskin] signature template (trait): spider-climb -> Traits/"Well Cling" ("The drowned can climb sheer, wet walls and cling to ceilings without a check — t [verb: climb:idea, climbs:idea, climbing:idea, ceilings:idea, walls:idea, wall:idea, cling:idea, sheer:idea]")
[reskin] weapons answered: Slam = none
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] climb speed: Climb 40 ft. — a creature that climbs difficult surfaces has a Climb Speed in print (the Vampire, the Giant Spider)
[reskin] element immunity: Cold — the call read this creature's energy as Cold and print gives a body of its element immunity to it (Winter Wolf, Hell Hound, Remorhaz: 8 of 8 immune, 0 resistant); its melee rows stay physical
[reskin] element immunity: Cold (merged into the header write)
[reskin] immunities stamped for type: Ooze -> Acid, Cold; Charmed, Deafened, Exhaustion, Frightened, Grappled, Prone, Restrained
[reskin] name-canon stands down: the path answered homebrew on "the thing in the well" and named no print body — no published trait lands on a word alone (owner's ruling)
[reskin] multiattack replacement clause: It can replace one attack with a use of Brine-Slick Seizure.
[reskin] free row kept as one of its kind: Traits/"Well Cling" stays — the first trait kept, and print's card for CR 5 has room for 4 (budget 1, 1 kept so far)
[reskin] free-row budget: 2 candidate(s) reached the finished sheet, 2 kept (budget 1) — "Brine-Slick Seizure" [no template], "Well Cling" [trait/always/movement]
[reskin] lint: 0 findings
[reskin] name check asked: 3 row(s) the model named: "Slam", "Brine-Slick Seizure", "Well Cling"
[reskin] name check: "Slam" promises damage, says damage ("Slam", Bludgeoning) — no mismatch the engine can confirm
[reskin] name check: "Brine-Slick Seizure" promises condition (Grappled) — no mismatch the engine can confirm
[reskin] name check: "Well Cling" promises movement — no mismatch the engine can confirm
[reskin] element claim revoked: "Brine-Slick Seizure" claims "dragging prey under the water" but the audit judged that nothing in the row carries it; the name advertises nothing, so the row stands as decoration
[reskin] element expressed: Well Cling carries "a body of living brine and silt" — "The drowned can climb difficult surfaces, including along ceilings, without need"
[reskin] sameness: 1 of 2 free row(s) express nothing their rules carry — counted as decoration ("Brine-Slick Seizure")
[reskin] audit: [Well Cling: Pinpointing dark water has no defined …ocation of dark water within 60 feet of itself.")]
[reskin] audit defect: Traits/"Well Cling" [model-written] medium untrackable — Pinpointing dark water has no defined effect on any die roll or action, and nothing in the block uses darkness or water, so the clause is unadjudicable flavor stuck in a rules trait. — Drop the clause or convert it into a concrete, usable sense benefit tied to water or darkness. (about: "The drowned can pinpoint the location of dark water within 60 feet of itself.")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] clause unresolved: "Brine-Slick Seizure" carries "The drowned surges upward on its turn, seizing one creat", which matches no clause on the sheet — no coverage credit by id
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 1 expressed, 1 decoration, 2 free · accepted picks lost: 0 of 0 · path homebrew
[reskin] done: "Well Drowned" — donor brute-5, CR 5
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] not statted: nothing listed
[harness] enrichment not run (1 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[harness] replay identical to 35-well-drowned.json
```

---

## 36. (blank) — CR 4  [SKIPPED: not replayable]

**Why:** a blank form rolls its whole creature — type, traits, energy, naming (buildRandomConceptSeed)

_Strict replay does not run this generation: it does not depend only on its inputs, by the
product's own design. The live modes still do._

---

## 37. Meshrin — CR 8

**Input:** `name: Meshrin | Large lizard folk, 30 feet of movement, Wields a greataxe two-handed and a javelin for the throw. He is a barbarian who rages. Give him a frightening roar. AC 16, 120 hit points.`
**Donor:** skirmisher-8-hurler -> CR 8 (invented — no printed peer)
**Signature:** library

### Block
```
Meshrin
Large humanoid, neutral
Armor Class

16 (breastplate)

Hit Points: 

120 (14d10 + 42)

Speed: 

30 ft., swim 30 ft.

STR	DEX	CON	INT	WIS	CHA


20 (+5)

	

15 (+2)

	

16 (+3)

	

10 (+0)

	

12 (+1)

	

15 (+2)

Skills: 

Perception +4, Stealth +5

Saving Throws: 

DEX +5, WIS +4

Senses: 

passive Perception 14

Languages: 

Common, Draconic

Challenge

8 (3,900 XP)

Proficiency Bonus:

+3

Wounded Frenzy.While below half its hit point maximum, Meshrin has advantage on attack rolls and saving throws.
Hold Breath.Meshrin can hold its breath for 15 minutes.
Great Weapon Master.When Meshrin hits a creature with its Greataxe, the attack deals an extra 3 damage.
Marsh Stride.Difficult Terrain composed of mud doesn't cost Meshrin extra movement, and Meshrin can move across mud without needing to make an ability check.
Parry (Reaction).When Meshrin is hit by a melee attack roll while holding a weapon, Meshrin adds 3 to its AC against that attack, possibly causing it to miss.

Actions
Multiattack: Meshrin makes three attacks, using Greataxe or Javelin. It can replace one attack with a use of Frightening Roar.
Greataxe: Melee Weapon Attack: +8 to hit, reach 5 ft., one target. Hit: 11 (1d12 + 5) slashing damage.
Javelin: Ranged Weapon Attack: +8 to hit, range 30/120 ft., one target. Hit: 8 (1d6 + 5) piercing damage.
Frightening Roar: Each creature of Meshrin's choice in a 30-foot radius originating from Meshrin that can see or hear it must make a DC 16 Wisdom saving throw. On a failed save, the target is frightened until the end of its next turn. On a successful save, the target is immune to this creature's terror for 24 hours.
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Well Drowned: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 36 taken name(s) the recording carried
[path] class_npc — class barbarian — species lizardfolk — "barbarian" (call)
[route] skirmisher-hurler type=Humanoid mechanics=thrown-weapon — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | skirmisher-hurler: ✓ ("a javelin for the throw") | skirmisher-hurler: key "throw" (class verb)
[concept] name: "Meshrin" — the Name field, beside a description; the field is the fact, the call is not asked
[concept] hints: hurler→style ✓ ("a javelin for the throw")
[concept] resolve: archetype=skirmisher type=Humanoid typeFrom=the route call themes=bestial/armed mind=sapient style=hurler energy=Thunder mix=both identity=✓ lore=✓
[concept] name: provided "Meshrin"
[concept] mechanics: thrown-weapon
[concept] signature elements: frightening roar [behavior] | raging barbarian greatswing [behavior] | thrown javelin [object]
[concept] identity: Meshrin opens by hurling a javelin as he closes, then plants himself in the middle of the fight and stays there — greataxe two-handed, rage burning, trading blows until the ground is red. Every round he picks the biggest threat within reach and commits, roaring to break the nerve of the rest; wounded and bloodied he doesn't retreat, he gets angrier, and he fights to the death rather than yield.
[concept] lore: A scaled berserker of the marsh warbands, Meshrin fights for plunder and the renown of his own terrifying name, and will not leave a field while there is still someone standing to hear his roar.
[reskin] energy withheld: Thunder on a Humanoid with no Thunder in the concept's own words (fixed phrases read first)
[reskin] [path] class body: the barbarian stands on the Gladiator — the class's own print block, nearest CR 8
[reskin] print canon array: STR 20, DEX 15, CON 16, INT 10, WIS 12, CHA 15 — the Gladiator's, STR fitted to +8
[reskin] donor: skirmisher-8-hurler -> CR 8 (invented — no printed peer)
[reskin] seats: package <- "frightening roar"
[reskin] [path] decides: class_npc on the Gladiator · class barbarian (the matcher would have said homebrew)
[reskin] print canon: "Meshrin — Large lizard folk, 30 feet of movement, Wields a greataxe two-handed and a javelin for the throw. He is a barbarian who rages. Give him a frightening roar. AC 16, 120 hit points." heads on the Gladiator — print's rows ride along; the seat stays
[reskin] repair round 1: 1 defect(s) — "Frightening Roar" deals Thunder on a Humanoid whose concept names no Thunder — a name is not a warrant; use a physical type
[reskin] named parts: Greataxe (slot), Javelin (slot, ranged) — the user's words, the engine's numbers
[reskin] named parts landed: 2 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] features: Great Weapon Master (trait), Slow on Javelin — the feature table, no call
[reskin] row evicted for the cap: Traits/"Wading Stride" (chassis filler) leaves so "Marsh Stride" fits — the cap evicts by priority, it does not refuse the newcomer
[reskin] species kit: lizardfolk — "barbarian": Hold Breath (Hydra/Hold Breath), Marsh Stride (terrain-walk, authored); Swim 30 ft.
[reskin] class kit: rampage — the sheet cannot carry it here (role, CR band, movement or a denial)
[reskin] class kit: barbarian — "barbarian": Bloodied Frenzy (Berserker/Bloodied Frenzy)
[reskin] proper noun: "Meshrin" — the Name field is a person, not a kind (no print match, no article in the words)
[reskin] inline declared: "Meshrin" — the call's own answer (person), built from the name
[reskin] inline form: "Meshrin" — the model's own reading of the name
[reskin] returning clause dropped: "Javelin" throws a javelin — the call did not say this projectile is a single object the creature must recover (projectile_supply: ambient), so it stays where it lands; print writes a returning weapon 4 times in 1291 rows
[reskin] energy withheld on a base row: "Frightening Roar" Thunder -> Bludgeoning (the body's physical type; a Humanoid deals no Thunder its concept never gave it)
[reskin] save dc derived: DC 15 -> 16 (8 + PB 3 + the sheet's best 5) — no stat on the sheet reached it
[reskin] the sheet's declared ask: fear — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] the clause is its own quote: trigger "at_will" stands on "Wields a greataxe two-handed" — the call offered no separate quote and needs none (1b)
[reskin] the clause is its own quote: limit "at_will" stands on "Wields a greataxe two-handed" — the call offered no separate quote and needs none (1b)
[reskin] the clause is its own quote: trigger "at_will" stands on "a javelin for the throw" — the call offered no separate quote and needs none (1b)
[reskin] the clause is its own quote: limit "at_will" stands on "a javelin for the throw" — the call offered no separate quote and needs none (1b)
[reskin] the clause is its own quote: trigger "at_will" stands on "Give him a frightening roar" — the call offered no separate quote and needs none (1b)
[reskin] the clause is its own quote: limit "at_will" stands on "Give him a frightening roar" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "Meshrin — Large lizard folk" -> has (header) | "30 feet of movement" -> has (header) | "Wields a greataxe two-handed" -> has (mechanical) [asked: at_will/at_will/attack] | "a javelin for the throw" -> has (mechanical) [asked: at_will/at_will/attack] | "He is a barbarian who rages" -> has (mechanical) [asked: buff_self] [askMechanic: escalate] | "Give him a frightening roar" -> has (mechanical) [asked: at_will/at_will/save_single] [askMechanic: fear] | "AC 16" -> has (header) | "120 hit points" -> has (header)
[reskin] extraction: 1 of 9 model clauses quote nothing the user typed and leave the record ("AC 16")
[reskin] open asks handed to the idea call: "Give him a frightening roar" [fear]
[reskin] idea anchored: action — "Meshrin throws back his head and lets out a bellow that rolls across t" answers the GM's "Give him a frightening roar"
[reskin] idea unanchored: trait — "Meshrin's rage is a thing the marsh itself answers. While he is Bloodi" names none of the 1 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 26 of 26 answered; not true of this body: snare, shield-bash, snare-bolt, coating, phase-slip, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, aberrant-ground, faultless-tracker, web-walker, uncanny-sense, marking-light, relic-object, warded-mending, mimicry, gaze-aura, blurred-form, death-burst, hook-rider, life-drain
[reskin] pick: "Give him a frightening roar" — fear-aura (partial); not acted on: called partial, not exact — missing: a roar is an active sound the Meshrin makes, not a passive aura affecting enemies each turn
[reskin] menu: taste stands down — action answers the GM's "Give him a frightening roar", so role and style do not filter the menu (legality still does); 13 template(s) offered
[reskin] menu pruned: action — thrown-burst-seed, push-prone (the sheet cannot render them)
[reskin] signature idea (action): "Meshrin throws back his head and lets out a bellow that rolls across the marsh like breaking ice. Each creature of his choice within reach that can hear him must succeed on a Wisdom saving throw or have the Frightened condition until the end of its next turn, and while Frightened this way it can't willingly move closer to him." [action/save/condition] [family: nova] — menu: condition-payoff, throw-retrieve, lure, sensory-strike, disarm, exploiter, execute, pacify, escalating-dread, terror-pulse, slow-bolt, curse-debt, reveal (+ shelf: delayed-brand, patient-defense, second-wind, aggro-curse, self-invisibility, focus, feint-slip, rampage, lay-on-hands, rally, snap-shot, riposte, answering-strike, affliction, contagion, stunning-strike, charge-push, pounce, isolation, bolt-mark, bolt-restrain, bolt-drag, charge)
[reskin] composed candidates: none action — the nova family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — fear: escalating-dread, terror-pulse
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: escalating-dread (save/condition), terror-pulse (save/condition), lure (save/condition)
[reskin] keys would have bound: action — terror-pulse, throw-retrieve, rampage (roar, javelin, rage)
[reskin] classification handed to the fit call: mechanic=thrown-weapon shape=save_single when=at_will often=at_will
[reskin] word match declined by the call: escalating-dread, lure, sensory-strike, pacify, condition-payoff, exploiter, throw-retrieve — the key word does not mean the mechanic here
[reskin] signature template: terror-pulse -> Actions/"Frightening Roar (2/Day)" ("Each creature of his choice that can hear him must succeed on a Wisdom saving th [verb: roar:concept, bellow:idea]")
[reskin] keys spent by the action: roar
[reskin] signature idea (trait): "Meshrin's rage is a thing the marsh itself answers. While he is Bloodied, the ground he stands on splits and weeps black mud in a wide emanation around him, turning the area into Difficult Terrain for every creature but himself." [trait/always/movement] [family: zone] — menu: phobia, terrain-walk, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, evasion, relentless-pursuit, bound, guarded-stance, undead-fortitude, truth-aura, fear-aura, assassinate, kill-denial
[reskin] composed candidates on the menu: trait — composed:zone:terrain (the zone family's options, built before the call looks)
[reskin] declared mechanic leads the menu: trait — fear: phobia, fear-aura
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does movement; leading: phobia (always/condition), fear-aura (start_of_turn/condition), terrain-walk (always/movement)
[reskin] keys would have bound: trait — fear-aura (frightens, frightening)
[reskin] classification handed to the fit call: mechanic=thrown-weapon shape=save_single when=at_will often=at_will
[reskin] word match declined by the call: phobia, terrain-walk, relentless-pursuit, bound, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, evasion, guarded-stance, undead-fortitude, assassinate, kill-denial, composed:zone:terrain, truth-aura — the key word does not mean the mechanic here
[reskin] trait ceiling: "Frightening Roar" does not ship — 4 traits already, and print's ceiling for a meat body is 3
[reskin] sort: "He is a barbarian who rages" — not something a row can do (story: barbarian who rages, no table mechanic)
[reskin] sort: "Give him a frightening roar" — already on the sheet as "Frightening Roar" (roar already on sheet)
[reskin] credit check: 3 request(s) — 3 yes, 0 part, 0 no
[reskin] weapons answered: Greataxe = greataxe; Javelin = javelin; Javelin Volley = javelin; Frightening Roar = none
[reskin] weapon dice follow the weapon: the GM's "Greataxe" is a greataxe (d12) — "12 (2d6 + 5)" becomes "11 (1d12 + 5)"
[reskin] weapon dice follow the weapon: the GM's "Javelin" is a javelin (d6) — "9 (1d8 + 5)" becomes "8 (1d6 + 5)"
[reskin] weapon table: "Javelin" — thrown, range 30/120
[reskin] chassis nova: "Javelin Volley (Recharge 5-6)" — the skirmisher-8-hurler's own nova row (its "Hurled Burst", renamed by the model); geometry, cap and rider lines below are its edits
[reskin] speed by body: a Humanoid walks 30 ft. (print's people; a hermit ran 50 — critic's audit 2026-10-02)
[reskin] speed by concept:  — the concept's movement set decides
[reskin] languages by mind: "Draconic" -> "Common, Draconic" (sapient)
[reskin] print canon size: Large stays — the Gladiator is Medium at print's CR 5, and this sheet stands at CR 8
[reskin] print canon type: the call answered type_source=user for humanoid, but the GM's words do not name it — the Gladiator's own type stands
[reskin] print canon alignment: Chaotic Neutral -> Neutral — the Gladiator's (the Kobold printed Chaotic Neutral — the critic's second species read)
[reskin] print canon languages: "Common, Draconic" -> "Common, Draconic" — the Gladiator's plus the concept's Draconic
[reskin] print canon: chassis row leaves — Actions/"Javelin Volley (Recharge 5-6)" is the chassis's own nova (the model renamed it), not the Gladiator's
[reskin] print canon: chassis row leaves — Bonus Actions/"Fleet Agility" is the chassis's filler — on a class body the kit owns the class's rows
[reskin] print canon row: Actions/Shield Bash — the Gladiator's own
[reskin] print canon row: Reactions/Parry — the Gladiator's own
[reskin] class weapon: Actions/"Shield Bash" leaves with the shield — a greataxe is two-handed and print pairs a shield with no heavy melee weapon (0 of 329 gear lines)
[reskin] class weapon: "greataxe" already names a row on this body — no row is renamed to it (fix F: one name, one row)
[reskin] dead control row: "Frightening Roar" sheds its gate — no damage, no KO condition; it joins the Multiattack menu instead
[reskin] multiattack replacement clause: It can replace one attack with a use of Frightening Roar.
[reskin] free-row budget by card size: CR 8 sits in band 6-9, where print runs 3-5 rows (p20-p90, Multiattack excluded); this card already carries 8 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] row binds its clause: "Frightening Roar" answers "Give him a frightening roar" — the keys it matched came from that clause, so the coverage credit has a receipt
[reskin] ask vs row MISMATCH: "Wields a greataxe two-handed" -> "Great Weapon Master" — trigger: asked at_will, row reads on_hit
[reskin] ask vs row ok: "a javelin for the throw" -> "Javelin" — trigger at_will, limit at_will
[reskin] ask vs row ok: "Give him a frightening roar" -> "Frightening Roar" — trigger at_will, limit at_will
[reskin] lint: 0 findings
[reskin] name check asked: 1 row(s) the model named: "Frightening Roar"
[reskin] name check: "Frightening Roar" promises condition (Frightened) — no mismatch the engine can confirm
[reskin] audit: [Frightening Roar: The success rider references a n… immune to this creature's terror for 24 hours.")]
[reskin] audit defect: Actions/"Frightening Roar" [catalog] high dead_reference — The success rider references a named effect ('this creature's terror') that no entry, trait, or condition on the sheet creates or defines, so a GM cannot tell whether subsequent Frightening Roars are blocked or something else is. — Point the immunity at the entry that actually applies the condition (the Roar itself) so the reference resolves. (about: "The target is immune to this creature's terror for 24 hours.")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] clause id by substring: "Bloodied Frenzy" carries "barbarian" which is not a whole clause — the seat surgery cut it; resolved to cl_jeugdk
[reskin] clause id by substring: "Hold Breath" carries "barbarian" which is not a whole clause — the seat surgery cut it; resolved to cl_jeugdk
[reskin] clause id by substring: "Marsh Stride" carries "barbarian" which is not a whole clause — the seat surgery cut it; resolved to cl_jeugdk
[reskin] signature tally: 1 seat(s) -> 1 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 0 of 0 · path class_npc
[reskin] user-set: HP 136 -> 120 — a declared field (Resolution 3)
[reskin] species kit: Swim 30 ft. — a lizardfolk's own
[reskin] done: "Meshrin" — donor skirmisher-8-hurler, CR 8
[reskin] ledger: 4 ask(s) — 3 answered (1 by receipt or anchor, 1 handed, 1 by the sort), 1 mismatch, 0 open
[reskin] ledger facts: 4 typed fact(s) — 4 the sheet agrees with, 0 it does not
[reskin] not statted: nothing listed
[reskin] 2014 conversion: one lint-gated call — both printings saved
[harness] enrichment not run (0 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[judge] 4 request(s): 3 yes, 1 part, 0 no
[judge] "Wields a greataxe two-handed" — yes (Greataxe) [engine: mismatch (Great Weapon Master)]
[judge] "a javelin for the throw" — yes (Javelin) [engine: answered (Javelin)]
[judge] "He is a barbarian who rages" — part (Bloodied Frenzy) — missing: Not an actual barbarian Rage; only while Bloodied [engine: answered (Bloodied Frenzy)]
[judge] "Give him a frightening roar" — yes (Frightening Roar) [engine: answered (Frightening Roar)]
[harness] replay identical to 37-meshrin.json
```

---

## 38. Gravebound Greatsword — CR 6

**Input:** `a skeleton with a greatsword`
**Donor:** brute-5 -> CR 6
**Signature:** library

### Block
```
Gravebound Greatsword

Medium Undead, Lawful Evil

AC 14
Initiative +3 (13)

HP 117 (18d8 + 36)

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
16
+3
+3
WIS
8
-1
-1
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

Skills Athletics +7, Perception +2

Vulnerabilities Bludgeoning

Immunities Poison; Exhaustion, Poisoned

Senses darkvision 60 ft.; Passive Perception 12

Languages Understands Common plus one other language but can't speak

CR 6 (XP 2,300; PB +3)

Traits

Grave Return. If the greatsword dies, it returns to life in 1d6 days and regains all its Hit Points unless its remains are scattered or blessed.

Great Weapon Master. When the greatsword hits a creature with its the greatsword, the attack deals an extra 3 damage.

Actions

Multiattack. The greatsword makes two attacks, using Greatsword or Shortbow in any combination.

Greatsword. Melee Attack Roll: +7, reach 5 ft. 11 (2d6 + 4) Slashing damage plus 7 (2d6) Necrotic damage.

Shortbow. Ranged Attack Roll: +7, range 80/320 ft. 17 (3d8 + 4) Piercing damage.

📁
Move to folder
👤
Create NPC
🔄
Regenerate
🗑️
Delete

Missing from this sheet: “a skeleton with a greatsword”.
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Meshrin: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 0 taken name(s) the recording carried
[concept] thin but a print creature — keeping route-first: a skeleton with a greatsword
[path] twist — Skeleton (is) — "skeleton" (call)
[route] brute type=Undead mechanics=none — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute: ✓ ("a skeleton with a greatsword") | brute: no line key in the words — the model's read of its quote
[concept] resolve: archetype=brute type=Undead typeFrom=the route call themes=grave/armed mind=mindless style=— energy=Necrotic mix=both identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: none claimed
[concept] signature elements: bone [body] | greatsword [object] | relentless advance [behavior]
[concept] identity: A grave-bound skeleton that advances without ceremony, greatsword tipped forward, and opens with one committed overhead cleave meant to end the fight in a single stroke. After that it settles into a slow, grinding rhythm — step, windup, heavy sweep — taking hits it barely registers and answering each with bone-deep weight behind the blade. It does not pause, does not flee, and does not tire; it simply keeps swinging until nothing in front of it moves.
[concept] lore: Raised from an unanointed battlefield grave by a curse that never released it, the skeleton still believes it is fighting a war that ended centuries ago and will attack anything that enters its ground.
[reskin] print canon array: STR 18, DEX 16, CON 15, INT 6, WIS 8, CHA 5 — the Skeleton's, STR fitted to +7
[reskin] donor: brute-5 -> CR 6
[reskin] seats: action <- "relentless advance" | trait <- "bone"
[reskin] [path] decides: twist on the Skeleton (the matcher agrees)
[reskin] print canon: "a skeleton with a greatsword" heads on the Skeleton — print's rows ride along; the seat stays
[reskin] repair round 1: 1 defect(s) — name "Greatsword" repeats the creature's own name — the sheet already says who acts; give the row its own word
[reskin] named parts: Greatsword (slot) — the user's words, the engine's numbers
[reskin] energy rides the named weapon: "Greatsword" is a greatsword, so the blow stays Slashing and Necrotic rides it rather than folding into the blow (print: 11 of 53 weapon rows carry an energy rider)
[reskin] named parts landed: 1 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] features: Great Weapon Master (trait) — the feature table, no call
[reskin] class kit: none — the twist path takes no class kit
[reskin] inline declared: "the greatsword" — the call's own answer (kind), built from the name; the rules would have said "Greatsword"
[reskin] inline on stamped rows: "Greatsword" -> "the greatsword" on 2 rows — they were written before the name's form was settled
[reskin] inline form: "the greatsword" — the model's own reading of the name
[reskin] the sheet's declared ask: none — the route call named no mechanic
[reskin] alignment by mind: "Neutral" -> Unaligned — a Undead the call reads as mindless at INT 6 holds no ethics (owner's ruling, 2026-11-15)
[reskin] lacks asked: nothing taken away
[reskin] clauses: "a skeleton with a greatsword" -> has (mechanical) [asked: attack]
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause; the call rolls unanchored as before
[reskin] idea unanchored: action — "The gravebound greatsword advances in a straight line, dragging its bl" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "This skeleton's bones are lashed together by the same curse that raise" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 33 of 33 answered; not true of this body: shield-bash, active-toll, random-ray, spew, herd, drain, shell-withdraw, rally, coating, heated-body, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, energy-aura, noxious-aura, uncanny-sense, marking-light, sealed-body, relic-object, warded-mending, mimicry, gaze-aura, death-burst, kill-denial, hook-rider, life-drain
[reskin] signature idea (action): "The gravebound greatsword advances in a straight line, dragging its blade through every creature in its path. Each creature within its reach must make a Dexterity saving throw; on a failure, it takes Slashing damage and is knocked Prone by the grinding sweep, and the skeleton continues its advance without stopping." [action/always/condition] [family: zone] — menu: thrown-burst, throw-retrieve, ground-burst, escalating-dread, terror-pulse, push-prone, thrown-burst-seed, wind-up (+ shelf: rampage, second-wind, aggro-curse, self-invisibility, focus, answering-strike, affliction, contagion, stunning-strike, charge-push, pounce, charge)
[reskin] composed candidates: none action — the zone family composes a trait and this is the action seat
[reskin] menu ordered by the idea's stamps: action — idea fires always/does condition; leading: throw-retrieve (always/damage), escalating-dread (save/condition), terror-pulse (save/condition)
[reskin] classification handed to the fit call: shape=attack
[reskin] word match declined by the call: charge, push-prone, thrown-burst, thrown-burst-seed, wind-up — the key word does not mean the mechanic here
[reskin] closest refused: action — "ground-burst" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: a straight-line sweep that catches every creature along the advance an)
[reskin] seat answered, but: the call said "Each creature within its reach must make a Dexterity saving throw; on a failure, it takes Slashing damage and is knocked" is carried by "Grave Sweep", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: action — the call refused every template for no_fit ("a straight-line sweep that catches every creature along the advance an") and wrote an action instead: "Grave Sweep (Recharge 5-6)" -> Actions. *Dexterity Saving Throw*: DC 15, each creature in a 30-foot Line. *Failure:* 27 (6d8) Slashing damage, and the target ha
[reskin] authored row numbers: "Grave Sweep (Recharge 5-6)" — the call declared (unanswered) number(s) promised
[reskin] free signature row: "Grave Sweep (Recharge 5-6)" — a print body takes only what the user's words ask, but the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit; the budget settles on the finished sheet
[reskin] signature authored: no template — the seat wrote it -> Actions/"Grave Sweep (Recharge 5-6)" ("The gravebound greatsword advances in a straight line, dragging its blade through every creature in its path. Each creature within its reach must make a Dexteri [authored: the catalog held no shape for it]")
[reskin] signature idea (trait): "This skeleton's bones are lashed together by the same curse that raised it. When it is reduced to 0 hit points, its remains do not fall — they collapse into a heap of animate bone that immediately reassembles, and the skeleton rises again with a portion of its hit points restored, unless its remains are scattered or blessed." [trait/always/resource] [family: heal] — menu: phobia, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, relentless-pursuit, bound, undead-fortitude, truth-aura, fear-aura (+ shelf: weapon-lodge)
[reskin] composed candidates: none trait — the heal family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does resource; leading: phobia (always/condition), bloodied-fury (always/defense), blood-frenzy (always/damage)
[reskin] classification handed to the fit call: shape=attack
[reskin] free signature row: "Gravebound Reassembly" — the trait seat cannot quote the GM, but the call names the element it expresses: "bone". Earns no clause credit; the twist/class path allows 1 and this is number 2
[reskin] signature template (trait): death-restoration -> Traits/"Gravebound Reassembly" ("When it is reduced to 0 hit points, its remains collapse into animate bone and r [verb: rises again:idea]")
[reskin] credit check: 1 request(s) — 0 yes, 0 part, 1 no
[reskin] credit check reopened: "a skeleton with a greatsword" — "Greatsword", "Great Weapon Master" no longer answers it (the row stays); the call says the sheet does not do it: not a skeleton, no skeleton traits or type; it is a generic undead
[reskin] repair: 1 clause(s) with no row — "a skeleton with a greatsword"; one targeted call with the sheet as context
[reskin] repair answer: attacks 0, saves 0, traits 0, reactions 0, answered [{"clause":"a skeleton with a greatsword","row":"Greatsword"}], unplaced []
[reskin] clause already answered: "a skeleton with a greatsword" is carried by "Greatsword" in different words — the call read the sheet and declined to answer it twice
[reskin] repair: the answer held no rows — the clauses stay unplaced
[reskin] weapons answered: Greatsword = greatsword; Gravebolt = none
[reskin] weapon reach follows the weapon: the GM's "Greatsword" is a greatsword — reach 10 ft becomes 5 ft
[reskin] chassis nova: "Grave Sweep (Recharge 5-6)" — the brute-5's own nova row; geometry, cap and rider lines below are its edits
[reskin] print canon type: the call answered type_source=user for undead, but the GM's words do not name it — the Skeleton's own type stands
[reskin] print canon alignment: Unaligned -> Lawful Evil — the Skeleton's (the Kobold printed Chaotic Neutral — the critic's second species read)
[reskin] print canon languages: "None" -> "Understands Common plus one other language but can't speak" — the Skeleton's
[reskin] print canon speed: 40 ft. -> 30 ft. — the Skeleton's walk; the concept's other modes stay
[reskin] print canon attack: "Gravebolt" -> "Shortbow" — the Skeleton's own ranged row
[reskin] immunities stamped for type: Undead -> Poison; Exhaustion, Poisoned
[reskin] print canon defenses: vulnerabilities none -> Bludgeoning — the Skeleton's own header lines
[reskin] print canon: chassis row leaves — Actions/"Grave Sweep (Recharge 5-6)" is the chassis's own nova (the model renamed it), not the Skeleton's
[reskin] vulnerability rejected — "Bludgeoning" has no warrant in the concept's own text (print's default is none)
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Gravebound Reassembly" [trait/always/defense]
[reskin] multiattack list re-read: an alternative it offered is not on this sheet, so the list now reads "The greatsword makes two Greatsword attacks." — still 2 attacks, the total the round was priced against
[reskin] typed change asked: 0 kept, 0 refused
[reskin] sheet lint: inline-weapon-collision: header/inline: "the greatsword" is the weapon "greatsword" — its own rows will read as the weapon's
[reskin] lint: inline-weapon-collision: header/inline: "the greatsword" is the weapon "greatsword" — its own rows will read as the weapon's
[reskin] name check asked: 1 row(s) the model named: "Gravebound Reassembly"
[reskin] name check: "Gravebound Reassembly" promises other — no mismatch the engine can confirm
[reskin] element expressed: Gravebound Reassembly carries "bone" — "unless its remains are scattered or blessed"
audit finding below confidence gate: Shortbow A greatsword-wielding skeleton with no bow in its kit is given a ranged attack the fiction does not support.
[reskin] audit: [Great Weapon Master: Doubled article and a noun th…tsword attack. (about: "with its the greatsword"), Gravebound Reassembly: The trait's name promises b…t: "unless its remains are scattered or blessed")]
[reskin] audit rename: "Gravebound Reassembly" -> "Grave Return"
[reskin] audit defect: Traits/"Great Weapon Master" [catalog] high wording — Doubled article and a noun that repeats the entry's own name makes the trigger ungrammatical. — Replace the doubled phrase with a clean reference to the Greatsword attack. (about: "with its the greatsword")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 0 of 0 · path twist
[reskin] multiattack re-read — "Shortbow" joins the combination; "The greatsword makes two attacks, using Greatsword or Shortbow in any combination."
[reskin] done: "Gravebound Greatsword" — donor brute-5, CR 6
[reskin] ledger: 1 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 1 open (1 judged-not-done)
[reskin] not statted: 1 listed — "a skeleton with a greatsword" (open)
[harness] enrichment not run (1 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[judge] 1 request(s): 0 yes, 1 part, 0 no
[judge] "a skeleton with a greatsword" — part (Greatsword) — missing: not a skeleton [engine: open]
[harness] replay identical to 38-gravebound-greatsword.json
```

---

## 39. Hired Hand — CR 5

**Input:** `a sellsword who hurls a handaxe and closes with a shortsword`
**Donor:** skirmisher-8-hurler -> CR 5 (invented — no printed peer)
**Signature:** library

### Block
```
Hired Hand
Medium humanoid, neutral
Armor Class

16 (studded leather, shield)

Hit Points: 

112 (15d8 + 45)

Speed: 

30 ft.

STR	DEX	CON	INT	WIS	CHA


18 (+4)

	

15 (+2)

	

16 (+3)

	

10 (+0)

	

12 (+1)

	

15 (+2)

Skills: 

Athletics +10, Performance +5

Saving Throws: 

STR +7, DEX +5, CON +6, WIS +4

Senses: 

passive Perception 11

Languages: 

Common

Challenge

5 (1,800 XP)

Proficiency Bonus:

+3

Riposte (Reaction).When a creature within 5 feet of the hired hand misses it with a melee attack roll, the hired hand makes one Shortsword attack against that creature.
Parry (Reaction).When the hired hand is hit by a melee attack roll while holding a weapon, the hired hand adds 3 to its AC against that attack, possibly causing it to miss.

Actions
Multiattack: The hired hand makes three Shortsword attacks. It can replace one attack with a use of Handaxe.
Shortsword: Melee Weapon Attack: +7 to hit, reach 5 ft., one target. Hit: 8 (1d8 + 4) piercing damage, and the hired hand has advantage on its next attack roll against the target before the end of its next turn.
Handaxe: Melee or Ranged Weapon Attack: +7 to hit, reach 5 ft. or range 20/60 ft., one target. Hit: 8 (1d8 + 4) slashing damage. Immediately after the attack, its handaxe returns to the hired hand's grasp, and the hired hand has advantage on its next attack roll against the target before the end of its next turn.
Shield Bash: One creature within 5 feet that the hired hand can see must make a DC 15 Strength saving throw, taking 9 (2d4 + 4) bludgeoning damage on a failed save. On a failed save, if the target is a Medium or smaller creature, it is knocked prone.
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Gravebound Greatsword: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 38 taken name(s) the recording carried
[path] class_npc — class fighter — "sellsword" (call)
[route] skirmisher-hurler type=Humanoid mechanics=thrown-weapon — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | skirmisher-hurler: ✓ ("hurls a handaxe") | skirmisher-hurler: key "hurls" (class verb)
[concept] hints: hurler→style ✓ ("hurls a handaxe")
[concept] resolve: archetype=skirmisher type=Humanoid typeFrom=the route call themes=armed/forged mind=sapient style=hurler energy=— mix=physical identity=✓ lore=✓
[concept] name: not provided — the input describes, the generator names it
[concept] mechanics: thrown-weapon
[concept] signature elements: hurling a handaxe before closing [behavior] | shortsword follow-up at close range [behavior] | worn iron and sellsword kit [object]
[concept] identity: The sellsword opens by hurling a handaxe from just outside reach, then closes the gap with a shortsword before the axe is even retrieved. Every round it repeats the rhythm—throw, charge, cut—using its thrown weapon to buy the moment it needs to get inside its target's guard. It is a pragmatic, patient killer who retreats only when the coin no longer outweighs the blood.
[concept] lore: This sellsword is a veteran of border skirmishes and broken contracts, now fighting for whoever pays last and best, and it wants only to survive the job with enough loot to buy the next one.
[reskin] [path] class body: the fighter stands on the Gladiator — the class's own print block, nearest CR 5
[reskin] print canon defenses: HP 95 -> 112, AC 15 -> 16 — the Gladiator's at its own CR (a kobold sat at 21 HP where print is 7, critic form-ten 2026-10-01)
[reskin] print canon armor: 16 (studded leather, shield) — print's Gear line; the 2014 sheet prints it (the Goblin Boss wore "splint", canaries 2026-10-12)
[reskin] print canon array: STR 18, DEX 15, CON 16, INT 10, WIS 12, CHA 15 — the Gladiator's at its own CR; attack +6 -> +7, DC 15 (print's)
[reskin] donor: skirmisher-8-hurler -> CR 5 (invented — no printed peer)
[reskin] seats: action <- "shortsword follow-up at close range" | trait <- "worn iron and sellsword kit"
[reskin] [path] decides: class_npc on the Gladiator · class fighter (the matcher would have said twist Warrior Veteran)
[reskin] print canon: "a sellsword who hurls a handaxe and closes with a shortsword" heads on the Gladiator — print's rows ride along; the seat stays
[reskin] named parts: Handaxe (slot), Shortsword (slot) — the user's words, the engine's numbers
[reskin] named parts landed: 2 attack row(s), 0 save, 0 trait(s), 0 reaction(s); 0 clause(s) unplaced
[reskin] features: Vex on Shortsword, Vex on Handaxe — the feature table, no call
[reskin] class kit: fighter — "sellsword": Riposte (riposte)
[reskin] inline declared: "the hired hand" — the call's own answer (kind), built from the name; the rules would have said "Hand"
[reskin] inline on stamped rows: "Hand" -> "the hired hand" on 3 rows — they were written before the name's form was settled
[reskin] inline form: "the hired hand" — the model's own reading of the name
[reskin] the sheet's declared ask: burst — the route call's one answer for the whole concept
[reskin] lacks asked: nothing taken away
[reskin] the clause is its own quote: limit "at_will" stands on "hurls a handaxe" — the call offered no separate quote and needs none (1b)
[reskin] the clause is its own quote: limit "at_will" stands on "closes with a shortsword" — the call offered no separate quote and needs none (1b)
[reskin] clauses: "a sellsword" -> has (descriptive), head | "hurls a handaxe" -> has (mechanical) [asked: at_will/attack] | "closes with a shortsword" -> has (mechanical) [asked: at_will/attack]
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause; the call rolls unanchored as before
[reskin] idea unanchored: action — "The hired hand hurls its handaxe at a creature within reach, then stri" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "Worn iron plates and sellsword's kit turn aside glancing blows: when t" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 26 of 26 answered; not true of this body: snare, shield-bash, snare-bolt, coating, phase-slip, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, uncanny-sense, marking-light, warded-mending, mimicry, gaze-aura, blurred-form, death-burst, hook-rider, life-drain
[reskin] menu pruned: action — thrown-burst-seed, push-prone, snap-shot (the sheet cannot render them)
[reskin] signature idea (action): "The hired hand hurls its handaxe at a creature within reach, then strides through the opening to drive its shortsword home. The target makes a Dexterity saving throw; on a failure it is Prone and the hired hand may immediately move up to its Speed toward it without provoking Opportunity Attacks and make one Shortsword attack against it." [action/save/condition] [family: nova] — menu: condition-payoff, throw-retrieve, lure, sensory-strike, disarm, exploiter, pacify, escalating-dread, terror-pulse, reveal (+ shelf: delayed-brand, patient-defense, second-wind, aggro-curse, self-invisibility, focus, feint-slip, affliction, contagion, stunning-strike, charge-push, pounce, isolation, bolt-mark)
[reskin] composed candidates: none action — the nova family has no grammar — composable families are payoff, body-reaction, zone
[reskin] declared mechanic leads the menu: action — burst: throw-retrieve
[reskin] menu ordered by the idea's stamps: action — idea fires save/does condition; leading: throw-retrieve (always/damage), lure (save/condition), sensory-strike (save/condition)
[reskin] classification handed to the fit call: mechanic=thrown-weapon shape=attack often=at_will
[reskin] word match declined by the call: throw-retrieve, condition-payoff — the key word does not mean the mechanic here
[reskin] closest refused: action — "reveal" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: hits with the hurled axe and then closes to strike the same target wit)
[reskin] seat answered, but: the call said "The hired hand hurls its handaxe at a creature within reach, then strides through the opening to drive its shortsword ho" is carried by "Closing Gambit", and no such row is on this sheet — the clause stays open
[reskin] seat authored the row: action — the call refused every template for no_fit ("hits with the hurled axe and then closes to strike the same target wit") and wrote an action instead: "Closing Gambit (Recharge 5-6)" -> Actions. *Dexterity Saving Throw*: DC 15, one creature within 30 feet. *Failure:* The target has the Prone condition.
[reskin] authored row numbers: "Closing Gambit (Recharge 5-6)" — the call declared (unanswered) number(s) promised
[reskin] free signature row: "Closing Gambit (Recharge 5-6)" — a print body takes only what the user's words ask, but the call picked this row off no menu: it WROTE it for the idea the catalog had no shape for. Earns no clause credit; the budget settles on the finished sheet
[reskin] signature authored: no template — the seat wrote it -> Actions/"Closing Gambit (Recharge 5-6)" ("The hired hand hurls its handaxe at a creature within reach, then strides through the opening to drive its shortsword home. The target makes a Dexterity saving  [authored: the catalog held no shape for it]")
[reskin] trait gated by AC: "guarded-stance" is off the menu — AC 16 already beats print's 15 at CR 5, and print ships no persistent Disadvantage-to-be-hit trait (0 of 329)
[reskin] menu pruned: trait — guarded-stance (the sheet cannot render them)
[reskin] signature idea (trait): "Worn iron plates and sellsword's kit turn aside glancing blows: when the hired hand is missed by a melee attack, it can shift up to 5 feet without provoking Opportunity Attacks, repositioning for the next throw and charge." [trait/on_being_hit/movement] [family: sentinel] — menu: EMPTY (+ shelf: phobia, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, evasion, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura, assassinate, kill-denial)
[reskin] signature miss: trait — "Worn iron plates and sellsword's kit turn aside glancing blows: when the hired hand is missed by a melee attack, it can shift up to 5 feet without provoking Opportunity Attacks, repositioning for the next throw and charge." [trait/on_being_hit/movement] — no template on the shelf shares a verb with the concept or the idea (offered: phobia, bloodied-fury, blood-frenzy, pack-tactics, death-restoration, berserk, shielded-mind, evasion, relentless-pursuit, bound, relic-object, undead-fortitude, truth-aura, fear-aura, assassinate, kill-denial)
[reskin] credit check: 2 request(s) — 2 yes, 0 part, 0 no
[reskin] weapons answered: Shortsword = shortsword; Handaxe = handaxe; Weathering Blade = handaxe; Reeling Hook = none
[reskin] weapon dice follow the weapon: the GM's "Shortsword" is a shortsword (d6) — "8 (1d8 + 4)" becomes "7 (1d6 + 4)"
[reskin] weapon dice follow the weapon: the GM's "Handaxe" is a handaxe (d6) — "8 (1d8 + 4)" becomes "7 (1d6 + 4)"
[reskin] weapon table: "Handaxe" — thrown, range 20/60
[reskin] chassis nova: "Weathering Blade (Recharge 5-6)" — the skirmisher-8-hurler's own nova row (its "Hurled Burst", renamed by the model); geometry, cap and rider lines below are its edits
[reskin] chassis nova: "Closing Gambit (Recharge 5-6)" — the skirmisher-8-hurler's own nova row; geometry, cap and rider lines below are its edits
[reskin] speed by body: a Humanoid walks 30 ft. (print's people; a hermit ran 50 — critic's audit 2026-10-02)
[reskin] speed by concept:  — the concept's movement set decides
[reskin] print canon type: the call answered type_source=user for humanoid, but the GM's words do not name it — the Gladiator's own type stands
[reskin] print canon multiattack: "the hired hand makes three Spear attacks. It can replace one attack with a use of Shield Bash." — the Gladiator's own
[reskin] print canon saves: proficient in STR, DEX, CON, WIS — the Gladiator's own set, at this sheet's stats and PB 3 (changed STR, CON)
[reskin] print canon skills: "Perception +4, Stealth +5" -> "Athletics +10, Performance +5" — the Gladiator's own skills, each derived from this sheet's stat and PB
[reskin] print canon: chassis row leaves — Actions/"Closing Gambit (Recharge 5-6)" is the chassis's own nova (the model renamed it), not the Gladiator's
[reskin] print canon: chassis row leaves — Actions/"Weathering Blade (Recharge 5-6)" is the chassis's own nova (the model renamed it), not the Gladiator's
[reskin] print canon: chassis row leaves — Bonus Actions/"Fleet Agility" is the chassis's filler — on a class body the kit owns the class's rows
[reskin] print canon: chassis row leaves — Traits/"Coin-Fed Footwork" is the chassis's filler — on a class body the kit owns the class's rows
[reskin] print canon row: Actions/Shield Bash — the Gladiator's own
[reskin] print canon row: Reactions/Parry — the Gladiator's own
[reskin] multiattack reconciled: "Spear" is no row on this sheet — the Multiattack cites "Shortsword" instead
[reskin] multiattack reconciled: "Shield Bash" is no row on this sheet — the Multiattack cites "Handaxe" instead
[reskin] final price: print's Multiattack: the round ran 21 against the card's 30 — the attack rows re-solve at 143% (3 attacks on an authored sheet, under the card)
[reskin] free-row budget by card size: CR 5 sits in band 3-5, where print runs 2-5 rows (p20-p90, Multiattack excluded); this card already carries 5 fixed row(s), so the free-row budget is 0 rather than 1 — the card is already at print's high end
[reskin] ask vs row ok: "hurls a handaxe" -> "Handaxe" — limit at_will
[reskin] ask vs row ok: "closes with a shortsword" -> "Shortsword" — limit at_will
[reskin] lint: 0 findings
audit finding below confidence gate: Shield Bash Uses 2014-format condition phrasing where 2024 statblock language reads simply 'has the Prone condition' without the definite article; more importantly the same clause never says the target is knocked prone by a shield the entry does not establish the creature carries.
[reskin] audit: [Handaxe: The Handaxe has no rule that removes it f… "its handaxe returns to the hired hand's grasp"), Handaxe: The Handaxe is a strictly worse Shortswor…nst the target before the end of its next turn.")]
[reskin] audit defect: Actions/"Handaxe" [model-written] high dead_reference — The Handaxe has no rule that removes it from the hand (it is a normal melee or ranged attack), so the return clause resolves a state nothing on the sheet creates — a thrown weapon lingering in a target is never established. — Drop the return clause or state that the weapon leaves the hand when thrown. (about: "its handaxe returns to the hired hand's grasp")
[reskin] audit defect: Actions/"Handaxe" [model-written] medium weak — The Handaxe is a strictly worse Shortsword: identical damage and Advantage rider, but the Shortsword is melee-only and the Handaxe adds nothing the player or GM is ever tempted by — the ranged option is never worth choosing when closing is free. — Give the thrown use a reason to exist on the turn order (e.g. the ranged attack enables closing without losing the Advantage rider). (about: "Immediately after the attack, its handaxe returns to the hired hand's grasp, and the hired hand has Advantage on its next attack roll against the target before the end of its next turn.")
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] clause id by substring: "Riposte" carries "sellsword" which is not a whole clause — the seat surgery cut it; resolved to cl_16u4r8s
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 0 expressed, 0 decoration, 0 free · accepted picks lost: 0 of 0 · path class_npc
[reskin] done: "Hired Hand" — donor skirmisher-8-hurler, CR 5
[reskin] ledger: 2 ask(s) — 2 answered (2 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] not statted: nothing listed
[reskin] 2014 conversion: one lint-gated call — both printings saved
[harness] enrichment not run (2 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
[judge] 2 request(s): 2 yes, 0 part, 0 no
[judge] "hurls a handaxe" — yes (Handaxe) [engine: answered (Handaxe)]
[judge] "closes with a shortsword" — yes (Shortsword) [engine: answered (Shortsword)]
[harness] replay identical to 39-hired-hand.json
```

---

## 40. Brother Halric — CR 3

**Input:** `name: Brother Halric | `
**Donor:** brute-2 -> CR 3
**Signature:** dropped

### Block
```
Brother Halric
Medium humanoid, neutral
Armor Class

13 (chain shirt)

Hit Points: 

38 (7d8 + 7)

Speed: 

30 ft.

STR	DEX	CON	INT	WIS	CHA


16 (+3)

	

10 (+0)

	

12 (+1)

	

13 (+1)

	

16 (+3)

	

13 (+1)

Skills: 

Medicine +7, Perception +5, Religion +5

Senses: 

passive Perception 15

Languages: 

Common plus one other language

Challenge

3 (700 XP)

Proficiency Bonus:

+2

Zealous Endurance.If damage reduces Halric to 0 hit points, it makes a Constitution saving throw (DC 5 plus the damage taken) unless the damage is Radiant or from a Critical Hit. On a successful save, Halric drops to 1 Hit Point instead.
Divine Aid (3/Day) (Bonus Action).Halric casts Bless, Dispel Magic, Healing Word, or Lesser Restoration, using the same spellcasting ability as Spellcasting.

Actions
Multiattack: Halric makes two attacks, using Mace or Radiant Flame.
Mace: Melee Weapon Attack: +5 to hit, reach 5 ft., one target. Hit: 6 (1d6 + 3) bludgeoning damage plus 5 (2d4) radiant damage.
Radiant Flame: Ranged Weapon Attack: +5 to hit, range 60 ft., one target. Hit: 11 (2d10) radiant damage.
Spellcasting: Halric casts one of the following spells, using Wisdom as the spellcasting ability (spell save DC 13): - At will: Light, Thaumaturgy
1/day each: Spirit Guardians
```

### Trace
```
!! [ENRICHMENT] Failed to enrich Hired Hand: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] restored 39 taken name(s) the recording carried
[concept] thin concept expanded before routing: Brother Halric — Brother Halric opens with a brutal thrown hammer from across the nave, then wades in swinging, and when bloodied he does not retreat — he fights on in silence, counting on his ravaged body to hold together longer than the prey's nerve. Every round he presses the nearest foe and lets
[concept] expansion answered: type=Undead (type_source=user) material=grave size=Medium mind=sapient
[concept] expansion attack mode: mixed
[concept] expansion signature: thrown-weapon
[path] class_npc — class cleric — "Brother" (call)
[route] brute type=Undead mechanics=thrown-weapon — casts: the call reads no worked magic here | hold_shape: none — the call reads no hold in these words | shoots: the call reads none in these words | is_a_swarm: the call reads none in these words | brute: ✓ ("wades in swinging") | brute-grappler: the call read "hold" as not meaning that mechanic here — no override | brute stands: every key that would override it was read as a figure of speech | brute: no line key in the words — the model's read of its quote
[concept] type settled: Undead -> Humanoid — the GM's words are a name and the class word and nothing else, and a person with no named body is a Humanoid (owner's ruling, 2026-11-15, widened 2026-11-16); the route call had answered Undead
[concept] resolve: archetype=brute type=Humanoid typeFrom=fix A/E (a person with no named body) themes=grave/armed mind=sapient style=— energy=Necrotic mix=both identity=✓ lore=✓
[concept] name: provided "Brother Halric"
[concept] mechanics: thrown-weapon
[concept] signature elements: the consecrated war-hammer thrown and swung [object] | an undying corpse that does not fall [body] | silent, relentless pressing advance [behavior]
[concept] identity: Brother Halric opens with a brutal thrown hammer from across the nave, then wades in swinging, and when bloodied he does not retreat — he fights on in silence, counting on his ravaged body to hold together longer than the prey's nerve. Every round he presses the nearest foe and lets his corrupted frame take what would fell a mortal man, answering spellfire with nothing but a hammer that never stops.
[concept] lore: Brother Halric was a priest of the abbey who chose to guard its reliquary in death as he never could in life — an undying corpse of grave-dirt and grave-wax, still swinging the hammer he consecrated, still waiting for the faithful to return.
[reskin] energy withheld: Necrotic on a Humanoid with no Necrotic in the concept's own words (fixed phrases read first)
[reskin] [path] class body: the cleric stands on the Priest — the class's own print block, nearest CR 3
[reskin] print canon defenses: HP 58 -> 38, AC 11 -> 13 — the Priest's at its own CR (a kobold sat at 21 HP where print is 7, critic form-ten 2026-10-01)
[reskin] print canon armor: 13 (chain shirt) — print's Gear line; the 2014 sheet prints it (the Goblin Boss wore "splint", canaries 2026-10-12)
[reskin] print canon array: STR 16, DEX 10, CON 12, INT 13, WIS 16, CHA 13 — the Priest's at its own CR; attack +5 -> +5, DC 13 (print's)
[reskin] donor: brute-2 -> CR 3
[reskin] seats: action <- "silent, relentless pressing advance" | trait <- "the consecrated war-hammer thrown and swung"
[reskin] [path] decides: class_npc on the Priest · class cleric (the matcher would have said homebrew)
[reskin] print canon: "Brother Halric" heads on the Priest — print's rows ride along; the seat stays
[reskin] class kit: Divine Aid — the sheet carries no row it could refer to (/^Spellcasting$/)
[reskin] class kit: cleric — "Brother": nothing to add — the sheet already answers it
[reskin] proper noun: "Brother Halric" — the Name field is a person, not a kind (no print match, no article in the words)
[reskin] inline declared: "Halric" — the call's own answer (person), built from the name; the rules would have said "the brother"
[reskin] inline on stamped rows: "the brother" -> "Halric" on 0 rows — they were written before the name's form was settled
[reskin] inline form: "Halric" — the model's own reading of the name
[reskin] save dc derived: DC 12 -> 13 (8 + PB 2 + the sheet's best 3) — no stat on the sheet reached it
[reskin] the sheet's declared ask: none — the route call named no mechanic
[reskin] lacks asked: nothing taken away
[reskin] clauses: "Brother Halric" -> has (descriptive), head
[reskin] open asks handed to the idea call: none — the record holds no unanswered MECHANICAL clause; the call rolls unanchored as before
[reskin] idea unanchored: action — "Brother Halric hurls his consecrated war-hammer at a foe he can see, a" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] idea unanchored: trait — "Brother Halric does not falter while the reliquary is unguarded. The f" names none of the 0 open ask(s); it answered NOTHING (the field was absent or empty) and rolls as it did before R7
[reskin] body verdicts: 30 of 30 answered; not true of this body: shield-bash, active-toll, random-ray, spew, herd, drain, shell-withdraw, rally, coating, false-appearance, absorption, bloodied-burst, resonant-body, adhesive, spider-climb, terrain-walk, aberrant-ground, faultless-tracker, web-walker, uncanny-sense, marking-light, sealed-body, mimicry, gaze-aura, death-burst, kill-denial, hook-rider, life-drain
[reskin] signature idea (action): "Brother Halric hurls his consecrated war-hammer at a foe he can see, and the weapon returns to his hand at the start of his next turn — but until it does, the target is marked by the blow: it cannot willingly move farther from Halric, and he knows exactly where it is. He spends the round advancing empty-handed toward the marked prey, then catches the returning hammer mid-stride." [action/always/condition] [family: mark] — menu: ground-burst, escalating-dread, terror-pulse, push-prone, thrown-burst-seed, wind-up (+ shelf: rampage, second-wind, aggro-curse, self-invisibility, focus, answering-strike, charge-push, pounce, charge)
[reskin] composed candidates: none action — the mark family has no grammar — composable families are payoff, body-reaction, zone
[reskin] menu ordered by the idea's stamps: action — idea fires always/does condition; leading: escalating-dread (save/condition), terror-pulse (save/condition), push-prone (save/condition)
[reskin] classification handed to the fit call: mechanic=thrown-weapon
[reskin] word match declined by the call: aggro-curse, escalating-dread, push-prone, thrown-burst-seed — the key word does not mean the mechanic here
[reskin] closest refused: action — "aggro-curse" was named nearest, but the call declined it for no_fit ("no_fit") — nothing offered carries the mechanic, and a nearest row was measured as the wrong row five times in six; the seat stays empty rather than ship a row the call said does not mean it (what it wanted: marks the struck target so it cannot willingly move farther from the t)
[reskin] seat answered, but: the call said "Brother Halric hurls his consecrated war-hammer at a foe he can see, and the weapon returns to his hand at the start of " is carried by "unplaced", and no such row is on this sheet — the clause stays open
[reskin] seat authored nothing: action — the call was asked to write an action for "Brother Halric hurls his consecrated war-hammer at a foe he can see, a" and wrote no row of that kind (it belongs in the description)
[reskin] decline reason: action — the call answered none and names it "no_fit"
[reskin] signature miss: action — "Brother Halric hurls his consecrated war-hammer at a foe he can see, and the weapon returns to his hand at the start of his next turn — but until it does, the target is marked by the blow: it cannot willingly move farther from Halric, and he knows exactly where it is. He spends the round advancing empty-handed toward the marked prey, then catches the returning hammer mid-stride." [action/always/condition] — the model found no template that holds it (offered: escalating-dread, terror-pulse, push-prone, ground-burst, thrown-burst-seed, wind-up, aggro-curse)
[reskin] signature seat empty — no template held the idea and the seat wrote no row; nothing stands in (owner, 2026-11-23)
[reskin] signature idea (trait): "Brother Halric does not falter while the reliquary is unguarded. The first time each round he would be reduced to 0 hit points, he instead remains at 1 hit point and the grave-wax sealing his wounds re-knits, but the supplicant's silence breaks only then — a single dry toll of the hammer's head against stone that every creature within earshot hears." [trait/always/defense] [family: payoff] — menu: phobia, bloodied-fury, blood-frenzy, pack-tactics, berserk, shielded-mind, relentless-pursuit, bound, relic-object, warded-mending, undead-fortitude, truth-aura, fear-aura, evasion, guarded-stance, blurred-form (+ shelf: weapon-lodge)
[reskin] composed candidates: none trait — the payoff family composes a rider and this is the trait seat
[reskin] menu ordered by the idea's stamps: trait — idea fires always/does defense; leading: bloodied-fury (always/defense), shielded-mind (always/defense), relic-object (always/defense)
[reskin] classification handed to the fit call: mechanic=thrown-weapon
[reskin] word match declined by the call: relic-object, warded-mending, bloodied-fury, bound — the key word does not mean the mechanic here
[reskin] free signature row: trait — "undead-fortitude" quotes nothing the GM typed and matches no key-table verb, but the call names the element it expresses: "an undying corpse that does not fall" — a receipt the trait seat can produce. Earns no clause credit; the twist/class path allows 1 and this is number 1
[reskin] free signature row: "Grave-Wax Reknitting" — the trait seat cannot quote the GM, but the call names the element it expresses: "an undying corpse that does not fall". Earns no clause credit; the twist/class path allows 1 and this is number 2
[reskin] signature template (trait): undead-fortitude -> Traits/"Grave-Wax Reknitting" ("The first time each round he would be reduced to 0 hit points, he instead remain [shape fit, no verb match]")
[reskin] one mechanic, one name: Traits/"Grave-Wax Reknitting" -> "Undead Fortitude" — this row is undead-fortitude and does what every undead-fortitude row does; a bespoke name would promise more than the text delivers
[reskin] weapons answered: Hammer = maul
[reskin] weapon declared: "Hammer" is a maul — the call's own answer (the name alone read warhammer)
[reskin] weapon dice follow the weapon: "Hammer" is a maul (d6) — "16 (3d8 + 3)" becomes "17 (4d6 + 3)", print's rule of keeping the die and scaling the count
[reskin] languages by mind: "None" -> "Common" (sapient)
[reskin] print canon type: the call answered type_source=user for humanoid, but the GM's words do not name it — the Priest's own type stands
[reskin] print canon languages: "Common" -> "Common plus one other language" — the Priest's
[reskin] print canon row: Actions/Radiant Flame — the Priest's own ranged row, added (the chassis carried none to rename)
[reskin] print canon attack: "Hammer" -> "Mace" — the Priest's own row
[reskin] print canon multiattack: "Halric makes two attacks, using Mace or Radiant Flame in any combination." — the Priest's own, added (the chassis carried none; the Owlbear makes two Rend attacks — canaries 2026-10-12)
[reskin] print canon attack: "Radiant Flame" is print's own row — +5, 11 (2d10), range 60 ft. (an exact body at print's CR)
[reskin] print canon saves: proficient in nothing — the Priest's own set, at this sheet's stats and PB 2 (changed STR)
[reskin] print canon skills: "Athletics +5, Perception +5" -> "Medicine +7, Perception +5, Religion +5" — the Priest's own skills, each derived from this sheet's stat and PB
[reskin] print canon row: Actions/Spellcasting — the Priest's own
[reskin] print canon row: Bonus Actions/Divine Aid (3/Day) — the Priest's own
[reskin] class weapon: "mace" already names a row on this body — no row is renamed to it (fix F: one name, one row)
[reskin] free-row budget: 1 candidate(s) reached the finished sheet, 1 kept (budget 1) — "Undead Fortitude" [trait/always/defense]
[reskin] lint: 0 findings
[reskin] element expressed: Undead Fortitude carries "an undying corpse that does not fall" — "Halric drops to 1 Hit Point instead"
[reskin] audit: [Undead Fortitude: The trait's own name and mechani…it Points, it makes a Constitution saving throw")]
[reskin] audit rename: "Undead Fortitude" -> "Zealous Endurance"
[reskin] spellcasting dc: "Spellcasting" prints spell save DC 13 — 8 + PB + Wisdom (print carries it in 45 of 48 rows)
[reskin] seed share: 0 of 1 signature row(s) came from a seed — the sameness metric
[reskin] [gap] marks the struck target so it cannot willingly move farther from the thrower until the weapon returns — "Brother Halric hurls his consecrated war-hammer at a foe he can see, and the weapon returns to his hand at the start of his next turn — but until it does, the target is marked by the blow: it cannot willingly move farther from Halric, and he knows exactly where it is. He spends the round advancing empty-handed toward the marked prey, then catches the returning hammer mid-stride." — Brother Halric [seat: action [action/always/condition]] (closest offered: aggro-curse) [effect: movement] [menu: escalating-dread terror-pulse push-prone ground-burst thrown-burst-seed wind-up aggro-curse] [same-cell unoffered: adhesive phobia faultless-tracker berserk marking-light kill-denial drowning-grip] [same-seat rejected: throw-retrieve:requires-row zone-seed:role] [row dropped]
[reskin] signature outcome: 1 of 1 accepted signature pick(s) never reached the sheet — 1x the call named no template for the pick
[reskin] signature tally: 2 seat(s) -> 1 shape(s) on the sheet · 1 expressed, 0 decoration, 1 free · accepted picks lost: 1 of 1 (1x the call named no template for the pick) · path class_npc
[reskin] done: "Brother Halric" — donor brute-2, CR 3
[reskin] ledger: 0 ask(s) — 0 answered (0 by receipt or anchor, 0 handed, 0 by the sort), 0 mismatch, 0 open
[reskin] not statted: nothing listed
[reskin] 2014 conversion: one lint-gated call — both printings saved
[harness] enrichment not run (1 request(s) answered offline) and not waited for — it writes to its own key and cannot affect the sheet
!! [ENRICHMENT] Failed to enrich Brother Halric: Error: Failed to generate a valid response. Please try again later.
    at generateGptResponse (http://localhost:5173/src/util/ai-client.mjs?t=1796140972194:345:11)
    at async enrichCustomStatblock (http://localhost:5173/src/util/statblock-enrichment.mjs?t=1796140972194:303:20)
    at async saveGeneratedMonster (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1883:24)
    at async generateStatblockEngine (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:1707:3)
    at async generateStatblock (http://localhost:5173/src/tools/statblock-generator/StatblockGenerator.vue?t=1796401409279:782:5)
[harness] replay identical to 40-brother-halric.json
```
