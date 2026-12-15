#!/usr/bin/env node
/**
 * THE SRD SPELL LIST (the spell block order, 8 December 2026; scripts/smoke-evidence/HANDOFF-spell-block-report-2026-12-07.md).
 *
 *   node scripts/build-srd-spells.mjs            -> writes src/data/srd-spells.json
 *   node scripts/build-srd-spells.mjs --check    -> exits 1 if the file would change
 *
 * Reads only the saved API answers in scripts/srd-source/ (see that folder's README); never the network. Each spell:
 * its name, its level and its school of magic in each edition it is in (Cure Wounds is Evocation in 2014, Abjuration in
 * 2024), and whether it deals damage:
 *   - priced in src/data/spell-damage.json → yes; on that table's no-damage list → no (the table wins: it lists Web
 *     and Spiritual Weapon there on purpose);
 *   - else yes when either edition's API damage block says so, or a correction below does;
 *   - else no.
 * A correction is a spell the API gives no damage block for in any edition, whose own SRD text deals damage. Each
 * quotes that sentence from the saved description; the build refuses one whose sentence is not there.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SRC = path.join(ROOT, 'scripts/srd-source');
const OUT = path.join(ROOT, 'src/data/srd-spells.json');
const PRICES = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/spell-damage.json'), 'utf8'));

/** spells whose SRD text deals damage and that the API gives no damage block, read by hand on 8 December */
const CORRECTIONS = [
  ['Chromatic Orb', '2024', 'On a hit, the target takes 3d8 damage of the chosen type.'],
  ["Dragon's Breath", '2024', 'taking 3d6 damage of the chosen type on a failed save'],
  ['Sorcerous Burst', '2024', 'On a hit, the target takes 1d8 damage of a type you choose'],
  ['Forbiddance', '2024', 'the creature takes 5d10 Radiant or Necrotic damage'],
  ['Glyph of Warding', '2024', 'A creature takes 5d8 Acid, Cold, Fire, Lightning, or Thunder damage'],
  ['Conjure Elemental', '2024', "the target takes 8d8 damage of the spirit's type"],
  ['Conjure Fey', '2024', 'On a hit, the target takes Psychic damage equal to 3d12 plus your spellcasting ability modifier'],
  // summons whose creature attacks: the check cannot price them, and says so rather than calling them harmless
  ['Summon Dragon', '2024', 'Hit: 1d6 + 4 + the spell\'s level Piercing damage.'],
  ['Giant Insect', '2024', "Hit: 1d6 + 3 plus the spell's level Piercing damage plus 1d4 Poison damage."],
  ['Animate Objects', '2024', 'Hit: Force damage equal to 1d4 + 3 (Medium or smaller)'],
  ['Find Steed', '2024', "Hit: 1d8 plus the spell's level of Radiant (Celestial), Psychic (Fey), or Necrotic (Fiend) damage."],
];

const deals = (d) => (Array.isArray(d) ? d : d ? [d] : []).some((x) => x && (x.damage_type || x.damage_at_slot_level || x.damage_at_character_level));
const files = Object.fromEntries(['2014', '2024'].map((e) => [e, JSON.parse(fs.readFileSync(path.join(SRC, `srd-api-spells-${e}.json`), 'utf8'))]));
const byKey = new Map(); // lower-case name → { name, levels, schools, blocks: Set(editions with a damage block), desc: { edition: text } }
for (const e of ['2014', '2024']) {
  for (const s of files[e].spells) {
    const k = s.name.toLowerCase();
    const x = byKey.get(k) ?? { name: s.name, levels: {}, schools: {}, blocks: new Set(), desc: {} };
    if (e === '2024') x.name = s.name; // the 2024 spelling where both have it ("Commune with Nature")
    x.levels[e] = s.level;
    x.schools[e] = s.school;
    if (deals(s.damage)) x.blocks.add(e);
    if (s.desc) x.desc[e] = s.desc.join(' ');
    byKey.set(k, x);
  }
}
const corrected = new Set();
for (const [name, ed, quote] of CORRECTIONS) {
  const x = byKey.get(name.toLowerCase());
  if (!x) throw new Error(`correction for a spell not in the list: ${name}`);
  if (x.blocks.size) throw new Error(`correction for a spell the API already gives a damage block: ${name}`);
  if (!String(x.desc[ed] ?? '').includes(quote)) throw new Error(`correction's sentence is not in the saved ${ed} description of ${name}: "${quote}"`);
  corrected.add(name.toLowerCase());
}
const priced = new Set(Object.keys(PRICES.spells).map((n) => n.toLowerCase()));
const none = new Set(PRICES._meta.not_damage.map((n) => n.toLowerCase()));
const spells = [...byKey.entries()].map(([k, x]) => ({
  name: x.name,
  levels: x.levels,
  schools: x.schools,
  damage: priced.has(k) ? true : none.has(k) ? false : x.blocks.size > 0 || corrected.has(k),
})).sort((a, b) => a.name.localeCompare(b.name));

const count = (e) => spells.filter((s) => s.levels[e] != null).length;
const out = {
  _meta: {
    purpose: 'Every SRD spell, for the spell block form and for the balance check to tell a spell that deals no damage from one it cannot price (the spell block order, 8 December 2026). Names, levels and schools from the SRD only.',
    source: 'SRD 5.1 and SRD 5.2.1 by Wizards of the Coast LLC (CC BY 4.0), read through the 5e SRD API (dnd5eapi.co, /api/2014/spells and /api/2024/spells) on 8 December 2026; the answers are kept in scripts/srd-source/ and this file is built from them by scripts/build-srd-spells.mjs.',
    damage: 'true when the price table (spell-damage.json) prices it, or the API gives a damage block in either edition, or a hand correction quoting the SRD text does; false when the price table lists it as no damage, or nothing says it deals damage.',
    counts: { 2014: count('2014'), 2024: count('2024'), total: spells.length },
  },
  spells,
};
const text = `${JSON.stringify(out, null, 1)}\n`;
if (process.argv.includes('--check')) {
  const now = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
  if (now !== text) { console.error('src/data/srd-spells.json is not what the saved answers build'); process.exit(1); }
  console.log('src/data/srd-spells.json matches');
} else {
  fs.writeFileSync(OUT, text);
  console.log(`wrote ${spells.length} spells (2014 ${count('2014')}, 2024 ${count('2024')}); deal damage: ${spells.filter((s) => s.damage).length}`);
}
// what the price table does not price: SRD spells that deal damage with no figure (the report lists them)
for (const e of ['2014', '2024']) {
  const unpriced = spells.filter((s) => s.levels[e] != null && s.damage && !priced.has(s.name.toLowerCase())).map((s) => s.name);
  console.log(`${e}: ${unpriced.length} SRD spells deal damage and have no figure: ${unpriced.join(', ')}`);
}
