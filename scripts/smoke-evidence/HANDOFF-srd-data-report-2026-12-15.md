# Report: the 2014 and 2024 monster data, corrected from the official SRD PDFs

**From:** Opus, 15 December 2026. **For:** Fable (audit) and Kenji. Builds
`plans/HANDOFF-srd2014-data-order-2026-12-15.md` and `plans/HANDOFF-srd2024-data-order-2026-12-15.md`.
**Not committed.**

## In one paragraph

Both monster files now match the official PDFs on every field that was compared, except where the order said to leave
something alone. The 2014 file lost ten Monster Manual monsters that are not SRD 5.1, gained the twelve reactions,
four lost rows and the Gold Dragon Wyrmling's whole stat block, and had 71 type lines, 14 language lines and a dozen
other fields put back to print. The 2024 file gained the Octopus, its first Tiny monsters (25), print's 36 "Medium or
Small", CR 0 experience, three hags' Coven Magic and the spell-list notes, and nine wrong values were fixed. Three
bugs turned up on the way and are fixed: the 2014 Markdown and plain-text exports dropped a sheet's reactions; the
2014 reader dropped a `reactions` list; a served 2014 print block's reactions would not have shown on the card.
**Replays: three recorded 2014 sheets no longer replay exactly, two of them for the reason the order predicted (hit
points at CR 4 and 11) — waiting on Kenji's word to re-record.**

## Part 1. The 2014 file (`src/data/srd-monsters.json`)

Compared field by field with the SRD 5.1 PDF (`scripts/srd-check/compare-2014.mjs`). The edit that was applied is kept
as `scripts/srd-check/fix-2014-2026-12-15.mjs` (142 changes; 327 → 317 monsters).

| What | Change |
|---|---|
| Not SRD 5.1 | Allosaurus, Ankylosaurus, Banshee, Cyclops, Flameskull, Nothic, Pteranodon, Spectator, Twig Blight, Yeti removed. The Deep Gnome and the Drow stay: they are SRD, printed as "Gnome, Deep (Svirfneblin)" and "Elf, Drow". |
| Reactions | Added on the twelve: Parry (Bandit Captain, Gladiator, Knight, Noble, Marilith, Erinyes), Split (Black Pudding, Ochre Jelly), Unnerving Mask, Shield, Shriek, Rock Catching. |
| Rows lost | Gold Dragon Wyrmling had **no traits or actions at all**: Amphibious, Bite, Breath Weapons, Fire Breath, Weakening Breath. Pit Fiend: Fear Aura's text was garbage (`incapacitatedfrightened***Magic Resistance.***…`); now Fear Aura, Magic Resistance, Magic Weapons, Innate Spellcasting. Pseudodragon: Keen Senses. Lamia: Dagger. Stone Giant: Greatclub (its Multiattack is two greatclub attacks; it was pricing two rocks). |
| Row text | Lion's Pack Tactics had `<span>` markup; the Vampire's Children of the Night had link leftovers ("(swarm of bats, swarm of rats)", "(wolf)"); the Lich's Disrupt Life said "living" where print says "non-undead"; 17 rows had the source typo `*Melee or *Ranged Weapon Attack:**`. |
| Names | Gibbering Mouther and five swarms: "Bite" (two of them "Bite." with a full stop) → print's "Bites". |
| Numbers | Horned Devil 148 → 178 hit points (17d10 + 85). Lizardfolk Stealth +2 → +4. |
| Type lines (71) | Print's subtypes and alignments back: "Medium fiend (devil), lawful evil", "Medium humanoid (any race), any non-lawful alignment", "Medium swarm of Tiny beasts, unaligned". Every reader was checked first: the encounter tool matches types with `includes`, the 2014 reader already parses a bracketed subtype, the balance check's beast test reads "beasts". |
| Other fields | Senses notes ("(blind beyond this radius)" on 11, Grimlock's deafened range, Wererat's "rat form only"); Shadow's "(+6 in dim light or darkness)"; the Archmage's stoneskin resistances (missing); 14 language lines (several were garbled, e.g. Giant Elk "Elvish, Giant Elk and Sylvan…"); "not made with silvered weapons" on 7; "(Natural Armor)" on three lycanthropes' AC. |

