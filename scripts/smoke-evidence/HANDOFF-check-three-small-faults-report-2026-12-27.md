# Report: three small faults in the balance check

**From:** Opus, 27 December 2026. **For:** Kenji. Builds `plans/HANDOFF-check-three-small-faults-order-2026-12-27.md`.
The one published move, the 2014 Mummy Lord 155 → 145, was approved by Kenji before the build.

## 1. What was built

| Fault | Fix | Where |
|---|---|---|
| 2014 Contagion priced at 2024's 49.5 | 2014 Contagion deals no damage: not priced and not named as left out. The table gains `not_damage_in`, for a spell that deals damage in one edition and none in the other. Contagion is the only one: Spirit Guardians is the other spell priced for one edition whose other SRD has it, and it deals the same 3d8 in both. | `src/data/spell-damage.json`, `dealsNoDamage` in `format-2024/spell-damage.mjs` |
| "Recharge 4–6" with an en dash counted once | The limit `gateFromName` returns has a hyphen whatever dash the name has, so it counts twice, as with a hyphen. The row's name is untouched. | `printCase`, `reskin/damage-read.mjs` |
| A legendary action's healing dice counted as damage | A figure counts only when it is damage. `DAMAGE_FIGURE` moved from `balance-check.mjs` to `reskin/damage-read.mjs`: one definition, used by the left-out line and the legendary text read. | `reskin/damage-read.mjs`, `format-2024/balance-check.mjs` |

## 2. What moves

**Published monsters:** the 2014 Mummy Lord, 155 → 145. Its Contagion round goes, and Insect Plague takes the slot.
Nothing else, as the order measured.

**Typical:** one number moves by a third of a point. 2014 damage at CR 5 goes 28.67 → 29: the 2014 Air Elemental's
"Whirlwind (Recharge 4–6)" now counts twice, so its unrounded read goes 28.67 → 29.33 while the page still shows 29.
**Not as the order said:** the order expected no published figure to move, which holds for what the page shows, but
the typical-values build reads the unrounded figure. No band edge moved.

**Legendary counts on published monsters:**
- 2024: "priced and weaker" goes 18 → 17, "prices at nothing" 1 → 2 (the Unicorn's Shimmering Shield, temporary hit
  points).
- 2014: "priced and weaker" goes 22 → 21, "prices at nothing" 0 → 1 (the Unicorn's Heal Self).

Their notes in the editor now say the check does not price a legendary action like this. No damage figure moves.

**Recorded generated sheets:** none move. **Both replays reproduce exactly** (parts 2 and 3 are in code the generator
shares).

## 3. Tests

- **`homebrew-check.spec.js`:** 4 new tests:
  - a 2014 caster whose only damage spell is Contagion: no spell round, nothing named as left out
  - Contagion priced on a 2024 sheet and not on a 2014 one
  - a "(Recharge 4–6)" row with an en dash in two of the three rounds
  - a legendary heal adding nothing while a legendary fire attack still adds three uses
- **Mutations:** each fix taken out turned its own tests red (the 2014 null, the edition's no-damage set, the dash, the
  damage-only legendary read).
- **Older guards:** the Mummy Lord's move and the CR 5 typical are one fixture,
  `fixtures/faults-order-moves-2026-12-27.json`, applied after the D&D Beyond order's by `srd-data-orders.mjs`. The
  guard's entry is `[50, 145]`, with Kenji's yes.

## 4. Also in this tree

Fable's bookkeeping of the same day, no behaviour:
- Kenji's approval of every published move to date, in the guard's comment and at the foot of the three earlier reports
- the one 2014 template card past the band's edge, left as it is (Fable's call at Kenji's word, `templates-2014.spec.js`)

## 5. The runs

| Run | Line |
|---|---|
| jest | `Test Suites: 441 passed, 441 total` / `Tests: 26 skipped, 9370 passed, 9396 total` (no orphaned jest after) |
| build | `built in 6.52s` |
| e2e mocked | `277 passed (5.1m)` |
| gate | `12 passed (33.3s)` |
| replays | `REPLAY: 39 of 39 reproduced EXACTLY, 1 skipped (not replayable)` and `REPLAY: 38 of 38 reproduced EXACTLY, 2 skipped (not replayable)` |
| third-party | in 1,055 / below 286 / above 186 → in 1,058 / below 288 / above 181; control 311 of 317 |

## 6. Third-party sheets that move (11 of 1,527)

Every one checked against its own text. All fall, and every fall is a fix.

| Sheet | Before → after | Why |
|---|---|---|
| Godslayer (CR 30) | 243 → 48 | legendary "Rejuvenating Repair" regains 65 (10d12) hp, counted as damage three times a round |
| Dread Examiner (CR 21) | 151 → 106 | legendary "Reform" regains 36 (8d8) hp |
| Royal Chimera (CR 15) | 75 → 42 | legendary "Roar of the King" grants 11 (2d10) temporary hp |
| Cosmic Symphony (CR 15) | 100 → 73 | legendary "Major Chord" regains 18 (4d8) hp (its "Minor Chord", 9 (2d8) thunder, still counts) |
| Jinmenju (CR 9) | 86 → 56 | legendary "Revitalize Roots" restores 10 (3d6) hp |
| Grim Jester, Servant of the Vine, Bouda, Darakhul High Priestess, Vampire Priestess, Arbeyach | 65 → 54, 50 → 35, 39 → 34, 51 → 50, 39 → 35, 68 → 66 | each lists Contagion, which deals no damage in 2014 |

None moves on an en-dash Recharge: these books write their Recharges with a hyphen.

## 7. Fable's audit, 27 December: sound, nothing to correct

Read cold: the source diff (about ten lines in three files and two in the spell table), and where the generator uses
a limit read from a name, since parts 2 and 3 are in code it shares.

- **The dash and the generator.** Most engine uses of a limit only ask whether a row has one, which the dash does not
  change. The two that use the limit's text do not go through `gateFromName`: `generate.mjs` renames rows with its own
  name reader, and `scale.mjs` budgets on the limit stored on the row. One engine read does change: its own damage
  read (`sustainedOf`'s `dmg`) now gives a "Recharge 4–6" row written with an en dash two uses, as the page does. That
  can only touch a 2014 sheet carrying such a row (the Air and Water Elementals' own), it is the more correct read,
  and both replays reproduce exactly.
- **The third-party movers** (section 6): the five legendary ones are healing or temporary hit points by their own
  text, and the other six list Contagion. All eleven fall, none rises.
- The homebrew spec, the published guard and the declared-damage spec were run again for the audit (green).

The one thing this order showed that an order should say next time: "no published figure moves" was true of what the
page shows and not of typical, which is built from unrounded reads (2014 CR 5, 28.67 → 29).
