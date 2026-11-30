/**
 * FOUR TEMPLATES FOR WHAT GMS ASKED (plans/HANDOFF-four-templates-for-what-gms-asked-2026-12-05.md).
 *
 * "reaction to parry", "slows on hit", "2d6 poison at start of turn" and "heals when he kills" had no
 * catalog template, so each was answered freehand, where a row is a mismatch about a quarter of the
 * time. Three of the four are print's own words (Parry, the Frost Giant's slowing bow, the Shambling
 * Mound's crushing engulf); the fourth is written in print's idiom. They are offered to the pick call
 * alone: never as an unasked row on an ordinary seat's list.
 */
import { generateReskin, riderLandingOn } from '../generate.mjs';
import { TEMPLATE_BY_ID, renderTemplate, templatesFor } from '../templates.mjs';
import { pickDonor, scaleDonor } from '../scale.mjs';

const FOUR = ['parry', 'slowing-strike', 'crushing-hold', 'kill-mend'];
const scaledAt = (cr, style = null) => scaleDonor(pickDonor(cr, style, 'brute'), cr, { mechanics: [] });
const render = (id, cr) => renderTemplate(TEMPLATE_BY_ID.get(id), { scaled: scaledAt(cr), cr, archetype: 'brute', sections: {}, meleeName: 'Claw', concept: '' }, {})?.text ?? null;
const ids = (o) => templatesFor(o).map((t) => t.id);
const claw = { name: 'Claw', text: '*Melee Attack Roll:* +6, reach 5 ft. 8 (1d8 + 4) Slashing damage.' };
const tendril = { name: 'Tendril', text: '*Melee Attack Roll:* +6, reach 5 ft. 8 (1d8 + 4) Piercing damage, and the target has the Grappled condition (escape DC 14).', imposes: 'Grappled' };

