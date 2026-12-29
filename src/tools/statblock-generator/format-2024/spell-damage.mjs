/**
 * DAMAGE PER ROUND, THE BEST THREE ROUNDS (the owner, 2 December: "calculate maximum damage over 3 rounds divided by
 * 3 ... choose a stack of the three most damaging even if it's 1/day").
 *
 * A fight is three rounds. Each round the creature does one thing: its ordinary attack round (always available), a
 * limited ability (a Recharge, a once-a-day breath), or one use of a spell (at will, N per day, or a spell slot). The
 * three most damaging rounds, each use counted once, divided by three. Legendary damage is added to every round. An
 * area spell or ability counts two targets, the convention the offense read already uses.
 *
 * THE ONE DAMAGE READ: the page's balance check and, since the generator order (3 December), the checker that judges a
 * sheet during generation (`dmgRead` in reskin/checker.mjs). `sustainedOf` (reskin/damage-read.mjs) gives the attack
 * routine's parts; its own summed figure is retired.
 *
 * Spells are named by the sheet's own Spellcasting row and priced from `src/data/spell-damage.json`, a closed table
 * of SRD facts. A name the table does not hold is listed back, never guessed.
 */
import SPELLS from '@/data/spell-damage.json';
import SRD_SPELLS from '@/data/srd-spells.json';
import { allRows, sustainedOf, novasOf, novaUses, attackRowsOf, declaredOf, withAverages, SPELLCASTING_NAME, LEGENDARY_ONCE, unlimitedSavesOf, gateOf, TEXT_GATE } from '../reskin/damage-read.mjs';
import { readRow, rowContext, ensureRowIds, bareName, ACTION_SECTIONS } from './row-fields.mjs';
import { routineLinesForPricing, legendaryAttackForPricing, usedRowsForPricing, legendaryUsedRowForPricing } from './routine-read.mjs';

export const FIGHT_ROUNDS = 3;
const TABLE = new Map(Object.entries(SPELLS.spells).map(([name, v]) => [name.toLowerCase(), { name, ...v }]));
const NOT_DAMAGE = new Set(SPELLS._meta.not_damage.map((n) => n.toLowerCase()));
/**
 * EVERY SRD SPELL (src/data/srd-spells.json, the spell block order): a name the price table does not know is looked up
 * here, so an SRD spell that deals no damage (Hold Person) is not listed as "not counted" beside one the check cannot
 * price. Only a spell that deals damage with no figure, or a name the SRD does not have, is listed. No figure moves.
 */
const SRD = new Map(SRD_SPELLS.spells.map((x) => [x.name.toLowerCase(), x]));

/**
 * THE PRINTED NAMES THE SRD RENAMED (fix 5 of the maker's paste order, plans/HANDOFF-maker-paste-order-2026-12-13.md).
 * The SRD drops the wizards' names from these spells, and D&D Beyond and the books print them ("Melf's Acid Arrow"); a
 * pasted block keeps the name it was pasted with, and the check reads it as the SRD's spell. Print names, a closed list:
 * every entry names a spell in src/data/srd-spells.json (a unit test holds it). Not a rule about possessives.
 */
