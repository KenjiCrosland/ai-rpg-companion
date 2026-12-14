/**
 * THE PASTE PARSER'S READ OF EVERY BLOCK, SNAPSHOTTED (the maker's paste order, Part B: "no block that parses correctly
 * today may parse differently afterwards"). For the three sources of scripts/measure-maker-paste.mjs and every layout
 * of src/tools/statblock-converter/paste-layouts.mjs: what the parser reads of each block (edition, name, AC, HP, CR,
 * scores, and each section's rows by name and text), kept as a short fingerprint per block. Written once before the fixes; the unit test compares the parser
 * of the day with it and lists every block that moved.
 *   node --import ./scripts/alias-loader.mjs scripts/snapshot-paste-parse.mjs <out.json>
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pasteCorpus, fingerprintOf } from '../src/tools/statblock-converter/__tests__/paste-corpus.mjs';
const R = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const say = console.log; console.log = () => {}; console.warn = () => {};
const { parseStatblockText } = await import('../src/tools/statblock-converter/statblock-text-parser.mjs');
const out = {};
for (const c of pasteCorpus(R)) out[c.id] = fingerprintOf(parseStatblockText(c.text));
console.log = say;
fs.writeFileSync(process.argv[2], `${JSON.stringify(out, null, 0)}\n`);
console.log(`snapshot of ${Object.keys(out).length} blocks written to ${process.argv[2]}`);
