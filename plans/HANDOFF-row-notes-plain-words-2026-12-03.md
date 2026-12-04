# Work order: the row notes in plain words, and the damage sum shown once (Fable to Opus, 3 December)

**The owner said go ("ok go ahead", 3 December)** on the direction and the five example lines in section 3. Small,
page only: no generation number changes, and both forties must replay exactly. Do this before
`HANDOFF-generator-to-the-cards-2026-12-02.md`.

## 1. Why

The owner, looking at the notes under a Multiattack and a Claw in edit mode:

> "counted: 54 a round, in two rounds of three" / "sets attack bonus · counted: 3 × 18 a round, in two rounds of three"
>
> "doesn't this still feel obtuse to you fable? Putting myself in the shoes of an outsider who is new to this form it
> doesn't feel clear to me. Not sure if it's the wording or presentation or both."

It is both.

- **"counted" has no subject.** It never says counted in what. The answer is damage per round.
- **"in two rounds of three" assumes the method.** The check takes the monster's three best rounds of a fight and
  averages them. Nothing on the card says so.
- **"sets attack bonus" does not say whose.** It means the sheet's attack bonus on the balance check is read from
  this row.
- **The rows explain one sum in fragments.** The Multiattack says "54 a round" and the Claw says "3 × 18 a round": one
  fact twice, with nothing joining them or naming the third round.

## 2. What to build

**A. The sum, once, where the number is.** The Actions line at the top of the Actions section (both cards) always
shows how damage per round was worked out, under the damage reading. Today it shows "Best three rounds: …" only when a
spell or limited ability is among them.

```
Damage per round 61 · typical 60 · 2% over
The average of its three best rounds: Necrotic Breath 98 (two targets) · Multiattack 42 · Multiattack 42
```

- **A round is named for what it is,** not "attacks": the Multiattack's name when the sheet has one, otherwise the
  attack the round was priced on. The reader says it (`bestThreeRounds`, `format-2024/spell-damage.mjs`, sets each
  round's `label`); the page does not work it out.
- **When all three rounds are the same,** one short form: "Every round: Multiattack 54."
- "(two targets)" stays on an area round.
- The same line replaces "Best three rounds: …" under the damage row of the full check (`BalanceDetails.vue`), with
  the same rule (always shown when damage is read).
- A sheet with no damage shows no sum.

**B. Each row's note is a sentence that names the stat.** Section 3 is the wording. Rules:

- Every note names what it is about in the words the Actions line and the strip use: "damage per round", "the
  sheet's attack bonus", "the sheet's save DC".
- "N of its 3 rounds", never "rounds of three". "Every round" when it is all three.
- Two notes on one row are two sentences, not fragments joined with " · ".
- **The reason a row is left out is in the sentence,** not a tooltip. With no tooltip left, nothing on a note line is
  underlined or pressable.
- The attack bonus and save DC notes carry the value. Add it to the tag (`balance-check.mjs`: the `sets-atk` and
  `sets-dc` tags get `value`).
- The look stays as built today (the form hint style, under the row).

## 3. The wording

All from `tagText` in `components/balance-words.mjs`, one copy. The first five are the lines the owner saw.

| Tag | Now | New |
|---|---|---|
| `multiattack`, some rounds | counted: 54 a round, in two rounds of three | Damage per round uses this routine in 2 of its 3 rounds: 54 a round. |
| `multiattack`, all three | counted: 54 a round, in every round of three | Damage per round uses this routine every round: 54. |
| `sets-atk` | sets attack bonus | The sheet's attack bonus (+8) is read from this row. |
| `sets-atk`, tied | sets attack bonus and 2 others | The sheet's attack bonus (+8) is read from this row and 2 others. |
| `priced`, with a count | counted: 3 × 18 a round, in two rounds of three | The routine is figured with this attack: 3 hits of 18. |
| `priced`, no Multiattack | counted: 18 a round, in every round of three | Damage per round uses this attack every round: 18. (or "in 2 of its 3 rounds: 18.") |
| `named` | in the Multiattack: counted at Claw's damage | The routine can use this instead; damage is figured with Claw, which hits harder. |
| `ability` | counted: 75 in one round of three | Damage per round uses this in 1 of its 3 rounds: 75. |
| `spells` | counted: Fireball 56, Cone of Cold 72 | Damage per round uses Fireball (56) and Cone of Cold (72). |
| `legendary` | counted: 14 in every round | Adds 14 to every round of damage. |
| `aura` | counted in every round of three | Its damage is added to every round of attacks. |
| `replace` | counted: 9 more a round, in two rounds of three | Adds 9 a round: it can replace one attack and hits more than one target. |
| `rays` | counted: 30 a round, in every round of three | Damage per round uses its rays every round: 30. |
| `sets-dc` | sets save DC | The sheet's save DC (17) is read from this row. (tied: "…and 1 other.") |
| `not-counted`, weaker | not counted | Not used for damage per round: its three best rounds deal more. |
| `not-counted`, weaker attack | not counted | Not used for damage per round: another attack hits harder. |
| `not-counted`, unpriced | not counted | Not used for damage per round: the check does not price a bonus action, reaction or trait like this. |

- An area ability or spell says "(two targets)" after its number, as the sum does.
- The "weaker attack" note names the stronger attack when the tag can carry it (the priced row's name is already
  known to `damagePartsOf`); if not, the wording above stands.
- Copy is reviewed by hand. Put a screenshot of each card with at least a Multiattack, a tied attack bonus, a
  left-out row and a limited ability in the report.

## 4. Tests

Values and behaviour, never the wording of a string.

1. **Every note carries its numbers.** Over both SRDs and the forties: each tag's sentence is not empty and contains
   the figures the tag holds (the per-round amount, the count and each hit, the attack bonus or DC, the number of
   rounds unless it is all three).
2. **The sum matches the read.** The rounds shown on the Actions line and in the full check are the read's rounds, in
   order, with the read's labels and values; it shows whenever damage is read and never on a sheet with no damage; an
   attacks round's label is the Multiattack's name when there is one, else the priced attack's name.
3. **Nothing on a note line is pressable.** End to end, on both cards: no button or link inside a row's note line.
4. Existing tests that read `data-tag` and the row-places spec keep passing unchanged; the readers do not change
   except the round label and the two tag values.
5. Prove each new test by breaking the thing it names.

## 5. How it is judged

- `npx jest src/tools/statblock-generator src/util src/components --maxWorkers=2 --silent`, `npm run build`,
  `npm run test:e2e:mocked`.
- Both forties replay exactly.

## 6. Stop and report instead of pressing on if

1. A round cannot be named from what the read already knows (do not read a row's wording to name it).
2. The Actions line, with the sum, no longer fits one card column at 1,280 px without pushing the first row out of
   view; report what it needs.

## 7. Not in this order

Changing how damage is read; pricing each attack a Multiattack names (generator order, 7d item 5); the action forms
(`PROPOSAL-action-forms-2026-12-03.md`), which will show a row's effect on the check live and make most of these
notes unnecessary.
