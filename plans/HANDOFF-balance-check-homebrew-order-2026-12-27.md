# Work order: the balance check on pasted homebrew

**From:** Fable, 27 December 2026. **For:** Opus to build, Kenji to rule on section 4 first.
**Why now:** Kenji, 27 December: the balance check is what sets the maker apart, so it has to hold up when people paste
their own monsters. A Reddit user sent three stat blocks where it does not.

Nothing here is built. **Ready for Opus now:** section 2 (A to F), section 8's J, K, L and M, and the Defense line
(question 3, ruled by Kenji on 27 December). **Kenji answered the rest on 27 December: "yes to both, and yes use the
statblocks as fixtures"** (question 1: G, H, I and N; question 2: the recommendation, count in Actions, name in Bonus
Actions; the reporter's four sheets go in as fixtures). Everything here is ordered; section 9 gives the order.

## 1. What was reported, and what the check does today

All three blocks were pasted as Homebrewery markdown and read as 2024 sheets. Reproduced with the page's own parser
and check.

| Sheet | The check reads | It should read about | Why it is wrong |
|---|---|---|---|
| A CR 9 monk: Multiattack of two Fists, and a bonus action "The monk makes three of Fist, Grapple or Shove in any combination." | 22 damage a round, "below" (typical 60) | 55 | Nothing reads a bonus action that makes attacks |
| A CR 12 fey: one Beak attack (11), an at-will area save in Actions (22 to each creature), an at-will area save in Bonus Actions (11 to each creature) | 11, "below" (typical 78) | 66 | A save with no limit is counted only when its sentence fits the Save form exactly. Neither does. The check then prices the Beak as the action, though the save deals twice as much to one target |
| A CR 6 wizard | 43, "in" | about the same | Four of its seven action rows were lost in the paste (below) |

More found while reproducing them:

1. **The paste swallowed rows without saying so.** The wizard's "Venomous Bite - Syluné's Viper (requires remaining
   THP from spell)." became part of Spellcasting's text, and "Syluné's Viper (1/Day)." part of Misty Step's. Two more
   ("Energy Blast (6/Day) - Elminster's Effulgent Spheres." and "Absorb Energy (6/Day) - …") were named as unplaced.
   The pasted text marks every name itself (`***Name.***`), and the parser does not use the marks.
2. **A save DC is not read** from "Strength or Dexterity saving throw, DC 18" (the monk: "Save DC: none"), nor from a
   Spellcasting row's "spell save DC 14" (the wizard: "Save DC: none").
3. **The spell save DC gap is on published monsters too.** Of the SRD casters with a printed spell save DC, the check
   reads no save DC on 14 of 46 (2024: Mage, Druid, Priest, Deva …) and 17 of 32 (2014), and a lower one on 6 more
   (2014: Couatl, Spirit Naga …). Typical save DC is built from the same read.
4. **An attack outside Actions is priced as the action.** With no Multiattack, the read takes the strongest attack on
   the whole sheet. A Knight with its Multiattack removed reads 15; add a 40-damage attack under Reactions and it reads
   40 every round.
5. **A counted row is labelled as unread.** On 20 published 2014 dragons the breath is counted through "Breath
   Weapons (Recharge 5–6)", and the row beneath it ("Fire Breath") is tagged "Not counted in damage per round: the
   check can't read this row."
6. **The number does not say rows were left out.** A row's "not counted" tag shows only in the editor. On the fey the
   Details panel says 11 and "below" with no word that two damaging rows are not in it.
7. **Rules wording from one edition on a sheet of the other is misread.** The fey is a 2024 sheet with a 2014 attack
   and a 2014 save on it. Measured on published monsters: all 317 SRD 5.1 monsters read as 2024 sheets give the same
   damage on 237; all 330 SRD 5.2.1 monsters read as 2014 sheets, on 287. (Giant Scorpion: 41 as 2014, 87 as 2024,
   because the Multiattack sentence is priced as three Stings.)

### A second sample: 1,527 third-party monsters

Tome of Beasts 1 to 3 and Creature Codex, from the public Open5e API (2014 wording, not written by Wizards). They
are not in the repo and must not be committed (section 6 has the script). My converter was checked first on the SRD
monsters the same API serves: 310 of 317 read the same damage as our own file.

