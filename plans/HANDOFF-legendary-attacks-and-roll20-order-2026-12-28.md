# Work order: legendary attacks with a choice, and Roll20's legendary section

**From:** Fable, 28 December 2026, very late. **For:** Opus. Kenji's yes: "yes write the order". **He posts in the
morning.** Section 6 says what to cut.

**How it was found.** Kenji pasted the Tarrasque from Roll20 and asked whether 148 damage is right. The paste is now a
fixture: `src/tools/statblock-converter/__tests__/fixtures/roll20-tarrasque-2026-12-28.txt` (SRD 5.1 text, as Roll20
writes it). It shows three faults:

| What Roll20 wrote | What happens | The check says |
|---|---|---|
| "one with its tai l" (a stray space) | the routine read cannot place "tai l" and falls back to five bites | 180 |
| "Attack.The tarrasque makes…" (no space after the name) | no legendary action is read; the whole section is "not placed" | no legendary damage |
| "Tarrasque can take 3 legendary actions…" (no "The") | the preamble is listed as text "not placed in any ability" | |

And one on clean text, in our own SRD file too:

| Legendary action | What happens |
|---|---|
| "The tarrasque makes one claw attack or tail attack." | not counted: a choice of two attacks |

By its text the Tarrasque makes three legendary claw attacks a round, 84 damage. It reads 148 against a typical 188.

## 1. A legendary action that makes an attack, with a choice

**The cause.** `sustainedOf` (`reskin/damage-read.mjs`, `legendaryOptions`) prices a legendary row three ways:
- by its `use-attack` fields;
- by the form's reader (`readRow`), which gives those fields for a sentence the form can write back;
- by two sentence patterns: "makes one X attack" with X a row's exact capitalised name, and "makes one attack" naming
  none.

A choice ("one claw attack or tail attack", "one Claw or Tail attack"), a name the sentence writes differently from the
row, and "one unarmed strike" (no word "attack") reach none of them, and the row counts as 0.

**Measured.**

| Corpus | Monsters with a legendary attack | None of it counted |
|---|---|---|
| SRD 5.1 | 30 with legendary actions | 2: Tarrasque, Vampire |
| SRD 5.2.1 | 30 with legendary actions | 2: Tarrasque, Mummy Lord |
| Third-party sample | 61 | 15 (12 name one attack, 5 a choice) |

The SRD rows:
- 2014 Tarrasque: "makes one claw attack or tail attack."; "Chomp (Costs 2 Actions) … makes one bite attack or uses its
  Swallow."
- 2014 Vampire: "makes one unarmed strike."; "Bite (Costs 2 Actions) … makes one bite attack." Its rows are named
  "Unarmed Strike (Vampire Form Only)" and "Bite. (Bat or Vampire Form Only)".
- 2024 Tarrasque: "moves up to half its Speed, and it makes one Claw or Tail attack."
- 2024 Mummy Lord: "makes one Rotting Fist or Channel Negative Energy attack."

