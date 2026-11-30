/**
 * READ AN ARM RUN'S HEAL ANSWERS. For each arm run folder (smoke-out/arm-heal-when*-<stamp>), lists
 * every trait or reaction a freehand writer returned that heals the creature or carries `heal_when`,
 * with the writer's own answer beside the row, and totals how often the question was answered.
 * Evidence: scripts/smoke-evidence/MEASURE-freehand-heals-2026-12-06.md.
 *
 *   node scripts/read-heal-answers.mjs smoke-out/arm-heal-when-form-<stamp> [more run folders]
 */
import fs from 'fs';
const HEALS = /\b(?:regains?|restores?|heals?|recovers?)\b[^.]*\bhit points\b/i; // the engine's own reader (author.mjs healOk)
let tot = { rows: 0, answered: 0, healRows: 0, healAnswered: 0 };
for (const D of process.argv.slice(2)) {
  const calls = JSON.parse(fs.readFileSync(`${D}/calls.json`, 'utf8'));
  console.log(`\n=== ${D}`);
  for (const [n, list] of Object.entries(calls)) for (const c of list) {
    const p = String(c.prompt ?? ''); if (!p.includes('"heal_when" ON A TRAIT OR REACTION')) continue;
    const who = p.startsWith('You are writing ONE ability') ? 'writer  ' : 'catch-up';
    let r = String(c.response ?? ''); try { const e = JSON.parse(r); if (e?.choices?.[0]?.message?.content) r = e.choices[0].message.content; } catch {}
    let j; try { j = JSON.parse(/\{[\s\S]*\}/.exec(r)[0]); } catch { console.log(n, who, 'UNPARSED'); continue; }
    for (const k of ['traits', 'reactions']) for (const row of (j[k] ?? [])) {
      const tx = `${row.trigger ?? ''} ${row.effect ?? ''} ${row.response ?? ''} ${JSON.stringify(row.save ?? '')}`;
      const heal = HEALS.test(tx); const has = 'heal_when' in row;
      tot.rows++; if (has) tot.answered++; if (heal) { tot.healRows++; if (has) tot.healAnswered++; }
      if (heal || (has && row.heal_when !== 'none')) console.log(`${String(n).padStart(2)} ${who} ${k.slice(0, 5).padEnd(5)} heal_when=${String(has ? row.heal_when : '(absent)').padEnd(15)} heals=${String(row.heals).padEnd(5)} ${heal ? 'HEALS' : 'no   '} ${String(row.name).slice(0, 22).padEnd(22)} ${tx.replace(/\s+/g, ' ').trim().slice(0, 200)}`);
    }
  }
}
console.log('\nTOTAL trait/reaction rows returned:', tot.rows, '| with heal_when:', tot.answered, '| rows whose text heals:', tot.healRows, '| of those with heal_when:', tot.healAnswered);
