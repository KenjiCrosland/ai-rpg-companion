# Report: the balance check on pasted homebrew

**From:** Opus, 27 December 2026. **For:** Kenji. Builds `plans/HANDOFF-balance-check-homebrew-order-2026-12-27.md`,
every part, with your rulings of the same day (yes to G, H, I and N; question 2 as recommended; defense not weighed;
the reporter's sheets as fixtures).

**Waiting on you:** the 54 published-monster moves in section 3 (three of them large), the five template cards in
section 5, and the four pre-existing faults in section 7 (none fixed).

## 1. The four reported sheets, before and after

Pasted through the page's own parser, read by the page's own check (`scripts/measure-check-thirdparty.mjs`).

| Sheet | Damage per round | Save DC | What the number names as not counted |
|---|---|---|---|
| CR 9 monk | 22 below → **55 in** (typical 60) | none → **18** | — |
| CR 12 fey (the emu) | 11 below → **44 below** (typical 78) | 16 → 16 | Fiery Rejuvanation, Wing Flap |
| CR 6 wizard | 43 in → **53 in** (typical 45) | none → **14** | Overly Prepared, Syluné's Viper |
| CR 10 archfey | 12 below → **72 in** (typical 63) | 18 → 18 | Conjure Fey and the non-SRD spells it lists |

- **Monk:** the Flurry ("makes three of Fist, Grapple or Shove in any combination") is three Fists in every round.
- **Emu:** Radiant Flames is counted, 22 to two targets, read from its sentence (question 2). Wing Flap is a bonus
  action, so per your ruling it is named at the number instead of counted. If it were counted the emu would read 66,
  "in". It still reads "below" because its one attack is weak for CR 12.
- **Wizard:** all seven action rows are now rows, where four were lost before. The Venomous Bite and the Energy Blast
  count.
- **Archfey:** its second Spellcasting row is read (Prismatic Spray twice, Moonbeam). Its legendary "makes one weapon
  attack" adds three longbow shots a round.

## 2. What was built, part by part

| Part | What | Where |
|---|---|---|
| C | A markdown paste's own `***Name.***` marks name its rows. A list item never does. A formatted copy's names still win. | `paste-names.mjs` `namesFromMarks`, `statblock-text-parser.mjs` |
| B | The round's action is chosen from Actions. An attack under Reactions was priced as the action (a Knight read 40 for 15). | `damage-read.mjs` `sustainedOf` |
| A | Bonus-action attacks, and bonus-action routines of the sheet's own attacks, are added to every round, or to as many rounds as their limit allows. | `bonusAttacksOf` (reuses the Multiattack readers), `bestThreeRounds` |
| J | Every "Spellcasting" and "Innate Spellcasting" row is read, and their uses pooled. | `spell-damage.mjs` `spellcastingRowsOf` |
| K | 41 spells added to the spell table, read by hand from each spell's SRD text. Every other SRD damage spell is listed with its reason for having no figure (summons, smites and marks, Hellish Rebuke, long casting times, battlefield-dependent, Wish). A spell priced in one edition only (2024's Conjure Fey) is no longer priced on a 2014 sheet. | `src/data/spell-damage.json`, `spellDamage` |
| L, E | The damage stat carries what it left out: rows with damage no read counts (Traits, Actions, Bonus Actions), and spells with no figure. The Details panel names them under the damage row, and the strip's tooltip says it. | `balance-check.mjs` `leftOut`, `BalanceDetails.vue`, `SheetBar.vue` |
| D | A 2014 breath option priced through its "Breath Weapons" menu is tagged as counted. 20 published dragons were tagged "can't read this row". | `novasOf`, `damagePartsOf` |
| M, O | Two standing sentences: Defense names this sheet's resistance and immunity lines and its reactions, from fields only; damage per round counts damage only, not conditions or control. No number moves. **Not as the order said:** at rest in the panel they pushed the full check 61 px past the side panel at 1280 × 720, which your 3 December ruling forbids. So they are the tooltip on the **Defense** and **Offense** tiles, and a line in "How we arrived at these numbers". | `balance-words.mjs`, `BalanceDetails.vue` |
| F | A row the sheet's own edition doesn't read is read in the other edition's wording. SRD 5.1 monsters on a 2024 sheet read the same damage on 314 of 317 (was 237); SRD 5.2.1 monsters on a 2014 sheet, 329 of 330 (was 287). The four left differ only by the spell's damage in that edition, which is right. | `readRowsView` |
| G | A limit in a name in any letter case, anywhere in the name ("(recharge 6)", "Energy Blast (6/Day) - …"). | `gateFromName` |
| H | An attack without print's label ("+8 to hit … Hit: 7 (1d8 + 3)"). | `attackRowsOf`, the check's attack bonus |
| I | A caster's "spell save DC N", and "saving throw, DC N", are save DCs. | `checkSaveDcsOf` (`expected-values.mjs`) |
| N | A legendary "makes one attack" / "makes one weapon attack": the attack it names ("with its hooves"), else the strongest in Actions. | `sustainedOf` |
| Q2 | A save in Actions with damage, no limit, that the Save form doesn't fit is a round the monster can take instead, priced from its sentence. In Bonus Actions it is not counted and is named at the number. A GM can enter **0** in "counts as" to take out any row, and the link is offered on these rows. | `unlimitedSavesOf`, `declaredOf`, `DeclareBox.vue` |

