/**
 * READ THE "also-slot" ARM (Fable, 8 December): for each rolled sheet, every save or strike the
 * one-row writer returned, with the sentence it put in the extra field. The engine does not read the
 * field; this shows what the writer would say. Evidence: scripts/smoke-evidence/PROBE-writer-loss-2026-12-08.md.
 *   node scripts/read-also-slot.mjs <arm log>     (lines: "<arm> <recording> <n> r<roll> ok=<n> <run dir>")
 */
import fs from 'fs';
const lines = fs.readFileSync(process.argv[2], 'utf8').trim().split('\n').filter((l) => / r\d /.test(l));
let asked = 0, rows = 0, withAlso = 0;
for (const l of lines) { const [, rec, n, r, , dir] = l.split(' ');
  const calls = JSON.parse(fs.readFileSync(`${dir}/calls.json`, 'utf8')); const list = Object.values(calls)[0] ?? [];
  for (const c of list) { const p = String(c.prompt ?? ''); if (!p.startsWith('You are writing ONE ability') || !p.includes('"also": one sentence')) continue; asked += 1;
    let b = String(c.response ?? ''); try { b = JSON.parse(b).choices[0].message.content; } catch {}
    let j; try { j = JSON.parse(/\{[\s\S]*\}/.exec(b)[0]); } catch { continue; }
    const idea = (/THE ABILITY TO WRITE, in the words it was described in:\n([^\n]+)/.exec(p) ?? [])[1] ?? '';
    for (const k of ['saves', 'strikes']) for (const x of j[k] ?? []) { rows += 1; if (x.also) withAlso += 1;
      console.log(`\n${rec.slice(0, 4)}/${String(n).padStart(2, '0')} ${r} ${k.slice(0, -1)} "${x.name}" for "${x.clause ?? ''}"`.slice(0, 200));
      console.log(`   idea:   ${idea.slice(0, 260)}`);
      console.log(`   fields: ${[x.stat ?? x.save, x.target, x.attack && `on ${x.attack}`, x.damage ? `${x.type} damage` : null, x.condition, x.movement].filter(Boolean).join(' · ')}`);
      console.log(`   ALSO:   ${x.also ?? '(null)'}`); }
    for (const k of ['traits', 'reactions', 'attacks', 'riders', 'auras']) for (const x of j[k] ?? []) console.log(`\n${rec.slice(0, 4)}/${String(n).padStart(2, '0')} ${r} answered as a ${k.slice(0, -1)} instead: "${x.name ?? x.attack}"`);
  } }
console.log(`\nwriter calls carrying the slot: ${asked} | saves and strikes returned: ${rows} | with a sentence in the slot: ${withAlso}`);
