// Cut the SRD 5.1 PDF text into monster blocks and read each block's labelled lines.
import fs from 'node:fs';
const [, , pdfPath, outPath] = process.argv;
const L = JSON.parse(fs.readFileSync(pdfPath, 'utf8')).filter((l) => !/^System Reference Document 5\.1\s*\d*$/.test(l.t) && !/^\d+$/.test(l.t));
const fix = (s) => s.replace(/­/g, '').replace(/‐/g, '-').replace(/-\s*-/g, '-');
const SIZE = /^(Tiny|Small|Medium|Large|Huge|Gargantuan) [a-z]/;
const starts = [];
for (let k = 0; k < L.length - 3; k += 1) if (SIZE.test(L[k + 1].t) && (/^Armor Class/.test(L[k + 2].t) || /^Armor Class/.test(L[k + 3].t)) && L[k].t.length < 50) starts.push(k);
const LABEL = /^(Armor Class|Hit Points|Speed|Saving Throws|Skills|Damage Vulnerabilities|Damage Resistances|Damage Immunities|Condition Immunities|Senses|Languages|Challenge)\b ?/;
const blocks = [];
starts.forEach((s, i) => {
  const lines = L.slice(s, starts[i + 1] ?? s + 200).map((l) => fix(l.t));
  const b = { name: lines[0], page: L[s].n, lines, fields: {}, heads: [] };
  let k = 1; b.sizeLine = lines[k]; if (!/^Armor Class/.test(lines[k + 1])) { b.sizeLine += ' ' + lines[k + 1]; k += 1; }
  let cur = null;
  for (k += 1; k < lines.length; k += 1) {
    const t = lines[k];
    if (/^STR DEX CON INT WIS CHA/.test(t)) { cur = null; const v = [...(lines[k + 1] ?? '').matchAll(/(\d+)\s*\(/g)].map((m) => Number(m[1])); b.stats = v; k += 1; continue; }
    const m = LABEL.exec(t);
    if (m) { cur = m[1]; b.fields[cur] = t.slice(m[0].length); if (cur === 'Challenge') { b.traitsStart = k + 1; break; } continue; }
    if (cur) b.fields[cur] += (/-$/.test(b.fields[cur]) ? '' : ' ') + t;
  }
  for (const t of lines) if (/^(Actions|Reactions|Legendary Actions)$/.test(t)) b.heads.push(t);
  blocks.push(b);
});
fs.writeFileSync(outPath, JSON.stringify(blocks));
console.log('blocks', blocks.length, '| six scores', blocks.filter((b) => b.stats?.length === 6).length, '| challenge', blocks.filter((b) => b.fields.Challenge).length);
console.log('odd:', blocks.filter((b) => b.stats?.length !== 6 || !b.fields.Challenge).map((b) => b.name + ' p' + b.page).join(' ; '));
