/**
 * THE BALANCE CHECK'S WORDS, ONE COPY (3 December, plans/HANDOFF-edit-mode-feedback-2026-12-03.md). The sheet bar, the
 * strip, the full check, the lines beside the fields and the row tags all word a `balanceCheck` result through these,
 * so the same stat never reads two ways on one page. Copy is reviewed by hand; no test reads it.
 */
import { DECLARE_SECTIONS } from '../reskin/damage-read.mjs';

export const STAT_SHORT = { hp: 'HP', ac: 'AC', atk: 'Attack', dc: 'DC', dpr: 'Damage' };
export const STAT_WORDS = { hp: 'hit points', ac: 'armor class', atk: 'attack bonus', dc: 'save DC', dpr: 'damage per round' };
export const SIDE_WORDS = { on: 'On target', 'slightly-under': 'Slightly under', 'slightly-over': 'Slightly over', under: 'Under', over: 'Over', 'far-under': 'Far under', 'far-over': 'Far over' };
export const OVERALL_WORDS = { on: 'On target', 'slightly-under': 'Runs a little soft', 'slightly-over': 'Runs a little hot', under: 'Runs soft', over: 'Runs hot', unbalanced: 'Unbalanced' };

/** a stat's value as the page prints it: a bonus with its sign, everything else a whole number */
export const show = (s, v) => (v == null ? '—' : s.key === 'atk' ? `+${v}` : String(Math.round(v)));
export const isFar = (s) => s.verdict === 'far-below' || s.verdict === 'far-above';
export const isOut = (s, unflagged = false) => !unflagged && (s.verdict === 'above' || s.verdict === 'below' || isFar(s));
/** the tone a stat is shown in: neutral (cannot judge), quiet (inside), off (outside), far (beyond the books) */
export const toneOf = (s, unflagged = false) => (isFar(s) && !unflagged ? 'far' : isOut(s, unflagged) ? 'off' : s.offset ? 'quiet' : 'neutral');

/** "15% under", "1 over", "On typical"; outside the band "Well under (38%)"; beyond the books "Far under (82%)" */
export function offsetText(s, unflagged = false) {
  if (s.verdict === 'none') return 'None on this sheet';
  if (!s.offset) return 'Not enough info yet';
  const { amount, unit, direction } = s.offset;
  if (direction === 'at') return 'On typical';
  const gap = `${amount}${unit === 'percent' ? '%' : ''}`;
  return isFar(s) && !unflagged ? `Far ${direction} (${gap})` : isOut(s, unflagged) ? `Well ${direction} (${gap})` : `${gap} ${direction}`;
}
/** the line beside a field: "typical 195 · 15% under" */
export function fieldLine(s, unflagged = false) {
  if (!s) return '';
  if (s.verdict === 'none' || !s.offset) return offsetText(s, unflagged).toLowerCase();
  return `typical ${show(s, s.band.typical)} · ${offsetText(s, unflagged).toLowerCase()}`;
}
/** a strip cell's reading, under its label: "15% under", "on typical", "far 81% under", "none", "not enough info" */
export function stripText(s, unflagged = false) {
  if (s.verdict === 'none') return 'none';
  if (!s.offset) return 'not enough info';
  const { amount, unit, direction } = s.offset;
  if (direction === 'at') return 'on typical';
  return `${isFar(s) && !unflagged ? 'far ' : ''}${amount}${unit === 'percent' ? '%' : ''} ${direction}`;
}
/** a strip cell's label: the stat's short name, "Save DC" in full (a lone "DC" reads as a typo) */
export const STRIP_LABEL = { ...STAT_SHORT, dc: 'Save DC' };
/** Overall: "Unbalanced: hit points far under" names the stat beyond the books */
export const overallWord = (b) => (!b ? 'Not enough info yet' : b.level === 'unbalanced' ? `Unbalanced: ${STAT_WORDS[b.stat]} far ${b.direction}` : OVERALL_WORDS[b.level]);
/** the strip's verdict cell: the level alone ("Unbalanced"); the stat it names is the tinted cell beside it */
export const overallShort = (b) => (!b ? 'Not enough info' : OVERALL_WORDS[b.level]);
export const sideWord = (b) => (b ? SIDE_WORDS[b.level] : 'Not enough info yet');

/**
 * HOW DAMAGE PER ROUND WAS WORKED OUT, once, where the number is (3 December, the owner: the row notes were "obtuse" to
 * a newcomer). "The average of its three best rounds: Necrotic Breath: 98 (two targets) · Multiattack: 42 · Multiattack:
 * 42", or "Every round, Multiattack: 54." when the three are the same. Empty when the sheet deals no damage.
 */
