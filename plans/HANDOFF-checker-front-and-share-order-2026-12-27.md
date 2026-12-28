# Work order: the checker up front, "plays like CR X", and sharing a check

**From:** Fable, 27 December 2026. **For:** Opus. Kenji's yes of the same day to every part ("link in, write the
order"). His reason: the paste parser and the balance check are what people use, more than the templates or the
generator, so the maker should lead with them. One page, not two (he ruled out a second page: it would split links).

Measured before writing: the "plays like" estimate on all 647 published monsters, the length of a link for published
and homebrew monsters, and how each card renders row text.

## 1. The first screen leads with the check

- `StatblockMaker.vue`: `start` begins on `'paste'`, as Kenji's own mockup has it (`project/Maker.dc.html` in his
  Design canvas: the paste card selected, the box open below). Today it begins on `'template'`. The four cards stay
  equal and in their order (his ruling of 15 December). "+ New statblock" keeps what it does.
- The tagline under the heading: "Paste a monster to see what CR it really plays like, or build one from a blank
  sheet, a creature template or a published monster."
- `wordpress/rpg-companion-statblock-maker.php`: the same sentence where the tagline is repeated for search, and one
  more FAQ entry in the page's own plain voice:
  **"Is this a CR calculator?"** "It checks a stat block against published monsters. Paste or build a monster and it
  compares five numbers with the SRD monsters of every Challenge Rating: hit points, Armor Class, attack bonus, save
  DC and damage per round. It tells you which CR the monster plays like, for defense and offense separately. It does
  not follow the 2014 Dungeon Master's Guide's table step by step, and it says what it leaves out."
  In the single-quoted `wp_add_inline_style` string an apostrophe is `\'`; the FAQ is plain HTML after `?>`.
- The page's title and meta description are set in WordPress, not the repo: Fable gives Kenji the strings.

## 2. The verdict on the paste screen

Today `PasteStart.vue` says what was read and offers "Open in editor"; the check appears only after opening, which
saves the sheet. Show the check on the paste screen itself, as the text changes.

- Under the "Read:" line: the same panel the sheet shows (`BalanceDetails`, wide) for `balanceCheck(result.model,
  { edition: result.edition })`, when the parse has a model and a CR. No `monster` prop, so no fix buttons: nothing is
  saved yet.
- Nothing is written to the library until "Open in editor", exactly as today.
- Proof (end to end, the emu fixture pasted): damage 44 and the "Not counted" line are visible with
  `localStorage['monsters']` still empty; "Open in editor" then behaves as before. At 400 px wide nothing scrolls
  sideways.

## 3. "Plays like CR X"

**What it is.** The CR whose typical values the sheet's own numbers sit closest to, by the check's own scoring. For
each CR from 1/8 to 30, `judge(values, table, cr)` gives Defense, Offense and Overall scores; the CR with the score
nearest zero is the answer for that side. CR 0 is left out (nothing is flagged there). A tie takes the lower CR. A
side with no score (no attack bonus and no save DC, so no Offense) has no answer.

**Where.** `playsLikeOf(values, table)` beside `judge` in `format-2024/expected-values.mjs`; `balanceCheck` returns
`playsLike: { defense, offense, overall }`. It needs no listed CR, so a sheet whose CR cannot be read still gets one.

**The words** (`balance-words.mjs`; the Details panel's three tiles and the strip's verdict tooltip):
- Overall: "Plays like CR 12". When it equals the listed CR: "Plays like its CR".
- Defense and Offense tiles: "like CR 7", "like CR 13".
- On a 2014 sheet: "Plays roughly like CR 12", "roughly like CR 8" (Kenji, during the build: "plays like about" read awkwardly). The 2014 books are less consistent with themselves (below).
- One line in "How we arrived at these numbers": how it is found, and how often it gives the book's CR for the
  edition's SRD monsters, from the figures the build measures.
- The full check must still fit the side panel at 1280 × 720 with no scrolling (the existing end-to-end test, and the
  archfey one in `maker-paste.spec.js`).

