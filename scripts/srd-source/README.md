# SRD 5.2.1 monster sources (CC-BY-4.0, Wizards of the Coast)

`src/data/srd52-monsters.json` was built 2026-10-13 by `scripts/parse-srd52.py` from
`springbov/dndsrd5.2_markdown` (`src/12_MonstersA-Z.md` + `src/13_Animals.md`), in a sandbox — the
source was never committed. Fetched again 2026-11-12 and vendored here:

- `springbov-12_MonstersA-Z.md`, `springbov-13_Animals.md` — the ORIGINAL source. **It carries only
  3 `### Reactions` sections** (Archmage, Lich, Mage). The parser is correct; the conversion dropped
  the other 19. That is why our corpus has reactions on 3 of 329 monsters.
- `oldmanumby-monsters-A-Z.md` — `oldmanumby/dnd.srd.5.2.1`, all 26 letter files concatenated. Same
  entry idiom (`***Name.*** text`), different heading levels (`# Name`, `## Section`), and it carries
  **all 22 Reactions sections** (Redirect Attack, Parry ×7, Shield Guardian's Protection, …). Its
  attack rows write `*Hit:*` where ours do not — do NOT re-parse the whole corpus from it; merge the
  Reactions sections only (see HANDOVER-2026-11-11.md, "the SRD reactions").

A third source, `downfallx/dnd-5e-srd-markdown` (`monsters-A-Z.md`, `**_Name._**` idiom, `<hr>`
separators), agrees with oldmanumby on 19 of 22 reaction texts to the first 80 characters; the
differences are en-dashes and italics markers, not words.

## SRD spells (the spell block order, 8 December 2026)

- `srd-api-spells-2014.json`, `srd-api-spells-2024.json` — the 5e SRD API's answers
  (`https://www.dnd5eapi.co/api/2014/spells`, `/api/2024/spells`, then each spell's own page), fetched 8 December 2026
  with a generic client name. SRD 5.1 and SRD 5.2.1 by Wizards of the Coast LLC, CC BY 4.0. Kept per spell: name,
  level, its school of magic (`school`, added 15 December 2026 from `/api/<edition>/spells?school=<school>`, eight lists
  per edition whose counts sum to the files' 319 and 339; 24 spells change school between editions, Cure Wounds among
  them), the API's `damage` block (2014 wraps it in a list, 2024 does not), `dc`, `attack_type`, `area_of_effect`, and,
  for the spells no edition gives a damage block, the description (`desc`), so the hand corrections below can be
  checked against the SRD's own text.
- `scripts/build-srd-spells.mjs` reads these two files (never the network) and writes `src/data/srd-spells.json`.
- **The API's damage blocks have gaps both ways.** 2024 has none for Magic Missile, Disintegrate, Finger of Death,
  Chromatic Orb, Dragon's Breath and Sorcerous Burst; it gives Teleport and Geas one for a mishap. A spell deals damage
  when either edition's block says so, or a hand correction in the build script does; each correction quotes the
  sentence of the saved description that shows it, and the build refuses one whose sentence is not there. The page's
  price table (`src/data/spell-damage.json`) overrules both.
