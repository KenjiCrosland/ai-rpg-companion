# Report: a paste shows its stat block, with Save and Edit

**From:** Opus, early on 29 December 2026. **For:** Kenji. Builds
`plans/HANDOFF-paste-shows-the-statblock-order-2026-12-28.md`.

**For your eye:** the four screenshots (section 5), in particular the button labels and the paste box shrinking.

## 1. What changed

- **After a paste reads as a monster, the screen shows the monster itself, unsaved:**
  1. the paste box;
  2. what was read and what was not (unchanged);
  3. two buttons;
  4. the balance check;
  5. the stat block card.

  Nothing is saved until a button is pressed.
- **The buttons:**

  | The paste | Primary | Secondary |
  |---|---|---|
  | Read in full | Save to my library | Save and edit |
  | Something missing, unread or unplaced | Save and fill it in | Save to my library |

  - **Save to my library** is what "Open in editor" did: it saves and shows the sheet with the check's details open. Its
    test id stays `paste-open`.
  - **Save and edit** and **Save and fill it in** save, then open the sheet editor. That is new: the old button never
    opened the editor, whatever it said.
- **"Reads as a monster"** means a name plus an armor class or hit points. A first word alone reads as a name, so
  without the second condition the box would shrink, and a card would appear, on the first keystroke.
- **The paste box** is nine rows until then, four after.
- **One preview, two places.** `components/MonsterPreview.vue` is the check and the read-only card for a sheet that is
  not in the library. The shared-link view (`SharedMonster.vue`) and the paste screen both use it.
- **A card is drawn only when it can be:** a name, and for a 2024 sheet all six ability scores as numbers. That is
  decided from the sheet's fields, not by catching an error. A sheet without them shows its check and no card.

## 2. Beyond the order: "null" on the card

The first partial-paste screenshot showed "Hit Points: null" and "Challenge null (10 XP)". **The paste reader wrote
the word "null"** into a 2014 model's hit points, and into either model's challenge rating, when the paste did not
give them. That is older than this order: a paste saved with "Open in editor and fill it in" carried "null" into the
library. The preview only made it visible. **Fixed in the reader** (`statblock-text-parser.mjs`): a value the paste did
not give is left blank.

Side effect: source B's pages print no CR, so 25 of its blocks' fingerprints in the paste corpus changed from "null
(XP 0; PB +2)" to blank. Nothing else about them is read differently. They are named in
`fixtures/paste-parse-moves-2026-12-28.json`.

## 3. Tests

- **`statblock-maker/components/__tests__/paste-preview.spec.js` (12, new):**
  - **half a paste:** the four homebrew fixtures and your Roll20 Tarrasque, each cut after every line, mount and update
    with no error, and the whole paste draws its card;
  - **no "null":** across every one of those cuts, no card ever shows "null", "undefined" or "NaN";
  - the labels for a full paste and a partial one, and the mode each button emits;
  - the box at nine rows, still nine for a first word (with no preview), then four;
  - the card guard: a 2024 sheet with no scores shows its check, no card and no error; with its scores, the card.
- **End to end (`maker-share.spec.js`, `maker-paste.spec.js`):**
  - the emu's card shows its name and Radiant Flames, the check shows 44, and the library is still empty;
  - "Save and edit" saves and opens the editor;
  - a partial paste offers "Save and fill it in" first, and it opens the editor;
  - at 400 wide with the card on screen, nothing scrolls sideways.
  - One existing step that pinned "fill it in" on the old button now checks both new labels.
- **Proved red without their subject:**
  - the three new end-to-end steps fail on the old paste screen;
  - removing the card guard fails the guard test;
  - removing "reads as a monster" fails the box test;
  - the old reader fails both "null" tests.

## 4. The runs

| Run | Line |
|---|---|
| jest, the maker and the paste reader | `Tests: 164 passed` |
| jest, full | `Test Suites: 446 passed` · `Tests: 26 skipped, 9469 passed, 9495 total`; no orphaned jest after |
| build | `built in 8.63s`; the maker entry 63,020 → 64,660 bytes |
| e2e mocked | `285 passed (6.0m)`, kept awake (two new steps) |
| gate | `12 passed (47.8s)` |
| replays | not run: the generator uses neither the paste screen nor the paste reader |

## 5. Screenshots

In the session scratchpad, not the repo:
- the emu at 1440 and 400 (`9-paste-preview-*.png`);
- a paste with something missing at 1440 and 400 (`10-paste-partial-*.png`).

At 1440 the buttons sit under the read line, then the check, then the card. At 400 the buttons stack and the card
follows the check. The partial paste's card now shows blank hit points and CR, not "null".

## 6. Fable's audit, 29 December

Read against the order, looked at in a real browser, then probed.

**What held:**
- **At 400 wide the card renders and reflows** (310 wide, the whole block). The blank area in the report's 400
  screenshot was the screenshot, not the page.
- **The partial paste** shows blank hit points and challenge after the reader fix; the first picture predates it.
- **A 2024 partial paste** offers "Save and fill it in" and opens the editor with no page error.

**One fault found and fixed.** The half-paste test used five pastes, none in our own Homebrewery layout. Run across
every layout (130 pastes, 6,884 cuts) the screen threw on eight of them: `Cannot read properties of undefined (reading
'length')`.
- **The cause is older than this order.** When the text is only a Homebrewery frame's first line (`{{monster,frame`),
  the reader has nothing left after taking the marks off, and it returned a result with no `unread` list, which the
  paste screen reads unguarded.
- **Fixed in the reader:** that result has the same lists as any other.
- **A test holds it,** red on the old reader.
- **Then the wider run:** 563 pastes across 16 layouts, cut at 20,051 points, 11,449 cards drawn, no error, and no
  "null", "undefined" or "NaN" on any card.

**Left as it is:** a partial 2014 paste whose ability scores were not read shows six 10s on its card. The reader fills
them in, and the line above says "Couldn't read: ability scores".

| Run, on the final code | Line |
|---|---|
| jest (the check, the maker, the paste reader, the panel, util) | `Test Suites: 80 passed` · `Tests: 1599 passed` |
| build | `built in 8.64s` |
| e2e mocked | `285 passed (5.7m)`, kept awake |
| gate | `12 passed (33.0s)` |

## 7. After the deploy: the "SRD" tooltip lost its left side (Kenji, 29 December)

He saw it on the live site and took it for a production style problem. It was ours, and it showed on the dev server
too (the tooltip started 35 px left of what clipped it).

- **The cause:** the tooltip is centred on its word, and "SRD" starts its line, so half the tooltip hangs off the left
  of the panel. `MonsterPreview` wrapped the check in a box with `overflow-x: auto`, and a scrolling box clips what
  pokes out of it. The shared-link view had done the same since it was built.
- **The fixes:**
  - the check no longer scrolls (only the card, which can be wider than a phone);
  - `ParTooltip` has `align="start"`, its left edge at the target's, used for the two terms at the panel's left edge,
    "SRD" and "Defense". Without it the tooltip still ran a few pixels past the page's own container, more in
    production, where it renders wider.
- **A test:** `maker-share.spec.js` hovers the three terms with a tooltip in the unsaved preview and fails if anything
  between the tooltip and the page clips it, or it runs off the screen. It was red before each fix.

| Run | Line |
|---|---|
| jest (parchment, the panel, the maker, the cards) | `Test Suites: 18 passed` · `Tests: 240 passed` |
| build | `built in 6.91s` |
| e2e mocked | `286 passed (6.0m)`, kept awake |
| gate | `12 passed (33.8s)` |
