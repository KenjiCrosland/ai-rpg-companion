# Measurement: would three forms (attack, save, Multiattack) cover what sheets hold? (Fable, 3 December)

The owner's idea: buttons in edit mode ("add attack", "add multiattack", "add save") that build action rows from
fields, so the balance check reads fields and not sentences; plus a freehand row. **Measured: yes. Three forms cover
almost every row the check needs to read.** Not a work order; the proposal is still to be written.

## What was counted

Every row under Actions, Bonus Actions, Reactions and Legendary Actions (traits left out), on both SRDs and the 80
recorded forty sheets, sorted by the forms the readers already parse (`readAttack`, `SAVE_DC_RXS`).

| Kind of row | 2024 SRD (986 rows) | 2014 SRD (970) | Forties (363) |
|---|---|---|---|
| Attack | 409 (41%) | 456 (47%) | 113 (31%) |
| Attack with a save rider ("…or be Poisoned") | 13 (1%) | 67 (7%) | 6 (2%) |
| Multiattack | 178 (18%) | 146 (15%) | 75 (21%) |
| Save for damage | 130 (13%) | 92 (9%) | 54 (15%) |
| Save, no damage | 43 (4%) | 70 (7%) | 32 (9%) |
| Spellcasting | 48 (5%) | 0 (a trait in 2014) | 9 (2%) |
| Other, no number the check reads (Teleport, Parry, Leadership) | 159 (16%) | 129 (13%) | 70 (19%) |
| **Other, with damage dice** | **6 (1%)** | **10 (1%)** | **4 (1%)** |

Sheets where every damaging action row is an attack, a save or a Multiattack: 323 of 329 (2024), 318 of 327 (2014),
76 of 80 (forties).

## What the last row is

Twenty rows in all. About half are not damage at all: healing and temporary hit points written with dice (the Deva's
Healing Touch, the Frost Giant's War Cry, the Unicorn's Shimmering Shield). The rest are damage with no attack roll
and no save: Swallow (the Giant Frog and Toad), the Lich's Deathly Teleport, the Aboleth's Psychic Drain, the
Bulette's Deadly Leap in 2014.

## What it means for the idea

- An attack form, a save form and a Multiattack form hold about 80% of all action rows and 99% of the rows that
  carry damage.
- The other 16% are rows with nothing for the check to read. Freehand is the right home for them, and it needs no
  parsing.
- The 1% in between does not justify better pattern matching. One optional declared number on a freehand row ("counts
  as N damage, each round / on a recharge / N a day") covers Swallow and Deathly Teleport.
- The attack form needs an optional "on a hit, save or …" part: 67 of the 2014 SRD's attacks carry one.
- The Multiattack form is where fields pay most: the sentence reader is wrong on 22 of 178 (2024) and 86 of 146 (2014)
  SRD Multiattacks (`HANDOFF-edit-mode-round-two-report-2026-12-03.md`, section 8).

## The fields each form needs (measured the same day)

**Attacks** (2024 SRD 422 · 2014 SRD 523 · forties 119):

| | 2024 | 2014 | Forties |
|---|---|---|---|
| Melee / ranged / either | 84% / 11% / 5% | 88% / 8% / 3% | 73% / 19% / 8% |
| One damage expression | 64% | 75% | 73% |
| Two ("plus 7 (2d6) Fire") | 32% | 20% | 25% |
| Three or more | 2 rows | 5 rows | 1 row |
| No damage (a net, a grab) | 4% | 5% | 1% |
| Text after the damage (an on-hit effect) | 38% | 30% | 32% |
| The on-hit effect is a save | 3% | 13% | 5% |
| It grapples (an escape DC) | 7% | 6% | 10% |
| An alternative damage ("or 9 if two hands") | 2% | 5% | 1% |

**Saves** (173 · 162 · 86):

| | 2024 | 2014 | Forties |
|---|---|---|---|
| Deals damage | 75% | 57% | 63% |
| Half damage on a success | 43% | 36% | 36% |
| Imposes a condition | 50% | 57% | 72% |
| When: at will (an action) | 35% | 54% | 45% |
| When: Recharge | 43% | 26% | 36% |
| When: a legendary action | 13% | 17% | 6% |
| When: a bonus action / a reaction / N a day | 6% / 1% / 3% | 0 / 0 / 3% | 5% / 6% / 2% |
| Who: one target | 38% | 17% | 53% |
| Who: a cone / a line | 32% / 14% | 30% / 15% | 16% / 3% |
| Who: an emanation or "each creature within" | 10% | 31% | 22% |
| Who: a sphere, cube or cylinder | 7% | 2% | 2% |

**Multiattacks** (178 · 146 · 75):

| | 2024 | 2014 | Forties |
|---|---|---|---|
| Lets one attack be replaced ("It can replace one attack with…") | 25% | 1% | 49% |
| Also uses another ability ("…and uses Frightful Presence") | 11% | 22% | 3% |
| A second routine ("…or it makes two Hurl Flame attacks") | 2% | 1% | 0 |
| A condition ("…three if it used Hasten this turn") | 2% | 5% | 0 |

**Spell blocks:** 48 SRD 2024 sheets have a Spellcasting row, 13 in 2014 and 9 of the forties. About 100 different
spells are named in each SRD's monster spell lists. The page's spell table knows 35 damage spells and a short list of
non-damage ones; 69 of the 2024 names and 68 of the 2014 names are in neither. 2024 writes "At will" and "N/Day each"
lines; 2014 writes spell slots by level (62 lines on 13 sheets).
