# Report: creature templates in 2014 rules

**From:** Opus, 15 December 2026. **For:** Kenji (the sentence table is for you) and the final review. Builds
`plans/HANDOFF-maker-2014-templates-order-2026-12-15.md`. **Not committed.**

## What a GM gets

On the template start, the catalog has the same rules switch as the blank start. On 2014 every card shows the 2014
sheet's own AC, hit points and damage, and "Open in editor" opens a **2014 sheet**: the 2014 page shape, the engine's
2014 numbers (`scaleDonor` with `edition: '2014'`), every row in 2014 wording. No model call, no request. The note
"Templates are written in the 2024 rules" is gone.

## How each row becomes 2014

- **The generator's own grammar pass** (`to2014Grammar`, `multiattack2014`), with one change for templates: each blank
  ("[damage type]", "[condition]") stands in the pass as a single word and is put back afterwards. Before, the pass
  could not read a save whose damage type was a blank and left it half converted ("On a failed save, 72 (16d8) [damage
  type] damage"). This was half of the damage-reading gap (below).
- **Hand-written 2014 sentences** for the rows the pass cannot finish: 16 sentence shapes across the 11 rows the order
  named (`templates/template-2014.mjs`), measured over every card at every CR (720 sheets, not 96). Each is keyed by the
  exact 2024 sentence and carries its numbers across in the same order, so it scales as the 2024 text does. Written in
  SRD 5.1's idiom (the Purple Worm's swallow, the constrictor's "Until this grapple ends, the target is restrained").
