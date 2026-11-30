# Probes: the pick before the invention, and the trait slot that is never tied to a request

Fable, 4 December 2026. Evidence for
`plans/HANDOFF-the-pick-comes-before-the-invention-2026-12-04.md`.
Scripts: `scripts/probe-idea-forms.mjs` (sections 1 and 2), `scripts/measure-pick-menu.mjs`
(section 3). The probes are live calls to the engine's model, made on the **real recorded prompts**
of both forties with only the named lines edited. Whether an answer is good is **Fable's reading**;
the raw answers are at the end.

## 1. The trait slot is never tied to a typed request

The invent call fills two slots, an action and a trait. Its instructions say "clause is REQUIRED on
every idea". Its reply format asks the action idea for the number of the request it answers and
has no such field on the trait idea.

| On the 41 recorded sheets with a typed request | |
|---|---|
| Action ideas tied to a request | 41 of 41 |
| Trait ideas carrying the field at all | **0 of 41** |
| Sheets with two or more requests | 16 |

The engine already reads the field on a trait (`parseIdeas`). So on those 16 sheets the second
request can never get a slot from the invent step, and the trait slot rolls a surprise.

**The probe:** the same field added to the trait's reply format, nothing else changed, on the 16
sheets, two rolls each (32 calls, no errors).

| | Rolls |
|---|---|
| Trait tied to a request | **32 of 32** |
| …to a different request than the action | 29 |
| …to the same request as the action | 3 |

Requests the trait took that are open or mismatched today: "turns to mist when hurt", "2d6 poison
at start of turn", "a shell that sheds acid", "leaves difficult terrain", "I want him to feel
scary when he's low on health", "a lantern that shows the truth". It also took phrases that are
not abilities ("not a lich", "its a lake", "a glacier's heart given legs"), because the list it is
handed contains them.

**This is not in the work order.** Adding the field changes the invent prompt on all 41 sheets, so
41 sheets re-roll from that call on. It is its own round, with its own reading. It is the larger
find of the two.

## 2. Told a slot is taken, the invent call fills only the other

For the work order. Three real sheets, the invent prompt edited as the build would: the picked
request withheld from the numbered list, the picked row shown on the sheet, only the free slot
asked for, and (when the action slot is taken) the trait's reply carrying the request number.
Three rolls each.

| Sheet | Slot taken by the pick | The free slot, 3 rolls |
|---|---|---|
| GM s20 Lady in the Reeds | action: lure for "lures people into the water" | a trait for **"turns to mist when hurt"**, 3 of 3 (open today) |
| GM s22 scroll-fed familiar | action: blink for "teleports short distances" | a trait for "hates being looked at" (2) or "eating spell scrolls" (1) |
| GM s27 Oathfallen Reeve | trait: gaze-aura for "frightens with a look" | a reaction for "reaction to parry", 3 of 3 |

Only the free slot came back, 9 of 9, and it was tied to a remaining request 9 of 9. No roll
re-did the picked request.

## 3. The body judgement and the pick

Recorded pick prompts, both forties (`scripts/measure-pick-menu.mjs`): the pick is shown a mean of
**52 of 114 templates**. About 25 are withheld because the invent call judged the body cannot do
them, up to 14 because that question was never asked and the template's key words decided, and
about 23 by other gates. `blink` is withheld on 30 of 41 sheets.

If the pick moves before the invent call, the body judgements do not exist yet when it runs: they
ride on the invent call. Without them all 46 body-gated templates would fall to the key-word
fallback. So the pick's list has to be built with the body judgement set aside, which the engine
already has a way to say (`liveBodyRequirements` passes an "all true" record).

**Is that safe?** The probe of 3 December showed the model every template with no gate at all. Set
against the engine's own lists: of the 10 templates it called exact (either roll) on the forties, 9
were offered by the engine anyway. The one the body judgement withheld was `random-ray` for "casts
random spells when it attacks" ("eyes it can fire something from": a cat has none in that sense),
and the template step refused that pick 3 times in 3. So on the forties the body judgement cost no
right pick and stopped one wrong one, which the second judge also stops. There is no measured gain
from setting it aside on these sheets; the reason is the order, and requests like "teleports" on
bodies the judgement was never asked about.

