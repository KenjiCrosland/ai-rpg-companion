# Measurement: action forms, stage 0 — the round trip (Opus, 4 December)

Report: `scripts/smoke-evidence/HANDOFF-action-forms-stage-0-report-2026-12-04.md`, section 3. Script: `scripts/measure-action-forms-roundtrip.mjs`. Sources: SRD 2024 (329 monsters), SRD 2014 (327), the recorded forties (80 sheets).

## 1. The round trip

| Source | Kind | Rows | Exact | Same but for markup or spacing | Differs | Not read |
|---|---|---|---|---|---|---|
| SRD 2024 | attack | 411 | 376 (91%) | 0 (0%) | 0 (0%) | 35 (9%) |
| SRD 2024 | save | 153 | 0 (0%) | 111 (73%) | 2 (1%) | 40 (26%) |
| SRD 2024 | multiattack | 178 | 135 (76%) | 0 (0%) | 0 (0%) | 43 (24%) |
| SRD 2024 | use-attack | 27 | 25 (93%) | 0 (0%) | 0 (0%) | 2 (7%) |
| SRD 2014 | attack | 507 | 431 (85%) | 19 (4%) | 0 (0%) | 57 (11%) |
| SRD 2014 | save | 168 | 0 (0%) | 0 (0%) | 0 (0%) | 168 (100%) |
| SRD 2014 | multiattack | 144 | 87 (60%) | 0 (0%) | 1 (1%) | 56 (39%) |
| SRD 2014 | use-attack | 24 | 20 (83%) | 0 (0%) | 3 (13%) | 1 (4%) |
| Forties | attack | 119 | 68 (57%) | 45 (38%) | 0 (0%) | 6 (5%) |
| Forties | save | 72 | 27 (38%) | 9 (13%) | 2 (3%) | 34 (47%) |
| Forties | multiattack | 76 | 41 (54%) | 0 (0%) | 27 (36%) | 8 (11%) |
| Forties | use-attack | 6 | 4 (67%) | 0 (0%) | 2 (33%) | 0 (0%) |