export const SRD_NAME_OF_PRINT_NAME = {
  "melf's acid arrow": 'Acid Arrow',
  "bigby's hand": 'Arcane Hand',
  "tasha's hideous laughter": 'Hideous Laughter',
  "otiluke's freezing sphere": 'Freezing Sphere',
  "otiluke's resilient sphere": 'Resilient Sphere',
  "leomund's tiny hut": 'Tiny Hut',
  "leomund's secret chest": 'Secret Chest',
  "mordenkainen's sword": 'Arcane Sword',
  "mordenkainen's faithful hound": 'Faithful Hound',
  "mordenkainen's magnificent mansion": 'Magnificent Mansion',
  "mordenkainen's private sanctum": 'Private Sanctum',
  "nystul's magic aura": "Arcanist's Magic Aura",
  "rary's telepathic bond": 'Telepathic Bond',
  "drawmij's instant summons": 'Instant Summons',
  "evard's black tentacles": 'Black Tentacles',
  "otto's irresistible dance": 'Irresistible Dance',
  "tenser's floating disk": 'Floating Disk',
};
/** a spell's name as the check looks it up: lower case, a curly apostrophe made straight, a printed name made the SRD's */
const spellKey = (name) => {
  const k = String(name ?? '').trim().toLowerCase().replace(/[\u2018\u2019]/g, "'");
  return (SRD_NAME_OF_PRINT_NAME[k] ?? k).toLowerCase();
};
// a spell that deals damage in one edition and none in the other (2014 Contagion inflicts a disease): `not_damage_in`
const NOT_DAMAGE_IN = Object.fromEntries(Object.entries(SPELLS._meta.not_damage_in ?? {}).filter(([k]) => k !== '_note').map(([ed, ns]) => [ed, new Set(ns.map((n) => n.toLowerCase()))]));
const dealsNoDamage = (name, edition = null) => NOT_DAMAGE.has(spellKey(name)) || !!NOT_DAMAGE_IN[edition]?.has(spellKey(name)) || SRD.get(spellKey(name))?.damage === false;

/**
 * WHAT THE SPELL BLOCK FORM SAYS BESIDE A SPELL (the spell block order, section 3): the SRD's name and level for the
 * edition, and its damage as the check reads it:
 *   { srd: false }                                         a name the SRD does not have ("typed by hand, not counted")
 *   { srd: true, name, level, damage: 'none' }             deals no damage
 *   { srd: true, name, level, damage: 'priced', avg, area } the check counts it (one casting, at the caster's level)
 *   { srd: true, name, level, damage: 'unpriced' }         deals damage, with no figure in the table: not counted
 */
export function spellFacts(name, edition, casterLevel = 1) {
  // a "(level N version)" note is kept with the name, and the spell is priced at that level (`castOf`)
  const c = castOf(name);
  const x = SRD.get(spellKey(c.name));
  if (!x) return { srd: false };
  // a spell the SRD has in the other edition only is still an SRD spell to the check (it prices Ice Knife on a 2014
  // sheet from the 2024 figure), so its note says so (the spell block layout order, section 4)
  const level = x.levels[edition] ?? x.levels[edition === '2014' ? '2024' : '2014'];
  const base = { srd: true, name: c.at ? `${x.name} (level ${c.at} version)` : x.name, level };
  if (dealsNoDamage(x.name, edition)) return { ...base, damage: 'none' };
  const d = spellDamage(x.name, edition, casterLevel, c.at);
  return d ? { ...base, damage: 'priced', avg: d.avg, area: !!d.area } : { ...base, damage: 'unpriced' };
}
/** the SRD spells of an edition, for the form's list: [{ name, level, school }] by name (the school is that edition's) */
export const srdSpellsOf = (edition) => SRD_SPELLS.spells.filter((x) => x.levels[edition] != null).map((x) => ({ name: x.name, level: x.levels[edition], school: x.schools[edition] }));

const ordinal = /(\d+)(?:st|nd|rd|th)[- ]level spellcaster/i;
/** a cantrip's dice at a caster level: one more at 5, 11 and 17 */
export const cantripDice = (level) => (level >= 17 ? 4 : level >= 11 ? 3 : level >= 5 ? 2 : 1);

/**
 * one casting's average damage for the edition, or null; a spell missing from the edition's SRD takes the other edition's
 * figure. `castAt`: the level it is cast at, from a "(level N version)" note or a higher spell slot; a spell whose text
 * scales gains its `up` per level above its own (the upcast order, 27 December), and returns `at`, the level it was
 * priced at, only when that added damage. A level at or below the spell's own changes nothing.
 */
