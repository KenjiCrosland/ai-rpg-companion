# Work order: balance feedback where the GM is editing (Fable to Opus, 3 December)

**Do not start until the owner says go.** Page work only: no generation numbers change, and both forties must
replay exactly. Do this before `HANDOFF-generator-to-the-cards-2026-12-02.md`.

From the owner's brief "Balance check in edit mode: inline feedback, strip, and side panel" (3 December, a Claude
Doc; read it with the Artifact tool). Fable reviewed it against the code at `d7bf0241`. The brief's plan stands;
section 2 lists what the review corrected. Where this order and the brief differ, this order wins.

Read first: `components/SheetBar.vue`, the edit-mode sections of `src/components/Statblock2024.vue` and
`src/components/Statblock.vue`, `format-2024/balance-check.mjs`, `format-2024/spell-damage.mjs`, and
`parchment.md` before styling.

## 1. Why

In edit mode the feedback is in the wrong place. The full check sits above the card, so with it open the sheet
starts below the fold. The card's own feedback is a text list above the form. The GM changes a number low on the
card and has to scroll up to see what it did.

The brief's answer is three levels reading one result:
- a line beside each field or section;
- a one-line strip pinned above the sheet;
- the full check out of the way: on demand in read mode, beside the sheet in edit mode.

## 2. What the review found (measured 3 December)

**Right as written:** every line number in the brief's wording table matches `SheetBar.vue`; `balanceCheck`
already returns each stat's value, band, verdict, position and offset, the three badges and
`damageWorking.rounds`; `hpFixes` exists; both cards already run the check on the live edit copy.

**Corrected:**

1. **The bar is stale while editing, which is worse than the brief says.** `SheetBar` reads the saved sheet
   (`props.monster`). While the GM edits, its line and Details do not move at all; only the card's hint box is
   live. So today the bar can say "on target" above a sheet being edited into something broken. The strip and the
   full check must read the live result in edit mode. See Part D.
2. **The sheet column scrolls inside its own box.** `.generator-container` (`StatblockGenerator.vue`) is 100vh tall
   with `overflow-y: auto`. A pinned strip works inside it (`position: sticky; top: 0`). A side panel cannot live
   inside it without being clipped, so it is a sibling column.
3. **The side panel's breakpoint is about 1,700 px, not 1,600.** Library sidebar 400, sheet column up to 940, panel
   340, plus gaps. Most laptops are narrower. See the owner's decision 2.
4. **Ties for the highest attack bonus are the normal case, not the odd one.** Two or more attack rows share the
   highest bonus on 71 of 329 SRD monsters in 2024 and 143 of 327 in 2014. Save DC ties: 52 and 41.
5. **A Multiattack that names two or more different attacks is priced as the best one, times the count.** That is the
   damage read's shortcut (`sustainedOf`), and it applies to 65 SRD monsters in 2024 and 89 in 2014 ("one Bite and
   two Claws" is read as three Bites). A "not counted" tag on the Claw row would be true of the reader and false of
   the monster. See Part C and decision 3.
6. **Other rows that add damage:** legendary damage is in every round (27 and 25 SRD monsters). The read can also add
   an aura, a ray table and an at-will area row that replaces an attack; none of those fires on an SRD monster, but
   they do on generated sheets, and `sustainedOf` does not say which rows they were.
7. **The zone 3 sentence is false for two monsters.** The page says "beyond any published monster at CR 1 or higher",
   but in 2014 the Quasit (hit points 32% of typical) and the Tarrasque (save DC 6 under) are past the lines Fable
   proposed. See decision 1.
8. **"About 330 per edition" is not in the data file.** It stores the count without beasts (240 and 232). Store the
   full count (329 and 327) for the tooltip.
9. **There is no maker page yet.** The brief's "maker sheets: panel open by default" is not in this order.

## 3. Part A: wording, "SRD monsters"

- Change every string in the brief's table (all in `SheetBar.vue`; the line numbers are right). A number or
  comparison computed from the repo's SRD files says "SRD monsters". "The Monster Manual" stays only where the page
  says what Blog of Holding fitted its card to.
- Rename the field: `source.published` (`balance-check.mjs`) and `table.published` (`expected-values.mjs`, and
  the key in `expected-values.json`) become `srd`. Update the tests that read it.
