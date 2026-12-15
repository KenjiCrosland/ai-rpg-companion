import fs from 'node:fs';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';
const doc = await getDocument({ data: new Uint8Array(fs.readFileSync(process.argv[2])), isEvalSupported: false, disableFontFace: true, verbosity: 0 }).promise;
const lines = [];
for (let n = 1; n <= doc.numPages; n += 1) { const tc = await (await doc.getPage(n)).getTextContent(); let cur = ''; for (const it of tc.items) { cur += it.str; if (it.hasEOL) { lines.push({ n, t: cur.trim() }); cur = ''; } } if (cur.trim()) lines.push({ n, t: cur.trim() }); }
fs.writeFileSync(process.argv[3], JSON.stringify(lines));
console.log('lines', lines.length);
