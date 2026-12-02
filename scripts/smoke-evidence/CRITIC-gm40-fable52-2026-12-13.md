# A cold critic read of the GM forty (Fable 5.2, 13 December 2026)

A fresh Fable 5.2 agent read the 39 sheets of `BLOCKS-gm40-damage-names-2026-12-13.md` cold: only what the GM typed and the finished sheet, with the SRD 5.2 monsters for comparison. It was barred from the plans, reports, traces and code, and was not told what to look for. Ruler: Keeper / Runs / Tweak / Fix. Fable (the session) then checked nine of its sharpest claims against the sheets (#6, #14, #19, #21, #22, #28, #31, #35, #38); all nine hold. What follows is the critic's own text, unedited.

---

# Cold read of the GM forty (39 stat blocks)

Read: every block in full, in order. Compared against `srd52-monsters.json` wherever a request named or leaned on a published monster (Mimic, Ogre, Gelatinous Cube, Young Black Dragon, Giant Spider, Bandit Captain, Troll, Assassin, Wyvern, Giant Toad, Lich, Knight, Priest, Mage, Gnoll Warrior, Bugbear, Wolf, Ghost, Wraith, Skeleton, sharks, golems, Magmin, Pirate Captain, Hobgoblin Captain, Warrior Veteran, Cultist, Scout, young dragons of CR 6 to 9). Damage per round is the sum of average damage if every attack hits; I did not model accuracy.

Verdict scale as given: Keeper / Runs / Tweak / Fix.

---

## 1. The counts

| Verdict | Count | Blocks |
|---|---|---|
| Keeper | 6 | 1, 4, 18, 19, 23, 37 |
| Runs | 14 | 2, 3, 5, 8, 9, 10, 11, 12, 24, 26, 30, 34, 36, 39 |
| Tweak | 12 | 7, 13, 15, 17, 20, 21, 25, 27, 29, 32, 35, 38 |
| Fix | 7 | 6, 14, 16, 22, 28, 31, 33 |

20 of 39 I would run as they came back. 19 need my pen first, and 7 of those I would throw back.

The one-line summary: the numbers are almost never the problem. Hit points, AC, attack bonus, save DCs and damage per round sit in a believable place for the stated CR on nearly every block. What separates the good from the bad is whether the one thing the GM asked for is on the sheet as a rule, or only in a name.

---

## 2. The table

| # | Name | CR | Verdict | Reason |
|---|---|---|---|---|
| 01 | Old Marta | 3 | **Keeper** | Reads like someone made it for her: `"Crossbow"` 12 (2d8 + 3), `"Kettle Swing"`, `"Kettle Trip"` (DC 12, 6 (1d12) and Prone), and `"Counter Shift"` for moving behind the bar. 24 damage a round and 60 HP is right for CR 3 (print Knight: 28 and 52). Small blemishes only: "Marta has Advantage on **its** next attack roll", Stealth +5 on an innkeeper. |
| 02 | Sergeant Dunmore | 2 | **Runs** | `"Gate Bar (Reaction)"` ("speed is reduced to 0 until the end of the current turn") is a real defender's rule and the halberd has reach 10 ft. But `"Halberd"` is "7 (1d8 + 3)" (a halberd is a d10) while `"Longbow"` is "+3 to hit ... 12 (2d10 + 1)", so the by-the-book halberdier hits harder with his bow; that longbow is the print Warrior Veteran's heavy crossbow renamed. Three reactions for one reaction a round. Nothing for "by the book". |
| 03 | Yx'theral | 8 | **Runs** | Good spider-priestess kit: `"Web Walker"`, Climb 30 ft., `"Web Snare (Recharge 5-6)"`, Web, Spirit Guardians, Hold Person, Cloudkill, `"Divine Aid (3/Day)"`. 57 a round fits CR 8. But a drow with no darkvision ("Senses Passive Perception 18"), alignment "Neutral" for a priestess of the spider goddess, and her main attack is `"Radiant Flame"` "19 (4d6 + 5) Radiant". |
| 04 | Tobias Crane | 5 | **Keeper** | Answers all three asks as rules: `"Net"` ("Restrained ... escape DC 13"), `"Hand Crossbow"`, and `"Debtor's Due"` ("leave it at 1 Hit Point and give it the Unconscious condition") for "takes people alive". `"Debt's Eye"` makes the net's 5/15 range usable. 34 a round, 91 HP: a clean CR 5. |
| 05 | Butcher of Karrow | 6 | **Runs** | `"Bloody Repast"` ("regains 7 (2d6) hit points" on a kill) is exactly what was asked, and three `"Cleaver"` attacks at 13 is CR 6. But it also has troll `"Regeneration"` ("regains 10 hit points at the start of each of its turns ... acid or fire") that nobody asked for and that makes the kill-heal trivial. `"Cult's Favor (Recharge 5-6)"` is a rule with no picture: a Dexterity save against "13 (3d8) bludgeoning" at 60 feet, ending "On a successful save, Half damage only." |
| 06 | Nib | 1/2 | **Fix** | A pixie with "Speed 30 ft." and no fly speed. `"Filch"` does not steal: "The target has the Frightened condition until the end of its next turn." Nothing on the sheet takes an object, so "steals one thing and runs" is unanswered. Also a Tiny creature with "16 (3d8 + 3)" HP, a shortsword and a shortbow (it is the print Scout). `"Guttering Mote"` is garbled: "this Invisibility ends until the end of her next turn if she takes Radiant damage." |
| 07 | Bramwel Coalspur | 4 | **Tweak** | Asked for a dwarf artificer; got "Medium Construct" with "Immunities Fire, Poison; Charmed, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned" and "Speed 50 ft." Change the type line, strip the construct immunities, slow him down. `"Servitor Arm Detachment"` is muddled (the arm "burrows into the nearest loose earth", vents "steam in a 5-foot Emanation" that does nothing, yet `"Clockwork Arm"` is still an attack). The gadget flavour (`"Cinder Grenade (Recharge 5-6)"` 24 (7d6), returning hammer) is worth keeping. |
| 08 | Sharptooth Whisper | 6 | **Runs** | A solid assassin: `"Shortsword"` "13 (2d8 + 4) piercing plus 9 (2d8) poison", `"Sneak Attack"`, `"Surprise Attack"`, `"Evasion"`, `"Cunning Action"`, climb 30 ft. and darkvision for the tabaxi. Hot in round one (up to 74 if both hit) and 117 HP is more than the print CR 8 Assassin's 97. `"Shortbow"` at 8 is an afterthought. |
| 09 | Thunderhide Warchief | 5 | **Runs** | Recognisably a bugbear (`"Grab"` reach 10 ft., `"Abduct"`) and `"Bloodied Frenzy"` stands in for rage. But `"Storm-Drinker Mantle"` only matters if a player happens to deal Thunder damage, `"War-Cry Blow"` is a cry that deals "18 (4d8) Bludgeoning" at DC 13, and nothing makes him a chief (no order, no aura). AC 19 on a barbarian is unexplained. |
| 10 | Zharael Ruin-Sworn | 9 | **Runs** | Sound heavy knight: AC 20, 127 HP, two `"Longsword"` at "31 (6d8 + 4) Slashing". The aasimar is there (Resist Necrotic and Radiant, Celestial, darkvision). The "fallen paladin" is not: no necrotic or radiant on the sword, no fear, alignment "Neutral". `"Fallen Halo's Brand"` ("can't benefit from the Disengage action" after already leaving reach) will almost never matter. |
| 11 | Fennick Glimmergrin | 3 | **Runs** | The print Mage cut down to CR 3 with the right spells: Minor Illusion, Disguise Self, Mirror Image, Hypnotic Pattern, plus `"Blinding Phantoms (Recharge 5-6)"`. Clean and usable. No gnome traits at all (no darkvision, no gnome cunning) and "59 (17d6)" HP is a lot of illusionist. |
| 12 | Ogre | 4 | **Runs** | The ask is met in one number: "AC 18" (print ogre 11). 85 HP and a single `"Greatclub"` at "26 (5d8 + 4)" is fair for CR 4. `"Javelin"` also does "26 (5d8 + 4)", `"Borrowed Shell"` (+2 AC if it stood still) is fiddly, and `"Trample (Recharge 5-6)"` has nothing to do with armour. Fine, plain. |
| 13 | Cinder Perch Spider | 3 | **Tweak** | "Spits fire instead of webs" came back as `"Cinder Spittle (1/Day)"`, a 15-foot cone for "11 (2d10) fire" that also Poisons, used once, against two `"Bite"` attacks worth 28. The headline ability is the weakest thing it can do. It keeps `"Web Walker"` despite having no web, and has a second trait called `"Cinder Spit"` ("6 (1d12) fire ... blinded") one letter away. Make the spit a ranged attack or a Recharge 5-6. |
| 14 | Mimic | 9 | **Fix** | "But it's a whole house" returned "Medium Monstrosity" that can "resemble a Medium or Small object", reach 5 ft., Speed 20 ft. It is the print Mimic with CR 9 numbers and a `"Swallow"` (a Medium creature swallowing a Medium creature). Nothing about rooms, doors, size or being inside it. |
| 15 | Hollowmoor Alpha | 2 | **Tweak** | "Calls the pack" is missing: `"Pack Call"` is a one-target debuff ("Disadvantage on attack rolls against creatures other than the alpha"), no wolves arrive. Speed 30 ft. (print Wolf 40), the bite no longer knocks Prone, and it is a "Monstrosity" that speaks "Common". Int 15 covers "smarter". Needs a real summon, speed 40, prone on the bite. |
| 16 | Gelatinous Cube | 5 | **Fix** | "Full of the skeletons it ate and they fight for it": no skeleton fights. The only nod is `"Cage of the Dead"` ("the cube regains 9 (2d8) hit points"). What came back is a tougher print cube with odd extras (`"Spider Climb"`, climb 15 ft., `"Corrosive Form"` dealing "necrotic"). Sound as a cube; not what was ordered. |
| 17 | Young Black Dragon | 9 | **Tweak** | Both asks met: "Large Undead" and `"Necrotic Breath (Recharge 5-6)"` "49 (14d6) Necrotic". But `"Carrion Wake"` has no duration and costs a failed save an entire action ("spend its action retching") on every square an 80-ft. flyer crosses; the sentence itself is broken ("becomes reeking carrion mire, the squares the dragon crosses become mire: difficult terrain"). Give it a duration and soften it. Undead with only "Immunities Acid". Slightly light for CR 9 (42 a round against the print Young Blue's 51). |
| 18 | Scarred Rook | 1 | **Keeper** | `"Spares the Broken"` ("leaving the creature stable and unconscious rather than dead, though he makes no effort to aid it further") is precisely "should not kill them". One `"Longsword"` attack, 27 HP, AC 15: a real level 1 boss. Blemishes: `"Driving Bellow"` is a shout that deals "3 (1d6) piercing" on a Dexterity save; `"Shield Brother's Deflection"` mentions a shield the AC line ("15 (breastplate)") does not have; a 10-point hit will drop most level 1 characters in one blow. |
| 19 | Warden Halvek | 7 | **Keeper** | A six-sentence request and most of it is on the sheet as rules: `"Doused Warden"` (Disadvantage and auras suppressed "until the lantern is relit"), `"Bound"` (can't go "more than 120 feet from the prison"), `"Key-Ring"` "26 (5d8 + 4)", `"Aura of Truth"`, `"Lantern of True Names"`. Two caveats: there is no rule for how the lantern goes out (no AC, HP or check), and `"Shield Bash"` is on a man holding keys and a lantern. Hits hard for CR 7 (52 a round with permanent Advantage from `"Aura of Authority"`), which suits a fight you are meant to dodge. |
| 20 | Lady in the Reeds | 5 | **Tweak** | `"Beloved's Face"` (charmed target "moves on its turn toward the lady") is a lovely lure and `"Mist Form (2/Day) (Reaction)"` answers "turns to mist when hurt". But "drowning" is absent (her attack is `"Reaching Reed"` "16 (3d8 + 3) slashing"; nothing pulls under or suffocates), nothing binds her to the river, the mist "can't pass through liquid" on a river spirit, and `"Sunlight Sensitivity"` came along from the wraith she is built on. |
| 21 | Gorrak Splitjaw | 8 | **Tweak** | Flail and longbow are there and `"Snarling Command"` ("While Bloodied, Gorrak's attacks deal an extra 14 (4d6) damage") delivers "scary when low". But no hyena anywhere; `"Free Bite"` is just a third attack option ("using Flail or Longbow or Free Bite in any combination"), not a bite on a kill; and `"Gathering Ruin (Recharge 5-6)"` is stock filler ("begins gathering destructive power, its whole frame tensing"). Bloodied he does 41 a hit, 82 a round plus a `"Riposte"`, against level 6 characters with about 45 HP. |
| 22 | Scroll-Fed Familiar | 6 | **Fix** | "Size of a horse" came back "Small Beast" with STR 3. "Casts random spells when it attacks": `"Scratch"` is a plain "22 (4d8 + 4) Slashing". "Hates being looked at": nothing. Only `"Paper-Step"` (teleport 30 feet) answers the request. `"Fifty-Year Purging"` is the same stock "gathering destructive power" row as #21 and #29. |
| 23 | Captain Iress Vane | 9 | **Keeper** | Every stated number is honoured: "17 (splint)", "110 (15d8 + 45)", "three attacks, using Rapier, Kick, or Pistol". `"Quarterdeck Footing"` (clings to rigging "with one hand, leaving her other hand free") is the rope-swinging written as a rule. Oddities a player never sees: WIS 20 and DEX 14 on a duelist, splint armour, and `"Kick"` does the rapier's "21 (4d8 + 3)" and knocks Prone, so it is the better attack. |
| 24 | Rimewake Creeper | 7 | **Runs** | All four asks, cleanly: `"Cone of Cold (Recharge 5-6)"` "42 (12d6)", `"Black Rime Wake"` (difficult terrain), `"Slam"` ("Speed decreases by 10 feet"). Close to a Keeper. Held back by the leftovers of the dragon it is built on ("Languages Draconic" at INT 3, blindsight 30, darkvision 120, Fly 60 ft.) and a 15-foot cone, half the print Young White Dragon's 30. |
| 25 | Grumm | 6 | **Tweak** | The GM gave numbers and got different ones. "3/day he can heal another troll 2d8" became `"Totem of Mending (2/Day) (Bonus Action). Grumm regains 19 (3d12) hit points"` (heals himself). "+2 to hit within 30 ft" became `"Totem of the Spear-Warden"`: "+2 bonus to attack rolls it makes **with a spear**". Rewrite both lines. The rest is the print Troll with a spear and an unasked `"Pack Tactics"`; sound. |
| 26 | Bleeding Cuttings Vine | 4 | **Runs** | The spec is there: `"Thorned Tendril"` grapples on a hit, "While Grappled, the target has the Restrained condition", "7 (2d6) Poison damage at the start of each of its turns". The pull is a separate action (`"Hooked Tendril"`, "up to 20 feet", not 10 on a hit). An assassin vine that is "Medium" with "Speed 30 ft., Climb 30 ft." and reach 5 ft. walks around like a person. |
| 27 | Oathfallen Reeve | 10 | **Tweak** | Four of five asks met (resistances, `"Parry"`, the frightening look as `"Verdict of the Drowned Glare"`, a lance). The fifth, "lance attack does extra 3d8 on a charge", is gone: `"Lance"` is always "16 (2d10 + 5) Piercing plus 14 (4d6) Necrotic" with a flat `"Great Weapon Master"` +4. Add the charge line (block #30 has one). "Drowned" in the glare's name refers to nothing. |
| 28 | Madame Zolga | 8 | **Fix** | `"Legendary Actions"` says she "can take 3 legendary actions, choosing from the options she has available" and there are no options on the sheet. "Can reroll one attack against her per round" is absent. What is left is the print Mage (Fireball, Cone of Cold, Fly) with Hold Person, Mirror Image and one fortune-teller row, `"Face-Down Card"`. Two of five asks failed and one is a dangling header. |
| 29 | Cinder Crucible Golem | 5 | **Tweak** | The whole request was four numbers ("30 ft radius, 6d6 fire, dex save half") and `"Death Burst"` returns "10-foot Emanation ... 9 (2d8) Fire damage", which is the print Magmin's burst. One-line fix. Otherwise a good golem (`"Fire Absorption"`, `"Immutable Form"`, `"Magic Resistance"`, 38 a round). `"Shattered Crucible Burst"` is the third copy of the stock "gathering destructive power" row. |
| 30 | Cliffroad Outrider | 9 | **Runs** | Rider and mount merged into one creature that works: `"Lance"` with a charge rider ("extra 7 (2d6) ... Prone"), `"Stinger"`, Fly 80 ft. But the knight has vanished into the wyvern: "Large Dragon, Unaligned", INT 5, yet "Languages Common". No shield anywhere, the sting has lost its poison damage (print Wyvern: plus 24 (7d6) Poison), and the wyvern now hovers. |
| 31 | Skulktaker | 9 | **Fix** | "Invisible hunter" and it is not invisible. There are no traits at all; the only stealth rule is `"Umbral Step"` ("While in Dim Light or Darkness, the skulktaker takes the Hide action"). "Collects trophies": nothing. Three rows total (`"Claw"`, `"Force Cannon"`, Umbral Step). The cannon is there. |
| 32 | Drowned Shade | 6 | **Tweak** | A shark with "Speed: 40 ft., swim 30 ft." (print sharks: 5 ft., swim 40 to 60). `"Ghost in the Current"` is unreadable: "the Palemaw it leaves behind moves and strikes while submerged exactly as Still Water Lies hides it". `"Still Water Lies"` has no check, only "a long moment". Nothing ghostly beyond "undead" and necrotic on `"Jaws"`. The bite-and-grapple core (38 a round, "escape DC 12") is usable once the speeds and the two traits are rewritten. |
| 33 | Witnessed | 7 | **Fix** | The one rule requested, "only moves when nobody is looking at it", is not on the sheet. `"Stone Poses"` says only that while unwatched it "takes the Hide action against creatures that cannot see it and moves without being witnessed"; nothing stops it moving or acting while watched. The attack is called `"Slap"`, and `"Petrifying Stillness"` paralyses rather than petrifies. |
| 34 | Bone-Quiver Captain | 3 | **Runs** | Typos understood; a skeleton (Vulnerable to Bludgeoning, right immunities) with `"Shortbow"` "12 (2d8 + 3)" twice a round, sound at CR 3. `"Quiver's Whitlow"` is a nonsense name (a whitlow is a finger infection) and `"Quiver Command"` is an at-will burst that shoves every chosen enemy within 30 feet "up to half its Speed in a direction of the captain's choice". |
| 35 | Oathtaker Initiate | 1/4 | **Tweak** | Asked for a quick mook, five of them. `"Knife"` carries a five-sentence disease: DC 11 Constitution or "poisoned. While poisoned this way, the target can't regain hit points. The condition lasts until the target finishes a Long Rest", tracked per attacker ("immune to this creature's contagion for 24 hours"). Five of these will leave a low-level party poisoned and unhealable for the day. Strike the rider and the Advantage clause and it is a fine knife mook (11 HP, 6 damage). |
| 36 | Dune Maw | 5 | **Runs** | An open request answered with a sensible sand-burrower: Burrow 30 ft., tremorsense 60 ft., `"Sand Glide"`, a `"Bite"` that grapples and restrains. Nothing wrong. `"Sand Eruption (Recharge 5-6)"` is weaker than the bite it replaces ("10 (3d6) Thunder ... pulled up to 5 feet"). Same frame, number for number, as #29. |
| 37 | Cap-Snatch Monkey | 1 | **Keeper** | A joke request taken seriously. `"Light Fingers"` ("it can take one object weighing 10 pounds or less that the target is wearing or carrying but isn't holding, and it can then move up to half its Speed") is hat theft as a rule; `"Skittering Flight"` gets it away. Fly 60 ft., 27 HP, 10 a round: right for CR 1. "Medium", INT 15 and "Languages Common" are odd for a monkey. |
| 38 | Hollow King | 20 | **Tweak** | A workable lich-like boss (Legendary Resistance, three legendary actions, `"Hollowing (Recharge 5-6)"` "66 (12d10)", `"Throne Step"`). "Three phases" is not there: the only stage change is `"Bloodied Burst"`. `"Merciless Strike"` (36 for a whole action) is never worth using next to a 90-point Multiattack, the spell list is four spells with Fear and Bestow Curse at will, and `"Lash"` has no once-a-round limit, so three legendary Grave Bolts push him to 180 a round on 283 HP. |
| 39 | Crown-Swallower Toad | 5 | **Runs** | A correctly sized fight for four level 3 characters: 97 HP, AC 13, two `"Bite"` at 15, a `"Swallow"` with a clear way out ("15 damage or more on a single turn ... DC 14 Constitution"). The crown is only in the name, and nothing makes it a solo boss beyond bigger numbers. |

---

## 3. Patterns

### Good

**G1. Requested weapons and signature items always arrive as named attacks (11 of 11 where a weapon was named).**
#1 "Crossbow"; #2 "Halberd"; #4 "Net", "Hand Crossbow"; #5 "Cleaver"; #19 "Key-Ring"; #21 "Flail", "Longbow"; #23 "Rapier", "Pistol"; #25 "Spear"; #27 "Lance"; #30 "Lance", "Stinger"; #31 "Force Cannon".

**G2. "Don't kill them" is handled well both times it was asked (2 of 2).**
#4 "Debtor's Due"; #18 "Spares the Broken". Both are short, clear, and change how the fight ends.

**G3. When a bespoke trait lands, it is the best thing on the sheet (8 blocks).**
#1 "Kettle Trip" and "Counter Shift"; #2 "Gate Bar"; #5 "Bloody Repast"; #19 "Doused Warden" and "Bound"; #20 "Beloved's Face"; #23 "Quarterdeck Footing"; #24 "Black Rime Wake"; #37 "Light Fingers". These are the rows that make a block feel made.

**G4. The numbers hold (about 35 of 39).**
I found no pushover and no party-wrecker on raw numbers. Exceptions are mild: #19 (52 a round with built-in Advantage at CR 7), #21 when Bloodied (82 a round against level 6), #38 (180 a round if all three legendary actions are "Lash"), #17 and #24 (each about one CR light against the print young dragons). The danger on #35 is a rider, not a number.

**G5. Published monsters stay recognisable (5 of 6).**
#12 Ogre, #16 Gelatinous Cube, #17 Young Black Dragon, #25 Grumm (Troll), #39 toad keep their print bodies and traits. The exception is #14.

**G6. Exact stats given by the GM are honoured when they are a stat line (1 of 1), and mechanic lists mostly are (2 of 5).**
#23 (AC 17, 110 HP, 3 attacks) exact. #24 and #26 deliver their lists. See B3 for the three that do not.

### Bad

**B1. The name promises the request; the rule text does something else (13 blocks).**
- #6 "Filch": frightens, steals nothing.
- #15 "Pack Call": debuffs one enemy, calls no pack.
- #21 "Free Bite": an ordinary attack option. "Snarling Command": a damage bonus, commands nothing.
- #33 "Petrifying Stillness": Paralyzed. "Stone Poses": no restriction on moving.
- #39 "Crown-Swallower": no crown on the sheet.
- #16 "Cage of the Dead": self-heal, no skeletons.
- #19 "Lantern of True Names": a fear cone.
- #5 "Cult's Favor": Dexterity save, bludgeoning.
- #9 "War-Cry Blow": a cry dealing Bludgeoning.
- #18 "Driving Bellow": a shout dealing piercing on a Dexterity save.
- #13 "Cinder Spittle": fire that Poisons; and "Cinder Spit" beside it.
- #34 "Quiver's Whitlow", "Quiver Command".
- #27 "Verdict of the Drowned Glare": nothing drowned.
- (#37 "Swooping Snatch" snatches nothing, but "Light Fingers" does the job.)
This is the pattern that most often turned a Runs into a Tweak or Fix: the sheet looks as if it answered, and a GM finds out at the table that it did not.

**B2. The twist that was the whole request is missing or only gestured at (12 blocks).**
#6 (steal, fly), #13 (fire spit once a day), #14 (house), #15 (calls the pack), #16 (skeletons fight), #20 (drowning), #21 (hyena, bite on a kill), #22 (horse-sized, random spells, hates being looked at), #28 (legendary actions, reroll), #31 (invisible, trophies), #33 (only moves unwatched), #38 (three phases). Detail in part 4.

**B3. The GM typed a number and the block changed it (4 blocks).**
- #25: "3/day ... heal another troll 2d8" became "Totem of Mending (2/Day) ... Grumm regains 19 (3d12)"; "+2 to hit" became "+2 ... with a spear".
- #29: "30 ft radius, 6d6 fire" became "Death Burst" "10-foot Emanation ... 9 (2d8)".
- #27: "extra 3d8 on a charge" became an always-on "14 (4d6) Necrotic", no charge.
- #26: "pulls 10 ft" on a hit became a separate "Hooked Tendril" "up to 20 feet" (minor).

**B4. Wrong body: size, type, speed or senses contradict the creature (14 blocks).**
- Size: #14 house is "Medium"; #22 horse-sized cat is "Small" with STR 3; #6 Tiny pixie with d8 hit dice; #26 vine is "Medium"; #37 monkey is "Medium".
- Type: #7 dwarf is "Construct"; #30 knight is "Large Dragon, Unaligned", INT 5; #15 wolf is a "Monstrosity" that speaks "Common".
- Speed: #6 pixie has no fly speed; #32 shark walks 40 ft. and swims 30; #15 wolf 30 ft.; #7 dwarf 50 ft.; #26 vine 30 ft.; #30 wyvern hovers.
- Senses and species traits: no darkvision on #3 (drow), #11 (gnome), #21 (gnoll), #23 (half-elf, 2014), #30 (wyvern has 120 in print).
- Leftovers of the base creature: #24 "Languages Draconic" at INT 3 with dragon senses; #20 "Sunlight Sensitivity" and a mist that "can't pass through liquid"; #13 "Web Walker" with no web; #16 "Spider Climb" on a cube.

**B5. The same stock rows turn up on unrelated creatures (most blocks; counts below).**
- "begins gathering destructive power, its whole frame tensing. At the end of its next turn, the power erupts": #21 "Gathering Ruin", #22 "Fifty-Year Purging", #29 "Shattered Crucible Burst" (3). Word for word, on a gnoll, a cat and a golem.
- "While in Dim Light or Darkness, ... takes the Hide action": #31, #32, #33 "Umbral Step" (3).
- "Shield Bash" (Strength save, heavy damage, Prone): #10, #19, #21 (3). Two of the three have no shield hand.
- "Aura of Authority": #10, #19, #23 (3).
- "Parry": #2, #4, #10, #19, #21, #27 (6; asked for once). "Riposte": #2, #18, #21 (3).
- "Great Weapon Master" as a flat damage bonus: #2, #27, #30 (3).
- "ignores Difficult Terrain, and Opportunity Attacks against it are made with Disadvantage" plus a Dash-or-Disengage bonus action: #1 "Counter Shift", #7 "Rammed Earth Gait", #15 "Pack Mobility", #35 "Flitting Steps"; #37 "Aerial Agility" (5).
- "has Advantage on its next attack roll against the target": #1 "Crossbow", #4 "Hand Crossbow", #23 "Rapier", #35 "Knife" (4).
- "moves up to half its Speed in a direction of [its] choice, using the safest available route": #18 "Driving Bellow", #34 "Quiver Command" (2).
- "makes one [weapon] attack. If it hits ... subjected to the following effect": #6 "Filch", #34 "Quiver's Whitlow", #38 "Shadow Cling" (3).
- Identical frames: #10, #19 and #21 share one ability array (DEX 15, CON 16, INT 10, WIS 12, CHA 15) and kit; #29 and #36 share AC 14, "102 (12d10 + 36)", the same six scores and the same "12 (2d8 + 3) ... plus 7 (2d6)" attack; #11 and #28 are the print Mage; #20 and #27 are the print Wraith.
One of these on a sheet is fine. A GM who generates ten monsters for a campaign will see the seams.

**B6. Rows that are never the right choice (9 blocks).**
#38 "Merciless Strike" (36 against a 90 Multiattack); #13 "Cinder Spittle" (11 once a day against 28); #36 "Sand Eruption" (10 against 19); #5 "Cult's Favor" (13 against 39, unless finishing someone under 13 HP); #9 "Storm-Drinker Mantle" (needs a player to deal Thunder); #10 "Fallen Halo's Brand"; #3 Ray of Sickness swapped in for a 19-point attack; #12 "Javelin" equal to "Greatclub"; #2 "Longbow" stronger than "Halberd"; #23 "Kick" better than "Rapier".

**B7. Text a GM cannot adjudicate as written (8 blocks).**
#32 "Ghost in the Current" and "Still Water Lies"; #33 "Stone Poses"; #17 "Carrion Wake" (no duration, broken sentence); #7 "Servitor Arm Detachment"; #6 "Guttering Mote"; #28 "Legendary Actions" (no options); #19 "Doused Warden" (no way given to douse the lantern); #20 "Mist Form" (liquid).

**B8. Unasked extras that change the fight (4 blocks).**
#5 "Regeneration" on a human enforcer; #35 the "Knife" disease on a mook; #17 "Carrion Wake" action loss; #25 "Pack Tactics" on a troll.

**B9. Small polish (noted, not weighed).**
- "it/its" for named people: #1, #2, #4, #19, #21, #23, #28.
- Alignment left at "Neutral" against the concept: #3 (priestess of the spider goddess), #10 (fallen paladin), #21 (gnoll warlord).
- Language lines like "Common plus one other language, Elvish, Undercommon" (#3), "Common and any three languages, Gnomish, Sylvan" (#11).
- 2014-format blocks list reactions and bonus actions among the traits and borrow 2024 wording ("Half damage only" #5, "1 Exhaustion level" #25, "Total Cover" #16 and #39).
- Several reactions on one creature: #2 (three), #18 (two), #21 (two).

### One-offs
- #34 "Whitlow" as an ability name.
- #33 an attack called "Slap" on a horror statue.
- #5 "On a successful save, Half damage only." after a sentence that already forked on hit points.
- #14 "8 (1d8 + 4) ... or 16 (3d8 + 3)": the modifier changes inside one attack.
- #18 "+3 to hit" and "2d8 + 1" with STR 14 (+2) and proficiency +2.

---

## 4. Requests not answered

| # | The GM typed | What the block does instead |
|---|---|---|
| 06 | "pixie thief, steals one thing and runs" | No theft rule; "Filch" frightens. No fly speed. |
| 07 | "dwarf artificer" | A "Medium Construct" with construct immunities; no dwarf traits, no artificer features beyond gadgets. |
| 13 | "spits fire instead of webs" | "Cinder Spittle (1/Day)", 11 damage, weaker than its bite; keeps "Web Walker". |
| 14 | "but it's a whole house" | "Medium Monstrosity" that resembles "a Medium or Small object". |
| 15 | "calls the pack" | "Pack Call" imposes Disadvantage on one target. No wolves. |
| 16 | "full of the skeletons it ate and they fight for it" | "Cage of the Dead" heals the cube on a kill. No skeleton acts. |
| 19 | "a lantern that shows the truth. If the lantern goes out he gets weaker." | Mostly answered. Missing: any way to put the lantern out. "Shows the truth" is read as "can't speak a deliberate lie" plus a fear cone. |
| 20 | "Charm, drowning, turns to mist when hurt." / "Can't leave the river." / "social encounter first" | Charm and mist yes. No drowning rule, no tie to the river, no social hooks (her only skill is "Stealth +6"). |
| 21 | "Has a pet hyena that fights next to him." / "Gets a free bite when he drops someone." | No hyena, not even a note. "Free Bite" is a normal Multiattack option. |
| 22 | "size of a horse and casts random spells when it attacks" / "Hates being looked at." | "Small Beast", STR 3; "Scratch" is plain slashing; nothing about being looked at. Only the teleport is answered. |
| 25 | "3/day he can heal another troll 2d8. totem that gives allies +2 to hit within 30 ft." | Heals himself, 2/day, 3d12. The +2 applies only to attacks "with a spear". |
| 27 | "lance attack does extra 3d8 on a charge" | No charge clause. |
| 28 | "legendary actions: 3. can reroll one attack against her per round." | A legendary-action header with no options. No reroll. |
| 29 | "30 ft radius, 6d6 fire, dex save half" | "10-foot Emanation ... 9 (2d8)". The save and half damage are right. |
| 30 | "lance and shield" / "knight" | No shield. The rider has no stats of his own (INT 5, Unaligned). The sting has no poison damage. |
| 31 | "invisible hunter ... collects trophies" | Not invisible; "Umbral Step" lets it Hide in dim light. No trophies. |
| 32 | "the shark is a ghost" | Undead with necrotic bite; not incorporeal, no resistances; faster on land than in water. |
| 33 | "only moves when nobody is looking at it" | "Stone Poses" places no limit on moving while watched. |
| 38 | "three phases" | One Bloodied trigger ("Bloodied Burst"). |
| 39 | "solo boss ... a giant toad with a crown" | Crown only in the name; no solo-boss tools (no legendary actions, no extra turns). Numbers are right for the party. |
| 10 | "fallen aasimar paladin" | Aasimar yes; "fallen" is a trait name only; no smite, no necrotic, no fear. |
| 09 | "barbarian chief" | Nothing leads; "Bloodied Frenzy" stands in for rage. |
| 26 | "grapples on hit and pulls 10 ft" | Pull is a separate saving-throw action, 20 feet. |
| 02 | "by the book" | Nothing (and it is hard to see what a rule would be). |

---

## 5. Five best, five worst

**Best**
1. **#04 Tobias Crane**: every word of the request is a rule, and "Debtor's Due" changes how the fight ends.
2. **#37 Cap-Snatch Monkey**: "Light Fingers" makes a joke request into a monster players will remember.
3. **#23 Captain Iress Vane**: honours every number the GM gave and adds "Quarterdeck Footing" on its own.
4. **#19 Warden Halvek**: the hardest request in the set, and the lantern, the binding and the keys are all on the sheet.
5. **#18 Scarred Rook**: understood that "should not kill them" is a rule to write, and wrote it in one sentence.
(#01 Old Marta is sixth and could swap with #18.)

**Worst**
1. **#22 Scroll-Fed Familiar**: a horse-sized spell-spewing cat came back Small, STR 3, with a plain scratch.
2. **#33 Witnessed**: the one mechanic that is the monster is not there.
3. **#06 Nib**: a pixie that cannot fly and a thief that cannot steal.
4. **#14 Mimic**: "a whole house" returned at Medium.
5. **#28 Madame Zolga**: legendary actions with no options, and the reroll forgotten.
(#31 Skulktaker and #16 Gelatinous Cube are close behind.)

---

## 6. What I am unsure of

**Verdicts I would not defend strongly**
- **#19 Keeper**: could be Tweak. The lantern is the lever of the whole encounter and has no rule for going out. I rated it up because every GM will rule that on the spot and everything else is there.
- **#24 Runs**: could be Keeper. It delivers the spec exactly; I held it back for the dragon leftovers and the 15-foot cone.
- **#18 Keeper**: a single 10-point hit drops most level 1 characters. "Spares the Broken" makes that safe, but some GMs will find it swingy.
- **#16 Fix**: the block is sound as a tough cube and a GM could drop print Skeletons beside it. I rated it Fix because the twist was the entire request.
- **#28 Fix** and **#31 Fix**: each could be a heavy Tweak (write three legendary options and a reroll; add an invisibility row). I rated them Fix because the headline of the request is absent and, on #28, the sheet points at rules that do not exist.
- **#21 Tweak**: could be Fix. Two of five asks missed, plus filler; but everything on it runs.
- **#35 Tweak**: could be Fix on the "dangerous at its CR" test. I kept it at Tweak because the cure is deleting one rider.
- **#3 Runs** and **#30 Runs**: both could be light Tweaks (darkvision and alignment on #3; type, INT and shield on #30).
- **#5 Runs**: a GM who dislikes the unasked troll "Regeneration" would call it Tweak.

**Comparisons I did not or could not check**
- The SRD file has no Pixie, tabaxi, aasimar, assassin vine or flying monkey. For those I relied on memory of the published creatures.
- The SRD file is the 2024 rules. I judged the 14 blocks in 2014 format against it and against my memory of 2014 numbers; I did not have a 2014 reference to hand.
- Damage per round is all-hits averages. I did not work out hit chances against typical AC, nor play any fight through.
- I did not check every save DC and attack bonus against the ability scores; I checked where something looked off (#18 "+3 to hit" with STR 14; #9 DC 13; #3 spell DC 16 against "Web Snare" DC 15).
- On #38 I assumed "Lash" may be used three times a round because, unlike "Throne Step", it carries no limit.