**Deliberately not changed.** The parts below don't touch the generator's own readers:

- The linter's attack-bonus and save-DC reads (its band rules gate generation). H and I live in the check's own
  readers, which the typical-values build also uses.
- The engine's `spellNova` and `dmg`.
- A, the bonus saves and question 2 are page-only additions, as bonus-action saves already were.

## 3. Published monsters that move (for your approval)

The guard is `published-check-guard.spec.js`, over all 647, with each move named by the part that caused it.

**Save DC, now read (part I):** 41 monsters. Most read none before:

- 2024: Mage, Archmage, Druid, Priest, Deva, Oni and the hags.
- 2014: Lich 18 → 20 and Solar 23 → 25, where the spell DC is higher than any other.
- The 2024 Ice Devil and Stone Golem take their DC from "spell save DC 17" in a casting row.

**Damage per round:** 13 monsters.

| Monster | Before → after | Part | Comment |
|---|---|---|---|
| 2024 Gnoll Warrior, Giant Hyena | 6 → 8, 10 → 13 | A | "Rampage (1/Day) … makes one Bite attack" |
| 2014 Oni, Efreeti | 30 → 44, 40 → 42 | J | Innate Cone of Cold; Wall of Fire |
| 2014 Xorn | 39 → 31 | F | Four attacks were priced as three Bites; now 3 × 6 + 13 |
| 2014 Unicorn | 30 → 52 | N | Legendary Hooves, 3 × 11. Before, its Heal Self's *healing* was counted as 11 damage (section 7) |
| **2014 Mummy Lord** | **50 → 155** | N | Legendary "makes one attack with its rotting fist", 3 × 35 a round, the counting rule the check already uses for every legendary action |
| 2024 Bulette, Constrictor Snake, Gelatinous Cube | 34 → 38, 6 → 7, 12 → 20 | Q2 | Deadly Leap, Constrict, Engulf: fair reads |
| 2014 Gelatinous Cube | 10 → 20 | Q2 | Engulf |
| **2014 Succubus/Incubus** | **6 → 32** | Q2 | Draining Kiss needs a charmed target: the order called this read wrong, and you approved counting anyway |
| **2014 Androsphinx** | **107 → 139** | Q2 | Third Roar is the third of a 3/Day roar, not at will: wrong, as the order said |

The recorded generated sheets: one moves. The 2014-shaped Vampire of `baseline-2026-11-25` goes 75 → 81, because its
2024-worded "…and uses Bite" is now read (part F). Every earlier order's guard applies this order's moves from one
fixture (`fixtures/homebrew-order-moves-2026-12-27.json`, through `srd-data-orders.mjs`).

