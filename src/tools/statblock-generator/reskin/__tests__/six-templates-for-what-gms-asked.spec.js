/**
 * SIX MORE TEMPLATES FOR WHAT GMS ASKED (work order of 9 December, Part 2,
 * plans/HANDOFF-the-catalog-before-the-catch-up-writer-2026-12-09.md).
 *
 * Probed against every recorded pick prompt of both forties (PROBE-templates-2026-12-09.md): none
 * was called exact for a request it was not written for. Offered to the pick call alone, as the four
 * of 5 December.
 */
import { generateReskin } from '../generate.mjs';
import { TEMPLATE_BY_ID, renderTemplate, templatesFor } from '../templates.mjs';
import { pickDonor, scaleDonor } from '../scale.mjs';

const SIX = ['turn-of-fate', 'mist-form', 'light-fingers', 'drowning-grip', 'siege-monster', 'bloodlust'];
const scaledAt = (cr, style = null) => scaleDonor(pickDonor(cr, style, 'brute'), cr, { mechanics: [] });
const rendered = (id, cr) => renderTemplate(TEMPLATE_BY_ID.get(id), { scaled: scaledAt(cr), cr, archetype: 'brute', sections: {}, meleeName: 'Claw', concept: '' }, {});
const ids = (o) => templatesFor(o).map((t) => t.id);
const claw = { name: 'Claw', text: '*Melee Attack Roll:* +6, reach 5 ft. 8 (1d8 + 4) Slashing damage.' };
const tendril = { name: 'Tendril', text: '*Melee Attack Roll:* +6, reach 5 ft. 8 (1d8 + 4) Piercing damage, and the target has the Grappled condition (escape DC 14).', imposes: 'Grappled' };
const bolt = { name: 'Bolt', text: '*Ranged Attack Roll:* +6, range 60 ft. 7 (2d6) Fire damage.' };
const pick = (sections) => ids({ archetype: 'brute', cr: 5, sections, gmAsked: true, includePickOnly: true });