## Raw: section 1, per roll

```
base/12 r1 | action -> "commands lesser swarms" | trait -> "a plague-bearing archon of flies" [always/resource] The archon's swarm is a living plague. Whenever a creature within the swarm's area fails a saving throw against a disease or Poison effect, the archon regains Hit Points 
base/12 r2 | action -> "commands lesser swarms" | trait -> "a plague-bearing archon of flies" [start_of_turn/damage] Every wound the archon opens is a sowing. When a creature is reduced to half its hit points or fewer by the archon's Flyblown Swarm, the flies already inside it quicken —
base/14 r1 | action -> "trailing a wake of killing cold" | trait -> "a glacier's heart given legs" [always/movement] The heart's stride is a glacier's advance: it ignores difficult terrain, cannot be slowed by spells or effects, and moves through the space of creatures smaller than it a
base/14 r2 | action -> "trailing a wake of killing cold" | trait -> "a glacier's heart given legs" [always/movement] The heart is an unstoppable mass of ancient ice. It ignores difficult terrain made of ice or snow, and it can move through the space of a prone creature without spending 
base/23 r1 | action -> "fights from a shield wall" | trait -> "never breaks ranks" [always/defense] Vashka and any allies adjacent to him gain the benefits of half cover against ranged attacks; a creature that moves away from Vashka while within 5 feet of him provokes a
base/23 r2 | action -> "never breaks ranks" | trait -> "fights from a shield wall" [always/defense] Vashka fights shoulder-to-shoulder with his shield wall. While he is within 5 feet of an ally who also has a shield, he gains a +2 bonus to AC and has advantage on saving
base/24 r1 | action -> "It fights by pinning prey with two arms" | trait -> "a shell that sheds acid" [start_of_turn/damage] Its acid-shedding shell drips a caustic slick in a radius around it — ground within that radius is difficult terrain, and a creature that enters it or starts its turn the
base/24 r2 | action -> "carving with the others" | trait -> "a shell that sheds acid" [start_of_turn/damage] The scythe's shell is crusted with acid that never quite dries; at the start of each of its turns, the space it occupies and its reach are coated enough that a creature t
gm40/19 r1 | action -> "Fights with a ring of keys" | trait -> "a lantern that shows the truth" [always/defense] While Halvek's lantern is lit, he and any creature within its bright light have no cover against his attacks and he can see the true form of any shapechanger or illusion 
gm40/19 r2 | action -> "Fights with a ring of keys" | trait -> "a lantern that shows the truth" [always/defense] Halvek's lantern shows the truth of whatever stands in its light: a creature that lies, hides, or uses illusion within the lantern's glow is revealed and cannot benefit f
gm40/20 r1 | action -> "Charm" | trait -> "turns to mist when hurt" [on_being_hit/movement] When the lady takes damage, she does not bleed — she thins. Her body unravels into a trailing wreath of river-mist and severed reeds, and she gains the benefit of the Dis
gm40/20 r2 | action -> "Charm" | trait -> "turns to mist when hurt" [once_per_fight/movement] When the lady is Bloodied, she dissolves into reeds-mist and drifts up to a few feet away as vapor, then re-forms; while she is mist she can't attack or be hit, and she r
gm40/21 r1 | action -> "Has a pet hyena that fights next to him" | trait -> "I want him to feel scary when he's low o" [always/condition] Once per turn, when Gorrak is bloodied and a creature within 30 feet of him makes an attack roll, he unleashes a bone-rattling snarl that forces that creature to make a W
gm40/21 r2 | action -> "Has a pet hyena that fights next to him" | trait -> "I want him to feel scary when he's low o" [always/damage] While Gorrak is bloodied, his hyena fights with rabid ferocity: the hyena has advantage on attack rolls against any creature that is within 5 feet of Gorrak.
gm40/22 r1 | action -> "casts random spells when it attacks" | trait -> "Teleports short distances" [start_of_turn/movement] The familiar's gorged hide is patchworked with half-digested spellwork, and it flickers a short distance out of sight whenever a creature it can see starts its turn looki
gm40/22 r2 | action -> "Teleports short distances" | trait -> "but it's been eating spell scrolls for 5" [on_being_hit/damage] Whenever the scroll-fed familiar takes damage, half-digested spell-script bleeds off its hide in a wild burst of Force; each creature within a short distance must make a 
gm40/23 r1 | action -> "swings on ropes" | trait -> "Has a crew" [on_hit/resource] When Iress hits a creature with an attack, she can have one ally within the reach of her Aura of Authority that can hear her immediately make one attack against the same 
gm40/23 r2 | action -> "swings on ropes" | trait -> "Has a crew" [always/movement] Iress has Advantage on attack rolls against any creature that is Grappled or Restrained by her or her crew, and can use a bonus action to issue a terse command that lets 
gm40/24 r1 | action -> "slows on hit" | trait -> "leaves difficult terrain" [always/movement] The creeper's body bleeds winter into the ground it travels: the space it occupies and all terrain within a short radius of it is difficult terrain for other creatures, c
gm40/24 r2 | action -> "leaves difficult terrain" | trait -> "leaves difficult terrain" [always/movement] Where the creeper walks, winter follows: the ground in its space and each space within a short distance of it is sheathed in slick black rime, counting as difficult terra
gm40/26 r1 | action -> "pulls 10 ft" | trait -> "2d6 poison at start of turn" [start_of_turn/condition] Any creature that starts its turn Grappled by the vine or cocooned within it has the Poisoned condition until the start of its next turn as the barbs pump venom into the 
gm40/26 r2 | action -> "pulls 10 ft" | trait -> "2d6 poison at start of turn" [start_of_turn/condition] Venom-Soaked Barbs. Whenever a creature that is Grappled by the vine starts its turn in the vine's grip, the thorns pulse poison into the wound and the creature must succ
gm40/27 r1 | action -> "frightens with a look" | trait -> "frightens with a look" [start_of_turn/condition] The reeve's visor holds a dead man's oath, and any creature that starts its turn within reach of the reeve and can see it must succeed on a Wisdom saving throw or be Frig
gm40/27 r2 | action -> "frightens with a look" | trait -> "reaction to parry" [on_being_hit/condition] Spectral steel answers blow for blow: when a creature misses the reeve with a melee attack, the reeve may turn the blade aside in a shimmer of ghostly metal and make one 
gm40/28 r1 | action -> "casts hold person and mirror image" | trait -> "can reroll one attack against her per ro" [always/defense] While Madame Zolga has at least one Mirror Image duplicate, she can reroll any attack roll made against her once per round, taking the new result. The rerolled strike is 
gm40/28 r2 | action -> "can reroll one attack against her per ro" | trait -> "casts hold person and mirror image" [on_being_hit/condition] Madame Zolga's cards shuffle and fan of their own accord, showing each foe the exact turn that will bring it low; whenever she is hit, a face-down card flips and her atta
gm40/31 r1 | action -> "invisible hunter with a shoulder cannon" | trait -> "invisible hunter with a shoulder cannon" [always/defense] The skulktaker's shoulder cannon can fire while it is Invisible without ending that condition. When it makes a Force Cannon attack from hiding, the attack does not reveal
gm40/31 r2 | action -> "invisible hunter with a shoulder cannon" | trait -> "collects trophies" [start_of_turn/damage] The skulktaker's shoulder cannon greedily drinks ambient force and shadow — whenever it starts its turn hidden, its next Force Cannon attack is charged with a silent, inv
gm40/32 r1 | action -> "its a lake" | trait -> "the shark is a ghost" [always/defense] While fully submerged in water, the shade is invisible and leaves no ripple or disturbance on the surface. It can still be detected by magical means or by a creature with
gm40/32 r2 | action -> "its a lake" | trait -> "the shark is a ghost" [always/defense] The shade's true shape is never seen until it commits. While it is fully submerged in water, it is not perceived as a creature at all — what an observer sees is only a sp
gm40/38 r1 | action -> "three phases" | trait -> "not a lich" [always/movement] The hollow king is a crowned absence: its body is a shell of crested shadow around a void, and it can move through other creatures and objects as if they were difficult t
gm40/38 r2 | action -> "three phases" | trait -> "not a lich" [start_of_turn/condition] The hollow king is a crowned absence: its body casts no shadow of its own, and any shadow that falls on it — from a pillar, a creature, its own crown — wavers and drains 
```

