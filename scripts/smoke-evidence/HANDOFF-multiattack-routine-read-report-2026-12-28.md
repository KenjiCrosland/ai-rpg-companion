# Report: a Multiattack is the sum of its parts

**From:** Opus, 28 December 2026. **For:** Kenji. Builds `plans/HANDOFF-multiattack-routine-read-order-2026-12-28.md`.

## 1. Approved by Kenji, 28 December

Both parts: the 22 moves ("approved"), and the 12 template cards ("what's wrong with an aspect being slightly over if
overall is fine?"). As presented to him:

### 22 published monsters move

Damage per round, before → after. Each moves toward the sum its own Multiattack states. The numbers in brackets are
the routine as its text gives it.

| SRD 5.1 (2014) | Before → after | The routine by its text |
|---|---|---|
| Tarrasque | 180 → 148 | bite 36 + 2 claws × 28 + horns 32 + tail 24 = 148 |
| Roper | 88 → 22 | four tendrils (no damage) + bite 22 |
| Purple Worm | 44 → 83 | bite 22 + tail stinger 19 + 42 = 83 |
| Wyvern | 70 → 46 | bite 11 + stinger 11 + 24 = 46 |
| Nalfeshnee | 96 → 62 | bite 32 + 2 claws × 15 = 62 |
| Tyrannosaurus Rex | 66 → 53 | bite 33 + tail 20 = 53 |
| Glabrezu | 64 → 46 | 2 pincers × 16 + 2 fists × 7 = 46 |
| Dragon Turtle | 87 → 73 | bite 26 + 2 claws × 16 = 58, beside its Steam Breath round |
| Behir | 89 → 81 | bite 22 + constrict 17 + 17 = 56, beside its Lightning Breath round |
| Lamia | 38 → 24 | claws 14 + dagger 5 = 19 by the book; 24 here because our SRD 5.1 file repeats the Dagger inside the Claws row (section 7) |
| Barbed Devil | 30 → 22 | tail 10 + 2 claws × 6 = 22 |
| Horned Devil | 45 → 40 | 2 forks × 15 + tail 10 = 40 |
| Merrow | 22 → 19 | bite + claws or harpoon |
| Centaur | 22 → 20 | pike 9 + hooves 11 = 20, better than 2 longbow × 6 |
| Bandit Captain | 18 → 17 | 2 scimitars + dagger |
| Chimera | 43 → 42 | bite 11 + horns 10 + claws 11 = 32, beside its Fire Breath round |
| Werewolf | 12 → 13 | bite 6 + claws 7 = 13 |
| Sahuagin | 8 → 7 | bite + claws or spear |

| SRD 5.2.1 (2024) | Before → after | The routine by its text |
|---|---|---|
| Tarrasque | 76 → 132 | Bite 36 + 3 Claws × 28 = 120, beside its Thunderous Bellow round |
| Barbed Devil | 17 → 34 | 2 Hurl Flame × 17 = 34, better than Claws 10 + Tail 14 |
| Chimera | 28 → 39 | Ram 10 + Bite 11 + Claw 7 = 28; its Fire Breath round now counts beside it |
| Medusa | 38 → 39 | 2 Claws × 10 + Snake Hair 19 = 39, better than 3 Poison Rays × 11 |

No generator recording moves. The 22 are named in `published-check-guard.spec.js` marked "awaiting Kenji's
approval", and in `fixtures/routine-order-moves-2026-12-28.json` for the older guards.

### 12 template cards: your call

Reading the published Multiattacks correctly narrowed the 2014 damage band: its high edge went from 1.38 to 1.33 of
typical, and the CR 5 typical from 29 to 26. The misread Wyvern, Tarrasque and the rest had widened it. **These 2014
template cards did not change, but now read just over on damage** where their 2024 twins read inside:
- brute-charger at CR 5;
- skirmisher, skirmisher-mounted, skirmisher-hurler and skirmisher-winged at CR 5 and 8;
- dragon at CR 5, 8, 15 and 16.

They are listed in `templates-2014.spec.js` (`BAND_NARROWED_2014`) with the one card already left at the edge. Your
options:
- **Accept them.** The band is now measured on correct reads.
- **Or ask for an order** to retune the 2014 templates' damage. That is the engine's 2014 scaling, so it would move the
  generator too.

## 2. What was built

- **`format-2024/routine-read.mjs`** (new): `routineLinesForPricing`, the part-by-part read the order sets out.
  - The routine is the sentence with "makes"; sentences before and after it do not block the read.
  - Parts are split on the sentence's own joiners. A part can be a count and an attack, or a count and a choice.
  - A part that uses a row that is not an attack ("uses Reel", "if it can, uses …") is skipped.
  - Alternatives are read both ways: "or it makes …", and 2014's "… or two with its longbow" inside a list. The better
    routine counts.
  - Attacks are found by the sheet's own names: exact, singular or plural, else the one name containing the word.
  - All or nothing: an unplaced part, or a 2014 total its parts don't add up to, leaves today's price.
- **No word list:** count words (the reader's own `WORD_NUMBER`, now exported), row names and joiners only.
- **`readRowsView`** (`spell-damage.mjs`) runs it on the page's copy when the form's reader left the Multiattack without
  lines, and marks the fields `readFor: 'pricing'`. The form's reader, `routineFromSentence`, `sustainedOf` and the
  linter are untouched.
- **The 2014 Werewolf:** its SRD rows are named "Multiattack. (…)" and "Claws. (…)". The read finds the Multiattack by
  prefix, as `sustainedOf` does.

## 3. Tests

- **`format-2024/__tests__/routine-read.spec.js` (22):**
  - twelve monsters, each at the sum its text states, written out by hand in the test (2014: Tarrasque, T-Rex, Wyvern,
    Purple Worm, Nalfeshnee, Behir, Werewolf, Centaur, Roper; 2024: Tarrasque, Barbed Devil, Medusa);
  - a trailing sentence and a leading one do not block the read;
  - "stinger" finds "Tail Stinger";
  - three fail-safe cases (an attack not on the sheet, a 2014 total that does not add up, a word two attacks hold);
  - five monsters whose form still does not read them, and whose saved sheet is unchanged by a check.
- **Mutations: 11 of 11 turned their test red.**
  - the read wired in
  - all or nothing
  - the 2014 total
  - an ambiguous name
  - only the "makes" sentence
  - skipping a part that uses a non-attack row
  - the better alternative
  - an alternative inside a 2014 list
  - "using … in any combination" read whole
  - a name that contains the word
  - the Multiattack found by prefix

  One more rule went undetected when taken out: stripping a stray full stop from a row name. It was not load-bearing
  ("claws." is already found by containment), so it was removed rather than kept untested.
- **The guards:**
  - the published guard names the 22;
  - the moves fixture joins `LATER_ORDERS`;
  - `src/data/expected-values.json` is rebuilt;
  - the calibration shares and the band-width pins are updated, each with its reason.
  - The plays-like guard holds and improves: printed CR exactly 177 → 179 (2024), 111 → 113 (2014); within one CR
    234 → 237 (2014).

**Typical values:** one moved, 2014 CR 5 damage 29 → 26. The widths: 2014 damage high edge 1.38 → 1.33, 2024 low edge
0.65 → 0.67. The share of published monsters inside every band moves: 2024 225 → 223 of 330, 2014 180 → 169 of 317.

## 4. Third-party and homebrew

- **1,527 Open5e monsters:** 102 move (27 up, 75 down), none errors. The control still reads 311 of 317 SRD monsters
  the same through the converter. In that sample's own copy of the SRD, 17 of 322 monsters move; our SRD 5.1 file moves 18.
- **Ten moved monsters, picked at random (seed 28) and checked by hand:** each is now its Multiattack's sum.
  - Jiangshi 28 → 24 (two claws × 12)
  - Zouyu 48 → 44 (bite 16 + 2 claws × 14)
  - Lesser Scrag 18 → 17 (8 + 9)
  - Kelp Drake 15 → 19 (routine 8 + 7 = 15 beside its bile round)
  - Oasis Keeper 56 → 49 (bite 21 + stinger 28)
  - Winterghast 22 → 21 (bite 11 + claw 10)
  - Servant of Yig 42 → 28 (bite 21 + glaive 7)
  - Warlock's Trumpetbloom 48 → 36 (16 + 2 × 10)
  - Scrofin 14 → 13 (6 + 7)
  - Conjoined Queen 49 → 51: its routine is 2 slams × 13 + sting 23 = 49; the damage figure rose because its
    Thunderwave round now sits beside two 49s, not two 46s.
- **The four homebrew fixtures:** unchanged.

## 5. The census: Multiattacks still on the fallback

### SRD 5.1: 27 of 142

| Monster | Sentence | The check's routine |
|---|---|---|
| Violet Fungus | The fungus makes 1d4 Rotting Touch attacks. | 4 (Rotting Touch 4) |
| Lizardfolk | The lizardfolk makes two melee attacks, each one with a different weapon. | 10 (Bite 10) |
| Scout | The scout makes two melee attacks or two ranged attacks. | 12 (Longbow 12) |
| Thug | The thug makes two melee attacks. | 10 (Mace 10) |
| Animated Armor | The armor makes two melee attacks. | 10 (Slam 10) |
| Spy | The spy makes two melee attacks. | 10 (Shortsword 10) |
| Cult Fanatic | The fanatic makes two melee attacks. | no Multiattack round |
| Gibbering Mouther | The gibbering mouther makes one bite attack and, if it can, uses its Blinding Spittle. | 17 (Bites 17) |
| Wererat | The wererat makes two attacks, only one of which can be a bite. | 8 (Bite (Rat or Hybrid Form Only) 8) |
| Doppelganger | The doppelganger makes two melee attacks. | 14 (Slam 14) |
| Knight | The knight makes two melee attacks. | 20 (Greatsword 20) |
| Wight | The wight makes two longsword attacks or two longbow attacks. It can use its Life Drain in place of one longsword attack. | 12 (Longsword 12) |
| Wereboar | The wereboar makes two attacks, only one of which can be with its tusks. | 20 (Tusks (Boar or Hybrid Form Only) 20) |
| Weretiger | In humanoid form, the weretiger makes two scimitar attacks or two longbow attacks. In hybrid form, it can attack like a humanoid or make two claw atta | 14 (Claw (Tiger or Hybrid Form Only) 14) |
| Gladiator | The gladiator makes three melee attacks or two ranged attacks. | 33 (Spear 33) |
| Vampire Spawn | The vampire makes two attacks, only one of which can be a bite attack. | 26 (Bite 26) |
| Drider | The drider makes three attacks, either with its longsword or its longbow. It can replace one of those attacks with a bite attack. | 33 (Bite 33) |
| Medusa | The medusa makes either three melee attacks--one with its snake hair and two with its shortsword--or two ranged attacks with its longbow. | 18 (Snake Hair 18) |
| Oni | The oni makes two attacks, either with its claws or its glaive. | 30 (Glaive 30) |
| Hydra | The hydra makes as many bite attacks as it has heads. | 50 (Bite 50) |
| Deva | The deva makes two melee attacks. | 50 (Mace 50) |
| Efreeti | The efreeti makes two scimitar attacks or uses its Hurl Flame twice. | 40 (Scimitar 40) |
| Erinyes | The erinyes makes three attacks. | 60 (Longbow 60) |
| Vampire | The vampire makes two attacks, only one of which can be a bite attack. | 34 (Bite. (Bat or Vampire Form Only) 34) |
| Iron Golem | The golem makes two melee attacks. | 46 (Sword 46) |
| Planetar | The planetar makes two melee attacks. | 86 (Greatsword 86) |
| Kraken | The kraken makes three tentacle attacks, each of which it can replace with one use of Fling. | 76 (Tentacle 60, Ink Cloud (Costs 3 Actions) 16) |

**Still wrong:**
- **"Makes two attacks, only one of which can be a bite"** prices two bites. The Vampire (34; a bite and a claw make
  about 25), the Vampire Spawn (26; about 21) and the Wererat read high.
- **The Medusa** reads 18 where its text gives 28.

**Right anyway:** the rest are one kind of attack ("two melee attacks", "three attacks" with one weapon that hits
hardest), the Hydra's heads (read by its own rule), or a routine that equals its best attack.

### SRD 5.2.1: 3 of 178

| Monster | Sentence | The check's routine |
|---|---|---|
| Hydra | The hydra makes as many Bite attacks as it has heads. | 50 (Bite 50) |
| Clay Golem | The golem makes two Slam attacks, or it makes three Slam attacks if it used Hasten this turn. | 32 (Slam 32) |
| Planetar | The planetar makes three Radiant Sword attacks or uses Holy Burst twice. | 96 (Radiant Sword 96) |

All three are right: the Hydra by its heads; the Clay Golem at its plain two Slams; the Planetar at three swords over
Holy Burst.

**Not checked:** the bonus-action routine read (`bonusAttacksOf`) keeps its own fallback. The order left it out.

## 6. The runs

| Run | Line |
|---|---|
| replays (before the tests were added) | `REPLAY: 39 of 39 reproduced EXACTLY` · `REPLAY: 38 of 38 reproduced EXACTLY` |
| jest, the check and the maker | `Test Suites: 38 passed` · `Tests: 814 passed` |
| jest, full | `Test Suites: 445 passed` · `Tests: 26 skipped, 9425 passed, 9451 total`; no orphaned jest after |
| build | `built in 6.16s` |
| e2e mocked | `283 passed (5.6m)`, kept awake |
| gate | `12 passed (30.8s)` |
| replays (final code) | `REPLAY: 39 of 39 reproduced EXACTLY` · `REPLAY: 38 of 38 reproduced EXACTLY` |

## 7. Fable's audit, 28 December

Read against the order, then probed. Nothing in the code changed in the audit.

**What held:**

- **The read is safe where a forgiving reader usually is not.** It prices 273 Multiattacks across the third-party
  sample and both SRDs. In none does the count priced disagree with the counts written. Six routine sentences hold a
  condition word, and in each the condition is on an ability used beside the attacks ("uses Charm if available"), not
  on an attack. None is priced at zero.
- **The largest moves are right.** The seven largest rises and the seven largest falls in the third-party sample each
  go to the sum the sentence states. Examples: the Krake Spawn's eight tentacles and a bite, 43 → 92; the
  Khodumodumo, a Roper by another name, 99 → 57.
- **The 12 template cards still say "on target" overall.** What shows is the damage row, "35% over" (the
  skirmisher-hurler at CR 5 "50% over"), and on eight of them an Offense tile of "Slightly over".

**One correction to the report above:** the Lamia. Its move is toward its text, but its text gives 19, not 24.

**Three limits to know, none fixed tonight:**

1. **An alternative in a later sentence is not priced** ("…one with its tail spur. Alternatively, it makes two bomb
   attacks."). The old read over-priced these (the count times the alternative's attack); the new read prices the
   first routine only. That is right when the first routine is the stronger, as it usually is, and low when it is
   not.
   - In the third-party sample 27 of 1,527 monsters are written this way, and 13 of them moved.
   - One is clearly low now: the Sulsha, 26 where two bombs make 42. It read 63 before.
   - In the SRD, the 2014 Barbed Devil and Glabrezu are written this way, and their first routine is the stronger.
2. **The census's "only one of which can be a bite" family and the 2014 Medusa** (section 5) are still on the old
   fallback.
3. **Two rows in our SRD 5.1 file carry the next row's text.** The Lamia's Claws ends "…slashing damage. Dagger.
   *Melee Weapon Attack:* … 5 (1d4 + 3) piercing damage.", so its claws read 19 for 14. The Stone Giant's Multiattack
   carries its Greatclub the same way. These are faults in the data file (`src/data/srd-monsters.json`), to be
   corrected as text in their own small order.
