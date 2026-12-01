/**
 * THE SHAPE CATALOG (owner design arc, 2026-08-18; per-band templates per
 * owner call: "for each shape one template per band"). Mechanical grammars
 * with ONE explicit template per CR band the shape spans — because print's
 * own forms grow CLAUSES across tiers, not just dice (Dreadful Glare CR 3
 * is Frightened-only; the Mummy Lord's CR 15 version adds damage and
 * Paralyzed). Each band entry is individually owner-tunable.
 *
 * Bands (corpus-verified seams): 0-2 | 3-5 | 6-9 | 10-12 | 13-20 | 21+.
 * Numbers still come from the card at fill time ({dc} {avg} {dice} {atk});
 * distances written literally are print constants for that band. Measured
 * shapes cite their printed rung(s); inventions carry invented: true.
 * `replaces` names the chassis row the shape swaps in for, budget-neutral.
 */

export const BANDS = ['0-2', '3-5', '6-9', '10-12', '13-20', '21+'];
export function bandFor(cr) {
  return cr <= 2 ? '0-2' : cr <= 5 ? '3-5' : cr <= 9 ? '6-9' : cr <= 12 ? '10-12' : cr <= 20 ? '13-20' : '21+';
}

// THE KILL IS THE SAME SENTENCE AT EVERY CR. This row changes no number in the
// fight — no damage, no condition, no action economy — so unlike every other
// shape it does not scale, and the band keys below all point at one string
// rather than pretending to a ladder. `valueCheck` prices it at 0 for the same
// reason: what it alters is what the party can do AFTER the fight.
//
// print writes the kill in the rider form (Mummy and Mummy Lord, Rotting Fist:
// "A creature dies and turns to dust if reduced to 0 Hit Points by this attack");
// this is the standalone-trait form of the same sentence, so one row covers every
// way the creature kills instead of being welded to one attack.
//
// "the creature" is the ENGINE'S self-reference token — generate.mjs rewrites it
// to the monster's own name — so the victim is "A creature" and "it", never "the
// creature", or the rewrite would rename the victim too.
// AN OBJECT THE PARTY CAN ATTACK (survey, 2026-10-25). `warded-mending` already
// gates regeneration on a ward — "if {ward} is within 30 feet" — but the ward has
// no statline, so there is nothing to attack and the gate is a fact about distance
// rather than an objective. print gives such objects a line of their own: the Mummy
// Lord's heart is "a Tiny object that has AC 17, HP 10, and Immunity to all damage
// except Fire", the Night Hag's soul bag "AC 15, HP 20, and Resistance to all
// damage", the Erinyes' rope "AC 20, HP 90". That turns a health bar into a puzzle,
// which is the single mechanic the signature survey reached for most often in a
// form that actually runs (Soul Lamp, Rigged High Striker, Daughterplate Armor).
//
// The AC/HP ladder below is AUTHORED, not derived: print's three objects serve
// three different purposes and disagree wildly (HP 10 vs 90), so a curve fitted to
// them would be false precision. Low HP with "Resistance to all damage" follows the
// heart — the party must decide to spend actions on it, and cannot one-shot it.
// `supersedes` is the same regeneration line `warded-mending` claims, so the two
// can never both sit on a sheet handing out the same Hit Points.
// THE FRAME DOES NOT ASSERT A SIZE IT CANNOT KNOW (2026-10-28). It used to read
// "{relic} … , a Tiny object that has AC x" — print's own anchors are Tiny (the
// Mummy Lord's heart) so the word was copied across. But `{relic}` is filled by
// the call, and measured over a day's runs it answered: its granite-crusted
// heart, its handaxe, a devoured reliquary — and also the skull-standard banner,
// the skull standard, the drowned steed's remains, the bone sun, its ash-wrapped
// armor and its thorn garden. Six of nine are not Tiny by any reading, and the
// frame called each of them Tiny anyway: the critic read back "a Tiny garden".
//
// Tightening the slot's contract was the other option and it is the weaker one —
// the contract already asks for something the creature "keeps, carries or wears"
// and gives three Tiny examples, and the call still answered a garden. A frame
// may not make a claim about an answer it has not seen. The size was never
// load-bearing: the mechanic is an object with a statline the party can attack,
// and "That object" carries the reference without asserting anything.
const RELIC = (ac, hp, regen) => `The creature keeps {relic} within 30 feet of itself. That object has AC ${ac}, HP ${hp}, and Resistance to all damage. While it is intact, the creature regains ${regen} Hit Points at the start of each of its turns.`;

const KILL_DENIAL = 'A creature reduced to 0 Hit Points by the creature {kill_consequence}, and it can\'t be restored to life by any means short of a *Wish* spell.';

