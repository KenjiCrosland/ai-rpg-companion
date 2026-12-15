// Cut the SRD 5.2.1 PDF text into monster blocks and read each block's labelled lines.
import fs from 'node:fs';
const [, , pdfPath, outPath] = process.argv;
const L = JSON.parse(fs.readFileSync(pdfPath, 'utf8')).filter((l) => !/^\d+\s*System Reference Document/.test(l.t) && !/^System Reference Document 5\.2\.1\s*\d+$/.test(l.t));
const SIZE = /^(Tiny|Small|Medium|Large|Huge|Gargantuan)( or (Tiny|Small|Medium|Large|Huge|Gargantuan))? .+,\s*.+$/;
const starts = [];
for (let k = 0; k < L.length - 2; k += 1) if (SIZE.test(L[k + 1].t) && /^AC \d+/.test(L[k + 2].t)) starts.push(k);
const LABEL = /^(AC|HP|Speed|Skills|Gear|Senses|Languages|Resistances|Vulnerabilities|Immunities|CR) /;
const HEAD = /^(Traits|Actions|Bonus Actions|Reactions|Legendary Actions)$/;
const blocks = [];
starts.forEach((s, i) => {
  const lines = L.slice(s, starts[i + 1] ?? s + 400).map((l) => l.t);
  const b = { name: lines[0], page: L[s].n, sizeLine: lines[1], lines, fields: {}, heads: [] };
  let cur = null; let inBody = false;
  for (const t of lines.slice(2)) {
    if (HEAD.test(t)) { inBody = true; b.heads.push(t); cur = null; continue; }
    if (inBody) continue;
    const m = LABEL.exec(t);
    if (m) { cur = m[1]; b.fields[cur] = t.slice(m[0].length); continue; }
    if (/MOD SAVE/.test(t)) { cur = null; continue; }
    if (/^(S\s?tr|D\s?ex|C\s?on|I\s?nt|W\s?is|C\s?ha)\s+\d/i.test(t)) { cur = null; b.abil = (b.abil ?? '') + ' ' + t; continue; }
    if (cur) b.fields[cur] += (/-$/.test(b.fields[cur]) ? '' : ' ') + t;
  }
  b.stats = {}; b.saves = {};
  for (const m of (b.abil ?? '').matchAll(/(S\s?tr|D\s?ex|C\s?on|I\s?nt|W\s?is|C\s?ha)\s*(\d+)\s+([+−-]?\d+)\s+([+−-]?\d+)/gi)) {
    const k = m[1].replace(/\s/g, '').toUpperCase(); b.stats[k] = Number(m[2]); b.saves[k] = Number(m[4].replace('−', '-'));
  }
  blocks.push(b);
});
fs.writeFileSync(outPath, JSON.stringify(blocks));
console.log('blocks', blocks.length, '| with six scores', blocks.filter((b) => Object.keys(b.stats).length === 6).length, '| with CR', blocks.filter((b) => b.fields.CR).length);
console.log('not six scores:', blocks.filter((b) => Object.keys(b.stats).length !== 6).map((b) => b.name + ' p' + b.page + ' [' + b.abil + ']').join(' ; '));
