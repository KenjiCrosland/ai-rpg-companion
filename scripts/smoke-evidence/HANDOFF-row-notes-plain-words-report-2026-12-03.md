# Report: the row notes in plain words, and the damage sum shown once (Opus, 3 December)

Work order: `plans/HANDOFF-row-notes-plain-words-2026-12-03.md` (Fable, from the owner's "doesn't this still feel
obtuse"; retired with this report). **Built as ordered, with two wording changes for truth (section 3). No stop rule
tripped.** Page only: both forties replay exactly (section 6).

## 1. Headline

- **The sum, once, where the number is.** Under the damage reading on the Actions line (both cards) and in the full
  check, always when damage is read:
  - "The average of its three best rounds: Hammer Toss 48 (two targets) · Multiattack 22 · Multiattack 22."
  - "Every round: Multiattack 54." when the three are the same.
- **Each row's note is a sentence that names the stat:**
  - "Damage per round uses this routine in 2 of its 3 rounds: 22 a round."
  - "The sheet's attack bonus (+6) is read from this row and 1 other. The routine is figured with this attack: 2
    hits of 11."
  - "Not used for damage per round: Bite hits harder."
- **Nothing on a note line is pressable.** A left-out row's reason is in its sentence; the tooltips are gone.

## 2. What was built

- **The reader names an attacks round** for the Multiattack, else the attack it was priced on (`bestThreeRounds`,
  `format-2024/spell-damage.mjs`). Before, every attacks round was labelled "attacks".
- **The tags carry what their sentences need:**
  - `sets-atk` and `sets-dc` carry the value (`balance-check.mjs`);
  - `priced` says whether a Multiattack routine is behind it;
  - `named` says whether the priced attack really hits harder;
  - an ability or spell round says whether it hit two targets;
  - a left-out attack names the stronger attack;
  - a row the check does not price carries its section.
- **One wording** (`components/balance-words.mjs`): `damageSum` and `tagText`.
- **Both cards** render a row's notes as plain sentences one after another, with no tooltip and no " · ".

## 3. Where the wording differs from the order's table

- **`named`:** the order's "The routine can use this instead; damage is figured with Claw, which hits harder." is
  true for a choice ("using Claw or Seed in any combination") but false for a fixed mix ("one with its bite and two
  with its claws"), where the routine uses both. The page cannot tell the two apart without reading the row's
  wording, so it now reads "The Multiattack names this attack too; damage is figured with Bite, which hits harder."
  When the two attacks deal the same damage it says "which hits as hard".
- **A row the check does not price** names its section: "…does not price a trait like this" (or a bonus action, a
  reaction, a legendary action), and "a row like this" for an action. The order's single wording named three kinds
  at once, which was wrong for an action such as Swallow.
- **Legendary damage in the sum.** Each round carries the legendary damage, so the sum showed "Multiattack 183"
  beside a Multiattack note saying "93 a round" (the recorded Hollow King). The sum now shows each round without it
  and names it once: "…Multiattack 93 · Multiattack 93, plus 90 a round from legendary actions."

## 4. Tests

- **`__tests__/row-notes.spec.js`** (new, 8):
  - 1: over both SRDs and the forties, every note is a sentence carrying its figures. The attack bonus and save DC
    are checked against the check's own stats, not the tag's copy of them. No tag gives a tooltip.
  - 2: the sum holds the read's rounds in order, with their labels and their amounts less legendary damage, and names
    the legendary damage. There is no sum on a sheet with no damage. An attacks round is named for the Multiattack,
    else for the priced attack.
- **`tests/lifecycle/statblock-edit-feedback.spec.js`** (2 added), category 3: on each card, no note line holds a
  button or a link, and the Actions line shows the sum.
- **Mutations, each red in the test that names it:**
  - the Multiattack note dropping its number;
  - the attack bonus value, or the save DC value, left off its tag;
  - attacks rounds labelled "attacks" again;
  - the sum keeping legendary damage in each round;
  - a note giving a tooltip again;
  - the sum never showing;
  - a note rendered as a button.
- One test was green under a mutation at first. It compared the note with the tag's own value, so a missing value
  read "+undefined" in both. It now checks against the stat.

## 5. Measured

- **Stop rule 2:** with the sum always shown, the Actions line is at most 131 px tall on the recorded sheets tried
  (the Hollow King, 2024; the Ancient Gold Dragon, 2014). At 1,280 × 720, after the strip's jump to it, the first
  action row is in view on both.

## 6. How it was judged

- Unit suite (`src/tools/statblock-generator src/util src/components src/parchment`): 335 suites, 6,680 passed, 26
  skipped, none failed.
- `npm run build`: clean; the shared `Statblock2024` chunk 105.3 kB (unchanged).
- `npm run test:e2e:mocked`: 124 passed (122 before, 2 added).
- **Both forties replay exactly:** GM 39 of 39, canary 38 of 38 (the same skips as before).

Screenshots, in `/private/tmp/claude-501/-Users-kenjicrosland-Projects-ai-rpg-companion/81630fb7-abdb-409b-8d7b-eb8330b0e950/scratchpad/shots11/`:
- `bramwel-crop.png` (2024): a Multiattack, a tied attack bonus, a left-out trait and a Recharge ability.
- `gold-crop.png` (2014): a Multiattack, a tied attack bonus, a left-out attack, legendary damage in the sum.
- `hollow-king-2024.png`: legendary damage.