**Measured** (Fable's probe, every published monster above CR 0 with a typical value; the build repeats it with the
page's own `hasLegendary` and reports its figures):

| | n | The book's CR exactly | Within one step | Within two | Four or more off |
|---|---|---|---|---|---|
| 2024 overall | 301 | 59% | 94% | 97% | 1% (Cloaker, Mummy Lord) |
| 2024 defense / offense | 301 | 43% / 33% | 85% / 78% | 94% / 94% | 2% / 1% |
| 2014 overall | 288 | 39% | 81% | 92% | 3% (Roper, Rakshasa, Vampire, Lich …) |
| 2014 defense / offense | 288 | 38% / 28% | 77% / 66% | 89% / 84% | 6% / 6% |

A guard holds it: for each edition, Overall within one step of the book's CR for at least 90% (2024) and 78% (2014)
of its SRD monsters. If a later read change drops it under, that is a finding.

## 4. Sharing a check, with no account

A "Share" control on the sheet bar beside Export, in read mode, **in the maker only** (the workspace's `:ai="false"`
side), with two actions and a "Copied" toast. Its place and look are Kenji's eye: screenshots in the report.

### 4a. Copy result

A short plain-text summary on the clipboard, the same anywhere it is pasted. One pure function, tested by its exact
string. For the archfey:

```
Archfey, CR 10 (2014 rules). Plays roughly like CR 12 (defense roughly CR 8, offense roughly CR 15).
Hit points 117 (typical 150) · AC 16 (typical 16) · Attack +7 (typical +9) · Save DC 18 (typical 16) · Damage 95 a round (typical 63)
Checked with Kenji's Stat Block Maker: https://cros.land/dnd-5e-stat-block-maker/
```

The figures above are placeholders for the shape; the function writes the check's own. A stat the sheet does not have
is left out. The URL is the page the GM is on, without its `#…`.

### 4b. Copy link

The link carries the monster itself after a `#`, which browsers never send to a server. No storage, no account.

**What it carries.** The sheet in its own edition's shape, reduced to what shows and what the check reads: the header
fields, each row's name and text, a row's "counts as" (`declared`), a legendary row's cost and once-a-round. **Left
out:** `generation` (it holds what a GM typed into the generator), `other_edition`, `origin`, row ids, `row_seq`, and
every row's `fields`. The receiving page reads rows from their sentences, as it does a pasted sheet's; a form-made
row's sentence is written from its fields, so the two agree.

**The encoding.** JSON, compressed with the browser's own `CompressionStream('deflate-raw')`, as base64url, behind a
version: `#m=1.<data>`. No library is added. A browser without `CompressionStream` gets no "Copy link" (Copy result
stays).

**Measured lengths** (compressed sheet, in characters):

| | Median | 9 in 10 under | Longest |
|---|---|---|---|
| SRD 5.2.1 (330) | 954 | 1,515 | 2,699 |
| SRD 5.1 (317) | 1,070 | 1,674 | 3,428 |
| D&D Beyond's top 40 homebrew (as text) | 1,415 | 3,207 | 5,851 |

A link over 2,000 characters is copied all the same, and the toast says: "Copied. At N characters this link is too
long for a Discord message; use Copy result there."

**Opening one.** On load, a hash that starts `#m=` is decoded and shown as a **shared monster that is not saved**: the
stat block (the edition's own card, read-only), its check, and two buttons, "Save a copy to my library" and "Close".
Saving uses the next free name in the open folder, as a pick from the SRD does. Either button removes the hash from
the address (`history.replaceState`), so a reload does not open it again. A link that cannot be read shows one plain
line ("This link could not be read.") and the ordinary first screen.

**A link is untrusted input.** Anyone can write one. So:
- Refuse a hash over 20,000 characters, and stop inflating past 200,000 bytes.
- `JSON.parse` in a `try`. Then build the sheet from an allow-list, never by spreading what arrived: the header fields
  the editor lists for that edition (`format-2024/sheet-edit.mjs`), each as a string or number of bounded length; the
  sections as arrays of `{ name, text }` (2014: `{ name, description }`), strings only, at most 60 rows and 4,000
  characters a row; `declared` as `{ damage: integer 0 to 9999, area: boolean, often: 'round' | 'once' }`. Anything
  else is dropped.
- Row text is escaped before it is formatted in every card today (`formatText`, `mdInline`, `md`). A test holds it for
  this path: a link whose name, type and a row's text carry `<img src=x onerror=alert(1)>` shows those characters as
  text, and the page has no such `img` element.

**Proof.**
- Round trip, unit: for every published monster of both editions and the four homebrew fixtures, encode then decode
  gives a sheet whose five checked numbers are the original's. List any that differ, with the reason.
- End to end: open a monster, Share → Copy link (read the link from the clipboard, or from where the page exposes it
  for the test); load that address fresh; the shared view shows the name and the same damage figure; "Save a copy"
  puts it in the library; a reload shows the library, not the shared view. No request to the AI proxy, and no request
  whose URL carries the payload.

## 5. The damage working's wording

"Moonbeam, level 8 88 (two targets)" runs the level into the damage (Kenji, on the archfey).

- A spell priced above its level is labelled "Moonbeam at level 8" (`bestThreeRounds`).
- In the working line a colon sets every figure off: "The average of its three best rounds: Moonbeam at level 8: 88
  (two targets) · Moonbeam at level 7: 77 (two targets) · …", and the single form "Every round, Radiant Flames: 44
  (two targets)." (`damageSum`). The row tags follow the new label.
- Tests that pin "Fireball, level 4" take the new label; no figure moves.

## 6. Cadence

Nothing here changes a read: no published number, no typical value, and no replay should move. The published guard
and both replays prove it; a move is a bug in this build.

`npx jest --maxWorkers=2 --silent` (a 2,400-second alarm, nothing else beside it, `pgrep -fl jest` afterwards) →
`npm run build` (report the maker entry's size before and after) → `npm run test:e2e:mocked` → `npm run test:e2e:gate`
→ both replays. No `src/` edits while any of them runs. Each new test red with its subject taken out.

Report in `scripts/smoke-evidence/HANDOFF-checker-front-and-share-report-2026-12-27.md`, with screenshots at 1440 and
400 wide of: the first screen, the paste screen with a verdict, the tiles with "plays like", the Share control and its
toast, and a shared monster opened from a link. Kenji commits.