export function damageSum(w) {
  const rs = w?.rounds ?? [];
  if (!rs.length || rs.every((x) => !x.value)) return '';
  // legendary damage, and a bonus-action save, are in every round; each is named once at the end, so each round reads as its row's note says
  const sum = (part) => Math.round((rs[0].rows ?? []).filter((x) => x.part === part).reduce((a, x) => a + x.amount, 0));
  // a declared row added to every round is named by the row (stage 5): ", plus 10 a round from Fire Aura"
  const added = (rs[0].rows ?? []).filter((x) => x.part === 'added' && Math.round(x.amount));
  const legOnly = sum('legendary'); const bonus = sum('bonus'); const leg = legOnly + bonus + added.reduce((a, x) => a + Math.round(x.amount), 0);
  const plus = [legOnly ? `, plus ${legOnly} a round from legendary actions` : '', bonus ? `, plus ${bonus} a round from its bonus action` : '',
    ...added.map((x) => `, plus ${Math.round(x.amount)} a round from ${x.loc?.entry ?? 'a trait'}`)].join('');
  // a colon sets every figure off from its label ("Moonbeam at level 8: 88"; Kenji, 27 December)
  const one = (x) => `${x.label}: ${Math.round(x.value) - leg}${x.area ? ' (two targets)' : ''}`;
  if (rs.every((x) => x.label === rs[0].label && x.value === rs[0].value)) return `Every round, ${one(rs[0])}${plus}.`;
  return `The average of its three best rounds: ${rs.map(one).join(' · ')}${plus}.`;
}

/** "every round" for all three, else "in 2 of its 3 rounds" */
const inRounds = (n) => (n >= 3 ? 'every round' : `in ${n} of its 3 rounds`);
const andList = (xs) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);
const SECTION_KIND = { Traits: 'a trait', 'Bonus Actions': 'a bonus action', Reactions: 'a reaction', 'Legendary Actions': 'a legendary action' };
/**
 * A ROW'S NOTE (3 December, plain words): a sentence that names the stat it is about, with the row's numbers; a row
 * left out says why in the sentence, so nothing on the line needs a tooltip. The readers decide the part; this only
 * words it. A note carries no verdict.
 * @returns { text }
 */
export function tagText(tag) {
  const others = (n) => (n ? ` and ${n} other${n > 1 ? 's' : ''}` : '');
  const r = (v) => Math.round(v);
  switch (tag.kind) {
    case 'sets-atk': return { text: `The sheet's attack bonus (+${tag.value}) is read from this row${others(tag.others)}.` };
    case 'sets-dc': return { text: `The sheet's save DC (${tag.value}) is read from this row${others(tag.others)}.` };
    case 'multiattack': return { text: tag.rounds >= 3 ? `Damage per round uses this routine every round: ${r(tag.perRound)}.` : `Damage per round uses this routine in ${tag.rounds} of its 3 rounds: ${r(tag.perRound)} a round.` };
    case 'priced': return { text: tag.routine
      ? `The routine is figured with this attack: ${tag.count} hit${tag.count === 1 ? '' : 's'} of ${r(tag.each)}.`
      : `Damage per round uses this attack ${inRounds(tag.rounds)}: ${r(tag.perRound)}.` };
    // the Multiattack names this attack, but the read prices the routine on the strongest attack it names
    case 'named': return { text: `The Multiattack names this attack too; damage is figured with ${tag.pricedAs}, which hits ${tag.weaker ? 'harder' : 'as hard'}.` };
    case 'rays': return { text: `Damage per round uses its rays ${inRounds(tag.rounds)}: ${r(tag.perRound)}.` };
    case 'aura': return { text: tag.rounds >= 3 ? 'Its damage is added to every round of attacks.' : `Its damage is added to each round of attacks (${tag.rounds} of its 3 rounds).` };
    // the attack a Multiattack swaps in for its weakest (stage 6, Part E)
    case 'swap': return { text: `The routine swaps one attack for this: ${r(tag.perRound)} more a round.` };
    case 'replace': return { text: `Adds ${r(tag.perRound)} a round: it can replace one attack and hits more than one target.` };
    case 'legendary': return { text: `Adds ${r(tag.perRound)} to every round of damage.` };
    case 'bonus': return { text: tag.limited
      ? `A bonus action: adds ${r(tag.perRound)} to ${tag.rounds >= 3 ? 'every round' : `${tag.rounds} of its 3 rounds`} of damage.`
      : `A bonus action with no limit: adds ${r(tag.perRound)} to every round of damage${tag.area ? ' (two targets)' : ''}.` };
    // a declared row usable every round, in Traits or Bonus Actions (stage 5)
    case 'added': return { text: `Adds ${r(tag.perRound)} to every round of damage${tag.area ? ' (two targets)' : ''}.` };
    case 'uses': return { text: `The Multiattack uses it: adds ${r(tag.perRound)} to each round of attacks${tag.area ? ' (two targets)' : ''}.` };
    case 'ability': {
      const v = tag.values[0];
      // a save priced from its sentence alone (the homebrew order's question 2) says so: the GM may correct it
      return { text: `Damage per round uses this ${inRounds(tag.rounds)}: ${r(v.value)}${v.area ? ' (two targets)' : ''}${tag.fromText ? ', read from its sentence' : ''}.` };
    }
    case 'spells': {
      const seen = new Map(); for (const v of tag.values) if (!seen.has(v.label)) seen.set(v.label, v);
      return { text: `Damage per round uses ${andList([...seen.values()].map((v) => `${v.label} (${r(v.value)}${v.area ? ', two targets' : ''})`))}.` };
    }
    case 'not-counted': return { text: tag.reason === 'weaker' ? 'Not used for damage per round: its three best rounds deal more.'
      : tag.reason === 'weaker-attack' ? `Not used for damage per round: ${tag.stronger ?? 'another attack'} hits harder.`
        : tag.reason === 'weaker-legendary' ? `Not used for damage per round: ${tag.stronger} adds more.`
          // a row the GM can say what it counts as (stage 5): the editor puts its link beside this
          : canDeclare(tag) ? "Not counted in damage per round: the check can't read this row."
            : `Not used for damage per round: the check does not price ${SECTION_KIND[tag.section] ?? 'a row'} like this.` };
    default: return { text: '' };
  }
}
const several = (n, one, many) => `${n} ${n === 1 ? one : many}`;
/**
 * THE TOAST AFTER A CR CHANGE (3 December, the owner: "yes, with a toast"): the new CR, proficiency from and to, and
 * how many attack bonuses and save DCs moved. When proficiency stays, nothing on the sheet moved; only typical did.
 */
