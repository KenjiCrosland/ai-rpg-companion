# Probe: picking a template from the GM's own words, before anything is invented

Fable, 3 December 2026. Evidence for
`plans/HANDOFF-typed-requests-pick-from-the-catalog-2026-12-03.md`.
Scripts: `scripts/probe-pick-first.mjs` (probe 1), `scripts/probe-fit-of-one.mjs` (probe 2).
Both are live calls to the same model the engine uses. The classing of answers as right or
wrong is **Fable's own reading**; the raw answers are at the end.

## What was asked

Today the engine invents an ability first and asks afterwards whether a catalog template matches
it. The live twelve of 3 December showed two faults in that order: the template list is chosen
from labels on the invention, so the right template is sometimes never offered; and the invention
grows extras, so the right template is declined.

**Probe 1** asks the other way round. One call per sheet. It is shown the GM's text, the rows the
body already has, the requests **exactly as the engine lists them for the invent step** (the trace
line "open asks handed to the idea call"), and every template in the catalog at that CR with its
fixed text. No invented idea. For each request it names a template and says exact, partial or
none. 52 sheets (both forties and the twelve), 84 requests, two rolls each, 104 calls, no errors.

**Probe 2** tests the second half of the design: the engine's existing template step, given the
GM's request in place of the invented idea and a list of just the one template probe 1 named.
It uses the real recorded prompt of that sheet with those two parts swapped. Six requests, three
rolls each.

## Probe 1: what it named

| | Both forties (70 requests) | The twelve (14) |
|---|---|---|
| The same template both rolls, called exact | 7 | 3 |
| The same template both rolls, at least one roll partial | 9 | 7 |
| Rolls differ, one of them exact | 1 | 1 |
| Rolls differ, neither exact | 16 | 1 |
| No template, both rolls | 37 | 2 |

**It almost never forces a fit.** 37 of 70 requests on the forties got "none" on both rolls, and
they are the requests the catalog has nothing for (a pet that fights, stealing and running, three
phases, drowning) or that are not abilities at all. Only "exact" would be acted on.

**The 10 requests called exact on both rolls:**

| Sheet | The GM typed | Template | Today | Fable's read |
|---|---|---|---|---|
| GM s19 | bound to the place and can't leave | bound | catalog: bound | same row as today |
| GM s20 | lures people into the water | lure | catalog: lure | same |
| Canary s03 | has learned to climb | spider-climb | catalog: spider-climb | same |
| Twelve 02 | lures travellers off the path | lure | catalog: lure | same |
| GM s22 | teleports short distances | blink | **no row at all** | right; a gain |
| GM s26 | pulls 10 ft | hook-rider | a 20-foot pull action, not credited | right; a gain |
| GM s27 | frightens with a look | gaze-aura | freehand bonus action | right (gaze-single is closer) |
| GM s21 | scary when he's low on health | bloodied-fury | freehand "+4d6 on every attack while Bloodied" | arguable: Advantage while Bloodied, not fear |
| Twelve 08 | charges up for a turn | wind-up | freehand trait | right; the template was never offered today |
| Twelve 11 | takes blows meant for the one beside him | interpose | freehand, flagged a mismatch | right; never offered today |