## 4. Typical values, rebuilt once

| Edition | Typical damage that moved | Damage band (× typical) | Save DC |
|---|---|---|---|
| 2024 | CR 1/2 7 → 7.7; CR 2 15 → 16 | 0.69–1.42 → **0.65–1.40** | Band unchanged (ruled ±2); measured on 79 monsters, was 70 |
| 2014 | CR 2 14 → 15.3; CR 4 22 → 24 | 0.60–1.40 → **0.59–1.35** | Band unchanged; measured on 71, was 64 |

No typical hit points, Armor Class, attack bonus or save DC moved.

Published monsters with Offense on target:
- 2024: 217 → 225.
- 2014: 179 → 169. More 2014 monsters now read a little hot, mostly the legendary and caster reads above.

## 5. The maker's templates, and five cards now at the edge (your call)

**The signature slot's figures moved with the rebuilt band.** The CR 5 grappler went from 14 / 77 / 38 to 13 / 74 / 37.

**A bug the narrower band exposed, fixed.** "+ Add save" opened the Save form with the dice nearest the slot's area
figure, and those can average a point over it (37 became 11d6, 38). Taking the slot at its word then left the sheet
reading over. The slot now never seeds dice that average more than the figure it says fits (`SignatureSlot.vue`).

**Five template cards at the edge.**

The 2014 band narrowed, so five 2014 template cards now sit just past an edge their 2024 twins are inside. Their
damage didn't change:

- skirmisher-hurler at CR 5: 39 against a high edge of 38.7
- caster-warpriest at CR 17: 148 against 143.4
- defender-warden at CR 11: 32 against a low edge of 32.4
- dragon at CR 15: 127 against 126.6
- dragon at CR 16: 137 against 135.0

They are named in `templates-2014.spec.js` (`AT_THE_EDGE_2014`) rather than fixed. Nudging the 2014 template scaling
is outside this order. The recorded 2014 Owlbear (28 at CR 3) also now reads just above (the edge went 28 → 27).

## 6. Third-party monsters

1,527 monsters from Tome of Beasts 1 to 3 and Creature Codex (Open5e API), downloaded to the git-ignored
`scripts/.cache/`. The control (the API's SRD through the same converter) reads the same as our file on 311 of 317.

| | Before | After |
|---|---|---|
| Damage verdicts | in 1,017, below 375, above 135 | in 1,043, below 313, above 171 |
| Damage read 0 or none | 23 | 9 |
| Sheets with a damage row no read counts | 650 | 547 |
| Actions: a save no read counts | 116 rows | 0 |

What is left is mostly traits that add damage to attacks ("its slam attacks do 28 (8d6) fire damage", 284 rows) and
limited non-save actions. All of it is now named at the number.

## 7. Found, not fixed

1. **A legendary action's healing dice are counted as damage.** The legendary text read sums every dice figure, so the
   2014 Unicorn's "Heal Self … regains 11 (2d8 + 2) hit points" read as 11 legendary damage. It is now outranked by
   the Hooves, but the read is unchanged.
2. **2014 Contagion is priced at 2024's 49.5.** The table has only a 2024 figure, and 2014's Contagion deals no
   damage. The 2014 Mummy Lord's Contagion round reads 49.5. It needs an edition-level "deals no damage", which the
   table doesn't have.
3. **"Recharge 4–6" with an en dash counts as one use.** The hyphen form counts as two. Three SRD 5.1 monsters write
   the en dash. G changed only letter case, as ordered.
4. **A spell typed by hand may not be an SRD spell at all.** The archfey lists Friends, Armor of Agathys, Crown of
   Madness and a misspelled Prestidigitation. The check can't tell whether they deal damage, so the caveat says "Spells
   not counted (not priced in the SRD table)", never that they deal damage.

## 8. Tests

- **`homebrew-check.spec.js` (23 tests):** the four fixtures and written rows in the same wordings, one or more per
  part. Each part's code was taken out in turn (14 mutations) and each turned its own test red; restored after.
- **`published-check-guard.spec.js`:** all 647 published monsters' five numbers against
  `fixtures/published-check-baseline.json` (written before any change by `scripts/snapshot-published-check.mjs`),
  failing on any unnamed move.
- **Paste:** the parser's read of all 5,064 corpus blocks compared before and after. Six blocks move, all
  Homebrewery, each a row that was folded into the one above and is now its own (the Dryad's Speak with Beasts and
  Plants, the Kraken's Tentacle Attack or Fling, the Flesh Golem's Aversion to Fire). Rows right went 312 → 314 (2014
  and blockquote) and 325 → 327 (2024).

## 9. The runs

| Run | Line |
|---|---|
| jest | `Test Suites: 441 passed, 441 total` / `Tests: 26 skipped, 9349 passed, 9375 total` |
| build | `built in 7.04s` |
| e2e mocked | `275 passed (5.4m)` (two failed on the first run, both from this order, fixed: section 5 and part M/O) |
| gate | `12 passed (38.2s)` |
| gm40 replay | `REPLAY: 39 of 39 reproduced EXACTLY, 1 skipped (not replayable)` |
| baseline replay | `REPLAY: 38 of 38 reproduced EXACTLY, 2 skipped (not replayable)` |

The generator's output did not move. Its own readers (the linter's attack and DC reads, `spellNova`, `dmg`) are
untouched, and the page-only reads are the page's alone.