describe('the six templates', () => {
  test('each renders, at a low band and a high band, in its section', () => {
    for (const cr of [2, 17]) {
      expect(rendered('turn-of-fate', cr)).toMatchObject({ section: 'Reactions', text: '*Trigger:* A creature the creature can see hits it with an attack roll. *Response:* The attacker rerolls the attack roll and must use the new roll.' });
      expect(rendered('mist-form', cr)).toMatchObject({ section: 'Reactions', gate: '2/Day' });
      expect(rendered('mist-form', cr).text).toMatch(/becomes a cloud of mist until the start of its next turn\..*can't pass through liquid\. It has Resistance to all damage\.$/);
      expect(rendered('light-fingers', cr)).toMatchObject({ section: 'Traits' });
      expect(rendered('drowning-grip', cr).text).toBe('A creature Grappled by the creature is suffocating unless it can breathe water.');
      expect(rendered('siege-monster', cr).text).toBe('The creature deals double damage to objects and structures.');
      expect(rendered('bloodlust', cr).text).toBe('When the creature reduces a creature to 0 Hit Points with a melee attack on its turn, it can make one Claw attack as a Bonus Action.');
    }
  });
  test("the mist form is print's own sentences (the Vampire's Shape-Shift), less the Vampire's sunlight weakness", () => {
    const t = rendered('mist-form', 5).text;
    for (const s of ["can't take any actions, speak, or manipulate objects", "can enter an enemy's space and stop there", "if air can pass through a space, the mist can do so, but it can't pass through liquid", 'Resistance to all damage']) expect(t).toContain(s);
    expect(t).not.toMatch(/sunlight/);
  });
});

describe('offered to the pick alone', () => {
  test("all six are in the pick's list on a sheet that grapples in melee, and in no ordinary seat's list", () => {
    expect(pick({ Actions: [claw, tendril] })).toEqual(expect.arrayContaining(SIX));
    for (const gmAsked of [false, true]) for (const section of [null, 'action', 'bonus_action', 'reaction', 'rider', 'trait']) {
      expect(ids({ archetype: 'brute', cr: 5, sections: { Actions: [claw, tendril] }, gmAsked, section, trigger: null }).filter((x) => SIX.includes(x))).toEqual([]);
    }
  });
  test('they carry no key words', () => { for (const id of SIX) expect(TEMPLATE_BY_ID.get(id).keys).toEqual([]); });
  test('the steal and the attack on a kill need a melee attack; the drowning grip needs an attack that grapples', () => {
    const ranged = pick({ Actions: [bolt] });
    expect(ranged).not.toContain('light-fingers'); expect(ranged).not.toContain('bloodlust');
    expect(pick({ Actions: [claw] })).not.toContain('drowning-grip');
    expect(pick({ Actions: [claw, tendril] })).toContain('drowning-grip');
    expect(pick({ Actions: [bolt] })).toContain('siege-monster'); // a trait about objects needs no attack of a kind
  });
});

// A generation with a stubbed model, as the pick's own tests build one.
const PICK_HEAD = 'A game master typed a monster. The numbered requests below are things they typed';
const FIT_HEAD = "A monster's signature ability has been described in plain words";
const keysOf = (p, field) => { const i = p.indexOf(`"${field}": {`); if (i < 0) return []; return [...p.slice(i + field.length + 5, p.indexOf('}', i)).matchAll(/"([^"]+)":\s*"</g)].map((m) => m[1]); };
const EMPTY = { attacks: [], saves: [], traits: [], strikes: [], riders: [], auras: [], reactions: [], crossRef: null, unplaced: [] };
const menuIds = (p) => [...p.matchAll(/^- ([a-z0-9:-]+) \[/gm)].map((m) => m[1]);
const build = async ({ requests, template, style = null, cr = 5 }) => {
  const concept = `a beast that ${requests.join(' and ')}`;
  let cached = null; const asked = { pick: [] };
  const sheet = await generateReskin({
    mechanics: [], archetype: 'brute', ...(style ? { style } : {}), concept, userConcept: concept, cr, fixedName: 'Beast',
    path: { path: 'homebrew', print_body: null, relation: null, class: null },
  }, async (p0) => {
    const p = typeof p0 === 'string' ? p0 : JSON.stringify(p0);
    if (p.startsWith(PICK_HEAD)) { asked.pick.push(p); return JSON.stringify({ picks: [{ request: 1, template, fit: 'exact' }] }); }
    if (p.startsWith('A game master typed a monster and the sheet')) return JSON.stringify({ sorted: [] });
    if (p.startsWith('You are repairing the ABILITIES')) return JSON.stringify(EMPTY);
    if (/"hold_shape": \{"shape"/.test(p)) return JSON.stringify({ shoots: { yes: false, because: '' }, is_a_swarm: { yes: false, because: '' }, hold_shape: { shape: style === 'grappler' ? 'grip' : 'none', because: '' }, casts: { yes: false, because: '' } });
    if (p.startsWith('You are inventing the SIGNATURE ability')) return JSON.stringify({ action: { idea: 'It cuts a ring of silver light around itself.', section: 'action', trigger: 'save', effect: 'damage', family: 'brute' }, trait: { idea: 'Its hide is thick and hard to cut through.', section: 'trait', trigger: 'always', effect: 'defense', family: 'brute' } });
    if (p.startsWith(FIT_HEAD)) { const m = menuIds(p); return JSON.stringify(m.length === 1 && m[0] === template ? { template, because: 'the request', asked: '', name: 'Asked Row' } : { template: null, declined_because: 'no_fit', closest: null, missing: 'nothing offered' }); }
    if (p.startsWith('You are writing ONE ability')) return JSON.stringify(EMPTY);
    const rk = keysOf(p, 'renames');
    if (rk.length || !cached) {
      cached = JSON.stringify({ name: 'Beast', type: 'Monstrosity', size: 'Large', alignment: 'Unaligned', senses: '', languages: '',
        renames: Object.fromEntries(rk.map((k, i) => [k, /Melee Attack/.test(k) ? 'Claw' : `Named Row${i}`])), damage_types: { Claw: 'Slashing' },
        conditions: { condition_minor: 'Prone' }, melee_rider: 'none', wildcard: '', lacks: [],
        clauses: requests.map((text) => ({ text, kind: 'mechanical', when: 'unsaid', how_often: 'unsaid', shape: 'unsaid', mechanic: 'unsaid' })) });
    }
    return cached;
  });
  return { sheet, asked };
};
const rows = (m) => Object.entries(m.sections ?? {}).flatMap(([sec, es]) => es.map((e) => ({ sec, ...e })));

describe('through the pipeline', () => {
  test('a picked Turn of Fate lands as a reaction and binds its request', async () => {
    const REQ = 'can reroll one attack against her per round';
    const { sheet } = await build({ requests: [REQ, 'is very old'], template: 'turn-of-fate' });
    const row = rows(sheet).find((e) => /The attacker rerolls the attack roll and must use the new roll/.test(e.text ?? ''));
    expect(row).toBeTruthy();
    expect(row.sec).toBe('Reactions');
    expect(sheet.generation.ledger.find((e) => e.clause === REQ)).toMatchObject({ status: 'answered', boundBy: 'pick' });
  }, 30000);
  test('a picked Mist Form lands with its daily limit in its name', async () => {
    const REQ = 'turns to mist when hurt';
    const { sheet } = await build({ requests: [REQ, 'is very old'], template: 'mist-form' });
    const row = rows(sheet).find((e) => /becomes a cloud of mist/.test(e.text ?? ''));
    expect(row).toBeTruthy();
    expect(row.name).toMatch(/\(2\/Day\)$/);
  }, 30000);
});
