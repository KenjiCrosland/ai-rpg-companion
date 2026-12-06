import { test, expect } from '@playwright/test';
import { gotoTool } from '../helpers/page-nav.js';
import { mockLLM } from '../helpers/llm-mocks.js';
import { seedStorage } from '../helpers/storage.js';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));

/**
 * THE GENERATOR RELAUNCH (Release 1 of the maker brief, 13 December): the first screen folds the optional
 * fields behind "Add details", and a finished sheet carries a sheet bar with the balance check, Use in
 * encounter, an Export menu and Edit. Same mocked two-part 2014 flow as statblock-lifecycle.spec.js. No test
 * reads the page's wording; controls are found by test id.
 */
const saved = (page) => page.evaluate(() => (JSON.parse(localStorage.getItem('monsters') || '{}').Uncategorized || []).length);

test.describe('Statblock Generator — the relaunch page', () => {
  test.beforeEach(async ({ page }) => {
    await mockLLM(page, 'statblock');
    await page.addInitScript(() => {
      localStorage.setItem('statblock-format', '2014');
      localStorage.setItem('statblock-legacy-2014', '1');
    });
  });

  async function generate(page) {
    await page.locator('.generate-button').click();
    await expect.poll(() => saved(page), { timeout: 15_000 }).toBe(1);
    await expect(page.getByTestId('sheet-bar')).toBeVisible();
  }

  // THE DESCRIPTION IS ALWAYS SHOWN (the owner, 6 December): Release 1's "Add details" fold is gone
  test('the description is shown without a click, a generation completes, and the sheet bar appears', async ({ page }) => {
    await gotoTool(page, 'statblock-generator', { premium: true });
    await expect(page.getByTestId('add-details')).toHaveCount(0);
    await expect(page.locator('#monster-form-details textarea')).toBeVisible();
    await generate(page);
    await expect(page.getByTestId('check-line')).toBeVisible();
  });

  test('what the GM types in the description reaches the request', async ({ page }) => {
    const bodies = [];
    page.on('request', (r) => { if (r.url().includes('/api/ai/')) bodies.push(r.postData() ?? ''); });
    await gotoTool(page, 'statblock-generator', { premium: true });
    await page.locator('#monster-form-details textarea').fill('ZEPHYR-MARKER flying speed of 60 ft');
    await generate(page);
    expect(bodies.some((b) => b.includes('ZEPHYR-MARKER'))).toBe(true);
  });

  // A REAL RECORDED SHEET, not the mocked two-part one: that older fixture has no `attributes` field, and the
  // Markdown export (panel and menu alike) cannot read it.
  test('the Export menu copies the same text the export panel does, and says so in place', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    const { withoutNote: sheet } = JSON.parse(fs.readFileSync(path.join(here, '../fixtures/statblock-not-statted.json'), 'utf8'));
    await seedStorage(page, 'monsters', { 'Export Test': [sheet] });
    await gotoTool(page, 'statblock-generator', { premium: true });
    await page.getByRole('button', { name: /Export Test/ }).click();
    await page.locator('.statblock-row__button', { hasText: sheet.name }).click();
    await page.getByTestId('bar-export').click();
    await page.getByTestId('export-markdown').click();
    await expect(page.getByTestId('export-markdown').getByRole('status')).toBeVisible();
    const fromMenu = await page.evaluate(() => navigator.clipboard.readText());
    await page.getByTestId('export-how-to').click(); // the menu stays open after a copy, so its "Copied" stays in view
    await page.locator('.exports-section .export-buttons button').first().click();
    const fromPanel = await page.evaluate(() => navigator.clipboard.readText());
    expect(fromMenu.length).toBeGreaterThan(100);
    expect(fromMenu).toBe(fromPanel);
  });

  test('Edit on the sheet bar opens the card\'s edit mode, and the same button saves it', async ({ page }) => {
    // a recorded 2024 sheet: the 2024 card's edit fields carry test ids
    const { withoutNote: sheet } = JSON.parse(fs.readFileSync(path.join(here, '../fixtures/statblock-not-statted.json'), 'utf8'));
    await seedStorage(page, 'monsters', { 'Edit Test': [sheet] });
    await gotoTool(page, 'statblock-generator', { premium: true });
    await page.getByRole('button', { name: /Edit Test/ }).click();
    await page.locator('.statblock-row__button', { hasText: sheet.name }).click();
    await page.getByTestId('edit-statblock').click(); await expect(page.getByTestId('sheet-editor')).toBeVisible();
    await expect(page.getByTestId('save-edit')).toBeVisible();
    expect(sheet.ac).not.toBe(19);
    await page.getByTestId('edit-ac').fill('19');
    await page.getByTestId('bar-save-edit').click(); // the bar's button stays in place while editing and saves
    await expect(page.getByTestId('save-edit')).toHaveCount(0);
    await expect(page.getByTestId('edit-statblock')).toBeVisible();
    const acs = await page.evaluate(() => Object.values(JSON.parse(localStorage.getItem('monsters') || '{}')).flat().map((m) => m.ac));
    expect(acs).toContain(19);
  });

  test('Details opens the four stats, the source line and how the numbers were arrived at', async ({ page }) => {
    await gotoTool(page, 'statblock-generator', { premium: true });
    await generate(page);
    await page.getByTestId('check-details-toggle').click();
    for (const k of ['hp', 'ac', 'atk', 'dc']) await expect(page.getByTestId(`check-${k}`)).toBeVisible();
    await page.getByTestId('check-source-toggle').click();
    await expect(page.getByTestId('check-how')).toBeVisible();
  });
});
