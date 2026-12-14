# Report: the three fixes from the audit of the name wrap and the 5e.tools/PDF paste

**For:** Fable, auditing; then Kenji. **From:** Opus, 14 December 2026. **Order:**
`plans/HANDOFF-maker-paste-5etools-pdf-order-2026-12-14.md`, section 8 (audit:
`scripts/smoke-evidence/AUDIT-maker-name-wrap-and-paste-2026-12-14.md`). Not committed.

## 8.1 A dash at a line's end is joined only into a word we know

`joinWrappedWords` leaves both lines as they are when neither the joined word nor the hyphenated form is in the SRD's
ability text. "Languages—" and "Skills—" above the Challenge line now keep the CR (both lost it before).

**One change beyond the order, to keep the existing blocks still:** the guard alone moved 4 blocks of the PDF 2014
layout (rows and damage the same, the text worse): "15-" at a line's end above "foot cone" had been joined to
"15-foot" and was now left apart, because the SRD word list skipped anything with a digit. The list now takes digits
("15-foot" is a word of the SRD's). With that, **no existing block moves** (snapshot of all 5,149 taken before), and the
25 real PDF hyphens stay 25 of 25 right.

Tests (`paste-fixes.spec.js`): our Ogre in `printed2014` with "Languages—" and with "Skills—" above the Challenge line
reads its CR; "15-" / "foot Cone" reads "a 15-foot Cone". Mutation proofs: the guard removed, 2 red; digits taken out of
the word list, 1 red.

## 8.2 T3 does not decide when the block carries a Treasure line

`detectEdition`: rows in 2014 grammar return 2014 only when the text has no Treasure line. The Knight's paste without
its Parry reads 2024 again (2014 before the fix). Test beside the Knight in `statblock-text-parser.spec.js`. T3's own
test still passes (no 2014 monster in `fiveEtools2014` has a Treasure line). Mutation proof: the condition removed, red.

## 8.3 The name box refits when a font finishes loading

`SheetEditor.vue`: refit on `document.fonts.ready` and on every `loadingdone` (the bold face is asked for only once the
name is drawn, after `ready` may already have resolved; `ready` alone did not cover it in my reproduction). Reproduced
first: a grappler opened at 400 px sat at 82 px with no delay at all on the dev server; after, 48 px, also with the font
files held back 2.5 seconds. The listener is removed when the editor closes.

Test (`maker-template-sheet.spec.js`): the font files held back two seconds, a template opened at 400 px straight after
the page loads; once the bold font is in, the name box is 48 px. Passed 4 of 4 runs; red with the refit removed.

## Real copies, rerun

PDF 9 of 10 (2024) and 8 of 10 (2014); 5e.tools 11 of 12: unchanged.

## Cadence

Jest subset **7,289 passed**; converter tests 65; build clean; `npm run test:e2e:mocked` **245 passed**. No generation code
touched; no replay.
