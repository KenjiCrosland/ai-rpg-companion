# Fable's audit, 13 December 2026: stage 6, the Details links, the maker's start

**For:** Kenji. **From:** Fable. This was `plans/AUDIT-for-fable-2026-12-11.md`, the list Opus kept while working
without a review (9 to 11 December). The queue is empty and nothing is stopped, so the list is closed; its text as Opus
kept it follows the verdicts.

## What I ran myself (on the tree as of `926868d0`)

- The unit suite, with the new shared library module: **7,137 passed**. `npm run build`: clean.
- `npm run test:e2e:mocked`: **218 passed**.
- Both replays: GM forty **39 of 39** exactly, canary forty **38 of 38** exactly.
- **Hand arithmetic on six monsters Part B and Part E moved**, from the printed rows: Marilith 2014, six longswords (13)
  and a tail (15), 93; Bone Devil 2014, two claws (8) and a sting (30), 46; Balor 2024, whip 35 and blade 43, 78; Ettin
  2024, 14 and 14, 28; Ice Devil 2024, two spears (24) and its tail (33), 81; Young White Dragon 2014, 57 with its
  breath in the three rounds. All as the page now reads them.
- **Checking a sheet never alters it**: every one of the 736 sheets is byte-for-byte the same after the check as before.
- **Speed**: the balance check takes about 1 ms a sheet with rows read into fields (the slowest single sheet, 20 ms).

## Verdicts

| Commit | What | Verdict |
|---|---|---|
| `4f524566` | The Details links | Sound (audited 11 December). Its one gap was closed in Part 0. |
| `8a22ea90` | Part 0: three test debts | Sound. |
| `55e6c030` | Part A: measured | Sound. Its cause labels match the hand arithmetic above. |
| `c2e6236b` | Part B: read rows priced by their fields | **Sound.** See the notes. |
| `13a8af49` | Part E: the swap priced | Sound. The mixed-routine test on the Pit Fiend is a fair case. |
| `4755372d` | Part C2: a rename follows into the Multiattack | Sound. |
| `392081bb` | The maker plan and M0 | A good plan; three comments below. |
| `d135e5ab` | Delete all keeps the daily count | Sound; committed with this audit. |
| `926868d0` | The shared library module (maker M1, step 1) | A faithful move; committed with this audit. Not used by a page yet. |

## Notes

1. **Part B's rounding change was right.** The stored counts should follow what the page shows; the typical figures
   keep the unrounded numbers.
2. **The two tests that changed monsters still test what their orders meant.** The spell block's "form-made equals
   typed" needs spells that count, so the Pit Fiend without its Multiattack serves; the end-to-end spell block test is
   about the form's flow, and the Young Black Dragon serves.
3. **One thing for the generator order, not a defect today:** the generator's checker (`dmgRead`, `reskin/checker.mjs`)
   now holds two reads side by side. Its damage figure comes from the read that prices rows by their fields; its
   routine parts (`sustainedOf`) still come from the sentence. No recorded sheet changed, and no stored finding changed,
   on either forty. When the generator order makes the engine read by fields throughout, this is where it starts.
4. **The reader is a little lenient in two places** (Part A): it reads "*Success:* Half damage only." and drops the
   word, and it reads 2014 Multiattacks with capital attack names. Neither misprices anything, and Part C2 checks the
   sentence comes back exactly before it rewrites one. Worth tightening when the maker's paste start reads rows.
5. **The maker plan:**
   - M0.1's second 2024 source needs a cleaner harness before its numbers are quoted (some misses are the test
     splitting the file); the two real weak spots, 2014 spell lists and the rendered-page CR line, are the parser's, and
     fixing them helps the converter page too.
   - M1's order is right: the library module first (done), then the generator switched onto it with its tests as the
     gate, then the workspace component, then the maker page.
   - M3 needs its board; I will draw it when asked.

## The list as Opus kept it


**For:** Fable, when the owner next switches to it. **Started by:** Opus, 11 December 2026. The owner: "fable will need
to check our work in a couple of days. Let's continue to make summaries for that audit later."

Opus: after every part of `scripts/smoke-evidence/HANDOFF-generator-fills-fields-order-2026-12-11.md` (and anything else committed without
Fable), add a row to the queue and a "what to look at" note. If a part stopped, say so **at the top of this file**.
Fable: audit each row, write the result beside it, and delete this file when the queue is empty and nothing is stopped.

### Stopped, waiting for Fable

**Fable, 11 December evening:** both stops below are answered in the stage 6 order, section 11. Part C as written is
withdrawn (a generated sheet stays sentences; the rename moves to the editor as Part C2), and the five swap monsters
get a pricing rule (Part E). Each waits on Kenji's yes, then Opus builds. Part B's diff is still to be audited.

- **Part C cannot start as written** (found in Part A, A3; not built). A replay compares the whole stored sheet, every
  key, so the new `fields` and `id` keys on generated rows would make every replayed sheet differ (77 of them). The order says to stop
  rather than change what the replay calls exact. Fable or Kenji: decide how a replay should compare once generated
  rows carry fields (for example, compare with those keys taken off, behind a named option). Also from A4: today's
  editor hides Re-roll and "Built on" on any row with fields, so Part C needs the "read by the page" mark to bring them
  back.
  **The owner on Re-roll, 11 December:** "Reroll should always be there on generated creatures." Any row can be
  rebuilt by the model from what surrounds it; Re-roll is hidden only on a row a person built by hand in a form, and
  hand-building is the maker's work, not reached yet. So the editor question is settled for Re-roll; "Built on" was
  not asked. Snag 1 (how a replay compares) is still open, so Part C stays stopped.
