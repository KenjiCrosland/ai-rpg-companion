# Order: our 2014 monster data, checked against the official SRD 5.1

**For:** Opus, building. **From:** Fable, 15 December 2026. **Kenji, 15 Dec, after reading this: "opus can fix the
data."** I read that as yes to all four parts, Part 1 included (the ten taken out). If he meant otherwise he will
say so before the build; do Part 1 last, so it is one small change to hold back. **Kenji:** "can we see
if there's another data source to supplement and cross reference?" Yes, two, and cross-referencing them found more
than the missing reactions. **Not committed; commit on Kenji's word.**

## The sources

| Source | What it is | Use |
|---|---|---|
| The official SRD 5.1 PDF (Wizards of the Coast, CC BY 4.0), 403 pages | The authority | Settles every disagreement |
| `5e-bits/5e-database`, `src/2014/en/5e-SRD-Monsters.json` (the project behind the 5e SRD API our spell data came from), 334 monsters | Structured, has reactions | A second reading, with errors of its own |
| `src/data/srd-monsters.json`, ours, 327 monsters | What the app ships | The file under test |

Both are in my scratchpad (`scratchpad/pdf-srd51/srd51.pdf`; `scratchpad/srd2014/dl/`), with the comparison
(`scratchpad/srd2014/compare.mjs`) and the PDF read line by line (`scratchpad/pdfwork/pdf-lines-2014.mjs`). Fetch
them again for the build; the scratchpad does not last.

## Part 1. Ten monsters in our 2014 file are not in the SRD 5.1 (Kenji to rule)

Allosaurus, Ankylosaurus, Banshee, Cyclops, Flameskull, Nothic, Pteranodon, Spectator, Twig Blight, Yeti. None is in
the open database, and none of the ten names appears anywhere in the official PDF (0 lines each; Bandit Captain and
Knight, searched the same way, are found). They are Monster Manual monsters, not open content. Three of them
(Allosaurus, Ankylosaurus, Pteranodon) are in the SRD 5.2, so their 2024 text is ours to use; their 2014 text is not.

The file feeds the encounter tool's monster list, the stat block search, the generator's 2014 calibration and the
exact 2014 printing it serves when a GM asks for a monster by name. Kenji's standing rule is that only SRD text is
used verbatim. **Recommendation: take the ten out of the file.** **What moves, measured:** with the ten out and the Horned Devil at 178, the 2014 typical hit points the generator
aims at (`hpAim2014`, `reskin/print-2014.mjs`) change at three CRs and nowhere else of 34: CR 4, 78 to 85; CR 11, 168
to 178; CR 12, 168 to 172. So a generated 2014 monster at CR 4, 11 or 12 gets different hit points, and **a recorded
2014 sheet at those CRs will not replay exactly.** That is the fix showing, not a regression. Do not force the
replays green: list every sheet that differs and what differs. If it is only hit points on a 2014 sheet at CR 4, 11
or 12, say so and stop there for Kenji's word on re-recording; anything else is a real difference to explain.

Find every table built from this file and rebuild or re-measure it: `srd-monsters-index.json` and
`srd-creatures-by-cr.json` (`scripts/generate-srd-index.mjs`), the balance check's 2014 typical numbers, and
anything else that reads `srd-monsters.json`. Say which changed.

## Part 2. The reactions are missing: 12 monsters

Ours has none. The PDF and the database agree on the same twelve: Bandit Captain, Gladiator, Knight, Noble,
Marilith and Erinyes (Parry); Black Pudding and Ochre Jelly (Split); Chain Devil (Unnerving Mask); Shield Guardian
(Shield); Shrieker (Shriek); Stone Giant (Rock Catching). Add them as `reactions` on each monster, the text from the
PDF, checked against the database.

## Part 3. Errors in ours, settled by the PDF

| Monster | Ours | The PDF |
|---|---|---|
| Horned Devil | 148 hit points | 178 (17d10 + 85) |
| Pit Fiend | one trait (Fear Aura) | four: Fear Aura, Magic Resistance, Magic Weapons, Innate Spellcasting |
| Gold Dragon Wyrmling | no traits | Amphibious |
| Pseudodragon | two traits | three: Keen Senses too |
| Lamia, Stone Giant | no Dagger; no Greatclub | the database has both; **read the PDF first** |
| Four swarms | an action named "Bite." or "Bite" | the database says "Bites"; read the PDF |

Where the database is the one that is wrong (leave ours): Cult Fanatic's hit points (database 22, PDF and ours 33);
the lycanthropes' hit points and CR; Ghast's "Turn Defiance" (PDF: "Turning Defiance"); the AC of Azer, Basilisk and
Lizardfolk (the database leaves the shield or natural armor out of the number).

## Part 4. Finish the check, and keep it

My comparison read names, hit points, AC, CR and the names of traits, actions and legendary actions, on the 317
monsters in both files. **Not yet compared:** the text of any row, speeds, scores, saves, skills, senses, languages,
and the resistances and immunities.

**Build:** compare every field of every monster against the PDF, with the database as a second reading where the
PDF's layout is hard to read. Report every difference in a table; fix ours from the PDF; do not re-parse the file,
edit it as text (as the 2024 file was corrected). Then a unit test over the corrected file for what can be checked
without the PDF in the repo: every monster has the fields the app reads; hit points match their dice; the twelve
have reactions; none of the ten is present (if Kenji rules so).

Vendor the database file under `scripts/srd-source/` with a line in its README (source, date, licence), as the
spell data was. The PDF itself is not committed.

**This is the generator's data.** Both replays, and the 2014 medians before and after.

## What comes back

A report: the full difference table; what changed in the file; the medians before and after; jest, both replays,
the mocked e2e line and the gate's line.
