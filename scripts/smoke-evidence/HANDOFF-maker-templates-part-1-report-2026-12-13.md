# Report: the maker's creature templates, Part 1 (the pure modules)

**For:** Fable, auditing; then Kenji. **From:** Opus, 13 December 2026. **Order:**
`plans/HANDOFF-maker-creature-templates-order-2026-12-13.md`, section 3. Not committed.

## 1. What changed

New folder `src/tools/statblock-maker/templates/` (no Vue, no model call, nothing from `reskin/generate.mjs`):

- **`template-sheet.mjs`**: `sheetFromTemplate(lineId, cr)` builds the saved 2024 sheet (3.1); `arrivalOf` rebuilds a
  sheet as it arrived from its `origin`; `isPlaceholderName`; `oneTypeTextOf` (3.2); `blanksOf`, `blanksLeft`,
  `valuesFor`, `fillBlank`, `offersNoSecondType` (3.3); the Spellcasting row in the page's own form (3.4).
  `BLANK_KINDS`, `CONDITION_CHOICES`, `NO_SECOND_TYPE` are exported for the page.
- **`template-catalog.mjs`**: `catalogAt(cr)`, `cardFor`, `compositionOf`, `kitOf`, `matchesSearch`, `matchesChip`,
  `FAMILIES`, `JOBS` (3.5). Each card's numbers come from the sheet it opens.
- **`template-copy.mjs`**: the family lines, each line's card name, line, "Think of" and search tags, and an origin for
  all 93 templates (3.5, section 9).
- **`what-fits.mjs`**: `whatFits(sheet)` by binary search with the page's own balance check (3.6).
- **One generation file, beyond the order's Part 1 list:** `reskin/scale.mjs` now re-derives a grapple's escape DC on
  the one-type twin (`text_noRider`) as it already did on the main sentence. Without it, "No second type" on the CR 5
  grappler printed "escape DC 13" beside a sheet whose Strength and proficiency make it 14. The generator takes the
  same twin when it ships a rider-less attack, so its homebrew path had the same stale number. Both replays were run
  with the change: **GM forty 39 of 39 and canary forty 38 of 38 reproduced exactly** (no recorded sheet reached it).
- **`scripts/measure-maker-templates.mjs`** now builds through the product module (its prototype builder deleted).

## 2. Measured (`node --import ./scripts/alias-loader.mjs scripts/measure-maker-templates.mjs`)

```
templates: 93; the catalog reaches 93 of them across 24 lines x CR 1 to 30
sheets the balance check reads: 720 of 720; arithmetic findings: {}
blanks by kind: {"[damage type]":1631,"[second damage type]":709,"[condition]":116,"[thrown object]":60,"[at-will spells]":106,"[daily spells]":106}; per sheet min 1, median 4, max 7
damage per round outside the band: 8 of 720
  defender-warden CR 6 below (28 against 45)
  defender-warden CR 7 below (28 against 48)
  defender-warden CR 8 below (32 against 54)
  defender-warden CR 9 below (40 against 60)
  defender-warden CR 11 below (48 against 72)
  defender-warden CR 12 below (50 against 78)
  defender-warden CR 15 below (64 against 96)
  defender-warden CR 16 below (68 against 102)
"No second type": 679 rows; damage per round moved on 466; left the band on 3
  defender-warden CR 3: 20 -> 14 (below, low edge 16.6)
  defender-warden CR 13: 58 -> 54 (below, low edge 58.0)
  defender-warden CR 14: 64 -> 60 (below, low edge 62.1)
CR 5 grappler: AC 14, HP 97 (13d8 + 39), damage 34 against 34, band top 48.28
what fits its signature slot: 14 more every round; 77 on a Recharge to one creature; 38 to each creature in an area
```

Against the order's section 2: every figure matches, and the arithmetic findings are now zero (the 13 spell DC
findings are gone: the Spellcasting row is written on the highest of INT, WIS and CHA by the page's own writer).

**One premise of the order did not hold: "No second type" moves damage per round.** The one-type version is the
template's own priced single attack, built at the template's per-hit damage; the two-type split rounds each half to
dice and overshoots a little on small dice. It moved the sheet's damage on 466 of 679 rows, and took 3 sheets out of
the band, all the warden (built to deal about 20% less), all below, by 2 to 6. Test 5 holds what is true: a swap never
reads over, and never under 80% of the band's low edge (the worst is 84%). I did not change the templates.

`whatFits` takes under 0.1 s on the CR 20 dragon (0.23 s for the first call, which includes loading); the editor can
compute it when the slot opens and after an edit settles. **One reading to check:** "fits" is "does not read over",
so a sheet below its band (the warden) has room up to the top of it. The order's "inside the band" would give a
below-band sheet no room at all; I took the board's wording ("before the check reads over").

