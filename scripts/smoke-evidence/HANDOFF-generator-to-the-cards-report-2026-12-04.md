# Report: the generator on the business cards (Opus, 4 December)

Work order: `plans/HANDOFF-generator-to-the-cards-2026-12-02.md`, section 13 (Fable's fix-ups after the 3 December
stop) and then Parts C and D. Blocks: `BLOCKS-the-forty-business-cards-2026-12-04.md` (GM forty) and
`BLOCKS-the-canary-business-cards-2026-12-04.md` (canary forty), with their `CHECK-` files.

**Done. No stop rule tripped.** The unit suite, build and mocked end-to-end suite are green, and both forties
replay exactly from the new tapes. Opus reports the mechanism numbers; whether the sheets are better is Fable's and
the owner's read.

## 1. Headline

- The generator now builds to the business cards in both editions (Parts A, B, E, F and the parked 7d items, as
  written on 3 December), with section 13's four fix-ups in.
- 2024 hit points and attack bonus are unchanged at CR 2 and up; the save DC moves only at CR 5 to 7 (Part E).
  Damage falls toward the card from CR 5 up, and 2014 attack bonus rises to the card.
- Checker failures: GM forty 5 → 7, canary 0 → 1. None is about a number and none is "too hot": three are free
  rows written badly on re-rolled sheets (section 5).
- 2014 sheets inside the band at sparse CRs: **7 → 8 of 14, not the 10 the order expected.** The six still outside
  are not built to the budget: three casters, two print bodies, one ooze (section 4.2).

## 2. Section 13, item by item

| Item | What was done | Proof |
|---|---|---|
| 13.2 spell margin | An at-will damage spell may now sit up to **4** over one hit (was 2): `AT_WILL_MARGIN` in `reskin/generate.mjs`. | The five spellcaster tests pass; set back to 2, all five go red. |
| 13.3 routine pins | Eight tests re-pinned to the card's numbers (list in section 7). | Each new number is the card formula's, written in the comment. |
| 13.4 CR 5 save DC | The nine CR 5 donors' authored DC raised 13 → 15 (the field and the save rows). No CR 6 or 7 donor was caught. **Two grapple escape DCs were raised by mistake and put back**; escape DCs are not save DCs. | 156 of 156 scaled sheets identical before and after: 13 donors at their own CR and one either side, both editions, with and without flight. |
| 13.5 four donors' damage | brute-21 melee 11d8+7 → 8d8+7 and ranged 8d10 → 6d10 (162 against 165); caster-12 4d10+5 → 3d10+5 (84 against 78); brute-9-juggernaut 7d8+4 → 5d8+4 (64.7 against 60); lurker-2-trap 2d8+4 → 3d8+4 (17 against 18). | The same 156-sheet comparison: identical. |
| 13.6 CR 1/2 overshoot | See below. | `scale.spec` "every pilot CR lands in the summed band" passes; it failed before the fix. |