- The check threw on none. Damage verdicts: 1,017 in, 375 below, 135 above.
- 23 sheets read damage 0 or none.
- A limit in a name in lower case, "(recharge 6)" or "(3/day)": 23 sheets. Read as no limit today.
- An attack without print's label, "Melee Weapon Attack. +8 to hit" or just "+8 to hit, reach 5 ft., one target.
  Hit: …": 20 sheets, 5 of them reading 0 (Abominable Beauty, CR 11: 0, should be 70).
- A save with damage and no limit in Actions that no read counts: 116 rows on 110 sheets.
- Bonus-action attacks: none. These books are older than the habit. The three reported sheets are the only 2024-era
  homebrew measured, and 2 of the 3 depend on it.

## 2. Build: reads that need no ruling

Each is a fact of the sheet's layout or of the rules' own notation. Part A was simulated on all 647 published
monsters and moved none. Parts B and F were not simulated: their proof is in the part. C, D and E change no number.

**A. Damage from Bonus Actions.**
- An attack row in Bonus Actions with no limit is added to every round. With a limit in its name, to as many rounds
  as it has uses, three at most (`novaUses`).
- A bonus action that is a routine of the sheet's own attacks (the monk's Flurry) is read by the Multiattack reader,
  with fields or from its sentence, and its damage added to every round. It qualifies by naming rows of this sheet
  and giving a count. No new wording list.
- The page's tag for both is the existing `bonus` wording.
- Simulated: the monk reads 55 ("in"). Fired on no published monster.

**B. The action is chosen from Actions.** The strongest-attack fallback (`sustainedOf`, `used`) reads Actions only.
An attack in Bonus Actions is part A's; one in Reactions or Legendary Actions is never the action. Report every
published monster whose damage moves, by name; I expect none.

**C. A paste's own marks name its rows.** When the pasted text marks ability names (`***Name.***`, `**Name.**`,
with or without Homebrewery's leading `>`), those are the names, as `namesFromHtml` does for a formatted copy. Read
the marks before the markdown is taken off; pass them as `names`. Simulated on the wizard: Actions 2 rows, Bonus
Actions 3, Reactions 2, nothing unplaced (today 1, 1, 1 and two unplaced). `scripts/measure-maker-paste.mjs` and
`scripts/snapshot-paste-parse.mjs` must not move.

**D. A counted row says it is counted.** The option a limited menu is priced by takes the menu's tag, never "can't
read this row" (20 published 2014 dragons).

**E. The number says what it left out.** When a row with damage dice in Traits, Actions or Bonus Actions is counted
by no read (`not-counted`, reason `unpriced`), the damage stat carries their names, and the Details panel and the
strip's tooltip say so in the place and manner of the spell caveat: "Not counted: Radiant Flames, Wing Flap. Edit
the sheet to say what each counts as." The verdict stands. This shows outside the editor, on every sheet.

**F. One sheet, two wordings.** A row is read in the wording it is written in, whatever the sheet's edition. Proof:
every SRD 5.1 monster placed on a 2024 sheet reads the damage it reads on a 2014 sheet, and the reverse (today 237 of
317 and 287 of 330). Report any that still differ, by name, with the reason.

## 3. Build, but each widens a pattern: Kenji's yes first (question 1)

These are the rules' own notation, not the GM's meaning, but each widens a pattern in the reader, and the standing
rule is to ask before doing that.

**G. A limit in a name, in any letter case, anywhere in the name.** "(recharge 6)", "(3/day)", and "Energy Blast
(6/Day) - Elminster's Effulgent Spheres". Same three forms as today (`gateFromName`); no new form.
Third-party: 23 sheets. Published: none moves.

**H. An attack without print's label.** A row with "+N to hit" and "Hit:" followed by dice is an attack row.
Third-party: 20 sheets, 5 no longer read 0. Published: none moves.

**I. A save DC.** (1) A Spellcasting row's "spell save DC N" is one of the sheet's save DCs. (2) "saving throw, DC
N" is read as "Saving Throw: DC N" is. Part 1 changes the read of 37 published casters, so **typical save DC must be
rebuilt** (section 5).

## 4. Questions for Kenji. Build nothing here until he answers

**Question 1. Sections 3 G, H, I: yes or no? RULED yes, 27 December.** I recommend yes to all three.

