/**
 * A SHEET'S DAMAGE PER ROUND, READ OFF ITS ROWS (moved here unchanged from checker.mjs, 2 December).
 *
 * The checker's offense read and the page's balance check both need it. The page cannot import checker.mjs:
 * that pulls the whole reskin engine into the shared Statblock2024 chunk every tool loads (measured: 54 kB to
 * 766 kB). So the read and the small definitions it rests on live here, importing only the spell table, and
 * checker.mjs, templates.mjs and generate.mjs re-export them: one copy, every caller unchanged.
 */
import { DAMAGE_TYPES } from './facts.mjs'; // the thirteen damage types (already in the page's chunk through row-fields)
import SPELL_TABLE from '@/data/spell-damage.json'; // one spell table (3 December): a small data file, safe in the page's chunk
import { numbersOf, numbersContext } from '../format-2024/row-numbers.mjs'; // a row with fields: its numbers come from them (action forms, stage 0)
import { readRow, rowContext, ensureRowIds, inlineForPage, isPlainWho } from '../format-2024/row-fields.mjs'; // which rows are saves: the reader's answer (the unlimited-saves order)

// ---------------------------------------------------------------- the helpers (from checker.mjs)
export const WORDS = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6 };
export const avgOf = (s) => Number(/(\d+) \(\d+d\d+/.exec(s)?.[1] ?? 0);

/**
 * DAMAGE WRITTEN AS DICE WITH NO AVERAGE, PRICED AT THE DICE'S AVERAGE (fix 8 of the maker's paste order,
 * plans/HANDOFF-maker-paste-order-2026-12-13.md). Roll20 prints "Hit: (2d8 + 4) bludgeoning damage", and homebrew is
 * often typed "Hit: 1d4+4 piercing damage" or "12 (2d8+4)". Every reader here wants print's own form, "13 (2d8 + 4)
 * Bludgeoning damage", so the balance check's working copy of a sheet is given that form before it is read: the dice's
 * average (rounded down, as print does) is put in front, and the spacing made print's. A printed average is never
 * changed. Only dice followed by one of the thirteen damage types and "damage" (a closed list, the rules' own); the
 * sheet itself is never rewritten.
 */
const TYPES_RE = DAMAGE_TYPES.join('|');
const SPACED = /(\d+) \((\d+)d(\d+)\s*([+-])\s*(\d+)\)/g;
const BARE = new RegExp(`(?<!\\d \\(?)(?<![\\dd(])\\(?(\\d+)d(\\d+)(?:\\s*([+-])\\s*(\\d+))?\\)?(\\s+(?:${TYPES_RE})\\s+damage)`, 'gi');
export function withAverages(text) {
  if (typeof text !== 'string' || !/\d+d\d+/.test(text)) return text;
  return text
    .replace(SPACED, (m0, avg, n, die, sign, flat) => `${avg} (${n}d${die} ${sign} ${flat})`)
    .replace(BARE, (m0, n, die, sign, flat, rest) => {
      const add = flat ? (sign === '-' ? -1 : 1) * Number(flat) : 0;
      const avg = Math.max(1, Math.floor((Number(n) * (Number(die) + 1)) / 2 + add));
      return `${avg} (${n}d${die}${flat ? ` ${sign} ${flat}` : ''})${rest}`;
    });
}
/** print's two spellcasting rows, "Spellcasting" and "Innate Spellcasting", a note after the name allowed ("(Psionics)") */
export const SPELLCASTING_NAME = /^(?:Innate )?Spellcasting\b/i;
/**
 * AN ATTACK WRITTEN WITHOUT PRINT'S LABEL (the homebrew order's part H; Kenji's yes of 27 December): "Melee Weapon Attack.
 * +8 to hit" (a full stop for the colon) or no label at all ("+8 to hit, reach 5 ft., one target. Hit: 7 (1d8 + 3)
 * damage"): a bonus "to hit" and a hit for dice. Measured: 20 of 1,527 third-party sheets, 5 of them reading 0; no
 * published monster moves. Never a spellcasting row ("+10 to hit with spell attacks").
 */
export const UNLABELLED_ATTACK = /\+(\d+) to hit\b(?=[\s\S]*\bHit:\s*\d+ \(\d+d\d+)/;
const isUnlabelledAttack = (e) => !SPELLCASTING_NAME.test(e?.name ?? '') && UNLABELLED_ATTACK.test(String(e?.text ?? ''));
/**
 * A DICE FIGURE THAT IS DAMAGE: followed by "damage" (one word allowed between: "28 (8d6) fire damage", "14 (4d6) extra
 * damage"), or by one of the thirteen damage types alone, as shorthand homebrew writes it ("45 (10d8) lightning and is
 * blinded"). Healing ("regains 11 (2d8 + 2) hit points"), temporary hit points, summons and durations are neither. One
 * definition: the balance check's left-out line and the legendary text read below (the small-faults order, 27 December).
 */
export const DAMAGE_FIGURE = new RegExp(`\\d+ \\(\\d+d\\d+(?: [+-] \\d+)?\\)\\s+(?:(?:${DAMAGE_TYPES.join('|')})\\b|(?:[A-Za-z]+ )?damage\\b)`, 'i');
export const allRows = (m) => Object.entries(m.sections ?? {}).flatMap(([sec, es]) => (es ?? []).filter((e) => !/^Legendary Action Uses/.test(e?.name ?? '')).map((e) => ({ sec, e }))); // the 2024 preamble is not a row
export const esc = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
export const bare = (n) => String(n ?? '').replace(/ \(.*\)$/, '');

// ---------------------------------------------------------------- a row's gate (from templates.mjs)
// print's limits in a name: "Recharge 5-6", "2/Day", and "Recharge(s) after a Short or Long Rest" (2024 Cloaker; 2014 ×10),
// which the check prices as one use, as a 1/Day (the maker's save form offers it, 15 December)
// IN ANY LETTER CASE, ANYWHERE IN THE NAME (the homebrew order's part G; Kenji's yes of 27 December): homebrew writes
// "Ash Breath (recharge 6)", "Bend Luck (3/day)" and "Energy Blast (6/Day) - Elminster's Effulgent Spheres". The same
// three forms, returned in print's case so every reader of a gate sees one spelling. Measured: 23 of 1,527 third-party
// sheets; no published monster's figure moves.
const GATE_IN_NAME = /\((recharge [\d–-]+|recharges? after a short or long rest|\d+\/day)\)/i;
// …and with a hyphen whatever dash the name has: SRD 5.1 and D&D Beyond write "Recharge 4–6", which `novaUses` must read
// as two uses, as it reads "Recharge 4-6" (the small-faults order, 27 December)
const printCase = (g) => g.replace(/[\u2013\u2014\u2212]/g, '-').replace(/^recharge/i, 'Recharge').replace(/\/day$/i, '/Day').replace(/ after a short or long rest$/i, ' after a Short or Long Rest');
export const gateFromName = (e) => { const g = GATE_IN_NAME.exec(String(e?.name ?? ''))?.[1]; return g ? printCase(g) : null; };
export const gateOf = (e) => e?.gate ?? gateFromName(e);
/**
 * How many times a limited action is used in a fight, uncapped (callers cap it at their rounds): a daily limit its number,
 * Recharge 4-6 twice, every other limit once (Recharge 5-6, Recharge 6, the recharge on a rest). One table for the
 * check's two readers (`damageRead`, `spell-damage.mjs`'s rounds); the generator's budget keeps its own
 * (`NOVA_USES_PER_FIGHT`, card-budgets.mjs).
 */
export const novaUses = (gate) => { const d = /^(\d+)\/Day$/.exec(gate ?? ''); return d ? Number(d[1]) : gate === 'Recharge 4-6' ? 2 : 1; };

// ---------------------------------------------------------------- a row the GM said counts as N damage
/**
 * DECLARED DAMAGE (action forms, stage 5; scripts/smoke-evidence/HANDOFF-declared-damage-report-2026-12-09.md). A row the check cannot read may
 * carry what the GM said it counts as: `row.declared = { damage, area, often }`. Honoured in Traits, Actions and Bonus
 * Actions only (the editor offers it nowhere else), never on the Multiattack. A declared row is counted by what the GM
 * said and by nothing else: every other read below skips it, and its text is never read for how often (only the limit in
 * its name, as for every row, else `often`). A value that is not a whole number of 0 or more is no declaration; 0 is
 * "do not count it".
 * @returns { avg, area, often: 'round' | 'once' } | null
 */
export const DECLARE_SECTIONS = ['Traits', 'Actions', 'Bonus Actions'];
export function declaredOf(e, sec) {
  if (!DECLARE_SECTIONS.includes(sec) || /^Multiattack/.test(e?.name ?? '')) return null;
  // 0 IS "DO NOT COUNT THIS ROW" (the homebrew order's question 2, 27 December): for a row the check counted on its own
  // from its sentence, a GM who knows it needs a set-up says it counts as nothing
  const d = e?.declared; const n = d?.damage;
  if (!d || !Number.isInteger(n) || n < 0) return null;
  return { avg: n, area: d.area === true, often: d.often === 'once' ? 'once' : 'round' };
}
/**
 * The declared rows usable every round (no limit in the name, not "once a fight"): in Actions, a round the monster can
 * take instead (`alone`); in Traits or Bonus Actions, added to every round (`added`). Each priced twice for an area.
 * The limited ones are `novasOf`'s.
 */
export function declaredRowsOf(m) {
  const out = { alone: [], added: [] };
  for (const { sec, e } of allRows(m)) {
    const d = declaredOf(e, sec);
    if (!d || gateOf(e) || d.often === 'once') continue;
    (sec === 'Actions' ? out.alone : out.added).push({ sec, e, name: bare(e.name), avg: d.avg, area: d.area, value: d.avg * (d.area ? 2 : 1) });
  }
  return out;
}

// ---------------------------------------------------------------- from reskin/generate.mjs
// 'Chain Lightning' and 'Finger of Death' are HIGH-CR PRINT SPELLS, priced here so the checker can
// read a Lich's burst: its 1/Day line is Chain Lightning, Finger of Death and Power Word Kill, and
// with none of them priced the CR 21 Lich read as having no nova at all. Neither is on any spell
// menu, so pricing them changes no pick — only what the offense read can SEE. Power Word Kill stays
// unpriced: it deals no damage, it ends a creature already at 100 Hit Points or fewer.
// ONE SPELL TABLE (the generator order's parked item 7d.2, 3 December): the numbers come from src/data/spell-damage.json,
// which the page's balance check reads too (per edition, from the SRD, corrected by hand). The engine keeps its own
// LIST: the spells its menus pick from and its picks treat as damage. Widening the list would change which spells a
// caster is given, so it stays these twenty; their values are the table's 2024 average at the spell's own level, as
// whole numbers (the engine's picks always compared whole numbers). Ice Storm moved 23 -> 25: the old value was 2014's.
const ENGINE_SPELLS = ["Chain Lightning", "Finger of Death", "Fireball", "Lightning Bolt", "Scorching Ray", "Shatter", "Magic Missile", "Guiding Bolt", "Mind Spike", "Acid Arrow", "Ice Knife", "Cone of Cold", "Blight", "Vampiric Touch", "Ray of Sickness", "Thunderwave", "Burning Hands", "Ice Storm", "Wall of Fire", "Cloudkill"];
export const SPELL_DAMAGE_AVG = Object.fromEntries(ENGINE_SPELLS.map((n) => [n, Math.floor(SPELL_TABLE.spells[n]['2024'])]));
export const TEXT_GATE = /\bthe first time [^.]*\bin a fight\b|\bthe first time [^.]*\bis Bloodied\b|\bwhen (?:it|the \w+) dies\b/i;

/**
 * AN "—or N (dice) … if …—" ALTERNATIVE IS ONE HIT, NOT TWO (2026-12-11). Print writes it on two rows
 * (the Mimic's Bite: "7 (1d8 + 3) Piercing damage—or 12 (2d8 + 3) Piercing damage if the target is
 * Grappled by the mimic—plus 4 (1d8) Acid damage"; the Swarm of Venomous Snakes' Bites). A read that
 * sums every figure counts both alternatives; this keeps the larger, the worst case a GM rolls.
 * ONE COPY: the checker's attack read and the engine's final price pass (`priceTheRound`) both call it.
 */
const ALT_DAMAGE = /(\d+ \(\d+d\d+(?: [+-] \d+)?\)) (\w+) damage\s*[—–]\s*or (\d+ \(\d+d\d+(?: [+-] \d+)?\)) \w+ damage[^—–.]*[—–]?\s*/g;
export const keepLargerAlternative = (text) => String(text ?? '').replace(ALT_DAMAGE, (m0, a1, type, a2) => `${avgOf(a1) >= avgOf(a2) ? a1 : a2} ${type} damage `);
// ---------------------------------------------------------------- arithmetic
export function attackRowsOf(m) {
  const ctx = numbersContext(m);
  return allRows(m).filter(({ sec, e }) => !declaredOf(e, sec) && (e.fields?.kind === 'attack' || (!e.fields && (/Attack Roll|(?:Weapon|Spell) Attack:/.test(e.text ?? '') || isUnlabelledAttack(e))))).map(({ sec, e }) => {
    // THE FIELDS ARE THE TRUTH (action forms, stage 0, 4 December): a row with attack fields is priced from them, never
    // from its sentence; the sentence is written from the same fields, so the two agree unless someone edits one alone
    if (e.fields?.kind === 'attack') {
      const n = numbersOf(e.fields, ctx); const d0 = n.damage[0];
      return { sec, e, weapon: e.weapon, name: bare(e.name), atk: n.atk, avg: n.avg, ranged: e.fields.form === 'ranged', bonus: d0 ? d0.flat : null, dice: d0 && d0.n ? `${d0.n}d${d0.die}` : null };
    } // 2024 "Attack Roll:" or 2014 "Melee Weapon Attack:" (the SRD 5.1 corpus reads by the same arithmetic)
    const atk = Number(/Attack(?: Roll)?:\*?\s*\+(\d+)/.exec(e.text)?.[1] ?? UNLABELLED_ATTACK.exec(e.text)?.[1] ?? NaN); // 2024 "Attack Roll: +7" or 2014 "Weapon Attack: +7 to hit"; homebrew "+7 to hit" (part H)
    // an "—or N if …—" alternative is one hit: `keepLargerAlternative`, above
    const oneHit = keepLargerAlternative(e.text);
    const main = oneHit.replace(/,?\s*plus \d+ \(\d+d\d+(?: [+-] \d+)?\) \w+ damage if [^.]*\.?/g, '').split(/\bIf\b|\bWhen\b|, or \d+ \(/)[0]; // a rider that needs a condition ("if the attack roll had Advantage") is not always-on (critic's audit 2026-10-02)
    const parts = main.match(/\d+ \(\d+d\d+(?: [+-] \d+)?\)/g) ?? [];
    const first = /(\d+) \((\d+)d(\d+)(?: ([+-]) (\d+))?\)/.exec(main);
    return { sec, e, weapon: e.weapon, name: bare(e.name), atk, avg: parts.reduce((a, p) => a + avgOf(p), 0), ranged: /Ranged Attack Roll/.test(e.text) && !/Melee or Ranged/.test(e.text), bonus: first ? (first[4] === '-' ? -1 : 1) * Number(first[5] ?? 0) : null, dice: first ? `${first[2]}d${first[3]}` : null };
  });
}
// A ONCE-PER-FIGHT TRIGGER IS A GATE, WHEREVER IT IS WRITTEN (critic's hold 4,
// 2026-10-16). novasOf only ever read a gate off the NAME — "(Recharge 5-6)",
// "(1/Day)". A bloodied-burst or a death-burst carries its limit in its TEXT
// ("The first time the swarm is Bloodied in a fight"), so a CR 13 swarm shipped
// a 91 (14d12) Necrotic burst in a 30-foot emanation and the read said "nova
// none" — the reader could not see it and the cap never priced it.
// A CONDITION THAT DOES NOT SELF-END STATES WHEN IT ENDS. Measured over print's
// 171 affliction rows: Prone is 50 bare of 51 (it self-ends — you stand up),
// Grappled is always an escape DC, while these are NEVER bare. ONE definition,
// used by the `condition-duration` gate and by the conversion-equivalence check
// in gateEdition (2026-10-22): two copies of a bound pattern is how a gate and
// its sibling drift apart.
// MUST_BE_BOUNDED / CONDITION_BOUNDED now live in format-2024/lint.mjs so the
// conversion gate can refuse a dropped duration with the same test this reports.

/**
 * A LIMITED MENU'S OPTIONS: the 2014 two-row breath, "Breath Weapons (Recharge 5–6). The dragon uses one of the
 * following", with the damage in the rows beneath. The options of the row at `i` (up to three rows below it with a save
 * and dice), or none when the row is not such a menu. One finder for `novasOf`, which prices the menu by its strongest
 * option, and for `unlimitedSavesOf`, which must not count an option as usable every round (the spell block order,
 * section 7: the Adult Red Dragon rewritten as a menu read 172 where it reads 130 as printed).
 */
function menuOptionsAt(all, i) {
  const e = all[i]?.e;
  if (declaredOf(e, all[i]?.sec) || !/one of the following/i.test(e?.text ?? '') || /\d+ \(\d+d\d+/.test(e?.text ?? '')) return [];
  return all.slice(i + 1, i + 4).filter((x) => !declaredOf(x.e, x.sec)).map((x) => x.e).filter((x) => /saving throw/i.test(x.text ?? '') && /\d+ \(\d+d\d+/.test(x.text ?? ''));
}
/** every option of a menu whose row is limited (a Recharge, a per-day count, or a once-a-fight trigger) */
function limitedMenuOptions(m) {
  const all = allRows(m); const out = new Set();
  all.forEach(({ sec, e }, i) => { if (!declaredOf(e, sec) && (gateOf(e) || TEXT_GATE.test(e.text ?? ''))) for (const o of menuOptionsAt(all, i)) out.add(o); });
  return out;
}

export function novasOf(m) {
  const all = allRows(m);
  const ctx = numbersContext(m);
  return all.map(({ sec, e }, i) => {
    // a declared row: the GM's number and area; its limit from its name, else "once a fight" (a 1/Day, as a once-a-fight
    // trigger prices), else none (it is `declaredRowsOf`'s)
    const dec = declaredOf(e, sec);
    if (dec) { const gate = gateOf(e) ?? (dec.often === 'once' ? '1/Day' : null); return gate ? { sec, e, name: bare(e.name), gate, avg: dec.avg, area: dec.area } : null; }
    const nameGate = !!gateOf(e); // the recorded gate, falling back to the name
    // a save with no limit is not a nova: it is priced in the three best rounds (`unlimitedSavesOf`), and the
    // generator's nova gates (two novas, the nova cap) never see it
    if (!nameGate && !TEXT_GATE.test(e.text ?? '')) return null;
    // a save with fields: its damage and its area come from them (action forms, stage 0)
    if (e.fields) {
      if (e.fields.kind !== 'save') return null;
      const n = numbersOf(e.fields, ctx);
      return n.avg ? { sec, e, name: bare(e.name), gate: nameGate ? gateOf(e) : '1/Day', avg: n.avg, area: n.area } : null;
    }
    // the 2014 two-row breath: "Breath Weapons (Recharge 5–6). The dragon uses one of the following" and the damage sits in the rows beneath
    const subs = menuOptionsAt(all, i);
    const src = subs.length ? subs.sort((a, b) => avgOf(b.text) - avgOf(a.text))[0] : e;
    const t = textSaveOf(src);
    // `option`: the menu's option it was priced by, which the page tags as the menu is (the homebrew order's part D)
    return t ? { sec, e, name: bare(e.name), gate: nameGate ? gateOf(e) : '1/Day' /* a once-per-fight trigger prices as a daily */, ...t, option: subs.length ? src : null } : null;
  }).filter(Boolean);
}
/** a save read from its sentence, as a limited save always has been: its first printed average, and whether it is an area */
function textSaveOf(e) {
  const t = String(e?.text ?? '');
  if (!/Saving Throw/i.test(t) || !/\d+ \(\d+d\d+/.test(t)) return null;
  return { avg: avgOf(t), area: /each creature|Cone|Sphere|radius|Line|Emanation|Cube/i.test(t) };
}

/**
 * THE SAVES A MONSTER CAN USE EVERY ROUND (the unlimited-saves order, 7 December;
 * scripts/smoke-evidence/HANDOFF-unlimited-saves-report-2026-12-07.md). A row in Actions or Bonus Actions with no
 * Recharge or per-day limit that is a save with damage: it has save fields, or the reader reads it as one. Read on a
 * copy with row ids (the reader points by id); returned by the sheet's own rows. Each is priced twice for an area.
 *   uses   the Multiattack's "…and uses X" points at it: added to the attack round, whatever its target clause says;
 *          a row the save reader cannot fit is priced from its sentence, as a limited save is (`textSaveOf`)
 *   alone  in Actions, not pointed at by the Multiattack: a round the monster can take instead
 *   bonus  in Bonus Actions: added to every round
 * "alone" and "bonus" count only a plain target clause (`isPlainWho`): extra words there (print's Trample, "one creature
 * within 5 feet that has the Prone condition") are a limit the fields do not hold, and the row is read as before.
 * The Multiattack's "replace one attack with X" is left to `replaceAoE`.
 * `edition` is the sheet's own: a 2014 sheet reaches this read converted to the 2024 shape (`fromLegacyModel` stamps
 * it '2024'), and its rows must still be read in 2014's forms. Left out, the reader's own default applies.
 */
/**
 * THE SHEET AS THE READER SEES IT, built once per read: a copy with row ids (the reader points by id), a context in the
 * sheet's own edition (a converted 2014 sheet is stamped 2024), each copy row's way back to the sheet's own row, and the
 * way there. Null when the sheet cannot be read.
 */
function readerView(m, edition) {
  try {
    const copy = ensureRowIds(JSON.parse(JSON.stringify(m)));
    const ctx = rowContext(copy, { edition });
    const dup = allRows(copy); const orig = allRows(m);
    const back = new Map(dup.map((x, i) => [x.e, orig[i]]));
    return { copy, ctx, dup, back, toCopy: new Map(dup.map((x, i) => [orig[i].e, x.e])) };
  } catch { return null; }
}

export function unlimitedSavesOf(m, edition = null, view = readerView(m, edition)) {
  const out = { uses: [], alone: [], bonus: [] };
  const rows = allRows(m).filter(({ sec }) => sec === 'Actions' || sec === 'Bonus Actions');
  if (!rows.length || !view) return out;
  const { copy, ctx, dup, back } = view;
  const multi = dup.find(({ sec, e }) => sec === 'Actions' && /^Multiattack/.test(e.name ?? ''));
  let mf = null;
  try { mf = multi ? (multi.e.fields?.kind === 'multiattack' ? multi.e.fields : readRow(multi.e, 'Actions', ctx)?.fields ?? null) : null; } catch { mf = null; }
  const inlines = [ctx.inline, inlineForPage(copy)];
  const options = limitedMenuOptions(m); // an option of a limited menu is limited too
  for (const { sec, e } of dup) {
    if (sec !== 'Actions' && sec !== 'Bonus Actions') continue;
    if (e === multi?.e || declaredOf(e, sec) || gateOf(e) || TEXT_GATE.test(e.text ?? '') || options.has(back.get(e)?.e)) continue;
    let f = null;
    if (e.fields) f = e.fields.kind === 'save' ? e.fields : null;
    else { try { const r = readRow(e, sec, ctx); f = r?.fields?.kind === 'save' ? r.fields : null; } catch { f = null; } }
    const usedByMulti = sec === 'Actions' && !!mf?.also && e.id === mf.also;
    let avg = 0; let area = false;
    const notAttack = !e.fields && !/Attack Roll|(?:Weapon|Spell) Attack:/.test(e.text ?? '') && !isUnlabelledAttack(e);
    // A SAVE IN ACTIONS THE SAVE FORM DOES NOT FIT (the homebrew order's question 2; Kenji's ruling of 27 December): a row
    // with a saving throw and damage, no limit, that the reader does not read as a save ("Dexterity Saving Throw: DC 16,
    // each creature in up to 6 5 ft. cubes …", or 2014's "must make a DC 16 Strength saving throw … taking 11 (2d10)")
    // is a round the monster can take instead, priced from its sentence as a limited save is (`textSaveOf`). Only in
    // Actions: one in Bonus Actions would be added to every round, and print's own are follow-ups that need a set-up (a
    // Swallow on a creature already grappled), so it is named at the number instead (`leftOut`).
    const freeSave = !f && notAttack && sec === 'Actions' && !usedByMulti;
    if (f) { const n = numbersOf(f, ctx); avg = n.avg; area = n.area; }
    else if ((usedByMulti || freeSave) && notAttack) { const t = textSaveOf(e); if (t) ({ avg, area } = t); }
    if (!avg) continue;
    const o = back.get(e);
    const item = { sec, e: o.e, name: bare(o.e.name), avg, area, value: avg * (area ? 2 : 1) };
    if (usedByMulti) out.uses.push(item);
    else if (freeSave) { if (!(mf?.replace && e.id === mf.replace)) out.alone.push({ ...item, fromText: true }); continue; }
    else if (!f || !isPlainWho(f.who, inlines)) continue;
    else if (sec === 'Bonus Actions') out.bonus.push(item);
    else if (!(mf?.replace && e.id === mf.replace)) out.alone.push(item);
  }
  return out;
}
/**
 * A ROUTINE OF THE SHEET'S OWN ATTACKS, READ FROM ITS SENTENCE (the Multiattack's read, moved here unchanged so a bonus
 * action can use it: the homebrew order's part A). The count after "makes" and the attacks in Actions the sentence names;
 * priced at the strongest named. 2014 writes "one with its bite and two with its claws".
 * @returns { attacks, used, named } (`used` null when no attack is named)
 */
/**
 * HOW MANY HEADS THE SHEET SAYS IT HAS (the D&D Beyond homebrew order, part 1, 27 December): print's "The hydra has five
 * heads." in its Traits, a number word or digits. Null when the sheet states none.
 */
const HEAD_WORDS = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12 };
export function headsOf(m) {
  for (const e of m?.sections?.Traits ?? []) {
    const w = /\bhas (\w+) heads\b/i.exec(String(e?.text ?? ''))?.[1]?.toLowerCase();
    const n = w == null ? NaN : HEAD_WORDS[w] ?? Number(w);
    if (Number.isInteger(n) && n > 0) return n;
  }
  return null;
}
function routineFromSentence(text, actionRows, heads = null) {
  // `Number('five') ?? 1` is NaN: ?? only catches null/undefined, so a count word the
  // table lacked read as NaN attacks and the Hydra's offense read 1/4 beside bands "ok"
  // (critic A7, 2026-10-18). A count is a finite number or 1.
  // "makes as many Bite attacks as it has heads" is as many as the sheet says it has (the published Hydra read 10 for 50)
  const asHeads = heads && /\bmakes as many [\w' -]+? attacks? as it has heads\b/i.test(text);
  const n = asHeads ? String(heads) : /makes (\w+)/i.exec(text)?.[1]; const nn = WORDS[n?.toLowerCase()] ?? Number(n);
  const named = actionRows.filter((r) => new RegExp(`\\b${esc(r.name)}s?\\b`, 'i').test(text));
  return { attacks: Number.isFinite(nn) ? nn : 1, used: named.slice().sort((a, b) => b.avg - a.avg)[0] ?? null, named };
}
/** a routine's fields priced by its lines: a line with one attack is its count times that attack; a choice, the best */
function linesOf(fields, rows) {
  const lines = [];
  for (const l of fields?.lines ?? []) {
    const best = (l.rows ?? []).map((id) => rows.find((r) => r.e.id === id)).filter(Boolean).sort((a, b) => b.avg - a.avg)[0];
    if (best) lines.push({ row: best, count: Number(l.count) || 0, each: best.avg });
  }
  return lines;
}
/**
 * DAMAGE FROM BONUS ACTIONS THAT ATTACK (the homebrew order's part A, 27 December). A monk's "Flurry. The monk makes three
 * of Fist, Grapple or Shove in any combination." and a "Tail Lash" bonus attack were counted by no read: a CR 9 monk read
 * 22 a round where it deals 55. Two kinds, each read by a reader the sheet already has, never by its wording:
 *   an attack row in Bonus Actions, priced as an attack row is;
 *   a routine of the sheet's own attacks, read as a Multiattack is (its fields, else the Multiattack reader on its
 *   sentence, else the count and the attacks in Actions it names). It qualifies by naming attacks of this sheet and
 *   giving a count, with no damage of its own.
 * `uses`: null for every round; else how many of the three rounds a limited one is used in (its limit in its name, or a
 * once-a-fight trigger in its text), three at most. The page's read adds these (`bestThreeRounds`); the generator's
 * read (`dmg` below) does not, as with bonus-action saves.
 */
function bonusAttacksOf(m, rows, view) {
  const out = [];
  const actionRows = rows.filter((r) => r.sec === 'Actions');
  const usesOf = (e) => { const g = gateOf(e); return g ? Math.min(3, novaUses(g)) : TEXT_GATE.test(e.text ?? '') ? 1 : null; };
  for (const r of rows.filter((x) => x.sec === 'Bonus Actions')) {
    if (r.avg > 0) out.push({ sec: r.sec, e: r.e, name: r.name, avg: r.avg, value: r.avg, uses: usesOf(r.e), kind: 'attack' });
  }
  for (const { sec, e } of allRows(m)) {
    if (sec !== 'Bonus Actions' || declaredOf(e, sec) || rows.some((r) => r.e === e)) continue;
    const text = String(e.text ?? '');
    if (/\d+ \(\d+d\d+/.test(text)) continue; // a row with damage of its own is not a routine of other rows
    let lines = null;
    if (e.fields?.kind === 'multiattack') lines = linesOf(e.fields, rows);
    else if (!e.fields && view) {
      // the Multiattack reader, on the row as it would read a Multiattack
      let f = null;
      try { const c = view.toCopy.get(e); f = c ? readRow({ ...c, name: 'Multiattack' }, 'Actions', view.ctx)?.fields ?? null : null; } catch { f = null; }
      if (f?.kind === 'multiattack' && !f.replace && !f.also) {
        // the reader points at the copy's rows by id: back to the sheet's own rows
        const own = new Map(view.dup.map((x) => [x.e.id, view.back.get(x.e)?.e]));
        lines = [];
        for (const l of f.lines) {
          const best = l.rows.map((id) => rows.find((r) => r.e === own.get(id))).filter(Boolean).sort((a, b) => b.avg - a.avg)[0];
          if (best) lines.push({ row: best, count: Number(l.count) || 0, each: best.avg });
        }
      }
    }
    let avg = 0;
    if (lines?.length) avg = lines.reduce((a, l) => a + l.count * l.each, 0);
    else if (!e.fields) { const t = routineFromSentence(text, actionRows); if (t.used && t.named.length) avg = t.attacks * t.used.avg; }
    if (avg > 0) out.push({ sec, e, name: bare(e.name), avg, value: avg, uses: usesOf(e), kind: 'routine' });
  }
  return out;
}

/** a legendary action written as usable once a round: one definition, for this read and for the page's pricing read
 * (`format-2024/routine-read.mjs`), so the two can never disagree (moved here unchanged, 28 December) */
export const LEGENDARY_ONCE = /can['’]t (?:take|use) this action again|once per round|only once/i;
export function sustainedOf(m, edition = null) {
  const rows = attackRowsOf(m);
  // THE ACTION IS CHOSEN FROM ACTIONS (the homebrew order's part B): an attack in Bonus Actions is `bonusAttacksOf`'s,
  // and one in Reactions or Legendary Actions is never the monster's action. A Knight with its Multiattack taken out and
  // a 40-damage attack under Reactions read 40 a round.
  const actionRows = rows.filter((r) => r.sec === 'Actions');
  const multi = (m.sections?.Actions ?? []).find((e) => /^Multiattack/.test(e.name ?? ''));
  let attacks = 1; let used = actionRows.slice().sort((a, b) => b.avg - a.avg)[0] ?? null;
  let namedRows = []; // the attack rows the Multiattack names (returned, 3 December: the page tags them)
  // A MULTIATTACK WITH FIELDS IS PRICED BY ITS LINES (action forms, stage 0, 4 December): a line with one attack is its
  // count times that attack; a choice ("any of A, B") is its count times the best of them; the routine is the sum. The
  // sentence read's shortcut (one count, priced at the best attack named) was wrong both ways on fixed mixes.
  let lines = null;
  // A SWAP: "It can replace one attack with a Tail attack" (stage 6, Part E; the owner's yes of 11 December;
  // scripts/smoke-evidence/HANDOFF-generator-fields-part-e-report-2026-12-11.md). When the fields' `replace` is an ATTACK,
  // the routine is the better of its lines as written and the same lines with their weakest single attack swapped for
  // it: `swap` is that attack and what it adds a round (none when it is not stronger). An area row the Multiattack lets
  // replace an attack is `replaceAoE`'s, below, read from the sentence as before.
  let swap = null;
  if (multi?.fields?.kind === 'multiattack') {
    lines = linesOf(multi.fields, rows);
    attacks = lines.reduce((a, l) => a + l.count, 0) || 1;
    used = lines.slice().sort((a, b) => b.each - a.each)[0]?.row ?? used;
    namedRows = lines.map((l) => l.row).filter((r, i, all) => all.indexOf(r) === i);
    const swapIn = multi.fields.replace ? rows.find((r) => r.e.id === multi.fields.replace) : null;
    const counted = lines.filter((l) => l.count > 0);
    if (swapIn && counted.length) {
      const gain = swapIn.avg - Math.min(...counted.map((l) => l.each));
      if (gain > 0) swap = { row: swapIn, gain };
    }
  } else if (multi) {
    const t = routineFromSentence(multi.text, actionRows, headsOf(m));
    attacks = t.attacks;
    if (t.used) used = t.used;
    namedRows = t.named;
  }
  // an AT-WILL ray table fires three rays a round at random: three times the table's mean damage (print's Beholder; the orb at 13, rerun 2026-10-03)
  const rayRow = allRows(m).find(({ sec, e }) => !declaredOf(e, sec) && /fires three rays/.test(e.text ?? '') && !gateFromName(e));
  const rayEntries = rayRow ? String(rayRow.e.text).split(/\s\d — /).slice(1) : [];
  const rays = rayEntries.length ? 3 * rayEntries.reduce((a, t) => a + (t.match(/\d+ \(\d+d\d+(?: \+ \d+)?\)/g) ?? []).reduce((b, p) => b + avgOf(p), 0), 0) / rayEntries.length : 0;
  // A PASSIVE DAMAGE AURA IS SUSTAINED DAMAGE (critic A8, 2026-10-18): Widow Alderkin's
  // "Trailing Cold" dealt 13 (3d8) to anyone starting its turn adjacent, no save, at CR 3,
  // and this read it as zero because it is not an attack row. It fires once a round.
  const auraRows = allRows(m).filter(({ sec, e }) => !declaredOf(e, sec) && !/Attack Roll/.test(e.text ?? '') && !gateFromName(e) && /\b(?:starts|ends) its turn within|enters (?:the|a) [^.]{0,40}for the first time|moves within \d+ feet/i.test(e.text ?? ''));
  const aura = auraRows
    .map(({ e }) => (String(e.text).match(/\d+ \(\d+d\d+(?: \+ \d+)?\)/g) ?? []).reduce((a, p) => a + avgOf(p), 0)).reduce((a, b) => a + b, 0);
  // AN AT-WILL AREA ROW INSIDE THE MULTIATTACK IS NOT FREE (critic's release ruling, 2026-11-09).
  // The Multiattack's "It can replace one attack with a use of X" lets a GM trade one attack for
  // X every round, and when X is an area effect the round's damage multiplies instead of swapping.
  // This read priced it at ZERO — it is not an attack row and not an aura — which is why the
  // critic measured 3 hot sheets on sweep 3 and our gate measured none:
  //   Gormak #32   Shattered Ground  38 to everything within 10 ft, replacing a 30 attack  (CR 9, band 57-62)
  //   Barrow #38   Barrow Sweep      28 + Prone within 10 ft, replacing a 21 attack        (CR 6, band 33-38)
  // Two targets is the conservative read the critic used; print's own area rows are priced the
  // same way elsewhere in this file. PRINT'S WARRANT, measured before trusting the rule: of
  // print's 24 at-will "replace one attack with X" rows across 329 blocks, **0** are an area
  // effect whose damage reaches the attack they replace — print puts area damage behind a
  // Recharge and keeps its at-will replace rows as control (Prone, Frightened, a grapple).
  let replaceRow = null; // the at-will area row the Multiattack lets replace an attack, when it counts (returned, 3 December)
  const replaceAoE = (() => {
    const multi = allRows(m).find(({ e }) => /^Multiattack/.test(e.name ?? ''));
    if (!multi) return 0;
    const cited = [...String(multi.e.text ?? '').matchAll(/replace (?:one|two) attacks? with (?:a use of |one use of )?(?:\(A\) )?([A-Z][\w' -]+?)(?: or| \(|\.|,|$)/g)].map((x) => x[1].trim());
    let worst = 0;
    for (const name of cited) {
      const row = allRows(m).find(({ e }) => String(e.name ?? '').replace(/ \(.*\)$/, '') === name);
      if (!row || declaredOf(row.e, row.sec) || gateFromName(row.e)) continue; // a gated row is a nova, priced below; a declared row is priced as the GM said
      const t = String(row.e.text ?? '');
      if (!/\b(?:Cone|Line|Emanation|Sphere|Cube|Cylinder)\b|each creature (?:within|in)/i.test(t)) continue;
      const dmg = (t.match(/\d+ \(\d+d\d+(?: \+ \d+)?\)/g) ?? []).reduce((a, p) => a + avgOf(p), 0);
      // it REPLACES one attack, so only the excess over that attack is new damage, doubled for a second target
      const extra = Math.max(0, dmg * 2 - (used?.avg ?? 0));
      if (extra > worst) { worst = extra; replaceRow = row; }
    }
    return worst;
  })();
  const routine = lines ? lines.reduce((a, l) => a + l.count * l.each, 0) + (swap?.gain ?? 0) : (used?.avg ?? 0) * attacks;
  // a save the Multiattack uses ("…and uses Constrict") is part of the routine (the unlimited-saves order, part A)
  const view = readerView(m, edition);
  const unlimited = unlimitedSavesOf(m, edition, view);
  const usesSave = unlimited.uses.reduce((a, u) => a + u.value, 0);
  const sustained = routine + rays + aura + replaceAoE + usesSave;
  const legUses = Number(m.legendary_uses ?? 3);
  // A LEGENDARY ACTION'S COST IS IN ITS NAME, "(Costs 2 Actions)", with fields or without (the legendary actions order,
  // section 4): one place, as a Recharge is, so a rename changes the price and nothing can disagree
  const costOf = (e) => Number(/\(Costs (\d+) Actions?\)/i.exec(e.name ?? '')?.[1] ?? 1);
  const legendaryOptions = (m.sections?.['Legendary Actions'] ?? []).filter((e) => !/^Legendary Action Uses/.test(e.name ?? '')).map((e) => {
    // a legendary "use an attack" with fields: the attack it points at, its count, cost and once a round (stage 0)
    if (e.fields?.kind === 'use-attack') {
      const r = rows.find((a) => a.e.id === e.fields.row);
      const per = r ? r.avg * (Number(e.fields.count) || 1) : 0;
      const times = e.once ? 1 : Math.max(1, Math.floor(legUses / costOf(e)));
      return { name: bare(e.name), avg: per * times, per, times, sec: 'Legendary Actions', e };
    }
    // A LEGENDARY ACTION WITH NO FIELDS IS PRICED BY THE READER'S ANSWER (the 2014 legendary attacks order,
    // scripts/smoke-evidence/HANDOFF-2014-legendary-attacks-report-2026-12-08.md): when the reader reads it as "use an
    // attack", it is priced as a row with those fields is. 2014's "The dragon makes a tail attack." was not counted:
    // the text read below looks for 2024's wording. Never a wider pattern; a row the reader does not read keeps it.
    const read = !e.fields && view ? (() => { try { return readRow(view.toCopy.get(e), 'Legendary Actions', view.ctx); } catch { return null; } })() : null;
    if (read?.fields?.kind === 'use-attack') {
      const target = view.dup.find((x) => x.e.id === read.fields.row);
      const r = target && rows.find((a) => a.e === view.back.get(target.e)?.e);
      if (r) {
        const per = r.avg * (Number(read.fields.count) || 1);
        const times = read.once ? 1 : Math.max(1, Math.floor(legUses / costOf(e)));
        return { name: bare(e.name), avg: per * times, per, times, sec: 'Legendary Actions', e };
      }
    }
    if (e.fields?.kind === 'save') {
      const n = numbersOf(e.fields, numbersContext(m));
      const times = e.once ? 1 : Math.max(1, Math.floor(legUses / costOf(e)));
      return { name: bare(e.name), avg: n.avg * times, per: n.avg, times, sec: 'Legendary Actions', e };
    }
    const ref = /makes (one|two|\d+) ([A-Z][\w' -]+?) attacks?/.exec(e.text ?? '');
    const cost = costOf(e);
    const once = LEGENDARY_ONCE.test(e.text ?? '');
    let per = 0;
    // "makes one weapon attack" / "makes one attack", naming no attack (the homebrew order's part N; Kenji's yes of 27
    // December): the strongest attack in Actions, as a legendary action naming it would be. Print names the attack.
    const any = !ref && /\bmakes (one|two|three|an?) (?:(?:weapon|melee|ranged) )?attacks?\b/i.exec(e.text ?? '');
    if (ref) { const r = rows.find((a) => a.name === ref[2]); const k = WORDS[ref[1]] ?? Number(ref[1]); per = r ? r.avg * (Number.isFinite(k) ? k : 1) : 0; }
    else if (any) {
      // the attack it names ("makes one attack with its hooves"), else the strongest in Actions
      const inActions = rows.filter((a) => a.sec === 'Actions');
      const named = inActions.filter((a) => new RegExp(`\\b${esc(a.name)}`, 'i').test(e.text ?? ''));
      const best = (named.length ? named : inActions).slice().sort((a, b) => b.avg - a.avg)[0];
      const k = WORDS[any[1].toLowerCase()] ?? 1; per = best ? best.avg * k : 0;
    }
    // only the figures that are damage (the small-faults order, 27 December): the 2014 Unicorn's "Heal Self … regains 11
    // (2d8 + 2) hit points" counted as 11 legendary damage
    else per = (String(e.text ?? '').split(/\bIf\b/)[0].match(new RegExp(DAMAGE_FIGURE.source, 'gi')) ?? []).reduce((a, p) => a + avgOf(p), 0);
    // the DMG counts every use: a cost-1 damaging option with no repeat clause fires Uses times between turns (the critic's audit 2026-10-02 — one Searing Ray was counted where three fire)
    const times = once ? 1 : Math.max(1, Math.floor(legUses / cost));
    return { name: bare(e.name), avg: per * times, per, times, sec: 'Legendary Actions', e };
  }).sort((a, b) => b.avg - a.avg);
  // the strongest is counted; the others are returned too (stage 5: the page says a weaker one is priced, not unread)
  const legendary = legendaryOptions[0] ?? null;
  // A CASTER'S BURST IS A SPELL NAME, NOT A SAVE WITH DICE (owner's ruling, 2026-11-09: a limited
  // damage spell "deals as much as a gated nova"). `novasOf` reads a ROW with a gate, a save and
  // dice — and a Spellcasting row's "1/Day Each: *Fireball*" has none of those, only a name. So
  // print's own Mage, Archmage and Lich all read as having NO nova: the Mage's Fireball 2/Day and
  // Cone of Cold 1/Day are invisible to the offense read, and so is every caster we build. The
  // prices are already in this file (SPELL_DAMAGE_AVG, imported above and until now unused here),
  // so the fix is to read the list's limited damage spells and take the strongest.
  const spellNova = (() => {
    const row = allRows(m).find(({ sec, e }) => !declaredOf(e, sec) && /^Spellcasting/i.test(e.name ?? ''));
    if (!row) return null;
    const limited = String(row.e.text ?? '').replace(/\*\*/g, '').split('\n').filter((l) => /\d\/Day/i.test(l));
    let best = null;
    for (const line of limited) {
      const per = Number(/(\d)\/Day/i.exec(line)?.[1]) || 1;
      for (const sp of [...line.matchAll(/\*([A-Z][^*]*?)\*/g)].map((x) => x[1].trim())) {
        const avg = SPELL_DAMAGE_AVG[sp];
        if (avg && (!best || avg > best.avg)) best = { sec: row.sec, e: row.e, name: sp, gate: `${per}/Day`, avg, area: /Fireball|Cone of Cold|Lightning Bolt|Shatter|Ice Storm|Cloudkill|Thunderwave|Burning Hands|Wall of Fire/.test(sp) };
      }
    }
    return best;
  })();
  const nova = [...novasOf(m), ...(spellNova ? [spellNova] : [])].sort((a, b) => b.avg - a.avg)[0] ?? null;
  const uses = nova ? Math.min(3, novaUses(nova.gate)) : 0;
  const withLegendary = sustained + (legendary?.avg ?? 0);
  const dmg = (withLegendary * 3 + uses * Math.max(0, (nova ? nova.avg * (nova.area ? 2 : 1) : 0) - withLegendary)) / 3;
  // the rows behind each part (3 December, additions only): the page tags a row with its part in the damage figure
  const multiRow = multi ? { sec: 'Actions', e: multi } : null;
  return { attacks, used, lines, swap, bonusAttacks: bonusAttacksOf(m, rows, view), sustained: withLegendary, legendary, legendaryOptions, declared: declaredRowsOf(m), nova, dmg, multiRow, named: namedRows, rayRow: rays > 0 ? rayRow : null, rays, auraRows: aura > 0 ? auraRows : [], aura, replaceRow, replaceAoE, unlimited, usesSave };
}

