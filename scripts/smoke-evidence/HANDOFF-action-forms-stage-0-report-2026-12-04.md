# Report: action forms, stage 0, the ground (Opus, 4 December)

Work order: `plans/HANDOFF-action-forms-stage-0-2026-12-04.md` (retired with this report; git keeps it). Measurement:
`scripts/smoke-evidence/MEASURE-action-forms-roundtrip-2026-12-04.md` (script: `scripts/measure-action-forms-roundtrip.mjs`).

**Built. No stop rule tripped.** No screen changes. The forms can say what print says for most attacks, 2024 saves
and Multiattacks, and every number survives the round trip. Section 5 is the list the owner and Fable decide stage
1 on.

## 1. Headline

- **No number changes, anywhere.** 1,416 rows read across SRD 2024, SRD 2014 and the 80 recorded sheets: every
  number in the written sentence equals the original's. Every one of them can also be written in the other
  edition's wording with the same numbers.
- **Most of print comes back exactly.**

  | | Attacks | Multiattacks | Saves |
  |---|---|---|---|
  | SRD 2024 | 376 of 411 exact | 135 of 178 exact | 111 of 153 the same but for print's double space after *Failure:* |
  | SRD 2014 | 431 of 507 exact | 87 of 144 exact | none read (see section 5) |

- **The Multiattack reads right.** With fields, a Multiattack is priced by its lines. The 2024 Balor reads 78 (49
  before), and exactly 22 SRD 2024 monsters change, the number the order expected.
- **The fields also fix three smaller gaps in today's sentence read** (section 4): flat damage ("1 Piercing damage")
  read as 0, print's minus sign ("1d4 − 1") read as 0, and 2014 legendary attacks ("makes a tail attack") not
  counted.
- **Nothing on any page changes yet.** No saved sheet has fields; both forties replay exactly.

## 2. What was built

**Two modules in `format-2024/`.**

- `row-numbers.mjs` imports nothing. It turns fields plus the sheet (scores, proficiency bonus) into numbers: the
  attack bonus, each damage line's average, a save's DC and whether it is an area. The writer and the balance check
  both read numbers from here, so they cannot disagree.
- `row-fields.mjs` holds the rest:
  - **Ids.** `ensureRowIds` gives each row an id like `r7`, unique on its sheet. It never changes, a second call
    changes nothing, and `row_seq` on the sheet keeps the next number so a deleted row's id is never given again.
  - **Shapes.** Attack, save, Multiattack, and the legendary "use an attack", with the closed lists: abilities,
    damage types, conditions, area shapes.
  - **Writer.** `writeRow` turns fields plus the sheet into print's sentence, in 2024 or 2014 wording.
  - **Reader.** `readRow` turns print's sentence into fields, or reports the reason it did not read it.
  - **`readSheet`** gives a sheet ids and fields together.

**Where the reader stops instead of guessing.** It reads print's closed forms. Free text goes into `also` word for
word, and only where the printed order allows. It does **not** read a row when:

- damage dice are left in its free text, other than a conditional "plus N … if …" rider, which the damage read
  leaves out today too;
- the attack has an alternative damage ("or N if used with two hands", "—or N … if the swarm is Bloodied—");
- the sentence is not one of the forms.

The first measurement showed why this matters: the Half-Dragon's chosen-type damage and the Stirge's drain were
silently dropping out of the round. Now those rows stay unread and keep today's price.

**The check reads fields first.**

- `attackRowsOf`, `novasOf`, the Multiattack and the legendary option (`reskin/damage-read.mjs`), the attack bonus
  and save DC readers (`lint.mjs`), and the page's per-row parts (`spell-damage.mjs`) take a row's numbers from its
  fields when it has them.
- A row without fields is read exactly as before.
- With fields, a Multiattack names each attack with its own amount on the page, and those amounts still add up to
  the round (the section 0 law).

**The legacy conversions** carry `id`, `fields`, `cost`, `once` and `trigger` on each row, and `row_seq` on the
sheet, both ways, as they already carried `ability`.

**Additions to the order's field shapes** (allowed by stop rule 4: none adds or removes a control a later form
would show):

- **Attack, 2014 only:** `weapon` ('weapon' or 'spell') and `target` ("one target", "one creature"), which 2014
  print states and 2024 does not.
