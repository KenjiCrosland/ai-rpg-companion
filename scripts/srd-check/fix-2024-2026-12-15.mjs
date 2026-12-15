// The 2024 data order (plans/HANDOFF-srd2024-data-order-2026-12-15.md): src/data/srd52-monsters.json corrected as text from
// the official SRD 5.2.1 PDF. Spell lists are copied from the PDF blocks (with print's notes); everything else is typed here.
import fs from 'node:fs';
import { pdfRow } from './pdfrow.mjs';
import { renderSpells, spellNamesOf } from './spells.mjs';
const [, , filePath, blocksPath] = process.argv;
const O = JSON.parse(fs.readFileSync(filePath, 'utf8')); const B = JSON.parse(fs.readFileSync(blocksPath, 'utf8'));
const n = (s) => String(s).toLowerCase().replace(/[^a-z0-9]/g, '');
const log = []; const did = (x) => log.push(x);
const get = (name) => { const m = O.find((x) => x.name === name); if (!m) throw new Error(`no ${name}`); return m; };
const rowOf = (name, rn) => { const r = Object.values(get(name).sections).flat().find((x) => x.name === rn); if (!r) throw new Error(`${name}/${rn}`); return r; };
const set = (name, k, v) => { const m = get(name); if (m[k] === v) throw new Error(`${name}.${k} already`); did(`${name} ${k}: ${JSON.stringify(m[k])} -> ${JSON.stringify(v)}`); m[k] = v; };
const setAfter = (name, k, v, afterKey) => { const m = get(name); if (k in m) return set(name, k, v); const out = {}; for (const [kk, vv] of Object.entries(m)) { out[kk] = vv; if (kk === afterKey) out[k] = v; } if (!(k in out)) throw new Error(`${name}: no ${afterKey}`); Object.keys(m).forEach((x) => delete m[x]); Object.assign(m, out); did(`${name} ${k}: + ${JSON.stringify(v)}`); };
const replaceIn = (name, rn, from, to) => { const r = rowOf(name, rn); const c = r.text.split(from).length - 1; if (c !== 1) throw new Error(`${name}/${rn}: "${from}" found ${c} times`); r.text = r.text.replace(from, to); did(`${name} / ${rn}: "${from}" -> "${to}"`); };
const derive = (m) => {
  const S = m.sections; const atk = []; const dcs = []; const dmg = [];
  for (const sec of ['Actions', 'Bonus Actions', 'Legendary Actions', 'Reactions']) for (const e of S[sec] ?? []) {
    for (const a of e.text.matchAll(/Attack Roll:\*?\s*\+(\d+)/g)) atk.push(Number(a[1]));
    for (const d of e.text.matchAll(/DC\s+(\d+)/g)) dcs.push(Number(d[1]));
    for (const g of e.text.matchAll(/(\d+)\s*\(\d+d\d+(?:\s*[+-]\s*\d+)?\)/g)) dmg.push(Number(g[1]));
  }
  return { max_attack_bonus: atk.length ? Math.max(...atk) : null, max_dc: dcs.length ? Math.max(...dcs) : null, max_single_hit: dmg.length ? Math.max(...dmg) : null, n_traits: (S.Traits ?? []).length, n_actions: (S.Actions ?? []).length, has_multiattack: (S.Actions ?? []).some((e) => e.name.startsWith('Multiattack')), has_bonus_actions: 'Bonus Actions' in S, has_reactions: 'Reactions' in S, has_legendary: 'Legendary Actions' in S, has_spellcasting: Object.values(S).flat().some((e) => e.name.includes('Spellcasting')) };
};
const touched = new Set();
const touch = (name) => touched.add(name);

// Part 1. Size
for (const t of ['Homunculus', 'Imp', 'Pseudodragon', 'Quasit', 'Sphinx of Wonder', 'Sprite', 'Stirge', "Will-o'-Wisp", 'Bat', 'Badger', 'Cat', 'Crab', 'Flying Snake', 'Frog', 'Hawk', 'Lizard', 'Owl', 'Piranha', 'Rat', 'Raven', 'Scorpion', 'Seahorse', 'Spider', 'Venomous Snake', 'Weasel']) set(t, 'size', 'Tiny');
for (const t of ['Bandit Captain', 'Bandit', 'Berserker', 'Commoner', 'Cultist Fanatic', 'Cultist', 'Druid', 'Guard Captain', 'Guard', 'Knight', 'Mummy', 'Noble', 'Pirate', 'Priest Acolyte', 'Priest', 'Scout', 'Spy', 'Tough Boss', 'Tough', 'Vampire Familiar', 'Warrior Infantry', 'Warrior Veteran', 'Wereboar', 'Wererat', 'Weretiger', 'Werewolf', 'Archmage', 'Assassin', 'Gladiator', 'Mage', 'Mummy Lord', 'Pirate Captain', 'Vampire', 'Vampire Spawn', 'Werebear', 'Wraith']) set(t, 'size', 'Medium or Small');

