# Report: the Multiattack read's three gaps

**From:** Opus, late on 28 December 2026. **For:** Kenji. Builds `plans/HANDOFF-multiattack-gaps-order-2026-12-28.md`.

## 0. One thing stopped for Kenji: accepted

**Kenji, the same night: "accept it".** The 2014 defender at CR 4 reads "runs a little hot". As put to him:

The order says: if any template card's overall verdict leaves "on target", stop and report. **One does: the 2014
defender at CR 4.**

| | Before | After |
|---|---|---|
| The bar | Balance at CR 4: on target | **Balance at CR 4: runs a little hot** |
| Plays like | its CR | roughly like CR 5 |
| Offense | on | slightly over |
| Damage | 26 against typical 24 | 26 against typical **22** (18% over) |

The card did not change. The 2014 CR 4 damage typical fell from 24 to 22, because the Lamia (CR 4) now reads 19, not
24. The defender's 2024 twin still reads "on target". Its 2014 AC of 17 against a typical 13 also counts toward
"hot".

Everything else is done and verified, and nothing is committed. Your options:
- **Accept it.** Fable then audits and commits.
- **Or keep that card on target.** Lower the 2014 defender's damage at CR 4: an engine change, which would move the
  generator, so not tonight.
- **Or leave the Lamia's data fix out for now**, and the card stays on target. The other three moves stand.

No other card changes its overall verdict. 27 2014 cards and 25 2024 cards were not "on target" before this order (the
oozes, mostly), and they read as they did.

## 1. The moves (pre-approved: each lands on its text's own sum)

| SRD 5.1 (2014) | Before → after | By its text |
|---|---|---|
| Vampire | 34 → 25 | bite 17 + unarmed strike 8 |
| Vampire Spawn | 26 → 21 | bite 13 + claws 8 |
| Wererat | 8 → 10 | two shortswords × 5 (its bite, 4, is the weaker) |
| Lamia | 24 → 19 | claws 14 + dagger 5, the file's Claws corrected |

- **Unchanged:** the Wereboar (20 already right) and the Stone Giant (its figure never counted the stray Greatclub text;
  its Multiattack now reads cleanly).
- **SRD 5.1's three later-sentence alternatives price as before:**
  - Barbed Devil: "Hurl Flame twice" is 20, weaker than its 22;
  - Bandit Captain: two daggers, weaker;
  - Glabrezu: "two attacks with its pincers and casts one spell" names a spell, so it is not read.
- **Not built:** the Medusa (optional; cut).

**Typical values:** 2014 CR 4 damage 24 → 22. The 2014 damage band's low edge moves from 0.56 to 0.60 of typical.

**"Plays like":** printed CR exactly 113 → 108 for 2014, "within one CR" unchanged at 237 of 288. The guard (78%)
holds.

## 2. What was built

- **`routine-read.mjs`:**
  - `onlyOneOf`: "makes N attacks, only one of which can be X" is one attack chosen from every attack and N − 1 from
    every attack but X. Null when X is not an attack on the sheet or there is no other attack.
  - `laterAlternative`: a sentence after the routine that starts "Alternatively" or "Or". It is read three ways:
    - "makes …", by the part grammar;
    - "use X twice" or "N times";
    - another verb with a count and an attack's name ("throw two magma balls").

    A row that is not an attack is never priced here. An unread alternative leaves the routine before it. The better
    routine counts.
- **`src/data/srd-monsters.json`:** the Lamia's Claws and the Stone Giant's Multiattack, corrected as text by dropping
  the next row's text from each (two lines).
- **Unchanged:** the form's reader, the generator's reads and the linter.

## 3. Tests

- **`routine-read.spec.js`, 34 (was 22).** The new cases:
  - the Vampire, Vampire Spawn, Wererat, Wereboar, Lamia and 2014 Barbed Devil, each at its hand-written sum;
  - a Sulsha-like synthetic sheet at 42 by each of the three wordings;
  - a weaker alternative leaves the first routine;
  - an alternative naming a save, or naming nothing, leaves it too;
  - "only one of which" with a Gore that is not on the sheet stays unread.
- **Mutations: 8 of 8 turned their test red:**
  - the "only one of which" read; its X must be on the sheet; its rest leaves X out;
  - the later alternative wired in; "use X twice"; "throw two bombs";
  - an unread alternative never fails the routine;
  - the better of the two counts.
- **The guards:**
  - the published guard names the three moves, and the Lamia's entry is now 38 → 19;
  - the moves fixture joins `LATER_ORDERS`;
  - `expected-values.json` is rebuilt;
  - updated counts, each with its reason: SRD 2014 attacks read 441 → 442, the corpus law's 2014 read and exact counts
    +2 (the two corrected rows now read), the 2014 width pin, the calibration share (2014 rich inside 89 → 90), and the
    paste reader's PDF 2014 target (306 → 308 sheets whose rows match the file).

## 4. Third-party: 6 of 1,527 move, all checked by hand

