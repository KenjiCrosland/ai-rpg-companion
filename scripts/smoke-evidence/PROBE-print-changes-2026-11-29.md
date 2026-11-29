# Probe: which of a printed monster's own rows do the GM's words change?

Fable, 29 November 2026. Evidence for `plans/HANDOFF-typed-changes-to-print-2026-11-29.md`.
Script: `scripts/probe-print-changes.mjs`. Nothing in `src/` was changed to run this.

## The question

The owner's ruling of 25 November: a typed change to a printed monster rewrites print's own row,
and "instead of" removes it. Two sheets on the GM forty show it failing today:

- s17, `Young Black Dragon | undead, breath is necrotic` ships print's Acid Breath.
- s13, `giant spider that spits fire instead of webs` ships print's Web and Web Walker.

Both need one judgement the engine cannot make from words: which printed row the GM means, and
what happens to it. Three ways of getting that judgement were measured.

## 1. The question the engine already asks: 0 of 9

The naming call already has a `lacks` field, and its prompt says in so many words that
`"never X" and "instead of X" take X away`. On the spider it answered `lacks: []` on the tape and
on 8 of 8 fresh rolls of the same recorded prompt. The one sheet where it works, the canary Hydra
("whose stumps smoke instead of regrowing"), is the prompt's own example sentence.

## 2. A new field on the naming call: the damage type is right, removals are not safe

A `print_changes` field was added to the recorded naming prompt of each of the 23 printed-monster
sheets, listing print's row names, and each was rolled three times (69 rolls).

- Dragon: Acid Breath to Necrotic on 3 of 3.
- Spider: Web removed on 2 of 3.
- On 7 of the 21 sheets where the GM typed no such change, a roll removed print's rows, with a
  quote that was the GM's own words: Ogre in full plate lost Greatclub and Javelin (2 of 3),
  skeleton with a greatsword lost Shortsword and Shortbow (3 of 3), the stone giant exile lost all
  three of its rows on "speaks only Giant" (1 of 3), the Cat (2 of 3), the Mimic, the Wyvern and
  the Hydra (1 of 3 each).

A 19,000-character prompt that asks twenty things answers this one loosely.

## 3. A small call of its own: passes

One short prompt (about 1,100 characters): the GM's words, the printed monster's name, and its row
names with the damage each deals. No example in the prompt. 45 inputs, three rolls each, 135
rolls, one of which returned an empty body.

### The prompt, as sent for the spider

```
A game master asked for a printed D&D monster with a change of their own. Decide which of the printed monster's OWN abilities their words change. You are not designing anything.

THE PRINTED MONSTER: Giant Spider
ITS ABILITIES:
- Spider Climb (trait)
- Web Walker (trait)
- Bite (attack; deals Piercing and Poison)
- Web (action)

THE GM TYPED — the only text a "quote" may draw on: "giant spider that spits fire instead of webs"

Answer with JSON only:
{"changes": [{"row": "<one ability name from the list above, exactly>", "change": "<remove | damage_type>", "to": "<the new damage type when change is damage_type, otherwise \"\">", "quote": "<the GM's OWN WORDS that say so, a short phrase>"}]}

- remove: the GM's words say the creature does NOT have this ability, or does something else INSTEAD of it. A new weapon, a new trick, armour, a new size, a new look, a history or a mood removes nothing.
- damage_type: the GM's words give THIS ability a different damage type than the one listed.
- The quote must itself say the change. If you cannot quote words that take the ability away or name its new damage type, it is not a change.
- A GM who only ADDS something changes nothing here. Most do: answer {"changes": []} unless the words plainly say so.
```

### What the checks kept, per roll

A change is kept only if: the row is one of print's, the change is `remove` or `damage_type`, the
quote is the GM's own words, a removal's quote passes the engine's existing "these words take
something away" receipt (`LACKS_RECEIPT`, unchanged), and a damage type is named in the quote and
lands on a row that deals exactly one energy type.

