# TRACE — four questions, answered from the code and the trace (2026-11-28)

Step 0 of round two's second half. Nothing in `src/` has changed. Where an answer rests on the
absence of a line, it says so.

**Two of the three changes hit a stop rule.** B1 cannot be built where section 4 puts it, and B2's
own stop rule fires twice. B3 can be built, with one structural note. Details under each question.

---

## Q1, for s26 — are the two reader types in hand where the variant rule resolves a body?

**No, and they are never both in hand anywhere.** This is stop rule 1.

`corpusEntry` (`path.mjs:132`) takes `(name, { edition })`. It has no type, and no access to one.
`readPath`, which calls it at `path.mjs:247`, takes `(raw, { concept, edition })` — also no type.

So the first point at which the entry the variant rule found and the name the path call gave are
both known is `readPath`'s own call site, `StatblockGenerator.vue:1374`. At that line the route call
and the sketch call have both already run. But:

**The engine keeps ONE creature type, not two.** `resolvedType` is a single `let` (`:1110`),
overwritten in sequence — by the blank-roll synthesis (`:1196`), then by the route call (`:1333`,
`resolvedType = route.resolvedType`), then by the sketch/identity call (`:1351`, which destructures
`resolvedType` out of its result). A companion `typeStep` records *which* step last set it.

The route call's own answer is reachable only as `route.resolvedType`, and `route` is local to the
route handler — an async arrow closing at `:1345`. The path work runs in a separate block opened at
`:1344`. By the time `readPath` is called, `route` is out of scope.

So "the route call's type and the sketch call's type agree with each other" is not a question the
engine can answer. Both values exist only as two log lines printed at different moments
(`[route] … type=X` and `[concept] expansion answered: type=X`) — never as two values held at once.
Fable's own table in section 1 says "the route call and the sketch call both said Plant", which is
true of the log and not of any variable.

**What the sheet becomes if the body is refused there** is answerable, and the news is good:
`readPath` already has that path. When `corpusEntry` returns nothing it pushes
`print_body "X" is not in the corpus` onto `refused` and leaves `out.print_body` null; `relation` is
then never set, because it is gated on `out.print_body`. A sheet whose `print_body` is null is a
creature with no print body — it does not stay a twist with nothing to twist. The same branch
already runs today for any name the corpus does not hold at all.

**So B1 is buildable in shape but not on its stated condition.** Two ways forward, both Fable's call,
not mine: hold the route call's type beside the sketch's so the agreement can be tested, or restate
B1 on the single `resolvedType` plus `typeStep`. I have not moved it. That is what went wrong with
A4 twice.

---

## Q2, for s06 — what decides that "the words name none", and is there a Pixie?

**There is no Pixie in `srd52-monsters.json`.** The only thing close is the **Sprite**, at
`10 ft., Fly 40 ft.` ("pix" and "sprite" together match exactly one name, Sprite). Fable's reading
is right. This is stop rule 2's first condition.

What decides it, at `generate.mjs:9482-9488`: on a print body, `movementBase` is print's own modes
plus any mode from the sketch call whose word the GM actually typed, tested by `NAMED_MODE` — a
regex per mode over the GM's words (`fly: /\b(?:fly|flies|flying|flight|wings?|winged|soars?|hovers?|airborne)\b/i`,
and so on). "pixie thief, steals one thing and runs" holds none of those words, so `fly` is not in
`movementBase`, and the line prints the drop. The second line, `speed by concept` at `:9524`, is the
same decision landing on the speed string.

So B2's premise is sound — the mode would be kept if the words named a printed flyer — but **the
rule cannot reach s06**, because the printed creature the words name is not in the data.

**Every sheet on both forties where either line dropped a mode the sketch call gave** — and this is
stop rule 2's second condition, because two of them are canary sheets:

| sheet | the drop |
|---|---|
| gm40 s06 Nib | `fly off — the Scout has no such mode`, then `dropped Fly 30 ft. (hover)` |
| gm40 s08 Sharptooth Whisper | `climb off — the Assassin has no such mode`, then `dropped Climb 30 ft.` |
| gm40 s16 Gelatinous Cube | `dropped Climb 20 ft.` |
| gm40 s26 Fen-Barbed Creeper | `climb off — the Assassin has no such mode` |
| gm40 s33 Witnessed | `dropped Climb 30 ft.` |
| **canary s18 Bone-Sun Archlich** | `fly off — the Lich has no such mode`, then `dropped Fly 30 ft. (hover)` |
| **canary s29 Swarm of Funeral Bells** | `dropped Climb 30 ft.` |

