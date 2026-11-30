/**
 * READ THE HEAL TWELVE'S ROLLS, BEFORE AND AFTER (work order of 6 December,
 * plans/HANDOFF-freehand-heals-follow-print-2026-12-06.md, section 5).
 *
 *   node scripts/read-heal-rolls.mjs <log>
 *
 * A log line is "<arm> r<roll> <smoke-out dir> ok=<n> miss=<n>", one whole-batch run of
 * `node scripts/smoke-statblock.mjs heal-twelve --replay <recording> --live-from seat`.
 *
 * For each arm and roll it lists every row a FREEHAND writer shipped that gives the creature Hit
 * Points back (the one-row writer or the catch-up call; templates, print and the body are left out),
 * with the writer's own `healWhen` where the row carries one, and the refusals the trace records for
 * the heal question. The ledger's answered / mismatch / open per roll are totalled per arm.
 *
 * WHICH ROWS HEAL is read off the shipped text with the engine's own reader (`regains / restores /
 * heals / recovers … Hit Points`, not in a denying sentence). This measures sheets; it decides nothing.
 */
import fs from 'fs'; import path from 'path';
const H = /[^.]*\b(?:regains?|restores?|heals?|recovers?)\b[^.]*\bhit points\b[^.]*\.?/i;
const DEN = /\b(?:can't|cannot|can not|won't|will not|doesn't|does not|unable to|no longer|never)\b|\bgains no benefit\b/i;
const HEAL_WHY = /no printed monster heals on|does not say when/;
const lines = fs.readFileSync(process.argv[2], 'utf8').trim().split('\n').filter((l) => / r\d /.test(l));
const tot = {};
for (const l of lines) {
  const [arm, r, dir] = l.split(' ');
  const t = (tot[arm] ??= { rolls: 0, answered: 0, mismatch: 0, open: 0, heals: 0, refusals: 0, second: 0 });
  if (!dir || !fs.existsSync(dir)) { console.log(`\n${arm} ${r}: NO RUN FOLDER`); continue; }
  t.rolls += 1;
  console.log(`\n=== ${arm} ${r} (${dir})`);
  for (const f of fs.readdirSync(dir).filter((x) => /^\d\d-.*\.json$/.test(x)).sort()) {
    const sh = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')); const s = sh.sections ? sh : sh.other_edition;
    const md = fs.existsSync(path.join(dir, f.replace(/json$/, 'md'))) ? fs.readFileSync(path.join(dir, f.replace(/json$/, 'md')), 'utf8') : '';
    if (!s?.sections) { console.log(`  ${f.slice(0, 2)} no sheet`); continue; }
    const led = (sh.generation?.ledger ?? s.generation?.ledger ?? []).filter((e) => e.status !== 'header' && e.kind !== 'fact' && e.status !== 'not_a_row');
    for (const e of led) if (t[e.status] != null) t[e.status] += 1;
    const heals = [];
    for (const [sec, es] of Object.entries(s.sections)) for (const e of es ?? []) {
      if (!(e.authored || e.authoredSeat || e.repairWrote) || e.template || e.print) continue;
      const m = H.exec(String(e.text ?? '').replace(/\s+/g, ' ')); if (!m || DEN.test(m[0])) continue;
      heals.push(`[${e.healWhen ?? '-'}] ${sec}/${e.name}: ${m[0].trim().slice(0, 150)}`);
    }
    t.heals += heals.length;
    const refused = [...md.matchAll(/\[reskin\] (?:authored trait refused|seat authoring refused|seat asked again|seat refused twice):[^\n]*/g)].map((x) => x[0]).filter((x) => HEAL_WHY.test(x));
    t.refusals += refused.filter((x) => !/seat asked again/.test(x)).length;
    t.second += refused.filter((x) => /seat asked again/.test(x)).length;
    const c = { answered: 0, mismatch: 0, open: 0 }; for (const e of led) if (c[e.status] != null) c[e.status] += 1;
    console.log(`  ${f.slice(0, 2)} ${String(s.name).slice(0, 22).padEnd(22)} answered ${c.answered} mismatch ${c.mismatch} open ${c.open}`);
    for (const h of heals) console.log(`       heal ${h}`);
    for (const x of refused) console.log(`       ${x.replace('[reskin] ', '').slice(0, 220)}`);
  }
}
console.log('\nPER ARM (sums over its rolls; divide by rolls for a mean per twelve):');
for (const [arm, t] of Object.entries(tot)) console.log(`  ${arm.padEnd(7)} rolls ${t.rolls} | answered ${t.answered} mismatch ${t.mismatch} open ${t.open} | freehand heal rows shipped ${t.heals} | heal refusals ${t.refusals} | second asks after a heal refusal ${t.second}`);
