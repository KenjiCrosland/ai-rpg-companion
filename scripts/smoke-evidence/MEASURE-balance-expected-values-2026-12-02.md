# Measurement: expected values and band widths for the balance check (Opus, 2 December)

For the brief "Balance check: expected values, sources, and display" (2 December). The brief asks for the
measured spread to be reported before any numbers are fixed. **No code changed.** Scripts:
`spread.mjs`, `mono.mjs` and `forty-new.mjs` in the session scratchpad; the numbers below are pasted from
their output.

## The owner's answers so far (2 December)

1. A CR is rich at 8 or more SRD monsters, beasts left out.
2. Damage at sparse CRs: 7.5 per CR for legendary monsters, 6 per CR otherwise.
3. The 2024 card as transcribed (Fable's reading, in the brief).
4. CR 0 takes the smallest listed value.
5. Measure first.
6. Credit Blog of Holding.

## 1. The counts in the brief are right

With beasts left out, both editions split the same way:
- **8 or more:** CR 1/8, 1/4, 1/2, 1, 2, 3, 4, 5, 6, 8 and 9 (11 CRs).
- **3 to 7:** CR 0, 7, 10, 11, 13, 14, 15, 16, 17, 20, 21 and 23 (12).
- **0 to 2:** CR 12, 18, 19, 22, 24 and 25 to 30 (11).

2024 has 240 non-beasts and 2014 has 232. Note that `PRINT_2014` is read from `srd-monsters.json`, so it is
the same 2014 data the brief names.

## 2. The measured spread at rich CRs (each monster against its own CR's median)

| | 2024: 10th / 90th percentile | 2014: 10th / 90th percentile | 2024: 5th / 95th |
|---|---|---|---|
| Hit points | −29% / +31% | −40% / +38% | −36% / +45% |
| Armor class | −3 / +3 | −3 / +3 | −4 / +4 |
| Attack bonus | −1 / +1 | −1 / +1 | −1 / +1 |
| Save DC | −1 / +1 | −1 / +1 | −2 / +1 |

- **Not lopsided in 2024.** 2014 hit points lean slightly low.
- **Attack bonus and save DC are tight:** 80% of published monsters sit within one point of their CR's
  median, so "2 under" falls outside.
- **Compared with the references:** the `cr-table.json` notes give 13% for hit points; the 2018 post gives
  ±2 for attack and DC, ±3 for AC and ±50% for hit points.

**With those widths,** the rich-CR SRD monsters inside on every readable stat number 110 of 177 in 2024
and 94 of 169 in 2014. Per stat:

| | Hit points | Armor class | Attack bonus | Save DC |
|---|---|---|---|---|
| 2024 | 141 / 177 | 152 / 177 | 165 / 177 | 69 / 78 |
| 2014 | 136 / 169 | 140 / 169 | 145 / 163 | 72 / 83 |

## 3. A problem the brief does not foresee: the expected values go down as CR goes up

Without pooling, a CR with exactly 8 monsters sets its own median. At the switch between monsters and the
card formula, that median can sit above the next CR's formula value.

| 2024 | CR 6 | CR 7 | CR 8 | CR 9 | CR 10 | CR 11 |
|---|---|---|---|---|---|---|
| Hit points | 123 | 120* | 136 | 162 | 165* | 180* |
| Attack bonus | +7 | +7* | +7 | **+10** | +9* | +9* |
| Save DC | 14 | 14* | 15 | **17** | 16* | 16* |

| 2014 | CR 3 | CR 4 | CR 8 | CR 9 | CR 10 |
|---|---|---|---|---|---|
| Hit points | 58 | 85 | 136 | **157** | 150* |
| Armor class | 14 | 13 | 15 | **18** | 16* |
| Attack bonus | 5 | 5 | 7 | **+10** | +9* |

\* = the card formula (a sparse CR).

CR 9 rests on 8 monsters, and its median attack bonus of +10 is 3 above CR 8's. So a GM who raises a
monster from CR 9 to CR 10 sees the expected attack bonus drop.

## 4. Generated sheets (the recorded forties) under the new rule

| | Inside on every stat |
|---|---|
| 2024, rich CRs | 19 of 32 |
| 2014, rich CRs | 17 of 26 |
| 2024, sparse CRs | 11 of 14 |
| 2014, sparse CRs | 3 of 8 |

- **The largest cluster is 2024 CR 9:** six sheets read 2 under on attack and save DC. The generator builds
  CR 9 at +8 and DC 15 (`cardBudget`), against the median's +10 and DC 17.
- The other misses are single stats, mostly armor class ±4 on monsters whose concept asks for it.
- **2014 sparse is low** because the generator's 2014 path builds to the DMG table and print's hit points
  (`card-budgets.mjs`), not to the 2018 card.

## 5. The code against the cards

- **Armor class.** `cardBudget` uses `floor(15 + CR/4)`, deliberately: its comment says the card's
  14 + CR/3, rounded to nearest, mints AC 21 at CR 20 against the rest of the engine's 20 (a reviewer's
  rider). The two differ at CR 1–2 (15 against 14) and above CR 19.
- **Damage.** `cardBudget` uses 7.5 per CR, the post's first formula. The post marks it "not the final
  formula I settled on in v2". The v2 card is 6 + 6 × CR, so 7.5 matches the legendary rate (+25%).
  Moving the generator would change every sheet, so it is the owner's decision and outside the check.
