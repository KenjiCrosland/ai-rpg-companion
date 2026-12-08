# Work order: damage per round counts a saving throw the monster can use every round

**For:** Opus, building. **From:** Fable, 7 December 2026. **Owner:** Kenji ("go with your rec", 7 December).
**Before this:** `scripts/smoke-evidence/HANDOFF-save-form-report-2026-12-06.md` (section 3: what the Save form order
built; section 8: the two gaps this order closes).

## 1. The problem

Damage per round is the average of the monster's three best rounds. A saving-throw row with a Recharge or a per-day
limit is counted as one of those rounds. **A saving-throw row with no limit is not counted at all**, unless the Save
form made it and it sits in Actions (built 6 December). So:

- a 40d6 cone as a **bonus action** on the pinned Pit Fiend leaves damage per round at 43;
- the Pit Fiend's form-made 30d6 cone reads 210, and falls back to 43 the moment the GM **types in its sentence**
  (typing drops the fields, and a save read from text is not counted);
- print's own **"…and uses Constrict"** is not counted: the Behir's Multiattack is one Bite and a Constrict, and only
  the Bite is priced.

## 2. What was measured first

`node --import ./scripts/alias-loader.mjs scripts/measure-unlimited-saves.mjs "$PWD"` (new, in the repo). It simulates
the rule below on the page's own three best rounds, on SRD 2024's 329 monsters and the 80 recorded sheets.

**Print overruled the first version of the rule.** Counting every unlimited save moved the Elephant (30 → 47) and the
Mammoth (36 → 65) from inside the band to above it, because their Trample needs a target that is already Prone ("one
creature within 5 feet that has the Prone condition"). The fields hold no such limit, and reading it from the words
would be a word list. So the rule counts a save only when its target clause holds nothing the forms cannot write; a row
with extra target words keeps today's reading. That is 4 rows on SRD 2024 (three Tramples) and 1 on the canary forty.

With that, **these sheets move and no others**:

| Sheet | Now → after | Typical | Verdict | Why |
|---|---|---|---|---|
| Behir (CR 11) | 64 → 83 | 72 | in → in | the Multiattack uses Constrict (28) |
| Chain Devil (CR 8) | 22 → 31 | 54 | below → below | the Multiattack uses Conjure Infernal Chain (9) |
| Marilith (CR 16) | 102 → 117 | 102 | in → in | the Multiattack uses Constrict (15) |
| Vampire (CR 13) | 75 → 94 | 105 | in → in | the Multiattack uses Bite (19) |
| Vampire Spawn (CR 5) | 16 → 31 | 33 | **below → in** | the Multiattack uses Bite (15) |
| Giant Constrictor Snake (CR 2) | 11 → 24 | 15 | **in → above** | the Multiattack uses Constrict (13) |
| Weeping Icon (GM forty, CR 7) | 44 → 55 | 48 | in → in | a bonus-action save, Weeping Gaze (11) |

Six of 329 on SRD 2024, one of the 80 recorded sheets, none on the canary forty. The Giant Constrictor Snake reading
above is print's own routine added up (a Bite and a Constrict every round); it is a Beast, which the typical figures
already leave out.

## 3. The rule

All three parts are for a row with **no Recharge and no per-day limit in its name** that is **a save with damage**: it
has save fields, or the reader reads it as one (`readRow`; never a pattern on the sentence). A row the reader cannot fit
keeps today's reading, except where part A says otherwise.

**A. The Multiattack uses it.** When the Multiattack's fields (stored, or as the reader reads them) point at the row
with "…and uses" (`also`), its damage is added to the attack round, twice for an area. The Multiattack says it is used
every round, so this counts whatever the row's target clause says. A row the save reader cannot fit (the Behir's
"one Large or smaller creature…") is priced by the read `novasOf` already uses for a save with a Recharge: its first
printed average, twice when that read calls it an area. No new pattern.

**B. Alone in Actions.** Not pointed at by the Multiattack: a round the monster can take instead, offered in each of the
three rounds, twice for an area. This is what the Save form order built for rows with fields; it now also holds for a
row the reader reads. **Only when the target clause is plain** (below).

**C. In Bonus Actions.** Added to every one of the three rounds, twice for an area: a bonus action is used as well as
the action, not instead of it. **Only when the target clause is plain.**

**A plain target clause** holds only what the forms write: no words after the area or range (`who.tail` empty), or an
Emanation's "originating from [the monster]", or a Sphere's "centered on a point [the monster] can see within N feet".
Anything else (a size, "that has the Prone condition", "that can see the ghost") is a limit the fields do not hold, and
the row is left as it is read today. This is a check on the fields' shape; it reads no words.

Not in this order: a save the reader cannot fit that stands alone (25 rows with dice on SRD 2024); the Multiattack's
"replace one attack with X" (priced today when X is an area); 2014 print (the reader reads none of its saves).

## 4. Where

`reskin/damage-read.mjs` (`sustainedOf`, `novasOf`) and `format-2024/spell-damage.mjs` (the three rounds), the one
damage read the page and the generator's checker share. A counted row gets its part in the rounds' `rows`, so the page's
note under the row says it is counted, as it does for an aura or a "replace" row (`tagText` in
`components/balance-words.mjs`; that copy is reviewed by hand, not tested).

## 5. Tests

**Write the two "before" fixtures first, on the code as it is:** damage per round for every SRD 2024 monster and for
every recorded sheet of both forties. Each new test is proven by taking its subject out.

**Unit**
1. SRD 2024: the six sheets in section 2 read their "after" figures; every other monster reads what it read before.
2. The recorded sheets: the Weeping Icon reads 55; every other sheet reads what it read before.
3. The Elephant, the Mammoth and the Gorgon are unchanged (30, 36, 18).
4. The pinned Pit Fiend: the 30d6 cone in Actions with its fields removed reads 210, as it does with them; a form-made
   40d6 cone in Bonus Actions reads 323 (43 + 280); the same row with a Recharge 5-6 in its name reads what a Recharge
   row reads today; the same sentence with "that has the Prone condition" after its target reads 43.
5. A Multiattack with fields whose "also uses" points at a form-made save adds that save to the attack round; pointing
   at a save with a Recharge adds nothing (it is still one of the three rounds on its own).
6. Nothing is counted twice: a save the Multiattack uses is not also offered as a round of its own.

**End to end** (mocked)
7. On the Pit Fiend, "+ Add save" in Bonus Actions: the panel's damage-per-round line moves when the damage is filled
   in, and the saved sheet's bar shows the same figure.

**Replays:** both forties, GM 39 of 39 and canary 38 of 38. The generator's checker reads the same figure, so this is
the test that generation did not change course. No `src/` edits while one runs.

Then the usual: `npx jest src/tools/statblock-generator src/util src/components src/parchment --maxWorkers=2 --silent`,
`npm run build`, `npm run test:e2e:mocked`.

## 6. Stop and report instead of building on

- **A sheet outside section 2's table moves, or one in it moves to a different figure.** The table is a simulation;
  where the build disagrees, say which is right and why before going on.
- **Either replay stops matching.** Report which sheets and at which call. Recording again costs API calls and is the
  owner's decision.
- A part of the rule seems to need a pattern on the sentence beyond the reader and the existing text read in part A.

## 7. Report

`scripts/smoke-evidence/HANDOFF-unlimited-saves-report-2026-12-07.md`: the table of section 2 as built, every departure,
the test numbers, what each mutation turned red, and the replay lines.
