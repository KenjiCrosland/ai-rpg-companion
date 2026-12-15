// The 2014 data order (plans/HANDOFF-srd2014-data-order-2026-12-15.md): src/data/srd-monsters.json corrected as text
// from the official SRD 5.1 PDF. Run with the PDF blocks so the type lines are copied, not retyped.
import fs from 'node:fs';
const [, , filePath, blocksPath] = process.argv; const removeTen = process.argv.includes('--remove-ten');
const O = JSON.parse(fs.readFileSync(filePath, 'utf8')); const B = JSON.parse(fs.readFileSync(blocksPath, 'utf8'));
const n = (s) => String(s).toLowerCase().replace(/[^a-z0-9]/g, '');
const get = (name) => { const m = O.find((x) => x.name === name); if (!m) throw new Error(`no ${name}`); return m; };
const log = []; const did = (what) => log.push(what);
const row = (name, description) => ({ name, description });
const atk = (kind, rest, hit) => `*${kind}:* ${rest} *Hit:* ${hit}`;
const setField = (name, k, v) => { const m = get(name); if (m[k] === v) throw new Error(`${name}.${k} already ${v}`); did(`${name} ${k}: "${m[k]}" -> "${v}"`); m[k] = v; };
const renameRow = (name, sec, from, to) => { const r = get(name)[sec].find((x) => x.name === from); if (!r) throw new Error(`${name}/${from}`); r.name = to; did(`${name} ${sec}: ${from} -> ${to}`); };
const insertRow = (name, sec, afterName, r) => { const m = get(name); const list = m[sec]; const i = afterName == null ? 0 : list.findIndex((x) => x.name === afterName) + 1; if (afterName != null && i === 0) throw new Error(`${name}/${afterName}`); list.splice(i, 0, r); did(`${name} ${sec}: + ${r.name}`); };
const setRowText = (name, sec, rowName, text) => { const r = get(name)[sec].find((x) => x.name === rowName); if (!r) throw new Error(`${name}/${rowName}`); r.description = text; did(`${name} ${sec}/${rowName}: text from the PDF`); };
// reactions sit after actions, as the PDF prints them
const addReactions = (name, rows) => { const m = get(name); if (m.reactions?.length) throw new Error(`${name} has reactions`); const out = {}; for (const [k, v] of Object.entries(m)) { out[k] = v; if (k === 'actions') out.reactions = rows; } Object.keys(m).forEach((k) => delete m[k]); Object.assign(m, out); did(`${name} reactions: + ${rows.map((r) => r.name).join(', ')}`); };

// Part 2. Reactions (12)
const parry = (who, n2) => row('Parry', `The ${who} adds ${n2} to its AC against one melee attack that would hit it. To do so, the ${who} must see the attacker and be wielding a melee weapon.`);
addReactions('Bandit Captain', [parry('captain', 2)]);
addReactions('Gladiator', [parry('gladiator', 3)]);
addReactions('Knight', [parry('knight', 2)]);
addReactions('Noble', [parry('noble', 2)]);
addReactions('Marilith', [parry('marilith', 5)]);
addReactions('Erinyes', [parry('erinyes', 4)]);
addReactions('Black Pudding', [row('Split', "When a pudding that is Medium or larger is subjected to lightning or slashing damage, it splits into two new puddings if it has at least 10 hit points. Each new pudding has hit points equal to half the original pudding's, rounded down. New puddings are one size smaller than the original pudding.")]);
addReactions('Ochre Jelly', [row('Split', "When a jelly that is Medium or larger is subjected to lightning or slashing damage, it splits into two new jellies if it has at least 10 hit points. Each new jelly has hit points equal to half the original jelly's, rounded down. New jellies are one size smaller than the original jelly.")]);
addReactions('Chain Devil', [row('Unnerving Mask', "When a creature the devil can see starts its turn within 30 feet of the devil, the devil can create the illusion that it looks like one of the creature's departed loved ones or bitter enemies. If the creature can see the devil, it must succeed on a DC 14 Wisdom saving throw or be frightened until the end of its turn.")]);
addReactions('Shield Guardian', [row('Shield', "When a creature makes an attack against the wearer of the guardian's amulet, the guardian grants a +2 bonus to the wearer's AC if the guardian is within 5 feet of the wearer.")]);
addReactions('Shrieker', [row('Shriek', "When bright light or a creature is within 30 feet of the shrieker, it emits a shriek audible within 300 feet of it. The shrieker continues to shriek until the disturbance moves out of range and for 1d4 of the shrieker's turns afterward.")]);
addReactions('Stone Giant', [row('Rock Catching', 'If a rock or similar object is hurled at the giant, the giant can, with a successful DC 10 Dexterity saving throw, catch the missile and take no bludgeoning damage from it.')]);