**The fix. The same kind as tonight's Multiattack fix (`8b560958`, `b0641145`): pricing only, on the page's copy.**
- In `readRowsView` (`format-2024/spell-damage.mjs`), a Legendary Actions row with no fields after `readRow` is read
  with the routine read (`format-2024/routine-read.mjs`). When it reads as **one part** (a count and an attack, or a
  count and a choice of attacks), the copy's row gets `fields: { kind: 'use-attack', count, row, before: '',
  readFor: 'pricing' }`, with `row` the best of the choice. `sustainedOf` then prices it as it prices a form-made one:
  count × the attack, times how often the cost allows.
- What the routine read needs for these rows:
  - **"or uses its Swallow"**: an "or" that leads to a use of a row that is not an attack is not an attack choice. Skip
    it, as "uses Reel" is skipped.
  - **a count and an attack's name with no "attack" after it** ("one unarmed strike").
  - Everything else it already has: the sentence with "makes", a choice between names, containment ("bite" → "Bite.").
- **All or nothing, as before.** More than one part ("one bite and one claw"), or a name that is not an attack on the
  sheet, leaves the row as it is priced today.
- Do not change `sustainedOf`, `readRow` or the form's "use an attack" reader. The comment there, "never a wider
  pattern; a row the reader does not read keeps it", stays true: the form reads what it read.

**Expected** (Opus confirms each from the rows):

| Monster | Today | Expected | Why |
|---|---|---|---|
| 2014 Tarrasque | 148 | 232 | + 3 claws × 28 |
| 2024 Tarrasque | 132 | 216 | + 3 Claws × 28 on each of the three rounds |
| 2014 Vampire | 25 | 49 | + 3 unarmed strikes × 8 (its Bite costs 2: one bite, 17, is less) |
| 2024 Mummy Lord | 47 | report it | + 3 × the better of Rotting Fist and Channel Negative Energy |

## 2. Roll20's legendary section, in the paste reader

`src/tools/statblock-converter/statblock-text-parser.mjs`. The evidence is one real paste (the fixture): its traits and
actions are written "Name. Text", its three legendary actions "Name.Text".

- **A row's name with no space after its full stop.** A line that begins with a name, then a full stop, then a capital
  letter with no space ("Attack.The tarrasque…", "Chomp (Costs 2 Actions).The tarrasque…") is a row named by what is
  before the stop. Keep it narrow: the line's start only, a name of a few words with an optional "(…)" note. Say in
  the report whether you applied it in every section or in Legendary Actions only, and why.
- **The preamble without "The".** The filter at the section loop takes "The X can take N legendary actions". Roll20
  writes "Tarrasque can take 3 legendary actions, choosing from the options below. … Tarrasque regains spent legendary
  actions at the start of their turn." It is structure, not an ability: it must not be listed as unplaced.
- **The Roll20 test layout is ours, not Roll20's.** `roll20_2014` in `paste-layouts.mjs` writes legendary rows with the
  space and the preamble with "The", which is why the corpus test passed while a real paste lost its legendary
  actions. Make the layout write both as the fixture has them, so the corpus covers every legendary monster.
- Measure with `scripts/measure-maker-paste.mjs` before and after. No layout's counts in `paste-fixes.spec.js` may fall.
- This adds nothing to the three approved layout lists (`PAGE_FOOT`, `AFTER_THE_BLOCK`, `PRINT_LABELS`).

## 3. A name that matches when spaces are ignored

Roll20's own Tarrasque says "one with its tai l". I told Kenji I would leave typos alone, and guessing at misspellings
is still out. This is narrower: **in the routine read, a word matches an attack's name when the two are equal with
their spaces removed, and exactly one attack matches.** "tai l" is "tail"; "snake hair" is "Snakehair". It is tried
after the exact name and before containment.

With it, the fixture's Multiattack reads 148. Without it, the Roll20 Tarrasque reads five bites.

## 4. Proof

1. **The fixture, end to end** (unit): parsed, it has three legendary actions, nothing unplaced, and the check reads its
   Multiattack round 148 and its damage 232. It prints dice with no averages ("Hit: (4d12 + 10)"), which the page
   already reads at the dice's average.
2. **Each SRD monster by name** (unit, in `routine-read.spec.js`), its sum written by hand: the four in the table.
3. **Fail safe** (unit): a legendary "makes one gore attack" with no Gore on the sheet, and one with two parts, leave
   today's price. `readRow` on each of the SRD rows still does not read them, and no saved sheet gains fields.
4. **The paste corpus:** `paste-fixes.spec.js` targets hold or rise; the Roll20 layout now writes Roll20's legendary
   section. Report `measure-maker-paste.mjs` before and after.
5. **The published guard:** every move named, before and after. Expected: the four monsters. A move that does not
   land on its text's own sum is a bug: stop and report.
6. **Typical, bands and "plays like":** rebuild `src/data/expected-values.json` and report what moves.
7. **The template cards:** follow Kenji's answer to the question below. Without one: a card with one number slightly
   over and "on target" overall is accepted; a card whose overall verdict changes stops the commit.
8. **The older guards:** a new moves fixture in `LATER_ORDERS`.
9. **Third-party:** how many of the 1,527 move, and ten moved monsters picked at random checked by hand. Expected: about
   the 15 measured, each up.
10. Each new test red with its rule taken out.

## 5. Cadence

`npx jest --maxWorkers=2 --silent` (a 2,400-second alarm, `pgrep -fl jest` afterwards) → `npm run build` →
`caffeinate -dims npm run test:e2e:mocked` → `caffeinate -dims npm run test:e2e:gate` → both replays, each
`REPLAY: … reproduced EXACTLY`. No `src/` edits while a run is going.

Report in `scripts/smoke-evidence/HANDOFF-legendary-attacks-and-roll20-report-2026-12-28.md`, leading with the moves
and anything stopped. Fable audits and commits, following Kenji's answers on approval.

## 6. If the night runs short

Cut in this order and say so:
1. The third-party hand-check (keep the count).
2. Updating the Roll20 test layout (keep the fixture test and the two parser fixes).

Do not cut section 1, section 3, the fixture test, the published guard, the typical rebuild or the replays.