export function crChangeText(s) {
  if (s.pbFrom === s.pbTo) return `CR ${s.cr}: proficiency stays +${s.pbTo}, so nothing on the sheet moved. The check now compares against CR ${s.cr}.`;
  const moved = [several(s.attacks, 'attack bonus', 'attack bonuses'), several(s.dcs, 'save DC', 'save DCs')];
  if (s.skills) moved.push(several(s.skills, 'skill', 'skills'));
  if (s.saves) moved.push(several(s.saves, 'saving throw', 'saving throws'));
  return `CR ${s.cr}: proficiency +${s.pbFrom} to +${s.pbTo}. Moved ${moved.slice(0, -1).join(', ')}${moved.length > 1 ? ' and ' : ''}${moved[moved.length - 1]}. Hit points, armor class and damage are unchanged.`;
}
/**
 * THE CASTER CAVEAT (3 December): a caster's damage reads under, but none of its spells is priced. One wording for
 * every place the damage reading shows: the full check's line under the damage row, the card's Actions line, the
 * strip cell's tooltip.
 */
export const SPELLS_NOT_COUNTED = 'Spells not counted as damage, so it may hit harder than this.';
/**
 * WHAT THE DAMAGE FIGURE LEFT OUT (the homebrew order's parts E and L, 27 December): the rows with damage no read counts,
 * and the damage spells the table has no figure for, named beside the number. A caster under typical with none of its
 * spells priced already says so (`SPELLS_NOT_COUNTED`, its tooltip naming them), so there the spells are not named twice.
 */
export function damageLeftOutText(s, { editHint = true } = {}) {
  const lo = s?.leftOut; if (!lo) return '';
  const parts = [];
  // `editHint: false` (a copy of the check, for a reader): the instruction to the editor is left out
  if (lo.rows?.length) parts.push(`Not counted: ${andList(lo.rows)}.${editHint ? ` Edit the sheet to say what ${lo.rows.length === 1 ? 'it counts' : 'each counts'} as.` : ''}`);
  // a spell typed by hand may not be an SRD spell at all, so the words say what the check knows: it has no figure for it
  if (lo.spells?.length && !s.spellsNotCounted) parts.push(`Spells not counted (not priced in the SRD table): ${andList(lo.spells)}.`);
  return parts.join(' ');
}
/**
 * THE SAME, AS A COUNT (the audit's F2, 27 December): the narrow side panel must hold the whole check with no scrolling
 * (3 December), so there the line is "6 spells not counted" and the names are its tooltip, as the typical number carries
 * its range. Counts only what the full line names.
 */