- **Five 2024 monsters stay priced as today in Part B**: the Ice Devil and the four lycanthropes, whose Multiattack
  "can replace one attack with a Tail attack". The fields hold the swap and their price leaves it out (Ice Devil 72;
  its best routine is 81; today 99). Pricing the swap is a change to the damage read for Fable to plan.

### The queue

| Commit | What | Report | Audited? |
|---|---|---|---|
| `4f524566` | The sheet bar's two Details links read "Hide details" while open | `scripts/smoke-evidence/HANDOFF-details-link-wording-report-2026-12-09.md` | **Yes, 11 Dec (Fable).** The change is right. One gap, now Part 0 item 1 of the stage 6 order: only one of the bar's two mounts is tested |
| `17b631c9` | The stage 5 report records the owner's ruling: Done stays burgundy | (the report) | Yes, 11 Dec: one line of notes |
| `30410448` | This file, and its entry in the plans index | | Yes, 11 Dec |
| `8a22ea90` | Stage 6, Part 0: three test debts | `scripts/smoke-evidence/HANDOFF-generator-fields-part-0-report-2026-12-11.md` | No |
| `55e6c030` | Stage 6, Part A: measured, no product code | `scripts/smoke-evidence/HANDOFF-generator-fields-part-a-report-2026-12-11.md` | No. Kenji said yes, 11 Dec |
| `c2e6236b` | Stage 6, Part B: the page prices a row its reader reads by its fields | `scripts/smoke-evidence/HANDOFF-generator-fields-part-b-report-2026-12-11.md` | No |
| `13a8af49` | Stage 6, Part E: a Multiattack that swaps in another attack, priced (measured, then built on Kenji's yes) | `scripts/smoke-evidence/HANDOFF-generator-fields-part-e-report-2026-12-11.md` | No |
| `4755372d` | Stage 6, Part C2: a rename in the editor follows into the Multiattack | `scripts/smoke-evidence/HANDOFF-generator-fields-part-c2-report-2026-12-11.md` | No |

### What to look at

1. **Part 0.** Tests and one script only. Look at the eye-ray case: no SRD monster has a ray table, so the row is one I
   typed onto the Pit Fiend; check its sentence is a shape the ray read takes (it went red when the guard was removed,
   so the read did see it). The menu-option case uses "once a fight" on the option; whether a GM would choose that on a
   breath option is a question for the editor, not for this test.
2. **Part A.** Check the cause labels in `scripts/measure-generator-fields-part-a.mjs` (`causeOf`): they compare the
   damage read's parts before and after, and a sheet can carry two labels. "Multiattack count read (1 → N)" appears with
   "mixed" on most sheets because a "one X and one Y" sentence read as one attack. The A2 grouping was a scratch
   script; its counts are in the report. Two readers' leniencies to look at: "*Success:* Half damage only." is read and
   the word dropped (2 rows), and the reader takes the generator's capitalised 2014 Multiattacks.
3. **Part B.** Four things to look at:
   - **One change beyond the order** (report section 4): the stored Overall counts now judge damage per round rounded,
     as the page does, because the Green Dragon Wyrmling's 27.33 landed on a band edge and the page (27) and the file
     disagreed by one. Typicals and widths still use the unrounded figures. The other choice, the page judging
     unrounded, would change what the page shows.
   - **The typical figures differ a little from Part A's table** because the five swap monsters stay as they were:
     2024 CR 2 goes 15 → 16 (Part A said unchanged), and the 2024 band's high edge is 1.40 (Part A said 1.42).
   - **About fifteen earlier tests were updated**, each with a dated note; the report lists them. Two changed what
     they use, not just a number: `spell-block` unit test 5 uses the Pit Fiend without its Multiattack, and the
     `statblock-spell-block` end-to-end test 9 uses the Young Black Dragon. At 113 the Pit Fiend's attack round beats
     every 1/Day spell, so neither would prove anything. Check that both still test what their order meant.
   - **The change stayed in the read the generator's checker shares**, because both replays were exact. That means
     a future generation could price a mixed Multiattack differently mid-build; nothing in the two forties did.
4. **Part E.** The rule picks the weakest single attack to swap out; no SRD monster tests that choice (each of the five
   makes one kind of attack), so test 4 builds a mixed routine on the Pit Fiend; check it is a fair case. Also check
   the three CR 2 monsters that cross the band edge when CR 2's typical returns to 15 (Merrow, Saber-Toothed Tiger out;
   Sea Hag in): Part B had briefly moved them the other way.
5. **Part C2.** Editor only (`followRename` in `SheetEditor.vue`). Check the id handling: the read gives ids on a copy,
   and the edit copy is given ids the same way only when the Multiattack takes its fields; test 4 (open and save
   changes nothing) guards it. The rename is applied on every keystroke, so the first letter typed converts the
   Multiattack to fields and the rest follow by the existing rewrite. Six legendary actions on the recorded sheets name
   an attack and do not follow, as ordered.

### Carried into the stage 6 order, so not lost

- The Details test covers one of two mounts: Part 0, item 1.
- Three reads that skip a declared row have no test (eye rays, the spell block, a limited menu): Part 0, item 2.
- For the owner to glance at when he likes: the edit bar reads "Hide details" as soon as editing starts, because the
  panel opens with the editor (`scripts/smoke-evidence/details-link-wording-2026-12-09/editing-open.png`).

### Waiting on the owner

- `plans/HANDOFF-generator-to-the-cards-2026-12-02.md`: built 4 December, still waiting on Fable's and the owner's read.
- The two yes-or-no points in the stage 6 order: after Part A (does the page price read rows by their fields?), and,
  only if Part C stops, whether generated rows may change in the editor.
