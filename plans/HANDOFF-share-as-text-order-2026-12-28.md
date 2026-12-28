# Work order: "Copy as text" carries the stat block and its check

**From:** Fable, 28 December 2026. **For:** Opus. Kenji's yes of the same day ("yes write the order").

**The problem.** The Share menu's "Copy result" (built 27 December, commit `43f7d695`) copies three lines: the name,
five numbers with their typical values, and the page's address. Kenji: "I don't see the usefulness of a breakdown of a
stat block that can't be referenced." The check names rows ("Moonbeam at level 8", "Fiery Rejuvanation"), and a reader
who cannot see the stat block cannot follow it. The link already carries the monster; the text should too.

**The fix.** "Copy result" is replaced by **"Copy as text"**: the stat block, then its check, as text that reads
properly when pasted into Reddit, Discord or anywhere else. "Copy link" is unchanged.

## Kenji's rulings (28 December)

- The text carries the whole stat block. It repeats what Export offers, and that is accepted: Export is "a little
  buried", and its formats are for Homebrewery, Foundry and Improved Initiative.
- It **replaces** "Copy result". The Share menu has two items: Copy as text, Copy link.
- The stat block comes first and the check after it. The address of the maker comes last.
- Light marks only (below). No tables, and no columns lined up with spaces.
- Export is not changed by this order.

## Measured before writing

- **Row text already carries light markdown in both editions.** Of 1,318 rows on the SRD 5.2.1 sheets, 765 have
  `*italic*`, 54 have `**bold**`, 52 have "- " list lines and 76 have paragraph breaks. Of 1,472 rows on the SRD 5.1
  sheets, 518 have `*italic*` and 79 have paragraph breaks. No row has an HTML tag or an entity. So a row's text goes
  into the copy **as stored**, with nothing converted and nothing stripped.
- **Length, stat block plus check** (the 330 SRD 5.2.1 monsters, estimated with the existing markdown renderer plus 800
  characters for the check): median 1,880, nine in ten under 2,847, longest 5,122. 191 of 330 fit one Discord message
  (2,000 characters); all fit a Reddit comment (10,000). Measure again with the real writer, for both editions and the
  four homebrew fixtures, and report it.
- **The existing text outputs do not fit.** `renderStatblock2024` (`format-2024/render.mjs`) writes a markdown table
  for the ability scores and `&nbsp;`; the generator's audit and `reskin/generate.mjs` use it, so **leave it alone**.
  The 2014 sheet has only Homebrewery markdown (`statblockToMarkdown`).

## 1. The stat block as text

One plain module, no Vue, beside the link code: `format-2024/sheet-text.mjs`, exporting `statblockText(sheet)`. It
reads each edition's sheet in its own shape (never through `toLegacyModel` / `fromLegacyModel`).

**The rule: the text says what the card shows, in the card's order, with the card's labels.** Take the labels and the
order from `Statblock2024.vue` and `Statblock.vue`, not from this order. A field the card leaves out when empty is left
out here; a line the card always shows (2024 "Languages None") is shown.

**The form:**

```
**Owlbear**
Large Monstrosity, Unaligned

AC 13 · Initiative +1 (11)
HP 59 (7d10 + 21)
Speed 40 ft., Climb 40 ft.

STR 20 (+5) · DEX 12 (+1) · CON 17 (+3) · INT 3 (-4) · WIS 12 (+1) · CHA 7 (-2)
Skills: Perception +5
Senses: darkvision 60 ft.; Passive Perception 15
Languages: None
CR 3 (XP 700; PB +2)

**Actions**

**Multiattack.** The owlbear makes two Rend attacks.

**Rend.** *Melee Attack Roll:* +7, reach 5 ft. 14 (2d8 + 5) Slashing damage.
```

