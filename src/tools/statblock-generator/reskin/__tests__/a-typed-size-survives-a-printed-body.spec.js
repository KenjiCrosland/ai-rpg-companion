/**
 * A TYPED SIZE SURVIVES A PRINTED BODY AWAY FROM PRINT'S CR (work order of 13 December, Part 2,
 * plans/HANDOFF-say-what-was-not-statted-and-size-2026-12-13.md).
 *
 * "Mimic — but it's a whole house" at CR 9 stood on print's CR 2 Mimic, and print's Medium overruled the
 * Huge the identity call gave. Print's size now stands only near print's CR, or on a mounted body, whose
 * body is the mount. Behaviour tests on the finished sheet.
 */
import { generateReskin } from '../generate.mjs';

const keysOf = (p, field) => {
  const i = p.indexOf(`"${field}": {`);
  if (i < 0) return [];
  return [...p.slice(i + field.length + 5, p.indexOf('}', i)).matchAll(/"([^"]+)":\s*"</g)].map((x) => x[1]);
};
const run = async ({ cr, concept, printBody, size, archetype = 'lurker', style = 'trap', type = 'Monstrosity' }) => {
  const lines = []; const orig = console.log; console.log = (...x) => lines.push(x.join(' '));
  let m; let cached = null;
  try {
    m = await generateReskin({ mechanics: [], archetype, style, concept, userConcept: concept, cr, path: { path: 'twist', print_body: printBody, relation: 'is', class: null } }, async (p0) => {
      const p = typeof p0 === 'string' ? p0 : JSON.stringify(p0);
      if (p.startsWith('You are inventing the SIGNATURE ability')) return JSON.stringify({});
      if (p.startsWith('You are auditing')) return JSON.stringify({ findings: [] });
      if (p.startsWith('A game master typed a monster and the sheet')) return JSON.stringify({ sorted: [] });
      if (p.startsWith('You are repairing')) return JSON.stringify({ attacks: [], saves: [], reactions: [], traits: [], crossRef: null, unplaced: [] });
      const rk = keysOf(p, 'renames');
      if (rk.length || !cached) {
        cached = JSON.stringify({ name: 'Test Creature', type, size, alignment: 'Neutral', senses: 'darkvision 60 ft.', languages: 'None',
          renames: Object.fromEntries(rk.map((k, i) => [k, `Named Row${i}`])), damage_types: {}, conditions: {}, melee_rider: 'none', projectile: 'stone', wildcard: '', clauses: [] });
      }
      return cached;
    });
  } finally { console.log = orig; }
  return { m, trace: lines.join('\n') };
};

describe("print's size stands only near print's CR", () => {
  test('the whole-house Mimic at CR 9 keeps the Huge the call gave', async () => {
    const r = await run({ cr: 9, concept: "Mimic — but it's a whole house", printBody: 'Mimic', size: 'Huge' });
    expect(r.m.size).toBe('Huge');
    expect(r.trace).toMatch(/print canon size: Huge stays — the Mimic is Medium at print's CR 2/);
  }, 30000);
  test("control: the same request at print's CR 2 takes print's Medium", async () => {
    const r = await run({ cr: 2, concept: "Mimic — but it's a whole house", printBody: 'Mimic', size: 'Huge' });
    expect(r.m.size).toBe('Medium');
  }, 30000);
  test("control: a mounted body keeps print's size away from print's CR (the body is the mount)", async () => {
    const r = await run({ cr: 9, concept: 'wyvern rider knight, mounted, lance and shield', printBody: 'Wyvern', size: 'Medium', archetype: 'skirmisher', style: 'mounted', type: 'Dragon' });
    expect(r.m.size).toBe('Large');
  }, 30000);
});
