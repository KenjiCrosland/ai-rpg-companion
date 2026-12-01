/**
 * MEASURE: where a typed request is lost on its way to a one-row writer's row (Fable, 8 December).
 * For every request the engine tied to a row the one-row writer wrote, prints the request, the idea
 * the writer was handed (from its prompt), the form and fields it answered in (from the tape), and
 * the judge's verdict on the request. Reads the table from
 * scripts/smoke-evidence/PROBE-credited-requests-table-2026-12-07.json and the tapes at a git ref
 * (default 8bf589fd, the tapes that table was measured on).
 *   node scripts/measure-writer-loss.mjs [git ref]
 */
import fs from 'fs'; import { execFileSync } from 'child_process';
import { familyOf } from './lib/tape.mjs';
const REF = process.argv[2] ?? '8bf589fd';
const B = 'src/tools/statblock-generator/reskin/__tests__/fixtures/recordings';
const table = JSON.parse(fs.readFileSync('scripts/smoke-evidence/PROBE-credited-requests-table-2026-12-07.json', 'utf8')).filter((o) => o.kind === 'one-row writer' && ['anchor', 'handed', 'sort'].includes(o.by));
const files = (rec) => execFileSync('git', ['ls-tree', '--name-only', `${REF}:${B}/${rec}`], { encoding: 'utf8' }).trim().split('\n');
const bare = (n) => String(n ?? '').replace(/ \(.*\)$/, '').trim();
for (const o of table) {
  const rec = o.id.startsWith('gm') ? 'gm40-2026-11-25' : 'baseline-2026-11-25'; const f = files(rec).find((x) => x.startsWith(o.id.slice(2) + '-'));
  const tape = JSON.parse(execFileSync('git', ['show', `${REF}:${B}/${rec}/${f}`], { encoding: 'utf8', maxBuffer: 1 << 28 }));
  const seats = tape.calls.filter((c) => familyOf(c.prompt) === 'seat');
  const hit = seats.map((c) => { let b = c.response; try { b = JSON.parse(b).choices[0].message.content; } catch {} let j = null; try { j = JSON.parse(/\{[\s\S]*\}/.exec(b)[0]); } catch {} return { c, j }; })
    .filter(({ j }) => j && ['attacks', 'saves', 'traits', 'reactions', 'strikes', 'riders', 'auras'].some((k) => (j[k] ?? []).some((x) => bare(x.name) === bare(o.row))));
  const last = hit[hit.length - 1];
  console.log(`\n${o.id} [judge ${o.judge}; reader ${o.reader}] REQUEST "${o.req}" -> ${o.row}`);
  if (!last) { console.log('   (no writer answer on the tape names this row)'); continue; }
  const p = last.c.prompt;
  const idea = (/THE ABILITY TO WRITE, in the words it was described in:\n([^\n]+)/.exec(p) ?? [])[1] ?? '';
  const forClause = (/THIS ABILITY ANSWERS[^\n]*\n?"?([^\n"]+)/.exec(p) ?? /THE GM ASKED FOR[^\n]*: "([^"]+)"/.exec(p) ?? [])[1] ?? '';
  const seat = (/THE SEAT IS ([^\n]{0,170})/.exec(p) ?? [])[1] ?? '?';
  console.log(`   SEAT: ${seat}`);
  console.log(`   IDEA: ${idea.slice(0, 360)}`);
  for (const k of ['attacks', 'saves', 'traits', 'reactions', 'strikes', 'riders', 'auras']) for (const x of last.j[k] ?? []) if (bare(x.name) === bare(o.row)) console.log(`   ANSWERED AS ${k}: ${JSON.stringify(x).slice(0, 420)}`);
}