// Part 3. Errors
setField('Horned Devil', 'hit_points', '178 (17d10 + 85)');
{ const m = get('Gold Dragon Wyrmling'); if (m.abilities.length || m.actions.length) throw new Error('wyrmling has rows');
  m.abilities = [row('Amphibious', 'The dragon can breathe air and water.')];
  m.actions = [
    row('Bite', atk('Melee Weapon Attack', '+6 to hit, reach 5 ft., one target.', '9 (1d10 + 4) piercing damage.')),
    row('Breath Weapons (Recharge 5–6)', 'The dragon uses one of the following breath weapons.'),
    row('Fire Breath', 'The dragon exhales fire in a 15-foot cone. Each creature in that area must make a DC 13 Dexterity saving throw, taking 22 (4d10) fire damage on a failed save, or half as much damage on a successful one.'),
    row('Weakening Breath', 'The dragon exhales gas in a 15-foot cone. Each creature in that area must succeed on a DC 13 Strength saving throw or have disadvantage on Strength-based attack rolls, Strength checks, and Strength saving throws for 1 minute. A creature can repeat the saving throw at the end of each of its turns, ending the effect on itself on a success.'),
  ]; did('Gold Dragon Wyrmling: Amphibious; Bite, Breath Weapons, Fire Breath, Weakening Breath (it had no rows)'); }
setRowText('Pit Fiend', 'abilities', 'Fear Aura', "Any creature hostile to the pit fiend that starts its turn within 20 feet of the pit fiend must make a DC 21 Wisdom saving throw, unless the pit fiend is incapacitated. On a failed save, the creature is frightened until the start of its next turn. If a creature's saving throw is successful, the creature is immune to the pit fiend's Fear Aura for the next 24 hours.");
insertRow('Pit Fiend', 'abilities', 'Fear Aura', row('Magic Resistance', 'The pit fiend has advantage on saving throws against spells and other magical effects.'));
insertRow('Pit Fiend', 'abilities', 'Magic Resistance', row('Magic Weapons', "The pit fiend's weapon attacks are magical."));
insertRow('Pit Fiend', 'abilities', 'Magic Weapons', row('Innate Spellcasting', "The pit fiend's spellcasting ability is Charisma (spell save DC 21). The pit fiend can innately cast the following spells, requiring no material components:\n\nAt will: detect magic, fireball\n\n3/day each: hold monster, wall of fire"));
insertRow('Pseudodragon', 'abilities', null, row('Keen Senses', 'The pseudodragon has advantage on Wisdom (Perception) checks that rely on sight, hearing, or smell.'));
insertRow('Lamia', 'actions', 'Claws', row('Dagger', atk('Melee Weapon Attack', '+5 to hit, reach 5 ft., one target.', '5 (1d4 + 3) piercing damage.')));
insertRow('Stone Giant', 'actions', 'Multiattack', row('Greatclub', atk('Melee Weapon Attack', '+9 to hit, reach 15 ft., one target.', '19 (3d8 + 6) bludgeoning damage.')));
setRowText('Lion', 'abilities', 'Pack Tactics', "The lion has advantage on an attack roll against a creature if at least one of the lion's allies is within 5 feet of the creature and the ally isn't incapacitated.");
setRowText('Vampire', 'actions', 'Children of the Night (1/Day)', "The vampire magically calls 2d4 swarms of bats or rats, provided that the sun isn't up. While outdoors, the vampire can call 3d6 wolves instead. The called creatures arrive in 1d4 rounds, acting as allies of the vampire and obeying its spoken commands. The beasts remain for 1 hour, until the vampire dies, or until the vampire dismisses them as a bonus action.");
{ const r = get('Lich').legendary_actions.find((x) => x.name === 'Disrupt Life (Costs 3 Actions)'); if (!/^Each living creature/.test(r.description)) throw new Error('lich'); r.description = r.description.replace(/^Each living creature/, 'Each non-undead creature'); did('Lich legendary/Disrupt Life: "Each living creature" -> "Each non-undead creature"'); }
renameRow('Gibbering Mouther', 'actions', 'Bite', 'Bites');
for (const [s, from] of [['Swarm of Bats', 'Bite.'], ['Swarm of Insects', 'Bite.'], ['Swarm of Poisonous Snakes', 'Bite'], ['Swarm of Quippers', 'Bite'], ['Swarm of Rats', 'Bite']]) renameRow(s, 'actions', from, 'Bites');
// a source typo: "*Melee or *Ranged Weapon Attack:**" (18 rows)
let star = 0; for (const m of O) for (const k of ['abilities', 'actions', 'reactions', 'legendary_actions']) for (const r of m[k] ?? []) if (r.description.includes('*Melee or *Ranged Weapon Attack:**')) { r.description = r.description.replace('*Melee or *Ranged Weapon Attack:**', '*Melee or Ranged Weapon Attack:*'); star += 1; }
did(`"*Melee or *Ranged Weapon Attack:**" -> "*Melee or Ranged Weapon Attack:*" on ${star} rows`);