export function damageLeftOutShort(s) {
  const lo = s?.leftOut; if (!lo) return '';
  const rows = lo.rows?.length ?? 0; const spells = lo.spells?.length && !s.spellsNotCounted ? lo.spells.length : 0;
  const parts = [rows ? `${rows} ${rows === 1 ? 'row' : 'rows'}` : '', spells ? `${spells} ${spells === 1 ? 'spell' : 'spells'}` : ''].filter(Boolean);
  return parts.length ? `${parts.join(' and ')} not counted` : '';
}
/**
 * WHAT CR IT PLAYS LIKE, IN WORDS (the checker order, part 3; Kenji, 27 December). Overall: "Plays like CR 12", or "Plays
 * like its CR" when it is the listed one; a side: "like CR 7". On a 2014 sheet each says "roughly like" (Kenji, 27 December:
 * "plays like about" read awkwardly): the 2014 books agree
 * with themselves less (Overall within one step of the printed CR for 81% of SRD 5.1 monsters, 94% of SRD 5.2.1). Empty
 * when the side has no answer.
 */
export function playsLikeText(result, side = 'overall') {
  const cr = result?.playsLike?.[side];
  if (!cr) return '';
  const roughly = result.edition === '2014' ? 'roughly ' : '';
  if (side !== 'overall') return `${roughly}like CR ${cr}`;
  return cr === result.cr ? 'Plays like its CR' : `Plays ${roughly}like CR ${cr}`;
}
/** the "How we arrived" line: how it is found, and how often it gives the book's CR, from the build's own count */
export function playsLikeHow(pl) {
  if (!pl?.n) return '';
  const pct = (k) => Math.round((100 * k) / pl.n);
  return `Plays like: the CR whose typical numbers this sheet's sit closest to, for defense, offense and both together, by the same scoring. For the ${pl.n} SRD monsters it gives the printed CR for ${pct(pl.exact)}%, and lands within one CR of it for ${pct(pl.within_one)}%.`;
}
/** the strip cell's tooltip on damage: the caster caveat and what the figure left out */
export const damageTip = (s) => [s?.spellsNotCounted ? SPELLS_NOT_COUNTED : '', damageLeftOutText(s)].filter(Boolean).join(' ') || null;
/**
 * WHAT THE CHECK DOES NOT WEIGH (the homebrew order's parts M and O; Kenji's ruling on defense, 27 December). Two standing
 * sentences in the Details panel. Defense names this sheet's own resistance and immunity lines and its reactions, read
 * from fields; Offense says it counts damage only.
 */
export function defenseLeavesOutText(d, { onlyNamed = false } = {}) {
  const named = [
    d?.resistances ? `resistances (${d.resistances})` : null,
    d?.immunities ? `immunities (${d.immunities})` : null,
    d?.reactions?.length ? `reactions (${d.reactions.join(', ')})` : null,
  ].filter(Boolean);
  const lead = 'Defense compares hit points and armor class only';
  if (onlyNamed && !named.length) return '';
  return named.length ? `${lead}: this sheet's ${andList(named)} are not weighed.` : `${lead}; resistances, immunities, reactions and traits like Legendary Resistance are not weighed.`;
}
export const OFFENSE_LEAVES_OUT = 'Damage per round counts damage only: conditions and control, such as a charm, a stun or a banishment, are not weighed.';
/** the tooltip naming the spells the read could not price, when it has any */
export const unpricedSpellsTip = (s) => (s?.unpricedSpells?.length ? `Not counted: ${s.unpricedSpells.join(', ')}.` : '');
/**
 * a row the GM may say counts as N damage (stage 5): left out with no read, in Traits, Actions or Bonus Actions; or a save
 * the check counted from its sentence alone (the homebrew order's question 2), which the GM may correct or leave out
 */
export const canDeclare = (tag) => DECLARE_SECTIONS.includes(tag?.section) && ((tag.kind === 'not-counted' && tag.reason === 'unpriced') || (tag.kind === 'ability' && tag.fromText));
/** the tags for one row of a result, by its place */
export const tagsAt = (result, loc) => (result?.rowTags ?? []).find((x) => x.loc.section === loc.section && x.loc.entry === loc.entry)?.tags ?? [];

/**
 * THE DECLARE BOX'S WORDS (stage 5; board 11 of the mockup). The help line: what the row's text prints, then how the
 * choice is counted. The printed figures are a hint only; nothing is read from them.
 */
