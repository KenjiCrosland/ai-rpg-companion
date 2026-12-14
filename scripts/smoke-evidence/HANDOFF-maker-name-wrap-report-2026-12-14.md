# Report: the sheet's name wraps; the generator's link to the maker reworded

**For:** Fable, auditing; then Kenji. **From:** Opus, 14 December 2026. **Order:**
`plans/HANDOFF-maker-name-wrap-and-switch-order-2026-12-14.md`, Parts 1 and 2 (Part 3, the switch, parked by Kenji; not
built). Not committed.

## Part 1. The name wraps, at one size

`SheetEditor.vue`: the name box is a `<textarea rows="1">` (`data-testid="edit-name"` kept) that grows a line when the
name needs one. It is sized to its content whenever the name or the box's width changes (a `ResizeObserver` on the box;
the height is set from `scrollHeight`, so it works in every browser, no `field-sizing`). Font and size unchanged (28 px
bold), one line 48 px high as before. Enter adds no line; a pasted line break becomes a space, so a saved name never
holds one. The look is the editor's own field style, written for this box (it is no longer a `ParInput`). The maker's
tag keeps its place beside or under the box.

Measured in the browser (generator, 2024):

| Width | "Ogre" | "Swarm of Venomous Snakes" | "Animated Rug of Smothering" |
|---|---|---|---|
| 1440 px | 48 px, one line | 48 px, one line | |
| 375 px | 48 px, one line | 116 px, three lines, nothing hidden | |
| 360 px | | | 82 px, two lines |

Font 28 px at every width. Fable's order expected two lines at 375 px for 328 of 329 SRD names; "Swarm of Venomous
Snakes" takes three there (its first two words do not fit one line).

Tests (`statblock-sheet-editor.spec.js`, new describe): at 375 px a long name grows the box and hides nothing, at the
font size it has at 1440 px (2024 and 2014); a short name is 48 px high at 375 and 1440; Enter adds no line and a pasted
line break is saved as a space. The maker's in-between-widths test reads the box as a text area now. Each test waits for
the box to refit after a resize (it refits on the next frame; measuring before it did failed one run in three). 36 runs
of the new tests, all passed. One unit test (`Statblock2024.spec.js`) took "the first text box" as a trait's; it now
skips the name. Mutation proof: the refit removed, both long-name tests red.

## Part 2. The link, reworded

`StatblockGenerator.vue`: "Already have a stat block, or want to build one by hand? Start here." ("Start here." is the
link, to the same place). The stands-apart tests pass untouched (they find the link by id and role).

## Cadence

Jest subset **7,273 passed** before the paste work (7,285 after it); build clean; `npm run test:e2e:mocked` **243
passed** (238 plus the new tests), before the paste order was started.
