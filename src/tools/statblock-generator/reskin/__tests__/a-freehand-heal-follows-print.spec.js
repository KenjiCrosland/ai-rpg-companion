/**
 * A FREEHAND ROW HEALS ITS MONSTER ONLY THE WAYS PRINT DOES (work order of 6 December,
 * plans/HANDOFF-freehand-heals-follow-print-2026-12-06.md).
 *
 * The owner found two traits in his own use, both written freehand:
 *
 *   Crown of Embers — "Whenever a creature within 30 feet of the pumpkin king takes Fire damage, the
 *   pumpkin king regains 17 (5d6) Hit Points."
 *   Reeling Blades — "Whenever the knife ball deals Slashing damage with Blades on its turn, the knife
 *   ball regains 9 (2d8) Hit Points."
 *
 * Print heals a monster three ways in 329 blocks: at the start of its own turn, when it takes one named
 * damage type, or by something it spends on one target. The two writers (the one-row writer and the
 * catch-up call) share one set of forms and one parser, so the question is asked on both forms and
 * validated in one place: the call says WHEN its row heals (`heal_when`), and the engine refuses
 * "other", and a row whose own text heals while the answer is missing or "none" (the owner's D1).
 *
 * The known-bad case is replayed from the recording, not paraphrased: the catch-up call's own answer
 * for the fire spirit, which shipped the Crown of Embers rule on 11 of 11 sheets
 * (scripts/smoke-evidence/MEASURE-freehand-heals-2026-12-06.md).
 *
 * Also here, the two small things from the four-templates round: the heal on a kill is sized at half a
 * hit, and a picked row is not marked "mismatch" by the timing reader.
 */
import fs from 'node:fs';
import path from 'node:path';
import { parseAuthorResponse, buildSeatPrompt, buildRepairPrompt, HEAL_WHEN, HEAL_WHEN_SLOT, HEAL_WHEN_LINE } from '../author.mjs';
import { generateReskin, renameKeysOf, buildLedger } from '../generate.mjs';
import { TEMPLATE_BY_ID, renderTemplate } from '../templates.mjs';
import { pickDonor, scaleDonor } from '../scale.mjs';

const OTHER_WHY = /no printed monster heals on \(0 of 329\) — print heals a monster at the start of its own turn, when it takes one named damage type, or when a creature dies/;
const UNSAID_WHY = /gives the creature Hit Points back and the answer does not say when/;
const parse = (o) => parseAuthorResponse(JSON.stringify({ attacks: [], saves: [], traits: [], reactions: [], answered: [], unplaced: [], ...o }), {});
const why = (p, name) => p.refused.find((r) => r.name === name)?.why ?? null;

// THE CATCH-UP CALL'S RECORDED ANSWER FOR THE FIRE SPIRIT, read out of the recording's envelope
const REC = path.resolve(__dirname, 'fixtures/recordings/heal-twelve-2026-12-06/08-cinderwisp.json');
const recordedFireSpirit = () => {
  const r = JSON.parse(fs.readFileSync(REC, 'utf8'));
  const call = r.calls.find((c) => c.prompt.startsWith('You are repairing') && /Kindled Hunger/.test(c.response));
  let body = call.response; try { body = JSON.parse(body).choices[0].message.content; } catch { /* a bare answer */ }
  return JSON.parse(/\{[\s\S]*\}/.exec(body)[0]);
};

