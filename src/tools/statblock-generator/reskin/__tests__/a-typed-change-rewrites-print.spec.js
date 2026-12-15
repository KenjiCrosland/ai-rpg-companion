/**
 * A TYPED CHANGE TO A PRINTED MONSTER CHANGES PRINT'S OWN ROW (owner's ruling 3, 25 November;
 * plans/HANDOFF-typed-changes-to-print-2026-11-29.md).
 *
 * On the GM forty, "Young Black Dragon | undead, breath is necrotic" shipped print's Acid Breath,
 * "giant spider that spits fire instead of webs" shipped print's Web, and Madame Zolga's "casts
 * hold person and mirror image" shipped print's Mage list with neither. A small call names the
 * row and the change; the engine validates it and applies it to print's own row.
 */
import { generateReskin, LACKS_RECEIPT } from '../generate.mjs';
import { printRowsFor, asksPrintChanges, buildPrintChangesPrompt, validatePrintChanges, validatePrintChangesResponse } from '../print-changes.mjs';
import { checkBlock } from '../checker.mjs';
import { routeCastsQuote } from '../route.mjs';
import corpus from '@/data/srd52-monsters.json';

const entry = (n) => corpus.find((m) => m.name === n);
const keysOf = (p, field) => { const i = p.indexOf(`"${field}": {`); if (i < 0) return []; return [...p.slice(i + field.length + 5, p.indexOf('}', i)).matchAll(/"([^"]+)":\s*"</g)].map((m) => m[1]); };
const EMPTY_SEAT = { attacks: [], saves: [], traits: [], strikes: [], riders: [], auras: [], reactions: [], crossRef: null, unplaced: [] };
const PRINT_CHANGES_HEAD = 'A game master asked for a printed D&D monster with a change of their own';

/** a twist on a printed body; `changes` is what the new call answers, or a function of its prompt */
const build = async ({ concept, body, cr, changes, path = 'twist', energy = null, archetype = 'brute', castsQuote = null }) => {
  let cached = null; const asked = [];
  const sheet = await generateReskin({
    mechanics: [], archetype, concept, userConcept: concept, cr, energy, castsQuote,
    path: { path, print_body: body, relation: 'is', class: null },
  }, async (p0) => {
    const p = typeof p0 === 'string' ? p0 : JSON.stringify(p0);
    if (p.startsWith(PRINT_CHANGES_HEAD)) { asked.push(p); return typeof changes === 'function' ? changes(p) : JSON.stringify({ changes: changes ?? [] }); }
    if (p.startsWith('You are inventing the SIGNATURE ability')) return JSON.stringify({ action: { idea: 'It fights the way its kind fights.', section: 'action', trigger: 'on_action', effect: 'damage', family: 'brute' } });
    if (p.startsWith("A monster's signature ability has been described in plain words")) return JSON.stringify({ template: null, declined_because: 'no_fit', closest: null, missing: 'nothing in the catalog' });
    if (p.startsWith('You are writing ONE ability')) return JSON.stringify(EMPTY_SEAT);
    const rk = keysOf(p, 'renames');
    if (rk.length || !cached) {
      cached = JSON.stringify({ name: body, type: entry(body)?.type ?? 'Monstrosity', size: entry(body)?.size ?? 'Large', alignment: 'Unaligned',
        senses: '', languages: '', renames: Object.fromEntries(rk.map((k) => [k, k])), damage_types: {},
        conditions: { condition_minor: 'Prone' }, melee_rider: 'none', wildcard: '', lacks: [], clauses: [] });
    }
    return cached;
  });
  return { sheet, asked };
};
const rows = (m) => Object.values(m.sections ?? {}).flat().filter((e) => e?.name);
const named = (m, n) => rows(m).find((e) => String(e.name).replace(/ \(.*\)$/, '') === n);

