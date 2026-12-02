# Work order: the generator relaunch (Release 1 of the maker brief)

Fable to Opus, 13 December. **Do not start until the owner says go.**

This is page work on the statblock generator. **Nothing in the generation pipeline changes.** It is the
first of three releases in the owner's brief "Statblock generator and maker: presentation and
transparency brief" (1 December): Release 1 is this order, Release 2 is the stat block maker, Release 3
is the body catalog. The brief is not in the repo; everything Release 1 needs from it is written out
below, strings included. The owner's mockups are on his own canvas; ask him for them if a layout
question is not answered here.

Read first:
- `parchment.md` and `src/parchment/CLAUDE.md`: the design system. Read both before any styling.
- `tests/README.md`: the end-to-end suite's rules, before touching a Playwright spec.
- `src/tools/statblock-generator/CLAUDE.md`.

## 1. Why

The page hides its best facts. The footer says the AI never chooses the numbers, that the free plan is
5 generations per 24 hours and that premium is $5 a month; the first screen says "CR-checked for you"
and the finished sheet shows none of it. The headline says "in seconds" and a generation takes about
45. On a finished sheet all seven actions sit under the card, out of sight on a normal-length block.

The owner's four wording rules: say who does what, as two strengths; claim only what the code does;
show a limit before the visitor hits it; name the benchmark.

His release gate (13 December) has three questions. This order is mostly the second: **whatever the
page says about a sheet must be true.**

## 2. What is true today (read off the code, 13 December)

- `StatblockGenerator.vue` line 71: `<h1>` "Build custom D&D 5e monsters in seconds", then the tagline
  "…every number computed and CR-checked for you."
- The form (lines 79 to 112): rules switch, Name or concept, Combat role and Challenge rating, the role
  help line, **Description / special instructions** (a 4-row textarea), **Creature is a spellcaster**,
  then the Generate button.
- The quota gate is `src/util/can-generate-statblock.mjs`: cap 5, window 24 hours, private windows
  refused with a toast after the click. `remainingFromQuota` (`quota-storage.mjs`) already returns the
  count; `QuestHookTab.vue` shows how the item generator displays it.
- The stage labels exist (line 388 on): "Locking the numbers…", "Writing abilities…", "Checking our
  work…", "Finalizing the name…".
- The card's top row is `.statblock-tabbar` (line 139): edition tabs left, column toggle right.
- The seven actions are emitted by the card components (`Statblock.vue` for 2014, `Statblock2024.vue`
  for 2024): move-to-folder, use-in-encounter, create-npc, delete, toggle-export, toggle-regenerate,
  and Edit, whose state (`isEditing`) lives inside the card.
- Export is a panel under the card: `components/StatblockExports.vue`.
- The premium callout (`PatreonCallout`, two copies in the file) names no price.
- The only balance display is the 2024 card's edit-mode hints (`bandHints`, `Statblock2024.vue` line
  362): the linter's `correctable` findings against the body's fitted budget.

## 3. Part A: the check line (do this first; it is the part that can be wrong)

### The measurement this rests on

The edit-mode hints use the linter's bands: hit points 0.75 to 1.35 of the budget; AC, attack bonus and
save DC within 1. Through the page's own code path, **61 of 96 recent generated sheets show a finding**,
and the same bands flag 194 of 329 official SRD monsters on at least one stat. A line that says "in
band" under those bands would be false on most of our own sheets and most published ones.

**The owner's ruling (13 December): the band is the middle 80% of published monsters.** "Above" means
higher than 9 in 10 of them. Measured by Fable with bands pooled over the CR and one either side:

| | Official monsters clean on all four stats | Generated sheets clean |
|---|---|---|
| 2024 rules (SRD 5.2, `srd52-monsters.json`) | 248 of 329 | 49 of 64 |
| 2014 rules (SRD 5.1, `PRINT_2014`) | 238 of 327 | 24 of 33 |

So a generated sheet comes back clean about as often as a published monster does, which is the honest
claim. Each edition is compared with its own published monsters.

### Build

