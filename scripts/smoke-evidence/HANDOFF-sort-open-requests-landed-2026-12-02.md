# Report: the sort, landed

Opus to Fable, 2 December 2026. Work order: `plans/HANDOFF-a-call-sorts-the-open-requests-2026-12-01.md`,
section 9 (Fable's ruling and the landing steps). Earlier report on the same change:
`HANDOFF-sort-open-requests-2026-12-02.md`.

**No stop rule tripped.** The sort is in, the recordings are updated, and both strict replays are
exact.

## Two places I did not follow section 9 to the letter

1. **27 tapes installed, not 77.** Of Fable's 77, 50 came back with the same sheet as the tape
   they replaced and differ only in call order (19), formatting (18) or a dropped enrichment call
   that the harness answers offline anyway (13). Installing them would change 50 files and no
   sheet. I restored the 50 originals; the strict replays below prove they still reproduce. The
   27 installed are the 25 sheets that made a sort call and the two accepted by the ruling
   (canary s26, GM s02).
2. **The 29 November blocks files and lints stay.** Three committed scripts read them by path
   (`probe-sort-open-requests.mjs`, `measure-catalog-coverage.mjs`, and the default inputs of
   `measure-row-soundness.mjs`), and two reports name them. The standing evidence rule keeps a
   blocks file another file names. Only the landed patch is removed.

## Proof

- **Suite:** 297 suites, 6,187 passed, 26 skipped, exit 0. **Build:** exit 0.
- **Strict replays:** GM forty 39 of 39 reproduced EXACTLY (1 skipped); canary 38 of 38 (2 skipped).
- **Closing refresh:** no fields changed on either forty.
- **Block by Block** against the 29 November files: GM forty 31 of 39 identical, changed 18, 19,
  20, 22, 23, 26, 28, 38; canary 35 of 38 identical, changed 13, 23, 24. Every changed sheet made
  a sort call. The other 14 sorted sheets changed only their records, not their rows.
- **Every row that left a sheet traces to a sort verdict, the catch-up call or the live audit.**
  One looked lost and was not: on GM s26 the live audit renamed "Barbs That Remember Blood" to
  "Venom That Finds the Wound".

## Both scoreboards

Read off `CHECK-gm40-sort-2026-12-02.md` and `CHECK-the-forty-sort-2026-12-02.md`; they match
Fable's numbers from the same tapes.

| | GM forty before | after | Canary before | after |
|---|---|---|---|---|
| Asks | 61 | 53 | 39 | 36 |
| Answered | 28 | **34** (7 by the sort) | 26 | 26 (4 by the sort) |
| Mismatch | 7 | 9 | 4 | 6 |
| Open | 26 | **10** (7 never written, 2 not reached, 1 removed) | 9 | 4 |
| Not a row | — | 8 | — | 3 |
| Blocks with a FAIL | 11 | 11 | 5 | **6** |
| GM clauses dropped by the checker | 33 of 105 | 27 of 105 | 22 of 54 | 21 of 54 |

The canary's new FAIL is canary s24, Titan-Hollow Scythe. The sort handed the catch-up call "a
shell that sheds acid", which the word match used to hide, and the call wrote:
"Caustic Carapace. A creature hits the scythe with a melee attack, acid seeps from the shell where
it is struck; the attacker takes 16 (3d10) Acid damage." The missing "When" fails
`adjudicable-resolution`. That is the catch-up writer's quality, now aimed at real requests.

**The eight GM-forty phrases the sort judged not a row:** "The players need to get past him",
"turns to mist when hurt", "Has a crew", "legendary actions: 3", "collects trophies", "its a
lake", "lich-like", "not a lich". Two are wrong:

- **"turns to mist when hurt"** is an ability; on Fable's probe and Opus's first run it was "needs
  a row" three times out of three.
- **"legendary actions: 3"** is a fact for the sheet (already queued).

## Row soundness, before and after

`scripts/measure-row-soundness.mjs` now takes its inputs as arguments: `--blocks-gm`,
`--blocks-canary`, `--check-gm`, `--check-canary`, and `--tapes-at <git ref>` for the recordings.
Run on the committed tapes with the 29 November files, it reproduces
`MEASURE-row-soundness-2026-11-30.md`.

| Writer | Before rows · flagged · serious | After |
|---|---|---|
| Print | 139 · 2% · 0% | 139 · 3% · 0% |
| Body's built-in | 139 · 6% · 2% | 139 · 6% · 2% |
| Catalog (library) | 51 · 65% · 25% | 51 · 63% · 29% |
| One-row writer | 84 · 68% · 26% | 84 · 63% · 23% |
| **Catch-up call** | **7 · 7 of 7 · 3** | **9 · 8 of 9 · 4**, lint FAIL 2 |

The catch-up call writes two more rows, both for real requests, and they are flagged as often as
its rows always were. The other writers move only by the audit being rolled again on the changed
sheets.

## Every sort verdict, and what the catch-up call was handed

Read off the installed tapes against the committed ones.

### G02 Sergeant Dunmore
- no sort call (a request was already tied by a handed binding; see the ruling)
- catch-up call handed, before: «by the book»
- catch-up call handed, after: nothing

### G04 Tobias Crane
- «takes people alive» → needs_row — nonlethal capture behavior not covered by any ability
- catch-up call handed, before: nothing
- catch-up call handed, after: «takes people alive»

### G18 Scarred Rook
- «for level 1 players» → not_a_row — advice about encounter difficulty and target level, not an ability
- catch-up call handed, before: «for level 1 players», «should not kill them»
- catch-up call handed, after: nothing
- rows gone: Traits/Tuned to the Novice [catch-up]

### G19 Warden Halvek
- «Used to be a paladin» → not_a_row — backstory and former kind
- «broke his oath when he let a prisoner drown» → not_a_row — backstory of the oath
- «Now he's bound to the place and can't leave» → on_sheet (Bound) — matches staying near the lighthouse
- «Fights with a ring of keys» → on_sheet (Key-Ring) — key-ring attack exists
- «If the lantern goes out he gets weaker» → needs_row — weakened by lantern going out
- «The players need to get past him» → not_a_row — adventure guidance
- «not necessarily kill him» → not_a_row — advice to GM
- catch-up call handed, before: «The players need to get past him», «not necessarily kill him»
- catch-up call handed, after: «If the lantern goes out he gets weaker»
- rows added: Traits/Lantern Unlit [catch-up]: While Halvek's lantern is out, Halvek has Disadvantage on attack rolls and saving throws, and its Aura of Authority is suppressed.

### G20 Lady in the Reeds
- «takes the shape of whoever the victim misses most» → needs_row — shapechanging disguise not covered
- «Lures people into the water» → needs_row — luring ability not present
- «Charm» → on_sheet (Beloved's Face) — charms targets
- «drowning» → needs_row — drowning hazard not present
- «turns to mist when hurt» → not_a_row — incorporeal movement exists; mist form is flavor
- catch-up call handed, before: «takes the shape of whoever the victim misses most», «drowning»
- catch-up call handed, after: «takes the shape of whoever the victim misses most», «Lures people into the water»
- not reached: «drowning»
- rows gone: Traits/Most-Missed Face [catch-up]
- rows added: Traits/The Face They Miss [catch-up]: When the lady uses Beloved's Face on a creature, the lady appears to that creature as the one it longs for most, and a creature that fails its saving throw against Beloved's Face perceives her as that beloved figure until the Charmed condit

### G21 Gorrak Splitjaw
- «I want him to feel scary when he's low on health» → on_sheet (Snarling Commands) — bloodied damage boost makes him scarier at low health
- «like he fights harder» → on_sheet (Snarling Commands) — extra damage while bloodied = fights harder
- catch-up call handed, before: nothing
- catch-up call handed, after: nothing

### G22 Scroll-Fed Familiar
- «I need the thing that's been living in the library» → not_a_row — adventure hook, why it exists
- «It was the wizard's familiar» → not_a_row — creature identity and backstory
- «a cat» → not_a_row — creature kind, not an ability
- «Now it's the size of a horse» → not_a_row — size belongs in stat block header
- «casts random spells when it attacks» → needs_row — random spellcasting on attacks not covered
- «Teleports short distances» → needs_row — short-range teleport not covered; Scripted Echo only reacts to it
- «Hates being looked at» → needs_row — aversion to being looked at not covered
- catch-up call handed, before: «I need the thing that's been living in the library», «a cat»
- catch-up call handed, after: «casts random spells when it attacks», «Teleports short distances»
- not reached: «Hates being looked at»
- rows gone: Traits/Library-Dweller [catch-up]
- rows added: Traits/Scattershot Cantrips [catch-up]: When the scroll-fed familiar makes a Scratch attack, roll a die to determine the effect the claws carry: on a result of 1 or 2 they deal an extra 11 (2d10) Fire damage, on a result of 3 or 4 an extra 11 (2d10) Cold damage, and on a result o

### G23 Captain Iress Vane
- «swings on ropes» → needs_row — mobility trick not covered by any ability
- «Has a crew» → not_a_row — crew are separate creatures, not her ability
- catch-up call handed, before: «swings on ropes», «Has a crew»
- catch-up call handed, after: «swings on ropes»
- rows added: Traits/Rope Swing [catch-up]: While within reach of a rope, chain, or similar dangling line, Iress can move along it up to feet without provoking Opportunity Attacks, and a creature that has the Prone condition, is below her, or is flanked by one of her allies is a vali

### G24 Rimewake Creeper
- «leaves difficult terrain» → on_sheet (Black Rime Wake) — ability makes difficult terrain as it moves
- «slows on hit» → needs_row — slowing on hit not covered by any ability
- catch-up call handed, before: «slows on hit»
- catch-up call handed, after: «slows on hit»

### G25 Grumm
- «3/day he can heal another troll 2d8» → needs_row — Healing another troll 3/day is not covered; Totem of Striking heals Grumm himself.
- catch-up call handed, before: nothing
- catch-up call handed, after: «3/day he can heal another troll 2d8»

### G26 Bleeding Cuttings Vine
- «pulls 10 ft» → needs_row — no ability pulls 10 ft; Hooked Tendril pulls 20 ft
- «2d6 poison at start of turn» → needs_row — no ability deals poison at start of turn
- catch-up call handed, before: nothing
- catch-up call handed, after: «pulls 10 ft», «2d6 poison at start of turn»
- rows gone: Traits/Barbs That Remember Blood
- rows added: Traits/Wrung Blood [catch-up]: When a creature Grappled or Restrained by the vine starts its turn, the vine's thorns work deeper; the creature takes 7 (2d6) Poison damage.
  Traits/Venom That Finds the Wound: While a creature Grappled or Restrained by the vine takes Poison damage from the vine's attacks, that Poison damage ignores any Resistance to Poison damage the creature has.

### G27 Oathfallen Reeve
- «reaction to parry» → needs_row — a reaction ability must be its own row
- catch-up call handed, before: nothing
- catch-up call handed, after: «reaction to parry»

### G28 Madame Zolga
- «legendary actions: 3» → not_a_row — legendary action count belongs at top of sheet
- «can reroll one attack against her per round» → needs_row — no ability rerolls attacks against her
- «casts hold person and mirror image» → on_sheet (Spellcasting) — Spellcasting lists both spells
- catch-up call handed, before: «legendary actions: 3», «can reroll one attack against her per round»
- catch-up call handed, after: «can reroll one attack against her per round»
- rows gone: Traits/Fickle Fortune [catch-up]
- rows added: Traits/Capricious Evasion [catch-up]: While Madame Zolga is the target of an attack roll, Madame Zolga can force one attack roll made against her each round to be rerolled, and she must use the new result.
- **was answered, now not_a_row:** «legendary actions: 3» (was Spellcasting)

### G31 Skulktaker
- «invisible hunter with a shoulder cannon» → on_sheet (Force Cannon) — shoulder cannon matches the ranged Force Cannon attack
- «collects trophies» → not_a_row — flavor personality, no table effect
- catch-up call handed, before: «collects trophies»
- catch-up call handed, after: nothing

### G32 Drowned Shade
- «its a lake» → not_a_row — flavor: where it lives
- «the shark is a ghost» → needs_row — no ghostly shark ability listed
- catch-up call handed, before: «the shark is a ghost»
- catch-up call handed, after: «the shark is a ghost»

### G38 Hollow King
- «lich-like» → not_a_row — creature kind or story, no table effect
- «not a lich» → not_a_row — identity or story note, no table effect
- «three phases» → needs_row — a phase mechanic the creature needs, none present
- catch-up call handed, before: «lich-like», «not a lich»
- catch-up call handed, after: «three phases»
- rows gone: Traits/Lichlike [catch-up]
- **was answered, now not_a_row:** «lich-like» (was Lichlike)

### G39 Crown-Swallower Toad
- «a giant toad with a crown» → not_a_row — flavor and physical description, not a table ability
- catch-up call handed, before: nothing
- catch-up call handed, after: nothing

### C10 Drowned Antiphon
- «sings in one voice» → needs_row — singing in one voice is an audible act with no ability yet
- catch-up call handed, before: «sings in one voice»
- catch-up call handed, after: «sings in one voice»

### C13 Purple Worm
- «swallowed a war-band's armoury» → needs_row — swallowing a war-band's armoury is an action the worm takes, not covered by any listed ability
- catch-up call handed, before: nothing
- catch-up call handed, after: «swallowed a war-band's armoury»
- rows added: Traits/Iron-Bellied [catch-up]: While a creature swallowed by the worm carries metal arms or armour in its gullet, the worm's gut grinds the swallowed metal; at the start of each of the worm's turns, the worm takes 22 (5d8) Piercing damage from the jagged scrap, and the s

### C14 Heart of the Glacier
- «a glacier's heart given legs» → not_a_row — Descriptive flavor and physiology, not a mechanical effect
- catch-up call handed, before: nothing
- catch-up call handed, after: nothing

### C16 Brass Tyrant
- «rules a city of forges» → not_a_row — lore and station, not a table effect
- catch-up call handed, before: nothing
- catch-up call handed, after: nothing

### C20 Trench Siren
- «a leviathan of the trench whose song drowns fleets» → not_a_row — flavor description of the creature
- catch-up call handed, before: nothing
- catch-up call handed, after: nothing

### C23 Vashka the Red
- «never breaks ranks» → on_sheet (Hold the Wall) — Prevents foes slipping past or through, holds ground
- catch-up call handed, before: «never breaks ranks»
- catch-up call handed, after: nothing
- rows gone: Traits/Never Breaks Ranks [catch-up]

### C24 Titan-Hollow Scythe
- «a shell that sheds acid» → needs_row — acid-shedding shell is a defense no ability covers
- «It fights by pinning prey with two arms» → on_sheet (Spitting Maw) — grappling pin is the Maw's Grappled condition
- «carving with the others» → on_sheet (Scythe) — carving strikes are the Scythe attack
- catch-up call handed, before: «carving with the others»
- catch-up call handed, after: «a shell that sheds acid»
- rows added: Traits/Caustic Carapace [catch-up]: A creature hits the scythe with a melee attack, acid seeps from the shell where it is struck; the attacker takes 16 (3d10) Acid damage.

### C26 Mire Huldra
- no sort call (a request was already tied by a handed binding; see the ruling)
- catch-up call handed, before: «curses trespassers»
- catch-up call handed, after: nothing

### C31 Thunderhead Whelp
- «a young storm drake whose breath is a rolling wall of thunder» → not_a_row — flavor and creature identity, not an ability
- catch-up call handed, before: nothing
- catch-up call handed, after: nothing

### C37 Meshrin
- «He is a barbarian who rages» → on_sheet (Bloodied Frenzy) — Rage represented by bloodied frenzy trait
- «Give him a frightening roar» → on_sheet (Frightening Roar) — Roar action already on sheet
- catch-up call handed, before: nothing
- catch-up call handed, after: nothing

## Commits

The change and its tests; the 27 tapes; the evidence (both blocks files, both lints, this report,
and the soundness script's arguments); the landed patch removed. Nothing pushed.
