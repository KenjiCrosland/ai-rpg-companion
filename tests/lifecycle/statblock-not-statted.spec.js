import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gotoTool } from '../helpers/page-nav.js';
import { seedStorage } from '../helpers/storage.js';

/**
 * THE "NOT STATTED" NOTE (work order of 13 December, Part 1). A finished sheet saves the requests the engine
 * could not stat (`generation.not_statted`); the page prints them under the card in the GM's own words. The
 * two sheets are real recorded 2024 sheets from the GM forty (s22 with both kinds, s04 Tobias Crane with
 * none), reduced to the fields the page reads. Opening them from the library is what a returning GM does.
 */
const here = path.dirname(fileURLToPath(import.meta.url));
const { withNote, withoutNote } = JSON.parse(fs.readFileSync(path.join(here, '../fixtures/statblock-not-statted.json'), 'utf8'));
const FOLDER = 'Not Statted Test';

const open = async (page, name) => {
  await page.getByRole('button', { name: new RegExp(FOLDER) }).click();
  await page.locator('.statblock-row__button', { hasText: name }).click();
};

test.describe('Statblock Generator — the "not statted" note', () => {
  test.beforeEach(async ({ page }) => {
    await seedStorage(page, 'monsters', { [FOLDER]: [withNote, withoutNote] });
    await gotoTool(page, 'statblock-generator', { premium: true });
  });

  test('a sheet with requests it could not stat names them, and only those no ability answers; it keeps them after a reload', async ({ page }) => {
    await open(page, withNote.name);
    const missing = withNote.generation.not_statted.filter((x) => x.from !== 'part').map((x) => x.request);
    const partial = withNote.generation.not_statted.filter((x) => x.from === 'part').map((x) => x.request);
    expect(missing.length).toBeGreaterThan(0);
    expect(partial.length).toBeGreaterThan(0);
    for (const r of missing) await expect(page.getByTestId('not-statted')).toContainText(r);
    // a "partly done" verdict stays in the record and is never shown (the closing critic read, 13 December)
    for (const r of partial) await expect(page.locator('body')).not.toContainText(r);
    await page.reload();
    await open(page, withNote.name);
    for (const r of missing) await expect(page.getByTestId('not-statted')).toContainText(r);
  });

  test('a sheet that answered everything shows no note', async ({ page }) => {
    await open(page, withoutNote.name);
    await expect(page.locator('.sb24-container, .statblock').first()).toBeVisible();
    await expect(page.getByTestId('not-statted')).toHaveCount(0);
  });
});