| Monster | Before → after | By its text |
|---|---|---|
| Sulsha | 26 → 42 | "Alternatively, it makes two bomb attacks": 2 × 21 |
| Kobold War Machine | 46 → 51 | three Spit Fire (42) beat two wheels (34), beside its breath round |
| Lunar Devil | 45 → 49 | "use Hurl Moonlight twice" (38) beats bite, claws and tail (32) |
| Ghost Dwarf | 54 → 46 | one Hand of the Grave (18) + two axes × 14, not three Hands |
| Vampire Patrician | 28 → 32 | two rapiers × 16 beat a bite and a rapier |
| Viiret | 24 → 20 | bite 12 + vine 8, not two bites |

## 5. The census: SRD 5.1 Multiattacks still on the old fallback, 23 of 142 (was 27)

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
| Doppelganger | The doppelganger makes two melee attacks. | 14 (Slam 14) |
| Knight | The knight makes two melee attacks. | 20 (Greatsword 20) |
| Wight | The wight makes two longsword attacks or two longbow attacks. It can use its Life Drain in place of one longsword attack. | 12 (Longsword 12) |
| Weretiger | In humanoid form, the weretiger makes two scimitar attacks or two longbow attacks. In hybrid form, it can attack like a humanoid or make two claw atta | 14 (Claw (Tiger or Hybrid Form Only) 14) |
| Gladiator | The gladiator makes three melee attacks or two ranged attacks. | 33 (Spear 33) |
| Drider | The drider makes three attacks, either with its longsword or its longbow. It can replace one of those attacks with a bite attack. | 33 (Bite 33) |
| Medusa | The medusa makes either three melee attacks--one with its snake hair and two with its shortsword--or two ranged attacks with its longbow. | 18 (Snake Hair 18) |
| Oni | The oni makes two attacks, either with its claws or its glaive. | 30 (Glaive 30) |
| Hydra | The hydra makes as many bite attacks as it has heads. | 50 (Bite 50) |
| Deva | The deva makes two melee attacks. | 50 (Mace 50) |
| Efreeti | The efreeti makes two scimitar attacks or uses its Hurl Flame twice. | 40 (Scimitar 40) |
| Erinyes | The erinyes makes three attacks. | 60 (Longbow 60) |
| Iron Golem | The golem makes two melee attacks. | 46 (Sword 46) |
| Planetar | The planetar makes two melee attacks. | 86 (Greatsword 86) |
| Kraken | The kraken makes three tentacle attacks, each of which it can replace with one use of Fling. | 76 (Tentacle 60, Ink Cloud (Costs 3 Actions) 16) |

**Still wrong:** only the Medusa (18 for 28). The rest are one kind of attack, the Hydra's heads, or a routine equal to
its best attack. SRD 5.2.1: 3 of 178, all right (as before).

## 6. The runs

| Run | Line |
|---|---|
| jest, the check and the maker | `Test Suites: 38 passed` · `Tests: 826 passed` |
| jest, full | `Test Suites: 444 passed, 1 failed` · `Tests: 9436 passed, 1 failed`: the failure was the paste reader's PDF 2014 target, 306 → 308 sheets whose rows match the file (the two corrected rows now match the PDF). The target is updated and its spec passes 48 of 48; the full run was not repeated |
| build | `built in 6.08s` |
| e2e mocked | `283 passed (5.8m)`, kept awake |
| gate | `12 passed (34.7s)` |
| replays | `REPLAY: 39 of 39 reproduced EXACTLY` · `REPLAY: 38 of 38 reproduced EXACTLY` |

## 7. Fable's audit, 28 December

Read against the order, then probed. Nothing in the code changed in the audit.

- **Every Multiattack the two new forms touch, checked by hand.** Across the third-party sample and both SRDs there are
  30 with an alternative in a later sentence and 12 with "only one of which". Each is priced at the better routine its
  text allows. Examples:
  - the Cherufe's four slams and its two magma balls both make 80;
  - the Darakhul Captain's bite, claw and longsword (46) beat four longsword attacks (32);
  - the Tidehunter's net deals no damage, so its three attacks are three claws.
- **Five are left on the old price, as designed.**
  - Three name a routine the read cannot place: the Ahu-Nixta Cataphract, the Mead Archon and the Shire Giant.
  - Two fail on "only one of which": the Psychic Vampire, whose "psychic assault" is not an attack row, and the Abaasy,
    whose sentence has no "makes".
- **The two data corrections match the SRD 5.1:** the Lamia's Claws is 14 (2d10 + 3) slashing; the Stone Giant's
  Multiattack is "The giant makes two greatclub attacks."
- **The one jest failure was what the report says:** the paste reader's count of PDF sheets whose rows match the file,
  306 → 308. The suites were rerun on the final tree: `Test Suites: 41 passed` · `Tests: 898 passed` (the check, the maker, the paste reader and the panel).
- **"Plays like" exact for 2014 fell from 113 to 108,** while within one CR stayed at 237 of 288. The 2014 CR 4 typical
  moved by 2, which shifts which neighbouring CR a few monsters sit closest to. That is not a fault in the read.

**Still open, for after the post:** the 2014 Medusa (18 for 28) and the five above.