- **CR 0 to 1/2 damage** in the code (2, 4, 6, 8) differs from the 2024 card (1, 3, 6, 9).
- **The 2018 post** gives AC 13 + CR/3, attack 4 + CR/2, DC 11 + CR/2, damage 1/3/5/8 below CR 1 and
  5 + 5 × CR up to CR 7 (5 × CR above), and hit points of 3 × damage. It carries no license statement.
  The 2024 post states CC BY 4.0.

## Decisions this leaves

1. **The CR 9 problem** (section 3). Three options:
   - make CR 8 and 9 use the formula (a threshold of 10 instead of 8);
   - smooth the expected values so they never fall as CR rises;
   - accept it.
2. **The band widths** (section 2): ±30% hit points (±40% in 2014), ±3 armor class, ±1 attack bonus and
   save DC.
3. **Whether the generator moves to the v2 card** (section 5). That is a pipeline change: the forties would
   need re-recording.

## 6. Built after the owner's answers (2 December)

**Rulings:**
- **The line moves to 10 or more monsters**, so CR 8 and 9 take the card.
- **The widths are confirmed.**
- **Blog of Holding is credited.** For the 2018 post, which states no license, the credit is courtesy: we use
  its formulas, not its text.
- **The generator moves to the v2 card.** Not done in this round; see the end.

**What changed:**
- **The data module.** `format-2024/expected-values.mjs` with `scripts/build-expected-values.mjs` writes
  `src/data/expected-values.json`. It replaces `published-bands.*`, and no CR pools its neighbours.
  - Per edition: the rich CRs, the measured widths, and per CR the source, count, monster names and typical.
  - Rich CRs are 1/8 to 6 in 2024, and 1/4 to 6 in 2014, where 1/8 has 8 monsters.
  - At 2024 CR 1/8 no monster has a saving throw, so its save DC shows "not enough info yet".
- **The widths at the line of 10.** 2024: hit points −27% / +32%, armor class ±3, attack bonus ±1, save DC
  ±1. 2014: hit points −40% / +41%, armor class −3 / +4, attack bonus ±1, save DC ±1.
- **`balanceCheck`** reads typical and the band from that file, and returns the source as
  `{ kind: 'srd' | 'card', n, monsters, widths }`.
- **The display:**
  - Each row shows value, "typical N" (a tooltip on the word "typical" gives its source), the centred bar,
    and the offset: "13% under", "1 over" or "On typical", or "Well under (53%)" outside the band.
  - The source line is the brief's three cases. "How we arrived at these numbers" opens the brief's list,
    and the card is linked at a sparse CR only.
  - The check line on the bar reads "Balance at CR 5: close to typical", or names the stats out of band.
  - The card's edit hint says "well over typical (15)".
- **The generator page's footer** (`wordpress/rpg-companion-statblock-generator.php`) credits the two posts
  instead of `?p=8130`. The other tools' footers still link `?p=8130`, which is their own subject.
- **Not done:** pointing the linter's band rules at the module (step 5 of the brief). Generation's
  correction loop acts on `hp-band` and `ac-band` (`format-2024/generate.mjs`), so that change moves sheets
  and belongs with the generator switch.
- **Still not built:** Defense, Offense and Overall, which wait for damage per round as the brief says.

**Values that still fall as CR rises** (one point, or 3 hit points; CR 9's three-point jump is gone):
- 2024: hit points CR 6 to 7 (123 to 120), save DC CR 5 to 6 (15 to 14).
- 2014: armor class CR 3 to 4 (14 to 13), attack bonus CR 1/8 to 1/4 (4 to 3), save DC CR 6 to 7 (15 to 14).

**Calibration (pinned in `balance-check.spec.js`), inside the band on every judged stat:**

| | Published monsters at rich CRs, beasts included | All published monsters |
|---|---|---|
| 2024 | 139 of 224 | 194 of 329 |
| 2014 | 118 of 202 | 171 of 327 |

No official monster has an arithmetic finding.

**The generated sample (both forties), inside the band on every judged stat:**

| | Rich CRs | Sparse CRs |
|---|---|---|
| 2024 | 17 of 23 | 20 of 23 |
| 2014 | 16 of 20 | 5 of 14 |

2014 at sparse CRs is low because the generator's 2014 path builds to the DMG table, not the 2018 card.
That is part of the generator decision.

**Tests** (23 in the spec): the file rebuilds identically; source selection against counts made from the
raw data; the line at 10 (CR 8 and 9 on the card; CR 9's attack bonus not above CR 10's); sparse values
equal to the transcribed cards; rich values equal to recomputed medians; typical inside its band with room
on both sides at every CR; both calibrations and the generated sample.
Mutations, each red:
- the line put back at 8 (4 tests);
- the 2014 card's hit points at 2 times damage instead of 3 (1 test).

**Not yet scoped: the generator switch.** "Move the generator to the v2 card" could mean:
- 2024 damage at 6 + 6 × CR, with legendary monsters at 7.5;
- AC 14 + CR/3, undoing a deliberate CR 20 choice in `cardBudget`;
- CR 0 to 1/2 damage of 1, 3, 6 and 9;
- the 2014 path from the DMG table to the 2018 card;
- the band rules pointed at the module.

Each one changes generated sheets, and both forties must be re-recorded. It needs its own order.
