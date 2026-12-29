# Report: legendary attacks with a choice, and Roll20's legendary section

**From:** Opus, 28 December 2026, very late. **For:** Kenji. Builds
`plans/HANDOFF-legendary-attacks-and-roll20-order-2026-12-28.md`.

**Your Roll20 paste of the Tarrasque now reads 232** (its Multiattack 148, plus three legendary claws, 84). It has
three legendary actions and nothing unplaced. It is the order's fixture:
`src/tools/statblock-converter/__tests__/fixtures/roll20-tarrasque-2026-12-28.txt`.

## 1. The moves (pre-approved: each lands on its text's own sum)

| Monster | Before → after | By its text |
|---|---|---|
| 2014 Tarrasque | 148 → 232 | Multiattack 148 + 3 legendary claws × 28 |
| 2024 Tarrasque | 132 → 216 | its three rounds + 3 legendary Claws × 28 |
| 2014 Vampire | 25 → 49 | Multiattack 25 + 3 legendary unarmed strikes × 8 (better than one bite at cost 2, 17) |
| 2024 Mummy Lord | 47 → 122 | + 3 legendary Channel Negative Energy × 25 |
| 2014 Kraken | 76 → 120 | + 3 legendary tentacles × 20, replacing its Ink Cloud (cost 3, 16) |

The Kraken was not in the order's table. Its "Tentacle Attack or Fling" is the same form ("makes one tentacle attack
or uses its Fling").

**No template card changes its overall verdict** (27 2014 and 25 2024 off "on target" before and after). **No typical
value or band moves:** these monsters sit at CRs where typical comes from the business card. "Plays like" improves:
printed CR exactly 108 → 109 (2014) and 179 → 180 (2024); within one CR 237 → 238 and 283 → 284.

## 2. What was built

1. **`routine-read.mjs`, `legendaryAttackForPricing`:** a legendary row with "makes" read as one part, a count and an
   attack or a choice of attacks, priced at the best. "…or uses its Swallow" is cut off: it offers a row that is not an
   attack. Two parts fail the choice's own all-or-nothing read and stay as they are priced today.
   - **`readRowsView` puts it on the page's copy** as `use-attack` fields marked `readFor: 'pricing'`, with "once a
     round" taken from `LEGENDARY_ONCE`. That is the damage read's own existing pattern, now exported from
     `damage-read.mjs` so the two cannot disagree; no new words.
   - **Unchanged:** `sustainedOf`, `readRow` and the form's "use an attack" reader.
2. **The routine read gained three things:**
   - a count and an attack's name with no "attack" after it ("one unarmed strike");
   - a name equal to an attack's with its spaces removed, when exactly one attack matches (Roll20's "tai l" is the
     tail; never a spelling guess);
   - when the first "makes" is the alternative's ("One Bite and two Claws or it makes three Psychic Bolts", a
     third-party writer's way), the words before it are read as the first routine. Without that the read priced only
     the bolts. It was found in the third-party check, and the order did not ask for it.
3. **The paste reader:**
   - a row named with no space after its full stop ("Attack.The tarrasque…"), in every section;
   - the legendary preamble without "The" ("Tarrasque can take 3 legendary actions…") is structure, not unplaced text.
4. **The Roll20 test layout** now writes the legendary section as Roll20 does: the preamble without "The", and no
   space after each name. Every layout's counts hold.
5. **`src/data/srd-monsters.json`, two rows:** the Vampire's Bite and the Aboleth's Psychic Drain carried "(Costs 2
   Actions)" at the start of their text instead of in their names, as the SRD prints them. Corrected as text, from
   the SRD. Without this the Vampire's one-a-round bite read as three bites (76). The Aboleth's figure does not move.

## 3. Tests

- **`routine-read.spec.js`, 50 (was 34):**
  - five SRD monsters' legendary damage by name, each written by hand: both Tarrasques 84, the Vampire 24, the Mummy
    Lord 75, the Kraken 60;
  - fail-safe: no such attack on the sheet, or two attacks;
  - "…or uses its Roar";
  - the form still does not read the four SRD rows, and no saved sheet changes;
  - "tai l", and two attacks equal without spaces;
  - your Roll20 paste end to end (three legendary actions, nothing unplaced, 148 and 232);
  - the leading first routine, both ways round.
- **Mutations: 10 of 10 turned their test red:**
  - the legendary read wired in; "…or uses its X" cut; the best of the choice;
  - a count and a name without "attack";
  - spaces ignored; only one match;
  - Roll20's name without a space; the preamble without "The";
  - the leading first routine.

  One more rule went undetected when taken out ("more than one part is not this form"). It was redundant, because the
  choice's own read refuses two parts, so it was removed.
- **The guards:**
  - the published guard: the Tarrasques', Vampire's and Mummy Lord's entries updated, the Kraken added;
  - the moves fixture joins `LATER_ORDERS`;
  - updated counts, each with its reason: calibration shares (2024 223 → 225, 2014 169 → 170 inside every band); the
    legendary note's 2014 "weaker" count 21 → 22 (the Vampire's Bite, now priced, is weaker than its strikes); the
    corpus law's 2014 unread 277 → 278. That last one is the corrected "Bite (Costs 2 Actions)": the form now
    recognises it as "use an attack" but cannot point at a row the file names "Bite. (Bat or Vampire Form Only)". The
    pricing read finds it.
  - The paste corpus names the Aboleth as moved: its row name changed in the data.

## 4. The paste corpus (`measure-maker-paste.mjs`, before → after)