export function spellDamage(name, edition, casterLevel, castAt = null) {
  const s = TABLE.get(spellKey(name));
  if (!s) return null;
  // an edition the entry names is its own figure; `null` there is an SRD spell left unpriced in that edition on purpose
  // (2014's Conjure Fey summons a creature; `_meta.unpriced`). Only an edition the entry leaves out takes the other's.
  const own = Object.hasOwn(s, edition) ? s[edition] : s[edition === '2014' ? '2024' : '2014'];
  if (own == null) return null;
  // a cantrip's figure is one die's worth at level 1 (Chill Touch: 2014 1d8, 2024 1d10), a die more at 5, 11 and 17
  if (s.cantrip) return { name: s.name, avg: own * cantripDice(casterLevel), area: s.area, level: 0 };
  const other = edition === '2014' ? '2024' : '2014';
  const up = s.up ? (Object.hasOwn(s.up, edition) ? s.up[edition] : s.up[other]) : null;
  const steps = up && castAt > s.level ? Math.floor((castAt - s.level) / (s.up_every?.[edition] ?? 1)) : 0;
  return { name: s.name, avg: own + steps * up, area: s.area, level: s.level, ...(steps ? { at: castAt } : {}) };
}

/**
 * A LISTED SPELL AND THE LEVEL IT IS CAST AT (the upcast order's part A, 27 December): "*Fireball* (level 4 version)", the
 * note inside the italics or after them, is Fireball cast at level 4. Print's own notation (30 of 330 SRD 5.2.1
 * monsters); any other parenthesis is dropped, as before.
 */
const LEVEL_NOTE = /\s*\(level (\d+) version\)\s*$/i;
export function castOf(item) {
  const t = String(item ?? '').replace(/\*/g, '').trim();
  const m = LEVEL_NOTE.exec(t);
  return { name: (m ? t.slice(0, m.index) : t).replace(/\(.*?\)/g, '').replace(/\.\s*$/, '').trim(), at: m ? Number(m[1]) : null };
}
const namesIn = (list) => {
  const text = String(list);
  // with italics, each italic name and a level note right after it; without, each comma-separated item
  const items = /\*[^*]+\*/.test(text) ? [...text.matchAll(/\*[^*]+\*(?:\s*\(level \d+ version\))?/gi)].map((x) => x[0]) : text.split(',');
  return items.map(castOf).filter((c) => c.name.length > 2);
};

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
    for (const c of names) {
      const d = spellDamage(c.name, edition, casterLevel, c.at);
      if (d) priced.push({ ...d, noted: c.at }); else if (!dealsNoDamage(c.name, edition)) unpriced.add(c.name);
    }
    if (kind === 'free') for (const d of priced) uses.push({ ...d, uses: Infinity });
    else if (kind === 'each') for (const d of priced) uses.push({ ...d, uses: n });
    else if (kind === 'pool') { const best = priced.sort((a, b) => b.avg - a.avg)[0]; if (best) uses.push({ ...best, uses: n }); }
    else { slotLines.push({ level, n }); slotSpells.push(...priced); }
  }
  // A SLOT SPENT ON A LOWER SPELL CASTS IT AT THE SLOT'S LEVEL (the upcast order's part B, 27 December): each slot level
  // takes its most damaging spell of that level or lower, priced at the slot's level (or the spell's own note, if higher)
  for (const { level, n } of slotLines) {
    const best = slotSpells.filter((d) => d.level <= level && d.level > 0)
      .map((d) => spellDamage(d.name, edition, casterLevel, Math.max(level, d.noted ?? 0)) ?? d)
      .sort((a, b) => b.avg - a.avg)[0];
    if (best) uses.push({ ...best, uses: n, slot: level });
  }
  return { uses, unpriced: [...unpriced] };
}

/**
 * A ROW THE PAGE'S READER READS IS PRICED AS THAT ROW WITH FIELDS IS (stage 6, Part B; the owner's yes of 11 December;
 * scripts/smoke-evidence/HANDOFF-generator-fields-part-b-report-2026-12-11.md). A copy of the sheet in which every row
 * with no fields that the reader reads carries the fields it reads (and a legendary row's cost, once and trigger), as
 * `readSheet` would stamp them; sentences untouched. So a typed or generated "one Bite, two Claws and one Mace" is priced
 * attack by attack, as the same row made by the form is. A row the reader does not read, a row with fields, and a
 * declared row are left as they are. Ids are given on the copy only.
 *
 * (Until Part E, the same day, a Multiattack whose read fields swap in another attack kept no fields here, because its
 * price by fields left the swap out; `sustainedOf` now prices the swap, so it is read like any other.)
 */
