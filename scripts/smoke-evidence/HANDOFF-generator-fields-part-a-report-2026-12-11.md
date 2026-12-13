# Report: stage 6, Part A (measured; no product code)

**For:** Kenji (section 1 is the yes-or-no), then Fable auditing. **From:** Opus, 11 December 2026. **Order:**
`scripts/smoke-evidence/HANDOFF-generator-fills-fields-order-2026-12-11.md`, section 5.

## 1. For Kenji: should the page price typed and generated rows the way it prices form-made ones?

Today the same Multiattack reads differently depending on how it got there. Typed or generated, "one Bite, two Claws
and one Mace" is priced as the best attack times one; made by the form, it is priced attack by attack. Part B would
price every row the page can read by what it reads.

**What would move** (every sheet listed in section 6, each with its cause):

| | Sheets that move | Up / down | Verdict changes |
|---|---|---|---|
| Published 2024 monsters | 39 of 329 | 32 up, 7 down | 10, every one from outside typical to inside |
| Published 2014 monsters | 77 of 327 | 20 up, 57 down | 9, every one from outside typical to inside |
| Our 80 recorded sheets | 3 | 2 up, 1 down | 1: the Pit Fiend, 43 → 113, from under to inside |

- **The typical figures barely move.** 2014: none. 2024: CR 5 goes 33 → 34 and CR 6 goes 40 → 45; every other CR is
  unchanged. The band around typical moves a little: 2024's low edge 0.62 → 0.69 of typical (a weak sheet is called
  under a little sooner); 2014's high edge 1.45 → 1.40.
- **Monsters outside typical:** 2024 112 → 113 of 301; 2014 144 → 137 of 298.
- **The causes are the three the order called safe**, with one exception:
  - a Multiattack naming more than one attack, priced attack by attack (2024: 17 sheets; 2014: 58; recorded: 3);
  - a Multiattack count the old read did not take ("makes one Bite attack and one Tail attack" read as one attack): 2024
    17, 2014 1, recorded 2;
  - an attack whose damage the old read missed: a flat "1 Piercing damage", or print's minus sign in "1d4 − 1" (2024
    17, 2014 19, mostly CR 0 beasts going 0 → 1). All 38 rows write back to the printed sentence exactly.
  - **The exception: "It can replace one attack with a Tail attack"** (the Ice Devil and the four lycanthropes, 2024).
    The fields hold that swap but their price leaves it out, so the Ice Devil would read 72 where its best routine is
    81. Today it reads 99, which is wrong the other way (three Tails). **Following the order, these five stay priced as
    today in Part B**, and pricing the swap goes to Fable.

**My recommendation, as the order sets it: yes**, for everything but those five. Every verdict that changes moves to
inside typical, and every cause is one the order named.

## 2. A2: rows the page reads that do not come back exactly (the 80 recorded sheets)

85 rows. In every group, the page's wording is print's own. So in Part C these rows stay sentences (the order gives
fields only on an exact match), and nothing here argues for changing the writer.

| Rows | Shape | Which is print's |
|---|---|---|
| 45 | 2014 attacks: the generator leaves out print's italics ("Melee Weapon Attack:" for "*Melee Weapon Attack:*") | the page's: 513 of 514 print 2014 attacks have the italics |
| 25 | 2014 Multiattacks: capital attack names ("three Cleaver attacks") | the page's: print 2014 writes them lower-case, 39 of 39 |
| 6 | 2024 saves: a double space after "*Failure:*" | the page's |
| 3 | 2024 saves: the colon inside the italics ("*Wisdom Saving Throw:*") | the page's ("*Wisdom Saving Throw*:") |
| 2 | 2024 saves: "*Success:* Half damage only." (and one longer) | the page's ("Half damage."). **For Fable:** the reader accepts these and drops the words. Harmless for pricing, but it is a reader taking more than print's form |
| 2 | 2014 legendary "makes one Rend attack" | the page's ("makes a rend attack") |
| 1 | 2024 Multiattack "Flail or Longbow or Free Bite" | the page's ("Flail, Longbow, or Free Bite"; print 2 of 2) |
| 1 | 2014 Multiattack "replace one attack with a use of Handaxe" | the page's ("a handaxe attack") |

## 3. A3: three facts about the machinery

1. **Where a finished sheet reaches the page.** `generateMonster2024` (`format-2024/generate.mjs:3730`) returns it to
   `StatblockGenerator.vue:1971`; an optional translation at 2050; the page's own keys at 2056–2059; then
   `saveGeneratedMonster(finalMonster)` at **2063**. Part C's one pass belongs just before 2063.