- The name and each section heading are bold lines of their own. Traits have no heading in 2024, as on the card.
- A row is `**Name.** text`, with the text as stored. Its paragraph breaks and list lines stay.
- The six scores are one line, each with its modifier.
- **2024 saving throws:** the card shows a save for every ability. The text adds a line "Saves: CON +10, INT +12" for
  the saves that differ from the ability's modifier, and no line when none does.
- **2014:** the header lines come from the sheet's own strings (`armor_class`, `hit_points`, `speed`,
  `saving_throws`, and so on) under the 2014 card's labels; the six scores come from the six numbers.
- **The legendary preamble** is what the card shows:
  - 2014: the sentence "The lich can take 3 legendary actions, choosing from the options below. …". Its subject is
    worked out in `Statblock.vue` (`legendaryOwnerName`). Move that into a plain helper that the card and this writer
    both call, so there is one definition.
  - 2024: the "Legendary Action Uses" line from `statblock-labels.mjs`, only when the sheet has `legendary_uses`, as the
    card does.
- An unfilled template blank (`[damage type]`) is written as it stands.
- **Line breaks that survive Reddit.** Reddit's markdown box joins single line breaks into one paragraph. So every
  line that is followed directly by another line (the header lines) ends with two spaces, which markdown reads as a
  line break and every other place ignores. Blank lines separate everything else.
- Never write "undefined", "null", "NaN" or "[object Object]". A sheet with a missing or mistyped field (a paste, a
  hand-written link saved to the library) still gets a text, without that line.

## 2. The check as text

`checkText(sheet, check)` in the same module, and `shareText(sheet, check, url)`, which joins the stat block, the check
and the last line. For the archfey:

```
**Balance check**
Balance at CR 10: 1 arithmetic error; on target
Plays roughly like CR 11 (defense roughly CR 8, offense roughly CR 13)

- Hit points: 117 (typical 150, 22% under)
- Armor Class: 16 (typical 16)
- Attack bonus: +7 (typical +9, 2 under)
- Save DC: 18 (typical 16, 2 over)
- Damage per round: 95 (typical 63, 52% over)

Hit points: HP listed 117 but formula 16d8 + 32 averages 104
Damage is the average of its three best rounds: Moonbeam at level 8: 88 (two targets) · Moonbeam at level 7: 77 (two targets) · Moonbeam at level 6: 66 (two targets), plus 18 a round from legendary actions.
Spells not counted (not priced in the SRD table): conjure fey, friends, prestidgitation, armor of agathys, hex and crown of madness.
Defense compares hit points and armor class only: this sheet's immunities (Charmed) and reactions (…) are not weighed.
Only 6 SRD monsters exist at CR 10, so these values use a formula.

Checked with Kenji's Stat Block Maker: https://cros.land/dnd-5e-stat-block-maker/
```

**Every word comes from the page's own words, never a second wording.** The functions exist:

| Line | From |
|---|---|
| "Balance at CR 10: …" | the sheet bar's `checkLine` (move it to `balance-words.mjs` so both use it) |
| "Plays roughly like …" | `playsLikeText` |
| each stat's reading | `stripText`; when it is "on typical", write only "(typical 16)" |
| an arithmetic finding | the panel's finding text, one line each |
| the damage working | `damageSum` |
| what was not counted | `damageLeftOutText`, **without** "Edit the sheet to say what each counts as." (that is an instruction to the editor, not to a reader) |
| what defense does not weigh | `defenseLeavesOutText`, only when it has something to name |
| where typical came from | the panel's source line |

- A stat the sheet does not have is left out, as today. A sheet whose CR cannot be read gets the stat block and the
  one line the bar shows for it ("The CR could not be read, so balance was not checked.").
- The "- " in front of the five stats is deliberate: Reddit and Discord show such lines as a list, and they read as
  written anywhere else.
- The address is the page the GM is on without its `#…`, as today.

## 3. The Share menu

- `SheetBar.vue`: "Copy result" becomes **"Copy as text"**, with the note "the stat block and its check". Test id
  `share-text`. Toast: "Copied the stat block and its check."
