/**
 * SIX TEMPLATES' FIXED TEXT, AND A WAY TO RE-KEY THE TAPES WHEN ONLY THAT TEXT CHANGES
 * (plans/HANDOFF-catalog-edits-without-rerolls-2026-11-30.md).
 *
 * The end-of-sheet audit flagged the same sentence every time these rows were drawn: a lure that
 * moved its target "by the safest available route" with no way out, a tracker and a pursuer that
 * remembered every creature hurt "within the last 24 hours", a wind-up that erupted "after it has
 * moved … at that moment", and an Interpose that protected "a creature that it guards". Print's
 * own wording is used where print has the ability (the Harpy's Luring Song, the Goblin Boss's ally).
 * Each test reads the row as the pipeline renders it, at a low band and a high band.
 */
import { TEMPLATES, renderTemplate } from '../templates.mjs';
import { drawLibraryRow, LIBRARY_SEEDS } from '../library.mjs';
import { pickDonor, scaleDonor } from '../scale.mjs';
import { onlyCatalogTextDiffers, fitMenuOf, familyOf } from '../../../../../scripts/lib/tape.mjs';
import { buildSortPrompt } from '../sort-asks.mjs';
import { buildPickPrompt } from '../pick-from-catalog.mjs';
import { buildRepairPrompt } from '../author.mjs';

const sheet = (cr, archetype) => scaleDonor(pickDonor(cr, null, archetype), cr, { mechanics: [] });
const ctx = (cr, archetype = 'lurker') => ({ scaled: sheet(cr, archetype), archetype, cr, energy: null, mix: 'physical', meleeName: 'Claw', imposed: [], name: 'X' });
const render = (id, cr, archetype, fills = {}) => renderTemplate(TEMPLATES.find((t) => t.id === id), ctx(cr, archetype), fills).text;
const libRow = (key, cr) => drawLibraryRow({ cr, dc: 10 + Math.round(cr / 2), pb: 2 + Math.floor(cr / 5), per_hit: Math.max(4, Math.round(cr * 2.2)), sections: {} },
  { archetype: 'brute', name: 'X', shapeKey: key, imposed: [], cr });

