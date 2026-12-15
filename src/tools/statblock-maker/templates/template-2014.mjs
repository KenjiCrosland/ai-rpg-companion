/**
 * A CREATURE TEMPLATE'S ROWS IN 2014 RULES (the 2014 templates order, 15 December 2026;
 * plans/HANDOFF-maker-2014-templates-order-2026-12-15.md). No model call: each row is either
 *  - one of the sentences below, hand-written in SRD 5.1's idiom for the rows the generator's grammar pass cannot finish,
 *    keyed by the row's exact 2024 sentence with its numbers taken out ("#"), the numbers put back in the same order; or
 *  - the generator's own deterministic grammar pass (`to2014Grammar`, `multiattack2014`), the code every generated 2014
 *    sheet goes through after its conversion call.
 * The blanks a template leaves ("[damage type]") are not words to the pass, which left a save half converted ("On a
 * failed save, 72 (16d8) [damage type] damage") and the 2014 check unable to read its damage (226 of 720 template sheets
 * read less damage in 2014 than in 2024, measured 15 December; 0 with the blanks protected). Each blank stands in the pass
 * as a word and is put back after.
 * The rows are our own template rows (closed text we wrote), not a GM's words: nothing here reads meaning.
 */
import { to2014Grammar, multiattack2014 } from '@/tools/statblock-generator/format-2024/generate.mjs';
import { rowContext, spellcastingLead } from '@/tools/statblock-generator/format-2024/row-fields.mjs';

/** 2024 sentence (numbers as "#") → 2014 sentence (the same numbers as {0}, {1}, … in the 2024 order) */
const SWALLOW = (size) => `The creature swallows one ${size} or smaller creature it is grappling. A swallowed creature is blinded and restrained, it has total cover against attacks and other effects outside the creature, and it takes {0} ({1}d{2}) [damage type] damage at the start of each of the creature's turns. The creature can have only one creature swallowed at a time. If the creature takes {3} damage or more on a single turn from the swallowed creature, the creature must regurgitate it at the end of that turn, and it falls prone in an unoccupied space within {4} feet of the creature. If the creature dies, a swallowed creature is no longer restrained by it and can escape from the corpse by using {5} feet of movement, exiting prone.`;
const SWALLOW_2024 = (size, on) => `The creature swallows one ${size} or smaller creature it is grappling. While swallowed, the target has the Blinded and Restrained conditions, has Total Cover against attacks and other effects outside the creature, and takes # (#d#) [damage type] damage at the start of each of the creature's turns. The creature can have only one creature swallowed at a time. If the creature takes # damage or more ${on} a single turn from the swallowed creature, the creature must regurgitate the target at the end of that turn, and the target exits Prone in an unoccupied space within # feet of the creature. If the creature dies, a swallowed creature exits the body Prone by using # feet of movement.`;
const AURA_ALLIES = 'While in a #-foot Emanation originating from the creature,';