1. **A frozen bands file**, `src/data/published-bands.json`, written by a script in `scripts/` from the
   two corpora, in the manner of `cr-table.json` ("frozen numbers; the page never parses SRD text").
   Per edition and CR, for hit points, armor class, attack bonus and save DC: the 10th and 90th
   percentile, how many monsters they came from, the CR range pooled, and the monsters' names.
   - **Pooling (Fable's default; the owner may overrule):** the CR itself and one either side,
     widening one step at a time until at least 20 monsters are in the pool. CR 20 alone has 8
     monsters within one step and CR 28 has none, so a fixed window is too thin at the top.
   - A stat with fewer than 5 readable values in its pool has no band.
2. **One pure function**, `balanceCheck(sheet)`, in a new module beside the linter. It returns:
   - for each of the four stats: the sheet's value, the band, and a verdict of `below`, `in`, `above`
     or `unknown` (the sheet's value could not be read, or the pool has no band);
   - the arithmetic findings: facts, not judgments. Take them from `lintStatblock`'s existing rules
     (the hit point total against its hit dice, a damage average against its dice, and the like). **List
     the rule ids you count as arithmetic and report the list; do not write new rules.**
   - the source: how many monsters, the CR range, their names.
   - Read each stat with a reader that already exists (`attackRowsOf` in `checker.mjs` reads the attack
     bonus in both editions; the linter reads save DCs). Do not write a third copy; if a reader has to
     be lifted to be shared, lift it.
3. **Damage per round is not shown in this release.** `sustainedOf` reads print's "one Beard attack and
   one Glaive attack" as one attack (the Bearded Devil reads 8 for 15, the Balor 43 for 78), and the
   table's damage target sits above what published monsters deal. It comes with Release 2.
4. **The check line**, one line on the sheet bar (Part C): "Checked against published CR 4 monsters: in
   band", or "…: 1 arithmetic error, 2 above band". Where the pool spans more than one CR the line and
   the source say so truthfully ("CR 3 to 5").
5. **Details** opens a short panel: the four stats, each with its value, the band and the verdict; the
   arithmetic group ("No arithmetic errors" when clean); "Advisory only. Your sheet saves either way.";
   and the source line "Compared with 52 published CR 3 to 5 monsters. See which", which opens the
   names. A clean sheet shows "in band" and "No arithmetic errors"; it does not disappear.
6. **The edit-mode hints read the same check.** Today's hint list would say "AC 18 outside ±1 of budget
   15" on a sheet whose check line says "in band". One page, one verdict: in edit mode the band lines
   come from `balanceCheck`, live as values change. The linter's own band rules stay in the linter for
   the engine's use; they are no longer shown to the visitor. (This goes one step past the brief's
   Release 1 list, which let Details open the linter's findings. It is here because the two would
   contradict each other on the page. The owner has been told.)
7. Both cards get the line: the check runs on 2014 sheets against the 2014 bands.

## 4. Part B: the first screen

1. Headline: **"Describe a monster. Get a finished statblock."**
2. Description: **"Balanced, export-ready D&D 5e statblocks in 2024 or 2014 rules, from one sentence or
   none."**
3. One line under it: **"AI writes the monster. A rules engine does the math."**
4. **"Add details"**: the description textarea and the spellcaster checkbox move behind this control.
   Name or concept, Combat role and Challenge rating stay visible. At a 1408 by 679 window the Generate
   button must be on the first screen. A sheet loaded from the library that has a description or is a
   caster opens the control, so Regenerate never hides what it will send.
5. Under the button, one line: **"4 of 5 free generations left today · Takes about a minute"**. Free
   plan only. The count comes from `remainingFromQuota`; the cap stays 5.
   - A tooltip on the count says what counts: generations and edition conversions count; editing,
     checking and exporting do not. **Confirm in the code that an edition conversion spends the same
     quota before writing that sentence**; if it does not, say what is true.
   - At zero: **"No free generations left today. Resets at 3:40 PM. Premium is $5 a month for unlimited
     generations."** The reset time is the visitor's local time, from the quota's first-generation time.
   - In a private window, in place of the count: **"Free generation needs a standard browser
     window."** Detect it when the page loads (`detectIncognito`, as `can-generate-statblock.mjs` does
     after the click), not only after the click. The check after the click stays.
6. The premium callout says the price: **"Premium is $5 a month: unlimited generations, library backup,
   and sync across devices."** Both copies of the callout in the file become one.
7. The PHP templates (`wordpress/rpg-companion-statblock-generator.php` and the premium one) print the
   server-side copy and FAQ. Read them and change only a sentence the new page would contradict (a
   "seconds" claim, a limit stated differently). Report what you changed.

