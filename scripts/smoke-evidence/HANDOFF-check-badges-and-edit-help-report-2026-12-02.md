# Report: the check adds up, and edit mode helps (Opus, 2 December)

Work order: `plans/HANDOFF-check-badges-and-edit-help-2026-12-02.md` (Fable). **All five parts are built.**

**One stop rule tripped, as the order meant it to.** Overall was on target for 63% of published 2014 monsters, under
the 7 in 10 line. The owner then ruled that attack bonus and save DC are normal within 2 points; with that, the line
is met in both editions. No generation code changed (section 7).

## 1. Headline

| | 2024 | 2014 |
|---|---|---|
| Published monsters whose Overall reads on target | **260 of 301 (86%)** | **230 of 298 (77%)** |
| ...of which have a stat outside typical | 114, and 85 of those are on target overall | 136, and 79 of those are on target overall |
| Generated sheets (both forties) whose Overall reads on target | 45 of 46 | 32 of 34 |

Published monsters here means every monster at CR 1/8 and up, beasts included; CR 0 is never judged.

**Overall on published monsters, by level:**

| | On target | Slightly under | Slightly over | Under | Over | Not enough info |
|---|---|---|---|---|---|---|
| 2024 | 260 | 23 | 13 | 2 | 0 | 3 |
| 2014 | 230 | 17 | 36 | 2 | 3 | 10 |

## 2. Part A: damage per round joins the check

- **Bundle size (stop rule 5).** Importing `dmgRead` from `reskin/checker.mjs` grew the shared `Statblock2024` chunk,
  which the encounter, NPC, dungeon and converter tools all load, from 54 kB to 766 kB. Instead, the damage read
  (`attackRowsOf`, `novasOf`, `sustainedOf`, `keepLargerAlternative`) and the small definitions it rests on (`gateOf`,
  `TEXT_GATE`, `SPELL_DAMAGE_AVG`, five helpers) moved unchanged into `reskin/damage-read.mjs`, which imports nothing.
  `checker.mjs`, `templates.mjs` and `generate.mjs` import and re-export them, so every caller is unchanged.
  Result: 54 kB to 73 kB (20 kB gzipped). Fable approved the move.
- **2014 through the page's own path** (stop rule 2): no 2014 non-beast is unreadable. Six read zero; all are casters
  or have no damage rows. At the rich CRs the medians sit on the 2018 card:

  | CR | 1/2 | 1 | 3 | 5 | 6 |
  |---|---|---|---|---|---|
  | Published median | 8 | 10 | 19 | 29 | 38 |
  | 2018 card | 8 | 10 | 20 | 30 | 35 |

  The 2014 corpus blocks and the page path give the same damage on all 327 monsters.
