/**
 * THE BALANCE CHECK'S WORDS, ONE COPY (3 December, plans/HANDOFF-edit-mode-feedback-2026-12-03.md). The sheet bar, the
 * strip, the full check, the lines beside the fields and the row tags all word a `balanceCheck` result through these,
 * so the same stat never reads two ways on one page. Copy is reviewed by hand; no test reads it.
 */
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

const rounds = (n) => (n >= 3 ? 'every round of three' : n === 1 ? 'one round of three' : 'two rounds of three');
/**
 * A ROW'S TAG, from its part in a number (the readers decide the part; this only words it). A tag carries no verdict.
 * @returns { text, muted, title } — `title` is the tooltip, for "not counted"
 */
export function tagText(tag) {
  const others = (n) => (n ? ` and ${n} other${n > 1 ? 's' : ''}` : '');
  const r = (v) => Math.round(v);
  switch (tag.kind) {
    case 'sets-atk': return { text: `sets attack bonus${others(tag.others)}` };
    case 'sets-dc': return { text: `sets save DC${others(tag.others)}` };
    case 'multiattack': return { text: `counted: ${r(tag.perRound)} a round, in ${rounds(tag.rounds)}` };
    case 'priced': return { text: tag.count > 1 ? `counted: ${tag.count} × ${r(tag.each)} a round, in ${rounds(tag.rounds)}` : `counted: ${r(tag.perRound)} a round, in ${rounds(tag.rounds)}` };
    case 'named': return { text: `in the Multiattack: counted at ${tag.pricedAs}'s damage` };
    case 'rays': return { text: `counted: ${r(tag.perRound)} a round, in ${rounds(tag.rounds)}` };
    case 'aura': return { text: `counted in ${rounds(tag.rounds)}` };
    case 'replace': return { text: `counted: ${r(tag.perRound)} more a round, in ${rounds(tag.rounds)}` };
    case 'legendary': return { text: `counted: ${r(tag.perRound)} in every round` };
    case 'ability': return { text: `counted: ${r(tag.values[0].value)} in ${rounds(tag.rounds)}` };
    case 'spells': return { text: `counted: ${tag.values.map((v) => `${v.label} ${r(v.value)}`).join(', ')}` };
    case 'not-counted': return {
      text: 'not counted', muted: true,
      title: tag.reason === 'weaker' ? 'A weaker option than the three rounds counted.'
        : tag.reason === 'weaker-attack' ? 'The attacks are priced on a stronger attack.'
          : 'The damage read does not price this kind of row (for example a bonus action, a reaction, or a trait).',
    };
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
/** the tooltip naming the spells the read could not price, when it has any */
export const unpricedSpellsTip = (s) => (s?.unpricedSpells?.length ? `Not counted: ${s.unpricedSpells.join(', ')}.` : '');
/** the tags for one row of a result, by its place */
export const tagsAt = (result, loc) => (result?.rowTags ?? []).find((x) => x.loc.section === loc.section && x.loc.entry === loc.entry)?.tags ?? [];