**The CR 1/2 overshoot.** The solver in `scaleDonor` lands correctly: 5 a hit at CR 1/2, 10 a round against a card of
9. The dice helper then picks the larger die whenever it is within a point of the closest (`attackDamageDiceFor`, "the
LARGER die wins"), so a budget of 5 with a +3 modifier ships 1d6 + 3 = 6 and two attacks read 12. That rule is
deliberate and runs at every CR, so it was left alone. Instead, after the solver, the hit steps down while the dice
the row will actually carry put the round over the band top. A round already under the top never enters the step.

Measured over every sheet the generator can build (`pickDonor` for every role and style, CR 0 to 30, both editions,
with and without flight: 3,672 sheets): **148 move, all at CR 1/8 and CR 1/2; none at CR 1 or above.**

| CR 1/2, by the summed read | skirmisher | artillery | brute | caster | lurker | defender | dragon | ooze |
|---|---|---|---|---|---|---|---|---|
| 2024 before (card 9, top 11.25) | 12 | 12 | 10 | 12 | 12 | 10 | 10 | 10 |
| 2024 after | 10 | 10 | 10 | 10 | 10 | 10 | 10 | 10 |

Left over, not fixed: at CR 1/8 a two-attack body (skirmisher, artillery, dragon) still reads 4 to 5 against a band
of 2.25 to 3.75, because two of the smallest possible hits already clear it. That is a Multiattack question, not a
dice one, and the scaling law does not test CR 1/8.

## 3. Part C: the re-record

- **Kept every answer whose prompt still matched.** Both forties were re-recorded with `--pass-through` from the
  tapes the specs read, so only calls whose prompt the budget changed went live. The budget numbers sit in the prompt
  that names the creature, so **13 of 39 GM sheets and 13 of 38 canary sheets came back as new creatures** under the
  same request; the rest kept their identity.
- **The three sheets that never replay** (GM 40 Mayor Fitch; canary 22 Goblin Boss and 36, a blank form) cannot be
  made by pass-through, so each was recorded fresh with `--record --only N` and put back under its number. Canary 36
  is now "Vespersheen Warden" (was Sarnoth).
- **The scoreboard judge was recorded in a second pass.** The first pass ran with `--no-judge`, which left each tape's
  last judge call stale. A second pass-through over the installed tapes (every other answer served) recorded the
  judge calls; every sheet was checked unchanged by that pass.
- **File numbers restored.** A replay numbers files by run position, so the second pass renamed canary 23 onward. The
  final folders were assembled in order with each file's name, input and sheet checked, and installed as
  `gm40-2026-11-25` and `baseline-2026-11-25`: 40 files each, as before.
- **Strict replay from the installed tapes: GM 39 of 39 exact (1 skipped), canary 38 of 38 exact (2 skipped)**, the
  same skips as before.

## 4. Part D

### 4.1 The budget table

HP / AC / attack / DC / damage, and legendary damage.

| CR | 2024 before | 2024 after | leg. | 2014 before | 2014 after | leg. |
|---|---|---|---|---|---|---|
| 0 | 3 / 14 / +4 / 11 / 2 | 3 / 13 / +2 / 9 / 1 | 5 → 5 | 3 / 13 / +3 / 13 / 1 | 3 / 13 / +4 / 11 / 1 | 5 → 5 |
| 1/8 | 9 / 14 / +4 / 11 / 4 | 9 / 13 / +3 / 10 / 3 | 5 → 5 | 9 / 13 / +3 / 13 / 3 | 9 / 13 / +4 / 11 / 3 | 5 → 5 |
| 1/4 | 15 / 14 / +4 / 11 / 6 | 15 / 13 / +3 / 10 / 6 | 10 → 10 | 13 / 13 / +3 / 13 / 5 | 13 / 13 / +4 / 11 / 5 | 10 → 10 |
| 1/2 | 24 / 14 / +4 / 11 / 8 | 24 / 14 / +4 / 11 / 9 | 10 → 15 | 21 / 13 / +3 / 13 / 7 | 21 / 13 / +4 / 11 / 8 | 10 → 10 |
| 1 | 30 / 15 / +4 / 11 / 10 | 30 / 14 / +4 / 11 / 12 | 15 → 15 | 26 / 13 / +3 / 13 / 12 | 26 / 13 / +4 / 11 / 10 | 15 → 15 |
| 2 | 45 / 15 / +5 / 12 / 15 | 45 / 15 / +5 / 12 / 18 | 20 → 25 | 45 / 13 / +3 / 13 / 18 | 45 / 14 / +5 / 12 / 15 | 25 → 20 |
| 5 | 90 / 16 / +6 / 13 / 40 | 90 / 16 / +6 / **15** / 36 | 50 → 45 | 95 / 15 / +6 / 15 / 36 | 95 / 15 / +6 / 15 / 30 | 45 → 40 |
| 8 | 135 / 17 / +8 / 15 / 60 | 135 / 17 / +8 / 15 / 54 | 75 → 70 | 136 / 16 / +7 / 16 / 54 | 136 / 16 / +8 / 15 / 40 | 70 → 50 |
| 10 | 165 / 17 / +9 / 16 / 75 | 165 / 17 / +9 / 16 / 66 | 95 → 85 | 178 / 17 / +7 / 16 / 66 | 178 / 16 / +9 / 16 / 50 | 85 → 65 |
| 13 | 210 / 18 / +10 / 17 / 100 | 210 / 18 / +10 / 17 / 84 | 145 → 125 | 184 / 18 / +8 / 18 / 84 | 184 / 17 / +10 / 17 / 65 | 125 → 95 |
| 15 | 240 / 18 / +11 / 18 / 115 | 240 / 19 / +11 / 18 / 96 | 170 → 140 | 212 / 18 / +8 / 18 / 96 | 212 / 18 / +11 / 18 / 75 | 140 → 110 |
| 17 | 270 / 19 / +12 / 19 / 130 | 270 / 20 / +12 / 19 / 108 | 190 → 160 | 256 / 19 / +10 / 19 / 108 | 256 / 19 / +12 / 19 / 85 | 160 → 125 |
| 20 | 330 / 20 / +14 / 21 / 150 | 330 / 21 / +14 / 21 / 126 | 190 → 160 | 300 / 19 / +10 / 19 / 132 | 300 / 20 / +14 / 21 / 100 | 165 → 125 |
| 24 | 515 / 21 / +16 / 23 / 200 | 515 / 22 / +16 / 23 / 150 | 250 → 190 | 487 / 19 / +11 / 21 / 204 | 487 / 21 / +16 / 23 / 120 | 255 → 150 |
| 30 | 815 / 22 / +19 / 26 / 275 | 815 / 24 / +19 / 26 / 186 | 345 → 235 | 676 / 19 / +14 / 23 / 312 | 676 / 23 / +19 / 26 / 150 | 390 → 190 |

### 4.2 The generated sample (`GENERATED_SAMPLE`)

Sheets inside the band on every stat, by edition and by where the typical value comes from:

| | 2014 card CRs | 2014 SRD CRs | 2024 card CRs | 2024 SRD CRs |
|---|---|---|---|---|
| Before | 7 of 14 | 17 of 20 | 19 of 23 | 19 of 23 |
| After | **8 of 14** | 18 of 20 | 19 of 23 | 19 of 23 |

No cell fell. The order expected the 2014 card cell to reach at least 10 of 14. The six still outside are not built
to the budget, and five of them were outside before for the same reason:

| Sheet (canary unless marked) | Outside on | Why the budget does not govern it |
|---|---|---|
| Madame Zolga (GM 28, CR 8) | damage 61 against 40 | caster: the page prices her spell list |
| Sunbone Archlich (18, CR 20) | attack +11 against +14; damage 186 against 125 | caster: at-will spells priced (numbers identical to the old sheet) |
| Ilvareth Dusksong (28, CR 12) | damage 108 against 60 | caster: the Archmage's list |
| Hydra (07, CR 8) | HP 184 against 120; damage 10 against 40 | print body; damage, see section 5 |
| Exiled Stone Giant (32, CR 9) | DC 18 against 15 | print body: the Stone Giant's own array |
| Vault-Slick Devourer (30, CR 9) | AC 10 against 16 | the ooze shape |

### 4.3 The checker's failing sheets

| Forty | Before | After |
|---|---|---|
| GM | 5: Bramwel Coalspur, Gelatinous Cube, Lady in the Reeds, Rimewake Creeper, Cliffroad Outrider | 7: Brannoc Emberwrought (07), Emberspit Broodspider (13), Gelatinous Cube, Lady in the Reeds, Crevassal (24), Cliffwing Outrider (30), Hat-Thief Monkey (37) |
| Canary | 0 | 1: Drowned Antiphon (10) |

Five of the GM seven are the same requests failing the same gates as before (07, 16, 20, 24 and 30; 24 also gains
`engine-needs-key`). The two new ones and the canary's one are in section 5. Nothing fails as too hot. GM clause
coverage is unchanged: 31 of 105 dropped either way.

### 4.4 2014 damage per round, sheet by sheet

Sustained (the attack routine) and summed (the page's best three rounds), against the 2014 card. Pasted from the
script output (`dmgRead(m, '2014')` on each tape's sheet):

| Sheet | CR | Sustained | Summed | Card |
|---|---|---|---|---|
| GM 05 Butcher of Karrow | 6 | 39 → 33 | 39 → 33 | 35 |
| GM 08 Sharptooth Whisper / Whisperclaw | 6 | 44 → 34 | 44 → 34 | 35 |
| GM 16 Gelatinous Cube | 5 | 32 → 24 | 32 → 24 | 30 |
| GM 20 Lady in the Reeds | 5 | 32 → 24 | 32 → 24 | 30 |
| GM 23 Captain Iress Vane | 9 | 63 → 39 | 63 → 39 | 45 |
| GM 25 Grumm | 6 | 39 → 39 | 39 → 39 | 35 |
| GM 28 Madame Zolga | 8 | 51 → 36 | 61 → 61 | 40 |
| GM 32 Drowned Shade | 6 | 38 → 28 | 38 → 28 | 35 |
| GM 39 Crown-Swallower / Sovereign Bog Toad | 5 | 32 → 26 | 32 → 26 | 30 |
| canary 10 Drowned Antiphon | 10 | 60 → 46 | 60 → 46 | 50 |
| canary 14 Heart of the Glacier / Rimewake Colossus | 15 | 68 → 50 | 89 → 77 | 75 |
| canary 25 Oathbound Bulwark / Oath-Iron Sentinel | 11 | 44 → 36 | 44 → 36 | 55 |
| canary 30 Reliquary Ooze / Vault-Slick Devourer | 9 | 54 → 40 | 61 → 40 | 45 |
| canary 32 Grumalk / Exiled Stone Giant | 9 | 56 → 48 | 63 → 48 | 45 |
| canary 33 Reed-Temple Warden | 5 | 42 → 32 | 42 → 32 | 30 |
| canary 37 Meshrin | 8 | 54 → 33 | 54 → 33 | 40 |
| canary 39 Vellick / Hired Hand | 5 | 33 → 24 | 33 → 24 | 30 |

The full list of 34 (print bodies included) is in the scratchpad's `sus2014.txt`. **The owner's 2 October case:** a
2014 mounted skirmisher at CR 10 now sustains **39 a round at +9**, against the old complaint of 38 at +7; the page
reads its summed damage at 62 against the card's 50, because the Trampling Rush counts in the best three rounds.

### 4.5 Blocks and checker files

`BLOCKS-the-forty-business-cards-2026-12-04.md`, `BLOCKS-the-canary-business-cards-2026-12-04.md`, and
`CHECK-the-forty-business-cards-2026-12-04.md`, `CHECK-the-canary-business-cards-2026-12-04.md`, all in
`scripts/smoke-evidence/`.

## 5. For Fable and the owner to read

1. **2024 CR 5 sheets mostly read save DC 14, not Part E's 15.** The engine derives the DC from the sheet:
   8 + proficiency + the best ability modifier ("save dc derived" in the trace). At CR 5 the best modifier is often
   +3, so 14. Sheets in the forties: Korrak Stormhide 14, Slagbound Crucible 14, Dunegorge 14, Well Drowned 15. CR 6
   and 7 sheets mostly read 15. The page's ±2 band reads 14 as inside. Not changed; Part E's intent may need the
   derivation to follow.
2. **2014 sheets at CR 5 to 9 now read about 0.8 to 0.9 of the card** (section 4.4: 24 against 30 at CR 5, 39 against
   45 at CR 9). Inside the band, on the low side. The engine prices a recharge area at two targets (the DMG method)
   and the page's read counts one, so the engine stops a little under what the page reads as typical.
3. **The Hydra (canary 07) lost its breath weapon in the re-roll.** The same idea, a cloud of scalding smoke, came
   back; last time the fitting call refused every template and wrote a damaging breath, and this time it picked a
   no-damage zone template ("Scalding Smoke (1/Day)", moved to Bonus Actions). One sheet, by chance. The page still
   cannot count "as many Bite attacks as it has heads", so the Hydra reads 10 a round (parked for the action forms).
4. **The new checker failures are writing slips on re-rolled rows, not numbers:**
   - Emberspit Broodspider: a trait deals damage with no trigger, attack roll or save;
   - Hat-Thief Monkey: "Grip and Glide" promises a grapple the text lacks;
   - Drowned Antiphon (kept its typed name, re-rolled its signature): "One Voice" names DC 17 without saying which
     save.
5. **2024 casters may take more at-will damage spells** with the margin at 4. That was the point (the Lich's Fireball,
   the dragons' Scorching Ray), but a caster with a big hit can now also hold a 4-over spell. No checker "too hot" on
   either forty.

## 6. Stop rules

| Rule | Result |
|---|---|
| 1. A 2024 sheet at CR 2+ changes its HP, attack or DC budget | Holds: table 4.1. Two sheets' HP moved by re-roll (Well Drowned came back Medium with a climb speed; Thunderhead Whelp came back as a different drake), not by budget. |
| 2. Checker failures up by more than two, or a sheet newly too hot | Holds at the limit: GM +2, canary +1, none too hot. |
| 3. More than a handful of judgment calls | Six were the 3 December stop; section 13 answered them. |
| 4. A donor's own law stops holding | Holds: every donor law passes after 13.4 and 13.5. |
| 5. Anything needs a word list | No. |
| 6. A 3 December law goes red on the new tapes | Holds: row-places, "not counted", the CR round trip and row-notes stay green unchanged. |

## 7. Tests changed

Re-pinned where the number follows from the card (13.3):

- `card-budgets.spec.js`: CR 8 damage 60 → 54; CR 1/2 8 → 9; CR 20 150 → 126; CR 26 225 → 162; legendary CR 10 95 →
  85; dragon CR 15 170 → 140; the Skorvith comment's target 60 → 54.
- `budgets-2014.spec.js`: CR 10 AC 17 → 16, attack +7 → +9, damage 66 → 50; CR 1/2 attack +3 → +4, DC 13 → 11, damage
  7 → 8; 2024 CR 10 damage 75 → 66; the horseman's attack 7 → 9, and its two floors now read off the target (0.9 and
  two thirds) instead of 59 and 45.
- `canaries.spec.js`: the big ogre's club at least 17 (the CR 5 brute's whole hit on the card), was 19.

Rewritten to read the law against the row instead of a fixed number:

- `generate.spec.js`, the upcast law: "under the row rises" now uses Ice Storm at CR 25 (base 25, row 30). On the
  card no caster row clears Cone of Cold's base 36 until CR 30.
- `generate.spec.js`, the Aegis: temporary hit points within 2 of the row's one hit, and over 20 (was at least 25).
- `widen-rather-than-drop.spec.js`: "leaves a row that deals damage alone" uses a 10-damage tick (was 14), so the
  separate recurring-tick pricing has nothing to do either.

Mutation proofs, each red: margin back to 2 (5 tests); upcast off; the Aegis at half a hit; the Aegis stuck at 10;
the CR 1/2 step removed (the scaling law).

Re-pinned to the new tapes (counts that follow from the sheets):

- `balance-check.spec.js` `GENERATED_SAMPLE`: 2014 card 7 → 8, 2014 SRD 17 → 18.
- `edit-help.spec.js`: attack rows 119 → 120 (117 linked, 3 left).
- `the-scoreboard-judge.spec.js`: 52 → 51 recorded judge calls.

## 8. How it was judged

- Unit suite (`src/tools/statblock-generator src/util src/components src/parchment`): 335 suites, 6,680 passed, 26
  skipped, none failed.
- `npm run build`: clean.
- `npm run test:e2e:mocked`: 124 passed.
- Both forties replay exactly from the installed tapes (section 3).
- `generate-2024.spec` "correctable violations are fixed without a retry call" failed once while two recordings were
  loading the machine. It passed alone three times and in every run since.

## 9. What is not committed

Everything is in the working tree: the 3 December freeze, the budget code, section 13's changes, the new tapes, the
evidence files and this report. The FAQ sentence in `wordpress/rpg-companion-statblock-generator.php` is now true and
can ship with the budget. Per the evidence order, the previous round's blocks file and its `CHECK-` file are
deletion candidates once nothing outside the folder names them; not deleted here.

## 10. Fable's read (4 December)

The work is sound and can be committed. I reviewed the code diff outside the tapes and re-measured the two items
section 5 left for me. One of Opus's explanations is wrong, and its cause is worth knowing.

**Section 5, item 1 (2024 CR 5 save DC), measured.** Of the 12 CR 5 sheets on the two forties, the derivation moved
the budget's 15 on 9: to 14 on 7 (best ability modifier +3) and to 16 on 2 (the Gelatinous Cube and the Air Elemental,
+5). At CR 6 and 7 it moved 1 of 13 (the Marsh Witch). So Part E lands as written at CR 6 and 7 and as 14 at CR 5,
because a CR 5 sheet's attack bonus is +6 (proficiency 3 + a +3 modifier) and 8 + 3 + 3 is 14. That is the sheet
agreeing with itself, and the page reads it inside the band. **Leave it.**

**Section 5, item 2 (2014 at 0.8 to 0.9 of the card): the cause is the dice step, not area pricing.** Scaled bare, a
2014 CR 5 two-attack donor has no recharge row at all, and the solver lands 14 a hit (28 of 30). The row then ships
12: `attackDamageDiceFor(14, 3)` offers 3d6 + 3 = 13 and 2d8 + 3 = 12, and "the larger die wins within a point"
takes the d8. Two attacks read 24 of 30. It is the same house rule behind the CR 1/2 overshoot, pushing the other
way. 2024 loses less (34 of 36 scaled bare) because its dice land closer at that size.

- Size: 2014 sheets that are neither casters nor print bodies read a median of about 0.87 of the card; 2024 about
  0.94. All inside the band.
- A fix would be the mirror of 13.6 (step the hit up while the shipped dice sit under 0.9 of the target). It moves
  sheets at CR 2 and up, so it needs a third re-record. **Parked, not ordered:** do it the next time a change to
  generation numbers forces a re-record anyway.

**Nothing is newly hot.** Every sheet the page reads "above" on damage after the change read "above" before it, on
the same or higher numbers (Sergeant Dunmore, Nib, Madame Zolga, Chapel Knellwright, the Archlich, Ilvareth Dusksong).

**Still open from the order's parked list (7d):** item 4 (a 2014 save DC at CR 21 and up reads high on published
monsters) and item 5 (a Multiattack that names different attacks). Item 5 belongs to the action-forms proposal.
Carry both forward before this order is retired.