// Part 2. Experience at CR 0
for (const m of O) if (m.cr_str === '0' && m.xp === 0 && !['Shrieker Fungus', 'Seahorse'].includes(m.name)) { set(m.name, 'xp', 10); m.flags = (m.flags ?? []).filter((f) => f !== 'XP listed 0, table says 10'); }

// Part 3. Single values
set('Clay Golem', 'speed', '30 ft.');
set('Djinni', 'alignment', 'Neutral');
setAfter('Horned Devil', 'resistances', 'Cold', 'skills' in get('Horned Devil') ? 'skills' : 'saves');
set('Rakshasa', 'vulnerabilities', 'Piercing damage from weapons wielded by creatures under the effect of a Bless spell');
{ const m = get('Mastiff'); did(`Mastiff saves.WIS: ${m.saves.WIS} -> 3`); m.saves.WIS = 3; }
{ const m = get('Swarm of Rats'); did(`Swarm of Rats saves.DEX: ${m.saves.DEX} -> 2`); m.saves.DEX = 2; }
set('Panther', 'skills', 'Perception +4, Stealth +7');
replaceIn('Awakened Tree', 'Slam', '13 (2d8 + 4)', '14 (3d6 + 4)'); touch('Awakened Tree');
replaceIn('Axe Beak', 'Beak', '5 (1d6 + 2)', '6 (1d8 + 2)'); touch('Axe Beak');
set('Mage', 'languages', 'Common plus three other languages');
set('Blink Dog', 'languages', "Blink Dog; understands Elvish and Sylvan but can't speak them");
for (const [nm, sub] of [['Archmage', 'Wizard'], ['Mage', 'Wizard'], ['Druid', 'Druid'], ['Priest', 'Cleric'], ['Priest Acolyte', 'Cleric'], ['Mummy Lord', 'Cleric'], ['Werebear', 'Lycanthrope'], ['Wereboar', 'Lycanthrope'], ['Wererat', 'Lycanthrope'], ['Weretiger', 'Lycanthrope'], ['Werewolf', 'Lycanthrope']]) setAfter(nm, 'subtype', sub, 'type');

// Part 4. Missing
const covenDC = { 'Green Hag': 11, 'Night Hag': 14, 'Sea Hag': 11 };
for (const [nm, at] of [['Green Hag', 1], ['Night Hag', 0], ['Sea Hag', 1]]) {
  const T = get(nm).sections.Traits; if (T.some((r) => r.name === 'Coven Magic')) throw new Error('coven');
  T.splice(at, 0, { name: 'Coven Magic', text: `While within 30 feet of at least two hag allies, the hag can cast one of the following spells, requiring no Material components, using the spell's normal casting time, and using Intelligence as the spellcasting ability (spell save DC ${covenDC[nm]}): *Augury*, *Find Familiar*, *Identify*, *Locate Object*, *Scrying*, or *Unseen Servant*. The hag must finish a Long Rest before using this trait to cast that spell again.` });
  did(`${nm} Traits: + Coven Magic`); touch(nm);
}
{ const m = get('Giant Octopus'); if (m.sections.Reactions) throw new Error('giant octopus'); m.sections.Reactions = [{ name: 'Ink Cloud (1/Day)', text: '*Trigger:* The octopus takes damage while underwater. *Response:* The octopus releases ink that fills a 10-foot Cube centered on itself, and the octopus moves up to its Swim Speed. The Cube is Heavily Obscured for 1 minute or until a strong current or similar effect disperses the ink.' }]; did('Giant Octopus Reactions: + Ink Cloud (1/Day)'); touch('Giant Octopus'); }
{
  if (O.some((m) => m.name === 'Octopus')) throw new Error('octopus');
  const oct = { name: 'Octopus', source_file: '13_Animals.md', flags: [], size: 'Small', type: 'Beast', alignment: 'Unaligned', ac: 12, ac_note: '12', hp: 3, hp_formula: '1d6', speed: '5 ft., Swim 30 ft.', initiative_bonus: 2, initiative_score: 12,
    stats: { STR: 4, DEX: 15, CON: 11, INT: 3, WIS: 10, CHA: 4 }, saves: { STR: -3, DEX: 2, CON: 0, INT: -4, WIS: 0, CHA: -3 }, skills: 'Perception +2, Stealth +6', senses: 'darkvision 30 ft.; Passive Perception 12', cr: 0, cr_str: '0', xp: 10, pb: 2,
    sections: {
      Traits: [{ name: 'Compression', text: 'The octopus can move through a space as narrow as 1 inch without expending extra movement to do so.' }, { name: 'Water Breathing', text: 'The octopus can breathe only underwater.' }],
      Actions: [{ name: 'Tentacles', text: '*Melee Attack Roll:* +4, reach 5 ft. 1 Bludgeoning damage.' }],
      Reactions: [{ name: 'Ink Cloud (1/Day)', text: '*Trigger:* A creature ends its turn within 5 feet of the octopus while underwater. *Response:* The octopus releases ink that fills a 5-foot Cube centered on itself, and the octopus moves up to its Swim Speed. The Cube is Heavily Obscured for 1 minute or until a strong current or similar effect disperses the ink.' }],
    } };
  oct.derived = derive(oct);
  const at = O.findIndex((m) => m.source_file === '13_Animals.md' && m.name.localeCompare('Octopus') > 0);
  O.splice(at, 0, oct); did(`+ Octopus (before ${O[at + 1].name})`);
}

