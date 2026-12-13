# Proposal: action rows built from forms (Fable, 3 December)

**Not a work order.** The owner's idea, measured and shaped, with five decisions for him in section 8. Once he
answers, this becomes orders for Opus, one stage at a time.

The owner:

> "I'm thinking more about structuring actions and our action forms in a way that can be readable by our cr rater.
> What do you think about buttons that say (add attack, add multiattack, add save) so we can clamp down forms that can
> be parsed. I suppose there can be a freehand too."

> "I'm interested about how we fit in a multiattack (this will be most complex but can add filler attacks to be edited
> later? Or we create the attacks first and if there's a multiattack it links. The question is where all this goes? a
> modal or drawer? I'm leaning toward modal just because of how big a subform could get."

> "We should probably have a spell picker too." / "Add spell block"

Measurements: `scripts/smoke-evidence/MEASURE-action-forms-2026-12-03.md`.

## 1. Why

The balance check reads sentences. That works for one attack with a count and fails where the sentence has structure:
a Multiattack that mixes attacks is priced wrong on 22 of 178 SRD 2024 monsters and 86 of 146 in 2014. A caster's
spells are named in a paragraph, and 69 of the 99 spells SRD 2024 monsters cast are unknown to the spell table, which
is where "spells not counted" comes from. The house rule already says what to do: meaning is a field, never a word
list.

## 2. What the measurement says