describe('Part A — the validator keeps only what the checks allow', () => {
  const dragon = printRowsFor(entry('Young Black Dragon'));
  const spider = printRowsFor(entry('Giant Spider'));
  const hydra = printRowsFor(entry('Hydra'));
  const ghoul = printRowsFor(entry('Ghoul'));
  const v = (rowsX, typed, changes, keptLacks = []) => validatePrintChanges(JSON.stringify({ changes }), { rows: rowsX, typed, keptLacks });

  test('print rows list the damage each DEALS, not a vulnerability it mentions', () => {
    expect(spider.find((r) => r.name === 'Web').types).toEqual([]);
    expect(dragon.find((r) => r.name === 'Acid Breath').types).toEqual(['Acid']);
  });
  test("a typed damage type on print's breath is kept, with the type it replaces", () => {
    const { kept } = v(dragon, 'Young Black Dragon — undead, breath is necrotic', [{ row: 'Acid Breath', change: 'damage_type', to: 'necrotic', quote: 'breath is necrotic' }]);
    expect(kept).toEqual([expect.objectContaining({ row: 'Acid Breath', change: 'damage_type', to: 'Necrotic', from: 'Acid' })]);
  });
  test("a removal whose quote takes something away is kept", () => {
    expect(v(spider, 'giant spider that spits fire instead of webs', [{ row: 'Web', change: 'remove', quote: 'spits fire instead of webs' }]).kept).toHaveLength(1);
  });
  test.each([
    ['a row print does not have', [{ row: 'Fire Spit', change: 'remove', quote: 'instead of webs' }], "the row is not one of print's"],
    ['a change this call does not answer', [{ row: 'Web', change: 'rename', quote: 'instead of webs' }], 'is not a change this call answers'],
    ["a quote that is not the GM's words", [{ row: 'Web', change: 'remove', quote: 'no webs at all' }], "the quote is not the GM's own words"],
    ['a removal whose quote takes nothing away', [{ row: 'Web', change: 'remove', quote: 'spits fire' }], 'the quote takes nothing away'],
  ])('refused: %s', (_, changes, why) => {
    const { kept, refused } = v(spider, 'giant spider that spits fire instead of webs', changes);
    expect(kept).toEqual([]); expect(refused[0].why).toContain(why);
  });
  test('guard 1: words the absence answer already holds are left to it — the Hydra keeps Multiple Heads', () => {
    const { kept, refused } = v(hydra, 'Hydra — whose stumps smoke instead of regrowing', [{ row: 'Multiple Heads', change: 'remove', quote: 'smoke instead of regrowing' }], ['instead of regrowing']);
    expect(kept).toEqual([]); expect(refused[0].why).toBe('the absence answer already holds these words');
  });
  test('guard 2: a removal never takes an attack row — the Ghoul keeps its Claw', () => {
    const { kept, refused } = v(ghoul, 'ghoul whose claws do not paralyze', [{ row: 'Claw', change: 'remove', quote: 'claws do not paralyze' }]);
    expect(kept).toEqual([]); expect(refused[0].why).toBe('a removal never takes an attack row');
  });
  test.each([
    ['a word that is no damage type', { to: 'tar', quote: 'breath is necrotic' }, 'is not a damage type'],
    ['a quote that does not name the type', { to: 'Necrotic', quote: 'undead' }, 'the quote does not name the damage type'],
  ])('damage type refused: %s', (_, c, why) => {
    const { kept, refused } = v(dragon, 'Young Black Dragon — undead, breath is necrotic', [{ row: 'Acid Breath', change: 'damage_type', ...c }]);
    expect(kept).toEqual([]); expect(refused[0].why).toContain(why);
  });
  test('damage type refused on a row that deals two energies or none', () => {
    expect(v(spider, 'giant spider whose web is fire', [{ row: 'Web', change: 'damage_type', to: 'Fire', quote: 'web is fire' }]).refused[0].why).toContain('does not deal exactly one energy type');
  });
  test('anything unreadable is no changes', () => {
    expect(validatePrintChanges('not json', { rows: spider, typed: 'x' })).toEqual({ kept: [], refused: [] });
    expect(validatePrintChangesResponse('{"name": "Ogre"}')).toBe(false);
    expect(validatePrintChangesResponse('{"changes": []}')).toBe(true);
  });
  test('the call is asked only on a twist with words beyond the name', () => {
    expect(asksPrintChanges({ path: 'twist', body: 'Giant Spider', typed: 'giant spider that spits fire instead of webs', rows: spider })).toBe(true);
    expect(asksPrintChanges({ path: 'exact', body: 'Giant Spider', typed: 'giant spider that spits fire', rows: spider })).toBe(false);
    expect(asksPrintChanges({ path: 'class_npc', body: 'Gladiator', typed: 'a gnoll warlord', rows: spider })).toBe(false);
    expect(asksPrintChanges({ path: 'twist', body: 'Giant Spider', typed: 'Giant Spider', rows: spider })).toBe(false);
  });
  test('the prompt carries the GM\'s words and print\'s rows, and no example', () => {
    const p = buildPrintChangesPrompt({ body: 'Giant Spider', rows: spider, typed: 'giant spider that spits fire instead of webs' });
    expect(p.startsWith(PRINT_CHANGES_HEAD)).toBe(true);
    expect(p).toContain('- Web (action)'); expect(p).not.toMatch(/regrow|necrotic|petrif/i);
    expect(LACKS_RECEIPT.test('instead of webs')).toBe(true);
  });
});

