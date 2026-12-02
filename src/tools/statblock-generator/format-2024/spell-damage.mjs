/**
 * DAMAGE PER ROUND, THE BEST THREE ROUNDS (the owner, 2 December: "calculate maximum damage over 3 rounds divided by
 * 3 ... choose a stack of the three most damaging even if it's 1/day").
 *
 * A fight is three rounds. Each round the creature does one thing: its ordinary attack round (always available), a
 * limited ability (a Recharge, a once-a-day breath), or one use of a spell (at will, N per day, or a spell slot). The
 * three most damaging rounds, each use counted once, divided by three. Legendary damage is added to every round. An
 * area spell or ability counts two targets, the convention the offense read already uses.
 *
 * Page only (the owner, 2 December). The generator's own read (`sustainedOf` in reskin/damage-read.mjs) is unchanged;
 * the generator order adopts this one when it re-records.
 *
 * Spells are named by the sheet's own Spellcasting row and priced from `src/data/spell-damage.json`, a closed table
 * of SRD facts. A name the table does not hold is listed back, never guessed.
 */
import SPELLS from '@/data/spell-damage.json';
import { allRows, sustainedOf, novasOf } from '../reskin/damage-read.mjs';

export const FIGHT_ROUNDS = 3;
const NOVA_USES = { 'Recharge 4-6': 2, 'Recharge 5-6': 1, 'Recharge 6': 1, '1/Day': 1, '2/Day': 2, '3/Day': 3 };
const TABLE = new Map(Object.entries(SPELLS.spells).map(([name, v]) => [name.toLowerCase(), { name, ...v }]));
const NOT_DAMAGE = new Set(SPELLS._meta.not_damage.map((n) => n.toLowerCase()));

const ordinal = /(\d+)(?:st|nd|rd|th)[- ]level spellcaster/i;
/** a cantrip's dice at a caster level: one more at 5, 11 and 17 */
export const cantripDice = (level) => (level >= 17 ? 4 : level >= 11 ? 3 : level >= 5 ? 2 : 1);

/** one casting's average damage for the edition, or null; a spell missing from the edition's SRD takes the other edition's figure */
export function spellDamage(name, edition, casterLevel) {
  const s = TABLE.get(String(name ?? '').toLowerCase());
  if (!s) return null;
  if (s.cantrip) return { name: s.name, avg: s.cantrip.die_avg * s.cantrip.dice * cantripDice(casterLevel), area: s.area, level: 0 };
  const avg = s[edition] ?? s[edition === '2014' ? '2024' : '2014'];
  return avg == null ? null : { name: s.name, avg, area: s.area, level: s.level };
}

const namesIn = (list) => (String(list).match(/\*[^*]+\*/g) ?? String(list).split(','))
  .map((x) => x.replace(/[*.]/g, '').replace(/\(.*?\)/g, '').trim())
  .filter((x) => x.length > 2);

/**
 * THE SPELL USES A SPELLCASTING ROW GIVES, priced. Each line's label says how often: "At Will" / "Cantrips (at will)"
 * is any number of rounds; "2/Day Each" gives each spell two; "1/Day" without "each" is one use for the line's best
 * spell; "3rd level (3 slots)" is three uses for the best priced spell of that level or lower (spells are cast at their
 * own level; a slot spent on a lower spell does not raise its damage).
 * @returns { uses: [{ name, avg, area, uses }], unpriced: [names] }
 */
export function spellUses(text, edition, casterLevel) {
  const uses = []; const unpriced = new Set(); const slotLines = []; const slotSpells = [];
  for (const raw of String(text ?? '').replace(/\*\*/g, '').split('\n')) {
    const at = raw.indexOf(':');
    if (at < 0) continue;
    const label = raw.slice(0, at); const names = namesIn(raw.slice(at + 1));
    let kind = null; let n = 0; let level = null;
    if (/at will/i.test(label)) kind = 'free';
    else if (/(\d)\s*\/\s*day/i.test(label)) { kind = /each/i.test(label) ? 'each' : 'pool'; n = Number(/(\d)\s*\/\s*day/i.exec(label)[1]); }
    else if (/(\d+)(?:st|nd|rd|th) level \((\d+) slots?\)/i.test(label)) { const m = /(\d+)(?:st|nd|rd|th) level \((\d+) slots?\)/i.exec(label); kind = 'slots'; level = Number(m[1]); n = Number(m[2]); }
    if (!kind) continue;
    const priced = [];
    for (const name of names) {
      const d = spellDamage(name, edition, casterLevel);
      if (d) priced.push(d); else if (!NOT_DAMAGE.has(name.toLowerCase())) unpriced.add(name);
    }
    if (kind === 'free') for (const d of priced) uses.push({ ...d, uses: Infinity });
    else if (kind === 'each') for (const d of priced) uses.push({ ...d, uses: n });
    else if (kind === 'pool') { const best = priced.sort((a, b) => b.avg - a.avg)[0]; if (best) uses.push({ ...best, uses: n }); }
    else { slotLines.push({ level, n }); slotSpells.push(...priced); }
  }
  for (const { level, n } of slotLines) {
    const best = slotSpells.filter((d) => d.level <= level && d.level > 0).sort((a, b) => b.avg - a.avg)[0];
    if (best) uses.push({ ...best, uses: n, slot: level });
  }
  return { uses, unpriced: [...unpriced] };
}

/**
 * THE BEST THREE ROUNDS of a 2024-shaped sheet.
 * @returns { dpr, rounds: [{ label, value, area, kind: 'attacks' | 'ability' | 'spell' }], spells: boolean, pricedSpells, unpriced: [names] }
 */
export function bestThreeRounds(m, edition = '2024') {
  const s = sustainedOf(m);
  const legendary = s.legendary?.avg ?? 0;
  const pool = [];
  for (let i = 0; i < FIGHT_ROUNDS; i += 1) pool.push({ label: 'attacks', value: s.sustained, kind: 'attacks' });
  for (const n of novasOf(m)) {
    const k = Math.min(FIGHT_ROUNDS, NOVA_USES[n.gate] ?? 1);
    for (let i = 0; i < k; i += 1) pool.push({ label: n.name, value: n.avg * (n.area ? 2 : 1) + legendary, area: !!n.area, kind: 'ability' });
  }
  const row = allRows(m).find(({ e }) => /^Spellcasting/i.test(e.name ?? ''));
  let unpriced = []; let pricedSpells = 0;
  if (row) {
    const level = Number(ordinal.exec(row.e.text ?? '')?.[1]) || Math.max(1, Math.round(Number(m.cr) || 1));
    const sp = spellUses(row.e.text, edition, level);
    unpriced = sp.unpriced; pricedSpells = sp.uses.length;
    for (const u of sp.uses) for (let i = 0; i < Math.min(FIGHT_ROUNDS, u.uses); i += 1) pool.push({ label: u.name, value: u.avg * (u.area ? 2 : 1) + legendary, area: u.area, kind: 'spell' });
  }
  const rounds = pool.sort((a, b) => b.value - a.value).slice(0, FIGHT_ROUNDS);
  return { dpr: rounds.reduce((a, r) => a + r.value, 0) / FIGHT_ROUNDS, rounds, spells: !!row, pricedSpells, unpriced };
}
