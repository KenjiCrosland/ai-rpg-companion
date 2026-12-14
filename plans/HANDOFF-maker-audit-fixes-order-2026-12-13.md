# Order: three fixes from the audits of the maker

**For:** Opus, building. **From:** Fable, 13 December 2026. **Audit:**
`scripts/smoke-evidence/AUDIT-maker-paste-and-stands-apart-2026-12-13.md`, section 2 (items 1 and 2), and
`scripts/smoke-evidence/AUDIT-maker-m1-m3-2026-12-13.md`, section 3.1 (item 3, **agreed by Kenji 13 December**). All
three are small.
**Not committed; commit on Kenji's word.**

## 1. The phone's tool menu on the maker

`src/components/GeneratorLayout.vue` has two tool menus. `toolNav` hides `<ToolNavigation />`; the second, the
`<select>` in `.mobile-bottom-bar`, is still shown on the maker at phone width (checked at 400 px: it lists every AI
tool). Hide that select when `toolNav` is false. The bar's Menu button stays: it opens the library.

Test: in `tests/lifecycle/maker-stands-apart.spec.js`, at 400 px wide, the maker shows no visible `select` that lists
the tools, and the Menu button still opens the library; the generator at 400 px still shows its menu. Mutation proof:
the switch ignored in the phone bar, red.

## 2. A declared name ends at its first full stop or colon

`src/tools/statblock-converter/paste-names.mjs`, `namesFromHtml`. A page whose bold run is longer than the name
("**Vicious Greatsword. Melee Attack Roll:**", seen on 1 of 14 real homebrew pages) gives the row that whole run as its
name; the row loses its "Melee Attack Roll:" and the balance check stops counting it (32 damage a round as plain text,
0 with the names). Take the name as the bold run's text up to its first full stop or colon that is followed by a space
or ends the run. Measured on the 14 pages with that cut: that block reads again (22), nothing else changes.

Tests, in `paste-fixes.spec.js`: `<p><strong>Vicious Greatsword. Melee Attack Roll:</strong> +5, reach 5 ft. Hit: 10
(2d6 + 3) Slashing damage.</p>` gives the name "Vicious Greatsword"; an invented block written that way, parsed with
its names, has an attack the balance check prices (damage above 0, equal to the same block's plain read); the existing
"only opening bold is a name" cases still pass. Mutation proof: the cut removed, red.

While there: a declared name that is exactly a section heading ("Actions", "Traits", "Bonus Actions", "Reactions",
"Legendary Actions": the parser's own closed list) is not reported as unread. Not seen on the 14 pages; one line.

## 3. A template's sheet arrives with a working name

Today `sheetFromTemplate` saves `name: ''`. The sidebar covers it with a fallback, but every other tool finds a
monster by its name: the encounter tool and the NPC tool's stat block search list a blank row, and links between tools
are keyed on `name__folder`, so two nameless sheets in a folder share one key (the encounter tool drops the second).

**3a. The name.** `sheetFromTemplate(lineId, cr)` sets the name to "Unnamed " plus the card's name from
`LINE_COPY` ("Unnamed Grappler", "Unnamed Dragon"). For a family's plain line, whose card name is "Plain", use the
family's name from `FAMILY_NAMES` ("Unnamed Brute"). That gives 24 different names. Build it in `template-copy.mjs`
or `template-sheet.mjs`, in one place.

**3b. A second sheet from the same template.** In `openTemplate` (`StatblockMaker.vue`), if the folder the sheet is
saved to already holds that name, add the next free number: "Unnamed Grappler 2", then 3. Only for this working name.
A pasted sheet keeps the name it was pasted with, as a generated one does.

**3c. The tag.** Beside the name box in the editor, the same "placeholder name" tag the ability rows have, shown while
the name is still the one the sheet arrived with (compare with `arrivalOf(sheet).name`, as `isPlaceholderName` does
for rows). `SheetEditor.vue` already gives the CR field a hint through the extras object (`crNote`); give the name
field one the same way (a `nameTag` component beside `rowTag`). The editor learns nothing about templates.

Tests (none reads our wording; read the name back from the library or from `LINE_COPY`):
- unit, `creature-templates.spec.js`: the 24 lines give 24 different names, none blank, at CR 1, 5 and 20.
- e2e, `maker-templates.spec.js`: the reload test reads the sidebar against the saved sheet's name instead of the
  fallback; the same template opened twice in one folder saves two sheets with two different names.
- e2e, `maker-template-sheet.spec.js`: the name's tag is there on arrival and gone after the GM types a name; the
  typed name is what is saved.
- Mutation proofs, each red: the name left blank; the numbering removed; the tag ignoring a rename.

By eye: open the encounter tool and the NPC tool's stat block search with two template sheets saved; both are listed
by name.

## 4. Cadence

`npx jest src/tools/statblock-generator src/tools/statblock-maker src/tools/statblock-converter src/util src/components src/parchment src/composables src/data --maxWorkers=2 --silent`,
`npm run build`, `npm run test:e2e:mocked`. No generation code is touched; no replay needed. One short report in
`scripts/smoke-evidence/`.

## 5. One fix left, from the audit of the build (13 December)

Items 1 to 3 are built and committed (`157f2427`); audit: `scripts/smoke-evidence/AUDIT-maker-audit-fixes-2026-12-13.md`.

**On a phone the "placeholder name" tag squeezes the name box.** At 400 px the box is 168 px wide and "Unnamed
Grappler" shows as "Unnamed (". In `SheetEditor.vue`: `.sheet-editor__name-line { flex-wrap: wrap; }` and the name
box `flex: 1 1 24rem` (it keeps `min-width: 0`), so the tag drops under the box when the line is narrow and stays
beside it on a desktop. Test, in `maker-template-sheet.spec.js` at 400 px wide: the name box is as wide as the size
field under it, and the tag is still visible. Mutation proof: the wrap removed, red. Check by eye at 400 px and 1440 px.
Cadence: the maker's end-to-end specs and the build; nothing else is touched.

## 5b. The asking width was too small (audit of `07f10d2c`, 13 December)

Section 5 is built and committed. My 24rem was unmeasured: between 480 and 880 px the tag still sits beside the name
and cuts it off (an iPad held upright is in that range). Audit: `scripts/smoke-evidence/AUDIT-maker-audit-fixes-2026-12-13.md`,
section 4.

**Change one value** in `SheetEditor.vue`: the name box `flex: 1 1 36rem` (was 24rem). Measured with that override
at every 10 px from 320 to 1440: no name is cut while the tag is beside it, and at 1440 the tag is still beside the name.

**Test**, in `maker-template-sheet.spec.js`, with the regenerator's sheet (the longest working name), at 500, 820 and
880 px wide: either the tag is under the name box, or the name fits its box (the input's `scrollWidth` is no more than
its `clientWidth`). Keep the 400 px test. Mutation proof: 24rem back, red. The maker's end-to-end specs and the build.

## 6. Not in this order

The wordings of the generator's link and the two FAQ answers: Kenji's. The drafts stay as they are until he changes
them.