## 3. Tests

`src/tools/statblock-maker/templates/__tests__/creature-templates.spec.js`, 17 tests: the order's ten (5 restated as
measured, above), plus 5b (the one-type version carries the sheet's escape DC), the placeholder tag, refused values,
every template has an origin with "Original design" exactly where `invented` is set, every line has its copy, the
condition list equals the generator's `CONDITION_MENUS.condition_minor` (the test imports the generator; the module
does not), and the thirteen damage types.

Mutation proofs (the suite green first; each filter run alone, every file restored after):

| Subject removed | Test | Result |
|---|---|---|
| the hit point pin | 1 | RED |
| the signature slot row dropped | 2 | RED |
| a token left unlabelled (`{projectile}`) | 2 | RED |
| the twin carrying the main type | 5 | RED |
| `whatFits` one too many | 7 | RED |
| the scaler's escape DC on the twin | 5b | RED |

Jest: 352 suites, **7,154 passed** (7,137 before, plus these 17). Build clean. End to end: see section 5.

## 4. For Fable to read: the cards at CR 5 and all 93 origins

The kit lines are the function's, not the board's hand-written ones; they name the rows by their placeholder names,
which is what the GM will see on the sheet.

| Card | AC | HP | Damage | Composition | Kit | Origin |
|---|---|---|---|---|---|---|
| Brute, Plain | 14 | 97 | 34 | AC 2 below baseline, about 10% more hit points | Multiattack · Melee Attack · Ranged Attack · one signature slot for you to write | Shaped like Hill Giant |
| Brute, Charger | 14 | 97 | 37 | AC 2 below baseline, about 10% more hit points | Multiattack · Melee Attack, which imposes Prone · Area Breath Attack · Trample as a bonus action · one signature slot for you to write | Shaped like Gorgon |
| Brute, Grappler | 14 | 97 | 34 | AC 2 below baseline, about 10% more hit points | Multiattack · Melee Attack, which imposes Grappled and Restrained · Swallow as a bonus action, which imposes Blinded and Restrained · one signature slot for you to write | Shaped like Giant Crocodile's jaws with Giant Toad's swallow |
| Brute, Juggernaut | 14 | 97 | 34 | AC 2 below baseline, about 10% more hit points | Lightning Absorption · Immutable Form · Magic Resistance · Multiattack · Melee Attack · one signature slot for you to write | Shaped like Flesh Golem |
| Brute, Regenerator | 14 | 97 | 33 | AC 2 below baseline, about 10% more hit points | Regeneration · Multiattack · Melee Attack · one signature slot for you to write | Shaped like Troll |
| Skirmisher, Plain (scaled up from CR 3) | 16 | 91 | 34 | Baseline AC | Mobility Trait · Multiattack · Melee Attack · Ranged Attack · Fleet Agility as a bonus action · one signature slot for you to write | Shaped like Vampire Familiar |
| Skirmisher, Mounted (scaled up from CR 3) | 16 | 91 | 37 | Baseline AC | Mobility Trait · Multiattack · Melee Attack, which imposes Prone · Ranged Attack · Trampling Rush, which imposes Prone · Mounted Agility as a bonus action · one signature slot for you to write | Original design |
| Skirmisher, Skulker (scaled up from CR 3) | 16 | 91 | 34 | Baseline AC | Mobility Trait · Multiattack · Melee Attack · Ranged Attack · Ranged Save Effect, which imposes Frightened · Cunning Action as a bonus action · Teleport as a bonus action · one signature slot for you to write | Shaped like Phase Spider and Blink Dog |
| Skirmisher, Hurler (scaled down from CR 8) | 16 | 90 | 41 | Baseline AC | Mobility Trait · Multiattack · Melee Attack · Ranged Attack · Hurled Burst, which imposes Prone · Fleet Agility as a bonus action · one signature slot for you to write | Original design |
| Skirmisher, Archer (scaled up from CR 3) | 16 | 91 | 34 | Baseline AC | Mobility Trait · Multiattack · Melee Attack · Ranged Attack · Fleet Agility as a bonus action · one signature slot for you to write | Shaped like Scout and Spy |
| Skirmisher, Shifter (scaled up from CR 3) | 16 | 91 | 34 | Baseline AC | Mobility Trait · Multiattack · Melee Attack · Bite Attack, which imposes Poisoned · Shape-Shift as a bonus action · Fleet Agility as a bonus action · one signature slot for you to write | Shaped like Werewolf and Weretiger |
| Skirmisher, Winged (scaled up from CR 3) | 16 | 78 | 37 | Baseline AC, about 10% fewer hit points | Flyby Trait · Multiattack · Melee Attack, which imposes Prone · Ranged Attack · Diving Attack, which imposes Prone · Aerial Agility as a bonus action · one signature slot for you to write | Original design |
| Lurker, Plain | 15 | 78 | 34 | AC 1 below baseline, about 10% fewer hit points | Multiattack · Melee Attack · Umbral Step as a bonus action · Teleport as a bonus action · one signature slot for you to write | Shaped like Phase Spider |
| Lurker, Phantom | 13 | 67 | 34 | AC 3 below baseline, about 25% fewer hit points | Incorporeal Movement · Sunlight Sensitivity · Multiattack · Melee Attack · one signature slot for you to write | Shaped like Wraith |
| Lurker, Trap | 20 | 90 | 34 | AC 4 above baseline | Multiattack · Melee Attack · Grasping Limb, which imposes Grappled · Reel · Swallow, which imposes Blinded and Restrained · False Form as a bonus action · one signature slot for you to write | Shaped like Roper |
| Caster, Plain (scaled down from CR 6) | 15 | 78 | 36 | AC 1 below baseline, about 15% fewer hit points | Multiattack · Hybrid Attack · Spellcasting · Protective Magic (3/Day) as a reaction · one signature slot for you to write | Shaped like Mage |
| Caster, Binder (scaled down from CR 8) | 15 | 78 | 33 | AC 1 below baseline, about 10% fewer hit points | Multiattack · Melee Attack · Ranged Attack · Debuff Ray · Spellcasting · one signature slot for you to write | Shaped like Spirit Naga |
| Caster, Warpriest (scaled up from CR 2) | 14 | 78 | 34 | AC 2 below baseline, about 15% fewer hit points | Multiattack · Melee Attack · Ranged Attack · Spellcasting · one signature slot for you to write | Shaped like Priest |
| Defender, Plain | 19 | 78 | 34 | AC 3 above baseline, about 13% fewer hit points | Guard Aura · Multiattack · Melee Attack · Hybrid Attack · one signature slot for you to write | Shaped like Guard Captain |
| Defender, Leader (scaled up from CR 3) | 16 | 91 | 34 | Baseline AC | Aura of Authority · Multiattack · Melee Attack · Hybrid Attack · one signature slot for you to write | Shaped like Hobgoblin Captain |
| Defender, Warden (scaled up from CR 3) | 16 | 97 | 26 | Baseline AC, about 10% more hit points, about 20% less damage | Regeneration · Multiattack · Melee Attack · Aegis · one signature slot for you to write | Original design |
| Swarm, Swarm (scaled up from CR 3) | 13 | 78 | 34 | AC 3 below baseline, about 13% fewer hit points | Swarm · Multiattack · Melee Attack · one signature slot for you to write | Shaped like Swarm of Crawling Claws |
| Ooze, Ooze (scaled up from CR 4) | 9 | 97 | 34 | AC 7 below baseline, about 10% more hit points | Amorphous · Corrosive Form · Spider Climb · Multiattack · Melee Attack · Engulf, which imposes Blinded and Restrained · one signature slot for you to write | Shaped like Black Pudding and Gelatinous Cube |
| Dragon, Dragon (scaled up from CR 2) | 18 | 78 | 37 | AC 2 above baseline, about 10% more hit points | Multiattack · Melee Attack · Breath Weapon · one signature slot for you to write | Shaped like the wyrmlings |

