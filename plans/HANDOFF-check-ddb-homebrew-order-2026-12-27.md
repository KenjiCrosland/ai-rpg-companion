# Work order: three gaps found on D&D Beyond's top-rated homebrew

**From:** Fable's survey, written up 27 December 2026. **For:** Opus. Kenji's yes of the same day to all three.
Follows `plans/HANDOFF-check-upcast-and-audit-followups-order-2026-12-27.md` (built, `2fed2f79`).

## 0. Where this came from

The 40 top-rated monsters at dndbeyond.com/homebrew/monsters (sort by rating, pages 1 and 2) were each copied as a
browser copies them (the plain text and the formatted copy) and pasted through the maker's own parser and check. All
40 parse and none throws. About 36 of 40 get a believable damage figure, and 16 of 40 carry a true arithmetic finding.
These three gaps are the ones worth fixing.

**The pages are other people's work.** Do not commit their text, and do not add a script that fetches D&D Beyond.
Tests use rows we write in the same wordings (quoted below). The survey's copies are in Fable's scratchpad only.

## 1. "As many attacks as it has heads" (the published Hydra)

**The miss.** "The hydra makes as many Bite attacks as it has heads." The count is read from the word after "makes"
(`routineFromSentence` in `reskin/damage-read.mjs`), "as", so the routine is one Bite. The published Hydra reads 10
damage a round in both editions where its five heads deal 50 (2024: 5 × 10; 2014: 5 × 10). The homebrew Floralhydra
reads 11 for about 55. Five of the 1,527 third-party sheets use the same wording.

**The fix.** When a Multiattack says "as many <X> attacks as it has heads", the count is the number of heads the sheet
states in its own rows: print's "The hydra has five heads." (in the Multiple Heads / Seed-pod Heads trait). Read the
count from "has <number word or digits> heads" in the sheet's Traits; with no stated count, the routine stays one
attack, as today. This is print's own notation, the same kind of read as Kenji's yes to G and H in the homebrew order.
No other "as many as" wording is ordered.

**Measure first.** Expect the 2024 and 2014 Hydra to move (10 → 50) and nothing else published. Both are at CR 8, a
CR that takes the business card in both editions, so typical should not move. Rebuild to confirm, and report it if it
does. The recorded `baseline-2026-11-25/07-hydra.json` reads 10 today and will move on the page.

**The generator.** This read is in `sustainedOf`, which the engine also uses, so it can move generation. Run both
replays. If the recorded Hydra no longer reproduces exactly, **stop and report**: whether to re-record is Kenji's call.
Do not move the read out of `sustainedOf` to dodge the replay; that would leave the engine reading the Hydra at 10.

## 2. A false "not read" on every D&D Beyond Recharge (paste screen)

**The miss.** D&D Beyond writes "Breath of Truth (Recharge 5–6)" with an en dash. The parser turns dashes into hyphens
in the text (`parseStatblockText`), but not in the names a formatted copy declares (`namesFromHtml`). So a declared
"…(Recharge 5–6)" never matches the row it made, "…(Recharge 5-6)". The row is read correctly, but the paste screen
lists the name as not read. Measured: 4 of 40.

**The fix.** Give declared names the same character normalising the text gets (en and em dashes and minus signs to
hyphens, non-breaking spaces to spaces), once, where they enter the parser. Applies equally to names from
`namesFromMarks`.

**Proof.** A paste with a formatted copy declaring "Sonic Blast (Recharge 5–6)" lists nothing as unread and makes the
row with its gate. The paste snapshot (`scripts/snapshot-paste-parse.mjs`, 5,064 blocks) does not move, and neither
does `scripts/measure-maker-paste.mjs`.

## 3. A monster that writes its own name with a capital

**The miss.** Print writes "The hydra makes…". 14 of the 40 write their own name capitalised: "The Drachimera makes a
Bite attack." The row reader matches the subject case-sensitively (`subj = esc(cap(ctx.inline))` in
`format-2024/row-fields.mjs`, `readMultiattack` and `readUseAttack`). So that legendary action is not read, and a
Multiattack written that way falls back to the sentence read. Measured: the Drachimera reads 48 where it reads 78 with
its name in lower case; 1 of 40 moves, and more may on third-party sheets.

**The fix.** The sheet's own name matches in any letter case wherever the reader matches the subject. Do not use the
`(?i:…)` inline-modifier syntax: it is new and not in every browser the site serves. Build the match some other way
(for example, test the subject separately, lower-cased, then match the rest). The writer is untouched: rows the forms
write keep print's lower case.

**Proof.** "The Drachimera makes a Bite attack." as a 2014 legendary action is read as one Bite. A Multiattack "The
Drachimera makes five Bite attacks." is read into fields. Every published monster reads what it read (print uses lower
case). Report any third-party sheet that moves (`scripts/measure-check-thirdparty.mjs`).

## 4. Tests and cadence

Behaviour on finished sheets, each test red with its subject taken out:
- the 2024 and 2014 Hydra read 50
- a written "as many Claw attacks as it has heads" sheet with "has three heads", and one with no stated count (one attack)
- the en-dash name, as above
- the capitalised legendary action and Multiattack

Name the Hydra's moves in `published-check-guard.spec.js`, and carry them to the older guards with a fixture applied by
`srd-data-orders.mjs`, as the last two orders did.

`npx jest --maxWorkers=2 --silent` (perl alarm, never a head pipe; nothing else running beside it, or the alarm can
kill it, as happened on 27 December) → `npm run build` → `npm run test:e2e:mocked` → `npm run test:e2e:gate` → both
replays → `scripts/measure-check-thirdparty.mjs`. No `src/` edits while any of them runs. Report in
`scripts/smoke-evidence/HANDOFF-check-ddb-homebrew-report-2026-12-27.md`. Kenji commits.

## 5. Seen on the 40, not ordered

- A random eye-ray table in 2014 wording ("shoots three of the following magical eye rays at random"): 2 of 40, none of
  the 1,527 third-party sheets.
- An attack that heals ("Hit: 9 (2d8) Healing"): 1 of 40.
- An ability paid for with temporary hit points (the Mothman's beam), read as usable every round.
- A Multiattack with "or" ("three slam attacks, or two slam attacks and one beam attack"): 78 third-party sheets use
  the wording; whether the read is wrong on them is not measured.