describe('the four templates', () => {
  test('each renders its sentence at a low band and a high band', () => {
    for (const cr of [2, 17]) {
      expect(render('parry', cr)).toMatch(/^\*Trigger:\* The creature is hit by a melee attack roll while holding a weapon\. \*Response:\* The creature adds \d to its AC against that attack, possibly causing it to miss\.$/);
      expect(render('slowing-strike', cr)).toBe('If the target is a creature, its Speed decreases by 10 feet until the end of its next turn.');
      expect(render('crushing-hold', cr)).toMatch(/^Until the grapple ends, the target takes \d+ \(\d+d\d+\) \w+ damage at the start of each of its turns\.$/);
      expect(render('kill-mend', cr)).toMatch(/^When the creature reduces a creature to 0 Hit Points, the creature regains \d+ \(\d+d\d+\) Hit Points\.$/);
    }
  });
  test("Parry adds the proficiency bonus, as print's seven Parries do", () => {
    expect(render('parry', 3)).toMatch(/adds 2 to its AC/);
    expect(render('parry', 12)).toMatch(/adds 4 to its AC/);
  });
  test('the crushing hold deals half a hit each turn, near print (10 at CR 2 and CR 5)', () => {
    const avg = (cr) => Number(/takes (\d+) \(/.exec(render('crushing-hold', cr))[1]);
    expect(avg(5)).toBeGreaterThanOrEqual(7); expect(avg(5)).toBeLessThanOrEqual(13);
    expect(avg(2)).toBeLessThanOrEqual(10);
  });
});

describe('offered to the pick alone', () => {
  const sheet = { Actions: [claw, tendril] };
  test("all four are in the pick's list, and in no ordinary seat's list, asked or not", () => {
    expect(ids({ archetype: 'brute', cr: 5, sections: sheet, gmAsked: true, includePickOnly: true })).toEqual(expect.arrayContaining(FOUR));
    for (const gmAsked of [false, true]) for (const section of [null, 'action', 'bonus_action', 'reaction', 'rider', 'trait']) {
      const got = ids({ archetype: 'brute', cr: 5, sections: sheet, gmAsked, section, trigger: null });
      expect(got.filter((x) => FOUR.includes(x))).toEqual([]);
    }
  });
  test('they carry no key words, so they add no verb to the invent prompt (the concept-verbs line reads key words)', () => {
    for (const id of FOUR) expect(TEMPLATE_BY_ID.get(id).keys).toEqual([]);
  });
  test('parry is not offered beside a row already named Parry, or with no melee attack to parry with', () => {
    const pick = (sections) => ids({ archetype: 'brute', cr: 5, sections, gmAsked: true, includePickOnly: true });
    expect(pick({ Actions: [claw] })).toContain('parry');
    expect(pick({ Actions: [claw], Reactions: [{ name: 'Parry', text: '*Trigger:* …' }] })).not.toContain('parry');
    expect(pick({ Actions: [{ name: 'Bolt', text: '*Ranged Attack Roll:* +6, range 60 ft. 7 (2d6) Fire damage.' }] })).not.toContain('parry');
  });
  test('the crushing hold is offered only where an attack row grapples', () => {
    const pick = (sections) => ids({ archetype: 'brute', cr: 5, sections, gmAsked: true, includePickOnly: true });
    expect(pick({ Actions: [claw] })).not.toContain('crushing-hold');
    expect(pick({ Actions: [claw, tendril] })).toContain('crushing-hold');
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

describe('the rider weld', () => {
  const rider = (id) => ({ template: id, section: 'Rider', host: 'melee', row: { text: TEMPLATE_BY_ID.get(id).frames['3-5'] } });
  test('a crushing hold rides the attack that grapples, even when another melee attack comes first', () => {
    const got = riderLandingOn(rider('crushing-hold'), { sections: { Actions: [claw, tendril] } });
    expect(got.host?.name).toBe('Tendril');
    expect(riderLandingOn(rider('crushing-hold'), { sections: { Actions: [claw] } }).host).toBeFalsy(); // nothing grapples: nothing to ride
    expect(riderLandingOn(rider('slowing-strike'), { sections: { Actions: [claw, tendril] } }).host?.name).toBe('Claw'); // any other rider: the first melee row, as before
  });
  test('a slow does not count as moving its target; a pull still does', () => {
    const repeated = { ...claw, attacksPerRound: 2 };
    expect(riderLandingOn(rider('slowing-strike'), { sections: { Actions: [repeated] } }).pushOnHold).toBe(false);
    expect(riderLandingOn({ ...rider('hook-rider'), row: { text: 'If the target is a Large or smaller creature, it is pulled up to 10 feet straight toward the creature.' } }, { sections: { Actions: [repeated] } }).pushOnHold).toBe(true);
  });
});

describe('through the pipeline', () => {
  test('a picked slowing strike rides an attack the Multiattack repeats, and binds its request', async () => {
    const REQ = 'slows whatever it bites';
    const { sheet } = await build({ requests: [REQ, 'is very old'], template: 'slowing-strike' });
    const host = rows(sheet).find((e) => /its Speed decreases by 10 feet until the end of its next turn/.test(e.text ?? ''));
    expect(host).toBeTruthy();
    expect(Number(host.attacksPerRound ?? 1)).toBeGreaterThanOrEqual(2); // the row the weld's push-or-pull check would have refused
    expect(sheet.generation.ledger.find((e) => e.clause === REQ)).toMatchObject({ status: 'answered', boundBy: 'pick', row: String(host.name).replace(/ \(.*\)$/, '') });
  });
  test('a picked crushing hold rides the row that grapples, not the first melee row', async () => {
    const REQ = 'crushes whatever it holds every turn';
    const { sheet } = await build({ requests: [REQ, 'is very old'], template: 'crushing-hold', style: 'grappler' });
    const host = rows(sheet).find((e) => /Until the grapple ends, the target takes/.test(e.text ?? ''));
    expect(host).toBeTruthy();
    expect([].concat(host.imposes ?? [])).toContain('Grappled');
    expect(sheet.generation.ledger.find((e) => e.clause === REQ)).toMatchObject({ status: 'answered', boundBy: 'pick' });
  });
});