## Raw: section 2, per roll

```
gm40/20 r1 | action slot taken for "Lures people into the water" | returned action:no trait:yes | answers "turns to mist when hurt" [trait/once_per_fight/defense] Mist When Hurt. When the lady is bloodied, she dissolves into a cloud of river-mist until the end of her next turn. While in this mist form, she has Resistance to all damage, can move through other creatures and objects as if they were Diff
gm40/20 r2 | action slot taken for "Lures people into the water" | returned action:no trait:yes | answers "turns to mist when hurt" [trait/once_per_fight/condition] ***Reed-Mist.*** When the lady is Bloodied, she becomes a drifting veil of marsh-mist: she gains the Invisible condition, can move through other creatures and objects as if they were Difficult Terrain, and any creature that starts its turn 
gm40/20 r3 | action slot taken for "Lures people into the water" | returned action:no trait:yes | answers "turns to mist when hurt" [trait/once_per_fight/movement] Mist-Form Escape. When the lady is Bloodied or drops below half her Hit Points, she dissolves into river-mist until the end of her next turn, becoming a translucent vapor that is not solid enough to be struck; while in this form she can mov
gm40/22 r1 | action slot taken for "Teleports short distances" | returned action:no trait:yes | answers "Hates being looked at" [trait/start_of_turn/condition] **Unread Eyes.** The scroll-fed familiar cannot bear to be seen whole. While it is in an observer's line of sight during that observer's turn, flickers of half-digested scroll-magic shear off its hide: a creature that starts its turn with t
gm40/22 r2 | action slot taken for "Teleports short distances" | returned action:no trait:yes | answers "Hates being looked at" [trait/always/movement] Unlooked-At. The scroll-fed familiar has Advantage on Dexterity (Stealth) checks, and while it is hidden from a creature it can see, it can take the Hide action as a Bonus Action. If it ends its turn with no creature having line of sight to
gm40/22 r3 | action slot taken for "Teleports short distances" | returned action:no trait:yes | answers "but it's been eating spell scrolls for 50 years" [trait/on_being_hit/condition] Half-Swallowed Runes. When the scroll-fed familiar takes Force or Psychic damage, the half-digested scroll-magic in its gut boils over — the creature erupts in a burst of unspent spell-words in an emanation around itself; each creature in t
gm40/27 r1 | trait slot taken for "frightens with a look" | returned action:yes trait:no | answers "reaction to parry" [reaction/on_being_hit/condition] When a creature targets the reeve with an attack and the reeve can see it, the reeve turns the blow aside with a shimmer of spectral steel, forcing the attacker to reroll the attack roll and take the lower result; if the attacker's blade is
gm40/27 r2 | trait slot taken for "frightens with a look" | returned action:yes trait:no | answers "reaction to parry" [reaction/on_being_hit/defense] When a creature the reeve can see makes an attack roll against it, the reeve sweeps its lance across the blow in a shimmer of spectral steel, adding its Proficiency Bonus to its AC against that attack; if the attack then misses, the attacke
gm40/27 r3 | trait slot taken for "frightens with a look" | returned action:yes trait:no | answers "reaction to parry" [reaction/on_being_hit/condition] When a creature the reeve can see makes an attack roll against it, the reeve snaps its lance across the blow in a shimmer of spectral steel — the attacker must make a Dexterity saving throw as the parry turns the strike aside and a lance-po
```