describe('Parts B and C — through the pipeline', () => {
  test('s17: print\'s Acid Breath becomes Necrotic Breath at print\'s numbers; Rend keeps its Acid', async () => {
    const { sheet, asked } = await build({ concept: 'Young Black Dragon — undead, breath is necrotic', body: 'Young Black Dragon', cr: 7, energy: 'Necrotic',
      changes: [{ row: 'Acid Breath', change: 'damage_type', to: 'Necrotic', quote: 'breath is necrotic' }] });
    expect(asked).toHaveLength(1);
    const breath = rows(sheet).find((e) => /Breath/.test(e.name) && e.print);
    expect(breath.name).toBe('Necrotic Breath (Recharge 5-6)');
    expect(breath.text).toMatch(/\d+ \(\d+d\d+\) Necrotic damage/);
    expect(breath.text).not.toMatch(/Acid damage/);
    expect(breath.text).toMatch(/Dexterity Saving Throw/); expect(breath.text).toMatch(/Line/);
    expect(named(sheet, 'Rend').text).toMatch(/Acid damage/);
    expect(rows(sheet).some((e) => /\bAcid Breath\b/.test(e.text ?? ''))).toBe(false);
    const ask = sheet.generation.ledger.find((x) => x.clause === 'breath is necrotic');
    expect(ask).toEqual(expect.objectContaining({ status: 'answered', row: 'Necrotic Breath' }));
  });
  test('s13: the Web leaves and no row names it; the call answered nothing else', async () => {
    const { sheet } = await build({ concept: 'giant spider that spits fire instead of webs', body: 'Giant Spider', cr: 3, energy: 'Fire',
      changes: [{ row: 'Web', change: 'remove', quote: 'spits fire instead of webs' }] });
    expect(named(sheet, 'Web')).toBeUndefined();
    expect(rows(sheet).some((e) => /\bWeb\b(?! Walker)/.test(String(e.text ?? '').replace(/\bwebs?\b/g, '')))).toBe(false);
    expect(sheet.generation.print_changes.kept).toEqual([expect.objectContaining({ row: 'Web', change: 'remove' })]);
  });
  test('an attack is never removed, even when the call asks', async () => {
    const { sheet } = await build({ concept: 'giant spider that spits fire instead of webs', body: 'Giant Spider', cr: 3, energy: 'Fire',
      changes: [{ row: 'Bite', change: 'remove', quote: 'instead of webs' }] });
    expect(named(sheet, 'Bite')).toBeDefined();
    expect(sheet.generation.print_changes.refused[0].why).toBe('a removal never takes an attack row');
  });
  test.each([
    ['fails', () => { throw new Error('timeout'); }],
    ['answers nonsense', () => 'the spider is very scary'],
  ])('a call that %s changes nothing on the sheet', async (_, answer) => {
    const { sheet } = await build({ concept: 'giant spider that spits fire instead of webs', body: 'Giant Spider', cr: 3, energy: 'Fire', changes: answer });
    expect(named(sheet, 'Web')).toBeDefined();
    expect(sheet.generation.print_changes.kept).toEqual([]);
  });
  test('the call is not asked on a printed monster typed by name alone', async () => {
    const { asked } = await build({ concept: 'Giant Spider', body: 'Giant Spider', cr: 1, path: 'exact', changes: [{ row: 'Web', change: 'remove', quote: 'x' }] });
    expect(asked).toHaveLength(0);
  });
  test('a print body printed "Medium or Small" accepts either size on the sheet and refuses another (the 2024 data order, 15 December)', async () => {
    const { sheet } = await build({ concept: 'Mummy', body: 'Mummy', cr: 3, path: 'exact' });
    sheet.generation.pipeline = { path: 'exact', print_body: 'Mummy', relation: 'is', class: null, by: 'code' };
    const sizeFindings = (size) => Object.values(checkBlock({ ...sheet, size }).gates).flatMap((g) => g.findings ?? [])
      .filter((f) => f.rule === 'exact-body-identity' && /^size /.test(f.message ?? ''));
    expect(entry('Mummy').size).toBe('Medium or Small');
    expect(sizeFindings('Medium')).toEqual([]);
    expect(sizeFindings('Small')).toEqual([]);
    expect(sizeFindings('Large')).toHaveLength(1);
  });
  test('the changed sheets pass the gates that compare a sheet to print', async () => {
    for (const [concept, body, cr, changes] of [
      ['Young Black Dragon — undead, breath is necrotic', 'Young Black Dragon', 7, [{ row: 'Acid Breath', change: 'damage_type', to: 'Necrotic', quote: 'breath is necrotic' }]],
      // at print's own CR, so the print-number check runs on it too
      ['giant spider that spits fire instead of webs', 'Giant Spider', 1, [{ row: 'Web', change: 'remove', quote: 'spits fire instead of webs' }]],
    ]) {
      const { sheet } = await build({ concept, body, cr, changes });
      // the app stamps the path's record on the sheet; the checker reads its print body from it
      sheet.generation.pipeline = { path: 'twist', print_body: body, relation: 'is', class: null, by: 'call' };
      const r = checkBlock(sheet);
      const findings = Object.values(r.gates).flatMap((g) => g.findings ?? []);
      // the print gate RAN on this sheet: it judged print's own rows (otherwise this test proves nothing)
      expect(findings.some((f) => /^print-/.test(f.rule))).toBe(true);
      expect(findings.filter((f) => /^(?:print-rows|exact-body-identity)$/.test(f.rule) && f.severity === 'fail')).toEqual([]);
      expect(findings.filter((f) => f.rule === 'print-rows')).toEqual([]);
    }
  });
});