| Sheet | Typed | Roll 1 | Roll 2 | Roll 3 |
|---|---|---|---|---|
| G13 Giant Spider | giant spider that spits fire instead of webs | remove Web | remove Web | remove Web |
| G17 Young Black Dragon | Young Black Dragon — undead, breath is necrotic | Necrotic on Acid Breath | Necrotic on Acid Breath | Necrotic on Acid Breath |
| C07 Hydra | Hydra — whose stumps smoke instead of regrowing | remove Multiple Heads | remove Multiple Heads | remove Multiple Heads |
| H01 Troll | a troll that cannot regenerate | remove Regeneration | remove Regeneration | remove Regeneration |
| H02 Basilisk | basilisk with no petrifying gaze, just a venomous bite | remove Petrifying Gaze | remove Petrifying Gaze | remove Petrifying Gaze |
| H03 Ettercap | ettercap that throws rocks instead of spinning webs | remove Web Strand | remove Web Strand, remove Reel | remove Web Strand, remove Reel |
| H04 Wolf | a wolf that hunts alone, no pack tactics | remove Pack Tactics | remove Pack Tactics | remove Pack Tactics |
| H06 Young Red Dragon | young red dragon that has lost its fire breath | remove Fire Breath | remove Fire Breath | remove Fire Breath |
| H07 Young White Dragon | young white dragon whose breath is lightning | Lightning on Cold Breath | Lightning on Cold Breath | Lightning on Cold Breath |
| H08 Hell Hound | hell hound that breathes acid | Acid on Fire Breath | Acid on Fire Breath | Acid on Fire Breath |
| H09 Giant Scorpion | giant scorpion with a necrotic sting | Necrotic on Sting | Necrotic on Sting | Necrotic on Sting |
| H10 Winter Wolf | winter wolf, but its breath is fire | Fire on Cold Breath | Fire on Cold Breath | Fire on Cold Breath |
| H05 Ghoul | ghoul whose claws do not paralyze | nothing (refused: none on Claw — to not a damage type) | remove Claw | nothing |
| H21 Medusa | a blind medusa who hunts by sound | remove Petrifying Gaze | remove Petrifying Gaze | nothing |
| H22 Rust Monster | rust monster that eats bone, not metal | nothing | remove Destroy Metal | remove Destroy Metal |
| H17 Wyvern | wyvern that spits a glob of tar | nothing | nothing | nothing (refused: remove Sting — quote takes nothing away) |
| H18 Mummy | mummy wrapped in burning bandages | (empty answer) | nothing | nothing (refused: Fire on Rotting Fist — quote does not name the type) |

The other 28 inputs returned nothing on every roll (84 rolls): C01 Dire Wolf, C03 Owlbear, C04 Ghost, C05 Air Elemental, C09 Stone Golem, C11 Vampire, C13 Purple Worm, C15 Adult Red Dragon, C17 Pit Fiend, C18 Lich, C32 Stone Giant, C38 Skeleton, G12 Ogre, G14 Mimic, G16 Gelatinous Cube, G22 Cat, G25 Troll, G30 Wyvern, G34 Skeleton, G39 Giant Toad, H11 Ogre, H12 Owlbear, H13 Gargoyle, H14 Vampire Spawn, H15 Griffon, H16 Troll, H19 Hill Giant, H20 Black Pudding.

`G` is the GM forty, `C` the canary forty, `H` a held-out line written for this probe.

### Reading it

- **A typed damage type: 15 of 15.** Dragon (3), white dragon to lightning (3), hell hound to acid
  (3), scorpion's sting to necrotic (3), winter wolf to fire (3).
- **A typed removal of a trait or a save action: 18 of 18.** Spider's Web, Troll's Regeneration,
  Basilisk's Petrifying Gaze, Ettercap's Web Strand, Wolf's Pack Tactics, the red dragon's Fire
  Breath.
- **Nothing typed: 0 kept changes in 89 answered rolls across 30 inputs.** That is 20 real sheets
  from the two forties and 10 held-out lines, five of them written with "never", "cannot", "not",
  "lost" and "no" in them. Twice the checks refused a wrong answer (the Wyvern, the Mummy).
- **Two faults, and each needs a guard in the build:**
  - *The Hydra lost Multiple Heads on 3 of 3.* The GM took away the regrowing, which is one
    sentence inside that trait. The engine's existing absence path already handles this sheet
    correctly. The guard: a change whose quote the `lacks` answer already claims is left to it.
  - *The Ghoul lost its Claw on 1 of 3* for "claws do not paralyze". The engine cannot remove a
    rider from an attack. The guard: a removal never takes an attack row. All 18 correct removals
    above were traits, save actions or bonus actions, so the guard costs none of them.
- **Two judgement calls the model made that I would let stand:** a blind medusa loses Petrifying
  Gaze (2 of 3), and a rust monster that eats bone loses Destroy Metal (2 of 3).
- **What it does not do:** it never named the spider's Web Walker, and it named the Ettercap's
  Reel (which only works on a creature caught by Web Strand) on 2 of 3. A row left pointing at a
  removed row is the build's job to tidy, not the call's.

An earlier run of this probe had two faults of mine, fixed before the table above: it refused
"necrotic" for not being capitalised, and it told the model the Web row deals Fire and Psychic
damage, which it read off the web's own vulnerability line.