export function readRowsView(m, edition = '2024') {
  let v;
  try { v = ensureRowIds(JSON.parse(JSON.stringify(m))); } catch { return m; }
  // damage written as dice with no average is read at the dice's average (`withAverages`, the maker's paste order)
  for (const rows of Object.values(v.sections ?? {})) for (const row of rows ?? []) if (typeof row?.text === 'string') row.text = withAverages(row.text);
  const ctx = rowContext(v, { edition });
  // ONE SHEET, TWO WORDINGS (the homebrew order's part F, 27 December): a row is read in the wording it is written in,
  // whatever the sheet's edition. A pasted 2024 sheet may hold a row written in 2014's words ("Melee Weapon Attack: +8 to
  // hit"), and a 2014 sheet one in 2024's: a row the sheet's own edition does not read is read in the other's.
  const other = rowContext(v, { edition: edition === '2014' ? '2024' : '2014' });
  // attacks and saves first, so a Multiattack or a legendary row can point at a row already read (as `readSheet`)
  const order = (r) => (/^Multiattack$/i.test(bareName(r.name)) ? 1 : 0);
  for (const section of ACTION_SECTIONS) {
    for (const row of [...(v.sections?.[section] ?? [])].sort((a, b) => order(a) - order(b))) {
      if (row.fields || declaredOf(row, section)) continue;
      let res = null;
      try { res = readRow(row, section, ctx); } catch { res = null; }
      if (!res?.fields) { try { const o = readRow(row, section, other); if (o?.fields) res = o; } catch { /* the sheet's own read stands */ } }
      if (!res?.fields) continue;
      Object.assign(row, { fields: res.fields }, res.cost != null ? { cost: res.cost } : {}, res.once ? { once: true } : {}, res.trigger ? { trigger: res.trigger } : {});
    }
  }
  // A MULTIATTACK THE FORM'S READER CANNOT READ IS PRICED BY ITS PARTS (plans/HANDOFF-multiattack-routine-read-order-
  // 2026-12-28.md): on this copy only, so the form and the saved sheet never see these lines (`routine-read.mjs`)
  const multi = (v.sections?.Actions ?? []).find((r) => /^Multiattack\b/i.test(String(r.name ?? ''))); // as `sustainedOf` finds it
  if (multi && !multi.fields && !declaredOf(multi, 'Actions')) {
    const attacks = attackRowsOf(v).filter((a) => a.sec === 'Actions' && a.e !== multi);
    const lines = routineLinesForPricing(multi.text, attacks);
    if (lines) multi.fields = { kind: 'multiattack', lines, replace: null, also: null, readFor: 'pricing' };
    // "…and uses Fling, Lightning Strike, or Swallow" (plans/HANDOFF-uses-a-row-order-2026-12-28.md): each row named is
    // tried as the form's own "and uses X", priced as the damage read prices that today, and the best one is kept. A
    // row with no damage, a limit or no save is worth nothing there, so it is never the one kept.
    const used = lines && usedRowsForPricing(multi.text, (v.sections?.Actions ?? []).filter((r) => r !== multi));
    if (used) {
      let best = null; let bestValue = 0;
      for (const r of used) {
        multi.fields.also = r.id;
        const value = unlimitedSavesOf(v, edition).uses.reduce((a, u) => a + u.value, 0);
        if (value > bestValue) { best = r.id; bestValue = value; }
      }
      multi.fields.also = best;
    }
  }
  // A LEGENDARY ACTION THAT MAKES AN ATTACK, WITH A CHOICE (plans/HANDOFF-legendary-attacks-and-roll20-order-2026-12-28.md):
  // "makes one claw attack or tail attack" was counted as nothing; on this copy only, priced as the form's "use an
  // attack" would be, at the better attack
  const legendary = v.sections?.['Legendary Actions'] ?? [];
  if (legendary.some((r) => !r.fields)) {
    const attacks = attackRowsOf(v).filter((a) => a.sec === 'Actions');
    for (const row of legendary) {
      if (row.fields || declaredOf(row, 'Legendary Actions')) continue;
      const use = legendaryAttackForPricing(row.text, attacks);
      if (!use) {
        // "The kraken uses Lightning Strike." (the uses-a-row order, part 2): priced as that save, when the row in Actions
        // it names is a save with damage the reader read, and has no limit of its own
        const target = legendaryUsedRowForPricing(row.text, v.sections?.Actions ?? []);
        if (target?.fields?.kind !== 'save' || !target.fields.damage?.length || gateOf(target) || TEXT_GATE.test(target.text ?? '')) continue;
        row.fields = { ...JSON.parse(JSON.stringify(target.fields)), readFor: 'pricing' };
        if (LEGENDARY_ONCE.test(row.text ?? '')) row.once = true;
        continue;
      }
      row.fields = { kind: 'use-attack', count: use.count, row: use.row, before: '', readFor: 'pricing' };
      if (LEGENDARY_ONCE.test(row.text ?? '')) row.once = true;
    }
  }
  return v;
}

