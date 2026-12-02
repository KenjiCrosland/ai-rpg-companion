#!/usr/bin/env node
/**
 * THE EXPECTED-VALUES FILE for the balance check (the owner's brief, 2 December).
 *
 *   node --import ./scripts/alias-loader.mjs scripts/build-expected-values.mjs
 *   -> writes src/data/expected-values.json
 *
 * The method is `buildExpectedValues` in src/tools/statblock-generator/format-2024/expected-values.mjs, which a
 * test also runs and compares with the file.
 */
import fs from 'node:fs';
import path from 'node:path';
import { buildExpectedValues } from '@/tools/statblock-generator/format-2024/expected-values.mjs';
import { PRINT_2014, PRINT_2014_RAW } from '@/tools/statblock-generator/reskin/print-2014.mjs';

const c = JSON.parse(fs.readFileSync('src/data/srd52-monsters.json', 'utf8'));
const file = buildExpectedValues({
  print2024Raw: Array.isArray(c) ? c : (c.monsters ?? Object.values(c)),
  print2014Blocks: PRINT_2014,
  type2014: new Map(PRINT_2014_RAW.map((m) => [m.name, m.type_and_alignment])),
});
const out = path.resolve('src/data/expected-values.json');
fs.writeFileSync(out, `${JSON.stringify(file, null, 1)}\n`);
for (const e of ['2024', '2014']) console.log(`${e}: ${file[e].monsters} non-beasts, rich CRs ${file[e].rich_crs.join(' ')}, widths ${JSON.stringify(file[e].widths)}`);
