# Report: "Copy as text" carries the stat block and its check

**From:** Opus, 28 December 2026. **For:** Kenji. Builds `plans/HANDOFF-share-as-text-order-2026-12-28.md`.

**For your eye (section 5):** copy one long text and one short one **from the maker itself** (Share → Copy as text) and
paste each into a Discord message, Reddit's default comment box and Reddit's markdown box. The texts in section 5 show
what to expect; the app's own copy is the exact one. Check two things:
- whether the header lines stay on their own lines;
- whether the bold and the "- " lists show as formatting or as raw characters.

Nothing here changes a read.

## 1. What changed

- **Share → "Copy as text"** replaces "Copy result". Its note in the menu is "the stat block and its check", and the
  toast is "Copied the stat block and its check."
- Over 2,000 characters, the toast says "Copied. At N characters this is longer than one Discord message." A long link
  now says the same ("…this link is longer…"), since "use Copy result there" no longer points at anything.
- **`format-2024/sheet-text.mjs`** (new, plain module) has three functions:
  - `statblockText`: what the card shows, in the card's order and with its labels, for each edition in its own shape;
  - `checkText`: the check;
  - `shareText`: the stat block, then the check, then the maker's address.
- `resultText` and its two tests are gone from `share.mjs`. The link code is untouched.
- **One copy of each phrase.** Four things moved into `balance-words.mjs`, so the bar, the panel and the copy share them:
  - the bar's one-line summary (`checkLineText`);
  - the findings' labels (`FACT_LABEL`, `factText`);
  - the CR 0 note (`cr0Text`);
  - the source line (`sourceParts`, `sourceText`, `HP_FROM_NOTE`).

  `damageLeftOutText` takes `{ editHint: false }` to leave out "Edit the sheet to say what each counts as.", and
  `defenseLeavesOutText` takes `{ onlyNamed: true }` to say nothing when the sheet has nothing of its own to name.
- **The 2014 legendary preamble is one definition.** It is now `legendaryPreamble2014` in `src/components/legendary-owner.mjs`,
  and the 2014 card renders that function's sentence. The words are the card's exactly: its old template text,
  whitespace collapsed, is the same sentence.

## 2. The form

