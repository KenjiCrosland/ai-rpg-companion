# Report: the checker up front, "plays like CR X", and sharing a check

**From:** Opus, 27 December 2026. **For:** Kenji. Builds `plans/HANDOFF-checker-front-and-share-order-2026-12-27.md`.
Screenshots are listed in section 8.

**For your eye:** where the Share button sits (beside Export), the wording on the tiles, and the shared view. Nothing
here changes a read.

## 1. The first screen leads with the check

- The maker opens on the paste card, as your mockup has it (`start = 'paste'`; it was `'template'`). The four cards
  are unchanged and in the same order.
- The tagline now reads: "Paste a monster to see what CR it really plays like, or build one from a blank sheet, a
  creature template or a published monster."
- The page template's search copy leads with checking: its heading is "D&D 5e stat block maker and CR checker", the
  first paragraph is rewritten, and there is a new FAQ entry, "Is this a CR calculator?", in the order's words. The
  edits are in the HTML after `?>`; the inline-style PHP string was not touched.

## 2. The verdict on the paste screen

The paste screen shows the same check panel the sheet shows, as the text changes, for any paste with a monster and a
CR. It has no fix buttons, since nothing is saved. On a phone (600 px or less) the panel uses the side panel's compact table (HP, AC, Attack, Save DC, Damage), wherever it
shows. Without it, the paste screen and the shared view clipped the readings column at 400 px. Nothing is written to the library until "Open in editor", exactly as
before. At 400 px wide nothing scrolls sideways.

## 3. "Plays like CR X"

`playsLikeOf` (in `expected-values.mjs`) finds, for each side, the CR whose typical values the sheet's numbers sit
closest to, by the check's own scoring. CR 0 is left out, a tie takes the lower CR, and it needs no listed CR.
`balanceCheck` returns `playsLike`.

**On the page:**
- **Overall tile:** "Plays like CR 12", or "Plays like its CR".
- **Defense and Offense tiles:** "like CR 7".
- **2014 sheets:** "Plays roughly like CR 12" and "roughly like CR 8". The order said "about CR"; you called "plays
  like about" awkward during the build.

The wording sits on each tile's label line, so it costs the panel no height. In the 340 px side panel a 2014 side tile
shows "like CR 8": "roughly like CR 8" wrapped under "Defense", put the archfey's check 10 px past the panel at
1280 × 720 and failed the fit test. "Roughly" is still there for a screen reader, and the Overall tile still shows it. The strip's verdict tooltip carries it too, and so does a line in "How we arrived".

**Measured through the page's own read** (and recorded by the typical-values build as `srd.plays_like`):

| | n | The printed CR exactly | Within one CR |
|---|---|---|---|
| SRD 5.2.1 | 301 | 177 (59%) | 283 (94%) |
| SRD 5.1 | 288 | 111 (39%) | 234 (81%) |

These match Fable's probe exactly. No typical value moved; the rebuilt file adds only these counts.

## 4. Sharing a check

A **Share** menu on the sheet bar beside Export, in read mode, **on the maker only** (`:share="!ai"`). It has two
actions.

**Copy result.** Three lines on the clipboard (`resultText`, in `format-2024/share.mjs`): the name, the CR and the rules
with what it plays like; each stat beside its typical value; and the page's address without its `#…`.

**Copy link.** The monster itself after a `#`: JSON, compressed with the browser's own `CompressionStream`, as
base64url, behind a version (`#m=1.…`). No library was added. A link over 2,000 characters is copied all the same, and
the toast says it is too long for a Discord message.

What a link carries is the allow-list itself (`shareableSheet`). It never includes `generation` (what a GM typed into
the generator), `other_edition`, `origin`, row ids or `fields`.

**Opening one.** A shared monster is shown, not saved, with "Save a copy to my library" and "Close". Either removes the
`#…` from the address, so a reload shows the library. A link that cannot be read says so.

**Beyond the order:** the maker also reads a link pasted into the address bar of a page already open. Only the `#…`
changes there, so the browser does not reload, and the end-to-end test found nothing happened. It now listens for that
change as well as for page load.