- Blanks filled on a 2014 sheet are written in 2014's lower case ("fire damage", "is frightened").
- The caster's Spellcasting row is the spell form's own 2014 sentence ("At will", "1/day each"), so "Choose spells"
  opens the spell form on it as it does in 2024 (the editor's `openSpellOn` now takes a 2014 sheet).
- The signature slot reads the 2014 check; the blanks panel, the placeholder tag and "No second type" work on the 2014
  shape (every template helper reads rows through one accessor).

## The sentences, side by side (read these)

The first sheet each hand-written sentence appears on.

| Row | 2024 | 2014 |
|---|---|---|
| Melee Attack (brute-grappler, CR 1) | *Melee Attack Roll:* +4, reach 5 ft. 6 (1d8 + 2) [damage type] damage. If the target is a Large or smaller creature, it has the Grappled condition (escape DC 12). While Grappled, the target has the Restrained condition. | Melee Weapon Attack: +4 to hit, reach 5 ft., one target. Hit: 6 (1d8 + 2) [damage type] damage. If the target is a Large or smaller creature, it is grappled (escape DC 12). Until this grapple ends, the target is restrained. |
| Swallow (brute-grappler, CR 1) | The creature swallows one Medium or smaller creature it is grappling. While swallowed, the target has the Blinded and Restrained conditions, has Total Cover against attacks and other effects outside the creature, and takes 7 (2d6) [damage type] damage at the start of each of the creature's turns. The creature can have only one creature swallowed at a time. If the creature takes 15 damage or more in a single turn from the swallowed creature, the creature must regurgitate the target at the end of that turn, and the target exits Prone in an unoccupied space within 5 feet of the creature. If the creature dies, a swallowed creature exits the body Prone by using 5 feet of movement. | The creature swallows one Medium or smaller creature it is grappling. A swallowed creature is blinded and restrained, it has total cover against attacks and other effects outside the creature, and it takes 7 (2d6) [damage type] damage at the start of each of the creature's turns. The creature can have only one creature swallowed at a time. If the creature takes 15 damage or more on a single turn from the swallowed creature, the creature must regurgitate it at the end of that turn, and it falls prone in an unoccupied space within 5 feet of the creature. If the creature dies, a swallowed creature is no longer restrained by it and can escape from the corpse by using 5 feet of movement, exiting prone. |
| Melee Attack (brute-grappler, CR 2) | *Melee Attack Roll:* +5, reach 5 ft. 6 (1d6 + 3) [damage type] damage plus 4 (1d8) [second damage type] damage. If the target is a Large or smaller creature, it has the Grappled condition (escape DC 13). While Grappled, the target has the Restrained condition. | Melee Weapon Attack: +5 to hit, reach 5 ft., one target. Hit: 7 (1d8 + 3) [damage type] damage. If the target is a Large or smaller creature, it is grappled (escape DC 13). Until this grapple ends, the target is restrained. |
| Swallow (brute-grappler, CR 8) | The creature swallows one Medium or smaller creature it is grappling. While swallowed, the target has the Blinded and Restrained conditions, has Total Cover against attacks and other effects outside the creature, and takes 10 (3d6) [damage type] damage at the start of each of the creature's turns. The creature can have only one creature swallowed at a time. If the creature takes 25 damage or more on a single turn from the swallowed creature, the creature must regurgitate the target at the end of that turn, and the target exits Prone in an unoccupied space within 10 feet of the creature. If the creature dies, a swallowed creature exits the body Prone by using 10 feet of movement. | The creature swallows one Medium or smaller creature it is grappling. A swallowed creature is blinded and restrained, it has total cover against attacks and other effects outside the creature, and it takes 10 (3d6) [damage type] damage at the start of each of the creature's turns. The creature can have only one creature swallowed at a time. If the creature takes 25 damage or more on a single turn from the swallowed creature, the creature must regurgitate it at the end of that turn, and it falls prone in an unoccupied space within 10 feet of the creature. If the creature dies, a swallowed creature is no longer restrained by it and can escape from the corpse by using 10 feet of movement, exiting prone. |
| Swallow (brute-grappler, CR 15) | The creature swallows one Large or smaller creature it is grappling. While swallowed, the target has the Blinded and Restrained conditions, has Total Cover against attacks and other effects outside the creature, and takes 17 (5d6) [damage type] damage at the start of each of the creature's turns. The creature can have only one creature swallowed at a time. If the creature takes 35 damage or more in a single turn from the swallowed creature, the creature must regurgitate the target at the end of that turn, and the target exits Prone in an unoccupied space within 10 feet of the creature. If the creature dies, a swallowed creature exits the body Prone by using 10 feet of movement. | The creature swallows one Large or smaller creature it is grappling. A swallowed creature is blinded and restrained, it has total cover against attacks and other effects outside the creature, and it takes 17 (5d6) [damage type] damage at the start of each of the creature's turns. The creature can have only one creature swallowed at a time. If the creature takes 35 damage or more on a single turn from the swallowed creature, the creature must regurgitate it at the end of that turn, and it falls prone in an unoccupied space within 10 feet of the creature. If the creature dies, a swallowed creature is no longer restrained by it and can escape from the corpse by using 10 feet of movement, exiting prone. |
| Sweeping Area Attack (Recharge 5-6) (skirmisher, CR 8) | *Strength Saving Throw*: DC 15, each creature in a 30-foot-long, 5-foot-wide Line. *Failure:* 49 (14d6) [damage type] damage, and the target has the [condition] condition until the end of its next turn. *Success:* Half damage only. | Each creature in a 30-foot line that is 5 feet wide must make a DC 15 Strength saving throw, taking 45 (13d6) [damage type] damage on a failed save, or half as much damage on a successful one. A creature that fails the saving throw is also [condition] until the end of its next turn. |
| Hurled Burst (Recharge 5-6) (skirmisher-hurler, CR 1) | The creature hurls [thrown object] at a point it can see within 90 feet. *Dexterity Saving Throw*: DC 11, each creature in a 5-foot-radius Sphere centered on that point. *Failure:* 6 (1d12) [damage type] damage. If the target is Large or smaller, it has the Prone condition. *Success:* Half damage. | The creature hurls [thrown object] at a point it can see within 90 feet. Each creature in a 5-foot-radius sphere centered on that point must make a DC 11 Dexterity saving throw, taking 6 (1d12) [damage type] damage on a failed save, or half as much damage on a successful one. A Large or smaller creature that fails the saving throw is also knocked prone. |
| Hurled Burst (Recharge 5-6) (skirmisher-hurler, CR 13) | The creature hurls [thrown object] at a point it can see within 300 feet. *Dexterity Saving Throw*: DC 17, each creature in a 10-foot-radius Sphere centered on that point. *Failure:* 67 (15d8) [damage type] damage. *Success:* Half damage. | The creature hurls [thrown object] at a point it can see within 300 feet. Each creature in a 10-foot-radius sphere centered on that point must make a DC 17 Dexterity saving throw, taking 67 (15d8) [damage type] damage on a failed save, or half as much damage on a successful one. |
| Reel (lurker-trap, CR 5) | The creature pulls each creature Grappled by it up to 25 feet straight toward it. | The creature pulls each creature grappled by it up to 25 feet straight toward it. |
| Attach (lurker-trap, CR 8) | *Melee Attack Roll:* +8, reach 5 ft. 14 (2d8 + 5) [damage type] damage plus 10 (3d6) [second damage type] damage. If the target is a Large or smaller creature, the creature attaches to it: the target has the Grappled condition (escape DC 16), and the creature's attacks hit only the Grappled target while attached. | Melee Weapon Attack: +8 to hit, reach 5 ft., one target. Hit: 9 (1d8 + 5) [damage type] damage plus 7 (2d6) [second damage type] damage. If the target is a Large or smaller creature, the creature attaches to it, and the target is grappled (escape DC 16). While attached, the creature can attack only the grappled target. |
| Legendary Drag (lurker-trap, CR 17) | The creature pulls one creature Grappled by it up to 15 feet straight toward it. | The creature pulls one creature grappled by it up to 15 feet straight toward it. |
| Guard Aura (defender, CR 1) | While in a 10-foot Emanation originating from the creature, the creature's allies have Advantage on saving throws, provided the creature doesn't have the Incapacitated condition. | Each ally of the creature within 10 feet of it has advantage on saving throws, provided the creature isn't incapacitated. |
| Aura of Authority (defender, CR 13) | While in a 10-foot Emanation originating from the creature, the creature and its allies have Advantage on saving throws against being Charmed or Frightened. | The creature and each ally within 10 feet of it have advantage on saving throws against being charmed or frightened. |
| Aura of Authority (defender-leader, CR 1) | While in a 10-foot Emanation originating from the creature, the creature and its allies have Advantage on attack rolls and saving throws, provided the creature doesn't have the Incapacitated condition. | The creature and each ally within 10 feet of it have advantage on attack rolls and saving throws, provided the creature isn't incapacitated. |
| Legendary Rally (defender-leader, CR 17) | The creature and each of its allies within 10 feet of it that can see or hear it end the Charmed and Frightened conditions on themselves. | The creature and each ally within 10 feet of it that can see or hear it are no longer charmed or frightened. |
| Immovable (defender-warden, CR 17) | The creature automatically succeeds on saving throws made to avoid being moved against its will, and it can't have the Prone condition. | The creature automatically succeeds on saving throws made to avoid being moved against its will, and it can't be knocked prone. |

## Two bugs found, both fixed

**1. A template's recharge was never printed (2024 too).** A template row's limit was stored in a hidden field
(`gate`) and never written into its name. **345 of the 720 template sheets** printed "Area Nova" (or Teleport, Breath
Weapon, Trampling Rush, Aegis 2/Day, and others) for a row the check counted as Recharge 5-6: a GM saw a 72-damage area
attack usable every turn. The 2014 shape drops that hidden field, so the 2014 check then priced the area action as
nothing at all; that was the other half of the order's "22 of 96" damage gap. The limit now goes in the name ("Area
Nova (Recharge 5-6)"), as print and the generator write it. **Sheets already saved** get it when the library loads
(only template sheets, only rows with a recorded limit and no bracket in the name). The check's 2024 figures do not
move: it always read the hidden field.

After both fixes, **0 of 720** 2014 sheets read less damage than their 2024 twin for a reason of wording.

**2. The generator's 2014 hit points dipped at CR 26-28.** `hpAim2014` returned nothing there (SRD 5.1 has no monster
within one CR) and the scaler's fallback gave a CR 26 creature **391 hit points against CR 25's 540**. It now draws the
straight line between CR 25 and CR 29 (579, 611, 644). This is the generator's code: any 2014 monster generated at CR
26-28 had it. The replays below say whether a recorded sheet moved.