export const PREMADE_2014 = {
  [SWALLOW_2024('Medium', 'in')]: SWALLOW('Medium'),
  [SWALLOW_2024('Medium', 'on')]: SWALLOW('Medium'),
  [SWALLOW_2024('Large', 'in')]: SWALLOW('Large'),
  '*Melee Attack Roll:* +#, reach # ft. # (#d# + #) [damage type] damage. If the target is a Large or smaller creature, it has the Grappled condition (escape DC #). While Grappled, the target has the Restrained condition.':
    'Melee Weapon Attack: +{0} to hit, reach {1} ft., one target. Hit: {2} ({3}d{4} + {5}) [damage type] damage. If the target is a Large or smaller creature, it is grappled (escape DC {6}). Until this grapple ends, the target is restrained.',
  '*Melee Attack Roll:* +#, reach # ft. # (#d# + #) [damage type] damage plus # (#d#) [second damage type] damage. If the target is a Large or smaller creature, it has the Grappled condition (escape DC #). While Grappled, the target has the Restrained condition.':
    'Melee Weapon Attack: +{0} to hit, reach {1} ft., one target. Hit: {2} ({3}d{4} + {5}) [damage type] damage plus {6} ({7}d{8}) [second damage type] damage. If the target is a Large or smaller creature, it is grappled (escape DC {9}). Until this grapple ends, the target is restrained.',
  '*Strength Saving Throw*: DC #, each creature in a #-foot-long, #-foot-wide Line. *Failure:* # (#d#) [damage type] damage, and the target has the [condition] condition until the end of its next turn. *Success:* Half damage only.':
    'Each creature in a {1}-foot line that is {2} feet wide must make a DC {0} Strength saving throw, taking {3} ({4}d{5}) [damage type] damage on a failed save, or half as much damage on a successful one. A creature that fails the saving throw is also [condition] until the end of its next turn.',
  'The creature hurls [thrown object] at a point it can see within # feet. *Dexterity Saving Throw*: DC #, each creature in a #-foot-radius Sphere centered on that point. *Failure:* # (#d#) [damage type] damage. If the target is Large or smaller, it has the Prone condition. *Success:* Half damage.':
    'The creature hurls [thrown object] at a point it can see within {0} feet. Each creature in a {2}-foot-radius sphere centered on that point must make a DC {1} Dexterity saving throw, taking {3} ({4}d{5}) [damage type] damage on a failed save, or half as much damage on a successful one. A Large or smaller creature that fails the saving throw is also knocked prone.',
  'The creature hurls [thrown object] at a point it can see within # feet. *Dexterity Saving Throw*: DC #, each creature in a #-foot-radius Sphere centered on that point. *Failure:* # (#d#) [damage type] damage. *Success:* Half damage.':
    'The creature hurls [thrown object] at a point it can see within {0} feet. Each creature in a {2}-foot-radius sphere centered on that point must make a DC {1} Dexterity saving throw, taking {3} ({4}d{5}) [damage type] damage on a failed save, or half as much damage on a successful one.',
  'The creature pulls each creature Grappled by it up to # feet straight toward it.':
    'The creature pulls each creature grappled by it up to {0} feet straight toward it.',
  'The creature pulls one creature Grappled by it up to # feet straight toward it.':
    'The creature pulls one creature grappled by it up to {0} feet straight toward it.',
  '*Melee Attack Roll:* +#, reach # ft. # (#d# + #) [damage type] damage plus # (#d#) [second damage type] damage. If the target is a Large or smaller creature, the creature attaches to it: the target has the Grappled condition (escape DC #), and the creature\'s attacks hit only the Grappled target while attached.':
    'Melee Weapon Attack: +{0} to hit, reach {1} ft., one target. Hit: {2} ({3}d{4} + {5}) [damage type] damage plus {6} ({7}d{8}) [second damage type] damage. If the target is a Large or smaller creature, the creature attaches to it, and the target is grappled (escape DC {9}). While attached, the creature can attack only the grappled target.',
  [`${AURA_ALLIES} the creature's allies have Advantage on saving throws, provided the creature doesn't have the Incapacitated condition.`]:
    'Each ally of the creature within {0} feet of it has advantage on saving throws, provided the creature isn\'t incapacitated.',
  [`${AURA_ALLIES} the creature and its allies have Advantage on saving throws against being Charmed or Frightened.`]:
    'The creature and each ally within {0} feet of it have advantage on saving throws against being charmed or frightened.',
  [`${AURA_ALLIES} the creature and its allies have Advantage on attack rolls and saving throws, provided the creature doesn't have the Incapacitated condition.`]:
    'The creature and each ally within {0} feet of it have advantage on attack rolls and saving throws, provided the creature isn\'t incapacitated.',
  'The creature and each of its allies within # feet of it that can see or hear it end the Charmed and Frightened conditions on themselves.':
    'The creature and each ally within {0} feet of it that can see or hear it are no longer charmed or frightened.',
  'The creature automatically succeeds on saving throws made to avoid being moved against its will, and it can\'t have the Prone condition.':
    'The creature automatically succeeds on saving throws made to avoid being moved against its will, and it can\'t be knocked prone.',
};

/** the premade 2014 sentence for a 2024 sentence, its numbers put back; null when there is none */
export function premade2014(text) {
  const t = String(text ?? '');
  const out = PREMADE_2014[t.replace(/\d+/g, '#')];
  if (!out) return null;
  const nums = t.match(/\d+/g) ?? [];
  return out.replace(/\{(\d+)\}/g, (m0, i) => nums[Number(i)]);
}

// each blank stands in the pass as one word, then goes back; "has the [condition] condition" is our own template phrase
const STAND_INS = [['[second damage type]', 'zzdamagetwozz'], ['[damage type]', 'zzdamageonezz'], ['[condition]', 'zzconditionzz'], ['[thrown object]', 'zzthrownzz']];
const standIn = (t) => STAND_INS.reduce((s, [l, w]) => s.split(l).join(w), t).replace(/has the zzconditionzz condition/g, 'is zzconditionzz');
const putBack = (t) => STAND_INS.reduce((s, [l, w]) => s.split(w).join(l), t);

/** one template row's text in 2014 rules */
export function rowText2014(row) {
  const t = String(row?.text ?? '');
  const made = premade2014(t);
  if (made != null) return made;
  return putBack(/^Multiattack/.test(String(row?.name ?? '')) ? multiattack2014(standIn(t)) : to2014Grammar(standIn(t)));
}

/**
 * THE CASTER'S SPELLCASTING ROW IN 2014: the sentence the spell form writes in 2014 ("At will", "1/day each"), with the
 * two lists as blanks, so the spell form takes it once its lists are chosen, as it does in 2024. Mutates `legacy`.
 * @param sheet2024 the same sheet in 2024 shape (its numbers are the 2014 sheet's), for the lead's DC and bonus
 */
export function spellRows2014(legacy, sheet2024) {
  for (const key of ['abilities', 'actions', 'legendary_actions']) {
    for (const r of legacy[key] ?? []) {
      if (!/^Spellcasting\b/.test(String(r.name)) || !String(r.description).includes('[at-will spells]')) continue;
      const ability = /using (Intelligence|Wisdom|Charisma) as the spellcasting ability/.exec(r.description)?.[1];
      const abbr = { Intelligence: 'INT', Wisdom: 'WIS', Charisma: 'CHA' }[ability] ?? 'INT';
      const lead = spellcastingLead({ kind: 'spellcasting', ability: abbr }, rowContext(sheet2024, { edition: '2014', inline: 'the creature' }));
      r.description = `${lead}\n\n- **At will:** [at-will spells]\n- **1/day each:** [daily spells]`;
    }
  }
  return legacy;
}
