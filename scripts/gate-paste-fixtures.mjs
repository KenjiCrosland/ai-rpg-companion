/**
 * THE GATE'S PASTE FIXTURES (plans/HANDOFF-maker-release-gate-order-2026-12-14.md, G3): a block as 5e.tools lays out a
 * 2024 stat block, built from OUR OWN SRD data with statblock-converter/paste-layouts.mjs. No site's text. The
 * Playwright process cannot resolve the `@` aliases, so the text is written to a file the gate reads.
 *
 *   node --import ./scripts/alias-loader.mjs scripts/gate-paste-fixtures.mjs
 */
import fs from 'node:fs';
import { fiveEtools2024 } from '../src/tools/statblock-converter/paste-layouts.mjs';

const srd = JSON.parse(fs.readFileSync('src/data/srd52-monsters.json', 'utf8'));
const druid = srd.find((m) => m.name === 'Druid');
fs.mkdirSync('tests/fixtures/gate', { recursive: true });
fs.writeFileSync('tests/fixtures/gate/druid-5etools-2024.txt', fiveEtools2024(druid));
console.log('wrote tests/fixtures/gate/druid-5etools-2024.txt');
