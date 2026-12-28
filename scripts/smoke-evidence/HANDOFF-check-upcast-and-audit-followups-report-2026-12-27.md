# Report: spells cast above their level, and the audit's four follow-ups

**From:** Opus, 27 December 2026. **For:** Kenji. Builds
`plans/HANDOFF-check-upcast-and-audit-followups-order-2026-12-27.md`.

**Waiting on you:** the ten published-monster moves in section 2, and one thing the order got wrong (section 3: the
archfey now reads 95, "above", not 72).

## 1. What was built

| Part | What | Where |
|---|---|---|
| A | A "(level N version)" note is priced at that level, inside or after the italics. Any other parenthesis is dropped, as before. A level at or below the spell's own changes nothing. | `castOf`, `namesIn`, `spellDamage` in `format-2024/spell-damage.mjs` |
| B | A spell slot spent on a lower spell casts it at the slot's level (or the spell's own note, if higher). | `spellUses` |
| Data | 44 scaling spells gain `up`, what one casting adds per level above its own, per edition, read from each spell's "at higher levels" text. The API's per-slot figures were checked against that text and corrected where they miss a part. | `src/data/spell-damage.json` |
| Page | A round priced above the spell's level says so: "Fireball, level 4". The spell form's chip reads a note as the check does ("Fireball (level 4 version)": "31, an area", the note kept with the name); before, it said "typed by hand, not counted". The form can already write a note, as typed text, so nothing was built for that. | `spellFacts`, `bestThreeRounds` |
| F1 | The left-out line names a row only when its dice are damage: a dice figure followed by "damage", a type word allowed between, on the read's own copy. The 2014 Unicorn now names Charge, not Healing Touch. | `balance-check.mjs` |
| F2 | In the narrow side panel the line is a count ("6 spells not counted") with the names in its tooltip. The archfey's full check now fits at 1280 × 720 with no scrolling (it scrolled 25 px). | `BalanceDetails.vue`, `damageLeftOutShort` |
| F3 | Rendered tests: the left-out line, the count in the narrow panel, and both tiles' tooltips, mounted (`BalanceDetails.spec.js`). Two end-to-end tests in `maker-paste.spec.js` paste the emu (the line in read mode) and the archfey (the fit at 1280 × 720). | |
| F4 | The maker's docs (what the check counts on a pasted sheet and what it names instead; the two measuring scripts) and the generator's docs (the linter's readers are its gates; the check has its own). | the two `CLAUDE.md` files |

How the special spells scale, at the table's convention (first-round damage, the parts it already counts):
- Magic Missile adds a dart (3.5); Scorching Ray a ray (7).
- Acid Arrow adds to both its initial and later damage (5).
- 2024 Flame Strike adds to both parts (7); 2014 Flame Strike to one (3.5).
- Ice Storm adds to its bludgeoning only.
- Wall of Ice and Wall of Thorns add to their appearing damage.
- 2014 Flame Blade adds per two levels.
- Chain Lightning's extra bolts are more targets, so it gains nothing for one.
- Summons and spells with no scaling text gain nothing (Prismatic Spray, Finger of Death, Meteor Swarm).

## 2. Published monsters that move (for your approval)

All ten rise, and all are casters. They are named in `published-check-guard.spec.js`.

| Monster | Before → after | Why |
|---|---|---|
| 2014 Archmage | 72 → 99 | Cone of Cold with its 9th-, 8th- and 7th-level slots |
| 2014 Lich | 96 → 117 | Disintegrate with its 9th-, 8th- and 7th-level slots |
| 2014 Mage, 2024 Mage | 61 → 66 | Fireball at level 4 (the 2014 one's 4th-level slots; the 2024 one's note) |
| 2014 Druid, Priest, Cult Fanatic | 18 → 27, 14 → 20, 17 → 22 | a slot spent above the spell's level |
| 2014 and 2024 Guardian Naga | 56 → 58, 78 → 80 | Flame Strike at level 6 |
| 2024 Mummy Lord | 39 → 47 | Insect Plague at level 7 |

How they read on the page:
- The 2024 Mage now reads 66 against a band top of 63: damage "above", Overall still "On target".
- The 2014 Archmage reads 99 "above" (typical 60); Overall "Runs a little soft", because its hit points are low.
- The 2014 Lich reads 117 "in".

Other casters' notes are now read correctly but don't move their figure, because their attacks still win. The 2024
Archmage's Cone of Cold at level 9 ties its routine at 108; the Ancient Red Dragon's Fireball at level 6 stays below its
routine.

Two recorded generated sheets move on the page's read: Madame Zolga (gm40) and the Marsh Witch (baseline), 61 → 66, from a
"Fireball (level 4 version)". **Both replays still reproduce exactly** (run before the tests were touched, and again
at the end), so generation did not move.

## 3. Not as the order said: the archfey reads 95, not 72

The order said the archfey would keep 72 because Prismatic Spray doesn't scale. That was wrong. Its Moonbeam does scale
(+1d10 a level), and the rule spends its 8th-, 7th- and 6th-level slots on it: 8d10, 7d10 and 6d10 to two targets, plus
its legendary longbow shots. That makes 95, "above" (typical 63). This is the rule you approved, working as written:
by the rules an 8th-level Moonbeam deals 8d10 a round to each creature in it.

If you'd rather the read reflect likely play, the narrow fix is this: a concentration spell can be priced in one round
only, so the other two rounds take the next-best option. That's a ruling of its own. Not built.

## 4. Typical, rebuilt once

| Edition | Typical damage that moved | Damage band (× typical) |
|---|---|---|
| 2024 | none | unchanged (0.65–1.40) |
| 2014 | CR 2 15.3 → 16 | 0.59–1.35 → **0.56–1.38** |

No other typical number moved. Published monsters inside the band on every stat went from 170 to 180 in 2014 (rich CRs
89 → 96).

**The template cards at the edge:** the wider 2014 band brings four of the last order's five back inside. One remains,
the caster-warpriest at CR 17: 148 against 146.6. It is still named in `templates-2014.spec.js`.

**The signature slot's figures** (the maker's CR 5 grappler, 13 / 74 / 37) did not move.

