/**
 * MEASURE: which rows on saved sheets give the creature its own Hit Points back, and who wrote them.
 * Reads every sheet under smoke-out/ (many are replays of the same sheet, so the counts are of files,
 * and the list is de-duplicated by wording). Written for
 * scripts/smoke-evidence/MEASURE-freehand-heals-2026-12-06.md after the owner reported two broken
 * heal traits (Crown of Embers, Reeling Blades). The reader below finds rules text that says
 * "regains … Hit Points"; it measures sheets and decides nothing in the engine.
 *
 *   node scripts/measure-freehand-heals.mjs
 */
import fs from 'fs'; import path from 'path';
const root = 'smoke-out'; let sheets = 0; const hits = []; const byWriter = {};
for (const d of fs.readdirSync(root)) { const D = path.join(root, d); if (!fs.statSync(D).isDirectory()) continue;
  for (const f of fs.readdirSync(D).filter((x) => /^\d\d-.*\.json$/.test(x))) { let s; try { s = JSON.parse(fs.readFileSync(path.join(D, f))); } catch { continue; } const m = s.sections ? s : s.other_edition; if (!m?.sections) continue; sheets += 1;
    for (const [k, rs] of Object.entries(m.sections)) for (const r of rs ?? []) { const t = String(r.text ?? '').replace(/\s+/g, ' ');
      const mm = /[^.]*\b(?:regains?|restores?)\b[^.]*Hit Points[^.]*\./i.exec(t); if (!mm) continue; if (/can't regain|cannot regain|regains? no Hit Points|can't be restored/i.test(mm[0])) continue;
      const who = r.print ? 'print' : r.picked ? 'pick' : r.repairWrote ? 'catch-up' : (r.authored || r.authoredSeat) ? 'one-row writer' : r.template ? `catalog:${r.template}` : 'body';
      byWriter[who.split(':')[0]] = (byWriter[who.split(':')[0]] ?? 0) + 1;
      hits.push({ who, sec: k, name: String(r.name).replace(/ \(.*\)$/, ''), s: mm[0].trim(), heals: r.heals === true, sheet: m.name ?? s.name, dir: d }); } } }
console.log('sheets read:', sheets, '| rows that restore the creature\'s Hit Points:', hits.length, JSON.stringify(byWriter));
const fh = hits.filter((h) => h.who === 'one-row writer' || h.who === 'catch-up'); const sheetsWith = new Set(fh.map((h) => `${h.dir}/${h.sheet}`));
console.log('freehand heal rows:', fh.length, 'on', sheetsWith.size, 'sheets (', (100 * sheetsWith.size / sheets).toFixed(1), '% of sheets ) | declared heals:true', fh.filter((h) => h.heals).length);
const uniq = new Map(); for (const h of fh) { const key = h.s.replace(/\d+ \([^)]*\)/g, 'N').replace(/\d+/g, 'N'); if (!uniq.has(key)) uniq.set(key, { ...h, n: 0 }); uniq.get(key).n += 1; }
for (const h of [...uniq.values()].sort((a, b) => b.n - a.n)) console.log(`  ${String(h.n).padStart(2)}x [${h.who}${h.heals ? ', heals:true' : ''}] ${h.sec}/${h.name} (${h.sheet}): ${h.s.slice(0, 230)}`);
