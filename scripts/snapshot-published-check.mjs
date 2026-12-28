#!/usr/bin/env node
/**
 * THE PUBLISHED-MONSTER GUARD'S BASELINE (plans/HANDOFF-balance-check-homebrew-order-2026-12-27.md, section 5).
 *
 *   node --import ./scripts/alias-loader.mjs scripts/snapshot-published-check.mjs          # print what moved
 *   node --import ./scripts/alias-loader.mjs scripts/snapshot-published-check.mjs --write  # write the baseline
 *
 * Every SRD monster of both editions, opened as the maker opens it (`sheetFromSrd`), read by the page's balance check:
 * its five numbers. `published-check-guard.spec.js` compares the check with this file and fails on any number that
 * moved and is not in the spec's named list. Write it again only when the moves are approved.
 */
import fs from 'node:fs';
import { publishedNumbers } from '../src/tools/statblock-generator/format-2024/__tests__/published-numbers.mjs';

const FILE = 'src/tools/statblock-generator/format-2024/__tests__/fixtures/published-check-baseline.json';
const log = console.log; console.log = () => {}; console.warn = () => {};
const now = publishedNumbers();
if (process.argv.includes('--write')) {
  fs.writeFileSync(FILE, `${JSON.stringify(now, null, 1)}\n`);
  log(`wrote ${FILE}: ${Object.keys(now['2024']).length} (2024) and ${Object.keys(now['2014']).length} (2014) monsters`);
} else {
  const base = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  for (const ed of ['2024', '2014']) for (const [name, v] of Object.entries(now[ed])) {
    const b = base[ed][name];
    for (const k of Object.keys(v)) if (JSON.stringify(v[k]) !== JSON.stringify(b?.[k])) log(`${ed} ${name} ${k}: ${b?.[k]} -> ${v[k]}`);
  }
}
