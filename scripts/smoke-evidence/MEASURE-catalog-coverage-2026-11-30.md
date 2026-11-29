# Measure: how much of what GMs type can the catalog answer?

Fable, 30 November 2026. The two measurements owed by section 5 of
`plans/DIRECTION-typed-asks-pick-from-the-catalog-2026-11-30.md`.
Script: `scripts/measure-catalog-coverage.mjs` (modes `asks`, `probe`, `proof`).

The sorting in sections 1 and 3 is **Fable's own reading**, ask by ask and complaint by complaint.
The model's answers in section 2 are the probe's. The raw output of both is at the end so the
reading can be checked.

## 1. What the 100 typed asks on the ledger really are

The ledger counts 100 typed asks across both forties. 15 are answered by a print or built-in row
and were not examined here (two of those are credited to the wrong row: "heals when he kills" to
Regeneration, "legendary actions: 3" to Spellcasting). The other 85:

| What the GM typed is | Asks | Examples |
|---|---|---|
| A plain ability other than a weapon | 40 | "teleports short distances", "reaction to parry", "slows on hit" |
| Not something a row can do | 16 | "has a crew", "not a lich", "the players need to get past him", "its a lake" |
| A weapon or natural attack | 15 | "rapier and pistol", "four scythe-arms", "fights with a ring of keys" |
| An evocative phrase the engine turned into an ability | 14 | "carries stolen voices", "tolls for the dying", "digests reliquaries" |

Only the first row is where "pick from the catalog first" applies. The 40 plain abilities:

| | Asks | Which |
|---|---|---|
| Already answered by a catalog row | 6 | bound to the place, lures into the water, learned to climb, curses trespassers, frightening roar, spits fire |
| On the sheet already; the ledger miscounts | 6 | charm, leaves difficult terrain, pulls 10 ft, restrained while grappled, casts hold person and mirror image, breath is a wall of thunder |
| **A template does it and was not used** | 6 | teleports (blink / phase-slip), can't leave the river (bound), invisible (self-invisibility), a shell that sheds acid (heated-body), frightens with a look (gaze-single), a wake of killing cold (energy-aura) |
| **Print has the row** | 1 | reaction to parry (Parry) |
| **A near miss: a template does the main thing in the wrong shape** | 8 | slows on hit (slow-bolt is its own action, not an on-hit rider); pinning prey with two arms; weaker if the lantern goes out (relic-object heals while intact); a lantern that shows the truth (truth-aura); steals hats (disarm drops, does not take); scary when low on health (bloodied-fury is Advantage, not fear); 2d6 poison at start of turn (delayed-brand is its own save action); totem giving allies +2 to hit (rally gives temporary hit points) |
| **Nothing in the catalog** | 13 | turns to mist when hurt; drowning; casts random spells when it attacks; three phases; steals one thing and runs; the skeletons fight for it; a pet hyena that fights beside him; commands lesser swarms; a free bite when he drops someone; kicks barrels; shoulders through walls; can reroll one attack against her per round; only moves when nobody is looking |

So of the 28 plain abilities that are neither answered by the catalog nor miscounted:
**7 could be answered today (25%), 8 are near misses (29%), 13 have nothing (46%).**

The 13 with nothing fall into a few families: companions that act (3), a defensive reaction (2),
using the scenery (2), a reward on a kill, a held creature suffering, stealing and fleeing, a random
effect, moving only when unobserved, and boss phases (1 each).

## 2. The probe: shown only the GM's words and the whole catalog, what does the model pick?

85 asks, two rolls each, 170 calls, one error. The prompt has no example and no invented idea.

| | Asks |
|---|---|
| "Not an ability", both rolls | 33 |
| "Already on the sheet", both rolls | 6 |
| No template, both rolls | 9 |
| The same template both rolls, called exact | 6 |
| The same template both rolls, called partial | 7 |
| The two rolls differ | 24 |

- **It rarely forces a fit.** One clear case in 85 where a near miss was called exact on both
  rolls ("scary when he's low on health" as bloodied-fury). Most of the 24 that differ are "not an
  ability" on one roll and "no template" on the other, which come to the same thing.
- **It finds about half of what is there.** Of the 6 asks a template does answer, it named the
  right one on both rolls for 3, on one roll for 1, and missed 2. One miss was a clause holding two
  things at once ("invisible hunter with a shoulder cannon").
- **Its "not an ability" is too broad to act on.** It files "swallowed a war-band's armoury" and
  "carries stolen voices" there, and the owner graded a Purple Worm with no armoury row a Fix.
  Those are the evocative phrases; they need invention, and this probe does not cover them.

## 3. The catalog rows the audit flagged: what is actually wrong

> **Corrected the same day, before any work order used it.** Checked against print, four of the
> eleven templates below are not holes: curse-debt (8 of print's 11 curses state no end, and the
> owner ruled that wording on 18 November), swallow, bound, and herd (left alone until print's spell
> text can be checked). The real count is **six templates and 11 complaints**, plus one shared
> phrase. See `plans/HANDOFF-catalog-edits-without-rerolls-2026-11-30.md`, section 2.

52 catalog rows on the two forties, 34 flagged, 41 complaints, 24 templates.

| What the complaint is | Complaints | |
|---|---|---|
| **A real hole in the template's fixed text** | 18 | 11 templates, listed below |
| The wrong template was drawn for the job | 12 | a self-heal for a totem that buffs allies; a burst for a fire spit; a movement trait for a lance charge |
| A blank was filled badly | 2 | Poisoned on a fire spit; an odd sense added to a burrow |
| False alarm or taste | 9 | "the wolf" on a Dire Wolf; "Bloodied is undefined"; print's own Web wording |

The 11 templates with a real hole, each fixed once:

| Template | The hole |
|---|---|
| lure | "by the safest available route" is undefined, nothing says what happens on arrival, no repeat save (print's Luring Song has all three); refers to "this creature's lure" |
| herd | the same "safest available route" |
| faultless-tracker | "any creature it has damaged within the last 24 hours" cannot be tracked |
| relentless-pursuit | the same 24-hour clause |
| curse-debt | the curse has no way to end |
| wind-up | "at the end of its next turn, after it has moved" |
| swallow | "that the creature hit with a melee attack this turn"; print's Swallow keys on a creature it has Grappled |
| snare | "caught in {restraint}" has no article ("caught in snare line") |
| terror-pulse | "immune to this creature's terror" names nothing on the sheet; print names the row |
| interpose | "a creature that it guards" is never defined |
| bound | says nothing about being forced past the limit (minor) |

Fixing those 11 clears 18 of the 41 complaints. Another 12 are not text problems at all: they go
away only when the right template is drawn. 33 templates were drawn; the other 81 have not been
proofed against anything.

## 4. What this means for the direction

- The catalog as it stands answers about a quarter of the plain abilities GMs typed and were not
  already getting. It is worth using first, and it is not enough by itself.
- Over half of what is missing is either a sibling of an existing template (an on-hit rider where
  only a save action exists) or a small number of families. That is a list that can be written.
- 13 one-off asks in 80 prompts says the tail is long. A third forty will bring new ones. The
  library covers the common asks; the freehand writer still writes the rest, so its forms have to
  be tightened too, traits first.
- The ledger's count of typed asks is a poor scoreboard for this work: 16 of the 85 examined are
  not something a row can do, and 6 more are on the sheet and counted missing.

## Raw: the probe, per ask

`template(fit)` per roll; `now:` is what answers it today; `⟂` is what the model said was missing.

```

== open (35 asks): no template 5 | mixed 8 | not an ability 16 | partial, same template twice 5 | exact, same template twice 1
  G19 "Fights with a ring of keys"                             none | none                                                 ⟂ No template makes a ring of keys the creature's weapon; the closest at
  G19 "If the lantern goes out he gets weaker"                 not_an_ability | none                                       ⟂ A conditional weakness tied to the lantern object is a stat-block depe
  G19 "The players need to get past him"                       not_an_ability | not_an_ability                             ⟂ This is an adventure/encounter note about how the players can resolve 
  G20 "Can't leave the river"                                  bound(partial) | bound(partial)                             ⟂ the template permits movement within 120 feet of the anchor; the GM ty
  G20 "Charm"                                                  lure(partial) | lure(exact)                                 ⟂ the GM ties the charm to appearing as the victim's missed loved one, a
  G20 "drowning"                                               not_an_ability | not_an_ability                             ⟂ Drowning is a named hazard/outcome of the lure, not a discrete ability
  G20 "turns to mist when hurt"                                none | none                                                 ⟂ no template grants a reactive mist form or damage-triggered transforma
  G21 "I want him to feel scary when he's low on health"       bloodied-fury(exact) | bloodied-fury(exact)               
  G22 "casts random spells when it attacks"                    none | none                                                 ⟂ No template casts random spells on attack; random-ray fires rays on a 
  G22 "Teleports short distances"                              blink(partial) | blink(exact)                               ⟂ blink is a recharge bonus action capped at 60 feet; the GM only says s
  G22 "Hates being looked at"                                  not_an_ability | not_an_ability                             ⟂ This is behavioral flavor/roleplay — an aversion to being looked at — 
  G23 "swings on ropes"                                        not_an_ability | not_an_ability                             ⟂ Rope-swinging is flavor describing how she moves in the fiction, not a
  G23 "Has a crew"                                             not_an_ability | not_an_ability                             ⟂ Having a crew is a fact for the top of the sheet; crew are statted sep
  G24 "leaves difficult terrain"                               none | none                                                 ⟂ no template creates persistent difficult terrain from the creature's p
  G24 "slows on hit"                                           slow-bolt(exact) | slow-bolt(partial)                       ⟂ template is an action with its own save; doesn't ride on the creature'
  G26 "pulls 10 ft"                                            hook-rider(partial) | hook-rider(exact)                     ⟂ requires a hit with an attack rather than being a rider on the grapple
  G26 "restrained while grappled"                              not_an_ability | none                                       ⟂ A condition state noted in the stat block, not a standalone row; no te
  G26 "2d6 poison at start of turn"                            none | none                                                 ⟂ no template deals 2d6 poison damage at the start of a creature's turn 
  G27 "reaction to parry"                                      riposte(exact) | none                                       ⟂ a reaction that parries an attack (defensive reaction) is not among th
  G28 "casts hold person and mirror image"                     already_on_sheet | none                                     ⟂ no template casts named spells; spellcasting is not among the fixed te
  G30 "mounted"                                                not_an_ability | not_an_ability                            now:Screaming Pass  ⟂ Being mounted is a fact about the creature's situation, not an ability
  G31 "invisible hunter with a shoulder cannon"                not_an_ability | none                                       ⟂ This is the creature's concept/flavor (Predator-like hunter with armor
  G31 "collects trophies"                                      not_an_ability | not_an_ability                             ⟂ collecting trophies is flavor/lore with no table effect; no template c
  G32 "its a lake"                                             not_an_ability | not_an_ability                             ⟂ the lake is the creature's setting/identity, not a table effect
  G38 "not a lich"                                             not_an_ability | not_an_ability                             ⟂ It's a design/identity note (lich-like but not a lich), not a table ef
  G38 "three phases"                                           not_an_ability | not_an_ability                             ⟂ Three phases is an encounter/boss structure note, not a tabletop actio
  C10 "sings in one voice"                                     not_an_ability | not_an_ability                             ⟂ the singing in one voice is flavor describing the choir, not a distinc
  C12 "a plague-bearing archon of flies"                       not_an_ability | not_an_ability                             ⟂ This is the creature's identity and description — a plague-bearing arc
  C14 "a glacier's heart given legs"                           not_an_ability | not_an_ability                             ⟂ This is the creature's concept/appearance (a glacier's heart given leg
  C16 "rules a city of forges"                                 not_an_ability | not_an_ability                             ⟂ This is the creature's role and backstory (a ruler of a forge-city), n
  C24 "a shell that sheds acid"                                none | heated-body(partial)                                 ⟂ no template makes a shell or body shed/splash acid when touched or str
  C24 "It fights by pinning prey with two arms"                none | hook-drag(partial)                                   ⟂ no template pins/grapples prey with its arms while it still attacks wi
  C27 "no magic at all"                                        not_an_ability | not_an_ability                             ⟂ A description of the creature (a templar with no magic and a mace), no
  C31 "a young storm drake whose breath is a rolling wall o"   already_on_sheet | not_an_ability                           ⟂ This is the creature's description/identity, not a table action; its b
  C32 "understands no Common"                                  not_an_ability | not_an_ability                             ⟂ Language comprehension is a top-of-sheet fact, not a table action or t

== freehand (38 asks): not an ability 11 | already on sheet 6 | mixed 14 | no template 4 | exact, same template twice 2 | partial, same template twice 1
  G01 "keeps a crossbow under the bar"                         not_an_ability | not_an_ability                            now:Crossbow  ⟂ This is descriptive flavor about Old Marta's role and habits, not some
  G04 "nets and a hand crossbow"                               already_on_sheet | already_on_sheet                        now:Net
  G06 "steals one thing and runs"                              not_an_ability | none                                      now:Pilfer  ⟂ stealing and fleeing is a story/villain behavior the listed rows don't
  G16 "they fight for it"                                      none | none                                                now:Drowned Dead  ⟂ no template makes the swallowed skeletons act; an ally that fights for
  G19 "a lantern that shows the truth"                         truth-aura(partial) | not_an_ability                       now:Speak Your Name  ⟂ the template is an aura preventing lies, not an object the creature ca
  G20 "takes the shape of whoever the victim misses most"      already_on_sheet | already_on_sheet                        now:Most-Missed Face
  G21 "Has a pet hyena that fights next to him"                not_an_ability | not_an_ability                            now:Snarling Commands  ⟂ A separate companion creature with its own stat block; no template add
  G21 "Uses a flail and a longbow"                             already_on_sheet | already_on_sheet                        now:Flail
  G21 "Gets a free bite when he drops someone"                 none | none                                                now:Free Bite  ⟂ No template grants a follow-up attack when the creature drops a foe; t
  G23 "Rapier and pistol"                                      not_an_ability | not_an_ability                            now:Rapier  ⟂ Weapon loadout — flavor for the top of the sheet; no row is needed to 
  G23 "kicks barrels"                                          none | none                                                now:Kick  ⟂ No template kicks or launches objects as a combat tactic; thrown-burst
  G25 "totem that gives allies +2 to hit within 30 ft. spea"   volley-order(partial) | none                               now:Spear  ⟂ templates grant Temporary HP, not a to-hit bonus; also the totem objec
  G27 "frightens with a look"                                  gaze-aura(exact) | gaze-aura(exact)                        now:Dead Man's Oath
  G28 "can reroll one attack against her per round"            none | none                                                now:Fickle Fortune  ⟂ rerolling an attack against her once per round is a defensive reroll o
  G30 "wyvern has the stinger"                                 not_an_ability | not_an_ability                            now:Stinger  ⟂ A physical feature of the mount (having a stinger) — not an action or 
  G32 "jaws"                                                   none | not_an_ability                                      now:Jaws  ⟂ A shark-like bite attack with a ghostly lake-bound shark; no template 
  G32 "the shark is a ghost"                                   not_an_ability | not_an_ability                            now:Spectral Predator  ⟂ The words are flavor: the creature is a ghost shark rather than a stat
  G33 "only moves when nobody is looking at it"                already_on_sheet | already_on_sheet                        now:Marble Stillness
  G35 "knife guys"                                             not_an_ability | throw-retrieve(partial)                   now:Knife  ⟂ This is the GM's framing of the creature's role and gear, not an abili
  G37 "steals hats lol"                                        disarm(partial) | none                                     now:Marked for Snatching  ⟂ targets a held object like a hat, but forces it to drop rather than ca
  G38 "lich-like"                                              not_an_ability | not_an_ability                            now:Lichlike  ⟂ The GM's phrase describes the monster's concept/identity (lich-like), 
  C04 "tolls for the dying"                                    not_an_ability | not_an_ability                            now:Knell of the Named Hour  ⟂ This is flavor: it describes the ghost's story (a bell-ringer whose be
  C05 "carries stolen voices"                                  not_an_ability | already_on_sheet                          now:Howling Vortex  ⟂ This is flavor describing the elemental's nature, not a table action; 
  C07 "Hydra — whose stumps smoke instead of regrowing"        already_on_sheet | already_on_sheet                        now:Choking Reek
  C08 "shoulders through walls"                                none | not_an_ability                                      now:Breach Shove  ⟂ no template lets a creature pass through or break walls; Ram-Timber is
  C12 "commands lesser swarms"                                 not_an_ability | none                                      now:Plague Herald's Command  ⟂ commanding lesser swarms is a story/role fact, not a table-facing mech
  C14 "trailing a wake of killing cold"                        already_on_sheet | already_on_sheet                        now:Splintering Slick
  C23 "fights from a shield wall"                              not_an_ability | not_an_ability                            now:Hold the Wall  ⟂ This is a description of how Vashka fights — his tactics and disciplin
  C23 "never breaks ranks"                                     not_an_ability | none                                      now:Never Breaks Ranks  ⟂ This is a narrative description of discipline and battle behavior, not
  C24 "It has four scythe-arms"                                not_an_ability | not_an_ability                            now:Scythe  ⟂ Body description: the four scythe-arms are anatomy, not a table action
  C24 "a spitting maw"                                         spew(partial) | spew(partial)                              now:Spitting Maw  ⟂ spew is an acid/poison cone attack; the typed spitting maw is only nam
  C27 "a templar priest with a mace"                           not_an_ability | not_an_ability                            now:Mace  ⟂ This is the creature's concept/equipment — a priest who wields a mace;
  C29 "ring themselves over the dying"                         not_an_ability | active-toll(partial)                      now:The Last Note Is For You  ⟂ flavor describing how the swarm behaves, not a table action
  C30 "digests reliquaries"                                    not_an_ability | none                                      now:Reliquary Spray  ⟂ The phrase is flavor describing what the ooze is and eats, not a table
  C37 "a javelin for the throw"                                not_an_ability | throw-retrieve(exact)                     now:Javelin
  C38 "a skeleton with a greatsword"                           not_an_ability | not_an_ability                            now:Greatsword  ⟂ The typed words describe the creature's appearance/identity (a skeleto
  C39 "hurls a handaxe"                                        throw-retrieve(exact) | throw-retrieve(exact)              now:Handaxe
  C39 "closes with a shortsword"                               not_an_ability | none                                      now:Shortsword  ⟂ A sellsword closing with a shortsword is a fighting-style descriptor, 

== catalog (12 asks): not an ability 6 | mixed 2 | exact, same template twice 3 | partial, same template twice 1
  G08 "tabaxi assassin"                                        not_an_ability | not_an_ability                            now:assassinate  ⟂ A species and role label, not an ability; no row does this.
  G13 "spits fire instead of webs"                             none | already_on_sheet                                    now:spew  ⟂ no template offers a ranged fire spit attack; none spit damage at rang
  G18 "should not kill them"                                   not_an_ability | not_an_ability                            now:herd  ⟂ A design guidance about encounter balance and CR, not a table ability
  G19 "Now he's bound to the place and can't leave"            bound(exact) | bound(exact)                                now:bound
  G20 "Lures people into the water"                            lure(exact) | lure(exact)                                  now:lure
  G22 "but it's been eating spell scrolls for 50 years"        not_an_ability | not_an_ability                            now:wind-up  ⟂ Backstory explaining how the cat grew into a horse-sized familiar; not
  C03 "has learned to climb"                                   spider-climb(exact) | spider-climb(exact)                  now:spider-climb
  C13 "swallowed a war-band's armoury"                         not_an_ability | not_an_ability                            now:swallow  ⟂ This is backstory/lore about what the worm has eaten, not an action it
  C17 "collects the oaths of dying knights"                    not_an_ability | not_an_ability                            now:curse-debt  ⟂ It's flavor about who the fiend is and what it gathers, not a table ef
  C20 "a leviathan of the trench whose song drowns fleets"     not_an_ability | not_an_ability                            now:lure
  C26 "curses trespassers"                                     curse-debt(partial) | curse-debt(partial)                  now:curse-debt  ⟂ no specific curse effect, no targeting of trespassers, and curse-debt 
  C37 "Give him a frightening roar"                            fear-aura(partial) | ERR                                   now:terror-pulse  ⟂ Template is a continuous aura, not an active roar; no range, action ti
```

## Raw: every flagged catalog row beside its template

```

### pack-tactics — drawn 5, flagged 2
TEMPLATE: The creature has Advantage on an attack roll against a target if at least one of the creature's allies is within 5 feet of that target and the ally doesn't have the Incapacitated condition.
  C01 Dire Wolf / Pack Tactics: The wolf has Advantage on an attack roll against a creature if at least one of the wolf's allies is within 5 feet of the creature and the ally doesn't have the Incapacitated condition.
      [medium other] The trait's text says 'the wolf' but the statblock's name is Dire Wolf, an internally inconsistent referent. — Refer to the creature by its own name (Dire Wolf) rather than 'the wolf'. (about: "The wolf has Advantage on an attack roll against a creature if at least one of the wolf's allies is within
  C12 Plague Archon / Pack Tactics: The archon has Advantage on an attack roll against a target if at least one of the archon's allies is within 5 feet of that target and the ally doesn't have the Incapacitated condition.
      [low dead_reference] The archon has no summon, spawn, or ally-creation entry, so Pack Tactics is dead on a solo herald unless the GM inserts allies the sheet never supplies; the aura similarly assumes allies exist. — Either give the sheet a means to create splinter swarms as allies or replace the ally-dependent trait wi

### lure — drawn 4, flagged 3
TEMPLATE: Wisdom Saving Throw: DC {dc}, one creature within 60 feet that can see or hear {lure_source}. Failure: The target has the Charmed condition {duration}, and while Charmed this way, it must move toward the creature by the safest available route on its turn.
  G20 Lady in the Reeds / Beloved's Face: *Wisdom Saving Throw:* DC 15, one creature within 60 feet that can see or hear her. *Failure:* The target has the Charmed condition until the end of the lady's next turn, and while Charmed this way, it must move toward the lady by the safest available route on its turn.
      [medium untrackable] The compelled movement has no explicit 'on each of its turns' clause tied to a single affected turn and no per-turn save or save-at-end, and 'safest available route' is undefined adjudication the GM must invent mid-combat. — Specify whom the route is safest per (the target's own judgment) and whethe
  C16 Brass Tyrant / Forge-Bell Decree: *Wisdom Saving Throw:* DC 19, each creature of the brass tyrant's choice in a 90-foot Emanation originating from the brass tyrant that can see or hear the brass tyrant. *Failure:* The target has the Charmed condition until the end of its next turn, and while Charmed this way, it must move toward the brass tyrant by the safest av
      [high open_ended] Compelled movement toward the tyrant with no escape clause, repeat save, or interior-escape clause strands affected creatures in its melee reach with no rules-legal way out — the Charmed condition's own ends do not end the movement compulsion within the turn. — Give the forced-movement clause its ow
      [high dead_reference] Rider refers to a 'lure' that no entry in the block defines or names. — Replace 'lure' with a reference to this entry (e.g. 'immune to Forge-Bell Decree'). (about: "The target is immune to this creature's lure for 24 hours.")
  C20 Trench Siren / Drowning Lure: *Wisdom Saving Throw:* DC 24, each creature of the siren's choice in a 120-foot Emanation originating from the siren that can see or hear the siren. *Failure:* The target has the Charmed condition until the end of its next turn, and while Charmed this way, it must move toward the siren by the safest available route on its turn a
      [medium open_ended] The Charmed target is compelled to move toward the siren with no escape written in the entry and no statement of what happens when it reaches the siren — the compulsion has an end condition for the condition but no stated behavior at contact. — State what the compelled movement does on arrival (e.g.

### swallow — drawn 3, flagged 2
TEMPLATE: Dexterity Saving Throw: DC {dc}, one Medium or smaller creature within 5 feet that the creature hit with a melee attack this turn. Failure: The target is swallowed. A swallowed creature has the Blinded and Restrained conditions, has Total Cover against attacks and other effects outside the creature, and takes 7 (2d6) Acid damage at the start of each of the creature's turns. If the creature takes 15 damage or more on 
  G39 Crown-Swallower Toad / Swallow: *Dexterity Saving Throw*: DC 14, one Medium or smaller creature within 5 feet that the toad hit with a melee attack this turn. *Failure:* The target is swallowed. A swallowed creature has the Blinded and Restrained conditions, has Total Cover against attacks and other effects outside the toad, and takes 7 (2d6) Poison damage at 
      [medium untrackable] The trigger references a melee hit made 'this turn', but Swallow is used during Multiattack after a Bite, so the GM must remember which creature was hit earlier in the same turn rather than resolve it from the current action. — Rework the trigger so it comes off the Bite's own rider (e.g., target al
  C13 Purple Worm / Swallow: *Dexterity Saving Throw*: DC 21, one Large or smaller creature within 10 feet that the worm hit with a melee attack this turn. *Failure:* The target is swallowed. A swallowed creature has the Blinded and Restrained conditions, has Total Cover against attacks and other effects outside the worm, and takes 21 (6d6) Acid damage at t
      [medium untrackable] The trigger requires the worm to have hit the target with a melee attack this turn, but Multiattack already lets it replace an attack with Swallow, so a GM cannot tell whether Swallow consumes the qualifying hit or can be used after Bite independent of hit order. — Make the trigger self-contained by

### wind-up — drawn 3, flagged 2
TEMPLATE: The creature begins gathering destructive power, {telegraph}. At the end of its next turn, after it has moved, the power erupts. Dexterity Saving Throw: DC {dc}, each creature in a 20-foot Emanation originating from the creature at that moment. Failure: {burst} {damage_type} damage. Success: Half damage.
  G21 Gorrak Splitjaw / Gathering Ruin (Recharge 5-6): Gorrak begins gathering destructive power, its whole frame tensing. At the end of its next turn, after it has moved, the power erupts. *Dexterity Saving Throw:* DC 16, each creature in a 20-foot Emanation originating from Gorrak at that moment. *Failure:* 32 (5d12) Piercing damage. *Success:* Half damage.
      [high untrackable] The charge state is never tied to an action cost or to the hyena ask it was written for, and 'after it has moved' implies a required movement the GM must remember across a whole round. — Make the charge an action that creates a trackable pending condition resolving at the start of Gorrak's next turn
  G22 Scroll-Fed Familiar / Fifty-Year Purging (Recharge 5-6): The scroll-fed familiar begins gathering destructive power, its whole frame tensing. At the end of its next turn, after it has moved, the power erupts. *Dexterity Saving Throw:* DC 15, each creature in a 20-foot Emanation originating from the scroll-fed familiar at that moment. *Failure:* 24 (7d6) Force damage. *Success:* Half d
      [medium undelivered] The name and the GM's brief promise released spell energy from eaten scrolls, but the text delivers a generic delayed Force burst with no spell-scroll or purging content. — Make the eruption express the consumed scrolls — e.g. describe spell-script/flash and have the damage type or wording carry the
      [medium untrackable] The eruption point is defined as the familiar's space at end of next turn; the creature must move over a full round of combat, and 'after it has moved' forces the GM to track whether a move occurred, so the GM cannot resolve the row in time. — Anchor the area to a fixed, observable moment (start/end

### snare — drawn 2, flagged 2
TEMPLATE: Dexterity Saving Throw: DC {dc}, one Large or smaller creature the creature can see within 60 feet. Failure: The target is caught in {restraint} and has the Restrained condition until the {restraint} is destroyed (AC 10; HP 10; Vulnerability to {r_vuln} damage; Immunity to Poison and Psychic damage).
  G03 Yx'theral / Web Snare (Recharge 5-6): *Dexterity Saving Throw*: DC 15, one Huge or smaller creature Yx'theral can see within 60 feet. *Failure:* The target is caught in web and has the Restrained condition until the web is destroyed (AC 12; HP 15; Vulnerability to Fire damage; Immunity to Poison and Psychic damage).
      [medium open_ended] The Restrained condition is applied with no escape DC or repeat save; the only listed exit is destroying the web, but nothing defines whether the caught creature or only other creatures can attack the web, leaving the restrained target with no rules-legal action to free itself. — Add an escape claus
  G04 Tobias Crane / Snare Line (Recharge 5-6): *Dexterity Saving Throw*: DC 13, one Large or smaller creature Tobias can see within 60 feet. *Failure:* The target is caught in snare line and has the Restrained condition until the snare line is destroyed (AC 10; HP 10; Vulnerability to Slashing damage; Immunity to Poison and Psychic damage).
      [medium wording] The failure clause is ungrammatical ("caught in snare line") and the snare line object is never given a location or established in the space, leaving the GM unsure where the destructible object sits relative to the restrained target. — Phrase the failure as the target being caught in a snare line an

### faultless-tracker — drawn 2, flagged 2
TEMPLATE: The creature knows the direction and distance to any creature it has damaged within the last 24 hours, as long as the two of them are on the same plane of existence.
  G04 Tobias Crane / Marked Quarry: Tobias knows the direction and distance to any creature it has damaged within the last 24 hours, as long as the two of them are on the same plane of existence.
      [high untrackable] The tracker requires knowing which creatures Tobias damaged up to 24 hours ago — history the GM cannot reconstruct mid-combat and that nothing on the sheet records. — Key the tracking to a creature currently bearing a mark the attack applies on hit, or otherwise record the damaged target at the mome
  C04 Passing Bell Ringer / Death-Bell Toll: The bell ringer knows the direction and distance to any creature it has damaged within the last 24 hours, as long as the two of them are on the same plane of existence.
      [high untrackable] The trait's tracking window reaches back 24 hours, longer than a turn, so the GM cannot check which creatures it has damaged without an off-sheet log the block gives no way to keep. — Tie the tracked set to something the table can verify this round, or supply a means of recording marked creatures. (

### herd — drawn 2, flagged 2
TEMPLATE: Wisdom Saving Throw: DC {dc}, each creature of the creature's choice in a 30-foot Emanation originating from the creature. Failure: {burst} {damage_type} damage, and the target immediately moves up to half its Speed in a direction of the creature's choice, using the safest available route.
  G18 Scarred Rook / Driving Bellow: *Dexterity Saving Throw:* DC 12, each creature of the rook's choice in a 30-foot Emanation originating from the rook. *Failure:* 3 (1d6) Piercing damage, and the target immediately moves up to half its Speed in a direction of the rook's choice, using the safest available route.
      [medium other] The forced movement is presented as an immediate repositioning, but no escape, save, or counterplay is written for the movement itself beyond the initial save — and the 'safest available route' leaves the GM parsing route safety mid-turn. — State the movement as ordinary forced movement to a stated 
  G34 Bone-Quiver Captain / Quiver Command: *Dexterity Saving Throw:* DC 12, each creature of the captain's choice in a 30-foot Emanation originating from the captain. *Failure:* 4 (1d8) Necrotic damage, and the target immediately moves up to half its Speed in a direction of the captain's choice, using the safest available route.
      [medium other] The effect targets every creature the captain chooses in a self-centered Emanation, which includes its own skeleton allies, yet the fiction of a quiver command implies it marshals its archers rather than flinging friend and foe alike; as written the row reads as a burst, not a command. — Rework the 

### bloodied-fury — drawn 2, flagged 1
TEMPLATE: While Bloodied, the creature has Advantage on attack rolls.
  G39 Crown-Swallower Toad / Bloodied Fury: While Bloodied, the toad has Advantage on attack rolls.
      [medium undelivered] The row was written to express a royal bog-tyrant dominance, but the mechanics are a generic self-buff that would read identically on any brute and does not carry that fiction. — Recast the trigger/effect so the dominance shows in how it treats other creatures rather than only its own attack rolls. 

### terror-pulse — drawn 2, flagged 2
TEMPLATE: Wisdom Saving Throw: DC {dc}, each creature of the creature's choice in a 30-foot Emanation originating from the creature that can see or hear it. Failure: The target has the Frightened condition {duration}. Success: The target is immune to this creature's terror for 24 hours.
  C09 Stone Golem / Weeping Visage: *Wisdom Saving Throw:* DC 17, each creature of the golem's choice in a 30-foot Emanation originating from the golem that can see or hear it. *Failure:* The target has the Frightened condition until the end of its next turn. *Success:* The target is immune to this creature's terror for 24 hours.
      [medium weak] The signature 'weeping saint' terror is a single round of Frightened with no damage, on a creature that already has better options every turn, so the row is a dead payload relative to the fiction promising a dread visage. — Give the fear real teeth — a longer or escalating fear, or an additional pen
      [low open_ended] On a failure the Frightened condition ends at the end of the target's next turn with no repeated save, so the target has no agency over a state imposed on it beyond waiting one round. — Add a repeat save or a clear end condition tied to the target's own action so failure carries an escape the player
  C37 Meshrin / Frightening Roar: *Wisdom Saving Throw:* DC 15, each creature of Meshrin's choice in a 30-foot Emanation originating from Meshrin that can see or hear it. *Failure:* The target has the Frightened condition until the end of its next turn. *Success:* The target is immune to this creature's terror for 24 hours.
      [medium dead_reference] The success clause refers to 'this creature's terror' rather than naming the entry, and 'this creature' is a generic catalog referent that does not match Meshrin by name, so the effect being made immune is only inferable. — Name the ability directly in the success line so the immunity has an unambig

### fear-aura — drawn 2, flagged 1
TEMPLATE: The creature emanates an aura in a 20-foot Emanation while it doesn't have the Incapacitated condition. Wisdom Saving Throw: DC {dc}, any enemy that starts its turn in the aura. Failure: The target has the Frightened condition {duration}. Success: The target is immune to this creature's aura for 24 hours.
  C34 Krennik Skullstandard / Fear Aura: Krennik emanates an aura in a 20-foot Emanation while it doesn't have the Incapacitated condition. *Wisdom Saving Throw*: DC 13, any enemy that starts its turn in the aura. *Failure:* The target has the Frightened condition until the start of its next turn. *Success:* The target is immune to this creature's aura for 24 hours.
      [medium untrackable] The Fear Aura's area is stated as an Emanation centered on Krennik, but nothing in the block places, anchors, or moves the aura, so a GM cannot adjudicate where it applies at a table. — State the aura's origin explicitly as a 20-foot Emanation originating from Krennik itself. (about: "Krennik emanat

### curse-debt — drawn 2, flagged 2
TEMPLATE: Charisma Saving Throw: DC {dc}, one creature within 60 feet. Failure: {burst} {damage_type} damage, and the target is cursed. While cursed, {curse_effect}.
  C17 Pit Fiend / Abyssal Ash Brand: *Charisma Saving Throw:* DC 21, one creature within 60 feet. *Failure:* 28 (8d6) Fire damage, and the target is cursed. While cursed, the target can't regain Hit Points.
      [high open_ended] The curse has no duration, no escape, and no end condition beyond the creature's death, so a Charisma save failure permanently denies healing with no rules-legal path out. — Give the curse a fixed duration or a repeat save to end it. (about: "While cursed, the target can't regain Hit Points.")
  C26 Mire Huldra / Fen Curse: *Charisma Saving Throw:* DC 14, one creature within 60 feet. *Failure:* 17 (5d6) Necrotic damage, and the target is cursed. While cursed, the target can't regain Hit Points.
      [high open_ended] The cursed state has no duration, repeat save, or removal clause, so it never ends by any rules-legal path. — Give the curse a stated end condition — a duration, a repeat save at the end of each turn, or an explicit removal clause. (about: "While cursed, the target can't regain Hit Points.")

### execute — drawn 1, flagged 1
TEMPLATE: {save_stat} Saving Throw: DC {dc}, one creature the creature can see within 60 feet. Failure: If the target has 20 Hit Points or fewer, it has the Unconscious condition for 1 hour, until it takes damage, or until a creature within 5 feet of it takes an action to wake it. Otherwise, it takes {avg} ({dice}) {damage_type} damage.
  G05 Butcher of Karrow / Cult's Favor (Recharge 5-6): *Dexterity Saving Throw*: DC 14, one Bloodied creature the butcher can see within 60 feet. *Failure:* If the target has 13 Hit Points or fewer, it drops to 0 Hit Points. Otherwise, it takes 13 (3d8) Bludgeoning damage. *Success:* Half damage only.
      [high dead_reference] The targeting clause names Bloodied, but nothing on the sheet defines the Bloodied status or makes it otherwise referenced, leaving the GM a condition with no in-block rules or exit. — Define Bloodied in terms of a HP threshold the block states (e.g., targets at half HP or fewer), or remove the Bloo
      [medium open_ended] Dropping a creature to 0 HP from a single saving throw with no follow-up state is effectively a removal effect that the target cannot respond to; the only out is the one-time save, and there is no stabilization or escape clause afterward. — Either make the drop-to-0 conditional on a failed save with

### trample — drawn 1, flagged 1
TEMPLATE: The creature moves up to its Speed without provoking Opportunity Attacks and can move through the spaces of Medium or smaller creatures. Each creature whose space it enters is targeted once by the following effect. Strength Saving Throw: DC {dc}. Failure: {avg} ({dice}) {damage_type} damage, and the target has the Prone condition.
  G12 Ogre / Trample (Recharge 5-6): The ogre moves up to its Speed without provoking Opportunity Attacks and can move through the spaces of Medium or smaller creatures. Each creature whose space it enters is targeted once by the following effect. *Dexterity Saving Throw*: DC 13. *Failure:* 27 (6d8) Bludgeoning damage, and the target has the Prone condition.
      [medium other] The row has the ogre barrel through creature-occupied spaces and deals damage to everything it enters, which is a swarm-occupancy mechanic on a creature that cannot occupy other creatures' spaces. — Rewrite movement so the ogre passes through or runs past targets without sharing their space, or rest

### bloodied-burst — drawn 1, flagged 1
TEMPLATE: The first time the creature is Bloodied in a fight, it releases a burst. Constitution Saving Throw: DC {dc}, each creature in a 15-foot Emanation originating from the creature. Failure: {avg_half} ({dice_half}) {damage_type} damage, and the target has the {condition_minor} condition until the end of its next turn.
  G13 Cinder Perch Spider / Cinder Spit: The first time the perch spider is Bloodied in a fight, it releases a burst. *Constitution Saving Throw*: DC 13, each creature in a 15-foot Emanation originating from the perch spider. *Failure:* 6 (1d12) Fire damage, and the target has the Blinded condition until the end of its next turn.
      [high undelivered] The trait is written for a fire-spitting mouth attack but delivers an omnidirectional Bloodied-triggered burst with no spit, range weapon analogy, or mouth framing, so the ability contradicts its own name and the creature's 'spits fire instead of webs' concept. — Rewrite the trigger and delivery so 

### spew — drawn 1, flagged 1
TEMPLATE: Constitution Saving Throw: DC {dc}, {target}. Failure: {avg} ({dice}) {damage_type} damage, and the target has the Poisoned condition until the end of its next turn. Success: Half damage only.
  G13 Cinder Perch Spider / Cinder Spittle (1/Day): *Constitution Saving Throw*: DC 13, each creature in a 15-foot Cone. *Failure:* 11 (2d10) Fire damage, and the target has the Poisoned condition until the end of its next turn. *Success:* Half damage only.
      [high other] A fire-spit ability should not impose Poisoned; the condition is a leftover web/venom rider with no shared physical cause with the Fire damage, and it is redundant against a fire-spitter's identity. — Replace the Poisoned rider with a condition that fits burning/spitting (e.g., Blinded from ash or a

### composed:zone:damage — drawn 1, flagged 1
TEMPLATE: (no such template: composed or retired)
  G14 Mimic / Acidic Gullet: At the end of each of the mimic's turns, each creature in a 5-foot Emanation originating from the mimic takes 7 (2d6) Acid damage.
      [medium undelivered] A 5-foot emanation from a Medium creature hits only creatures sharing its own space or adjacent to it, so the gullet never meaningfully distinguishes an interior (swallowed) creature from an exterior one, and it makes the swallow's own 4d6-per-turn payload redundant with a second free damage tick. —

### bound — drawn 1, flagged 1
TEMPLATE: The creature is bound to {anchor}. It can't willingly move more than 120 feet from {anchor}, and it always knows the direction and distance to {anchor}.
  G19 Warden Halvek / Bound: Halvek is bound to the lighthouse prison. It can't willingly move more than 120 feet from the lighthouse prison, and it always knows the direction and distance to the lighthouse prison.
      [medium open_ended] The bound creature has no written consequence or state change for being forced or teleported beyond the limit, leaving the GM to improvise what the binding does when the players drag, shove, or banish it. — State what happens the moment Halvek is moved beyond the bound distance (e.g., Halvek is pull

### second-wind — drawn 1, flagged 1
TEMPLATE: The creature regains {avg} ({dice}) Hit Points.
  G25 Grumm / Totem of Striking (2/Day): Grumm regains 19 (3d12) Hit Points.
      [high undelivered] The row was written for the GM's ask of a totem granting allies +2 to hit within 30 ft, but the text heals Grumm himself and never creates a totem or buffs allies. — Rewrite as an ally-buffing totem effect: place a totem within range that grants nearby allies a bonus to attack rolls. (about: "Grumm 
      [medium other] Grumm already has Regeneration regaining 15 HP each turn, so a 2/day self-heal duplicates the chassis's existing recovery and is redundant at the table. — Trim the self-heal and route the bonus action into the ally-facing totem the GM asked for. (about: "Grumm regains 19 (3d12) Hit Points.")

### hook-drag — drawn 1, flagged 1
TEMPLATE: Strength Saving Throw: DC {dc}, one creature within 30 feet. Failure: The target is pulled up to 20 feet straight toward the creature by {hook} and has the Grappled condition (escape DC {dc}).
  G26 Bleeding Cuttings Vine / Hooked Tendril: *Strength Saving Throw:* DC 13, one creature within 30 feet. *Failure:* The target is pulled up to 20 feet straight toward the vine by hooked tendril and has the Grappled condition (escape DC 14).
      [medium other] This is our catalog row and it imposes the Grappled condition here but never states the Restrained rider the vine's other grapple carries, so a target hooked and dragged at range sits in an inconsistent state compared to Thorned Tendril's grapple with no in-row statement of which restriction applies

### relentless-pursuit — drawn 1, flagged 1
TEMPLATE: While the creature is moving toward a creature it has damaged within the last 24 hours, the creature's Speed can't be reduced and Difficult Terrain doesn't cost it extra movement.
  G27 Oathfallen Reeve / Grave-Cold Charge: While the reeve is moving toward a creature it has damaged within the last 24 hours, the reeve's Speed can't be reduced and Difficult Terrain doesn't cost it extra movement.
      [high untrackable] The trigger requires the GM to track which creatures the reeve damaged over the previous 24 hours and which way the reeve is currently moving relative to them — state the block gives no way to record or verify at the table. — Replace the damage-history and facing-dependent trigger with a self-contai
      [high undelivered] The GM asked for a lance charge that deals extra 3d8, but this trait delivers only movement-mode immunities and no charge payload — the extra damage lives nowhere in the block. — Give the charge an actual attack payoff (extra damage or a rider on a charge) rather than only movement riders. (about: "

### death-burst — drawn 1, flagged 1
TEMPLATE: The creature explodes when it dies. Dexterity Saving Throw: DC {dc}, each creature in a 10-foot Emanation originating from the creature. Failure: {avg_half} ({dice_half}) {damage_type} damage. Success: Half damage.
  G29 Cinder Crucible Golem / Death Burst: The crucible golem explodes when it dies. *Dexterity Saving Throw*: DC 14, each creature in a 10-foot Emanation originating from the crucible golem. *Failure:* 9 (2d8) Fire damage. *Success:* Half damage.
      [high undelivered] The GM explicitly asked for a 30-foot, 6d6 explosion on death, and the assembled Death Burst delivers a 10-foot emanation for a meager 2d8 — the death explosion the creature is named and built around barely threatens anyone. — Rebuild the row to the requested 30-foot emanation and 6d6 Fire payload w

### earth-glide — drawn 1, flagged 1
TEMPLATE: The creature can burrow through nonmagical, unworked earth and stone. While doing so, the creature doesn't disturb the material it moves through. — may ALSO take ONE augmentation, or none: "terrain_boon" (then fill {terrain}) or "squeeze" (nothing to fill) or "own_medium_sight" (then fill {sense_target})
  G36 Dune Maw / Sand Glide: The dune maw can burrow through nonmagical, unworked earth and stone. While doing so, the dune maw doesn't disturb the material it moves through. The dune maw can pinpoint the location of loose sand and open air within 60 feet of itself.
      [medium open_ended] Pinpointing loose sand and open air is a sensory ability with no stated action cost, range basis, or use, and nothing in the block creates an effect that depends on knowing where sand or air is; the GM has no call to make with it. — Either fold this into the existing senses line as a defined sense, 
      [medium undelivered] The trait's name promises gliding through sand/dunes and its donor claim is a buried ambush, but the rules let it tunnel through unworked stone and never give any concealment, surprise, or hidden-position benefit — it is a plain burrow speed with flavor, not a sand ambush. — Add an ambush-facing cla

### interpose — drawn 1, flagged 1
TEMPLATE: Trigger: A creature within 5 feet of the creature that it guards is hit by an attack roll. Response: The attack hits the creature instead, and the creature has Resistance to the attack's damage.
  C25 Oathbound Bulwark / Interpose: *Trigger:* A creature within 5 feet of the bulwark that it guards is hit by an attack roll. *Response:* The attack hits the bulwark instead, and the bulwark has Resistance to the attack's damage.
      [high dead_reference] The trigger references a creature 'that it guards', but nothing on the sheet establishes which creatures it guards or how guarding is chosen, so the reaction can never fire deterministically. — Tie the trigger to the Ward Bond target (or add a guarding designation) so the protected creature is defin

### composed:zone:condition:poisoned — drawn 1, flagged 1
TEMPLATE: (no such template: composed or retired)
  C26 Mire Huldra / Cursed Wake: *Constitution Saving Throw*: DC 14, any creature that starts its turn in a 10-foot Emanation originating from the huldra. *Failure:* The target has the Poisoned condition until the start of its next turn. *Success:* The target is immune to this creature's aura for 24 hours.
      [medium other] The aura's affected area is stated but the trigger is a turn-start check with no clause for whether the huldra or allies are excluded, and the trait has no passive always-on framing that tells the GM when the emanation exists. — State plainly that the emanation is always active and whether the huldr
```