**Left as ours, deliberately:** six rows where the PDF has a typo ours already corrects ("extra moment" on three Ice
Walks, "its takes", "a DC 14 Strength and succeeding") or where ours names the Archmage's pre-cast spells that print
marks with asterisks. After the fix the comparison reports nothing else but two lines the PDF reader itself misreads.

**The open database was not vendored.** The order asked for `5e-SRD-Monsters.json` under `scripts/srd-source/`; the
standing rule from this week is that downloaded database files stay in the scratchpad. Kenji to say which wins.

### What moved downstream (2014)

- **The hit points the generator aims at** (`hpAim2014`): CR 4 78 → 85, CR 11 168 → 178, CR 12 168 → 172. Nowhere
  else. Exactly the order's prediction.
- **The balance check's 2014 typical numbers** (`src/data/expected-values.json`, rebuilt): CR 3 damage 19.3 → 20;
  CR 4 damage 20 → 22; **CR 6 falls to nine non-beasts (the Cyclops was one of the ten) and so takes the business
  card** under the ten-or-more rule: hit points 114 → 105, DC 15 → 14, damage 42.7 → 35. Widths: hit points low edge
  0.60 → 0.64, damage low edge 0.56 → 0.60.
- **The recorded forties through the balance check:** 2014 sheets inside the band 25 → 26 of 34.
- `srd-monsters-index.json` rebuilt (317). `srd-creatures-by-cr.json` is an environment table not built from this file;
  untouched.

### Three bugs found and fixed

1. **The 2014 Markdown and plain-text exports had no Reactions section** (`src/util/convertToMarkdown.mjs`). A 2014
   sheet with a `reactions` list lost them on export. They now write one. (Sheets the app writes fold reactions into
   traits as "Parry (Reaction)", which already exported.)
2. **`fromLegacyModel` ignored a `reactions` list**, so the balance check and the 2024 view read the SRD's new
   reactions as missing. It now reads them into Reactions.
3. **A served 2014 print block** (`exact2014Printing`, the owner's ruling that a name typed on a 2014 sheet is the
   print block) would have carried reactions in a list the 2014 card does not show. It now folds them into traits as
   "Parry (Reaction)", the card's convention; the empty `reactions` list stays so the block's shape is unchanged.
   Checked: the served Knight shows Parry, and its 2024 view has it under Reactions.

## Part 2. The 2024 file (`src/data/srd52-monsters.json`)

Applied as `scripts/srd-check/fix-2024-2026-12-15.mjs` (180 changes; 329 → 330 monsters). The file keeps its
Python-written format (a whole CR as `10.0`), so the diff is the changes only.

| What | Change |
|---|---|
| Size | 25 Tiny (none before). 36 "Medium or Small". Swarms not changed (the order: propose only; see below). |
| Experience | 26 CR 0 monsters 0 → 10. Shrieker Fungus and Seahorse stay 0, as printed. The stale flag "XP listed 0, table says 10" removed where it was. |
| Values | Clay Golem speed 30 ft.; Djinni Neutral; Horned Devil resists Cold; **Rakshasa's vulnerability is print's whole qualified line** (it read as vulnerable to all piercing); Mastiff Wisdom save +3; Swarm of Rats Dexterity save +2; Panther Stealth +7; Awakened Tree Slam 14 (3d6 + 4); Axe Beak Beak 6 (1d8 + 2); Mage and Blink Dog languages. |
| Subtypes | Wizard (Archmage, Mage), Druid, Cleric (Priest, Priest Acolyte, Mummy Lord), Lycanthrope (five). |
| Added | The Octopus (from the PDF, with its Ink Cloud reaction); the Giant Octopus's Ink Cloud; Coven Magic on the Green, Night and Sea Hags. 24 monsters have reactions now. |
| Spell lists | 36 of 48 Spellcasting rows rebuilt from the PDF: print's notes back ("*Fireball* (level 5 version)", "*Shapechange* (Beast or Humanoid form only, …)", "*Mage Armor* (included in AC)"), print's order, "1/Day" for a single spell, the Priest's missing DC, the Oni's empty "At Will" line gone. Each note sits outside the spell's italics, so the damage reader (which reads names between asterisks) prices exactly what it did. |
| Words | "DM" → "GM" (8 rows); the Black Dragon's Pounce, four Weakening Breaths, the Basilisk's gaze ("in the Cone", "First Failure:"), the Imp's and Succubus's Shape-Shift, the Incubus, the Bat ("+4," not "+4 to hit,"), the Owl and the Rat. |