2. **What a replay calls exact.** `scripts/smoke-statblock.mjs:576` takes the newest sheet stored under `monsters`, and
   `sheetsDiffer` (`scripts/lib/tape.mjs:287`) compares the whole stored sheet with its keys sorted. **Every key
   counts; only key order is ignored.** So Part C's new keys (`fields`, `id`) would make every replay differ, and the
   tool cannot ignore them without changing what it calls exact. **By the order's own rule, Part C stops there** unless
   Fable or Kenji says how replays should compare. I have not built Part C.
3. **Generation does not read `src/data/expected-values.json`.** Only the page's balance check imports it
   (`format-2024/balance-check.mjs:17`); nothing under `reskin/` or in `format-2024/generate.mjs` imports the check.
   Rebuilding it in Part B cannot change a generated sheet.

## 4. A4: the editor on a generated sheet, as saved and with fields

The recorded Pit Fiend, opened twice (`scripts/smoke-evidence/generator-fields-part-a-2026-12-11/`):

| Row | With fields, compared with as saved |
|---|---|
| Multiattack | state "read" → "fields"; it still opens with Edit |
| Fiery Mace, Devilish Claw (attacks) | **Re-roll gone; the "Built on" ability control gone**; notes change with the price |
| Oathburn (a save) | **Re-roll gone** |
| Bite (not read: damage in its free text) | only its note changes, with the price |
| Traits, the spell block | no difference |

Damage per round 43 → 113. Pictures: `fiery-mace-as-saved.png`, `fiery-mace-with-fields.png`. So Part C must keep
Re-roll and "Built on" on a row the page read (the order already says so); today's code hides both on any row with
fields.

## 5. Scripts