describe('both writers are asked when their row heals', () => {
  const sheet = 'ACTIONS\n- Claw: Melee Attack Roll: +5, reach 5 ft. 7 (1d8 + 3) Slashing damage.';
  const prompts = {
    'the one-row writer': buildSeatPrompt({ name: 'Cinderwisp', inline: 'the cinderwisp', cr: 5, sheet, idea: { idea: 'feeds on fire' }, kind: 'a trait' }),
    'the catch-up call': buildRepairPrompt({ name: 'Cinderwisp', inline: 'the cinderwisp', cr: 5, sheet, clauses: ['heals whenever anything burns nearby'] }),
  };
  test.each(Object.keys(prompts))('%s: the trait form and the reaction form each carry the field, and the bullet says what it means', (k) => {
    const p = prompts[k];
    expect(p.split(HEAL_WHEN_SLOT).length - 1).toBe(2);          // in both forms, beside "heals"
    expect(p).toMatch(/- trait \([^\n]*"heal_when": one of none\/its_turn\/damage_it_takes\/a_death\/other/);
    expect(p).toMatch(/- reaction: [^\n]*"heal_when": one of none\/its_turn\/damage_it_takes\/a_death\/other/);
    expect(p.split(HEAL_WHEN_LINE).length - 1).toBe(1);
    expect(p.indexOf(HEAL_WHEN_LINE)).toBeGreaterThan(p.indexOf('- "heals" ON A TRAIT OR REACTION:'));
  });
  test('the five answers are the ones the bullet offers', () => {
    for (const v of HEAL_WHEN) expect(HEAL_WHEN_LINE).toContain(`"${v}"`);
  });
});

describe("the fire spirit's recorded row is refused", () => {
  test('the recording holds the row the owner reported, as the catch-up call wrote it', () => {
    const t = recordedFireSpirit().traits.find((x) => x.name === 'Kindled Hunger');
    expect(`${t.trigger} ${t.effect}`).toMatch(/within 30 feet of the cinderwisp takes Fire damage[\s\S]*regains \{dmg\} Hit Points/);
    expect(t.heal_when).toBeUndefined();                            // recorded before the question existed
  });

  test('answered "other", it is refused, and the reason names the ways print heals', () => {
    const a = recordedFireSpirit();
    a.traits = a.traits.map((t) => (t.name === 'Kindled Hunger' ? { ...t, heal_when: 'other' } : t));
    const p = parseAuthorResponse(JSON.stringify(a), {});
    expect(p.traits.map((t) => t.name)).not.toContain('Kindled Hunger');
    expect(why(p, 'Kindled Hunger')).toMatch(OTHER_WHY);
  });

  test('left unanswered, as it was recorded, it is refused for not saying when (the owner\'s D1)', () => {
    const p = parseAuthorResponse(JSON.stringify(recordedFireSpirit()), {});
    expect(p.traits.map((t) => t.name)).not.toContain('Kindled Hunger');
    expect(why(p, 'Kindled Hunger')).toMatch(UNSAID_WHY);
  });

  // REVERSED ON 7 DECEMBER. This test said an explicit "none" on a row whose text heals is refused
  // like a missing answer. On the forties that refusal was wrong three times in three (an ally heal
  // the GM typed among them; a-heal-answer-none-stands.spec.js), and a wrong "none" on a real
  // self-heal had been seen 0 times in about 60 rows. An explicit answer now stands; the text reader
  // checks only a missing one. So the fire spirit's row, if its writer lied with "none", ships —
  // the bet this order makes, and the heal twelve is where it is watched.
  test('answered "none", it is not refused for the heal question: an explicit answer stands', () => {
    const a = recordedFireSpirit();
    a.traits = a.traits.map((t) => (t.name === 'Kindled Hunger' ? { ...t, heal_when: 'none' } : t));
    expect(why(parseAuthorResponse(JSON.stringify(a), {}), 'Kindled Hunger') ?? '').not.toMatch(UNSAID_WHY);
  });
});

describe("the owner's two rows, written as a writer's answer", () => {
  const crown = { clause: 'a crown of embers that feeds on flame', name: 'Crown of Embers', trigger: 'Whenever a creature within 30 feet of the pumpkin king takes Fire damage', effect: 'the pumpkin king regains {dmg} Hit Points', imposes: null, condition_relation: 'none', acts: null, heals: false, mechanics: 1, quantities: 1, passive_effect: 'protection' };
  const blades = { clause: 'its blades reel home bloodied', name: 'Reeling Blades', trigger: 'Whenever the knife ball deals Slashing damage with Blades on its turn', effect: 'the knife ball regains {dmg} Hit Points as the bloodied blades reel home', imposes: null, condition_relation: 'none', acts: null, heals: false, mechanics: 1, quantities: 1, passive_effect: 'protection' };
  test.each([[crown], [blades]])('%#: refused when answered "other", and when unanswered', (row) => {
    expect(why(parse({ traits: [{ ...row, heal_when: 'other' }] }), row.name)).toMatch(OTHER_WHY);
    expect(why(parse({ traits: [row] }), row.name)).toMatch(UNSAID_WHY);
    expect(parse({ traits: [{ ...row, heal_when: 'other' }] }).traits).toHaveLength(0);
  });
  test('the same rule holds on the reaction form, where the heal is in the response', () => {
    const r = { clause: 'feeds on flame', name: 'Ember Glut', trigger: 'A creature within 30 feet of the pumpkin king takes Fire damage.', response: 'The pumpkin king swallows the flame and regains {dmg} Hit Points.', imposes: null, condition_relation: 'none', acts: null, heals: false, mechanics: 1, quantities: 1 };
    expect(why(parse({ reactions: [{ ...r, heal_when: 'other' }] }), 'Ember Glut')).toMatch(OTHER_WHY);
    expect(why(parse({ reactions: [r] }), 'Ember Glut')).toMatch(UNSAID_WHY);
    expect(parse({ reactions: [{ ...r, heal_when: 'damage_it_takes', trigger: 'The pumpkin king takes Fire damage.' }] }).reactions).toHaveLength(1);
  });
});

describe('the reaction side reads and carries the answer as the trait side does (Fable\'s mutations, 6 December)', () => {
  const r = { clause: 'feeds on flame', name: 'Ember Glut', trigger: 'The pumpkin king takes Fire damage.', response: 'The pumpkin king swallows the flame and regains {dmg} Hit Points.', imposes: null, condition_relation: 'none', acts: null, heals: false, mechanics: 1, quantities: 1 };
  test('a reaction answer outside the five values is treated as not answered', () => {
    expect(why(parse({ reactions: [{ ...r, heal_when: 'whenever' }] }), 'Ember Glut')).toMatch(UNSAID_WHY);
  });
  test('a reaction keeps a valid answer', () => {
    expect(parse({ reactions: [{ ...r, heal_when: 'damage_it_takes' }] }).reactions[0].heal_when).toBe('damage_it_takes');
  });
});

describe("print's three ways pass, and go on to the checks that already exist", () => {
  const row = (trigger, effect, heal_when) => ({ clause: 'c', name: 'Mend', trigger, effect, imposes: null, condition_relation: 'none', acts: null, mechanics: 1, quantities: 1, passive_effect: 'protection', heal_when });
  test.each([
    ['its_turn', 'At the start of each of its turns', 'the creature regains {dmg} Hit Points'],
    ['damage_it_takes', 'Whenever the creature is subjected to Fire damage', 'it regains {dmg} Hit Points'],
    ['a_death', 'When the creature reduces a creature to 0 Hit Points', 'the creature regains {dmg} Hit Points'],
  ])('%s is kept', (hw, trig, eff) => {
    const p = parse({ traits: [row(trig, eff, hw)] });
    expect(p.refused).toHaveLength(0);
    expect(p.traits).toHaveLength(1);
    expect(p.traits[0].heal_when).toBe(hw);
  });
  test('and reaches the checks after it: a heal on its own turn that names no amount is still refused for that', () => {
    expect(why(parse({ traits: [{ ...row('At the start of each of its turns', 'the creature regains some Hit Points', 'its_turn'), quantities: 0 }] }), 'Mend')).toMatch(/heal names no amount or no limit/);
  });
  test('an answer outside the five is treated as not answered', () => {
    const p = parse({ traits: [row('At the start of each of its turns', 'the creature regains {dmg} Hit Points', 'sometimes')] });
    expect(why(p, 'Mend')).toMatch(UNSAID_WHY);
  });
});

describe('a row that does not heal costs nothing', () => {
  test('no answer, no heal in its text: kept', () => {
    const p = parse({ traits: [{ clause: 'c', name: 'Ash Skin', trigger: null, effect: 'the creature has Resistance to Fire damage', imposes: null, condition_relation: 'none', acts: null, mechanics: 1, quantities: 0, passive_effect: 'protection' }] });
    expect(p.refused).toHaveLength(0);
    expect(p.traits).toHaveLength(1);
  });
  test('a row that DENIES healing is not a heal, answered or not', () => {
    const p = parse({ traits: [{ clause: 'c', name: 'Withering Touch', trigger: 'When the creature hits a creature with its Claw', effect: "the target can't regain Hit Points until the end of its next turn", imposes: null, condition_relation: 'none', acts: null, mechanics: 1, quantities: 0, passive_effect: 'threat' }] });
    expect(p.refused).toHaveLength(0);
  });
});

// IN THE PIPELINE: the catch-up call's landing, where the fire spirit's row came from. The answer it
// writes is ours; everything after it is the engine. Frame: the shield-wall warlord, which reaches
// the catch-up call (r8-authored-quality.spec.js uses it for the same reason).
const stub = (cr, style, archetype, over = {}) => {
  const scaled = scaleDonor(pickDonor(cr, style, archetype), cr, { mechanics: [] });
  const renames = {}; renameKeysOf(scaled).forEach((k, i) => { renames[k] = `Named Row${i}`; });
  const typed = Object.values(scaled.sections).flat().filter((e) => e.text.includes('{damage_type}') && !e.rules).map((e) => renames[e.name] ?? e.name);
  return JSON.stringify({ name: 'Shieldwall Warlord', type: 'Humanoid', size: 'Medium', alignment: 'Lawful Evil', senses: 'darkvision 60 ft.', languages: 'Common', renames, damage_types: Object.fromEntries(typed.map((n) => [n, 'Slashing'])), conditions: { condition_minor: 'Prone' }, melee_rider: 'none', ...over });
};
const twist = (body, receipt) => ({ path: 'twist', by: 'call', print_body: body, relation: 'is', class: null, species: null, receipt });
const CONCEPT = 'a hobgoblin warlord in lacquered plate who fights from a shield wall and steps into the gap where a soldier beside her falls';
const CLAUSES = { clauses: [{ text: 'fights from a shield wall', kind: 'mechanical' }, { text: 'steps into the gap where a soldier beside her falls', kind: 'mechanical' }] };
const repairRun = async (repairAnswer, path = twist('Hobgoblin Warrior', 'hobgoblin')) => {
  const lines = []; const prompts = []; const orig = console.log; console.log = (...a) => { lines.push(a.join(' ')); };
  let m;
  try {
    m = await generateReskin({ archetype: 'defender', concept: CONCEPT, userConcept: CONCEPT, cr: 6, path }, async (prompt) => {
      prompts.push(prompt);
      if (prompt.startsWith('You are repairing')) return JSON.stringify(repairAnswer);
      if (prompt.startsWith('You are inventing the SIGNATURE ability')) return JSON.stringify({});
      if (prompt.startsWith('You are auditing')) return JSON.stringify({ findings: [] });
      return stub(6, null, 'defender', CLAUSES);
    });
  } finally { console.log = orig; }
  return { trace: lines.join('\n'), ranRepair: prompts.some((q) => q.startsWith('You are repairing')), rows: Object.values(m?.sections ?? {}).flat() };
};
const gapRow = (over) => ({ clause: 'steps into the gap where a soldier beside her falls', name: 'Gap Vigor', imposes: null, condition_relation: 'none', acts: null, heals: false, mechanics: 1, quantities: 1, passive_effect: 'protection', ...over });

describe('in the pipeline, at the catch-up landing', () => {
  test('a heal on a death ships, and carries its answer as healWhen', async () => {
    const { rows, ranRepair } = await repairRun({ attacks: [], saves: [], reactions: [], crossRef: null, unplaced: [],
      traits: [gapRow({ trigger: 'When a creature within 10 feet of the warlord dies', effect: 'the warlord regains {dmg} Hit Points', heal_when: 'a_death' })] });
    expect(ranRepair).toBe(true);
    const r = rows.find((x) => x.name === 'Gap Vigor');
    expect(r).toBeDefined();
    expect(r.healWhen).toBe('a_death');
  }, 30000);

  // ON A HOMEBREW FRAME: on the twist frame above, print canon removes any reaction that is not the
  // printed monster's ("the seat's, not the Hobgoblin Warrior's"), so the row never reaches the sheet.
  test('a reaction that heals from a damage type it takes ships, and carries its answer as healWhen', async () => {
    const { rows, ranRepair } = await repairRun({ attacks: [], saves: [], traits: [], crossRef: null, unplaced: [],
      reactions: [{ clause: 'steps into the gap where a soldier beside her falls', name: 'Gap Glut', trigger: 'The warlord takes Fire damage.', response: 'The warlord regains {dmg} Hit Points.', imposes: null, condition_relation: 'none', acts: null, heals: false, mechanics: 1, quantities: 1, heal_when: 'damage_it_takes' }] },
    { path: 'homebrew', by: 'call' });
    expect(ranRepair).toBe(true);
    const r = rows.find((x) => x.name === 'Gap Glut');
    expect(r).toBeDefined();
    expect(r.healWhen).toBe('damage_it_takes');
  }, 30000);

  test("the fire spirit's kind of heal does not ship, and the trace says why", async () => {
    const { rows, trace, ranRepair } = await repairRun({ attacks: [], saves: [], reactions: [], crossRef: null, unplaced: [],
      traits: [gapRow({ trigger: 'Whenever a creature within 30 feet of the warlord takes damage', effect: 'the warlord regains {dmg} Hit Points', heal_when: 'other' })] });
    expect(ranRepair).toBe(true);
    expect(rows.find((x) => x.name === 'Gap Vigor')).toBeUndefined();
    expect(trace).toMatch(/authored trait refused:.*Gap Vigor.*no printed monster heals on/);
  }, 30000);
});

describe('the heal on a kill is sized to print, at half a hit', () => {
  const scaledAt = (cr) => scaleDonor(pickDonor(cr, null, 'brute'), cr, { mechanics: [] });
  const avg = (cr) => Number(/regains (\d+) \(/.exec(renderTemplate(TEMPLATE_BY_ID.get('kill-mend'), { scaled: scaledAt(cr), cr, archetype: 'brute', sections: {}, meleeName: 'Claw', concept: '' }, {}).text)[1]);
  test("near the Will-o'-Wisp's Consume Life (10 at CR 2), and well under the 24 it healed at CR 3", () => {
    expect(avg(2)).toBeLessThanOrEqual(13);
    expect(avg(3)).toBeLessThanOrEqual(13);
    expect(avg(3)).toBeGreaterThanOrEqual(5);
  });
});

describe('a picked row is not overruled by the timing reader', () => {
  const clause = { text: 'heals when he kills', kind: 'mechanical', askWhen: 'on_hit', id: 7 };
  const text = 'When the butcher reduces a creature to 0 Hit Points, the butcher regains 7 (2d6) Hit Points.';
  const ledger = (row) => buildLedger({ sections: { Traits: [row] }, clauses: [clause] }).find((e) => e.clause === clause.text);
  test('placed by the pick, it is answered', () => {
    const e = ledger({ name: "Slayer's Vigor", text, template: 'kill-mend', clause: clause.text, clauseBy: 'pick', picked: true });
    expect(e.boundBy).toBe('pick');
    expect(e.status).toBe('answered');
  });
  test('the same wording anchored by key words is still read, and still a mismatch', () => {
    const e = ledger({ name: 'Bloody Repast', text, clause: clause.text });
    expect(e.boundBy).toBe('anchor');
    expect(e.status).toBe('mismatch');
    expect(e.detail).toMatch(/trigger: asked on_hit, row reads at_will/);
  });
});