- The name and section headings are bold lines of their own.
- A row is `**Name.** text`, with the text as stored.
- The six scores are on one line, each with its modifier.
- The details carry the card's labels with a colon ("Skills: Perception +5").
- A 2024 sheet gets "Saves:" naming only the saves that differ from the modifier, and no line when none do.
- The stats are "- " lines.
- A line followed directly by another ends with two spaces, so Reddit's markdown box keeps the break.
- A single line break inside a row's own text gets the same two spaces. The archfey's spell lists ("At will: minor
  illusion / 1/day: …") would otherwise run together on Reddit. The words are unchanged.

**Two places I followed the cards rather than the order** (the order's own rule: "take the labels and the order from
the cards, not from this order"):
1. **The 2024 card shows a "Traits" heading**, so the 2024 copy has one too. The order said 2024 traits have none. The
   2014 card has none, and neither does the 2014 copy.
2. **The 2014 card reads the six scores off the ability line** (`attributes`), so the copy does too. It falls back to
   the six numbers only when that line is empty.

**Found, not fixed (the 2014 card):** a 2014 sheet keeps rows in `reactions` and `bonus_actions` lists, and the 2024 Save
form's 2014 path (`save-edit.mjs`) can put a row there. The 2014 card never shows those lists. Published monsters and
pastes keep reactions among the traits, marked "(Reaction)", so it shows only on a sheet built with the form. **The
copy includes those lists under their own headings, so no row is lost.** A test holds that. Fixing the card is a
separate order.

## 3. Lengths, measured with the real writer

Stat block, check and address. Discord's message limit is 2,000 characters; Reddit's comment limit is 10,000.

| | n | Median | 9 in 10 under | Longest | Fit 2,000 | Fit 10,000 |
|---|---|---|---|---|---|---|
| SRD 5.2.1 | 330 | 1,479 | 2,594 | 4,857 | 250 | 330 |
| SRD 5.1 | 317 | 1,680 | 3,146 | 6,659 | 205 | 317 |
| The four homebrew fixtures | 4 | 3,219 | 3,813 | 5,714 | 1 | 4 |

The fixtures, one by one:

| Fixture | Characters |
|---|---|
| Tranquil monk | 1,914 |
| Yellow emu | 3,219 |
| Overly prepared wizard | 3,813 |
| Archfey | 5,714 |

The order's estimate was a median of 1,880 and 191 of 330 fitting. The real writer is shorter: it has no ability
table and no Homebrewery marks.

## 4. Tests

- **`format-2024/__tests__/sheet-text.spec.js` (18):**
  - **Nothing the card shows is missing**, over 843 sheets: every published monster of both editions, the four
    fixtures, and every creature template at CR 1, 5, 12 and 20 in both editions. Every row's name and text is in the
    copy verbatim (reading "two spaces, line break" as a line break), and so is every header value the card shows.
  - **No junk:** no copy writes "undefined", "null", "NaN" or "[object Object]".
  - **The check is the page's:** each stat's value and typical, and the plays-like line, for the fixtures, the 2024
    Owlbear and the 2014 Lich.
  - A sheet whose CR cannot be read gets the stat block and "The CR could not be read, so balance was not checked."
  - The copy leaves out "Edit the sheet to say what each counts as."
  - **Pinned exactly:** the 2024 Owlbear (written out in the test), and the archfey (`fixtures/homebrew/archfey.copy.txt`).
  - The 2024 saves line, and no line when none differ.
  - A line break inside a row keeps its line.
  - A 2014 `reactions` or `bonus_actions` row is in the copy, under its heading.
  - The 2014 legendary preamble is the card's sentence.
  - **Privacy:** nothing from `generation`, `other_edition`, `origin` or row ids.
  - **Wrong kinds:** each header field of the Owlbear and the Lich, in both editions, swapped for "", 5, true, two
    small objects, an array or null. The copy never throws and never writes junk.
- **Two of the spec's tests were wrong at first.** They passed the parser's whole result rather than its `.model`, so
  the copy they checked was empty and they failed. Fixed. (An earlier note here blamed the test environment; Fable's
  audit found the spec passes in either, and the note was removed.)
- **`tests/lifecycle/maker-share.spec.js`:** the "Copy result" test is now "Copy as text". The clipboard starts with
  `**Owlbear**` and has the Rend row, the damage figure the panel shows, and the page's address without a `#`. No
  request reaches the AI proxy.
- **Mutations: 12 of 12 turned their test red.** Each rule was taken out in turn:
  - the line breaks inside a row
  - the two-space line endings
  - "Languages: None"
  - leaving out the editor's instruction
  - the defense line only when it names something
  - the junk guard
  - the 2014 preamble
  - the saves line
  - the unreadable-CR path
  - the hit dice
  - the 2014 reactions list
  - privacy (the GM's concept added back to the copy)

## 5. The six texts, for pasting

Each block is what "Copy as text" puts on the clipboard. The lines with a break after them end in two spaces, which a
copy out of a rendered page can lose, so for the paste test use the maker's own button.

### Owlbear (2024), 879 characters

````text
**Owlbear**  
Large Monstrosity, Unaligned

AC 13 · Initiative +1 (11)  
HP 59 (7d10 + 21)  
Speed 40 ft., Climb 40 ft.

STR 20 (+5) · DEX 12 (+1) · CON 17 (+3) · INT 3 (-4) · WIS 12 (+1) · CHA 7 (-2)  
Skills: Perception +5  
Senses: darkvision 60 ft.; Passive Perception 15  
Languages: None  
CR 3 (XP 700; PB +2)

**Actions**

**Multiattack.** The owlbear makes two Rend attacks.

**Rend.** *Melee Attack Roll:* +7, reach 5 ft. 14 (2d8 + 5) Slashing damage.

**Balance check**

Balance at CR 3: on target  
Plays like its CR (defense CR 2, offense CR 5)

- Hit points: 59 (typical 65, 9% under)
- Armor class: 13 (typical 15, 2 under)
- Attack bonus: +7 (typical +5, 2 over)
- Damage per round: 28 (typical 24, 17% over)

Every round, Multiattack: 28.  
Compared with 22 SRD monsters at CR 3.

Checked with Kenji's Stat Block Maker: https://cros.land/dnd-5e-stat-block-maker/
````

### Lich (2024), 3,339 characters

````text
**Lich**  
Medium Undead (Wizard), Neutral Evil

AC 20 · Initiative +17 (27)  
HP 315 (42d8 + 126)  
Speed 30 ft.

STR 11 (+0) · DEX 16 (+3) · CON 16 (+3) · INT 21 (+5) · WIS 14 (+2) · CHA 16 (+3)  
Saves: DEX +10, CON +10, INT +12, WIS +9  
Skills: Arcana +19, History +12, Insight +9, Perception +9  
Resistances: Cold, Lightning  
Immunities: Necrotic, Poison; Charmed, Exhaustion, Frightened, Paralyzed, Poisoned  
Gear: Component Pouch  
Senses: truesight 120 ft.; Passive Perception 19  
Languages: All  
CR 21 (XP 33,000; PB +7)

**Traits**

**Legendary Resistance (4/Day, or 5/Day in Lair).** If the lich fails a saving throw, it can choose to succeed instead.

**Spirit Jar.** If destroyed, the lich reforms in 1d10 days if it has a spirit jar, reviving with all its Hit Points. The new body appears in an unoccupied space within the lich's lair.

**Actions**

**Multiattack.** The lich makes three attacks, using Eldritch Burst or Paralyzing Touch in any combination.

**Eldritch Burst.** *Melee or Ranged Attack Roll:* +12, reach 5 ft. or range 120 ft. 31 (4d12 + 5) Force damage.

**Paralyzing Touch.** *Melee Attack Roll:* +12, reach 5 ft. 15 (3d6 + 5) Cold damage, and the target has the Paralyzed condition until the start of the lich's next turn.

**Spellcasting.** The lich casts one of the following spells, using Intelligence as the spellcasting ability (spell save DC 20):

- **At Will:** *Detect Magic*, *Detect Thoughts*, *Dispel Magic*, *Fireball* (level 5 version), *Invisibility*, *Lightning Bolt* (level 5 version), *Mage Hand*, *Prestidigitation*  
- **2/Day Each:** *Animate Dead*, *Dimension Door*, *Plane Shift*  
- **1/Day Each:** *Chain Lightning*, *Finger of Death*, *Power Word Kill*, *Scrying*

**Reactions**

**Protective Magic.** The lich casts *Counterspell* or *Shield* in response to the spell's trigger, using the same spellcasting ability as Spellcasting.

**Legendary Actions**

**Deathly Teleport.** The lich teleports up to 60 feet to an unoccupied space it can see, and each creature within 10 feet of the space it left takes 11 (2d10) Necrotic damage.

**Disrupt Life.** *Constitution Saving Throw*: DC 20, each creature that isn't an Undead in a 20-foot Emanation originating from the lich. *Failure:*  31 (9d6) Necrotic damage. *Success:*  Half damage. *Failure or Success*:  The lich can't take this action again until the start of its next turn.

**Frightening Gaze.** The lich casts *Fear*, using the same spellcasting ability as Spellcasting. The lich can't take this action again until the start of its next turn.

**Balance check**

Balance at CR 21: runs a little soft  
Plays like CR 18 (defense CR 19, offense CR 17)

- Hit points: 315 (typical 365, 14% under)
- Armor class: 20 (typical 21, 1 under)
- Attack bonus: +12 (typical +14, 2 under)
- Save DC: 20 (typical 21, 1 under)
- Damage per round: 126 (typical 165, 24% under)

Every round, Multiattack: 93, plus 33 a round from legendary actions.  
Defense compares hit points and armor class only: this sheet's resistances (Cold, Lightning), immunities (Necrotic, Poison; Charmed, Exhaustion, Frightened, Paralyzed, Poisoned) and reactions (Protective Magic) are not weighed.  
Only 4 SRD monsters exist at CR 21, so these values use a formula.

Checked with Kenji's Stat Block Maker: https://cros.land/dnd-5e-stat-block-maker/
````

### Lich (2014), 4,319 characters

````text
**Lich**  
Medium undead, any evil alignment

Armor Class: 17 (Natural Armor)  
Hit Points: 135 (18d8 + 54)  
Speed: 30 ft.

STR 11 (+0) · DEX 16 (+3) · CON 16 (+3) · INT 20 (+5) · WIS 14 (+2) · CHA 16 (+3)  
Skills: Arcana +18, History +12, Insight +9, Perception +9  
Saving Throws: CON +10, INT +12, WIS +9  
Damage Resistances: Cold, Lightning, Necrotic  
Damage Immunities: Poison; Bludgeoning, Piercing, and Slashing from Nonmagical Attacks  
Condition Immunities: Charmed, Exhaustion, Frightened, Paralyzed, Poisoned  
Senses: Truesight 120 ft., Passive Perception 19  
Languages: Common plus up to five other languages  
Challenge: 21  
Proficiency Bonus: +7

**Legendary Resistance (3/Day).** If the lich fails a saving throw, it can choose to succeed instead.

**Rejuvenation.** If it has a phylactery, a destroyed lich gains a new body in 1d10 days, regaining all its hit points and becoming active again. The new body appears within 5 feet of the phylactery.

**Spellcasting.** The lich is an 18th-level spellcaster. Its spellcasting ability is Intelligence (spell save DC 20, +12 to hit with spell attacks). The lich has the following wizard spells prepared:

Cantrips (at will): mage hand, prestidigitation, ray of frost

1st level (4 slots): detect magic, magic missile, shield, thunderwave

2nd level (3 slots): acid arrow, detect thoughts, invisibility, mirror image

3rd level (3 slots): animate dead, counterspell, dispel magic, fireball

4th level (3 slots): blight, dimension door

5th level (3 slots): cloudkill, scrying

6th level (1 slot): disintegrate, globe of invulnerability

7th level (1 slot): finger of death, plane shift

8th level (1 slot): dominate monster, power word stun

9th level (1 slot): power word kill

**Turn Resistance.** The lich has advantage on saving throws against any effect that turns undead.

**Actions**

**Paralyzing Touch.** Melee Spell Attack: +12 to hit, reach 5 ft., one creature. *Hit:* 10 (3d6) cold damage. The target must succeed on a DC 18 Constitution saving throw or be paralyzed for 1 minute. The target can repeat the saving throw at the end of each of its turns, ending the effect on itself on a success.

**Legendary Actions**

The lich can take 3 legendary actions, choosing from the options below. Only one legendary action option can be used at a time and only at the end of another creature's turn. The lich regains spent legendary actions at the start of its turn.

**Cantrip.** The lich casts a cantrip.

**Paralyzing Touch (Costs 2 Actions).** The lich uses its Paralyzing Touch.

**Frightening Gaze (Costs 2 Actions).** The lich fixes its gaze on one creature it can see within 10 feet of it. The target must succeed on a DC 18 Wisdom saving throw against this magic or become frightened for 1 minute. The frightened target can repeat the saving throw at the end of each of its turns, ending the effect on itself on a success. If a target's saving throw is successful or the effect ends for it, the target is immune to the lich's gaze for the next 24 hours.

**Disrupt Life (Costs 3 Actions).** Each non-undead creature within 20 feet of the lich must make a DC 18 Constitution saving throw against this magic, taking 21 (6d6) necrotic damage on a failed save, or half as much damage on a successful one.

**Balance check**

Balance at CR 21: runs a little soft  
Plays roughly like CR 15 (defense roughly CR 10, offense roughly CR 18)

- Hit points: 135 (typical 365, 63% under)
- Armor class: 17 (typical 20, 3 under)
- Attack bonus: +12 (typical +14, 2 under)
- Save DC: 20 (typical 21, 1 under)
- Damage per round: 117 (typical 131, 11% under)

The average of its three best rounds: Disintegrate at level 9: 107 · Disintegrate at level 8: 96 · Disintegrate at level 7: 86, plus 21 a round from legendary actions.  
Defense compares hit points and armor class only: this sheet's resistances (Cold, Lightning, Necrotic) and immunities (Poison; Bludgeoning, Piercing, and Slashing from Nonmagical Attacks; Charmed, Exhaustion, Frightened, Paralyzed, Poisoned) are not weighed.  
Only 4 SRD monsters exist at CR 21, so these values use a formula. Hit points use the 2024 card's formula here: the 2018 one runs about a third below the SRD monsters at this CR.

Checked with Kenji's Stat Block Maker: https://cros.land/dnd-5e-stat-block-maker/
````

### Archfey (pasted, 2014 rules), 5,714 characters

````text
**Archfey**  
Medium fey, any chaotic alignment

Armor Class: 16  
Hit Points: 117 (16d8 + 32)  
Speed: 30 ft.

STR 14 (+2) · DEX 14 (+2) · CON 14 (+2) · INT 14 (+2) · WIS 16 (+3) · CHA 20 (+5)  
Skills: Acrobatics +7, Arcana +7, Deception +10, History +7, Insight +8, Intimidation +10, Perception +8, Persuasion +10  
Saving Throws: DEX +6, WIS +7, CHA +9  
Condition Immunities: Charmed  
Senses: Darkvision, Passive Perception 18  
Languages: Common, Elvish, Sylvan  
Challenge: 10 (5,900 XP)  
Proficiency Bonus: +4

**Legendary Resistance (3/day).** If the archfey fails a saving throw, it can choose to succeed instead

**Spellcasting.** The archfey's innate spellcasting ability is Charisma (spell save DC 18). It can innately cast the following spells, not requiring material components:  
At will: minor illusion  
1/day: faerie fire, alter self, conjure fey, plane shift, feeblemind

**Spellcasting.** The archfey is a 16th level spellcaster. Its spellcasting ability is Charisma (spell save DC 18, +10 to hit with spell attacks). It has the following spells prepared:  
Cantrips (at will): friends, message, prestidgitation, dancing lights, eldritch blast  
1st level (4 slots): armor of agathys, sleep, hex  
2nd level (3 slots): moonbeam, crown of madness, calm emotions  
3rd level (3 slots): counterspell, blink, bestow curse  
4th level (3 slots): banishment, greater invisibility  
5th level (2 slots): seeming, dominate person, scrying  
6th level (1 slot): eyebite, mass suggestion  
7th level (1 slot): prismatic spray, etherealness  
8th level (1 slot): power word stun

**Subtle Spell (5/rest).** When the archfey casts a spell, it can do so without any somatic or verbal components.

**Misty Escape (Recharges after a Short or Long Rest) (Reaction).** In response to taking damage, the archfey can turn invisible and teleports up to 60 feet to an unoccupied space it can see. It remains invisible until the start of the next turn or until it attacks, makes a damage roll, or casts a spell.

**Beguiling Defenses (Reaction).** In response to another creature attempting to charm it, the archfey can attempt to turn the charm back on that creature. The creature must succeed a DC 18 Wisdom saving throw or be charmed for 1 minute or until the creature takes any damage.

**Bend Luck (3/day) (Reaction).** In response to another creature that the archfey can see making an attack roll, ability check, or saving throw, it can roll 1d4 and apply the number rolled as a bonus or penalty to the creature's roll. It can do so after the creature rolls but before any effects of the roll occur.

**Actions**

**Multiattack.** The archfey makes two attacks with its longbow or rapier.

**Rapier.** Melee Weapon Attack: +7 to hit, reach 5 ft., one target. Hit: 6 (1d8 + 2) piercing damage.

**Longbow.** Ranged Weapon Attack: +7 to hit, range 150/600 ft., one target. Hit: 6 (1d8 + 2) piercing damage.

**Fey Presence.** Each creature of the archfey's choice that is within 30 feet and aware of it must succeed on a DC 18 Wisdom saving throw or become charmed or frightened (archfey's choice) for 1 minute. A creature can repeat the saving throw at the end of each of its turns, ending the effect on itself on a success. If a creature's saving throw is successful or the effect ends for it, the creature is immune to the archfey's Fey Presence for the next 24 hours.

**Dark Delirium (Recharges after a Short or Long Rest).** A creature of the archfey's choice that it can see within 60 feet of it must make a DC 18 Wisdom saving throw. On a failed save, the creature is charmed or frightened (archfey's choice) for 1 minute or until the archfey's concentration is broken (as if concentrating on a spell). This effect end early if the creature takes any damage. Until this illusion ends, the creature thinks it is lost in a misty realm. The creature can see and hear only itself, the archfey, and the illusion.

**Legendary Actions**

The archfey can take 3 legendary actions, choosing from the options below. Only one legendary action option can be used at a time and only at the end of another creature's turn. The archfey regains spent legendary actions at the start of its turn.

**Attack.** The archfey makes one weapon attack.

**Shimmering Shield (Costs 2 Actions).** The archfey creates a shimmering, magical field around itself or another creature it can see within 60 feet of it. The target gains a +2 bonus to AC until the end of the archfey's next turn.

**Misty Step (Costs 2 Actions).** Disappearing in a shroud of silvery mist, the archfey teleports 30 feet to an unoccupied space it can see.

**Balance check**

Balance at CR 10: 1 arithmetic error; on target  
Plays roughly like CR 11 (defense roughly CR 8, offense roughly CR 13)

- Hit points: 117 (typical 150, 22% under)
- Armor class: 16 (typical 16)
- Attack bonus: +7 (typical +9, 2 under)
- Save DC: 18 (typical 16, 2 over)
- Damage per round: 95 (typical 63, 52% over)

Hit points. HP listed 117 but formula 16d8 + 32 averages 104  
The average of its three best rounds: Moonbeam at level 8: 88 (two targets) · Moonbeam at level 7: 77 (two targets) · Moonbeam at level 6: 66 (two targets), plus 18 a round from legendary actions.  
Spells not counted (not priced in the SRD table): conjure fey, friends, prestidgitation, armor of agathys, hex and crown of madness.  
Defense compares hit points and armor class only: this sheet's immunities (Charmed) and reactions (Misty Escape (Recharges after a Short or Long Rest), Beguiling Defenses, Bend Luck (3/day)) are not weighed.  
Only 6 SRD monsters exist at CR 10, so these values use a formula.

Checked with Kenji's Stat Block Maker: https://cros.land/dnd-5e-stat-block-maker/
````

### Yellow emu (pasted, 2024 rules), 3,219 characters

````text
**Yellow Emu**  
Large Fey, Chaotic Neutral

AC 14 · Initiative +9 (19)  
HP 142 (15d10 + 60)  
Speed 30 ft.

STR 19 (+4) · DEX 12 (+1) · CON 18 (+4) · INT 10 (+0) · WIS 15 (+2) · CHA 18 (+4)  
Saves: CON +8, WIS +6, CHA +8  
Skills: Athletics +8, Perception +6  
Immunities: Fire, Radiant; Petrified, Poisoned  
Senses: Passive Perception 16  
Languages: Primordial, Sylvan, Common  
CR 12 (XP 8,400; PB +4)

**Traits**

**Fiery Rejuvanation.** If the yellow emu dies, it explodes. Each creature in 60-foot-radius sphere centred on the emu must make a DC 16 Dexterity saving throw, taking 22 (4d10) Fire damage on a failed save, or half as much damage on a successful one. The fire ignites flammable objects in the area that aren't being worn or carried. The explosion destroys the emu's body and leaves behind an yellow kernel, which weighs 5 pounds. The kernel deals 21 (6d6) fire damage to any creature that touches it, though no more than once per round. The kernel is immune to all damage, and after 1d6 days, it hatches the emu born anew.

**Fire Form.** The yellow emu can move through a space as narrow as 1 inch wide without squeezing.

**Legendary Resistance (3/Day).** If the yellow emu fails a saving throw, it can choose to succeed instead.

**Magic Resistance.** The yellow emu has advantage on saving throws against spells and other magical effects.

**Actions**

**Beak.** Melee Weapon Attack: +8 to hit, reach 5 ft., one target. Hit: 11 (2d6 + 4) piercing damage. If the target is a Medium or smaller creature, it has the grappled condition (escape DC 16). Until this grapple ends, the target has the restrained condition, and the emu can't Bite another target.

**Radiant Flames.** Dexterity Saving Throw: DC 16, each creature in up to 6 5 ft. cubes at points the emu can see within 120 ft. Failure: 22 (4d10) Radiant damage, Success: Half damage. The flames ignore flammable objects in the area that aren't being worn or carried, and persist for 1 minute. If a creature enters the flames or ends its turn in them it takes further damage: Dexterity Saving Throw: DC 16. Failure 22 (4d10) Fire damage, Success: Half damage.

**Bonus Actions**

**Wing Flap.** The yellow emu beats its wings, creating bursts of thunderous force. Each creature of the emu's choice within 10 feet must make a DC 16 Strength saving throw. On a failed save, a creature takes 11 (2d10) thunder damage, is pushed up to 15 feet horizontally from the emu, and has the prone condition. On a successful save, a creature takes half as much damage.

**Balance check**

Balance at CR 12: runs soft  
Plays like CR 7 (defense CR 7, offense CR 8)

- Hit points: 142 (typical 195, 27% under)
- Armor class: 14 (typical 18, 4 under)
- Attack bonus: +8 (typical +10, 2 under)
- Save DC: 16 (typical 17, 1 under)
- Damage per round: 44 (typical 78, 44% under)

Every round, Radiant Flames: 44 (two targets).  
Not counted: Fiery Rejuvanation and Wing Flap.  
Defense compares hit points and armor class only: this sheet's immunities (Fire, Radiant; Petrified, Poisoned) are not weighed.  
Only 2 SRD monsters exist at CR 12, so these values use a formula.

Checked with Kenji's Stat Block Maker: https://cros.land/dnd-5e-stat-block-maker/
````

### A template sheet with unfilled blanks (Brute, CR 5, 2024), 1,076 characters

````text
**Unnamed Brute**  
Medium, Unaligned

AC 14 · Initiative -1 (9)  
HP 97 (13d8 + 39)  
Speed 40 ft.

STR 16 (+3) · DEX 8 (-1) · CON 16 (+3) · INT 6 (-2) · WIS 10 (+0) · CHA 6 (-2)  
Saves: STR +6, CON +6  
Skills: Athletics +6, Perception +3  
Senses: Passive Perception 13  
Languages: None  
CR 5 (XP 1,800; PB +3)

**Actions**

**Multiattack.** The creature makes two attacks, using Melee Attack or Ranged Attack in any combination.

**Melee Attack.** *Melee Attack Roll:* +6, reach 10 ft. 10 (2d6 + 3) [damage type] damage plus 7 (2d6) [second damage type] damage.

**Ranged Attack.** *Ranged Attack Roll:* +6, range 60/240 ft. 12 (2d8 + 3) [damage type] damage.

**Balance check**

Balance at CR 5: on target  
Plays like its CR (defense CR 4, offense CR 5)

- Hit points: 97 (typical 105, 8% under)
- Armor class: 14 (typical 15, 1 under)
- Attack bonus: +6 (typical +7, 1 under)
- Damage per round: 34 (typical 34)

Every round, Multiattack: 34.  
Compared with 22 SRD monsters at CR 5.

Checked with Kenji's Stat Block Maker: https://cros.land/dnd-5e-stat-block-maker/
````

**What to paste:** the Owlbear (short) and the archfey (long), into each of the three boxes. If the two-space endings
cause trouble anywhere, the fallback is to drop them: joined header lines still read, since each carries its label.

## 6. The runs

| Run | Line |
|---|---|
| jest, full | `Test Suites: 444 passed` · `Tests: 26 skipped, 9403 passed, 9429 total`; no orphaned jest after |
| build | `built in 6.24s`; the maker entry 62,960 → 63,020 bytes |
| e2e mocked | `283 passed (5.1m)`, kept awake with `caffeinate` |
| gate | `12 passed (31.3s)` |
| replays | not run: nothing under `reskin/` and no reader changed |

## 7. Fable's audit, 28 December

Read against the order, then probed. What held:

- **The copy says what the card shows.** Both cards were mounted for 743 sheets (every SRD monster of both editions
  and 96 template sheets) and their words compared with the copy's.
  - 2014: every word on the card is in the copy and the copy adds none, apart from the card's "Actions" heading on
    three monsters that have no actions.
  - 2024: the only difference is the saves. The card shows a save for every ability; the copy names the ones that
    differ from the modifier, as ordered.
- **Opus was right to follow the cards over the order** on the 2024 "Traits" heading and the 2014 scores. The order's
  line on the heading was my mistake.
- **1,527 third-party monsters (Open5e's four Kobold Press books): no error, none over Reddit's 10,000**, median 2,374
  characters, longest 8,461.
- **A paste with Windows line endings** leaves no carriage return in the copy.

Three things changed:

1. **The copied address dropped only the `#…`.** A visitor who arrived on a tracked link would have shared
   `…/?fbclid=…` in the text and in the link. Opus raised it with Kenji and had no answer; it is a small fix and easy
   to undo, so it is in. The address is now the page alone. An end-to-end test holds it, red with the old address.
2. **The pinned archfey text relied on trailing spaces**, which tools strip (the Write tool stripped them from the
   spec once in this build). The fixture now marks those lines with "⏎", as the pinned Owlbear does.
3. **The spec's note about jsdom was wrong** (above). The spec runs in the default environment.

Seen, not changed:

- **A source's own text can carry marks.** In the third-party sample, 5 lines start with "#" (a heading on Reddit),
  16 start "1." and 27 have table pipes. Each is the monster's text as written; the card shows it the same way.
- **A blank sheet reads "Plays like CR 1 (defense CR 1/8)".** That is the plays-like rule on a sheet with no attacks,
  from the earlier order, and it shows in the panel too. Odd on an empty sheet, harmless.
- The spec's junk check would trip on a monster whose own text says "null". No SRD monster's does.

| Run, after the audit's changes | Line |
|---|---|
| jest (components, both cards, maker, share, sheet text) | `Test Suites: 11 passed` · `Tests: 155 passed, 155 total` |
| build | `built in 9.67s` |
| e2e mocked | `283 passed (5.4m)`, kept awake |
| gate | `12 passed (32.4s)` |

The full jest (9,403 passed) ran on Opus's tree; the audit changed one line of the sheet bar and tests.