Not in this release: the link to the maker and the tool-dropdown entries (the maker does not exist
yet), and the "Saved in this browser only" note on the library sidebar.

## 5. Part C: the finished sheet

1. **A sheet bar** on the card's top row, the row that holds the edition tabs and the column toggle:
   - the check line with **Details** (Part A);
   - **Use in encounter**, as the primary button;
   - **Export**, as a menu, not a panel: Copy as Markdown, Copy for Foundry VTT, Copy for Improved
     Initiative, the Roll20 extension link, and "How to import", which scrolls to the existing help
     accordions. Each copy action confirms itself where the visitor is looking. (The owner's live test:
     the first click on Export looked like it did nothing.)
   - **Edit**. The card owns its edit state; give the card a prop or an exposed method, whichever the
     two cards already favour, and do not copy the edit logic out of the card.
2. The bottom row keeps every action. Use in encounter, Export and Edit appear in both places.
3. **While it generates:** keep the four stage labels. When the last stage ends, the check line appears
   where the stage note was pointing, so "Checking our work…" hands over to its result.
4. The bar must hold at phone width (about 400 pixels): the actions wrap or collapse into a menu.

## 6. Tests: the categories, for the owner's approval with this order

The owner's rule: test return values and data integrity; copy and layout are reviewed by hand; **no
test asserts on a string of copy.**

1. **The counter's state**, as a pure function of the quota: the count left, zero with its reset time,
   a private window, an unreadable quota, premium. One test per state.
2. **The bands file's integrity:** running the script again reproduces the file exactly; every CR has
   its pool size and names; the low end never exceeds the high end; the pool reaches 20 or says why not.
3. **`balanceCheck` on values:** a value below, inside and above its band; a stat that cannot be read
   returns `unknown` and never a failure; a CR with no band returns `unknown`; a 2014 sheet is judged
   against the 2014 bands.
4. **Official monsters through the check:** both corpora run without an error; the share clean on all
   four stats is what the bands define (2024: 248 of 329; 2014: 238 of 327, within the difference the
   pooling rule makes); the arithmetic group is clean on them, with every exception listed in the report.
5. **Generated sheets through the check:** the recorded sheets of both forties run without an error and
   none returns `unknown` for a stat the sheet plainly has. Report the share clean.
6. **End to end (Playwright, mocked):** a generation completes with "Add details" closed; the details a
   visitor typed still reach the request when it is open; the Export menu's copy actions put the same
   text on the clipboard that the panel did; Edit from the sheet bar opens the card's edit mode; the
   existing statblock specs pass or are updated where a control moved.

## 7. How it is judged

- `npx jest src/tools/statblock-generator src/util --maxWorkers=2 --silent`, `npm run build`, and
  `npm run test:e2e:mocked`.
- **Both forties replay exactly** (GM 39 of 39, canary 38 of 38). This order may not change a sheet.
- By hand on the dev server, reported with screenshots: the first screen at 1408 by 679 and at phone
  width; a finished sheet in each edition with the bar; Details open on a clean sheet and on one with
  findings; the counter at 4 of 5, at zero and in a private window; edit mode with the check moving as
  a value changes.

## 8. Stop and report instead of pressing on if

1. Any forty sheet stops replaying exactly.
2. The check cannot read a stat on a generated sheet that plainly has it, for more than a handful of
   sheets: the reader is wrong, not the sheets.
3. The share of official monsters clean is far from the measured figures above: the bands file is wrong.
4. Showing the count needs a change to how the quota is stored or spent.
5. Anything here seems to need a word list, or a rule that reads meaning from ability text.

Order of work: Part A's data and function with their tests, and report the arithmetic rule list and the
measured shares. Then Part B, then Part C, then the end-to-end pass and the screenshots.

## 9. Not in this order

The maker page and its starts; the five-stat display, damage per round, the "Judged as" control,
one-click arithmetic fixes and jump-to-row (Release 2); a CR control in edit mode; the body catalog
(Release 3); any change to generation.

Generator fixes parked on 13 December, with their traces, are section 6 of
`scripts/smoke-evidence/HANDOFF-damage-names-report-2026-12-13.md`. Also ruled and not built: a
legendary action with a damaging name may be paid in damage (the price is proposed, not ruled).