export const SHAPES = [
  {
    // PRINT'S SWALLOW IS CONTROL, NOT A DAMAGE ROW (roadmap item 3a, 2026-11-01).
    // These frames spent the row's whole budget twice — `{avg}` on the hit plus
    // `{avg_half}` ongoing — which read 42 + 22 = 64 to one target at CR 15
    // against print's hardest single-target row of 51, and against print's OWN
    // Purple Worm Swallow of 17.
    //
    // Measured, all five printed Swallow rows: FOUR of the five deal NO damage on
    // the hit (only the Kraken's 23 at CR 23), and the ongoing acid is a flat
    // constant — Behir 21 at CR 11, Purple Worm 17 at CR 15, Kraken 24 at CR 23,
    // Tarrasque 56 at CR 30, Giant Toad none at CR 1. The value of the row is the
    // engulf: Blinded, Restrained and Total Cover. So the hit clause goes and the
    // tick becomes a band constant with the running max applied (print's own 17 at
    // CR 15 sits below the Behir's 21 at CR 11, which is sampling, not a rule).
    // Same principle `heated-body` already records: a contact tick is a print
    // CONSTANT by band, never a budget fraction.
    swallow_tick: { '0-2': 0, '3-5': 7, '6-9': 14, '10-12': 21, '13-20': 21, '21+': 28 },
    id: 'swallow', hold_shape: 'contain', name: 'Swallow', cite: 'Kraken/Swallow (CR 23); Behir/Swallow (CR 11); Giant Toad/Swallow (CR 1)', // a swallow for a body with no engulf engine (the glacier wyrm, step 8)
    roles: ['brute', 'lurker', 'defender', 'skirmisher'], styles: [], cr_range: [1, 30], replaces: 'signature', deny_types: ['Humanoid', 'Ooze'], // the Giant Toad swallows at CR 1
    frames: {
      '0-2': '*Dexterity Saving Throw*: DC {dc}, one Small or smaller creature within 5 feet that the creature hit with a melee attack this turn. *Failure:* The target is swallowed. A swallowed creature has the Blinded and Restrained conditions, has Total Cover against attacks and other effects outside the creature. If the creature takes 10 damage or more on a single turn from a creature inside it, it must succeed on a DC {dc} Constitution saving throw at the end of that turn or regurgitate all swallowed creatures, each of which falls in a space within 5 feet of the creature and has the Prone condition. If the creature dies, a swallowed creature is no longer Restrained and can escape from the corpse using 5 feet of movement, exiting with the Prone condition.',
      '3-5': '*Dexterity Saving Throw*: DC {dc}, one Medium or smaller creature within 5 feet that the creature hit with a melee attack this turn. *Failure:* The target is swallowed. A swallowed creature has the Blinded and Restrained conditions, has Total Cover against attacks and other effects outside the creature, and takes 7 (2d6) Acid damage at the start of each of the creature\'s turns. If the creature takes 15 damage or more on a single turn from a creature inside it, it must succeed on a DC {dc} Constitution saving throw at the end of that turn or regurgitate all swallowed creatures, each of which falls in a space within 5 feet of the creature and has the Prone condition. If the creature dies, a swallowed creature is no longer Restrained and can escape from the corpse using 10 feet of movement, exiting with the Prone condition.',
      '6-9': '*Dexterity Saving Throw*: DC {dc}, one Medium or smaller creature within 5 feet that the creature hit with a melee attack this turn. *Failure:* The target is swallowed. A swallowed creature has the Blinded and Restrained conditions, has Total Cover against attacks and other effects outside the creature, and takes 14 (4d6) Acid damage at the start of each of the creature\'s turns. If the creature takes 20 damage or more on a single turn from a creature inside it, it must succeed on a DC {dc} Constitution saving throw at the end of that turn or regurgitate all swallowed creatures, each of which falls in a space within 5 feet of the creature and has the Prone condition. If the creature dies, a swallowed creature is no longer Restrained and can escape from the corpse using 10 feet of movement, exiting with the Prone condition.',
      '10-12': '*Dexterity Saving Throw*: DC {dc}, one Large or smaller creature within 10 feet that the creature hit with a melee attack this turn. *Failure:* The target is swallowed. A swallowed creature has the Blinded and Restrained conditions, has Total Cover against attacks and other effects outside the creature, and takes 21 (6d6) Acid damage at the start of each of the creature\'s turns. If the creature takes 30 damage or more on a single turn from a creature inside it, it must succeed on a DC {dc} Constitution saving throw at the end of that turn or regurgitate all swallowed creatures, each of which falls in a space within 10 feet of the creature and has the Prone condition. If the creature dies, a swallowed creature is no longer Restrained and can escape from the corpse using 15 feet of movement, exiting with the Prone condition.',
      '13-20': '*Dexterity Saving Throw*: DC {dc}, one Large or smaller creature within 10 feet that the creature hit with a melee attack this turn. *Failure:* The target is swallowed. A swallowed creature has the Blinded and Restrained conditions, has Total Cover against attacks and other effects outside the creature, and takes 21 (6d6) Acid damage at the start of each of the creature\'s turns. If the creature takes 40 damage or more on a single turn from a creature inside it, it must succeed on a DC {dc} Constitution saving throw at the end of that turn or regurgitate all swallowed creatures, each of which falls in a space within 10 feet of the creature and has the Prone condition. If the creature dies, a swallowed creature is no longer Restrained and can escape from the corpse using 15 feet of movement, exiting with the Prone condition.',
      '21+': '*Dexterity Saving Throw*: DC {dc}, one Huge or smaller creature within 15 feet that the creature hit with a melee attack this turn (it can have up to four creatures swallowed at a time). *Failure:* The target is swallowed. A swallowed creature has the Blinded and Restrained conditions, has Total Cover against attacks and other effects outside the creature, and takes 28 (8d6) Acid damage at the start of each of the creature\'s turns. If the creature takes 50 damage or more on a single turn from a creature inside it, it must succeed on a DC {dc} Constitution saving throw at the end of that turn or regurgitate all swallowed creatures, each of which falls in a space within 15 feet of the creature and has the Prone condition. If the creature dies, a swallowed creature is no longer Restrained and can escape from the corpse using 15 feet of movement, exiting with the Prone condition.',
    },
  },
  {
    id: 'trample', name: 'Trample', cite: 'Centaur Trooper/Trampling Charge (CR 2)',
    // print 4 of 4 tramplers are Large+ (Gorgon, Triceratops, Elephant, Centaur
    // Trooper), and the contradiction is real: a Tiny body cannot trample a
    // Medium one. Measured 2026-10-22.
    requires_size: 'Large',
    roles: ['skirmisher', 'brute'], styles: ['mounted'], cr_range: [2, 30], replaces: 'nova', gate: 'Recharge 5-6',
    frames: {
      '0-2': 'The creature moves up to its Speed without provoking Opportunity Attacks and can move through the spaces of Medium or smaller creatures. Each creature whose space it enters is targeted once by the following effect. *Strength Saving Throw*: DC {dc}. *Failure:* {avg} ({dice}) {damage_type} damage, and the target has the Prone condition.',
      '3-5': 'The creature moves up to its Speed without provoking Opportunity Attacks and can move through the spaces of Medium or smaller creatures. Each creature whose space it enters is targeted once by the following effect. *Strength Saving Throw*: DC {dc}. *Failure:* {avg} ({dice}) {damage_type} damage, and the target has the Prone condition.',
      '6-9': 'The creature moves up to its Speed without provoking Opportunity Attacks and can move through the spaces of Large or smaller creatures. Each creature whose space it enters is targeted once by the following effect. *Strength Saving Throw*: DC {dc}. *Failure:* {avg} ({dice}) {damage_type} damage, and the target has the Prone condition. *Success:* Half damage only.',
      '10-12': 'The creature moves up to its Speed without provoking Opportunity Attacks and can move through the spaces of Large or smaller creatures. Each creature whose space it enters is targeted once by the following effect. *Strength Saving Throw*: DC {dc}. *Failure:* {avg} ({dice}) {damage_type} damage, and the target has the Prone condition. *Success:* Half damage, and the target is pushed 5 feet straight away.',
      '13-20': 'The creature moves up to its Speed without provoking Opportunity Attacks and can move through the spaces of Huge or smaller creatures. Each creature whose space it enters is targeted once by the following effect. *Strength Saving Throw*: DC {dc}. *Failure:* {avg} ({dice}) {damage_type} damage, and the target has the Prone condition. *Success:* Half damage.',
      '21+': 'The creature moves up to its Speed without provoking Opportunity Attacks and can move through the spaces of Huge or smaller creatures. Each creature whose space it enters is targeted once by the following effect. *Strength Saving Throw*: DC {dc}. *Failure:* {avg} ({dice}) {damage_type} damage, and the target has the Prone condition and can\'t take Reactions until the start of its next turn. *Success:* Half damage.',
    },
  },
  {
    id: 'leap', name: 'Crushing Leap', cite: 'Bulette/Deadly Leap (CR 5)',
    // print 1 of 1 (Bulette/Deadly Leap, Large) — thin on count, but a CRUSHING
    // leap is body mass, the same contradiction trample's gate names (2026-10-22).
    requires_size: 'Large',
    roles: ['skirmisher', 'brute', 'lurker'], styles: [], cr_range: [3, 12], replaces: 'nova', // lurker joined + style gate dropped: the pounce is the Tiger's shape (the canopy leopard, critic 2026-09-22)
    frames: {
      '3-5': 'The creature spends 5 feet of movement to jump to a space within 15 feet that contains one or more Large or smaller creatures. *Dexterity Saving Throw*: DC {dc}, each creature in the destination space. *Failure:* {avg} ({dice}) {damage_type} damage, and the target has the Prone condition. *Success:* Half damage, and the target is pushed 5 feet straight away.',
      '6-9': 'The creature spends 5 feet of movement to jump to a space within 20 feet that contains one or more Large or smaller creatures. *Dexterity Saving Throw*: DC {dc}, each creature in the destination space. *Failure:* {avg} ({dice}) {damage_type} damage, and the target has the Prone condition. *Success:* Half damage, and the target is pushed 5 feet straight away.',
      '10-12': 'The creature spends 5 feet of movement to jump to a space within 30 feet that contains one or more Huge or smaller creatures. *Dexterity Saving Throw*: DC {dc}, each creature in the destination space. *Failure:* {avg} ({dice}) {damage_type} damage, and the target has the Prone condition. *Success:* Half damage, and the target is pushed 5 feet straight away.',
    },
  },
  {
    id: 'thrown-burst', owns_weapon: true, name: 'Hurled Burst', cite: 'Giant Ape/Boulder Toss (CR 7); Storm Giant/Lightning Storm (CR 13)',
    roles: ['skirmisher', 'artillery', 'brute'], styles: ['hurler'], cr_range: [6, 30], replaces: 'nova', gate: 'Recharge 5-6',
    frames: {
      '6-9': 'The creature hurls {projectile} at a point it can see within 90 feet. *Dexterity Saving Throw*: DC {dc}, each creature in a 5-foot-radius Sphere centered on that point. *Failure:* {avg} ({dice}) {damage_type} damage. If the target is Large or smaller, it has the Prone condition. *Success:* Half damage.',
      '10-12': 'The creature hurls {projectile} at a point it can see within 120 feet. *Dexterity Saving Throw*: DC {dc}, each creature in a 10-foot-radius Sphere centered on that point. *Failure:* {avg} ({dice}) {damage_type} damage. If the target is Large or smaller, it has the Prone condition. *Success:* Half damage.',
      '13-20': 'The creature hurls {projectile} at a point it can see within 300 feet. *Dexterity Saving Throw*: DC {dc}, each creature in a 10-foot-radius Sphere centered on that point. *Failure:* {avg} ({dice}) {damage_type} damage. *Success:* Half damage.',
      '21+': 'The creature hurls {projectile} at a point it can see within 500 feet. *Dexterity Saving Throw*: DC {dc}, each creature in a 15-foot-radius Sphere centered on that point. *Failure:* {avg} ({dice}) {damage_type} damage, and the target has the Prone condition. *Success:* Half damage.',
    },
  },
  {
    // its 21+ frame always read a different duration form from its lower bands
    duration_default: { default: 'source_end', '21+': 'target_start' },
    id: 'gaze-single', name: 'Dread Gaze', cite: 'Mummy/Dreadful Glare (CR 3); Mummy Lord/Dreadful Glare (CR 15); Solar/Blinding Gaze (CR 21)',
    roles: ['skirmisher', 'controller', 'lurker'], styles: ['skulker'], cr_range: [2, 30], replaces: 'signature',
    frames: {
      '0-2': '*Wisdom Saving Throw*: DC {dc}, one creature the creature can see within 30 feet. *Failure:* The target has the Frightened condition {duration}.',
      '3-5': '*Wisdom Saving Throw*: DC {dc}, one creature the creature can see within 60 feet. *Failure:* The target has the Frightened condition {duration}. *Success:* The target is immune to this creature\'s gaze for 24 hours.',
      '6-9': '*Wisdom Saving Throw*: DC {dc}, one creature the creature can see within 60 feet. *Failure:* The target has the {condition_minor} condition {duration}. *Success:* The target is immune to this creature\'s gaze for 24 hours.',
      '10-12': '*Wisdom Saving Throw*: DC {dc}, one creature the creature can see within 60 feet. *Failure:* {avg_half} ({dice_half}) {damage_type} damage, and the target has the {condition_minor} condition {duration}.',
      '13-20': '*Wisdom Saving Throw*: DC {dc}, one creature the creature can see within 60 feet. *Failure:* {avg} ({dice}) {damage_type} damage, and the target has the Paralyzed condition {duration}.',
      '21+': '*Constitution Saving Throw*: DC {dc}, one creature the creature can see within 120 feet. *Failure:* The target has the Blinded condition for 1 minute. *Failure or Success:* The creature can\'t use this gaze again {duration}.',
    },
  },
  {
    id: 'snare', name: 'Binding Snare', cite: 'Giant Spider/Web (CR 1); Ettercap/Web Strand (CR 2); Erinyes/Entangling Rope (CR 12)',
    roles: ['skirmisher', 'controller'], styles: ['skulker', 'hurler'], cr_range: [1, 23], replaces: 'signature', gate: 'Recharge 5-6',
    frames: {
      '0-2': '*Dexterity Saving Throw*: DC {dc}, one Large or smaller creature the creature can see within 30 feet. *Failure:* The target is caught in {restraint} and has the Restrained condition until the {restraint} is destroyed (AC 10; HP 5; Vulnerability to {r_vuln} damage; Immunity to Poison and Psychic damage).',
      '3-5': '*Dexterity Saving Throw*: DC {dc}, one Large or smaller creature the creature can see within 60 feet. *Failure:* The target is caught in {restraint} and has the Restrained condition until the {restraint} is destroyed (AC 10; HP 10; Vulnerability to {r_vuln} damage; Immunity to Poison and Psychic damage).',
      '6-9': '*Dexterity Saving Throw*: DC {dc}, one Huge or smaller creature the creature can see within 60 feet. *Failure:* The target is caught in {restraint} and has the Restrained condition until the {restraint} is destroyed (AC 12; HP 15; Vulnerability to {r_vuln} damage; Immunity to Poison and Psychic damage).',
      '10-12': '*Strength Saving Throw*: DC {dc}, one creature the creature can see within 120 feet. *Failure:* {avg_half} ({dice_half}) {damage_type} damage, and the target is caught in {restraint} and has the Restrained condition until the {restraint} is destroyed (AC 15; HP 20; Vulnerability to {r_vuln} damage; Immunity to Poison and Psychic damage).',
      '13-20': '*Strength Saving Throw*: DC {dc}, one creature the creature can see within 120 feet. *Failure:* {avg_half} ({dice_half}) {damage_type} damage, and the target is caught in {restraint} and has the Restrained condition until the {restraint} is destroyed (AC 15; HP 20; Vulnerability to {r_vuln} damage; Immunity to Poison and Psychic damage).',
      '21+': '*Strength Saving Throw*: DC {dc}, one creature the creature can see within 120 feet. *Failure:* {avg_half} ({dice_half}) {damage_type} damage, and the target is caught in {restraint} and has the Restrained condition until the {restraint} is destroyed (AC 18; HP 30; Vulnerability to {r_vuln} damage; Immunity to Poison and Psychic damage).',
    },
  },
  {
    id: 'reel', hold_shape: 'reach', name: 'Reel', cite: 'Merrow/Harpoon (CR 2); Ettercap/Reel (CR 2); Shambling Mound/Charged Tendril (CR 5)',
    roles: ['skirmisher', 'controller'], styles: ['hurler', 'skulker'], cr_range: [2, 19], replaces: 'signature',
    frames: {
      '0-2': '*Strength Saving Throw*: DC {dc}, one Medium or smaller creature within 30 feet. *Failure:* The target is pulled up to 15 feet straight toward the creature.',
      '3-5': '*Strength Saving Throw*: DC {dc}, one Medium or smaller creature within 30 feet. *Failure:* {avg_half} ({dice_half}) {damage_type} damage, and the target is pulled up to 15 feet straight toward the creature.',
      '6-9': '*Strength Saving Throw*: DC {dc}, one Large or smaller creature within 30 feet. *Failure:* {avg_half} ({dice_half}) {damage_type} damage, and the target is pulled up to 20 feet straight toward the creature.',
      '10-12': '*Strength Saving Throw*: DC {dc}, one Large or smaller creature within 60 feet. *Failure:* {avg_half} ({dice_half}) {damage_type} damage, and the target is pulled up to 25 feet straight toward the creature.',
      '13-20': '*Strength Saving Throw*: DC {dc}, one Huge or smaller creature within 60 feet. *Failure:* {avg_half} ({dice_half}) {damage_type} damage, and the target is pulled up to 25 feet straight toward the creature, and it has the Prone condition.',
    },
  },
  {
    id: 'condition-payoff', name: 'Merciless Strike', composing: true, gate: 'Recharge 5-6', rewardsCondition: true, // the shape's print-register name — "Condition Payoff" is a design term and reached a page (fresh ten, 2026-09-22)
    cite: 'Sea Hag/Death Glare (Frightened, CR 2); Gorgon/Trample (Prone, CR 5); Succubus/Draining Kiss (Charmed, CR 4); Glabrezu/Pummel (Grappled, CR 9)',
    roles: ['skirmisher', 'controller', 'lurker', 'brute'], styles: [], cr_range: [2, 23], replaces: 'signature',
    frames: {
      '0-2': 'The creature {finisher}. *{save_stat} Saving Throw*: DC {dc}, one creature within 30 feet. *Failure:* {avg} ({dice}) {damage_type} damage. If the target already has the {consumed_condition} condition, it also has the {condition_minor} condition until the end of its next turn. *Success:* Half damage.',
      '3-5': 'The creature {finisher}. *{save_stat} Saving Throw*: DC {dc}, one creature within 30 feet. *Failure:* {avg} ({dice}) {damage_type} damage. If the target already has the {consumed_condition} condition, it also has the {condition_minor} condition until the end of its next turn. *Success:* Half damage.',
      '6-9': 'The creature {finisher}. *{save_stat} Saving Throw*: DC {dc}, one creature within 30 feet. *Failure:* {avg} ({dice}) {damage_type} damage. If the target already has the {consumed_condition} condition, it also has the {condition_minor} condition until the end of its next turn. *Success:* Half damage.',
      '10-12': 'The creature {finisher}. *{save_stat} Saving Throw*: DC {dc}, one creature within 60 feet. *Failure:* {avg} ({dice}) {damage_type} damage. If the target already has the {consumed_condition} condition, it also has the {condition_minor} condition until the end of its next turn. *Success:* Half damage.',
      '13-20': 'The creature {finisher}. *{save_stat} Saving Throw*: DC {dc}, one creature within 60 feet. *Failure:* {avg} ({dice}) {damage_type} damage. If the target already has the {consumed_condition} condition, it also has the {condition_minor} condition until the end of its next turn. *Success:* Half damage.',
      '21+': 'The creature {finisher}. *{save_stat} Saving Throw*: DC {dc}, one creature within 60 feet. *Failure:* {avg} ({dice}) {damage_type} damage. If the target already has the {consumed_condition} condition, it also has the {condition_minor} condition until the end of its next turn. *Success:* Half damage.',
    },
  },
  {
    id: 'rampage', name: 'Rampage', cite: 'Gnoll Warrior/Rampage (CR 1/2); Giant Hyena/Rampage (CR 1)',
    roles: ['skirmisher', 'brute'], styles: ['mounted', 'skulker'], cr_range: [1, 12], replaces: 'bonus-alt', gate: '1/Day',
    frames: {
      '0-2': 'Immediately after dealing damage to a creature that is already Bloodied, the creature moves up to half its Speed, and it makes one {melee_name} attack.',
      '3-5': 'Immediately after dealing damage to a creature that is already Bloodied, the creature moves up to half its Speed, and it makes one {melee_name} attack.',
      '6-9': 'Immediately after dealing damage to a creature that is already Bloodied, the creature moves up to half its Speed without provoking Opportunity Attacks, and it makes one {melee_name} attack.',
      '10-12': 'Immediately after dealing damage to a creature that is already Bloodied, the creature moves up to its Speed without provoking Opportunity Attacks, and it makes one {melee_name} attack.',
    },
  },
  {
    id: 'blink', name: 'Blink Step', cite: 'Blink Dog/Teleport (40 ft, CR 1/4); Marilith/Teleport (120 ft, CR 16); Solar/Radiant Teleport (CR 21)',
    // requires_claim RETIRED 2026-10-22 -> NEEDS_BODY['blink'].
    // It was a word list deciding a BODY fact, and it failed silently on every
    // case outside the list. The call judges it now, with the template's own
    // `keys` as the fallback for a failed call. Measured (body6-2026-10-22): the
    // call reliably refuses the WORD-present/body-absent case — the critic's orc
    // that "withdraws into his shell". It does NOT rescue every body-present/
    // word-absent case; see the CORRECTION in plans/declare-the-body-2026-10-22.
    roles: ['skirmisher', 'lurker'], styles: ['skulker'], cr_range: [0.25, 30], replaces: 'bonus-alt', gate: 'Recharge 4-6',
    frames: {
      '0-2': 'The creature teleports up to 40 feet to an unoccupied space it can see.',
      '3-5': 'The creature teleports up to 40 feet to an unoccupied space it can see.',
      '6-9': 'The creature teleports up to 60 feet to an unoccupied space it can see.',
      '10-12': 'The creature teleports up to 60 feet to an unoccupied space it can see.',
      '13-20': 'The creature teleports up to 120 feet to an unoccupied space it can see.',
      '21+': 'The creature teleports up to 60 feet to an unoccupied space it can see. *Dexterity Saving Throw*: DC {dc}, each creature in a 10-foot Emanation originating from the creature at its destination space. *Failure:* {avg_half} ({dice_half}) {damage_type} damage.',
    },
  },
  {
    id: 'zone', name: 'Sustained Zone', cite: 'Darkmantle/Darkness Aura (CR 1/2); Djinni/Create Whirlwind (CR 11); Harpy/Luring Song (CR 1)',
    roles: ['controller'], styles: ['skulker'], cr_range: [0.5, 12], replaces: 'signature', gate: '1/Day',
    frames: {
      '0-2': 'The creature creates {zone_effect} in a 15-foot Emanation originating from itself. The effect lasts while the creature maintains Concentration on it, up to 10 minutes. Each creature in the area {zone_rule}.',
      '3-5': 'The creature creates {zone_effect} in a 15-foot Emanation originating from itself. The effect lasts while the creature maintains Concentration on it, up to 10 minutes. Each creature in the area {zone_rule}.',
      '6-9': 'The creature creates {zone_effect} in a 20-foot Emanation originating from itself. The effect lasts while the creature maintains Concentration on it, up to 10 minutes. Each creature in the area {zone_rule}.',
      '10-12': 'The creature creates {zone_effect} filling a 20-foot-radius, 60-foot-high Cylinder centered on a point it can see within 120 feet. The effect lasts while the creature maintains Concentration on it, up to 10 minutes. As a Bonus Action, the creature can move the zone up to 20 feet. Each creature in the area {zone_rule}.',
    },
  },
  {
    id: 'execute', name: 'Threshold Execute', cite: 'Sea Hag/Death Glare (CR 2, <=20 -> 0 HP); Incubus/Nightmare (CR 4, <=20 -> Unconscious); Solar/Slaying Bow (CR 21, <=100 -> dies)',
    // THE TARGET MUST ALREADY BE NEARING DEATH (owner's stage 1, 2026-10-16). A
    // CR 13 swarm shipped a 1/Day row that dropped any target with 75 HP or fewer
    // to 0 — from full health, against a capped damage branch of 67, so the kill
    // was strictly better than the damage and a caster died from full HP. PRINT
    // gates its execute on a condition the target is already in: the Sea Hag's
    // Death Glare takes "one Frightened creature", and only the 0-2 frame here
    // kept that. Bloodied is the engine's own "nearing death", which is what the
    // live idea asked for. The threshold is also re-capped against the row's own
    // damage in generate.mjs, after the nova cap moves it.
    roles: ['lurker', 'controller'], styles: ['skulker'], cr_range: [2, 30], replaces: 'signature', gate: '1/Day',
    frames: {
      '0-2': '*{save_stat} Saving Throw*: DC {dc}, one Frightened creature the creature can see within 30 feet. *Failure:* If the target has 20 Hit Points or fewer, it drops to 0 Hit Points. Otherwise, it takes {avg} ({dice}) {damage_type} damage.',
      '3-5': '*{save_stat} Saving Throw*: DC {dc}, one creature the creature can see within 60 feet. *Failure:* If the target has 20 Hit Points or fewer, it has the Unconscious condition for 1 hour, until it takes damage, or until a creature within 5 feet of it takes an action to wake it. Otherwise, it takes {avg} ({dice}) {damage_type} damage.',
      '6-9': '*{save_stat} Saving Throw*: DC {dc}, one Bloodied creature the creature can see within 60 feet. *Failure:* If the target has 30 Hit Points or fewer, it drops to 0 Hit Points. Otherwise, it takes {avg} ({dice}) {damage_type} damage.',
      '10-12': '*{save_stat} Saving Throw*: DC {dc}, one Bloodied creature the creature can see within 60 feet. *Failure:* If the target has 50 Hit Points or fewer, it drops to 0 Hit Points. Otherwise, it takes {avg} ({dice}) {damage_type} damage.',
      '13-20': '*{save_stat} Saving Throw*: DC {dc}, one Bloodied creature the creature can see within 90 feet. *Failure:* If the target has 75 Hit Points or fewer, it drops to 0 Hit Points. Otherwise, it takes {avg} ({dice}) {damage_type} damage.',
      '21+': '*{save_stat} Saving Throw*: DC {dc}, one Bloodied creature the creature can see within 120 feet. *Failure:* If the target has 100 Hit Points or fewer, it dies. Otherwise, it takes {avg} ({dice}) {damage_type} damage.',
    },
  },
  {
    id: 'affliction', name: 'Lingering Wound', cite: 'Bearded Devil/Infernal Glaive (CR 3); Horned Devil/Infernal Tail (CR 11)', requires_row: /(?:Slashing|Piercing) damage/, // a wound that bleeds needs an edge (a bandaged concussion on a Slam, critic 2026-09-30)
    roles: ['skirmisher', 'brute', 'lurker'], styles: [], cr_range: [3, 12], replaces: 'melee-rider',
    frames: {
      '3-5': 'If the target is a creature and doesn\'t already have {wound_phrase}, it is subjected to the following effect. *Constitution Saving Throw*: DC {dc}. *Failure:* The target receives {wound_phrase}. While wounded, the target loses 5 (1d10) Hit Points at the start of each of its turns. The wound closes after 1 minute, after a spell restores Hit Points to the target, or after the target or a creature within 5 feet of it takes an action to stanch the wound, succeeding on a DC {dc} Wisdom (Medicine) check.',
      '6-9': 'If the target is a creature and doesn\'t already have {wound_phrase}, it is subjected to the following effect. *Constitution Saving Throw*: DC {dc}. *Failure:* The target receives {wound_phrase}. While wounded, the target loses 7 (2d6) Hit Points at the start of each of its turns. The wound closes after 1 minute, after a spell restores Hit Points to the target, or after the target or a creature within 5 feet of it takes an action to stanch the wound, succeeding on a DC {dc} Wisdom (Medicine) check.',
      '10-12': 'If the target is a creature and doesn\'t already have {wound_phrase}, it is subjected to the following effect. *Constitution Saving Throw*: DC {dc}. *Failure:* The target receives {wound_phrase}. While wounded, the target loses 10 (3d6) Hit Points at the start of each of its turns. The wound closes after 1 minute, after a spell restores Hit Points to the target, or after the target or a creature within 5 feet of it takes an action to stanch the wound, succeeding on a DC {dc} Wisdom (Medicine) check.',
    },
  },
  {
    // A SAVE THE TARGET RE-ROLLS EVERY HIT IS NOT PRINT'S SHAPE (owner's stage 1,
    // 2026-10-16). The Plaguecarrion Mote makes THREE Talon attacks, each
    // offering a fresh save against Poisoned-with-no-healing until a Long Rest —
    // three chances a turn at a rest-long debuff. The owner asked for the
    // once-per-turn "Stunning Strike" gate; PRINT DOES NOT USE IT: 0 of 329 SRD
    // 5.2 rows say "Once on each of its turns". Print's three real answers are
    // immunity on a successful save (Werewolf/Bite: "immune to this werewolf's
    // curse for 24 hours"), a prerequisite (Phase Spider/Bite, only on a drop to
    // 0), or no save at all (this template's own cite, Mummy/Rotting Fist, which
    // the Mummy applies twice a turn because re-applying is a no-op). The
    // Werewolf's clause is taken: it keeps the save our version added, which is
    // kinder than the Mummy's, and one save per target per day replaces three a
    // turn. Print also never puts a rest-long rider on a THREE-attack row — its
    // ceiling is two, in 8 of 9 such rows.
    // 2026-10-30, the critic's section 2: that measurement was right, too weak,
    // and enforced nowhere. Print has SEVEN attack rows whose rider outlasts the
    // target's next turn, and every one lands at most once a turn — the four
    // lycanthropes by an explicit "It can replace one attack with a Bite
    // attack", the Cockatrice by having no Multiattack at all, and the Incubus
    // because its curse is ONE named curse, so a second Restless Touch is a
    // no-op. This frame had none of the three and shipped on the Dire Wolf's two
    // Bites (CR 1) and the Adult Red Dragon's three Rends plus Pounce. It now
    // takes print's third answer, which is also `affliction`'s and the Mummy's:
    // re-applying is a no-op, so the repeat is harmless and the row survives.
    id: 'contagion', name: 'Contagion', cite: 'Mummy/Rotting Fist (CR 3) — the can\'t-regain-Hit-Points clause; the Poisoned-until-cured shape', requires_row: /(?:Slashing|Piercing) damage/, // a plague rides a bite or a claw, never a slam
    roles: ['skirmisher', 'brute', 'lurker'], styles: [], cr_range: [0, 20], replaces: 'melee-rider', // a plague is a disease, not a wound: no Medicine check stanches it (the rat swarm's plague bound to the bleed card, critic form-ten 2026-10-01)
    frames: { '0-2': 'If the target is a creature and isn\'t already Poisoned by this creature, it is subjected to the following effect. *Constitution Saving Throw*: DC {dc}. *Failure:* The target has the Poisoned condition. While Poisoned this way, the target can\'t regain Hit Points. The condition lasts until the target finishes a Long Rest or is cured by the *Lesser Restoration* spell or similar magic. *Success:* The target is immune to this creature\'s contagion for 24 hours.', '3-5': 'If the target is a creature and isn\'t already Poisoned by this creature, it is subjected to the following effect. *Constitution Saving Throw*: DC {dc}. *Failure:* The target has the Poisoned condition. While Poisoned this way, the target can\'t regain Hit Points. The condition lasts until the target finishes a Long Rest or is cured by the *Lesser Restoration* spell or similar magic. *Success:* The target is immune to this creature\'s contagion for 24 hours.', '6-9': 'If the target is a creature and isn\'t already Poisoned by this creature, it is subjected to the following effect. *Constitution Saving Throw*: DC {dc}. *Failure:* The target has the Poisoned condition. While Poisoned this way, the target can\'t regain Hit Points. The condition lasts until the target finishes a Long Rest or is cured by the *Lesser Restoration* spell or similar magic. *Success:* The target is immune to this creature\'s contagion for 24 hours.', '10-12': 'If the target is a creature and isn\'t already Poisoned by this creature, it is subjected to the following effect. *Constitution Saving Throw*: DC {dc}. *Failure:* The target has the Poisoned condition. While Poisoned this way, the target can\'t regain Hit Points. The condition lasts until the target finishes a Long Rest or is cured by the *Lesser Restoration* spell or similar magic. *Success:* The target is immune to this creature\'s contagion for 24 hours.', '13-20': 'If the target is a creature and isn\'t already Poisoned by this creature, it is subjected to the following effect. *Constitution Saving Throw*: DC {dc}. *Failure:* The target has the Poisoned condition. While Poisoned this way, the target can\'t regain Hit Points. The condition lasts until the target finishes a Long Rest or is cured by the *Lesser Restoration* spell or similar magic. *Success:* The target is immune to this creature\'s contagion for 24 hours.' },
  },
  // THE FIRST TEMPLATE-BACKLOG PASS (2026-09-21): the template signature's
  // miss log asked for these on 6 of its first 17 blocks. Both are print-
  // exact trait grammars; neither depends on the CR band.
  {
    id: 'heated-body', name: 'Heated Body', cite: 'Remorhaz/Heated Body (CR 11); Fire Elemental/Fire Form (CR 5); Azer (CR 2)',
    roles: ['skirmisher', 'brute', 'artillery', 'controller', 'lurker', 'defender'], styles: [], cr_range: [1, 30], replaces: 'trait', deny_types: ['Humanoid'],
    // contact damage is a print CONSTANT by band, not a budget fraction: Azer 5 (1d10) at CR 2, Fire Elemental 5 (1d10) at CR 5, Remorhaz 10 (3d6) at CR 11, Balor 10 (3d6) at CR 19 — a nuisance, not an attack (critic, four runs)
    frames: { '0-2': 'A creature that touches the creature or hits it with a melee attack while within 5 feet of it takes 3 (1d6) {damage_type} damage.', '3-5': 'A creature that touches the creature or hits it with a melee attack while within 5 feet of it takes 5 (1d10) {damage_type} damage.', '6-9': 'A creature that touches the creature or hits it with a melee attack while within 5 feet of it takes 7 (2d6) {damage_type} damage.', '10-12': 'A creature that touches the creature or hits it with a melee attack while within 5 feet of it takes 10 (3d6) {damage_type} damage.', '13-20': 'A creature that touches the creature or hits it with a melee attack while within 5 feet of it takes 10 (3d6) {damage_type} damage.', '21+': 'A creature that touches the creature or hits it with a melee attack while within 5 feet of it takes 14 (4d6) {damage_type} damage.' },
  },
  {
    id: 'false-appearance', name: 'False Appearance', cite: 'Mimic/False Appearance (CR 2); Gargoyle/False Appearance (CR 2); Animated Armor (CR 1)',
    roles: ['skirmisher', 'brute', 'artillery', 'controller', 'lurker', 'defender'], styles: [], cr_range: [0, 30], replaces: 'trait',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'While the creature remains motionless, it is indistinguishable from {disguise}.'])),
  },
  {
    id: 'absorption', name: 'Absorption', cite: 'Iron Golem/Fire Absorption (CR 16); Flesh Golem/Lightning Absorption (CR 5); Clay Golem/Acid Absorption (CR 9)',
    roles: ['skirmisher', 'brute', 'artillery', 'controller', 'lurker', 'defender'], styles: [], cr_range: [1, 30], replaces: 'trait',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'Whenever the creature is subjected to {damage_type} damage, it takes no damage and instead regains a number of Hit Points equal to the {damage_type} damage dealt.'])),
  },
  // BACKLOG PASS TWO (2026-09-21, from scripts/smoke-misses.mjs): the bell
  // hermit's wound-rung peal (on_being_hit emanation, asked 3/3) and the
  // "my shell is my armor" trait (asked 2x). Print has no exact wound-
  // triggered emanation — Death Burst's shape on the Bloodied trigger is the
  // nearest honest kin, so it is marked invented; Shell Defense is Tortle.
  {
    id: 'bloodied-burst', name: 'Bloodied Burst', invented: true, // Death Burst's shape (Magmin, Balor) on the 2024 Bloodied trigger — no printed peer
    roles: ['skirmisher', 'brute', 'artillery', 'controller', 'lurker', 'defender'], styles: [], cr_range: [1, 30], replaces: 'trait',
    frames: {
      '0-2': 'The first time the creature is Bloodied in a fight, it releases a burst. *Constitution Saving Throw*: DC {dc}, each creature in a 10-foot Emanation originating from the creature. *Failure:* {avg_half} ({dice_half}) {damage_type} damage, and the target has the {condition_minor} condition until the end of its next turn.',
      '3-5': 'The first time the creature is Bloodied in a fight, it releases a burst. *Constitution Saving Throw*: DC {dc}, each creature in a 15-foot Emanation originating from the creature. *Failure:* {avg_half} ({dice_half}) {damage_type} damage, and the target has the {condition_minor} condition until the end of its next turn.',
      '6-9': 'The first time the creature is Bloodied in a fight, it releases a burst. *Constitution Saving Throw*: DC {dc}, each creature in a 15-foot Emanation originating from the creature. *Failure:* {avg} ({dice}) {damage_type} damage, and the target has the {condition_minor} condition until the end of its next turn. *Success:* Half damage only.',
      '10-12': 'The first time the creature is Bloodied in a fight, it releases a burst. *Constitution Saving Throw*: DC {dc}, each creature in a 20-foot Emanation originating from the creature. *Failure:* {avg} ({dice}) {damage_type} damage, and the target has the {condition_minor} condition until the end of its next turn. *Success:* Half damage only.',
      '13-20': 'The first time the creature is Bloodied in a fight, it releases a burst. *Constitution Saving Throw*: DC {dc}, each creature in a 30-foot Emanation originating from the creature. *Failure:* {avg} ({dice}) {damage_type} damage, and the target has the {condition_minor} condition until the end of its next turn. *Success:* Half damage only.',
      '21+': 'The first time the creature is Bloodied in a fight, it releases a burst. *Constitution Saving Throw*: DC {dc}, each creature in a 30-foot Emanation originating from the creature. *Failure:* {avg} ({dice}) {damage_type} damage, and the target has the {condition_minor} condition until the end of its next turn. *Success:* Half damage only.',
    },
  },
  {
    id: 'shell-withdraw', name: 'Shell Defense', cite: 'Tortle/Shell Defense (Monsters of the Multiverse)',
    // requires_claim RETIRED 2026-10-22 -> NEEDS_BODY['shell-withdraw'].
    // It was a word list deciding a BODY fact, and it failed silently on every
    // case outside the list. The call judges it now, with the template's own
    // `keys` as the fallback for a failed call. Measured (body6-2026-10-22): the
    // call reliably refuses the WORD-present/body-absent case — the critic's orc
    // that "withdraws into his shell". It does NOT rescue every body-present/
    // word-absent case; see the CORRECTION in plans/declare-the-body-2026-10-22.
    roles: ['brute', 'defender', 'lurker'], styles: [], cr_range: [0, 30], replaces: 'bonus-alt',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'The creature withdraws into {shell}. Until it emerges, it gains a +4 bonus to Armor Class and has the Prone condition; its Speed is 0 and can\'t increase, it has Disadvantage on Dexterity saving throws, it can\'t take Actions or Reactions, and it can emerge only as a Bonus Action.' /* "the only action it can take" read as an action reference to the lint (goldens gate table 2026-10-02) */])),
  },
  // BACKLOG PASS THREE (2026-09-21, the keys-and-templates pass): four cards
  // the miss log and the critic's v2 read asked for by name.
  {
    id: 'resonant-body', name: 'Resonant Body', invented: true, // Heated Body's shape (Remorhaz) with Thunder + Deafened; asked by the bell hermit 3/3
    roles: ['skirmisher', 'brute', 'artillery', 'controller', 'lurker', 'defender'], styles: [], cr_range: [1, 30], replaces: 'trait',
    frames: { '0-2': 'A creature that hits the creature with a melee attack while within 5 feet of it takes 3 (1d6) Thunder damage and has the Deafened condition until the end of its next turn.', '3-5': 'A creature that hits the creature with a melee attack while within 5 feet of it takes 5 (1d10) Thunder damage and has the Deafened condition until the end of its next turn.', '6-9': 'A creature that hits the creature with a melee attack while within 5 feet of it takes 7 (2d6) Thunder damage and has the Deafened condition until the end of its next turn.', '10-12': 'A creature that hits the creature with a melee attack while within 5 feet of it takes 10 (3d6) Thunder damage and has the Deafened condition until the end of its next turn.', '13-20': 'A creature that hits the creature with a melee attack while within 5 feet of it takes 10 (3d6) Thunder damage and has the Deafened condition until the end of its next turn.', '21+': 'A creature that hits the creature with a melee attack while within 5 feet of it takes 14 (4d6) Thunder damage and has the Deafened condition until the end of its next turn.' },
  },
  {
    id: 'throw-retrieve', owns_weapon: true, name: 'Hurled Weapon', invented: true, requires_row: /Ranged Attack Roll|hurls|throws|returns to/i, // something to throw: a thrown, ranged or returning row (the charger's lance) // a body with nothing to throw never draws it (the gong's Discordant Toll, critic 2026-09-29)
    supersedes: /returns to (?:its|the creature's|the \w+'s) hand|Hit or Miss/i, // one lance, one physics: the chassis's returning throw leaves when this ships // the critic's v2 pick from the free-text side: hurl the weapon, Speed halved until it is recovered
    roles: ['skirmisher', 'brute', 'defender'], styles: [], cr_range: [1, 30], replaces: 'signature',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'The creature hurls {projectile}. *Ranged Attack Roll:* {atk}, range 30/120 ft. {avg} ({dice}) {damage_type} damage. The weapon lands in an unoccupied space within 5 feet of the target; until the creature spends 5 feet of movement in that space to recover it, the creature\'s Speed is halved and it can\'t use this action.'])),
  },
  {
    id: 'seal', duration_default: 'source_end', name: 'Sealing Touch', invented: true, // "sermons seal": a save that stops healing (2014 kin: Wight/Vampire life drain; 2024 kin: the Chasme's drone) — the preacher's verb, asked twice
    roles: ['controller', 'artillery', 'lurker', 'defender'], styles: [], cr_range: [1, 30], replaces: 'signature',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, '*{save_stat} Saving Throw*: DC {dc}, one creature within 30 feet. *Failure:* {avg_half} ({dice_half}) {damage_type} damage, and the target can\'t regain Hit Points {duration}.'])),
  },
  {
    id: 'adhesive', name: 'Adhesive', cite: 'Mimic/Adhesive (CR 2)',
    roles: ['brute', 'lurker', 'skirmisher', 'defender'], styles: [], cr_range: [0, 30], replaces: 'trait',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'The creature adheres to anything that touches it. A Huge or smaller creature adhered to the creature is also Grappled by it (escape DC {dc}). Ability checks made to escape this grapple have Disadvantage.'])),
  },
  // THE TRAIT SHELF PASS (2026-09-27, from scripts/smoke-misses.mjs): traits
  // were two thirds of every miss (62 of 94) and the always-on shelf held
  // nothing that MOVES — always/movement missed 11 times, and a "knows where
  // its quarry is" idea missed seven times across the movement and condition
  // tags (the jurist's tether, the keeper's lit bolt, the ashwalker's brand).
  // Three print-exact grammars and one flagged invention. None carry numbers,
  // so none climb the ladder; a trait that grants a mode reads the header.
  {
    id: 'spider-climb', augments: ['terrain_boon', 'squeeze', 'own_medium_sight'], name: 'Spider Climb', cite: 'Drider/Spider Climb (CR 6); Roper (CR 5); Vampire (CR 13); Black Pudding (CR 4); Giant Spider (CR 1)',
    roles: ['skirmisher', 'brute', 'artillery', 'controller', 'lurker', 'defender'], styles: [], cr_range: [0, 30], replaces: 'trait',
    // NO requires_movement here. That gate was CIRCULAR: Spider Climb GRANTS the
    // climbing, so it required the very thing the trait provides. The comment it
    // carried claimed "print pairs the trait with a Climb Speed every time" —
    // print does not. The Vampire Spawn is Medium, "30 ft.", and carries Spider
    // Climb outright (12 of print's 14, not 14), so a vampire-shaped concept could
    // never be OFFERED it. Print CORRELATION is not a requirement (2026-10-22).
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'The creature can climb difficult surfaces, including along ceilings, without needing to make an ability check.'])),
  },
  {
    id: 'phobia', name: 'Phobia', cite: 'invented — the Scarecrow/False Appearance grammar turned on a fear the user typed (Sir Reginald and the chickens, step 8)',
    roles: ['skirmisher', 'brute', 'artillery', 'controller', 'lurker', 'defender'], styles: [], cr_range: [0, 30], replaces: 'trait',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'While the creature can see {phobia} within 30 feet of itself, it has Disadvantage on attack rolls and ability checks, and it must use its movement on each of its turns to move away from {phobia} by the safest available route unless there is nowhere farther to go.'])),
  },
  {
    id: 'terrain-walk', name: 'Sure Footing', cite: 'Adult White Dragon/Ice Walk (CR 13); White Dragon Wyrmling (CR 2); Drider/Web Walker (CR 6) — the Ice Walk grammar with the terrain as the slot',
    roles: ['skirmisher', 'brute', 'artillery', 'controller', 'lurker', 'defender'], styles: [], cr_range: [0, 30], replaces: 'trait',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'Difficult Terrain composed of {terrain} doesn\'t cost the creature extra movement, and the creature can move across {terrain} without needing to make an ability check.'])),
  },
  {
    id: 'aberrant-ground', name: 'Aberrant Ground', cite: 'Gibbering Mouther/Aberrant Ground (CR 2)',
    roles: ['skirmisher', 'brute', 'artillery', 'controller', 'lurker', 'defender'], styles: [], cr_range: [0, 30], replaces: 'trait',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'The ground in a 10-foot Emanation originating from the creature is Difficult Terrain.'])),
  },
  {
    id: 'faultless-tracker', name: 'Faultless Tracker', invented: true, // Invisible Stalker/Faultless Tracker (2014 SRD: a quarry named by its summoner) with the quarry earned by a wound; Drider's Web Walker "knows the location" is the 2024 kin
    roles: ['skirmisher', 'brute', 'artillery', 'controller', 'lurker', 'defender'], styles: [], cr_range: [0, 30], replaces: 'trait',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'When the creature damages another creature, it can choose that creature as its quarry, replacing any earlier one. The creature knows the direction and distance to its quarry as long as the two of them are on the same plane of existence.'])),
  },
  {
    id: 'web-walker', augments: ['terrain_boon', 'own_medium_sight'], name: 'Web Walker', cite: 'Drider/Web Walker (CR 6); Ettercap/Web Walker (CR 2) — the 2024 text folds 2014\'s Web Sense into it', // the rafter widow's "knows every thread of its web" (critic, trait-shelf run 2026-09-27)
    roles: ['skirmisher', 'brute', 'artillery', 'controller', 'lurker', 'defender'], styles: [], cr_range: [0, 30], replaces: 'trait',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'The creature ignores movement restrictions caused by webs, and the creature knows the location of any other creature in contact with the same web.'])),
  },
  // THE FOURTEEN (owner go 2026-09-28): print's whole recurring trait
  // vocabulary the shelf lacked (eight families, measured over the 329-block
  // corpus: 144 text families, 39 recurring, the rest chassis/header/lore) plus
  // six inventions the miss log asked for by cluster, each with a print kin and
  // print grammar only. Numbers are band constants from print, never budget.
  {
    // RENAMED FROM `fire-aura` (2026-10-26). The frame always filled
    // {damage_type} from the sheet's own energy, so the id was the only thing
    // about it that said fire — and the id is what the fit call reads on the
    // menu line ("- fire-aura [Traits] … takes 13 (3d8) {damage_type} damage":
    // two mentions of fire against one neutral token). A glacier with this
    // template on its menu and its body question passing declined it, then
    // asked the gap list for its exact text; the fly archon's cold twin did the
    // same the run before. `Searing Aura` stays as the DEFAULT row name — the
    // fit call renames it per creature anyway.
    id: 'energy-aura', augments: ['space_hold'], name: 'Searing Aura', cite: 'Azer Sentinel/Fire Aura (CR 2, 5 ft 1d10); Fire Elemental (CR 5, 1d10); Remorhaz/Heat Aura (CR 11, 3d10); Balor (CR 19, 3d8)',
    roles: ['skirmisher', 'brute', 'artillery', 'controller', 'lurker', 'defender'], styles: [], cr_range: [1, 30], replaces: 'trait', deny_types: ['Humanoid'],
    frames: { '0-2': 'At the end of each of the creature\'s turns, each creature in a 5-foot Emanation originating from the creature takes 5 (1d10) {damage_type} damage.', '3-5': 'At the end of each of the creature\'s turns, each creature in a 5-foot Emanation originating from the creature takes 5 (1d10) {damage_type} damage.', '6-9': 'At the end of each of the creature\'s turns, each creature in a 5-foot Emanation originating from the creature takes 7 (2d6) {damage_type} damage.', '10-12': 'At the end of each of the creature\'s turns, each creature in a 5-foot Emanation originating from the creature takes 10 (3d6) {damage_type} damage.', '13-20': 'At the end of each of the creature\'s turns, each creature in a 5-foot Emanation originating from the creature takes 13 (3d8) {damage_type} damage.', '21+': 'At the end of each of the creature\'s turns, each creature in a 5-foot Emanation originating from the creature takes 16 (3d10) {damage_type} damage.' },
  },
  {
    id: 'noxious-aura', duration_default: 'target_start', name: 'Noxious Aura', cite: 'Ghast/Stench (CR 2, 5 ft); Hezrou/Stench (CR 8, 10 ft); Pit Fiend/Fear Aura (CR 20, 20 ft); Sea Hag/Vile Appearance (CR 2)',
    roles: ['skirmisher', 'brute', 'artillery', 'controller', 'lurker', 'defender'], styles: [], cr_range: [1, 30], replaces: 'trait', deny_types: ['Humanoid'],
    frames: { '0-2': '*{save_stat} Saving Throw*: DC {dc}, any creature that starts its turn in a 5-foot Emanation originating from the creature. *Failure:* The target has the {condition_minor} condition {duration}. *Success:* The target is immune to this creature\'s aura for 24 hours.', '3-5': '*{save_stat} Saving Throw*: DC {dc}, any creature that starts its turn in a 5-foot Emanation originating from the creature. *Failure:* The target has the {condition_minor} condition {duration}. *Success:* The target is immune to this creature\'s aura for 24 hours.', '6-9': '*{save_stat} Saving Throw*: DC {dc}, any creature that starts its turn in a 10-foot Emanation originating from the creature. *Failure:* The target has the {condition_minor} condition {duration}. *Success:* The target is immune to this creature\'s aura for 24 hours.', '10-12': '*{save_stat} Saving Throw*: DC {dc}, any creature that starts its turn in a 10-foot Emanation originating from the creature. *Failure:* The target has the {condition_minor} condition {duration}. *Success:* The target is immune to this creature\'s aura for 24 hours.', '13-20': '*{save_stat} Saving Throw*: DC {dc}, any creature that starts its turn in a 20-foot Emanation originating from the creature. *Failure:* The target has the {condition_minor} condition {duration}. *Success:* The target is immune to this creature\'s aura for 24 hours.', '21+': '*{save_stat} Saving Throw*: DC {dc}, any creature that starts its turn in a 20-foot Emanation originating from the creature. *Failure:* The target has the {condition_minor} condition {duration}. *Success:* The target is immune to this creature\'s aura for 24 hours.' },
  },
  {
    id: 'bloodied-fury', name: 'Bloodied Fury', cite: 'Boar/Bloodied Fury (CR 1/4); Giant Boar (CR 2); Berserker/Bloodied Frenzy (CR 2)', // NOT the Sahuagin's Blood Frenzy, which keys on the TARGET's wounds — that is `blood-frenzy` below (the cite conflated them until 2026-10-27)
    roles: ['skirmisher', 'brute', 'artillery', 'controller', 'lurker', 'defender'], styles: [], cr_range: [0, 30], replaces: 'trait',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'While Bloodied, the creature has Advantage on attack rolls.'])),
  },
  {
    // A SITUATIONAL ADVANTAGE THAT NEEDS NO SETUP ROW (owner, 2026-10-27:
    // "pairing traits with actions that provide a flavorful but situational
    // advantage would do a lot to kill the sameyness" … "like the creature has
    // advantage against poisoned creatures").
    //
    // Print's answer to that wish keys on the TARGET'S WOUNDS, not on a
    // condition: the sahuagin has Advantage against any creature that is not at
    // full Hit Points. That is why it works — the creature's OWN attacks create
    // the state, so it pairs with every action on the sheet, needs no second row
    // to set it up, and can never dangle the way a condition-keyed clause does
    // (five such clauses dangled across the saved runs). Nothing to track: the
    // table already knows whether it has hit something.
    //
    // Distinct from `bloodied-fury`, which keys on the creature's OWN Bloodied
    // state. Print ships both, on different creatures.
    id: 'blood-frenzy', augments: ['own_medium_sight'], name: 'Blood Frenzy', cite: 'Sahuagin/Blood Frenzy (CR 1/2)',
    roles: ['skirmisher', 'brute', 'artillery', 'controller', 'lurker', 'defender'], styles: [], cr_range: [0, 30], replaces: 'trait',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'The creature has Advantage on attack rolls against any creature that doesn\'t have all its Hit Points.'])),
  },
  {
    // PRINT'S ANSWER TO FIGHTING IN FORMATION (2026-10-28). The 2026-10-28 forty
    // shipped Vashka the Red — a hobgoblin warlord who "fights from a shield wall
    // and never breaks ranks" — with an AUTHORED trait reading "Vashka has a
    // bonus to its Armor Class", no number and the condition stated twice: a row
    // a GM cannot run, and one of that run's two `fix` verdicts. The clause had
    // nowhere to land, and "the call named no template" was the run's largest
    // death site for accepted picks.
    //
    // A priced AC bonus has no calibration to borrow: print writes "+N bonus to"
    // in NONE of its 329 blocks. What print does write, 18 times, is Pack Tactics
    // — and one of the eighteen is the Hobgoblin Warrior, which is Vashka's own
    // kind.
    //
    // ONE DEPARTURE FROM PRINT'S WORDING, AND IT IS FORCED. Print writes "allies
    // is within 5 feet of THE CREATURE", where "the creature" means the TARGET —
    // the sentence opened "against a creature". Our frames stamp every "the
    // creature" with the monster's own short form, which would have turned the
    // clause into "allies within 5 feet of Vashka" and INVERTED the mechanic: the
    // ally has to flank the target, not stand beside its own warlord. So the
    // target is named "that target" here. The rule is print's; only the pronoun
    // moved.
    id: 'pack-tactics', name: 'Pack Tactics', cite: 'Hobgoblin Warrior/Pack Tactics (CR 1/2); Hell Hound (CR 3); 18 of print\'s 329 blocks',
    roles: ['skirmisher', 'brute', 'artillery', 'controller', 'lurker', 'defender'], styles: [], cr_range: [0, 30], replaces: 'trait',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'The creature has Advantage on an attack roll against a target if at least one of the creature\'s allies is within 5 feet of that target and the ally doesn\'t have the Incapacitated condition.'])),
  },
  {
    // THE CREATURE COMES BACK, AND THE GM GETS A QUEST (2026-10-29). Measured over
    // print's 324 trait rows: 32 fire on death, and 21 of those bring the CREATURE
    // back. We shipped `death-burst` (damage on death) and `kill-denial` (the
    // VICTIM cannot return) and nothing for the form print uses most.
    //
    // It cost us a measurable thing. Asked for ten abilities for a Headless
    // Horseman, the first was "its severed head is hidden elsewhere, and until the
    // party finds and lays it to rest its body reforms after every defeat" — and
    // the probe could place NINE of its ten ideas nowhere, that one included.
    //
    // Print's grammar has two sub-forms. The plane-bound one (Barbed Devil, Deva,
    // Djinni, Glabrezu, Rakshasa) reads "dies outside the Nine Hells … revives
    // somewhere in the Nine Hells", which needs a home plane the concept may not
    // have. This is the OTHER one — Guardian Naga and Lemure — where the return is
    // conditional, because the condition is where the creature's own story lives:
    // "unless *Dispel Evil and Good* is cast on its remains", "unless its remains
    // are sprinkled with holy water".
    //
    // UNPRICED ON PURPOSE, and this is why the form is safe. The return is days
    // later, so the fight is already over: no damage, no condition, nothing the CR
    // budget can see. What it buys is a hook — the party has to go and deal with
    // the remains — which is table value the arithmetic never charges for.
    //
    // The delay follows print's own ladder: Lemure at CR 0 takes 1d10 days,
    // Guardian Naga at CR 10 takes 1d6, Djinni at CR 11 takes 1d4. Stronger things
    // CR 5 AND UP, BECAUSE PRINT IS. 21 of the 22 rows sit at CR 5+ with a median
    // of 12 — the devils, demons, nagas, genies, celestials. The one exception is the
    // Lemure at CR 0, and one row is not a band.
    // come back faster.
    id: 'death-restoration', name: 'Restoration',
    cite: 'Guardian Naga/Celestial Restoration (CR 10, 1d6 days, unless Dispel Evil and Good); Lemure/Hellish Restoration (CR 0, 1d10 days); Djinni/Elemental Restoration (CR 11, 1d4 days); 21 of print\'s 32 death-trigger traits bring the creature back',
    roles: ['skirmisher', 'brute', 'artillery', 'controller', 'lurker', 'defender'], styles: [], cr_range: [5, 30], replaces: 'trait',
    frames: {
      '3-5': 'If the creature dies, it returns to life in 1d10 days and regains all its Hit Points unless {counter}.',
      '6-9': 'If the creature dies, it returns to life in 1d6 days and regains all its Hit Points unless {counter}.',
      '10-12': 'If the creature dies, it returns to life in 1d6 days and regains all its Hit Points unless {counter}.',
      '13-20': 'If the creature dies, it returns to life in 1d4 days and regains all its Hit Points unless {counter}.',
      '21+': 'If the creature dies, it returns to life in 1d4 days and regains all its Hit Points unless {counter}.',
    },
  },
  {
    id: 'uncanny-sense', name: 'Uncanny Sense', cite: 'Rust Monster/Iron Scent (CR 1/2, 30 ft); Xorn/Treasure Sense (CR 5, 60 ft); Chuul/Sense Magic (CR 4, 120 ft)',
    roles: ['skirmisher', 'brute', 'artillery', 'controller', 'lurker', 'defender'], styles: [], cr_range: [0, 30], replaces: 'trait',
    frames: { '0-2': 'The creature can pinpoint the location of {sense_target} within 30 feet of itself.', '3-5': 'The creature can pinpoint the location of {sense_target} within 60 feet of itself.', '6-9': 'The creature can pinpoint the location of {sense_target} within 60 feet of itself.', '10-12': 'The creature can pinpoint the location of {sense_target} within 60 feet of itself.', '13-20': 'The creature can pinpoint the location of {sense_target} within 120 feet of itself.', '21+': 'The creature can pinpoint the location of {sense_target} within 120 feet of itself.' },
  },
  {
    id: 'earth-glide', augments: ['terrain_boon', 'squeeze', 'own_medium_sight'], name: 'Earth Glide', cite: 'Earth Elemental/Earth Glide (CR 5); Xorn (CR 5)',
    roles: ['skirmisher', 'brute', 'artillery', 'controller', 'lurker', 'defender'], styles: [], cr_range: [0, 30], replaces: 'trait', requires_movement: 'Burrow',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'The creature can burrow through nonmagical, unworked earth and stone. While doing so, the creature doesn\'t disturb the material it moves through.'])),
  },
  {
    id: 'tunneler', name: 'Tunneler', cite: 'Ankheg/Tunneler (CR 2); Purple Worm (CR 15)',
    roles: ['skirmisher', 'brute', 'artillery', 'controller', 'lurker', 'defender'], styles: [], cr_range: [0, 30], replaces: 'trait', requires_movement: 'Burrow',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'The creature can burrow through solid rock at half its Burrow Speed and leaves a 10-foot-diameter tunnel in its wake.'])),
  },
  {
    id: 'berserk', name: 'Berserk', cite: 'Clay Golem/Berserk (CR 9); Flesh Golem (CR 5)',
    roles: ['brute', 'defender', 'skirmisher'], styles: [], cr_range: [2, 30], replaces: 'trait',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'Whenever the creature starts its turn Bloodied, roll 1d6. On a 6, the creature goes berserk. On each of its turns while berserk, the creature attacks the nearest creature it can see. If no creature is near enough to move to and attack, the creature attacks an object. Once the creature goes berserk, it remains so until it is destroyed or it is no longer Bloodied.'])),
  },
  {
    id: 'shielded-mind', name: 'Shielded Mind', cite: 'Couatl/Shielded Mind (CR 4); Sphinx of Lore/Inscrutable (CR 11)',
    roles: ['skirmisher', 'brute', 'artillery', 'controller', 'lurker', 'defender'], styles: [], cr_range: [0, 30], replaces: 'trait',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'The creature\'s thoughts can\'t be read by any means, and other creatures can communicate with it telepathically only if it allows them.'])),
  },
  {
    id: 'evasion', name: 'Evasion', cite: 'Assassin/Evasion (CR 8)',
    roles: ['lurker', 'skirmisher'], styles: [], cr_range: [2, 30], replaces: 'trait',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'If the creature is subjected to an effect that allows it to make a Dexterity saving throw to take only half damage, the creature instead takes no damage if it succeeds on the save and only half damage if it fails. It can\'t use this trait if it has the Incapacitated condition.'])),
  },
  // ----- THE CLASS ROWS (landing two, 2026-10-14) -----
  // Print carries almost no class features: its 26 people-blocks hold thirteen
  // distinct traits between them (see CLASSES-inventory-2026-10-13.md). These are
  // the five a GM names that print has no row for, authored in print's own
  // grammar with the engine's numbers. Each cites the printed row its frame
  // copies. Four more were refused and the inventory says why: Martial Arts is
  // the unarmed row's own die, which the engine owns; Deflect Attacks and Uncanny
  // Dodge reduce incoming damage, which this engine forbids outright; Action
  // Surge is an extra Attack action no band can price.
  {
    id: 'stunning-strike', duration_default: 'source_end', name: 'Stunning Strike', invented: true, // Contagion's on-hit save frame (Giant Scorpion, Ghast) with print's Stunned idiom; print stuns on a save, never on every hit, so the clause is once a turn
    roles: ['skirmisher', 'lurker', 'brute', 'defender'], styles: [], cr_range: [5, 30], replaces: 'melee-rider',
    frames: Object.fromEntries(['3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'Once on each of the creature\'s turns when it hits with this attack, the target is subjected to the following effect. *Constitution Saving Throw*: DC {dc}. *Failure:* The target has the Stunned condition {duration}.'])),
  },
  {
    id: 'patient-defense', name: 'Patient Defense', invented: true, // Cunning Action's grammar (Assassin, Spy) on print's Dodge action
    roles: ['defender', 'skirmisher', 'lurker'], styles: [], cr_range: [0, 30], replaces: 'bonus-alt',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'The creature takes the Dodge action.'])),
  },
  {
    id: 'lay-on-hands', name: 'Mending Touch', invented: true, // RENAMED 2026-10-27: "touches a creature and restores Hit Points" needs no class; the Paladin's name did. Print has no convention for a touch-heal. // Warded Mending's healing frame (Shield Guardian) as a touch, print's Divine Aid seat
    roles: ['defender', 'controller', 'artillery'], styles: [], cr_range: [1, 30], replaces: 'bonus-alt', gate: '2/Day',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'The creature touches a creature within 5 feet of itself and restores {avg} ({dice}) Hit Points to it.'])),
  },
  {
    id: 'second-wind', name: 'Recovery', invented: true, // RENAMED 2026-10-27: "the creature regains Hit Points" needs no class; the Fighter's name did. // the same healing frame, turned on the creature itself
    roles: ['defender', 'brute', 'skirmisher'], styles: [], cr_range: [1, 30], replaces: 'bonus-alt', gate: '2/Day',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'The creature regains {avg} ({dice}) Hit Points.'])),
  },
  {
    id: 'shield-bash', name: 'Shield Bash', cite: 'Gladiator/Shield Bash (CR 5)', // print's own row, with the engine's dice in place of print's CR 5 numbers
    roles: ['defender', 'brute', 'skirmisher'], styles: [], cr_range: [1, 30], replaces: 'signature',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, '*Strength Saving Throw*: DC {dc}, one creature within 5 feet that the creature can see. *Failure:* {avg_half} ({dice_half}) Bludgeoning damage, and if the target is Medium or smaller, it has the Prone condition.'])),
  },
  // ----- the six inventions (kin in the comment; grammar is print's) -----
  {
    id: 'relentless-pursuit', name: 'Relentless Pursuit', invented: true, // Ice Walk's clause + Faultless Tracker's quarry; the ox, the gallows, the causeway knight, the ashwalker (4 sightings)
    roles: ['skirmisher', 'brute', 'artillery', 'controller', 'lurker', 'defender'], styles: [], cr_range: [1, 30], replaces: 'trait',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'While the creature is moving toward a Bloodied creature, the creature\'s Speed can\'t be reduced and Difficult Terrain doesn\'t cost it extra movement.'])),
  },
  {
    id: 'bound', name: 'Bound', invented: true, // Shield Guardian/Bound (print, to an amulet) with the anchor as a place: the hour's warden "cannot leave the tower"
    roles: ['skirmisher', 'brute', 'artillery', 'controller', 'lurker', 'defender'], styles: [], cr_range: [0, 30], replaces: 'trait',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'The creature is bound to {anchor}. It can\'t willingly move more than 120 feet from {anchor}, and it always knows the direction and distance to {anchor}.'])),
  },
  {
    id: 'marking-light', duration_default: 'source_end', name: 'Marking Light', invented: true, // Faerie Fire's 2024 clause on a damage trigger: the lighthouse keeper's lit bolt, the orrery's star-shard (5 sightings)
    roles: ['skirmisher', 'brute', 'artillery', 'controller', 'lurker', 'defender'], styles: [], cr_range: [1, 30], replaces: 'trait',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'A creature the creature damages sheds Dim Light in a 5-foot radius {duration} and can\'t benefit from the Invisible condition while it does.'])),
  },
  {
    id: 'sealed-body', name: 'Sealed Body', invented: true, // Immutable Form + Shielded Mind fused for the sealed reliquary (the bishop, the penitent)
    roles: ['brute', 'defender', 'controller'], styles: [], cr_range: [1, 30], replaces: 'trait',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'The creature can\'t shape-shift, and its thoughts can\'t be read by any means. Other creatures can communicate with it telepathically only if it allows them.'])),
  },
  {
    // THE CITATION WAS FALSE (2026-10-30). This read "print's own object
    // statlines (Mummy Lord/Heart, Night Hag/Soul Bag, Erinyes/Magic Rope)", and
    // print gives NONE of those three a statline: it names the object and stops.
    // So there is no print calibration for an attackable keepsake, the shape is
    // correctly `invented: true`, and the numbers below are ours — which is
    // allowed (print is a resource, not a veto) but must not be dressed as
    // print's.
    id: 'relic-object', name: 'Bound Relic', invented: true, // print NAMES such objects (Mummy Lord/Heart, Night Hag/Soul Bag, Erinyes/Magic Rope) and gives them no statline; the gating is warded-mending's, the statline is new
    roles: ['controller', 'defender', 'lurker', 'brute', 'skirmisher', 'artillery'], styles: [], cr_range: [1, 20], replaces: 'trait', // ROLES has six; 'caster' is an archetype, not a shape role

    supersedes: /regains \d+ Hit Points at the start of each of its turns/,
    frames: {
      '0-2': RELIC(13, 5, 5), '3-5': RELIC(15, 10, 10), '6-9': RELIC(15, 15, 10),
      // NOT FIXED, AND HERE IS WHY (2026-10-30). The critic found this band ships
      // the SAME object at CR 13 and CR 20 — "AC 17, 25 hit points, and
      // Resistance to all damage" on both the Vampire and the Sunbone Archlich,
      // seven CRs apart. The mechanic is a choice (spend attacks on the relic or
      // on the creature) and at CR 20 a 25-HP object dies incidentally, so there
      // is no choice left.
      //
      // Splitting it into '13-16' and '17-20' was tried and reverted: SHAPES use a
      // fixed six-band vocabulary where `13-20` is ONE band, `bandFor` resolves to
      // those keys, and the new keys matched nothing — the frame came back
      // undefined and every relic test failed. A static frame cannot differ
      // across a band it shares.
      //
      // The real fix is a CR-derived token for the statline (there is none today:
      // `{ac}`/`{hp}` in this file are JavaScript interpolation, not engine
      // tokens), or a wider band vocabulary. Both are renderer changes rather
      // than catalog edits, so this stays open and recorded.
      '10-12': RELIC(17, 20, 15), '13-20': RELIC(17, 25, 20),
    },
  },
  {
    id: 'warded-mending', name: 'Warded Mending', invented: true, // Regeneration (Troll 15 at CR 5, Oni 10 at CR 7) with the ward as the off-switch: the altar sentinel
    roles: ['skirmisher', 'brute', 'artillery', 'controller', 'lurker', 'defender'], styles: [], cr_range: [1, 30], replaces: 'trait', supersedes: /regains \d+ Hit Points at the start of each of its turns/, // one body, one mending: the warden chassis's Regeneration leaves when the ward-gated form ships (the litanist warden bound absorption on "mend" because this was excluded)
    frames: { '0-2': 'The creature regains 5 Hit Points at the start of each of its turns if it has at least 1 Hit Point and {ward} is within 30 feet of it.', '3-5': 'The creature regains 10 Hit Points at the start of each of its turns if it has at least 1 Hit Point and {ward} is within 30 feet of it.', '6-9': 'The creature regains 10 Hit Points at the start of each of its turns if it has at least 1 Hit Point and {ward} is within 30 feet of it.', '10-12': 'The creature regains 15 Hit Points at the start of each of its turns if it has at least 1 Hit Point and {ward} is within 30 feet of it.', '13-20': 'The creature regains 20 Hit Points at the start of each of its turns if it has at least 1 Hit Point and {ward} is within 30 feet of it.', '21+': 'The creature regains 20 Hit Points at the start of each of its turns if it has at least 1 Hit Point and {ward} is within 30 feet of it.' },
  },
  {
    id: 'guarded-stance', name: 'Guarded Stance', invented: true, // Blurred Form (Steam Mephit, CR 1/4, unpriced) with the Bloodied off-switch: the iron riposte's seamless guard, the gloam weasel
    roles: ['defender', 'skirmisher'], styles: [], cr_range: [3, 30], replaces: 'trait', // no 0-2 rung: the only print instance is a CR 1/4 mephit and the pricing question starts there
    frames: Object.fromEntries(['3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'While the creature isn\'t Bloodied, melee attack rolls against it are made with Disadvantage.'])),
  },
  // FRESH THREE (2026-09-28): two print families the held-out set asked for by
  // clause — the hedge knight "whose oath keeps him standing after his body
  // should have quit" (the Zombie's own trait) and the magpie that "steals
  // voices and mimics them" (the Green Hag's, the Raven's).
  {
    id: 'undead-fortitude', name: 'Undead Fortitude', cite: 'Zombie/Undead Fortitude (CR 1/4); Ogre Zombie (CR 2)',
    roles: ['skirmisher', 'brute', 'artillery', 'controller', 'lurker', 'defender'], styles: [], cr_range: [0, 30], replaces: 'trait',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'If damage reduces the creature to 0 Hit Points, it makes a Constitution saving throw (DC 5 plus the damage taken) unless the damage is Radiant or from a Critical Hit. On a successful save, the creature drops to 1 Hit Point instead.'])),
  },
  {
    // WHAT IT MIMICS IS PRINT'S OWN VARIABLE (2026-10-29). Of 41 trait shapes only 9
    // carried a slot the GM's concept could fill; the other 32 rendered fixed text
    // with just the creature's name substituted, which is how a sheet lands the right
    // row, in the right form, and still reads like nothing the GM typed. Swept for
    // which of those 32 print itself varies: six are print-fixed (web-walker,
    // evasion, berserk, tunneler, earth-glide, aberrant-ground), nine are our own
    // inventions with no grammar to follow, and THIS is the one where print's two
    // instances differ — the Green Hag mimics "animal sounds and humanoid voices",
    // the Raven "simple sounds it has heard, such as a whisper or chitter". The slot
    // is print's variable, not a new degree of freedom.
    id: 'mimicry', name: 'Mimicry', cite: 'Green Hag/Mimicry (CR 3, DC 14); Raven (CR 0, DC 10)',
    roles: ['skirmisher', 'brute', 'artillery', 'controller', 'lurker', 'defender'], styles: [], cr_range: [0, 30], replaces: 'trait',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'The creature can mimic {mimicked}. A creature that hears the sounds can tell they are imitations only with a successful DC {dc} Wisdom (Insight) check.'])),
  },
  {
    id: 'wail', name: 'Wail', invented: true, // Banshee/Wail (2024 MM, not in this corpus) = the area form of Threshold Execute (Sea Hag/Death Glare, cited there): the drowned choir "whose hymn stops hearts" (critic, fresh three)
    roles: ['lurker', 'controller', 'artillery'], styles: [], cr_range: [3, 30], replaces: 'nova', gate: '1/Day',
    frames: { '3-5': '*Constitution Saving Throw*: DC {dc}, each creature in a 30-foot Emanation originating from the creature that can hear it. *Failure:* {avg_half} ({dice_half}) {damage_type} damage, and if the target has 20 Hit Points or fewer after taking this damage, it drops to 0 Hit Points. *Success:* Half damage only.', '6-9': '*Constitution Saving Throw*: DC {dc}, each creature in a 30-foot Emanation originating from the creature that can hear it. *Failure:* {avg_half} ({dice_half}) {damage_type} damage, and if the target has 30 Hit Points or fewer after taking this damage, it drops to 0 Hit Points. *Success:* Half damage only.', '10-12': '*Constitution Saving Throw*: DC {dc}, each creature in a 30-foot Emanation originating from the creature that can hear it. *Failure:* {avg_half} ({dice_half}) {damage_type} damage, and if the target has 50 Hit Points or fewer after taking this damage, it drops to 0 Hit Points. *Success:* Half damage only.', '13-20': '*Constitution Saving Throw*: DC {dc}, each creature in a 60-foot Emanation originating from the creature that can hear it. *Failure:* {avg_half} ({dice_half}) {damage_type} damage, and if the target has 75 Hit Points or fewer after taking this damage, it drops to 0 Hit Points. *Success:* Half damage only.', '21+': '*Constitution Saving Throw*: DC {dc}, each creature in a 60-foot Emanation originating from the creature that can hear it. *Failure:* {avg_half} ({dice_half}) {damage_type} damage, and if the target has 100 Hit Points or fewer after taking this damage, it drops to 0 Hit Points. *Success:* Half damage only.' },
  },
  {
    id: 'truth-aura', name: 'Aura of Truth', invented: true, // Zone of Truth as an aura (the spell's own save and clause); the reliquary knight "will not let a lie be spoken near it" — mechanics=aura detected, nothing rendered (critic, fresh four 2026-09-28)
    roles: ['skirmisher', 'brute', 'artillery', 'controller', 'lurker', 'defender'], styles: [], cr_range: [1, 30], replaces: 'trait',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, '*Charisma Saving Throw*: DC {dc}, any creature that starts its turn in a 15-foot Emanation originating from the creature. *Failure:* Until the start of its next turn, the target can\'t speak a deliberate lie.'])),
  },
  // THE GAZE, TRAIT FORM (critic, fresh five 2026-09-28: two of ten concepts
  // wanted "looks at / looks into" and the shelf had only the action form,
  // which seats standalone against the whole Multiattack and floors). Print's
  // passive gaze is the Sea Hag's Vile Appearance: a save each turn, keyed on
  // sight, Frightened-tier — the {condition_minor} vocabulary IS the tier cap
  // (Prone/Poisoned/Deafened/Frightened; a Medusa's Petrifying Gaze earns KO
  // only as a gated bonus action with the escalation clause).
  {
    // PRINT'S PASSIVE, AT-WILL FEAR — the form a formidable creature carries
    // (owner, 2026-10-27: "a creature rendering fear should generally be
    // formidable... inflicting fear as a gated action feels underpowered").
    //
    // Measured over print's 11 rows that impose Frightened: 6 are Actions, 2
    // Bonus Actions, 2 Traits, 1 an attack rider — so an ACTION is print's
    // commonest form and the owner's "fear is a rider or a trait" is not the
    // pattern. But GATING is: only 4 of the 11 carry a Recharge or an N/Day, so
    // 7 of 11 are at will, and the action form clusters low (median CR 3 —
    // Quasit 1, Lion 1, Mummy 3, Doppelganger 3, Ghost 4). Print's highest-CR
    // fear is this one, the Pit Fiend's, at CR 20.
    //
    // WHY IT IS NOT A DUPLICATE. `terror-pulse` is the Frightful Presence class
    // and is a GATED ACTION (2/Day); `gaze-aura` is an at-will trait but needs
    // "a face or form that is horrifying to look at". Neither is a non-visual
    // at-will aura, so a creature whose terror is its breath, its voice or its
    // sheer presence had no print-shaped passive form to carry it. This one
    // names no organ: NEEDS_BODY has no entry for it on purpose.
    // PRINT'S PRICE, AND THIS SHAPE'S OWN CITATIONS CARRY IT (2026-10-29).
    // Every control aura past 10 feet in the 329 buys the target out on a
    // success — Pit Fiend 20 ft, Sea Hag 30 ft, Cloaker 60 ft, Harpy 300 ft,
    // 4 of 4 across Traits and Actions; only the Hezrou's 10-foot Stench goes
    // without. This shape cited two of those rows and dropped the clause, so
    // Krennik Skullstandard shipped a CR 4 aura that Frightens everything within
    // 20 feet every round with no way out. The critic read that as the 2014
    // conversion dropping a Success branch; the diff says otherwise — the 2024
    // source never had one, and `to2014Grammar` keeps the clause when it exists.
    id: 'fear-aura', duration_default: 'target_start', name: 'Fear Aura',
    cite: 'Pit Fiend/Fear Aura (CR 20, 20 ft, Wis, Frightened); Cloaker/Moan (CR 8); Lion/Roar (CR 1)',
    roles: ['skirmisher', 'brute', 'artillery', 'controller', 'lurker', 'defender'], styles: [], cr_range: [1, 30], replaces: 'trait',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'The creature emanates an aura in a 20-foot Emanation while it doesn\'t have the Incapacitated condition. *Wisdom Saving Throw*: DC {dc}, any enemy that starts its turn in the aura. *Failure:* The target has the Frightened condition {duration}. *Success:* The target is immune to this creature\'s aura for 24 hours.'])), // print literal, the Pit Fiend's — no sight clause, so a voice or a breath carries it
  },
  {
    id: 'gaze-aura', duration_default: 'target_start', name: 'Vile Appearance', cite: 'Sea Hag/Vile Appearance (CR 2, 30 ft, Wis, Frightened)',
    roles: ['skirmisher', 'brute', 'artillery', 'controller', 'lurker', 'defender'], styles: [], cr_range: [1, 30], replaces: 'trait',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, '*Wisdom Saving Throw*: DC {dc}, any creature that starts its turn within 30 feet of the creature and can see it. *Failure:* The target has the Frightened condition {duration}. *Success:* The target is immune to this creature\'s gaze for 24 hours.'])), // print literal: a gaze frightens (the barrel's took Prone on a Strength save, 2026-09-28)
  },
  // THE CHARGE, PUSH FORM (critic: "off the cliff" is a push, not a bite-down;
  // kin the 2024 Minotaur's Gore — moved 20+ feet straight, pushed 10 feet and
  // Prone — not in this corpus). Opened to the phantom and lurker seats too:
  // the courier who runs anyone off the cliff had no row for its own verb.
  {
    id: 'charge-push', name: 'Run-Down', invented: true,
    roles: ['skirmisher', 'brute', 'lurker', 'defender'], styles: [], cr_range: [1, 30], replaces: 'melee-rider',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'If the creature moved at least 20 feet in a straight line toward the target immediately before the hit, the target takes an extra {avg_half} ({dice_half}) {damage_type} damage and, if it is Large or smaller, is pushed up to 10 feet straight away from the creature and has the Prone condition.'])),
  },
  // PROMOTED SEEDS (2026-09-22): the two most-drawn seeds become shapes —
  // one frame per band (print grows range and reach with tier) and a flavor
  // slot for the fiction the seed used to bake in. The seeds retire.
  {
    id: 'lure', duration_default: 'source_start', name: 'Luring Presence', cite: 'Harpy/Luring Song (CR 1); Siren-class lures',
    // THE CITATION'S OTHER HALF (2026-10-29). Print's Luring Song is a 300-foot
    // Emanation at CR 1, and it is legal because a success buys the target out:
    // "The target is immune to this harpy's Luring Song for 24 hours." Our
    // Emanation bands cited that row and dropped that clause, which is why the
    // Trench Hymn Leviathan shipped a 120-foot at-will Charm with no way out on
    // the 10-29 forty. Every at-will control Emanation past 10 feet in the 329
    // carries it: Pit Fiend 20 ft, Cloaker 60 ft, Harpy 300 ft — 3 of 3.
    roles: ['lurker', 'artillery', 'controller', 'skirmisher'], styles: [], cr_range: [0, 30], replaces: 'signature',
    frames: {
      '0-2': "*Wisdom Saving Throw:* DC {dc}, one creature within 30 feet that can see or hear {lure_source}. *Failure:* The target has the Charmed condition {duration}. While Charmed this way, if the target is more than 5 feet from the creature, the target moves on its turn toward the creature by the most direct route, trying to get within 5 feet of the creature. It doesn't avoid Opportunity Attacks; however, before moving into damaging terrain and whenever it takes damage from a source other than the creature, the target repeats the save, ending the effect on itself on a success.",
      '3-5': "*Wisdom Saving Throw:* DC {dc}, one creature within 60 feet that can see or hear {lure_source}. *Failure:* The target has the Charmed condition {duration}. While Charmed this way, if the target is more than 5 feet from the creature, the target moves on its turn toward the creature by the most direct route, trying to get within 5 feet of the creature. It doesn't avoid Opportunity Attacks; however, before moving into damaging terrain and whenever it takes damage from a source other than the creature, the target repeats the save, ending the effect on itself on a success.",
      '6-9': "*Wisdom Saving Throw:* DC {dc}, one creature within 60 feet that can see or hear {lure_source}. *Failure:* The target has the Charmed condition {duration}. While Charmed this way, if the target is more than 5 feet from the creature, the target moves on its turn toward the creature by the most direct route, trying to get within 5 feet of the creature. It doesn't avoid Opportunity Attacks; however, before moving into damaging terrain and whenever it takes damage from a source other than the creature, the target repeats the save, ending the effect on itself on a success. While Charmed this way, the target can't take Reactions.",
      '10-12': "*Wisdom Saving Throw:* DC {dc}, each creature of the creature's choice in a 60-foot Emanation originating from the creature that can see or hear {lure_source}. *Failure:* The target has the Charmed condition {duration}. While Charmed this way, if the target is more than 5 feet from the creature, the target moves on its turn toward the creature by the most direct route, trying to get within 5 feet of the creature. It doesn't avoid Opportunity Attacks; however, before moving into damaging terrain and whenever it takes damage from a source other than the creature, the target repeats the save, ending the effect on itself on a success. While Charmed this way, the target can't take Reactions. *Success:* The target is immune to this creature's lure for 24 hours.",
      '13-20': "*Wisdom Saving Throw:* DC {dc}, each creature of the creature's choice in a 90-foot Emanation originating from the creature that can see or hear {lure_source}. *Failure:* The target has the Charmed condition {duration}. While Charmed this way, if the target is more than 5 feet from the creature, the target moves on its turn toward the creature by the most direct route, trying to get within 5 feet of the creature. It doesn't avoid Opportunity Attacks; however, before moving into damaging terrain and whenever it takes damage from a source other than the creature, the target repeats the save, ending the effect on itself on a success. While Charmed this way, the target can't take Reactions. *Success:* The target is immune to this creature's lure for 24 hours.",
      '21+': "*Wisdom Saving Throw:* DC {dc}, each creature of the creature's choice in a 120-foot Emanation originating from the creature that can see or hear {lure_source}. *Failure:* The target has the Charmed condition {duration}. While Charmed this way, if the target is more than 5 feet from the creature, the target moves on its turn toward the creature by the most direct route, trying to get within 5 feet of the creature. It doesn't avoid Opportunity Attacks; however, before moving into damaging terrain and whenever it takes damage from a source other than the creature, the target repeats the save, ending the effect on itself on a success. While Charmed this way, the target can't take Reactions. *Success:* The target is immune to this creature's lure for 24 hours.",
    },
  },
  {
    id: 'hook-drag', hold_shape: 'reach', name: 'Hooked Lash', cite: 'Roper/Tendril + Reel (CR 5); Chain Devil class',
    roles: ['brute', 'lurker', 'defender'], styles: [], cr_range: [0, 30], replaces: 'signature',
    frames: {
      '0-2': '*Strength Saving Throw:* DC {dc}, one creature within 20 feet. *Failure:* The target is pulled up to 15 feet straight toward the creature by {hook} and has the Grappled condition (escape DC {dc}).',
      '3-5': '*Strength Saving Throw:* DC {dc}, one creature within 30 feet. *Failure:* The target is pulled up to 20 feet straight toward the creature by {hook} and has the Grappled condition (escape DC {dc}).',
      '6-9': '*Strength Saving Throw:* DC {dc}, one creature within 30 feet. *Failure:* The target is pulled up to 25 feet straight toward the creature by {hook} and has the Grappled condition (escape DC {dc}).',
      '10-12': '*Strength Saving Throw:* DC {dc}, one Huge or smaller creature within 60 feet. *Failure:* The target is pulled up to 30 feet straight toward the creature by {hook} and has the Grappled condition (escape DC {dc}). While Grappled this way, the target has the Restrained condition.',
      '13-20': '*Strength Saving Throw:* DC {dc}, one Huge or smaller creature within 60 feet. *Failure:* The target is pulled up to 30 feet straight toward the creature by {hook} and has the Grappled condition (escape DC {dc}). While Grappled this way, the target has the Restrained condition.',
      '21+': '*Strength Saving Throw:* DC {dc}, one Huge or smaller creature within 90 feet. *Failure:* The target is pulled up to 30 feet straight toward the creature by {hook} and has the Grappled condition (escape DC {dc}). While Grappled this way, the target has the Restrained condition.',
    },
  },
  // THE TWO OWED DONOR ROWS (critic, from the free-text winners, 2026-09-22)
  {
    id: 'active-toll', name: 'Tolling Peal', invented: true, // the crab's active toll: Thunder + Deafened from the creature, a nova
    roles: ['brute', 'defender', 'lurker', 'controller', 'artillery'], styles: [], cr_range: [1, 30], replaces: 'nova', gate: 'Recharge 5-6',
    frames: {
      '0-2': '*Constitution Saving Throw*: DC {dc}, each creature in a 10-foot Emanation originating from the creature. *Failure:* {avg} ({dice}) Thunder damage, and the target has the Deafened condition until the end of its next turn. *Success:* Half damage only.',
      '3-5': '*Constitution Saving Throw*: DC {dc}, each creature in a 15-foot Emanation originating from the creature. *Failure:* {avg} ({dice}) Thunder damage, and the target has the Deafened condition until the end of its next turn. *Success:* Half damage only.',
      '6-9': '*Constitution Saving Throw*: DC {dc}, each creature in a 20-foot Emanation originating from the creature. *Failure:* {avg} ({dice}) Thunder damage, and the target has the Deafened condition until the end of its next turn. *Success:* Half damage only.',
      '10-12': '*Constitution Saving Throw*: DC {dc}, each creature in a 30-foot Emanation originating from the creature. *Failure:* {avg} ({dice}) Thunder damage, and the target has the Deafened condition until the end of its next turn. *Success:* Half damage only.',
      '13-20': '*Constitution Saving Throw*: DC {dc}, each creature in a 30-foot Emanation originating from the creature. *Failure:* {avg} ({dice}) Thunder damage, and the target has the Deafened condition until the end of its next turn. *Success:* Half damage only.',
      '21+': '*Constitution Saving Throw*: DC {dc}, each creature in a 60-foot Emanation originating from the creature. *Failure:* {avg} ({dice}) Thunder damage, and the target has the Deafened condition until the end of its next turn. *Success:* Half damage only.',
    },
  },
  {
    id: 'pull-through', name: 'Dragging Passage', invented: true, // the keeper's pull-through-walls, BOUNDED: the target lands in the nearest unoccupied space
    roles: ['lurker'], styles: [], cr_range: [3, 30], replaces: 'signature', // phantom by verb (through walls, drown, phase), not by style gate
    frames: Object.fromEntries(['3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, '*Strength Saving Throw*: DC {dc}, one Medium or smaller creature the creature is touching. *Failure:* {avg_half} ({dice_half}) {damage_type} damage, and the creature drags the target up to 15 feet through a wall, floor, or other solid object it can pass through; the target emerges Prone in the nearest unoccupied space at the far side. If no such space is within 15 feet, the target is not moved.'])), // the "takes the damage again" clause left: a failed drag is a failed drag (critic 2026-10-01)
  },
  // THE RIDER ROADMAP (critic's table from the balance read, 2026-09-22): six
  // of the ten action misses were on-hit riders print already has.
  // THE BARBED-LANCE CLUSTER (wide run 2026-09-22: four rider misses — the
  // ashen lancer, the bridle of bones, the star-binder's shard): "when it
  // hits, the barbs hook and drag". Merrow Harpoon (2024 MM) grammar on the
  // melee row — the pull is the whole rider; the lodge is the name's.
  {
    id: 'hook-rider', name: 'Hooking Strike', invented: true, // kin: Merrow/Harpoon (2024 MM, not in this corpus); bolt-drag's melee twin
    roles: ['skirmisher', 'brute', 'lurker', 'defender'], styles: [], cr_range: [1, 30], replaces: 'melee-rider',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'If the target is a Large or smaller creature, it is pulled up to 10 feet straight toward the creature.'])),
  },
  {
    id: 'pounce', name: 'Pounce', cite: 'Tiger/Pounce (CR 1); Saber-Toothed Tiger (CR 2); Lion (CR 1)',
    roles: ['skirmisher', 'lurker', 'brute'], styles: [], cr_range: [0, 30], replaces: 'melee-rider',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'If the creature moved at least 20 feet straight toward the target immediately before the hit and the target is Large or smaller, the target has the Prone condition, and the creature can make one {melee_name} attack against it as a Bonus Action.'])),
  },
  {
    id: 'isolation', name: 'Isolated Prey', invented: true, // Convention 26 rendered as distance — the lone straggler takes more
    roles: ['skirmisher', 'lurker'], styles: [], cr_range: [1, 30], replaces: 'melee-rider',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'If no creature other than the creature is within 5 feet of the target, the target takes an extra {avg_half} ({dice_half}) {damage_type} damage.'])),
  },
  {
    // PRINT'S OWN ESCALATION IDIOM, which the catalog did not hold at all.
    // Measured 2026-10-22 against srd52-monsters: 12 print creatures reduce a
    // target's Hit Point maximum (Specter CR 1, Mummy 3, Succubus 4, Vampire
    // Spawn 5, Clay Golem 9, Vampire 13, Mummy Lord 15) and NOT ONE template
    // did. It is a RIDER in print's most common shaping — on the Slam, the Bite,
    // the Rotting Fist — so it uses the rider weld that already exists rather
    // than asking for a second row.
    //
    // Why this and not the stacking self-buff the call keeps asking for: 20 of
    // 54 named gap lines on the forty wanted escalation, and print does NOT
    // stack a self-buff — 11 creatures use a ONE-TIME Bloodied threshold (which
    // is bloodied-fury) and the only cumulative thing in the corpus is the Gray
    // Ooze's weapon corrosion. Print overrules the demand; this is the form the
    // demand can legitimately take, and it escalates on the TARGET.
    id: 'life-drain', name: 'Withering Touch', cite: 'Specter/Life Drain (CR 1); Clay Golem/Slam (CR 9); Mummy/Rotting Fist (CR 3); Succubus/Draining Kiss (CR 4); Vampire/Bite (CR 13)',
    roles: ['brute', 'lurker', 'skirmisher', 'defender', 'controller'], styles: [], cr_range: [1, 30], replaces: 'melee-rider',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'If the target is a creature, its Hit Point maximum decreases by an amount equal to the damage taken.'])),
  },
  {
    id: 'snatch', name: 'Snatch', cite: 'Roc/Talons (CR 11); Giant Eagle (CR 1); Griffon (CR 2)',
    roles: ['skirmisher', 'brute', 'lurker'], styles: [], cr_range: [1, 30], replaces: 'melee-rider', requires_movement: 'Fly',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'If the target is a Medium or smaller creature, it has the Grappled condition (escape DC {dc}) and is carried by the creature; the creature can drop it as part of its movement, and a dropped target falls.'])),
  },
  {
    id: 'ward-retaliation', name: 'Guardian\'s Answer', cite: 'Shield Guardian/Shield (CR 7) and the bodyguard reaction family',
    roles: ['defender', 'lurker', 'skirmisher', 'controller', 'artillery'], styles: [], cr_range: [1, 30], replaces: 'reaction', requires_style: 'warden', // "a creature that the creature guards" presupposes a ward: the iron-march duelist seated it with none (critic, the fourteen)
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, '*Trigger:* A creature within 30 feet that the creature guards is hit by an attack roll. *Response:* The creature moves up to half its Speed toward the attacker without provoking Opportunity Attacks and makes one {melee_name} attack against it if it is within reach.'])),
  },
  {
    id: 'assassinate', name: 'Surprise Attack', cite: 'Doppelganger/Surprise Attack (CR 3, 2024)', // was cited to "Assassin/Assassinate" — checked 2026-10-27 and print's 2024 Assassin has no such feature (Evasion, Multiattack, Shortsword, Light Crossbow, Cunning Action). The Doppelganger is print's only first-strike row.
    // RENAMED 2026-10-27 (owner: "Assassinate should not be assassinate for
    // non-humanoids"). 443 shipped rows, 163 of them (37%) on a body that
    // cannot have a class — 87 Monstrosity, 60 Beast. The MECHANIC is sound on
    // a predator: print's one ambush feature is the Doppelganger's, a
    // Monstrosity. Only the word named a trained killer, so the name moved to
    // print's own, which serves every body. The id and `cite` keep the old
    // word because they point at the print row this shape was derived from.
    roles: ['lurker', 'skirmisher'], styles: [], cr_range: [2, 30], replaces: 'trait',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'During the first round of each combat, the creature has Advantage on attack rolls against any creature that hasn\'t taken a turn. If the creature hits a creature during that round, the target takes an extra {avg_half} ({dice_half}) {damage_type} damage.'])),
  },
  // THE TWO 4/4 PROPOSALS (critic run four): weapon-lodge and the Shield
  // Guardian's interpose — asked in every run of the held-out set.
  {
    // CAPPED TO ZERO EXTRA DAMAGE, 2026-10-30 (critic's section 3: "cap it in
    // the template, or retire the template"). It paid {avg_half} PER lodged
    // weapon on the host's attack row, and had blown the single-target ceiling on
    // three hosts across three sweeps — the Stone Golem, then the Purple Worm,
    // then the Boulder Exile at 59 per Stone Club hit against print's CR 9
    // hardest of 35. No bonus size fixes it: that club is 31 on its own, so the
    // headroom under the cap is 4. Worse, the damage rode a TRAIT and landed on
    // an ACTION, so every per-row check reads 31 and 14, both legal, while the
    // table reads 59 — the checker could not have caught this.
    // What a player remembers here was never the damage: their weapon is stuck
    // in the thing, and someone has to spend an action hauling it out. That is
    // kept, the disarm is now explicit, and the two-weapon cap stays so the GM
    // tracks at most two (`a-tracked-number-is-a-table-cost`).
    id: 'weapon-lodge', name: 'Weapon Lodge', invented: true, // the mound's "knits shut around the axes": a hit weapon stays
    roles: ['brute', 'defender'], styles: [], cr_range: [1, 30], replaces: 'trait',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'When a creature hits the creature with a nonmagical weapon, the weapon lodges in the creature\'s body, and the attacker no longer has that weapon. The creature can have two weapons lodged in it at a time. A lodged weapon can be pulled free by a creature within reach that succeeds on a DC {dc} Strength (Athletics) check as an action.'])),
  },
  // THE DUELIST CLUSTER (wide run 2026-09-22: three reaction misses — the
  // sable notch, the scarred duelist, the coin-bought duelist): "when a blow
  // misses, the off-hand answers". Parry (Bandit Captain, 2024 MM) answered
  // with the Battle Master's Riposte: one attack bought by the miss.
  {
    id: 'random-ray', name: 'Eye Rays', invented: true, gate: 'Recharge 5-6', // kin: the dragon's breath in the nova slot. The TABLE IS COMPOSED BY THE ENGINE from library bolt cards (slow-bolt, snare-bolt, sensory-strike, gaze-single, push-prone, drain) — the model flavors a ray, it never defines one (critic 2026-10-01: the authored table was the MM's ten)
    roles: ['brute', 'defender', 'controller', 'artillery', 'lurker', 'skirmisher'], styles: [], cr_range: [3, 30], replaces: 'nova',
    frames: {
      '3-5': 'The creature fires three rays at random creatures it can see within 120 feet, rolling a d4 for each ray (a creature can be the target of only one ray a turn): {ray_table}',
      '6-9': 'The creature fires three rays at random creatures it can see within 120 feet, rolling a d6 for each ray (a creature can be the target of only one ray a turn): {ray_table}',
      '10-12': 'The creature fires three rays at random creatures it can see within 120 feet, rolling a d6 for each ray (a creature can be the target of only one ray a turn): {ray_table}',
      '13-20': 'The creature fires three rays at random creatures it can see within 120 feet, rolling a d6 for each ray (a creature can be the target of only one ray a turn): {ray_table}',
      '21+': 'The creature fires three rays at random creatures it can see within 120 feet, rolling a d6 for each ray (a creature can be the target of only one ray a turn): {ray_table}',
    },
  },
  {
    id: 'blurred-form', name: 'Blurred Form', invented: true, // kin: Steam Mephit/Blurred Form (CR 1/4) + Blur (PHB); the displaced image a few feet from where it stands — owed to the ghost seats since the first lurker review (PI follow-up 2026-10-01)
    roles: ['lurker', 'skirmisher', 'controller'], styles: [], cr_range: [1, 30], replaces: 'trait',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'Attack rolls against the creature have Disadvantage. If the creature is hit by an attack roll, this trait is disabled until the end of its next turn.'])),
  },
  {
    id: 'volley-order', name: 'Volley Order', invented: true, gate: '2/Day', // kin: Hobgoblin Warlord/Leadership (2014 MM) + Commander's Strike (PHB); the leader-seat shape "orders a volley" named (critic 2026-09-28) — allies' Reaction attacks, so a shape, not a seed (seeds are reaction-free by construction)
    roles: ['defender'], styles: [], cr_range: [1, 30], replaces: 'bonus-alt', requires_style: 'leader',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'Each ally within 30 feet of the creature that can see or hear it can take a Reaction to make one ranged attack roll.'])),
  },
  {
    id: 'ground-burst',
    // Emanation is its own and stays EXACTLY the size it was authored at (there
    // is no sound shared Emanation ladder: print's medians are non-monotone at
    // n = 3-6 and this catalog's two Emanation templates disagree). The ADDED
    // shape is Cone, which draws on AREA_LADDER where print gives 49 instances.
    // Gated (Recharge 5-6), so the widening is priced — the owner's conservative
    // ruling, 2026-10-22.
    targets: ['Emanation', 'Cone'],
    target_sizes: { Emanation: { '10-12': 15, '13-20': 20, '21+': 30, '3-5': 10, '6-9': 15 } }, name: 'Shockwave', cite: 'Nalfeshnee/Horror Nimbus (CR 13); Vrock/Stunning Screech (CR 6)', // print's SELF-CENTRED Emanation nova; "eruption" concepts borrowed the leap (critic 2026-09-29)
    roles: ['brute', 'defender', 'controller', 'skirmisher', 'lurker'], styles: [], cr_range: [3, 30], replaces: 'nova', gate: 'Recharge 5-6', // lurker too: a barrow-wight routed to the trap seat lost its eruption (2026-09-29)
    frames: {
      '3-5': '*{save_stat} Saving Throw*: DC {dc}, {target}. *Failure:* {avg} ({dice}) {damage_type} damage. *Success:* Half damage.',
      '6-9': '*{save_stat} Saving Throw*: DC {dc}, {target}. *Failure:* {avg} ({dice}) {damage_type} damage. *Success:* Half damage.',
      '10-12': '*{save_stat} Saving Throw*: DC {dc}, {target}. *Failure:* {avg} ({dice}) {damage_type} damage. *Success:* Half damage.',
      '13-20': '*{save_stat} Saving Throw*: DC {dc}, {target}. *Failure:* {avg} ({dice}) {damage_type} damage. *Success:* Half damage.',
      '21+': '*{save_stat} Saving Throw*: DC {dc}, {target}. *Failure:* {avg} ({dice}) {damage_type} damage. *Success:* Half damage.',
    },
  },
  {
    id: 'snap-shot', name: 'Snap Shot', invented: true, host: 'ranged', // kin: riposte (this shelf) + Bandit Captain/Parry (2024 MM): the ranged punisher a sergeant's "snaps off a shot as they close" asked for (critic 2026-09-28)
    roles: ['skirmisher', 'artillery', 'defender'], styles: [], cr_range: [1, 30], replaces: 'reaction',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, '*Trigger:* A creature the creature can see moves to within 5 feet of it. *Response:* The creature makes one {ranged_name} attack against that creature.'])),
  },
  {
    id: 'riposte', name: 'Riposte', cite: 'Pirate Captain/Riposte (CR 1); Knight, Bandit Captain, Gladiator, Noble, Erinyes, Marilith/Parry', // was `invented: true` with "neither is in this corpus" — both are: the corpus had lost its Reactions sections until 2026-11-12
    // a reaction that strikes BACK needs something to strike with — snap-shot's
    // precedent (host: 'ranged'). 'melee' is already the weld default, so this
    // only turns the row requirement ON (2026-10-22).
    host: 'melee',
    roles: ['skirmisher', 'defender', 'lurker'], styles: [], cr_range: [1, 30], replaces: 'reaction',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, '*Trigger:* A creature within 5 feet of the creature misses it with a melee attack roll. *Response:* The creature makes one {melee_name} attack against that creature.'])),
  },
  {
    // THE BODY'S ANSWER, AS A REACTION (owner, 2026-11-11: "I like retaliation if it's in the right
    // place… it should be a reaction, not a bonus action"). The retired `own-turn-punisher` put this
    // fiction on a BONUS ACTION with a deferred trigger — "whoever hit me since my last turn" — which
    // the table had to remember. A reaction fires at the moment of the hit and costs the creature its
    // reaction for the round: nothing to track, and a real choice.
    //
    // It is riposte's sibling, deliberately: riposte answers a MISS with a blade (a duelist's
    // opening, roles skirmisher/defender/lurker), and this answers a HIT with the creature's own
    // melee row — the thing a crocodile, an ooze or a troll does. That is why `brute` is on this one
    // and not on riposte. Both are FAMILY `punisher`, so a sheet is never offered the pair.
    //
    // NOT in BLIND_ROLES, and that is the whole lesson of the row it replaces: the retired seed was
    // the only bonus-action card a brute could be DEALT, so it landed on 17 of 31 library draws
    // without anyone choosing it. This one can only be PICKED — by the fit call, on a concept that
    // asks for it.
    id: 'answering-strike', name: 'Answering Strike', invented: true, // kin: riposte (this shelf) + Remorhaz/Heated Body, print's trait-shaped version of the same fiction
    host: 'melee', // a reaction that strikes back needs something to strike with (riposte's precedent)
    roles: ['brute', 'defender', 'lurker', 'skirmisher'], styles: [], cr_range: [1, 30], replaces: 'reaction',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, '*Trigger:* A creature within 5 feet of the creature hits it with a melee attack roll. *Response:* The creature makes one {melee_name} attack against that creature.'])),
  },
  {
    id: 'interpose', name: 'Interpose', cite: 'Shield Guardian/Shield (CR 7)',
    roles: ['defender', 'controller', 'artillery', 'lurker', 'skirmisher'], styles: [], cr_range: [1, 30], replaces: 'reaction', requires_style: 'warden',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, '*Trigger:* An ally within 5 feet of the creature is hit by an attack roll. *Response:* The attack hits the creature instead, and the creature has Resistance to the attack\'s damage.'])),
  },
  // THE CASTER LINE'S RIDER SECTION (the hermit's mile-bolt missed four runs
  // with "no template exists for this section on this line"): riders that
  // append to the RANGED or hybrid attack row.
  {
    id: 'bolt-restrain', duration_default: 'target_end', name: 'Binding Bolt', invented: true, // Web / Hold-style rider on a spell attack
    roles: ['artillery', 'controller'], styles: [], cr_range: [1, 30], replaces: 'ranged-rider',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'If the target is a Large or smaller creature, it has the Restrained condition {duration}.'])),
  },
  {
    id: 'bolt-drag', name: 'Reeling Bolt', invented: true, // Thorn Whip / Lightning Lure grammar as a rider
    roles: ['artillery', 'controller', 'lurker'], styles: [], cr_range: [1, 30], replaces: 'ranged-rider',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'If the target is a Large or smaller creature, it is pulled up to 15 feet straight toward the creature.'])),
  },
  {
    id: 'bolt-mark', name: 'Marking Bolt', invented: true, // Hunter\'s Mark grammar as a rider: the struck target is easier to strike again
    roles: ['artillery', 'controller', 'skirmisher'], styles: [], cr_range: [1, 30], replaces: 'ranged-rider',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'Until the end of the creature\'s next turn, the creature has Advantage on attack rolls against the target, and the target can\'t take the Hide action.'])),
  },
  // (3) a bodily emission comes FROM the creature — a Cone, not a lobbed sphere (the goat's vomit, critic run seven)
  {
    id: 'spew',
    // THE FIRST TEMPLATE WITH A VARIABLE AREA SHAPE (2026-10-22). Cone is its own
    // and print's commonest (49 of 109 area clauses); Line is the shape this
    // catalog could not produce AT ALL despite print using it 22 times. The band
    // sizes move from the frame text into AREA_LADDER, which carries print's
    // median per band for both shapes. spew is gated (Recharge 5-6), so the
    // widening routes into pricing valueCheck already backs — the owner's
    // conservative ruling: no ungated widening.
    targets: ['Cone', 'Line'], name: 'Noxious Spew', cite: 'Poison-breath Cone family (Green Dragon Wyrmling CR 2, Black Dragon Wyrmling CR 2)',
    roles: ['skirmisher', 'brute', 'lurker', 'controller'], styles: [], cr_range: [0, 30], replaces: 'nova', gate: 'Recharge 5-6',
    frames: {
      '0-2': '*Constitution Saving Throw*: DC {dc}, {target}. *Failure:* {avg} ({dice}) {damage_type} damage, and the target has the Poisoned condition until the end of its next turn. *Success:* Half damage only.',
      '3-5': '*Constitution Saving Throw*: DC {dc}, {target}. *Failure:* {avg} ({dice}) {damage_type} damage, and the target has the Poisoned condition until the end of its next turn. *Success:* Half damage only.',
      '6-9': '*Constitution Saving Throw*: DC {dc}, {target}. *Failure:* {avg} ({dice}) {damage_type} damage, and the target has the Poisoned condition until the end of its next turn. *Success:* Half damage only.',
      '10-12': '*Constitution Saving Throw*: DC {dc}, {target}. *Failure:* {avg} ({dice}) {damage_type} damage, and the target has the Poisoned condition until the end of its next turn. *Success:* Half damage only.',
      '13-20': '*Constitution Saving Throw*: DC {dc}, {target}. *Failure:* {avg} ({dice}) {damage_type} damage, and the target has the Poisoned condition until the end of its next turn. *Success:* Half damage only.',
      '21+': '*Constitution Saving Throw*: DC {dc}, {target}. *Failure:* {avg} ({dice}) {damage_type} damage, and the target has the Poisoned condition until the end of its next turn. *Success:* Half damage only.',
    },
  },
  {
    id: 'death-burst', name: 'Death Burst', cite: 'Dust Mephit (CR 1/2, 5 ft); Magmin (CR 1/2, 10 ft); Balor/Death Throes (CR 19, 30 ft dual-type)',
    roles: ['skirmisher', 'brute', 'artillery', 'controller', 'lurker'], styles: [], cr_range: [0.5, 20], replaces: 'trait',
    frames: {
      '0-2': 'The creature explodes when it dies. *Dexterity Saving Throw*: DC {dc}, each creature in a 5-foot Emanation originating from the creature. *Failure:* {avg_half} ({dice_half}) {damage_type} damage. *Success:* Half damage.',
      '3-5': 'The creature explodes when it dies. *Dexterity Saving Throw*: DC {dc}, each creature in a 10-foot Emanation originating from the creature. *Failure:* {avg_half} ({dice_half}) {damage_type} damage. *Success:* Half damage.',
      '6-9': 'The creature explodes when it dies. *Dexterity Saving Throw*: DC {dc}, each creature in a 10-foot Emanation originating from the creature. *Failure:* {avg} ({dice}) {damage_type} damage. *Success:* Half damage.',
      '10-12': 'The creature explodes when it dies. *Dexterity Saving Throw*: DC {dc}, each creature in a 15-foot Emanation originating from the creature. *Failure:* {avg} ({dice}) {damage_type} damage. *Success:* Half damage.',
      '13-20': 'The creature explodes when it dies. *Dexterity Saving Throw*: DC {dc}, each creature in a 30-foot Emanation originating from the creature. *Failure:* {avg} ({dice}) {damage_type} damage. *Success:* Half damage. The explosion destroys the creature\'s body.',
    },
  },
  {
    id: 'kill-denial', name: 'No Coming Back', cite: 'Mummy/Rotting Fist (CR 3); Mummy Lord/Rotting Fist (CR 15); Gibbering Mouther/Bite (CR 2, body absorbed)',
    roles: ['brute', 'skirmisher', 'lurker', 'defender', 'artillery', 'controller'], styles: [], cr_range: [0, 20], replaces: 'trait', // 'caster' is not a shape ROLE (ROLES has six); a caster reaches this through the archetype map

    frames: { '0-2': KILL_DENIAL, '3-5': KILL_DENIAL, '6-9': KILL_DENIAL, '10-12': KILL_DENIAL, '13-20': KILL_DENIAL },
  },
  // ----- inventions: no printed frame exists at any band; flagged -----
  {
    id: 'charge', name: 'Charge', invented: true,
    roles: ['skirmisher', 'brute'], styles: ['mounted'], cr_range: [1, 30], replaces: 'melee-rider',
    frames: {
      '0-2': 'If the creature moved at least 20 feet in a straight line toward the target immediately before the hit, the target takes an extra {avg_half} ({dice_half}) {damage_type} damage.',
      '3-5': 'If the creature moved at least 20 feet in a straight line toward the target immediately before the hit, the target takes an extra {avg_half} ({dice_half}) {damage_type} damage and, if it is Medium or smaller, has the Prone condition.',
      '6-9': 'If the creature moved at least 20 feet in a straight line toward the target immediately before the hit, the target takes an extra {avg_half} ({dice_half}) {damage_type} damage and, if it is Large or smaller, has the Prone condition.',
      '10-12': 'If the creature moved at least 20 feet in a straight line toward the target immediately before the hit, the target takes an extra {avg_half} ({dice_half}) {damage_type} damage and, if it is Large or smaller, has the Prone condition.',
      '13-20': 'If the creature moved at least 20 feet in a straight line toward the target immediately before the hit, the target takes an extra {avg_half} ({dice_half}) {damage_type} damage and, if it is Huge or smaller, has the Prone condition.',
      '21+': 'If the creature moved at least 20 feet in a straight line toward the target immediately before the hit, the target takes an extra {avg_half} ({dice_half}) {damage_type} damage and, if it is Huge or smaller, has the Prone condition and can\'t take Reactions until the start of its next turn.',
    },
  },
  {
    id: 'throw-recall', owns_weapon: true, name: 'Throw and Recall', invented: true,
    roles: ['skirmisher', 'artillery'], styles: ['hurler'], cr_range: [3, 20], replaces: 'ranged',
    frames: {
      '3-5': '*Ranged Attack Roll:* +{atk}, range 30/90 ft. {avg} ({dice}) {damage_type} damage, and {projectile} returns to the creature\'s grasp. While {projectile} is thrown and not yet returned, the creature can\'t make this attack.',
      '6-9': '*Ranged Attack Roll:* +{atk}, range 30/90 ft. {avg} ({dice}) {damage_type} damage, and {projectile} returns to the creature\'s grasp. While {projectile} is thrown and not yet returned, the creature can\'t make this attack.',
      '10-12': '*Ranged Attack Roll:* +{atk}, range 60/180 ft. {avg} ({dice}) {damage_type} damage, and {projectile} returns to the creature\'s grasp. While {projectile} is thrown and not yet returned, the creature can\'t make this attack.',
      '13-20': '*Ranged Attack Roll:* +{atk}, range 60/180 ft. {avg} ({dice}) {damage_type} damage, and {projectile} returns to the creature\'s grasp. While {projectile} is thrown and not yet returned, the creature can\'t make this attack.',
    },
  },
  {
    id: 'burrow-ambush', name: 'Erupting Ambush', invented: true,
    roles: ['skirmisher', 'lurker', 'brute', 'controller', 'defender', 'artillery'], styles: [], cr_range: [2, 16], replaces: 'signature', gate: 'Recharge 5-6', // any BURROWER's row, not the skulker's alone — requires_movement already gates it (the grave-worm, a brute-grappler, could not see it: critic 2026-09-28)
    requires_movement: 'Burrow',
    frames: {
      '0-2': 'If the creature is burrowing, it erupts from the ground at a point within 5 feet of one creature. *Dexterity Saving Throw*: DC {dc}, that creature. *Failure:* {avg_half} ({dice_half}) {damage_type} damage, and the target has the Prone condition.',
      '3-5': 'If the creature is burrowing, it erupts from the ground at a point within 5 feet of one creature. *Dexterity Saving Throw*: DC {dc}, that creature. *Failure:* {avg_half} ({dice_half}) {damage_type} damage, and the target has the Prone condition. The creature then makes one {melee_name} attack against the target.',
      '6-9': 'If the creature is burrowing, it erupts from the ground at a point within 5 feet of one creature. *Dexterity Saving Throw*: DC {dc}, that creature. *Failure:* {avg_half} ({dice_half}) {damage_type} damage, and the target has the Prone condition. The creature then makes one {melee_name} attack against the target.',
      '10-12': 'If the creature is burrowing, it erupts from the ground at a point within 5 feet of one creature. *Dexterity Saving Throw*: DC {dc}, that creature. *Failure:* {avg} ({dice}) {damage_type} damage, and the target has the Prone condition. The creature then makes one {melee_name} attack against the target.',
      '13-20': 'If the creature is burrowing, it erupts from the ground at a point within 5 feet of one creature. *Dexterity Saving Throw*: DC {dc}, that creature. *Failure:* {avg} ({dice}) {damage_type} damage, and the target has the Prone condition. The creature then makes one {melee_name} attack against the target.',
    },
  },
  // FOUR TEMPLATES FOR WHAT GMS ASKED (work order of 5 December). Requests on the two forties the
  // catalog could not answer: "reaction to parry", "slows on hit", "2d6 poison at start of turn",
  // "heals when he kills". They are PICK-ONLY: offered when the GM asked and the pick is choosing,
  // never as an unasked row on an ordinary seat's list, where stock rows made monsters alike.
  // Shown to the pick on every recorded pick prompt (PROBE-new-templates-2026-12-05.md), each was
  // named for its own request and for no other. They carry no key words: the pick judges meaning.
  {
    id: 'parry', name: 'Parry', pick_only: true, host: 'melee', // print: Bandit Captain, Knight, Gladiator, Warrior Veteran, Noble, Erinyes, Marilith — the bonus is the proficiency bonus in 7 of 7
    cite: 'Bandit Captain/Parry (CR 2); Knight (CR 3); Gladiator (CR 5); Warrior Veteran (CR 3); Noble (CR 1/8); Erinyes (CR 12); Marilith (CR 16)',
    roles: ['brute', 'skirmisher', 'artillery', 'controller', 'lurker', 'defender'], styles: [], cr_range: [0, 30], replaces: 'reaction',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, '*Trigger:* The creature is hit by a melee attack roll while holding a weapon. *Response:* The creature adds {pb} to its AC against that attack, possibly causing it to miss.'])),
  },
  {
    // A SLOW DOES NOT MOVE THE TARGET. Its effect is movement, honestly; `moves_target: false` tells
    // the rider weld its target stays in reach, so the weld's push-or-pull check (a rider that takes
    // the target out of reach of the Multiattack's next swing) does not refuse it.
    id: 'slowing-strike', name: 'Slowing Strike', pick_only: true, moves_target: false,
    cite: 'Frost Giant/Great Bow (CR 8); Merfolk Skirmisher/Ocean Spear (CR 1/8)',
    roles: ['brute', 'skirmisher', 'artillery', 'controller', 'lurker', 'defender'], styles: [], cr_range: [0, 30], replaces: 'melee-rider',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'If the target is a creature, its Speed decreases by 10 feet until the end of its next turn.'])),
  },
  {
    // HALF A HIT EACH TURN: print's tick is 10 at CR 2 and at CR 5, against hits of 10 and 13; a full hit
    // (18 at CR 5) every turn of a grapple was nearly twice print's.
    // RIDES THE ROW THAT GRAPPLES, not the first melee row: `host_imposes` is read by the menu (offered
    // only where an attack row declares it imposes Grappled) and by the weld (which picks that row).
    id: 'crushing-hold', name: 'Crushing Hold', pick_only: true, host_imposes: 'Grappled',
    cite: 'Shambling Mound/Engulf (CR 5); Animated Rug of Smothering/Smother (CR 2) — "Until the grapple ends, the target … takes N damage at the start of each of its turns"',
    roles: ['brute', 'skirmisher', 'artillery', 'controller', 'lurker', 'defender'], styles: [], cr_range: [0, 30], replaces: 'melee-rider',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'Until the grapple ends, the target takes {avg_half} ({dice_half}) {damage_type} damage at the start of each of its turns.'])),
  },
  {
    // INVENTED, BUT PRINT HAS A COUSIN (corrected 6 December; the note here said print has no heal on a
    // kill, and that was wrong). Print's one heal on a death is the Will-o'-Wisp's Consume Life: a bonus
    // action against a creature at 0 Hit Points that fails its save dies, and the wisp regains 10 (3d6)
    // at CR 2. This trait is not print's words (print spends a bonus action and a save on it), so it stays
    // in the invention ledger; it is SIZED to print, at half a hit, as `crushing-hold` is. At a full hit it
    // healed 24 (7d6) at CR 3 on the ghoul (plans/HANDOFF-freehand-heals-follow-print-2026-12-06.md, C1).
    id: 'kill-mend', name: "Slayer's Vigor", pick_only: true, invented: true,
    roles: ['brute', 'skirmisher', 'artillery', 'controller', 'lurker', 'defender'], styles: [], cr_range: [0, 30], replaces: 'trait',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'When the creature reduces a creature to 0 Hit Points, the creature regains {avg_half} ({dice_half}) Hit Points.'])),
  },
  // ----- SIX MORE FOR WHAT GMS ASKED (work order of 9 December, Part 2) -----
  // Offered through the pick alone, as the four of 5 December. Put to every recorded pick prompt of
  // both forties with nothing else changed (scripts/smoke-evidence/PROBE-templates-2026-12-09.md):
  // none was called exact for a request it was not written for. Traits and reactions, because picked
  // traits and reactions have landed 4 times in 4 and picked riders have not.
  {
    // "can reroll one attack against her per round": exact 2 rolls of 3. Print's cousin is Parry (a
    // Reaction to being hit that can make the attack miss); a reaction is once a round by its own cost.
    id: 'turn-of-fate', name: 'Turn of Fate', pick_only: true, invented: true,
    roles: ['brute', 'skirmisher', 'artillery', 'controller', 'lurker', 'defender'], styles: [], cr_range: [0, 30], replaces: 'reaction',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, '*Trigger:* A creature the creature can see hits it with an attack roll. *Response:* The attacker rerolls the attack roll and must use the new roll.'])),
  },
  {
    // "turns to mist when hurt": exact 2 rolls of 3. The mist form is print's own, sentence for sentence:
    // the Vampire's Shape-Shift ("can't take any actions, speak, or manipulate objects … can enter an
    // enemy's space and stop there … If air can pass through a space, the mist can do so, but it can't
    // pass through liquid. It has Resistance to all damage"), less "except the damage it takes from
    // sunlight", which is the Vampire's own weakness. The trigger is invented. LIMITED TO 2/DAY: a
    // reaction is once a round, and Resistance to all damage every round for that price is more than
    // print gives anything; print's daily reaction is Protective Magic (3/Day).
    id: 'mist-form', name: 'Mist Form', pick_only: true, invented: true, gate: '2/Day',
    roles: ['brute', 'skirmisher', 'artillery', 'controller', 'lurker', 'defender'], styles: [], cr_range: [0, 30], replaces: 'reaction',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, "*Trigger:* The creature takes damage. *Response:* The creature becomes a cloud of mist until the start of its next turn. While in mist form, it can't take any actions, speak, or manipulate objects, it can enter an enemy's space and stop there, and if air can pass through a space, the mist can do so, but it can't pass through liquid. It has Resistance to all damage."])),
  },
  {
    // "steals one thing and runs", "steals hats": named every roll, called partial ("not specifically
    // hats"). Once a turn, on a hit, so it rides the creature's own attacks and cannot repeat.
    id: 'light-fingers', name: 'Light Fingers', pick_only: true, invented: true, host: 'melee',
    roles: ['brute', 'skirmisher', 'artillery', 'controller', 'lurker', 'defender'], styles: [], cr_range: [0, 30], replaces: 'trait',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, "Once on each of its turns when the creature hits a creature with a melee attack, it can take one object weighing 10 pounds or less that the target is wearing or carrying but isn't holding, and it can then move up to half its Speed without provoking Opportunity Attacks."])),
  },
  {
    // "drowning": called partial. Print suffocates a creature it holds: the Water Elemental's Whelm
    // ("is suffocating unless it can breathe water") and the Darkmantle's Crush. Offered only where an
    // attack row grapples, as crushing-hold.
    id: 'drowning-grip', name: 'Drowning Grip', pick_only: true, host_imposes: 'Grappled',
    cite: 'Water Elemental/Whelm (CR 5); Darkmantle/Crush (CR 1/2) — "is suffocating unless it can breathe water"',
    roles: ['brute', 'skirmisher', 'artillery', 'controller', 'lurker', 'defender'], styles: [], cr_range: [0, 30], replaces: 'trait',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'A creature Grappled by the creature is suffocating unless it can breathe water.'])),
  },
  {
    // "shoulders through walls": partial once. Print's own row, word for word.
    id: 'siege-monster', name: 'Siege Monster', pick_only: true,
    cite: 'Earth Elemental/Siege Monster (CR 5); Kraken (CR 23); Tarrasque (CR 30); Treant (CR 9)',
    roles: ['brute', 'skirmisher', 'artillery', 'controller', 'lurker', 'defender'], styles: [], cr_range: [0, 30], replaces: 'trait',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'The creature deals double damage to objects and structures.'])),
  },
  {
    // "gets a free bite when he drops someone". Not testable in the probe: the request was credited to
    // a weapon row and never reached the pick. A Bonus Action on its own turn, so at most once a round.
    id: 'bloodlust', name: 'Bloodlust', pick_only: true, invented: true, host: 'melee',
    roles: ['brute', 'skirmisher', 'artillery', 'controller', 'lurker', 'defender'], styles: [], cr_range: [0, 30], replaces: 'trait',
    frames: Object.fromEntries(['0-2', '3-5', '6-9', '10-12', '13-20', '21+'].map((b) => [b, 'When the creature reduces a creature to 0 Hit Points with a melee attack on its turn, it can make one {melee_name} attack as a Bonus Action.'])),
  },
];

export const STYLES = {
  mounted: 'a charger or rider — speed, momentum, ride-down attacks',
  skulker: 'an ambusher — stealth, gazes, leaps, vanishing',
  hurler: 'a thrower — projectiles, bursts, reeling lines',
  archer: 'a shooter — bows and bolts, distance, a marked target',
  shifter: 'a creature of two forms — a beast side and a human side, gated attacks',
  leader: 'a commander — an aura for allies, a parry, a captain among troops',
};

/** The triple filter, band-resolved: returns shapes with `frame` set for the CR. */
export function shapesFor({ role, style = null, cr, movement = '' }) {
  const band = bandFor(cr);
  return SHAPES.filter((s) => s.roles.includes(role)
    && (!style || s.styles.length === 0 || s.styles.includes(style))
    && cr >= s.cr_range[0] && cr <= s.cr_range[1]
    && s.frames[band]
    && (!s.requires_movement || new RegExp(s.requires_movement, 'i').test(movement)))
    .map((s) => ({ ...s, frame: s.frames[band] }));
}