export { SPELLCASTING_NAME };
export const spellcastingRowsOf = (m) => allRows(m).filter(({ sec, e }) => !declaredOf(e, sec) && SPELLCASTING_NAME.test(e.name ?? ''));

/**
 * THE BEST THREE ROUNDS of a 2024-shaped sheet.
 * `readRows` (default on): price rows the reader reads by their fields (`readRowsView`); the read runs on that copy,
 * returned as `view`, so the rows in the result are the copy's.
 * @returns { dpr, rounds: [{ label, value, area, kind: 'attacks' | 'ability' | 'spell' }], spells: boolean, pricedSpells, unpriced: [names], view }
 */
export function bestThreeRounds(m0, edition = '2024', { readRows = true } = {}) {
  const m = readRows ? readRowsView(m0, edition) : m0;
  const s = sustainedOf(m, edition);
  const at = (r) => (r ? { section: r.sec, entry: r.e?.name } : null);
  // A SAVE IN BONUS ACTIONS WITH NO LIMIT IS USED AS WELL AS THE ACTION (the unlimited-saves order, part C): added to
  // every round, as legendary damage is. `legendary` below is everything added to every round.
  const bonusSaves = s.unlimited?.bonus ?? [];
  // A DECLARED ROW IN TRAITS OR BONUS ACTIONS, USABLE EVERY ROUND, IS ADDED TO EVERY ROUND (stage 5), as a bonus save is
  const added = s.declared?.added ?? [];
  // A BONUS ACTION THAT ATTACKS (the homebrew order's part A): one with no limit is added to every round; a limited one
  // to as many of the three rounds as it has uses, after the rounds are chosen (below)
  const bonusEvery = (s.bonusAttacks ?? []).filter((b) => b.uses == null);
  const bonusLimited = (s.bonusAttacks ?? []).filter((b) => b.uses != null);
  const legendary = (s.legendary?.avg ?? 0) + bonusSaves.reduce((a, b) => a + b.value, 0) + added.reduce((a, b) => a + b.value, 0)
    + bonusEvery.reduce((a, b) => a + b.value, 0);
  // each round carries the rows behind it and their amounts, which add up to the round's value (3 December)
  const leg = [
    ...(s.legendary?.avg ? [{ loc: at(s.legendary), part: 'legendary', amount: s.legendary.avg }] : []),
    ...bonusSaves.map((b) => ({ loc: at(b), part: 'bonus', amount: b.value })),
    ...bonusEvery.map((b) => ({ loc: at(b), part: 'bonus', amount: b.value })),
    ...added.map((b) => ({ loc: at(b), part: 'added', amount: b.value, area: !!b.area })),
  ];
  // a Multiattack with fields is priced line by line, so each attack carries its own amount (action forms, stage 0)
  const pricedRows = s.lines
    ? [...s.lines.map((l) => ({ loc: at(l.row), part: 'priced', amount: l.count * l.each })), ...(s.swap ? [{ loc: at(s.swap.row), part: 'swap', amount: s.swap.gain }] : [])]
    : (s.used ? [{ loc: at(s.used), part: 'priced', amount: s.used.avg * s.attacks }] : []);
  const attackRows = [
    ...pricedRows,
    ...(s.rayRow ? [{ loc: at(s.rayRow), part: 'rays', amount: s.rays }] : []),
    ...s.auraRows.map((r, i) => ({ loc: at(r), part: 'aura', amount: i === 0 ? s.aura : 0 })),
    ...(s.replaceRow && s.replaceAoE ? [{ loc: at(s.replaceRow), part: 'replace', amount: s.replaceAoE }] : []),
    ...(s.unlimited?.uses ?? []).map((u) => ({ loc: at(u), part: 'uses', amount: u.value })),
    ...leg,
  ];
  const pool = [];
  // an attacks round is named for what it is (3 December): the Multiattack's name, else the attack it was priced on
  const attacksLabel = s.multiRow?.e?.name ?? s.used?.name ?? 'Attacks';
  // s.sustained already holds legendary damage; a bonus-action save is added here
  for (let i = 0; i < FIGHT_ROUNDS; i += 1) pool.push({ label: attacksLabel, value: s.sustained + legendary - (s.legendary?.avg ?? 0), kind: 'attacks', rows: attackRows });
  for (const n of novasOf(m)) {
    const k = Math.min(FIGHT_ROUNDS, novaUses(n.gate));
    const value = n.avg * (n.area ? 2 : 1);
    // a 2014 menu ("Breath Weapons (Recharge 5–6)") is priced by its strongest option, the row beneath it: that row is
    // counted too, and says so (the homebrew order's part D: 20 SRD 5.1 dragons read "the check can't read this row")
    const option = n.option ? { section: n.sec, entry: n.option.name } : null;
    for (let i = 0; i < k; i += 1) pool.push({ label: n.name, value: value + legendary, area: !!n.area, kind: 'ability', rows: [{ loc: at(n), part: 'ability', amount: value, ...(option ? { option } : {}) }, ...leg] });
  }
  // a save in Actions with no limit is a round the monster can take instead, in each of the three (part B); so is a
  // declared action usable every round (stage 5)
  for (const a of [...(s.unlimited?.alone ?? []), ...(s.declared?.alone ?? [])]) {
    // `fromText`: a save priced from its sentence alone (question 2), which the page lets the GM correct
    for (let i = 0; i < FIGHT_ROUNDS; i += 1) pool.push({ label: a.name, value: a.value + legendary, area: !!a.area, kind: 'ability', rows: [{ loc: at(a), part: 'ability', amount: a.value, ...(a.fromText ? { fromText: true } : {}) }, ...leg] });
  }
  // EVERY SPELLCASTING ROW (the homebrew order's part J, 27 December): print names two, "Spellcasting" and "Innate
  // Spellcasting" (24 SRD 5.1 monsters: the Pit Fiend's at-will Fireball, the Oni's Cone of Cold), and a homebrew caster
  // may have both (a CR 10 archfey: its damage spells in the second). Each row's uses are its own, at its own caster
  // level; the three best rounds take from all of them.
  const castRows = spellcastingRowsOf(m);
  const unpricedSet = new Set(); let pricedSpells = 0;
  for (const row of castRows) {
    const level = Number(ordinal.exec(row.e.text ?? '')?.[1]) || Math.max(1, Math.round(Number(m.cr) || 1));
    const sp = spellUses(row.e.text, edition, level);
    for (const n of sp.unpriced) unpricedSet.add(n);
    pricedSpells += sp.uses.length;
    // a spell priced above its own level says so: "Fireball at level 5" (Kenji, 27 December: "level 8 88" ran together)
    for (const u of sp.uses) for (let i = 0; i < Math.min(FIGHT_ROUNDS, u.uses); i += 1) pool.push({ label: u.at ? `${u.name} at level ${u.at}` : u.name, value: u.avg * (u.area ? 2 : 1) + legendary, area: u.area, kind: 'spell', rows: [{ loc: at(row), part: 'spell', amount: u.avg * (u.area ? 2 : 1) }, ...leg] });
  }
  const unpriced = [...unpricedSet]; const row = castRows[0] ?? null;
  const rounds = pool.sort((a, b) => b.value - a.value).slice(0, FIGHT_ROUNDS).map((r) => ({ ...r, rows: [...(r.rows ?? [])] }));
  for (const b of bonusLimited) for (const r of rounds.slice(0, b.uses)) { r.value += b.value; r.rows.push({ loc: at(b), part: 'bonus', amount: b.value }); }
  return { dpr: rounds.reduce((a, r) => a + r.value, 0) / FIGHT_ROUNDS, rounds, spells: !!row, pricedSpells, unpriced, sustained: s, candidates: pool, view: m };
}

