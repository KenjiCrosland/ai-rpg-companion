/**
 * MEASURE: how the engine tied a row to each typed request, and whether that row does it (Fable, 7 December).
 * Reads two strict-replay run folders that carry the judge's verdicts (`judged`), the hand labels and
 * the probe's asks file. Evidence: scripts/smoke-evidence/PROBE-credited-requests-2026-12-07.md.
 *
 *   node scripts/measure-credited-requests.mjs <gm40 run dir> <canary run dir> <out.json>
 */
import fs from 'fs'; import path from 'path';
const labels = JSON.parse(fs.readFileSync('scripts/smoke-evidence/LABELS-ledger-2026-12-07.json', 'utf8'));
const asks = JSON.parse(fs.readFileSync('scripts/smoke-evidence/PROBE-ledger-judge-asks-2026-12-07.json', 'utf8'));
const labelOf = new Map(asks.flatMap((a) => a.requests.map((q) => [`${a.sheet}|${q.text}`, labels[q.id]?.truth ?? null])));
const bare = (n) => String(n ?? '').replace(/ \(.*\)$/, '').trim();
const out = [];
for (const [tag, D] of [['gm', process.argv[2]], ['cn', process.argv[3]]]) for (const f of fs.readdirSync(D).filter((x) => /^\d\d-.*\.json$/.test(x)).sort()) {
  const sh = JSON.parse(fs.readFileSync(path.join(D, f))); const s = sh.sections ? sh : sh.other_edition; if (!s?.sections || !sh.judged) continue;
  const rows = Object.entries(s.sections).flatMap(([sec, es]) => es.map((e) => ({ sec, ...e })));
  const led = (sh.generation?.ledger ?? s.generation?.ledger ?? []);
  for (const j of sh.judged) { const e = led.find((x) => x.clause === j.request); const r = e?.row ? rows.find((x) => bare(x.name) === bare(e.row)) : null;
    const kind = !r ? '-' : r.picked ? 'pick' : r.print ? 'print' : r.weapon || r.part ? 'named weapon/part' : r.feature ? 'feature' : r.repairWrote ? 'catch-up' : r.authoredSeat ? 'one-row writer' : r.authored ? 'authored (naming call)' : r.template ? `catalog` : 'body';
    out.push({ id: `${tag}${f.slice(0, 2)}`, req: j.request, engine: e?.status, by: e?.boundBy ?? e?.reason ?? '-', kind, askM: e?.asked?.mechanic ?? null, askW: e?.asked?.when ?? null, askO: e?.asked?.often ?? null, judge: j.verdict, reader: labelOf.get(`${tag}${f.slice(0, 2)}|${j.request}`) ?? '?', row: e?.row ?? '-' }); }
}
fs.writeFileSync(process.argv[4], JSON.stringify(out, null, 1));
const tally = {}; for (const o of out) { const k = `${o.by.padEnd(13)} ${o.kind.padEnd(22)}`; (tally[k] ??= { yes: 0, part: 0, no: 0 })[o.judge] += 1; }
console.log('TIED BY / ROW KIND                    judge: yes part no'); for (const [k, c] of Object.entries(tally).sort()) console.log(`${k}  ${String(c.yes).padStart(3)} ${String(c.part).padStart(4)} ${String(c.no).padStart(3)}`);
console.log('\nANCHOR CREDITS, with what the clause call said the request asks for:');
for (const o of out.filter((x) => x.by === 'anchor')) console.log(`${o.id} [judge ${o.judge.padEnd(4)} reader ${String(o.reader).padEnd(4)}] ${o.kind.padEnd(22)} mech=${String(o.askM).padEnd(10)} when=${String(o.askW).padEnd(13)} often=${String(o.askO).padEnd(8)} "${o.req.slice(0, 48)}" -> ${o.row}`);
