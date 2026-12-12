# The maker, M0: measured before building (no product code)

**For:** Kenji and Fable (review on 13 December). **From:** Opus, 11 December 2026. **Plan:**
`plans/PLAN-statblock-maker-2026-12-11.md`, part M0.

## M0.1 The paste parser on real stat blocks

`node --import ./scripts/alias-loader.mjs scripts/measure-maker-paste.mjs` runs `parseStatblockText` (the converter's
parser) over every SRD monster and compares what it reads with our own data, including damage per round through the
page's balance check.

| Source | Monsters | Read in full | Name, AC, HP, CR, scores right | Rows per section right | Damage per round the same |
|---|---|---|---|---|---|
| SRD 2024, its own text (springbov), markdown taken off | 329 | **328** | **329** | 324 | **320** |
| SRD 2024, laid out like a rendered page (oldmanumby: "AC 17 Initiative +7 (17)", scores three to a row) | 229 | 196 | 195 | 202 | 206 |
| SRD 2014, rendered as the classic printed block | 327 | **326** | **327** | 309 | 311 |

**What it means:**
- **Clean text reads very well.** The numbers a balance check rests on (AC, HP, CR, the six scores) come through on
  every 2024 and 2014 monster of the clean sources.
- **The rendered-page layout is the weak spot**, and it is how a GM copies from a web page: 32 of 229 lose the CR line
  ("CR 10 (XP 5,900, or 7,200 in lair; PB +4)"), a few lose AC and HP. Some of the 229 are my test harness splitting the
  file wrongly (the Bone Devil came back with the Ancient Blue Dragon's numbers), so this row needs a cleaner harness
  before its numbers are trusted. **M2 should start here.**
- **2014 spellcasters lose their spells.** The printed 2014 Spellcasting trait puts each level on its own line
  ("1st level (4 slots): …"); the parser takes each line for a new trait, so the spells leave the Spellcasting row and
  the check stops pricing them: the Mage reads 4 where it reads 61, the Archmage 4 for 72, the Lich 31 for 96. 2024
  has the same in milder form (the Mage 48 for 61, the Sphinx of Valor 100 for 148).
- Smaller: a few 2024 monsters gain or lose a trait (Vampire 7 traits for 4, the Flesh Golem 4 for 5), and one in
  each edition reads no actions at all.
- The parser transcribes and never corrects, as the brief asks: nothing it read was "fixed".

## M0.2 An archetype body as a sheet, with no model call

- **The generator can't be used with the model switched off.** `generateReskin` with every model call answering
  nothing fails on all 96 tries, on purpose: "unrenamed entry: Melee Attack — failing loudly per spec". The engine
  refuses to ship a placeholder name. The maker wants exactly those placeholders, so the archetype start must not go
  through the generator.
- **Scaling the body directly works.** `node --import ./scripts/alias-loader.mjs scripts/measure-maker-bodies.mjs`:
  each of the 24 bodies at CR 1, 5, 10 and 15 (`pickDonor` then `scaleDonor`) gives a sheet the balance check reads,
  **96 of 96**. Damage per round is inside the band on **95 of 96**; the one below is the CR 15 warden, a CR 7 template
  scaled up eight steps.
- **The blanks are the six kinds the brief named**, across the 96 sheets: damage type 326, save ability 96, minor
  condition 12, projectile 8, at-will spell 13, daily spell 13. Plus the identity fields (name, size, type,
  alignment, senses, languages), which a template does not carry.
- **What's missing for M3:** turning a scaled donor into a saved sheet with its placeholders and blanks shown as
  fill-ins (the generator's own assembly is the part that refuses them). The templates' authored CR, and the CR scaled
  to, are on the donor and the call, so the origin badge has what it needs.

## M0.3 The shared workspace (a map of `StatblockGenerator.vue`, 2,897 lines)

Read by a helper and spot-checked by me (the three claims below were confirmed in the code).

- **What the maker can reuse as it is:** both cards (`Statblock.vue`, `Statblock2024.vue`, which own edit mode and the
  sheet editor), `SheetBar`, `BalanceDetails`, `StatblockExports`, `GeneratorLayout`, `SidebarFooter`,
  `DataManagerModal`, and the library helpers in `src/util/statblock-storage.mjs`.
- **What lives only inside the generator page, and must move out:** the library sidebar (folders, select, move,
  delete), the one correct way to write the library (`persistMonsters`, 867–875), the sheet area (edition tabs,
  preview, the two card mounts), the balance panel beside the sheet and the phone layer, the unsaved-changes guard
  (`leaveEditThen`), the deep link that opens a sheet from another tool, and Use in encounter / Create NPC / Linked NPCs.
- **Where it is tangled with generation** (the hard part of M1):
  1. `monsters`, `activeFolder`, `activeMonsterIndex` and `monster` are shared by the library, the sheet and the
     generator (`saveGeneratedMonster` writes the library; the engine reads it for names already taken).
  2. Selecting a sheet writes the generation form (`selectMonster` with `fillForm`), and "new" resets it.
  3. Which edition to show falls back to the form's format, and converting or swapping editions writes it.
  4. The whole sheet area is gated by `loadingPart1`, `loadingPart2` and `errorMessage`.
  5. Converting a sheet's edition spends a generation, so a maker that offers Convert keeps the quota gate.
- **The cards always show Regenerate** (`Statblock2024.vue` 100–103, `Statblock.vue` 142–145): the maker needs a
  prop to hide it.
- **The library is written four ways**: `persistMonsters`, two copies of it inline (folder move, delete), and
  "Delete all", which writes `{}`.
- **A bug found on the way, in the generator today:** the free-generation count is stored inside the `monsters` key,
  and "Delete all" writes `{}` over it, so **deleting the library resets the daily count**. (Confirmed at 637–642.)
  Small to fix (keep the count fields, as `persistMonsters` does); worth doing whether or not the maker goes ahead.
- `src/util/navigation.mjs`'s tool list needs the maker's URL for handoffs.
- Tests that mount the generator page and will feel an extraction: `StatblockGenerator.spec.js`,
  `statblock-2024-flow.spec.js`, `duplicate-name-select.spec.js`, `StatblockGenerator.linkedNPCs.spec.js`, and the
  Playwright `tests/lifecycle/statblock-*.spec.js` suites.