- Over 2,000 characters, the toast says so plainly and suggests nothing: "Copied. At N characters this is longer than
  one Discord message." Use the same sentence for a long link ("…this link is longer than one Discord message."),
  since "use Copy result there" no longer points at anything.
- Remove `resultText` and its tests. `encodeShare`, `decodeShare` and `sanitizeSheet` are not touched.
- `src/tools/statblock-maker/CLAUDE.md`: the Share line names "Copy as text".

## 4. What a copy must not carry

The same rule as the link: nothing a GM typed into the generator (`generation`), no `other_edition`, no `origin`, no
row ids. The writer reads only the fields the card shows, so this should hold by construction; a test holds it.

## 5. Proof

- **Nothing the card shows is missing** (unit): for every published monster of both editions, the four homebrew
  fixtures, and one template sheet per creature template at CR 1, 5, 12 and 20 in both editions: every row's name and
  every row's text is in the copy verbatim, and so is every non-empty header value the card shows. List any miss with
  its reason.
- **No junk** (unit, the same sheets): no "undefined", "null", "NaN", "[object Object]" anywhere in a copy.
- **The check half is the page's** (unit): each stat's value and typical in the text equal `balanceCheck`'s, and the
  plays-like line equals `playsLikeText`.
- **The form, pinned** (unit): the exact text for the 2024 Owlbear and for the archfey fixture (2014), written out in
  the test.
- **Mistyped fields** (unit): the sheet with one header field swapped for a string, a number, a boolean or an object
  (as the audit's 658 links did) still gives a text with no junk.
- **Privacy** (unit): a sheet with `generation.userConcept` set copies without it.
- **End to end** (`tests/lifecycle/maker-share.spec.js`): Share → Copy as text; the clipboard has the monster's name, a
  row's name, the damage figure the panel shows, and the page's address without a `#`. No request to the AI proxy.
  Wait for `sheet-editor` before pressing Save, as the spec now does (the audit's race).
- Each new test red with its subject taken out.

## 6. For Kenji's eye

Neither of us can paste into Reddit or Discord from here. The report carries the copied text, verbatim in code blocks,
for six monsters: the Owlbear (2024), the Lich (2024), the Lich (2014), the archfey, the yellow emu, and one template
sheet with unfilled blanks. Kenji pastes one long and one short into:

1. a Discord message,
2. Reddit's default comment box,
3. Reddit's markdown box.

Two things to look at: whether the header lines stay on their own lines (the two-space endings), and whether the bold
and list marks show as formatting or as raw characters. If the two-space endings cause trouble anywhere, the fallback
is to drop them: joined header lines still read, since each carries its label.

## 7. Cadence

Nothing here changes a read: no published number, no typical value and no replay should move.

`npx jest --maxWorkers=2 --silent` (a 2,400-second alarm, nothing beside it, `pgrep -fl jest` afterwards) →
`npm run build` → `caffeinate -dims npm run test:e2e:mocked` → `caffeinate -dims npm run test:e2e:gate`. Run the two
replays only if something under `reskin/` or a reader changed; say which in the report. No `src/` edits while a run is
going.

Moving `legendaryOwnerName` out of `Statblock.vue` touches the generator's 2014 card: the existing card tests and the
end-to-end suite are its proof, and the sentence must not change by a character.

Report in `scripts/smoke-evidence/HANDOFF-share-as-text-report-2026-12-28.md`: the measured lengths (median, nine in
ten, longest, how many fit 2,000) for both editions and the fixtures, the six texts, the tests and their mutations, and
the run lines. Kenji commits.

## Not in this order

- **The 2024 card shows no "Legendary Action Uses" line for published monsters.** No monster in
  `src/data/srd52-monsters.json` has `legendary_uses`, so a copy of the 2024 Lich shows its legendary actions with no
  line saying how many it gets. The text will match the card and leave it out too. Found while writing this; Kenji has
  been told. Do not fix it here.
- Export's menu and formats.
