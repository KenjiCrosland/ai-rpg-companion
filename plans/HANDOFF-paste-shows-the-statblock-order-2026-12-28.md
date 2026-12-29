# Work order: a paste shows its stat block, with Save and Edit

**From:** Fable, 28 December 2026, in the small hours. **For:** Opus. Kenji's word: "full change tonight, write the
order." **He posts in the morning.** Section 6 says what to cut.

## The problem

After a paste, the screen shows what was read, the balance check, and one button: "Open in editor". Kenji: "the 'open
in editor' button after paste doesn't make sense because the statblock isn't in edit mode. Wouldn't it look better if
the statblock is displayed immediately after paste and there's an option to edit or save?"

He is right on both counts. Traced:
- `PasteStart.vue` emits `open`; `StatblockMaker.vue` `openPaste` saves the sheet to the library and calls
  `workspace.openDetails()`. **It never opens edit mode**, not even when the button says "Open in editor and fill it
  in".
- The person cannot see the stat block as the tool read it until they press that button, which also saves it.

## The fix

**After a paste is read, the screen shows the stat block itself, unsaved, with two honest buttons.**

The pattern exists: a monster opened from a share link is shown unsaved, as its check and its read-only card, with
"Save a copy to my library" (`components/SharedMonster.vue`). A paste becomes the same kind of thing.

### 1. One preview, used twice

Take the check and the read-only card out of `SharedMonster.vue` into one component (say `MonsterPreview.vue`: a sheet
that is not in the library, shown as its balance check and its card in its own edition). `SharedMonster` and
`PasteStart` both use it. One definition of "an unsaved monster on screen".

- The check shows only when the sheet has a readable CR, as the paste screen does today (`missing` includes "CR" → no
  check). The card shows whenever the parser gave a model.
- No fix buttons and nothing written: as today.

### 2. The paste screen

In order, once the text reads as a monster:
1. the paste box;
2. the lines that say what was read and what was not (unchanged);
3. **the two buttons** (above the preview, so they are on screen without scrolling);
4. the check;
5. the stat block card.

**The buttons:**

| The paste | Primary | Secondary |
|---|---|---|
| Read in full | **Save to my library** | **Save and edit** |
| Something missing, unread or unplaced | **Save and fill it in** | **Save to my library** |

- **Save to my library** does what "Open in editor" does today: saves, shows the sheet in view mode with the check's
  details open. **Keep its test id, `paste-open`:** twelve end-to-end steps press it and expect exactly that.
- **Save and edit** / **Save and fill it in** (test id `paste-edit`): saves, then opens the sheet editor
  (`workspace.startEdit()`, as a template's sheet opens). The editor works on a saved sheet, which is why the label says
  "Save".
- The three warning lines keep their wording. Where one says "open it and fill it in by hand" or "in the editor", check
  it still reads right beside the new buttons, and change only what is now false.

**The paste box** is nine rows tall. Once a monster is read, make it four, so the check and the card are nearer the top.
It must not shrink while the box is empty or the text does not yet read as a monster. This is Kenji's eye: screenshots.

### 3. The card must survive half a paste

The paste is read as it is typed, so the preview sees every partial text. `Statblock2024.vue` reads
`monster.stats[stat]` and the like without a guard.

- Show the card only when the model can be drawn. Decide that from the model's own fields (the things the card needs:
  a name, the six scores), not by catching a render error.
- **A paste that is cut short must never break the screen.** Section 5 has the test.

## 4. What does not change

- Nothing is saved until a button is pressed. The library stays empty while the preview shows.
- `origin: { kind: 'paste', edition, text }` on the saved sheet, and "View the pasted text" above the bar.
- The check's numbers. No read is touched: no published number, typical value or replay moves.
- The parser.
- No request goes to the AI proxy.

## 5. Proof

1. **End to end** (`tests/lifecycle/maker-paste.spec.js` or `maker-share.spec.js`):
   - the emu fixture pasted: the card shows its name and a row's name, the check shows 44, and
     `localStorage['monsters']` is still empty;
   - "Save to my library": the sheet is in the library, in view mode, details open (the existing steps, unchanged);
   - "Save and edit": the sheet is in the library and the sheet editor is open;
   - a paste with something not read: the primary button says "Save and fill it in" and opens the editor;
   - at 400 wide, with the card showing, nothing scrolls sideways;
   - no AI request in any of them.
2. **Half a paste** (component test): for each homebrew fixture and the Roll20 Tarrasque fixture
   (`statblock-converter/__tests__/fixtures/roll20-tarrasque-2026-12-28.txt`), the text cut after every line, in turn:
   the paste screen mounts and updates with no error at every cut. Count how many cuts show a card and how many do not.
3. **The shared view is unchanged** (`maker-share.spec.js` passes as it is).
4. Each new test red with its subject taken out.
5. **Screenshots for Kenji**, at 1440 and 400 wide: the paste screen with the emu (buttons, check, card), and a paste
   with something missing.

## 6. Cadence

`npx jest --maxWorkers=2 --silent` (a 2,400-second alarm, `pgrep -fl jest` afterwards) → `npm run build` (report the
maker entry's size before and after) → `caffeinate -dims npm run test:e2e:mocked` →
`caffeinate -dims npm run test:e2e:gate`. No replays: nothing the generator uses changes; say so in the report. No
`src/` edits while a run is going.

Report in `scripts/smoke-evidence/HANDOFF-paste-shows-the-statblock-report-2026-12-28.md`. Fable audits and commits.

## 7. If the night runs short

Cut in this order and say so:
1. Shrinking the paste box.
2. The shared preview component: leave `SharedMonster` as it is and give the paste screen its own card.

Do not cut the two buttons, the half-a-paste test or the end-to-end steps.