**Left alone, deliberately:** the Archmage's 8,400 experience and the Young White Dragon's Intelligence save (print's
slips); the Archmage's Misty Step says "the archmage" where print slipped to "the mage" (the same kind of slip, so I
left it, against the order's list: Fable to say if it should read as print); the Invisible Stalker (a page break in
the PDF); languages "None", gear spelling, senses case, in-lair experience (Kenji's).

After the fix the comparison reports only those.

### Size in the engine

Two places compare a print body's size with the sheet's. A new closed-fact helper, `sizesOf` (`reskin/templates.mjs`),
reads "Medium or Small" as `['Medium', 'Small']`:

- the generator's print-canon size (`generate.mjs`): a sheet already one of print's sizes keeps it; otherwise it takes
  the first (Medium). Before, the clipped data forced the Mummy and nine others to Small.
- the checker's exact-body-identity (`checker.mjs`): either size passes; any other fails. **Test:** a Mummy sheet at
  Medium and at Small passes, at Large fails. **Mutation proof:** the old exact-match comparison put back → red.

**The swarms (proposed, not built):** print writes "Medium Swarm of Tiny Beasts"; ours keeps "Medium" and type
"Beast". The checker and linter already look for "Swarm of" in a size; the generator clamps a swarm to Medium or
Large. Storing print's form looks safe for those, but the paste layouts and the maker's type field would need
checking. Kenji's call.

### What moved downstream (2024)

- **The balance check's typical numbers and widths: nothing moved.** The SRD count 329 → 330; inside the band 216 →
  217 (the Octopus, CR 0).
- **Damage per round:** the Awakened Tree 13 → 14 and the Axe Beak 5 → 6 (their dice); the Bat 0 → 1 (its Bite now
  reads); the Octopus 1. Nothing else.
- **The spell form no longer opens eight SRD spell blocks as a form** (six dragons, the Green Hag, the Mummy Lord):
  their lists carry print's notes now and the form only reads its own note-free list, so they stay text, word for
  word. The order said to report this rather than drop the notes. A later change could let the form keep a note per
  spell.
- **The PDF 2024 paste layout** reads 292 of 330 monsters' rows right (was 294 of 329): its simulated column wrap
  starts a line with a name-like phrase in the Archmage's longer spell list and two hags' Coven Magic. The data is
  right; the known wrap residue moved.

### A generator bug the corrected data exposed, fixed

The generator tops up a print caster's spell list when the sheet stands well above print's CR. It added daily spells
only to a line labelled exactly "1/Day Each:" and at-will spells only to an existing At Will line. Print writes "1/Day:"
over one spell (the Priest's Spirit Guardians) and the Oni has no At Will line, so once the data printed them the added
spells were **silently dropped**: the recorded Yx'theral (on the Priest's body) lost Web, Hold Person and Cloudkill.
`addToSpellLine` (`generate.mjs`) now merges into whichever line print wrote ("1/Day:" becomes "1/Day Each:"), or adds
the line. Five unit tests; **mutation proof:** the one-spell branch taken out → red. The GM-named spells path uses it
too. Yx'theral's replay now differs only in print's restored "(spell save DC 16)".

## Tests

- **New:** `src/util/srd-data.spec.js`: both files' shape, hit points equal to their dice on every monster, the ten
  absent, the twelve reactions by name, the restored rows, no web markup, 25 Tiny and 36 "Medium or Small", CR 0
  experience, the single values, 24 reactions, Coven Magic, no "DM", `sizesOf`. No print sentence is asserted.
- **Pinned figures from before**: the many tests that hold every SRD sheet's damage per round, or the expected-values
  file, against a frozen copy now read it through `__tests__/srd-data-orders.mjs` and two fixtures that list exactly
  what each order moved (the ten removed; the Gold Dragon Wyrmling 21 and Stone Giant 38; the four 2024 sheets; the
  2014 widths and the CR 3, 4 and 6 typicals). Every other figure is still held.
- **Counts re-pinned, each with its reason in a comment** (every one checked row by row against the old data in a
  separate checkout of HEAD, never copied from the failure): the row reader (2014: 538 → 536 exact, explained as 13
  rows of the ten out, 3 new attacks in, 8 rows the typo fix turned exact; 2024: 544 → 538, explained above),
  the attack form (2014 450 → 441, 2024 376 → 378), ties (2014 atk 143 → 141, dc 32 → 33), paste layouts (every 2014
  layout now misreads fewer: D&D Beyond 5 → 2, PDF 14 → 11), the paste snapshot (a third moves list, 36 blocks, each
  with the data fields that changed and none with nothing changed), the detail lists, the pick lines, initiative,
  the trait corpus, the linter's documented quirks (the Bat's is gone), the Aboleth snapshot ("DM" → "GM" only).