Every layout reads the same rows as before. The "damage per round the same" column falls by one for the 2014 layouts.
**The cause is the Kraken, and it is older than this order:** every 2014 layout pastes its legendary "Tentacle Attack
or Fling" as text of the row above. The parser's name rule (`nameWordsOk`) allows "of, the, and, from, a, in" inside a
name but not "or". Our file now prices that row (120), and the pasted Kraken still has none (76). Fixing it means
adding "or" to that list of small words, and widening a word list is yours to rule on: **not done; your call.**

## 5. Third-party: 17 of 1,527 move (15 up, 2 down)

Checked by hand:
- **Legendary attacks now counted:**
  - Valkyrie 28 → 112 ("makes one longsword or spear attack", 3 × 28);
  - Jinmenju 56 → 140 (3 roots × 28);
  - Myling, Clockwork Tiger, Psychic Vampire, Aboleth Nihilith, Zaratan, Venom Maw Hydra, all up.
- **The leading first routine:**
  - Catonoctrix 75 → 55 (bite 25 + 2 claws × 15, better than three bolts, 54);
  - Mortifera 54 → 38 (tentacles 18 + 2 slams × 10);
  - Trollkin Ironmonger 21 → 27;
  - Infested Duelist 34 → 47;
  - Alliumite Husker 6 → 12;
  - Quagga: its Multiattack 29; the 40 includes its bonus-action War Surge, priced by an earlier order.
- **One is high:** the Werecrocodile, 13 → 26. Its count is right (two attacks), but its Khopesh row prices at 13: the
  row reader adds "6 (1d8 + 2) … or 7 (1d10 + 2) … if used with two hands" together. That is an older fault in the
  attack-row reader, not in this order; noted, not fixed.
- **The Derro Abysswalker stays at 11:** "One Bite one Claw and one Scimitar" has no joiner, so the read fails safe.

## 6. The runs

| Run | Line |
|---|---|
| jest, the check, the maker and the paste reader | `Test Suites: 41 passed` · `Tests: 912 passed` (before the last tests were added) |
| jest, full | `Test Suites: 445 passed` · `Tests: 26 skipped, 9453 passed, 9479 total`; no orphaned jest after |
| build | `built in 6.07s` |
| e2e mocked | `283 passed (5.0m)`, kept awake |
| gate | `12 passed (35.1s)` |
| replays | `REPLAY: 39 of 39 reproduced EXACTLY` · `REPLAY: 38 of 38 reproduced EXACTLY` |

## 7. Fable's audit, 28 December

Read against the order, then probed. Nothing in the code changed in the audit.

- **Every legendary row the new read prices, checked by hand: 18** across both SRDs and the third-party sample. Each
  names the attack its sentence names and takes the better of a choice. Examples: the Gug's "one slam or stomp attack"
  takes the stomp; Koschei's "one attack with his longsword" takes the longsword.
- **The new paste rule splits nothing it should not.** Across 5,064 pasted stat blocks in 17 layouts it opens 93 lines
  in the Roll20 layout, all legendary actions, and two in the messy-homebrew fixtures ("Scorching Glow.Melee Attack
  Roll…", "Many voices.The choir…"), both real row names written without a space. The Roll20 corpus reads 92 of its 93
  legendary rows; the one it misses is the Kraken's, below.
- **The two data corrections match the SRD 5.1:** "Bite (Costs 2 Actions). The vampire makes one bite attack." and
  "Psychic Drain (Costs 2 Actions). One creature charmed by the aboleth takes 10 (3d6) psychic damage…".
- **The moves land on their text's sums**, the Kraken's included: its legendary "Tentacle Attack or Fling" costs 1, so
  three tentacle attacks a round, 60.

**One limit found:** a third-party legendary action whose cost is written "(2 actions)" in its name, not print's
"(Costs 2 Actions)", is priced at cost 1. The Zaratan's "Consume (2 actions)" counts three bites a round where its text
allows one. The cost is read by the damage read's own rule, which this order did not touch.

**The Kraken's row and "or" in a name, measured for Kenji's ruling.** With "or" added to the paste reader's small name
words, tried and then reverted:
- every 2014 layout reads one more monster's rows the same as our file, and the same damage (the Kraken);
- the messy-block count of clean sheets with something unplaced falls from 1 to 0;
- nothing falls on a layout we support. The one layout we only measure, open5e 2024, moves both ways: names the same
  321 → 329, damage the same 7 → 6.

Not applied: adding a word to a list is his to rule.

## 8. "Or" in a name: ruled and done

**Kenji, the same night: "yes add 'or', go ahead."** Fable made the change: "or" joins the paste reader's small name
words (`NAME_SMALL_WORDS` in `statblock-text-parser.mjs`).

- **The pasted Kraken** reads its three legendary actions, with nothing unplaced, and 120 damage, as our file does.
- **Every 2014 layout** reads one more monster's rows the same as the file: D&D Beyond 315 → 316 of 317, the printed tab
  table, d20srd and Roll20 314 → 315, 5e.tools 315 → 316, the PDF 308 → 309. Sheets with something unplaced: the
  printed, D&D Beyond and Roll20 layouts 1 → 0, the PDF 2 → 1.
- **Checked for the obvious hazard:** across the 5,064 pastes (21,581 rows) only two names hold an "or" outside a
  "(…)" note. One is the Kraken's "Tentacle Attack or Fling", in nine layouts. The other is "Melee or Ranged Attack
  Roll", in open5e 2024 only: the one layout we measure and do not support, which already reads 355 "Melee Attack
  Roll" labels as names. No supported layout reads a label as a name.

| Run | Line |
|---|---|
| jest (the check, the maker, the paste reader, the panel, util) | `Test Suites: 79 passed` · `Tests: 1586 passed` |
| build | `built in 6.23s` |
| e2e mocked | `283 passed (6.3m)`, kept awake |
| gate | `12 passed (39.5s)` |

The replays were not repeated: the generator does not use the paste reader.
