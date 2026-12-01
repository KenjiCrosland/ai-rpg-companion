# Investigation: the heron spot check (Fable, 11 December)

The owner's brief: two problems on a locally generated sheet ("Clockwork heron that guards a flooded
archive"), to be fixed as classes. This is step 1 of that brief: the cause and the proposed change for
each, and the proposed test categories. **Nothing is built.** Evidence: `BLOCKS-heron-probe-2026-12-11.md`
(the prompt rolled live four times) and the saved runs since 20 November.

## Problem 1: a limited-use action that is a worse turn than the Multiattack

### Cause

Not a regression. Two existing rules meet:

1. **The rule that lets a no-damage save action join the Multiattack** (`generate.mjs`, "dead control
   rows", near line 12005) only applies when the action's condition is not on a "knockout" list. That
   list (`KO_CONDITIONS`, `author.mjs` line 1140) includes **Restrained** and Grappled. It also skips
   any row the freehand seat writer wrote. So Impaling Lunge kept its Recharge.
2. **The rule that writes "It can replace one attack with a use of X"** (near line 12060) refuses any
   action with a Recharge or uses per day, unless it is a declared payoff. Its reason is written
   there: so that a damaging nova is not offered as a cheap swap. An action with no damage is not a
   nova, but the rule does not look.

The live sheet the owner remembers as allowing the swap was the other branch: a Frightened or Prone
action sheds its limit and joins. Three of my four heron rolls did exactly that.

### How common

Since 20 November, on 1,012 distinct saved sheets with a Multiattack:

| Limited-use save action with no damage | Count |
|---|---|
| costs the whole action | 50 |
| offered as an attack swap | 9 |

The 50 by condition: Restrained 19, Prone 13, Incapacitated 7, Frightened 4, Blinded 4, movement 2,
Charmed 1. By source: the freehand seat writer 29, the `snare` template 11, print's own rows 8, the
catch-up writer 2. About 1 sheet in 20.

Print, measured: 4 such rows sit on a sheet with a Multiattack. Two are used with the attacks "if
available" (the Aboleth, the Doppelganger); two are not mentioned (the Ettercap's Web Strand, the
Ghost's Possession). Thin, but print allows it.

### Proposed change

In the rule that writes the replacement clause: **a limited-use save action with no damage dice
qualifies**, and keeps its Recharge or uses per day. The Multiattack then reads "It can replace one
attack with a use of Impaling Lunge, if available", which is the wording the engine already writes for
a limited row it cites.

- Print's own rows are left alone (the 8).
- No damage is added and no limit is removed, so no priced value changes.
- It reads one closed fact: the row's text has no damage dice.
- If the sheet already offers another action in that clause, the existing order decides; I am not
  proposing a second option letter.

### Proposed test category

A behaviour test on the finished sheet: a body with a Multiattack and a Recharge save action with no
damage ends with a Multiattack that offers it. Controls: the same action with damage dice is not
offered; a print row is not touched; a sheet with no Multiattack is unchanged. Then count the 50 again
on a live run.

## Problem 2: names that do not match their effects

### Cause

A name is set by whichever call creates the row, from the idea or the creature's look, and is then
only loosely checked against the finished text. Three sources:

1. **The body's own abilities, named by the first call.** "Brass Casing" is the warden body's stock
   ward, "Aegis": "targets itself or one creature it can see within 60 feet". The first call is shown
   that full text and renames it for the creature's shell anyway. On four live rolls of the heron it
   was Reed Stance, Reed-Coat, Rivet Stance and Interpose Harness: **4 of 4 named for the heron's own
   body.** So this one is not "named before the mechanics"; the model names the creature, not the row.
2. **Rows the freehand seat writer wrote.** It names the row for its idea, and the row's fixed form
   can only carry part of that idea. "Marrow Tithe" was written for "draws strength from the dying"
   and is a plain Restrained save. Impaling Lunge is this kind.
3. **Catalog rows named by the template step** for the idea rather than the template ("Burning Seed
   Burst" on the passive contact-damage row).

What checks a name against the finished sheet today:

- **A keyword table** (`mechanicUnkept`, `name-claims.mjs`). It only knows the words it lists, and
  the standing rule is that it is never widened.
- **The audit call**, the last call on the sheet. It is already told to rename an entry whose name and
  mechanics disagree. But a rename is optional there, one of at most six findings of any kind. And
  most renames it proposes are refused. Since 20 November: **194 landed, 467 were blocked** because
  they dropped a word the GM typed, and **287 were held** because the row answers a typed request.
  That last hold was added on 18 November because the audit "is never shown what the GM typed". The
  same day's second commit (`d5bbcc43`) started showing the audit the request and which row answers
  which part of it, so the hold's stated reason no longer applies.

On the four heron rolls the audit flagged the ward ability's name on 3 of 4 and renamed it once, to
"Riveted Bulwark", which is still the heron's own armour.

### Baseline, for the owner's review

Twenty live sheets from today on the current code (the four herons and the sixteen of the weapon
batches' last roll). Every ability that is not a plain attack, print's own, a class kit row or the
GM's own word is listed below with its source. My provisional read of the 30 non-attack abilities:
**8 clear mismatches, 7 arguable, 15 fit.** The four body-ability names are all mismatches. I have
seen the traces, so the owner's read is the one that counts.

Clear, by my read: Reed Stance, Reed-Coat, Riveted Bulwark, Interpose Harness (the ward that reaches
60 feet); Thunder-Cured Glass (absorbs Lightning); Burning Seed Burst (a passive, no burst); Drag
Through the Shallows (damage only, nothing is dragged); Impaled (knocks Prone).

### Proposed change: the smallest one that names abilities last

In the audit call, which already runs last and sees the finished sheet, the GM's request and which row
answers which part of it:

1. **Make the name check a required answer for every renamable row**, as a slot in the reply form:
   does the name fit what the row does, yes or no, and a replacement if no. Today it is an optional
   finding. (A question placed in the reply form was answered 52 of 52 times when we measured that;
   in the notes, about 6 in 10.)
2. **Let a rename land on a row that answers a typed request** when the audit was shown that request
   for the row. The guard that blocks a rename dropping a word the GM typed stays.

No new call. No mechanics change. Names not offered for renaming stay as they are: print's rows, class
kit rows, the GM's own words, and the fixed rules names.

**This needs the owner's nod** because item 2 loosens a deliberate fix. Its known-bad case is the Air
Elemental's "Chorus of the Drowned", written for "carries stolen voices", which the audit once renamed
"Howling Gust". That sheet is on the canary forty; the change must keep a voice in that name.

**What I am not proposing:** locking the body's stock names. The body has about 50 renamable abilities
and most carry placeholder names ("Area Nova", "Legendary Dread"), so a blanket lock would be wrong.

### Proposed test categories

- **Behaviour, on the finished sheet:** a rename answered by the audit lands on the row and on every
  line that cites it; a rename that drops a word the GM typed is still refused; a row the audit calls
  fitting is untouched; print, kit, GM-named and fixed rules names are never offered.
- **The known-bad case replayed:** the Air Elemental keeps a voice in its row's name.
- **Model behaviour, for the owner's eye:** the same 20 prompts generated again, each ability name
  beside its effect, next to the list below. No test asserts on prompt text.
- **Cost:** report the audit call's reply size before and after.

## The 20 sheets, before


### 1. Archive Wader — typed: Clockwork heron that guards a flooded archive
- **Thunder-Cured Glass** [seat writer] — When the wader would take Lightning damage, the wader takes no Lightning damage and instead gains 6 (1d12) Temporary Hit Points.
- **Beak** [body attack] — Melee Attack Roll: +6, reach 5 ft. 8 (1d8 + 4) Piercing damage plus 4 (1d8) Lightning damage.
- **Reed Stance (2/Day)** [body ability] — The wader targets itself or one creature it can see within 60 feet. The target gains 11 (2d10) Temporary Hit Points, and its AC increases by 2 until the end of the wader's next turn.
- **Interpose** [catalog:interpose] — Trigger: An ally within 5 feet of the wader is hit by an attack roll. Response: The attack hits the wader instead, and the wader has Resistance to the attack's damage.

### 2. Stacks Warden — typed: Clockwork heron that guards a flooded archive
- **Spindle Reach** [seat writer] — When the warden hits a creature with its Beak, the warden can redirect that hit to a different creature it can see along a straight line from itself, within 20 feet, ignoring the original target's position.
- **Beak** [body attack] — Melee Attack Roll: +6, reach 5 ft. 11 (2d6 + 4) Piercing damage.
- **Reed-Coat (2/Day)** [body ability] — The warden targets itself or one creature it can see within 60 feet. The target gains 11 (2d10) Temporary Hit Points, and its AC increases by 2 until the end of the warden's next turn.
- **Hold the Shallows** [seat writer] — Strength Saving Throw: DC 14, each creature in a 10-foot Emanation originating from the warden. Failure: The target has the Prone condition.

### 3. Ledger Lock — typed: Clockwork heron that guards a flooded archive
- **Perfect Register** [seat writer] — The lock always knows the location of any creature carrying or wearing a book, scroll, or written thing, and it never loses the trail of a creature that has disturbed its shelves.
- **Bound** [catalog:bound] — The lock is bound to its flooded archive. It can't willingly move more than 120 feet from its flooded archive, and it always knows the direction and distance to its flooded archive.
- **Beak** [body attack] — Melee Attack Roll: +6, reach 5 ft. 8 (1d8 + 4) Piercing damage plus 4 (1d8) Lightning damage.
- **Riveted Bulwark (2/Day)** [body ability] — The lock targets itself or one creature it can see within 60 feet. The target gains 11 (2d10) Temporary Hit Points, and its AC increases by 2 until the end of the lock's next turn.
- **Shuddering Watermark** [catalog:terror-pulse] — Wisdom Saving Throw: DC 14, each creature of the lock's choice in a 30-foot Emanation originating from the lock that can see or hear it. Failure: The target has the Frightened condition until the start of the lock's next turn. Suc

### 4. Tideward Heron — typed: Clockwork heron that guards a flooded archive
- **Tideward Sense** [catalog:uncanny-sense] — The tideward heron can pinpoint the location of water and everything touching it within 60 feet of itself.
- **Beak** [body attack] — Melee Attack Roll: +6, reach 5 ft. 8 (1d8 + 4) Piercing damage plus 4 (1d8) Lightning damage.
- **Interpose Harness (2/Day)** [body ability] — The tideward heron targets itself or one creature it can see within 60 feet. The target gains 11 (2d10) Temporary Hit Points, and its AC increases by 2 until the end of the tideward heron's next turn.
- **Undertow Wrench** [seat writer] — Strength Saving Throw: DC 14, each creature in a 15-foot Emanation originating from the tideward heron. Failure: The target is pushed up to 10 feet straight away from the tideward heron, and the target has the Prone condition.

### 5. Pumpkin King — typed: pumpkin king
- **Burning Seed Burst** [catalog:heated-body] — A creature that touches the pumpkin king or hits it with a melee attack while within 5 feet of it takes 7 (2d6) Fire damage.
- **Talons** [body attack] — Melee Attack Roll: +8, reach 5 ft. 9 (1d8 + 5) Slashing damage plus 7 (2d6) Fire damage.
- **Gourd-Fire** [body attack] — Melee Attack Roll: +8, reach 5 ft. 18 (3d8 + 5) Fire damage.
- **Gourd Eruption** [catalog:reveal] — Dexterity Saving Throw: DC 15, one creature within 60 feet. Failure: 11 (2d10) Fire damage, and until the end of the pumpkin king's next turn the target sheds dim light in a 10-foot radius, it can't benefit from the Invisible cond

### 6. Pumpkin King — typed: name: The Pumpkin King | lord of the harvest fields, a pumpkin-headed scarecrow with a gre
- **False Appearance** [catalog:false-appearance] — While the pumpkin king remains motionless, it is indistinguishable from an ordinary object.

### 7. Dockside Collector — typed: a dock enforcer with a lead pipe
- **Lead Pipe** [seat writer] — Melee Attack Roll: +7, reach 5 ft. 13 (2d8 + 4) Bludgeoning damage, and the target is pushed up to 10 feet straight away from the collector.
- **Sweeping Hook** [catalog:push-prone] — Strength Saving Throw: DC 15, one creature within 5 feet. Failure: The target is pushed up to 15 feet away from the collector and has the Prone condition.

### 8. Grave Warden — typed: a reaper with a scythe that drags the dying down into the earth
- **Grave Claim** [catalog:kill-denial] — A creature reduced to 0 Hit Points by the warden crumbles to dust, and it can't be restored to life by any means short of a Wish spell.

### 9. Kneeler's Court — typed: an executioner with a headsman's axe who seizes prisoners

### 10. Tidewrought Angler — typed: a drowned fisherman with a gaff hook that hauls people under
- **Grab** [body attack] — Melee Attack Roll: +6, reach 5 ft. 16 (3d8 + 3) Bludgeoning damage. If the target is a Large or smaller creature, it has the Grappled condition (escape DC 14). While Grappled, the target has the Restrained condition.
- **Gaff Hook** [body attack] — Melee Attack Roll: +6, reach 10 ft. 14 (2d10 + 3) Piercing damage.
- **Drag Through the Shallows (Recharge 5-6)** [seat writer] — Dexterity Saving Throw: DC 13, each creature in a 20-foot-long, 5-foot-wide Line. Failure: 18 (4d8) Necrotic damage.
- **Murkwake** [seat writer] — While the angler is grappling a creature, the angler can move through water, marsh, or silt without penalty and drag the creature it has Grappled along with it into the murk, keeping its hold.

### 11. Chain Jailer — typed: a jailer who binds intruders with a length of chain
- **Chain Snare (Recharge 5-6)** [catalog:snare] — Dexterity Saving Throw: DC 14, one Huge or smaller creature the jailer can see within 60 feet. Failure: The target is caught in chain and has the Restrained condition until the chain is destroyed (AC 12; HP 15; Vulnerability to Sl

### 12. Hedge-Stitched Reaper — typed: a scarecrow with a pitchfork that pins its victims
- **Grab** [body attack] — Melee Attack Roll: +6, reach 5 ft. 13 (2d8 + 4) Bludgeoning damage. If the target is a Large or smaller creature, it has the Grappled condition (escape DC 14). While Grappled, the target has the Restrained condition.
- **Pitchfork** [body attack] — Melee Attack Roll: +6, reach 5 ft. 8 (1d8 + 4) Piercing damage.
- **Impaled** [seat writer] — The reaper makes one Pitchfork attack. If it hits a creature, that creature is subjected to the following effect. Strength Saving Throw: DC 13. Failure: The target has the Prone condition.
- **Silent Tread** [seat writer] — The reaper ignores difficult terrain made of earth, overgrowth, or underbrush, and it leaves no tracks and makes no sound when it moves.

### 13. Pumpkin King — typed: name: The Pumpkin King | a scarecrow lord with a great scythe, whose vines grab and hold t
- **Harvest Row** [seat writer] — The pumpkin king ignores difficult terrain created by plant growth, and its Speed is never reduced by roots, thorns, or similar plant growth.

### 14. Shadow Reaper — typed: a reaper with a scythe whose shadow seizes the living and will not let go
- **Umbral Pin (Recharge 5-6)** [seat writer] — The shadow reaper makes one Scythe attack. If it hits a creature, that creature is subjected to the following effect. Strength Saving Throw: DC 14. Failure: The target has the Grappled condition (escape DC 14).

### 15. Ringside Mulligan — typed: a dock enforcer with a lead pipe who grabs people by the collar
- **Lead Pipe** [body attack] — Melee Attack Roll: +7, reach 5 ft. 13 (2d8 + 4) Bludgeoning damage. If the target is a Large or smaller creature, it has the Grappled condition (escape DC 15). While Grappled, the target has the Restrained condition.

### 16. Caravan Snatcher — typed: an ogre with a greatclub that snatches up halflings in its free hand
- **Haul Aloft** [seat writer] — Strength Saving Throw: DC 13, one creature within 30 feet. Failure: The target has the Restrained condition until the end of its next turn.

### 17. Forge-Kennel Wolf — typed: a dire wolf with iron jaws

### 18. Hookbeak Owlbear — typed: an owlbear with a hooked beak and long claws

### 19. Scythe-Claw Stalker — typed: a troll with claws like scythes
- **Low Sweep** [seat writer] — Dexterity Saving Throw: DC 16, one creature within 10 feet. Failure: The target is pulled up to 20 feet straight toward the stalker, and the target has the Prone condition.

### 20. Rust Anchor Ogre — typed: an ogre with a rusty anchor
- **Anchor** [body attack] — Melee Attack Roll: +5, reach 5 ft. 12 (2d8 + 3) Bludgeoning damage.
- **Reel In** [seat writer] — Strength Saving Throw: DC 12, one creature within 30 feet. Failure: 7 (2d6) Bludgeoning damage, and the target is pulled up to 30 feet straight toward the anchor ogre, and the target has the Prone condition.
- **Chain-Haul** [seat writer] — While the anchor is within the chain's reach of the ogre, the ogre draws the anchor back to its hand as part of any attack it makes with the anchor; while it stands still with the anchor planted, it has Advantage on saving throws 

## Addendum: what loosening the 18 November hold would let through (measured)

The owner asked for the risks. The saved traces since 20 November hold 81 distinct renames that the
hold refused. I read an even sample of 27, each with the request its row answers and what the row
does. By my read:

| What the refused rename would have done | Count of 27 | Examples |
|---|---|---|
| A real improvement | 6 | "Fevered Breath" (a sword attack) → "Fevered Cut"; "Totem of Striking" (a heal) → "Totem of Mending"; "Half-Digested Hex" (a Force burst) → "Scroll Burst" |
| No better, just different | 11 | "Grave Feeding" → "Gorge"; "Undertow Wrench" → "Breach Slam"; "Siegebreaker Shove" → "Timber Blast" |
| More accurate but plainer, losing the GM's flavour | 4 | "Reliquary Spray" → "Corrosive Eruption" (typed: "digests reliquaries") |
| Removes the only trace of a request the row does not meet | 5 | "Pilfer" and "Filch" → "Startling Jab" (typed: "steals one thing and runs"; the row frightens) |
| Renames an ability the GM described in their own words | 1 | "Earthshaker Slam" → "Thunderous Stomp" |

So loosening the hold for every audit rename is mostly churn: about 1 in 4 is a real improvement.
Recommendation: loosen it only where the engine itself confirms the mismatch (the name promises damage
and the row deals none; the name promises a condition and the row imposes none or a different one),
and keep the hold for every other rename.
