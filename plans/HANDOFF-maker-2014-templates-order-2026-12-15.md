# Order: creature templates in 2014 rules, with no AI

**For:** Opus, building. **From:** Fable, 15 December 2026. **Kenji**, checking by hand: "Why do we have 2014 for
blank but not templates?" and "the solution is we premake our 2014 templates?" Yes. **Not committed; commit on
Kenji's word.**

## Why it is missing

My order of 13 December cut it ("Templates are 2024 rules only in this build… Do not convert (converting spends a
generation today)", and "2014 template sheets" in its out-of-scope list). The only way to turn a 2024 sheet into
2014 wording then was the generator's conversion, which is a model call, and the maker makes none. A blank sheet
has no rows to reword, which is why it got both editions for free.

## What I measured (all 24 cards at CR 1, 5, 12 and 20: 96 sheets, 94 distinct rows)

| How the 2014 sheet is made | What the 2014 check says of its wording |
|---|---|
| The 2014 shape only (`toLegacyModel`) | 550 findings: "*Melee Attack Roll:*", "has the Grappled condition", "Failure:", "Emanation" on every sheet |
| Plus the generator's own no-model grammar pass on each row (`to2014Grammar`, `multiattack2014`) | 41 findings, on **14 rows** (below) |

The pass is the code every generated 2014 sheet already goes through after its model call; here it runs alone.
(Another 149 findings are about row names such as "Melee Attack"; the 2024 templates raise the same ones, and the
GM renames those rows.)

The 14 rows it cannot finish: Swallow, Melee Attack (the grappler's), Hurled Burst, Guard Aura, Aura of Authority,
Sweeping Area Attack, Reel, Attach, Legendary Drag, Legendary Rally, Immovable. Their faults are a capitalised
condition left in a sentence ("While Grappled, the target is restrained"), a condition phrase, or a capitalised
area word.

**And one thing that is not wording.** On 22 of the 96, the balance check reads less damage a round from the 2014
sheet than from the 2024 one (the brute at CR 20: 143, then 110). The 2014 reading stops at the Multiattack and does
not count the area action (Area Nova, Area Breath Attack) that the 2024 reading counts as the best round. A 2014
template must not get a different verdict from its 2024 twin.

## The numbers are 2014's, not the 2024 twin's (corrected the same day, on Kenji's question)

Kenji: "we need to base off of 2014 creature versions yeah?" Yes for the numbers, and the engine already has it:
`scaleDonor(donor, cr, { edition: '2014' })` (`reskin/scale.mjs`) prices a body on 2014's tables, as every generated
2014 monster is. Measured on the 24 cards (medians, 2024 numbers then 2014 numbers):

| CR | Hit points | AC | Attack bonus | Save DC |
|---|---|---|---|---|
| 1 | 30, 26 | 13, 12 | +4, +4 | 11, 11 |
| 5 | 90, 95 | 16, 15 | +6, +6 | 15, 15 |
| 12 | 195, 168 | 17, 16 | +10, +10 | 17, 17 |
| 20 | 330, 300 | 21, 20 | +14, +14 | 21, 21 |

AC differs on all 96, hit points on 93; the attack bonus and the DC on none; the rows are the same rows on all 96.
(Damage follows 2014's table too; not measured here, measure it.) So my first draft of this order was wrong to ask
for "the 2024 twin's" numbers: a 2014 template has the engine's 2014 numbers.

The **rows** are not any printed monster's: they are our own generic rows ("Melee Attack", "Area Nova"), the same in
both editions, so there is no 2014 printing of them to start from; they are reworded. Print agrees the two editions
are the same creatures at heart: of the 285 monsters in both SRDs, all 285 keep their CR and the median hit points
are the same. On-hit conditions are a small matter here: two template attacks impose a condition other than Grappled
on a hit with no save, and print 2014 does that too (23 of its 61 such attacks have no save). `toLegacyModel`
already applies the generator's 2014 gate to those rows (`generate.mjs:1183`); report what it does to the two.

## Build

1. **A 2014 template sheet**, made when the card is opened with 2014 chosen: the body scaled with
   `edition: '2014'`, each row through the generator's grammar pass, then the 2014 shape. No model call, no request.
2. **Premade 2014 text for the rows the pass cannot finish**: a hand-written 2014 sentence beside the row's 2024
   one, in the template data, with the same number slots so it scales with the CR as the 2024 text does. Start with
   the 14 above. **Measure first, at every CR the catalog offers, not four**, and list the rows; write them in SRD
   5.1's idiom (print's words for the same mechanic where the SRD has it; never pasted from a non-SRD book).
3. **The damage reading agrees.** Find why the 2014 check does not count the area action on those 22 (the row's 2014
   wording, or the 2014 reader). Fix whichever is wrong; say which. If it is the reader, it is the generator's too:
   both replays, and say whether any recorded sheet's reading moved.
4. **The forms need almost nothing; the template's own pieces need to know the edition.** The row forms (attack,
   save, Multiattack, spell block, use an attack) already write both editions: the gate's G2 builds a 2014 monster
   with them. What is template-only and was written for 2024, each to check and fix:
   - the blanks panel and the row blanks: a damage type or a condition filled into a 2014 sentence is written as
     2014 writes it ("fire damage", "is frightened"), and "Use for every blank" still finds every place;
   - the signature slot: its figures come from the 2014 check, and its attack and save forms open in 2014;
   - the caster's spell chooser: the Spellcasting row is 2014's sentence, and the spell form takes it;
   - the catalog cards: at 2014 they show the 2014 sheet's numbers.
5. **The first screen.** The rules choice the blank start has applies to the template start: on 2014 the cards show
   the 2014 sheet's numbers, and the note that said templates are 2024 only goes. Same control, same place; nothing
   new to draw.

## Tests

- Unit, every card at every CR, 2014: the 2014 check raises no wording finding (name findings the 2024 sheet also
  raises are set aside, by rule name); AC, hit points, the attack bonus and the save DC are what the engine's 2014
  scaling gives (not the 2024 twin's); the damage a round the 2014 check reads is the damage the scaled body was
  priced at; a fresh sheet's verdict on the 2014 check is the verdict its 2024 twin gets on the 2024 check (in the
  band, or the same side of it); no row keeps a 2024 label. This is the guard: a new card or row that the pass
  cannot finish fails it.
- Unit: a CR change and back on a 2014 template is no change; the fix buttons find nothing to fix on a fresh one.
- e2e (regular suite): the template start on 2014, a card opened: a 2014 sheet in the editor, its blanks filled,
  saved, reloaded; no request to the AI proxy.
- The gate: G6 (the caster) runs on 2014 as well, or a second caster journey does; say which.
- Mutation proofs: the grammar pass taken out, the guard red; one premade row's text taken out, red.

## What comes back

A report with: the rows that needed premade text, each with its 2024 and 2014 sentence side by side for Kenji to
read (he reads these, not the code); what was wrong with the damage reading; the guard's line; jest, the mocked e2e
line, the gate's line, both replays.