- Store each edition's full SRD count in the data file. On the source line, "SRD" gets the tooltip the brief gives,
  with that count.
- Fix the one stale comment that says "published middle 80%" (`Statblock2024.vue`).
- **The PHP FAQ** (`wordpress/rpg-companion-statblock-generator.php`, lines 332, 358, 373) says "official monsters".
  Change the two that describe our own data to "SRD monsters". Leave the sentence about damage following "the
  Dungeon Master's Guide's damage bands" alone and list it in the report: it describes the generator, and the
  generator order changes what is true there.

## 4. Part B: readers say which row

The component must not work out which rows were used. Add readers; do not change what the existing ones return
(`maxAttackBonusOf` and `saveDcsOf` are called elsewhere).

- **Attack bonus and save DC** (`lint.mjs`, beside the existing readers): return the value with every row that holds
  it, in sheet order, each as `{ section, entry }` with `entry` the row's name, the form lint findings already use.
- **Damage** (`spell-damage.mjs`, `bestThreeRounds`): each round carries the rows behind it.
  - A limited ability or a spell: its own row (the Spellcasting row for a spell).
  - An "attacks" round: the Multiattack row if there is one, the attack row the routine was priced on
    (`sustainedOf(...).used`), and every other attack row the Multiattack names, marked as priced at the first one's
    damage (finding 5).
  - Legendary damage: its row, marked as added to every round.
- **Aura, ray table, at-will area swap** (finding 6): extend what `sustainedOf` returns so these name their rows too.
  This is an addition to `reskin/damage-read.mjs`, which generation shares: add fields, change no existing one, and
  let the forties' replay prove nothing moved.
- **A row with dice that no reader names** is "not counted". A row a reader names in any way is never "not counted".
- `balanceCheck` passes the locations through on the attack bonus, save DC and damage stats.
- One helper finds a row from `{ section, entry }` on either card. `placeOf2014` (`edit-help.mjs`) already maps the
  2014 card's rows.

## 5. Part C: the lines and tags in edit mode, both cards

All wording comes from the one result; copy is reviewed by hand.

- **Armor class and hit points:** a line beside each input, as the brief's table gives it (inside the band,
  outside, zone 3, cannot be read). The hit point fixes stay beside the hit point field.
- **The Actions section:** one line at its top with attack bonus, save DC and damage per round, then the best three
  rounds. An empty section says "not enough info yet".
- **Row tags** name a row's part in a number and carry no verdict:
  - "sets attack bonus" and "sets save DC": on the first row in sheet order that holds the highest value, with "and
    N other(s)" when rows tie (finding 4; the brief's recommendation);
  - a limited ability or spell in the best three: what it counted for;
  - the attack the routine was priced on, and the Multiattack: what a round counted for and in how many rounds;
  - another attack the Multiattack names: counted at the priced row's damage (decision 3);
  - a legendary row that adds damage: counted in every round;
  - a damaging row no reader names: "not counted", muted, with a tooltip giving the reason.
- **The reassurance** ("SRD monsters do this too") becomes the tooltip on an outside-the-band marker.
- **Retire `bandHints`** and the `sb24-edit__hints` block once the lines cover what it said. Arithmetic findings
  already show beside their rows; a finding with no place of its own must still show somewhere, so keep a small line
  for those under the card's header.
- Build both cards. If the 2014 card cannot carry a part without a rewrite, ship that part on 2024, leave 2014 as it
  is for that part, and say so in the report.

## 6. Part D: one live result, the strip

- **One result while editing.** Each card already computes the check on its live edit copy. The card gives that
  result to the page (an event or an exposed value), and the page hands it to the bar. In edit mode the strip, the
  field lines, the row tags and the full check all read that one result. In read mode the bar reads the saved sheet,
  as now.
- **The strip** is the bar's check line in edit mode: the overall verdict and five offsets, a few words each, and a
  Details control.
  - Pinned to the top of the sheet column (finding 2). Fixed height; values change in place. On a narrow screen it
    wraps to two lines and holds that height.
  - Each offset is a button that scrolls to its field or section and puts focus there. Damage, attack bonus and save
    DC go to the Actions line.
  - Only an offset outside the band is tinted; zone 3 uses the unbalanced styling.
  - A change of the overall verdict is announced politely to screen readers; a keystroke is not.
