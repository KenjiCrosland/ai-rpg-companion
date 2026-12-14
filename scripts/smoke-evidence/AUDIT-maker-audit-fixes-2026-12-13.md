# Audit: the three maker fixes and the templates' original CR

**For:** Kenji; then Opus for the one fix. **From:** Fable, 13 December 2026. **Audited:** commit `157f2427` (built by
Opus to `plans/HANDOFF-maker-audit-fixes-order-2026-12-13.md`, plus the origin CR fix Kenji asked for mid-build).
**Report read:** `HANDOFF-maker-audit-fixes-report-2026-12-13.md`.

## Verdict

**Sound, with one small fix.** All four pieces do what was asked, each new test goes red when its subject is taken out,
and the origin CR fix is the right one: the "original CR" now comes from our SRD data by the monster's exact name, and
a card built from several monsters claims no single CR. The fix: on a phone the new "placeholder name" tag squeezes the
name box (finding 2.1).

## 1. What I checked myself

| Check | Result |
|---|---|
| Every unit test in the repo | 9,137 passed (426 suites) |
| The maker at 400 px, by eye | no tool menu; the bar holds only Menu; the one select on the page is the CR picker |
| The editor's name line at 1440 px, by eye | name box 568 px, the tag beside it, aligned |
| The editor's name line at 400 px, by eye | **the name is cut off** (finding 2.1) |
| The generator's editor | name box the full 694 px of the header, no tag: unchanged |
| The cards at CR 19 in the browser | "built from Tarrasque (adjusted -11 CR from original CR 30)", "built from Kraken (adjusted -4 CR from original CR 23)" |
| The origin count, again (see 3.1) | 36 one-monster origins, 5 had the wrong CR; 17 blends |
| The name cut against our data (see 3.2) | 0 of 1,310 ability names in the 2024 SRD have a full stop or colon inside |

No replay: the only generator file touched is the editor's template and one style line. Agreed with the report.

## 2. Finding to fix

### 2.1 On a phone, the tag squeezes the sheet's name out of view

At 400 px the name box and the tag share one line: the box is 168 px wide and the name, set at 28 px, shows as
"Unnamed (". The GM cannot read the name of the sheet they just opened. The end-to-end tests ran at desktop width.

**Fix** (`SheetEditor.vue`, two style properties): the name line wraps, and the name box asks for a width a name fits
in, so on a narrow screen the tag drops under the box (`.sheet-editor__name-line { flex-wrap: wrap; }` and the name box
`flex: 1 1 24rem`). **Test**, in `maker-template-sheet.spec.js` at 400 px: the name box is as wide as the size field
under it. Mutation proof: the wrap removed, red.

## 3. Notes, no action

- **3.1 The report's "15 differ" mixes two things.** Of the 53 named origins, 36 are one published monster and 17 are
  blends. **Five** one-monster cards printed a wrong original CR: Tarrasque (17, published 30), Kraken (17, 23),
  Doppelganger (2, 3), Phase Spider (5, 3), Guard Captain (5, 4). The 17 blends printed one "original CR" that was the
  template's own and no single monster's; they now print none. The report is corrected.
- **3.2 The name cut is low-risk.** No ability name in the 2024 SRD has a full stop or colon inside it; 4 of 1,486 in
  the 2014 data do, all of one kind ("Multiattack. (Vampire Form Only)"). An invented name that does ("St. Elmo's
  Bite.") is cut to "St", which is what the plain-text patterns already make of it; its damage is read either way.
- **3.3 The numbering** ("Unnamed Grappler 2") is as ordered, and the encounter tool's reader lists both. **Kenji
  ruled it fine the same day**, expecting a freed name to be used again. It is, checked in the browser: three opened
  give "Unnamed Grappler", "… 2", "… 3"; rename the first, and the next one opened is "Unnamed Grappler" again (the
  lowest free name in the folder; the first carries no number).
- **3.6 Blended cards say nothing about scale** (Kenji, the same day): "CR 1 template built from Scout and Spy" stays
  as built.
- **3.4 Sheets saved nameless before this commit stay nameless.** Only dev browsers hold any; nothing was released.
- **3.5 The origin test still reads our wording by pattern,** as it did before; the numbers it checks now come from
  the SRD data.

## 4. Audit of the phone fix (commit `07f10d2c`), the same day

**Right at 400 px and 1440 px, where it was checked; wrong in between.** My order gave the name box an asking width of
24rem, and that number was mine and unmeasured. Measured now at every 10 px from 320 to 1440, with the tag beside the
name whenever the line has room for 24rem plus the tag:

| Name | Cut off because the tag is beside it |
|---|---|
| Unnamed Grappler | 8 widths between 480 and 830 px |
| Unnamed Regenerator (the longest) | 18 widths between 480 and 880 px |

Two bands, because the sidebar appears at 768 px and the sheet narrows again: about 480 to 560 px, and 800 to 880 px.
The second holds an iPad held upright (810 to 834 px), where "Unnamed Grappler" is cut.

**Fix, measured before ordering:** an asking width of **36rem**. With it, at every width, no name is cut while the tag
sits beside it (tried with the override in the browser, on "Unnamed Grappler 4" and "Unnamed Regenerator 4", longer than
any name a GM gets first), and the tag is still beside the name at 1440 px. 30rem and 34rem each leave some widths.
Ordered as section 5b of `plans/HANDOFF-maker-audit-fixes-order-2026-12-13.md`.

**Not the tag's doing, and not ordered:** under about 430 px the longest names do not fit the name box even at the
line's full width, because the name is set at 28 px. That is the sheet editor's own title size on any long monster
name, on the generator too.

The whole end-to-end suite on `07f10d2c`: **238 passed**.

## 5. Audit of the asking width (commit `237209a2`), the same day

**Sound. Nothing left to fix in this order.** Checked myself, on the committed value:

| Check | Result |
|---|---|
| The maker, "Unnamed Regenerator 3" (the longest name, numbered), every 10 px from 320 to 1440 (113 widths) | never cut off by the tag; beside the name at 70 widths, where the box is at least 368 px |
| The same sheet at 820 px, by eye (an iPad held upright) | the whole name reads, the tag under it |
| The generator's editor, every 20 px from 320 to 1440 | the name box is the whole line at every width; no tag |
| The new test | reads the layout, not our wording; red with 24rem back (Opus's proof) |
| The whole end-to-end suite | 239 passed |

Still true and still not ordered: under about 430 px the longest names do not fit the name box at its full width,
because the title is set at 28 px (section 4).