**What "same but for markup or spacing" ignored** (asterisks, runs of spaces, the minus sign's glyph):

- SRD 2024 · double spaces: 111
- Forties · asterisks: 45
- SRD 2014 · asterisks: 18
- Forties · double spaces: 6
- Forties · other spacing: 3
- SRD 2014 · other spacing: 1

## 2. The numbers

Rows read whose written sentence carries different numbers from the original: **0**.


## 2b. The other edition, from the same fields

Every row read, written in the other edition's wording (stop rule 5: a form whose 2014 wording cannot be written from the same fields).

| Source | Rows read | Written in the other edition | Same numbers |
|---|---|---|---|
| SRD 2024 | 649 | 649 | 649 |
| SRD 2014 | 561 | 561 | 561 |
| Forties | 225 | 225 | 225 |

## 3. The balance check, before and after

Sheets compared: 736. Stats that change once every readable row carries fields: **122**.

**By cause** (read off the damage read's own parts before and after):

| Source | Cause | Stats |
|---|---|---|
| Forties | the Multiattack priced by its lines + the legendary option | 1 |
| Forties | the Multiattack priced by its lines | 2 |
| SRD 2014 | flat damage ("1 Piercing damage") the sentence read skips | 14 |
| SRD 2014 | print's minus sign ("1d4 − 1") the sentence read skips | 5 |
| SRD 2014 | the Multiattack priced by its lines + the legendary option | 20 |
| SRD 2014 | the Multiattack priced by its lines | 38 |
| SRD 2014 | the legendary option | 3 |
| SRD 2024 | flat damage ("1 Piercing damage") the sentence read skips | 17 |
| SRD 2024 | the Multiattack priced by its lines | 22 |

| Source | Sheet | Stat | Before | After | Cause | The Multiattack |
|---|---|---|---|---|---|---|
| SRD 2024 | Awakened Shrub | dpr | 0 | 1 | flat damage ("1 Piercing damage") the sentence read skips |  |
| SRD 2024 | Balor | dpr | 49 | 78 | the Multiattack priced by its lines | The balor makes one Flame Whip attack and one Lightning Blade attack. |
| SRD 2024 | Bearded Devil | dpr | 8 | 15 | the Multiattack priced by its lines | The devil makes one Beard attack and one Infernal Glaive attack. |
| SRD 2024 | Bone Devil | dpr | 66 | 59 | the Multiattack priced by its lines | The devil makes two Claw attacks and one Infernal Sting attack. |
| SRD 2024 | Cloaker | dpr | 13 | 29 | the Multiattack priced by its lines | The cloaker makes one Attach attack and two Tail attacks. |
| SRD 2024 | Cultist | dpr | 3 | 4 | flat damage ("1 Piercing damage") the sentence read skips |  |
| SRD 2024 | Ettercap | dpr | 7 | 14 | the Multiattack priced by its lines | The ettercap makes one Bite attack and one Claw attack. |
| SRD 2024 | Ettin | dpr | 14 | 28 | the Multiattack priced by its lines | The ettin makes one Battleaxe attack and one Morningstar attack. |
| SRD 2024 | Grick | dpr | 9 | 16 | the Multiattack priced by its lines | The grick makes one Beak attack and one Tentacles attack. |
| SRD 2024 | Homunculus | dpr | 0 | 1 | flat damage ("1 Piercing damage") the sentence read skips |  |
| SRD 2024 | Ice Devil | dpr | 99 | 72 | the Multiattack priced by its lines | The devil makes three Ice Spear attacks. It can replace one attack with a Tail attack. |
| SRD 2024 | Otyugh | dpr | 17 | 41 | the Multiattack priced by its lines | The otyugh makes one Bite attack and two Tentacle attacks. |
| SRD 2024 | Pit Fiend | dpr | 43 | 113 | the Multiattack priced by its lines | The pit fiend makes one Bite attack, two Devilish Claw attacks, and one Fiery Mace attack. |
| SRD 2024 | Purple Worm | dpr | 51 | 73 | the Multiattack priced by its lines | The worm makes one Bite attack and one Tail Stinger attack. |
| SRD 2024 | Unicorn | dpr | 38 | 47 | the Multiattack priced by its lines | The unicorn makes one Hooves attack and one Radiant Horn attack. |
| SRD 2024 | Werebear | dpr | 34 | 28 | the Multiattack priced by its lines | The werebear makes two attacks, using Handaxe or Rend in any combination. It can replace one attack with a Bit |
| SRD 2024 | Wererat | dpr | 16 | 12 | the Multiattack priced by its lines | The wererat makes two attacks, using Scratch or Hand Crossbow in any combination. It can replace one attack wi |
| SRD 2024 | Weretiger | dpr | 24 | 22 | the Multiattack priced by its lines | The weretiger makes two attacks, using Scratch or Longbow in any combination. It can replace one attack with a |
| SRD 2024 | Werewolf | dpr | 24 | 22 | the Multiattack priced by its lines | The werewolf makes two attacks, using Scratch or Longbow in any combination. It can replace one attack with a  |
| SRD 2024 | Wyvern | dpr | 35 | 48 | the Multiattack priced by its lines | The wyvern makes one Bite attack and one Sting attack. |
| SRD 2024 | Xorn | dpr | 17 | 41 | the Multiattack priced by its lines | The xorn makes one Bite attack and three Claw attacks. |
| SRD 2024 | Badger | dpr | 0 | 1 | flat damage ("1 Piercing damage") the sentence read skips |  |
| SRD 2024 | Brown Bear | dpr | 7 | 12 | the Multiattack priced by its lines | The bear makes one Bite attack and one Claw attack. |
| SRD 2024 | Cat | dpr | 0 | 1 | flat damage ("1 Piercing damage") the sentence read skips |  |
| SRD 2024 | Crab | dpr | 0 | 1 | flat damage ("1 Piercing damage") the sentence read skips |  |
| SRD 2024 | Flying Snake | dpr | 5 | 6 | flat damage ("1 Piercing damage") the sentence read skips |  |
| SRD 2024 | Frog | dpr | 0 | 1 | flat damage ("1 Piercing damage") the sentence read skips |  |
| SRD 2024 | Giant Crocodile | dpr | 21 | 39 | the Multiattack priced by its lines | The crocodile makes one Bite attack and one Tail attack. |
| SRD 2024 | Giant Fire Beetle | dpr | 0 | 1 | flat damage ("1 Piercing damage") the sentence read skips |  |
| SRD 2024 | Giant Scorpion | dpr | 36 | 30 | the Multiattack priced by its lines | The scorpion makes two Claw attacks and one Sting attack. |
| SRD 2024 | Hawk | dpr | 0 | 1 | flat damage ("1 Piercing damage") the sentence read skips |  |
| SRD 2024 | Lizard | dpr | 0 | 1 | flat damage ("1 Piercing damage") the sentence read skips |  |
| SRD 2024 | Owl | dpr | 0 | 1 | flat damage ("1 Piercing damage") the sentence read skips |  |
| SRD 2024 | Rat | dpr | 0 | 1 | flat damage ("1 Piercing damage") the sentence read skips |  |
| SRD 2024 | Raven | dpr | 0 | 1 | flat damage ("1 Piercing damage") the sentence read skips |  |
| SRD 2024 | Scorpion | dpr | 3 | 4 | flat damage ("1 Piercing damage") the sentence read skips |  |
| SRD 2024 | Spider | dpr | 2 | 3 | flat damage ("1 Piercing damage") the sentence read skips |  |
| SRD 2024 | Tyrannosaurus Rex | dpr | 33 | 58 | the Multiattack priced by its lines | The tyrannosaurus makes one Bite attack and one Tail attack. |
| SRD 2024 | Weasel | dpr | 0 | 1 | flat damage ("1 Piercing damage") the sentence read skips |  |
| SRD 2014 | Aboleth | dpr | 66 | 81 | the legendary option | The aboleth makes three tentacle attacks. |
| SRD 2014 | Adult Black Dragon | dpr | 91 | 112 | the Multiattack priced by its lines + the legendary option | The dragon can use its Frightful Presence. It then makes three attacks: one with its bite and two with its cla |
| SRD 2014 | Adult Blue Dragon | dpr | 104 | 126 | the Multiattack priced by its lines + the legendary option | The dragon can use its Frightful Presence. It then makes three attacks: one with its bite and two with its cla |
| SRD 2014 | Adult Brass Dragon | dpr | 77 | 104 | the Multiattack priced by its lines + the legendary option | The dragon can use its Frightful Presence. It then makes three attacks: one with its bite and two with its cla |
| SRD 2014 | Adult Bronze Dragon | dpr | 94 | 123 | the Multiattack priced by its lines + the legendary option | The dragon can use its Frightful Presence. It then makes three attacks: one with its bite and two with its cla |
| SRD 2014 | Adult Copper Dragon | dpr | 83 | 110 | the Multiattack priced by its lines + the legendary option | The dragon can use its Frightful Presence. It then makes three attacks: one with its bite and two with its cla |
| SRD 2014 | Adult Gold Dragon | dpr | 97 | 128 | the Multiattack priced by its lines + the legendary option | The dragon can use its Frightful Presence. It then makes three attacks: one with its bite and two with its cla |
| SRD 2014 | Adult Green Dragon | dpr | 98 | 116 | the Multiattack priced by its lines + the legendary option | The dragon can use its Frightful Presence. It then makes three attacks: one with its bite and two with its cla |
| SRD 2014 | Adult Red Dragon | dpr | 109 | 130 | the Multiattack priced by its lines + the legendary option | The dragon can use its Frightful Presence. It then makes three attacks: one with its bite and two with its cla |
| SRD 2014 | Adult Silver Dragon | dpr | 92 | 122 | the Multiattack priced by its lines + the legendary option | The dragon can use its Frightful Presence. It then makes three attacks: one with its bite and two with its cla |
| SRD 2014 | Adult White Dragon | dpr | 91 | 112 | the Multiattack priced by its lines + the legendary option | The dragon can use its Frightful Presence. It then makes three attacks: one with its bite and two with its cla |
| SRD 2014 | Ancient Black Dragon | dpr | 116 | 134 | the Multiattack priced by its lines + the legendary option | The dragon can use its Frightful Presence. It then makes three attacks: one with its bite and two with its cla |
| SRD 2014 | Ancient Blue Dragon | dpr | 137 | 155 | the Multiattack priced by its lines + the legendary option | The dragon can use its Frightful Presence. It then makes three attacks: one with its bite and two with its cla |
| SRD 2014 | Ancient Brass Dragon | dpr | 90 | 121 | the Multiattack priced by its lines + the legendary option | The dragon can use its Frightful Presence. It then makes three attacks: one with its bite and two with its cla |
| SRD 2014 | Ancient Bronze Dragon | dpr | 115 | 147 | the Multiattack priced by its lines + the legendary option | The dragon can use its Frightful Presence. It then makes three attacks: one with its bite and two with its cla |
| SRD 2014 | Ancient Copper Dragon | dpr | 95 | 126 | the Multiattack priced by its lines + the legendary option | The dragon can use its Frightful Presence. It then makes three attacks: one with its bite and two with its cla |
| SRD 2014 | Ancient Gold Dragon | dpr | 106 | 141 | the Multiattack priced by its lines + the legendary option | The dragon can use its Frightful Presence. It then makes three attacks: one with its bite and two with its cla |
| SRD 2014 | Ancient Green Dragon | dpr | 124 | 151 | the Multiattack priced by its lines + the legendary option | The dragon can use its Frightful Presence. It then makes three attacks: one with its bite and two with its cla |
| SRD 2014 | Ancient Red Dragon | dpr | 148 | 164 | the Multiattack priced by its lines + the legendary option | The dragon can use its Frightful Presence. It then makes three attacks: one with its bite and two with its cla |
| SRD 2014 | Ancient Silver Dragon | dpr | 104 | 138 | the Multiattack priced by its lines + the legendary option | The dragon can use its Frightful Presence. It then makes three attacks: one with its bite and two with its cla |
| SRD 2014 | Ancient White Dragon | dpr | 119 | 138 | the Multiattack priced by its lines + the legendary option | The dragon can use its Frightful Presence. It then makes three attacks: one with its bite and two with its cla |
| SRD 2014 | Androsphinx | dpr | 56 | 107 | the legendary option | The sphinx makes two claw attacks. |
| SRD 2014 | Awakened Shrub | dpr | 0 | 1 | print's minus sign ("1d4 − 1") the sentence read skips |  |
| SRD 2014 | Baboon | dpr | 0 | 1 | print's minus sign ("1d4 − 1") the sentence read skips |  |
| SRD 2014 | Badger | dpr | 0 | 1 | flat damage ("1 Piercing damage") the sentence read skips |  |
| SRD 2014 | Balor | dpr | 92 | 86 | the Multiattack priced by its lines | The balor makes two attacks: one with its longsword and one with its whip. |
| SRD 2014 | Bat | dpr | 0 | 1 | flat damage ("1 Piercing damage") the sentence read skips |  |
| SRD 2014 | Bearded Devil | dpr | 16 | 14 | the Multiattack priced by its lines | The devil makes two attacks: one with its beard and one with its glaive. |
| SRD 2014 | Black Bear | dpr | 14 | 12 | the Multiattack priced by its lines | The bear makes two attacks: one with its bite and one with its claws. |
| SRD 2014 | Bone Devil | dpr | 90 | 46 | the Multiattack priced by its lines | The devil makes three attacks: two with its claws and one with its sting. |
| SRD 2014 | Brown Bear | dpr | 22 | 19 | the Multiattack priced by its lines | The bear makes two attacks: one with its bite and one with its claws. |
| SRD 2014 | Cat | dpr | 0 | 1 | flat damage ("1 Piercing damage") the sentence read skips |  |
| SRD 2014 | Cloaker | dpr | 20 | 17 | the Multiattack priced by its lines | The cloaker makes two attacks: one with its bite and one with its tail. |
| SRD 2014 | Crab | dpr | 0 | 1 | flat damage ("1 Piercing damage") the sentence read skips |  |
| SRD 2014 | Dretch | dpr | 10 | 8 | the Multiattack priced by its lines | The dretch makes two attacks: one with its bite and one with its claws. |
| SRD 2014 | Ettercap | dpr | 20 | 17 | the Multiattack priced by its lines | The ettercap makes two attacks: one with its bite and one with its claws. |
| SRD 2014 | Flying Snake | dpr | 7 | 8 | flat damage ("1 Piercing damage") the sentence read skips |  |
| SRD 2014 | Giant Badger | dpr | 12 | 10 | the Multiattack priced by its lines | The badger makes two attacks: one with its bite and one with its claws. |
| SRD 2014 | Giant Crocodile | dpr | 42 | 35 | the Multiattack priced by its lines | The crocodile makes two attacks: one with its bite and one with its tail. |
| SRD 2014 | Giant Eagle | dpr | 20 | 16 | the Multiattack priced by its lines | The eagle makes two attacks: one with its beak and one with its talons. |
| SRD 2014 | Giant Fire Beetle | dpr | 0 | 2 | print's minus sign ("1d4 − 1") the sentence read skips |  |
| SRD 2014 | Giant Scorpion | dpr | 87 | 41 | the Multiattack priced by its lines | The scorpion makes three attacks: two with its claws and one with its sting. |
| SRD 2014 | Giant Vulture | dpr | 18 | 16 | the Multiattack priced by its lines | The vulture makes two attacks: one with its beak and one with its talons. |
| SRD 2014 | Griffon | dpr | 22 | 19 | the Multiattack priced by its lines | The griffon makes two attacks: one with its beak and one with its claws. |
| SRD 2014 | Gynosphinx | dpr | 26 | 65 | the legendary option | The sphinx makes two claw attacks. |
| SRD 2014 | Harpy | dpr | 12 | 9 | the Multiattack priced by its lines | The harpy makes two attacks: one with its claws and one with its club. |
| SRD 2014 | Hawk | dpr | 0 | 1 | flat damage ("1 Piercing damage") the sentence read skips |  |
| SRD 2014 | Hezrou | dpr | 45 | 37 | the Multiattack priced by its lines | The hezrou makes three attacks: one with its bite and two with its claws. |
| SRD 2014 | Hippogriff | dpr | 20 | 18 | the Multiattack priced by its lines | The hippogriff makes two attacks: one with its beak and one with its claws. |
| SRD 2014 | Ice Devil | dpr | 67 | 66 | the Multiattack priced by its lines | The devil makes three attacks: one with its bite, one with its claws, and one with its tail. |
| SRD 2014 | Jackal | dpr | 0 | 1 | print's minus sign ("1d4 − 1") the sentence read skips |  |
| SRD 2014 | Lizard | dpr | 0 | 1 | flat damage ("1 Piercing damage") the sentence read skips |  |
| SRD 2014 | Marilith | dpr | 15 | 93 | the Multiattack priced by its lines | The marilith makes seven attacks: six with its longswords and one with its tail. |
| SRD 2014 | Octopus | dpr | 0 | 1 | flat damage ("1 Piercing damage") the sentence read skips |  |
| SRD 2014 | Otyugh | dpr | 36 | 34 | the Multiattack priced by its lines | The otyugh makes three attacks: one with its bite and two with its tentacles. |
| SRD 2014 | Owl | dpr | 0 | 1 | flat damage ("1 Piercing damage") the sentence read skips |  |
| SRD 2014 | Owlbear | dpr | 28 | 24 | the Multiattack priced by its lines | The owlbear makes two attacks: one with its beak and one with its claws. |
| SRD 2014 | Pit Fiend | dpr | 172 | 120 | the Multiattack priced by its lines | The pit fiend makes four attacks: one with its bite, one with its claw, one with its mace, and one with its ta |
| SRD 2014 | Polar Bear | dpr | 24 | 21 | the Multiattack priced by its lines | The bear makes two attacks: one with its bite and one with its claws. |
| SRD 2014 | Quipper | dpr | 0 | 1 | flat damage ("1 Piercing damage") the sentence read skips |  |
| SRD 2014 | Rat | dpr | 0 | 1 | flat damage ("1 Piercing damage") the sentence read skips |  |
| SRD 2014 | Raven | dpr | 0 | 1 | flat damage ("1 Piercing damage") the sentence read skips |  |
| SRD 2014 | Roc | dpr | 54 | 50 | the Multiattack priced by its lines | The roc makes two attacks: one with its beak and one with its talons. |
| SRD 2014 | Salamander | dpr | 36 | 29 | the Multiattack priced by its lines | The salamander makes two attacks: one with its spear and one with its tail. |
| SRD 2014 | Spectator | dpr | 0 | 2 | print's minus sign ("1d4 − 1") the sentence read skips |  |
| SRD 2014 | Sprite | dpr | 0 | 1 | flat damage ("1 Piercing damage") the sentence read skips |  |
| SRD 2014 | Troll | dpr | 33 | 29 | the Multiattack priced by its lines | The troll makes three attacks: one with its bite and two with its claws. |
| SRD 2014 | Unicorn | dpr | 33 | 30 | the Multiattack priced by its lines | The unicorn makes two attacks: one with its hooves and one with its horn. |
| SRD 2014 | Vrock | dpr | 28 | 24 | the Multiattack priced by its lines | The vrock makes two attacks: one with its beak and one with its talons. |
| SRD 2014 | Weasel | dpr | 0 | 1 | flat damage ("1 Piercing damage") the sentence read skips |  |
| SRD 2014 | Young Black Dragon | dpr | 71 | 60 | the Multiattack priced by its lines | The dragon makes three attacks: one with its bite and two with its claws. |
| SRD 2014 | Young Blue Dragon | dpr | 79 | 67 | the Multiattack priced by its lines | The dragon makes three attacks: one with its bite and two with its claws. |
| SRD 2014 | Young Brass Dragon | dpr | 58 | 53 | the Multiattack priced by its lines | The dragon makes three attacks: one with its bite and two with its claws. |
| SRD 2014 | Young Bronze Dragon | dpr | 69 | 63 | the Multiattack priced by its lines | The dragon makes three attacks: one with its bite and two with its claws. |
| SRD 2014 | Young Copper Dragon | dpr | 57 | 51 | the Multiattack priced by its lines | The dragon makes three attacks: one with its bite and two with its claws. |
| SRD 2014 | Young Gold Dragon | dpr | 71 | 65 | the Multiattack priced by its lines | The dragon makes three attacks: one with its bite and two with its claws. |
| SRD 2014 | Young Green Dragon | dpr | 72 | 57 | the Multiattack priced by its lines | The dragon makes three attacks: one with its bite and two with its claws. |
| SRD 2014 | Young Red Dragon | dpr | 77 | 68 | the Multiattack priced by its lines | The dragon makes three attacks: one with its bite and two with its claws. |
| SRD 2014 | Young Silver Dragon | dpr | 70 | 65 | the Multiattack priced by its lines | The dragon makes three attacks: one with its bite and two with its claws. |
| SRD 2014 | Young White Dragon | dpr | 68 | 57 | the Multiattack priced by its lines | The dragon makes three attacks: one with its bite and two with its claws. |
| Forties | base 13 Purple Worm | dpr | 78 | 93 | the Multiattack priced by its lines | The worm makes one Bite attack and one Tail Stinger attack. It can replace one attack with a use of Gullet of  |
| Forties | base 17 Pit Fiend | dpr | 43 | 113 | the Multiattack priced by its lines | The pit fiend makes one Bite attack, two Devilish Claw attacks, and one Fiery Mace attack. It can replace one  |
| Forties | base 19 Ancient Gold Dragon | dpr | 106 | 141 | the Multiattack priced by its lines + the legendary option | The dragon can use its Frightful Presence. It then makes three attacks: one with its bite and two with its cla |

## 4. What a form cannot say

### Not read, by reason

- **168** · SRD 2014 · save (2014): print writes the area in a free-written lead, which no field holds — e.g. Aboleth: Enslave (3/Day); Adult Black Dragon: Frightful Presence
- **43** · SRD 2014 · multiattack (2014): not one of the forms ("makes N X attacks", "makes N attacks: N with its X and …") — e.g. Animated Armor: Multiattack; Bandit Captain: Multiattack
- **38** · SRD 2014 · attack: damage in the free text the form has no field for — e.g. Aboleth: Tentacle; Assassin: Shortsword
- **35** · SRD 2024 · save: who it targets is not one of the forms (an area, within N feet, one creature) — e.g. Adult Gold Dragon: Weakening Breath; Air Elemental: Whirlwind (Recharge 4-6)
- **25** · Forties · save (2014): print writes the area in a free-written lead, which no field holds — e.g. gm40 02 Sergeant Dunmore: Verbal Arrest; gm40 13 Emberspit Broodspider: Seargout Spray (1/Day)
- **20** · SRD 2024 · attack: damage in the free text the form has no field for — e.g. Animated Rug of Smothering: Smother; Bearded Devil: Infernal Glaive
- **19** · SRD 2024 · multiattack: "replace one attack with" a row not on the sheet (or a spell named in it) — e.g. Adult Black Dragon: Multiattack; Adult Blue Dragon: Multiattack
- **19** · SRD 2014 · attack: an alternative damage ("or N if …") — e.g. Azer: Warhammer; Drider: Longsword
- **16** · SRD 2024 · multiattack: a part is not "N X attacks" for a row on the sheet — e.g. Barbed Devil: Multiattack; Bugbear Stalker: Multiattack
- **12** · SRD 2014 · multiattack (2014): a part is not "N with its X" for a row on the sheet — e.g. Behir: Multiattack; Centaur: Multiattack
- **10** · SRD 2024 · attack: an alternative damage ("or N if …") — e.g. Chimera: Bite; Swarm of Crawling Claws: Swarm of Grasping Hands
- **7** · Forties · save: who it targets is not one of the forms (an area, within N feet, one creature) — e.g. gm40 03 Yx'theral: Web Snare (Recharge 5-6); gm40 14 Mimic: Swallow
- **6** · SRD 2024 · multiattack: "and uses" a row not on the sheet — e.g. Aboleth: Multiattack; Doppelganger: Multiattack
- **5** · SRD 2024 · attack: reach or range does not fit its form — e.g. Djinni: Storm Blade; Djinni: Storm Bolt
- **5** · SRD 2024 · save: damage on a failure the form has no field for — e.g. Half-Dragon: Dragon's Breath (Recharge 5-6); Horned Devil: Infernal Tail
- **5** · Forties · attack: damage in the free text the form has no field for — e.g. gm40 05 Butcher of Karrow: Cleaver; gm40 30 Cliffwing Outrider: Lance
- **3** · Forties · multiattack (2014): not one of the forms ("makes N X attacks", "makes N attacks: N with its X and …") — e.g. gm40 02 Sergeant Dunmore: Multiattack; base 07 Hydra: Multiattack
- **3** · Forties · multiattack: "replace one attack with" a row not on the sheet (or a spell named in it) — e.g. gm40 03 Yx'theral: Multiattack; gm40 36 Dunegorge: Multiattack
- **2** · SRD 2024 · multiattack: a choice names a row not on the sheet — e.g. Bandit Captain: Multiattack; Scout: Multiattack
- **2** · SRD 2024 · use an attack: the attack it names is not on the sheet — e.g. Mummy Lord: Necrotic Strike; Tarrasque: Onslaught
- **2** · Forties · save: damage on a failure the form has no field for — e.g. gm40 01 Old Marta: Named Warning; base 09 Stone Golem: Weeping Visage
- **2** · Forties · multiattack (2014): "replace one attack with" a row not on the sheet — e.g. gm40 11 Mordraxis Fenn: Multiattack; base 15 Adult Red Dragon: Multiattack
- **1** · SRD 2014 · multiattack (2014): a choice names a row that is not an attack on the sheet — e.g. Roper: Multiattack
- **1** · SRD 2014 · use an attack: the attack it names is not on the sheet — e.g. Tarrasque: Attack
- **1** · Forties · attack: an alternative damage ("or N if …") — e.g. base 29 Swarm of Funeral Bells: Toll

### Differs (37)

- SRD 2024 · save · Adult Copper Dragon: Acid Breath (Recharge 5-6)
  - original: Dexterity Saving Throw: DC 18, each creature in an 60-foot-long, 5-foot-wide Line. Failure: 54 (12d8) Acid damage. Success: Half damage.
  - written:  Dexterity Saving Throw: DC 18, each creature in a 60-foot-long, 5-foot-wide Line. Failure: 54 (12d8) Acid damage. Success: Half damage.
- SRD 2024 · save · Ancient Copper Dragon: Acid Breath (Recharge 5-6)
  - original: Dexterity Saving Throw: DC 22, each creature in an 90-foot-long, 10-foot-wide Line. Failure: 63 (14d8) Acid damage. Success: Half damage.
  - written:  Dexterity Saving Throw: DC 22, each creature in a 90-foot-long, 10-foot-wide Line. Failure: 63 (14d8) Acid damage. Success: Half damage.
- SRD 2014 · use-attack · Aboleth: Tail Swipe
  - original: The aboleth makes one tail attack.
  - written:  The aboleth makes a tail attack.
- SRD 2014 · use-attack · Androsphinx: Claw Attack
  - original: The sphinx makes one claw attack.
  - written:  The sphinx makes a claw attack.
- SRD 2014 · multiattack · Chain Devil: Multiattack
  - original: The devil makes two attacks with its chains.
  - written:  The devil makes two chain attacks.
- SRD 2014 · use-attack · Gynosphinx: Claw Attack
  - original: The sphinx makes one claw attack.
  - written:  The sphinx makes a claw attack.
- Forties · multiattack · gm40 05 Butcher of Karrow: Multiattack
  - original: The butcher makes three Cleaver attacks.
  - written:  The butcher makes three cleaver attacks.
- Forties · multiattack · gm40 08 Whisperclaw: Multiattack
  - original: The whisperclaw makes two attacks, using Shortsword or Shortbow.
  - written:  The whisperclaw makes two attacks, using shortsword or shortbow.
- Forties · multiattack · gm40 13 Emberspit Broodspider: Multiattack
  - original: The broodspider makes two Bite attacks.
  - written:  The broodspider makes two bite attacks.
- Forties · multiattack · gm40 16 Gelatinous Cube: Multiattack
  - original: The cube makes two Pseudopod attacks. It can replace one attack with a use of Bone Splinter.
  - written:  The cube makes two pseudopod attacks. It can replace one attack with a use of Bone Splinter.
- Forties · multiattack · gm40 20 Lady in the Reeds: Multiattack
  - original: The lady makes two Strike attacks. It can replace one attack with a use of Luring Presence.
  - written:  The lady makes two strike attacks. It can replace one attack with a use of Luring Presence.
- Forties · multiattack · gm40 21 Gorrak Splitjaw: Multiattack
  - original: Gorrak makes two attacks, using Flail or Longbow or Free Bite in any combination. It can replace one attack with a use of Shield Bash.
  - written:  Gorrak makes two attacks, using Flail, Longbow, or Free Bite in any combination. It can replace one attack with a use of Shield Bash.
- Forties · multiattack · gm40 23 Captain Iress Vane: Multiattack
  - original: Iress makes three attacks, using Rapier, Kick, or Flintlock Pistol.
  - written:  Iress makes three attacks, using rapier, kick, or flintlock pistol.
- Forties · multiattack · gm40 25 Grumm: Multiattack
  - original: Grumm makes three attacks, using Rend or Spear.
  - written:  Grumm makes three attacks, using rend or spear.
- Forties · multiattack · gm40 28 Madame Zolga: Multiattack
  - original: Madame Zolga makes three Arcane Burst attacks.
  - written:  Madame Zolga makes three arcane burst attacks.
- Forties · multiattack · gm40 32 Drowned Shade: Multiattack
  - original: The drowned shade makes two Jaws attacks.
  - written:  The drowned shade makes two jaws attacks.
- Forties · save · gm40 38 Hollow King: Hollowing Wail (Recharge 5-6)
  - original: Constitution Saving Throw: DC 22, each creature in a 20-foot Emanation originating from the hollow king. Failure: 66 (12d10) Necrotic damage. Success: Half damage only.
  - written:  Constitution Saving Throw: DC 22, each creature in a 20-foot Emanation originating from the hollow king. Failure: 66 (12d10) Necrotic damage. Success: Half damage.
- Forties · multiattack · gm40 39 Sovereign Bog Toad: Multiattack
  - original: The bog toad makes two Bite attacks.
  - written:  The bog toad makes two bite attacks.
- Forties · multiattack · base 02 Bog Hound: Multiattack
  - original: The bog hound makes two Bite attacks. It can replace one attack with a use of Mire Slam.
  - written:  The bog hound makes two bite attacks. It can replace one attack with a use of Mire Slam.
- Forties · multiattack · base 03 Owlbear: Multiattack
  - original: The owlbear makes two Rend attacks.
  - written:  The owlbear makes two rend attacks.
- Forties · multiattack · base 06 Scree Piler: Multiattack
  - original: The piler makes two Avalanche attacks. It can replace one attack with a use of Grave Tide.
  - written:  The piler makes two avalanche attacks. It can replace one attack with a use of Grave Tide.
- Forties · multiattack · base 10 Drowned Antiphon: Multiattack
  - original: The antiphon makes two Hymn attacks. It can replace one attack with a use of Drowning Verse.
  - written:  The antiphon makes two hymn attacks. It can replace one attack with a use of Drowning Verse.
- Forties · use-attack · base 11 Vampire: Deathless Strike
  - original: The vampire moves up to half its Speed, and it makes one Grave Strike attack.
  - written:  The vampire moves up to half its Speed, and it makes a grave strike attack.
- Forties · multiattack · base 14 Rimewake Colossus: Multiattack
  - original: The colossus makes two Ice-Hauled Leg attacks.
  - written:  The colossus makes two ice-hauled leg attacks.
- Forties · use-attack · base 15 Adult Red Dragon: Pounce
  - original: The dragon moves up to half its Speed, and it makes one Rend attack.
  - written:  The dragon moves up to half its Speed, and it makes a rend attack.
- Forties · save · base 16 Brass Tyrant: Furnace Vent (Recharge 5-6)
  - original: Constitution Saving Throw: DC 19, each creature in a 60-foot Cone. Failure: 66 (12d10) Fire damage. Success: Half damage only.
  - written:  Constitution Saving Throw: DC 19, each creature in a 60-foot Cone. Failure: 66 (12d10) Fire damage. Success: Half damage.
- Forties · multiattack · base 18 Sunbone Archlich: Multiattack
  - original: The archlich makes three attacks, using Eldritch Burst or Paralyzing Touch.
  - written:  The archlich makes three attacks, using eldritch burst or paralyzing touch.
- Forties · multiattack · base 22 Goblin Boss: Multiattack
  - original: The goblin makes two attacks, using Scimitar or Shortbow.
  - written:  The goblin makes two attacks, using scimitar or shortbow.
- Forties · multiattack · base 25 Oath-Iron Sentinel: Multiattack
  - original: The oath-iron sentinel makes two Slam attacks. It can replace one attack with a use of Iron Shoulder.
  - written:  The oath-iron sentinel makes two slam attacks. It can replace one attack with a use of Iron Shoulder.
- Forties · multiattack · base 28 Ilvareth Dusksong: Multiattack
  - original: Ilvareth makes four Arcane Burst attacks. It can replace one attack with a use of Dusksong Abduction.
  - written:  Ilvareth makes four arcane burst attacks. It can replace one attack with a use of Dusksong Abduction.
- Forties · multiattack · base 30 Vault-Slick Devourer: Multiattack
  - original: The devourer makes two Pseudopod attacks.
  - written:  The devourer makes two pseudopod attacks.
- Forties · multiattack · base 32 Exiled Stone Giant: Multiattack
  - original: The stone giant makes two attacks, using Stone Club or Boulder.
  - written:  The stone giant makes two attacks, using stone club or boulder.
- Forties · multiattack · base 33 Reed-Temple Warden: Multiattack
  - original: The warden makes two attacks, using Unarmed Strike or Dart.
  - written:  The warden makes two attacks, using unarmed strike or dart.
- Forties · multiattack · base 34 Krennik Skullstandard: Multiattack
  - original: Krennik makes two attacks, using Skewering Spear or Hurled Debris.
  - written:  Krennik makes two attacks, using skewering spear or hurled debris.
- Forties · multiattack · base 37 Meshrin: Multiattack
  - original: Meshrin makes three attacks, using Greataxe or Javelin. It can replace one attack with a use of Frightening Roar.
  - written:  Meshrin makes three attacks, using greataxe or javelin. It can replace one attack with a use of Frightening Roar.
- Forties · multiattack · base 39 Hired Hand: Multiattack
  - original: The hired hand makes three Shortsword attacks. It can replace one attack with a use of Handaxe.
  - written:  The hired hand makes three shortsword attacks. It can replace one attack with a handaxe attack.
- Forties · multiattack · base 40 Brother Halric: Multiattack
  - original: Halric makes two attacks, using Mace or Radiant Flame.
  - written:  Halric makes two attacks, using mace or radiant flame.
