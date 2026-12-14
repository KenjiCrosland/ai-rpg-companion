# Order: a name that wraps, and the generator's link to the maker reworded

**For:** Opus, building. **From:** Fable, 14 December 2026. **Not committed; commit on Kenji's word.**
Parts 1 and 2 are ruled and ready. Part 3 (the switch) is parked: do not build it.

## Part 1. The sheet's name wraps (ruled by Kenji, 14 December)

**The problem.** The editor's name box (`SheetEditor.vue`, `data-testid="edit-name"`) is one line at 28 px. On a phone a
long name is cut off and the GM has to scroll inside the box to read it. The finished card and the library list both
wrap the name already; only the editor hides it.

**Measured** (the editor's real box and font, in the browser): how many names fit.

| Screen | Names in the 2024 SRD (329) | Names the generator wrote (79, the recorded forties) |
|---|---|---|
| 375 px, one line (today) | 272 | 48 |
| 375 px, wrapped to two lines | 328 | 79 |
| 360 px, wrapped to two lines | 327 | 79 |

**Kenji's ruling:** wrap, never scale. One size everywhere ("we don't want scale because then we'd have inconsistent
sizes"). The box grows a line when the name needs it, at every width, in both editions, on the generator and the maker.

**Build.**
- The name box becomes a field that wraps and grows with its content: nothing of the name is ever hidden, and no
  scrollbar. A short name looks exactly as it does now (one line, 48 px high, 28 px bold).
- A name is still one line of text: Enter adds no line break, and a pasted line break becomes a space. What is saved
  never holds a line break.
- Nothing in parchment grows with its content today (`ParTextarea` takes fixed `rows`). Build the growing here, in the
  editor, and it must work in Safari and Firefox as well as Chrome (if you use CSS `field-sizing`, keep a measured
  fallback). Keep `data-testid="edit-name"` on the element a test fills.
- The maker's "placeholder name" tag keeps its place: beside the box when there is room, under it when there is not
  (the 36rem asking width stays).

**Tests** (end to end; none reads our wording), in the statblock editor's spec and `maker-template-sheet.spec.js`:
- at 375 px, a sheet named "Swarm of Venomous Snakes": the box is taller than one line, and nothing is hidden (its
  `scrollWidth` is no more than its `clientWidth`, its `scrollHeight` no more than its `clientHeight`); its font size
  is the same as at 1440 px;
- at 375 px and at 1440 px, a sheet named "Ogre": the box is one line high, the height it has today;
- pressing Enter in the name adds no line; a name pasted with a line break in it is saved with a space there;
- the maker's tag tests still pass (400, 500, 820, 880 px).
- Mutation proof: the wrap turned off, red.

By eye, at 375 px and 1440 px, on the generator and the maker, 2024 and 2014.

## Part 2. The generator's link to the maker, reworded (ruled by Kenji, 14 December)

**The problem** (Kenji): under the generator's form sits "Have a stat block already, or want to build one by hand? Open
the Stat Block Maker." It reads like a door to another product: "Stat block maker, but aren't I already on one?"

**Build.** In `StatblockGenerator.vue` (`data-testid="maker-link"`), the line becomes:

> Already have a stat block, or want to build one by hand? Start here.

"Start here." is the link; it goes where the link goes today. Nothing else changes: the maker's first screen still has
no link to the generator, and its FAQ still names it. Update the comment above the line (the wording is no longer
waiting on the owner). The existing test finds the link by its test id and role, so it should pass untouched; confirm.

## Part 3. PARKED, not for the first release: one switch between the two pages

Drawn on the canvas (board "The switch between Generate and Build") and **not to be built now.** Kenji, 14 December: a
switch on one page only would be strange, since it promises a way back; and on the maker "the switch takes the focus
away from the tool I want to promote which is the maker". The first release keeps the one link of Part 2. The
transparency he wants about AI goes in his own launch posts and the maker's FAQ, not in the page's navigation.

If he asks for it later: one component both first screens mount above the page's name; two real links to each page's
own address (`src/util/navigation.mjs`), the current one marked `aria-current="page"`; the look of `ParToggleGroup`
without its radio roles; full width on a phone; shown on the first screen only; it replaces the generator's line.

## Cadence

`npx jest src/tools/statblock-generator src/tools/statblock-maker src/tools/statblock-converter src/util src/components src/parchment src/composables src/data --maxWorkers=2 --silent`,
`npm run build`, `npm run test:e2e:mocked`. No generation code is touched; no replay. One report in
`scripts/smoke-evidence/`.
