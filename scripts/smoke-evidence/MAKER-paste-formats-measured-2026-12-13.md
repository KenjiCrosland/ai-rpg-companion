# The maker's paste start: what the parser reads from the sites GMs copy from

**For:** Kenji; then the paste order (the maker plan's M2). **From:** Fable, 13 December 2026, at his ask ("search sites
for common formats so we have most of our bases covered"; patterns only, no AI on the maker).
**No product code changed.**

## How it was measured

For each site, a headless browser opened the public page of an SRD monster (the Lich and the Ogre; on D&D Beyond's
2024 free rules, the whole page of stat blocks), took the page's rendered text, cut it down to the stat block, and ran
`parseStatblockText` (`src/tools/statblock-converter/statblock-text-parser.mjs`) on it. Each parse was compared with our
own data for that monster: name, AC, hit points, CR, the six scores, the rows in each section, and damage per round
through the page's balance check.

**Limits.** Rendered text is close to what copy and paste gives, not identical (browsers differ, and a GM may select
more or less than the block). One or two monsters per site, except D&D Beyond 2024 (328). The captured pages are kept
out of the repo: some are not SRD text (D&D Beyond's free rules differ from the SRD in places). 5e.tools did not load
in a headless browser, and text copied from a PDF was not tried: both unknown.

## Results

| Where it was copied from | How that site lays a block out | What the parser reads today |
|---|---|---|
| **D&D Beyond, 2024 free rules** (328 blocks) | "AC 17 Initiative +7 (17)"; "HP"; scores in a tab table with an ABILITY / SCORE / MOD / SAVE header, twice; "CR 10 (XP 5,900, or 7,200 in lair; PB +4)"; the name in capitals | **328 of 328 in full**; AC, hit points, CR and scores right on all 328; rows the same on 317 |
| **D&D Beyond, 2014 monster page** (Lich) | each score on two lines ("STR" / "11 (+0)"); a "Proficiency Bonus" line; a "Traits" heading | in full, numbers right; the spell list is lost (below); 1 of 4 legendary actions lost |
| **aidedd.org, dandwiki.com, 5esrd.com** (2014) | the printed block; scores in a tab table | Ogre: everything right. Lich: the same spell list loss |
| **5e.d20srd.org** (2014) | "Armor class", "Hit points" with a small second word; "19(+4)" | **AC and hit points not read** |
| **Roll20 compendium** (2014) | a list of attributes; damage with no average ("Hit: (2d8 + 4) bludgeoning damage") | numbers right; **damage per round reads 0** |
| **open5e.com** (2014 and 2024) | each label on one line and its value on the next; an ability's name and its text in separate paragraphs | numbers right; **most rows lost** |
| **Homebrewery markdown** (what our own export writes) | `{{monster,frame`; `**Armor Class** :: 11` | **nothing read**: the name comes back as the frame line |
| 5e.tools; a PDF | not captured | unknown |

## What the misses are

1. **2014 spell lists, on every site.** The printed 2014 Spellcasting trait puts each spell level on its own line; the
   parser takes each line for a new trait, the spells leave the Spellcasting row, and the balance check stops pricing
   them (the Lich reads 31 damage a round where our data reads 96). This is the largest miss by far: it touches every
   2014 spellcaster, whatever the site.
2. **Labels with a small second word** ("Armor class", "Hit points"): one site, trivial.
3. **Homebrewery markdown.** A GM cannot paste back what our own export gave them.
4. **A name in capitals.** D&D Beyond's 2024 page shows every name in capitals, and the browser may copy it that way.
5. **Damage with no average** (Roll20). The parser copies the row faithfully; it is the damage read that wants
   "13 (2d8 + 4)" and finds "(2d8 + 4)".
6. **Label above value** (open5e): a layout of its own.
7. **Spell names the SRD renamed.** D&D Beyond prints "Melf's Acid Arrow" where the SRD has "Acid Arrow"; the check
   prices spells by their SRD names, so those are not counted (the dragons read differently from our data for this).
8. **A handful of single rows on D&D Beyond 2024** (11 of 328 blocks): a trait lost on the Dryad and the Flesh Golem, a
   breath weapon on the Adult Gold Dragon, a "Success" line read as a row on the Ghost, and the hags' "Coven Magic",
   which the page has and our data does not.

## Homebrew on D&D Beyond (asked by Kenji the same day)

14 public homebrew monster pages, taken from the first pages of the site's homebrew listing, so not a fair sample of
all of it. There is no data of ours to compare with, so each parse was set against what the page itself marks: the
paragraphs that open in bold, which is how the site shows an ability's name.

| | of 14 |
|---|---|
| The parser reports "read in full" | 14 |
| AC, hit points, CR and the six scores read | 14 |
| The abilities parsed equal the abilities the page marks | **1** (fewer on 12, more on 1) |
| Damage per round reads 0 | 5 |

**Why.** The site writes the top of the block itself (AC, HP, the score table, CR), so that part always reads. The
abilities are typed by hand into a free-text box, and people write them their own way: a colon after the name
("Bite: Melee Weapon Attack…"), a name in sentence case ("Made for the darkness."), no space after the full stop
("Deadly Embrace.The Smiler drains…"), the limit written into the name ("Legendary Resistance 1 per day:"), 2014 wording
in the 2024 layout, and damage with no average ("Hit: 1d4+4 piercing damage"). The text patterns miss most of these.

**Two things this shows.**

1. **"Read in full" is not true here.** The parser says it when the top of the block read, though half the abilities
   were lost. The paste screen has to say what it read in counts ("3 traits, 1 action"), as the mockup draws it, so the
   GM can see a loss; and it should not say "in full" on the strength of the top of the block alone.
2. **The page's own formatting marks the names.** When text is copied from a web page, the browser puts a formatted
   copy on the clipboard beside the plain one, and in it an ability's name is bold. Reading the names from that, where
   a paste carries it, would recover the abilities on 12 of these 14 without one new text pattern. On the one page
   whose author did not bold the names, the text patterns did better, so they stay as the fallback. This is reading
   what the page declares, not guessing from wording. The count of bold paragraphs was checked by eye on three of the
   14 pages; the rest are taken on that proxy.

Damage with no average is now seen in two places (Roll20, and hand-typed homebrew). Working the average out from the
dice is arithmetic on a fixed notation; it is worth doing in the first pass after all. Where a row still cannot be
priced, the editor already offers "Say what it counts as".

**Corrected the same day (Fable's audit, `AUDIT-maker-paste-and-stands-apart-2026-12-13.md`):** the table above
overstates the loss. "The abilities the page marks" counted every paragraph opening in bold or italics, and on most
pages one of those is the italic size-and-type line. With the reader as built, run on the pages' own markup, the declared
names add abilities on 11 of 14 pages; they do not make 12 of 14 "right".

## One correction to what was said before

The plan's M0 named "the CR line on a rendered page" as a weak spot (32 of 229 lost it). On the real D&D Beyond page the
CR line reads on **all 328**. That earlier figure came from a test file split wrongly, as its own report suspected. It
is not a gap.

Where damage per round differed from our data on D&D Beyond 2024 (34 blocks), the ones looked at were the site's text
differing from the SRD (the Axe Beak's beak is 1d8 there and 1d6 in the SRD) or the renamed spells of item 7, not the
parser misreading.

## Recommended for the first pass (patterns only), in order

1. 2014 spell lists stay inside the Spellcasting row (item 1).
2. Homebrewery markdown reads (item 3).
3. Labels in any case (item 2), and a name in capitals offered in ordinary case (item 4).
4. A closed list of the SRD's renamed spells, so the check prices them (item 7): print names, a closed fact.
5. The single-row misses (item 8) and the lost legendary action.

6. From the homebrew sample: read ability names from the pasted formatting where there is any; say what was read in
   counts, and never "in full" from the top of the block alone; and price damage written as dice with no average (a
   change to the damage read, so it needs Kenji's word).

**For Kenji to decide:** open5e's layout (item 6 of the misses) is a larger piece of work; it can wait for real pastes
to show how often it comes up.

**Two things only Kenji can supply:** a block copied from 5e.tools, and one copied from a PDF, pasted as they land.