- **Typical:** the median at a rich CR. At a sparse CR, the card: 2024 6 + 6 × CR (the card's rows below CR 2),
  2014 the 2018 card. A sheet with Legendary Actions at a sparse CR is judged against 25% more. Width, measured:
  2024 −38% / +42%, 2014 −47% / +53%.
- **Spellcasters.** The order's rule, "a Spellcasting entry and no damaging attack row", matches no published monster,
  so it stays in `damagePerRound` as a guard for generated casters. The real case was different: the 2014 Mage,
  Archmage, Lich and Priest read 3 to 31 damage a round off a dagger, because the read prices a 2024 "1/Day: Fireball"
  line but not a 2014 spell list by slot.
  - **Added, in the order's own words ("a sheet whose damage is mostly spells reads far under"):** a sheet with a row
    named Spellcasting whose damage reads below its band gets "not enough info yet" on damage, so Offense and Overall
    read "not enough info". It is decided by structure and number only.
  - The 2024 casters are judged as before: the Mage and Archmage read on target overall; the Lich reads slightly
    under on offense (126 a round against a legendary 165).
- **A reader fix found on the way.** SRD 5.1 prints seven monsters' spears and daggers as "*Melee or *Ranged Weapon
  Attack:** +3" (two asterisks after the colon, a typo in the source). The shared attack reader in `lint.mjs` now
  accepts up to two asterisks, which brings back the attack bonus for the Guard, Mage, Archmage, Cult Fanatic,
  Merfolk and Tribal Warrior. The Gold Dragon Wyrmling's actions are missing from the source file itself.

## 3. Part B: Defense, Offense, Overall

- **The one scoring is `judge`** in `expected-values.mjs`, built as the order describes: scores 0 at typical and ±1
  at the band's ends, not clamped. Defense is hit points and armor class; Offense is damage and accuracy; Overall is
  the two together. The levels are on target up to 0.5, slightly under 1, and under or over at 1 and beyond, so
  exactly 1 is over.
- **The build calls the same `judge` on every published monster** and stores the counts. A test runs the page's
  `balanceCheck` over both corpora and requires the same tallies, so the stored counts and the page cannot disagree.
- **The owner's ruling** (attack bonus and save DC normal within 2 points) is in the data file as
  `{ low: -2, high: 2, ruled: true, measured: { low: -1, high: 1 } }`.
- **On the page:** three tiles under the rows, with Overall tinted when it is not on target. The line on the bar
  reads "Balance at CR 5: on target" or "runs a little hot", with any arithmetic count before it.

## 4. Part C: outside is not wrong

When a row is outside, a line under the tiles reads "Published monsters do this too: 114 of 301 have a stat outside
typical, and 85 of those read on target overall". The numbers come from the data file. The same fact is in "How we
arrived at these numbers".

## 5. Part D: the two corners

- **CR 0** flags nothing and shows no badges. A line gives the range: "CR 0 runs from a 1 hit point creature to a 13
  hit point one".
- **2014 at CR 21 and up** takes the 2024 card's hit points. The source line and "How we arrived" say so and why.
- **Known limit, left as it is:** 2014 save DC at CR 21 and up still reads high, because the highest DC on those sheets
  comes from a legendary action.

## 6. Part E: edit mode helps, on both cards

All of it is in `format-2024/edit-help.mjs`, as pure functions both cards call. None of it reads an attack's name or
wording.

- **E1, warnings beside the row.**
  - `balanceCheck` now carries each finding's `loc` and `expected`. The linter names the entry
    (`{ section: 'Actions', entry: 'Claw' }`), which survives reordering.
  - In both cards' edit mode, a finding shows under its row, and the hit point finding under the hit point line.
    The 2024 hint box keeps only what has no place of its own.
  - **Found and fixed:** while a score was being edited, the 2024 card's live check read stale saves and showed
    "DEX save 6 is not mod (4) or mod+PB". The saves and initiative that Save derives now come from one function,
    `deriveFromScores`, which the live check also uses.
- **E2, the fixes.**
  - Hit points: "Set dice to 11d6 + 11 (49 hit points)" (the nearest count of the sheet's own die, with the
    Constitution modifier per die) and "Set hit points to 27". When the nearest dice are the current ones, only the
    second shows.
  - A printed damage average gets "Set to 10".
  - Both are in each card's edit mode, and on the sheet bar's arithmetic fact in both editions; from the bar, a fix
    saves through the page's `updateMonster`.
  - **The other six arithmetic rules:** `pb`, `xp` and `initiative` follow from CR or Dexterity and are engine-owned
    on the 2024 card ("use Regenerate"), so a fix there is a CR control (Release 2). `saves` and `spell-dc-ability`
    need to know which ability a save or DC rests on, the same inference as E3. `save-dc-unsupported` has no single
    right number.
- **E3, an attack's ability.** A dropdown on each attack row (STR / DEX / CON / INT / WIS / CHA / none), prefilled by
  the ladder.
  - On the 80 recorded sheets, 116 of 119 attack rows are linked without the user. Three are left to pick: Brother
    Halric's Mace (Strength or Wisdom, with a Spellcasting entry), his Radiant Flame, and the Stone Golem's Force Bolt
    (no ability explains either).
  - A linked row's attack bonus, flat damage bonus and average follow the score, with a note ("+6 to +7, 16 to 17").
    A bonus beyond the ability (a +1 weapon) is kept.
  - The user's choice is saved on the row as `ability`; an inferred link is not written.
  - All 119 rows, moved up one modifier and back, return their exact text.
  - **For the generator order (Part F):** the field is named `ability` on each attack row, and the inference reads
    it first.
  - **Save DCs** (not linked, as ordered): of 68 on the recorded sheets, 45 are explained by exactly one ability,
    20 by several, and 3 by none.
- **E4, both cards.** All of E1 to E3 is built on the 2014 card (`Statblock.vue`) too.
  - Its hit point fix writes back into its one field in that field's own format ("52 (7d8 + 21)").
  - Entering edit mode now copies each row. Before, the edit rows were the saved monster's own objects, so a
    cancelled text edit was not really cancelled.

## 7. How it was judged

- Unit suite (`src/tools/statblock-generator src/util src/components`): 323 suites, 6,541 passed, 26 skipped, none
  failed, before the caster rule. After it, the balance spec passes 36 of 36.
- `npm run build`: clean.
- `npm run test:e2e:mocked`: 89 passed, including the two new edit-mode tests.
- **Both forties replay exactly:** GM 39 of 39, canary 38 of 38, on the final code. The damage read's move and the attack reader's fix changed no sheet.

**Tests:**
- `balance-check.spec.js` (36): damage data; the scoring (on typical, top of every band, glass cannon, the levels,
  missing stats, legendary); the corners; findings' place and number; the caster rule; the calibration, with the page
  and the stored counts agreeing; the generated sample.
- `edit-help.spec.js` (20): the hit point fixes, the ladder step by step, a recorded ability, relink, the 80-sheet
  counts, the sheet fixes.
- `tests/lifecycle/statblock-edit-help.spec.js` (2): 2024 and 2014 end to end.

**Mutations, each red:**
- 14 in the pure code: Constitution dropped, physical over mental, the melee/ranged form, a recorded ability winning,
  the +1 weapon kept, the Constitution modifier in the dice fix, the 2014 damage fix, legendary damage, exactly 1 is
  over, CR 0 unflagged, 2014 CR 21+ hit points, the ruled width, a finding's place, the glass cannon averaging.
- The caster rule.
- Two in the cards, caught end to end: the 2024 card following a score, and the 2014 card keeping the user's choice.

**Screenshots** (session scratchpad, `shots5/`):

| File | Shows |
|---|---|
| `a-on-target.png` | Tobias Crane, CR 5, all three tiles on target |
| `b-hot.png` | the same sheet at 160 hit points and AC 19: Defense over, Overall "Runs a little hot", the hit point fixes on the bar, the "published monsters do this too" line |
| `c-cr0.png` | a CR 0 sheet: rows, no flags, no tiles, the range line |
| `d-2014-cr24.png` | the 2014 Ancient Red Dragon, "How we arrived" open: the 2024 card's hit points, legendary damage 150 |
| `e-hp-fix-offered.png`, `f-hp-fixed.png` | the 2024 card's hit point fixes, before and after |
| `g-attack-before.png`, `h-attack-after.png` | Dexterity 16 to 18: three attack rows move, each with its note |

## 8. For Fable and the owner

1. **2014 offense reads hot more often** than 2024 (36 "slightly over" against 13). Beasts carry much of it (46 of 71
   2014 beasts read offense over). Typical leaves beasts out by the owner's brief; this is the known consequence.
2. **The 2014 spell read.** 2014 casters now say "not enough info yet" on damage. Pricing a 2014 slot list would make
   them readable; that change is in `damage-read.mjs`, which generation shares, so it belongs with the generator order.
3. **A 2014 save DC at CR 21 and up** reads high (above).

## 9. After the owner's read (2 December, later)

1. **Ability scores are held to 1–30** on both cards. A score outside snaps back when the box is left, and the 2014
   card no longer saves one (`clampScore`, edit-help.mjs). Both e2e tests type a negative score and check what is
   stored.
2. **A row whose numbers followed a score flashes once** (about 1.2 seconds). Both its text box and its note are
   re-keyed so the animation plays. A text box cannot colour part of its text, so the note says what moved. Reduced
   motion turns the flash off.
3. **Damage per round is the best three rounds of a fight, spells included** (the owner's method;
   `format-2024/spell-damage.mjs`), for every sheet.
   - **What a round can be:** the creature's attacks (always available), a limited ability (Recharge, once a day), or
     one use of a spell (at will; N per day, "each" or a shared pool; a slot level's slots going to its best spell of
     that level or lower, cast at its own level).
   - **How a round counts:** each use counts once, legendary damage is added to every round, and an area spell or
     ability counts two targets.
   - **The spell table** (`src/data/spell-damage.json`): 35 damaging spells per edition, read from the SRD API
     (dnd5eapi.co, /api/2014 and /api/2024), then corrected by hand against each spell's text. The API listed only the
     first part of Flame Strike, Ice Storm and Ice Knife, one ray or dart for Scorching Ray and Magic Missile, and
     numbers that are not damage (Sleep, Dimension Door, Teleport and others). Cantrips gain a die at caster level 5,
     11 and 17, read from "Nth-level spellcaster" or the CR.
   - **Every spell the table does not price on a published caster is a utility spell** (Detect Magic, Invisibility,
     Hold Person), so the page does not list missing spells. It shows the three rounds that made the figure ("Best
     three rounds: Cone of Cold 72 (two targets) · Fireball 56 (two targets) · Fireball 56 (two targets)") whenever a
     spell or limited ability is among them, and "How we arrived" says how damage is read.
   - **Effect on published monsters:** about 290 per edition unchanged. Moved: casters (2014 Mage 4 to 61 a round,
     2014 Lich 31 to 96), legendary monsters, whose legendary damage now adds to a breath round (2024 adult dragons
     +15 to 20%), and a few mephits with two limited abilities.
   - **The "not enough info" rule for casters** now applies only to a caster none of whose spells the table prices.
   - **Page only.** The engine's `sustainedOf` is untouched.
4. **One stat far out sets its side alone** (`sideOf`, expected-values.mjs). The owner's CR 10 Pumpkin King at 22 hit
   points read defense "slightly under", because an armor class above typical was averaged against it. A stat more
   than twice its band's width from typical (score beyond 2) now decides its side. The same sheet reads defense
   "Under" and overall "Runs soft".

   | Rule, measured on published monsters | Overall on target, 2024 | 2014 |
   |---|---|---|
   | Plain mean | 87% | 75% |
   | Any stat outside its band takes over | 67% | 55% |
   | Stretch each step past the band ×2 | 81% | 68% |
   | **A stat beyond twice its band takes over (built)** | **85%** | **73%** |

**Mutations, each red:**
- the far-out rule;
- legendary damage on a spell round, and on a breath round (the first version of this test survived both; it now
  checks exact sums);
- a slot taking its level's best spell;
- cantrip scaling;
- "each" against a shared pool;
- an area spell counting two targets.

**Parked for the generator, as the owner asked:** section 7d of `plans/HANDOFF-generator-to-the-cards-2026-12-02.md`:
- the best three rounds as the engine's one damage read;
- one spell table;
- each attack's `ability` recorded;
- the 2014 save DC at CR 21 and up.

Screenshots: `shots6/a-mage-2014.png` (the Mage's three rounds) and `shots6/b-pumpkin-22hp.png` (defense "Under",
overall "Runs soft").
