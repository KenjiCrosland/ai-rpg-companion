import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gotoTool } from '../helpers/page-nav.js';
import { seedStorage } from '../helpers/storage.js';

/**
 * A RENAME FOLLOWS INTO THE MULTIATTACK, END TO END (stage 6, Part C2; scripts/smoke-evidence/HANDOFF-generator-fills-fields-order-2026-12-11.md
 * section 11; scripts/smoke-evidence/HANDOFF-generator-fields-part-c2-report-2026-12-11.md). On a Multiattack with no
 * fields, renaming an attack it names rewrites its sentence, when the page reads it and would write it back exactly; any
 * other Multiattack keeps its sentence. On the Pit Fiend (2024), the Ancient Gold Dragon (2014, written back exactly) and
 * Captain Iress Vane (2014, not). Storage and numbers.
 */
const here = path.dirname(fileURLToPath(import.meta.url));
const PINNED = JSON.parse(fs.readFileSync(path.join(here, '../fixtures/statblock-recorded-sheets.json'), 'utf8'));
const pitfiend = PINNED.pitfiend.sheet;
const golddragon = PINNED.golddragon.sheet;
const iress = PINNED.iress.sheet;

async function open(page, sheet) {
  await page.setViewportSize({ width: 1440, height: 900 });
  await seedStorage(page, 'monsters', { Renames: [sheet] });
  await gotoTool(page, 'statblock-generator', { premium: true });
  await page.getByRole('button', { name: /Renames/ }).click();
  await page.locator('.statblock-row__button', { hasText: sheet.name }).click();
  await page.getByTestId('edit-statblock').click();
  await expect(page.getByTestId('sheet-editor')).toBeVisible(); // it loads on demand
}
const stored = (page, name) => page.evaluate((n) => Object.values(JSON.parse(localStorage.getItem('monsters') || '{}')).filter(Array.isArray).flat().find((m) => m.name === n), name);
const actionsOf = (m) => (m.sections ? m.sections.Actions : m.actions);
const traitsOf = (m) => (m.sections ? m.sections.Traits : m.abilities);
const textOf = (r) => r?.text ?? r?.description;
const multiOf = (m) => actionsOf(m).find((e) => /^Multiattack/.test(e.name));
const rename = (page, from, to) => page.locator(`[data-row-name="${from}"] [data-testid^="row-name-"]`).fill(to);
const save = async (page) => { await page.getByTestId('bar-save-edit').click(); await expect(page.getByTestId('sheet-editor')).toHaveCount(0); };
const panelDpr = (page) => page.getByTestId('sidebar-check').getByTestId('check-dpr');

test.describe('Statblock Generator — a rename follows into the Multiattack', () => {
  test('2024: renaming the Pit Fiend\'s Fiery Mace rewrites its Multiattack; damage per round stays 113; saved and reloaded, the sentence has the new name', async ({ page }) => {
    await open(page, pitfiend);
    await rename(page, 'Fiery Mace', 'Hellfire Mace');
    await expect(page.getByTestId('ma-row')).toContainText('one Hellfire Mace attack');
    await expect(panelDpr(page)).toHaveAttribute('data-value', '113');
    await save(page);
    await page.reload();
    const m = await stored(page, pitfiend.name);
    expect(textOf(multiOf(m))).toBe(textOf(multiOf(pitfiend)).replace('Fiery Mace', 'Hellfire Mace'));
  });

  test('2014: the Ancient Gold Dragon\'s "one with its bite and two with its claws" follows a renamed Bite', async ({ page }) => {
    await open(page, golddragon);
    await rename(page, 'Bite', 'Fang');
    await save(page);
    const m = await stored(page, golddragon.name);
    expect(textOf(multiOf(m))).toBe(textOf(multiOf(golddragon)).replace('its bite', 'its fang'));
  });

  test('2014: Captain Iress Vane\'s Multiattack, which the page would word differently, keeps its sentence when Rapier is renamed', async ({ page }) => {
    await open(page, iress);
    await rename(page, 'Rapier', 'Saber');
    await save(page);
    const m = await stored(page, iress.name);
    expect(textOf(multiOf(m))).toBe(textOf(multiOf(iress)));
    expect(multiOf(m).fields).toBeUndefined();
  });

  test('renaming a row the Multiattack does not name changes nothing in it; opening and saving with no rename changes nothing at all', async ({ page }) => {
    await open(page, pitfiend);
    await save(page);
    expect(await stored(page, pitfiend.name)).toEqual(pitfiend);
    await page.getByTestId('edit-statblock').click();
    await expect(page.getByTestId('sheet-editor')).toBeVisible();
    await rename(page, 'Fear Aura', 'Dread Aura');
    await save(page);
    const m = await stored(page, pitfiend.name);
    expect(multiOf(m)).toEqual(multiOf(pitfiend));
    expect(traitsOf(m).some((e) => e.name === 'Dread Aura')).toBe(true);
  });
});
