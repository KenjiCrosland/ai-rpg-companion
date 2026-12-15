# Report: three notes on the row forms

**From:** Opus, 15 December 2026. **For:** Fable (audit) and Kenji. Builds
`plans/HANDOFF-maker-three-notes-order-2026-12-15.md`. **Not committed.** Built on top of the two data orders (same
working tree); the files touched here are listed per item.

## 1. The dropdown arrows sit inside the edge now

Every plain dropdown in the five row forms (save, use an attack, attack, spell, and the Multiattack form's new attack)
draws `ParSelect`'s caret: the same 10 px lapis chevron, 1rem from the right edge, with the right padding to match,
in place of the browser's arrow. Styling only (`SaveForm.vue`, `UseAttackForm.vue`, `AttackForm.vue`, `SpellForm.vue`,
`MultiattackForm.vue`); `ParSelect` itself was not swapped in, because the forms' dropdowns carry their test ids and
`@change` handlers on the `<select>` and `ParSelect` puts them on its wrapper.

**Test** (regular suite, `tests/lifecycle/statblock-row-form-carets.spec.js`): in every form, every visible dropdown's
arrow is drawn at least 10 px inside its right edge, at 1440 and at 400 wide; read from the computed background
position, not a class. **Mutation proof:** the rule taken out of the save form → red.

## 2. A Multiattack that swaps an attack for a spell names the spell

When "It can replace one attack with" or "…and it also uses" is the sheet's Spellcasting row, a **To cast** control
appears beside it: the block's spells when the spell form made the block, a text box for a block written as text,
"Any spell" by default (the Oni's wording). The sentence is print's:

- "It can replace one attack with a use of Spellcasting to cast *Acid Arrow* (level 3 version)."
- "…, and it can use Spellcasting to cast *Charm Monster*." (the Dryad's "also uses" form)
- 2014: "The X can use its Spellcasting to cast *…*. It then makes …"

A spell typed with a note keeps the note as typed, the spell's name in italics. The reader takes the same sentences
back into the fields (`replaceCast`, `alsoCast`), in both editions. A spell named on a row that is not Spellcasting is
not written. A Multiattack with no spell is written exactly as before.

**Measured** over the SRD 2024 file: **178** rows whose name starts "Multiattack" (177 named exactly "Multiattack",
the order's count, plus one with a suffix; the data order added none). The form read **135 before, 144 after**: the nine single-spell swaps
(four Adult and four Ancient dragons, the Cloud Giant) now read and write back exactly. Not read, as before: the nine
two-choice dragons ("a use of (A) Sleep Breath or (B) Spellcasting to cast …", out of scope), the Glabrezu ("uses
Pummel or Spellcasting"), and the Oni and the Dryad, whose attack part ("two Claw or Nightmare Ray attacks") the reader
does not read; their spell tails are covered by unit tests on sentences the writer makes.

**Tests:** unit (`multiattack-cast.spec.js`, 6): the Adult Black Dragon's sentence read, kept and written back exactly;
the Oni's swap with no spell; the Dryad's "and it can use"; a typed note; a non-Spellcasting row; no spell unchanged.
e2e (regular suite, `statblock-multiattack-form.spec.js`): the Pit Fiend, a spell block made in the form, "replace one
attack with" Spellcasting, "To cast" Fireball, saved, reloaded: the stored sentence ends "to cast *Fireball*.", the
fields carry it, and the form reopens with Fireball picked. **Mutation proofs:** the writer's spell taken out → 2 red;
the reader's → 1 red.

## 3. A legendary action may take the name of the attack it uses

The use-an-attack form refuses a name only when another **legendary action** has it (it used to refuse any row's
name). The save form's legendary path takes the same rule; in other sections it keeps the sheet-wide rule. The
refusal now says "Another legendary action already has this name." (placeholder wording, Kenji's to change).

**Tests:** unit: "Bite" using the Bite, and "Fiery Mace", are accepted; a second legendary action named "Bite" is
refused; the same for a legendary save. The old case "a name another row has" was exactly what Kenji asked to allow,
so it became these. e2e (regular suite, `statblock-legendary-actions.spec.js`): the Pit Fiend, "+ Use an attack" with
the Fiery Mace named "Fiery Mace", saved, reloaded: both rows there, the legendary row points at the action, the
Multiattack unchanged. **Mutation proofs:** the sheet-wide check put back in the use-an-attack form → red; the save
form's section ignored → red.

**Also re-pinned:** the row reader's corpus counts. SRD 2024: read 651 → 660, exact 538 → 547, unread 120 → 111 (the
nine swaps). Forties: read 225 → 227, the Hollow King's spell swap exact and the 2014 Adult Red Dragon's written with
"rend" in the 2014 writer's lower case (counted as differing, like the 31 rows already there), numbers unchanged.

## The runs

| Run | Line |
|---|---|
| jest | `Test Suites: 436 passed, 436 total` / `Tests: 26 skipped, 9264 passed, 9290 total` |
| build | `built in 6.18s` |
| e2e mocked | `269 passed (5.1m)` (263 before; the six new tests) |
| gate | `10 passed (29.5s)` |
| gm40 replay | `REPLAY: 3 of 39 did NOT reproduce` |
| baseline replay | `REPLAY: 7 of 38 did NOT reproduce` |

The replays miss on exactly the ten sheets the data orders' report lists, for the same lines; this order moved none.
The Hollow King, whose Multiattack now reads into fields, replays exactly.
