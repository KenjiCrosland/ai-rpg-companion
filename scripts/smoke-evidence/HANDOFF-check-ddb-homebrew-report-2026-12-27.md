# Report: three gaps from D&D Beyond's top-rated homebrew

**From:** Opus, 27 December 2026. **For:** Kenji. Builds `plans/HANDOFF-check-ddb-homebrew-order-2026-12-27.md`.

**Waiting on you:** your word on the published Hydra's move (10 → 50 in both editions), section 2.

## 1. What was built

| Part | What | Where |
|---|---|---|
| 1 | "makes as many Bite attacks as it has heads" counts the heads the sheet states in its Traits ("The hydra has five heads."). With no stated count it stays one attack. | `headsOf`, `routineFromSentence` in `reskin/damage-read.mjs` |
| 2 | A formatted copy's names get the text's own normalising (dashes to hyphens, non-breaking spaces to spaces), so "Breath of Truth (Recharge 5–6)" no longer shows as unread. | `parseStatblockText` |
| 3 | The sheet's own name matches in any letter case. This took two changes, not one: the matcher (`caseless`, each letter a class of its two cases; no `(?i:…)` syntax), and, **beyond the order**, the place the reader learns the name from the rows (`inlineOf`). That read only accepted "The hydra makes…", so for "The Drachimera makes…" the name fell back to "the creature" and no matcher could find it. The name is kept in print's lower case. | `format-2024/row-fields.mjs` |

## 2. What moves

**Published monsters:** only the Hydra, 10 → 50 in both editions (named in `published-check-guard.spec.js`). Parts 2 and
3 move no published monster, since print writes its names in lower case and the SRD data has no en-dash names.

**Typical:** rebuilt, and no typical number or band moved (the Hydra sits at a CR that takes the business card in both
editions). The published counts on target rose by one in each edition, the Hydra.

**Recorded generated sheets:** the baseline Hydra reads 10 → 50 on the page. **Both replays reproduce exactly**, so the
engine's decisions did not move, though the read is in `sustainedOf`, which the engine shares.

**The paste corpus (5,064 blocks) and `measure-maker-paste.mjs`:** unchanged.

**D&D Beyond's 40** (re-pasted from Fable's scratchpad copies, which are not in the repo):

| Monster | Before | After |
|---|---|---|
| Floralhydra (CR 5) | 11, below | **55**, above (typical 29) |
| Drachimera (CR 13) | 48, in | **78**, in (typical 81) |
| A'Bao A Qu, Tatzelwurm, Adult False Hydra, False Hydra | a Recharge row listed as not read | nothing listed |

**Third-party (1,527):** verdicts in 1,053 / below 289 / above 185 → in 1,055 / below 286 / above 186. The control is
unchanged (311 of 317).

## 3. Tests

- **`homebrew-check.spec.js`:** 7 new tests, rows written by us in the order's wordings; no D&D Beyond text is in the
  repo:
  - the published Hydra in both editions
  - "as many Claw attacks as it has heads" with three stated heads, and with none
  - an en-dash name from a formatted copy: read, gated, not listed as unread
  - "The Drachimera makes a Bite attack." as a legendary action, and "The Drachimera makes five Bite attacks." read
    into fields
- **Mutations:** each rule taken out turned its own tests red (the heads, the name normalising, the caseless subject,
  the name learned in either case).
- **Older guards:** the Hydra's moves are one fixture, `fixtures/ddb-order-moves-2026-12-27.json`, applied after the
  upcast order's by `srd-data-orders.mjs`. One older test pinned the Hydra's old figure; its claim (reading rows into
  fields changes nothing for a Multiattack the reader does not read) still holds at 50.

## 4. Found on the way

**A time limit on jest leaves jest running.** `perl -e 'alarm N; exec @ARGV' -- npx jest` kills `npx` when the alarm
fires, and jest survives as an orphan. One from the upcast order's first full run was still going 52 minutes later;
stopped before this build. Saved to memory.

## 5. The runs

| Run | Line |
|---|---|
| jest | `Test Suites: 441 passed, 441 total` / `Tests: 26 skipped, 9366 passed, 9392 total` (no orphaned jest after) |
| build | `built in 6.58s` |
| e2e mocked | `277 passed (4.9m)` |
| gate | `12 passed (38.1s)` |
| replays | `REPLAY: 39 of 39 reproduced EXACTLY, 1 skipped (not replayable)` and `REPLAY: 38 of 38 reproduced EXACTLY, 2 skipped (not replayable)` |

## 6. Fable's audit, 27 December: sound, nothing to correct

Read cold: the source diff (three files, about twenty lines), and every third-party sheet the order moved, with the
sentence behind each move.

| Third-party sheet | Before → after | The sentence now read |
|---|---|---|
| Chameleon Hydra (CR 10) | 10 → 50 | "makes as many bite attacks as it has heads" |
| Garmvvolf (CR 9) | 18 → 54 | "Makes as many Bite attacks as it has heads." |
| Manggus (CR 5) | 17 → 51 | "In hydra form, the manggus makes as many bite attacks as it has heads." |
| Venom Maw Hydra (CR 12) | 37 → 74 | "makes as many bite or spit attacks as it has heads" |
| Laestrigonian Giant (CR 4) | 14 → 23 | "The Laestrigonian giant makes one greatclub attack and one bite attack." (a capital in its name) |
| Monkey King (CR 21) | 111 → 150 | legendary "The Monkey King makes a golden staff attack." |

All six are correct reads, and no other sheet of the 1,527 moved. The change Opus made beyond the order (learning a
capitalised name from the rows, `inlineOf`) is what the Laestrigonian Giant and the Monkey King needed, and it moves no
published monster. The homebrew spec and the published guard were run again for the audit (38 tests, green).

Still open, with the earlier reports' lists: Kenji's word on the Hydra's move, and the four wordings seen on the 40 and
not ordered (a 2014 eye-ray table, an attack that heals, an ability paid for in temporary hit points, a Multiattack
with "or").


**Kenji, 27 December (after all three orders):** "all the published moves are approved." Every move named in `published-check-guard.spec.js` to that date stands.