## What the guard says

Every card at every CR, 2014 (`templates/__tests__/templates-2014.spec.js`, 24 tests): no wording finding the 2024 twin
does not also raise; no row keeps a 2024 label; no arithmetic finding; AC and attack bonus are the engine's 2014
scaling, hit points within the hit-dice rounding of it; and no verdict worse than the 2024 twin's. On that last: 2014
and 2024 grade against different bands (SRD 5.1 vs 5.2 medians), so they do not always agree, but every difference
goes the same way. The 2014 sheet is inside its band where the 2024 twin sits just outside (hit points at CR 1-6 and
17, AC at CR 2 and 5-7, damage at CR 6-9 and 15-16; 99 sheet-stats). None goes the other way.

Also: a CR change and back is no change; blanks fill in 2014 prose; "No second type" swaps to a 2014 sentence; the
signature slot has room on a fresh sheet; every limited row prints its limit in both editions; a saved sheet from
before gets its limits on load and nothing else changes; each hand-written sentence uses every number of its 2024 one.

**Mutation proofs:** the grammar pass taken out → 24 of 24 red; one hand-written sentence (Reel) taken out → the
lurker-trap line red; the limit taken out of the name → both limit tests red.

**End to end** (regular suite, `tests/lifecycle/maker-templates-2014.spec.js`): the switch on 2014, a card's numbers
change, opened, a blank filled from the panel, renamed, saved, reloaded: a 2014 sheet, 2014 labels, "fire damage", no
blank left, no request to the AI proxy. **The gate:** a new journey, G11, the caster at CR 20 in 2014 (spells chosen
in the row's chooser, a legendary save added, saved, reloaded, the check reads it); G6 is unchanged.

## The runs

| Run | Line |
|---|---|
| jest | `Test Suites: 437 passed, 437 total` / `Tests: 26 skipped, 9295 passed, 9321 total` |
| build | `built in 6.28s` |
| e2e mocked | `270 passed (5.1m)` |
| gate | `11 passed (29.5s)` (G11 new) |
| gm40 replay | `REPLAY: 39 of 39 reproduced EXACTLY, 1 skipped` |
| baseline replay | `REPLAY: 38 of 38 reproduced EXACTLY, 2 skipped` |

No recorded sheet sits at 2014 CR 26-28, so the hit-point fix moved none.
