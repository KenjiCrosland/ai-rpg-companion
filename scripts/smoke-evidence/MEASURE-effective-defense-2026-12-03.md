# Measurement: should the balance check judge effective armor class and hit points? (Fable, 3 December)

The owner asked: "Should we calculate things like flying speed and bludgeoning piercing slashing resistances in our
ac? effective ac vs actual?" **Answer: no change to the verdict. Print does not price resistance or flight the way
the DMG's rule says, so judging on the DMG's effective numbers would call ordinary SRD monsters too tough.** A plain
note on the sheet is the honest version (section 4).

## 1. The rule tested

The 2014 Dungeon Master's Guide (creating a monster, step 9):

- **Resistances and immunities:** multiply hit points when a monster resists or is immune to several damage types,
  "especially bludgeoning, piercing, and slashing".

  | CR | Resistant | Immune |
  |---|---|---|
  | 1 to 4 | × 2 | × 2 |
  | 5 to 10 | × 1.5 | × 2 |
  | 11 to 16 | × 1.25 | × 1.5 |
  | 17 and up | × 1 | × 1.25 |

- **Flying:** + 2 armor class when it can fly and deal damage at range, at CR 10 or lower.

Two readings of "several" were measured: bludgeoning, piercing and slashing only ("the three"), and three or more
damage types of any kind ("broad"). The 2024 Dungeon Master's Guide has no such rule; the same table was applied to
2024 sheets.

## 2. What was measured

Both SRDs at CR 1 and up (2024: 223 monsters; 2014: 217) and the 78 recorded forty sheets at CR 1 and up. Resistances
and immunities come from each sheet's own fields, matched against the thirteen damage type names. "Deals damage at
range" is a row with a ranged attack roll. Each sheet went through `balanceCheck` twice: as printed, and with hit
points multiplied and armor class raised.

## 3. Results

**Print gives resistant monsters fewer hit points, but only a little.** Hit points as a share of typical at the
monster's CR, median:

| | Resists or is immune to the three | Everything else |
|---|---|---|
| 2024 | 0.80 (14 monsters) | 1.01 |
| 2014 | 0.90 (57 monsters) | 1.03 |
| Forties | 0.86 (6 sheets) | 0.95 |

So print's discount is 10 to 20 percent. The DMG's multiplier is 25 to 100 percent.

**Applying the DMG's multiplier pushes 2014 monsters over.** Defense on target, of the monsters at CR 1 and up:

| | As printed | Effective, the three | Effective, broad |
|---|---|---|---|
| 2024 Defense on target | 171 of 223 | 173 | 160 |
| 2024 Defense "over" | 5 | 10 | 20 |
| 2014 Defense on target | 171 of 217 | 157 | 156 |
| 2014 Defense "over" or beyond | 4 | 20 | 23 |
| 2014 Overall "Unbalanced" | 0 | 3 | 3 |

In 2014 the Werewolf, Gargoyle, Mummy, Specter, Night Hag, Glabrezu and the Clay, Flesh and Stone Golems would all
read "over" on Defense, and the Werebear, Weretiger and Swarm of Quippers would read "Unbalanced". These are ordinary
monsters at their CR. In 2024 it is roughly neutral only because 14 monsters resist the three.

**Putting typical on the same basis does not fix it.** At the CRs where typical is an SRD median, the median barely
moves except at CR 4 and 5, where resistant monsters cluster (2014: 78 to 93 and 95 to 114 hit points; 2024: 75 to 82
and 105 to 110). Typical would jump at two CRs and nowhere else, and the sparse CRs use Blog of Holding's cards,
which have no effective version.

**Flying has nothing to judge.** Three monsters in each edition fly and have a ranged attack at CR 10 or lower. Their
armor class is at typical (2014) or 1 under (2024). Counting a breath weapon as "damage at range" would add the
dragons. In 2014 the 44 flyers at CR 10 or lower without a ranged attack already sit 2 over typical on armor class,
so adding 2 more would push them out.

## 4. Recommendation

- **The rows and the verdict stay on the sheet's printed numbers.**
- **A note, no verdict change,** when a sheet resists or is immune to bludgeoning, piercing and slashing: it lasts
  longer against weapons than its hit points suggest, and SRD monsters with that resistance carry about 10 to 20
  percent fewer hit points than others at their CR. This reads the sheet's own resistance and immunity fields; it is
  Part D of `plans/HANDOFF-edit-mode-round-two-2026-12-03.md`, waiting on the owner's yes.
- **Nothing for flying.**

## 5. Limits

- 14 monsters is a small group for the 2024 figure.
- The 2014 SRD writes "from nonmagical attacks" on most of these resistances; the 2024 SRD does not. The measurement
  treats both as the three.
- The DMG's other adjustments (Magic Resistance, Legendary Resistance, save proficiencies, Regeneration) were not
  measured. They are named traits, not the two things asked about.