/**
 * EACH ROW'S PART IN THE DAMAGE FIGURE (3 December: the page tags the rows on the Actions section). Read off the rounds
 * the read chose and the rows it priced; the component never works it out. A row a reader counts is never "not counted".
 *   multiattack — the routine; priced — the attack the routine was priced on; named — another attack the Multiattack
 *   names, counted at the priced row's damage (the read's shortcut, 65 SRD monsters in 2024; the generator order fixes
 *   it); rays / aura / replace — the read's additions to an attacks round; ability — a limited ability in the best three;
 *   spells — the Spellcasting row, with the spells counted; legendary — added to every round; uses — a save the
 *   Multiattack uses, added to each round of attacks; bonus — a bonus-action save with no limit, added to every round
 *   (both the unlimited-saves order); swap — the attack a Multiattack's "replace one attack with" swaps in for its weakest
 *   attack, with what it adds a round (stage 6, Part E); added — a declared row in Traits or Bonus Actions usable every round, added to
 *   every round (stage 5);
 *   not-counted — a row with damage dice the best three does not use, with the reason: weaker (a round it could have
 *   been is not among the three best), weaker-attack (the routine was priced on a stronger attack), weaker-legendary (a
 *   legendary action priced above nothing that another one beats; stage 5), unpriced (no read counts it).
 * @returns [{ loc: { section, entry }, part, detail }]
 */