- **Save:** `failureAlso` (free text after the failure's damage) and `success` (a success that is not "half
  damage"). The order had one `also`; print has free text in both places.
- **Save `who`:** `tail`, the words after the area or range ("originating from the dragon", "that has the Prone
  condition").
- **Area sizes:** `radius`, `width` and `height` for spheres, lines and cylinders.
- **2024 replace:** "It can replace one attack with a Bite attack" and "…with a use of X" are both written from the
  one `replace` field, by whether the row is an attack.

## 3. Part F: the measurement (section 8 of the order)

### 3.1 The round trip

| Source | Kind | Rows | Exact | Same but for markup or spacing | Differs | Not read |
|---|---|---|---|---|---|---|
| SRD 2024 | attack | 411 | 376 (91%) | 0 | 0 | 35 (9%) |
| SRD 2024 | save | 153 | 0 | 111 (73%) | 2 (1%) | 40 (26%) |
| SRD 2024 | multiattack | 178 | 135 (76%) | 0 | 0 | 43 (24%) |
| SRD 2024 | use-attack | 27 | 25 (93%) | 0 | 0 | 2 (7%) |
| SRD 2014 | attack | 507 | 431 (85%) | 19 (4%) | 0 | 57 (11%) |
| SRD 2014 | save | 168 | 0 | 0 | 0 | 168 (100%) |
| SRD 2014 | multiattack | 144 | 87 (60%) | 0 | 0 | 57 (40%) |
| SRD 2014 | use-attack | 24 | 20 (83%) | 0 | 3 (13%) | 1 (4%) |
| Forties | attack | 119 | 68 (57%) | 45 (38%) | 0 | 6 (5%) |
| Forties | save | 72 | 27 (38%) | 9 (13%) | 2 (3%) | 34 (47%) |
| Forties | multiattack | 76 | 41 (54%) | 0 | 9 (12%) | 26 (34%) |
| Forties | use-attack | 6 | 4 (67%) | 0 | 2 (33%) | 0 |

"Same but for markup or spacing" ignored exactly three things:

- **SRD 2024's two spaces after *Failure:* and *Success:*** (111 saves);
- **asterisks:** our 2014 sheets have none, and SRD 2014 has a "Melee or *Ranged Weapon Attack:**" typo;
- **the minus sign's glyph.**

**Everything that "differs" is wording, never a number (18 rows):**

- 2014 print says both "makes one tail attack" and "makes a tail attack"; the writer writes "a".
- Our 2014 sheets keep 2024's capitalised attack names ("makes three Cleaver attacks"); 2014 print lowercases them.
- Our engine writes "Half damage only." on a save whose failure is damage alone; print writes "Half damage." there.
- The engine writes "Flail or Longbow or Free Bite"; the writer writes "Flail, Longbow, or Free Bite".
- Print's own typo "an 60-foot" on two copper dragons; the writer writes "a".

### 3.2 The numbers

**Zero differences.** Every number in every written sentence equals the original's, in its own edition and the other.

### 3.3 The check, before and after

All 736 sheets, with fields on every row that reads. Attack bonus and save DC never change. Damage per round
changes on 122 sheets, every one with a named cause, read off the damage read's own parts before and after:

| Source | Cause | Sheets |
|---|---|---|
| SRD 2024 | the Multiattack priced by its lines | 22 |
| SRD 2024 | flat damage ("1 Piercing damage") the sentence read skips | 17 |
| SRD 2014 | the Multiattack priced by its lines | 38 |
| SRD 2014 | the Multiattack priced by its lines + the legendary option | 20 |
| SRD 2014 | flat damage the sentence read skips | 14 |
| SRD 2014 | print's minus sign ("1d4 − 1") the sentence read skips | 5 |
| SRD 2014 | the legendary option ("makes a tail attack") | 3 |
| Forties | the Multiattack priced by its lines (+ the legendary option on one) | 3 |

The order expected about 86 Multiattack changes in 2014. 58 change, because 57 of the 144 2014 Multiattacks are not
read (section 5).

**Hand-checked against the printed blocks:**

| Monster | Printed | Field read | Sentence read |
|---|---|---|---|
| 2024 Balor | one Flame Whip (18 + 17) + one Lightning Blade (21 + 22) = 78 | **78** | 49 |
| 2024 Pit Fiend | Bite 18 + 2 × Claw 26 + Mace (22 + 21) = 113 | **113** | 43 |
| 2014 Otyugh | Bite 12 + 2 × Tentacle (7 + 4) = 34 | **34** | 36 |
| 2014 Aboleth | 3 × Tentacle 12 = 36, plus Tail Swipe 15 three times = 45 | **81** | 66 |
| 2014 Adult Red Dragon | Bite 26 + 2 × Claw 15 + Tail Attack 17 three times = a 107 round; breath round 63 × 2 + 51 = 177; (177 + 107 + 107) ÷ 3 | **130** | 109 |

The 2014 Pit Fiend reads 120: Bite 43 + Claw 17 + Mace 36 + Tail 24. Its Bite is not read, because its free text
holds "21 (6d6) poison damage at the start of each of its turns". It keeps today's price, 22 + 21.

### 3.4 What a form cannot say

The reasons a row was not read, largest first, with print examples (full list in the measurement):

| Rows | What | Example |
|---|---|---|
| 168 SRD 2014 + 25 forties | **A 2014 save.** Print writes the area in a free-written lead: "The dragon exhales fire in a 60-foot cone. Each creature in that area must…" | Frightful Presence, every breath |
| 45 SRD 2014 + 23 forties | **A 2014 Multiattack** in another form: "makes two melee attacks", "only one of which can be…", "Or the captain makes…" | Animated Armor, Bandit Captain |
| 38 SRD 2014 + 20 SRD 2024 + 5 forties | **Damage in an attack's free text:** a save rider's damage, ongoing damage, a chosen type | the Aboleth's Tentacle, the Stirge |
| 35 SRD 2024 + 7 forties | **A save's target** outside the forms: "each creature that isn't currently affected by this breath in…", "the target" | Weakening Breath, Whirlwind |
| 19 SRD 2024 + 3 forties | **"It can replace one attack with a use of Spellcasting to cast *Scorching Ray*"** | the adult and ancient dragons |
| 19 SRD 2014 + 10 SRD 2024 + 1 forty | **An alternative damage:** versatile weapons, a swarm while Bloodied | the Azer's Warhammer, the Chimera's Bite |
| 16 SRD 2024 + 12 SRD 2014 | **A Multiattack part** that is not "N X attacks" for a row on the sheet | Barbed Devil, Behir (2014) |
| 6 SRD 2024 | **"…and uses X"** where X is not a row (a trait, or a spell) | Aboleth, Doppelganger |

The first row is the largest gap. A 2014 save can be **written** from fields in 2014's own idiom (section 3.2: every
2024 save writes in 2014 wording with the same numbers), but 2014 print can never be **read** into fields without
reading a free-written lead. The reader does read the forms our own 2014 writer uses (4 forty rows).

## 4. Found on the way

- **The sentence read skips three things the fields count:**
  - flat damage: 31 published creatures read 0 or under, among them the Cat, the Rat and the Cultist's "plus 1
    Necrotic damage";
  - print's 2014 minus sign "−" (U+2212): 5 creatures, among them the Baboon's "1 (1d4 − 1)";
  - 2014 legendary attacks written in lower case ("makes a tail attack"): 23 monsters, the adult and ancient dragons
    among them.

  None of these is fixed for rows without fields. That would be widening a sentence pattern, and the fields are the
  fix.
- **The Aboleth's "Psychic Drain" costs 2** in its text ("(Costs 2 Actions). One creature…"), not its name, so the
  legendary read prices it at cost 1. That is today's read, unchanged.
- **Cross-edition read-back:** a 2024 save written in 2014's longer form ("…must make a DC 16 Wisdom saving throw. On
  a failed save, the target…") is not read back by the 2014 reader (228 rows). Same-edition read-back is complete.
  Stage 1 writes the other edition from fields and never needs to read it back, so this is information, not a gap.

## 5. For the owner and Fable: what stage 1 needs decided

1. **2014 attack names:** print lowercases them ("makes two claw attacks"); our 2014 sheets keep capitals. Which
   should a 2014 sheet print? The writer follows print now.
2. **"Half damage." or "Half damage only."** for a save with only damage: print says the first, our engine the
   second. The writer follows print.
3. **"Replace one attack with a use of Spellcasting to cast X"** (19 dragons, 3 forties): a spell picked in the
   Multiattack's replace. This needs the spell list (stage 4) or a free text after the row's name.
4. **2014 saves can be written but not read from print.** The writer follows the 2014 idiom; whether the 2014 card
   should show a save written from fields in that idiom, or keep the GM's sentence until they open the form, is a
   page question.
5. **Alternative damage** ("or 9 if used with two hands", "while Bloodied"): 30 published rows. The proposal said
   "later, if wanted". It is the next most common thing a form cannot say.

## 6. Tests

`format-2024/__tests__/row-fields.spec.js`, 42 tests:

1. **Pinned rows:** 10 SRD 2024 rows exact, 6 SRD 2024 saves exact but for print's double spaces, and 10 SRD 2014
   rows exact. Between them they cover two damage lines, a grapple, ranged, melee-or-ranged, flat damage, a spell
   attack, "one creature", a choice line, "and uses", "replace one attack with", three and four parts, a cone, a
   line, an emanation, one creature it can see, damage and a condition, once a round, and "makes a tail attack".
2. **The corpus law** on all three sources:
   - no read row changes a number, in its own edition or the other;
   - every written sentence reads back to the same fields;
   - the counts of section 3.1 are pinned.
3. **Fields win:** an attack's bonus and damage, a save's DC and damage, and a legendary row's count all follow the
   fields when the text says otherwise.
4. **The Multiattack by lines:**
   - one Bite and two Claws prices as Bite + 2 × Claw;
   - a choice prices as its count times the best attack;
   - a rename changes the sentence and not the price;
   - on the page, each attack has its own amount and the amounts add up to the round.
5. **Ids:**
   - unique, and unchanged by a second call or a rename;
   - the newest row's id is not given again after it is deleted;
   - a copied row gets its own id;
   - ids, fields and legendary keys survive both legacy conversions.
6. **Ids alone change no figure** on any SRD 2024 monster or recorded sheet. The balance check's calibration pins
   hold the published figures of rows without fields; they are unchanged.

**Mutation proofs: twelve, each red in the test that names it.** The writer joining damage wrongly; a rounded
average; the check ignoring attack fields; the bonus reader ignoring fields; no pricing by lines; "once" ignored;
ids reusing a deleted number; ids not unique on a copy; fields lost in the conversion; a row with an id but no
fields read differently; a condition read back wrongly; damage left in free text read anyway. The two id tests were
too weak on the first try (both mutations stayed green); they were rewritten and now go red.

## 7. How it was judged

- Unit suite (`src/tools/statblock-generator src/util src/components src/parchment`): 336 suites, 6,722 passed, 26
  skipped, none failed.
- `npm run build`: clean.
- `npm run test:e2e:mocked` and both forty replays: section 8.

## 8. Replays and end-to-end

- `npm run test:e2e:mocked`: 124 passed.
- **Both forties replay exactly:** GM 39 of 39, canary 38 of 38, with the same skips as before (1 and 2 not
  replayable). Generation reads the changed damage and lint readers, and no generated row has fields, so nothing
  moved.

## 9. Fable's read (4 December)

Sound, and committed. I read the diff to the four existing files and ran the new spec with the two page laws it
touches (`row-places`, `balance-check`): 99 of 99. I did not re-run the full suite or the replays.

Two things stage 1 must carry:

1. **`inlineOf` holds a verb list** (`makes|uses|can|moves|casts|…`) to find a published monster's name-in-sentence
   when the sheet records none. That is right for the measurement: the SRD has no `inline`. It must not become how
   the product names a saved sheet that lacks one. Under the house rule the default there is the conservative one
   ("the creature", so rows whose subject differs stay unread), or the GM is asked. Stage 1's order will say which.
2. **A Multiattack line whose attack is gone is skipped without a word**, so the round reads lower. Stage 1 owns
   this: deleting an attack a routine uses asks first and takes the line out (proposal, section 5).

The measurement answers the go/no-go: **go.** Attack and Multiattack forms hold print well enough to build on, and
no number moves. The list in section 5 is the owner's to rule on before the Multiattack form is ordered.