// Part 4. Fields
for (const m of O) { const b = B.find((x) => n(x.name) === n(m.name)); if (b && n(b.sizeLine) !== n(m.type_and_alignment)) setField(m.name, 'type_and_alignment', b.sizeLine); }
for (const nm of ['Animated Armor', 'Black Pudding', 'Flying Sword', 'Gelatinous Cube', 'Gray Ooze', 'Ochre Jelly', 'Rug of Smothering', 'Shambling Mound', 'Shrieker', 'Violet Fungus']) setField(nm, 'senses', get(nm).senses.replace(/^(Blindsight \d+ ft\.),/, '$1 (blind beyond this radius),'));
setField('Grimlock', 'senses', get('Grimlock').senses.replace(/^Blindsight 30 ft\.,/, 'Blindsight 30 ft. or 10 ft. while deafened (blind beyond this radius),'));
setField('Wererat', 'senses', get('Wererat').senses.replace(/^Darkvision 60 ft\.,/, 'Darkvision 60 ft. (rat form only),'));
setField('Lizardfolk', 'skills', 'Perception +3, Stealth +4, Survival +5');
setField('Shadow', 'skills', 'Stealth +4 (+6 in dim light or darkness)');
setField('Archmage', 'damage_resistances', 'Damage from Spells; Nonmagical Bludgeoning, Piercing, and Slashing (from Stoneskin)');
const SILVER = 'Bludgeoning, Piercing, and Slashing from Nonmagical Attacks not made with Silvered Weapons';
for (const [nm, k] of [['Horned Devil', 'damage_resistances'], ['Night Hag', 'damage_resistances'], ['Werebear', 'damage_immunities'], ['Wereboar', 'damage_immunities'], ['Wererat', 'damage_immunities'], ['Weretiger', 'damage_immunities'], ['Werewolf', 'damage_immunities']]) setField(nm, k, get(nm)[k].replace("Bludgeoning, Piercing, and Slashing from Nonmagical Attacks that aren't Silvered", SILVER));
setField('Werebear', 'armor_class', '10 In Humanoid Form, 11 (Natural Armor) In Bear And Hybrid Form');
setField('Wereboar', 'armor_class', '10 In Humanoid Form, 11 (Natural Armor) In Boar Or Hybrid Form');
setField('Werewolf', 'armor_class', '11 In Humanoid Form, 12 (Natural Armor) In Wolf Or Hybrid Form');
for (const [nm, v] of [
  ['Chimera', "Understands Draconic but can't speak"],
  ['Dretch', 'Abyssal, Telepathy 60 ft. (works only with creatures that understand Abyssal)'],
  ['Giant Elk', "Giant Elk, understands Common, Elvish, and Sylvan but can't speak them"],
  ['Giant Owl', "Giant Owl, understands Common, Elvish, and Sylvan but can't speak them"],
  ['Giant Vulture', "Understands Common but can't speak"],
  ['Imp', 'Infernal, Common'],
  ['Kraken', "Understands Abyssal, Celestial, Infernal, and Primordial but can't speak, Telepathy 120 ft."],
  ['Lemure', "Understands Infernal but can't speak"],
  ['Minotaur Skeleton', "Understands Abyssal but can't speak"],
  ['Nightmare', "Understands Abyssal, Common, and Infernal but can't speak"],
  ['Ogre Zombie', "Understands Common and Giant but can't speak"],
  ['Pegasus', "Understands Celestial, Common, Elvish, and Sylvan but can't speak"],
  ['Pseudodragon', "Understands Common and Draconic but can't speak"],
  ['Zombie', "Understands the languages it knew in life but can't speak"],
]) setField(nm, 'languages', v);

// Part 1. The ten that are not SRD 5.1 (done last)
if (removeTen) { const TEN = ['Allosaurus', 'Ankylosaurus', 'Banshee', 'Cyclops', 'Flameskull', 'Nothic', 'Pteranodon', 'Spectator', 'Twig Blight', 'Yeti']; for (const t of TEN) { const i = O.findIndex((m) => m.name === t); if (i < 0) throw new Error(t); O.splice(i, 1); } did(`removed ${TEN.join(', ')}`); }

fs.writeFileSync(filePath, JSON.stringify(O, null, 2));
console.log(log.join('\n')); console.log(`\n${log.length} changes; ${O.length} monsters`);