**A link is untrusted input.** The sheet is rebuilt from an allow-list:
- only the editor's own header keys for its edition, as bounded strings, finite numbers, booleans or flat maps;
- the five row sections, at most 60 rows of 4,000 characters, each row only its name, its text and what the check
  reads (`declared`, `gate`, `once`, `cost`);
- a hash over 20,000 characters is refused, and so is anything that inflates past 300,000 bytes.

**Not as the order said:** the order set the inflate cap at 200,000 bytes, which is smaller than the largest sheet the
allow-list keeps (60 × 4,000 characters). That would refuse a sheet the page itself could write, so the cap is 300,000.

The cards already escape row text before formatting it. The end-to-end test opens a link whose name, type and row
carry `<img src=x onerror=…>`: the characters show as text, no such element exists, and no script runs.

## 5. The damage working's wording

"Moonbeam, level 8 88" is now "Moonbeam at level 8: 88 (two targets)". A colon sets off every round's figure, and when
the three rounds are the same it reads "Every round, Multiattack: 34." No figure moves.

## 6. Tests

- **`plays-like.spec.js` (6):**
  - the guard: Overall within one CR for at least 90% (2024) and 78% (2014), and the build's recorded counts equal the
    page's
  - the Owlbear plays like its CR
  - a sheet with no readable CR still gets an answer
  - a real tie takes the lower CR
  - a side with no score has no answer
  - the words in both editions
- **`share.spec.js` (11):**
  - every published monster of both editions and the four fixtures round-trip to the same five numbers
  - what a link sends, read raw, carries no `generation`, origin, ids or `fields`
  - the version and format
  - links that are not ours, a valid link over 20,000 characters, and a small link that inflates past the cap all read
    as nothing
  - the allow-list drops unknown keys, bounds strings and caps rows
  - a "counts as" survives only as a whole number of 0 to 9,999
  - the result text, exactly
- **`maker-share.spec.js` (5, end to end):**
  - the first screen opens on paste
  - a pasted emu shows 44, the left-out line and "plays like" with the library empty, then saves on "Open in editor"
  - 400 wide with no sideways scroll
  - Copy link, then a fresh load shows the shared monster unsaved with the same damage; "Save a copy" keeps it; the
    hash goes; a reload shows the library
  - Copy result's three lines
  - a hostile link shows its text as text, and an unreadable link says so
  - no AI request and no request carrying the payload, in every test
- **Mutations:** each rule taken out turned its own test red. That's seven: the tie, the 2014 wording, the allow-list,
  the row cap, leaving `generation` out of what is sent, the hash limit and the inflate cap. Two of them first went
  undetected, which showed the tests were weaker than they looked: the round trip hid a leak in what is sent, and the
  length test used text that fails to decode anyway. Both tests were rewritten until they caught it. The paste-screen
  check and the first screen are held by the end-to-end tests, not by a mutation.
- **Changed for the new wording:** the tests that pinned "Fireball, level 4" and the damage working's form.

## 7. The runs

| Run | Line |
|---|---|
| jest, full | `Test Suites: 443 passed` · `Tests: 26 skipped, 9387 passed, 9413 total`; no orphaned jest after |
| jest, components and maker (after the last panel edits) | `Test Suites: 5 passed` · `Tests: 86 passed, 86 total` |
| build | `built in 7.03s`; the maker entry 60,403 → 62,960 bytes, its CSS 15,063 → 16,195 |
| e2e mocked | `282 passed (5.0m)` |
| gate | `12 passed (32.6s)` |
| replays | `REPLAY: 39 of 39 reproduced EXACTLY, 1 skipped` (gm40) and `REPLAY: 38 of 38 reproduced EXACTLY, 2 skipped` (baseline) |
| published guard | no new moves (nothing here changes a read) |

The replays and the full jest ran before the last two edits, which were to `BalanceDetails.vue`'s template only (the
compact table on phones, "roughly" hidden on a narrow side tile). Those edits change no read, so neither run was
repeated.

