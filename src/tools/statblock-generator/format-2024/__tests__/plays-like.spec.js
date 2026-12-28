/**
 * "PLAYS LIKE CR X" (plans/HANDOFF-checker-front-and-share-order-2026-12-27.md, part 3): the CR whose typical values a
 * sheet's numbers sit closest to, by the check's own scoring, for defense, offense and overall.
 */
import EXPECTED from '@/data/expected-values.json';
import { balanceCheck } from '../balance-check.mjs';
import { playsLikeOf, CR_KEYS } from '../expected-values.mjs';
import { playsLikeText } from '../../components/balance-words.mjs';
import { sheetFromSrd, srdRows } from '@/tools/statblock-maker/templates/srd-pick.mjs';

let quiet;
beforeAll(() => { quiet = [jest.spyOn(console, 'log').mockImplementation(() => {}), jest.spyOn(console, 'warn').mockImplementation(() => {})]; });
afterAll(() => quiet.forEach((s) => s.mockRestore()));

const steps = (a, b) => Math.abs(CR_KEYS.indexOf(a) - CR_KEYS.indexOf(b));

test.each([['2024', 0.9], ['2014', 0.78]])('%s: Overall lands within one CR of the printed one for at least %s of SRD monsters, and the build records the same count', (ed, floor) => {
  let n = 0; let within = 0; let exact = 0;
  for (const { name } of srdRows(ed)) {
    const b = balanceCheck(sheetFromSrd(name, ed), { edition: ed });
    if (!b.cr || b.cr === '0' || !b.source || !b.playsLike.overall) continue;
    n += 1; const d = steps(b.playsLike.overall, b.cr); if (d <= 1) within += 1; if (!d) exact += 1;
  }
  expect(within / n).toBeGreaterThanOrEqual(floor);
  expect({ n, exact, within_one: within }).toEqual(EXPECTED[ed].srd.plays_like);
}, 60000);

test('a published monster built to its CR plays like it: the 2024 Owlbear (CR 3)', () => {
  const b = balanceCheck(sheetFromSrd('Owlbear', '2024'), { edition: '2024' });
  expect(b.playsLike.overall).toBe('3');
  expect(playsLikeText(b)).toBe('Plays like its CR');
});

test('a sheet whose CR cannot be read still gets an answer', () => {
  const s = sheetFromSrd('Owlbear', '2024'); s.cr = 'banana'; s.cr_str = 'banana'; s.challenge_rating = 'banana';
  const b = balanceCheck(s, { edition: '2024' });
  expect(b.source).toBeNull();
  expect(b.playsLike.overall).toBe('3');
});

test('a tie takes the lower CR, and a side with no score has no answer', () => {
  // CR 4 given CR 3's typical values: a sheet with exactly those numbers scores 0 at both, and the lower wins
  const table = JSON.parse(JSON.stringify(EXPECTED['2024']));
  table.by_cr['4'] = { ...table.by_cr['4'], typical: { ...table.by_cr['3'].typical } };
  const t = table.by_cr['3'].typical;
  const v = { hp: t.hp, ac: t.ac, atk: t.atk, dc: t.dc, dpr: t.dpr, legendary: false };
  expect(playsLikeOf(v, table)).toEqual({ defense: '3', offense: '3', overall: '3' });
  expect(playsLikeOf({ ...v, atk: null, dc: null, dpr: null }, table).offense).toBeNull();
});

test('the words: a side reads "like CR 7"; a 2014 sheet says "roughly like"', () => {
  expect(playsLikeText({ edition: '2024', cr: '5', playsLike: { overall: '7', defense: '4', offense: '9' } })).toBe('Plays like CR 7');
  expect(playsLikeText({ edition: '2024', cr: '5', playsLike: { overall: '7', defense: '4', offense: '9' } }, 'defense')).toBe('like CR 4');
  expect(playsLikeText({ edition: '2014', cr: '5', playsLike: { overall: '7', defense: '4', offense: '9' } })).toBe('Plays roughly like CR 7');
  expect(playsLikeText({ edition: '2014', cr: '5', playsLike: { overall: '7', defense: '4', offense: '9' } }, 'offense')).toBe('roughly like CR 9');
  expect(playsLikeText({ edition: '2024', cr: '5', playsLike: { overall: null } })).toBe('');
});
