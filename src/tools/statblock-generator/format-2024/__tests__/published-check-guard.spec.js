/**
 * THE PUBLISHED-MONSTER GUARD (plans/HANDOFF-balance-check-homebrew-order-2026-12-27.md, section 5). Every SRD monster
 * of both editions, read by the page's balance check, keeps the five numbers in the baseline
 * (`fixtures/published-check-baseline.json`, written by `scripts/snapshot-published-check.mjs`), except the moves named
 * below, each with its number before and after. A move that is not named fails; a named move that did not happen
 * fails too, so the list stays the truth.
 */
import BASELINE from './fixtures/published-check-baseline.json';
import { publishedNumbers } from './published-numbers.mjs';

// '<edition> <monster> <stat>': [before, after], each with the part that moved it. Every move below was approved by Kenji
// on 27 December 2026 ("all the published moves are approved"); a new move needs his word before it is named here.
const MOVES = {
  // part A, a bonus action that attacks: "Rampage (1/Day). … it makes one Bite attack" is one more Bite in one round
  '2024 Giant Hyena dpr': [10, 13],
  '2024 Gnoll Warrior dpr': [6, 8],
  // part J, every spellcasting row: "Innate Spellcasting" is read (the Oni's Cone of Cold 1/Day, the Efreeti's Wall of Fire)
  '2014 Efreeti dpr': [40, 42],
  '2014 Oni dpr': [30, 44],
  // part F, a row read in its own wording: "makes three claw attacks and one bite attack" is 2024's form; the 2014 read
  // priced four attacks as three Bites (3 × 13), now 3 × 6 + 13
  '2014 Xorn dpr': [39, 31],
  // part N, a legendary "makes one attack with its X": a cost-1 action used three times a round (the Mummy Lord's Rotting
  // Fist, 3 × 35; the Unicorn's Hooves, 3 × 11, which outranks its Heal Self, priced before at its healing dice)
  // 155 → 145 with the small-faults order (27 December; Kenji's yes the same day): its Contagion round is gone, 2014's
  // Contagion inflicting a disease and dealing no damage
  '2014 Mummy Lord dpr': [50, 145],
  '2014 Unicorn dpr': [30, 52],
  // question 2, a save in Actions the Save form does not fit, priced from its sentence (Engulf, Deadly Leap, Constrict,
  // Draining Kiss, Third Roar); Kenji's ruling of 27 December
  '2014 Androsphinx dpr': [107, 139],
  '2014 Gelatinous Cube dpr': [10, 20],
  '2014 Succubus/Incubus dpr': [6, 32],
  '2024 Bulette dpr': [34, 38],
  '2024 Constrictor Snake dpr': [6, 7],
  '2024 Gelatinous Cube dpr': [12, 20],
  // the upcast order (27 December): a spell priced at the level it is cast at, from a "(level N version)" note or a spell
  // slot spent on a lower spell (the 2014 Lich's 8th- and 9th-level slots on Finger of Death's peers; the Mage's Fireball
  // at level 4)
  '2014 Archmage dpr': [72, 99],
  '2014 Cult Fanatic dpr': [17, 22],
  '2014 Druid dpr': [18, 27],
  '2014 Guardian Naga dpr': [56, 58],
  '2014 Lich dpr': [96, 117],
  '2014 Mage dpr': [61, 66],
  '2014 Priest dpr': [14, 20],
  '2024 Guardian Naga dpr': [78, 80],
  '2024 Mage dpr': [61, 66],
  '2024 Mummy Lord dpr': [39, 130], // 47 before the legendary attacks order; 122 before the uses-a-row order
  // the D&D Beyond homebrew order (27 December): "makes as many Bite attacks as it has heads" is five Bites, the heads its
  // trait states (10 → 50)
  '2014 Hydra dpr': [10, 50],
  '2024 Hydra dpr': [10, 50],
  // part I, the save DC: a caster's "spell save DC N", and "saving throw, DC N"
  '2014 Acolyte dc': [null, 12],
  '2014 Archmage dc': [null, 17],
  '2014 Couatl dc': [13, 14],
  '2014 Cult Fanatic dc': [null, 11],
  '2014 Deva dc': [null, 17],
  '2014 Drider dc': [null, 13],
  '2014 Druid dc': [null, 12],
  '2014 Efreeti dc': [null, 15],
  '2014 Glabrezu dc': [null, 16],
  '2014 Green Hag dc': [null, 12],
  '2014 Guardian Naga dc': [15, 16],
  '2014 Gynosphinx dc': [null, 16],
  '2014 Lamia dc': [null, 13],
  '2014 Lich dc': [18, 20],
  '2014 Mage dc': [null, 14],
  '2014 Mummy Lord dc': [16, 17],
  '2014 Night Hag dc': [null, 14],
  '2014 Oni dc': [null, 13],
  '2014 Planetar dc': [null, 20],
  '2014 Priest dc': [null, 13],
  '2014 Rakshasa dc': [null, 18],
  '2014 Solar dc': [23, 25],
  '2014 Spirit Naga dc': [13, 14],
  '2024 Archmage dc': [null, 17],
  '2024 Cloud Giant dc': [null, 15],
  '2024 Cultist Fanatic dc': [null, 12],
  '2024 Deva dc': [null, 17],
  '2024 Drider dc': [null, 14],
  '2024 Druid dc': [null, 13],
  '2024 Dryad dc': [null, 14],
  '2024 Efreeti dc': [null, 16],
  '2024 Green Hag dc': [null, 12],
  '2024 Ice Devil dc': [null, 17],
  '2024 Mage dc': [null, 14],
  '2024 Night Hag dc': [null, 14],
  '2024 Oni dc': [null, 13],
  '2024 Priest dc': [null, 13],
  '2024 Sea Hag dc': [11, 13],
  '2024 Spirit Naga dc': [null, 14],
  '2024 Stone Golem dc': [null, 17],
  '2024 Unicorn dc': [null, 14],
  // the Multiattack routine order (28 December; plans/HANDOFF-multiattack-routine-read-order-2026-12-28.md): a Multiattack the
  // form's reader cannot read is priced part by part, not as its first count times its strongest attack (the 2014
  // Tarrasque's bite, two claws, horns and tail, 148 not 180; the Roper's four tendrils deal no damage). Approved by
  // Kenji on 28 December ("approved"); the list is at the top of scripts/smoke-evidence/HANDOFF-multiattack-routine-read-report-2026-12-28.md
  '2014 Bandit Captain dpr': [18, 17],
  '2014 Barbed Devil dpr': [30, 22],
  '2014 Behir dpr': [89, 81],
  '2014 Centaur dpr': [22, 20],
  '2014 Chimera dpr': [43, 42],
  '2014 Dragon Turtle dpr': [87, 73],
  '2014 Glabrezu dpr': [64, 46],
  '2014 Horned Devil dpr': [45, 40],
  '2014 Lamia dpr': [38, 19], // 24 with the routine order; 19 with the gaps order, the file's Claws corrected (claws 14 + dagger 5)
  '2014 Merrow dpr': [22, 19],
  '2014 Nalfeshnee dpr': [96, 62],
  '2014 Purple Worm dpr': [44, 83],
  '2014 Roper dpr': [88, 22],
  '2014 Sahuagin dpr': [8, 7],
  '2014 Tarrasque dpr': [180, 232], // 148 before the legendary attacks order
  '2014 Tyrannosaurus Rex dpr': [66, 53],
  '2014 Werewolf dpr': [12, 13],
  '2014 Wyvern dpr': [70, 46],
  '2024 Barbed Devil dpr': [17, 34],
  '2024 Chimera dpr': [28, 39],
  '2024 Medusa dpr': [38, 39],
  '2024 Tarrasque dpr': [76, 216], // 132 before the legendary attacks order
  // the Multiattack gaps order (28 December; plans/HANDOFF-multiattack-gaps-order-2026-12-28.md): "makes two attacks, only
  // one of which can be a bite" is a bite and the best other attack, not two bites. Each lands on its text's own sum:
  // pre-approved by Kenji the same night ("yes pre-approved", for any move that lands on the sum its own text states)
  '2014 Vampire dpr': [34, 49], // 25 before the legendary attacks order
  '2014 Vampire Spawn dpr': [26, 21],
  '2014 Wererat dpr': [8, 10],
  // the legendary attacks and Roll20 order (28 December; plans/HANDOFF-legendary-attacks-and-roll20-order-2026-12-28.md): a
  // legendary action that makes an attack with a choice ("one claw attack or tail attack", "one tentacle attack or uses its
  // Fling") is priced at the better attack. Each lands on its text's own sum: pre-approved by Kenji ("yes to both")
  '2014 Kraken dpr': [76, 120],
  // the uses-a-row order (28 December; plans/HANDOFF-uses-a-row-order-2026-12-28.md): a Multiattack that "uses" a row, or
  // one of several ("and uses Fling, Lightning Strike, or Swallow"), adds the best save among them; a legendary action that
  // "uses Lightning Strike" is priced as that save. Each lands on its text's own sum: pre-approved by Kenji ("yes
  // pre-approved"). The Mummy Lord's move is above.
  '2024 Kraken dpr': [48, 183], //   2 Tentacles 48 + Fling 18 at two targets 36; Storm Bolt 3 × Lightning Strike 33
  '2024 Succubus dpr': [16, 29], //  Fiendish Touch 16 + Draining Kiss 13
  '2024 Glabrezu dpr': [32, 47], //  2 Pincers 32 + Pummel 15
  '2024 Aboleth dpr': [60, 70], //   2 Tentacles 24 + Consume Memories 10, legendary 36
  '2024 Erinyes dpr': [72, 86], //   3 Withering Swords 72 + Entangling Rope 14
};

let quiet;
beforeAll(() => { quiet = [jest.spyOn(console, 'log').mockImplementation(() => {}), jest.spyOn(console, 'warn').mockImplementation(() => {})]; });
afterAll(() => quiet.forEach((s) => s.mockRestore()));

test('every published monster reads the numbers it read, except the moves named', () => {
  const now = publishedNumbers();
  const moved = {};
  for (const ed of ['2024', '2014']) for (const [name, v] of Object.entries(now[ed])) for (const [k, after] of Object.entries(v)) {
    const before = BASELINE[ed][name]?.[k] ?? null;
    if (before !== after) moved[`${ed} ${name} ${k}`] = [before, after];
  }
  expect(moved).toEqual(MOVES);
}, 120000);