describe('Part D — spells the GM names go on print\'s spell list', () => {
  const ZOLGA = 'Madame Zolga — fortune teller. casts hold person and mirror image';
  const spellText = (m) => rows(m).find((e) => /^Spellcasting/.test(e.name))?.text ?? '';
  test('s28: both named spells join print\'s Mage list, and every one of print\'s spells stays', async () => {
    const { sheet } = await build({ concept: ZOLGA, body: 'Mage', cr: 8, path: 'class_npc', archetype: 'caster', castsQuote: 'casts hold person and mirror image' });
    const t = spellText(sheet);
    expect(t).toMatch(/\*Hold Person\*/); expect(t).toMatch(/\*Mirror Image\*/);
    for (const sp of ['Detect Magic', 'Light', 'Mage Armor', 'Mage Hand', 'Prestidigitation', 'Fireball', 'Invisibility', 'Cone of Cold', 'Fly']) expect(t).toContain(`*${sp}*`);
    expect(sheet.generation.ledger.some((x) => x.reason === 'spell-missing')).toBe(false);
  });
  test('a spell the GM did not name is not added', async () => {
    const { sheet } = await build({ concept: 'Madame Zolga — fortune teller who reads palms', body: 'Mage', cr: 8, path: 'class_npc', archetype: 'caster' });
    expect(spellText(sheet)).not.toMatch(/Hold Person|Mirror Image/);
  });
});

describe('Part D reads only the GM\'s words about magic (work order of 30 November)', () => {
  const spellText = (m) => rows(m).find((e) => /^Spellcasting/.test(e.name))?.text ?? '';
  test('the route call\'s quote is kept only when it answered yes in the GM\'s own words', () => {
    const typed = 'Madame Zolga — fortune teller. casts hold person and mirror image';
    expect(routeCastsQuote({ casts: { yes: true, because: 'casts hold person and mirror image' } }, typed)).toBe('casts hold person and mirror image');
    expect(routeCastsQuote({ casts: { yes: false, because: 'casts hold person and mirror image' } }, typed)).toBeNull(); // a no that quotes the GM is still a no
    expect(routeCastsQuote({ casts: { yes: true, because: 'weaves powerful hexes' } }, typed)).toBeNull();
    expect(routeCastsQuote({}, typed)).toBeNull();
  });
  test('"he can heal another troll" on print\'s Priest adds no Heal when the magic quote is "troll shaman"', async () => {
    const concept = 'Grumm — troll shaman. 3/day he can heal another troll 2d8. totem that gives allies +2 to hit within 30 ft. spear.';
    const { sheet } = await build({ concept, body: 'Priest', cr: 5, path: 'class_npc', archetype: 'caster', castsQuote: 'troll shaman' });
    expect(spellText(sheet)).toMatch(/\*Spirit Guardians\*/); // print's Priest list is on the sheet
    expect(spellText(sheet)).not.toMatch(/\bHeal\b/);
  });
  test('"a lance and shield" on print\'s Mage adds no Shield when the route call read no magic', async () => {
    const { sheet } = await build({ concept: 'Sir Corwin — a mage with a lance and shield', body: 'Mage', cr: 8, path: 'class_npc', archetype: 'caster', castsQuote: null });
    expect(spellText(sheet)).toMatch(/\*Cone of Cold\*/);
    expect(spellText(sheet)).not.toMatch(/\*Shield\*/);
  });
});

