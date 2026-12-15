# Order: three notes from Kenji on the row forms

**For:** Opus, building. **From:** Fable, 15 December 2026. **Kenji**, looking at the running page. Small.
**Not committed; commit on Kenji's word.**

## 1. The dropdown arrows in the row forms sit on the border

Kenji: "carets for the save menu are a little too close to the edge, needs a touch of padding." The save form
(`SaveForm.vue`, `.sv-form__select`) and the "use an attack" form (`UseAttackForm.vue`, `.ua-form__select`) use
plain browser dropdowns, so the arrow is the browser's, hard against the right edge.

**Build:** every dropdown in a row form looks like the design system's `ParSelect` (the editor's CR dropdown): the
same arrow, the same space to its right. Use `ParSelect` itself where that is simple; otherwise its styling. Check
the attack form and the spell form too. Test (regular suite): in each row form, the arrow of each dropdown is at
least 10 px inside the right edge at 1440 and at 400 wide. If the arrow is a background image, read its position;
do not test a class name.

## 2. A Multiattack that swaps an attack for a spell names the spell

Kenji: "usually the multiattack replacement is limited to a specific spell like it can replace one attack with acid
splash or faerie fire."

**Print** (`srd52-monsters.json`, 177 Multiattack rows): 20 swap an attack for spellcasting. 19 name the spell ("It
can replace one attack with a use of Spellcasting to cast *Acid Arrow* (level 3 version)."); one does not (the Oni:
"…with a use of Spellcasting."). The Dryad adds one rather than swapping ("…and it can use Spellcasting to cast
*Charm Monster*."). Nine dragons give two choices ("a use of (A) Sleep Breath or (B) Spellcasting to cast
*Scorching Ray*").

**Today** the form's "replace one attack with" and "also uses" pick a row, and write "a use of Spellcasting" with no
spell. Read back, "Spellcasting to cast *X*" is not a row on the sheet, so a pasted dragon's Multiattack is unread
and becomes hand-typed text (`row-fields.mjs:564`, "or a spell named in it").

**Build:**

- When the row picked for "replace one attack with" or "also uses" is the sheet's Spellcasting row, a second control
  appears: **to cast**. It offers the spells of that block (its fields' groups when the block was made in the spell
  form; for a block that is plain text, the GM types the spell), and "any spell" for the Oni's wording. The default
  is "any spell", so a Multiattack saved today reads and writes as it does now.
- The sentence is print's: "It can replace one attack with a use of Spellcasting to cast *Acid Arrow*." Anything the
  GM types after the spell's name ("(level 3 version)") is kept as typed.
- The reader takes the same sentence back into the fields, in both places.
- **Measure first and report:** of the 177 SRD Multiattack rows, how many the form reads today and how many after.
  The nine two-choice dragons are not in this order; say how they read.

Tests: unit, the three print sentences above written and read back (Adult Black Dragon, the Oni, the Dryad); a
Multiattack with no spell named unchanged. e2e (regular suite): a caster template, "replace one attack with"
Spellcasting, "to cast" a spell of its block, saved, reloaded: the stored sentence names the spell and the form
reopens with it picked. Mutation proofs: the writer's spell taken out, red; the reader's, red. Both replays (the
row writer is the generator's).

## 3. A legendary action may take the name of the attack it uses

Kenji: "we can't name legendary attacks that use existing attacks? so if I want to use 'sabre' I can't name it
sabre?"

**Today** `useAttackProblem` (`legendary-edit.mjs:36`) refuses any name another row of the sheet has. Print: the
2014 SRD names 4 of 93 legendary actions after an action of the same sheet (the Lich's Paralyzing Touch, the
Vampire's Unarmed Strike, the Kraken's Lightning Storm, the Unicorn's Hooves); the 2024 SRD none of 82.

**Measured harmless** (a brute template at CR 20, a legendary action renamed to its attack's name in its name box,
which the editor already allows): the balance check reads the same damage and raises no finding, no linter rule
fires, the Multiattack still reads, and a CR change writes it correctly.

**Build:** the form refuses a name only when another row of the **same section** has it. The save form's legendary
path takes the same rule if it has the same check. Tests: unit, "Sabre" using the Sabre is accepted and a second
"Sabre" among the legendary actions is refused; e2e (regular suite), a legendary action named after its attack,
saved, reloaded, both rows there and the Multiattack unchanged. Mutation proof.

## What comes back

A short report: the three items, the 177-row count before and after, tests and proofs; jest, the mocked e2e line,
the gate's line, both replays.
