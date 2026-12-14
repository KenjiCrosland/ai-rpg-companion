# Audit: the maker's paste start, and the maker standing apart from the AI tools

**For:** Kenji; then Opus for the fix list. **From:** Fable, 13 December 2026. **Audited:** commit `bd37c2ea` (built by
Opus to `plans/HANDOFF-maker-paste-order-2026-12-13.md` and `plans/HANDOFF-maker-stands-apart-order-2026-12-13.md`).
**Reports read:** `HANDOFF-maker-stands-apart-report-…`, `HANDOFF-maker-paste-part-{a,b,c}-report-…`.

## Verdict

**Sound, with two fixes before the maker is shown to anyone.** The parser work was done the way the order asked: a
snapshot of 3,837 blocks taken before any change, every moved block judged against our data, and the misses that
needed a wider word list left alone and reported instead. The commit stands.

## 1. What I checked myself

| Check | Result |
|---|---|
| Every unit test in the repo | 9,131 passed (426 suites) |
| Both generator replays on the committed code (the generator's page changed again after Opus's run) | 39 of 39 and 38 of 38, exactly |
| The maker at phone width | **a tool menu is still there** (finding 2.1) |
| The names-from-formatting reader on the 14 real homebrew pages' own markup (Opus could only test it on invented blocks; site text is not in the repo) | abilities gained on 11 of 14; one page reads worse (finding 2.2) |
| `withAverages` (damage with no average): the pattern, and what it leaves alone | right; a printed average, "regains 1d6 hit points" and "1d10 days" untouched |
| The renamed-spell table | 17 names, each in the SRD list; either apostrophe reads |
| The pasted Mage by eye | 61 damage a round, as published; details open; no AI or cross-tool buttons |

## 2. Findings to fix

### 2.1 The phone layout still shows the tool menu on the maker

`GeneratorLayout.vue` has two tool menus: the bar across the top, which the build hides on the maker, and a second in
the bar fixed to the bottom of a phone screen, which it does not. At 400 px the maker shows the whole list of AI tools
(checked in a browser). The test ran at desktop width only, so it passed. On a phone this is the very thing the order
exists to remove, and Reddit traffic is mostly phones.

**Fix:** the same switch hides the menu in the phone bar (the bar's Menu button, which opens the library, stays). Add
the phone width to `maker-stands-apart.spec.js`.

### 2.2 A declared name that runs on into the rules text

On one of the 14 real pages the author made the bold run too long: "**Vicious Greatsword. Melee Attack Roll:**". The
reader takes the whole run as the name, the row loses its "Melee Attack Roll:" opening, and the balance check stops
seeing an attack: that block reads 32 damage a round as plain text and **0 with the names**. Cutting a declared name at
its first full stop or colon (the same mark the page's own names end with) gives "Vicious Greatsword" and the row reads
again (22, with the other abilities now present; measured on all 14, nothing else changes).

**Fix:** in `namesFromHtml`, a name ends at the first full stop or colon followed by a space or the end of the bold
run. A layout rule on the page's own punctuation, not on wording.

## 3. Smaller notes, no action needed now

- **My "1 of 14" in the measurement note was wrong, and the "12 of 14" in the order with it.** I counted every paragraph
  that opened in bold or italics as an ability, and on most pages one of those is the italic size-and-type line. Measured
  again with the built reader on the pages' own markup: with the declared names the parser reads **more abilities on 11
  of 14 pages** and the same on 3; on 6 pages the patterns also add one ability the page did not mark in bold. Names
  written as bold inside italics are read. The case for fix 6 stands; the numbers behind it are these.
- **The order's fourth paste test was dropped for a sound reason** (a paste always has a first line, so it is never
  nameless). The "Unnamed monster" fallback in the code is unreachable through the page; harmless.
- **Two commits instead of three.** Several files carry changes from both orders, so the code went in as one commit.
- **The catalog board said "no AI is used"** after the page stopped saying it; the board is corrected (canvas version 23).
- **"Sub-items inside one ability" and "names joined by small words"** are left unread in plain text, as Opus reported.
  Agreed: both need either the formatted copy or a wider word list, and the second is forbidden.

## 4. Tests and replays on the committed code

Every unit test in the repo: 426 suites, **9,131 passed**. Replays on `bd37c2ea`: GM forty **39 of 39** exactly (1 skipped), canary forty **38 of 38** exactly (2 skipped).