- Attack, save and Multiattack forms hold about 80% of all action rows and 99% of the rows that carry damage.
- 16% of rows carry nothing the check reads (Teleport, Parry, Leadership). They stay freehand and need no parsing.
- 1% are damage outside the three forms (Swallow, the Lich's Deathly Teleport, healing written with dice).
- So: four buttons (Add attack, Add save, Add multiattack, Add spell block) and a freehand row, with **no new
  pattern matching for freehand**.

## 3. The rule the whole thing rests on

**The fields are the truth; the sentence is written from them.**

- A row made from a form stores its fields. The page writes the sentence from the fields in print's wording for the
  sheet's edition, and writes it again when a field changes.
- The balance check reads the fields. It reads a sentence only on a row that has no fields.
- Exports and the other edition's printing use the written sentence, so nothing downstream changes.
- A freehand row may declare one thing for the check: "counts as N damage", with how often (every round, on a
  recharge, N a day). The GM says it; nothing guesses it.

## 4. The four forms

Each field below is there because print uses it; the shares are from the measurement.

**Attack**
- Name. Melee, ranged or either (84% / 11% / 5% in 2024). Reach or range.
- Built on an ability (the dropdown that exists today) plus an optional bonus (a +1 weapon). The attack bonus is
  worked out, as it is now.
- Damage: dice and type. "Add damage" for a second line (a quarter to a third of attacks have two; three is 8 rows
  in both SRDs together). The flat bonus follows the ability. Damage is optional (4% are a net or a grab).
- On a hit, also: free text (a third of attacks have one). Two common cases get their own controls: "the target is
  Grappled" with its escape DC (7%), and "save or …" (3% in 2024, 13% in 2014).
- Later, if wanted: an alternative damage ("or 9 if used with two hands", 2 to 5%).

**Save**
- Name. Which section it goes in (action, bonus action, reaction, legendary action) and how often: at will,
  Recharge 4–6 / 5–6 / 6, or N a day. Recharge and at will are four in five.
- Who: one target, or a shape with its size (cone and line are nearly half; then emanation or "each creature
  within"; sphere, cube and cylinder are rare but in the list).
- The saving throw's ability. The DC is worked out from one of the monster's abilities, or typed.
- On a failure: damage (dice and type), a condition from the rules' list with how it ends, or both. Half damage on a
  success as a tick (two in five).
- Extra text: free.

**Multiattack** (section 5).

**Spell block**
- The casting ability; the save DC and spell attack bonus are worked out.
- Groups of spells: "At will" and "N a day each" on a 2024 sheet; spell slots by level on a 2014 sheet.
- **A spell picker** over the SRD's spell list. The list is a data file to write once from the SRD: each spell's
  name, level, and its damage (average, area or one target) or "no damage". With it every picked spell is known to
  the check, and "spells not counted" is left for a spell name the GM types by hand.

## 4b. Reactions and legendary actions (the owner's question, 4 December)

Measured on SRD 2024 (329 monsters), 4 December.

**Reactions: 22 rows, 2 deal damage** (the Pirate Captain's Riposte, the Stone Giant's Deflect Missile). The rest are
Parry, Shield and the like.
- The section gets the same buttons at its foot: Add attack, Add save, Other. Nearly every reaction is "Other".
- An attack or save placed under Reactions gains one field, **Trigger**, and prints in the edition's form (2024:
  "*Trigger:* … *Response:* …").
- **Damage per round does not count reactions,** today or under this proposal: a reaction waits on a trigger the
  monster does not control. The page already says so on the row.

**Legendary actions: 82 rows on 30 monsters, in three kinds.**

| Kind | Rows | How it is made |
|---|---|---|
| "The dragon makes one Claw attack" | 27 | **Use an attack:** a pointer at an attack row on the sheet, the same link the Multiattack uses. *This form was missing from section 4.* |
| Its own damage or save | 21 | The Save form, with "Goes in: Legendary Actions" |
| Neither (move, teleport, detect) | 34 | Other (freehand) |

- Every legendary row has two extra fields: **Costs N actions** (default 1) and **once a round** ("can't take this
  action again until the start of its next turn").
- The section's first line, how many uses a round (3), is a number field on the section.
- **Damage per round counts legendary actions today:** the single best option, as many times as the uses allow (3
  uses at cost 1 is three times; "once a round" is once), added to every round. With fields that count is read, not
  parsed from the name and the sentence.

## 5. The Multiattack: attacks first, and a quick attack when there are none

The owner asked which way round. **Both, and they are the same thing underneath: the Multiattack never holds an
attack, it points at attack rows on the sheet.**

- **A routine is a list of lines.** Each line is a count and what it counts:
  - a fixed attack: "2 × Claw";
  - a choice: "2 × any of Scimitar, Pistol" (print's "in any combination").
- **Picking:** each line's attacks come from a dropdown of the sheet's attack rows. This is "create the attacks
  first, then link".
- **A quick attack:** the dropdown's last entry is "New attack…". It asks for a name and damage dice, and makes a
  real attack row on the sheet with everything else filled from the monster (melee, its best of Strength and
  Dexterity, reach 5 ft.). The row is marked "finish this attack" on the card until the GM opens it. This is the
  "filler attack", except it is a working attack from the first moment, so the damage figure is right straight away.
- **Linked by the row, not by its name.** Renaming Claw renames it in the Multiattack's sentence. Deleting an attack
  a routine uses asks first, and takes its line out.
- **The extras print uses:**
  - "It can replace one attack with a use of X" (a quarter of SRD 2024 Multiattacks, half of our generated ones):
    one optional pick from the sheet's other rows;
  - "…and uses X" (11% in 2024, 22% in 2014): one optional pick;
  - a second routine ("…or it makes two Hurl Flame attacks", 5 monsters in both SRDs) and a condition ("three if it
    used Hasten", 10 monsters): not in the first version; such a row can stay freehand.
- **How it is priced:** a fixed line is its count times that attack's damage; a choice is its count times the best
  attack in it; the routine is the sum. This fixes both errors measured in the sentence reader (the dragons' three
  Bites, and the Balor's single attack).

## 6. Where the form opens

The owner leans to a modal. **Fable agrees, with one condition: the modal shows what the change does to the
balance check while the GM types.**

This week's work put the feedback where the GM edits. A plain modal would hide it again: it covers the strip and
the side panel. So the modal carries two lines of its own:

```
 ┌─ Attack ───────────────────────────────────────────────── ✕ ─┐
 │ Name  [ Claw              ]    ( ) Melee  ( ) Ranged  ( ) Either │
 │ Built on [ STR ▾ ]  bonus [ 0 ]         Reach [ 5 ] ft.          │
 │ Damage  [ 2 ] d [ 6 ▾ ]  + STR   [ Slashing ▾ ]     + Add damage │
 │ On a hit, also  [ ] Grappled (escape DC 14)   [ ] Save or …      │
 │ [ free text                                                     ]│
 │──────────────────────────────────────────────────────────────────│
 │ Melee Attack Roll: +6, reach 5 ft. 10 (2d6 + 3) Slashing damage. │  ← the sentence, as it will print
 │ Damage per round 34 → 41 · typical 33 · 24% over                 │  ← the check, live
 │                                        Cancel   [ Save attack ]  │
 └──────────────────────────────────────────────────────────────────┘
```

Why a modal over the alternatives:

| | For | Against |
|---|---|---|
| **A modal** (recommended) | room for the biggest form; the same on a phone; one thing to build; clear Save and Cancel | covers the sheet, so it must carry its own live line and sentence |
| The left panel, where the balance check sits | the sheet and the strip stay in view | 340 px wide on a laptop, tight for a save form; a third thing in one panel (library, check, form) |
| In place on the card | matches today's edit mode | the card's two columns re-flow when a row grows, so the page jumps; the narrowest of the three |

Two things follow from choosing a modal:
- It reverses, for these rows, the standing rule that edit mode has "no separate form-style edit body". The row on
  the card shows its sentence and an Edit button; the text box goes.
- The form is built as its own component, with no knowledge of the modal around it, so the maker page can use the
  same forms in whatever layout it has.

## 6b. What a filled statblock looks like (the owner, 3 December)

> "we just need to know what a filled statblock looks like. should it still have those buttons? probably not also
> you can only add a multiattack once but you can edit it."

He corrected this the same day: "you should always be able to add an attack or save. spell lists or multiattack can
be edited or removed once added."

**Add attack and Add save always show. Add multiattack and Add spell block show only while the sheet has none.**

- **A row made from a form** shows its sentence, as it prints, with Edit, Re-roll and ✕ beside it. Edit opens the
  form. There is no text box for it.
- **A freehand row** keeps its name and text box, as today.
- **Always there, on a filled sheet and an empty one:** Add attack, Add save, and Other (freehand), at the foot of
  each section they can go in (today's "+ Add to Actions" becomes these).
- **Once only** (measured: no sheet in either SRD or the forties has two):
  - **Add multiattack** shows under Actions only while the sheet has none. Once added, the Multiattack is edited or
    removed; removing it brings the button back. All 399 Multiattacks measured sit under Actions.
  - **Add spell block** the same.
- **Rows already on a sheet** (generated, or saved before this) are read into their form the first time the GM
  presses Edit, with today's readers, and say "read from the text, please check" until saved. A row the readers
  cannot place stays freehand.
- A filled sheet in edit mode gets shorter: about four in five action rows become one sentence with an Edit button
  instead of a text box. Sheets carry a median of 2 to 4 action rows and at most 12.

## 7. Stages

Each stage is one order, shippable on its own.

0. **The ground.** A row can carry fields; a row gets an id that does not change; the page writes a sentence from
   fields for both editions; the check reads fields first. No new screen. **The test that decides whether to go on:**
   read every SRD attack, save and Multiattack into the fields with today's readers, write the sentence back, and
   count how many come back as print wrote them. If a form cannot say what print says, we learn it here.
1. **Multiattack.** The smallest form and the biggest error. Old rows are read once into lines (by the attack names
   they use) and marked "read from the text, please check".
   **Built** (`33270c1d`, fix-ups `5d83a140`).
1b. **The sheet editor** (added 6 December; built, order retired; report
   `scripts/smoke-evidence/HANDOFF-sheet-editor-report-2026-12-06.md`). Edit mode becomes one
   single-column form shared by both editions, and hand-editing a Multiattack moves into the dialog as a switch.
   It comes before the attack form so that form's Edit buttons are wired once. Built (`68cc2dac`); its styling
   pass (section 11 of that order, board 8 of the mockup) is ordered.
1c. **Chips for resistances, immunities, vulnerabilities and condition immunities** (the owner, 6 December: "looks
   good", on board 8). Each item a chip with a ✕ and an "Add…" slot with suggestions from the closed lists of damage
   types and conditions; an item off the lists is still allowed; the sheet still stores the line of text, written in
   the edition's own format, and an untouched line is not rewritten. Measured: 228 of 231 such lines on SRD 2024 are
   only listed damage types and conditions (53 of 54 and 30 of 31 on generated sheets). Built (`37a3b4cf`), order
   retired; report `scripts/smoke-evidence/HANDOFF-detail-chips-report-2026-12-06.md`.
2. **Attack**, and every row form opening in place. Built (`6c965a80`), order retired; report
   `scripts/smoke-evidence/HANDOFF-attack-form-report-2026-12-06.md`.
2b. **The quick attack inside the Multiattack form.** Built (`24aaebd5`), with the owner's change that existing
   attacks are edited directly; order retired; report
   `scripts/smoke-evidence/HANDOFF-quick-attack-report-2026-12-06.md`.
3. **Save.** A form for a NEW save row only (the 6 December ruling in section 8); existing rows are edited directly. Built
   6 December (`f86c6573`), order retired; report `scripts/smoke-evidence/HANDOFF-save-form-report-2026-12-06.md`.
4. **Spell block,** with the SRD spell list written as a data file. Built 8 December (`fb6c2eba`), order retired; report
   `scripts/smoke-evidence/HANDOFF-spell-block-report-2026-12-07.md`. Its layout was redone to board 10, option A (`d2a7b89c`;
   report `scripts/smoke-evidence/HANDOFF-spell-block-layout-report-2026-12-08.md`).
4b. **Legendary actions by form** ("use an attack" and a save in Legendary Actions; section 4b). Built 8 December
   (`ad93349b`), order retired; report `scripts/smoke-evidence/HANDOFF-legendary-actions-report-2026-12-08.md`. Forms
   in Reactions and a "Uses a round" field were left out, with the numbers.

**That is every form in this proposal.** Stages 5 and 6 remain.

**Beside the stages: corrections to the balance check that the forms turned up.** Each form made the page count
something it had not counted when the same row was typed by hand, and each such gap got its own small order, because
it changes numbers the owner must agree to. They are not stages of this proposal; they come first whenever one is open,
so that a form-made row and a typed row read the same:
   - a saving throw usable every round (built 7 December, `eacf2f20`;
     `scripts/smoke-evidence/HANDOFF-unlimited-saves-report-2026-12-07.md`);
   - 2014's legendary attacks (built 8 December, `222a6cac`;
     `scripts/smoke-evidence/HANDOFF-2014-legendary-attacks-report-2026-12-08.md`).
5. **Freehand's declared damage.** Board 11 of the mockup (the owner: "looks good", 9 December); the order is
   `scripts/smoke-evidence/HANDOFF-declared-damage-report-2026-12-09.md`, built 9 December
   (`scripts/smoke-evidence/HANDOFF-declared-damage-report-2026-12-09.md`). The other half written here on 3 December, "read from
   the text" for old saved sheets, went with the 6 December ruling: an existing row is edited directly, so no form
   opens on it and nothing is read into one.
6. **The generator fills the same fields** when it builds a row from a template, so a generated sheet needs no
   reading at all. This belongs with the generator order.
   **Built 11 December and retired 13 December** (`scripts/smoke-evidence/HANDOFF-generator-fills-fields-order-2026-12-11.md`;
   audited sound, `scripts/smoke-evidence/AUDIT-stage-6-and-maker-2026-12-13.md`). Measured first: only 19 of 362 generated
   rows carry a template, so the page's reader does the work: a typed or generated row the page reads is priced by its
   fields, a Multiattack that swaps in another attack is priced, and a rename in the editor follows into the
   Multiattack. A generated sheet still stores sentences only; the engine reading by fields stays with the generator order.

## 8. The owner's decisions

**Ruled 6 December** (after using stage 1):
- Edit mode is a **single-column form**, as board 1 of the mockup drew it. This replaces the 4 December restatement
  below ("plain fields are edited in place"): the whole sheet is edited in the sheet editor, and structured rows
  in a row form.
- Names: **the sheet editor** for the whole sheet in edit mode; **row forms** for the dialogs. "Action form" was
  the wrong name for the first.
- No note under a row saying it was read from the text, and no readings repeated under the Actions heading: both
  are clutter. Hand-editing is a switch inside the row's dialog.
- A 2014 choice of attacks is read with or without "in any combination" and never written with it.
- No Re-roll on a row a form wrote.
- **Row forms open in place, under their row, not in a dialog** (board 9; "now that we have more room in our form might
  dropdown be preferred over modal?" … "good"). This replaces point 1 of the 4 December rulings below and section 6's
  recommendation: the dialog was chosen because a form opened on the two-column card made the page jump, and the
  sheet editor is one column. One form open at a time; Done and Cancel on the panel; the sheet's Save changes is
  separate.
- **An existing row is edited directly; a form opens only for a new one** (after the Attack form was built: "It
  doesn't feel right not to be able to edit this directly. Let's add a button for new attack, but if we are editing
  we just directly edit?" … "The new action or attack produces the form but only then."). An attack on the sheet has
  its name and text boxes, Re-roll and the "Built on" select, with no Edit button; "+ Add attack" opens the Attack
  form. Typing in the text of an attack a form made drops its fields, and the check reads the sentence again. This
  narrows the bullet above and the 4 December rule ("structured rows are edited in a form"): **the Save form and the
  later forms are for adding a row, not for editing one.** Built (`24aaebd5`). **The Multiattack is the one exception, ruled the
  same day ("go with your rec"): it keeps its sentence, Edit and its form,** because it is priced right only from
  fields (the recorded Pit Fiend counts 43 damage per round from its sentence and 113 from fields) and it is the one
  row that points at other rows.
- **The spell block form adds spells as board 10, option A, draws it** (8 December, on the built form: "looks jumbled",
  "not intuitive", "why do I have to hit the button three times to get one a day each"; then "go with A"): one "Add a
  spell" box with how often beside it as four buttons, a line of help, the spells listed under how often. No dropdown
  for a choice the GM must see, and no button that adds an empty group. Built (`d2a7b89c`).
- Resistances, immunities and the like are chips with suggestions (board 8).
- **Re-roll on attack rows: keep as built** (asked and answered after the Attack form was built). An attack read from
  text keeps Re-roll; one a form wrote has none, so a click cannot replace the GM's own choices. The same rule as the
  Multiattack.
- Board 8 ("The sheet editor, tightened") is the editor's look: larger burgundy section headings, bold row names,
  solid field borders, the ability scores alone in a tinted panel with bold numbers, visible labels on size, type and
  alignment, suggestions on those three, and empty optional lines hidden behind small "+ Gear" buttons.

**Ruled 4 December, after the mockup** (`https://claude.ai/artifact/KKqNhPDkQuyXYCBjXBwH36`; "it looks good"):
points 1, 2, 3 and 5 below go as Fable recommended. The rule is restated as: the card always shows what will print;
plain fields are edited in place; structured rows are edited in a form.

**Stage 0 is built** (`b57345a9`; report `scripts/smoke-evidence/HANDOFF-action-forms-stage-0-report-2026-12-04.md`): the forms can say what print says, and no number moves. After it the
owner ruled: **follow print's wording** where our engine differs (2014 attack names in lower case; "Half damage." on a
save that only deals damage); a saved sheet with no name-in-sentence is asked for one, never read by a word list; a
deleted attack a Multiattack uses is asked about first. **Stage 1, the Multiattack form, is built; its order is retired and its report is
`scripts/smoke-evidence/HANDOFF-action-forms-stage-1-report-2026-12-04.md`.** The quick attack moves to stage 2, with the Attack form.

0. **Ruled 3 December:** this is part of the maker; Add attack and Add save always show; a Multiattack and a spell
   block are added once, then edited or removed (section 6b). Deployment is the owner's call, "when things feel good and smooth
   and provide a good bridge to the maker"; it is not a step in this plan.
1. **Where the form opens:** a modal that carries the sentence and a live balance line (Fable's recommendation), the
   left panel, or in place.
2. **Can the sentence be edited by hand after the form writes it?** Fable's recommendation: no. The form has a free
   "also" text field for anything it has no control for, and a one-way "make this freehand" for a row that will not
   fit (the check then stops reading it). Two copies of the truth that can drift is the bug this proposal removes.
3. **The Multiattack points at attack rows, with a quick attack for one that does not exist yet** (section 5).
4. **Stage order:** Multiattack first; and whether stages 0 and 1 go before or after the generator order. Fable's
   recommendation: after the caster caveat, before the generator order, because the generator order's parked item on
   the Multiattack (7d, item 5) becomes "fill the fields" once the fields exist.
5. **The SRD spell list as a data file** (about 340 spells per edition, names and numbers from the SRD only).

## 9. Not in this proposal

Traits (a damaging aura is a trait; it can take freehand's declared damage); lair and mythic actions; a second
Multiattack routine or a condition on one; rescaling a row when CR changes; the maker page's own layout.