- The name finder's 2014-only example is now the Androsphinx (the Banshee is gone); the row reader's 2014 spell
  attack example is the Specter's Life Drain.

## The runs

| Run | 2014 order | 2024 order |
|---|---|---|
| jest | `Test Suites: 433 passed, 433 total` / `Tests: 26 skipped, 9240 passed, 9266 total` | `Test Suites: 435 passed, 435 total` / `Tests: 26 skipped, 9256 passed, 9282 total` (with the spell-line fix) |
| build | `built in 5.41s` | `built in 6.73s` |
| e2e mocked | `263 passed (5.3m)` | `263 passed (5.1m)` |
| gate | `10 passed (29.0s)` | `10 passed (41.6s)` |
| gm40 replay | `REPLAY: 39 of 39 reproduced EXACTLY, 1 skipped` | `REPLAY: 3 of 39 did NOT reproduce` |
| baseline replay | `REPLAY: 3 of 38 did NOT reproduce` (2 after the fix below) | `REPLAY: 7 of 38 did NOT reproduce` |

**The baseline replay, 2014 order:**
- `[25/40] CR 11 — a sentinel of black iron…` and `[34/40] CR 4 — Krennik Skullstandard…`: the reskin prompt differs
  only in the chassis's hit points (`THE CHASSIS (CR 11, AC 18, HP 168)` → `HP 178`; `CR 4, AC 14, HP 78` → `HP 85`,
  and the same number on its `**HP**` line). These are the new 2014 aims. **Waiting on Kenji's word to re-record.**
- `[19/40] CR 24 — Ancient Gold Dragon…` differed on `reactions`: my first fold of the served block dropped its empty
  list. Fixed; replayed alone: `REPLAY: 1 of 1 reproduced EXACTLY`.

**After both orders, ten recorded sheets miss, every one for the data and nothing else** (each miss file read line by
line against its recorded prompt; every differing line listed here):

| Sheet | The only lines that differ |
|---|---|
| baseline 25, a sentinel of black iron (2014, CR 11) | the chassis HP 168 → 178 (twice) |
| baseline 34, Krennik Skullstandard (2014, CR 4) | the chassis HP 78 → 85 (twice) |
| baseline 15, Adult Red Dragon | print's spell list: *Command* (level 2 version); "1/Day:" over *Fireball* |
| baseline 18, an archlich (on the Lich) | *Fireball* and *Lightning Bolt* (level 5 version) |
| baseline 26, a marsh witch (on the Mage) | the Mage's languages; *Mage Armor* (included in AC); *Fireball* (level 4 version) |
| baseline 28, Ilvareth Dusksong (on the Archmage) | *Mage Armor* (included in AC); *Lightning Bolt* (level 7 version); *Cone of Cold* (level 9 version), *Mind Blank* (cast before combat) |
| baseline 40, Brother Halric (on the Priest) | "(spell save DC 13)" restored; "1/Day:" over *Spirit Guardians* |
| gm40 03, Yx'theral (on the Priest) | "(spell save DC 16)" restored |
| gm40 11, gnome illusionist; gm40 28, Madame Zolga (on the Mage) | the Mage's languages; the Mage's spell notes |

The two 2014 sheets throw in the replay only because the tape has no answer for the changed prompt (no network). None
of this can be made exact without re-recording those ten. **Kenji: re-record them, or keep the tapes and accept the
ten misses until the next recording?**

