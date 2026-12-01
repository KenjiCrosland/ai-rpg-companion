/**
 * PRINT'S ROWS AWAY FROM PRINT'S CR ARE PRICED WITH THE ROUND (work order of 13 December, Part 2,
 * plans/HANDOFF-damage-for-a-damaging-name-and-the-hot-print-rows-2026-12-13.md).
 *
 * GM forty s14, "Mimic — but it's a whole house" at CR 9 on print's Mimic (print CR 2): the chassis
 * attack took print's name, print's rider was pasted onto a hit already priced in full, and the final
 * price pass left the row out because it carried `print`. Three bites of "22 (4d8 + 4) … —or 39 (8d8 + 3)
 * … if Grappled—plus 13 (3d8) Acid" ran about 2.2 times the card. A print row keeps print's numbers only
 * where they are the right size: at print's own CR. Behaviour tests on the finished sheet.
 */
import { generateReskin } from '../generate.mjs';
import { cardBudget } from '../card-budgets.mjs';
import { keepLargerAlternative } from '../checker.mjs';

// the naming call's rename keys are read off its own prompt, so every row the engine asks about is named
const keysOf = (p, field) => {
  const i = p.indexOf(`"${field}": {`);
  if (i < 0) return [];
  return [...p.slice(i + field.length + 5, p.indexOf('}', i)).matchAll(/"([^"]+)":\s*"</g)].map((x) => x[1]);
};
const run = async ({ cr, concept = "Mimic — but it's a whole house", archetype = 'lurker', style = 'trap', printBody = 'Mimic' }) => {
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
        cached = JSON.stringify({ name: 'Mimic', type: 'Monstrosity', size: 'Medium', alignment: 'Neutral', senses: 'darkvision 60 ft.', languages: 'None',
          renames: Object.fromEntries(rk.map((k, i) => [k, `Named Row${i}`])), damage_types: {}, conditions: {}, melee_rider: 'none', projectile: 'stone', wildcard: '', clauses: [] });
      }
      return cached;
    });
  } finally { console.log = orig; }
  const rows = Object.values(m.sections).flat();
  const multi = rows.find((e) => /^Multiattack/.test(e.name))?.text ?? '';
  const n = { one: 1, two: 2, three: 3, four: 4 }[(/makes (\w+)/.exec(multi) ?? [])[1]] ?? 1;
  // one hit, an "—or N if …—" alternative counted once as the larger (the checker's own read)
  const hitOf = (e) => (keepLargerAlternative(e.text).split(/\bIf\b/)[0].match(/\d+ \(\d+d\d+(?: [+-] \d+)?\)/g) ?? []).reduce((a, p) => a + Number(/^\d+/.exec(p)[0]), 0);
  const attacks = rows.filter((e) => /Attack Roll/.test(e.text ?? ''));
  return { m, rows, bite: rows.find((e) => /^Bite/.test(e.name)), round: n * Math.max(0, ...attacks.map(hitOf)), trace: lines.join('\n') };
};

describe("print's Mimic at CR 9", () => {
  test("the Bite is print's, and the round is brought back to the card (within the final price pass's 20%)", async () => {
    const r = await run({ cr: 9 });
    expect(r.bite?.print).toBe(true);
    expect(r.bite.text).toMatch(/—or \d+ \(\d+d\d+(?: \+ \d+)?\) Piercing damage if the target is Grappled by the mimic—plus \d+ \(\d+d\d+\) Acid damage/);
    expect(r.trace).toMatch(/final price: print's Multiattack/);
    expect(r.round).toBeLessThanOrEqual(Math.ceil(cardBudget(9).dpr * 1.2));
    // and not pushed under it: an "—or N if …—" alternative is one hit, so the round is not read as 74 a bite
    expect(r.round).toBeGreaterThanOrEqual(Math.floor(cardBudget(9).dpr * 0.85));
  }, 30000);
});

describe("control: at print's own CR, print's numbers stand", () => {
  test("the Mimic at CR 2 keeps print's Bite exactly", async () => {
    const r = await run({ cr: 2 });
    expect(r.bite.text).toMatch(/7 \(1d8 \+ 3\) Piercing damage—or 12 \(2d8 \+ 3\) Piercing damage if the target is Grappled by the mimic—plus 4 \(1d8\) Acid damage/);
  }, 30000);
});