export const declareHint = (figures) => (figures?.length ? `Its text says ${figures.join(', ')}.` : '');
export function declareHelp({ limit, often }) {
  return `${declareHelpOf({ limit, often })} 0 leaves it out.`;
}
function declareHelpOf({ limit, often }) {
  if (limit) return `An area counts two targets, as the check does everywhere. Change "${limit}" in the name and this follows.`;
  if (often === 'once') return 'Once a fight counts as one of its three best rounds, as a Recharge does.';
  return "A trait's or a bonus action's damage is added on top of the round; an action's is a round the monster can take instead.";
}
/** "You said this counts as **21 damage to an area** (42), on its Recharge 5-6." in three parts, the middle one bold */
export function declaredLine(d, limit) {
  if (d.avg === 0) return { lead: 'You said ', bold: 'not to count this', tail: ' in damage per round.' };
  const when = limit ? `on its ${limit}` : d.often === 'once' ? 'once a fight' : 'every round';
  return {
    lead: 'You said this counts as ',
    bold: `${d.avg} damage to ${d.area ? 'an area' : 'one target'}`,
    tail: `${d.area ? ` (${d.avg * 2})` : ''}, ${when}.`,
  };
}

/**
 * THE CHECK'S ONE-LINE SUMMARY, as the sheet bar shows it: "Balance at CR 10: 1 arithmetic error; on target". Moved from
 * SheetBar.vue so a copied text says the same (plans/HANDOFF-share-as-text-order-2026-12-28.md).
 */
export function checkLineText(r) {
  if (!r?.source) return 'The CR could not be read, so balance was not checked.';
  const n = r.counts?.arithmetic ?? 0;
  const parts = [];
  if (n > 0) parts.push(`${n} ${n === 1 ? 'arithmetic error' : 'arithmetic errors'}`);
  if (r.unflagged) parts.push('not flagged at CR 0');
  else parts.push(r.badges?.overall ? overallWord(r.badges.overall).toLowerCase() : 'not enough info yet');
  return `Balance at CR ${r.cr}: ${parts.join('; ')}`;
}
/** an arithmetic finding's label, as the panel shows it ("Hit points. HP listed 117 but …") */
export const FACT_LABEL = { 'hp-formula': 'Hit points', 'damage-dice': 'Damage', pb: 'Proficiency bonus', xp: 'XP', saves: 'Saving throws', initiative: 'Initiative', 'spell-dc-ability': 'Spell save DC', 'save-dc-unsupported': 'Save DC' };
export const factText = (a) => `${FACT_LABEL[a?.rule] ? `${FACT_LABEL[a.rule]}. ` : ''}${a?.message ?? ''}`;
/** the CR 0 note: nothing is flagged there */
export const cr0Text = (r) => (r?.unflagged ? `CR 0 runs from a ${r.unflagged.hp[0]} hit point creature to a ${r.unflagged.hp[1]} hit point one, so nothing is flagged here.` : '');
/** where typical came from, split around "SRD" so the panel can give the term its tooltip */
export function sourceParts(r) {
  const src = r?.source; const cr = r?.cr;
  if (!src) return { pre: '', post: '' };
  if (src.kind === 'srd') return { pre: `Compared with ${src.n} `, post: ` monsters at CR ${cr}.` };
  // a formula: `toFormula` runs up to the word "formula", which the page links to the card it is from (Kenji, 28 December:
  // "I don't see a link to the formula"), and `post` is the whole of it for anything that wants plain words
  const toFormula = `${src.n ? ` ${src.n === 1 ? 'monster exists' : 'monsters exist'}` : ' monsters exist'} at CR ${cr}, so these values use a `;
  return { pre: src.n ? `Only ${src.n} ` : 'No ', post: `${toFormula}formula.`, toFormula };
}
/** the card a formula is from, as the page names it: "Blog of Holding's 2024 Monster Manual on a Business Card (v2)" */
export const cardName = (card) => (card ? `${card.by}'s ${card.title}` : '');
// in three parts, so the page can link the card it names (Kenji, 28 December); `HP_FROM_NOTE` is the whole of it
export const HP_FROM_PARTS = ['Hit points use the ', "2024 card's formula", ' here: the 2018 one runs about a third below the SRD monsters at this CR.'];
export const HP_FROM_NOTE = HP_FROM_PARTS.join('');
/** the source line as plain words; a formula names the card it is from when `card` is given (a copied text has no link) */
export function sourceText(r, card = null) {
  if (!r?.source) return '';
  const { pre, post, toFormula } = sourceParts(r);
  const body = toFormula && card ? `${toFormula}formula (${cardName(card)}).` : post;
  return `${pre}SRD${body}${r.source.hpFrom ? ` ${HP_FROM_NOTE}` : ''}`;
}
