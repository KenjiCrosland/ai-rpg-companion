# Report: the maker's paste order, Part A (the measurement, made repeatable)

**For:** Fable, auditing; then Kenji. **From:** Opus, 13 December 2026. **Order:**
`plans/HANDOFF-maker-paste-order-2026-12-13.md`, section 2. Not committed.

## What changed

- **`src/tools/statblock-converter/paste-layouts.mjs`** (new): writers that lay one of our SRD monsters out as each
  site does: D&D Beyond 2024 (`ddb2024`), D&D Beyond 2014 (`ddb2014`), the printed 2014 block with a tab table
  (`printed2014`), 5e.d20srd.org (`d20srd2014`), Roll20 with no damage averages (`roll20_2014`), open5e 2024
  (`open5e2024`), our own Homebrewery exports in both editions, and the older blockquote form. Plus three invented
  monsters typed with homebrew quirks (`HOMEBREW`), each with the rows a GM would count and a formatted copy
  (`homebrewHtml`) with the names in bold. Measurement and test fixtures only; no page imports it, and no site's text is
  in the repo.
- **`scripts/measure-maker-paste.mjs`**: after its three existing sources, one table over every layout, and the
  homebrew rows as plain text and with the formatted copy.

## The "before" (`node --import ./scripts/alias-loader.mjs scripts/measure-maker-paste.mjs`)

```
| Layout | Blocks | Read in full | Name right | AC, HP, CR, scores right | Rows right | Damage per round the same |
|---|---|---|---|---|---|---|
| D&D Beyond, 2024 free rules | 329 | 329 | 0 | 329 | 324 | 320 |
| D&D Beyond, 2014 monster page | 327 | 326 | 327 | 327 | 310 | 311 |
| Printed 2014, tab table (aidedd, dandwiki, 5esrd) | 327 | 326 | 327 | 327 | 309 | 311 |
| 5e.d20srd.org | 327 | 0 | 327 | 6 | 309 | 311 |
| Roll20, no damage averages | 327 | 326 | 327 | 327 | 309 | 22 |
| open5e 2024 (measured, not fixed) | 329 | 320 | 329 | 329 | 50 | 6 |
| Homebrewery, our 2014 export | 327 | 0 | 0 | 0 | 1 | 5 |
| Homebrewery, our 2024 export | 329 | 0 | 0 | 0 | 0 | 5 |
| Homebrewery, blockquote form (2014) | 327 | 0 | 0 | 0 | 1 | 5 |

Hand-typed homebrew, plain text: rows right on 0 of 3
  Bog Lantern {"Actions":1} (a GM counts {"Traits":3,"Actions":2})
  Rustjaw Hound {"Bonus Actions":1,"Actions":2} (a GM counts {"Traits":2,"Actions":2,"Bonus Actions":1})
  Choir of Ash {"Actions":2,"Legendary Actions":2} (a GM counts {"Traits":2,"Actions":2,"Legendary Actions":2})

Hand-typed homebrew, pasted with its formatted copy: rows right on 0 of 3
  Bog Lantern {"Actions":1} (a GM counts {"Traits":3,"Actions":2})
  Rustjaw Hound {"Bonus Actions":1,"Actions":2} (a GM counts {"Traits":2,"Actions":2,"Bonus Actions":1})
  Choir of Ash {"Actions":2,"Legendary Actions":2} (a GM counts {"Traits":2,"Actions":2,"Legendary Actions":2})
```

Read against the site measurement: D&D Beyond 2024 reads every number (the names are in capitals, so "name right" is
0); 2014 spell lists lose their damage on every 2014 layout (the gap between "rows right" and "damage the same" is
mostly spellcasters: the Mage reads 4 for 61); d20srd loses AC and hit points on its small-letter labels; Roll20's
damage reads on 22 of 327; all three Homebrewery forms read nothing; hand-typed homebrew loses traits typed in its own
way. The open5e row is measured only, as ordered.