describe('the six fixed texts, as the pipeline renders them', () => {
  test.each([[2], [7], [15]])('lure at CR %i moves its target by the most direct route and lets it save again', (cr) => {
    const t = render('lure', cr, 'lurker', { lure_source: 'the lamp' });
    expect(t).not.toMatch(/safest available route/);
    expect(t).toMatch(/moves on its turn toward the creature by the most direct route, trying to get within 5 feet of the creature/);
    expect(t).toMatch(/whenever it takes damage from a source other than the creature, the target repeats the save, ending the effect on itself on a success/);
  });
  test('lure keeps its Reactions clause in the bands that had one', () => {
    expect(render('lure', 15, 'lurker')).toMatch(/While Charmed this way, the target can't take Reactions\./);
    expect(render('lure', 2, 'lurker')).not.toMatch(/can't take Reactions/);
  });
  test('the stock lure row reads the same sentence as the template', () => {
    const tail = (s) => s.slice(s.indexOf('Charmed condition'));
    const seed = LIBRARY_SEEDS.find((s) => s.key === 'lure').text;
    expect(tail(seed)).toBe(tail(TEMPLATES.find((t) => t.id === 'lure').frames['0-2']));
  });
  test.each([[3], [13]])('faultless-tracker at CR %i follows one chosen quarry, not a day of history', (cr) => {
    const t = render('faultless-tracker', cr, 'lurker');
    expect(t).not.toMatch(/within the last 24 hours/);
    expect(t).toMatch(/can choose that creature as its quarry, replacing any earlier one/);
  });
  test.each([[3], [13]])('relentless-pursuit at CR %i keys on a Bloodied creature', (cr) => {
    const t = render('relentless-pursuit', cr, 'brute');
    expect(t).not.toMatch(/within the last 24 hours/);
    expect(t).toMatch(/moving toward a Bloodied creature/);
  });
  test.each([[5], [12]])('the wind-up at CR %i erupts at the end of its next turn, from where the creature is', (cr) => {
    const r = libRow('wind-up', cr)?.row;
    expect(r?.text).toBeDefined();
    expect(r.text).not.toMatch(/after it has moved|at that moment/);
    expect(r.text).toMatch(/At the end of its next turn, the power erupts/);
  });
  test.each([[3], [11]])('interpose at CR %i protects an ally beside it', (cr) => {
    const t = render('interpose', cr, 'defender');
    expect(t).not.toMatch(/that it guards/);
    expect(t).toMatch(/An ally within 5 feet of the creature is hit by an attack roll/);
  });
});

describe('re-keying a tape when only the catalog wording changed', () => {
  const fit = (menu, outside = 'THE IDEA: it sings.') => `A monster's signature ability has been described in plain words. x\n${outside}\nTEMPLATES:\n${menu.join('\n')}\nTHE CLASSIFICATION DECIDES. y`;
  const a = fit(['- lure [Actions]: old lure text', '- herd [Actions]: herd text']);
  test('the same ids in the same order, with only a template\'s wording changed, carries the pick over', () => {
    expect(onlyCatalogTextDiffers(a, fit(['- lure [Actions]: NEW lure text', '- herd [Actions]: herd text']))).toBe(true);
  });
  test('a different set or order of templates is a real miss', () => {
    expect(onlyCatalogTextDiffers(a, fit(['- herd [Actions]: herd text', '- lure [Actions]: old lure text']))).toBe(false);
    expect(onlyCatalogTextDiffers(a, fit(['- lure [Actions]: old lure text']))).toBe(false);
  });
  test('a change outside the template list is a real miss', () => {
    expect(onlyCatalogTextDiffers(a, fit(['- lure [Actions]: NEW lure text', '- herd [Actions]: herd text'], 'THE IDEA: it howls.'))).toBe(false);
  });
  test('a prompt of another call is never carried over', () => {
    expect(onlyCatalogTextDiffers(a, 'You are auditing a D&D monster. TEMPLATES:\n- lure [Actions]: x')).toBe(false);
    expect(fitMenuOf(a).ids).toEqual(['lure', 'herd']);
  });
});

describe('re-keying also carries the sort and the catch-up call (work order of 2 December)', () => {
  const OLD = '*Wisdom Saving Throw:* DC 15, one creature within 60 feet. *Failure:* it must move toward the lady by the safest available route on its turn.';
  const NEW = '*Wisdom Saving Throw:* DC 15, one creature within 60 feet. *Failure:* the target moves on its turn toward the lady by the most direct route.';
  const sortP = ({ text = OLD, name = "Beloved's Face", requests = ['drowning', 'turns to mist when hurt'], extra = [] } = {}) => buildSortPrompt({
    name: 'Lady in the Reeds', cr: 5, typed: 'a river spirit. drowning. turns to mist when hurt.',
    rows: [{ sec: 'Actions', name: 'Reaching Reed', text: '*Melee Attack Roll:* +6, reach 10 ft.' }, { sec: 'Actions', name, text }, ...extra], requests });
  const repairP = ({ text = OLD, name = "Beloved's Face" } = {}) => buildRepairPrompt({
    name: 'Lady in the Reeds', inline: 'the lady', clauses: [{ text: 'drowning' }], cr: 5, sheet: `Actions / Reaching Reed: *Melee Attack Roll:* +6, reach 10 ft.\nActions / ${name}: ${text}` });
  test("a sort prompt whose only difference is a row's wording is carried", () => {
    expect(familyOf(sortP())).toBe('sort');
    expect(onlyCatalogTextDiffers(sortP(), sortP({ text: NEW }))).toBe(true);
  });
  test("a catch-up prompt whose only difference is a row's wording is carried", () => {
    expect(familyOf(repairP())).toBe('repair');
    expect(onlyCatalogTextDiffers(repairP(), repairP({ text: NEW }))).toBe(true);
  });
  test('a different row name, a different request or an extra row is a real miss', () => {
    expect(onlyCatalogTextDiffers(sortP(), sortP({ text: NEW, name: 'Siren Call' }))).toBe(false);
    expect(onlyCatalogTextDiffers(sortP(), sortP({ text: NEW, requests: ['drowning', 'charm'] }))).toBe(false);
    expect(onlyCatalogTextDiffers(sortP(), sortP({ extra: [{ sec: 'Traits', name: 'Mist Form', text: 'x' }] }))).toBe(false);
    expect(onlyCatalogTextDiffers(repairP(), repairP({ text: NEW, name: 'Siren Call' }))).toBe(false);
  });
  test('a reworded row together with a row added at the very end is a real miss', () => {
    const old = repairP(); const nu = `${repairP({ text: NEW })}\nTraits / Mist Form: x`;
    expect(onlyCatalogTextDiffers(old, nu)).toBe(false);
  });
  test('the same prompt is not "carried": nothing differs', () => {
    expect(onlyCatalogTextDiffers(sortP(), sortP())).toBe(false);
  });
  test('an audit prompt is never carried, whatever differs', () => {
    const audit = (t) => `You are auditing a D&D 2024-format monster statblock for MECHANICAL defects.\n- Beloved's Face [Actions]: ${t}`;
    expect(familyOf(audit(OLD))).toBe('audit');
    expect(onlyCatalogTextDiffers(audit(OLD), audit(NEW))).toBe(false);
  });
});

describe('re-keying also carries the pick (work order of 3 December)', () => {
  const LURE_OLD = '- lure [Actions]: *Wisdom Saving Throw:* DC {dc}, one creature … by the safest available route on its turn.';
  const LURE_NEW = '- lure [Actions]: *Wisdom Saving Throw:* DC {dc}, one creature … by the most direct route, trying to get within 5 feet.';
  const pickP = ({ lure = LURE_OLD, more = [] } = {}) => buildPickPrompt({ name: 'Lady in the Reeds', cr: 5, type: 'Fey', typed: 'lures people into the water',
    rows: [{ sec: 'Actions', name: 'Reaching Reed', text: '*Melee Attack Roll:* +6, reach 10 ft.' }], requests: ['lures people into the water'],
    menuLines: ['- blink [Bonus Actions, Recharge 4-6]: The creature teleports up to 60 feet.', lure, ...more] });
  test("a pick prompt whose only difference is a template's wording is carried", () => {
    expect(familyOf(pickP())).toBe('pick');
    expect(onlyCatalogTextDiffers(pickP(), pickP({ lure: LURE_NEW }))).toBe(true);
  });
  test('a template added to or swapped in the pick list is a real miss', () => {
    expect(onlyCatalogTextDiffers(pickP({ more: ['- disarm [Actions]: x'] }), pickP({ lure: LURE_NEW, more: ['- disarm [Actions]: x'] }))).toBe(true); // control: same list
    expect(onlyCatalogTextDiffers(pickP(), pickP({ lure: LURE_NEW, more: ['- disarm [Actions]: x'] }))).toBe(false); // added
    expect(onlyCatalogTextDiffers(pickP(), pickP({ lure: '- herd [Actions]: x' }))).toBe(false); // swapped
  });
});