The canary's archlich is the sheet Fable already used to show that the two readers invent a size
nobody typed; it invents a fly speed too. A rule that returns a dropped mode when the words name a
printed flyer would not touch it ("an archlich enthroned on a sun of bone" names no flyer), but the
list is what the stop rule asks about, so the round stops here for B2 either way.

---

## Q3, for s07 — how did the gnome and the elf come out right?

**Not by anything recognising a people.** By the path, and by luck:

| input | path the call answered | type on the sheet | why |
|---|---|---|---|
| gm40 s11 gnome illusionist | `class_npc` on the **Mage**, class `mage`, species null | Small humanoid | print's Mage is a Humanoid, and the class body carried its type |
| canary s28 elf archmage | `class_npc` on the **Archmage**, class `mage`, species null | Medium humanoid | the same, from print's Archmage |
| gm40 s07 dwarf artificer | **homebrew**, no print body, species null | Medium **Construct** | nothing carried a type, so the sketch call's inferred "Construct" stood unchallenged |

"illusionist" and "archmage" are class words the path call knows; "artificer" is not. So the two that
came out right were carried by a printed NPC body that happens to be Humanoid, and the dwarf had
nothing to carry it. None of the three named a species: all three answered `species: null`.

**Where a people with no kit could be recognised without a prompt change:** `readPath` already has
the branch. When the path call names a species outside `SPECIES_KEYS` it sets `noKit` and pushes
`species "X" has no kit` onto `refused` (`path.mjs:258`) — the name is in hand at that point and the
engine could read a type off it there. But for s07 the call answered species **null**, so there is
nothing for that branch to see. **The branch exists and is unreachable for this input**, which is
the evidence for Fable's own conclusion: the fix is to offer the plain peoples to the path call, and
that changes its prompt.

This answer rests partly on an absence: no line in s07's trace reads a species or contradicts the
sketch's `Construct`.

---

## Q4, for s12 — where is AC set, and does the engine hold the armour table?

**The table exists and is complete.** `checker.mjs:1386`:

```
const ARMOR = { padded: [11,'dex'], leather: [11,'dex'], 'studded leather': [12,'dex'],
  hide: [12,'dex2'], 'chain shirt': [13,'dex2'], 'scale mail': [14,'dex2'],
  breastplate: [14,'dex2'], 'half plate': [15,'dex2'], 'ring mail': [14,0],
  'chain mail': [16,0], splint: [17,0], plate: [18,0] };
```

Each entry is the armour's figure and how much Dexterity it allows — exactly what B3 needs, and
`plate: [18, 0]` is the Ogre's answer. `classes.mjs` holds `ARMOR_PROFICIENCY` and `ARMOR_CATEGORY`,
which say which class may wear what; neither holds an AC.

**One structural note, not a blocker.** `ARMOR` is a module-level `const` in `checker.mjs` and is
not exported. The two files already import each other — `generate.mjs:46` imports six names from
`checker.mjs`, and `checker.mjs:20,32` import eight from `generate.mjs` — so the cycle is live and
works. Still, by the standing rule that a shared definition has one copy, B3 should **move or export
this table rather than write a second one**. Exporting it from `checker.mjs` and importing it where
the declared fields are set is the smallest change that keeps one copy.

**What the Ogre's AC 13 comes from: the chassis, not print.** Print's Ogre is **AC 11** (`ac_note`
"11", DEX 8). The sheet reads 13, which is the `brute-2` chassis's AC at CR 4. There is no `ac_gear`
on the sheet. So "wearing full plate" is not losing an argument with print's Ogre — nothing reads
the armour at all, and the chassis number stands.

**What happens today if a GM types "AC 18" on the same sheet:** it is applied. The declared-field
loop reads AC through `typedFactsIn` and traces `user-set: AC 13 -> 18 — a declared field, not a
derivation`. That is the same path that put AC 17 on s23 this week. So a typed **number** already
stands; a typed **armour** sets nothing. B3 closes exactly that gap.