**Two faults found by the later runs, both fixed:**
- The first full mocked run after the paste-first default failed 19 tests, and the gate failed G5, G6 and G11. They all
  expected the template catalog on the first screen. They now open it first through `showMakerTemplates`.
- The 1280 × 720 archfey fit test in `maker-paste.spec.js` failed by 10 px. That was the wrapped side tile described in
  section 3.

## 8. Screenshots

Taken with a scratch script that has since been deleted. They are in the session scratchpad, not the repo:
- the first screen (paste card, new tagline) at 1440 and 400
- the archfey pasted, with its check, before saving: Overall "Plays roughly like CR 11", Defense "roughly like CR 8",
  Offense "roughly like CR 13", damage 95 against 63 typical, the working "Moonbeam at level 8: 88 (two targets) ·
  Moonbeam at level 7: 77 (two targets) · Moonbeam at level 6: 66 (two targets), plus 18 a round from legendary actions"
- the Share menu open beside Export, after Copy link, with the toast "Copied. At 2,578 characters this link is too long
  for a Discord message; use Copy result there."
- the shared view: "A shared monster", "Save a copy to my library" and "Close", the check, then the card
- the side panel at 1280 × 720 in edit mode, after the fix: every label on one line, nothing scrolled

The archfey's link is 2,578 characters, inside the range measured for D&D Beyond homebrew (median 1,415, longest 5,851).

## 9. Fable's audit, 27 December

Read against the order, then probed. What held:

- **The allow-list drops nothing a card shows.** Over 839 sheets (every SRD monster of both editions as the maker opens
  it, and 192 template sheets) the only keys left out are `origin`, `row_seq`, row ids, a 2014 template sheet's spare
  `cr` and `cr_str`, and empty 2014 lists. No kept field changes value.
- **Maker-made sheets read the same after it.** All 1,440 template sheets (24 templates, CR 1 to 30, both editions)
  give the same five numbers before and after. The order's proof covered only published monsters and the four pastes.
- **Wrong types do not break the page.** 658 links with one header field swapped for a string, a number, a boolean or
  an object: the check, the editor's state and both cards rendered every one without an error.
- **Production's own hash reader leaves the link alone.** The workspace reads the address hash on load for links from
  other tools, in production only, so no dev test sees it. It acts only on a `monster` parameter; `#m=1.…` has none.

Four faults, each fixed with a test that was red first:

1. **The strip's tooltip lower-cased "CR"**: "CR 3 · on target · plays like its cr". Only the first letter is lowered now.
2. **Any header field could arrive as a small object**, which the 2024 card showed as "[object Object]" (42 of the 658
   links). Only the ability scores and the saves are maps now, and only of numbers; the order asked for strings and
   numbers.
3. **A link opened in a tab with unsaved edits skipped the "Save your changes?" prompt** and dropped the edit. It now
   goes through the workspace's own guard (`leaveEditThen`), as every other way out of the editor does.
4. **The "Copy link" end-to-end test failed about 1 run in 20.** It pressed Save before the editor had opened. It now
   waits for the editor. The spec then passed 90 runs of 90.

Not changed: the page template's first search paragraph no longer names the templates (brute, skirmisher, lurker…).
The FAQ below it still does.

| Run, after the audit's fixes | Line |
|---|---|
| jest (components, maker, share, plays-like, row notes) | `Test Suites: 7 passed` · `Tests: 105 passed, 105 total` |
| build | `built in 6.04s` |
| e2e mocked | `283 passed (4.8m)`, run with the machine kept awake (`caffeinate`) |
| gate | `12 passed (31.6s)` |

The full jest and both replays were not repeated: the fixes are in the sheet bar's tooltip, the link's allow-list and
the maker page, none of which the generator or a read uses.

Two mocked runs before that one took 37 and 24 minutes and failed five and three tests, a different set each time,
with single tests lasting up to 15 minutes. The machine was idling overnight. None of the eight failed again.