| Template | Authored CR | Origin |
|---|---|---|
| skirmisher-1 | 1 | Shaped like Goblin Warrior and Spy |
| skirmisher-3 | 3 | Shaped like Vampire Familiar |
| skirmisher-8 | 8 | Shaped like Assassin |
| skirmisher-13 | 13 | Original design |
| skirmisher-18 | 18 | Original design |
| skirmisher-22 | 22 | Original design |
| skirmisher-3-mounted | 3 | Original design |
| skirmisher-8-mounted | 8 | Original design |
| skirmisher-13-mounted | 13 | Original design |
| skirmisher-18-mounted | 18 | Original design |
| skirmisher-3-skulker | 3 | Shaped like Phase Spider and Blink Dog |
| skirmisher-8-skulker | 8 | Shaped like Assassin, with a Mummy's gaze and a Blink Dog's blink |
| skirmisher-13-skulker | 13 | Original design |
| skirmisher-18-skulker | 18 | Original design |
| skirmisher-8-hurler | 8 | Original design |
| skirmisher-13-hurler | 13 | Original design |
| skirmisher-3-winged | 3 | Original design |
| skirmisher-8-winged | 8 | Original design |
| skirmisher-13-winged | 13 | Original design |
| skirmisher-18-winged | 18 | Original design |
| skirmisher-18-hurler | 18 | Original design |
| brute-2 | 2 | Shaped like Ogre |
| brute-5 | 5 | Shaped like Hill Giant |
| brute-9 | 9 | Shaped like Fire Giant |
| brute-13 | 13 | Original design |
| brute-2-charger | 2 | Shaped like Rhinoceros |
| brute-5-charger | 5 | Shaped like Gorgon |
| brute-5-grappler | 5 | Shaped like Giant Crocodile's jaws with Giant Toad's swallow |
| brute-8-grappler | 8 | Shaped like Tyrannosaurus Rex and Purple Worm |
| brute-5-juggernaut | 5 | Shaped like Flesh Golem |
| brute-9-juggernaut | 9 | Shaped like Clay Golem and Stone Golem |
| brute-11-charger | 11 | Original design |
| brute-15-grappler | 15 | Shaped like Purple Worm |
| brute-16-juggernaut | 16 | Shaped like Iron Golem |
| brute-17-charger | 17 | Original design |
| brute-17-grappler | 17 | Shaped like Kraken |
| brute-17-juggernaut | 17 | Shaped like Tarrasque |
| brute-17-regenerator | 17 | Original design |
| brute-10-regenerator | 10 | Original design |
| brute-17 | 17 | Original design |
| brute-21 | 21 | Original design |
| caster-6 | 6 | Shaped like Mage |
| caster-12 | 12 | Shaped like Archmage |
| caster-21 | 21 | Shaped like Lich |
| caster-2-warpriest | 2 | Shaped like Priest |
| caster-10-warpriest | 10 | Shaped like Deva |
| caster-21-warpriest | 21 | Shaped like Solar |
| caster-8-binder | 8 | Shaped like Spirit Naga |
| caster-17-binder | 17 | Shaped like Sphinx of Valor |
| lurker-2 | 2 | Shaped like Doppelganger |
| lurker-5 | 5 | Shaped like Phase Spider |
| lurker-8 | 8 | Shaped like Assassin |
| lurker-17 | 17 | Original design |
| lurker-1-phantom | 1 | Shaped like Specter |
| lurker-5-phantom | 5 | Shaped like Wraith |
| lurker-17-phantom | 17 | Original design |
| lurker-2-trap | 2 | Shaped like Mimic |
| lurker-5-trap | 5 | Shaped like Roper |
| lurker-8-trap | 8 | Shaped like Cloaker |
| lurker-17-trap | 17 | Original design |
| brute-5-regenerator | 5 | Shaped like Troll |
| skirmisher-3-archer | 3 | Shaped like Scout and Spy |
| skirmisher-8-archer | 8 | Original design |
| skirmisher-13-archer | 13 | Original design |
| defender-3-leader | 3 | Shaped like Hobgoblin Captain |
| defender-8-leader | 8 | Original design |
| skirmisher-3-shifter | 3 | Shaped like Werewolf and Weretiger |
| skirmisher-8-shifter | 8 | Original design |
| skirmisher-18-archer | 18 | Original design |
| skirmisher-18-shifter | 18 | Original design |
| defender-17-leader | 17 | Original design |
| defender-1 | 1 | Shaped like Guard, in a Knight's armor |
| defender-3 | 3 | Shaped like Knight |
| defender-5 | 5 | Shaped like Guard Captain |
| defender-17 | 17 | Original design |
| defender-3-warden | 3 | Original design |
| defender-7-warden | 7 | Shaped like Shield Guardian |
| defender-17-warden | 17 | Original design |
| dragon-2 | 2 | Shaped like the wyrmlings |
| dragon-8 | 8 | Shaped like the young dragons |
| defender-13 | 13 | Shaped like Rakshasa and Ice Devil |
| lurker-13 | 13 | Shaped like Vampire |
| caster-15 | 15 | Shaped like Mummy Lord |
| dragon-15 | 15 | Shaped like the adult dragons |
| dragon-22 | 22 | Shaped like the ancient dragons |
| ooze-1 | 1 | Shaped like Gray Ooze and Ochre Jelly |
| ooze-4 | 4 | Shaped like Black Pudding and Gelatinous Cube |
| ooze-9 | 9 | Original design |
| ooze-17 | 17 | Original design |
| swarm-1 | 1 | Shaped like the swarms |
| swarm-3 | 3 | Shaped like Swarm of Crawling Claws |
| swarm-9 | 9 | Original design |
| swarm-17 | 17 | Original design |

## 5. End to end

`npm run test:e2e:mocked`: **218 passed** (4.7 minutes). Part 1 changes no page.

## 6. After this report (13 December, the owner)

The card labels were renamed after the build: "Think of" is "Plays like", and the origin reads "CR 5 template built from
Spirit Naga (adjusted -3 CR from original CR 8)", "CR 5 template built from Hill Giant" when unscaled, or "CR 5 template,
original design". The tables in section 4 show the first wording ("Shaped like", "Original design"); the origins are now
stored as what follows "built from".