- Read mode keeps the short line it has now.

## 7. Part E: the full check as its own component, and where it opens

- Lift the body of Details out of `SheetBar.vue` into its own component. Read mode looks the same afterwards.
- **Read mode:** under the bar, from Details, closed by default. Unchanged.
- **Edit mode:** beside the sheet, never above it. Where "beside" is depends on decision 2. Until the owner answers,
  build the component and the read-mode use, and the phone layer (a layer over the sheet, below the strip, closed
  with one action, restoring scroll and focus).
- Rows in the full check jump to their field, like the strip's offsets.
- An open or closed choice is remembered for the session.
- Measure the real breakpoint in the browser and report it.

## 8. The owner's decisions

1. **Make the zone 3 sentence true.** Move two lines so no SRD monster at CR 1 or higher is past any of them: hit
   points under 30% of typical (was a third; the Quasit is at 32%), and save DC more than 6 under (was 4; the
   Tarrasque is 6 under), keeping more than 4 over. The owner's ladder is unchanged: 40 and 22 hit points at CR 10 are
   still zone 3. Fable's recommendation: yes. Otherwise the sentence must say "all but two".
2. **Where the full check sits in edit mode.** The brief: a right-hand panel on wide screens, a layer below that,
   and if the breakpoint is above about 1,440 px, collapse the library to a rail. Measured: about 1,700 px. Fable's
   recommendation: while editing, show the full check in the library sidebar's place on the left (it is already
   400 px wide and pinned), with one control to return to the library; a phone gets the layer. No new column, and it
   works on every laptop.
3. **The tag on an attack the Multiattack names but the read did not price** (finding 5). Fable's recommendation:
   "in the Multiattack: counted at Bite's damage", with the read's shortcut fixed later in the generator order
   (added to its section 7d).
4. **The test categories** in section 9.

## 9. Tests: the categories, for the owner's yes

Return values and data, never the wording of a string.

1. **Row locations are right.** Over the SRD monsters of both editions: the rows returned for attack bonus hold that
   bonus; the rows for save DC hold that DC; the amounts on the rows named for the best three rounds add up to the
   damage reported.
2. **Ties are stable.** Rows that tie come back in sheet order, the same every time; the counts in section 2 are
   pinned.
3. **Nothing to point at.** A sheet with no attacks, or no saves, returns no location, and the stat reads not enough
   info.
4. **"Not counted" is never wrong.** No row a reader names is marked not counted, over both SRDs and the recorded
   forties.
5. **One result everywhere.** One edit changes the strip, the field line and the full check together, and the bar no
   longer shows the saved sheet's verdict while editing (end to end).
6. **Zone 3 lines** (if decision 1 is yes): no SRD monster at CR 1 or higher is in zone 3 in either edition; the
   owner's ladder still holds.
7. **The rename and counts:** the data file rebuilds exactly; the full SRD count is stored.
8. Prove each new test by breaking the thing it names.

By hand, with screenshots in the report: edit hit points on a sheet that runs soft (the strip and the field line
change, nothing moves); a sparse CR, a rich CR and CR 0; the widths either side of the breakpoint and a phone; every
string read for "published".

## 10. How it is judged

- `npx jest src/tools/statblock-generator src/util src/components --maxWorkers=2 --silent`, `npm run build`,
  `npm run test:e2e:mocked`.
- Both forties replay exactly.
- Bundle: the shared `Statblock2024` chunk's size before and after.

## 11. Stop and report instead of pressing on if

1. Any forty sheet stops replaying exactly.
2. A reader would need to read a row's name or wording to decide its part in a number, beyond the forms the damage
   read already parses.
3. The 2014 card needs a rewrite to carry a part (ship 2024 for that part and report).
4. The pinned strip cannot hold a fixed height at phone width.

Order of work: A, B, then D (the live result and the strip), C, E.

## 12. Not in this order

The maker page; "Judged as" a role; a CR control in edit mode; pricing each attack a Multiattack names (generator
order, 7d); zone 3 for damage per round.
