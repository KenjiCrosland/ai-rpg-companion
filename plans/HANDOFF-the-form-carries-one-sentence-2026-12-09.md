# Work order: two checks the catch-up call lacks, and one sentence on the save and strike forms

**Fable to Opus, 9 December. Do not start until the owner says go.**
Read first: `scripts/smoke-evidence/PROBE-writer-loss-2026-12-08.md`.

Two parts. **Part 1 is certain and small; do it whatever the owner says about Part 2.**
Part 2 needs the owner's yes to D1 (section 6).

## Part 1 — two checks the catch-up call lacks

The credit check now sends the catch-up call more requests, and two of its new rows on the last
round's sheets were rows the one-row writer's path would have refused.

1. **A row that promises a list it does not write.** Madame Zolga got "Card Sharp: … can take 3
   legendary actions, choosing from the options she has available", with no options anywhere. The
   one-row writer's landing refuses this (`listS`, "the row promises … and the sheet carries none");
   the catch-up call's landing does not. Use the same check in both places: lift it so there is one
   copy, and apply it where the catch-up call's rows land. A refused row does not ship and its
   request stays open, as for any refused catch-up row.
2. **A row the writer says heals must name its amount.** "Oath Harvest" shipped "regaining Hit
   Points" with no amount: the amount check finds a heal by reading the text, and its reader knows
   "regains" but not "regaining". Do not widen the reader. The writer already answers `heal_when`;
   in `healOk`, a row whose `heal_when` is `its_turn`, `damage_it_takes` or `a_death` **is** a heal
   whatever its wording, and must carry `{dmg}` and a trigger or limit as any heal must. The text
   reader stays as the fallback for a row with no answer.

Tests, each red with its subject removed: the Card Sharp row as recorded
(`fixtures/recordings/gm40-2026-11-25/28-madame-zolga.json`, the catch-up call's answer) is refused
at the catch-up landing and the trace says why; a list written out in the row still passes; the
Oath Harvest row as recorded in the arms (quote it from
`scripts/smoke-evidence/BLOCKS-credit-check-arms-2026-12-08.md`, with `heal_when: "a_death"`) is
refused for naming no amount; the same row with `{dmg}` passes.

## Part 2 — one sentence on the save and strike forms

### The problem

Of 17 rows the one-row writer wrote for a typed request, 4 do what was typed. On five of the
thirteen that fall short, the idea it was handed had the request and the form had nowhere to put
it: "on a hit she **steals one visible object** … or be Frightened" became a strike with a
Frightened save and nothing else. A save or a strike has fields for a save, a target, damage, one
condition and a push or pull. Everything else in the idea is thrown away.

A probe gave both forms one more field, a sentence for whatever the fields cannot hold. The writer
filled it on 24 of 25 rows, and on four of those five requests the sentence carried exactly what
had been lost.

### What to build

1. **The field** (`formsSpec`, both writers share it). On the save form and the strike form, add
   `also`. **Move the measured wording unchanged:** `ALSO_SLOT` in `scripts/lib/arms.mjs`.
2. **The engine's checks** (`parseAuthorResponse`). The sentence is optional; `null` or absent is
   the row as today. A sentence that fails a check is **dropped and traced, and the row ships
   without it** (a bad sentence must never cost a row that is otherwise sound). The checks, all
   against closed facts:
   - it has no digit and neither `{dmg}` nor `{dc}` (amounts belong to the fields, which the engine
     prices);
   - it does not contain the word "damage" (the probe drew "taking Necrotic damage at the start of
     each of its turns", an amount nobody priced);
   - it does not name the condition the row's own `condition` field holds (the probe drew "the
     target is Blinded until the end of its next turn" on a row whose field was Blinded, twice);
   - it is one sentence and within the cap the trait texts already use (`RULES_TEXT_CAP`);
   - it does not write a saving throw as prose (the existing `traitForcesASave` reader).
   If you find a check here needs a list of words about what the GM meant, stop: that is a word
   rule.
3. **Rendering.** The sentence follows the failure clause of a save and the effect of a strike, in
   the same paragraph, with the creature's name as the forms already substitute it. Carry it on the
   row as `also` so the blocks files and the audit see it.
4. **Nothing else changes.** The damage, the DC, the condition and the movement come from the
   fields as now.

### Tests (each red with its subject removed)

- Both writers' prompts carry the field on both forms, in the measured wording.
- A save with a sound sentence renders it after the failure clause; a strike after its effect.
- Each check drops the sentence and keeps the row: a digit, `{dmg}`, the word "damage", the row's
  own condition, a second sentence, a prose saving throw. Use the probe's own answers where one
  exists (`scripts/smoke-evidence/PROBE-writer-loss-also-slot-2026-12-08.txt`).
- No sentence, or `null`: the row is byte for byte what it is today.

## 5. How it is judged

By arms, on the judged scoreboard.

1. **Part 1** changes no prompt. Strict replays find the tapes that move (expect Madame Zolga);
   re-record those alone; report what each sheet ends with.
2. **Part 2**, after Part 1 has landed and been committed: the twelve sheets of the probe (GM s06,
   s19, s28, s33; canary s04, s05, s07, s08, s12, s14, s29, s30), three fresh rolls before and
   after, live from the one-row writer. Report per arm: judged yes / part / no; how many requests
   the credit check reopened (it should reopen fewer); every `also` sentence that shipped, in full,
   with the audit's complaints on its row; every sentence that was dropped and by which check.
3. Both forties re-recorded one sheet at a time (every writer prompt changes). Blocks files, CHECK
   files and the report as the standing order says.

### Stop and report instead of pressing on if

1. Judged "yes" on the twelve sheets does not rise by more than the before arm's rolls differ.
2. More than one shipped sentence in ten restates a field or promises an amount (then the checks
   are not enough).
3. Rows with a sentence draw high audit complaints more often than the same writer's rows without
   one, by more than the arms' own spread.
4. A row is lost because of a sentence.
5. The fix seems to need a word rule.

## 6. Owner's decision

**D1. May a save or a strike carry one free sentence?** These two forms are fielded on purpose:
the engine writes every word, so every word is priced and runnable. A sentence the model writes is
neither, and the audit flags free-text rows most. Against that, the fields cannot say "steals an
object", "cannot speak" or "goes through walls", and today those requests are either dropped or
rewritten later as a free-text trait by the catch-up call. Fable recommends yes, with the checks
above and the stop rules as the brake. If the owner says no, do Part 1 only.

## 7. Not in this order

- **The idea drift.** Six of the thirteen failed rows were lost before the writer ran ("a lantern
  that shows the truth" invented as a fear effect). The invent call's; to be measured next.
- **Print canon replacing a weapon the GM typed** (Warden Halvek's Key-Ring became the Gladiator's
  Spear). The 8 November ruling against a typed weapon; the owner's to rule on.
- The amount rule that strips `{dmg}` after "restores" (Grumm's ally heal). A reroll with no limit.
  The name-match deletion. All still owed.
