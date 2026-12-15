# Order: our 2024 monster data, checked against the official SRD 5.2.1

**For:** Opus, building. **From:** Fable, 15 December 2026. **Kenji, 15 Dec:** "should we check our 2024 data while
we're at it?" Checked. **Not built. Not committed; commit on Kenji's word.** Build after
`HANDOFF-srd2014-data-order-2026-12-15.md` or with it; they touch different files.

## What was found, in one paragraph

The numbers that drive the generator are sound: armor class, hit points and hit dice, CR, proficiency bonus,
initiative and all six ability scores match the official PDF on 329 of 329 monsters. The errors are elsewhere:
**no monster in our file is Tiny** (25 should be), 36 "Medium or Small" monsters are stored as one or the other,
26 CR 0 monsters carry 0 experience where print says 10, one monster is missing (Octopus), nine single values are
wrong, three hags lack a trait, and 58 of 1,310 rows differ from print in their words (34 of them spell lists that
lost print's bracketed notes).

## Why the file differs from the SRD

`scripts/srd-source/README.md` says the file was parsed from `springbov/dndsrd5.2_markdown`. That source is not a
straight copy of the SRD: it writes "DM" where the SRD says "GM", "XP 0 or 10" where the SRD says "XP 10", "Small"
where the SRD says "Tiny", and carries a leftover book tag (`Cover|XPHB|Total Cover`, line 3420). Our parser was
faithful; the source was not. So **do not re-parse**. Correct `src/data/srd52-monsters.json` as text, from the PDF,
the way the initiative and the speed lines were corrected. `scripts/srd-source/oldmanumby-monsters-A-Z.md` (already
vendored, made from 5.2.1) agrees with the PDF on the points I spot-checked (Coven Magic is in it three times) and
is a convenient place to copy text from, but **the PDF settles every question**.

## The sources

| Source | What it is | Use |
|---|---|---|
| The official SRD 5.2.1 PDF (Wizards of the Coast, CC BY 4.0), 364 pages | The authority | Settles every disagreement |
| `5e-bits/5e-database`, `src/2024/en/5e-SRD-Monsters.json`, 341 entries | Structured | A second reading of row names only; it has errors of its own (its Mule carries the Octopus's rows) |
| `src/data/srd52-monsters.json`, ours, 329 monsters | What the app ships | The file under test |

The comparison is kept in `scripts/srd-check/` with a README that says how to run it. The PDF and the database are
fetched into a scratch folder each time; **nothing from them goes into the repo.**

## What was compared, and what was not

Compared on all 329: the name; size, type and alignment; AC; initiative bonus and score; hit points and dice;
speed; six scores and six saves; skills; gear; senses; languages; resistances, vulnerabilities and immunities; CR,
experience and proficiency bonus; which sections each monster has; and every row's name and text (1,310 rows), as
letters and digits only. Rows print has that we lack were looked for two ways (the PDF's line starts, the
database's row names).

Not compared: punctuation and italics inside row text; the "Legendary Action Uses" line; the in-lair experience
print gives on 27 CR lines ("XP 33,000, or 41,000 in lair"), which our file does not store; the `derived` fields.

## Part 1. Size (trace the readers before changing anything)

| Print | Ours | How many |
|---|---|---|
| Tiny | Small | 25: Homunculus, Imp, Pseudodragon, Quasit, Sphinx of Wonder, Sprite, Stirge, Will-o'-Wisp, Bat, Badger, Cat, Crab, Flying Snake, Frog, Hawk, Lizard, Owl, Piranha, Rat, Raven, Scorpion, Seahorse, Spider, Venomous Snake, Weasel |
| Medium or Small | Small | 26: Bandit Captain, Bandit, Berserker, Commoner, Cultist Fanatic, Cultist, Druid, Guard Captain, Guard, Knight, Mummy, Noble, Pirate, Priest Acolyte, Priest, Scout, Spy, Tough Boss, Tough, Vampire Familiar, Warrior Infantry, Warrior Veteran, Wereboar, Wererat, Weretiger, Werewolf |
| Medium or Small | Medium | 10: Archmage, Assassin, Gladiator, Mage, Mummy Lord, Pirate Captain, Vampire, Vampire Spawn, Werebear, Wraith |
| Medium Swarm of Tiny (Bats: Large Swarm of Tiny) | Medium (Large) | 7 swarms; also their type reads "Beast" where print's line is "Swarm of Tiny Beasts" (Crawling Claws: Undead) |

Our file has no "Tiny" anywhere (sizes in ours: Large 107, Medium 100, Small 73, Huge 34, Gargantuan 15).

`size` is read by the engine: the hit-die-by-size check (`reskin/checker.mjs:782`; a Tiny body's d4 is flagged
today because the body says Small), reach by size (`checker.mjs:1054`), the rule that a print body keeps print's
size (`checker.mjs:1764`), the swarm checks (`checker.mjs:988`, `1056`, which already look for "Swarm of" in the
size), and `generate.mjs:592`. So today a monster built on a Stirge or a Rat comes out Small.

1. List every reader of `size` (generator, maker, templates, balance check, encounter tool, exports) and what each
   does with "Tiny", with "Medium or Small" and with a swarm's size, before editing the data.
2. Set the 25 to "Tiny".
3. For the 36: store print's "Medium or Small". If a reader needs one size, it takes Medium there, in one place;
   say where. If that turns out to touch more than a few readers, stop and report the list instead of pushing on.
4. Swarms: propose, do not build, unless step 1 shows the readers already expect print's form.

**Expect recorded sheets to differ** where the body is one of the 25 or the 36 (size word, perhaps a hit-die note).
Do not force the replays green: list every sheet that differs and what differs, and stop for Kenji's word on
re-recording.

## Part 2. Experience at CR 0

Print: "CR 0 (XP 10; PB +2)" on 26 of our 28 CR 0 monsters, and "XP 0" on two (Shrieker Fungus, Seahorse). Ours:
0 on all 28. Set the 26 to 10 (one of them, Homunculus, already carries the flag "XP listed 0, table says 10").
`crLine2024` prints this number on the sheet, so check what a CR 0 sheet shows before and after.

## Part 3. Single values, settled by the PDF

| Monster | Field | Ours | The PDF |
|---|---|---|---|
| Clay Golem | Speed | 20 ft. | 30 ft. (p. 274) |
| Djinni | Alignment | Chaotic Good | Neutral (p. 280) |
| Horned Devil | Resistances | none | Cold (p. 299) |
| Rakshasa | Vulnerabilities | Piercing | Piercing damage from weapons wielded by creatures under the effect of a Bless spell (p. 317) |
| Mastiff | Wisdom save | +1 | +3 (p. 357) |
| Swarm of Rats | Dexterity save | +0 | +2 (p. 362) |
| Panther | Skills | Stealth +6 | Stealth +7 (p. 358) |
| Awakened Tree | Slam | 13 (2d8 + 4) | 14 (3d6 + 4) |
| Axe Beak | Beak | 5 (1d6 + 2) | 6 (1d8 + 2) |
| Mage | Languages | Common and any three languages | Common plus three other languages |
| Blink Dog | Languages | Understands Elvish and Sylvan but can't speak them | Blink Dog; understands Elvish and Sylvan but can't speak them |

The Rakshasa matters most: as stored, it reads as vulnerable to all piercing damage.

Type notes print carries and ours drops (11): Archmage and Mage (Wizard); Druid (Druid); Priest, Priest Acolyte and
Mummy Lord (Cleric); the five lycanthropes (Lycanthrope). Add them as `subtype`, the field Djinni already uses
("Genie").

**Leave these alone** (print's own slips; ours is right by the rules): Archmage's experience (print 8,000; the CR 12
row of the table and ours say 8,400) and the Young White Dragon's Intelligence save (print shows "2" for a score
of 6; ours −2).

## Part 4. Missing

- **Octopus** (p. 357): the whole monster. Small Beast, CR 0, with a reaction (Ink Cloud). Add it from the PDF. The
  file becomes 330; find every test and table that pins 329 and every table built from the file.
- **Giant Octopus**: its Reactions section (Ink Cloud (1/Day), p. 352). That makes 24 monsters with reactions, not 22.
- **Green Hag, Night Hag, Sea Hag**: the trait Coven Magic.

## Part 5. Row text that differs from print (58 of 1,310)

Run `scripts/srd-check/compare-2024.mjs` then `rows-2024.mjs`; it prints each row with our words and print's side
by side at the point they part. Make each row read as print does, keeping our file's own markup (asterisks for
italics, no "Hit:" on attack rows; see Part 6).

**Spell lists, 34 of our 48 Spellcasting rows.** Ours dropped the notes print puts in brackets after a spell, and
some lists are reordered:
- the level a spell is cast at: "Fireball (level 5 version)", "Acid Arrow (level 3 version)", and so on. This
  changes the damage;
- limits: "Shapechange (Beast or Humanoid form only, no Temporary Hit Points gained from the spell, …)" (read the
  rest from the PDF), "Plane Shift (self only)", "Mage Armor
  (included in AC)", "Disguise Self (24-hour duration)", "Charm Monster (lasts 24 hours; …)";
- "1/Day" written "1/Day Each" where the list has one spell (Adult Green and Red Dragon, Storm Giant, Giant Owl,
  Priest, Cultist Fanatic);
- Priest lacks "(spell save DC 13)"; Oni has an empty "At Will" line print does not have; Cultist Fanatic's
  2/Day and 1/Day lines are in the other order.

Before editing, list what reads a Spellcasting row's text (the maker's spell form and its reader, the generator's
caster path, the 2014 conversion, the exports) and check each still reads a list with notes in it. If one does
not, report it instead of dropping the notes again.

**The other 24.**
- "DM" for "GM", 8 rows: Aboleth (Eldritch Restoration), Commoner (Training), Half-Dragon (Draconic Origin) and
  the five lycanthropes' bite or gore.
- Wording: Adult Black Dragon (Pounce: "moves up to", as every other dragon of ours already says); Archmage (Misty
  Step: print says "The mage"); the four Gold Dragons' Weakening Breath ("D20 Tests"); Basilisk (Petrifying Gaze);
  Imp and Succubus (Shape-Shift); Incubus (Succubus Form); Bat (Bite: "+4", not "+4 to hit"); Owl (Flyby) and Rat
  (Agile) ("an Opportunity Attack").
- Awakened Tree and Axe Beak are the two number errors in Part 3.
- Invisible Stalker (Vortex) is **not** a difference: a page break falls inside the row in the PDF. Leave it.

## Part 6. Not errors; Kenji's to weigh, do not change

- **Languages**: print writes "Languages None" on 129 monsters; ours leaves the field blank.
- **Gear**: print writes "Javelins (6)"; ours "Javelin x 6" (11 monsters).
- **Senses**: print capitalises ("Darkvision 60 ft."); 251 of ours are lower case. Known since the paste work.
- **Attack rows**: ours have no "Hit:" (422 rows), on purpose (`scripts/srd-source/README.md`).
- **In-lair experience** and the **"Legendary Action Uses"** line: print has them (27 and 30 monsters); the file
  has no field for either.
- **Seven blocks in the PDF that are not monsters of ours**, rightly: Animated Object, Otherworldly Steed, Giant
  Insect, Draconic Spirit, Giant Fly, Avatar of Death (spell and item stat blocks).

## Part 7. Prove it

1. Rerun the check in `scripts/srd-check/`. Target: size, experience, speed, alignment, resistances,
   vulnerabilities, saves (bar the Young White Dragon), skills, type: no differences; section headings: none;
   rows not found: 1 (the Invisible Stalker's page break); rows print has that ours lacks: only the false
   positives the README names. Paste the output lines into the report.
2. A test in the repo over the corrected file, closed facts only and no print text: the count of Tiny monsters
   (25), every CR 0 monster's experience, the nine values of Part 3 by field, the 24 monsters with reactions, the
   three hags' trait by name, no row containing "DM".
3. Rebuild or re-measure every table built from `srd52-monsters.json` (the balance check's 2024 typical numbers,
   the generator's print tables, any index). Hit points, AC and CR did not change, so the typical numbers should
   not move except where the Octopus enters a CR 0 group; say what moved.
4. The cadence, one suite at a time: `npx jest --maxWorkers=2 --silent`, `npm run build`,
   `npm run test:e2e:mocked`, `npm run test:e2e:gate`, both replays. Report replays as they are (Part 1).
5. A report in `scripts/smoke-evidence/` with every number pasted from the output line that produced it.
