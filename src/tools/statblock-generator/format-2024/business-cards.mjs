/**
 * THE TWO "MONSTER MANUAL ON A BUSINESS CARD" CARDS, ONE COPY (3 December, plans/HANDOFF-generator-to-the-cards-
 * 2026-12-02.md). The balance check's typical values at a sparse CR (`cardTypical`, expected-values.mjs) and the
 * generator's budget (`cardBudget`, reskin/card-budgets.mjs) both read these; neither keeps a private copy. This file
 * imports nothing, so the page's bundle can carry it.
 *
 * 2024: Blog of Holding's "2024 Monster Manual on a Business Card" v2 (https://www.blogofholding.com/?p=8469,
 *   CC BY 4.0), as the owner and Fable transcribed it (2 December): the card's own rows below CR 2, then AC 14 + CR/3,
 *   HP 15 + 15 × CR (315 + 50 per CR above 20), attack 4 + CR/2, DC 11 + CR/2, damage per round 6 + 6 × CR.
 * 2014: Blog of Holding's "5e Monster Manual on a Business Card" (2018, https://www.blogofholding.com/?p=7338): AC
 *   13 + CR/3, attack 4 + CR/2, DC 11 + CR/2, damage 1, 3, 5, 8 below CR 1 (CR 0 the smallest, the owner's ruling),
 *   5 + 5 × CR to CR 7, 5 × CR above; HP three times the damage.
 * Neither card says how to round: AC to the nearest, attack and DC down (the 2024 card's own rows below CR 2 agree).
 */
export const CARD_2024_LOW = {
  0: { ac: 13, hp: 3, atk: 2, dc: 9, dpr: 1 },
  0.125: { ac: 13, hp: 9, atk: 3, dc: 10, dpr: 3 },
  0.25: { ac: 13, hp: 15, atk: 3, dc: 10, dpr: 6 },
  0.5: { ac: 14, hp: 24, atk: 4, dc: 11, dpr: 9 },
  1: { ac: 14, hp: 30, atk: 4, dc: 11, dpr: 12 },
};
export const DAMAGE_2014_LOW = { 0: 1, 0.125: 3, 0.25: 5, 0.5: 8 };

/** the 2024 card at a CR (a number: 0, 0.125, 0.25, 0.5, 1 … 30) */
export function card2024(cr) {
  if (CARD_2024_LOW[cr]) return { ...CARD_2024_LOW[cr] };
  return { ac: Math.round(14 + cr / 3), hp: cr <= 20 ? 15 + 15 * cr : 315 + 50 * (cr - 20), atk: 4 + Math.floor(cr / 2), dc: 11 + Math.floor(cr / 2), dpr: 6 + 6 * cr };
}

/** the 2014 card at a CR; its hit points are three times its damage, as the card says */
export function card2014(cr) {
  const dpr = DAMAGE_2014_LOW[cr] ?? (cr <= 7 ? 5 + 5 * cr : 5 * cr);
  return { ac: Math.round(13 + cr / 3), hp: 3 * dpr, atk: 4 + Math.floor(cr / 2), dc: 11 + Math.floor(cr / 2), dpr };
}
