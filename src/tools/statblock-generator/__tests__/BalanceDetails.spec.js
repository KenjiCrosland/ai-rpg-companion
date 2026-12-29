/**
 * THE FULL CHECK AS A TABLE (3 December, plans/HANDOFF-edit-mode-round-two-2026-12-03.md, test category 2). Each row
 * carries its stat's value, typical and verdict from the one result; inside, outside, beyond the books, none on the
 * sheet and unreadable each come through. Values and verdicts only; the wording is reviewed by hand.
 */
import { mount } from '@vue/test-utils';
import monsters from '@/data/srd52-monsters.json';
import BalanceDetails from '../components/BalanceDetails.vue';
import { balanceCheck } from '../format-2024/balance-check.mjs';
import { sheetFromSrd } from '@/tools/statblock-maker/templates/srd-pick.mjs';


const print2024 = (Array.isArray(monsters) ? monsters : (monsters.monsters ?? Object.values(monsters))).filter((m) => m.sections);
const veteran = print2024.find((m) => m.name === 'Gladiator'); // 2024 CR 5: attacks, no save DC
const mage = print2024.find((m) => m.name === 'Mage'); // a caster with a save DC
const axeBeak = print2024.find((m) => m.name === 'Axe Beak'); // a beast with no saving throw: its save DC is none
const rowsOf = (w) => Object.fromEntries(['hp', 'ac', 'atk', 'dc', 'dpr'].map((k) => {
  const tr = w.find(`[data-testid="check-${k}"]`);
  const [valueTd, typicalTd] = tr.findAll('td');
  const shown = valueTd.text();
  const typicalShown = typicalTd.find('button').exists() ? typicalTd.find('button').text() : typicalTd.text(); // the number, not its tooltip
  return [k, { value: tr.attributes('data-value'), typical: tr.attributes('data-typical'), verdict: tr.find('[data-verdict]').attributes('data-verdict'), shown, typicalShown }];
}));
// the numbers as the page prints them: a bonus with its sign, the rest whole; a stat the sheet lacks is a dash
const printed = (s, v) => (v == null ? '—' : s.key === 'atk' ? `+${v}` : String(Math.round(v)));
const expected = (r) => Object.fromEntries(r.stats.map((s) => [s.key, {
  value: String(s.value ?? ''), typical: String(s.band?.typical ?? ''), verdict: s.verdict,
  shown: s.verdict === 'none' ? '—' : printed(s, s.value), typicalShown: printed(s, s.band?.typical),
}]));

describe('2. the table carries the result', () => {
  test.each([
    ['a published monster as printed', () => veteran],
    ['hit points outside the band', () => ({ ...veteran, hp: Math.round(veteran.hp * 0.6) })],
    ['hit points beyond the books', () => ({ ...veteran, hp: 10 })],
    ['a caster with a save DC', () => mage],
    ['a beast with no saving throw', () => axeBeak],
  ])('%s: every row shows the result\'s value, typical and verdict', (label, sheet) => {
    const r = balanceCheck(sheet(), { edition: '2024' });
    for (const narrow of [false, true]) {
      const w = mount(BalanceDetails, { props: { result: r, narrow } });
      expect(rowsOf(w)).toEqual(expected(r));
    }
  });
  test('the verdicts the table must show are all reached by these sheets: inside, outside, beyond the books, none on the sheet', () => {
    const seen = new Set();
    for (const s of [veteran, { ...veteran, hp: Math.round(veteran.hp * 0.6) }, { ...veteran, hp: 10 }, mage, axeBeak]) for (const st of balanceCheck(s, { edition: '2024' }).stats) seen.add(st.verdict);
    expect([...seen].filter((v) => ['in', 'below', 'far-below', 'none'].includes(v)).sort()).toEqual(['below', 'far-below', 'in', 'none']);
  });
  test('a sheet whose CR cannot be read: no verdicts, every row unknown, and the table still renders', () => {
    const r = balanceCheck({ ...veteran, cr: 'banana', cr_str: 'banana' }, { edition: '2024' });
    const w = mount(BalanceDetails, { props: { result: r } });
    expect(w.find('[data-testid="check-badges"]').exists()).toBe(false);
    expect(Object.values(rowsOf(w)).map((x) => x.verdict)).toEqual(r.stats.map((s) => s.verdict));
    expect(r.stats.every((s) => s.verdict === 'unknown' || s.verdict === 'none')).toBe(true);
  });
  test('the verdict tiles carry the result\'s levels, and an arithmetic error shows above the table', () => {
    const r = balanceCheck({ ...veteran, hp: 10 }, { edition: '2024' });
    const w = mount(BalanceDetails, { props: { result: r } });
    for (const k of ['overall', 'defense', 'offense']) expect(w.find(`[data-testid="badge-${k}"]`).attributes('data-level')).toBe(r.badges[k]?.level ?? 'unknown');
    const facts = w.findAll('[data-testid="check-arithmetic"]');
    expect(facts).toHaveLength(r.arithmetic.length);
    expect(r.arithmetic.length).toBeGreaterThan(0);
    const html = w.html();
    expect(html.indexOf('data-testid="check-arithmetic"')).toBeLessThan(html.indexOf('data-testid="check-hp"'));
  });
});