export function damagePartsOf(m0, best) {
  // the rows the read priced are the copy's (`best.view`): compare against those; places are by section and name, the
  // same on both
  const m = best.view ?? m0;
  const out = []; const seen = new Set();
  const key = (loc) => `${loc.section}\u0000${loc.entry}`;
  const add = (loc, part, detail = {}) => { if (!loc?.entry || seen.has(key(loc))) return; seen.add(key(loc)); out.push({ loc, part, detail }); };
  const s = best.sustained;
  const attackRounds = best.rounds.filter((r) => r.kind === 'attacks').length;
  const routine = s.sustained - (s.legendary?.avg ?? 0);
  if (attackRounds) {
    if (s.multiRow) add({ section: s.multiRow.sec, entry: s.multiRow.e.name }, 'multiattack', { perRound: routine, rounds: attackRounds });
    if (s.lines) {
      // each attack the routine's lines use, at its own damage and count: no "counted at Bite's damage" note
      for (const l of s.lines) add({ section: l.row.sec, entry: l.row.e.name }, 'priced', { perRound: l.count * l.each, each: l.each, count: l.count, rounds: attackRounds, routine: true });
    } else {
      if (s.used) add({ section: s.used.sec, entry: s.used.e.name }, 'priced', { perRound: s.used.avg * s.attacks, each: s.used.avg, count: s.attacks, rounds: attackRounds, routine: !!s.multiRow });
      for (const r of s.named ?? []) add({ section: r.sec, entry: r.e.name }, 'named', { pricedAs: s.used?.name ?? null, weaker: r.avg < (s.used?.avg ?? 0) });
    }
    if (s.rayRow) add({ section: s.rayRow.sec, entry: s.rayRow.e.name }, 'rays', { perRound: s.rays, rounds: attackRounds });
    for (const r of s.auraRows ?? []) add({ section: r.sec, entry: r.e.name }, 'aura', { rounds: attackRounds });
    if (s.replaceRow) add({ section: s.replaceRow.sec, entry: s.replaceRow.e.name }, 'replace', { perRound: s.replaceAoE, rounds: attackRounds });
    // the attack the routine swaps in for its weakest (stage 6, Part E)
    if (s.swap) add({ section: s.swap.row.sec, entry: s.swap.row.e.name }, 'swap', { perRound: s.swap.gain, rounds: attackRounds });
    for (const u of s.unlimited?.uses ?? []) add({ section: u.sec, entry: u.e.name }, 'uses', { perRound: u.value, rounds: attackRounds, area: !!u.area });
  }
  if (s.legendary?.avg) add({ section: s.legendary.sec, entry: s.legendary.e.name }, 'legendary', { perRound: s.legendary.avg });
  for (const b of s.unlimited?.bonus ?? []) add({ section: b.sec, entry: b.e.name }, 'bonus', { perRound: b.value, area: !!b.area });
  // a bonus action that attacks (the homebrew order's part A): every round, or the rounds its limit allows
  for (const b of s.bonusAttacks ?? []) add({ section: b.sec, entry: b.e.name }, 'bonus', { perRound: b.value, area: false, rounds: b.uses ?? FIGHT_ROUNDS, limited: b.uses != null });
  for (const b of s.declared?.added ?? []) add({ section: b.sec, entry: b.e.name }, 'added', { perRound: b.value, area: !!b.area });
  const counted = new Map();
  for (const r of best.rounds) for (const x of r.rows ?? []) if (x.part === 'ability' || x.part === 'spell') {
    for (const loc of [x.loc, ...(x.option ? [x.option] : [])]) {
      const k = key(loc); const c = counted.get(k) ?? { loc, part: x.part, rounds: 0, values: [], fromText: !!x.fromText };
      c.rounds += 1; c.values.push({ label: r.label, value: x.amount, area: !!r.area }); counted.set(k, c);
    }
  }
  for (const c of counted.values()) add(c.loc, c.part === 'spell' ? 'spells' : 'ability', { rounds: c.rounds, values: c.values, section: c.loc.section, ...(c.fromText ? { fromText: true } : {}) });
  // what remains with damage dice is not counted, with the reason
  for (const [section, es] of Object.entries(m.sections ?? {})) for (const e of es ?? []) {
    if (!/\d+\s*\(\d+d\d+/.test(e.text ?? '')) continue;
    if (declaredOf(e, section)?.avg === 0) continue; // the GM said not to count it: the editor says so, nothing else
    const loc = { section, entry: e.name };
    if (seen.has(key(loc))) continue;
    const candidate = best.candidates.some((r) => (r.rows ?? []).some((x) => x.loc && key(x.loc) === key(loc)));
    // an attack the routine was not priced on: the read took the strongest attack instead
    const attack = attackRowsOf(m).some((r) => r.sec === section && r.e === e);
    // a legendary action priced above nothing, beaten by the one counted: priced, not unread (stage 5)
    const legendary = !attack && (s.legendaryOptions ?? []).some((o) => o.e === e && o.avg > 0) && s.legendary?.e !== e;
    add(loc, 'not-counted', {
      reason: candidate ? 'weaker' : attack ? 'weaker-attack' : legendary ? 'weaker-legendary' : 'unpriced',
      stronger: attack ? (s.used?.name ?? null) : legendary ? s.legendary.name : null,
      section,
    });
  }
  return out;
}