**Called exact on one roll only, and wrong or doubtful:** "casts random spells when it attacks" as
random-ray (a separate recharge action, not a rider on attacks); "reaction to parry" as riposte
(riposte strikes back, it does not block; print's Parry is the row). These are why one judge is
not enough.

**What it does not find.** Twelve 12, "steps in front of its master", was called partial for
interpose on both rolls ("it doesn't step in"). Twelve 07 and 10 are fair misses.

**Size, plainly.** On the two forties this would move about four requests onto a catalog row, two
of which have no row today. The catalog as it stands holds a template for roughly one request in
eight. The value of picking first grows with the catalog; without it, a new template is passed
over (5 of 12 lines written toward a template missed it on 3 December).

## Probe 2: does the existing template step accept the pick?

| Request | Template | Accepted (of 3) | When it declined, why |
|---|---|---|---|
| teleports short distances | blink | 3 | |
| frightens with a look | gaze-aura | 2 | "a single-target gaze, not an aura" |
| reaction to parry | riposte | 2 | "a defensive reaction that reduces the damage" |
| scary when he's low on health | bloodied-fury | 2 of 6 (run twice) | "extra damage or a free attack, not only Advantage" |
| pulls 10 ft | hook-rider | 1 | see the fault below |
| casts random spells when it attacks | random-ray | **0** | "a random effect off its own attacks, not three fixed rays" |

- **The second judge does real work.** It refused the worst pick (random-ray) three times in three
  and the clean pick (blink) never.
- **It is stricter than the first.** A request that is half-answered tends to be declined. That is
  the right direction for "nothing is forced", and a declined pick costs nothing: the sheet falls
  back to exactly what it does today.
- **It returns the row's name and its fills,** which the pick call does not, so the template step
  is needed anyway.
- **A fault in this probe, stated.** The recorded prompt carries a block, "what the engine has
  already classified", that belongs to the seat the prompt was recorded for. On GM s26 that block
  said "grapple", and two of the three declines for hook-rider read as answers to it. In a build
  the block is the picked request's own. So hook-rider's 1 of 3 is an under-count, and none of
  these six numbers is a rate: three rolls each.

## What the catalog offers when the GM asked

`templatesFor` with `gmAsked: true` and no section or trigger returns 104 to 109 of the 114
templates, depending on the body. That is the list the pick call should be shown: it already
exists. Three templates are also held back by `requires_style`: ward-retaliation and interpose
(warden), volley-order (leader). Interpose's text no longer names "a creature that it guards", so
its gate no longer protects anything in the text; ward-retaliation's text still does.

## Where the four forties picks would land

Read off the trace of each sheet (replay of 3 December):

| Sheet | Request | Seats today | The pick lands |
|---|---|---|---|
| GM s26 | pulls 10 ft | the action seat is anchored to this request | in that seat |
| GM s27 | frightens with a look | the action seat is anchored to this request | in that seat |
| GM s21 | scary when low on health | no seat anchored to it; the trait seat is unanchored | in the trait seat |
| GM s22 | teleports short distances | no seat anchored to it; the trait seat is unanchored | in the trait seat |

On GM s21 and s22 the unanchored trait idea was in fact about the request (a Bloodied trait; a
reaction "when it teleports", on a sheet with no teleport). The invent step did not say so.

## Raw: probe 1, per request

Class letter, sheet, request, the two rolls, what answers it today, and what the first roll said
was missing.

```
A exact, same template twice: 10
B same template twice, not both exact: 16
C rolls differ, one exact: 2
D none twice: 39
E rolls differ, neither exact: 17
A gm40/19              "Now he's bound to the place and can't leave"               bound(exact) | bound(exact)                               now: answered — catalog:bound (Bound)
A gm40/20              "Lures people into the water"                               lure(exact) | lure(exact)                                 now: answered — catalog:lure (Beloved's Face)
A gm40/21              "I want him to feel scary when he's low on health"          bloodied-fury(exact) | bloodied-fury(exact)               now: answered — one-row writer (Snarling Commands)
A gm40/22              "Teleports short distances"                                 blink(exact) | blink(exact)                               now: open [never-written]
A gm40/26              "pulls 10 ft"                                               hook-rider(exact) | hook-rider(exact)                     now: open [never-written]
A gm40/27              "frightens with a look"                                     gaze-aura(exact) | gaze-aura(exact)                       now: answered — one-row writer (Dead Man's Oath)
A sweep/03             "has learned to climb"                                      spider-climb(exact) | spider-climb(exact)                 now: answered — catalog:spider-climb (Spider Climb)
A template-twelve/02   "lures travellers off the path"                             lure(exact) | lure(exact)                                 now: answered — catalog:lure (Marshlight Lure)
A template-twelve/08   "charges up for a turn"                                     wind-up(exact) | wind-up(exact)                           now: answered — one-row writer (Furnace Charge)
A template-twelve/11   "takes blows meant for the one beside him"                  interpose(exact) | interpose(exact)                       now: mismatch — one-row writer (Shield the Beside)
B gm40/20              "Charm"                                                     lure(exact) | lure(partial)                               now: answered — catalog:lure (Beloved's Face)
B gm40/20              "takes the shape of whoever the victim misses most"         false-appearance(partial) | false-appearance(partial)     now: answered — catch-up (The Face They Miss)  ⟂ takes on a victim's lost loved one's actual appearance, not a static disguise while motion
B gm40/22              "casts random spells when it attacks"                       random-ray(partial) | random-ray(exact)                   now: mismatch — catch-up (Scattershot Cantrips)  ⟂ spells are cast specifically when it attacks (a rider on its attacks), not as a separate R
B gm40/24              "cone of cold breath recharge 5-6"                          spew(partial) | spew(partial)                             now: answered — body (Cone of Cold)  ⟂ spew's fixed text always adds the Poisoned condition on a failed save, which an ice breath
B gm40/24              "slows on hit"                                              slow-bolt(partial) | slow-bolt(partial)                   now: open [never-written]  ⟂ it's a separate save-based action, not an effect riding on the Slam hit
B gm40/31              "invisible hunter with a shoulder cannon"                   self-invisibility(partial) | self-invisibility(partial)   now: answered — body (Force Cannon)  ⟂ shoulder cannon is a weapon presented as part of the hunter identity, not a spell-like 1/d
B sweep/12             "commands lesser swarms"                                    volley-order(partial) | volley-order(partial)             now: answered — one-row writer (Plague Herald's Command)  ⟂ commands swarms, but the template lets allies make ranged attack rolls, not command lesser
B sweep/24             "It fights by pinning prey with two arms"                   snatch(partial) | snatch(partial)                         now: mismatch — one-row writer (Spitting Maw)  ⟂ pinning prey with two arms is grappled-and-carried, not pinned in place; no second-arm car
B sweep/24             "a shell that sheds acid"                                   heated-body(partial) | heated-body(partial)               now: mismatch — catch-up (Caustic Carapace)  ⟂ acid sheds on anything touching or striking it, but not a passive dripping shell; no acid 
B template-twelve/01   "a siren whose song pulls sailors toward the rocks"         lure(partial) | lure(partial)                             now: answered — catalog:lure (Drag the Verse)  ⟂ pulls targets toward the siren's song, not physically dragging them toward rocks; doesn't 
B template-twelve/03   "calls men into the water"                                  lure(partial) | lure(exact)                               now: answered — catalog:lure (River's Call)  ⟂ lure does the charming compulsion, but the sheet has no river-voice source or water theme;
B template-twelve/04   "always finds whoever he has wounded"                       faultless-tracker(partial) | faultless-tracker(partial)   now: answered — catalog:focus (Sanguine Quarry)  ⟂ only tracks a creature it damaged while they remain on the same plane; doesn't guarantee f
B template-twelve/05   "never loses a blood trail"                                 faultless-tracker(partial) | faultless-tracker(partial)   now: answered — catalog:faultless-tracker (Mark Quarry)  ⟂ tracks a damaged creature as quarry; doesn't specifically mean following a blood trail
B template-twelve/07   "ignores rough ground when it charges the weakest foe"      relentless-pursuit(partial) | relentless-pursuit(partial) now: answered — one-row writer (Unbroken Shove)  ⟂ relentless-pursuit only ignores Difficult Terrain while moving toward a Bloodied creature,
B template-twelve/09   "gathers lightning before it lets go"                       wind-up(partial) | wind-up(exact)                         now: answered — catalog:wind-up (Shattering Discharge)  ⟂ the sheet already deals lightning damage; the request only implies a charge-up, and wind-u
B template-twelve/12   "steps in front of its master"                              interpose(partial) | interpose(partial)                   now: answered — one-row writer (Warding Interposition)  ⟂ interpose only redirects one attack on an adjacent ally as a Reaction; it doesn't step in 
C gm40/27              "reaction to parry"                                         riposte(exact) | none                                     now: open [never-written]
C template-twelve/08   "bursts with force"                                         wind-up(exact) | none                                     now: answered — body (Force Detonation)
D gm40/05              "heals when he kills"                                       none | none                                               now: mismatch — body (Regeneration)  ⟂ no template heals the creature when it kills; life-drain and drain work in the opposite di
D gm40/06              "steals one thing and runs"                                 none | none                                               now: answered — one-row writer (Pilfer)  ⟂ no template lets a creature steal an object and flee; Pilfer already covers the theft on t
D gm40/13              "spits fire instead of webs"                                none | none                                               now: answered — catalog:spew (Cinder Spittle)  ⟂ a ranged fire attack that replaces web-spinning; no template spits fire or webs
D gm40/16              "they fight for it"                                         none | none                                               now: answered — one-row writer (Drowned Dead)  ⟂ skeletons inside the cube fighting for it; no template animates swallowed remains as allie
D gm40/17              "breath is necrotic"                                        none | none                                               now: answered — print (Necrotic Breath)  ⟂ changing the dragon's breath weapon damage type to necrotic; no template alters an existin
D gm40/18              "should not kill them"                                      none | none                                               now: mismatch — catalog:herd (Driving Bellow)  ⟂ a nonlethal/down-not-dead safeguard so the monster can't kill level 1 players; no template
D gm40/19              "The players need to get past him"                          none | none                                               now: not_a_row  ⟂ non-combat goal of getting past a guard; no template does that
D gm40/20              "drowning"                                                  none | none                                               now: open [not-reached]  ⟂ no drowning or suffocation/water effect; pull or swallow templates don't drown
D gm40/20              "turns to mist when hurt"                                   none | none                                               now: not_a_row  ⟂ no mist/shape-shift escape when damaged; shell-withdraw is not mist
D gm40/21              "Has a pet hyena that fights next to him"                   none | none                                               now: answered — one-row writer (Snarling Commands)  ⟂ a companion creature (pet hyena) that joins the fight; no template adds an ally
D gm40/22              "but it's been eating spell scrolls for 50 years"           none | none                                               now: answered — catalog:wind-up (Fifty-Year Purging)  ⟂ background lore about eating spell scrolls; no template gives the creature a spell-scroll 
D gm40/23              "Has a crew"                                                none | none                                               now: not_a_row  ⟂ no template represents having a separate crew; crew is statted separately anyway
D gm40/23              "swings on ropes"                                           none | none                                               now: answered — catch-up (Rope Swing)  ⟂ no template grants rope-swinging movement or terrain use
D gm40/28              "can reroll one attack against her per round"               none | none                                               now: mismatch — catch-up (Capricious Evasion)  ⟂ reaction to reroll an attack against her per round; closest templates are Disadvantage/imp
D gm40/28              "casts hold person and mirror image"                        none | none                                               now: answered — print (Spellcasting)  ⟂ hold person and mirror image are not in any fixed template; the Spellcasting row already e
D gm40/28              "legendary actions: 3"                                      none | none                                               now: not_a_row  ⟂ no template grants legendary actions or a legendary action count
D gm40/30              "mounted"                                                   none | none                                               now: open [removed]  ⟂ being mounted on a wyvern has no template; no row grants a mount, its stinger, or riding
D gm40/31              "collects trophies"                                         none | none                                               now: not_a_row  ⟂ no template for collecting trophies or trophy-taking behavior
D gm40/32              "its a lake"                                                none | none                                               now: not_a_row  ⟂ a lake as the shark's environment/terrain — no template sets the creature's surroundings a
D gm40/32              "the shark is a ghost"                                      none | none                                               now: answered — catch-up (Spectral Predator)  ⟂ being a ghost (undead/incorporeal nature) — the sheet is already Undead and no template's 
D gm40/33              "only moves when nobody is looking at it"                   none | none                                               now: answered — one-row writer (Marble Stillness)  ⟂ No template restricts movement based on being observed; closest is false-appearance (motio
D gm40/37              "steals hats lol"                                           none | none                                               now: mismatch — one-row writer (Marked for Snatching)  ⟂ stealing a hat / taking an object from a target; no template removes a worn or carried ite
D sweep/04             "tolls for the dying"                                       none | none                                               now: answered — one-row writer (Knell of the Named Hour)  ⟂ a bell-tolling omen of death; no template tracks, marks, or announces imminent death
D sweep/05             "carries stolen voices"                                     none | none                                               now: answered — one-row writer (Howling Vortex)  ⟂ a cosmetic/flavor trait: the elemental carries stolen voices; no template does a flavor-on
D sweep/07             "Hydra — whose stumps smoke instead of regrowing"           none | none                                               now: mismatch — one-row writer (Choking Reek)  ⟂ Cosmetic detail that severed head stumps smoke rather than regenerating; no template offer
D sweep/12             "a plague-bearing archon of flies"                          none | none                                               now: open [claimed]  ⟂ the plague-bearing, fly-themed identity of the archon; no template grants a plague or fly 
D sweep/13             "swallowed a war-band's armoury"                            none | none                                               now: answered — catalog:swallow (Swallow)  ⟂ a name/flavor line about the worm having swallowed an armoury's worth of weapons; no templ
D sweep/14             "a glacier's heart given legs"                              none | none                                               now: not_a_row  ⟂ already answered by the sheet's body and limbs (Multiattack/Icehaul Limb); no template giv
D sweep/15             "Adult Red Dragon — blind in one eye from an old lanc"      none | none                                               now: answered — body (Sight Weakness)  ⟂ a cosmetic descriptive detail (blind in one eye) with no mechanical effect; no template ad
D sweep/16             "rules a city of forges"                                    none | none                                               now: not_a_row  ⟂ flavor/lore only — ruling a city of forges is not a mechanical ability any template provid
D sweep/17             "collects the oaths of dying knights"                       none | none                                               now: answered — catalog:curse-debt (Abyssal Ash Brand)  ⟂ flavor text about collecting oaths of dying knights; no template grants a lore/behavioral 
D sweep/23             "fights from a shield wall"                                 none | none                                               now: answered — one-row writer (Hold the Wall)  ⟂ no template gives a shield-wall fighting style or defensive formation bonus
D sweep/24             "carving with the others"                                   none | none                                               now: answered — one-row writer (Scythe)  ⟂ carving with the other arms while prey is pinned; Multiattack gives scythe attacks but no 
D sweep/29             "ring themselves over the dying"                            none | none                                               now: answered — one-row writer (The Last Note Is For You)  ⟂ a self-ringing bell swarm effect that rings over dying creatures (no template does anythin
D sweep/30             "digests reliquaries"                                       none | none                                               now: answered — one-row writer (Reliquary Spray)  ⟂ digesting reliquaries (objects/holy relics) as food; no template consumes objects, and the
D sweep/31             "a young storm drake whose breath is a rolling wall o"      none | none                                               now: not_a_row  ⟂ flavor description of a young storm drake with a thunderous breath; the sheet's Thunder Ro
D sweep/37             "Give him a frightening roar"                               none | none                                               now: answered — catalog:terror-pulse (Frightening Roar)  ⟂ The sheet's Multiattack row already lets Meshrin replace an attack with Frightening Roar, 
D template-twelve/10   "a furnace construct"                                       none | none                                               now: not_a_row  ⟂ no template creates a construct or furnace creature; creature type isn't an ability
D template-twelve/12   "a shield construct"                                        none | none                                               now: not_a_row  ⟂ a shield construct — no template defines what the creature is or its shield form; the clos
E gm40/19              "Fights with a ring of keys"                                throw-retrieve(partial) | none                            now: answered — print (Longsword)  ⟂ key ring used as a melee weapon; the template is a thrown ranged attack
E gm40/19              "If the lantern goes out he gets weaker"                    relic-object(partial) | none                              now: answered — catch-up (Lantern Unlit)  ⟂ lantern is a weakness object (extinguishing weakens him), not a healing relic
E gm40/19              "a lantern that shows the truth"                            truth-aura(partial) | reveal(partial)                     now: answered — one-row writer (Speak Your Name)  ⟂ tied to a lantern object that can be doused, rather than an always-on aura
E gm40/22              "Hates being looked at"                                     gaze-aura(partial) | phobia(partial)                      now: open [not-reached]  ⟂ the effect triggers only when it is looked at; the aura instead affects creatures that see
E gm40/24              "leaves difficult terrain"                                  aberrant-ground(partial) | none                           now: answered — one-row writer (Black Rime Wake)  ⟂ difficult terrain emanates from the creature constantly, not left where the breath lands
E gm40/26              "2d6 poison at start of turn"                               none | affliction(partial)                                now: mismatch — catch-up (Wrung Blood)  ⟂ no template deals poison damage at the start of the target's turn from a grapple/restraint
E gm40/26              "restrained while grappled"                                 none | snatch(partial)                                    now: open [never-written]  ⟂ no template ties Restrained to an existing grapple; snare/bolt-restrain impose Restrained 
E gm40/38              "lich-like"                                                 none | undead-fortitude(partial)                          now: not_a_row  ⟂ nothing on the sheet or list makes it lich-like beyond the undead label; spellcasting, res
E gm40/38              "not a lich"                                                none | sealed-body(partial)                               now: not_a_row  ⟂ no template asserts it is not a lich; that is a flavor/design statement, not a rules abili
E gm40/38              "three phases"                                              none | bloodied-burst(partial)                            now: open [never-written]  ⟂ no template creates encounter phases or staged boss forms
E sweep/08             "shoulders through walls"                                   none | pull-through(partial)                              now: answered — one-row writer (Breach Shove)  ⟂ no template lets the golem smash through or breach walls; Multiattack's Breach Shove doesn
E sweep/10             "sings in one voice"                                        none | mimicry(partial)                                   now: open [never-written]  ⟂ singing as a unified choir voice; no template covers a choral song or unified vocalization
E sweep/14             "trailing a wake of killing cold"                           energy-aura(partial) | none                               now: answered — one-row writer (Splintering Slick)  ⟂ trailing wake: aura is a 5-foot emanation, not a moving trail behind it; and the sheet alr
E sweep/20             "a leviathan of the trench whose song drowns fleets"        none | lure(partial)                                      now: answered — catalog:lure (Drowning Lure)  ⟂ This is a flavor description of the monster's identity and theme, not a mechanical ability
E sweep/23             "never breaks ranks"                                        guarded-stance(partial) | none                            now: answered — one-row writer (Hold the Wall)  ⟂ guarded-stance only gives disadvantage on melee attacks while not Bloodied; it doesn't rep
E sweep/26             "curses trespassers"                                        curse-debt(partial) | aggro-curse(partial)                now: answered — catalog:curse-debt (Fen Curse)  ⟂ template is a single-target damage-plus-debuff curse, not a lasting curse on trespassers; 
E template-twelve/10   "builds pressure and vents it"                              bloodied-burst(partial) | wind-up(partial)                now: open [claimed]  ⟂ pressure build-up and venting as a deliberate release is not covered; a one-time burst whe
```
