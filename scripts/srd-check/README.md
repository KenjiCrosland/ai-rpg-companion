# Checking `src/data/srd52-monsters.json` against the official SRD 5.2.1 PDF

Written by Fable, 15 December 2026, for the order `plans/HANDOFF-srd2024-data-order-2026-12-15.md`.

**Nothing from the PDF is kept in the repo.** The PDF, its text and the open database are fetched into a scratch
folder each time. `pdfjs-dist` is installed there too (`npm i pdfjs-dist` in the scratch folder); it is not a
dependency of this project. Run `pdf-lines.mjs` from that scratch folder so it finds the package.

```bash
W=<a scratch folder>            # holds srd52.pdf (SRD 5.2.1, from dndbeyond.com/srd) and node_modules/pdfjs-dist
R=<this repo>
cd $W && cp $R/scripts/srd-check/pdf-lines.mjs . && node pdf-lines.mjs srd52.pdf lines.json   # every line of the PDF, with its page
node $R/scripts/srd-check/blocks-2024.mjs $W/lines.json $W/blocks.json        # cut into monster blocks; reads the labelled lines
node $R/scripts/srd-check/compare-2024.mjs $R/src/data/srd52-monsters.json $W/blocks.json $W/row-miss.json   # every field; every row's letters and digits
node $R/scripts/srd-check/rows-2024.mjs $R/src/data/srd52-monsters.json $W/blocks.json $W/row-miss.json      # where each unmatched row parts from print
# second reading (row names only): github.com/5e-bits/5e-database, src/2024/en/5e-SRD-Monsters.json
node $R/scripts/srd-check/extra-rows-2024.mjs $R/src/data/srd52-monsters.json $W/blocks.json $W/5e-database-2024-monsters.json   # rows print has that ours lacks
```

`fix-2024-2026-12-15.mjs` is the edit applied for the 2024 data order (it imports `pdfrow.mjs` and `spells.mjs`, which
pull a row out of the PDF blocks and rebuild a spell list in our markup with print's notes; it refuses to run twice).

What it does not read: punctuation and italics inside row text (rows are compared as letters and digits only), the
"Legendary Action Uses" line, and the in-lair experience on 27 CR lines. `extra-rows-2024.mjs` guesses row names
from line starts, so a wrapped line that opens with a capitalised word and a full stop shows as a false "EXTRA"
(Fear, Terrain, Plane, Hit Points, Attacks, Spike on 15 December); the roars and the vampire weaknesses it lists
are sub-items we hold inside their parent row.

# The 2014 file: `src/data/srd-monsters.json` against the official SRD 5.1 PDF

Added by Opus, 15 December 2026, building `plans/HANDOFF-srd2014-data-order-2026-12-15.md`. Same rule: the PDF
(SRD 5.1, from dndbeyond.com/srd or wizards.com) and its text stay in a scratch folder.

```bash
cd $W && node pdf-lines.mjs srd51.pdf lines51.json
node $R/scripts/srd-check/blocks-2014.mjs $W/lines51.json $W/blocks51.json
node $R/scripts/srd-check/compare-2014.mjs $R/src/data/srd-monsters.json $W/blocks51.json $W/row-miss51.json
```

`fix-2014-2026-12-15.mjs` is the edit that was applied (kept as the record of exactly what changed; it refuses to run
twice). After it, the comparison reports only what the PDF reader misreads (the Archmage's singular "Damage Resistance"
label, the Wereboar's Senses line run into its immunities) and six rows where the PDF has a typo ours corrects ("extra
moment" on three Ice Walks, "its takes" on the Rust Monster, "a DC 14 Strength and succeeding" on the Water Elemental)
or where ours names the Archmage's pre-cast spells that print marks with asterisks.