// THE LEFT-OUT LINE AND THE TILES' TOOLTIPS, RENDERED (the upcast order's F3, 27 December; their words are the check's own)
describe('what the check leaves out, on the panel', () => {
  // the 2014 Unicorn as a 2024-shaped sheet would not do: a 2024 sheet with a row that deals damage no read counts
  const emu = { name: 'Emu', cr: 12, hp: 142, ac: 14, immunities: 'Fire, Radiant', stats: { STR: 19, DEX: 12, CON: 18, INT: 10, WIS: 15, CHA: 18 }, sections: {
    Actions: [{ name: 'Beak', text: '*Melee Attack Roll:* +8, reach 5 ft. *Hit:* 11 (2d6 + 4) Piercing damage.' }],
    'Bonus Actions': [{ name: 'Wing Flap', text: 'Each creature of the emu\'s choice within 10 feet must make a DC 16 Strength saving throw. On a failed save, a creature takes 11 (2d10) thunder damage.' }],
    Reactions: [{ name: 'Flare', text: 'The emu adds 2 to its AC against one attack.' }],
  } };
  test('wide: the damage row carries the left-out line in the check\'s words; the tiles carry what each side does not weigh', async () => {
    const { damageLeftOutText, defenseLeavesOutText, OFFENSE_LEAVES_OUT } = await import('../components/balance-words.mjs');
    const r = balanceCheck(emu, { edition: '2024' });
    const w = mount(BalanceDetails, { props: { result: r } });
    const line = w.find('[data-testid="damage-left-out"]');
    expect(line.text()).toBe(damageLeftOutText(r.stats.find((s) => s.key === 'dpr')));
    expect(line.text()).toMatch(/^Not counted: Wing Flap\./);
    expect(w.find('[data-testid="defense-leaves-out"]').attributes('data-tip')).toBe(defenseLeavesOutText(r.defenseLeftOut));
    expect(w.find('[data-testid="defense-leaves-out"]').attributes('data-tip')).toMatch(/immunities \(Fire, Radiant\) and reactions \(Flare\)/);
    expect(w.find('[data-testid="offense-leaves-out"]').attributes('data-tip')).toBe(OFFENSE_LEAVES_OUT);
  });
  test('narrow: the line is a count, the names in its tooltip', () => {
    const r = balanceCheck(emu, { edition: '2024' });
    const w = mount(BalanceDetails, { props: { result: r, narrow: true } });
    const line = w.find('[data-testid="damage-left-out"]');
    expect(line.find('button').text()).toBe('1 row not counted');
    expect(line.attributes('data-text')).toMatch(/^Not counted: Wing Flap\./);
  });
  test('a sheet with nothing left out shows no line', () => {
    const r = balanceCheck(axeBeak, { edition: '2024' });
    expect(mount(BalanceDetails, { props: { result: r } }).find('[data-testid="damage-left-out"]').exists()).toBe(false);
  });
});

describe('where typical came from, when it is a formula (Kenji, 28 December: "I don\'t see a link to the formula")', () => {
  // the 2014 Tarrasque, the sheet in Kenji's screenshot: CR 30 has one SRD monster, so the business card's formula, and a
  // 2014 sheet's hit points use the 2024 card's (the note that had run into the sentence before it)
  const w = mount(BalanceDetails, { props: { result: balanceCheck(sheetFromSrd('Tarrasque', '2014'), { edition: '2014' }) } });
  const line = w.find('[data-testid="check-source"]');
  test('the word "formula" is a link to the card it is from, with no click on "How we arrived"', () => {
    const a = line.find('[data-testid="check-formula-link"]');
    expect(a.text()).toBe('formula');
    expect(a.attributes('href')).toBe('https://www.blogofholding.com/?p=7338');
    expect(a.attributes('title')).toBe("Blog of Holding's 5e Monster Manual on a Business Card");
  });
  test('the hit-point note links the 2024 card it names (Kenji: "I don\'t see the link here for 2024 version?")', () => {
    const a = line.find('[data-testid="check-hp-card-link"]');
    expect(a.text()).toBe("2024 card's formula");
    expect(a.attributes('href')).toBe('https://www.blogofholding.com/?p=8469');
  });
  test('its sentences are set apart: "…use a formula. Hit points use…"', () => {
    const text = line.text().replace(/\s+/g, ' ');
    expect(text).toContain('so these values use a formula. Hit points use the 2024 card');
    expect(text).not.toContain('formula.Hit');
  });
  test('a CR with enough SRD monsters names no formula and has no link', () => {
    const v = mount(BalanceDetails, { props: { result: balanceCheck(JSON.parse(JSON.stringify(veteran)), { edition: '2024' }) } });
    expect(v.find('[data-testid="check-formula-link"]').exists()).toBe(false);
    expect(v.find('[data-testid="check-source"]').text()).toContain('monsters at CR 5.');
    expect(v.find('[data-testid="check-source"]').text()).not.toContain('formula');
  });
});