**Question 2. A save with damage and no limit, whose sentence does not fit the Save form. RULED 27 December: the recommendation below.** This is the fey's two
rows and 110 of the 1,527 third-party sheets. Today it is never counted; the GM can say what it counts as, in the
editor. Counting it automatically was simulated:

- The fey reads 66 ("in").
- Third-party: fired on 108 sheets, damage moved on 37; 10 went from "below" to "in", 6 from "in" to "above".
- Published 2024, **in Actions** (a round the monster can take instead): fired on 21, moved 3, all three a fair read
  (Constrictor Snake 6 to 7, Gelatinous Cube 12 to 20 from Engulf, Bulette 34 to 38).
- Published 2024, **in Bonus Actions** (added to every round): fired on 5, moved 5, all five wrong. Each is a
  follow-up that needs a set-up: Swallow on a creature already grappled (Behir 83 to 104, Remorhaz 32 to 42, Purple
  Worm 73 to 90, Tarrasque 76 to 132) and the Will-o'-Wisp's Consume Life on a creature at 0 hit points.
- Published 2014, in Actions: Gelatinous Cube 10 to 20 (fair); Succubus 6 to 32 (Draining Kiss needs a charmed
  target: wrong); Androsphinx 107 to 139 (Third Roar: wrong). The simulation also double-counted the 25 dragon
  breaths under "Breath Weapons"; the real code already excludes a limited menu's options, and the build must keep
  that.

Telling a free save from one that needs a set-up is a judgement about wording. No rule I can write without a word
list does it.

My recommendation:
- **In Actions, count it**, as a round the monster can take instead, priced from the sentence as a limited save
  already is (`textSaveOf`), two targets for an area. It only matters when it beats the attack routine, so a wrong
  read is bounded. The row's tag says what was counted. Kenji approves the published monsters that move, by name
  (the six above).
- **In Bonus Actions, do not count it; say so at the number** (section 2 E) with the row's own figure offered, as
  the "counts as" box already does. Added to every round, a wrong read inflates the whole figure, and print's own
  rows of this kind are wrong five times in five.
- Either way, a GM needs a way to say "do not count this row" for a row the check counted on its own. The "counts
  as" box takes 1 or more today.

