# Audit: the maker's page and its creature templates (M1, M3 Parts 1 to 3)

**For:** Kenji; then Opus for the fix list. **From:** Fable, 13 December 2026. **Audited:** commits `ebea949b` and
`c599562f` (built by Opus to `plans/HANDOFF-maker-creature-templates-order-2026-12-13.md` and the maker plan's M1).
**Reports read:** `HANDOFF-maker-m1-report-…`, `HANDOFF-maker-templates-part-1-report-…`,
`HANDOFF-maker-templates-parts-2-3-report-…` (all 13 December).

## Verdict

**Sound. The commits stand.** The generator is unchanged to a visitor, the maker does what the boards draw, and nothing
on it calls a model. One real problem to fix (a sheet with no name, section 3.1), which comes from my order, not from
the build; one thing to hold before deploying (3.2).

## 1. What I checked myself

| Check | Result |
|---|---|
| Every unit test in the repo (Opus ran the statblock folders only) | 425 suites, **9,107 passed** |
| Both generator replays, re-run on the committed code (the first run was before the page was split, and the harness drives that page) | GM forty 39 of 39, canary forty 38 of 38, exactly |
| The generator page by eye after the split: first screen, a sheet, the Regenerate panel, the folder mover | as before; no page errors, no Vue warnings |
| The maker at phone width (400 px): the catalog, an opened template | nothing spills past the screen |
| The split itself, read against the old file: selecting fills the form, "+ New" clears it, the notes above the sheet bar keep their conditions per edition, the edition swap still sets the form's rules | equivalent |
| The scaler change (`reskin/scale.mjs`, the escape DC on the one-type attack) | right fix, at the root; the generator had the same stale number |

## 2. Opus's three departures from the order, judged

1. **"No second type" can lower damage** (3 of 679 swaps leave the band, all the warden, all slightly below). My
   order said the one-type attack had "the same total"; that was wrong, and Opus measured it instead of trusting it.
   Leaving the templates alone was right.
2. **The blanks panel counts places** (the grappler opens with 3). Right: my board showed the sheet after one was filled.
3. **"What fits" means "before the check reads over".** Right reading; the board says so.

## 3. Findings

### 3.1 A template's sheet is saved with no name (fix; the order's gap)

"Open in editor" saves the sheet with an empty name, as the order asked, and Save changes will save it again still
nameless (reproduced). Every other tool finds a monster by its name:

- the encounter tool lists it as a blank row, and drops a second nameless sheet in the same folder
  (`monster-adapter.mjs` de-duplicates on `name__folder`);
- the statblock search in the NPC tool lists a blank row;
- links between tools are keyed on `name__folder`, so two nameless sheets share one key.

**Recommended fix:** the sheet arrives with a working name from its card, "Unnamed Grappler" ("Unnamed Brute" for a
family's plain line, "Unnamed Dragon"), with the "placeholder name" tag beside the name box until the GM changes it.
Then every picker shows something a GM can recognise, and the sidebar needs no special case. **Kenji agreed to this wording on 13 December; it is item 3 of
`plans/HANDOFF-maker-audit-fixes-order-2026-12-13.md`.** Small: `sheetFromTemplate`, the tag, and the two tests that read the sidebar.

### 3.2 The tool menu now links to a page that is not published yet (hold before deploying)

"Stat Block Maker" is in the tool dropdown of every tool, pointing at `/dnd-5e-stat-block-maker/`. Deploying this
build before that WordPress page exists puts a dead link on every tool. Either publish the page first, or leave the
dropdown entry out until then. Kenji's call; nothing to build unless he wants the entry held back.

### 3.3 Smaller, no action needed now

- **The page test types 14, 77 and 38** where the order asked it to compare the page with `whatFits`. A Playwright test
  cannot load that module, so the numbers are typed with a note. They will need a dated update whenever the typical
  figures are rebuilt, as the Pit Fiend's do. The unit test (7) holds the real property.
- **The headline is not printed by the WordPress template** (the brief asked for the page's main claim in the HTML).
  The template prints only the section under the app. To settle with the SEO text, which is Kenji's to write.
- **"+ Write it"** adds the editor's ordinary new row ("New Ability") and closes the slot, exactly as "+ Add to Actions"
  would. Fine.
- **A template's sheet opened on the generator page** shows its bracket labels with no pickers (the generator provides
  none). Expected; the maker is where they are filled.

## 4. The replays on the committed code

GM forty **39 of 39** reproduced exactly (1 skipped), canary forty **38 of 38** exactly (2 skipped), on `c599562f`. The split of the generator page changes nothing a generation produces.