**Your spot check (27 December):** the archfey's two Prismatic Sprays are its 7th- and 8th-level slots, the 8th spent
on the 7th-level spell, which the rules allow. The read takes each slot's most damaging spell, as it always has, and
typical is built the same way. Restricting a slot to the spells listed at its level would read the archfey at about 56
instead of 72. Not changed; a ruling of its own if you want it.

## 10. Fable's audit, 27 December: sound, with four follow-ups

Read cold after the build: the damage reader's diff; the new sentence read on real data; the big published moves as
the page shows them; and the four fixtures opened in the maker in a browser at 1280 × 720.

| Checked | Result |
|---|---|
| A save in Actions priced from its sentence (question 2), on the 1,527 third-party sheets | used in the best three rounds on 29 sheets; the figure it takes is a damage figure on 28 |
| The big published movers on the page | Mummy Lord 155, "above" (typical 94), Overall still "On target"; Succubus 32 and Androsphinx 139 both "in" |
| The four fixtures in a browser | the left-out line, the strip's tooltip and both tiles' tooltips show what the report says, in read and edit mode |
| Published sheets that now carry a left-out line | 30 of 330 (2024), 40 of 317 (2014) |

**Follow-ups, none blocking:**

1. **The left-out line names rows whose dice are not damage.** The 2014 Unicorn reads "Not counted: Charge and Healing
   Touch (3/Day). Edit the sheet to say what each counts as." Healing Touch heals. About 12 of the 82 rows named on
   published sheets are healing or temporary hit points, and a larger share on third-party sheets. Name a row only
   when a dice figure in it is followed by "damage".
2. **The side panel scrolls 25 px at 1280 × 720 on the archfey** in edit mode: an arithmetic finding and a left-out
   line together. The 3 December rule is no scrolling. The emu, wizard and monk fit.
3. **No test renders the new line or the tiles' tooltips.** The words are tested as strings. Add a mounted
   `BalanceDetails` test and one end-to-end assertion.
4. **The tool docs do not mention any of this** (`statblock-maker/CLAUDE.md`, `statblock-generator/CLAUDE.md`).

Also open, from section 7 and Kenji's spot check: a legendary action's healing dice counted as damage; 2014 Contagion
at 2024's damage; "Recharge 4–6" with an en dash; and whether a spell slot may be spent on a lower spell in the read
(it may, by the rules; the archfey reads 72 that way and about 56 the other).


**Kenji, 27 December (after all three orders):** "all the published moves are approved." Every move named in `published-check-guard.spec.js` to that date stands.