**Question 3. Defensive features. RULED 27 December: Kenji took the recommendation below ("let's go with the
original recommendation for defense"). No adjustment; the Defense line says what it leaves out. Build it as part O,
at the end of this question.** The reporter expected a Shield reaction ("Protective Magic (3/Day)", print's own
row, on the SRD Mage) to raise the monster's defense. The check compares hit points and Armor Class only. Measured
on the 223 SRD 5.2.1 monsters of CR 1 and up, as a share of typical for the CR:

| Published monsters with | n | Hit points (median) | Armor Class against typical |
|---|---|---|---|
| Legendary Resistance | 32 | 0.94 | 0 |
| Magic Resistance | 32 | 0.99 | 0 |
| any reaction | 20 | 0.89 | 0 |
| any damage resistance | 56 | 0.94 | 0 |
| any damage immunity | 126 | 1.00 | 0 |

Published monsters with these features carry about the same Armor Class and nearly the same hit points as those
without. A DMG-style adjustment (Legendary Resistance as extra hit points, Magic Resistance as +2 AC) would mark
published monsters as over-built. I recommend no adjustment, and that the Defense line say what it leaves out, from
the sheet's own fields: its resistance and immunity lines when filled, and the names of its Reactions rows. No
ability text is read for this. Temporary hit points written in the hit points line stay unread.

**O. The Defense line says what it leaves out (build).** In the Details panel, under Defense: one standing sentence
that Defense compares hit points and Armor Class only, then what this sheet has that is not weighed, from fields
alone: "Resistances: …", "Immunities: …" (the sheet's own lines, when filled), "Reactions: Protective Magic, Absorb
Energy" (the names of its Reactions rows; on a 2014 sheet, the rows the page shows as reactions). A sheet with none
of them shows the standing sentence only. Hit points, Armor Class, their verdicts and the Defense score do not
change: a guard over all 647 published monsters that no stat, verdict or score moves from this part. Do not read an
ability's text or match a trait's name to decide anything here; Legendary Resistance and Magic Resistance are covered
by the standing sentence's wording, not detected.

**Also for Kenji (RULED yes, 27 December, and the archfey with them):** may the reporter's three stat blocks go in the repo as test fixtures? They are that person's own
work. Unless he says yes, the tests use rows we write in the same wording (section 5 quotes the wording that
matters).

## 5. Tests and proof

Behaviour on finished sheets, never on a pattern's text.

- **The reported shapes**, as sheets we write, pasted through `parseStatblockText` and read by `balanceCheck`:
  - a Multiattack of two attacks and a bonus action "makes three of A, B or C in any combination": the bonus routine
    is in every round;
  - an at-will area save in Actions written "*Dexterity Saving Throw:* DC 16, each creature in up to 6 5 ft. cubes at
    points it can see within 120 ft. *Failure:* 22 (4d10) Radiant damage, Success: Half damage." beside a weaker
    attack: per Kenji's answer to question 2;
  - a 2014-worded bonus save on a 2024 sheet ("Each creature of its choice within 10 feet must make a DC 16 Strength
    saving throw. On a failed save, a creature takes 11 (2d10) thunder damage …"): named at the number;
  - names with a dash and a limit mid-name, marked `***…***`: every row its own row, none unplaced.
- **Each test goes red with its subject taken out** (remove the read; the test must fail).
- **Published monsters:** a guard over all 647 that no monster's damage or save DC moves except a named list in the
  spec, each name with its before and after. The list is what Kenji approved.
- **Typical values.** Parts A, B, I and question 2 change what the reader returns, and
  `src/data/expected-values.json` is built from the reader. Rebuild it (`scripts/build-expected-values.mjs`) and
  report every typical number that moves, by edition, CR and stat. A moved typical is a finding for Kenji, not a
  silent change.
- **The generator.** `reskin/damage-read.mjs` also prices generated sheets. Both replays must still reproduce
  exactly (39 of 39 and 38 of 38). A replay that moves stops the work and is reported.
- **A measuring script**, `scripts/measure-check-thirdparty.mjs`: downloads the four books from the Open5e API into
  a git-ignored folder, converts each to the 2014 page shape, and prints the table in section 1 (verdicts, sheets
  reading 0, rows no read counts by kind). Its control is the API's own SRD set against ours (310 of 317 today). The
  downloaded text is never committed. Report the table before and after.

## 6. Cadence

`npx jest --maxWorkers=2 --silent` (perl alarm, never a head pipe) → `npm run build` → `npm run test:e2e:mocked` →
`npm run test:e2e:gate` → both replays → the measuring script. No `src/` edits while any of them runs. Report in
`scripts/smoke-evidence/HANDOFF-balance-check-homebrew-report-2026-12-27.md` with the three shapes' Details panels
before and after. Kenji commits.

## 7. Noted, not ordered

- "Fireball (level 4 version)" is priced at Fireball's own level.
- "Hit Points 54 (12d8) + 30 THP" reads 54.
- "If the emu dies, it explodes" is not seen as a once-a-fight burst (the read looks for "when it dies").
- The third-party sample reads "below" on 375 of 1,527 (25%). Some of that is real, some is rows in Traits that add
  damage to an attack ("its slam attacks do 28 (8d6) fire damage"): 286 trait rows with damage on 265 sheets are
  counted by no read. Not measured further.
- The only 2024-era homebrew measured is the three reported sheets. The 14 homebrew pages of the 13 December audit
  were never in the repo. A sample of 20 or more real 2024 homebrew blocks, with their authors' leave, would be the
  right test for the next round.

## 8. Added the same day: a fourth sheet, and spells

Kenji pasted a well-liked D&D Beyond homebrew, a CR 10 archfey in 2014 wording, that "reads quite soft", and asked
where spells come in. It has two rows named Spellcasting (an innate list, then a 16th-level prepared list), a
Multiattack of two 6-damage attacks, and a legendary action "Attack. The archfey makes one weapon attack."

| Read | Damage per round | Verdict (typical 62.5) |
|---|---|---|
| As pasted today | 12 | below, "spells not counted: conjure fey, feeblemind" |
| With its second Spellcasting row read (the first removed) | 22 (Moonbeam, three times) | below, no caveat |
| …and the legendary Attack counted (three longbow shots a round) | 40 | in |
| …and Prismatic Spray priced (10d6 to an area) | about 56 | in |

The causes, each measured:

1. **Only the first row named Spellcasting is read** (`allRows(m).find(…/^Spellcasting/)` in `bestThreeRounds`,
   `spellNova`, `hasSpellcasting`). The archfey's damage spells are in its second. No SRD monster has two;
   6 of the 1,527 third-party sheets do.
2. **A row named "Innate Spellcasting" is never read**, for the same reason. 24 published 2014 monsters have one, and
   6 of them hold a damage spell the table prices that the check leaves out: Night Hag (magic missile), Oni (cone of
   cold), Djinni (thunderwave), Efreeti (wall of fire), Planetar (flame strike, insect plague), Pit Fiend (fireball at
   will, wall of fire). About 212 of the third-party sheets have one.
3. **Most SRD damage spells have no figure.** `src/data/spell-damage.json` prices 31 of the 80 SRD 5.1 spells that
   deal damage and 35 of the 96 in SRD 5.2.1. Unpriced: five damage cantrips (Acid Splash, Chill Touch, Eldritch
   Blast, Poison Spray, Vicious Mockery) and Call Lightning, Chromatic Orb, Flaming Sphere, Hellish Rebuke, Meteor
   Swarm, Prismatic Spray, Sunbeam, Sunburst and more. An unpriced spell counts as nothing.
4. **The "spells not counted" caveat shows only when no spell at all is priced** (`spellsUnpriced: b.spells &&
   !b.pricedSpells`) and the verdict is "below". With Moonbeam priced, the archfey's unpriced Prismatic Spray and
   Eldritch Blast go unmentioned.
5. **A legendary action that names no attack is not counted.** "makes one weapon attack" is common homebrew wording;
   print names the attack ("makes one Tail attack"). One third-party sheet.
6. **By design:** the sheet's real threat is control (Feeblemind, Power Word Stun, Banishment, an at-will mass charm
   or frighten). The check prices damage only. The page should say so.

Also right: the check's arithmetic finding on this sheet, "HP listed 117 but formula 16d8 + 32 averages 104", is true.

**Build (no ruling needed; print's own row names and the SRD's own numbers):**

- **J. Every spellcasting row is read, and their uses pooled.** A row whose name is print's "Spellcasting" or "Innate
  Spellcasting", with or without a parenthesis after it. Report every published monster whose damage moves (expect
  the six above) and rebuild typical (section 5).
- **K. Fill the spell table.** Every SRD spell that deals damage gets its average from the SRD text, per edition, with
  whether it is an area. Summoning spells and spells whose damage depends on a later choice (Conjure Fey, Wish,
  Glyph of Warding, Symbol) stay unpriced and are listed as such in the report. Report every published caster whose
  damage moves.
- **L. The caveat names every unpriced damage spell on the sheet**, whenever there is one, whatever the verdict.
- **M. The Details panel says the check prices damage only**: conditions and control (charm, stun, banish) are not
  weighed. One standing sentence; no ability text is read for it.

**Under question 1 (a wider pattern):**

- **N. A legendary action "makes one weapon attack" / "makes one attack"** that names no attack row is priced at the
  strongest attack in Actions, as a legendary action naming it would be.

**Test shapes to add to section 5:** a sheet with an innate and a prepared Spellcasting row, damage spells in the
second; a published 2014 innate caster (Pit Fiend, Oni) reading its spells; a caster with one priced and one unpriced
damage spell showing the caveat; a legendary "makes one weapon attack".

## 9. The order to build in

Each step ends with jest green and the published-monster guard reporting what moved.

1. **The instruments first:** the measuring script (section 5) and the guard over all 647 published monsters, both
   run on today's code, so every later step has a before.
2. **C** (a paste's marks name its rows), then **B** (the action comes from Actions) and **A** (bonus-action damage).
3. **J** (every spellcasting row), **K** (the spell table), **L** (the caveat names every unpriced spell).
4. **D**, **E**, **M** and **O**: what the page says. No number moves in this step.
5. **F** (one sheet, two wordings).
6. Rebuild typical once, after the reads are final; report every typical number that moves; then both replays, the
   e2e suites and the gate.

G, H, I, N and question 2 (all ruled yes) are built after step 5, before the rebuild.