## 5. Third-party monsters

Damage verdicts on the 1,527 went from in 1,043 / below 313 / above 171 to **in 1,053 / below 289 / above 185**; casters
with slots rise. The control reads the same as our file on 311 of 317.

## 6. Tests

- **`homebrew-check.spec.js`:** 30 tests (7 new). Part A on the 2024 Mage and Archmage and the wizard fixture; a level
  at or below a spell's own, and a spell that does not scale; the spell chip agreeing with the check; part B on a
  written 2014 caster; F1 on the 2014 Unicorn.
- **`BalanceDetails.spec.js`:** 3 new rendered tests (F3).
- **`maker-paste.spec.js`:** 2 new end-to-end tests (F2, F3).
- **Mutations:** each new rule taken out in turn turned its own test red. That's six mutations: the note read, the
  per-level gain, the slot level, the chip, the damage-only filter and the narrow count.
- **Older guards:** this order's moves are one fixture, `fixtures/upcast-order-moves-2026-12-27.json`. `srd-data-orders.mjs`
  applies it after the homebrew order's, for every older guard.

Tests changed because the rule changed their figures, each with a note:
- the 2014 Mage's rounds (spell-damage, balance-check)
- the Lich's legendary test, which looks a spell up by its round label
- the archfey (section 3)
- the 2014 Lich, Mage and Archmage pasted as printed (paste-fixes)
- the calibration counts and the 2014 band

## 7. The runs

| Run | Line |
|---|---|
| jest | `Test Suites: 441 passed, 441 total` / `Tests: 26 skipped, 9359 passed, 9385 total` |
| build | `built in 5.16s` |
| e2e mocked | `277 passed (5.3m)` |
| gate | `12 passed (37.0s)` |
| gm40 replay | `REPLAY: 39 of 39 reproduced EXACTLY, 1 skipped (not replayable)` (after the reads, and again at the end) |
| baseline replay | `REPLAY: 38 of 38 reproduced EXACTLY, 2 skipped (not replayable)` (both times) |

## 8. Fable's audit, 27 December: sound, with one correction to the order's own F1

Read cold: the spell reader's diff, all 44 `up` figures against the "at higher levels" sentences, and the damage-only
filter on real data.

**The correction (made by Fable, one rule).** F1 as ordered named a row only when a dice figure was followed by
"damage". That stopped naming healing, but it also stopped naming real damage written in shorthand, "takes 45 (10d8)
lightning and is blinded (DC 19 Dex half)": 194 rows on the 1,527 third-party sheets were then neither counted nor
named, the silent miss the homebrew order exists to prevent. The rule is now "damage, or one of the thirteen damage
types" (`DAMAGE_FIGURE`, `balance-check.mjs`; the types are `facts.mjs`'s closed list).

| | Rows tagged unread | Named, F1 as ordered | Named now |
|---|---|---|---|
| SRD 5.2.1 | 37 | 34 | 34 |
| SRD 5.1 | 45 | 39 | 39 |
| Third-party | 637 | 389 | 583 |

What stays unnamed is healing, temporary hit points, summons and durations. One test added (a shorthand trait named, a
healing trait beside it not), red with the rule reverted. After the correction: the statblock suites (6,611 passed),
the build, and the maker paste end-to-end file (8 passed). It changes which rows a line names and no number, so the
replays and the full end-to-end run were not repeated.

**The archfey at 95 is not an overcount** (section 3). By the rules, one 8th-level Moonbeam kept up for three rounds
deals 8d10 a round from a single slot, which is more than the read's 8d10, 7d10 and 6d10 from three. No ruling is
needed for it.

**Notes, none blocking:**
- A slot picks its spell by damage to one target, not by what the round is worth with two targets for an area (as
  before this order). At a 9th-level slot the 2014 Lich takes Disintegrate (107) over Cone of Cold (108 for two). A
  point here and there.
- The spell form marks a spell as already in the block by its plain name, so "Fireball (level 4 version)" in a block
  does not mark Fireball in the list.
- Still open from the homebrew report: Kenji's word on the published moves (now 64 with this order's ten), the one
  template card at the edge, 2014 Contagion, the en-dash "Recharge 4–6", and a legendary action's healing dice.


**Kenji, 27 December (after all three orders):** "all the published moves are approved." Every move named in `published-check-guard.spec.js` to that date stands.