// Part 5. Row text: spell lists from the PDF, the rest by hand
for (const m of O) for (const rs of Object.values(m.sections)) for (const r of rs) {
  if (!/^Spellcasting/.test(r.name)) continue;
  const b = B.find((x) => n(x.name) === n(m.name)); if (!b) continue;
  const next = Object.values(m.sections).flat().map((x) => x.name.replace(/\s*\(.*$/, '')).filter((x) => x !== 'Spellcasting');
  const t = pdfRow(b, 'Spellcasting', next); const notes = [];
  const out = t ? renderSpells(t, spellNamesOf(r.text), (x) => notes.push(x)) : null;
  if (!out) throw new Error(`no PDF list for ${m.name}`);
  const bad = notes.filter((x) => !/^dropped after .*: "[A-Z][A-Za-z ]+"$/.test(x)); if (bad.length) throw new Error(`${m.name}: ${bad.join(' | ')}`);
  if (out !== r.text) { r.text = out; did(`${m.name} / Spellcasting: list from the PDF`); touch(m.name); }
}
for (const nm of ['Aboleth']) replaceIn(nm, 'Eldritch Restoration', 'chosen by the DM.', 'chosen by the GM.');
replaceIn('Commoner', 'Training', "of the DM's choice", "of the GM's choice");
replaceIn('Half-Dragon', 'Draconic Origin', "(DM's choice)", "(GM's choice)");
for (const [nm, rn] of [['Werebear', 'Bite (Bear or Hybrid Form Only)'], ['Wereboar', 'Gore (Boar or Hybrid Form Only)'], ['Wererat', 'Bite (Rat or Hybrid Form Only)'], ['Weretiger', 'Bite (Tiger or Hybrid Form Only)'], ['Werewolf', 'Bite (Wolf or Hybrid Form Only)']]) replaceIn(nm, rn, "under the DM's control", "under the GM's control");
replaceIn('Adult Black Dragon', 'Pounce', 'The dragon can move up to half its Speed', 'The dragon moves up to half its Speed');
for (const nm of ['Adult Gold Dragon', 'Ancient Gold Dragon', 'Gold Dragon Wyrmling', 'Young Gold Dragon']) replaceIn(nm, 'Weakening Breath', 'Strength-based D20 Test and', 'Strength-based D20 Tests and');
replaceIn('Basilisk', 'Petrifying Gaze (Recharge 4-6)', 'reflection within the Cone', 'reflection in the Cone');
replaceIn('Basilisk', 'Petrifying Gaze (Recharge 4-6)', '*First Failure* ', '*First Failure:* ');
replaceIn('Basilisk', 'Petrifying Gaze (Recharge 4-6)', '*Second Failure* ', '*Second Failure:* ');
replaceIn('Imp', 'Shape-Shift', 'Its statistics are', 'Its game statistics are');
replaceIn('Succubus', 'Shape-Shift', 'shape-shifts to resemble a Medium or Small Humanoid or back into its true form.', 'shape-shifts into a Medium or Small Humanoid, or it returns to its true form.');
replaceIn('Succubus', 'Shape-Shift', "equipment it's wearing", 'equipment it is wearing');
replaceIn('Incubus', 'Succubus Form', "equipment it's wearing", 'equipment it is wearing');
replaceIn('Bat', 'Bite', '+4 to hit, reach', '+4, reach');
replaceIn('Owl', 'Flyby', 'provoke Opportunity Attacks', 'provoke an Opportunity Attack');
replaceIn('Rat', 'Agile', 'provoke Opportunity Attacks', 'provoke an Opportunity Attack');

for (const nm of touched) { const m = get(nm); const d = derive(m); if (JSON.stringify(d) !== JSON.stringify(m.derived)) { did(`${nm} derived: ${Object.keys(d).filter((k) => d[k] !== m.derived[k]).map((k) => `${k} ${m.derived[k]} -> ${d[k]}`).join(', ')}`); m.derived = d; } }
fs.writeFileSync(filePath, `${JSON.stringify(O, null, 2).replace(/("cr": )(\d+),/g, "$1$2.0,")}\n`); // the file is Python-written: a whole CR as 10.0
console.log(log.join('\n')); console.log(`\n${log.length} changes; ${O.length} monsters`);