- `scripts/measure-generator-fields.mjs` (Fable's, 11 December): the recorded sheets' rows and round trip.
- `scripts/measure-generator-fields-part-a.mjs` (new): A1, the tables and each sheet that moves with its cause, read
  off the damage read's parts. `--out <file.md>` writes section 6.
- A2 and A4 were run from scratch scripts; their results are above.

## 6. A1 in full

### The tables, before and after

**2024:** published monsters with a stat outside typical 112 → 113 of 301; Overall {"on":259,"slightly-over":12,"slightly-under":21,"under":5,"over":4} → {"on":258,"slightly-over":10,"slightly-under":20,"under":8,"over":5}; damage width {"low":0.62,"high":1.43,"unit":"ratio","n":160} → {"low":0.69,"high":1.42,"unit":"ratio","n":160}

| CR | Typical damage per round, today | After | Source |
|---|---|---|---|
| 1 | 10 | 10 | SRD median, 18 monsters |
| 2 | 15 | 15 | SRD median, 33 monsters |
| 3 | 24 | 24 | SRD median, 22 monsters |
| 4 | 26 | 26 | SRD median, 13 monsters |
| 5 | 33 | 34 (+3%) | SRD median, 22 monsters |
| 6 | 40 | 45 (+13%) | SRD median, 10 monsters |
| 1/8 | 5 | 5 | SRD median, 10 monsters |
| 1/4 | 6 | 6 | SRD median, 14 monsters |
| 1/2 | 7 | 7 | SRD median, 18 monsters |

**2014:** published monsters with a stat outside typical 144 → 137 of 298; Overall {"on":219,"slightly-under":21,"slightly-over":32,"under":7,"over":18,"unknown":1} → {"on":227,"slightly-under":20,"slightly-over":27,"under":7,"over":16,"unknown":1}; damage width {"low":0.56,"high":1.45,"unit":"ratio","n":144} → {"low":0.56,"high":1.4,"unit":"ratio","n":144}

| CR | Typical damage per round, today | After | Source |
|---|---|---|---|
| 1 | 10 | 10 | SRD median, 14 monsters |
| 2 | 14 | 14 | SRD median, 33 monsters |
| 3 | 19.333333333333332 | 19.333333333333332 | SRD median, 20 monsters |
| 4 | 20 | 20 | SRD median, 12 monsters |
| 5 | 28.666666666666668 | 28.666666666666668 | SRD median, 22 monsters |
| 6 | 42.666666666666664 | 42.666666666666664 | SRD median, 10 monsters |
| 1/4 | 5 | 5 | SRD median, 13 monsters |
| 1/2 | 9 | 9 | SRD median, 20 monsters |

### SRD 2024: 39 of 329 sheets move (32 up, 7 down; 10 change verdict)

| By cause | Sheets |
|---|---|
| an attack priced from its fields | 17 |
| mixed Multiattack priced attack by attack | 17 |
| Multiattack count read | 17 |
| replace one attack with an attack: the fields price leaves the swap out | 5 |

| Sheet | CR | Damage per round | Verdict (today’s table → rebuilt table) | Cause |
|---|---|---|---|---|
| Awakened Shrub | 0 | 0 → 1 | in → in | an attack priced from its fields |
| Balor | 19 | 49 → 78 | below → below | mixed Multiattack priced attack by attack; Multiattack count read (1 → 2) |
| Bearded Devil | 3 | 8 → 15 | below → below | mixed Multiattack priced attack by attack; Multiattack count read (1 → 2) |
| Bone Devil | 9 | 66 → 59 | in → in | mixed Multiattack priced attack by attack; Multiattack count read (2 → 3) |
| Cloaker | 8 | 13 → 29 | below → below | mixed Multiattack priced attack by attack; Multiattack count read (1 → 3) |
| Cultist | 1/8 | 3 → 4 | below → in | an attack priced from its fields |
| Ettercap | 2 | 7 → 14 | below → in | mixed Multiattack priced attack by attack; Multiattack count read (1 → 2) |
| Ettin | 4 | 14 → 28 | below → in | mixed Multiattack priced attack by attack; Multiattack count read (1 → 2) |
| Grick | 2 | 9 → 16 | below → in | mixed Multiattack priced attack by attack; Multiattack count read (1 → 2) |
| Homunculus | 0 | 0 → 1 | in → in | an attack priced from its fields |
| Ice Devil | 14 | 99 → 72 | in → in | replace one attack with an attack: the fields price leaves the swap out |
| Otyugh | 5 | 17 → 41 | below → in | mixed Multiattack priced attack by attack; Multiattack count read (1 → 3) |
| Pit Fiend | 20 | 43 → 113 | below → in | mixed Multiattack priced attack by attack; Multiattack count read (1 → 4) |
| Purple Worm | 15 | 51 → 73 | below → in | mixed Multiattack priced attack by attack; Multiattack count read (1 → 2) |
| Unicorn | 5 | 38 → 47 | in → in | mixed Multiattack priced attack by attack; Multiattack count read (1 → 2) |
| Werebear | 5 | 34 → 28 | in → in | replace one attack with an attack: the fields price leaves the swap out |
| Wererat | 2 | 16 → 12 | in → in | replace one attack with an attack: the fields price leaves the swap out |
| Weretiger | 4 | 24 → 22 | in → in | replace one attack with an attack: the fields price leaves the swap out |
| Werewolf | 3 | 24 → 22 | in → in | replace one attack with an attack: the fields price leaves the swap out |
| Wyvern | 6 | 35 → 48 | in → in | mixed Multiattack priced attack by attack; Multiattack count read (1 → 2) |
| Xorn | 5 | 17 → 41 | below → in | mixed Multiattack priced attack by attack; Multiattack count read (1 → 4) |
| Badger | 0 | 0 → 1 | in → in | an attack priced from its fields |
| Brown Bear | 1 | 7 → 12 | in → in | mixed Multiattack priced attack by attack; Multiattack count read (1 → 2) |
| Cat | 0 | 0 → 1 | in → in | an attack priced from its fields |
| Crab | 0 | 0 → 1 | in → in | an attack priced from its fields |
| Flying Snake | 1/8 | 5 → 6 | in → in | an attack priced from its fields |
| Frog | 0 | 0 → 1 | in → in | an attack priced from its fields |
| Giant Crocodile | 5 | 21 → 39 | in → in | mixed Multiattack priced attack by attack; Multiattack count read (1 → 2) |
| Giant Fire Beetle | 0 | 0 → 1 | in → in | an attack priced from its fields |
| Giant Scorpion | 3 | 36 → 30 | above → in | mixed Multiattack priced attack by attack; Multiattack count read (2 → 3) |
| Hawk | 0 | 0 → 1 | in → in | an attack priced from its fields |
| Lizard | 0 | 0 → 1 | in → in | an attack priced from its fields |
| Owl | 0 | 0 → 1 | in → in | an attack priced from its fields |
| Rat | 0 | 0 → 1 | in → in | an attack priced from its fields |
| Raven | 0 | 0 → 1 | in → in | an attack priced from its fields |
| Scorpion | 0 | 3 → 4 | in → in | an attack priced from its fields |
| Spider | 0 | 2 → 3 | in → in | an attack priced from its fields |
| Tyrannosaurus Rex | 8 | 33 → 58 | below → in | mixed Multiattack priced attack by attack; Multiattack count read (1 → 2) |
| Weasel | 0 | 0 → 1 | in → in | an attack priced from its fields |

### SRD 2014: 77 of 327 sheets move (20 up, 57 down; 9 change verdict)

| By cause | Sheets |
|---|---|
| mixed Multiattack priced attack by attack | 58 |
| an attack priced from its fields | 19 |
| Multiattack count read | 1 |

| Sheet | CR | Damage per round | Verdict (today’s table → rebuilt table) | Cause |
|---|---|---|---|---|
| Adult Black Dragon | 14 | 123 → 112 | in → in | mixed Multiattack priced attack by attack |
| Adult Blue Dragon | 16 | 138 → 126 | in → in | mixed Multiattack priced attack by attack |
| Adult Brass Dragon | 13 | 109 → 104 | in → in | mixed Multiattack priced attack by attack |
| Adult Bronze Dragon | 15 | 128 → 123 | in → in | mixed Multiattack priced attack by attack |
| Adult Copper Dragon | 14 | 115 → 110 | in → in | mixed Multiattack priced attack by attack |
| Adult Gold Dragon | 17 | 133 → 128 | in → in | mixed Multiattack priced attack by attack |
| Adult Green Dragon | 15 | 130 → 116 | in → in | mixed Multiattack priced attack by attack |
| Adult Red Dragon | 17 | 145 → 130 | in → in | mixed Multiattack priced attack by attack |
| Adult Silver Dragon | 16 | 128 → 122 | in → in | mixed Multiattack priced attack by attack |
| Adult White Dragon | 13 | 123 → 112 | above → in | mixed Multiattack priced attack by attack |
| Ancient Black Dragon | 21 | 152 → 134 | in → in | mixed Multiattack priced attack by attack |
| Ancient Blue Dragon | 23 | 175 → 155 | in → in | mixed Multiattack priced attack by attack |
| Ancient Brass Dragon | 20 | 126 → 121 | in → in | mixed Multiattack priced attack by attack |
| Ancient Bronze Dragon | 22 | 153 → 147 | in → in | mixed Multiattack priced attack by attack |
| Ancient Copper Dragon | 21 | 131 → 126 | in → in | mixed Multiattack priced attack by attack |
| Ancient Gold Dragon | 24 | 146 → 141 | in → in | mixed Multiattack priced attack by attack |
| Ancient Green Dragon | 22 | 160 → 151 | in → in | mixed Multiattack priced attack by attack |
| Ancient Red Dragon | 24 | 188 → 164 | in → in | mixed Multiattack priced attack by attack |
| Ancient Silver Dragon | 23 | 144 → 138 | in → in | mixed Multiattack priced attack by attack |
| Ancient White Dragon | 20 | 155 → 138 | in → in | mixed Multiattack priced attack by attack |
| Awakened Shrub | 0 | 0 → 1 | in → in | an attack priced from its fields |
| Baboon | 0 | 0 → 1 | in → in | an attack priced from its fields |
| Badger | 0 | 0 → 1 | in → in | an attack priced from its fields |
| Balor | 19 | 92 → 86 | in → in | mixed Multiattack priced attack by attack |
| Bat | 0 | 0 → 1 | in → in | an attack priced from its fields |
| Bearded Devil | 3 | 16 → 14 | in → in | mixed Multiattack priced attack by attack |
| Black Bear | 1/2 | 14 → 12 | above → in | mixed Multiattack priced attack by attack |
| Bone Devil | 9 | 90 → 46 | above → in | mixed Multiattack priced attack by attack |
| Brown Bear | 1 | 22 → 19 | above → above | mixed Multiattack priced attack by attack |
| Cat | 0 | 0 → 1 | in → in | an attack priced from its fields |
| Cloaker | 8 | 20 → 17 | below → below | mixed Multiattack priced attack by attack |
| Crab | 0 | 0 → 1 | in → in | an attack priced from its fields |
| Dretch | 1/4 | 10 → 8 | above → above | mixed Multiattack priced attack by attack |
| Ettercap | 2 | 20 → 17 | in → in | mixed Multiattack priced attack by attack |
| Flying Snake | 1/8 | 7 → 8 | above → above | an attack priced from its fields |
| Giant Badger | 1/4 | 12 → 10 | above → above | mixed Multiattack priced attack by attack |
| Giant Crocodile | 5 | 42 → 35 | above → in | mixed Multiattack priced attack by attack |
| Giant Eagle | 1 | 20 → 16 | above → above | mixed Multiattack priced attack by attack |
| Giant Fire Beetle | 0 | 0 → 2 | in → in | an attack priced from its fields |
| Giant Scorpion | 3 | 87 → 41 | above → above | mixed Multiattack priced attack by attack |
| Giant Vulture | 1 | 18 → 16 | above → above | mixed Multiattack priced attack by attack |
| Griffon | 2 | 22 → 19 | above → in | mixed Multiattack priced attack by attack |
| Harpy | 1 | 12 → 9 | in → in | mixed Multiattack priced attack by attack |
| Hawk | 0 | 0 → 1 | in → in | an attack priced from its fields |
| Hezrou | 8 | 45 → 37 | in → in | mixed Multiattack priced attack by attack |
| Hippogriff | 1 | 20 → 18 | above → above | mixed Multiattack priced attack by attack |
| Ice Devil | 14 | 67 → 66 | in → in | mixed Multiattack priced attack by attack |
| Jackal | 0 | 0 → 1 | in → in | an attack priced from its fields |
| Lizard | 0 | 0 → 1 | in → in | an attack priced from its fields |
| Marilith | 16 | 15 → 93 | below → in | mixed Multiattack priced attack by attack; Multiattack count read (1 → 7) |
| Octopus | 0 | 0 → 1 | in → in | an attack priced from its fields |
| Otyugh | 5 | 36 → 34 | in → in | mixed Multiattack priced attack by attack |
| Owl | 0 | 0 → 1 | in → in | an attack priced from its fields |
| Owlbear | 3 | 28 → 24 | in → in | mixed Multiattack priced attack by attack |
| Pit Fiend | 20 | 172 → 120 | above → in | mixed Multiattack priced attack by attack |
| Polar Bear | 2 | 24 → 21 | above → above | mixed Multiattack priced attack by attack |
| Quipper | 0 | 0 → 1 | in → in | an attack priced from its fields |
| Rat | 0 | 0 → 1 | in → in | an attack priced from its fields |
| Raven | 0 | 0 → 1 | in → in | an attack priced from its fields |
| Roc | 11 | 54 → 50 | in → in | mixed Multiattack priced attack by attack |
| Salamander | 5 | 36 → 29 | in → in | mixed Multiattack priced attack by attack |
| Spectator | 3 | 0 → 2 | below → below | an attack priced from its fields |
| Sprite | 1/4 | 0 → 1 | below → below | an attack priced from its fields |
| Troll | 5 | 33 → 29 | in → in | mixed Multiattack priced attack by attack |
| Unicorn | 5 | 33 → 30 | in → in | mixed Multiattack priced attack by attack |
| Vrock | 6 | 28 → 24 | in → in | mixed Multiattack priced attack by attack |
| Weasel | 0 | 0 → 1 | in → in | an attack priced from its fields |
| Young Black Dragon | 7 | 71 → 60 | above → above | mixed Multiattack priced attack by attack |
| Young Blue Dragon | 9 | 79 → 67 | above → above | mixed Multiattack priced attack by attack |
| Young Brass Dragon | 6 | 58 → 53 | in → in | mixed Multiattack priced attack by attack |
| Young Bronze Dragon | 8 | 69 → 63 | above → above | mixed Multiattack priced attack by attack |
| Young Copper Dragon | 7 | 57 → 51 | in → in | mixed Multiattack priced attack by attack |
| Young Gold Dragon | 10 | 71 → 65 | in → in | mixed Multiattack priced attack by attack |
| Young Green Dragon | 8 | 72 → 57 | above → above | mixed Multiattack priced attack by attack |
| Young Red Dragon | 10 | 77 → 68 | above → in | mixed Multiattack priced attack by attack |
| Young Silver Dragon | 9 | 70 → 65 | above → above | mixed Multiattack priced attack by attack |
| Young White Dragon | 6 | 68 → 57 | above → in | mixed Multiattack priced attack by attack |

### Recorded: 3 of 80 sheets move (2 up, 1 down; 1 change verdict)

| By cause | Sheets |
|---|---|
| mixed Multiattack priced attack by attack | 3 |
| Multiattack count read | 2 |

| Sheet | CR | Damage per round | Verdict (today’s table → rebuilt table) | Cause |
|---|---|---|---|---|
| base/13-purple-worm | 15 | 78 → 93 | in → in | mixed Multiattack priced attack by attack; Multiattack count read (1 → 2) |
| base/17-pit-fiend | 20 | 43 → 113 | below → in | mixed Multiattack priced attack by attack; Multiattack count read (1 → 4) |
| base/19-ancient-gold-dragon | 24 | 146 → 141 | in → in | mixed Multiattack priced attack by attack |

